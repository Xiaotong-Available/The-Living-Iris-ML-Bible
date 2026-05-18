# Book4_Ch10_数据投影__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch10_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
10
Data Projection
数据投影
以鸢尾花数据集为例，二次投影 + 层层叠加

人生就像骑自行车。为了保持平衡，你必须不断移动。
Life is like riding a bicycle. To keep your balance, you must keep moving .
—— 阿尔伯特·爱因斯坦 (Albert Einstein)  |  理论物理学家  |  1879 ~ 1955

◄
numpy.linalg.eig() 特征值分解
◄
seaborn.heatmap() 绘制热图


</details>



## Page 2


![Page 2](Book4_Ch10_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

正交投影
列向量视角
行向量视角
两种投影
标量投影，一次投影
层层叠加，数据还原
数据投影
向量投影，二次投影
数据正交化


</details>



## Page 3


![Page 3](Book4_Ch10_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
10.1 从一个矩阵乘法运算说起
有数据的地方，就有矩阵！
有矩阵的地方，就有向量！
有向量的地方，就有几何！
本章承前启后，结合数据、矩阵、向量、几何四个元素总结本书前九章主要内容，并开启本
书下一个重要板块——矩阵分解。
本节和下一节内容会稍微枯燥，请大家耐心读完。之后，本章会用鸢尾花数据集作为例子，
给大家展开讲解这两节内容。

正交投影
本章从一个矩阵乘法运算说起：

=
Z
XV
(1)
X 是数据矩阵，形状为n × D，即n 行、D 列。大家很清楚，以鸢尾花数据集为例，X 每一行
代表一个数据点，每一列代表一个特征。
V 是正交矩阵，即满足VTV = VVT = I。这意味着V = [v1, v2, …, vD] 是
D 空间的一组规范正
交基。
如图 1 所示，几何视角下，矩阵乘积XV 完成的是X 向规范正交基 V = [v1, v2, …, vD] 投影，乘
积Z = XV 代表X 在新的规范正交基下的坐标。矩阵乘法Z = XV 也是一个线性映射过程。

x1
x2
...
xD
n data points
Original data, X
n × D
@
=
D × D
v1
v2
...
vD
V
z1
z2
...
zD
Mapped data, Z
D features

图 1. 数据矩阵X 到Z 线性变换


</details>



## Page 4


![Page 4](Book4_Ch10_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本书前文反复提到，一个矩阵可以看成由一系列行向量或列向量构造得到。下面，我们分别
从这两个视角来分析 (1)。

列向量
将Z 和V 分别写成各自列向量，(1) 可以展开写成：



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
D
D
D
=
=
z
z
z
X v
v
v
Xv
Xv
Xv

(2)
(2) 这个视角是数据列向量 (即特征) 之间的转换。(2) 采用的工具是本书第6 章介绍的分块矩
阵乘法。
提取 (2) 等式左右第j 列，得到Z 矩阵的第j 列向量zj的计算式：

j
j
=
z
Xv
(3)
如图 2 所示，(3) 相当于x1、x2 …、xD通过线性组合得到zj，即：



1,
2,
1
2
1,
1
2,
2
,
,
j
j
j
j
D
j
j
D j
D
D j
v
v
v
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
+
+








X
v
z
x
x
x
x
x
x
(4)

x1
x2
...
xD
zj
n data points
Original data, X
Mapped feature
n × D
n × 1
@
=
vj
D × 1
v1,j
v2,j
...
vD,j
x(i)
x1
x2
...
xD 1
xD
zj
vD,j
vD 1,j
v2,j
v1,j

图 2. Z 第j 列向量zj的计算过程

行向量：点坐标
数据矩阵X 的任意行向量x(i) 代表一个样本点在
D 标准正交基中坐标。将X 和Z 写成行向量
形式，(1) 可以写作：

</details>



## Page 5


![Page 5](Book4_Ch10_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
( )
( )
( )
( )
( )
1
1
2
2
n
n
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
z
x V
z
x V
z
x V

(5)
如图 3 所示，(5) 代表每一行样本点之间的转换关系。即，x(i) 投影得到Z 的第i 行向量z(i)：

( )
( )
i
i
=
z
x V
(6)

n data points
Original data, X
n × D
@
=
D × D
V
Mapped data, Z
D features
x(i)
z(i)

图 3. 每一行数据点之间的转换关系

进一步将 (6) 中V 写成 [v1, v2, …, vD]，(6) 可以展开得到：

( )

( )
( )
( )
,1
,2
,
1
2
1
2
i
i
i
i D
D
i
i
i
D
z
z
z
=






= 

x
v
v
v
x v
x v
x v

(7)

n data points
Original data, X
n × D
@
=
D × D
V
Mapped data, Z
D features
x(i)
zi,j
vj

图 4. 每一行数据点向vj投影


</details>



## Page 6


![Page 6](Book4_Ch10_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
取出 (7) 中向量z(i) 第j 列元素zi,j，对应的运算为：

( )
,
i
i j
j
z
= x v
(8)
图 4 对应 (8) 运算。
从空间视角来看，如图 5 所示，行向量x(i) 位于
D 空间，而 x(i) 正交投影到
D 子空间
(subspace) span(vj) 对应的坐标点就是zi,j。换句话说，zi,j是x(i) 在 span(vj) 的像 (image)。x(i) 在
D 空
间是D 维，在span(vj) 仅是1 维。图 5 中，从左边
D 空间到右侧span(vj) 投影是个降维过程，数
据发生压缩。
x(i)
D
( )
,
i
j
i j
z
=
x v
zi,j
span(vj)

图 5.
D 空间数据点投影到span(vj)

10.2 二次投影 + 层层叠加
本书上一章给出下面这个看似莫明其妙的矩阵乘法：

T
=
=
=
I
X
XI
XVV
X
(9)
数据矩阵X 乘以单位阵I，结果为X 其本身！这个显而易见的等式，有何意义？
其实，这个看似再简单不过的矩阵运算背后实际藏着“二次投影”和“层层叠加”这两重几何操
作！下面，我们就解密这两个几何操作。

层层叠加
将 V 写成 [v1, v2, …, vD]，代入 (9) 得到：



1
2
T
1
T
2
T
T
T
T
1
2
1
1
2
2
T
D
D
D
D
D






=
=
=
+
+
+






X
X
X
v
v
X
XVV
X v
v
v
Xv v
Xv v
Xv v
v

(10)
令，

T
j
j
j
=
X
Xv v

(11)

</details>



## Page 7


![Page 7](Book4_Ch10_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 6 所示为上述运算，Xj的形状和原数据矩阵X 完全相同。我们称图 6 为二次投影，一会儿解
释原因。

vj
T
x1
x2
...
xD
n data points
Original data, X
n × D
@
=
vj
D × 1
@
1 × D
Xj
n × D

图 6. 二次投影

(10) 可以写成：

1
2
D
=
+
+
+
X
X
X
X
(12)
上式就是“层层叠加”。如图 7 所示，D 个形状完全相同的数据，层层叠加还原原始数据X。这
本质上是矩阵乘法的第二视角。

x1
x2
...
xD
n data points
Original data, X
n × D
=
+
X1
X2
XD
+     +

图 7. 层层叠加

二次投影
下面，我们专门聊聊“二次投影”。
取出 (11) Xj中第i 行行向量
( )i
jx
，
( )i
jx
对应的运算为：

</details>



## Page 8


![Page 8](Book4_Ch10_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
( )
,
T
T
,
i j
i
i
j
j
j
i j
j
z
z
=
=
x
x v v
v

(13)
如 (8) 所示，上式中 zi,j就是x(i) 正交投影到子空间 span(vj) 对应的坐标点，这是第一次投影，
具体过程如图 5 所示。
而
T
,i j
j
z v
得到的是zi,j在
D 的坐标点，这便是第二次投影。
上述两次投影合并，得到所谓“二次投影”。整个二次投影的过程如图 8 所示。可以这样理解，
x(i)  → zi,j代表“标量投影”；x(i)  →
( )
T
i
j
j
x v v
则是“向量投影”。图 8 这个过程显然不可逆，方阵
T
j
j
v v
的
秩为1，因此不可逆。
注意，图 8 中x(i) 和
T
,i j
j
z v
都用行向量表达坐标点。这和本书第23 章要介绍的行空间有直
接联系。
x(i)
D
( )
,
i
j
i j
z
=
x v
zi,j
span(vj)
span(vj)
D
T
,i j
j
z v

图 8.
D 空间数据点先投影到span(vj)，再投影回到
D

向量投影：张量积
将 (11) 写成张量积的形式：

j
j
j
=

X
Xv
v
(14)
Xj就是X 经过“降维”到子空间span(vj) 后，再投影到
D 中得到的“像”。Xj也是X 在vj上的向
量投影。张量积
j
j

v
v 就是我们上一章提到的投影矩阵 (projection matrix)。
张量积
j
j

v
v  本身完成 “多维 → 一维” + “一维 → 多维” 这两步映射。很显然，对于非O 矩
阵X 来说，

(
)
(
)
rank
1
   rank
1
j
j
j

=

=
v
v
X

(15)
所以，在
D 空间中，Xj 所有数据点在一条通过原点的直线上，直线和vj 平行。也就是说，
虽然Xj 表面上来看在D 维空间
D 中，Xj实际上只有1 个维度，rank(Xj) = 1。
利用张量积，(10) 可以写成：

1
2
1
1
2
2
D
D
D

+

+
+

=
X
X
X
X
v
X
X
v
v
v
v
X
v
(16)

</details>



## Page 9


![Page 9](Book4_Ch10_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
可以这样理解上式，X 分别二次投影 (向量投影) 到规范正交基 [v1, v2, …, vD] 每个列向量vj所
代表的子空间span(vj) 中，获得X1、X2 … XD。而X1、X2 … XD层层叠加还原原始数据X。
再进一步，根据VTV = I，我们知道：

1
1
2
2
D
D

+

+

=
+
I
v
v
v
v
v
v
(17)
也就是说，
j
j

v
v 层层叠加得到单位阵I。
此外，i ≠ j 时，
i
i

v
v 和
j
j

v
v 这两个张量积的矩阵乘积为零矩阵O：

(
)
(
)
T
T
T
0
@
0
i
i
j
j
i
i
j
j
i
j


=
=
=
v
v
v
v
v v v v
v v
O
(18)

标准正交基：便于理解
标准正交基是特殊的规范正交基。为了方便理解，我们用标准正交基 [e1, e2, …, eD] 替换 (16)
中的 [v1, v2, …, vD]，得到：

1
1
2
2
D
D

+

+

=
+
X
X
X
e
e
X
e
e
e
e
(19)
展开 (19) 中等式右侧第一项得到：





1
1
1
1
2
1
0
0
1
1
1
0
0
0
0
0
0
0
D











=












=

=

=
X
e
e
X
x
x
x
X
x
X

(20)
1
Xe 得到的是X 的每一行在 span(e1) 这个子空间的坐标，即x1。而
1
1

Xe
e 告诉我们的是
1
Xe
在D 维空间
D 中坐标值。
因此 (19) 右侧每一项Xj可以写成：







1
1
1
1
2
2
2
2
0
0
0
0
0
0
D
D
D
D
=
=
=

=

=

=
e
e
X
X
x
e
e
x
e
e
X
X
X
x
X

(21)
也就是说，
j
j

Xe
e 仅保留X 的第j 列xj，其他位置元素置0。
因此，(19) 可以写成：






1
2
1
2
0
0
0
0
0
0
D
D
+
+
=
+
X
X
X
X
x
x
x

(22)
图 9 所示为上式“二次投影”与“层层叠加”过程。

</details>



## Page 10


![Page 10](Book4_Ch10_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
x1
x2
...
xD
n data points
Original data, X
n × D
=
+
X1
X2
XD
+     +

图 9. 标准正交基 [e1, e2, …, eD] 中二次投影与叠加

回过头再看 (9)，我们知道这个运算过程代表先从标准正交基 [e1, e2, …, eD] 到规范正交基 [v1,
v2, …, vD] 的投影，然后再投影回到标准正交基 [e1, e2, …, eD]：

T
T

→
→
V
V
XV
XVV
X
Z
X
(23)
其中，V 为正交矩阵，因此VT = V−1。上式还告诉我们，V 是个规范正交基，VT 也是个规范
正交基。从几何角度来看，V 代表在D 维空间的旋转。通过V，X 旋转得到Z；利用VT，Z 逆向
旋转得到X。
看到这里，有些读者怕是已经晕头转向。下面利用鸢尾花数据集做例子，帮大家更直观理解
本节内容。

10.3 二特征数据投影：标准正交基
本节以二特征矩阵为例讲解何谓“二次投影”和“层层叠加”。数据矩阵X150 × 2选取鸢尾花数据集
前两列——花萼长度、花萼宽度，这样数据矩阵X150 × 2的形状为150 × 2。投影的方向为标准正交
基 [e1, e2]。

水平方向投影
如图 10 所示，X150 × 2向水平方向标量投影，即X150 × 2向e1投影。以图中红点A 为例，A 的坐
标为 (5, 2)，它在e1方向上的标量投影对应A 在横轴坐标：



1
1
5
2
5
0
=


e

(24)
注意，5 代表的是A 在span(e1) 空间中的坐标值，而span(e1) 显然为一维空间。

</details>



## Page 11


![Page 11](Book4_Ch10_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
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
e1
X
A
P

图 10. 二特征数据矩阵X150×2向e1投影，一次投影

如图 11 热图所示，X150 × 2向e1投影结果为列向量x1，相当于保留了X150 × 2第一列数据：

1
1
1
=
=
z
Xe
x
(25)

@
=
X150×2
x1
x2
x1
1
e1
150 × 2
2 × 1
150 × 1

图 11. 数据热图，二特征数据矩阵X150 × 2向e1投影，一次投影 (标量投影)

大家可能会好奇，既然图 10 中X150 × 2向水平方向投影结果都可以画在图 10 直角坐标系中，在
二维空间
2 = span(e1, e2) 中，这些投影点一定有其二维坐标值。
很明显，以A 为例，A 在横轴投影点P 在
2 = span(e1, e2) 的坐标值为 (5, 0)。这个结果是怎么
得到的？
这就用到了本章前文讲到的“二次投影”，相当于在 (24) 基础上再次投影。第二次投影相当于
“升维”，从一维升到二维。

</details>



## Page 12


![Page 12](Book4_Ch10_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
以点A 为例，“二次投影”对应的计算为：









T
1
1
1 1
1
0
5
2
5
2
5
2
5
0
0
0



=
=
=




e
e
e e

(26)
上式对应的计算如图 12 所示。

e1
e1
e1
X
Xe1
z1 = Xe1
X1 = Xe1 e1
span(e1, e2)
span(e1)
span(e1, e2)
e2
e2

图 12. 二特征数据矩阵X 向e1投影，二次投影

X 在e1二次投影对应
2 = span(e1, e2) 坐标值为X1：



T
1
1
1
1 1
1
1
0
0
0


=

=
=
=




X
Xe
e
Xe e
X
x
0
(27)
图 13 所示为上述运算对应热图。
很容易判断，(27) 上式中
1
1

e
e 的行列式值为0，即
(
)
1
1
det
0

=
e
e
。也就是说这个映射过程
存在降维，映射矩阵
1
1

e
e 不存在逆，即几何操作不可逆。
值得注意的是，从x1到X1 = [x1, 0] 这种“升维”只是名义上的维度提高，不代表数据信
息增多。显然，上式中X1 的秩仍为1，即rank(X1)。举个形象点的例子，我们给桌面上马克杯拍
了张照片，再把照片平放在桌面上。马克杯本身就是X，桌面上的照片就是X1。

@
=
X150×2
x1
x2
X1
x1
0
1
e1   e1
150 × 2
2 × 2
150 × 2

图 13. 数据热图，二特征数据矩阵X150×2向e1投影，二次投影


</details>



## Page 13


![Page 13](Book4_Ch10_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
竖直方向投影
如图 14 所示，X150 × 2向竖直方向投影，即X150 × 2向e2投影。还是以A 点为例，A (5, 2) 在e2方
向上的标量投影为：



2
0
5
2
2
1
=


e

(28)
2 代表的是A 在span(e2) 空间中的坐标值，span(e2) 同样为一维空间。图 15 为上述运算的热
图。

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
X
A
H
e2

图 14. 二特征数据矩阵X150×2向e2方向标量投影，一次投影
@
=
X150×2
x1
x2
x2
e2
1
150 × 2
150 × 1
2 × 1

图 15. 数据热图，二特征数据矩阵X150×2向e2投影，一次投影

同样利用“二次投影”，得到A 在竖直方向投影点H 在span(e1, e2) 的坐标值为 (0, 2)：

</details>



## Page 14


![Page 14](Book4_Ch10_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com









T
2
2
2
2
0
0
5
2
5
2
5
2
0
2
0
1



=
=
=




e
e
e e

(29)
上式对应的计算如图 16 所示。
Xe2
X2 = Xe2 e2
span(e2)
span(e1, e2)
X
e2
e2
e2
e1
e1

图 16. 二特征数据矩阵X150×2向e2方向标量投影，二次投影

X150×2在e2二次投影得到矩阵X2：

T
2
2
2
2
2
0
0
0
1


=

=
=




X
Xe
e
Xe e
X

(30)
上式对应的热图运算为图 17。X2第一列向量为0，第二列向量为x2。
(30) 中
2
2

e
e 的行列式值为0，即
(
)
2
2
det
0

=
e
e
。
@
=
X150×2
x1
x2
X2
0
x2
e2   e2
1
150 × 2
150 × 2
2 × 2

图 17. 数据热图，二特征数据矩阵X150×2向e2投影，二次投影

叠加
如图 18 所示，以A 为例，P (5, 0) 和 H (0, 2) 叠加得到点A 坐标 (5, 2)。这相当于两个向量合
成，即：

5
0
5
0
2
2



+
=







(31)
或者以行向量来表示，

</details>



## Page 15


![Page 15](Book4_Ch10_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com





5
0
0
2
5
2
+
=

(32)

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
X1 = Xe1 e1
X2 = Xe2 e2
A
P
H

图 18. 数据叠加还原散点图

如图 19 所示，X1和X2叠加还原X150×2：

(
)
(
)
150 2
1
2
1
1
2
2
T
T
1
1
2
2
1
0
0
0
0
0
0
1
=
+
=

+

=
+






=
+
=












X
X
X
X e
e
e
e
X e e
e e
X
XI

(33)
图 20 所示为上述运算对应的热图。

e1
X1 = Xe1 e1
span(e1, e2)
X2 = Xe2 e2
span(e1, e2)
e2
X
span(e1, e2)

图 19. 数据叠加还原X150 × 2


</details>



## Page 16


![Page 16](Book4_Ch10_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
+
=
X1
x1
0
X
x1
x2
X2
0
x2
150 × 2
150 × 2
150 × 2

图 20. 数据热图，叠加还原X150 × 2

10.4 二特征数据投影：规范正交基
本节分析X150×2在三个不同规范正交基投影情况。

第一个规范正交基
给定如下规范正交基V = [v1, v2]：



1
2
3 2
1 2
1 2
3 2


−
=
= 





V
v
v

(34)
从几何变换角度来看，V 就是一个旋转矩阵。请大家自行验证VTV = I。此外，很容易计算得
到V 的行列式值为1，即det(V) = 1。也就是说，旋转不改变面积。
v1和v2也相当于是e1和e2的线性组合，即：

1
1
2
2
1
2
3 2
1 2
1 2
3 2
=
+
= −
+
v
e
e
v
e
e

(35)
如图 21 所示，同样以点A (5, 2) 为例，A 在v1方向标量投影为：



1
3 2
5
2
5.33
1 2






v

(36)
也就是说，A 在span(v1) 投影点H 的坐标值为5.33，对应向量可以写成5.33v1。


</details>



## Page 17


![Page 17](Book4_Ch10_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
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
v1
v2
X
A (5, 2)
H (4.616, 2.655)
4.616
2.655

图 21. 二特征数据矩阵X150×2向v1投影

通过二次投影获得H 在span(e1, e2) 坐标值：









T
1
1
1
1
3 4
3 4
5
2
5
2
5
2
4.616
2.665
3 4
1 4



=
=







v
v
v v

(37)
这就是H 在图 21 中坐标值。很容易计算，(37) 中
1
1

v
v 的行列式值为0，即
(
)
1
1
det
0

=
v
v
。
数据矩阵X150×2在v1投影z1为：



1
1
1
1
2
1
2
3 2
0.866
0.5
1 2


=
=

+




X
v
z
Xv
x
x
x
x
(38)
观察上式发现，z1 相当于x1 和x2 的线性组合。请大家关注一下单位，x1 和x2 的单位均为厘
米，因此上式线性组合结果的单位还是厘米。
如果，x1和x2的分别代表身高、体重数据，单位为米、公斤。这种情况，x1和x2线性组合结
果的单位就“尴尬”。因此，对于单位不统一的矩阵，可以考虑先通过标准化“去单位”。
X150×2在v1二次投影结果X1为：





T
1
1
1
1
1
1
2
1
2
1
2
0.750
0.433
0.750
0.433
0.433
0.250
0.433
0.250


=

=

=
+
+




X
X
Xv
v
Xv v
x
x
x
x
x
x

(39)
而X1的两个列向量都存在如下倍数关系，因此X1的秩为1：

(
)
(
)
1
1
2
1
2
0.866
0.866
0.5
0.5
0.866
0.5


+

+




X
x
x
x
x

(40)
如图 21 所示，X1所有点在一条通过原点的直线上。这条直线等价于span(v1)。

</details>



## Page 18


![Page 18](Book4_Ch10_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
如图 22 所示，同样以点A (5, 2) 为例，A 在v2方向标量投影结果为：



2
1 2
5
2
0.7679
3 2
−

−




v

(41)
即A 在span(v2) 投影点的坐标值为−0.7679，对应向量可以写成−0.7679v2。通过二次投影获得
投影点坐标值 (图 22 中 ×)：









T
2
2
2
2
1 4
3 4
5
2
5
2
5
2
0.384
0.665
3 4
3 4


−

=
=

−


−




v
v
v v

(42)
(42) 中
2
2

v
v 的行列式值为0，即
(
)
2
2
det
0

=
v
v
。
(37) 和 (42) 之和还原A 坐标值 (5, 2)：


(
)




1
1
2
2
3 4
3 4
1 4
3 4
5
2
5
2
5
2
3 4
1 4
3 4
3 4






−



+

=
+
=






−












v
v
v
v

(43)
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
v1
v2
(0.384,  0.665)

图 22. 二特征数据矩阵X150×2向v2投影
X150×2在v2投影z2为：



2
2
2
1
2
1
2
1 2
0.5
0.866
3 2
−


=
=
−
+




X
v
z
Xv
x
x
x
x
(44)
z2也是x1和x2的线性组合。
X150×2在v2二次投影X2为：

</details>



## Page 19


![Page 19](Book4_Ch10_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com





T
2
2
2
2
2
1
2
1
2
1
2
0.250
0.433
0.250
0.433
0.433
0.750
0.433
0.750
−


=

=

=
−
−
+


−


X
X
Xv
v
Xv v
x
x
x
x
x
x
 (45)
X2的秩也为1。如图 22 所示，X2对应的坐标也在一条通过原点的直线上。
(39) 和 (45) 叠加还原X：

1
2
1
1
2
2
0.750
0.433
0.250
0.433
0.433
0.250
0.433
0.750

−







+
=

+

=
+
=
=






−








X
X
Xv
v
Xv
v
X
XI
X
(46)
顺便提一嘴，对于2 × 2 方阵A 和B，A + B 行列式值存在如下关系：

(
)
( )
( )
( ) ( )
(
)
det
det
det
tr
tr
tr
+
=
+
+
−
A
B
A
B
A
B
AB
(47)
请大家将
1
1

v
v 和
2
2

v
v 代入上式验证。

第二个规范正交基
给定如下规范正交基W = [w1, w2]：



1
2
2 2
2 2
2 2
2 2


−
=
= 





W
w
w

(48)
图 23 和图 24 所示为二特征数据矩阵X150×2向w1和w2投影。请按照本节之前分析V 的逻辑，
自行分析数据在W 中的投影，并计算W 的行列式值。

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
w1
θ = 45°
w2

图 23. 二特征数据矩阵X150×2向w1投影

</details>



## Page 20


![Page 20](Book4_Ch10_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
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
v2
w1
w2

图 24. 二特征数据矩阵X150×2向w2投影
第三个规范正交基
给定如下规范正交基U = [u1, u2]：



1
2
1 2
3 2
3 2
1 2


−
=
= 





U
u
u

(49)
图 25 和图 26 所示为二特征数据矩阵X150×2向u1和u2投影。请大家分析数据在U 中的投影，并
计算U 的行列式值。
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
u2
u1

图 25. 二特征数据矩阵X150×2向u1投影

</details>



## Page 21


![Page 21](Book4_Ch10_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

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
u2
u1

图 26. 二特征数据矩阵X150×2向u2投影

旋转角度连续变化
前文提过，在
2 中不同规范正交基之间仅差在旋转角度上。比较图 21 ~ 图 26 这六幅图，当旋
转角度连续变化时，投影结果z1和z2也会连续变化。给出如下更具一般性的矩阵V：

cos
sin
sin
cos






= 

−


V

(50)
其中，θ 代表逆时针旋转角度。Z = XV 可以展开写成：






1
2
1
2
1
2
1
2
cos
sin
cos
sin
sin
cos
sin
cos










=
=
−
+


−


Z
X
V
z
z
x
x
x
x
x
x

(51)
对于上式中z1和z2，我们可以分析它们各自的向量模，也可以计算z1和z2之间的向量夹角余
弦值、夹角弧度、角度等。
从统计视角来看，z1 和z2 代表两列数值，我们可以分析它们各自的均值、方差、标准差，也
可以计算z1和z2的协方差、相关性系数。
而上述这些量值都随着θ 变化而连续变化。有变化就有最大值、最小值，就有优化问题。本
书后续介绍的特征值分解和奇异值分解背后都离不开优化视角。这是本书第18 章要讨论的话题。


</details>



## Page 22


![Page 22](Book4_Ch10_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
10.5 四特征数据投影：标准正交基
本章最后两节以四特征数据矩阵为例，扩展前文分析案例。本节先从最简单的标准正交基 [e1,
e2, …, eD] 入手。
一次投影：标量投影
前文提到过，一次投影实际上就是“标量投影”。图 27 (a) 所示为鸢尾花数据集矩阵X 在e1方向
上标量投影的运算热图。
从行向量角度来看，x(i)e1  → xi,1代表
D 空间坐标值x(i) 投影到span(e1) 这个子空间后，坐标
值为xi,1。
再次强调，向量空间span(e1) 维度为1。xi,1是x(i) 在 span(e1) 的坐标值。
从列向量角度来看，[x1, x2, x3, x4]e1 → x1，是一个线性组合过程。而e1 = [1, 0, 0, 0]T，线性组
合结果只保留了鸢尾花数据集第一列x1，即花萼长度。
请大家按照这个思路分析图 27 (b)、(c)、(d)三幅热图运算。请大家思考，要是想计算鸢尾花花
萼长度和花萼宽度之和，用矩阵乘法怎样完成？
1
@
=
e1
X
x1
x2
x3
x4
x1
x(i)
xi,1
1
@
=
e2
X
x1
x2
x3
x4
x2
1
@
=
e3
X
x1
x2
x3
x4
x3
1
@
=
e4
X
x1
x2
x3
x4
x4
(a)
(b)
(c)
(d)

图 27. 四特征数据矩阵X150×4分别向e1、e2、e3、e4投影，一次投影

</details>



## Page 23


![Page 23](Book4_Ch10_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
二次投影
如前文所述，本章所谓的“二次投影”实际上就是向量投影。如图 28 所示，X 向e1方向向量投
影结果就是X 和
1
1

e
e 的矩阵乘积。乘积结果是，只保留鸢尾花数据集第一列——花萼长度，其
他数据均置0。请大家按照这个思路自行分析图 29、图 30、图 31。此外，容易计算
1
1

e
e 、
2
2

e
e 、
3
3

e
e 、
4
4

e
e 的行列式值都为0。
@
=
X
x1
x2
x3
x4
X1
x1
0
0
0
1
e1   e1

图 28. 四特征数据矩阵X150×4向e1方向向量投影，二次投影
1
@
=
e2   e2
X
x1
x2
x3
x4
X2
0
x2
0
0

图 29. 四特征数据矩阵X150×4向e2方向向量投影，二次投影
1
@
=
e3   e3
X
x1
x2
x3
x4
X3
0
0
x3
0


</details>



## Page 24


![Page 24](Book4_Ch10_images/page24.png)


<details>
<summary>页面文字内容</summary>

Page 24  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 30. 四特征数据矩阵X150×4向e3方向向量投影，二次投影
1
@
=
e4   e4
X
x1
x2
x3
x4
X4
0
0
0
x4

图 31. 四特征数据矩阵X150×4向e4方向向量投影，二次投影
向平面投影
本节之前提到的都是向单一方向投影。下面，我们用一个例子说明向某个二维向量空间投
影。
如图 32 所示，X 向 [e1, e2] 基底张成的向量空间标量投影，这个过程也相当于降维，从4 维降
到2 维，只保留了鸢尾花花萼长度、花萼宽度两个特征。
本书第1 章介绍过成对特征散点图，请大家思考如何用矩阵乘法运算获得每幅散点图数据矩
阵。
1
@
=
[e1, e2]
X
x1
x2
x3
x4
x1
x2
1

图 32. 四特征数据矩阵X150×4向 [e1, e2] 方向标量投影

图 33 所示为X 向 [e1, e2] 基底张成的向量空间向量投影，结果相当于图 28 和图 29 结果“叠
加”，即X1 + X2。很明显，X1 + X2并没有还原X。


</details>



## Page 25


![Page 25](Book4_Ch10_images/page25.png)


<details>
<summary>页面文字内容</summary>

Page 25  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
1
@
=
e1   e1
X
x1
x2
x3
x4
X1 + X2
x1
x2
0
0
e2   e2
+
1

图 33. 四特征数据矩阵X150×4向 [e1, e2] 方向向量投影

层层叠加：还原原始矩阵
本章前文 (12) 告诉我们，数据矩阵X 在规范正交基 [v1, v2, …, vD] 中每个方向上向量投影层层
叠加可以完全还原原始数据。而标准正交基 [e1, e2, …, eD] 可以视作特殊的规范正交基。
观察图 34 得知，要想完整还原X，需要图 28、图 29、图 30、图 31 四幅热图叠加，即X = X1 + X2
+ X3 + X4。显然，X1、X2、X3、X4这四个矩阵的秩都是1。

=
X
x1
x2
x3
x4
X1
x1
0
0
0
+
X2
0
x2
0
0
+
X3
0
0
x3
0
+
X4
0
0
0
x4

图 34. 投影数据矩阵的层层叠加还原数据矩阵X150×4

图 35 是张量积层层叠加得到单位矩阵I，它是数据还原的另外一个视角：

1
1
2
2
3
3
4
4

+

+

+

=
e
e
e
e
e
e
e
e
I
(52)


</details>



## Page 26


![Page 26](Book4_Ch10_images/page26.png)


<details>
<summary>页面文字内容</summary>

Page 26  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
+
1
e1   e1
+
1
e2   e2
+
1
e3   e3
=
1
e4   e4
I
1
1
1
1

图 35. 张量积的层层叠加还原4 × 4 单位矩阵

10.6 四维数据投影：规范正交基
有了上一节内容作为基础，这一节提高难度，我们用一个规范正交基重复上一节所有计算。
大家阅读这一节时，请对比上一节内容。

某个“无数里挑一”的规范正交基
我们恰好找到了一个4 × 4 规范正交基V，具体如下：



1
2
3
4
0.751
0.284
0.502
0.321
0.380
0.547
0.675
0.317
0.513
0.709
0.059
0.481
0.168
0.344
0.537
0.752




−
−


=
= 

−
−
−


−
−


V
v
v
v
v

(53)
大家可能好奇我们怎么找到这个V，本章后面会揭晓答案。
图 36 所示为规范正交基V 乘其转置VT得到单位矩阵。大家可以自己试着验算上式是否满足
VVT = I，即方阵V 每一列列向量都是单位向量，且V 的列向量两两正交。上式，V 仅保留小数点
后3 位，VVT结果非常接近单位矩阵I。
从几何角度来看，规范正交基V 对应的几何操作是四维空间旋转。
1
1
1
1
v1
v2
v3
v4
V
VT
v1
T
v2
T
v3
T
v4
T
@
=
I

图 36. 规范正交基V 乘其转置得到4 × 4 单位矩阵

V 中的像
如图 37 所示，以为规范正交基V 桥梁，矩阵乘法Z = XV 完成X 到Z 的映射。Z 就是X 在V
中的像，根据Xvj = zj，下面逐一分析矩阵Z 的列向量。

</details>



## Page 27


![Page 27](Book4_Ch10_images/page27.png)


<details>
<summary>页面文字内容</summary>

Page 27  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

@
=
X
x1
x2
x3
x4
V
v1
v2
v3
v4
Z
z1
z2
z3
z4
x(i)
z(i)

图 37. 四特征数据矩阵X150×4投影到规范正交基V 得到Z

第1 列向量v1
图 38 所示为鸢尾花数据集矩阵X 在v1方向上标量投影的运算热图。
从行向量角度来看，x(i)v1  → zi,1代表
D 空间坐标值x(i) 投影到span(v1) 这个子空间后坐标值
变成zi,1。
从列向量角度来看，[x1, x2, x3, x4]v1 → z1，是一个线性组合过程，即：



1
1
1
2
3
4
1
2
3
4
0.751
0.380
0.751
0.380
0.513
0.168
0.513
0.168






=
=
=
+
+
+






z
Xv
x
x
x
x
x
x
x
x
(54)
上式说明，0.7512 倍x1、0.380 倍x2、0.513 倍x3、0.168 倍x4合成得到了向量z1。
@
=
v1
X
x1
x2
x3
x4
z1
x(i)
zi,1
0.751
0.380
0.513
0.168

图 38. 四特征数据矩阵X150×4X 向v1方向标量投影，一次投影

如图 39 所示，z1 再乘v1T，便得到X1。不难理解，X1 的每一列都是z1 乘一个标量系数。也就
是说，X1的四个列向量之间存在倍数关系，即，




T
1
1
1
1
1
1
1
1
0.751
0.380
0.513
0.168
0.751
0.380
0.513
0.168
=
=
=
X
z v
z
z
z
z
z

(55)

</details>



## Page 28


![Page 28](Book4_Ch10_images/page28.png)


<details>
<summary>页面文字内容</summary>

Page 28  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
显然，X1的秩为1，即rank(X1) = 1。
总结来说，图 38 和图 39 用了两步完成了“二次投影”，即向量投影。
z1
@
=
v1
T
X1
0.751 × z1
0.380 × z1
0.513 × z1
0.168 × z1

图 39. 四特征数据矩阵X150×4z1乘v1T得到X1
下面，我们用向量张量积方法完成同样的计算。
首先计算张量积v1 ⊗ v1：

T
T
1
1
1
1
0.564
0. 8
0.
5
751
0.751
0.38
.
0
0.380
.
@
0.513
0.513
0.16
8
8
2
0 385
0 126
0.285
0.144
0.194
0.063
0.385
0.194
0.263
0.0 6
0.126
0.063
0.086
0.028
0.168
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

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


v
v
v v

(56)
图 40 所示为上述运算热图。很容易发现，张量积为对称矩阵。请大家自行计算张量积的秩是
否为1。
注意，(56) 上式仅仅保留小数点后3 位数值。
v1
@
v1
T
=
v1   v1

图 40. 计算张量积v1 ⊗ v1

图 41 所示为X 和张量积v1 ⊗ v1乘积。几何视角来看，X 向v1向量投影得到X1，即所谓“二
次投影”。
请大家特别注意一点，X 和X1在热图上已经非常接近。我们在选取v1时，有特殊的“讲究”，
这就是为什么在本节开头说V 是“无数里挑一”的原因。我们将会在本书下一个板块——矩阵分
解，和大家深入探讨如何获得这个特殊的V。


</details>



## Page 29


![Page 29](Book4_Ch10_images/page29.png)


<details>
<summary>页面文字内容</summary>

Page 29  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
@
X
x1
x2
x3
x4
=
X1
v1   v1

图 41. 四特征数据矩阵X150×4向v1方向向量投影，二次投影
第2 列向量v2
图 42 展示获得z2和X2的过程。请大家根据之前分析v1的思路自行分析这两图。
@
=
v2
X
x1
x2
x3
x4
z2
z2
@
=
v2
T
X2

图 42. 四特征数据矩阵X150×4X 向v2投影，一次投影，二次投影
同样，利用张量积完成X150×4向v2二次投影。大家自行计算张量积v2 ⊗ v2具体值，按照前文
思路分析图 43。有必要指出一点，对比X1，X2热图和X 相差很大。
@
X
x1
x2
x3
x4
=
X2
v2   v2
v2
@
v2
T

图 43. 四特征数据矩阵X150×4向v2投影，二次投影

</details>



## Page 30


![Page 30](Book4_Ch10_images/page30.png)


<details>
<summary>页面文字内容</summary>

Page 30  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
第3 列向量v3
大家自行分析图 44、图 45。再次强调，一次投影就是标量投影；二次投影相当于向量投影。
@
=
v3
X
x1
x2
x3
x4
z3
z3
@
=
v3
T
X3

图 44. 四特征数据矩阵X150×4向v3投影，一次投影，二次投影
@
X
x1
x2
x3
x4
=
X3
v3   v3
v3
@
v3
T

图 45. 四特征数据矩阵X150×4向v3投影，二次投影
第4 列向量v4
大家自行分析图 46、图 47。特别注意比较X1、X2、X3、X4的四幅热图差异。
@
=
v4
X
x1
x2
x3
x4
z4
z4
@
=
v4
T
X4

图 46. 四特征数据矩阵X150×4向v4投影，一次投影和二次投影

</details>



## Page 31


![Page 31](Book4_Ch10_images/page31.png)


<details>
<summary>页面文字内容</summary>

Page 31  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
@
X
x1
x2
x3
x4
=
X4
v4   v4
v4
@
v4
T

图 47. 四特征数据矩阵X150×4向v4投影，二次投影
层层叠加
类似前文，我们也从两个视角讨论层层叠加还原原矩阵。
如图 48 所示，数据矩阵X 在规范正交基 [v1, v2, …, vD] 中每个方向上向量投影层层叠加完全还
原原始数据。
=
X
x1
x2
x3
x4
X1
+
X2
+
X3
+
X4
10
8
6
4
2
0
 2
图 48. 层层叠加还原四特征数据矩阵X150×4
图 48 告诉我们，要想完整还原X，需要四幅热图叠加，即X = X1 + X2 + X3 + X4。我们已经很
清楚X1、X2、X3、X4这四个矩阵的秩都是1。而X 本身的秩为4，即rank(X) = 4。
建议大家仔细对比图 48 中X、X1、X2、X3、X4 这五幅热图色差，它们采用完全相同的色谱。
前文已经提到X1已经非常接近X。也就是说，我们可以用秩为1 的X1近似秩为4 的X。
如图 49 所示，这四个张量积层层叠加得到单位矩阵，即：

1
1
2
2
3
3
4
4

+

+

+

=
v
v
v
v
v
v
v
v
I
(57)
如前文所述，(57) 是数据还原的另外一个视角。本章前文提到 (9)，矩阵乘单位矩阵结果为其
本身，即XI = X。而单位矩阵I 可以按 (57) 分解。这也就是说，张量积层层叠加得到了单位矩阵
I，等价于还原原始数据。

</details>



## Page 32


![Page 32](Book4_Ch10_images/page32.png)


<details>
<summary>页面文字内容</summary>

Page 32  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
+
v1   v1
+
v2   v2
+
v3   v3
=
v4   v4
1
I
1
1
1

图 49. 张量积层层累加获得4 × 4 单位矩阵

Bk4_Ch10_01.py 绘制本章前文大部分热图。
10.7 数据正交化
成对特征散点图
本节再回过头来分析图 37 中数据矩阵Z。本书第1 章提到，对于多特征 (D > 3) 数据矩阵，成
对特征散点图可以帮助我们可视化数据分布。图 50 所示为矩阵Z 的成对特征散点图。这幅图中，
对角线上的四幅图是每个特征数据分布的直方图，左下角六幅图是二元概率密度估计等高线图。
z1
z2
z3
z4
z1
z2
z3
z4

图 50. Z 成对特征分析图

</details>



## Page 33


![Page 33](Book4_Ch10_images/page33.png)


<details>
<summary>页面文字内容</summary>

Page 33  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

两个格拉姆矩阵
如图 51 所示，ZT乘Z 得到Z 的格拉姆矩阵：



T
T
T
T
1
1
1
1
2
1
T
T
T
T
T
2
2
1
2
2
2
1
2
T
T
T
T
1
2
D
D
D
D
D
D
D
D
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
z
z z
z z
z z
z
z z
z z
z z
Z Z
z
z
z
z
z
z
z
z
z
z

(58)

ZT
Z
@
=
Λ
λ1
λ2
λ3
λ4
z1
z2
z3
z4
z1
T
z2
T
z3
T
z4
T
λ1 = 9208.3
λ2 = 315.4
λ3 = 11.9
λ4 = 3.5

图 51. 矩阵Z 的格拉姆矩阵

(58) 写成向量内积形式：

1
1
1
2
1
1
1
1
2
1
2
1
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
2
,
,
,
,
,
,
,
,
,
D
D
D
D
D
D
D
D
D
D
D
D


















=
= 
















z z
z z
z z
z
z
z
z
z
z
z z
z z
z z
z
z
z
z
z
z
Z Z
z
z
z
z
z
z
z
z
z
z
z
z

(59)
观察图 51，发现ZTZ 恰好是对角方阵，即：

1
2
T
0
0
0
0
0
0
D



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
Z Z
Λ
(60)
这说明，Z 的列向量两两正交，即：

T
T
,
,
0,
i
j
j
i
i
j
j
i
i
j
j
i
i
j
=
=

=

=
=
=

z z
z
z
z
z
z
z
z z
z
z

(61)
对比X 的格拉姆矩阵：

</details>



## Page 34


![Page 34](Book4_Ch10_images/page34.png)


<details>
<summary>页面文字内容</summary>

Page 34  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com



T
T
T
T
1
1
1
1
2
1
T
T
T
T
T
2
2
1
2
2
2
1
2
T
T
T
T
1
2
1
1
1
2
1
1
1
1
2
1
2
1
2
2
2
2
1
2
2
2
1
2
,
,
,
,
,
,
D
D
D
D
D
D
D
D
D
D
D
D
D
D
D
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












=
=









x
x x
x x
x x
x
x
x
x
x
x
x
G
X X
x
x
x
x
x
x
x
x
x
x
x x
x x
x x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
1
2
,
,
,
D
D
D
D
D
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


x
x
x
x
x
x
x

(62)
图 52 所示为计算矩阵X 的格拉姆矩阵的热图。请大家格外注意一点，图 52 中矩阵G 的迹，
即对角线元素之和，tr(G) = 9539.29。而图 51 中矩阵Λ 的迹和G 的迹相同，tr(G) = tr(Λ) =
9539.29。本书后面还会反复提到这一点。

V 因X 而生
细细想来，上一节介绍的Z = XV 的数据转换很神奇！
还是以鸢尾花数据为例，如图 52 所示，G 中没有一个元素为0！G 主对角线元素代表X 的列
向量模的平方，G 主对角线以外元素代表X 两个特定列向量的内积。
如图 51 所示，经过数据转换Z = XV，矩阵Z 的格拉姆矩阵为对角方阵Λ。Λ 的主对角线以外
元素都为0。也就是说，i ≠ j 时，zi和zj都是行数为150 的列向量，zi和zj的向量内积竟然为0。
也就是说150 个成对元素乘积之和为0！这种情况在图 51 中竟然发生了12 次，本质上发生了6
次。
对于鸢尾花数据矩阵X 来说，(53) 中给出的这个V 真可谓“无数里挑一”！
换句话说，V 因X 而生！
XT
X
@
=
G
x1
x2
x3
x4
x1
T
x2
T
x3
T
x4
T

图 52. 矩阵X 的格拉姆矩阵
注意，统计视角下，矩阵Z 的列向量两两内积为0，不代表两两相关性系数为0。本系列
丛书《概率统计》将介绍如何通过正交投影获得两两相关性系数为0 的数据矩阵。


</details>



## Page 35


![Page 35](Book4_Ch10_images/page35.png)


<details>
<summary>页面文字内容</summary>

Page 35  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
对角化
将Z = XV 其代入 (60) 得到：

(
)
T
T
T
T
T
=
=
=
=
G
Z Z
XV
XV
V
X XV
V GV
Λ
(63)
再进一步，由于V 为规范正交基，因此VTV = I，根据 (63) 等式关系，G 可以写成：

T
=
G
VΛV

(64)
这就是说，如图 53 所示，X 的格拉姆矩阵G 可以通过某种矩阵分解得到三个矩阵的乘积。其
中，V 为正交矩阵，Λ 为对角方阵。从G 到Λ 也是一个方阵对角化 (diagonalization) 的过程。
G
Λ
λ2
λ3
λ4
VT
V
=
@
@
Diagonalization

图 53. 对G 矩阵分解
为了获得 (64)，就需要本书下一个板块要介绍的重要线性代数工具——特征值分解
(eigen decomposition)。

回看规范正交基V：双标图
像Z 这样具有这种正交性 (orthogonality) 的数据应用场合很多，因此我们再深究一步。
类似 (54)，我们可以把z1、z2、z3、z4写成如下线性组合：

1
1
1
2
3
4
2
2
1
2
3
4
3
3
1
2
3
4
4
4
1
2
3
4
0.751
0.380
0.513
0.168
0.284
0.547
0.709
0.344
0.502
0.675
0.059
0.537
0.321
0.317
0.481
0.752
0.751
0.284
0.502
0.321
0.380
0.547
0.675
0.317
0.51
=
=
+
+
+
=
=
+
−
−
=
=
−
−
−
=
=
−
−
+
−
−
=
z
Xv
x
x
x
x
z
Xv
x
x
x
x
z
Xv
x
x
x
x
z
Xv
x
x
x
x
V
3
0.709
0.059
0.481
0.168
0.344
0.537
0.752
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
−
−



(65)
请大家格外注意 (65) 各个元素颜色对应关系。
我们给z1、z2、z3、z4取一个新的名字——主成分 (Principal Component, PC)。z1、z2、z3、z4分
别对应PC1、PC2、PC3、PC4。显然PC1、PC2、PC3、PC4相互垂直。

</details>



## Page 36


![Page 36](Book4_Ch10_images/page36.png)


<details>
<summary>页面文字内容</summary>

Page 36  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
有了PC1、PC2、PC3、PC4，我们可以绘制图 54 这幅图，图中有6 幅子图，每幅子图都是一个
双标图 (biplot)。
我们以图 54 中浅蓝色阴影背景子图为例介绍如何理解双标图。

PC1
PC2
PC1
PC1
PC3
PC4
PC3
PC2
PC2
PC3
PC4
PC4
x1
x2
x3
x4
x1
x1
x1
x1
x1
x2
x2
x2
x2
x2
x3
x3
x3
x3
x3
x4
x4
x4
x4
x4

图 54. 分解主成分

在PC1-PC2平面上，x1对应坐标点为 (0.751, 0.284)，这意味着x1分别给z1和z2贡献0.751x1和
0.284x1。同理，我们可以发现x2分别给z1和z2贡献0.380x2和0.547x2。以此类推。
反向来看，x1 在PC1、PC2、PC3、PC4 方向上的分量分别为0.751x1、0.284x1、0.502x1、
0.321x1，这四个成分满足：

2
2
2
2
0.751
0.284
0.502
0.321
1
+
+
+
=
(66)

反向正交投影
由于Z = XV，且正交矩阵V 可逆，X 则可以通过Z 反推得到，即：

</details>



## Page 37


![Page 37](Book4_Ch10_images/page37.png)


<details>
<summary>页面文字内容</summary>

Page 37  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
T
−
=
=
X
ZV
ZV
(67)
图 55 所示为X 和Z 相互转化的关系。这幅图告诉我们另外一个重要性质——V 和VT都是规
范正交基！

X
x1
x2
x3
x4
Z
z1
z2
z3
z4
Z = XV
X = ZVT

图 55. X 和Z 之间关系

将 (67) 展开写：

( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
T
1
2
1
2
1
2
T
T
T
T
T
T
T
D
D
D










=
=
=
=












v
v
X
ZV
Z
Z v
v
v
Zv
Zv
Zv
v

(68)
VT = [v(1)T, v(2)T, …, v(j)T] 也是一个规范正交基。上式代表“反向”正交投影的过程。
取出 (68) 矩阵X 第j 列对应的等式：

( )


,1
,2
T
1
2
,1
1
,2
2
,
,
j
j
j
j
D
j
j
j D
D
j D
v
v
v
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
+
+
+








x
Zv
z
z
z
z
z
z
(69)
(69) 这一视角在主成分分析中非常重要，我们将会在《数据科学》一书中深入探讨。


</details>



## Page 38


![Page 38](Book4_Ch10_images/page38.png)


<details>
<summary>页面文字内容</summary>

Page 38  |  Chapter 10 数据投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本书第1 章用Streamlit 制作了一个App，我们利用Plotly 可视化鸢尾花数据集的热图、平面
散点图、三维散点图、成对特征散点图。本章“照葫芦画瓢”照搬这个App，采用完全一致的图像
可视化转换得到的数据矩阵Z。请大家参考Streamlit_Bk4_Ch10_01.py。

本章是个分水岭。如果本章前两节内容，你读起来毫无压力，恭喜你，你可以顺利进入本书
下一个板块——矩阵分解——的学习。阅读本章时，如果感觉很吃力，请回头重读前9 章内容。
大家可能会好奇，本章中神奇的V 是怎么算出来的？其实本章代码文件已经给出了答案——
特征值分解。这是本书下一个板块要讲的重要内容之一。
有数据的地方，就有矩阵！有矩阵的地方，就有向量！有向量的地方，就有几何！
再加一句，有向量的地方，肯定有空间！
请大家带着这四句话，进入本书下一阶段的学习。


</details>
