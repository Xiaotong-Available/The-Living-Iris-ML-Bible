# Book4_Ch25_数据应用__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch25_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
25
Selected Use Cases of Data
数据应用
将线性代数工具用于数据科学和机器学习实践

琴弦的低吟浅唱中易闻几何；
天体的星罗棋布上足见音律。
There is geometry in the humming of the strings. There is music in the spacing of the spheres.
—— 毕达哥拉斯 (Pythagoras)  |  古希腊哲学家、数学家和音乐理论家  |  570 ~ 495 BC

◄
statsmodels.api.add_constant() 线性回归增加一列常数1
◄
statsmodels.api.OLS() 最小二乘法函数
◄
numpy.linalg.eig() 特征值分解
◄
numpy.linalg.svd() 奇异值分解
◄
sklearn.decomposition.PCA() 主成分分析函数


</details>



## Page 2


![Page 2](Book4_Ch25_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

机器学习
数据
有标签数据
分类标签
连续标签
无标签数据
有监督学习
分类
回归
无监督学习
聚类
降维
随机变量线性变换
期望值
方差、协方差
单方向映射
空间视角
期望值、方差
应用举例：简单线性回归
多方向映射
空间视角
期望值、方差、协方差
应用举例：主成分分析
数据应用


</details>



## Page 3


![Page 3](Book4_Ch25_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
25.1 从线性代数到机器学习
本书第23、24 章，即“数据三部曲”前两章，分别从空间、矩阵分解两个角度总结了本书之前
介绍的重要线性代数工具。我们寻找向量空间、完成矩阵分解，并不仅仅因为它们有趣。实际
上，本书中介绍的线性代数工具有助于我们用样本数据搭建数据科学、机器学习模型。
在前两章的基础上，本章一方面引出《统计至简》有关多元统计内容，另一方面预告本书线
性代数工具在《数据科学》和《机器学习》中几个应用场景。

机器学习
本章首先聊一聊，什么是机器学习？
根据维基百科定义，机器学习算法是一类从数据中自动分析获得规律，并利用规律对未知数
据进行预测的算法。
机器学习处理的问题有如下特征：(a) 基于数据，模型需要通过样本数据训练；(b) 黑箱或复
杂系统，难以找到控制方程 (governing equations)。控制方程指的是能够比较准确、完整描述某一
现象或规律的数学方程，比如用y = ax2 + bx + c 描述抛物线轨迹。
而机器学习处理的数据通常为多特征数据，这就是为什么任何机器学习算法离不开线性代数
工具。

有标签数据、无标签数据
根据输出值有无标签，如图 1 所示，数据可以分为有标签数据 (labelled data) 和无标签数据
(unlabelled data)。

X
y
Input features
Response
Supervised learning
X
y
Input features
Unobserved
Unsupervised learning
NaN
Labeled
Unlabeled

图 1. 根据有无标签分类数据


</details>



## Page 4


![Page 4](Book4_Ch25_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
显然，鸢尾花数据集是有标签数据，因为数据的每一行代表一朵花，而每一朵花都对应一个
特定的鸢尾花类别 (图 2 最后一列)，这个类别就是标签。
Index
Sepal length
X1
Sepal width
X2
Petal length
X3
Petal width
X4
Species
C
1
2
3
49
Setosa
C1
50
51
Versicolor
C2
52
53
99
100
101
102
103
149
Virginica
C3
150
5.1
3.5
1.4
0.2
4.9
3
1.4
0.2
4.7
3.2
1.3
0.2
5.3
3.7
1.5
0.2
5
3.3
1.4
0.2
7
3.2
4.7
1.4
6.4
3.2
4.5
1.5
6.9
3.1
4.9
1.5
5.1
2.5
3
1.1
5.7
2.8
4.1
1.3
6.3
3.3
6
2.5
5.8
2.7
5.1
1.9
7.1
3
5.9
2.1
6.2
3.4
5.4
2.3
5.9
3
5.1
1.8
...
...
...
...
...
...
...
...
...
...
...
...
...
...
...

图 2. 鸢尾花数据表格，单位为厘米 (cm)

很多场景，样本数据并没有标签。举个例子，图 3 所示为2020 年度中9 支股票的每个营业日
股价数据。图 3 中数据共有253 行，每行代表一个日期几只股票股价水平。
列方向来看，表格共有10 列，第1 列为营业日日期，其余9 列每列为股价数据。从时间序列
(timeseries) 角度来看，图 3 中第一列时间点起到一个时间先后排序作用。图 3 数据显然没有类似图 2
标签。本系列丛书《数据科学》一册将专门讲解时间序列。
此外，本书很多应用场景中，我们并不考虑鸢尾花数据的标签；也就是说，我们将鸢尾花标
签一列删除，得到无标签数据矩阵X150 × 4。

Date
TSLA
TSM
COST
NVDA
FB
AMZN
AAPL
NFLX
GOOGL
2-Jan-2020
86.05
58.26
281.10
239.51
209.78
1898.01
74.33
329.81
1368.68
3-Jan-2020
88.60
56.34
281.33
235.68
208.67
1874.97
73.61
325.90
1361.52
6-Jan-2020
90.31
55.69
281.41
236.67
212.60
1902.88
74.20
335.83
1397.81
7-Jan-2020
93.81
56.60
280.97
239.53
213.06
1906.86
73.85
330.75
1395.11
8-Jan-2020
98.43
57.01
284.19
239.98
215.22
1891.97
75.04
339.26
1405.04
9-Jan-2020
96.27
57.48
288.75
242.62
218.30
1901.05
76.63
335.66
1419.79
...
...
...
...
...
30-Dec-2020
694.78
108.49
373.71
525.83
271.87
3285.85
133.52
524.59
1736.25
31-Dec-2020
705.67
108.63
376.04
522.20
273.16
3256.93
132.49
540.73
1752.64
...
...
...
...
...

图 3. 股票收盘股价数据
有标签数据：分类、连续

</details>



## Page 5


![Page 5](Book4_Ch25_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
有标签数据中，标签数值可以是分类 (categorical)，也可以是连续 (continuous)。
分类标签很好理解，比如鸢尾花数据的标签有三类setosa、virginica、versicolor。它们可以用
数字0、1、2 来代表。
而有些数据的标签是连续的。本系列丛书《数学要素》一册中鸡兔同笼的回归问题中，鸡兔
数量就是个好例子。横轴鸡的数量是回归问题的自变量；纵轴的兔子数量是因变量，就是连续标
签。
再举个例子，用图 3 中9 只股价来构造一个投资组合，目标是跟踪标普500 涨跌；这时，标普
500 同时期的数据就是连续标签，显然这个标签对应的数据为连续数值。
有监督学习、无监督学习
根据数据是否有标签，机器学习可以分为两大类：
◄ 有监督学习 (supervised learning) 训练有标签值样本数据并得到模型，通过模型对新样本数据
标签进行标签推断。
◄ 无监督学习 (unsupervised learning) 训练没有标签值的数据，并发现样本数据的结构。
四大类
如图 4 所示，根据标签类型，机器学习还可进一步细分成四大类问题。
Clustering
Classification
Regression
Dimension reduction
(a)
(b)
(c)
(d)
Quantitative
Categorical
Unsupervised learning
Supervised learning

图 4. 根据数据是否有标签、标签类型细分机器学习算法

</details>



## Page 6


![Page 6](Book4_Ch25_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

有监督学习中，如果标签为连续数据，对应的问题为回归 (regression)，如图 4 (a)。如果标签
为分类数据，对应的的问题则是分类 (classification)，如图 4 (c)。
无监督学习中，样本数据没有标签。如果目标是寻找规律、简化数据，这类问题叫做降维
(dimension reduction)，比如主成分分析目的之一就是找到数据中占据主导地位的成分，如图 4
(b)。如果模型的目标是根据数据特征将样本数据分成不同的组别，这种问题叫做聚类
(clustering)，如图 4 (b)。
实际上，数据科学和机器学习本来不分家，但是为了方便大家学习，作者根据图 4 所示规律
将内容分成《数据科学》和《机器学习》两册。
《数据科学》主要解决图 4 (a) 和 (b) 两图对应的回归以及降维问题。
《机器学习》则关注图 4 (c) 和 (d) 所示分类和聚类问题，难度有所提高。
本系列丛书《数学要素》、《矩阵力量》、《统计至简》这三册为《数据科学》和《机器学
习》提供了数学工具。特别地，本册《矩阵力量》提供的线性代数工具，是所有数学工具从一元
到多元的推手，比如多元微积分、多元概率统计、多元优化等等。
本章下文就试图把几何、线性代数、概率统计、机器学习应用这几个元素串起来，让大家领
略线性代数工具无处不在的力量。

25.2 从随机变量的线性变换说起
本节将随机变量的线性变换，和向量的仿射变换联系起来。这一节内容相对来说有一定难
度，但是极其重要。本节是多元统计的理论基础。
本系列丛书《统计至简》一册还会深入探讨本节内容。

线性变换
如果X 为一个随机变量，对X 进行函数变换，可以得到其他的随机变量Y：

(
)
Y
h X
=

(1)
特别地，如果h() 为线性函数，则X 到Y 进行的就是线性变换，比如：

(
)
Y
h X
aX
b
=
=
+

(2)
其中，a 和b 为常数。这相当于几何中的缩放、平移两步操作。在线性代数中，上式相当于仿射
变换。
(2) 中，Y 的期望和X 的期望之间关系：

</details>



## Page 7


![Page 7](Book4_Ch25_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
(
)
E
E
Y
a
X
b
=
+

(3)
(2) 中，Y 和X 方差之间关系：

( )
(
)
(
)
2
var
var
var
Y
aX
b
a
X
=
+
=

(4)

二元随机变量
如果Y 和二元随机变量 (X1, X2) 存在如下关系：

1
2
Y
aX
bX
=
+

(5)
(5) 可以写成：



1
2
X
Y
a
b
X


=





(6)
相信大家已经在上式中看到了本书反复讨论的线性映射关系。
Y 和二元随机变量 (X1, X2) 期望值之间存在如下关系：

( )
(
)
(
)
(
)
1
2
1
2
E
E
E
E
Y
aX
bX
a
X
b
X
=
+
=
+

(7)
(7) 可以写成如下矩阵运算形式：

( )


(
)
(
)
1
2
E
E
E
X
Y
a
b
X


=





(8)
Y 和二元随机变量 (X1, X2) 方差、协方差存在如下关系：

( )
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
1
2
1
2
1
2
var
var
var
var
2
cov
,
Y
aX
bX
a
X
b
X
ab
X
X
=
+
=
+
+

(9)
(9) 可以写成：

( )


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
1
2
2
var
cov
,
var
cov
,
var
X
X
X
a
Y
a
b
X
X
X
b


=





Σ

(10)
相信大家已经在上式中看到了如下协方差矩阵：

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
1
2
2
var
cov
,
cov
,
var
X
X
X
X
X
X


= 



Σ

(11)
也就是说，(10) 可以写成：

( )


var
a
Y
a
b
b

=


Σ

(12)

</details>



## Page 8


![Page 8](Book4_Ch25_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

D 维随机变量
如果D 维随机变量ζ = [Z1, Z2, …, ZD]T 服从多元高斯分布N(0, I)，即均值为0，协方差矩阵为
单位矩阵：

( )
( )
1
2
0
1
0
1
,
E
,   var
0
1
D D
D
Z
Z
Z
















=
=
=
=
=
=















ζ
ζ
μ
ζ
0
ζ
I

(13)
其中，希腊字母ζ 读作zeta。
而D 维随机变量χ = [X1, X2, …, XD]T 和ζ 存在如下线性关系：

1
1
1
2
2
2
T
T
D
D
D
X
Z
X
Z
X
Z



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






=
=
+
=
+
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


χ
V ζ
μ
V

(14)
注意，χ 为列向量，列向量元素个数为D，即D 行。
χ 的期望值 (即质心) 为：

( )
E
=
=
χ
μ
χ
μ
(15)
注意，我们在此约定E(χ) 为列向量。求期望值运算符E(●) 作用于列向量χ，结果还是列向
量。而E(X) 代表E(●) 作用于数据矩阵X。X 的每一列代表一个随机变量，因此E(X) 为行向量。
χ 的协方差为：

( )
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
)(
)
T
T
T
T
T
T
v
E
ar
cov
,
E
E
D D
n
n

=
=
−
−
=
=
=
=
−
−
=
χ
χ
χ
χ
Σ
χ
μ
χ
μ
ζζ
V
V
V I
V
V V
χ χ
χ
χ
χ
χ

(16)
也就是说χ 服从N(µ, VV)。
注意，(16) 计算总体方差，因此分母为n。此外注意
T
ζζ 转置T所在位置，有别于本书前文计
算数据矩阵X 的协方差矩阵时遇到的XTX。
如果χ 和γ = [Y1, Y2, …, YD]T满足如下线性映射关系：

=
γ
Aχ
(17)
γ 的期望值 (即质心) 为：

</details>



## Page 9


![Page 9](Book4_Ch25_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
E
=
=
γμ
γ
Aμ
(18)
γ 的协方差为：

( )
T
var
=
=
γ
χ
γ
Σ
AΣ A
(19)
也就是说γ 服从N(Aµ, AΣχA)。
相信很多读者对本节内容已经感到云里雾里，下面几节展开讲解本节内容。
25.3 单方向映射
随机变量视角
D 个随机变量，X1、X2 … XD，通过如下组合构造随机变量Y：

1
1
2
2
D
D
Y
v X
v X
v X
=
+
+
+

(20)
举个例子，制作八宝粥时，用到如下八种谷物——大米 (X1)、小米 (X2)、糯米 (X3)、紫米
(X4)、绿豆 (X5)、红枣 (X6)、花生 (X7)、莲子 (X8)。v1、v2 … vD相当于八种谷物的配比。

向量视角
从向量角度看 (20)：

1
1
2
2
ˆ
D
D
v
v
v
=
+
+
+
y
x
x
x
(21)
(21) 中ˆy 头上“戴帽子”为了呼应下一节的线性回归，避免混淆。如图 5 所示，(21) 就是线性组
合。
x1
x2
xD
...
ŷ = v1x1 + v2x2 + ... + vD-1xD-1 + vDxD
x3
xD 1
Hyperplane spanned by column vectors
of x1, x2, ..., xD-1 and xD
vD 1
vD
v3
v2
v1

图 5. x1、x2 … xD线性组合

</details>



## Page 10


![Page 10](Book4_Ch25_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

令X = [x1, x2, …, xD]，(21) 相当于X 向v 向量映射，得到列向量ˆy ：





1
2
1
2
1
2
ˆ
D
D
D
v
v
v






=
=
=






y
x
x
x
x
x
x
v
Xv
(22)
特别地，如果v 为单位向量，上式就是正交投影。

空间视角
如图 6 所示，从空间角度，span(x1, x2, …, xD) 张成超平面H，而ˆy 在超平面H 中。ˆy 的坐标
就是 (v1, v2, …, vD)。
x1
x2
xD-1
xD
H

图 6. ˆy 在超平面H 中
行向量视角
本章前文说的是列向量视角，我们下面再看行向量视角。数据矩阵X 中的每一行对应行向量
x(i)，x(i)v = ŷ(i) 相当于D 维坐标映射到span(v) 得到一个点。
请大家回忆本书第10 章讲过的用张量积完成“二次投影”。
x1
x2
...
xD
ŷ
n data points
Original data, X
Mapped data
n × D
n × 1
X1
X2
...
XD
Y
@
=
v
x(i)
ŷ(i)
x(i)
ŷ(i)


</details>



## Page 11


![Page 11](Book4_Ch25_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 7. 数据矩阵X 向v 映射的行向量视角

期望值
下面用具体数据举例说明如何计算ˆy 的期望值。图 8 所示热图对应数据矩阵X 向v 映射运算
过程。

ŷ
=
X
v
@
n × D
n × 1
D × 1

图 8. 矩阵X 向v 映射热图
根据上一节内容，列向量ˆy 期望值E(y) 和矩阵X 期望值E(X) 关系为：

( )
(
)
(
)
E ˆ
E
E
=
=
y
Xv
X v
(23)
其中，E(X) 为行向量：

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
E
E
E
E
D
= 



X
x
x
x

(24)
计算 E(ŷ) 过程热图如图 9 所示。
E(ŷ)
=
E(X)
v
@

图 9. 计算E(ŷ) 矩阵运算热图

方差
方差var(ŷ) 和数据矩阵X 协方差矩阵ΣX关系为：

</details>



## Page 12


![Page 12](Book4_Ch25_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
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
T
T
T
E
E
var
E
E
E
E
ˆ
ˆ
ˆ
ˆ
ˆ
1
1
1
n
n
n
=
−
=
−
=
−
=
−
−
−
−
−
−
X
Σ
X
y
y
y
y
y
Xv
X v
Xv
X v
X
X
X
X
v
v
v Σ v

(25)
图 10 所示为计算var(ŷ) 矩阵热图。

v
@
@
ΣX
var(ŷ )
=
vT

图 10. 计算var(ŷ) 矩阵运算热图
几何视角
图 11 所示为几何视角下的上述映射过程。注意，图 11 假设样本数据矩阵X 服从二元高斯分布
N(µX, Σ)，因此我们用椭圆代表它的分布。
v
Σ
vTΣv
µX = E(X)T
E(ŷ)

图 11. 服从二元高斯分布的数据矩阵X 向v 映射得到ŷ

</details>



## Page 13


![Page 13](Book4_Ch25_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

25.4 线性回归
线性回归 (linear regression) 是最为常用的回归算法。这种模型利用线性关系建立因变量与一
个或多个自变量之间的联系。
简单线性回归 (Simple Linear Regression, SLR) 为一元线性回归模型，是指模型中只含有一个
自变量 (x) 和一个因变量 (y)，即y = b0 + b1x1 + ε。
多元线性回归 (multivariate regression) 模型则引入多个自变量 (x1, x2, …, xD)，即回归分析中引
入多个因子解释因变量 (y)。多元线性回归模型的数学表达式如下：

0
1 1
2
2
...
D
D
y
b
b x
b x
b x

=
+
+
+
+
+

(26)
其中，b0为截距项；b1, b2,…, bD代表自变量系数；ε 为残差项；D 为自变量个数。
用向量代表具体值，(26) 可以写成：

0
1
1
2
2
ˆ
D
D
b
b
b
b
=
+
+
+
+
+
y
y
1
x
x
x
ε
(27)
注意，全1 列向量也代表一个方向。而y 代表监督学习中的连续标签。
换一种方式表达 (27)：

ˆ
=
+
y
y
Xb
ε
(28)
其中，

(
)


(
)
( )
( )
( )
1
1,1
1,
1
0
2
2,1
2,
2
1
1
2
1
,1
,
1
1
1
,
,
,
1
D
D
D
n
D
n
n
n D
n
D
n
D
x
x
y
b
x
x
y
b
x
x
y
b




+

+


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
=
=
=
=
= 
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




X
1
x
x
x
y
b
ε

(29)
注意，(29) 中设计矩阵X 包含全1 列向量，也就是说这个X 有D + 1 列。

线性组合
图 12 所示为多元OLS 线性回归数据关系，图中y 就是连续标签构成的列向量。


</details>



## Page 14


![Page 14](Book4_Ch25_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
y
ε = y   ŷ
1
x1
x2
xD
...
ŷ = b01 + b1x1 + b2x2 + ... + bD-1xD-1 + bDxD
x3
xD 1
ŷ   ε
Hyperplane spanned by column vectors
of 1, x1, x2, ..., xD-1 and xD
bD 1
bD
b3
b2
b1
b0

图 12. 多元OLS 线性回归数据关系
投影视角
预测值构成的列向量ŷ，通过下式计算得到：

ˆ =
y
Xb
(30)
注意，这里我们用了“戴帽子”的ŷ，它代表对y 的估计。y 和ŷ 形状相同，两者之差为残
差。
预测值向量ŷ 是自变量向量1, x1, x2, …, xD的线性组合。从空间角度来看，[1, x1, x2, …, xD] 构
成一个超平面H = span(1, x1, x2, …, xD)。ŷ 是y 在超平面H 上的投影。
D dimensional hyperplane spanned by
column vectors of X (1, x1, x2, ..., xD-1, xD)
ε = y   ŷ
y
1
x1
xD-1
xD
H

图 13. 几何角度解释多元OLS 线性回归

</details>



## Page 15


![Page 15](Book4_Ch25_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
而y 和ŷ 的差对应残差项ε：

ˆ
=
−
=
−
ε
y
y
y
Xb
(31)
如图 13 所示，残差向量ε 垂直于 span(1, x1, x2, …, xD)：

T
⊥

=
ε
X
X ε
0

(32)
将 (31) 代入 (32) 得到：

(
)
T
T
T
0
−
=

=
X
y
Xb
X Xb
X y

(33)
求解得到b：

(
)
1
T
T
−
=
b
X X
X y
(34)
本书中，我们已经不止一起提到 (34)。请大家注意从数据、向量、几何、空间、优化等视角
理解 (34)。此外，(
)
1
T
T
−
X X
X 叫做X 的广义逆，或伪逆。还请大家注意，只有X 为列满秩时，
XTX 才存在逆。

QR 分解
利用QR 分解结果求解b。把X = QR 代入 (34) 得到：

(
)
(
) (
)
(
)
1
1
T
T
T
T
T
T
1
1
T
T
T
1
T
−
−
−
−
−


=
= 



=
=
I
I
b
QR
QR
QR
y
R Q Q R
R Q y
R
R
R Q y
R Q y

(35)

奇异值分解
类似地，利用SVD 分解结果，X = USVT，b 可以整理为：

(
)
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
) (
)
(
)
(
)
(
) (
)
(
)
1
1
T
T
T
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
T
T
T
T
T
T
1
1
T
T
1
T
T
T
T
T
T
−
−
−
−
−
−


=
= 



=
=
=
I
I
b
USV
USV
USV
y
SV
U U SV
SV
U y
SV
SV
SV
U y
SV
SV
SV
U y
SV
U y

(36)
也就是说，对比SVD 分解 (X = USVT) 和QR 分解 (X = QR)，U 可以视作Q，因为两者都是正
交矩阵；而SVT可以视作R。
虽然U 和Q 都是正交矩阵，两者从本质上是不同的。请大家自行回忆上一章内容，对比两种
分解。

</details>



## Page 16


![Page 16](Book4_Ch25_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
实际上，我们不需要大费周章，直接将QR 分解或SVD 分解结果直接代入y = Xb 等式便可以
求得b。

优化视角
下面以本节多元线性回归为例，介绍如何利用最小二乘法 (Ordinary Least Squares, OLS)，即
最小化误差的平方和，寻找最佳参数b。
残差项平方和可以写成：

2
T
1
n
i
i

=
=

ε ε
(37)
将 (31) 带入 (37)，展开得到：

(
) (
)
(
)(
)
T
2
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
n
i
i

=
=
−
−
=
−
−
=
−
−
+

y
Xb
y
Xb
y
b X
y
Xb
y y
y Xb
b X y
b X Xb
(38)
上式，
T
y Xb 和
T
T
b X y 都是标量，转置不影响结果：

(
)
T
T
T
T
T
T
=
=
b X y
b X y
y Xb
(39)
因此 (38) 可以写成：

2
T
T
T
T
1
2
n
i
i

=
=
−
+

y y
y Xb
b X Xb
(40)
构造最小化问题，令目标函数f(b) 为：

( )
T
T
T
T
2
f
=
−
+
b
y y
y Xb
b X Xb
(41)
f(b) 对向量b 求一阶导为0 得到如下等式：

( )
T
T
2
2
f
= −
+
=

b
X y
X Xb
0
b

(42)
整理 (42)，得到：

T
T
=
X Xb
X y
(43)
通过优化视角，我们也得到了(33)。
此外，f(b) 对向量b 求二阶导得到黑塞矩阵：

( )
2
T
T
2
f

=

b
X X
b b

(44)
如果X 列满秩，它的格拉姆矩阵XTX 正定。因此，满足 (43) 的鞍点b 为极小值点。进一步，
f(b) 为二次型，可以判定b 为最小值点。

</details>



## Page 17


![Page 17](Book4_Ch25_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本系列丛书《统计至简》一册将介绍多元线性回归和条件概率之间关系。

25.5 多方向映射
矩阵X 向v1和v2两个不同方向投影：





1,1
1,2
2,1
2,2
1
1
2
1
2
1
2
2
,1
,2
,
D
D
D
D
v
v
v
v
v
v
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
y
x
x
x
Xv
y
x
x
x
Xv
(45)
还是用八宝粥的例子，(45) 相当于两个不同配方的八宝粥。
合并 (45) 两个等式，得到：





2
1
2
1
2
1
2
2
n
D
n D
D



=
=
=
Y
y
y
x
x
x
v
v
X
V

(46)
图 14 所示为上述矩阵运算示意图。请大家自行从向量空间视角分析上式。
x1
x2
...
xD
y1
n data points
Original data, X
Mapped data, Y
v1, v2
n × D
n × 2
X1
X2
...
XD
Y1
Y2
y2

图 14. 数据朝两个方向映射
图 15 所示为数据X 朝两个方向映射对应的运算热图。


</details>



## Page 18


![Page 18](Book4_Ch25_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
=
X
[v1, v2]
@
n × D
n × 2
D × 2
[y1, y2]

图 15. 数据X 朝两个方向映射对应的运算热图

期望值
期望值 [E(y1), E(y2)] 和期望值向量E(X) 关系为：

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
1
2
E
E
E
E
E
=
=








y
y
V
X v
X v
X

(47)
比较 (18) 和 (47)，两个等式不同点在于转置。(18) 中随机变量向量为列向量，而上式中 E(X)
为行向量。
图 16 所示为计算期望值向量 [E(y1), E(y2)] 的热图。
=
E(X)
@
[v1, v2]
E([y1, y2])

图 16. 计算期望值 [E(y1), E(y2)] 矩阵运算热图

协方差
[y1, y2] 协方差为：



2
1
1, 2
1
2
2
1, 2
1
2
2
2
T
1
T
1
T
2
Y
Y Y
Y
Y
Y Y
Y
Y
Y











=
=
=







Y
X
X
v
Σ
Σ
v
v
V Σ V
v

(48)
(19) 和 (48) 也差在转置运算。注意，上式中V 并非方阵。


</details>



## Page 19


![Page 19](Book4_Ch25_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
@
=
ΣX
var([y1, y2])
=
[v1, v2]
[v1, v2]T

图 17. 计算 [y1, y2] 协方差矩阵运算热图

25.6 主成分分析
主成分分析 (principal component analysis, PCA) 最初由卡尔·皮尔逊 (Karl Pearson) 在1901 提
出。主成分分析就是多方向映射。
通过线性变换，PCA 将多维数据投影到一个新的正交坐标系，把原始数据中的最大方差成分
提取出来。PCA 也是数据降维的重要方法之一。
如图 18 所示，PCA 的一般步骤如下：
◄
对原始数据Xn × D作标准化 (standardization) 处理，得到z 分数ZX；
◄
计算z 分数Xz协方差矩阵，即原始数据X 的相关性系数矩阵P；
◄
计算P 特征值λi与特征向量矩阵VD × D；
◄
对特征值λi从大到小排序，选择其中特征值最大的p 个特征向量作为主成分方向；
◄
将标准化数据投影到规范正交基 [v1, v2, …, vp] 构建的新空间中，得到Yn × p。
上述PCA 流程仅仅是几种技术路线之一，本节最后会列出六种常用PCA 技术路线。


</details>



## Page 20


![Page 20](Book4_Ch25_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Eigen
decomposition
Project data to the
selected eigenvectors
Standardized
Original
Correlation matrix
Descending
eigenvalues λ
Select p eigenvectors
with highest eigenvalues
Matrix of
eigenvectors
V
@
VT
Λ
@
[v1, v2,    vp]
Yn × p

图 18. 主成分分析过程，基于特征值分解

数据标准化中包括去均值，这样新数据每个特征的均值为0。这相当于把数据的质心移到原
点。而标准化还包括用均方差完成“缩放”，以防止不同特征上方差差异过大。
原始数据各个特征方差差别不大时，不需要对X 标准化，只需要中心化获得Xc即可。
作为重要的降维工具，PCA 可以显著减少数据的维数，同时保留数据中对方差贡献最大的成
分。另外对于多维数据，PCA 可以作为一种数据可视化的工具。PCA 结果还可以用来构造回归模
型。本系列丛书《数据科学》将深入介绍这些话题。
线性组合
如图 19 所示，主成分分析过程本质上上也是线性组合，即Xn × D (Xc或ZX) 线性组合组合得到
Yn × D列向量，并选取结果中1 ~ p 列列向量作为主成分。


</details>



## Page 21


![Page 21](Book4_Ch25_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Linear combination
x1
x2
x3
xD
...
xD 1
y1
y2
y3
yD
...
yp
yD 1
x1
x2
xD
...
x1
x2
...
xD
y1
y2
...
yD
...

图 19. 线性组合

六条技术路线
表 1 总结了PCA 六条主要技术路线，其中用到了奇异值分解、特征值分解两种矩阵分解工
具。矩阵分解的对象对应六种不同矩阵，这六种矩阵都衍生自原始数据矩阵X。
表 1 还通过颜色告诉我们，这六条技术路线本质上就是三种路线。比如，对原始数据X 奇异
值分解，等价于对其格拉姆矩阵G 特征值分解。
我们将在《统计至简》一册探讨这六条技术路线的区别和联系。

表 1. 六条PCA 技术路线
对象
方法
结果
原始数据矩阵X
奇异值分解
X = UXSXVXT
格拉姆矩阵G = XTX
特征值分解
G = VXΛXVXT
中心化数据矩阵
(
)
E
c =
−
X
X
X
奇异值分解
Xc = UcScVcT

</details>



## Page 22


![Page 22](Book4_Ch25_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 25 数据应用  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
协方差矩阵
(
)
(
)
(
)
(
)
T
E
E
1
n
−
−
−
X
X
X
X
Σ =

特征值分解
Σ = VcΛcVcT
标准化数据 (z 分数)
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
1
diag diag
E
−
=
=
−
X
Z
X
X
D
D
Σ

奇异值分解
ZX = UZSZVZT
相关性系数矩阵
(
)
(
)
1
1
1
2
diag diag
−
−
=
=
P
D ΣD
D
Σ

特征值分解
P = VZΛZVZT

本章是“数据三部曲”的最后一章，也是本书的最后一章。
通过这一章内容，作者希望能给大家提供一个更高的视角，让大家看到代数、线性代数、几
何、概率统计、微积分、优化问题之间的联系，也同时展望线性代数工具在数据科学、机器学习
领域的应用。
作者希望大家看完本册后，能对线性代数的印象彻底改观。
向量、矩阵、矩阵乘法、矩阵分解、向量空间等等不再是不知所云的线性代数概念，它们是
解决实际问题无坚不摧的刀枪剑戟。
总有一天，我们会忘记线性代数的细枝末节；但是，那一天到来时，希望我们还能记得这几
句话：
有数据的地方，必有矩阵！
有矩阵的地方，更有向量！
有向量的地方，就有几何！
有几何的地方，皆有空间！
有数据的地方，定有统计！
让我们在《统计至简》一册，不见不散！

</details>
