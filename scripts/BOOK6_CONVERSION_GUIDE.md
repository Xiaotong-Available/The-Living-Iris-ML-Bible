# Book6 PDF转换指南

## 📚 概述

Book6《数据有道：从加减乘除到机器学习》包含26个章节（Ch00-Ch25），总计约50MB的PDF文件。本指南帮助您将这些PDF转换为Markdown文本和图片资源。

## 🎯 转换目标

### 输出结构
```
books/
├── Book6_Markdown/          # Markdown文本
│   ├── README.md           # 总目录
│   ├── Ch00_正文前.md
│   ├── Ch01_万物皆数.md
│   ├── Ch02_缺失值.md
│   └── ...
└── Book6_Images/           # 图片资源
    ├── Ch00/
    │   ├── Ch00_P001_IMG01.png
    │   └── ...
    ├── Ch01/
    └── ...
```

## 📋 章节列表

| 章节 | 标题 | PDF大小 |
|------|------|---------|
| Ch00 | 正文前 | 634 KB |
| Ch01 | 万物皆数 | 1.4 MB |
| Ch02 | 缺失值 | 1.8 MB |
| Ch03 | 离群值 | 1.6 MB |
| Ch04 | 数据转换 | 1.9 MB |
| Ch05 | 数据距离 | 3.2 MB |
| Ch06 | 时间数据 | 1.4 MB |
| Ch07 | 移动窗口 | 1.9 MB |
| Ch08 | 随机过程入门 | 2.7 MB |
| Ch09 | 高斯过程 | 2.3 MB |
| Ch10 | 图论入门 | 1.4 MB |
| Ch11 | 无向图 | 915 KB |
| Ch12 | 有向图 | 838 KB |
| Ch13 | 图的可视化 | 1.3 MB |
| Ch14 | 常见图 | 2.0 MB |
| Ch15 | 从路径说起 | 979 KB |
| Ch16 | 连通性 | 1.0 MB |
| Ch17 | 图的结构 | 1.1 MB |
| Ch18 | 从图到矩阵 | 1.1 MB |
| Ch19 | 成对度量矩阵 | 1.1 MB |
| Ch20 | 转移矩阵 | 846 KB |
| Ch21 | 其他矩阵 | 1.0 MB |
| Ch22 | 树 | 1.8 MB |
| Ch23 | 数据聚类 | 1.1 MB |
| Ch24 | PageRank算法 | 894 KB |
| Ch25 | 社交网络分析 | 3.4 MB |

**总计**：26章节，约40+ MB

## 🛠️ 安装依赖

### 方法1：使用pip（推荐）

```bash
cd d:\visualize-ml-book4\scripts
pip install -r requirements_book6.txt
```

### 方法2：手动安装

```bash
pip install PyPDF2>=3.0.0
pip install pymupdf>=1.23.0
pip install pdf2image>=1.16.0
pip install Pillow>=10.0.0
```

### 额外要求：Poppler（用于pdf2image）

**Windows:**
1. 下载 [poppler-windows](https://github.com/oschwartz10612/poppler-windows/releases)
2. 解压到 `C:\Program Files\poppler`
3. 添加 `C:\Program Files\poppler\Library\bin` 到系统PATH

**macOS:**
```bash
brew install poppler
```

**Linux:**
```bash
sudo apt-get install poppler-utils
```

## 🚀 使用方法

### 步骤1：提取文本为Markdown

```bash
cd d:\visualize-ml-book4\scripts
python convert_book6_to_md.py
```

**输出**：
- 生成26个Markdown文件在 `books/Book6_Markdown/`
- 自动创建目录索引 `README.md`

### 步骤2：提取所有图片

```bash
python extract_book6_images.py
```

**输出**：
- 按章节组织图片在 `books/Book6_Images/Ch*/`
- 图片命名格式：`Ch{章节号}_P{页码}_IMG{图片序号}.{扩展名}`

### 步骤3：一键转换（推荐）

```bash
python convert_book6_all.py
```

这个脚本会自动执行：
1. 安装依赖检查
2. 文本提取
3. 图片提取
4. 生成完整报告

## ⚠️ 已知限制

### PDF文本提取问题

1. **数学公式**：PDF中的LaTeX公式可能无法完美提取
   - 解决方案：手动检查和修正公式
   
2. **表格布局**：复杂表格可能丢失格式
   - 解决方案：使用Markdown表格语法重新格式化

3. **中文编码**：部分特殊字符可能乱码
   - 解决方案：使用UTF-8编码保存文件

4. **图片质量**：提取的图片可能有压缩
   - 解决方案：如需高质量图片，考虑使用pdf2image转换整页

### 图片提取问题

1. **嵌入图片**：某些PDF的图片是嵌入式的，可能无法提取
2. **矢量图形**：SVG等矢量图形会被转换为位图
3. **图片顺序**：提取的图片顺序可能与原文不完全一致

## 📊 预计处理时间

- **文本提取**：约5-10分钟（26章节）
- **图片提取**：约10-20分钟（取决于图片数量）
- **总计**：约15-30分钟

## 🔍 验证转换结果

### 检查清单

- [ ] 所有26个章节都已转换
- [ ] Markdown文件可以正常打开
- [ ] 中文字符显示正常
- [ ] 图片文件完整且可查看
- [ ] 目录索引正确生成

### 示例验证命令

```bash
# 统计生成的Markdown文件数量
cd d:\visualize-ml-book4\books\Book6_Markdown
ls -l *.md | wc -l  # 应该是27（26章 + 1个README）

# 统计提取的图片数量
cd d:\visualize-ml-book4\books\Book6_Images
find . -name "*.png" -o -name "*.jpg" | wc -l
```

## 📝 后续工作建议

1. **人工校对**：PDF转Markdown不是100%准确，需要人工校对
2. **公式修正**：使用Markdown数学语法重新编写公式
3. **图片引用**：在Markdown中添加图片引用链接
4. **格式优化**：统一标题层级、列表格式等
5. **添加导航**：在每章开头添加章节内导航

## 🆘 故障排除

### 问题1：ModuleNotFoundError
**错误**：`ModuleNotFoundError: No module named 'fitz'`
**解决**：
```bash
pip install pymupdf
```

### 问题2：Poppler错误
**错误**：`pdf2image.exceptions.PDFInfoNotInstalledError`
**解决**：参考上方"安装依赖"章节安装Poppler

### 问题3：编码错误
**错误**：`UnicodeDecodeError`
**解决**：确保使用UTF-8编码
```python
with open(file, 'r', encoding='utf-8') as f:
    content = f.read()
```

### 问题4：权限错误
**错误**：`PermissionError`
**解决**：
- 关闭正在打开的PDF文件
- 以管理员身份运行脚本
- 检查文件夹权限

## 📚 参考资源

- [PyPDF2 文档](https://pypdf2.readthedocs.io/)
- [PyMuPDF 文档](https://pymupdf.readthedocs.io/)
- [pdf2image 文档](https://github.com/Belval/pdf2image)
- [Markdown 语法指南](https://www.markdownguide.org/)

## 💡 进阶用法

### 自定义转换

如果需要自定义转换逻辑，可以修改脚本：

```python
# 在 convert_book6_to_md.py 中添加自定义处理
def custom_text_processing(text):
    # 例如：统一公式格式
    text = re.sub(r'\$\$(.+?)\$\$', r'```math\n\1\n```', text)
    return text
```

### 批量处理图片

```python
from PIL import Image

def optimize_images(image_dir):
    """压缩和优化图片"""
    for img_file in Path(image_dir).glob("**/*.png"):
        img = Image.open(img_file)
        img.save(img_file, optimize=True, quality=85)
```

## 🎯 目标完成标准

转换被认为成功完成，当：
- ✅ 26个Markdown文件全部生成
- ✅ 所有图片成功提取并按章节组织
- ✅ 目录索引文件完整
- ✅ 至少90%的文本内容可读
- ✅ 至少95%的图片清晰可见

---

**最后更新**：2024年12月23日  
**维护者**：Cascade AI Assistant
