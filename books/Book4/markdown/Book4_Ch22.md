# Book4_Ch22_数据与统计__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch22_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
22
Statistics Meet Linear Algebra
数据与统计
有数据的地方，必有矩阵，亦必有统计

毫无争议的是，人类无法准确地地判断事物的真伪，我们能做就是遵循更大的可能性。
It is truth very certain that, when it is not in one's power to determine what is true, we ought to follow
what is more probable.
—— 勒内·笛卡尔 (René Descartes)  |  法国哲学家、数学家、物理学家  |  1596 ~ 1650

◄
numpy.linalg.norm() 计算范数
◄
numpy.ones() 创建全1 向量或全1 矩阵
◄
seaborn.heatmap() 绘制热图
◄
seaborn.kdeplot() 绘制核密度估计曲线


</details>



## Page 2


![Page 2](Book4_Ch22_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

矩阵角度看数据
行向量
列向量
均值
定义
矩阵运算
投影角度看均值
数据质心
去均值，中心化
数据惯性
分类数据
簇质心
簇惯性
簇协方差矩阵
方差
定义
几何角度
协方差矩阵
协方差
相关性系数
余弦相似性
数据与统计


</details>



## Page 3


![Page 3](Book4_Ch22_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
22.1 统计 + 线性代数：以鸢尾花数据为例
本章大部分内容以鸢尾花数据为例，从线性代数运算视角讲解均值、方差、协方差、相关性
系数、协方差矩阵、相关性系数矩阵等统计相关知识点。

鸢尾花数据集
回顾鸢尾花数据集，不考虑鸢尾花品种，数据矩阵X 的形状为150 × 4，即150 行、4 列。
鸢尾花数据集共有四个特征——花萼长度、花萼宽度、花瓣长度和花瓣宽度。这些特征依次
对应X 的四列。图 1 所示为用热图可视化鸢尾花数据集。数据的每一行代表一朵花，每一列代表
一个特征上的所有数据。

0
2
4
6
8
Sepal length
Sepal width
Petal length
Petal width
150 data points

图 1. 鸢尾花数据，原始数据矩阵X，单位为厘米 (cm)

Bk4_Ch22_01.py 中Bk4_Ch22_01_A 部分绘制图 1。

</details>



## Page 4


![Page 4](Book4_Ch22_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
22.2 均值：线性代数视角
从样本数据矩阵X 中，取出任意一列列向量xj。xj代表着第j 特征的所有样本数据构成的列
向量：

1,
2,
,
j
j
j
n j
x
x
x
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

(1)
列向量xj对应随机变量Xj。
通过样本数据估算随机变量Xj的期望值 (均值) E(Xj)：

(
)
1,
2,
,
,
1
E
1
n
j
j
n j
j
j
i j
i
x
x
x
X
x
n
n

=
+
+
+
=
=
=


(2)
注意，(2) 上式中1/n 为权重。计算均值时，(2) 中每个数据点为等概率。我们以后还会遇
到加权平均值 (weighted average)，也就是说计算均值时不同的数据点权重不同。
本书中，E(Xj) 等价于E(xj)。E(xj) 对应的线性代数运算如下：

(
)
(
)
T
T
,
1
E
E
1
n
j
j
j
j
j
j
j
i j
i
X
x
n
n
n
n
n

=


=
=
=
=
=
=
=

x
1
1 x
x
1
1 x
x

(3)
其中，1 为全1 列向量，行数和xj一致。
(3) 左乘n 可以得到如下等式：

(
)
T
T
E
j
j
j
j
j
j
n
n

=
=

=

=
=
x
x 1
1 x
x
1
1 x
(4)
图 2 所示为计算E(xj) 对应的矩阵运算示意图。

E(xj)
1T
xj
@
=
E(xj)
×
1/n

图 2. 计算xj期望值/均值

利用矩阵运算分别得到鸢尾花的四个特征的期望值：

</details>



## Page 5


![Page 5](Book4_Ch22_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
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
1
1
Sepal length
2
2
Sepal width
3
3
Petal length
4
4
Petal width
E
5.843
E
3.057
E
3.758
E
1.199




=
=



=
=

=
=



=
=

x
x
x
x

(5)

向量视角
下面我们聊一聊解释E(xj) 的有趣角度——投影。
如图 3 所示，E(xj) 是一个标量，而向量E(xj)1 相当于向量xj在1 方向上投影的向量投影结
果：

(
)
(
)
T
T
T
j
E
pro
j
j
j
j
n
=
=
=
1
x 1
x 1
x
1
x
1
1
1 1

(6)
再次注意，E(xj) 为标量；E(xj)1 为向量，和1 平行。
图 3 中，1 方向上解释了xj中E(xj)1 这部分分量，没有被解释的向量分量为：

(
)
(
)
E
proj
j
j
j
j
−
−
=
1
x
x
x
x
1
(7)
(7) 这部分垂直于1，也就是说：

(
)
(
)
Scalar
T
T
T
T
T
T
T
T
proj
0
j
j
j
j
j
j
j
j
n
n
n




−
−
=
−
=
−
=




=

1
x 1
x 1
1
x
x
1
x
1
1 x
1 1
1 x
x 1

(8)
注意，上式中
T
jx 1 为标量，因此
(
)
(
)
T
T
T
T
j
j
=
1
x 1 1
x 1 1 1 。均值作为一个统计量，它能解释列
向量xj一部分特征。xj − E(xj)1 将在标准差 (方差平方根) 中加以解释。

xj
1
E(xj)1

图 3. 投影角度看期望值

两个极端例子

</details>



## Page 6


![Page 6](Book4_Ch22_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
如果xj所有元素均相同，比如全都是k，那么xj可以写成：

1
1
1
j
k
k
k
k
k






=
=
=






x
1
(9)
这种情况，xj和1 共线。
再举个相反的例子，如果xj和1 垂直，

T
0
j =
1 x

(10)
也就是意味着E(xj) = 0。也就是说，xj在1 方向的标量投影为0。
对于最小二乘法线性回归，xj − E(xj)1 垂直于1 这一结论格外重要。本系列丛书《数据
科学》将深入讨论如何用向量视角解释最小二乘法线性回归。

22.3 质心：均值排列成向量
上一节，我们探讨了一个特征的均值，本节介绍数据矩阵X 的每列特征均值构成的向量，我
们管这个向量叫做数据的质心 (centroid)。图 4 所示为平面上数据X 的质心位置。

µX
dist(x(i), µX)
x(i)

图 4. 平面上数据矩阵X 质心位置

列向量

</details>



## Page 7


![Page 7](Book4_Ch22_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
X 样本数据的质心µX定义如下：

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
E
E
E
D
D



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






= 







X
μ
x
x
x

(11)
注意，为了方便运算，µX被定义为列向量。
比如，在多元高斯分布中，我们会用到列向量µX。比如，多元高斯分布的概率密度函数：

( )
(
)
(
)
(
)
2
T
1
1
2
1
exp
2
2π
D
f
−


−
−
−




=
X
X
X
x
μ
Σ
x
μ
x
Σ

(12)
上式中，几何角度来看，x – µX相当于“平移”，
1
−
Σ
则提供“缩放 + 旋转”。对这部分内容感到
生疏的读者，请回顾本书第20 章。
前文介绍过，µX可以通过如下矩阵运算获得：

(
)
T
1
2
T
T
D
n
n









=
=






=
X
1 X
X 1
μ

(13)
其中，样本数据矩阵X 为n 行、D 列矩阵，即有n 个样本，D 个特征。
整理 (13) 得到两个等式：

(
)
T
T
T
n
n
=

=

X
X
X 1
μ
1 X
μ

(14)
举个例子，鸢尾花数据质心位置：

5.843
3.057
3.758
1.199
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


X
μ

(15)
本书第5 章讲过上述内容。

行向量
为了区分，丛书特别定义 E(X) 为行向量，即：

</details>



## Page 8


![Page 8](Book4_Ch22_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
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


(
)
1
2
1
2
T
T
E
E
E
E
D
D
n



= 



=
=
=
X
1 X
μ
X
x
x
x

(16)
整理 (16)，可以得到：

(
)
T
E
n
=
1 X
X
(17)
图 5 所示为计算质心示意图，以及E(X) 和µX之间关系。
E(X) 一般用在和数据矩阵X 相关的计算中，比如中心化 (去均值) X − E(X)。X − E(X) 用到了
本书第4 章介绍的“广播原则”。
注意，本系列丛书中，E(χ) 仍然为列向量。χ 代表X1、X2 … 等随机变量构成的列向量。
E(●) 为求期望值运算符，作用于列向量χ，结果还是列向量。而X 的每一列代表一个随机变量，
E(●) 作用于数据矩阵X 时，E(X) 为行向量。

X
@
lT
E()
n × D
Transpose
µX
E(X)

图 5. 计算X 样本数据的质心µX

22.4 中心化：平移

中心化、去均值
数据矩阵X 中第j 特征特征数据xj减去其均值µj，对应的矩阵运算为：

T
T
1
1
j
j
j
j
j
n
n



−
=
−
=
−




M
x
1
x
11 x
I
11
x
(18)
上式没有使用“广播原则”。其中，11T为全1 列向量和其转置乘积，结果为方阵。
而数据矩阵X 中每一列数据xj分别减去对应本列均值µj得到Xc，对应矩阵运算为：

</details>



## Page 9


![Page 9](Book4_Ch22_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
T
T
T
1
1
c
n
n
n




=
−
=
−
=
−








M
X 1
X
X
1
X
11 X
I
11
X
(19)
我们管这个运算叫做数据中心化 (centralize)，也叫去均值 (demean)。
令：

T
1
n
=
−
M
I
11
(20)
本章后文称M 为中心化矩阵，或去均值矩阵。
为了方便，我们一般利用广播原则来中心化X，即X 减去行向量E(X) 得到Xc：

(
)
E
c =
−
X
X
X
(21)
中心化后，数据Xc质心位于原点0。

中心化矩阵
我们在 (18) 和 (19) 都看到了中心化矩阵M，下面我们简单分析一下这个特殊矩阵。
将M 展开得到：

T
1
1
1
1
1 1
1
1
1
1
1
1
1
1 1
1
1
1
1
1
1
1
1
1 1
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
n
n
n
n
n
n
n
−
−
−












−
−
−






=
−
=
−
=












−
−
−






M
I
11

(22)
矩阵M 为对称矩阵，M 的主对角线元素为1 – 1/n，剩余元素为–1/n。
矩阵M 为幂等矩阵，即满足：

=
MM
M
(23)
将 (20) 代入上式，展开整理：

T
T
T
T
T
T
T
T
T
1
1
1
1
1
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



=
−
−
=
−
−
+






=
−
−
=
−
=
MM
I
11
I
11
II
11 I
I
11
11
11
I
11
11
I
11
M

(24)
我们在后文还会用到M 这个中心化矩阵。
(24) 中所有全1 列向量1 等长，形状均为n × 1。因此11T结果为n × n 方阵，矩阵中每个元素
都是1。而1T1 结果为标量n。我们也会在很多运算中看到11T中两个1 长度不同。此时，11T结
果为长方阵。此外，(24) 中两个单位矩阵I 也都是n × n 方阵。大家遇到单位矩阵时要注意其形
状，比如IAm×nI = Am×n这个等式左右的单位矩阵形状显然不同，左边I 形状为m × m，右边I 形状
为n × n。

</details>



## Page 10


![Page 10](Book4_Ch22_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

标准化：平移 + 缩放
在中心化的基础上，我们可以进一步对Xc进行标准化 (standardization 或z-score
normalization)。计算过程为，对原始数据先去均值，然后每一列再除以对应标准差。对应的矩阵
运算如下：

(
)
(
)
1
1
E
c
−
−
=
=
−
X
Z
X S
X
X
S

(25)
其中，缩放矩阵S 为：

(
)
(
)
1
1
2
2
0
0
0
0
diag diag
0
0
D









=
= 





S
Σ

(26)
其中，里层diag() 提取对角线元素，结果为向量；外层diag() 将向量展成对角方阵。
(25) 处理得到的数值实际上是原始数据的z 分数 (z score)，含义是距离均值若干倍的标准差
偏移。比如说，标准化得到的数值为3，也就是说这个数据距离均值3 倍标准差偏移。数值的正
负表达偏移的方向。
注意，数据标准化过程也是一个“去单位化”过程。去单位数值有利于联系、比较单位不
同、取值范围差异较大的样本数据。此外，本章不会区分总体标准差和样本标准差记号。

惯性
数据惯性 (inertia) 可以用来描述样本数据紧密程度，惯性实际上就是总离差平方和 (Sum of
Squares for Deviations, SSD)，定义如下：

(
)
( )
(
)
(
)
( )
(
)
( )
2
T
1
1
1
2
2
2
2
,
SSD
dist
E
E
i
i
i
n
n
n
i
i
i
=
=
=
=
−
=
=
−



X
X
μ
x
X
x
X
x

(27)
如图 4 所示，SSD 相当于样本点和质心E(X) 欧氏距离平方和。
(27) 相当于中心化数据Xc每个行向量和自身求内积后，再求和。用迹 trace() 可以方便得到
SSD 结果：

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
T
T
SSD
trace
trace
E
E
c
c
=
=
−
−
X
X
X
X
X
X
X

(28)

Bk4_Ch22_01.py 中Bk4_Ch22_01_B 部分绘制图 6 并计算SSD。请大家根据本节代码自
行计算并绘制标准化鸢尾花数据热图。

</details>



## Page 11


![Page 11](Book4_Ch22_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

22.5 分类数据：加标签
大家都清楚鸢尾花样本数据有三类标签，定义为C1、C2、C3，具体如图 7 所示。

150 data points
Sepal length
Sepal width
Petal length
Petal width
C1
C2
C3

图 7. 鸢尾花数据分为三类

簇质心
类似µX，任意一类标签为Ck样本数据的簇质心μk，定义如下：

(
)
( )T
1
count
k
k
i C
k
i
C

=

μ
x

(29)
公式看上去复杂，道理其实很简单。
翻译一下，对于属于某个标签Ck的所有样本数据x(i) (
k
i
C

)，求其各个特征平均值，构造成
一个新的列向量µk。图 8 所示为样本数据质心µX，和三个不同标签数据各自的簇质心µ1、µ2和
µ3之间的关系。
注意，x(i)为行向量，而µk为列向量。这就是为什么 (29) 存在转置运算。


</details>



## Page 12


![Page 12](Book4_Ch22_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
µ1
µ3
µ2
L2 distance
µX

图 8. 样本数据质心µX，和三类数据各自的质心µ1、µ2 和µ3

举个例子
假设样本数据中只有第2、5、6 和9 四个数据点标签为C1，它们构成了原始数据的一个子
集：{(x(2), y(2) = C1), (x(5), y(5) = C1), (x(6), y(6) = C1), (x(9), y(9) = C1)}。
数据点有两特征，具体坐标值如下：

( )


( )


( )


( )


2
5
6
9
2
3 ,
3 1 ,
2
2 ,
1
6
=
=
= −
=
x
x
x
x

(30)
则标签为C1簇质心位置为 [1, 3]T，具体运算过程如下：

(
)
( )
(
)
( )
( )
( )
( )
(
)








(
)
T
T
T
1
2
5
6
9
T
T
1
1
T
T
T
T
1
1
1
count
count
1
1
2
3
3
1
2
2
1
6
3
4
i
C
i C
C
C

=
=
+
+
+

=
+
+ −
+
= 


μ
x
x
x
x
x

(31)
以鸢尾花数据为例，计算簇质心就是对图 7 三组标签不同样本数据分别计算质心。图 9 不同颜
色的 × 代表不同标签鸢尾花的簇质心位置。


</details>



## Page 13


![Page 13](Book4_Ch22_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Sepal length
Sepal width
Petal length
Petal width
Sepal length
Sepal width
Petal length
Petal width
Setosa
Versicolor
Virginica

图 9. 鸢尾花数据簇质心位置

22.6 方差：均值向量没有解释的部分
对于总体来说，随机变量X 方差的计算式为：

(
)
(
)
(
)
2
1
1
var
E
n
i
i
X
x
X
n
=
=
−


(32)
注意，上式有一个假设前提——X 为有n 个等概率值1/n 的平均分布。否则，我们要把1/n 替
换成具体的概率值pi。不做特殊说明时，本书默认总体或样本取值都为等概率。
对于样本来说，随机变量X 方差可以用连续分布的样本来估计：

(
)
(
)
(
)
2
1
1
var
E
1
n
i
i
X
x
X
n
=
=
−
−

(33)
对于数据矩阵X 而言，第j 列数据xj的方差有几种不同表达方式：

(
)
(
)
2
,
var
var
j
j
j
j j
X


=
=
=
x

(34)

</details>



## Page 14


![Page 14](Book4_Ch22_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

中心化矩阵
利用中心化矩阵M，
(
)
(
)
2
1
E
n
i
i
x
X
=
−

可以写成：

(
)
(
)
(
)
2
T
T
T
T
1
E
n
i
i
x
X
=
−
=
=
=

Mx
Mx
x M Mx
x Mx
(35)
此外，利用向量范数，
(
)
(
)
2
1
E
n
i
i
x
X
=
−

还可以写成：

(
)
(
)
( )
(
)
( )
(
)
( )
2
2
T
2
1
E
E
E
E
n
i
i
x
X
=
−
=
−
−
=
−

x
x
x
x
x
x

(36)
上式也用到了“广播原则”。

向量视角
图 10 中，x 在1 方向上向量投影为E(x)1。相当于x 被分解成E(x)1 和x – E(x)1 两个向量分
量。
E(x)1 和1 平行，而x – E(x)1 和1 垂直。而向量x – E(x)1 的模的平方就是 (36)，即：

( )
(
)
(
)
2
2
2
1
E
E
n
i
i
x
X
=
−
=
−

x
x 1

(37)

x
1
E(x)1
x   E(x)1

图 10. 投影角度看方差和标准差

鸢尾花数据
计算鸢尾花数据X 每一列标准差，以向量方式表达：

T
Sepal length
Sepal width
Petal length
Petal width
0.825
0.434
1.759
0.759


= 



X
σ

(38)

</details>



## Page 15


![Page 15](Book4_Ch22_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
X 第三个特征，也就是花瓣长度X3对应的标准差最大。图 11 所示为KDE 估计得到的鸢尾花
四个特征分布图。
KDE 是核密度估计 (Kernel Density Estimation, KDE)，采用核函数拟合样本数据点，用
来模拟样本数据在某一个特征上的分布情况。这是本系列丛书《概率统计》一册要讲解的话题。

µ1 = 5.843,  σ1 = 0.825
µ2 = 3.057,  σ2 = 0.434
µ3 = 3.758,  σ3 = 1.759
µ4 = 1.199,  σ4 = 0.759
0
2
4
6
8
0.0
0.2
0.4
0.6
0.8
1.0
Probability density
Sepal length
Sepal width
Petal length
Petal width

图 11. 鸢尾花数据四个特征上分布

Bk4_Ch22_01.py 中Bk4_Ch22_01_C 部分绘制图 11。

22.7 协方差和相关性系数

协方差
不考虑样本和总体的区别，列向量数据x 和y 协方差 cov(x, y) 可以通过下式获得：

(
)
( )
(
)
( )
(
)
(
)
(
)
( )
(
)
T
T
T
T
2
1
1
1
1
2
E
E
c
E
,
ov
E
n
n
n
i
i
i
i
i
n
i
i
i
i
i
n
n
n
x y
n
x
X
y
Y
n
x
y
n
=
=
=
=
−
=




−


−









=
=
−
−
−

=




x
x 1
y
y 1
x y
x 1y 1
x y

(39)
注意，上式同样有假设前提，即随机变量 (X, Y) 取到 (xi, yi) 的概率均为1/n。
对于数据矩阵X，列向量xi和xj的协方差有几种不同表达方式：

</details>



## Page 16


![Page 16](Book4_Ch22_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
(
)
,
,
c
c
v
o
,
o
,
v
i
j
i j
i
j
i j
i
j
X
X


=
=
=
x x

(40)

中心化矩阵
利用中心化矩阵M，
(
)
(
)
( )
(
)
1
E
E
n
i
i
i
x
X
y
Y
=
−
−

可以写成：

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
T
T
1
E
E
n
i
i
i
x
X
y
Y
=
−
−
=
=
=

Mx
My
x M My
x My
(41)
联合 (35) 和 (41)，下式成立：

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
( )
(
)
(
)
(
)
( )
(
)


2
T
T
T
1
1
T
T
T
2
1
1
E
E
E
E
E
E
n
n
i
i
i
i
i
n
n
i
i
i
i
i
x
X
x
X
y
Y
y
Y
x
X
y
Y
=
=
=
=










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




−
−
−
=
−
−
−




x Mx
x My
x
M x
y
y Mx
y My
y
 (42)
上式中，协方差矩阵已经呼之欲出！

相关性系数
随机变量X 和Y 相关性系数的定义为：

(
)
(
)
(
)
( )
(
)
,
cov
,
cov
,
corr
,
var
var
X
Y
X Y
X Y
X Y
X Y
X
Y


=
=
=

(43)
相关性系数可以看做是随机变量z 分数的协方差。
用向量内积形式来写，列向量数据x 和y 相关性系数 corr(x, y) 计算式如下：

(
)
( )
(
)
( )
(
)
( )
( )
( )
( )
( )
( )
E
E
E
E
corr
E
E
E
E
,



−

−
−
−
=
=







−
−
−
−



x
x
y
y
x
x
y
y
x y
x
x
y
y
x
x
y
y

(44)
相信大家已经在上式中看到“平移”和“缩放”两步几何操作。上式把线性相关系数和向量内积联
系起来。本书第2 章介绍的余弦相似度 (cosine similarity) 也是通过两个向量的夹角的余弦值来度
量它们之间的相似性：

cosine similarity
cos( )


=
= x y
x
y
(45)
大家已经发现上两式在形式上高度相似。

向量内积、协方差

</details>



## Page 17


![Page 17](Book4_Ch22_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
实际上，向量内积和协方差相似之处更多。比如，向量内积和协方差都满足交换律：

(
)
(
)
cov
,
cov
,
X Y
Y X

=

=
x y
y x

(46)
向量的模类似标准差：

(
)
(
)
var
cov
,
X
X
X X

=

=
=
x
x x

(47)
向量之间夹角余弦值类似线性相关性系数：

(
)
(
)
(
)(
)
(
)
,
c
cos
E
ov
,
corr
,
X
Y
X Y
X
Y
X
Y
X
Y
X Y
X Y







−
−
=
=

=
= x y
x
y

(48)
(48) 可以分别整理成如下等式：

(
)
,
o
cos
c v
,
X Y
X
Y
X Y




=

=
x y
x
y

(49)
此外，余弦定理可以用在向量内积和协方差上：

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
( )
(
)
2
2
2
2
2
2
,
2
2
2
cos
var
var
var
2cov
,
2
var
var
var
2
cov
,
X Y
X
Y
X Y
X
Y
X
Y
X
Y
X Y
aX
bY
a
X
b
Y
ab
X Y






+
+
=
+
+
+
=
+
+
=
+
+
+
=
+
+
x
y
x
y
x
y

(50)
余弦的取值范围是 [−1, 1]，线性相关系数的取值范围也是 [−1, 1]。图 12 所示为余弦相似度和
夹角θ 关系。
有了这种类比，下一章，我们将创造“标准差向量”，用向量视角解释质心、标准差、方差、
协方差、协方差矩阵等统计描述。
值得注意的是，统计中的方差和协方差运算都存在“中心化”，即去均值。也就是说，从
几何角度来看，方差和协方差运算中都默认将“向量”起点移动到质心。


</details>



## Page 18


![Page 18](Book4_Ch22_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
0
π/6
π/3
π/2
2π/3
5π/6
π
-0.5
0
0.5
1
θ
cos(θ)
θ = π/2
θ = π
θ = π/4
θ = 3π/4
θ = 0
θ = 90°
θ = 180°
θ = 45°
θ = 135°
θ = 0°

图 12. 余弦相似度

22.8 协方差矩阵和相关性系数矩阵

协方差矩阵
对于矩阵X = [x1, x2, …, xD] 每两个列向量数据之间的协方差可以构造得到协方差矩阵
(covariance matrix)：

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
1,1
1,2
1,
1
1
1
2
1
2,1
2,2
2,
2
1
2
2
2
,1
,2
,
1
2
cov
,
cov
,
cov
,
cov
,
cov
,
cov
,
cov
,
cov
,
cov
,
D
D
D
D
D
D
D D
D
D
D
D





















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








x x
x x
x x
x
x
x
x
x
x
Σ
x
x
x
x
x
x

(51)
很明显协方差矩阵是对称矩阵。协方差矩阵又叫方差-协方差矩阵，这是因为Σ 对角线元素均
为方差，其余元素为协方差。
样本协方差矩阵Σ 则可以用数据矩阵X 计算得到：

(
)
(
)
T
Centered
Centered
E
E
1
n



−
−









−
X
X
X
X
Σ =

(52)

</details>



## Page 19


![Page 19](Book4_Ch22_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
对于总体，分母则改为n。特别地，如果n 足够大，n 和n – 1 对计算影响可以忽略不计。
用中心化数据Xc代替X − E(X)，(52) 可以写成：

T
1
c
c
n −
X
X
Σ =
Gram matrix

(53)
相信大家已经在上式中看到了格拉姆矩阵。这也就是说，协方差矩阵Σ 某种程度上就是Xc的
格拉姆矩阵。

特征值分解
由于协方差矩阵为对称矩阵，对Σ 进行特征值分解，得到：

T
=
Σ
VΛV
(54)
得知协方差矩阵为对称矩阵，不知道大家是否立刻想到本书第20 章介绍的二次型，将Σ 写成
二次型
T
 x Σx 。将 (54) 代入
T
 x Σx ，得到：

T
T
T
T
T
T
T
2
2
2
2
1
1
2
2
1

D
D
D
j
j
j
y
y
y
y




=




=
=
=








=
+
+
+
= 
y
y
x Σx
x VΛV x
V x
Λ V x
y Λy

(55)
从几何角度来看，
T
y Λy 就是正椭球，这意味着
T
 x Σx 为旋转椭球。
特别地，当D = 2 时，
T
 x Σx 代表旋转椭圆：



(
)
1,1
1,2
1
T
2
2
1
2
1,1
1
1,2
2,1
1
2
2,2
2
2,1
2,2
2
x
x
x
x
x x
x
x











=
=
+
+
+







x Σx

(56)
T
y Λy 为正椭圆：



1
1
2
2
1
2
1
1
2
2
2
T
2
0
0
y
y
y
y
y
y







=
=
+






y Λy

(57)
如图13 所示，正是 (54) 中的V 完成正椭圆到旋转椭圆的“旋转”。如果大家对于几何变换细节
感到陌生的话，请回顾本书第14、20 章。


</details>



## Page 20


![Page 20](Book4_Ch22_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Rotate
x1
x2
y1
y2

图 13. 旋转椭圆到正椭圆

相关性系数矩阵
相关性系数矩阵 (correlation matrix) P 定义为：

1,2
1,
1,2
2,
1,
2,
1
1
1
D
D
D
D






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
Ρ

(58)
P 和Σ 的关系为：

=
Σ
SΡS
(59)
S 就是 (26) 定义的缩放矩阵，S 是个对角方阵。
再进一步，(58) 可以写成：

(
)
(
)
(
)
(
)
1
T
1
E
E
1
n
−
−






−
−






−
X
X
X
S
X
P
S
=
Translate + Scale
Translate + Scale

(60)
我们可以在上式中看到“平移”、“缩放”两步操作。
同时，我们在 (60) 中看到了 (25) 定义的z 分数矩阵ZX。因此，(60) 可以写成：

T
1
n −
X
X
Z
Z
P =

(61)
相关性系数矩阵P 可以看做ZX的协方差矩阵。也就是说，P 相当于的格拉姆矩阵ZX。准确
地说，ZX的格拉姆矩阵为
(
)
T
1
n
=
−
X
X
Z
Z
P 。

鸢尾花数据集

</details>



## Page 21


![Page 21](Book4_Ch22_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
对于鸢尾花数据，它的协方差矩阵Σ 为：

Sepal length
Petal length
Petal width
Sepal width
Sepal length
Sepal width
Petal length
Petal widt
0.686
0.042
1.274
0.516
0.042
0.190
0.330
0.122
1.274
0.330
3.116
1.296
0.516
0.122
1.296
0.581







=









−
−
−
−
−
−
Σ
h

(62)
鸢尾花数据的相关性系数矩阵P 为：

Sepal length
Petal length
Petal width
Sepal width
Sepal length
Sepal width
Petal length
Petal widt
1.000
0.118
0.872
0.818
0.118
1.000
0.428
0.366
0.872
0.428
1.000
0.963
0.818
0.366
0.963
1.000







=









−
−
−
−
−
−
Ρ
h

(63)
图 14 所示为Σ 和P 的热图。观察相关性系数矩阵P，可以发现花萼长度和花萼宽度线性负相
关，花瓣长度和花萼宽度线性负相关，花瓣宽度和花萼宽度线性负相关。当然，鸢尾花数据集样
本数量有限，通过样本数据得出的结论还不足以推而广之。

Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Covariance matrix
Correlation matrix
0.69
 0.042
1.3
0.52
3.0
 0.042
0.19
 0.33
 0.12
1.3
 0.33
3.1
1.3
1.3
0.58
 0.12
0.52
2.5
2.0
1.5
1.0
0.5
0.0
1
 0.12
0.87
0.82
 0.12
1
1
1
 0.43
 0.43
 0.37
0.82
 0.37
0.87
0.96
0.96
1.0
0.8
0.6
0.4
0.2
0.0
 0.2
 0.4

图 14. 协方差矩阵和相关性系数矩阵热图

本系列丛书《概率统计》会建立协方差矩阵和椭圆的密切关系。图 15 便来自《概率统计》，
图中我们可以通过椭圆的大小和旋转角度了解不同特征标准差，以及不同特征之间的相关性这样
的重要信息。


</details>



## Page 22


![Page 22](Book4_Ch22_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Sepal length
Sepal width
Petal length
Petal width
Sepal length
Sepal width
Petal length
Petal width

图 15. 协方差矩阵和椭圆的关系

如前文所述，鸢尾花数据分为三类。标签为Ck样本数据也对应自身协方差矩阵Σk (如图 16) 和
相关性系数矩阵Pk (如图 17)。图 18 也是来自本系列丛书《概率统计》一册，图中绘制椭圆时考虑
鸢尾花分类。这些旋转椭圆的中心就是簇质心，椭圆本身代表簇协方差矩阵。
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
C1, setosa
C2, versicolor
C3, virginica
0.12
0.1
0.1
0.14
0.016
0.016
0.01
0.01
0.012
0.012
0.009
0.009
0.03
0.006
0.006
0.011
0.27
0.085
0.085 0.098
0.18
0.18
0.056
0.056
0.083
0.083
0.041
0.041
0.22
0.073
0.073
0.039
0.4
0.094
0.094
0.1
0.3
0.3
0.049
0.049
0.071
0.071
0.048
0.048
0.3
0.049
0.049
0.075

图 16. 协方差矩阵热图，考虑分类

</details>



## Page 23


![Page 23](Book4_Ch22_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

C1, setosa
C2, versicolor
C3, virginica
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
1
0.53
0.53
1
0.75
0.75
0.55
0.55
0.56
0.56
0.66
0.66
1
0.79
0.79
1
1
0.74
0.74
1
0.27
0.27
0.28
0.28
0.18
0.18
0.23
0.23
1
0.33
0.33
1
1
0.46
0.46
1
0.86
0.86
0.28
0.28
0.4
0.4
0.54
0.54
1
0.32
0.32
1

图 17. 相关性系数矩阵热图，考虑分类

Sepal length
Sepal width
Petal length
Petal width
Sepal length
Sepal width
Petal length
Petal width
Setosa
Versicolor
Virginica

图 18. 协方差矩阵和椭圆的关系，考虑分类


</details>



## Page 24


![Page 24](Book4_Ch22_images/page24.png)


<details>
<summary>页面文字内容</summary>

Page 24  |  Chapter 22 数据与统计  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Bk4_Ch22_01.py 中Bk4_Ch22_01_D 部分绘制图 14、图 16、图 17 这几幅热图。

本章从线性代数运算视角回顾、梳理统计学中一些重要的概念。希望大家学完本章后，能够
轻松建立数据、矩阵、向量、统计之间的联系。

图 19. 总结本章重要内容的四幅图

本章介绍了两种和原始数据X 形状相同的数据矩阵——中心化数据矩阵Xc、标准化数据矩阵
ZX。请大家注意它们三者区分和联系。并且能从几何变换视角理解运算过程。
质心和协方差矩阵在后续众多数据科学、机器学习算法中扮演重要角色。此外，请大家务必
注意协方差矩阵和椭圆之间的千丝万缕的联系。本系列丛书《概率统计》将从不同角度讲解如何
利用椭圆更好地理解高斯分布、条件概率、线性回归、主成分分析等数学工具。
下一章正式进入本书收关之旅——数据三部曲。

推荐大家阅读多元统计方面的一本经典，Richard A. Johnson 和Dean W. Wichern 合著的
Applied Multivariate Statical Analysis。清华大学出版社翻译出版了这部作品，书名为《实用多元统
计分析》。


</details>
