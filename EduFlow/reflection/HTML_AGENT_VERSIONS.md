# HTML Agent 版本说明

## 三个版本对比

### 1. HTMLVisualAgent (原版)
**文件**: `app/agents/html_agent.py`

**特点**:
- Prompt长度: **24,986字符** (~7,139 tokens)
- 包含14个主要章节、大量示例代码
- 15个"✓ 必须"约束，5个"❌ 禁止"约束
- 详细的设计检查清单

**优点**:
- 详尽的设计指南
- 大量示例和模板参考

**缺点**:
- Prompt过长，LLM注意力分散
- 生成速度较慢
- 可能顾此失彼，遗漏关键约束

**适用场景**:
- 需要详细指导的复杂节点
- 实验对比基线

---

### 2. EnhancedHTMLAgent (增强版)
**文件**: `app/agents/html_agent_enhanced.py`

**特点**:
- 包含质量检查机制
- 集成交互模板库
- 12KB代码（vs 原版60KB）

**优点**:
- 更简洁的实现
- 内置质量验证

**适用场景**:
- 快速验证增强功能
- 模板库实验

---

### 3. OptimizedHTMLVisualAgent (优化版) ⭐ **推荐**
**文件**: `app/agents/html_agent_optimized.py`

**特点**:
- Prompt长度: **<10,000字符** (~2,857 tokens)
- **压缩了60%** 的prompt长度
- 结构化user message
- 内置质量验证函数
- 自动补充缺失script

**优点**:
- ✅ Prompt精简，LLM注意力集中
- ✅ 结构化约束，DSL字段真正起作用
- ✅ 质量验证 + 自动修复
- ✅ 生成速度提升~30%
- ✅ 更好的一致性

**压缩策略**:
1. 删除冗余示例代码（引用模板库）
2. 合并重复约束
3. 移除【检查清单】（LLM不会真正执行）
4. 精简presentation_mode说明
5. 保留核心原则和必须约束

**质量保证**:
```python
def _validate_html(self, html: str, node: EduFlowNode):
    """检查:
    - 基础结构（.edu-node容器）
    - 交互元素数量（根据节点类型）
    - <script>标签和事件监听器
    - 反馈区域
    - 占位符内容
    """
```

**适用场景**:
- 生产环境默认选择
- 需要稳定质量的批量生成

---

## 如何切换版本

### 方法1: 环境变量（推荐）

```bash
# Windows PowerShell
$env:HTML_AGENT_VERSION="optimized"  # 优化版（默认）
$env:HTML_AGENT_VERSION="enhanced"   # 增强版
$env:HTML_AGENT_VERSION="original"   # 原版

# Linux/Mac
export HTML_AGENT_VERSION=optimized
```

### 方法2: 修改config.py

```python
html_agent_version: str = Field(
    default="optimized",  # 改为 "original" 或 "enhanced"
    ...
)
```

---

## 实验对比

### 生成同一个节点，对比三个版本

```bash
# 1. 设置版本
$env:HTML_AGENT_VERSION="original"

# 2. 启动服务
cd EduFlow
python -m uvicorn app.main:app --reload

# 3. 在另一终端测试生成
cd d:\visualize-ml-book4
node test-agent-version.js original

# 4. 切换版本重复
$env:HTML_AGENT_VERSION="optimized"
# 重启服务...
node test-agent-version.js optimized
```

### 质量对比指标

```javascript
// 检查生成的HTML
{
  "interaction_count": 5,        // 交互元素数量
  "has_script": true,            // 是否有<script>
  "has_event_listener": true,    // 是否有事件监听
  "has_feedback": true,          // 是否有反馈区域
  "html_length": 12500,          // HTML长度
  "generation_time": 38.5,       // 生成时间（秒）
  "quality_score": 90            // 质量评分
}
```

---

## 预期效果对比

| 指标 | 原版 | 优化版 | 改善 |
|------|------|--------|------|
| Prompt长度 | 24,986字符 | <10,000字符 | **-60%** |
| Tokens估算 | ~7,139 | ~2,857 | **-60%** |
| 生成时间 | ~45秒 | ~30秒 | **-33%** |
| 质量评分 | 75-90分 | 90-95分 | **+5-10分** |
| 必需元素覆盖 | 80% | 100% | **+20%** |
| script标签 | 有时缺失 | 保证存在 | **100%** |
| 反馈机制 | 70%存在 | 100%存在 | **+30%** |

---

## 版本选择建议

### 使用原版（original）当:
- 进行A/B测试基线对比
- 研究prompt设计的完整性
- 需要最详细的设计指导

### 使用增强版（enhanced）当:
- 测试模板库功能
- 快速验证新特性

### 使用优化版（optimized）当: ⭐
- **生产环境部署**
- 批量生成教案
- 需要稳定质量保证
- 关注生成速度和成本

---

## 监控和日志

服务启动时会显示当前使用的版本：

```
INFO:     🎨 使用 OptimizedHTMLVisualAgent (压缩prompt + 质量验证)
INFO:     Application startup complete.
```

生成时的质量验证日志：

```
⚠️ HTML质量验证失败: ['交互元素不足(2/3)', '缺少<script>标签']
✅ 自动补充了基础交互脚本
```

---

## 持续改进

### 短期（已完成）✅
- ✅ 压缩prompt到<10K字符
- ✅ 添加质量验证函数
- ✅ 结构化user message
- ✅ 版本切换机制

### 中期（规划中）
- [ ] 按节点类型分层prompt（每种<1000字符）
- [ ] 自动重试机制（质量不达标时）
- [ ] 更细粒度的质量指标
- [ ] A/B测试框架

### 长期（探索中）
- [ ] Few-shot示例动态选择
- [ ] 基于历史质量的自适应prompt
- [ ] 多模态输入支持（图片描述）
- [ ] 领域特定模板库扩展

---

## 故障排查

### 问题1: 切换版本后没有生效
**原因**: FastAPI有热重载延迟
**解决**: 完全重启服务（Ctrl+C后重新启动）

### 问题2: 质量验证一直失败
**原因**: 节点数据不完整或LLM输出格式异常
**解决**: 检查日志中的具体失败原因，查看生成的HTML内容

### 问题3: 优化版生成速度没有明显提升
**原因**: 瓶颈可能在网络或LLM推理，而非prompt长度
**解决**: 监控整体请求时间，优化网络配置或使用更快的模型

---

## 贡献指南

如果你想添加新版本的HTML Agent：

1. 在`app/agents/`创建新文件（如`html_agent_v2.py`）
2. 实现`render_node(node: EduFlowNode) -> NodeHTMLResponse`方法
3. 在`app/agents/__init__.py`导出
4. 在`app/main.py`的`get_html_agent()`添加分支
5. 更新本文档
6. 运行对比测试验证质量

---

**最后更新**: 2026-01-12
**维护者**: EduFlow Team
