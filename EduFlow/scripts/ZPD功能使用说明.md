# 学情驱动ZPD功能使用说明

## ✨ 新功能概述

`run_removed_pca_pipeline.py` 现已支持**学情驱动的认知区间调控（ZPD）**功能！

### 修改内容

1. **新增导入**（第23行）：
   ```python
   from app.learning_context_extractor import extract_learning_context_from_chapter
   ```

2. **智能学情加载**（第103-127行）：
   - 自动尝试从学情分析中加载数据
   - 如果找到匹配的章节，启用ZPD调控模式
   - 如果未找到，回退到传统模式（向后兼容）

## 🚀 使用方法

### 模式1：传统模式（无学情数据）

直接运行，脚本会自动检测：

```bash
cd d:\2025下\Edu_DSL3.0
python scripts\run_removed_pca_pipeline.py
```

**输出示例**：
```
⚠️  未找到章节'图论基础'的学情数据，使用传统模式
   提示: 可运行 analyze_learning_situation.py 生成学情报告
```

### 模式2：ZPD调控模式（有学情数据）

#### 步骤1：生成学情报告

首先为目标章节生成学情分析：

```bash
# 替换为实际的章节名称
python analyze_learning_situation.py "DSI_1.2_多元线性回归及模型评估Q"
```

#### 步骤2：运行教学设计流程

```bash
python scripts\run_removed_pca_pipeline.py
```

**输出示例**：
```
✅ 成功加载学情数据，启用ZPD调控模式
   - 平均分: 85.05分
   - 薄弱知识点: 4个
   - 常见误解: 3个
🎯 使用学情驱动的ZPD调控模式
```

## 📊 ZPD调控效果

当启用ZPD模式时，生成的教学设计会：

### 1. **薄弱点强化**
- 掌握度<60分的知识点会被拆分成2-3个微节点
- 每个节点5-8分钟，避免认知过载
- 提供重度脚手架支持（详细步骤、示例、提示）

### 2. **误解纠正**
- 自动设计对比节点（comparison_activity）
- 使用正反例澄清概念边界
- 明确标注纠正的具体误解

### 3. **难度自适应**
```
薄弱知识点 (<60分) → difficulty_level: intro, scaffolding: heavy
一般知识点 (60-75)  → difficulty_level: core,  scaffolding: medium
良好知识点 (75-85)  → difficulty_level: core,  scaffolding: minimal
优秀知识点 (>85分)  → difficulty_level: challenge, scaffolding: minimal
```

### 4. **代码质量强化**
- 当代码质量<70分时，自动增加"代码规范"节点
- 专门设计异常处理、重构等工程实践内容

## 🔍 如何验证是否启用ZPD？

### 方法1：查看运行日志
运行时如果看到 `🎯 使用学情驱动的ZPD调控模式`，说明已启用。

### 方法2：检查生成的DSL
查看 `teaching_outputs/lesson14/lesson_plan.json`，检查节点是否包含 `adaptive_params` 字段：

```json
{
  "node_id": "Week14-S02",
  "title": "对比澄清：回归vs分类的适用边界",
  "adaptive_params": {
    "target_difficulty_adjusted": true,
    "scaffolding_level": "heavy",
    "misconception_addressed": "将线性回归应用于分类问题",
    "mastery_threshold": 57.5
  }
}
```

### 方法3：对比节点数量
- **传统模式**：通常8-12个节点
- **ZPD模式**：薄弱点多时可能达到12-15个节点（因为拆分）

## 📂 章节名称匹配规则

脚本会从CSV的"教学单元"字段提取章节名称，并尝试在学情数据中匹配。

### 匹配示例
```
CSV中的"教学单元"                     → 学情分析中的chapter_name
"图论基础"                           → "图论基础"
"DSI_1.2_多元线性回归及模型评估Q"    → "DSI_1.2_多元线性回归及模型评估Q"
```

### 如果匹配失败怎么办？

1. **检查章节名称**：确保CSV中的名称与学情数据完全一致
2. **手动生成学情**：运行 `analyze_learning_situation.py --list` 查看可用章节
3. **使用传统模式**：即使匹配失败，脚本仍能正常运行

## 🛠️ 高级配置

### 修改目标周次
编辑 `run_removed_pca_pipeline.py` 第26行：

```python
TARGET_WEEK = "14"  # 修改为目标周次
```

### 禁用ZPD模式（仅用传统模式）
如果想暂时禁用ZPD，注释掉第110行：

```python
# learning_context = extract_learning_context_from_chapter(chapter_name)
learning_context = None  # 强制使用传统模式
```

## 📈 效果对比示例

### 传统模式 vs ZPD模式

| 维度 | 传统模式 | ZPD模式（薄弱知识点多） |
|------|---------|----------------------|
| 节点总数 | 10个 | 14个 |
| intro难度节点 | 1个 | 5个（薄弱点降级） |
| comparison节点 | 0个 | 2个（纠正误解） |
| 代码规范节点 | 0个 | 1个（质量<70时） |
| 平均单节点时长 | 9分钟 | 6.4分钟（薄弱点拆细） |

## ⚠️ 注意事项

1. **学情数据更新**：每次作业批改后，重新运行 `analyze_learning_situation.py`
2. **章节名称一致性**：确保CSV和学情数据中的章节名称完全匹配
3. **向后兼容**：即使没有学情数据，脚本仍能正常工作
4. **首次运行**：新课程没有历史数据时，会自动使用传统模式

## 🎓 理论基础

本功能基于**维果茨基的最近发展区（ZPD）理论**：

```
实际发展水平（学情得分） ← → 潜在发展水平（目标能力）
           ↑
      最近发展区
   （最佳教学区间）
```

通过学情数据量化学生的"实际发展水平"，系统自动调整教学难度和支持强度，确保教学内容落在学生的最近发展区内。

## 📞 问题反馈

如遇问题，请检查：
1. `json_outputs/chapter_study_record_all.json` 是否存在
2. 章节名称是否匹配
3. Python环境是否包含所有依赖

---

**祝教学愉快！🎉**
