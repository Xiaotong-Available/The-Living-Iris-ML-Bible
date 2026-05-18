# Web搜索增强配置指南

## 功能说明

为解决教案生成中的**知识过时**问题，系统已集成Web搜索功能，能够在生成教案前自动搜索主题的最新资料、定义和应用。

### 解决的问题

- ❌ **旧问题**：LLM训练数据截止日期早，生成"自然语言微调(NLFT)"等前沿技术时内容不准确
- ✅ **新方案**：自动搜索最新资料 → 注入到prompt → LLM基于最新信息生成教案

---

## 快速开始

### 1. 选择搜索引擎提供商

系统支持两种搜索引擎：

| 提供商 | 优势 | 劣势 | 推荐度 |
|--------|------|------|--------|
| **Tavily** | AI优化的搜索，直接返回总结答案 | 需要API密钥 | ⭐⭐⭐⭐⭐ |
| **SerpAPI** | Google搜索，结果全面 | 需要自己总结snippets | ⭐⭐⭐ |

**推荐使用 Tavily**，因为它专为AI应用优化，返回的内容更适合注入到prompt。

---

### 2. 获取API密钥

#### 方式A：Tavily（推荐）

1. 访问 https://tavily.com
2. 注册账号
3. 获取API Key（免费套餐：1000次/月）
4. 复制密钥

#### 方式B：SerpAPI

1. 访问 https://serpapi.com
2. 注册账号
3. 获取API Key（免费套餐：100次/月）
4. 复制密钥

---

### 3. 安装依赖

```bash
# 进入EduFlow目录
cd d:\visualize-ml-book4\EduFlow

# 安装Tavily（推荐）
pip install tavily-python

# 或安装SerpAPI
pip install google-search-results
```

---

### 4. 配置环境变量

#### Windows (PowerShell)

```powershell
# Tavily
$env:TAVILY_API_KEY="tvly-YOUR_API_KEY_HERE"

# 或 SerpAPI
$env:SERPAPI_API_KEY="your_serpapi_key_here"
```

#### Linux/Mac

```bash
# 添加到 ~/.bashrc 或 ~/.zshrc
export TAVILY_API_KEY="tvly-YOUR_API_KEY_HERE"

# 或
export SERPAPI_API_KEY="your_serpapi_key_here"
```

---

### 5. 验证配置

运行测试脚本：

```bash
cd d:\visualize-ml-book4\EduFlow
python app/agents/web_search.py
```

**预期输出**：

```
=== Web Search Agent 测试 ===

✅ 已搜索 '自然语言微调 NLFT' 的最新资料（3 条结果）

--- 生成的上下文 ---
【最新资料总结】
自然语言微调（NLFT）是一种通过人类反馈优化大语言模型的技术...

【相关资料】
1. 自然语言微调技术详解
   自然语言微调(Natural Language Fine-tuning)是...
   来源: https://...
```

如果显示错误，请检查：
- API密钥是否正确
- 环境变量是否设置
- 依赖是否安装

---

## 使用方式

### 自动启用（默认）

Web搜索功能已**默认启用**，无需额外配置。当你生成教案时，系统会自动：

1. 搜索主题的最新资料（每个主题搜索一次）
2. 将搜索结果注入到prompt
3. LLM基于最新信息生成教案

**示例**：生成"自然语言微调"教案

```
访问: http://localhost:8501/eduflow/generate
输入知识点: 自然语言微调
点击: 生成教案

后台日志会显示：
    [WebSearch] 已获取 '自然语言微调' 的最新资料
```

---

### 手动控制（可选）

如果你想在代码中手动使用搜索功能：

```python
from app.agents.web_search import search_topic_knowledge

# 搜索主题
context = search_topic_knowledge("RLHF", max_results=3)
print(context)
```

---

### 禁用搜索（可选）

如果不想使用Web搜索（例如离线环境），可以禁用：

```python
from app.agents.v2_ir_generator import generate_ir

ir = generate_ir(
    operator_subtype="analogical_transfer",
    topic="自然语言微调",
    enable_web_search=False,  # 禁用搜索
)
```

---

## 成本估算

### Tavily（推荐）

- **免费套餐**：1000次搜索/月
- **付费套餐**：$1.00 / 1000次搜索
- **教案生成成本**：每个教案约1-3次搜索（$0.001-0.003）

### SerpAPI

- **免费套餐**：100次搜索/月
- **付费套餐**：$50/月（5000次搜索）
- **教案生成成本**：每个教案约1-3次搜索

---

## 搜索优化建议

### 提高搜索质量

1. **使用准确的术语**：
   - ✅ 好："自然语言微调 NLFT 原理"
   - ❌ 差："NLP技术"

2. **添加关键词**：
   - 系统会自动添加："定义 原理 应用 最新进展"

3. **限制结果数量**：
   - 默认：3条结果（平衡质量和成本）
   - 复杂主题：5条结果

### 减少搜索次数

- Web搜索仅在**主题级别**触发（不是每个节点）
- 相同主题的多个节点共享搜索结果
- 缓存机制：同一主题24小时内不重复搜索（TODO）

---

## 故障排除

### 问题1：搜索失败

**错误信息**：`⚠️ Web搜索功能不可用（缺少依赖）`

**解决方案**：
```bash
pip install tavily-python
```

---

### 问题2：API密钥无效

**错误信息**：`❌ Tavily搜索失败: Invalid API key`

**解决方案**：
1. 检查密钥是否正确复制
2. 确认环境变量名称：`TAVILY_API_KEY`
3. 重启终端或IDE

---

### 问题3：搜索无结果

**现象**：搜索返回空结果

**解决方案**：
1. 检查网络连接
2. 尝试更通用的查询词
3. 切换到SerpAPI

---

## 高级配置

### 自定义搜索策略

修改 `app/agents/web_search.py` 中的搜索参数：

```python
def search_topic_knowledge(
    topic: str,
    max_results: int = 5,  # 调整结果数量
    provider: str = "tavily",  # 切换搜索引擎
) -> str:
    # ...
    result = agent.search(
        query=enhanced_query,
        max_results=max_results,
        search_depth="advanced",  # "basic" | "advanced"
        include_answer=True,  # 是否需要AI总结
    )
```

---

## 效果对比

### 不使用Web搜索

```
learner_hook: "微调是调整模型参数的过程..."
concept_brief: "微调是让预训练模型适应特定任务的技术..."
```

❌ **问题**：泛泛而谈，未提及NLFT的核心创新点

---

### 使用Web搜索

```
learner_hook: "传统微调需要大量标注数据，但NLFT让你用自然语言指令就能引导模型优化..."
concept_brief: "NLFT通过人类反馈和指令调优，无需大规模标注数据即可微调模型，代表作包括InstructGPT..."
```

✅ **改进**：准确、具体、包含最新进展

---

## 下一步

- [ ] 实现搜索结果缓存（避免重复搜索）
- [ ] 添加搜索日志记录（分析搜索质量）
- [ ] 支持多语言搜索（中英文结果合并）
- [ ] 集成到前端UI（显示搜索来源）

---

## 常见问题

**Q: Web搜索会增加多少生成时间？**
A: 约3-5秒/次搜索，但显著提升准确性。

**Q: 可以完全离线使用吗？**
A: 可以，设置 `enable_web_search=False` 即可。

**Q: 搜索结果如何影响生成？**
A: 搜索结果会注入到prompt中，LLM会优先使用这些最新信息。

**Q: 如何查看搜索了哪些内容？**
A: 查看后端日志，会显示 `[WebSearch] 已获取 'XXX' 的最新资料`
