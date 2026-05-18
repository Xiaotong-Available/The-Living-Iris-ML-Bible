# EduFlow实验系统 - UI设计规范

> **版本**: 1.0  
> **日期**: 2026-01-07

---

## 页面1: 教案生成器主页

### 路由
`/eduflow/generate`

### 布局结构

```tsx
<div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
  <Header />
  
  <main className="max-w-4xl mx-auto px-6 py-8">
    {/* Hero区域 */}
    <section className="text-center mb-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        🎯 AI教案生成器
      </h1>
      <p className="text-xl text-gray-600">
        用EduFlow技术，让AI成为你的教学设计助手
      </p>
    </section>

    {/* 步骤1: 描述知识点 */}
    <Card className="mb-8">
      <CardHeader>
        <h2>步骤 1/3: 描述知识点</h2>
      </CardHeader>
      <CardContent>
        <FormField label="知识点标题" required>
          <Input 
            placeholder="例如：PageRank算法的迭代更新原理"
            maxLength={200}
          />
        </FormField>
        
        <FormField label="详细描述（可选）">
          <Textarea 
            placeholder="讲解PageRank算法如何通过迭代计算网页重要性..."
            rows={4}
          />
        </FormField>
        
        <FormField label="学科领域">
          <MultiSelect
            options={['数学', '统计', '数据科学', '机器学习', '算法']}
            maxSelections={3}
          />
        </FormField>
      </CardContent>
    </Card>

    {/* 步骤2: 建模学情 */}
    <Card className="mb-8">
      <CardHeader>
        <h2>步骤 2/3: 建模学情</h2>
      </CardHeader>
      <CardContent>
        {/* 快速选择 */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">👥 使用预设模板</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <TemplateCard 
              title="本科新生"
              description="零基础入门"
              icon="🎓"
            />
            <TemplateCard 
              title="高年级"
              description="有基础深入"
              icon="📚"
            />
            <TemplateCard 
              title="研究生"
              description="深入研究"
              icon="🔬"
            />
            <TemplateCard 
              title="在职者"
              description="快速了解"
              icon="💼"
            />
          </div>
        </div>

        <Divider text="或" />

        {/* 自定义配置 */}
        <Collapsible 
          trigger="⚙️ 展开高级选项" 
          defaultOpen={false}
        >
          <CognitiveModelingPanel />
        </Collapsible>
      </CardContent>
    </Card>

    {/* 步骤3: 生成设置 */}
    <Card className="mb-8">
      <CardHeader>
        <h2>步骤 3/3: 生成设置</h2>
      </CardHeader>
      <CardContent>
        <FormField label="节点数量">
          <RadioGroup defaultValue="3">
            <Radio value="2">2个节点（快速版）</Radio>
            <Radio value="3">3个节点（推荐）</Radio>
          </RadioGroup>
        </FormField>

        <FormField label="课时时长">
          <RadioGroup defaultValue="30">
            <Radio value="20">20分钟</Radio>
            <Radio value="30">30分钟</Radio>
            <Radio value="45">45分钟</Radio>
          </RadioGroup>
        </FormField>

        <FormField label="教学风格">
          <Select defaultValue="academic">
            <option value="academic">学术严谨</option>
            <option value="casual">轻松活泼</option>
            <option value="case-driven">案例驱动</option>
          </Select>
        </FormField>
      </CardContent>
    </Card>

    {/* 生成按钮 */}
    <div className="text-center">
      <Button 
        size="lg" 
        className="px-12 py-4 text-lg"
        onClick={handleGenerate}
      >
        🚀 生成教案
      </Button>
    </div>
  </main>
</div>
```

### 关键组件

#### CognitiveModelingPanel

```tsx
<div className="space-y-6 p-6 bg-gray-50 rounded-lg">
  {/* 认知水平 */}
  <FormField label="认知水平">
    <Slider
      min={0}
      max={5}
      step={1}
      defaultValue={2}
      marks={[
        { value: 0, label: '记忆' },
        { value: 1, label: '理解' },
        { value: 2, label: '应用' },
        { value: 3, label: '分析' },
        { value: 4, label: '评价' },
        { value: 5, label: '创造' }
      ]}
    />
  </FormField>

  {/* 前置知识 */}
  <FormField label="前置知识掌握度">
    <Slider
      min={0}
      max={100}
      step={10}
      defaultValue={40}
      formatLabel={(v) => `${v}%`}
    />
  </FormField>

  {/* 难度偏好 */}
  <FormField label="难度偏好">
    <ButtonGroup>
      <Button variant="outline">入门</Button>
      <Button variant="solid">核心</Button>
      <Button variant="outline">挑战</Button>
    </ButtonGroup>
  </FormField>

  {/* 交互偏好 */}
  <FormField label="交互偏好">
    <ButtonGroup>
      <Button variant="outline">低</Button>
      <Button variant="solid">中</Button>
      <Button variant="outline">高</Button>
    </ButtonGroup>
  </FormField>

  {/* 学习目标 */}
  <FormField label="学习目标">
    <ButtonGroup>
      <Button variant="outline">快速了解</Button>
      <Button variant="solid">系统学习</Button>
      <Button variant="outline">精通掌握</Button>
    </ButtonGroup>
  </FormField>

  {/* 特殊需求 */}
  <FormField label="特殊需求">
    <CheckboxGroup>
      <Checkbox checked>可视化学习者</Checkbox>
      <Checkbox checked>实践型学习者</Checkbox>
      <Checkbox>理论型学习者</Checkbox>
      <Checkbox>对比学习者</Checkbox>
      <Checkbox>无障碍需求</Checkbox>
    </CheckboxGroup>
  </FormField>
</div>
```

---

## 页面2: 生成进度页

### 路由
`/eduflow/generate/progress`

### 布局结构

```tsx
<div className="min-h-screen bg-white flex items-center justify-center">
  <div className="max-w-2xl w-full px-6">
    {/* 标题 */}
    <div className="text-center mb-8">
      <div className="inline-block animate-bounce mb-4">
        🤖
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        AI正在生成教案...
      </h1>
      <p className="text-gray-600">
        预计需要 30-60 秒，请稍候
      </p>
    </div>

    {/* 进度条 */}
    <div className="mb-8">
      <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          className="absolute h-full bg-gradient-to-r from-blue-500 to-purple-500"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <div className="text-center mt-2 text-sm font-medium text-gray-700">
        {progress}%
      </div>
    </div>

    {/* 当前进度说明 */}
    <div className="bg-blue-50 rounded-lg p-6 mb-6">
      <div className="text-lg font-semibold text-blue-900 mb-2">
        当前进度: {currentStage}
      </div>
    </div>

    {/* 步骤列表 */}
    <div className="space-y-3">
      <StepItem 
        status="completed" 
        text="知识点分析完成"
      />
      <StepItem 
        status="completed" 
        text="教学工作流构建完成"
      />
      <StepItem 
        status="processing" 
        text="节点1: 引入PageRank背景 [生成中...]"
      />
      <StepItem 
        status="pending" 
        text="节点2: 迭代公式推导 [等待中]"
      />
      <StepItem 
        status="pending" 
        text="节点3: 收敛性分析 [等待中]"
      />
    </div>

    {/* 预计时间 */}
    <div className="text-center mt-8 text-sm text-gray-500">
      预计剩余时间: 约 {remainingTime} 秒
    </div>
  </div>
</div>
```

### StepItem 组件

```tsx
function StepItem({ status, text }: StepItemProps) {
  return (
    <div className="flex items-center gap-3">
      {status === 'completed' && (
        <CheckCircle className="w-5 h-5 text-green-500" />
      )}
      {status === 'processing' && (
        <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
      )}
      {status === 'pending' && (
        <Circle className="w-5 h-5 text-gray-300" />
      )}
      <span className={cn(
        "text-sm",
        status === 'completed' && "text-gray-700",
        status === 'processing' && "text-blue-700 font-medium",
        status === 'pending' && "text-gray-400"
      )}>
        {text}
      </span>
    </div>
  );
}
```

---

## 页面3: 教案预览页

### 路由
`/eduflow/lessons/[id]`

### 布局结构

```tsx
<div className="min-h-screen bg-gray-50">
  <Header />
  
  {/* 顶部操作栏 */}
  <div className="bg-white border-b sticky top-0 z-10">
    <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      <Button variant="ghost" onClick={goBack}>
        ← 返回
      </Button>
      <div className="flex gap-3">
        <Button variant="outline">保存到我的教案</Button>
        <Button variant="outline">导出</Button>
        <Button variant="outline">重新生成</Button>
      </div>
    </div>
  </div>

  <main className="max-w-6xl mx-auto px-6 py-8">
    {/* 教案头部 */}
    <header className="mb-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-3">
        📚 {lesson.title}
      </h1>
      <div className="flex items-center gap-4 text-sm text-gray-600">
        <span>生成时间: {formatDate(lesson.createdAt)}</span>
        <span>•</span>
        <span>节点数: {lesson.nodeCount}</span>
        <span>•</span>
        <span>时长: {lesson.durationMinutes}分钟</span>
      </div>
      <div className="flex gap-2 mt-3">
        {lesson.learnerProfile.tags.map(tag => (
          <Badge key={tag} variant="secondary">{tag}</Badge>
        ))}
      </div>
    </header>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* 左侧：工作流可视化 */}
      <div className="lg:col-span-1">
        <Card className="sticky top-24">
          <CardHeader>
            <h2>📊 教学工作流</h2>
          </CardHeader>
          <CardContent>
            <WorkflowDiagram 
              nodes={lesson.eduflowSpec.nodes}
              edges={lesson.eduflowSpec.edges}
            />
          </CardContent>
        </Card>
      </div>

      {/* 右侧：节点详情 */}
      <div className="lg:col-span-2 space-y-6">
        {lesson.eduflowSpec.nodes.map((node, index) => (
          <NodeDetailCard 
            key={node.node_id}
            node={node}
            index={index}
          />
        ))}

        {/* 评价区域 */}
        <Card>
          <CardHeader>
            <h2>💬 评价这个教案</h2>
          </CardHeader>
          <CardContent>
            <RatingForm lessonId={lesson.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  </main>
</div>
```

### NodeDetailCard 组件

```tsx
<Card>
  <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
    <div className="flex items-center justify-between">
      <h3 className="text-xl font-semibold">
        节点 {index + 1}: {node.kp}
      </h3>
      <Badge>{node.node_type}</Badge>
    </div>
    <div className="flex gap-4 mt-2 text-sm text-gray-600">
      <span>⏱️ {node.ped.duration_min}分钟</span>
      <span>📊 {node.ped.bloom_level}</span>
      <span>🎯 {node.ped.difficulty_level}</span>
    </div>
  </CardHeader>
  
  <CardContent className="space-y-4">
    {/* 学习目标 */}
    <Section title="🎯 学习目标">
      <ul className="list-disc list-inside space-y-1">
        {node.learning_objectives.map((obj, i) => (
          <li key={i}>{obj}</li>
        ))}
      </ul>
    </Section>

    {/* 教学活动 */}
    <Section title="📝 教学活动">
      <p className="text-gray-700">{node.teaching_activities}</p>
    </Section>

    {/* 视觉设计 */}
    <Section title="🎨 视觉设计">
      <ul className="list-disc list-inside space-y-1">
        {node.present.visual_intent.split('\n').map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </Section>

    {/* 交互方式 */}
    <Section title="🖱️ 交互方式">
      <p className="text-gray-700">{node.present.interaction_description}</p>
    </Section>

    {/* 评估方式 */}
    <Section title="✅ 评估方式">
      <p className="text-gray-700">{node.present.assessment_mode}</p>
    </Section>

    {/* 展开完整DSL */}
    <Collapsible trigger="📄 展开完整EduFlow DSL">
      <pre className="bg-gray-100 p-4 rounded text-xs overflow-x-auto">
        {JSON.stringify(node, null, 2)}
      </pre>
    </Collapsible>
  </CardContent>
</Card>
```

### RatingForm 组件

```tsx
<form onSubmit={handleSubmit} className="space-y-6">
  {/* 5维度评分 */}
  <div className="space-y-4">
    <RatingDimension 
      label="结构合理性"
      description="节点序列是否符合教学逻辑"
      value={ratings.structure}
      onChange={(v) => setRatings({...ratings, structure: v})}
    />
    <RatingDimension 
      label="内容质量"
      description="知识点讲解是否清晰、准确"
      value={ratings.content}
      onChange={(v) => setRatings({...ratings, content: v})}
    />
    <RatingDimension 
      label="适应性"
      description="是否匹配设定的学情"
      value={ratings.adaptation}
      onChange={(v) => setRatings({...ratings, adaptation: v})}
    />
    <RatingDimension 
      label="创新性"
      description="教学设计是否有新意"
      value={ratings.innovation}
      onChange={(v) => setRatings({...ratings, innovation: v})}
    />
    <RatingDimension 
      label="可用性"
      description="是否可以直接用于教学"
      value={ratings.usability}
      onChange={(v) => setRatings({...ratings, usability: v})}
    />
  </div>

  {/* 评论 */}
  <FormField label="评论（可选）">
    <Textarea 
      placeholder="分享你的想法..."
      rows={4}
      value={comment}
      onChange={(e) => setComment(e.target.value)}
    />
  </FormField>

  <Button type="submit" size="lg" className="w-full">
    提交评价
  </Button>
</form>
```

### RatingDimension 组件

```tsx
<div className="flex items-center justify-between">
  <div>
    <div className="font-medium text-gray-900">{label}</div>
    <div className="text-sm text-gray-500">{description}</div>
  </div>
  <StarRating value={value} onChange={onChange} />
</div>
```

---

## 页面4: 教案库

### 路由
`/eduflow/library`

### 布局结构

```tsx
<div className="min-h-screen bg-gray-50">
  <Header />
  
  <main className="max-w-7xl mx-auto px-6 py-8">
    <header className="flex items-center justify-between mb-8">
      <h1 className="text-3xl font-bold">📚 教案库</h1>
      <Button href="/eduflow/generate">
        ✨ 生成新教案
      </Button>
    </header>

    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* 左侧筛选器 */}
      <aside className="lg:col-span-1">
        <Card>
          <CardHeader>
            <h2>筛选器</h2>
          </CardHeader>
          <CardContent>
            <FilterPanel 
              filters={filters}
              onChange={setFilters}
            />
          </CardContent>
        </Card>
      </aside>

      {/* 右侧教案列表 */}
      <div className="lg:col-span-3">
        {/* 排序和统计 */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-gray-600">
            共 {totalCount} 个教案
          </div>
          <Select value={sortBy} onChange={setSortBy}>
            <option value="latest">最新</option>
            <option value="rating">最高分</option>
            <option value="popular">最热门</option>
          </Select>
        </div>

        {/* 教案卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {lessons.map(lesson => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>

        {/* 加载更多 */}
        {hasMore && (
          <div className="text-center mt-8">
            <Button 
              variant="outline" 
              onClick={loadMore}
              loading={loading}
            >
              加载更多
            </Button>
          </div>
        )}
      </div>
    </div>
  </main>
</div>
```

### LessonCard 组件

```tsx
<Card className="hover:shadow-lg transition-shadow cursor-pointer">
  <CardContent className="p-4">
    {/* 标题 */}
    <h3 className="font-semibold text-lg mb-2 line-clamp-2">
      {lesson.title}
    </h3>

    {/* 标签 */}
    <div className="flex flex-wrap gap-1 mb-3">
      {lesson.subjectTags.slice(0, 3).map(tag => (
        <Badge key={tag} size="sm" variant="secondary">
          {tag}
        </Badge>
      ))}
    </div>

    {/* 统计信息 */}
    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
      <div className="flex items-center gap-1">
        ⭐ {lesson.ratingAvg?.toFixed(1) || '-'}
      </div>
      <div className="flex items-center gap-1">
        📊 {lesson.nodeCount}节点
      </div>
      <div className="flex items-center gap-1">
        ⏱️ {lesson.durationMinutes}分
      </div>
    </div>

    {/* 生成信息 */}
    <div className="text-xs text-gray-500 border-t pt-3">
      <div>{lesson.creatorNickname}</div>
      <div>{formatTimeAgo(lesson.createdAt)}</div>
    </div>
  </CardContent>
</Card>
```

### FilterPanel 组件

```tsx
<div className="space-y-6">
  {/* 学科领域 */}
  <div>
    <h3 className="font-medium mb-2">学科领域</h3>
    <CheckboxGroup>
      <Checkbox>数学</Checkbox>
      <Checkbox>统计</Checkbox>
      <Checkbox>数据科学</Checkbox>
      <Checkbox>机器学习</Checkbox>
      <Checkbox>深度学习</Checkbox>
    </CheckboxGroup>
  </div>

  {/* 难度级别 */}
  <div>
    <h3 className="font-medium mb-2">难度级别</h3>
    <CheckboxGroup>
      <Checkbox>入门</Checkbox>
      <Checkbox>核心</Checkbox>
      <Checkbox>挑战</Checkbox>
    </CheckboxGroup>
  </div>

  {/* 评分范围 */}
  <div>
    <h3 className="font-medium mb-2">评分范围</h3>
    <div className="flex items-center gap-2">
      <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
    </div>
    <Slider
      min={1.0}
      max={5.0}
      step={0.5}
      range
      defaultValue={[4.0, 5.0]}
    />
  </div>

  {/* 节点数量 */}
  <div>
    <h3 className="font-medium mb-2">节点数量</h3>
    <CheckboxGroup>
      <Checkbox>2个</Checkbox>
      <Checkbox>3个</Checkbox>
      <Checkbox>4+个</Checkbox>
    </CheckboxGroup>
  </div>

  <Button variant="ghost" className="w-full">
    重置筛选
  </Button>
</div>
```

---

## 设计系统

### 颜色方案

```css
:root {
  /* Primary - 蓝色系 */
  --primary-50: #eff6ff;
  --primary-500: #3b82f6;
  --primary-600: #2563eb;
  --primary-700: #1d4ed8;

  /* Secondary - 紫色系 */
  --secondary-500: #8b5cf6;
  --secondary-600: #7c3aed;

  /* Success - 绿色 */
  --success-500: #10b981;
  
  /* Warning - 黄色 */
  --warning-500: #f59e0b;
  
  /* Error - 红色 */
  --error-500: #ef4444;

  /* Gray - 灰色系 */
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-600: #4b5563;
  --gray-900: #111827;
}
```

### 字体

```css
:root {
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: "Fira Code", "Courier New", monospace;
}
```

### 间距

```css
:root {
  --spacing-xs: 0.25rem;  /* 4px */
  --spacing-sm: 0.5rem;   /* 8px */
  --spacing-md: 1rem;     /* 16px */
  --spacing-lg: 1.5rem;   /* 24px */
  --spacing-xl: 2rem;     /* 32px */
  --spacing-2xl: 3rem;    /* 48px */
}
```

---

## 响应式设计

### 断点

```css
/* Mobile */
@media (max-width: 640px) { ... }

/* Tablet */
@media (min-width: 641px) and (max-width: 1024px) { ... }

/* Desktop */
@media (min-width: 1025px) { ... }
```

### 移动端适配要点

1. **教案生成器**: 3个步骤改为手风琴式展开
2. **工作流图**: 垂直布局，节点堆叠显示
3. **筛选器**: 底部弹出式抽屉
4. **教案卡片**: 单列网格

---

## 动画和过渡

### 页面切换

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3 }}
>
  {children}
</motion.div>
```

### 加载状态

```tsx
<motion.div
  animate={{ rotate: 360 }}
  transition={{ 
    duration: 1, 
    repeat: Infinity, 
    ease: "linear" 
  }}
>
  <Loader2 />
</motion.div>
```

---

**设计完成日期**: 2026-01-07
