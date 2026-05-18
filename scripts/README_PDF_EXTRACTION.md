# Book5 PDF提取方法改进说明

## 问题分析

### 当前问题
原始使用的 `pymupdf4llm` 存在以下问题：

1. **数学公式识别不准确**
   - 公式被识别成普通文本
   - 下标、上标、分数等格式丢失
   - 公式被拆分成多行碎片

2. **示例问题**
```markdown
# 错误的识别结果：
_p_ _X_ ( ) _x_ = _b_ − _a_ + 1, _x_ = _a a_, + 1, _b_ − 1, _b_ (25)

# 应该是：
$$p_X(x) = \frac{1}{b-a+1}, \quad x = a, a+1, \ldots, b-1, b \tag{25}$$
```

---

## 改进方案

### 方案1: marker-pdf（推荐）⭐️

**优点**：
- 专门优化了数学公式识别
- 支持LaTeX公式输出
- 保留公式结构
- 支持中英文混排

**安装**：
```bash
pip install marker-pdf
```

**使用**：
```python
import subprocess

subprocess.run([
    'marker_single',
    'input.pdf',
    'output_dir',
    '--langs', 'Chinese,English'
])
```

### 方案2: mathpix（商业API）

**优点**：
- 最准确的数学OCR
- 直接输出LaTeX
- 支持手写公式

**缺点**：
- 需要付费API
- 有请求限制

### 方案3: pix2tex（开源）

**优点**：
- 开源免费
- 基于深度学习
- 专门用于数学公式

**缺点**：
- 需要GPU
- 速度较慢

### 方案4: 混合方案（本项目采用）

1. **优先使用 marker-pdf**：处理整个PDF，获得最佳公式识别
2. **备用 pymupdf4llm**：如果marker失败，使用pymupdf + 后处理
3. **后处理清理**：修复常见的格式问题

---

## 使用方法

### 1. 安装依赖

```bash
# 安装marker-pdf（推荐）
pip install marker-pdf

# 或者只用pymupdf（备用）
pip install pymupdf4llm
```

### 2. 运行改进的转换脚本

```bash
cd d:\visualize-ml-book4\scripts
python convert_book5_pdf_improved.py
```

### 3. 检查结果

```bash
# 查看输出目录
ls d:\visualize-ml-book4\books\Book5_md_improved\

# 比较改进前后
diff Book5_md/ch01/ch01_*.md Book5_md_improved/ch01/ch01_*.md
```

---

## 公式格式规范

### LaTeX数学公式

**行内公式**：
```markdown
文本中的公式 $x^2 + y^2 = z^2$ 继续文本
```

**独立公式（无编号）**：
```markdown
$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)
$$
```

**独立公式（带编号）**：
```markdown
$$
\mathbb{E}[X] = \sum_{i=1}^n x_i p(x_i)
\tag{1}
$$
```

### 常用LaTeX符号

| 符号 | LaTeX | 说明 |
|------|-------|------|
| α, β, γ | `\alpha, \beta, \gamma` | 希腊字母 |
| ∑, ∏, ∫ | `\sum, \prod, \int` | 求和/乘积/积分 |
| ≤, ≥, ≠ | `\leq, \geq, \neq` | 不等号 |
| ∈, ⊂, ∪ | `\in, \subset, \cup` | 集合符号 |
| x̄, x̂ | `\bar{x}, \hat{x}` | 上标 |
| x₁, x₂ | `x_1, x_2` | 下标 |
| x² | `x^2` | 幂次 |
| √x | `\sqrt{x}` | 根号 |
| ∞ | `\infty` | 无穷 |

---

## 质量检查

### 检查点

1. **公式完整性**
   - [ ] 所有公式都被识别
   - [ ] 公式编号保留
   - [ ] 上下标正确

2. **格式正确性**
   - [ ] LaTeX语法正确
   - [ ] 图片路径正确
   - [ ] 章节结构完整

3. **中文支持**
   - [ ] 中文无乱码
   - [ ] 标点符号正确
   - [ ] 中英文混排正常

### 测试脚本

```python
# 检查公式质量
import re

def check_formula_quality(md_file):
    with open(md_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 统计公式数量
    inline_formulas = len(re.findall(r'\$[^$]+\$', content))
    block_formulas = len(re.findall(r'\$\$[\s\S]+?\$\$', content))
    
    # 检查错误模式
    malformed = len(re.findall(r'_\*\*.*?\*\*_', content))
    scattered = len(re.findall(r'^######', content, re.MULTILINE))
    
    print(f"行内公式: {inline_formulas}")
    print(f"独立公式: {block_formulas}")
    print(f"可能的错误: {malformed + scattered}")
    
    return {
        'inline': inline_formulas,
        'block': block_formulas,
        'errors': malformed + scattered
    }
```

---

## 对比结果

### 原始提取（pymupdf4llm）

```markdown
_p_ _X_ ( ) _x_ = _b_ − _a_ + 1, _x_ = _a a_, + 1, _b_ − 1, _b_ (25)
```

### 改进提取（marker-pdf）

```markdown
$$
p_X(x) = \frac{1}{b-a+1}, \quad x \in \{a, a+1, \ldots, b-1, b\}
\tag{25}
$$
```

---

## 下一步

1. ✅ 创建改进的转换脚本
2. 🔄 运行脚本转换所有PDF
3. 📊 比对转换质量
4. 🔧 根据结果微调后处理规则
5. 📝 更新交互式组件以使用新的markdown

---

## 参考资源

- [marker-pdf文档](https://github.com/VikParuchuri/marker)
- [mathpix API](https://mathpix.com/)
- [LaTeX数学符号](https://www.cmor-faculty.rice.edu/~heinken/latex/symbols.pdf)
- [pymupdf4llm](https://github.com/pymupdf/PyMuPDF-Utilities)
