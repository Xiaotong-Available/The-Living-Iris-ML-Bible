# EduFlow实验系统 - 技术实现指南

> **版本**: 1.0  
> **日期**: 2026-01-07

---

## 技术栈

### 前端
- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript 5+
- **样式**: TailwindCSS 3.4
- **UI组件**: shadcn/ui + Radix UI
- **状态管理**: Zustand (轻量级全局状态)
- **表单**: React Hook Form + Zod验证
- **可视化**: D3.js v7 (工作流图)
- **动画**: Framer Motion

### 后端
- **框架**: Next.js API Routes
- **数据库**: PostgreSQL 15+
- **ORM**: Prisma 5
- **认证**: NextAuth.js
- **缓存**: Redis (可选)

### EduFlow Agent
- **语言**: Python 3.10+
- **LLM**: OpenAI GPT-4 或兼容API
- **框架**: LangChain (可选)

---

## 项目结构

```
visualize-ml-book4/
├── app/
│   ├── eduflow/
│   │   ├── generate/
│   │   │   ├── page.tsx                 # 生成器主页
│   │   │   └── progress/
│   │   │       └── page.tsx             # 进度页
│   │   ├── library/
│   │   │   └── page.tsx                 # 教案库
│   │   ├── lessons/
│   │   │   └── [id]/
│   │   │       └── page.tsx             # 教案详情
│   │   └── layout.tsx                   # EduFlow布局
│   │
│   ├── api/
│   │   └── lessons/
│   │       ├── generate/
│   │       │   └── route.ts             # POST 生成教案
│   │       ├── route.ts                 # GET 教案列表
│   │       └── [id]/
│   │           ├── route.ts             # GET 教案详情
│   │           └── ratings/
│   │               └── route.ts         # POST 提交评价
│   │
│   └── layout.tsx
│
├── components/
│   └── eduflow/
│       ├── GeneratorForm.tsx            # 生成器表单
│       ├── CognitiveModelingPanel.tsx   # 认知建模面板
│       ├── WorkflowDiagram.tsx          # 工作流图
│       ├── NodeDetailCard.tsx           # 节点详情卡片
│       ├── RatingForm.tsx               # 评价表单
│       ├── LessonCard.tsx               # 教案卡片
│       └── FilterPanel.tsx              # 筛选面板
│
├── lib/
│   ├── db/
│   │   └── prisma.ts                    # Prisma客户端
│   ├── services/
│   │   ├── lesson.service.ts            # 教案服务
│   │   ├── rating.service.ts            # 评价服务
│   │   └── eduflow-agent.service.ts     # Agent调用服务
│   ├── types/
│   │   └── eduflow.ts                   # TypeScript类型定义
│   └── utils/
│       └── validation.ts                # 验证工具
│
├── prisma/
│   ├── schema.prisma                    # 数据库模型
│   └── migrations/                      # 迁移文件
│
├── EduFlow/                             # Python Agent
│   ├── generate_lesson.py              # 主生成脚本
│   ├── prompts/                         # Prompt模板
│   └── output/                          # 生成结果
│
└── public/
    └── assets/
        └── eduflow/                     # 静态资源
```

---

## 核心实现步骤

### Phase 1: 数据库设置

#### 1.1 安装依赖

```bash
npm install prisma @prisma/client
npm install -D @types/node
```

#### 1.2 初始化Prisma

```bash
npx prisma init
```

#### 1.3 配置数据库连接

```env
# .env
DATABASE_URL="postgresql://user:password@localhost:5432/eduflow_db"
```

#### 1.4 定义Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  nickname  String
  role      String   @default("teacher")
  createdAt DateTime @default(now())

  lessons      LessonPlan[]
  ratings      LessonRating[]
  logs         GenerationLog[]
}

model LessonPlan {
  id               String   @id @default(uuid())
  title            String
  description      String?
  subjectTags      String[]
  creatorId        String
  creatorNickname  String
  learnerProfile   Json
  nodeCount        Int      @default(3)
  durationMinutes  Int      @default(30)
  teachingStyle    String?
  eduflowSpec      Json
  viewCount        Int      @default(0)
  ratingAvg        Float?
  ratingCount      Int      @default(0)
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  creator User           @relation(fields: [creatorId], references: [id])
  ratings LessonRating[]
  logs    GenerationLog[]

  @@index([creatorId])
  @@index([createdAt(sort: Desc)])
  @@index([ratingAvg(sort: Desc)])
}

model LessonRating {
  id               String   @id @default(uuid())
  lessonId         String
  raterId          String
  structureScore   Int
  contentScore     Int
  adaptationScore  Int
  innovationScore  Int
  usabilityScore   Int
  overallScore     Float
  comment          String?
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  lesson LessonPlan @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  rater  User       @relation(fields: [raterId], references: [id])

  @@unique([lessonId, raterId])
  @@index([lessonId])
  @@index([raterId])
  @@index([overallScore(sort: Desc)])
}

model GenerationLog {
  id                      String   @id @default(uuid())
  lessonId                String?
  userId                  String
  inputParams             Json
  generationDurationSecs  Int?
  llmModel                String?
  promptTokens            Int?
  completionTokens        Int?
  status                  String
  errorMessage            String?
  createdAt               DateTime @default(now())

  lesson LessonPlan? @relation(fields: [lessonId], references: [id])
  user   User        @relation(fields: [userId], references: [id])

  @@index([userId])
  @@index([status])
  @@index([createdAt(sort: Desc)])
}
```

#### 1.5 生成和应用迁移

```bash
npx prisma migrate dev --name init
npx prisma generate
```

---

### Phase 2: API实现

#### 2.1 生成教案API

```typescript
// app/api/lessons/generate/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db/prisma';
import { EduFlowAgentService } from '@/lib/services/eduflow-agent.service';
import { getServerSession } from 'next-auth';

const generateRequestSchema = z.object({
  title: z.string().min(5).max(200),
  description: z.string().optional(),
  subject_tags: z.array(z.string()).min(1).max(3),
  learner_profile: z.object({
    bloom_level: z.enum(['remember', 'understand', 'apply', 'analyze', 'evaluate', 'create']),
    prior_knowledge: z.number().min(0).max(100),
    difficulty: z.enum(['intro', 'core', 'challenge']),
    interaction: z.enum(['low', 'medium', 'high']),
    goal: z.enum(['survey', 'study', 'master']),
    special_needs: z.array(z.string()).optional()
  }),
  settings: z.object({
    node_count: z.enum([2, 3]),
    duration_minutes: z.enum([20, 30, 45]),
    teaching_style: z.enum(['academic', 'casual', 'case-driven']).optional()
  })
});

export async function POST(req: NextRequest) {
  try {
    // 认证检查
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 验证请求体
    const body = await req.json();
    const validatedData = generateRequestSchema.parse(body);

    // 记录生成日志
    const startTime = Date.now();
    const log = await prisma.generationLog.create({
      data: {
        userId: session.user.id,
        inputParams: validatedData,
        status: 'processing'
      }
    });

    // 调用EduFlow Agent
    const agentService = new EduFlowAgentService();
    const result = await agentService.generateLesson({
      title: validatedData.title,
      description: validatedData.description,
      learnerProfile: validatedData.learner_profile,
      nodeCount: validatedData.settings.node_count,
      durationMinutes: validatedData.settings.duration_minutes
    });

    if (!result.success) {
      await prisma.generationLog.update({
        where: { id: log.id },
        data: {
          status: 'failed',
          errorMessage: result.error
        }
      });
      return NextResponse.json(
        { error: 'Generation failed', message: result.error },
        { status: 500 }
      );
    }

    const duration = Math.floor((Date.now() - startTime) / 1000);

    // 保存教案
    const lesson = await prisma.lessonPlan.create({
      data: {
        title: validatedData.title,
        description: validatedData.description,
        subjectTags: validatedData.subject_tags,
        creatorId: session.user.id,
        creatorNickname: session.user.nickname || 'Anonymous',
        learnerProfile: validatedData.learner_profile,
        nodeCount: validatedData.settings.node_count,
        durationMinutes: validatedData.settings.duration_minutes,
        teachingStyle: validatedData.settings.teaching_style,
        eduflowSpec: result.eduflow_spec
      }
    });

    // 更新日志
    await prisma.generationLog.update({
      where: { id: log.id },
      data: {
        lessonId: lesson.id,
        generationDurationSecs: duration,
        llmModel: result.generation_metrics?.model_used,
        promptTokens: result.generation_metrics?.tokens_used,
        status: 'success'
      }
    });

    return NextResponse.json({
      lesson_id: lesson.id,
      eduflow_spec: result.eduflow_spec,
      generation_metrics: {
        duration_seconds: duration,
        model_used: result.generation_metrics?.model_used,
        tokens_used: result.generation_metrics?.tokens_used
      },
      created_at: lesson.createdAt.toISOString()
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }
    console.error('Generation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

#### 2.2 获取教案列表API

```typescript
// app/api/lessons/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    
    const page = parseInt(searchParams.get('page') || '1');
    const limit = Math.min(parseInt(searchParams.get('limit') || '12'), 50);
    const sort = searchParams.get('sort') || 'latest';
    const subject = searchParams.get('subject')?.split(',');
    const difficulty = searchParams.get('difficulty')?.split(',');
    const minRating = parseFloat(searchParams.get('min_rating') || '0');
    const nodeCount = parseInt(searchParams.get('node_count') || '0');

    // 构建查询条件
    const where: any = {};
    
    if (subject && subject.length > 0) {
      where.subjectTags = { hasSome: subject };
    }
    
    if (difficulty && difficulty.length > 0) {
      where.learnerProfile = {
        path: ['difficulty'],
        in: difficulty
      };
    }
    
    if (minRating > 0) {
      where.ratingAvg = { gte: minRating };
    }
    
    if (nodeCount > 0) {
      where.nodeCount = nodeCount;
    }

    // 排序
    let orderBy: any;
    switch (sort) {
      case 'rating':
        orderBy = { ratingAvg: 'desc' };
        break;
      case 'popular':
        orderBy = { viewCount: 'desc' };
        break;
      default:
        orderBy = { createdAt: 'desc' };
    }

    // 查询
    const [lessons, total] = await Promise.all([
      prisma.lessonPlan.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          title: true,
          subjectTags: true,
          creatorNickname: true,
          learnerProfile: true,
          nodeCount: true,
          durationMinutes: true,
          ratingAvg: true,
          ratingCount: true,
          viewCount: true,
          createdAt: true
        }
      }),
      prisma.lessonPlan.count({ where })
    ]);

    return NextResponse.json({
      lessons,
      pagination: {
        total,
        page,
        limit,
        total_pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('List lessons error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

#### 2.3 提交评价API

```typescript
// app/api/lessons/[id]/ratings/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db/prisma';
import { getServerSession } from 'next-auth';

const ratingRequestSchema = z.object({
  structure_score: z.number().int().min(1).max(5),
  content_score: z.number().int().min(1).max(5),
  adaptation_score: z.number().int().min(1).max(5),
  innovation_score: z.number().int().min(1).max(5),
  usability_score: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional()
});

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validatedData = ratingRequestSchema.parse(body);

    // 计算综合评分
    const overallScore = (
      validatedData.structure_score +
      validatedData.content_score +
      validatedData.adaptation_score +
      validatedData.innovation_score +
      validatedData.usability_score
    ) / 5;

    // 创建评价
    const rating = await prisma.lessonRating.create({
      data: {
        lessonId: params.id,
        raterId: session.user.id,
        structureScore: validatedData.structure_score,
        contentScore: validatedData.content_score,
        adaptationScore: validatedData.adaptation_score,
        innovationScore: validatedData.innovation_score,
        usabilityScore: validatedData.usability_score,
        overallScore,
        comment: validatedData.comment
      }
    });

    // 更新教案平均分（触发器会自动处理）

    return NextResponse.json({
      rating_id: rating.id,
      overall_score: overallScore,
      created_at: rating.createdAt.toISOString()
    }, { status: 201 });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }
    console.error('Rating error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

---

### Phase 3: EduFlow Agent集成

#### 3.1 Agent服务类

```typescript
// lib/services/eduflow-agent.service.ts

import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';

const execAsync = promisify(exec);

interface GenerateOptions {
  title: string;
  description?: string;
  learnerProfile: any;
  nodeCount: number;
  durationMinutes: number;
}

export class EduFlowAgentService {
  private agentPath = path.join(process.cwd(), '..', 'EduFlow');
  private pythonCmd = 'python'; // 或 'python3'

  async generateLesson(options: GenerateOptions) {
    try {
      // 构建输入payload
      const inputPayload = {
        lesson_id: `L-${Date.now()}`,
        lesson_title: options.title,
        outline: options.description || '',
        target_students: this.buildStudentProfile(options.learnerProfile),
        time_budget: options.durationMinutes,
        node_count_limit: options.nodeCount
      };

      // 写入临时文件
      const inputFile = path.join(this.agentPath, `temp_input_${Date.now()}.json`);
      await fs.writeFile(inputFile, JSON.stringify(inputPayload, null, 2));

      // 调用Python脚本
      const cmd = `${this.pythonCmd} generate_lesson.py ${inputFile}`;
      const { stdout, stderr } = await execAsync(cmd, {
        cwd: this.agentPath,
        timeout: 120000 // 2分钟超时
      });

      // 读取输出
      const outputFile = path.join(
        this.agentPath,
        'output',
        `${inputPayload.lesson_id}.json`
      );
      const outputContent = await fs.readFile(outputFile, 'utf-8');
      const eduflowSpec = JSON.parse(outputContent);

      // 清理临时文件
      await fs.unlink(inputFile).catch(() => {});

      return {
        success: true,
        eduflow_spec: eduflowSpec,
        generation_metrics: {
          model_used: 'gpt-4',
          tokens_used: this.estimateTokens(stdout)
        }
      };

    } catch (error: any) {
      console.error('EduFlow Agent error:', error);
      return {
        success: false,
        error: error.message || 'Generation failed'
      };
    }
  }

  private buildStudentProfile(profile: any): string {
    const bloomLabels: Record<string, string> = {
      remember: '记忆事实和概念',
      understand: '理解和解释',
      apply: '应用知识解决问题',
      analyze: '分析和推理',
      evaluate: '评价和判断',
      create: '创造和设计'
    };

    const difficultyLabels: Record<string, string> = {
      intro: '入门级(大量示例和引导)',
      core: '核心级(适度挑战)',
      challenge: '挑战级(问题驱动)'
    };

    let description = `目标学习者画像:
- 认知水平: ${profile.bloom_level}级别 (${bloomLabels[profile.bloom_level]})
- 前置知识: ${profile.prior_knowledge}%掌握程度
- 难度期望: ${difficultyLabels[profile.difficulty]}
- 交互偏好: ${profile.interaction}
- 学习目标: ${profile.goal}`;

    if (profile.special_needs && profile.special_needs.length > 0) {
      description += `\n- 特殊需求: ${profile.special_needs.join(', ')}`;
    }

    return description;
  }

  private estimateTokens(output: string): number {
    return Math.floor(output.length / 4);
  }
}
```

---

### Phase 4: 前端组件实现

#### 4.1 生成器表单

```typescript
// components/eduflow/GeneratorForm.tsx

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CognitiveModelingPanel } from './CognitiveModelingPanel';

const formSchema = z.object({
  title: z.string().min(5).max(200),
  description: z.string().optional(),
  subject_tags: z.array(z.string()).min(1).max(3),
  learner_profile: z.object({
    bloom_level: z.string(),
    prior_knowledge: z.number(),
    difficulty: z.string(),
    interaction: z.string(),
    goal: z.string(),
    special_needs: z.array(z.string())
  }),
  settings: z.object({
    node_count: z.number(),
    duration_minutes: z.number(),
    teaching_style: z.string().optional()
  })
});

type FormData = z.infer<typeof formSchema>;

export function GeneratorForm() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      subject_tags: [],
      learner_profile: {
        bloom_level: 'apply',
        prior_knowledge: 40,
        difficulty: 'core',
        interaction: 'medium',
        goal: 'study',
        special_needs: []
      },
      settings: {
        node_count: 3,
        duration_minutes: 30
      }
    }
  });

  const onSubmit = async (data: FormData) => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/lessons/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error('Generation failed');
      }

      const result = await response.json();
      router.push(`/eduflow/lessons/${result.lesson_id}`);
      
    } catch (error) {
      console.error('Generation error:', error);
      alert('生成失败，请重试');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
      {/* 步骤1: 知识点 */}
      <Card>
        <CardHeader>
          <h2>步骤 1/3: 描述知识点</h2>
        </CardHeader>
        <CardContent>
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>知识点标题 *</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="例如：PageRank算法的迭代更新原理"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          {/* 其他字段... */}
        </CardContent>
      </Card>

      {/* 步骤2: 学情建模 */}
      <Card>
        <CardHeader>
          <h2>步骤 2/3: 建模学情</h2>
        </CardHeader>
        <CardContent>
          <CognitiveModelingPanel
            value={form.watch('learner_profile')}
            onChange={(profile) => form.setValue('learner_profile', profile)}
          />
        </CardContent>
      </Card>

      {/* 步骤3: 生成设置 */}
      <Card>
        <CardHeader>
          <h2>步骤 3/3: 生成设置</h2>
        </CardHeader>
        <CardContent>
          {/* 设置字段... */}
        </CardContent>
      </Card>

      <div className="text-center">
        <Button 
          type="submit" 
          size="lg"
          disabled={isGenerating}
        >
          {isGenerating ? '生成中...' : '🚀 生成教案'}
        </Button>
      </div>
    </form>
  );
}
```

---

## 部署指南

### 环境配置

```env
# .env.production

# Database
DATABASE_URL="postgresql://user:password@host:5432/eduflow_prod"

# Auth
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-secret-key"

# EduFlow Agent
EDUFLOW_AGENT_PATH="/path/to/EduFlow"
PYTHON_PATH="/usr/bin/python3"

# LLM
OPENAI_API_KEY="your-openai-key"
```

### 构建和部署

```bash
# 安装依赖
npm install

# 生成Prisma客户端
npx prisma generate

# 运行迁移
npx prisma migrate deploy

# 构建项目
npm run build

# 启动生产服务器
npm start
```

---

## 测试策略

### 单元测试

```typescript
// __tests__/services/eduflow-agent.test.ts

import { EduFlowAgentService } from '@/lib/services/eduflow-agent.service';

describe('EduFlowAgentService', () => {
  it('should generate lesson successfully', async () => {
    const service = new EduFlowAgentService();
    const result = await service.generateLesson({
      title: 'Test Lesson',
      learnerProfile: {
        bloom_level: 'apply',
        prior_knowledge: 50,
        difficulty: 'core',
        interaction: 'medium',
        goal: 'study',
        special_needs: []
      },
      nodeCount: 3,
      durationMinutes: 30
    });

    expect(result.success).toBe(true);
    expect(result.eduflow_spec).toBeDefined();
  });
});
```

### 集成测试

```typescript
// __tests__/api/lessons/generate.test.ts

import { POST } from '@/app/api/lessons/generate/route';

describe('POST /api/lessons/generate', () => {
  it('should generate and save lesson', async () => {
    const req = new Request('http://localhost:3000/api/lessons/generate', {
      method: 'POST',
      body: JSON.stringify({
        title: 'Test',
        subject_tags: ['math'],
        learner_profile: { /* ... */ },
        settings: { node_count: 3, duration_minutes: 30 }
      })
    });

    const response = await POST(req);
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data.lesson_id).toBeDefined();
  });
});
```

---

**实施完成日期**: 2026-01-07
