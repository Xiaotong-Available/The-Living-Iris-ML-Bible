# EduFlow实验系统 - 产品设计概览

> **版本**: 1.0  
> **日期**: 2026-01-07  
> **目标**: 支持EduFlow论文实验，测试AI教案生成功能

---

## 📋 产品概述

### 产品定位

**EduFlow实验平台** - 一个支持AI辅助教案生成的实验系统，让教师通过简单的知识点描述和学情建模，快速生成结构化的教学工作流。

### 核心价值主张

1. **简化教案生成**：从知识点描述到结构化教案，一键生成
2. **精准学情建模**：通过可视化选项系统建模学习者认知区间
3. **社区共享学习**：查看和评价其他教师生成的教案
4. **实验数据收集**：为EduFlow论文提供真实使用数据和用户反馈

### 目标用户

- **主要用户**：参与实验的教师、教学设计师
- **次要用户**：教育研究人员、课程开发者

---

## 🚀 核心功能

### 功能1: 教案生成器 (Lesson Plan Generator)

**输入**:
- 知识点描述（自然语言）
- 学情信息（通过选项选择）
- 课时时长（默认20-30分钟）

**输出**:
- 2-3个节点的EduFlow教学工作流
- 每个节点包含：节点类型、学习目标、教学活动、视觉设计、交互方式、评估方式

**生成时间**: 30-60秒

---

### 功能2: 认知区间建模系统 (Cognitive Zone Modeling)

基于EduFlow论文的学习者状态模型，提供6个核心维度的可视化选项：

1. **学习者认知水平** (Bloom's Taxonomy): Remember → Understand → Apply → Analyze → Evaluate → Create
2. **前置知识掌握度**: 0% → 100% 滑块
3. **学习难度偏好**: 入门级/核心级/挑战级
4. **交互偏好**: 低交互/中等交互/高交互
5. **学习目标**: 快速了解/系统学习/精通掌握
6. **特殊需求**: 可视化/实践型/理论型/对比学习/无障碍

**预设模板**（快速选择）:
- 本科新生（零基础）
- 本科高年级（有基础）
- 研究生（深入研究）
- 在职人员（快速了解）

---

### 功能3: 教案库与社区

**展示维度**:
- 按时间/评分/学科/难度筛选
- 教案卡片：标题、生成者、评分、节点数、时长

**评价系统** (5维度评分，每个1-5星):
1. 结构合理性
2. 内容质量
3. 适应性
4. 创新性
5. 可用性

---

### 功能4: 教案预览与导出

**预览模式**:
- 工作流图可视化（节点+边）
- 节点详情展开
- 时间轴视图

**导出格式**:
- EduFlow JSON
- 教案PDF
- Markdown文档

---

## 🔄 用户流程

### 主流程：生成教案

```
[鸢尾花首页] 
  → 点击"AI教案生成器"入口
  → [教案生成页面]
     ├─ 步骤1: 描述知识点（标题+描述+学科）
     ├─ 步骤2: 建模学情（预设模板 或 自定义6维度）
     ├─ 步骤3: 生成设置（节点数/时长/风格）
     └─ 点击"生成教案"
  → [生成中...] 30-60秒
  → [教案预览页面]
     ├─ 工作流可视化
     ├─ 节点详情
     └─ 评价/保存/导出
```

### 辅助流程：浏览教案库

```
[鸢尾花首页/教案生成页]
  → 点击"教案库"标签
  → [教案库页面]
     ├─ 筛选器（学科/难度/评分/时间）
     ├─ 排序（最新/最热/最高分）
     └─ 教案卡片网格
  → 点击教案卡片
  → [教案详情页面]
     ├─ 完整内容
     ├─ 评价统计
     └─ 复制/导出
```

---

## 🎨 入口设计

### 鸢尾花首页新增入口

在现有首页导航栏添加：

```tsx
<nav className="main-nav">
  <Link href="/">首页</Link>
  <Link href="/books">图书</Link>
  <Link href="/eduflow" className="highlight">
    🎯 AI教案生成器
  </Link>
  {/* 现有链接... */}
</nav>
```

或在首页 Hero 区域添加显著入口卡片：

```tsx
<section className="hero-cards">
  <Card className="feature-card eduflow-card">
    <CardHeader>
      <h3>🤖 AI教案生成器</h3>
      <p>基于EduFlow技术，智能生成结构化教学工作流</p>
    </CardHeader>
    <CardContent>
      <ul>
        <li>✓ 30秒生成教案</li>
        <li>✓ 精准学情建模</li>
        <li>✓ 社区共享评价</li>
      </ul>
      <Button href="/eduflow/generate">立即体验</Button>
    </CardContent>
  </Card>
</section>
```

---

## 💾 数据模型核心

### 主要数据表

1. **lesson_plans** (教案表)
   - 基本信息：title, description, subject_tags
   - 学情配置：learner_profile (JSONB)
   - EduFlow工作流：eduflow_spec (JSONB)
   - 统计：rating_avg, rating_count, view_count

2. **lesson_ratings** (评价表)
   - 5维度评分：structure/content/adaptation/innovation/usability
   - 评论：comment (TEXT)
   - 关联：lesson_id, rater_id

3. **generation_logs** (生成日志 - 实验数据)
   - 输入参数、生成时长、token消耗
   - 状态：success/failed/timeout

---

## 🏗️ 技术架构

```
前端 (Next.js App Router)
  ├─ 教案生成器页面 (/eduflow/generate)
  ├─ 教案库页面 (/eduflow/library)
  └─ 教案详情页面 (/eduflow/lessons/[id])

后端 API
  ├─ POST /api/lessons/generate - 生成教案
  ├─ GET /api/lessons - 获取列表
  ├─ GET /api/lessons/[id] - 获取详情
  └─ POST /api/lessons/[id]/ratings - 提交评价

EduFlow Agent (Python)
  ├─ 位置: d:\visualize-ml-book4\EduFlow
  ├─ 输入: JSON (知识点+学情)
  └─ 输出: EduFlow DSL JSON

数据库 (PostgreSQL)
  ├─ lesson_plans表
  ├─ lesson_ratings表
  └─ generation_logs表
```

---

## 📊 实验数据收集

### 收集维度

1. **用户行为数据**
   - 生成次数、重新生成频率
   - 预设模板 vs 自定义配置比例
   - 教案库浏览模式

2. **生成质量数据**
   - 生成成功率、平均时长
   - 5维度评分分布
   - 节点类型/认知水平分布

3. **对比实验数据** (A/B测试)
   - EduFlow DSL vs 传统prompt
   - 结构合理性、适应性、满意度对比

### 支持论文研究问题

- **RQ1**: 结构明确性 - 对比EduFlow vs 传统方法
- **RQ2**: 适应性 - 学情配置 vs 适应性评分相关性
- **RQ3**: 控制力 - 教师满意度、可用性评分

---

## 🚦 实施路线图

### Phase 1: MVP开发（2-3周）
- 教案生成器UI
- 认知区间建模（6维度）
- EduFlow agent集成
- 教案预览
- 基础数据库

### Phase 2: 社区功能（1-2周）
- 教案库页面
- 筛选/排序
- 评价系统
- 详情页

### Phase 3: 实验优化（1周）
- 数据埋点
- A/B测试
- 导出API

### Phase 4: 部署（1周）
- 生产部署
- 性能优化
- 用户文档

---

## 📈 成功指标

### 产品指标
- 生成成功率: ≥ 95%
- 平均生成时间: ≤ 60秒
- 用户完成率: ≥ 80%
- 平均评分: ≥ 4.0/5.0

### 实验指标
- RQ1: EduFlow结构评分显著高于传统
- RQ2: 学情配置与适应性评分正相关(r>0.6)
- RQ3: 教师满意度 ≥ 4.2/5.0

---

## 📁 详细文档

完整设计文档已拆分为以下文件：

1. `PRODUCT_DESIGN_OVERVIEW.md` (本文件) - 产品概览
2. `UI_DESIGN_SPECS.md` - 详细UI设计规范
3. `DATA_MODEL_SPECS.md` - 数据模型和API设计
4. `COGNITIVE_MODELING_SYSTEM.md` - 认知区间建模详细说明
5. `IMPLEMENTATION_GUIDE.md` - 技术实现指南

---

**设计完成日期**: 2026-01-07  
**设计师**: Claude (Product Manager Mode)  
**状态**: 待评审
