# Book4_Ch21_曲面和正定性__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch21_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
21
Surfaces and Positive Definiteness
曲面和正定性
代数、微积分、几何、线性代数的结合体

神，几何化一切。
God ever geometrizes.
—— 柏拉图 (Plato)  |  古希腊哲学家  |  424/423 ~ 348/347 BC

◄
matplotlib.pyplot.contour() 绘制等高线线图
◄
matplotlib.pyplot.contourf() 绘制填充等高线图
◄
matplotlib.pyplot.scatter() 绘制散点图
◄
numpy.arange() 在指定区间内返回均匀间隔数组
◄
numpy.array() 创建array 数据类型
◄
numpy.cos() 余弦函数
◄
numpy.linalg.cholesky() Cholesky 分解函数
◄
numpy.linspace() 产生连续均匀间隔数组
◄
numpy.meshgrid() 生成网格化数据
◄
numpy.multiply() 向量或矩阵逐项乘积
◄
numpy.roots() 多项式求根
◄
numpy.sin() 正弦函数
◄
numpy.sqrt() 计算平方根
◄
sympy.abc import x 定义符号变量x
◄
sympy.diff() 求解符号导数和偏导解析式
◄
sympy.Eq() 定义符号等式
◄
sympy.evalf() 将符号解析式中未知量替换为具体数值
◄
sympy.plot_implicit() 绘制隐函数方程
◄
sympy.symbols() 定义符号变量


</details>



## Page 2


![Page 2](Book4_Ch21_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

基础
五个定义
判定
特征值
Cholesky分解
主子式
几何视角
五种二次曲面
正定，开口朝上抛物面
负定，开口朝下抛物面
半正定，山谷面
半负定，山脊面
不定，双曲抛物面
正定性


</details>



## Page 3


![Page 3](Book4_Ch21_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
21.1 正定性
正定性 (positive definiteness) 是优化问题经常出现线性代数概念。本章结合二次曲面
(quadratic surface)，和大家聊一聊正定性及其应用。

五个定义
矩阵正定性分为如下五种情况。
当x ≠ 0 (x 为非零列向量) 时，如果满足：

T
0

x Ax

(1)
矩阵A 为正定矩阵 (positive definite matrix)。
当x ≠ 0 时，

T
0

x Ax

(2)
矩阵A 为半正定矩阵 (positive semi-definite matrix)。
当x ≠ 0 时，

T
0

x Ax

(3)
矩阵A 为负定矩阵 (negative definite matrix)。
当x ≠ 0 时，

T
0

x Ax

(4)
矩阵A 为半负定矩阵 (negative semi-definite matrix)。
矩阵A 不属于以上任何一种情况，A 为不定矩阵 (indefinite matrix)。

判定正定矩阵
判断矩阵是否为正定矩阵，本书主要采用如下两种方法：
◄ 若矩阵为对称矩阵，并且所有特征值为正，则矩阵为正定矩阵；
◄ 若矩阵可以进行Cholesky 分解，则矩阵为正定矩阵。


</details>



## Page 4


![Page 4](Book4_Ch21_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Bk4_Ch21_01.py 介绍如何使用Cholesky 分解判定矩阵是否为正定矩阵。

Cholesky 分解
如果矩阵A 为正定矩阵，对A 进行Cholesky 分解，得到：

T

=
A
R R
(5)
利用 (5)，将xTAx 写成如下形式：

(
)
2
T
T
T
T

=
=
=
x Ax
x
x
R
R
Rx
R
R
x
x

(6)
R 中列向量线性无关，若 x 为非零向量，则Rx ≠ 0，因此xTAx > 0。

特征值分解
对称矩阵A 进行特征值分解得到：

T
=
A
VΛV

(7)
将 (7) 代入xTAx，得到：

T
T
T
T
T
T

=




= 







z
z
x Ax
x VΛV x
V x
Λ V x

(8)
令：

T
=
z
V x
(9)
(8) 可以写成：

T
T
2
2
2
2
1 1
2
2
1

D
D
D
j
j
j
z
z
z
z




=
=
=
+
+
+
= 
x Ax
z Λz

(10)
当上式中特征值均为正数，除非z1、z2 … zD均为0 (即z 为零向量)，否则上式大于0。
若A 的特征值均为负值，则矩阵A 为负定矩阵。若矩阵A 特征值为正值或0，A 为半正定矩
阵。若矩阵特征值为负值或0，则矩阵A 为半负定矩阵。

格拉姆矩阵

</details>



## Page 5


![Page 5](Book4_Ch21_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
给定数据矩阵X，它的格拉姆矩阵为G = XTX。格拉姆矩阵至少都是半正定矩阵。
将xTGx 写成如下形式：

2
T
T
T

0
=
=

x Gx
x
Xx
X Xx

(11)
特别地，当X 满秩时，x 为非零向量，则Xx ≠ 0，因此xTGx > 0。也就是说，当X 满秩，格
拉姆矩阵G = XTX 为正定矩阵。
这一节介绍了正定性相关性质，但是想要直观理解这个概念，还需要借助几何视角。

21.2 几何视角看正定性
给定如下2 × 2 对称矩阵A：

a
b
b
c


= 



A

(12)
构造如下二元函数 y = f(x1, x2)：

(
)


1
T
2
2
1
2
1
2
1
1
2
2
2
,
=
2
x
a
b
y
f x x
x
x
ax
bx x
cx
x
b
c




=
=
=
+
+







x Ax

(13)
在三维正交空间中，当矩阵A2×2正定性不同时，y = f(x1, x2) 对应曲面展现出不同的形状：
◄ 当A2×2为正定矩阵时，y = f(x1, x2) 为开口向上抛物面；
◄ 当A2×2为半正定矩阵时，y = f(x1, x2) 为山谷面；
◄ 当A2×2为负定矩阵时，y = f(x1, x2) 为开口向下抛物面；
◄ 当A2×2为半负定矩阵时，y = f(x1, x2) 为山脊面；
◄ 当A2×2不定时，y = f(x1, x2) 为马鞍面，也叫做双曲抛物面。
表 1 总结了矩阵A 不同正定性条件下对应的曲面形状。本章以下六节就按表中形状顺序展
开。
表 1. 正定性的几何意义
AD×D
特征值
形状
AD×D为正定矩阵
xTAx > 0, x ≠ 0
D 个特征值均为正值


</details>



## Page 6


![Page 6](Book4_Ch21_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
AD×D为半正定矩阵，秩为r
xTAx ≥ 0, x ≠ 0
r 个正特征值，D – r 个特征值为0

AD×D为负定矩阵
xTAx < 0
D 个特征值均为负值

AD×D为半负定矩阵，秩为r
xTAx ≤ 0
r 个负特征值，D – r 个特征值为0

AD×D为不定矩阵
特征值符号正负不定

21.3 开口朝上抛物面：正定

正圆
先来看一个单位矩阵的例子。若矩阵A 为2 × 2 单位矩阵：

1
0
0
1


= 



A

(14)
单位矩阵显然是正定矩阵。构造如下二元函数 y = f(x1, x2)：

(
)


1
T
2
2
1
2
1
2
1
2
2
1
0
,
=
0
1
x
y
f x x
x
x
x
x
x




=
=
=
+







x Ax

(15)
观察上式，容易发现只有当x1 = 0 且x2 = 0 时，即x = 0，y = f(x1, x2) = 0。
容易求得A 特征值分别为λ1 = 1 和λ2 = 1，对应特征向量分别为：

1
2
1
0
,
0
1


=
=




v
v

(16)
计算矩阵A 的秩，rank(A) = 2。

</details>



## Page 7


![Page 7](Book4_Ch21_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 1 (a) 所示为y = f(x1, x2) 曲面。在该曲面边缘A、B 和C 放置小球，小球都会朝着曲面最低
点滚动。

A
C
B
(a)
(b)

图 1. 正定矩阵曲面和梯度下降，正圆抛物面，箭头指向下山方向

(15) 的梯度向量为：

( )
2
1
2
2
x
f
x



= 



x

(17)
而 (15) 的梯度下降向量就是上式中梯度向量反向：

( )
1
2
2
2
x
f
x
−

−


−
= 

x

(18)
图 1 (b) 展示f(x1, x2) 平面等高线为正圆。图 1 (b) 还给出不同位置的梯度下降向量，即指向下
山方向，梯度向量的反方向。在本章中，除了最后一节外，平面等高线中的向量场都是梯度下降
向量。
如图 1 (b) 所示，梯度下降向量均指向最小值点。此外，梯度下降向量方向垂直所在等高线。
梯度下降向量的长度代表坡度的陡峭程度。向量长度越大，坡度越陡，该方向上函数值变化率越
大。当梯度下降向量的长度为0 时，对应驻点。
梯度下降向量为零向量0 的点，就是y = f(x1, x2) 两个偏导均为0 的点。本系列丛书《数学要
素》介绍过，(0, 0) 这个点被称作驻点。通过图 1，很容易判断 (0, 0) 就是二元函数最小值点。
再次强调，图 1 给出的是梯度下降向量 (下山方向)，方向和梯度向量 (上山方向) 正好相
反。沿着梯度下降向量方向移动，函数值减小；沿着梯度向量方向移动，函数值增大。

正椭圆

</details>



## Page 8


![Page 8](Book4_Ch21_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
再看一个2 × 2 正定矩阵例子。矩阵A 具体值如下：

1
0
0
2


= 



A

(19)
同样，构造二元函数 y = f(x1, x2)，具体如下：

(
)


1
T
2
2
1
2
1
2
1
2
2
1
0
,
=
2
0
2
x
y
f x x
x
x
x
x
x




=
=
=
+







x Ax

(20)
同样，只有x1 = 0 且x2 = 0 时，y = f(x1, x2) = 0。图 2 所示为 (20) 对应开口向上正椭圆抛物面，
函数等高线为一系列正椭圆。

(a)
(b)

图 2. 正定矩阵曲面和梯度下降，正椭圆抛物面，箭头指向下山方向
容易求得A 特征值分别为λ1 = 1 和λ2 = 2，对应特征向量分别为：

1
2
1
0
,
0
1


=
=




v
v

(21)
(15) 的梯度向量为：

( )
2
2
1
1
2
4
f
x
x
f
x
f
x











=
= 









x

(22)
梯度向量为0 的点 (0, 0) 是 (20) 函数的最小值点。

旋转椭圆

</details>



## Page 9


![Page 9](Book4_Ch21_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本节前两个例子对应的曲面的等高线分别是正圆和正椭圆，下面再看一个旋转椭圆情况。A
矩阵具体如下：

1.5
0.5
0.5
1.5


= 



A

(23)
构造函数 y = f(x1, x2)：

(
)


1
T
2
2
1
2
1
2
1
1
2
2
2
1.5
0.5
,
=
1.5
1.5
0.5
1.5
x
y
f x x
x
x
x
x x
x
x




=
=
=
+
+







x Ax

(24)
同样，只有当x1 = 0 且x2 = 0 时，y = f(x1, x2) = 0。
经过计算得到A 特征值也是λ1 = 1 和λ2 = 2；这两个特征值对应特征向量分别为：

1
2
2
2
2
2
,
2
2
2
2




−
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
v
v

(25)
(24) 梯度向量为：

( )
2
1
2
1
2
1
3
3x
f
x
x
x
f
x
x
f











=
= 








+

+
x

(26)
y = f(x1, x2) 曲面对应图像如图 3。图 2 和图 3 两个椭圆唯一的差别就是旋转角度。根据前文所
学，我们知道这两组椭圆的半长轴和半短轴的比例关系为
2
1

，即
2 1。
(a)
(b)

图 3. 正定矩阵曲面和梯度下降，开口向上旋转椭圆抛物面，箭头指向下山方向


</details>



## Page 10


![Page 10](Book4_Ch21_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Bk4_Ch21_02.py 绘制图 1、图 2、图 3，此外请大家修改代码并绘制本章其他图像。

21.4 山谷面：半正定
下面来聊一聊半正定矩阵情况。举个例子，矩阵A 取值如下：

1
0
0
0


= 



A

(27)
容易判定rank(A) = 1。构造如下二元函数 y = f(x1, x2)：

(
)


1
T
2
1
2
1
2
1
2
1
0
,
=
0
0
x
y
f x x
x
x
x
x




=
=
=







x Ax

(28)
x1 = 0 时，不管x2取任何值，上式为0。
图 4 展示y = f(x1, x2) 对应曲面。观察该图容易发现，除了纵轴以外任意点处放置一个小球，
小球都会滚动到谷底。
(28) 梯度向量为：

( )
2
1
1
2
0
f
x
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





=
= 









x

(29)
谷底位置对应一条直线，这条直线上每一点处梯度向量均为0，它们都是函数y = f(x1, x2) 极
小值。
x1 = 0
B
A
(a)
(b)


</details>



## Page 11


![Page 11](Book4_Ch21_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 4. 半正定矩阵对应曲面，箭头指向下山方向

旋转山谷面
下式中矩阵A 也是半正定矩阵：

0.5
0.5
0.5
0.5
−


= 

−


A

(30)
构造函数 y = f(x1, x2)：

(
)


1
T
2
2
1
2
1
2
1
1
2
2
2
0.5
0.5
,
=
0.5
0.5
0.5
0.5
x
y
f x x
x
x
x
x x
x
x
−




=
=
=
−
+




−



x Ax

(31)
(31) 配方得到：

(
)
(
)
2
2
2
1
2
1
1
2
2
1
2
1
,
0.5
0.5
2
f x x
x
x x
x
x
x
=
−
+
=
−

(32)
容易发现，任何满足 x1 = x2的点，都会使得y = f(x1, x2) 为0。
(31) 中矩阵A 特征值为λ1 = 0 和λ2 = 1，对应特征向量如下：

1
2
2
2
2
2
,
2
2
2
2




−
−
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
−








v
v

(33)
图 5 展示 (31) 对应的旋转山谷面。同样，小球沿图 5 中v1 (特征值为0 对应特征向量) 方向运
动，函数值没有任何变化。这条直线上的点都是 (32) 二元函数极小值点。
(32) 梯度向量为：

( )
1
2
2
2
1
1
f
x
x
f
x
x
f
x
x












−
+
=
= −








x

(34)
观察图 5 (b)，容易发现梯度下降向量长度各有不同，但是它们相互平行，且都垂直于等高
线，指向函数减小方向，即下山方向。

</details>



## Page 12


![Page 12](Book4_Ch21_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(a)
(b)

图 5. 旋转山谷面，箭头指向下山方向

21.5 开口朝下抛物面：负定
最简单的负定矩阵是单位矩阵取负，即−I。−I 的特征值都为−1。
下面也用2 × 2 矩阵讨论负定。如下A 为负定矩阵：

1
0
0
2
−


= 

−


A

(35)
构造如下二元函数 y = f(x1, x2)：

(
)


1
T
2
2
1
2
1
2
1
2
2
1
0
,
=
2
0
2
x
y
f x x
x
x
x
x
x
−




=
=
= −
−




−



x Ax

(36)
观察上式，容易发现只有当x1 = 0 且x2 = 0 时，y = f(x1, x2) = 0。
很容易求得A 特征值分别为λ1 = −2 和λ2 = −1，对应特征向量分别为：

1
2
0
1
,
1
0


=
=




v
v

(37)
图 6 展示负定矩阵对应曲面，容易发现y = f(x1, x2) 对应曲面为凹面。在曲面最大值处放置一
个小球，小球处于不稳定平衡状态。受到轻微扰动后，小球沿着任意方向运动，都会下落。
(36) 中y = f(x1, x2) 梯度向量为：

( )
1
2
1
2
2
4
x
x
f
x
x
f
f











=
= 








−
−

x

(38)

</details>



## Page 13


![Page 13](Book4_Ch21_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
如图 6 所示，梯度下降向量指向均背离最大值点。

(a)
(b)

图 6. 负定矩阵对应曲面，箭头指向下山方向

21.6 山脊面：半负定
下面看一个半负定矩阵例子，矩阵A 取值如下：

0
0
0
1


= 

−


A

(39)
构造 y = f(x1, x2)：

(
)


1
T
2
1
2
1
2
2
2
0
0
,
=
0
1
x
y
f x x
x
x
x
x




=
=
= −




−



x Ax

(40)
x2 = 0，x1为任意值，上式为0。矩阵A 的秩为1，rank(A) = 1。


</details>



## Page 14


![Page 14](Book4_Ch21_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(a)
(b)

图 7. 半负定矩阵对应山脊面，箭头指向下山方向

图 7 展示半负定矩阵对应山脊面，发现曲面有无数个极大值。在任意极大值 (山脊) 处放置一
个小球，受到扰动后，小球会沿着曲面滚下。然而，沿着山脊方向运动，函数值没有任何变化。
(40) 梯度向量为：

( )
2
2
1
0
2x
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





=
= 









−
x

(41)
图 7 (b) 中梯度下降方向平行于纵轴，指向函数值减小方向。

21.7 双曲抛物面：不定
本节最后聊一下不定矩阵情况。举个例子，A 为：

1
0
0
1


= 

−


A

(42)
构造函数 y = f(x1, x2)：

(
)


1
T
2
2
1
2
1
2
1
2
2
1
0
,
=
0
1
x
y
f x x
x
x
x
x
x




=
=
=
−




−



x Ax

(43)
求得矩阵A 对应特征值为λ1 = −1 和λ2 = 1，对应特征向量如下：

1
2
0
1
,
1
0


=
=




v
v

(44)

</details>



## Page 15


![Page 15](Book4_Ch21_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 8 展示y = f(x1, x2) 对应曲面。

A
B
(a)
(b)
C

图 8. 不定矩阵对应曲面，马鞍面，箭头指向下山方向

当y ≠ 0，曲面对应等高线为双曲线。当y = 0，曲面对应等高线是两条在x1x2平面内直线 (图
8 (a) 中黑色直线)，它们是双曲线渐近线。
图 8 告诉我们，曲面边缘不同位置放置小球会有完全不同运动方向。A 点处松手小球会向向着
中心方向滚动，B 点处小球会朝远离中心方向滚动。
y = f(x1, x2) 梯度向量为：

( )
1
1
2
2
2
2
x
x
x
f
x
f
f











=
= 









−
x

(45)
图 8 所示马鞍面中心C 既不是极小值点，也不是极大值点；图 8 中马鞍面中心点被称作为鞍点
(saddle point)。另外，沿着图 8 中黑色轨道运动，小球高度没有任何变化。

旋转双曲抛物面
图 8 中马鞍面顺时针旋转45°得到图 9 曲面。图 9 曲面对应矩阵A 如下：

0
1
1
0
−


= 

−


A

(46)


</details>



## Page 16


![Page 16](Book4_Ch21_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(a)
(b)

图 9. 不定矩阵对应曲面，旋转马鞍面，箭头指向下山方向

构造如下二元函数 y = f(x1, x2)：

(
)


1
T
1
2
1
2
1
2
2
0
1
,
=
2
1
0
x
y
f x x
x
x
x x
x
−




=
=
= −




−



x Ax

(47)
在y = f(x1, x2) 为非零定值时，上式相当于反比例函数。
(47) 的梯度向量为：

( )
1
2
1
2
2
2
x
x
x
f
x
f
f











=
= 








−
−

x

(48)
请大家自行分析图 8 两幅图。

在Bk4_Ch21_02.py 基础上，我们用Streamlit 和Plotly 制作了一个App，可以调节参数
a、b、c 观察图像变化。App 还显示矩阵的特征值分解结果。请参考Streamlit_Bk4_Ch21_02.py。

21.8 多极值曲面：局部正定性

判定二元函数极值点

</details>



## Page 17


![Page 17](Book4_Ch21_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本系列丛书在《数学要素》一册介绍过如何判定二元函数y = f(x1, x2) 的极值。对于y = f(x1,
x2)，一阶偏导数 fx1(x1, x2) = 0 和 fx2(x1, x2) = 0 同时成立的点 (x1, x2) 为二元函数 f(x1, x2) 的驻点。如
图 10 所示，驻点可以是极大值、极小值或鞍点。

(a)
(b)
(c)
(d)
(e)

图 10. 二元函数驻点的三种情况

当时，我们聊过为了进一步判定驻点到底是极大值、极小值或是鞍点，需要知道二元函数
f(x1, x2) 二阶偏导。如果f(x1, x2) 在 (a, b) 邻域内连续，且f(x1, x2) 二阶偏导连续。令，

1 1
1 2
2 2
,
,
x x
x x
x x
A
f
B
C
f
f
=
=
=

(49)
f(a, b) 是否为极值点可以通过如下条件判断：
a) AC – B2 > 0 存在极值，且当A < 0 有极大值，A > 0 时有极小值；
b) AC – B2 < 0 没有极值；
c) AC – B2 = 0，可能有极值，也可能没有极值，需要进一步讨论。
当时我们留了一个问题，AC – B2这个表达值的含义到底是什么？本节就来回答这个问题。
(13) 中函数的黑塞矩阵 (Hessian matrix) 为：

(
)
2
T
T
2
2 a
b
b
c



=
=
=





x Ax
H
A
x x

(50)
注意上式中A 为对称矩阵。
A 的行列式值为：

2
ac
b
=
−
A

(51)
相信大家已经在上式中看到和AC – B2一样的形式。

</details>



## Page 18


![Page 18](Book4_Ch21_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
对于二元函数，A 的形状为2 × 2。A 为正定或负定时，A 的两个特征值同号，因此A 的行列
式值都大于0。而a 的正负则决定了开口方向，也就是决定了A 是正定还是负定，因此决定了极
大值或极小值。
再进一步，a 实际上是A 的一阶主子式，即矩阵A 的第一行、第一列元素构成矩阵的行列式
值。这实际上引出了判断正定的第三个方法——A 正定的充分必要条件为A 的顺序主子式全大于
零。

举个例子
继续采用《数学要素》一书中反复出现的多极值曲面的例子。
图 11 为曲面平面等高线。图中，深绿色线代表fx1(x1, x2) = 0，深蓝色线代表fx2(x1, x2) = 0。两
个颜色线交点标记为 ×。也就是说，图中 × 对应的位置为梯度向量为0。
观察图中等高线不难发现，I、II、III 点为极大值点，其中I 为最大值点。IV、V、VI 为极小
值点，其中IV 为最小值点。VII、VIII、IX 是鞍点。

 2
0
2
x1
 2
0
2
x2
fx2(x1, x2) = 0
fx1(x1, x2) = 0
IV
I
II
III
V
VI
VII
VIII
IX

图 11. fx1(x1, x2) = 0 和fx2(x1, x2) = 0 同时投影在f(x1, x2) 曲面填充等高线，来自本系列丛书《数学要素》

图 12 给出的是二元函数的梯度向量图 (和梯度下降向量方向相反)。极大值点处，梯度向量 (上
山方向) 汇聚；极小值点处，梯度向量发散。这一点很好理解，在极大值点附近，朝着极大值走
就是上山；相反，在极小值点附近，背离极小值走则对应上山，朝着极小值走则是下山。
而鞍点处，有些梯度向量指向鞍点，有些梯度向量背离鞍点。也就是说，鞍点处，既可以下
山，也可以上山。

</details>



## Page 19


![Page 19](Book4_Ch21_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
 2
0
2
x1
 2
0
2
x2

图 12. f(x1, x2) 梯度向量图，箭头指向上山方向，即梯度向量方向
图 13 所示为二次函数黑塞矩阵行列式值对应的等高线图，阴影圈出来的六个点对应行列式值
为正，因此它们是要考察的极值点。图 13 中虚线为行列式值为0 对应位置。
 2
0
2
x1
 2
0
2
x2
IV
I
II
III
V
VI
VII
VIII
IX

图 13. 黑塞矩阵行列式值

根据图 14 所示一阶主子式对应等高线。通过一阶主子式值的正负，即
1 1
x x
f
正负，可以进一步
判定极值点为极大值或极小值点，最终得出的结论和图 11 一致。


</details>



## Page 20


![Page 20](Book4_Ch21_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
 2
0
2
x1
 2
0
2
x2
IV
I
II
III
V
VI

图 14. 一阶主子式正负

更一般情况
对于多元函数f(x)，利用本书第17 章介绍的二次逼近f(x) 可以写成：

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
2
2
T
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
)
(
)
1
(
2
1
(
)
2
1
2
P
P
P
P
P
P
P
P
P
P
P
f
f
f
f
f
f
f
f
f

+ 
−
−
−
=
+ 
+

+



+


=
+ 
x
x
x
x
x H x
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

(52)
其中xP为展开点。
假设xP处存在梯度向量，且梯度向量为0。
当 x → xP时，
T
(
)
P
f


x
x  → 0。但是如果在xP点处黑塞矩阵H 为正定，
T
1
2 

x H x 为正。
这意味着：

T
T
0
1
2
(
)
(
)
(
)
P
P
P
f
f
f
→
+
+


+ 
x
x
x H
x
x
x

(53)
这种情况称xP局部正定，对应xP为极小值点。这个判断也适用于半正定情况，不过要将上
式的 > 改为 ≥。
同理，如果在xP点处黑塞矩阵H 为负定，
T
1
2 

x H x 为负，因此：

</details>



## Page 21


![Page 21](Book4_Ch21_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 21 曲面和正定性  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
T
0
( )
(
)
(
)
(
)
1
2
P
P
P
f
f
f
f
→
−
+
=



+ 
x
x
x
x
x H x
x

(54)
我们称xP局部负定，对应xP为极大值点。如上判断也适用于半负定情况，同样将上式的 <
改为 ≤。

我们用Streamlit 和Plotly 制作了一个App 可视化本节多极值曲面。这个App 采用三种可视化
方案：1) 3D 曲面；2) 平面等高线 + 箭头图；3) 平面等高线 + 水流图。水流图相当于将梯度向量
连起来，形似水流。注意，水流图中，水流汇聚点为极大值。大家思考应该如何修改代码，让水
流汇聚点为极小值点。请参考Streamlit_Bk4_Ch21_03.py。

本章把曲面、梯度向量、正定性、极值这几个重要的概念有机的联系起来。本章给出的各种
例子告诉我们几何视角是学习线性代数的捷径。
请大家再次回顾图 15 给出的五种情况，并且将正定性、极值 (最值) 对号入座。相信大家学完
本章之后，会觉得正定性变得极容易理解。

图 15. 总结本章重要内容的五幅图

</details>
