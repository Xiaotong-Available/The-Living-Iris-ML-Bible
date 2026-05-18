# Chapter 5 - 色彩空间可视化

**Book_2《可视之美》 | 鸢尾花书：从加减乘除到机器学习**

本章节详细介绍了RGB和HSV两种色彩空间的可视化方法，通过平面散点图和三维散点图展示色彩空间的结构和特性。

---

## 章节概述

本章包含5个小节，从不同角度和维度展示色彩空间：

### 第一部分：RGB色彩空间可视化

1. **平面散点展示RGB色彩空间** (`BK_2_Ch05_01.md`)
   - 蓝绿渐变（RGB, Red = 0）
   - 蓝绿渐变 + 红色（RGB, Red = 1）
   - 红蓝渐变（RGB, Green = 0）
   - 红蓝渐变 + 绿色（RGB, Green = 1）
   - 红绿渐变（RGB, Blue = 0）
   - 红绿渐变 + 蓝色（RGB, Blue = 1）
   - **可视化效果**：6张平面散点图展示RGB三个平面的色彩分布

2. **三维空间散点展示RGB色彩空间** (`BK_2_Ch05_02.md`)
   - 完全填充立方体，最艳丽的三个立面
   - 整个色彩空间采样，散点稀疏
   - 立方体最艳丽的三个立面
   - 立方体最暗淡的三个立面
   - 绘制六个侧面，三维散点
   - **可视化效果**：10张三维散点图展示RGB色彩立方体

3. **切豆腐展示RGB色彩空间内部** (`BK_2_Ch05_03.md`)
   - 红色渐变切片（6个层次）
   - 绿色渐变切片（6个层次）
   - 蓝色渐变切片（6个层次）
   - **可视化效果**：3张大图展示RGB色彩空间的内部结构

### 第二部分：HSV色彩空间可视化

4. **用指定色号和平面散点图可视化HSV色彩空间，极坐标** (`BK_2_Ch05_04.md`)
   - 定义函数 `polar_circles()` 和 `plot_HSV_polar()`
   - 展示不同明暗度（Value）下的HSV色盘
   - Value取值：1.0, 0.8, 0.6, 0.4, 0.2, 0.0
   - **可视化效果**：7张极坐标HSV色盘

5. **用指定色号和平面散点图可视化HSV色彩空间，均匀散点** (`BK_2_Ch05_05.md`)
   - 定义函数 `circle_points()` 和 `plot_HSV_even()`
   - 展示不同明暗度（Value）下的均匀分布HSV色盘
   - Value取值：1.0, 0.8, 0.6, 0.4, 0.2, 0.0
   - **可视化效果**：7张均匀散点HSV色盘

---

## 核心知识点

### RGB色彩空间
- **三维立方体模型**：红（R）、绿（G）、蓝（B）三个维度，每个维度取值范围 [0, 1]
- **色彩立方体六个面**：
  - 三个鲜亮面：至少有一个通道为1
  - 三个暗淡面：至少有一个通道为0
- **切片可视化**：通过固定一个颜色通道，展示其他两个通道的渐变

### HSV色彩空间
- **圆柱坐标模型**：色调（Hue）、饱和度（Saturation）、明度（Value）
- **极坐标表示**：
  - 极角对应色调（Hue）：0-360度
  - 极径对应饱和度（Saturation）：0-1
  - 明度（Value）控制整体亮度
- **两种采样方式**：
  - 极坐标网格：规则网格分布
  - 均匀散点：每层散点数与半径成正比

---

## 技术要点

### 数据生成
```python
# RGB三维网格
xx1, xx2, xx3 = np.meshgrid(x1, x2, x3)

# 面具(mask)筛选
colors_bright = colors_all[np.any(colors_all == 1, axis=1)]
colors_dark = colors_all[np.any(colors_all == 0, axis=1)]

# HSV色号转RGB
c = [colorsys.hsv_to_rgb(*x) for x in zip(h, s, v)]
```

### 可视化技巧
```python
# 三维散点图
ax = fig.add_subplot(111, projection='3d')
ax.scatter(x, y, z, c=colors, s=1, alpha=1)

# 极坐标散点图
ax = fig.add_subplot(projection='polar')
ax.scatter(PHI, RHO, c=colors, s=3, alpha=1)

# 正交投影
ax.set_proj_type('ortho')
ax.set_box_aspect(aspect=(1,1,1))
```

---

## 文件清单

| 文件名 | 内容描述 | 图片数量 |
|--------|---------|---------|
| `BK_2_Ch05_01.md` | 平面散点展示RGB色彩空间 | 6 |
| `BK_2_Ch05_02.md` | 三维空间散点展示RGB色彩空间 | 10 |
| `BK_2_Ch05_03.md` | 切豆腐展示RGB色彩空间内部 | 3 |
| `BK_2_Ch05_04.md` | HSV色彩空间，极坐标 | 7 |
| `BK_2_Ch05_05.md` | HSV色彩空间，均匀散点 | 7 |
| **总计** | **5个小节** | **33张图片** |

---

## 图片资源

所有图片位于：`d:\visualize-ml-book4\books\Book2_Images\Book2_Ch05_Python_Codes\`

图片命名规则：`BK_2_Ch05_[小节编号]_img_[图片编号].png`

---

## 学习路径建议

1. **入门**：从 `BK_2_Ch05_01.md` 开始，理解RGB三个平面的色彩分布
2. **进阶**：学习 `BK_2_Ch05_02.md`，理解RGB三维立方体结构
3. **深入**：通过 `BK_2_Ch05_03.md` 理解色彩空间的内部结构
4. **扩展**：学习 `BK_2_Ch05_04.md` 和 `BK_2_Ch05_05.md`，掌握HSV色彩空间

---

## 相关资源

- **代码仓库**：https://github.com/Visualize-ML
- **出版信息**：清华大学出版社，2023年，北京
- **系列书籍**：Book 2 - Beauty of Visualization | From Basic Arithmetic to Machine Learning

---

## 使用的主要Python库

- `numpy`：数组操作和数值计算
- `matplotlib.pyplot`：基础绘图
- `mpl_toolkits.mplot3d`：三维可视化
- `colorsys`：色彩空间转换

---

*本章节完整展示了色彩空间的数学结构和可视化方法，为后续的数据可视化和机器学习应用奠定基础。*
