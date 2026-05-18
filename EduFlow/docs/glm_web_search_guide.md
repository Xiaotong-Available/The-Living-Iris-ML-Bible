# GLM-4内置Web搜索使用指南

## ✅ 无需额外API密钥！

GLM-4自带联网搜索功能，**不需要配置Tavily或SerpAPI**，直接使用您现有的智谱AI密钥即可。

---

## 🎯 三种搜索方案对比

| 方案 | API密钥 | 成本 | 优势 | 推荐度 |
|------|---------|------|------|--------|
| **GLM-4内置** | 仅需ZhipuAI | 包含在GLM调用中 | ✅ 无需额外配置<br>✅ 一个密钥搞定<br>✅ AI自动总结 | ⭐⭐⭐⭐⭐ |
| Tavily | ZhipuAI + Tavily | GLM + $1/1000次 | AI优化结果 | ⭐⭐⭐ |
| SerpAPI | ZhipuAI + SerpAPI | GLM + $50/月 | Google搜索 | ⭐⭐ |

**强烈推荐使用GLM-4内置搜索**，配置最简单，成本最低！

---

## 🚀 快速开始

### 零配置启用

**好消息**：如果您已经配置了`ZHIPU_API_KEY`，Web搜索功能**已自动启用**，无需任何额外操作！

```bash
# 您只需要这一个环境变量
$env:ZHIPU_API_KEY="your-zhipu-api-key"

# 然后生成教案，搜索会自动工作
访问: http://localhost:8501/eduflow/generate
输入: 自然语言微调 NLFT
```

### 工作原理

```
生成教案请求
    ↓
GLM-4内置搜索 "自然语言微调 定义 原理 应用 最新进展"
    ↓
GLM-4自动搜索网络 + AI总结
    ↓
搜索结果注入到IR生成prompt
    ↓
基于最新知识生成教案
```

---

## 📝 代码示例

### 基本用法

```python
from zhipuai import ZhipuAI

client = ZhipuAI(api_key="your-zhipu-api-key")

# 定义Web搜索工具
tools = [{
    "type": "web_search",
    "web_search": {
        "enable": True,
        "search_engine": "search_pro",  # 智谱AI自研搜索引擎
        "search_result": True,
        "count": 5,
    }
}]

# 调用模型（会自动联网搜索）
response = client.chat.completions.create(
    model="glm-4-air",  # 或 glm-4-plus
    messages=[{
        "role": "user",
        "content": "自然语言微调NLFT的最新进展"
    }],
    tools=tools
)

print(response.choices[0].message.content)
```

### EduFlow集成（已自动完成）

`v2_ir_generator.py`中已自动使用GLM-4内置搜索：

```python
# 自动使用GLM-4内置搜索，无需配置
search_context = search_topic_knowledge(
    topic="自然语言微调", 
    max_results=3,
    provider="glm",  # 默认GLM-4内置搜索
    llm_client=llm_client  # 复用现有client
)
```

---

## 🎨 搜索引擎选项

GLM-4支持多种搜索引擎：

```python
"search_engine": "search_pro"    # 智谱AI自研（推荐）
"search_engine": "sogou"         # 搜狗搜索
"search_engine": "kuake"         # 夸克搜索
```

**推荐使用`search_pro`**，专为大模型优化。

---

## 💰 成本估算

### GLM-4内置搜索

| 模型 | 搜索成本 | 每次教案生成 |
|------|----------|--------------|
| glm-4-air | ~0.001元/次 | 1-3次搜索 ≈ 0.003元 |
| glm-4-plus | ~0.05元/次 | 1-3次搜索 ≈ 0.15元 |

**建议**：使用`glm-4-air`进行搜索，性价比最高。

### 对比第三方

- **Tavily**：GLM调用 + $0.001/次搜索
- **SerpAPI**：GLM调用 + $50/月订阅
- **GLM内置**：仅GLM调用，无额外费用 ✅

---

## ⚙️ 高级配置

### 自定义搜索参数

```python
tools = [{
    "type": "web_search",
    "web_search": {
        "enable": True,
        "search_engine": "search_pro",
        "search_result": True,
        "search_prompt": "请总结{search_result}的核心信息",  # 自定义总结提示
        "count": 5,  # 结果数量
        "search_domain_filter": "edu.cn",  # 域名过滤
        "search_recency_filter": "month",  # 时间过滤：day/week/month/noLimit
        "content_size": "high",  # 内容长度：low/medium/high
    }
}]
```

### 切换到第三方搜索（可选）

如果您想使用Tavily或SerpAPI：

```python
# 在v2_ir_generator.py中修改
search_context = search_topic_knowledge(
    topic, 
    provider="tavily",  # 或 "serpapi"
    llm_client=llm_client
)
```

---

## 📊 效果验证

### 测试GLM-4搜索

```bash
cd d:\visualize-ml-book4\EduFlow
python app/agents/web_search.py
```

**预期输出**：

```
=== Web Search Agent 测试 ===

✅ 已搜索 '自然语言微调 NLFT' 的最新资料（glm）

--- 生成的上下文 ---
【最新资料总结】
自然语言微调（Natural Language Fine-Tuning, NLFT）是一种...
InstructGPT、ChatGPT等模型都采用了这一技术...

【相关资料】
1. GLM-4搜索结果：自然语言微调 NLFT 定义 原理 应用 最新进展
   自然语言微调（Natural Language Fine-Tuning, NLFT）...
   来源: 
```

### 生成教案时的日志

```
[WebSearch] 已获取 '自然语言微调' 的最新资料（GLM-4内置搜索）
[PatternSelect] analogical_transfer → analogy_mapping_board
✓ IR (15 字段)  hook=True  brief=True
```

---

## 🔄 切换搜索引擎

### 当前配置（默认）

```python
# web_search.py
def search_topic_knowledge(
    topic: str,
    provider: str = "glm",  # 默认GLM-4内置
    ...
)
```

### 临时切换

```python
# 使用Tavily（需要配置TAVILY_API_KEY）
search_context = search_topic_knowledge(topic, provider="tavily")

# 使用SerpAPI（需要配置SERPAPI_API_KEY）
search_context = search_topic_knowledge(topic, provider="serpapi")

# 使用GLM-4（无需额外配置）
search_context = search_topic_knowledge(topic, provider="glm")
```

---

## ⚠️ 注意事项

### 1. 模型选择

GLM-4内置搜索支持的模型：
- ✅ `glm-4-air`（推荐，性价比高）
- ✅ `glm-4-plus`（更强大，成本更高）
- ✅ `glm-4-flash`（最快，但搜索质量可能较低）

### 2. 搜索结果格式

GLM-4返回的是**AI总结**的内容，不是原始搜索结果列表。这意味着：
- ✅ 内容已经过滤和整理
- ✅ 直接可用于prompt注入
- ❌ 无法获取原始网页链接（与Tavily不同）

### 3. 搜索质量

- **前沿技术**：优秀（如NLFT、RLHF等）
- **专业术语**：良好（自动搜索相关定义）
- **时效性**：实时网络数据
- **准确性**：依赖搜索引擎质量

---

## 🐛 故障排除

### 问题1：搜索失败

**错误信息**：`❌ GLM搜索失败: ...`

**解决方案**：
1. 检查ZhipuAI密钥是否有效
2. 确认模型支持tools参数（使用glm-4系列）
3. 检查网络连接

---

### 问题2：搜索结果为空

**现象**：`⚠️ 搜索失败，将使用模型原有知识`

**解决方案**：
1. 查看详细错误日志
2. 尝试简化搜索查询
3. 检查搜索引擎配置

---

### 问题3：想禁用搜索

**方法A：全局禁用**
```python
# v2_ir_generator.py
ir = generate_ir(
    topic="...",
    enable_web_search=False  # 禁用
)
```

**方法B：修改默认值**
```python
# v2_ir_generator.py
def generate_ir(..., enable_web_search: bool = False):  # 改为False
```

---

## 📚 相关文档

- **智谱AI官方文档**：https://docs.bigmodel.cn/cn/guide/tools/web-search
- **GLM-4 API参考**：https://open.bigmodel.cn/dev/api
- **Web搜索模块源码**：`app/agents/web_search.py`
- **IR生成器源码**：`app/agents/v2_ir_generator.py`

---

## 🎉 总结

使用GLM-4内置搜索的优势：

1. ✅ **零额外配置** - 只需ZhipuAI密钥
2. ✅ **成本最低** - 无额外API费用
3. ✅ **集成最简** - 已自动启用
4. ✅ **效果优秀** - AI自动总结搜索结果
5. ✅ **即插即用** - 无需修改任何代码

**推荐行动**：
- ✅ 直接使用GLM-4内置搜索（默认已启用）
- ⏭️ 仅在特殊需求时考虑Tavily/SerpAPI
- 📝 生成教案时观察日志验证搜索工作正常
