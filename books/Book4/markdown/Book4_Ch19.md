# Book4_Ch19_直线到超平面__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch19_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
19
From Lines to Hyperplanes
直线到超平面
用线性代数工具分析直线、平面和超平面

古人说，算数和几何是数学的双翼。而我认为，算数和几何是任何量化科学的基础和精髓。不仅
如此，它们还是压顶石。任何科学的结果都需要用数字或者几何图形来表达。将结果转化为数
字，需要借助算数；将结果转化为图形，需要借助几何。
An ancient writer said that arithmetic and geometry are the wings of mathematics; I believe one can
say without speaking metaphorically that these two sciences are the foundation and essence of all the
sciences which deal with quantity. Not only are they the foundation, they are also, as it were, the
capstones; for, whenever a result has been arrived at, in order to use that result, it is necessary to
translate it into numbers or into lines; to translate it into numbers requires the aid of arithmetic, to
translate it into lines necessitates the use of geometry.
—— 约瑟夫·拉格朗日 (Joseph Lagrange)  |  法国籍意大利裔数学家和天文学家  |  1736 ~ 1813

◄
matplotlib.pyplot.contour() 绘制等高线图
◄
matplotlib.pyplot.quiver() 绘制箭头图
◄
numpy.meshgrid() 产生网格化数据
◄
numpy.ones_like() 用来生成和输入矩阵形状相同的全1 矩阵
◄
subs() 完成符号代数式中替换
◄
sympy.abc import x 定义符号变量x
◄
sympy.diff() 求解符号函数导数和偏导解析式
◄
sympy.evalf() 将符号解析式中未知量替换为具体数值
◄
sympy.lambdify() 将符号表达式转化为函数
◄
sympy.plot_implicit() 绘制隐函数方程
◄
sympy.simplify() 简化代数式
◄
sympy.symbols() 定义符号变量


</details>



## Page 2


![Page 2](Book4_Ch19_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

切向量
定义直线
直线参数方程
法向量
定义直线、平面、超平面
给定一点和法向量确定超平面
向量积、叉乘
超平面
定义
平行超平面
不等式划分空间区域
梯度向量
f(x) 梯度向量
F(x, y) 梯度向量
投影关系
中垂线
距离
点面距离
向量到平面投影
平行面距离
直线到超平面


</details>



## Page 3


![Page 3](Book4_Ch19_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
19.1 切向量：可以用来定义直线
至此，我们已经掌握大量线性代数运算工具。向量天然具备几何属性，这使得线性代数和几
何之间的联系显而易见。本书前文利用几何视角帮助我们可视化重要的线性代数工具，让众多枯
燥的概念和运算变得栩栩如生。
本系列丛书《数学要素》一册介绍大量的平面解析几何、立体几何知识，而线性代数工具可
以将这些知识从二维、三维，延伸到更高维度，比如将直线的概念延伸到超平面，再比如将椭圆
扩展到椭球。包括本章在内的接下来三章则利用线性代数工具讲解数据科学、机器学习中常见的
几何知识。

切向量
如图 1 (a) 所示，直线上任意一点切向量 (tangent vector) 和直线重合。
图 1 (b) 中，曲线上任意一点处的切向量是曲线该点处切线方向上的向量。
如图 1 (c) 所示，三维空间平面上某点切线有无数条，它们都在同一个平面内。
同样，如图 1 (d) 所示，光滑曲面某点切线有无数条，这些切线都在曲面上该点切平面内。也
可以说，这些切线构造该切平面。换个角度思考，有了切平面内任意两个向量，若两者相不平
行，就可以确定切平面。
(a)
(b)
(c)
(d)
τ
τ
τ
τ
τ
τ
τ
τ

图 1. 直线、平面和光滑曲面切向量

本书一般用τ 代表切向量。单位切向量 (unit tangent vector) ˆτ 通过向量τ 单位化获得：

</details>



## Page 4


![Page 4](Book4_Ch19_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

ˆ = τ
τ
τ
(1)
单位切向量ˆτ 模为1。

描述平面直线
切向量可以用来描述直线。给定空间一点c 和直线的切向量τ 便可以确定一条直线：

k
=
+
x
τ
c
(2)
其中，k 为任意实数，相当于缩放系数。
从几何角度思考，上式实际上是前文介绍的“缩放 (k) + 平移 (c)”。
从空间角度来看，kτ 通过原点，kτ 等价于向量空间 span(τ)。而kτ + c 则是仿射空间，c ≠ 0
时，kτ + c 不过原点。
举个例子，用切向量描述平面上直线：

1
1
1
2
2
2
x
c
k
x
c








=
+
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

(3)
c = 0 时，如图 2 (a) 所示，这条穿越原点、切向量为τ = [4, 3]T的直线可以写作：

1
2
4
3
x
k
x



=







(4)

x1
x2
x1
x2
(a)
(b)
τ
kτ
kτ + c

图 2. 用切向量定义平面直线

图 1 (b) 所示，(4) 直线向上平移c = [0, 2]T，得到如下直线：

</details>



## Page 5


![Page 5](Book4_Ch19_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
2
4
0
3
2
x
k
x




=
+









(5)
将 (5) 展开得到平面直线的参数方程：

1
2
4
3
2
x
k
x
k
=


=
+


(6)
用 (3) 这种方式定义平面直线的好处是，切向量可以指向任意方向，比如水平方向 [2, 0]T、竖
直方向 [0, −1]T。

描述三维空间直线
类似地，如图 3 所示，给定切向量和直线通过的一点c，便可以定义一条三维空间直线：

1
1
1
2
2
3
3
3
3
x
c
x
k
c
x
c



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

(7)
将 (7) 展开便得到三维空间直线的参数方程：

1
1
1
2
2
2
3
3
3
x
k
c
x
k
c
x
k
c



=
+


=
+


=
+


(8)
上述直线定义方式可以很容易推广到高维。图 3 这幅图还告诉我们，从几何角度来看，一维
向量空间就是一条过原点的直线；一维仿射空间就是一条未必过原点的直线。

(c1, c2, c3)
c
x
(x1, x2, x3)
τ
kτ + c
kτ

图 3. 空间直线定义


</details>



## Page 6


![Page 6](Book4_Ch19_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
19.2 法向量：定义直线、平面、超平面
本系列丛书常用法向量定义直线、平面，甚至超平面 (hyperplane)。
直线法向量 (normal vector) 为垂直于直线非零向量，如图 4 (a) 所示。
如图 4 (b) 所示，光滑曲线某点法向量垂直于曲线该点切线。
如图 4 (c) 所示，平面法向量 (a normal line to a surface) 垂直于平面内任意直线。
光滑连续曲面某点法向量为曲面该点处切平面 (tangent plane) 的法向量，如图 4 (d) 所示。
本章用n 或w 代表法向量。非零法向量n 的单位法向量 (unit normal vector) ˆn 通过单位化获
得：

ˆ = n
n
n
(9)
同样，单位法向量ˆn 模为1。

n
(a)
(b)
(c)
(d)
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

图 4. 直线、平面和光滑曲面法向量

描述三维空间平面
如图 5 所示，过空间一点与已知直线相垂直平面唯一。从向量视角来看，给定平面上一点和
平面法向量n，可以确定一个平面。

</details>



## Page 7


![Page 7](Book4_Ch19_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

A (x0, y0, z0)
P (x, y, z)
n

图 5. 空间平面定义

举两个例子
三维空间内某个平面通过点A (1, 2, 3) 且垂直于法向量n = [3, 2, 1]T。
为了确定该直线解析式，定义平面上任意一点P (x1, x2, x3)，点A 和P 确定的向量垂直于法向
量n，所以下式成立：

1
2
3
3
1
2
2
0
1
3
x
AP
x
x
−





=

−
=




−


n

(10)
整理 (10) 得到平面的解析式：

1
2
3
3
2
10
0
x
x
x
+
+
−
=

(11)
再举个例子，求通过三个点P1 (3, 1, 2)，P2 (1, 2, 3)，P3 (4, −1, 1) 的平面解析式。
a 是起点为P1终点为P2的向量，b 是起点为P1终点为P3的向量。用列向量来写，a 和b 分别
为：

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

(12)
向量a 和b 的向量积，即叉乘a × b 结果如下：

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

(13)
如图 6 所示，a × b 便是平面法向量n。
有了法向量n，仅仅需要平面任意一点便可以确定平面解析式。利用P1和法向量n 可以得到
如下平面解析式：

1
2
3
3
8
0
x
x
x
−
+
−
=

(14)
P1 (3, 1, 2)，P2 (1, 2, 3)，P3 (4, −1, 1) 三点都在 (14) 平面上，请大家自行验证。

</details>



## Page 8


![Page 8](Book4_Ch19_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

n = a × b
a
b

图 6. 向量叉乘为平面法向量

19.3 超平面：一维直线和二维平面的推广
本节将上一节平面扩展到多维空间中的超平面。

超平面
D 维超平面 (hyperplane) 的定义如下：

T
0
b
+
=
w x

(15)
其中，

1
1
2
2
,
D
D
w
x
w
x
w
x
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




w
x

(16)
w 为超平面法向量，形式为列向量。D > 3 对应超平面，超平面是直线、平面推广到多维空间
得到的数学概念。
注意，(15) 中，列向量w 和x 行数均为D。
(15) 也可以通过内积方式表达：

0
b

+
=
w x

(17)
展开 (15) 得到：

1 1
2
2
...
0
D
D
w x
w x
w x
b
+
+
+
+
=

(18)


</details>



## Page 9


![Page 9](Book4_Ch19_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
D = 2
特别地，D = 2 时，(17) 对应的平面直线解析式为：

1 1
2
2
0
w x
w x
b
+
+
=

(19)
(19) 不止表达类似一次函数的直线。w1 = 0 时，(19) 表达平行于横轴的直线，类似于常数函
数直线，如图 7 (b)。w2 = 0，(19) 为垂直横轴直线，这显然不是函数图像，如图 7 (c)。二维直角坐
标系中，法向量w 垂直于直线。

D = 3
D = 3 时，(17) 对应的三维空间平面为：

1 1
2
2
3
3
0
w x
w x
w x
b
+
+
+
=

(20)
图 7 所示为上述几种几何图形。空间中，如图 7 (d)，法向量w 垂直于平面或超平面。

w
w
w
w
(a)
(b)
(c)
(d)

图 7. 几种特殊形态的直线、平面

超平面关系
如果两个超平面平行，则法向量平行。如果两个超平面垂直，则法向量垂直，即内积为0。
(19) 中b 取不同值时，代表一系列平行直线，如图 8 (a) 所示。
而 (20) 中b 取不同值时则获得一系列平行平面，如图 8 (b) 所示。


</details>



## Page 10


![Page 10](Book4_Ch19_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(a)
(b)
w1x1 + w2x2 = 0
w1x1 + w2x2 + w3x3 = 0

图 8. 平行直线和平行平面

划定区域
此外，某个确定的超平面解析式wTx + b = 0 可以划分空间区域。这一点在机器学习很多算法
中非常重要。我们在本系列丛书《数学要素》第6 章讲解不等式时探讨过这一话题。
图 9 (a) 中，w1x1 + w2x2 = 0 将平面划分为w1x1 + w2x2 > 0 和w1x1 + w2x2 < 0 两个区域。
图 9 (b) 中，w1x1 + w2x2 + w3x3 = 0 将空间划分为w1x1 + w2x2 + w3x3 > 0 和w1x1 + w2x2 + w3x3 < 0
两个区域。

f(x) = wTx + b = 0
f(x) = wTx + b < 0
f(x) = wTx + b > 0
f(x) = wTx + b = 0
f(x) = wTx + b > 0
f(x) = wTx + b < 0

图 9. 超平面分割空间

定义多元一次函数：

</details>



## Page 11


![Page 11](Book4_Ch19_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
T
f
b
=
+
x
w x

(21)
超平面“上方”的数据点满足：

( )
T
0
f
b
=
+

x
w x

(22)
展开 (22) 得到：

1 1
2
2
...
0
D
D
w x
w x
w x
b
+
+
+
+


(23)
超平面“下方”的数据点满足：

( )
T
0
f
b
=
+

x
w x

(24)
展开 (24) 得到：

1 1
2
2
...
0
D
D
w x
w x
w x
b
+
+
+
+


(25)
注意，这里所说的“上方”和“下方”仅仅是方便大家理解。更准确地说，以 (15) 中f(x) = 0
为基准，“上方”对应 f(x) > 0，“下方”对应 f(x) < 0。
在机器学习中，类似图 9 中起到划分空间作用的超平面，常常被称作决策平面 (decision
surface)、决策边界 (decision boundary)。实际应用时，决策平面、决策边界可以是线性，也可以是
非线性。

19.4 平面与梯度向量
本节将超平面和函数联系在一起，并用梯度向量来进一步分析超平面。
构造多元一次函数：

( )
T
f
b
=
+
x
w x

(26)
f(x) = 0 对应的便是 (15) 所示超平面解析式。f(x) = c 时，相当于 (15) 所示超平面平行移动。
f(x) 函数的梯度向量为：

( )
2
1
D
f
x
f
x
f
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







= 










=



w
x

(27)
相信大家已经发现f(x) 函数的梯度向量w 便是 (15) 给出超平面的法向量。


</details>



## Page 12


![Page 12](Book4_Ch19_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
构造新函数
令y = f(x)，构造 D + 1 元函数F(x, y)：

(
)
T
,
F
y
b
y
=
+
−
x
w x

(28)
F(x, y) = 0 相当于降维，得到 (26)。
F(x, y) 函数的梯度向量为：

(
)
(
)
2
1
1
1 1
2
,
1
1
D
D
D
F
x
w
F
x
w
F
y
w
F
x
F
y
+ 

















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

=
= 

−













=



−












w
x

(29)
容易发现，(29) 和 (27) 梯度向量之间存在如下投影关系：

( )


(
)
(
)
1
1
,
D D
D
D
D
f
F
y



+

=

x
I
0
x

(30)
展开上式得到：

( )


1
1
D
f




=
=


−


I
0
w
w
x

(31)
上式相当于从D + 1 维空间降维到D 维空间。图 10 所示为三维空间平面法向量
(
)
,
F
y
= 
n
x
和梯度向量
( )
f

x 之间关系。
上述投影关系对于理解很多机器学习算法至关重要，下面我用几个三维平面展开讲解上述关
系。
x1
x2
y = f(x1, x2)
( )
f

x
(
)
,
F
y
= 
n
x

图 10. 平面法向量和梯度向量的关系

</details>



## Page 13


![Page 13](Book4_Ch19_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

第一个例子
图 11 (a) 展示的平面垂直于x1y 平面，具体解析式如下：

(
)
1
2
1
,
f x x
x
=

 (32)
二元函数 f(x1, x2) 梯度向量如下：

1
2
)
1
0
(
( )
( )
x
f
f
f
x








=
= 











x
x
x

 (33)
如图 11 (b) 所示，发现梯度向量平行于x1轴，方向为x1正方向，向量方向和大小不随位置变
化。沿着梯度方向运动，f(x1, x2) 不断增大。f(x1, x2) 等高线相互平行，梯度向量和函数等高线垂
直。

x1
x2
f(x1, x2) = 0
x1
x2
y = f(x1, x2)
(a)
(b)

图 11. 垂直于x1y 平面，梯度向量朝向x1正方向

构造三元函数 F(x1, x2, y)：

(
)
1
2
1
,
,
F x x
y
x
y
=
−

 (34)
F(x1, x2, y) 梯度向量：

(
)
1
2
1
0
1
,
F
F
F
y
F
x
x
y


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

=
=










−









x

 (35)

</details>



## Page 14


![Page 14](Book4_Ch19_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
( , )
F
y

x
是图 11 (a) 三维平面的法向量。
( , )
F
y

x
向x1x2平面投影得到
( )
f

x ，即：

(
)
1
0
0
1
0
0
( )
,
0
1
0
0
1
0
1
1
0
0
1
f
F
y










=

=
=














−

x
x

 (36)
图 11 (b) 等高线则对应一系列垂直于横轴的直线，它们可以写成：

1
0
x
b
+
=

 (37)

第二个例子
再举个例子，图 12 (a) 对应的二元函数 f(x1, x2) 解析式为：

(
)
1
2
1
,
f x x
x
= −

 (38)
f(x1, x2) 梯度向量如下：

1
2
1
0
( )
( )
( )
f
f
f
x
x









=
= 



−









x
x
x

 (39)
图 12 (b) 告诉我们，f(x1, x2) 梯度向量同样平行于x1轴，方向为x1负方向，向量方向和大小也
不随位置变化。
类似 (34)，请大家自行构造三元函数 F(x1, x2, y)，并计算它的梯度向量
( , )
F
y

x
。并且分析
( , )
F
y

x
和 (39) 的关系。

x1
x2
x1
x2
y = f(x1, x2)
(a)
(b)
f(x1, x2) = 0

图 12. 垂直于x1y 平面，梯度向量朝向x1负方向

第三个例子

</details>



## Page 15


![Page 15](Book4_Ch19_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 13 展示平面解析式 f(x1, x2) 如下：

(
)
1
2
2
,
f x x
x
=

 (40)
f(x1, x2) 梯度向量如下：

1
2
)
0
1
(
( )
( )
x
f
f
f
x








=
= 











x
x
x

 (41)
如图 13 (b) 所示，f(x1, x2) 梯度向量平行于x2轴，方向朝向x2正方向。
也请大家构造其三元函数 F(x1, x2, y)，同时计算它的梯度向量
( , )
F
y

x
。

x1
x2
x1
x2
y = f(x1, x2)
(a)
(b)
 f(x1, x2) > 0
 f(x1, x2) < 0

图 13. 垂直于x2y 平面，梯度向量为x2正方向

第四个例子
最后一个例子，图 14 (a) 平面解析式如下：

(
)
1
2
1
2
,
f x x
x
x
=
+

 (42)
f(x1, x2) 梯度也是一个固定向量，具体如下：

1
2
)
1
(
1
( )
( )
x
f
f
f
x








=
= 











x
x
x

 (43)
如图 14 所示，梯度向量和x1轴正方向夹角为45°，指向右上方。沿着此梯度方向运动，f(x1,
x2) 不断增大。请大家按照上述思路分析图 14 平面。
本节回答了本系列丛书《数学要素》第13 章有关梯度向量的问题。

</details>



## Page 16


![Page 16](Book4_Ch19_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

x1
x2
x1
x2
y = f(x1, x2)
(a)
(b)

图 14. f(x1, x2) = x1 + x2平面和梯度

请读者自行修改Bk4_Ch19_01.py，并绘制图 11 ~ 图 14 几幅图像。

19.5 中垂线：用向量求解析式
两点构成一条线段，中垂线 (perpendicular bisector) 通过线段中点，且垂直该线段。本节介绍
如何利用向量求解中垂线解析式。
本系列丛书《数学要素》第7 章介绍过中垂线，请大家回顾。
如图 15 所示，x 代表中垂线上任意一点，中垂线通过µ1和µ2中点 (µ2 + µ1)/2。
a 为x 和中点 (µ2 + µ1)/2 构成的向量：

(
)
2
1
1
2
−
=
+
a
x
μ
μ

(44)


</details>



## Page 17


![Page 17](Book4_Ch19_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Gradient vector
w = µ2   µ1
Decision boundary
(µ2 + µ1)/2
µ1
µ2
x
a

图 15. µ1 ≠ µ2 时，中垂线位置

(µ2 − µ1) 为中垂线法向量，它垂直a，所以下式成立：

(
)
(
)
T
2
1
2
1
0

=
=
−
−
μ
μ
a
μ
μ
a

(45)
将 (44) 代入 (45)，得到：

(
)
(
)
T
2
1
2
1
0
1
2

−
+

−
=




μ
μ
x
μ
μ

(46)
展开得到中垂线解析式：

(
)
(
) (
)
Norm vector
Consta
1
n
2
t
T
T
2
1
1
2
0
1
2
−
−
−
=
+
μ
μ
x
μ
μ
μ
μ

(47)
注意，(47) 中(
)
T
2
1
−
μ
μ
不能消去。这就是本书第5 章介绍的矩阵乘法不满足消去率，即AB
= AC 或BA = CA，即便A 不是零矩阵O，也不能得到B = C。AB = AC 能得到A(B − C) = O；而
BA = CA 能得到 (B − C)A = O。对于AB = AC，能否进一步消去A，要看A 是否可逆。

举个例子
平面上一条直线为 (1, 2) 和 (3, 4) 两点的中垂线，容易知道这条直线的法向量为：

3
1
2
4
2
2



=
−
=






w

(48)
中垂线通过 (1, 2) 和 (3, 4) 两点的中点 (2, 3)。这样有了法向量和直线上一点，就可以构造如
下等式：

T
1
2
2
2
0
3
2
x
x
−



=



−



(49)
整理得到中垂线的解析式：

1
2
5
0
x
x
+
−
=

(50)

</details>



## Page 18


![Page 18](Book4_Ch19_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

白话说，机器学习中的聚类分析 (cluster analysis) 就是“物以类聚，人以群分”，根据样本的特
征，将其分成若干类。K 均值聚类 (K-means clustering) 是最基本的聚类算法之一。
K 均值聚类的每一簇样本数据用簇质心 (cluster centroid) 来描述。二聚类问题就是把样本数据
分成两类。假设两类样本的簇质心分别为µ1 和 µ2。以欧氏距离为距离度量，距离质心µ1更近的
点，被划分为C1簇；而距离质心µ2更近的点，被划分为C2簇。
将鸢尾花数据的标签去掉，用其第一二特征，即花萼长度、花萼宽度，作为依据，用K 均值
聚类把样本数据分为三类。图 16 中红色 × 代表簇质心，红色线就是决策边界。大家可能已经发
现，每一段决策边界都是两个簇质心连线的中垂线。
本系列《机器学习》一册将展开讲解K 均值聚类。
4.5
5.0
5.5
6.0
6.5
7.0
7.5
8.0
Sepal length, x1 (cm)
4.2
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
1.5

图 16. K 均值算法聚类鸢尾花数据

19.6 用向量计算距离
本节要介绍两个重要距离——点面距离，平行面距离。这两个距离实际上是本书第9 章点线
距离的推广。不同的是，第9 章的直线、平面都过原点，本节的直线、平面、超平面未必过原
点。本节内容对于理解很多机器学习算法特别重要，请大家务必认真对待。建议大家跟着本节思
路一起推导公式。

点面距离

</details>



## Page 19


![Page 19](Book4_Ch19_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 17 所示，直线、平面或超平面上任一点为x，满足下式：

T
0
b
+
=
w x

(51)
下面讲解如何用线性代数工具计算图 17 中超平面外一点q 到 (51) 距离。
整理 (51) 得到：

T
b
= −
w x

(52)
直线、平面或超平面上取任意一点x，q 和x 构造的向量为a：

=
−
a
q
x
(53)

θ
w
q
a
d
x
wTx + b = 0
w
d
a
q
(a)
(b)
x
θ

图 17. 直线外一点到直线距离，和平面外一点到平面距离

向量a 向梯度向量w 方向向量投影，可以得到向量d：

T
T
2
cos
=
=
=
w
w a
w
w a
d
a
a
w
w
a w
w
w

(54)
向量d 模便是超平面外一点q 到超平面的距离d：

abs()
no
)
T
T
m
2
T
r (
2
d =
=

=
=
=
w aw
w a w
w a
w a
d
w
w
w
w

(55)
考虑到wTa 结果为标量，因此 (55) 分子仅用绝对值。
将 (53) 代入 (55)，整理得到：

(
)
T
T
T
d
−
−

−

=
=
=
w
w
w
w
q
x
q
x
w
w
w
w
q
x
(56)
将 (52) 代入 (56) 得到：

</details>



## Page 20


![Page 20](Book4_Ch19_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
T
T
d
b
b
−
+

=
=
+
=
w
w
w
w
w
w
q
x
q
q

(57)
本系列丛书《数学要素》第7 章介绍过，距离可以有“正负”。将 (57) 分子绝对值符号去掉得
到含有正负的距离为：

T
b
d
b
+
+
=

=
w
w
w
q
q
w

(58)
配合前文介绍的内容，d > 0，q 在超平面
T
0
b
+
=
w x
 “上方”；d < 0，q 在超平面
T
0
b
+
=
w x

“下方”；d = 0，q 在超平面
T
0
b
+
=
w x
内。

正交投影点坐标
下面求解点q 在超平面上的正交投影点xq的坐标。

w
q
xq   q
wTx + b = 0
xq

图 18. 直线外一点到直线的正交投影点

如图 18 所示，xq在超平面上，因此下式成立：

T
0
q
b
+
=
w x

(59)
此外，w 平行于xq − q 由此可以构造第二个等式：

q
k
−
=
x
q
w
(60)
k 为任意非零实数。整理上式，xq为：

q
k
=
+
x
w
q
(61)
将 (61) 代入 (59)，得到：

(
)
T
0
k
b
+
+
=
w
w
q

(62)
整理上式得到k

</details>



## Page 21


![Page 21](Book4_Ch19_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
T
T
b
k
+
= −
w q
w w

(63)
将上式代入 (61)，得到正交投影点为xq：

(
)
T
T
q
b
+
=
−
w q
x
q
w
w w

(64)
注意，上式分母为
T
w w 标量，不能消去其中的w。

向量在过原点平面内投影
同样利用上述投影思路，可以计算如图 19 所示的向量q 在平面H (wTx = 0) 的投影：

( )
( )
T
T
proj
proj
H
=
−
=
−
w
w q
q
q
q
q
w
w w

(65)
比较 (64) 和 (65)，可以发现 (65) 就是 (64) 中b = 0 的特殊情况。
( )
projH q 和
( )
projw q 正交。
这也不难理解，平面wTx = 0 通过原点 0，即b = 0。从向量空间角度，span(w) 是一维空间，
span(w) 和H 互为正交补。

Plane H: wTx = 0
w
projw(q)
q
θ
projH(q) = q   projw(q)
0

图 19. 向量q 在平面H 的投影

平行面距离
给定两个相互平行超平面的解析式分别如下：

T
1
T
2
0
0
b
b

+
=

+
=

w x
w x

(66)
如图 20 所示，A 和B 分别位于这两个超平面上，A 点坐标为xA，B 点坐标为xB。构造如下等
式：

</details>



## Page 22


![Page 22](Book4_Ch19_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
T
1
1
T
T
2
2
0

0
A
A
B
B
b
b
b
b


+
=
= −





+
=
= −




w x
w x
w x
w x

(67)
构造向量a 起点为B，终点为A：

A
B
=
−
a
x
x
(68)

w
w
a
(a)
(b)
d
xB
Distance
wTx + b2 = 0
wTx + b1 = 0
Distance
a
d
xA
w
xB
xA

图 20. 利用向量投影计算间隔宽度

根据 (55)，向量a 在向量w 上的投影就是我们要求的两个平行面之间距离：

(
)
(
)
T
T
1
2
2
1
A
B
b
b
b
b
−
−
−−

−
=
=
=
=
w a
w
x
x
w a
w
w
w
w
w

(69)
如果去掉 (69) 分子中的绝对值，我们可以根据距离的正负，判断两个平面的“上下”关系。

相比本书之前内容，本章内容很特殊。本章之前在讲解线性代数工具时，我们利用几何视角
观察数学工具背后的思想。而本章正好相反，本章讲解的是几何知识，采用的是线性代数工具。
有向量的地方，就有几何！
本章内容告诉我们，这句话反过来也正确。有几何的地方，就有向量！
本书讲解的几何知识对于很多机器学习、数据科学算法非常重要。本系列丛书在讲到具体算
法时，会提醒大家其中用到了本章和下两章介绍的对应的几何知识。


</details>



## Page 23


![Page 23](Book4_Ch19_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 19 直线到超平面  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

图 21. 总结本章重要内容的四幅图


</details>
