# EduFlow实验系统 - 数据模型与API规范

> **版本**: 1.0  
> **日期**: 2026-01-07

---

## 数据库表设计

### 表1: lesson_plans (教案表)

```sql
CREATE TABLE lesson_plans (
    -- 主键
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- 基本信息
    title VARCHAR(200) NOT NULL,
    description TEXT,
    subject_tags VARCHAR(50)[],
    
    -- 生成者信息
    creator_id UUID REFERENCES users(id),
    creator_nickname VARCHAR(50),
    
    -- 学情建模
    learner_profile JSONB NOT NULL,
    
    -- 生成设置
    node_count INT NOT NULL DEFAULT 3,
    duration_minutes INT NOT NULL DEFAULT 30,
    teaching_style VARCHAR(50),
    
    -- EduFlow工作流
    eduflow_spec JSONB NOT NULL,
    
    -- 统计信息
    view_count INT DEFAULT 0,
    rating_avg DECIMAL(3,2),
    rating_count INT DEFAULT 0,
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    -- 约束
    CONSTRAINT valid_node_count CHECK (node_count BETWEEN 2 AND 5),
    CONSTRAINT valid_rating CHECK (rating_avg IS NULL OR (rating_avg >= 1.0 AND rating_avg <= 5.0))
);

-- 索引
CREATE INDEX idx_lesson_plans_creator ON lesson_plans(creator_id);
CREATE INDEX idx_lesson_plans_created ON lesson_plans(created_at DESC);
CREATE INDEX idx_lesson_plans_rating ON lesson_plans(rating_avg DESC NULLS LAST);
CREATE INDEX idx_lesson_plans_tags ON lesson_plans USING GIN(subject_tags);
CREATE INDEX idx_lesson_plans_profile ON lesson_plans USING GIN(learner_profile);
```

#### learner_profile JSON结构

```json
{
  "bloom_level": "apply",
  "prior_knowledge": 40,
  "difficulty": "core",
  "interaction": "medium",
  "goal": "study",
  "special_needs": ["visual", "practical"]
}
```

#### eduflow_spec JSON结构

```json
{
  "lesson_id": "L-20260107-001",
  "title": "PageRank算法的迭代更新原理",
  "nodes": [
    {
      "node_id": "L1-N01",
      "node_type": "intro",
      "kp": "[KP01] PageRank历史背景",
      "ped": {
        "knowledge_type": "factual",
        "bloom_level": "remember",
        "difficulty_level": "intro",
        "duration_min": 10,
        "theory_tags": ["constructivism"]
      },
      "present": {
        "presentation_mode": "timeline",
        "interaction_level": "low",
        "assessment_mode": "none",
        "visual_intent": "展示Google发展历程和简单网络图",
        "presentation_guidance": {
          "visuals": ["timeline", "network_graph"],
          "interactions": ["click_to_explore"],
          "examples": []
        }
      },
      "adapt": {
        "prerequisite_nodes": [],
        "next_nodes": ["L1-N02"],
        "adaptive_params": {}
      }
    }
  ],
  "edges": [
    {"from": "L1-N01", "to": "L1-N02"},
    {"from": "L1-N02", "to": "L1-N03"}
  ]
}
```

---

### 表2: lesson_ratings (教案评价表)

```sql
CREATE TABLE lesson_ratings (
    -- 主键
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- 关联
    lesson_id UUID NOT NULL REFERENCES lesson_plans(id) ON DELETE CASCADE,
    rater_id UUID NOT NULL REFERENCES users(id),
    
    -- 5维度评分 (1-5)
    structure_score INT NOT NULL,
    content_score INT NOT NULL,
    adaptation_score INT NOT NULL,
    innovation_score INT NOT NULL,
    usability_score INT NOT NULL,
    
    -- 综合评分 (自动计算)
    overall_score DECIMAL(3,2) NOT NULL,
    
    -- 评论
    comment TEXT,
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    -- 约束
    UNIQUE(lesson_id, rater_id),
    CONSTRAINT valid_structure CHECK (structure_score BETWEEN 1 AND 5),
    CONSTRAINT valid_content CHECK (content_score BETWEEN 1 AND 5),
    CONSTRAINT valid_adaptation CHECK (adaptation_score BETWEEN 1 AND 5),
    CONSTRAINT valid_innovation CHECK (innovation_score BETWEEN 1 AND 5),
    CONSTRAINT valid_usability CHECK (usability_score BETWEEN 1 AND 5),
    CONSTRAINT valid_overall CHECK (overall_score BETWEEN 1.0 AND 5.0)
);

-- 索引
CREATE INDEX idx_ratings_lesson ON lesson_ratings(lesson_id);
CREATE INDEX idx_ratings_rater ON lesson_ratings(rater_id);
CREATE INDEX idx_ratings_score ON lesson_ratings(overall_score DESC);
```

#### 触发器: 更新教案平均分

```sql
CREATE OR REPLACE FUNCTION update_lesson_rating_avg()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE lesson_plans
    SET 
        rating_avg = (
            SELECT AVG(overall_score)
            FROM lesson_ratings
            WHERE lesson_id = NEW.lesson_id
        ),
        rating_count = (
            SELECT COUNT(*)
            FROM lesson_ratings
            WHERE lesson_id = NEW.lesson_id
        ),
        updated_at = NOW()
    WHERE id = NEW.lesson_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_rating
AFTER INSERT OR UPDATE ON lesson_ratings
FOR EACH ROW
EXECUTE FUNCTION update_lesson_rating_avg();
```

---

### 表3: users (用户表)

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    nickname VARCHAR(50) NOT NULL,
    role VARCHAR(20) DEFAULT 'teacher',
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
```

---

### 表4: generation_logs (生成日志表)

用于实验数据分析。

```sql
CREATE TABLE generation_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- 关联
    lesson_id UUID REFERENCES lesson_plans(id),
    user_id UUID NOT NULL REFERENCES users(id),
    
    -- 输入参数
    input_params JSONB NOT NULL,
    
    -- 生成过程
    generation_duration_seconds INT,
    llm_model VARCHAR(100),
    prompt_tokens INT,
    completion_tokens INT,
    
    -- 状态
    status VARCHAR(20),
    error_message TEXT,
    
    -- 时间戳
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_generation_logs_user ON generation_logs(user_id);
CREATE INDEX idx_generation_logs_status ON generation_logs(status);
CREATE INDEX idx_generation_logs_created ON generation_logs(created_at DESC);
```

#### input_params JSON结构

```json
{
  "title": "PageRank算法的迭代更新原理",
  "description": "讲解PageRank算法...",
  "subject_tags": ["数据科学", "图论"],
  "learner_profile": {
    "bloom_level": "apply",
    "prior_knowledge": 40,
    "difficulty": "core"
  },
  "settings": {
    "node_count": 3,
    "duration_minutes": 30,
    "teaching_style": "academic"
  }
}
```

---

## API端点设计

### API 1: 生成教案

```http
POST /api/lessons/generate
```

#### 请求体

```typescript
interface GenerateRequest {
  title: string;                    // 必填，最长200字符
  description?: string;             // 可选
  subject_tags: string[];           // 必填，最多3个
  learner_profile: {
    bloom_level: 'remember' | 'understand' | 'apply' | 'analyze' | 'evaluate' | 'create';
    prior_knowledge: number;        // 0-100
    difficulty: 'intro' | 'core' | 'challenge';
    interaction: 'low' | 'medium' | 'high';
    goal: 'survey' | 'study' | 'master';
    special_needs?: string[];       // 可选
  };
  settings: {
    node_count: 2 | 3;              // 默认3
    duration_minutes: 20 | 30 | 45; // 默认30
    teaching_style?: 'academic' | 'casual' | 'case-driven';
  };
}
```

#### 响应体

```typescript
interface GenerateResponse {
  lesson_id: string;
  eduflow_spec: EduFlowSpec;
  generation_metrics: {
    duration_seconds: number;
    model_used: string;
    tokens_used: number;
  };
  created_at: string;
}

interface EduFlowSpec {
  lesson_id: string;
  title: string;
  nodes: EduFlowNode[];
  edges: { from: string; to: string }[];
}

interface EduFlowNode {
  node_id: string;
  node_type: 'intro' | 'concept_explain' | 'example_walkthrough' | 'guided_practice' | 'summary';
  kp: string;
  ped: {
    knowledge_type: string;
    bloom_level: string;
    difficulty_level: string;
    duration_min: number;
    theory_tags: string[];
  };
  present: {
    presentation_mode: string;
    interaction_level: string;
    assessment_mode: string;
    visual_intent: string;
    presentation_guidance: any;
  };
  adapt: {
    prerequisite_nodes: string[];
    next_nodes: string[];
    adaptive_params: any;
  };
}
```

#### 错误响应

```typescript
interface ErrorResponse {
  error: string;
  message: string;
  status_code: number;
}

// 示例
{
  "error": "generation_timeout",
  "message": "教案生成超时，请稍后重试",
  "status_code": 504
}
```

---

### API 2: 获取教案列表

```http
GET /api/lessons
```

#### 查询参数

```typescript
interface ListQuery {
  page?: number;                    // 默认1
  limit?: number;                   // 默认12, 最大50
  sort?: 'latest' | 'rating' | 'popular'; // 默认latest
  subject?: string;                 // 逗号分隔，例如 "数学,统计"
  difficulty?: string;              // 逗号分隔，例如 "intro,core"
  min_rating?: number;              // 1.0-5.0
  node_count?: number;              // 2,3,4...
}
```

#### 响应体

```typescript
interface ListResponse {
  lessons: LessonSummary[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    total_pages: number;
  };
}

interface LessonSummary {
  id: string;
  title: string;
  subject_tags: string[];
  creator_nickname: string;
  learner_profile: {
    bloom_level: string;
    difficulty: string;
    goal: string;
  };
  node_count: number;
  duration_minutes: number;
  rating_avg: number | null;
  rating_count: number;
  view_count: number;
  created_at: string;
}
```

---

### API 3: 获取教案详情

```http
GET /api/lessons/:id
```

#### 响应体

```typescript
interface LessonDetail {
  id: string;
  title: string;
  description: string;
  subject_tags: string[];
  creator_id: string;
  creator_nickname: string;
  learner_profile: LearnerProfile;
  node_count: number;
  duration_minutes: number;
  teaching_style: string;
  eduflow_spec: EduFlowSpec;
  rating_avg: number | null;
  rating_count: number;
  view_count: number;
  created_at: string;
  updated_at: string;
}
```

---

### API 4: 提交评价

```http
POST /api/lessons/:id/ratings
```

#### 请求体

```typescript
interface RatingRequest {
  structure_score: number;      // 1-5
  content_score: number;        // 1-5
  adaptation_score: number;     // 1-5
  innovation_score: number;     // 1-5
  usability_score: number;      // 1-5
  comment?: string;             // 可选
}
```

#### 响应体

```typescript
interface RatingResponse {
  rating_id: string;
  overall_score: number;        // 自动计算的平均分
  created_at: string;
}
```

---

### API 5: 获取教案评价列表

```http
GET /api/lessons/:id/ratings
```

#### 查询参数

```typescript
interface RatingsQuery {
  page?: number;
  limit?: number;
}
```

#### 响应体

```typescript
interface RatingsResponse {
  ratings: Rating[];
  pagination: {
    total: number;
    page: number;
    limit: number;
  };
  statistics: {
    avg_structure: number;
    avg_content: number;
    avg_adaptation: number;
    avg_innovation: number;
    avg_usability: number;
    overall_avg: number;
  };
}

interface Rating {
  id: string;
  rater_nickname: string;
  structure_score: number;
  content_score: number;
  adaptation_score: number;
  innovation_score: number;
  usability_score: number;
  overall_score: number;
  comment: string;
  created_at: string;
}
```

---

### API 6: 导出实验数据 (管理员)

```http
GET /api/admin/export/experiment-data
```

#### 查询参数

```typescript
interface ExportQuery {
  start_date: string;           // ISO 8601格式
  end_date: string;
  format: 'csv' | 'json';
  include_ratings?: boolean;
  include_logs?: boolean;
}
```

#### 响应

返回文件下载或JSON数据。

---

## 数据库迁移脚本

### 初始化脚本

```sql
-- migrations/001_initial_schema.sql

-- 创建用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    nickname VARCHAR(50) NOT NULL,
    role VARCHAR(20) DEFAULT 'teacher',
    created_at TIMESTAMP DEFAULT NOW()
);

-- 创建教案表
CREATE TABLE lesson_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    description TEXT,
    subject_tags VARCHAR(50)[],
    creator_id UUID REFERENCES users(id),
    creator_nickname VARCHAR(50),
    learner_profile JSONB NOT NULL,
    node_count INT NOT NULL DEFAULT 3,
    duration_minutes INT NOT NULL DEFAULT 30,
    teaching_style VARCHAR(50),
    eduflow_spec JSONB NOT NULL,
    view_count INT DEFAULT 0,
    rating_avg DECIMAL(3,2),
    rating_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    CONSTRAINT valid_node_count CHECK (node_count BETWEEN 2 AND 5),
    CONSTRAINT valid_rating CHECK (rating_avg IS NULL OR (rating_avg >= 1.0 AND rating_avg <= 5.0))
);

-- 创建评价表
CREATE TABLE lesson_ratings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL REFERENCES lesson_plans(id) ON DELETE CASCADE,
    rater_id UUID NOT NULL REFERENCES users(id),
    structure_score INT NOT NULL,
    content_score INT NOT NULL,
    adaptation_score INT NOT NULL,
    innovation_score INT NOT NULL,
    usability_score INT NOT NULL,
    overall_score DECIMAL(3,2) NOT NULL,
    comment TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(lesson_id, rater_id),
    CONSTRAINT valid_structure CHECK (structure_score BETWEEN 1 AND 5),
    CONSTRAINT valid_content CHECK (content_score BETWEEN 1 AND 5),
    CONSTRAINT valid_adaptation CHECK (adaptation_score BETWEEN 1 AND 5),
    CONSTRAINT valid_innovation CHECK (innovation_score BETWEEN 1 AND 5),
    CONSTRAINT valid_usability CHECK (usability_score BETWEEN 1 AND 5),
    CONSTRAINT valid_overall CHECK (overall_score BETWEEN 1.0 AND 5.0)
);

-- 创建生成日志表
CREATE TABLE generation_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES lesson_plans(id),
    user_id UUID NOT NULL REFERENCES users(id),
    input_params JSONB NOT NULL,
    generation_duration_seconds INT,
    llm_model VARCHAR(100),
    prompt_tokens INT,
    completion_tokens INT,
    status VARCHAR(20),
    error_message TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_lesson_plans_creator ON lesson_plans(creator_id);
CREATE INDEX idx_lesson_plans_created ON lesson_plans(created_at DESC);
CREATE INDEX idx_lesson_plans_rating ON lesson_plans(rating_avg DESC NULLS LAST);
CREATE INDEX idx_lesson_plans_tags ON lesson_plans USING GIN(subject_tags);
CREATE INDEX idx_lesson_plans_profile ON lesson_plans USING GIN(learner_profile);
CREATE INDEX idx_ratings_lesson ON lesson_ratings(lesson_id);
CREATE INDEX idx_ratings_rater ON lesson_ratings(rater_id);
CREATE INDEX idx_ratings_score ON lesson_ratings(overall_score DESC);
CREATE INDEX idx_generation_logs_user ON generation_logs(user_id);
CREATE INDEX idx_generation_logs_status ON generation_logs(status);
CREATE INDEX idx_generation_logs_created ON generation_logs(created_at DESC);

-- 创建触发器
CREATE OR REPLACE FUNCTION update_lesson_rating_avg()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE lesson_plans
    SET 
        rating_avg = (
            SELECT AVG(overall_score)
            FROM lesson_ratings
            WHERE lesson_id = NEW.lesson_id
        ),
        rating_count = (
            SELECT COUNT(*)
            FROM lesson_ratings
            WHERE lesson_id = NEW.lesson_id
        ),
        updated_at = NOW()
    WHERE id = NEW.lesson_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_rating
AFTER INSERT OR UPDATE ON lesson_ratings
FOR EACH ROW
EXECUTE FUNCTION update_lesson_rating_avg();
```

---

## 数据验证规则

### 服务端验证

```typescript
// 教案生成请求验证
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

// 评价请求验证
const ratingRequestSchema = z.object({
  structure_score: z.number().int().min(1).max(5),
  content_score: z.number().int().min(1).max(5),
  adaptation_score: z.number().int().min(1).max(5),
  innovation_score: z.number().int().min(1).max(5),
  usability_score: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional()
});
```

---

**文档完成日期**: 2026-01-07
