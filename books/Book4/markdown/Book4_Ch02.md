# Book4_Ch02_向量运算__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch02_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
2
Vector Calculations
向量运算
从几何和数据角度解释

几何——指向真理之乡，创造哲学之魂。
Geometry will draw the soul toward truth and create the spirit of philosophy.
—— 柏拉图 (Plato)  |  古希腊哲学家  |  424/423 ~ 348/347 BC

◄
matplotlib.pyplot.quiver() 绘制箭头图
◄
numpy.add() 向量/矩阵加法
◄
numpy.arccos() 计算反余弦
◄
numpy.array([[4,3]]) 构造行向量，注意双重方括号
◄
numpy.array([[4,3]]).T 行向量转置得到列向量，注意双重方括号
◄
numpy.array([[4], [3]]) 构造列向量，注意双重方括号
◄
numpy.array([4, 3])[:, None] 构造列向量
◄
numpy.array([4, 3])[:, numpy.newaxis] 构造列向量
◄
numpy.array([4, 3])[None, :] 构造行向量
◄
numpy.array([4, 3])[numpy.newaxis, :] 构造行向量
◄
numpy.array([4,3]) 构造一维数组，严格来说不是行向量
◄
numpy.array([4,3]).reshape((-1, 1)) 构造列向量
◄
numpy.array([4,3]).reshape((1, -1)) 构造行向量
◄
numpy.array([4,3], ndmin=2) 构造行向量
◄
numpy.cross() 计算列向量或行向量的向量积
◄
numpy.dot() 计算向量内积。值得注意的是，如果输入为一维数组，numpy.dot() 输出结果为向量内积；如
果输入为矩阵，numpy.dot() 输出结果为矩阵乘积，相当于矩阵运算符@
◄
numpy.linalg.norm() 默认计算L2 范数
◄
numpy.multiply() 计算向量逐项积
◄
numpy.ones() 生成全1 向量/矩阵
◄
numpy.outer() 计算张量积
◄
numpy.r_[] 将一系列数组合并；'r' 设定结果以行向量 (默认) 展示，比如
numpy.r_[numpy.array([1,2]), 0, 0, numpy.array([4,5])] 默认产生行向量
◄
numpy.r_['c', [4,3]] 构造列向量
◄
numpy.subtract() 向量/矩阵减法
◄
numpy.vdot() 计算两个向量的向量内积。如果输入是矩阵，矩阵会按照先行、后列顺序展开成向量之后，再计
算向量内积
◄
numpy.zeros() 生成全0 向量/矩阵
◄
scipy.spatial.distance.cosine() 计算余弦距离
◄
zip(*) 用于将可迭代的对象作为参数，将对象中对应的元素打包成一个个元组，然后返回由这些元组组成的列
表。*代表解包，返回的每一个都是元祖类型，而并非是原来的数据类型


</details>



## Page 2


![Page 2](Book4_Ch02_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

长度
和正圆、正圆球体的关系
单位向量：向量模为 1
加减法
对应元素相加减
几何角度：平行四边形法，三角形法
标量乘法
几何角度：向量比例缩放，同向反向
非零向量方向上的单位向量
向量内积
对应元素相乘，再求和
几何角度：夹角余弦值
余弦定理
和统计运算的联系
向量夹角
反余弦
用极坐标证明
向量内积取值范围
正交基
余弦相似度
定义
余弦距离
向量外积
方向：右手法则
大小：平行四边形面积
和行列式的关系
逐项积
对应元素相乘，结果形状不变
张量积
几何：张起网格面
和矩阵乘法关系
向量模，欧几里得范数，L2范数
向量运算
定义：既有长度又有方向的量
分类：行向量，列向量
几何：切向量，法向量
向量场：多元函数的梯度向量
介绍


</details>



## Page 3


![Page 3](Book4_Ch02_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
2.1 向量：多面手

几何视角
如图 1 所示，平面上，向量是有方向的线段 (directed line segment)。线段的长度代表向量的大
小 (the length of the line segment represents the magnitude of the vector)。箭头代表向量的方向 (the
direction of the arrowhead indicates the direction of the vector)。
再次强调，本书中向量符号采用加粗、斜体、小写字母，比如a；矩阵符号则采用加粗、斜
体、大写字母，比如A。
图 1 中，向量a 的起点 (initial point) 是原点O，向量的终点 (terminal point) 是A。如果向量的
起点和终点相同，向量则为零向量 (zero vector)，可以表示为0。

a
Angle
Terminal point, A
Initial point, O

图 1. 向量起点、终点、大小和方向

图 2 给出的是几种向量的类型。
和起点无关的向量叫做自由向量 (free vector)，如图 2 (a)。和起点有关的向量被称作，固定向
量 (fixed vector)，如图 2 (b) 和 (c)。称方向上沿着某一个特定直线的向量为滑动向量 (sliding
vector)，如图 2 (d)。
没有特别说明时，本书的向量一般是固定向量，且起点一般都在原点，除非特别说明。


</details>



## Page 4


![Page 4](Book4_Ch02_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
x1
x2
x1
x2
(c)
(d)
a
a
x1
x2
x1
x2
(a)
(b)
a
a
a
a
a
a

图 2. 几种向量类型

坐标点
从解析几何角度看，向量和坐标存在直接联系。
一般情况下直角坐标系中任意一点坐标可以通过多元组 (tuple) 来表达。比如，图 3 (a) 所示平
面直角坐标系上，A 点坐标为 (4, 3)，B 点坐标为 (−3, 4)。
图 3 (b) 所示，以原点O 作为向量起点A 为终点的向量OA 对应向量a，而OB 对应向量b。
x1
x2
x1
x2
A = (4, 3)
(a)
B = ( 3, 4)
(b)
3
4
−


= 



b
4
3

= 

a
O = (0, 0)

图 3. 平面坐标和向量关系

</details>



## Page 5


![Page 5](Book4_Ch02_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
向量的元素也可以是未知量，比如x = [x1, x2]T、x = [x1, x2, …, xD]T。

Bk4_Ch2_01.py 绘制图 3 (b) 所示向量。matplotlib.pyplot.quiver() 绘制箭头图。

继续丰富向量几何内涵
几何上，切线指的是一条刚好触碰到曲线上某一点的直线。曲线的法线则是垂直于曲线上一
点的切线的直线。将向量引入切线、法线可以得到切向量 (tangent vector) 和法向量 (normal
vector)。图 4 所示为直线和曲线某一点处的切向量和法向量，两个向量的起点都是切点 (point of
tangency)。
Tangent vector, τ
Normal vector, n
Tangent vector, τ
Normal vector, n

图 4. 切向量和法向量
梯度
自然界的风、水流、电磁场，在各自空间的每一个点上对应的物理量既有强度、也有方向。
将这些既有大小又有方向的场抽象出来便得到向量场 (vector field)。本书中，我们会使用向量场来
描述函数在一系列排列整齐点的梯度向量。
图 5 (a) 所示为某个二元函数 f(x1, x2) 对应的曲面。把图 5 (a) 比作一座山峰的话，在坡面上放置
一个小球，松手瞬间小球运动的方向在x1x2平面上的投影就是梯度下降方向，也叫做下山方向；
而它的反方向叫做梯度向量 (gradient vector) 方向，也叫上山方向。
图 5 (b) 所示为在x1x2平面上，二元函数f(x1, x2) 在不同点处的平面等高线和梯度向量。坡面越
陡峭，梯度向量长度越大。仔细观察，可以发现任意一点处梯度向量垂直于该点处等高线。
二元函数 f(x1, x2) 梯度向量定义如下：

(
)
(
)
1
1
2
1
2
2
grad
,
,
f
x
f x x
f x x
f
x








= 
= 






(1)
在f(x1, x2) 梯度向量中，我们看到了两个偏导数。

</details>



## Page 6


![Page 6](Book4_Ch02_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
在求解优化问题中，梯度向量扮演重要角色。本书将在第17 章回顾偏导数，并讲解梯
度向量。
A
B
C
(a)
(b)

图 5. 梯度向量
2.2 行向量、列向量
上一章提到，向量要么一行多列、要么一列多行，因此向量可以看做是特殊的矩阵——一维
矩阵 (one-dimensional matrix)。一行多列的向量是行向量 (row vector)，一列多行的向量叫列向量
(column vector)。
一个矩阵可以视作由若干行向量或列向量整齐排列而成。如图 6 所示，数据矩阵X 的每一行
是一个行向量，代表一个样本点；X 的每一列为一个列向量，代表某个特征上的所有样本数据。
X


</details>



## Page 7


![Page 7](Book4_Ch02_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 6. 观察数据矩阵的两个视角

行向量：一行多列，一个样本数据点
行向量将n 个元素排成一行，形状为 1 × n (代表1 行、n 列)。下式行向量a 为1 行4 列：



1
2
3
4
=
a

(2)
如图 7 所示，行向量转置 (transpose) 得到列向量，反之亦然。转置运算符号为正体上标 T。
a
b
b = aT
a = bT

图 7. 行向量的转置是列向量
表 1 所示为利用Numpy 构造行向量几种常见方法。可以用len(a) 计算向量元素个数。

表 1. 用Numpy 构造行向量
代码
注意事项
a = numpy.array([4,3])
严格地说，这种方法产生的并不是行向量；运行a.ndim 发现
a 只有一个维度。因此，转置numpy.array([4,3]).T 得到
的仍然是一维数组，只不过默认展示方式为行向量。
a = numpy.array([[4,3]])
运行a.ndim 发现a 有二个维度，这个行向量转置a.T 可以获
得列向量。a.T 求a 转置，等价于a.transpose()。
请大家注意双重方括号。
a = numpy.array([4,3], ndmin=2)
ndmin=2 设定数据有两个维度，转置a.T 可以获得列向量。
a = numpy.r_['r', [4,3]]
numpy.r_[] 将一系列数组合并；'r' 设定结果以行向量
(默认) 展示，比如 numpy.r_[numpy.array([1,2]),
0, 0, numpy.array([4,5])] 默认产生行向量。
a = numpy.array([4,3]).reshape((1, -1))
reshape() 按某种形式重新排列数据，-1 自动获取数组元素
个数n。
a = numpy.array([4, 3])[None, :]
按照 [None, :] 形式广播数组，None 代表
numpy.newaxis，增加新维度。
a = numpy.array([4,
3])[numpy.newaxis, :]
等同于上一例。

前文提过， X 的行向量序号采用“上标加括号”方式，比如x(1) 代表X 的第一行行向量。
如图 8 所示，矩阵X 可以写成一组行向量上下叠放：

</details>



## Page 8


![Page 8](Book4_Ch02_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
( )
( )
1
2
6






= 







x
x
X
x

(3)
再次强调，数据分析偏爱用行向量表达样本点。

x(1)
x(2)
x(3)
x(4)
x(5)
x(6)
X
x(1)
x(2)
x(3)
x(4)
x(5)
x(6)

图 8. 矩阵由一系列行向量构造

列向量：一列多行，一个特征样本数据
列向量将n 个元素排成一列，形状为 n × 1 (即n 行、1 列)。举个例子，下式中列向量b 为4
行1 列：

1
2
3
4



= 


b

(4)
注意，不加说明时，本书中向量一般指的是列向量。
构造X 的列向量序号则采用下标表达，比如x1。如图 9 所示，矩阵X 看做是4 个等行数列向
量整齐排列得到：



1
2
3
4
=
X
x
x
x
x

(5)
数据分析偏爱列向量表达特征，比如xj代表第j 个特征上的样本数据构成的列向量。因此，
列向量又常称作特征向量 (feature vector)。xj对应概率统计的随机变量Xj，或者代数中的变量xj。
注意，此处特征向量不同于特征值分解 (eigen decomposition) 中的特征向量
(eigenvector)。


</details>



## Page 9


![Page 9](Book4_Ch02_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
x1
x2
x3
x4
X
x1
x2
x3
x4

图 9. 矩阵由一排列向量构造

表 2 总结Numpy 构造列向量几种常见方法。

表 2. 用Numpy 构造列向量
代码
注意事项
a = numpy.array([[4], [3]])
运行a.ndim 发现a 有二个维度。numpy.array([[4],
[3]]).T 获得行向量。请大家注意两层方括号。
a = numpy.r_['c', [4,3]]
numpy.r_[] 将一系列的数组合并。'c' 设定结果以列向
量展示
a = numpy.array([4,3]).reshape((-1, 1))
reshape() 按某种形式重新排列数据；-1 自动获取数组元
素个数n
a = numpy.array([4, 3])[:, None]
按照 [:, None] 形式广播数组；None 代表
numpy.newaxis，增加新维度
a = numpy.array([4, 3])[:, numpy.newaxis]
等同于上一例

特殊列向量
全零列向量 (zero column vector) 0，是指每个元素均为0 的列向量：



T
0
0
0
=
0

(6)
代码numpy.zeros((4,1)) 可以生成 4 × 1 全0 列向量。多维空间中，原点也常记做零向
量0。
全1 列向量 (all-ones column vector) 1，是指每个元素均为1 的列向量：



T
1 1
1
=
1

(7)

</details>



## Page 10


![Page 10](Book4_Ch02_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
代码numpy.ones((4,1)) 可以生成 4 × 1 全1 列向量。
全1 列向量1 在矩阵乘法中有特殊的地位，本书第5、22 章将分别从矩阵乘法和统计两
个角度讲解。

2.3 向量长度：模，欧氏距离，L
2范数
向量长度 (length of a vector) 又叫做向量模 (vector norm)、欧几里得距离 (Euclidean distance)、
欧几里得范数 (Euclidean norm) 或L2范数 (L2-norm)。
给定向量a：



T
1
2
n
a
a
a
=
a

(8)
向量a 的模为：

1
2
2
2
2
2
1
2
2
1
n
n
i
i
a
a
a
a
=


=
=
+
+
= 




a
a

(9)
观察上式，容易知道向量模非负，即
0

a
。
注意，
2
a
下角标2，代表L2范数。没有特殊说明，a  默认代表L2范数。
L2范数是Lp范数的一种，本书第3 章将介绍其他范数。
请大家注意如下有关L2范数性质：

k
k
−
=
=
a
a
a
a

(10)
其中，k 为任意实数。

二维向量的模
特别地，对于如下二维向量a：



T
1
2
a
a
=
a

(11)
二维向量指的是有两个元素的向量。
二维向量a 的L2范数为：

</details>



## Page 11


![Page 11](Book4_Ch02_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

2
2
2
1a
a
=
+
a

(12)
图 3 (b) 中向量a 和b 的模可以这样计算得到：

(
)
2
2
2
2
4
3
25
5
3
4
25
5
=
+
=
=
=
−
+
=
=
a
b

(13)
二维向量a 和横轴夹角可以通过反正切求解：

2
1
arctan
a
a
a



=





(14)
上述角度和直角坐标系直接关联，因此可以视作“绝对角度”。本章后续将介绍如何用向量内
积求两个向量之间的“相对角度”。

Bk4_Ch2_02.py 计算图 3 (b) 中向量a 和b 模。函数numpy.linalg.norm() 默认计算L2
范数，也可以用numpy.sqrt(np.sum(a**2)) 计算向量a 的L2范数。

等距线
值得一提的是，如果起点重合，和 a  长度 (模、L2范数) 相等的二维向量的终点位于同一个
圆上，如图 10 (a) 所示。看到这里大家是否想到了本系列丛书《数学要素》第7 章讲过的“等距
线”。
x1
x2
a = [a1, a2]T
(b)
(a)
x2
x3
x1
a = [a1, a2, a3]T
2
2
2
1
2
a
a
r
+
=
2
2
2
2
1
2
3
a
a
a
r
+
+
=

图 10. 等L2范数向量
如图 11 所示，起点位于原点的二维向量x 的模 x  取不同数值c 时，我们可以得到一系列同
心圆，对应的解析式如下：

</details>



## Page 12


![Page 12](Book4_Ch02_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

2
2
2
1x
c
x
=
+
=
x

(15)
强调一点，x 是向量，既有大小、又有方向；而 x  是标量，代表“距离”。  
这个运算符
是一种“向量 → 标量”的运算规则。

10
5
0
 5
 10
x1
x2
10
5
0
 5
 10

图 11. 起点为0、L2范数相等的向量终点位于一系列同心圆上

Bk4_Ch2_03.py 绘制图 11。

三维向量的模
类似地，给定三维向量a：



T
1
2
3
a
a
a
=
a

(16)
三维向量a 的L2范数为：

2
2
3
2
2
1a
a
a
=
+
+
a

(17)
如图 10 (b) 所示，起点位于原点、长度 (模、L2范数) 相等的三维向量终点落在同一正圆球面
上。

单位向量
长度为1 的向量叫做单位向量 (unit vector)。

</details>



## Page 13


![Page 13](Book4_Ch02_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
非0 向量a 除以自身的模得到a 方向上的单位向量 (unit vector in the direction of vector a)：

ˆ = a
a
a
(18)
ˆa 读作 “vector a hat”。a/numpy.linalg.norm(a) 可以计算非0 向量a 方向上的单位向
量。
图 12 (a) 所示平面直角坐标系，起点位于原点的单位向量x = [x1, x2]T 终点位于单位圆 (unit
circle) 上，对应的解析式为：

2
2
2
2
1
1
2
2
1
1

x
x
x
x
=
+
=

+
=
x

(19)
这无数个单位向量x 中，有两个单位向量最为特殊——e1 (i) 和e2 (j)。如图 12 (b) 所示平面直
角坐标系中，e1和e2分别为沿着x1 (水平) 和x2 (竖直) 方向的单位向量：

1
2
1
0
,
0
1


= =
=
=




e
i
e
j

(20)
显然，e1和e2相互垂直。
x1
x2
e1
e2
x1
x2
x = [x1, x2]T
(b)
(a)
1
1
0

= = 

e
i
2
0
1

=
= 

e
j
Unit circle

图 12. 单位向量

张成
图 3 (b) 给出向量a 和b 可以用e1和e2合成得到：

1
2
1
2
4
3
3
4
=
+
= −
+
a
e
e
b
e
e
(21)
(21) 用到的便是向量加减法，这是下一节要介绍的内容。
e1和e2张成 (span) 图 3 (b) 整个平面。白话说，e1和e2好比经纬度，可以定位
2 平面任意一
点。比如，
2 平面上的任意一点x 都可以写成：

</details>



## Page 14


![Page 14](Book4_Ch02_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1 1
2
2
x
x
=
+
x
e
e
(22)
从集合角度来看，
2

x
。
本书第7 章将讲解张成、向量空间等概念。

三维直角坐标系
三维直角坐标系中，e1 (i)、e2 (j) 和e3 (k) 代表沿着横轴、纵轴、竖轴的单位向量：

1
2
3
1
0
0
0 ,
1 ,
0
0
0
1






= =
=
=
=
=









e
i
e
j
e
k

(23)
如图 13 所示，e1 (i)、e2 (j) 和e3 (k) 两两相互垂直。

1
1
0
0


= = 


e
i
x2
x3
x1
e1
e2
e3
2
0
1
0


=
= 


e
j
3
0
0
1


=
= 


e
k

图 13. 三维空间单位向量

同理，图 13 这个三维空间是用e1、e2、e3张成的。白话说，e1、e2、e3相当于经度、维度、海
拔，定位能力从地表扩展到整个地球空间。
3 空间任意一点x 可以写成：

1 1
2
2
3 3
x
x
x
=
+
+
x
e
e
e
(24)
此外，大家可能已经注意到，e1可以用不同的形式表达，比如：

</details>



## Page 15


![Page 15](Book4_Ch02_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
1
1
1
1
1
1
1
0
0
,
0 ,
,
0
0
0
0
0









=
=
=
=











e
e
e
e

(25)
上式中几个e1虽然维度不同，但是本质上等价，它们代表不同维度空间中的e1。这些e1之间
的关系是，从低维到高维或从高维到低维投影。
本书将在第8、9、10 三章由浅入深介绍投影这一重要线性代数工具。

2.4 加减法：对应位置元素分别相加减
从数据角度看，两个等行数列向量相加，结果为对应位置元素分别相加，得到元素个数相同
的列向量，比如下例：

2
5
2
5
3
5
1
5 1
4
−
−+







+
=
+
=
=







−
−







a
b

(26)
两个等行数列向量相减，则是对应元素分别相减，得到等行数列向量，比如：

(
)
2
5
2
5
7
5
1
5
1
6
−−
−
−








−
=
−
=
=








−−
−








a
b

(27)
以上法则也适用于行向量。

几何视角
从几何角度看，向量加法 (vector addition) 结果可以用平行四边形法则 (parallelogram method)
或三角形法则 (triangle method) 获得，具体如图 14 所示。


</details>



## Page 16


![Page 16](Book4_Ch02_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
x1
x2
x1
x2
(a)
(b)
b
a
a + b
a
b
a + b
a   b

图 14. 几何角度看向量加法

向量减法 (vector subtraction) 可以写成向量加法。比如，向量a 减去向量b，可以将向量b 换
向得到−b；然后再计算向量a 与向量−b 之和，即：

(
)
2
5
7
5
1
6
−
−
−
−






−
=
+ −
=
+
=












b
a
b
a
b

(28)
注意，向量a 减去向量b，结果a – b 对应向量箭头指向a 终点；相反，向量b 减去向量a
得到b – a 指向b 终点。
两个向量相同，当且仅当两者大小方向均相同。如果两个向量的模 (长度) 相同但是方向相
反，两者互为反向量。若两个向量方向相同或相反，则称向量平行。
请大家注意以下向量加减法性质：

(
)
(
)
(
)
+
=
+
+
+
=
+
+
+ −
=
a
b
b
a
a
b
c
a
b
c
a
a
0

 (29)

两点距离
向量差a – b 的模 (L2范数)
−
a
b  就是图 14 (a) 中a 和b 两点的欧氏距离，即：

(
)
2
2
2
7
6
49
36
85
−
=
−
=
−
+
=
+
=
a
b
a
b

(30)
a 和b 两点的欧氏距离的平方为：

(
)
2
2
2
2
2
7
6
85
−
=
−
= −
+
=
a
b
a
b

(31)

</details>



## Page 17


![Page 17](Book4_Ch02_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Bk4_Ch2_04.py 计算本节向量加减法示例。

2.5 标量乘法：向量缩放
向量标量乘法 (scalar multiplication of vectors) 指的是标量和向量每个元素分别相乘，结果仍
为向量。从几何角度来看，标量乘法将原向量按标量比例缩放，结果中向量方向同向或反向，如
图 15 所示。

x1
x2
x1
x2
(a)
(b)
a
2a
 1.5a
a

图 15. 向量标量乘法

Bk4_Ch2_05.py 完成图 15 中运算。

请大家注意以下向量标量乘法性质：

</details>



## Page 18


![Page 18](Book4_Ch02_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
(
)
(
)
1
1
0
t
k
t
k
t
t
t
t k
tk
+
=
+
+
=
+
=
=
−
= −
=
a
a
a
a
b
a
b
a
a
a
a
a
a
a
0

(32)
其中，t 和k 为标量。请大家特别注意，0 乘向量a 结果不是0，而是零向量0，这个零向量的
形状取决于向量a。

2.6 向量内积：结果为标量
向量内积 (inner product)，又叫标量积 (scalar product)、点积 (dot product)、点乘。注意，向量
内积的运算结果为标量，而非向量。
给定如下a 和b 两个等行数列向量：





T
1
2
T
1
2
n
n
a
a
a
b
b
b
=
=
a
b

(33)
列向量a 和b 的内积定义如下：

1 1
2
2
1
,
...
n
i
i
n
n
i
a b
a b
a b
a b
=

=
=
=
+
+
+

a b
a b

(34)
(34) 也适用于两个等列数的行向量计算内积。注意，向量内积也是一种“向量 → 标量”的运算
规则。
图 16 所示的两个列向量a 和b 的内积为：

(
)
4
5
4 5
3
2
14
3
2



=

=
+ −
=


−


a b

(35)


</details>



## Page 19


![Page 19](Book4_Ch02_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
x1
x2
a
b
θ
cos
a

图 16. a 和b 两个平面向量

Bk4_Ch2_06.py 计算上述向量内积。此外，还可以用numpy.dot() 计算向量内积。值得
注意的是，如果输入为一维数组，numpy.dot() 输出结果为内积。
如果输入为矩阵，numpy.dot() 输出结果为矩阵乘积，相当于矩阵运算符@，比如
Bk4_Ch2_07.py 给出例子。
numpy.vdot() 函数也可以计算两个向量内积。如果输入是矩阵，矩阵会按照先行后列顺序
展开成向量之后，再计算向量内积。Bk4_Ch2_08.py 给出示例。

常用的向量内积性质如下：

(
) ( )
(
)
(
)
k
t
kt

=


+
=
+


=

a b
b a
a
b
c
a b
a c
a
b
a b

(36)
请读者格外注意以下几个向量内积运算和Σ 求和运算的关系：

1
2
1
2
2
2
2
1
2
1
1
1
2
2
1
n
n
i
i
n
n
i
i
n
n
n
i
i
i
x
x
x
x
x
x
x
x
x y
x y
x y
x y
=
=
=

=
+
+
=

=
+
+
=

=
+
+
=



1 x
x x
x y

(37)
其中，







T
T
T
1
2
1
2
,
1 1
1
,
n
n
x
x
x
y
y
y
=
=
=
x
1
y

(38)

</details>



## Page 20


![Page 20](Book4_Ch02_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本书第5 章还会从矩阵乘法角度介绍更多求和运算。

几何视角
如图 16 所示，从几何角度看，向量内积相当于两个向量的模 (L2范数) 与它们之间夹角余弦值
三者之积：

cos

=
a b
a b

(39)
注意，上式中θ 代表向量a 和b 的“相对夹角”。
此外，向量内积还可以从投影 (projection) 角度来解释，这是本书第9 章要介绍的内容。
a 的L2范数也可以通过向量内积求得：

2
,
=
=

=
a
a
a a
a a
(40)
(40) 左右等式平方得到：

2
2
2
,
=
=

=
a
a
a a
a a
(41)
上式相当于“距离的平方”。

柯西-施瓦茨不等式
观察 (39)，我们可以发现cosθ 的取值范围为 [−1, 1]，因此a 和b 内积取值范围如下：

−



a b
a b
a b
(42)
图 17 所示为7 个不同向量夹角状态。
θ = 0°时，cosθ = 1，a 和b 同向，此时向量内积最大；θ = 180°时，cosθ = −1，a 和b 反向，
此时向量内积最小。
平面上，非零向量a 和b 垂直，a 和b 夹角为90°，两者向量内积为0：

cos90
0

=
=
a b
a b

(43)
多维向量a 和b 向量内积为0，我们称a 和b 正交 (orthogonal)。本书上一章提到，正交是线
性代数的概念，是垂直的推广。


</details>



## Page 21


![Page 21](Book4_Ch02_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
θ
cos(θ)
θ = 0°
θ = 120°
θ = 60°
θ = 30°
θ = 90°
θ = 150°
θ = 180°
1
 1
θ = 0°
θ = 60°
θ = 30°
θ = 90°
θ = 120°
θ = 180°
θ = 150°

图 17. 向量夹角

有了以上分析，我们就可以引入一个重要的不等式——柯西-施瓦茨不等式 (Cauchy–Schwarz
inequality)：

(
)
2
2
2


a b
a
b

(44)
即：



a b
a b
(45)

a b 代表a 和b 向量内积绝对值。
用尖括号来表达向量内积，(44) 可以写成：

2
,
,
,

a b
a a
b b
(46)
即：

,

a b
a b
(47)
在
n 空间中，上述不等式等价于：

</details>



## Page 22


![Page 22](Book4_Ch02_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

2
2
2
1
1
1
n
n
n
i
i
i
i
i
i
i
a b
a
b
=
=
=




















(48)

余弦定理
回忆丛书第一本书讲解的余弦定理 (law of cosines)：

2
2
2
2
cos
c
a
b
ab

=
+
−

(49)
其中，a、b 和c 为图 18 所示三角形的三边的边长。下面，我们来用余弦定理推导 (39)。
如图 18 所示，将三角形三个边视作向量，将三个向量长度代入 (49)，可以得到：

2
2
2
2
cos
=
+
−
c
a
b
a b

(50)
向量a 和b 之差为向量c：

=
−
c
a
b
(51)

a
b
θ
c = a   b

图 18. 余弦定理

(51) 等式左右分别和自身计算向量内积，得到如下等式：

(
) (
)

=
−

−
c c
a
b
a
b
(52)
整理上式得到：

(
) (
)
2

=
−

−
=

+
−
−
=

+
−

c c
a
b
a
b
a a
b b
a b
b a
a a
b b
a b

(53)
利用 (41)，(53) 可以写作：

2
2
2
2
=
+
−

c
a
b
a b
(54)
比较 (50) 和 (54)，可以得到：

</details>



## Page 23


![Page 23](Book4_Ch02_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

cos

=
a b
a b

(55)

在概率统计、数据分析、机器学习等领域，向量内积无处不在。下面举几个例子。
在多维空间中，给定A 和B 坐标如下：

(
)
(
)
1
2
1
2
,
,...,
,
,
,...,
n
n
A a a
a
B b b
b

(56)
计算A 和B 两点的距离AB：

(
)
(
)
(
)
(
)
2
2
2
1
1
2
2
2
1
n
n
n
i
i
i
AB
a
b
a
b
a
b
a
b
=
=
−
+
−
+
+
−
=
−


(57)
用起点位于原点的向量a 和b 分别代表A 和B 点，AB 距离就是a − b 的L2范数，也就是欧几
里得距离：

(
) (
)
2
AB =
−
=
−

−
=

+ −

a
b
a
b
a
b
a a
b b
a b
(58)
回忆《数学要素》一册中介绍的样本方差公式，具体如下：

(
)
(
)
2
1
1
var
1
n
i
i
X
x
n

=
=
−
−

(59)
注意，对于总体方差，上式分母中n – 1 改为n。上式还默认X 为有n 个相等概率值的平均分
布。
令x 为，



T
1
2
n
x
x
x
=
x

(60)
(59) 可以写成：

(
)
(
) (
)
var
1
X
n


−

−
=
−
x
x

(61)
根据广播原则，x − µ 相当于向量x 的每一个元素分别减去µ。
回忆总样本协方差公式：

(
)
(
)(
)
1
1
cov
,
1
n
i
X
i
Y
i
X Y
x
y
n


=
=
−
−
−

(62)
同样，对于总体协方差，上式分母中n – 1 改为n。
同样利用向量内积运算法则，上式可以写成：

</details>



## Page 24


![Page 24](Book4_Ch02_images/page24.png)


<details>
<summary>页面文字内容</summary>

Page 24  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
(
) (
)
cov
,
1
X
Y
X Y
n


−

−
=
−
x
y

(63)
本书第22 章将从线性代数角度再和大家探讨概率统计相关内容。

2.7 向量夹角：反余弦
根据 (39)，可以得到非零向量a 和b 夹角余弦值：

cos

= a b
a b
(64)
通过反余弦，可以得到向量a 和b 夹角：

arccos




=






a b
a b

(65)
arccos() 为反余弦函数，即从余弦值获得弧度。需要时，可以进一步将弧度转化为角度。再次
强调，(65) 代表向量a 和b 之间的“相对角度”。而a 和e1、b 和e1的夹角可以视作“绝对夹角”。

图 16 中向量a 和b 夹角弧度值和角度值可以通过Bk4_Ch2_09.py 计算。

极坐标
下面，我们将向量放在极坐标中解释向量夹角余弦值。给定向量a 和b 坐标如下：

1
1
2
2
,
a
b
a
b




=
=








a
b

(66)
向量a 和b 在极坐标中各自的角度为θa和θb。角度θa和θb的正弦和余弦可以通过下式计算
得到：

1
2
1
2
cos
,   sin
cos
,   sin
a
a
b
b
a
a
b
b





=
=


=
=

a
a
b
b

(67)
θa和θb就相当于绝对角度。

</details>



## Page 25


![Page 25](Book4_Ch02_images/page25.png)


<details>
<summary>页面文字内容</summary>

Page 25  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
θb
θa
a
b
θ

图 19. 极坐标中解释向量夹角

根据角的余弦和差恒等式，cos(θ) 可以由θa和θb正、余弦构造：

( )
(
)
(
)
(
)
(
)
(
)
1
1
2
2
1 1
2
2
cos
cos
cos
cos
sin
sin
b
a
b
a
b
a
a
b
a
b
a b
a b







=
−
=
+
+
=
+
=
a
b
a
b
a b

(68)
将 (67) 代入 (68) 得到：

1
1
2
2
1 1
2
2
cos
a
b
a
b
a b
a b


+
=
+
=
a b
a
b
a
b
a b

(69)
相信大家已经在上式分子中看到向量内积。

单位向量
本章前文介绍过某一向量方向上的单位向量这个概念，单位向量为我们提供了观察向量夹角
余弦值的另外一个视角。
给定两个非0 向量a 和b，首先计算它们各自方向上的单位向量：

ˆ
ˆ
,
=
=
a
b
a
b
a
b
(70)
两个单位向量的内积就是夹角的余弦值：

ˆ
ˆ
cos

=

=
a
b
a b
a
b

(71)

正交单位向量

</details>



## Page 26


![Page 26](Book4_Ch02_images/page26.png)


<details>
<summary>页面文字内容</summary>

Page 26  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本章前文介绍的平面直角坐标系中e1和e2分别代表为沿着横轴、纵轴的单位向量。它们相互
正交，也就是向量内积为0：

1
2
1
2
1
0
,
0
0
1


=
=

=


e e
e e

(72)
在一个平面上，单位向量e1、e2相互垂直，它俩“张起”的方方正正的网格，就是标准直角坐
标系，具体如图 20 (a) 所示。
v1
v2
w1
w2
e1
e2
a
a
a
(a)
(b)
(c)

图 20. 向量a 在三个不同的正交直角坐标系中位置

而平面上，成对正交单位向量有无数组，比如图 21 所示平面两组正交单位向量：

1
2
1
2
1
2
2
3
2
2
2
2
0,
0
1
3
2
2
2
2
2
2






−
−













=

=

=

=


















v
v
w
w

(73)
v1、v2构造如图 20 (b) 所示直角坐标系。类似地，w1、w2也可以构造如图 20 (c) 所示直角坐标
系。也就是一个
2 平面上可以存在无数个直角坐标系。
比较图 20 三幅子图，同一个向量a 在三个直角坐标系中有不同的坐标值。向量a 在图 20 (a) 所
示直角坐标系的坐标值很容易确定为 (2, 2)。目前我们还没有掌握足够的数学工具来计算向量a 在
图 20 (b) 和 (c) 两个直角坐标系中的坐标值。这个问题要留到本书第7 章来解决。

</details>



## Page 27


![Page 27](Book4_Ch02_images/page27.png)


<details>
<summary>页面文字内容</summary>

Page 27  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
x1
x2
x1
x2
(b)
(a)
Unit circle
v1
v2
w1
w2

图 21. 两组正交单位向量

 [e1, e2]、[v1, v2]、[w1, w2] 都叫做
2 的规范正交基 (orthonormal basis)，而 [e1, e2] 有自己
特别的名字——标准正交基 (standard basis)。而且大家很快就会发现 [e1, e2] 旋转一定角度可以得
到 [v1, v2]、[w1, w2]。本书第7 章将深入介绍相关概念。

2.8 余弦相似度和余弦距离

余弦相似度
机器学习中有一个重要的概念，叫做余弦相似度 (cosine similarity)。余弦相似度用向量夹角
的余弦值度量样本数据的相似性。
用k(x, q) 来表达x 和q 两个列向量的余弦相似度，定义如下：

(
)
T
,
k

=
=
x q
x q
x q
x q
x q
(74)
上一节我们介绍过，如果两个向量方向相同，则夹角 θ 余弦值 cos(θ) = 1。若两个向量方向完
全相反，夹角θ 余弦值 cos(θ) = −1。
因此，余弦相似度取值范围在 [−1, +1] 之间。此外，大家是否在余弦相似度中看到相关性系
数的影子？

余弦距离

</details>



## Page 28


![Page 28](Book4_Ch02_images/page28.png)


<details>
<summary>页面文字内容</summary>

Page 28  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
下面再介绍余弦距离 (cosine distance)。余弦距离定义基于余弦相似度，用d(x, q) 来表达x 和
q 两个列向量的余弦距离，具体定义如下：

(
)
(
)
,
1
,
1
d
k

= −
= −x q
x q
x q
x q
(75)
本章前文介绍的欧几里得距离，即L2范数，是一种最常见的距离度量。本节介绍的余弦距离
也是一种常见的距离度量。L2范数的取值范围为 [0, +∞)，而余弦距离的取值范围为 [0, 2]。
本书下一章，以及《概率统计》、《机器学习》将逐步介绍常见距离度量，“距离”的内
涵会不断丰富。

鸢尾花例子
图 22 给出鸢尾花四个样本数据。x(1) 和 x(2) 两个样本对应的鸢尾花都是setosa 这一亚属。x(51)
样本对应的鸢尾花为versicolor 这一亚属；x(101) 样本对应的鸢尾花为virginica 这一亚属。

5.1
3.5
1.4
0.2
4.9
3
1.4
0.2
7
3.2
4.7
1.4
6.3
3.3
6
2.5
x(1), 1
setosa
x(2), 2
setosa
x(51), 51
versicolor
x(101), 101
virginica
Sepal length
Sepal width
Petal length
Petal width

图 22. 鸢尾花的四个样本数据

计算x(1) 和 x(2) 两个向量余弦距离：

( )
( )
(
)
( )
( )
(
)
1
2
1
2
2
2
2
2
2
2
2
2
,
1
,
5.1 4.9
3.5 3
 1.4 1.4
 0.2 0.2
1
5.1
3.5
 1.4
 0.2
4.9
3
 1.4
 0.2
37.49
1
6.34507 5.9169
1 0.99857
0.00142
d
k
= −

+

+

+

= −
+
+
+

+
+
+
= −

= −
=
x
x
x
x

(76)
同理，可以计算得到x(1) 和 x(51) ，x(1) 和 x(101) 两个余弦距离：

( )
(
)
(
)
( )
(
)
(
)
1
51
1
101
,
0.07161
,
0.13991
d
d
=
=
x
x
x
x

(77)

</details>



## Page 29


![Page 29](Book4_Ch02_images/page29.png)


<details>
<summary>页面文字内容</summary>

Page 29  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
可以发现，x(1) 和 x(2) 两朵同属于setosa 亚属的鸢尾花，余弦距离较近，也就是较为相似。
x(1) 和 x(101) 分别属于setota 和virginica 亚属，余弦距离较远，也就是不相似。
大家思考以下几个问题，鸢尾花数据有150 个数据点，任意两个数据点可以计算得到一个余
弦相似度。因此成对余弦相似度有11175 个，大家想想该怎么便捷计算、存储这些数据呢？
此外，大家可以试着先给数据去均值，如图 23 所示，将向量起点移动到原点，然后再计算余
弦距离，并比较结果差异。和之前相比，去均值是否有利于区分不同类别鸢尾花？

0
1
2
3
4
5
6
7
8
Sepal length (cm)
0
1
2
3
4
5
6
Sepal width (cm)

图 23. 向量起点移到鸢尾花数据质心

Bk4_Ch2_10.py 可以完成上述计算。感兴趣的读者可以修改代码计算x(51) 和 x(101) 的余弦
距离，并结合样本标签分析结果。

2.9 向量积：结果为向量
向量积 (vector product) 也叫叉乘 (cross product)，向量积结果为向量。也就是说，向量积一种
“向量 → 向量”的运算规则。
a 和b 向量积，记做 a × b。a × b 作为一个向量，我们需要了解它的方向和大小两个成分。

方向
如图 24 所示，a × b 方向分别垂直于向量a 和b，即a × b 垂直于向量a 和b 构成平面。

</details>



## Page 30


![Page 30](Book4_Ch02_images/page30.png)


<details>
<summary>页面文字内容</summary>

Page 30  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
向量a 和b 以及a × b 三者关系可以用右手法则判断，如图 25 所示。图 25 这幅图中，我们可以
看到a × b 和b × a 方向相反。

Plane spanned by
vectors of a and b
b
a
a × b
θ

图 24. a × b 垂直于向量a 和b 构成平面

b
a
a × b
b
a
b × a
(a)
(b)
θ
θ

图 25. 向量叉乘右手定则

大小
a × b 模，也就是a × b 向量积大小，通过下式获得：

( )
sin 

=
a
b
a b

(78)
其中θ 为向量a 和b 夹角。如图 26 所示，从几何角度，向量积的模 ||a × b|| 相当于图中平行
四边形的面积。


</details>



## Page 31


![Page 31](Book4_Ch02_images/page31.png)


<details>
<summary>页面文字内容</summary>

Page 31  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
x1
x2
a
b
θ
||b||
sinθ ||a||
Area = ||a × b||

图 26. a × b 向量积的几何含义

正交向量之间的叉乘
如图 27 (a) 所示，空间直角坐标系中三个正交向量e1 (i) (横轴正方向)、e2 (j) (纵轴正方向) 和
e3 (k) (竖轴正方向) 向量叉乘关系存在如下关系：

,
,

=

=
=
i
j
k
j
k
i
k
i
j
(79)
图 27 (b) 展示以上三个等式中i、j 和k 前后顺序关系。若调换 (79) 叉乘元素顺序，结果反
向，对应以下三个运算式：

,
,
= −

= −

= −
j
i
k
k
j
i
i
k
j
(80)

e1 (i)
(a)
(b)
e2 (j)
e3 (k)
e3 (k)
e2 (j)
e1 (i)

图 27. 三维空间正交单位向量基底之间关系

特别的，向量与自身叉乘等于0 向量，比如：

,
,
=

=

=
i
i
0
j
j
0
k
k
0
(81)
下列为叉乘运算常见性质：

</details>



## Page 32


![Page 32](Book4_Ch02_images/page32.png)


<details>
<summary>页面文字内容</summary>

Page 32  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
(
)
(
)
(
)
(
)
( )
(
)
(
)
(
)
k
k
k

=

+
=

+

+

=
+ 






=

=



=


a
a
0
a
b
c
a
b
a
c
a
b
c
a
c
b
c
a
b
c
a
b
c
a
b
a
b
a
b
a
b
c
a
b
c

(82)

任意两个向量的叉乘
在三维直角坐标系中，用i、j 和k 表达向量a 和b：

1
2
3
1
2
3
a
a
a
b
b
b
=
+
+
=
+
+
a
k
i
j
k
i
j
b

(83)
整理向量a 和b 叉乘，如下：

(
) (
)
(
)
(
)
(
)
(
)
(
)
(
)
(
)
(
)
(
)
(
)
(
)
(
)
1
2
3
1
2
3
1 1
1 2
1 3
2 1
2
2
2 3
3 1
3 2
3 3
2 3
3 2
3 1
1 3
1 2
2 1
=
a
a
a
b
b
b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b

=
+
+

+
+
=
+

+

+

+


+

+

+

+

−
+
−
+
−
i
j
k
i
j
k
i
i
i
j
i
k
j
i
j
j
j
k
k
i
k
j
k
k
i
j
k
a
b

(84)
a 和b 叉乘还可以通过行列式求解，我们将在本书第4 章讲解。

举个例子
下面结合代码计算a 和b 两个向量叉乘：

1
,
2
2
1
1
1








=
= −








−

−



a
b

(85)
a × b 结果如下：

3
1
1





= −






a
b

(86)

Bk4_Ch2_11.py 计算得到 (86)。其中，numpy.cross() 函数可以用来计算列向量和行向
量的向量积。

</details>



## Page 33


![Page 33](Book4_Ch02_images/page33.png)


<details>
<summary>页面文字内容</summary>

Page 33  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

2.10 逐项积：对应元素分别相乘
元素乘积 (element-wise multiplication)，也称为阿达玛乘积 (Hadamard product) 或逐项积
(piecewise product)。逐项积指的是两个形状相同的矩阵，对应元素相乘得到同样形状的矩阵。向
量是一种特殊矩阵，阿达玛乘积也适用于向量。图 28 给出的是从数据角度看向量逐项积运算。

a
b
=
a   b
a
b

=
a   b

图 28. 向量逐项积运算

给定如下a 和b 两个等行数列向量：





T
1
2
T
1
2
n
n
a
a
a
b
b
b
=
=
a
b

(87)
列向量a 和b 的逐项积定义如下：



T
1 1
2
2
n
n
a b
a b
a b
=
a
b

(88)
逐项积是一种“向量 → 向量”的运算规则。

Bk4_Ch2_12.py 计算行向量逐项积。

2.11 向量张量积：张起网格面
张量积 (tensor product) 又叫克罗内克积 (Kronecker product)，两个列向量a 和b 张量积a ⊗ b
定义如下：

</details>



## Page 34


![Page 34](Book4_Ch02_images/page34.png)


<details>
<summary>页面文字内容</summary>

Page 34  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
1
1
1
1
1 1
1 2
1
2
2
2
2
2 1
2
2
2
T
1
2
1
1
m
m
n
n
n
n
n
m
n
m
n m
m
m
a
b
a
b
a b
a b
a b
a
b
a
b
a b
a b
a b
a
b
a
b
a b
a b
a b































=

=
=
=



























a
b
ab

(89)
向量张量积是一种“向量 → 矩阵”的运算规则。本书偶尔也管张量积叫“外积”。注意，有些教
材中“外积”指的是向量积 (叉乘)。
注意，(89) 上式中abT为向量a 和bT的矩阵乘法。本书第4、5、6 三章要从不同角度讲解
矩阵乘法。
向量a 和其自身张量积a ⊗ a 结果为方阵：

T
1
1
1
1
1 1
1
2
1
2
2
2
2
2
1
2
2
2
T
1
2
1
1
n
n
n
n
n
n
n
n
n
n
n
n
a
a
a
a
a a
a a
a a
a
a
a
a
a a
a a
a a
a
a
a
a
a a
a a
a a






























=

=
=
=



























a
a
aa

(90)
请大家注意张量积一些常见性质：

(
)
(
)
(
)
(
)
(
)
(
)
( )
(
)
(
)
T
T
t
t
t

=


=

+

=

+


+
=

+


=

=



=


a
a
a
a
a
b
b
a
a
b
v
a
v
b
v
v
a
b
v
a
v
b
a
b
a
b
a
b
a
b
v
a
b
v

(91)

几何视角
图 29 所示为从几何图像角度解释向量的张量积。向量a 和b 相当于两个维度上的支撑框架，
两者的张量积则“张起”一个网格面a ⊗ b。
当我们关注b 方向时，网格面沿同一方向的每一条曲线都类似b，唯一的差别是高度上存在
一定比例的缩放，这个缩放比例就是ai。ai是向量a 中的某一个元素。
同理，观察a 方向的网格面，每一条曲线都类似a。向量b 的某一元素bj提供曲线高度的缩
放系数。


</details>



## Page 35


![Page 35](Book4_Ch02_images/page35.png)


<details>
<summary>页面文字内容</summary>

Page 35  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
a
b
a   b
a   b
a
b
a   b
a
b
aib
bja
ai
bj

图 29. 从几何角度解释向量张量积

举个例子
给定列向量a 和b 分别为：





T
T
0.5
0.7
1
0.25
0.6
1
0.8
0.5
0.6
0.9
=
−
−
−
= −
−
a
b

(92)
图 30 所示为张量积 a ⊗ b 结果热图，形状为 6 × 4。
1
0
 1
0.5
 0.5

a
b
=
a   b
6 × 1
4 × 1
6 × 4

图 30. 张量积a ⊗ b 热图
观察 (89)，利用矩阵乘法展开，发现 a ⊗ b 可以写成两种形式：

</details>



## Page 36


![Page 36](Book4_Ch02_images/page36.png)


<details>
<summary>页面文字内容</summary>

Page 36  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com



1
2
1
T
1
T
2
T
1
n
n
b
b
b
a
a
a


=







= 







a
b
a
a
a
b
b
a
b
b

(93)
上式中，第一种形式相当于，a 先按不同比例 (bj) 缩放得到bja，再左右排列。第二种形式相
当于，bT先按不同比例 (ai) 缩放得到aibT，再上下叠加。如果对于 (93) 这种矩阵乘法展开方式感
到陌生，请大家读完第4 ~ 6 章后再回头看这部分内容。
如图 31 (a) 所示，a ⊗ b 的每一列都和a 相似，也就是说它们之间呈现倍数关系。类似地，如
图 31 (b) 所示，a ⊗ b 等价于abT，因此a ⊗ b 每一行都和bT相似，也呈现倍数关系。
本书第7 章会聊到向量的秩 (rank)，大家就会知道a ⊗ b 的秩为1，就是因为行、列这
种“相似”。

a
b
=
a   b
6 × 1
4 × 1
6 × 4
b1a
b2a
b3a
b4a
b1
b2
b3
b4
@
a
bT
=
a   b
6 × 1
1 × 4
a1bT
a2bT
a3bT
a4bT
a5bT
a6bT
a1
a2
a3
a4
a5
a6
(a)
(b)

图 31. a ⊗ b 的列、行存在的相似
图 32 (a) 所示为张量积 a ⊗ a 结果热图，形状为 6 × 6 方阵。图 32 (b) 所示为张量积 b ⊗ b 结
果热图，形状为 4 × 4 对称方阵。显然，a ⊗ a 和b ⊗ b 都是对称矩阵。

a
a
=
a   a
6 × 1
6 × 1
6 × 6

b
b
=
b   b
4 × 1
4 × 1
4 × 4
(a)
(b)

图 32. a ⊗ a 和b ⊗ b 向量张量积


</details>



## Page 37


![Page 37](Book4_Ch02_images/page37.png)


<details>
<summary>页面文字内容</summary>

Page 37  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Bk4_Ch2_13.py 绘制图 30、图 31、图 32。

在Bk4_Ch2_13.py 的基础上，我们用Streamlit 和Plotly 制作了一个App，用来展示向量张量
积。App 中，大家可以改变向量元素个数。向量是由随机数发生器产生，保留小数点后一位。请
大家参考Streamlit_Bk4_Ch2_13.py。

《概率统计》将介绍，如果两个离散随机变量X 和Y 独立，联合概率 pX,Y(x,y) 等于 pX(x) 和
pY(y) 这两个边缘概率质量函数PMF 乘积：

(
)
( )
( )
,
Marginal
Marginal
Joint
,
X Y
X
Y
p
x y
p
x
p
y
=


(94)
如图 33 所示，pX(x) 和 pY(y) 可以分别用火柴梗图可视化，而pX,Y(x,y) 用二维火柴梗图展示。
从线性代数角度，当x 和y 分别取不同值时，pX(x) 和 pY(y) 相当于两个向量，而pX,Y(x,y) 相
当于矩阵。X 和Y 独立时，pX,Y(x,y) 值的矩阵就是pY(y) 和 pX(x) 两个向量的张量积。
Joint, pX,Y(x,y)
0.0
0.1
0.2
8
7
6
5
4
3
2
1
0
Y = y
X = x
0
1
2
3
4
5
6
7
8
Marginal, pX(x)
Marginal, pY(y)
PMF

图 33. 离散随机变量独立条件下，联合概率 pX,Y(x,y) 等于 pY(y) 和 pX(x) 乘积

本章聊了聊向量常见运算。学完本章，希望大家看到任何向量和向量运算，可以试着从几
何、数据两个角度来思考。

</details>



## Page 38


![Page 38](Book4_Ch02_images/page38.png)


<details>
<summary>页面文字内容</summary>

Page 38  |  Chapter 2 向量运算  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
从几何角度，向量是既有长度又有方向的量。从数据角度，表格数据就是矩阵。而矩阵的每
一行向量是一个样本点，每一列向量代表一个特征。

·

图 34. 总结本章重要内容的四幅图

向量有两个元素——长度和方向。向量的长度就是向量的模，向量之间的相对角度可以用向
量内积来求解。
提到向量模、L2范数、欧几里得距离，希望大家能够联想到正圆、正圆球。本书第3 章还要
介绍更多范数以及它们对应的几何图像。
向量内积的结果是个标量，请大家格外注意向量内积和矩阵乘法联系，以及和Σ 求和运算之
间的关系。
从几何视角看向量内积特别重要，请大家格外关注向量夹角余弦值、余弦定理、余弦相似
度、余弦距离，以及本书后续要讲的标量投影、向量投影、协方差、相关性系数等数学概念之间
的关系。
向量的叉乘结果还是个向量，这个向量垂直于原来两个向量构成的平面。
几何视角下，张量积像是张起一个网格面。张量积在机器学习和数据科学算法中应用特别广
泛，有关这个运算的性质我们会慢慢展开讲解。

对于习惯MATLAB 或R 语言的读者，如果转用Python 感到不适应的话，推荐大家参考：
http://mathesaurus.sourceforge.net/
网站整理了常用MATLAB-R-Python 命令、函数之间关系。


</details>
