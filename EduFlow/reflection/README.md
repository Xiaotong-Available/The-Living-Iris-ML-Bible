# EduFlow实验系统 - 快速开始指南

## 系统概述

EduFlow实验系统是一个支持AI辅助教案生成的实验平台，用于验证EduFlow论文的核心假设。

## 功能特性

- 🎯 **AI教案生成器**: 通过自然语言描述生成结构化教学工作流
- 📊 **认知区间建模**: 6维度学情建模系统
- 📚 **教案库**: 浏览和评价社区生成的教案
- ⭐ **5维评价系统**: 多维度评估教案质量

## 快速开始

### 1. 环境准备

**前置要求**:
- Node.js 18+
- Python 3.10+
- PostgreSQL 15+

**安装依赖**:
```bash
# 安装Node.js依赖
npm install

# 安装Python依赖（如果使用完整Agent）
cd EduFlow
pip install openai langchain
```

### 2. 配置环境变量

复制`.env.example`为`.env`并配置：

```bash
cp .env.example .env
```

编辑`.env`文件：
```env
# 数据库连接（必填）
DATABASE_URL="postgresql://user:password@localhost:5432/eduflow_db"

# OpenAI API Key（如果使用LLM生成）
OPENAI_API_KEY="sk-your-key-here"

# EduFlow Agent路径
EDUFLOW_AGENT_PATH="D:/visualize-ml-book4/EduFlow"
PYTHON_PATH="python"
```

### 3. 初始化数据库

```bash
# 生成Prisma客户端
npx prisma generate

# 创建数据库（使用Prisma Dev）
npx prisma dev

# 或手动创建数据库后运行迁移
npx prisma migrate deploy
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问: http://localhost:3000/eduflow/generate

## 项目结构

```
visualize-ml-book4/
├── app/
│   ├── eduflow/
│   │   ├── generate/         # 教案生成器页面
│   │   ├── library/          # 教案库页面
│   │   └── lessons/[id]/     # 教案详情页面
│   └── api/
│       └── lessons/          # API端点
│           ├── generate/     # 生成教案
│           ├── route.ts      # 教案列表
│           └── [id]/         # 教案详情和评价
├── lib/
│   ├── db/
│   │   └── prisma.ts        # Prisma客户端
│   ├── services/
│   │   └── eduflow-agent.service.ts  # Agent集成
│   ├── types/
│   │   └── eduflow.ts       # TypeScript类型
│   └── utils/
│       └── validation.ts    # 数据验证
├── prisma/
│   └── schema.prisma        # 数据库Schema
└── EduFlow/
    ├── generate_lesson.py   # Python生成脚本
    └── output/              # 生成结果目录
```

## 使用流程

### 1. 生成教案

1. 访问 `/eduflow/generate`
2. 填写知识点标题和描述
3. 选择学科标签
4. 建模学情（6个维度）
5. 设置生成参数
6. 点击"生成教案"
7. 等待30-60秒
8. 跳转到教案详情页

### 2. 浏览教案库

1. 访问 `/eduflow/library`
2. 按最新/最高分/最热门排序
3. 点击教案卡片查看详情

### 3. 评价教案

1. 在教案详情页点击"我要评价"
2. 对5个维度打分（1-5星）
3. 可选填写评论
4. 提交评价

## API文档

### 生成教案

```http
POST /api/lessons/generate
Content-Type: application/json

{
  "title": "PageRank算法原理",
  "description": "讲解PageRank的迭代计算",
  "subject_tags": ["数据科学", "算法"],
  "learner_profile": {
    "bloom_level": "apply",
    "prior_knowledge": 40,
    "difficulty": "core",
    "interaction": "medium",
    "goal": "study",
    "special_needs": ["visual"]
  },
  "settings": {
    "node_count": 3,
    "duration_minutes": 30,
    "teaching_style": "academic"
  }
}
```

### 获取教案列表

```http
GET /api/lessons?page=1&limit=12&sort=latest
```

### 获取教案详情

```http
GET /api/lessons/{lesson_id}
```

### 提交评价

```http
POST /api/lessons/{lesson_id}/ratings
Content-Type: application/json

{
  "structure_score": 5,
  "content_score": 4,
  "adaptation_score": 5,
  "innovation_score": 4,
  "usability_score": 5,
  "comment": "教案设计很合理"
}
```

## 开发指南

### 修改Agent生成逻辑

编辑 `EduFlow/generate_lesson.py`，实现真实的LLM调用：

```python
# 示例：调用OpenAI API
import openai

def generate_with_llm(input_data):
    response = openai.ChatCompletion.create(
        model="gpt-4",
        messages=[
            {"role": "system", "content": "你是EduFlow教案生成助手"},
            {"role": "user", "content": build_prompt(input_data)}
        ]
    )
    return parse_response(response)
```

### 添加新的认知建模维度

1. 修改 `lib/types/eduflow.ts`
2. 更新 `lib/utils/validation.ts`
3. 修改 `app/eduflow/generate/page.tsx`

### 自定义评价维度

1. 修改 `prisma/schema.prisma`
2. 运行 `npx prisma migrate dev`
3. 更新评价表单UI

## 故障排查

### 数据库连接失败

```bash
# 检查PostgreSQL是否运行
psql -U postgres

# 确认DATABASE_URL正确
echo $DATABASE_URL
```

### Prisma客户端未生成

```bash
npx prisma generate
```

### Python脚本执行失败

```bash
# 测试Python环境
python EduFlow/generate_lesson.py EduFlow/test_input.json

# 检查输出目录权限
ls -la EduFlow/output/
```

### 生成超时

- 检查EduFlow Agent脚本是否正常运行
- 增加timeout时间（在`eduflow-agent.service.ts`中）
- 查看服务器日志

## 实验数据收集

系统自动记录：
- 生成日志（`generation_logs`表）
- 评价数据（`lesson_ratings`表）
- 浏览统计（`view_count`字段）

导出实验数据：
```bash
# 导出所有教案
npx prisma studio

# 或使用SQL导出
psql -d eduflow_db -c "SELECT * FROM lesson_plans" -o lessons.csv
```

## 常见问题

**Q: 如何重置数据库？**
```bash
npx prisma migrate reset
```

**Q: 如何添加测试用户？**
```sql
INSERT INTO users (email, nickname, role) 
VALUES ('test@example.com', '测试用户', 'teacher');
```

**Q: 生成的教案保存在哪里？**
- 数据库: `lesson_plans`表
- Agent输出: `EduFlow/output/`目录

## 贡献指南

1. Fork项目
2. 创建功能分支
3. 提交PR

## 许可证

MIT License

## 联系方式

- 论文: `EduFlow/EduFlow.md`
- 设计文档: `EduFlow/PRODUCT_DESIGN_OVERVIEW.md`
