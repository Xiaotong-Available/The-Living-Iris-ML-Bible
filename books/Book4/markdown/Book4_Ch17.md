# Book4_Ch17_多元函数微分__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch17_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
17
Derivatives of Multivariable Functions
多元函数微分
将偏微分延伸到高维和任意方向

数学的终极目标是人类精神的荣誉。
The object of mathematics is the honor of the human spirit.
—— 卡尔·雅可比 (Carl Jacobi)  |  普鲁士数学家  |  1804 ~ 1851

◄
numpy.meshgrid() 获得网格数据
◄
numpy.multiply() 向量或矩阵逐项乘积
◄
numpy.roots() 多项式求根
◄
numpy.sqrt() 平方根
◄
sympy.abc import x 定义符号变量x
◄
sympy.diff() 求解符号导数和偏导解析式
◄
sympy.Eq() 定义符号等式
◄
sympy.evalf() 将符号解析式中未知量替换为具体数值
◄
sympy.plot_implicit()绘制隐函数方程
◄
sympy.symbols() 定义符号变量


</details>



## Page 2


![Page 2](Book4_Ch17_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

多元偏导
梯度向量
黑塞矩阵
法向量
定义
几何视角
和梯度向量关系
方向导数
定义
几何视角
不同微分方向
多元泰勒展开
一次逼近
二次逼近
多元函数微分


</details>



## Page 3


![Page 3](Book4_Ch17_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
17.1 偏导：特定方向的变化率

回顾偏导
本系列丛书《数学要素》第16 章讲过偏导数 (partial derivative) 内容。
一个多变量的函数的偏导数是函数关于其中一个变量的导数，而保持其他变量恒定。白话
说，偏导数关注曲面某个特定方向上的变化率。换个角度，一元函数导数这个工具改造成偏导数
后，可以用在多元函数上。
下面以二元函数为例回顾偏导数定义。设f(x1, x2) 是定义在平面
2 上的二元函数，f(x1, x2) 在
点 (a, b) 的某一邻域内有定义。
图 1 (a) 网格面为 f(x1, x2) 函数曲面，平行x1y 平面在x2 = b 切一刀得到浅蓝色剖面，偏导
(
)
1
,
xf
a b 就是浅蓝色剖面在 (a, b) 一点的切线斜率。
同理，如图 1 (b) 所示，平行x2y 平面在x1 = a 切一刀，偏导
(
)
2
,
xf
a b 就是浅蓝色剖面在 (a, b)
一点的切线斜率。
x1
x2
y = f(x1, x2)
x1
x2
(a, b)
(a, b)
x2 = b
x1 = a
f(x1, x2 = b)
f(x1 = a, x2)
(a)
(b)
y = f(x1, x2)

图 1. f(x1, x2) 偏导定义，图片来自《数学要素》

向量形式
为了方便表达和运算，我们可以把上述二元函数在x1和x2方向上的偏导写成列向量形式：

( )
( )
( )
1
2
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



= 










x
x
x
x

(1)
其中，x 为列向量，x = [x1, x2]T。

</details>



## Page 4


![Page 4](Book4_Ch17_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

一次函数
给定如下多元一次函数f(x)：

( )
T
T
f
b
b
=
+
=
+
x
w x
x w

(2)
其中，x 和w 均为列向量：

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

(3)
(2) 展开得到大家熟悉的一次函数形式：

( )
1
1
2
2
D
D
f
w x
w x
w x
b
=
+
+
+
x

(4)
从空间角度来看，当b = 0 时，上式代表的超平面通过原点，可以看做是向量空间；当b ≠ 0
时，超平面不过原点，上式可以视作仿射空间。
(2) 多元一次函数f(x) 对x 求一阶导，并写成列向量形式：

( )
( )
( )
( )
1
1
2
2
D
D
f
x
w
f
w
f
x
w
f
x



















=
=
=






















x
x
x
w
x
x

(5)
本章后文会给上式一个新的名字——梯度向量 (gradient vector)。另外，请大家注意以下等价
关系：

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
,







=
=
=
=
=





w x
x w
w x
w x
x w
w
x
x
x
x
x

(6)

二次函数
给定如下二次函数：

( )
T
2
2
2
1
2
D
f
x
x
x
=
=
+
+
x
x x

(7)
从几何角度来看，上式是多元空间的正圆抛物面。特别地，f(x) = xTx = c (c > 0) 时，上式代
表D 维正球体。

</details>



## Page 5


![Page 5](Book4_Ch17_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(7) 对向量x 求一阶导：

( )
( )
( )
( )
1
1
2
2
2
2
2
2
D
D
f
x
x
f
x
f
x
x
f
x



















=
=
=






















x
x
x
x
x
x

(8)
要是类比的话，f(x) = xTx 相当于f(x) = x2。而上式相当于f(x) 的一阶导数f'(x) = 2x。
(8) 等价于：

(
)
(
)
(
)
2
T
2
,
2





=
=
=
=




x
x x
x x
x x
x
x
x
x
x

(9)

形如xTQx 函数
给定：

( )
T
f
=
x
x Qx
(10)
(10) 对x 求一阶导：

(
)
(
)
T
T

=
+

x Qx
Q
Q
x
x

(11)
注意，Q 为常数方阵。
如果Q 为对称矩阵，(10) 对x 一阶导数可以写成：

(
)
T
2

=

x Qx
Qx
x

(12)
假设Q 为对称矩阵，给定如下二次函数：

( )
T
T
1
2
f
b
=
+
+
x
x Qx
w x

(13)
(13) 对x 求一阶导：

( )
f
=
+

x
Qx
w
x

(14)
举个形似 (13) 的例子：

</details>



## Page 6


![Page 6](Book4_Ch17_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
T
T 1
2
4
1
6
2
3
5
2
f



=
+
+






w
Q
x
x
x
x

(15)
(15) 向量x 求一阶导：

( )
1
2
4
2
3
5
f



=
+







x
x
x

(16)
如下形式函数对向量x 求一阶导：

(
)
(
)
(
)
(
)
T
2

−
−
=
−

x
c
Q x
c
Q x
c
x

(17)
其中，Q 为对称矩阵。

二阶偏导：黑塞矩阵
黑塞矩阵 (Hessian matrix) 是一个多元函数的二阶偏导数构成的方阵，黑塞矩阵描述了函数的
局部曲率。黑塞矩阵由德国数学家奥托·黑塞 (Otto Hesse) 引入并以其名字命名。
假设有一实值函数f(x)，如果它的所有二阶偏导数都存在、并在定义域内连续，那么f(x) 的
黑塞矩阵H 为：

2
2
2
2
1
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
2
2
T
2
2
1
2
2
( )
D
D
D
D
D
f
f
f
x
x x
x x
f
f
f
x x
x
x
f
x
f
f
f
f
x
x
x
x
x






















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












=


H
x x
x

(18)
注意，
1
2
2
1
2
2
1
x
x
f
f
x x
x
x
→





=







代表先对x1、后对x2二阶混合偏导。
(10) 中给定二次函数对向量x 求二阶导，获得黑塞矩阵：

(
)
2
T
T
T

=
+

=
x Qx
Q
Q
x x
H

(19)
如果Q 为对称，(19) 中黑塞矩阵为：

(
)
2
T
T
2

=

=

x Qx
Q
x x
H

(20)

</details>



## Page 7


![Page 7](Book4_Ch17_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
以 (15) 为例，这个二元函数的黑塞矩阵为：

1
2
2
1
2
2
2
1
1
2
2
2
2
2
1
2
2
T
1
2
2
3
x
x
x
x
f
f
f
x
x x
f
f
x x
x
→
→











=








=
=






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
H
x x

(21)
本书后续会在优化问题中用到黑塞矩阵判断极值点。本节的内容可能会显得单调。本章后续
将依托几何视角帮助大家理解本节内容。

17.2 梯度向量：上山方向
我们给上节讨论的一阶导数新名字——梯度向量 (gradient vector)。函数f(x) 的梯度向量定义
如下：

( )
( )
2
1
grad
D
f
x
f
x
f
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
= 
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



x
x

(22)
梯度向量可以使用grad() 作为运算符，也常使用倒三角微分算子，也叫Nabla 算子
(Nabla symbol)。

几何视角
从几何视角来看梯度向量，如图 2 所示，在坡面P 点处放置一个小球，轻轻松开手一瞬间，
小球沿着坡面最陡峭方向 (绿色箭头) 滚下。瞬间滚动方向在平面上的投影方向便是梯度下降方向
(direction of gradient descent)，也称“下山”方向。
数学中，下山方向的反方向即梯度向量方向，也称作“上山”方向。
P


</details>



## Page 8


![Page 8](Book4_Ch17_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 2. 梯度方向原理

二元函数
以二元函数为例，f(x1, x2) 某一点P 处梯度向量为：

1
2
( )
(
)
grad
(
)
( )
P
P
P
x
f
f
x
f
f









=
= 






x
x
x
x
x

(23)
P 处于不同点时，可以得到梯度向量场 (gradient vector field)。图 3 所示为某个函数梯度向量的
分布。大家容易发现，梯度向量垂直所在位置等高线。某点梯度向量长度越长，即向量模越大，
这说明该处越陡峭。相反，如果梯度向量模越小，这说明该点越平坦。特殊情况是，梯度向量为
0 向量时，这一点便是驻点，该点切平面平行于水平面。
白话讲，把图 3 看成一幅地图的话，某点梯度向量指向的方向就是该点最陡峭的上山方向。
梯度向量的垂直方向就是该点等高线切线。沿着等高线规划的路径运动，高度不变。

图 3. 梯度向量场
下面我们来看三个例子。

第一个例子：一次函数
给定二元一次f(x1, x2) 函数如下：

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

(24)

</details>



## Page 9


![Page 9](Book4_Ch17_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
如图 4 (a) 所示，这个函数在三维空间的形状是个平面。这个平面通过原点，可以视作向量空
间。
(24) 函数f(x) 的梯度向量为：

( )
2
1
1
1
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




=
= 









x

(25)
观察上式，容易发现二元一次函数的梯度向量的方向和大小不随位置改变，具体如图 4 (b) 所
示。不存在任何约束条件的话，这个平面不存在任何极值点。沿着梯度向量方向运动，函数值增
大，即上山。
本书第19 章会专门讲解直线、平面和超平面。

x1
x2
f(x1, x2)
x1
x2
(a)
(b)

图 4. 平面的梯度向量场

第二个例子：二次函数
f(x1, x2) 为二元二次函数，具体如下：

(
)
2
2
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

(26)
图 5 (a) 告诉我们这个二元二次函数图像是个开口朝上的正圆抛物面，曲面显然存在最小值
点，位于 (0, 0)。
(26) 函数f(x) 的梯度向量定义如下：

</details>



## Page 10


![Page 10](Book4_Ch17_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
2
2
1
1
2
2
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










x

(27)
观察图 5 (b)，容易发现越靠近 (0, 0)，也就是最小值点附近，曲面梯度向量的模越小。在 (0, 0)
处，梯度向量为0。也就是说，该点处 f(x1, x2) 对x1和x2偏导数都为0。显然0 是函数的最小值
点。图 5 (b) 中不同点处梯度向量均垂直于等高线，指向背离最小值点，即上山方向。离0 越远，
梯度向量模越大，曲面坡度越陡峭。
如果我们现在处于曲面上某一点，沿着下山方向一步步行走，最终我们会到达最小值点
处。这个思路就是基于梯度的优化方法。当然，我们需要制定一个下山的策略。比如，下山的步
伐怎么确定？路径怎么规划？怎么判定是否到达极值点？不同的基于梯度的优化方法在具体下山
策略上有差别。这些内容，我们会在本系列丛书后续分册中讨论。

x1
x2
f(x1, x2)
x1
x2
(a)
(b)

图 5. 正圆抛物面的向量场

第三个例子：复合函数
给定f(x1, x2) 函数如下：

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
1
2
,
exp
f x x
x
x
x
=
−
+

(28)
图 6 (a) 所示为函数曲面，它存在一个最大值点和一个最小值点。
函数f(x) 的梯度向量定义如下：

</details>



## Page 11


![Page 11](Book4_Ch17_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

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
2
2
2
2
2
2
1
1
2
1
2
1
2
2
1
2
1
2
2
exp
exp
2
exp
f
x
x
x
x
x
x
f
f
x x
x
x
x







−
−
+
+
−
+






=
=



−
−
+







x

(29)
图 6 (b) 中，最大值点附近，梯度向量均指向最大值点。最小值点附近，梯度向量均背离最小
值点。
在最大值和最小值点处，梯度向量都是0 向量。

x1
x2
f(x1, x2)
x1
x2
(a)
(b)

图 6.
(
)
(
)
2
2
1
1
2
exp
x
x
x
−
+
的梯度向量场

请大家修改Bk4_Ch17_01.py 并绘制图 4、图 5、图 6。

在Bk4_Ch17_01.py 基础上，我们用Streamlit 和Plotly 制作了一个App，用来交互可视化图 6
两幅图像。请大家参考Streamlit_Bk4_Ch17_01.py。

17.3 法向量：垂直于切平面
对于y = f(x) 函数，我们可以把它看做是等式 f(x) – y = 0。定义F(x, y) 如下：

</details>



## Page 12


![Page 12](Book4_Ch17_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
( )
,
F
y
f
y
=
−
x
x

(30)
函数F(x, y) 梯度向量为：

(
)
( )
,
1
f
F
y




= 

−


x
x

(31)
这个梯度向量就是f(x) 点x 处曲面的法向量n：

( )
1
f



= 

−


x
n

(32)
如图 7 所示，以二元函数f(x)为例，n 向水平面投影得到梯度向量
( )
f

x 。

( )
f

x
f(x)
( )
1
f


= 

−


x
n

图 7. n 向水平面投影得到梯度向量

图 8 左图所示为某个二元函数f(x) 曲面上不同点处的法向量，这些法向量向x1x2平面投影便得
到f(x) 的梯度向量，具体如图 8 右图所示。这个视角非常重要，本书第21 章还会继续用到。


</details>



## Page 13


![Page 13](Book4_Ch17_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

图 8. 曲面法向量场投影得到梯度向量场

图 9 给出的是 (28) 中函数在不同点处的法向量，这些向量朝水平面投影便得到图 6 (b)。曲面
越陡峭，法向量在水平面投影的分量越多。举个极端例子，曲面某点处切面垂直于水平面，即坡
度为90 度，它的法线则平行于水平面。特别地，在极值点处，曲面的法向量垂直于水平面，因此
在水平面的投影为零向量0。觉得图 9 不容易看的话，请大家参考图 10。

x1
x2
f(x1, x2)

图 9.
(
)
(
)
2
2
1
1
2
exp
x
x
x
−
+
的法向量场


</details>



## Page 14


![Page 14](Book4_Ch17_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

图 10. 曲线法向量在水平面上投影

Bk4_Ch17_02.py 绘制图 9。

17.4 方向性微分：函数任意方向的变化率
《数学要素》一册提到过，光滑曲面 f(x1, x2) 某点的切线有无数条，如图 11 所示。而偏导数仅
仅分析了其中两条切线的变化率，它们分别沿着x1和x2轴方向。
本节将介绍一个全新的数学工具——方向性微分 (directional derivative)，它可以分析光滑曲面
某点处不同方向切线的变化率。

x1
x2
y = f(x1, x2)
(a, b, f(a, b))

图 11. 光滑曲面 f(x1, x2) 某点的切线有无数条

以二元函数为例
二元函数 f(x1, x2) 写作 f(x)：

</details>



## Page 15


![Page 15](Book4_Ch17_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
2
( )
( ,
)
f
f x x
=
x

(33)
P (x1, x2) 点处，任意偏离P 点微小移动 (Δx1, Δx2) 可能导致 f(x) 大小发生变化，函数值变化具
体为：

1
1
2
2
1
2
(
)
( )
(
,
)
( ,
)
f
f
f
f x
x x
x
f x x
+
=
+ 
−

−
+
=

x
x
x

 (34)
如图 12 所示，曲面从P 点移动到Q 点高度变化就是上式中的
f
。

f(x)
Δx1
Δx2
x1
x2
f(x1, x2)
f(x1 + Δx1, x2 + Δx2)
x1 + Δx1
x2 + Δx2
P
Q
R

图 12. 曲面从P 点移动到Q 点对应位置变化

用一阶偏微分近似求解Δf：

(
)
( )
(
)
(
)
( )
( )
1
1
2
2
1
2
1
2
1
2
,
,
Q
P
f
f
f
f
f
f x
x x
x
x
x
x
x
f x
x
=
+ 
=


+

−
−


+

+



x
x
x
x
x

(35)
上式便是本系列丛书《数学要素》讲过的二元函数泰勒一阶展开。如图 12 所示，上式相当于
用二元一次函数斜面 (浅蓝色背景) 近似函数曲面，即：

(
)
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
( )
( )
,
( ,
)
Q
R
f
f
f x
x x
x
f x x
x
x
x
x


+ 
+ 

+




+
x
x

(36)
上式左侧代表Q 点高度，右侧代表R 点高度。两者之差就是估算误差。

几何视角

</details>



## Page 16


![Page 16](Book4_Ch17_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 13 为图 12 局部放大图，这张图更清晰地展示估算过程。
在 P (x1, x2) 点处，二元函数曲面的高度为f(x1, x2)。沿着蓝色斜面从P 点运动到R 点，我们把
高度变化分成两步阶梯来看。沿着x1方向上移动Δx1带来的高度变化为
1
1
( )
P
x
f
x



x
。类似地，在
x2方向上移动Δx2带来的高度变化为
2
2
( )
P
x
f
x



x
。两个高度变化之和便是对的Δf 一阶逼近。
f(x)
Δx2
Δx1
f(x1, x2)
Q, f(x1 + Δx1, x2 + Δx2)
1
1
( )
P
x
f
x



x
2
2
( )
P
x
f
x



x
(x1, x2)
(x1 + Δx1, x2 + Δx2)
Error
Tangent plane
P
R

图 13. 二元函数一阶泰勒展开估算

(35) 可以写成两个向量内积关系：

2
T
1
1
1
2
2
1
2
( )
( )
( )
( )
x
x
x
f
f
x
x
f
x
x
f
x
f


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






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




















x
x
x
x

(37)
换个角度，向量 [Δx1, Δx2]T 决定了P 点方向微分方向，如图 14 所示。
也就是说，有了向量 [Δx1, Δx2]T，我们可以量化二元函数 f(x1, x2) 在任意方向的函数变化，以
及变化率。

单位向量
x1x2平面上，给定一个方向，用单位向量 v 表示：

</details>



## Page 17


![Page 17](Book4_Ch17_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
2
v
v


= 



v

(38)
令单位向量v 为：

1
2
cos
cos




= 



v

(39)
图 14 给出θ1和θ2角度定义。可以这样理解单位向量v，模为1 代表“一步”，v 的方向代表运动
方向。也就是说，单位向量v 确定了朝哪个方向运动一步。

x1
x2
θ1
θ2
f(x1, x2) = c
Gradient
v = (Δx1 , Δx2)
Δx1
Δx2

图 14. x1x2平面上方向微分

对于上述二元函数，定义方向性微分为：

T
( )
( )
( )
,
( )
f
f
f
f

=

=

=

v
x
v
x
v
x
v
x

(40)
展开得到方向导数和偏导之间关系为：

T
1
1
1
2
2
1
2
2
( )
( )
(
cos
cos
cos
c
)
)
os
( )
(
x
x
f
f
f
x
f
f
x
















+
= 











=
v
x
x
x
x
x

(41)
(40) 也适用于多元函数。

不同方向

</details>



## Page 18


![Page 18](Book4_Ch17_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
根据向量内积法则，(40) 可以写成：

( )
( )
c
( )
( )
( )
(
s
)
o
cos
f
f
f
f



= 

= 


=
v
x
x
v
x
v
x

(42)
其中，v 为单位向量，θ 为
( )
f

x 和v 之间相对夹角。
图 15 所示为x1x2平面上六种不同方向导数情况。
如图 15 (a) 和 (b) 所示，若θ = 90°，方向导数垂直于梯度向量，(42) 为0。这说明沿着等高线
运动，函数值不会有任何变化。
如图 15 (c)，若θ = 180°，(42) 取得最小值。此时，v 方向为梯度向量反方向，即下山方向。沿
着v 运动瞬间，函数值减小最快。
如图 15 (d)，θ = 0°，(42) 取得最大值。方向导数和梯度向量同向，对应该点处函数值增大最
快方向，即上山方向。
当θ 为锐角，(42) 大于0。沿着v 运动瞬间，函数变化值大于0，如图 15 (e)。当θ 为钝角，
(42) 小于0。沿着v 运动瞬间，函数变化值小于0，如图 15 (f)。
特别地，v = [1, 0]T对应f(x1, x2) 对x1偏导。v = [0, 1]T对应f(x1, x2) 对x2偏导。可见，方向性
微分比偏导更灵活。
方向导数可以用来研究多元函数在某一特定方向的函数变化率，机器学习和深度学习很多算
法在求解优化问题时都会用到方向导数这个重要的数学工具。


</details>



## Page 19


![Page 19](Book4_Ch17_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Gradient, f (x)
θ = 180°
v
Gradient, f(x)
θ = 90°
v
x1
x2
x1
x2
x1
x2
x1
x2
x1
x2
x1
x2
Gradient, f(x)
θ = 90°
v
Gradient, f(x)
v
θ = 0°
θ = 60°
Gradient, f(x)
v
θ = 120°
Gradient, f(x)
v
(a)
(b)
(c)
(d)
(e)
(f)

图 15. x1x2平面上六种方向导数情况

17.5 泰勒展开：一元到多元
丛书《数学要素》第17 章介绍泰勒展开 (Taylor series expansion)。本节将一元泰勒展开扩展
到多元函数。


</details>



## Page 20


![Page 20](Book4_Ch17_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
一元函数泰勒展开
一元函数f(x) 在展开点x = a 处泰勒展开形式为：

( )
( )(
)
( )
( )(
)
( )(
)
( )(
)
Constant
Linear
( )
0
2
3
Cubi
Quad at
c
r ic
!
1!
2!
3!
n
n
n
f
a
f
a
x
a
n
f
a
f
a
f
a
f a
x
x
a
a
x
x

=
−



+
−
+
−
=
=
−
+
+


(43)
上式保留“常数 + 一阶导数”两个成分就是线性逼近：

( )
( )
( )(
)
Constant
Linear
1!
f
f
a
x
x
f a
a


+
−

(44)
我们在《数学要素》第17 章中讲过，如图 16 所示，从几何角度，二元函数泰勒展开相当于，
水平面、斜面、二次曲面、三次曲面等多项式曲面叠加。

f(x)
Quadratic
Constant
Linear
Cubic

图 16. 二元函数泰勒展开原理，来自《数学要素》

线性逼近
更一般情况，对于多元函数f(x)，当x 足够靠近展开点xP时，f(x) 函数值可以用泰勒一阶展
开逼近，如下式：

(
)
T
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

+ 
−

=
+ 
x
x
x
x
x
x
x
x

(45)
xP为泰勒级数展开点 (expansion point of Taylor series)，
(
)
P
f

x
为多元函数f(x) 在xP处梯度向
量。
图 17 比较一元函数和二元函数线性逼近。一元线性逼近是用切线逼近曲线，二元线性逼近是
用切面逼近曲面。


</details>



## Page 21


![Page 21](Book4_Ch17_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

图 17. 一元到二元线性逼近

二次逼近
多元函数f(x) 泰勒二阶级数展开式对应的矩阵运算如下：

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

(46)
上式就是二次逼近。其中，H 为黑塞矩阵。

二次曲面
本章最后讨论二次曲面在某点切面，即一次逼近。采用圆锥曲线一般式，令 y = f(x1, x2)：

(
)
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
,
y
f x x
Ax
Bx x
Cx
Dx
Ex
F
=
=
+
+
+
+
+

(47)
y = f(x1, x2) 写成矩阵运算式：

(
)
1
T
T
1
1
1
2
2
2
2
2
1
,
2
2
x
x
x
A
B
D
y
f x x
F
x
x
x
B
C
E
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


=
=
+
+












(48)
构造函数 F(x1, x2, y)：

(
)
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
,
,
F x x
y
Ax
Bx x
Cx
Dx
Ex
F
y
=
+
+
+
+
+
−

(49)
在三维空间中一点 P (p1, p2, py)，F(x1, x2, y) 曲面法向量np通过下式得到：

</details>



## Page 22


![Page 22](Book4_Ch17_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
1
2
1
1
2
1
2
2
,
,
2
1
2
y
P
p p
p
A
B
D
B
C
F
x
p
p
F
p
E
p
x
F
y















=
=










+
+
+
−



+






n

(50)
切面上任意一点 (x1, x2, y) 和切点P 构成向量p：

1
1
2
2
y
x
p
x
p
y
p


−


=
−




−


p

(51)
p 垂直于 np，因此两者向量内积为0，得到如下等式：

(
)(
) (
)(
)
1
2
1
1
1
2
2
2
2
0
2
y
Ap
p
x
p
p
p
B
D
B
C
E
x
p
y
p
+
+
+
−
+
−
−
+
=
+

(52)
整理得到切面解析式 t(x1, x2)：

(
)
(
)(
) (
)(
)
1
2
1
1
1
2
2
2
2
1,
2
2
y
p
p
x
p
t
p
p
x x
A
B
D
B
x
C
p
E
p
+
+
+
=
−
+
−
+
+

(53)
另外，以上切面解析式就是P 点泰勒一次逼近：

(
)
(
)
(
)
1
T
1
1
2
1
2
2
1
2
2
,
,
,
p
t x x
f
p p
f
p p
x
x
p 
=
−



−
+ 



(54)
y = f(x1, x2) 在P 点梯度向量：

(
)
1
1
2
1
2
2
1
2
2
2
,
2
2
p
Ap
Bp
D
A
B
D
f
p p
p
Bp
Cp
E
B
C
E





=




+
+



=
+


+
+











(55)
将 (55) 代入 (54)，同样可以得到 (53) 结果。

举个例子
给定二元函数 y = f(x1, x2)，

2
2
1
2
1
2
( ,
)
4
4
y
f x x
x
x
=
= −
−

(56)
将A 点坐标 (0, −1.5, −9) 带入 (53)，得到曲面A 点处切面解析式，具体如下：

(
)
1
2
2
,
12
9
t x x
x
=
+

(57)
图 18 (a) 所示为二次曲面和曲面上A 点 (0, −1.5, −9) 切面。图 18 (b) 所示为B 点 (−1.5, 0, −9) 曲
面切面。请大家自行计算曲面B 点处切面解析式。


</details>



## Page 23


![Page 23](Book4_Ch17_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 17 多元函数微分  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(a)
(b)

图 18. 二次凹曲面A 点处切面

Bk4_Ch17_03.py 绘制图 18。

本章将一元函数导数和微分工具推广到多元函数，并介绍了几个重要数学工具——梯度向
量、黑塞矩阵、法向量、方向导数、一次泰勒逼近、二次泰勒逼近。本书后续将利用这些数学工
具分析解决各种数学问题。

图 19. 总结本章重要内容的四幅图

本章仅仅讨论了本书后续将会用到的矩阵微分法则。大家如果对这个话题感兴趣的话，推荐
大家参考The Matrix Cookbook。下载地址为：
https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf


</details>
