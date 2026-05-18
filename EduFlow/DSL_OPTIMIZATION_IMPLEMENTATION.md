# DSL 标签优化实施总结

## 已完成的改进

### 1. 数据模型更新 ✅

**文件**: `app/models.py`

#### 新增字段

```python
class WhatYouDo(BaseModel):
    """用户交互操作描述（用户友好）"""
    action: str        # 用户会做什么操作
    observe: str       # 用户会观察到什么
    explore: Optional[str]  # 用户可以探索什么

class EduFlowNode(BaseModel):
    # 用户友好字段（新增）
    reveal_rule: Optional[str]           # 核心规则/因果关系
    what_you_see: Optional[List[str]]    # 可视化内容列表
    what_you_do: Optional[WhatYouDo]     # 交互操作描述
    
    # 技术字段（保持不变，供 Agent 使用）
    knowledge_type: KnowledgeType
    bloom_level: BloomLevel
    presentation_mode: PresentationMode
    # ... 其他技术字段
```

#### 字段分组

- **基础字段**: node_id, title, learning_goal, duration_min
- **用户友好字段**: reveal_rule, what_you_see, what_you_do
- **技术实现字段**: knowledge_type, bloom_level, theory_tags, agent_hooks 等

### 2. Planner Agent 更新 ✅

**文件**: `app/agents/planner_base.py`

#### Prompt 新增要求

```
【微颗粒 DSL 约束】
3. **用户友好字段（必填）**：
   - `reveal_rule`：用一句话说明本节点要让学生理解的核心规则/因果关系
   - `what_you_see`：列出用户会看到的可视化内容
   - `what_you_do`：描述用户的交互操作
     * `action`: 用户会做什么操作
     * `observe`: 用户会观察到什么
     * `explore`（可选）: 用户可以探索什么
```

### 3. 工具函数创建 ✅

**文件**: `app/utils/node_display.py`

#### 核心函数

```python
# 1. 获取用户可见字段
get_user_visible_fields(node: EduFlowNode) -> Dict[str, Any]

# 2. 获取技术字段
get_hidden_technical_fields(node: EduFlowNode) -> Dict[str, Any]

# 3. 格式化为双层结构
format_node_for_display(node: EduFlowNode) -> Dict[str, Any]
# 返回: {"user_info": {...}, "_internal": {...}}

# 4. 生成节点卡片 Markdown
generate_node_card_markdown(node: EduFlowNode) -> str

# 5. 术语自然语言化
get_user_friendly_difficulty(difficulty: DifficultyLevel) -> str
# "intro" -> "入门", "core" -> "进阶", "challenge" -> "挑战"

get_user_friendly_interaction(interaction_level: InteractionLevel) -> str
# "medium" -> "适度互动（操作观察）"
```

### 4. 示例文档 ✅

**文件**: `examples/node_example_optimized.json`

包含 3 个完整节点示例，展示如何使用新字段。

---

## 使用指南

### 前端开发者

#### 1. 获取用户友好数据

```typescript
// Next.js API 路由
import { get_user_visible_fields } from '@/EduFlow/app/utils/node_display';

export async function GET(request: Request) {
  const node = await fetchNodeFromDB(nodeId);
  
  // 仅返回用户可见字段
  const userInfo = get_user_visible_fields(node);
  
  return Response.json(userInfo);
}
```

#### 2. 展示节点卡片

```tsx
interface NodeCardProps {
  node: {
    title: string;
    duration_min: number;
    difficulty: string;  // "入门" | "进阶" | "挑战"
    learning_goal: string;
    reveal_rule?: string;
    what_you_see?: string[];
    what_you_do?: {
      action: string;
      observe: string;
      explore?: string;
    };
  };
}

function NodeCard({ node }: NodeCardProps) {
  return (
    <div className="border rounded-lg p-6">
      <h2>{node.title}</h2>
      <div className="text-sm text-gray-600">
        ⏱️ {node.duration_min} 分钟 | 💡 {node.difficulty}
      </div>
      
      {node.reveal_rule && (
        <div className="mt-4">
          <strong>💡 核心规则</strong>
          <p>{node.reveal_rule}</p>
        </div>
      )}
      
      {node.what_you_see && (
        <div className="mt-4">
          <strong>👁️ 你会看到</strong>
          <ul>
            {node.what_you_see.map(item => <li>{item}</li>)}
          </ul>
        </div>
      )}
      
      {node.what_you_do && (
        <div className="mt-4">
          <strong>🎮 你会做什么</strong>
          <p><strong>操作:</strong> {node.what_you_do.action}</p>
          <p><strong>观察:</strong> {node.what_you_do.observe}</p>
        </div>
      )}
    </div>
  );
}
```

### 后端开发者

#### 1. 生成教案时自动填充

Planner Agent 现在会自动生成这些字段，无需额外处理。

#### 2. 数据库存储

```python
# 保持向后兼容
node_data = {
    # 必填字段
    "node_id": "L1-N01",
    "title": "为什么 Google 搜索更准确？",
    "learning_goal": "理解网页重要性判定规则",
    
    # 新增用户友好字段（可选）
    "reveal_rule": "重要网页 = 被更多重要网页链接",
    "what_you_see": ["搜索结果对比", "链接网络图"],
    "what_you_do": {
        "action": "点击不同网页节点",
        "observe": "观察排名分数计算"
    },
    
    # 技术字段
    "knowledge_type": "concept",
    "bloom_level": "understand",
    # ...
}
```

---

## 迁移指南

### 对于现有教案

旧的教案**无需修改**，新字段都是 `Optional`，系统会自动兼容：

```python
# 旧节点（仍然有效）
{
    "node_id": "L1-N01",
    "title": "...",
    "knowledge_type": "concept",
    "visual_intent": "展示概念图",
    # 缺少 reveal_rule, what_you_see, what_you_do
}

# 前端处理
user_info = get_user_visible_fields(node)
# reveal_rule = None
# what_you_see = []
# what_you_do = None
```

### 对于新教案

使用 Planner Agent 生成时，会自动包含新字段：

```bash
POST /api/lessons/generate
{
  "title": "PageRank 算法",
  "description": "...",
  "dsl_version": "v2"  # 使用新版本
}
```

---

## 前端展示优化建议

### 隐藏的技术字段

以下字段**不应该**在前端展示：

- ❌ `knowledge_type`: "concept"
- ❌ `bloom_level`: "understand"
- ❌ `theory_tags`: ["curiosity_trigger"]
- ❌ `agent_hooks`: {"html_agent": true}
- ❌ `presentation_mode`: "concept_map"
- ❌ `interaction_level`: "medium"

### 应该展示的信息

- ✅ `title`: "为什么 Google 搜索更准确？"
- ✅ `duration_min`: 5
- ✅ `difficulty`: "入门"（自动转换）
- ✅ `learning_goal`: "理解网页重要性判定规则"
- ✅ `reveal_rule`: "重要网页 = 被更多重要网页链接"
- ✅ `what_you_see`: ["搜索结果对比", "链接网络图"]
- ✅ `what_you_do`: {...}

---

## 测试

### 1. 生成新教案

```bash
cd EduFlow
python generate_lesson.py \
  --title "PageRank 算法入门" \
  --description "理解搜索引擎排名算法" \
  --duration 30 \
  --dsl-version v2
```

### 2. 验证字段

```python
from app.models import EduFlowNode
from app.utils.node_display import get_user_visible_fields
import json

# 加载生成的教案
with open('teaching_outputs/lesson_library/L001/nodes.json') as f:
    nodes = json.load(f)

for node_data in nodes:
    node = EduFlowNode(**node_data)
    
    # 提取用户友好字段
    user_info = get_user_visible_fields(node)
    
    # 验证必要字段存在
    assert user_info['reveal_rule'] is not None, "缺少 reveal_rule"
    assert len(user_info['what_you_see']) > 0, "缺少 what_you_see"
    assert user_info['what_you_do'] is not None, "缺少 what_you_do"
    
    print(f"✅ {node.title}: 字段完整")
```

### 3. 前端展示测试

在 Next.js 开发环境中：

```bash
cd ..  # 回到项目根目录
npm run dev
```

访问: `http://localhost:3000/eduflow/library`

检查节点卡片是否正确展示用户友好信息。

---

## 兼容性

### 向后兼容 ✅

- 旧教案无需修改
- 新字段都是 `Optional`
- 前端会自动处理空值

### 向前兼容 ✅

- 使用新版 Planner Agent 生成的教案包含所有字段
- 旧版前端仍然可以读取（忽略新字段）

---

## 下一步优化（可选）

### Phase 2: 完全重构

如果需要更彻底的改进，可以采用双层结构：

```python
class UserVisibleInfo(BaseModel):
    title: str
    duration_min: int
    difficulty: str
    learning_goal: str
    reveal_rule: str
    what_you_see: List[str]
    what_you_do: WhatYouDo

class InternalConfig(BaseModel):
    knowledge_type: KnowledgeType
    bloom_level: BloomLevel
    presentation_mode: PresentationMode
    # ...

class EduFlowNodeV3(BaseModel):
    user_info: UserVisibleInfo
    _internal: InternalConfig
```

**优点:**
- 更清晰的关注点分离
- 前端只需读取 `user_info`
- API 响应更小（可以选择性返回）

**缺点:**
- 需要更大的代码改动
- 数据库迁移成本高

---

## 常见问题

### Q: 旧教案会出错吗？

A: 不会。新字段都是 `Optional`，系统会自动处理空值。

### Q: 如何判断教案使用了新标签？

A: 检查 `reveal_rule` 字段是否存在：

```python
if node.reveal_rule:
    print("这是新版教案")
else:
    print("这是旧版教案，仍然有效")
```

### Q: 前端需要改多少代码？

A: 最小改动：使用 `get_user_visible_fields()` 函数即可。

### Q: Planner Agent 会自动生成这些字段吗？

A: 是的，更新后的 Planner Agent 会自动填充所有用户友好字段。

---

## 文件清单

- ✅ `app/models.py` - 数据模型更新
- ✅ `app/agents/planner_base.py` - Planner prompt 更新
- ✅ `app/utils/node_display.py` - 工具函数（新建）
- ✅ `examples/node_example_optimized.json` - 示例教案
- ✅ `DSL_TAG_OPTIMIZATION.md` - 优化方案文档
- ✅ `DSL_OPTIMIZATION_IMPLEMENTATION.md` - 实施总结（本文档）

---

## 总结

通过这次优化，我们实现了：

1. **用户友好** - 删除技术术语，增加自然语言描述
2. **向后兼容** - 旧教案仍然有效
3. **易于扩展** - 新字段为未来优化留出空间
4. **清晰分离** - 用户可见字段与技术字段明确区分

**核心原则**: 让用户看到**学习价值**，隐藏**技术实现细节**。
