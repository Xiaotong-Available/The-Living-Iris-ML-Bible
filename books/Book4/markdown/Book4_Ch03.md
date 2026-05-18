# Book4_Ch03_向量范数__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch03_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
3
Vector Norm
向量范数
欧几里得距离的延伸

数学领域，遇到理解不了的概念别怕，用习惯就好了。
In mathematics, you don't understand things. You just get used to them.
—— 约翰·冯·诺伊曼 (Johann von Neumann)  |  理论计算机科学与博弈论奠基者 |  1903 ~ 1957

◄
matplotlib.pyplot.axhline() 绘制水平线
◄
matplotlib.pyplot.axvline() 绘制竖直线
◄
matplotlib.pyplot.contour() 绘制等高线图
◄
matplotlib.pyplot.contourf() 绘制填充等高线图
◄
numpy.abs() 计算绝对值
◄
numpy.linalg.norm() 计算Lp 范数，默认计算L2 范数
◄
numpy.linsapce() 指定的间隔内返回均匀间隔数组
◄
numpy.maximum() 计算最大值
◄
numpy.meshgrid() 生成网格化数据


</details>



## Page 2


![Page 2](Book4_Ch03_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Lp范数
定义
收敛性质
几何角度
和超椭圆关系
p = 2
0 < p < 1
* 不是范数
不等式关系
L1范数
定义
等高线为旋转正方形
城市街区距离
L2范数
定义
等高线为正圆形
欧几里得距离
不等式关系
L 范数
定义
等高线为正方形
切比雪夫距离
向量范数
p取值
p = 1
p


</details>



## Page 3


![Page 3](Book4_Ch03_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
3.1 L
p范数：L
2范数的推广
上一章介绍了L2 范数，L2 范数代表向量的长度，也叫向量的模，等价于欧几里得距离。本章
将L2范数推广到Lp范数。
给定如下列向量x：



T
1
2
D
x
x
x
=
x

(1)
向量x 的Lp范数定义为：

(
)
1
1
1
/
1
2
p
p
p
D
p
p
j
p
p
D
j
x
x
x
x
=


+
=
=

+

+


x

(2)
(2) 中 |xj| 计算xj的绝对值。另外，很多教材将Lp范数写成Lp 范数或p-范数。
对于Lp 范数，p ≥ 1。p < 1 时，虽然上式有定义，但是不能称之为范数。容易判断，Lp 范数
非负，即
0
p 
x
。Lp范数代表“距离”，也是一种“向量 → 标量”的运算规则。
两个特殊范数
当p = 2 时，向量x 的Lp范数便是L2范数 (L2-norm)，也叫2-范数，具体定义为：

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
D
D
j
j
x
x
x
x
=


=
+
+
= 




x

(3)
(3) 中
2
x
 的下角标常被省略，也就是说 x  默认为L2范数。
特别地，当p 趋向+∞时，对应的范数记成L∞。L∞范数定义为：

(
)
1
2
,
,
max
,
D
x
x
x
=
x

(4)
即，

x
为 |xj| 中的最大值。
大小关系
举个例子，如图 1 所示，给定向量x：



T
1
2
3
=
x

(5)
向量x 的L1范数是图 1 中三个坐标值的绝对值之和，也就是图 1 长方体三个临边边长之和：

1
1
2
3
6
=
+
+
=
x

(6)
L2范数是图 1 向量x 的长度：

(
)
(
)
1 2
2
2
2
1 2
2
1
2
3
14
3.742
=
+
+
=

x

(7)

</details>



## Page 4


![Page 4](Book4_Ch03_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
向量x 的L3范数可以通过下式求得：

(
)
1 3
3
3
3
1 3
3
1
2
3
36
3.302
=
+
+
=

x

(8)
x1
x2
x3
x
O
3
3
x =
2
2
x =
1
1
x =

图 1. 向量x 在三维直角坐标系的位置
类似地，计算向量x 的L4范数：

(
)
1 4
4
4
4
1 4
4
1
2
3
98
3.1463
=
+
+
=

x

(9)
向量x 的L∞范数是图 1 中x1、x2、x3三者绝对值中最大值：

(
)
max 1 , 2 , 3
3
=
=
x

(10)
图 2 所示图像为Lp范数随p 变化。对于x = [1, 2, 3]T，Lp范数随p 增大而减小，最后收敛于
3。
1
2
3
4
5
10
15
20
3.5
4.0
4.5
5.0
5.5
6.0
L1 norm = 6
L2 norm = 3.742
L3 norm = 3.302
L4 norm = 3.146
L  norm = 3
p

图 2. Lp范数随p 变化

</details>



## Page 5


![Page 5](Book4_Ch03_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
白话说，Lp 范数丈量一个向量的“大小”。p 取值不同时，丈量的方式略有差别。比如，p = 1
时，我们用向量各个元素绝对值之和代表向量“大小”。p = 2 时，我们用欧氏距离代表向量“大
小”。当p 趋向+∞时，我们仅仅用向量各个元素绝对值中最大值代表向量“大小”。
在数据科学、机器学习算法中，Lp 范数扮演重要角色，比如距离度量、正则化
(regularization)。下一节开始，我们就从几何图像入手，深入分析Lp范数性质。
3.2 L
p范数和超椭圆的联系
给定列向量 x = [x1, x2]T，x 的Lp范数为：

(
)
1/
1
2
p
p
p
p
x
x
=
+
x

(11)
再次请大家注意，0 < p < 1 时，(11) 不能叫范数，因为不满足次可加。
当p 一定时，将 (11) 写成二元函数f(x1, x2)：

(
) (
)
1/
1
2
1
2
,
p
p
p
f x x
x
x
=
+

(12)
大家可能早已发现上式和《数学要素》一册讲过的超椭圆有着千丝万缕的联系。图 3 所示为
p 取不同值时，f(x1, x2) 函数对应曲面等高线变化。图中，暖色系代表函数 f(x1, x2) 更大数值，冷色
系对应f(x1, x2) 较小数值。
p = 1 时，f(x1, x2) 函数的等高线为旋转正方形：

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

(13)
p = 2 时，f(x1, x2) 函数等高线为正圆：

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

(14)
p = +∞时，f(x1, x2) 函数等高线为正方形：

(
)
(
)
1
2
1
2
,
max
,
f x x
x
x
=

(15)

Bk4_Ch3_01.py 绘制图 3 所示等高线。
如图 4 所示，Lp范数取定值c 时，即Lp = c，随着p 增大，等高线一层层包裹。
从相反角度，对于同一向量，p 增大，Lp范数减小。请大家注意如下不等式关系：

2
1


x
x
x
(16)

</details>



## Page 6


![Page 6](Book4_Ch03_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
(a) p = 0.05
(b) p = 0.2
(c) p = 0.5
(d) p = 1
(e) p = 1.5
(f) p = 2
(g) p = 4
(h) p = 8
(i) p = inf
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1

图 3. p 取不同正数时，二元函数等高线。图中 p < 1 对应的等高线不是范数
x1
x2
p

图 4. 随着p 增大，等高线一层层包裹。图中 p < 1 对应的等高线不是范数


</details>



## Page 7


![Page 7](Book4_Ch03_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
凸凹性
p ≥ 1 时，Lp 范数等高线形状为凸 (convex)。这是范数的一个重要性质——次可加性
(subadditivity)，也叫三角不等式 (triangle inequality)：

p
p
p
+

+
x
y
x
y

(17)
上式又叫做闵可夫斯基不等式 (Minkowski inequality)。
0 < p < 1 时，(2) 对应等高线形状如图 5，它非凸也非凹。严格来说，0 < p < 1 时，(2) 虽然有
定义，但是不能称之为范数。这是因为，0 < p < 1 时，(2) 不满足次可加性，即违反三角不等式。

x1
x2
x1
x2
(a)
(b)

图 5. p = 0.5，Lp范数等高线图像

p 为负数
p 取负数时，(12) 也有定义，但是我们不能称之为范数。图 6 所示为p 取不同负数时，(12) 中
函数等高线形状变化。

在Bk4_Ch3_01.py 基础上，我们用Streamlit 制作了一个应用，用Plotly 绘制可交互平面等高
线、三维曲面，展示Lp范数对应函数随p 变化。请大家参考Streamlit_Bk4_Ch3_01.py。


</details>



## Page 8


![Page 8](Book4_Ch03_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x1
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
2
1
0
 1
 2
x2
(a) p =  0.05
(b) p =  0.2
(c) p =  0.5
(d) p =  1
(e) p =  1.5
(f) p =  2
(g) p =  4
(h) p =  8
(i) p =  inf

图 6. p 取不同负数时，函数等高线变化

3.3 L
1范数：旋转正方形
本节探讨L1范数几何特征。向量x 的L1范数定义为：

1
1
1
2
D
j
D
j
x
x
x
x
=
=
+
=
+
+

x

(18)
当D = 2 时，向量x 的L1范数为：

2
1
1x
x
=
+
x

(19)

</details>



## Page 9


![Page 9](Book4_Ch03_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(19) 中L1范数等于1 时，得到解析式：

1
2
1
x
x
+
=
(20)
下面，我分成几种情况展开 (20)，并绘制图像。

几何图形
观察 (20) 可以发现，x1和x2的取值范围均为 [−1, 1]，x1和x2符号可正可负。为了去掉绝对值
符号，分四种情况考虑，得到如下展开式：

1
2
1
2
1
2
1
2
1
2
1
2
1
2
1
2
1
0
1,  0
1
1
1
0,  0
1
1
0
1,
1
0
1
1
0,
1
0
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
+
=





−
+
=
−




−
=


−


−
−
=
−

−



(21)
根据 (21) 定义的四个一次函数解析式，可以得到图 7 所示图形。

x1
x2
1
1
 1
 1

图 7.
1
2
1
x
x
+
=  解析式图像

图 8 所示为如下函数的等高线图像：

(
)
2
1
2
1
,
f x x
x
x
=
+

(22)
图 8 (b) 中每一条等高线上的点距离原点有相同的L1范数。

</details>



## Page 10


![Page 10](Book4_Ch03_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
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

图 8. p = 1 时，Lp范数等高线图像

L1范数也叫城市街区距离 (city block distance)，也称曼哈顿距离 (Manhattan distance)。
如图 9 所示，一个城市街区布局方方正正，从A 点到B 点的行走距离不可能是两点的直线距
离，即欧氏距离。图中给出的行走路径类似L1范数。
此外，L1范数等高线存在“尖点”，这个尖点将会在套索回归 (LASSO regression) 的L1 正则项
中起到重要作用。
A
B

图 9. 城市街区距离

3.4 L
2范数：正圆
本节探讨L2范数形状。向量x 的L2范数定义为：

</details>



## Page 11


![Page 11](Book4_Ch03_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
2
1/2
2
2
2
1
2
2
1
2
1
D
j
D
j
x
x
x
x
=


= 

=
+

+
+


x

(23)
特别地，当D = 2 时，向量x 的L2范数为：

2
2
1
2
2
x
x
=
+
x

(24)
从距离度量角度，L2范数为欧几里得距离。

几何图形
(24) 中L2范数等于1 时，对应图像为单位圆，解析式为：

2
2
1
2
1
x
x
+
=
(25)
图 10 所示为 (25) 图像。
x1
x2
1
1
 1
 1

图 10.
2
2
1
2
1
x
x
+
= 解析式图像
另外，实践中也经常使用L2范数的平方，比如，

2
2
2
1
2
2
x
x
=
+
x

(26)
再次强调范数、向量内积、矩阵乘法关系，对于列向量x，以下运算等价，结果都是标量：

2
2
T
2
,
=
=
=

=
x
x
x x
x x
x x
(27)
图 11 所示为当D = 3 时，p 分别取1 和2 时，Lp范数对应的几何体。

</details>



## Page 12


![Page 12](Book4_Ch03_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(a) p = 1
(b) p = 2

图 11. p = 1、2，D = 3 时，Lp范数对应的几何体

本系列丛书《数学要素》中简单讨论过向量范数在岭回归和套索回归的应用。岭回归引入的
是L2正则项，套索回归引入L1正则项。
我们这里在介绍另外一种正则化回归——弹性网络回归 (elastic net regression)。弹性网络回归
以不同比例同时引入L1和L2正则项。图 12 所示，正则化曲面是L1和L2范数曲面按不同比例叠
加。图 12 中正则化部分既有L1的“尖点”，也有L2的凸曲面。
f(b1, b2)
L1 regularizer
b1
b2
L2 regularizer
b2
b1
b2
b1

图 12. 弹性网络回归参数曲面


</details>



## Page 13


![Page 13](Book4_Ch03_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
不等式
相信大家都知道，三角形两边之和大于第三边。应用到向量L2范数，对应如下不等式：

2
2
2
+

+
u
v
u
v

(28)
举个例子，给定向量u 和v：





T
T
4
3
,
2
4
=
= −
u
v

(29)
向量u 和v 两者之和为：







T
T
T
4
3
2
4
2
7
=
+ −
=
+
u
v

(30)
图 13 所示为向量u 和v 以及u + v 在平面上的关系。

2
u
2
v
2
+
u
v

图 13. 向量u 和v 以及两者之和

u 和v 的L2范数分别为：

(
)
2
2
2
2
2
2
4
3
5,
2
4
20
4.4721
=
+
=
=
−
+
=

u
v

(31)
u 和v 的L2范数和为：

2
2
9.4721
+

u
v

(32)
u + v 的L2范数为：

2
2
2
2
7
53
7.2801
=
+
=

+
u
v

(33)
显然，(28) 成立。请大家自行验证，满足p ≥ 1 时，当p 取不同值时，Lp范数都满足这种三角
不等式关系。

</details>



## Page 14


![Page 14](Book4_Ch03_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Bk4_Ch3_02.py 绘制图 13 图 11。

3.5 L
∞范数：正方形
向量x 的L∞范数的定义为：

(
)
1
2
max
,
,
,
D
x
x
x
=
x

(34)
上式也叫做切比雪夫距离 (Chebyshev distance)。
当特征数D = 2 时，向量x 的L∞范数定义为：

(
)
1
2
max
,
x
x
=
x

(35)
当L∞范数等于1 时，可以得到如下平面图形解析式：



1
2
max
,
1
x
x
=
(36)
借助《数学要素》第8、9 章讲解的圆锥曲线知识，我们一起推导 (36) 解析式对应的图像。

几何图形
观察 (36) 可以发现，x1和x2的取值范围均为 [−1, 1]，x1和x2符号可正、可负。分情况讨论，
得到解析式：

1
1
2
2
2
1
1
1
x
x
x
x
x
x

=


=



(37)
为了进一步展开 (37)，需要分析 |x1| 和 |x2| 大小关系。如果，|x1| > |x2|，不等式两边平方，并
整理得到：

2
2
1
2
0
x
x
−


(38)
当把大于号 > 换成等号 = 时，得到下式：

2
2
1
2
0
x
x
−
=

(39)
可以很容发现，(39) 为退化双曲线，图形为图 14 所示蓝色线。(38) 所示的不等式区域对应的
是图 14 所示阴影区域。


</details>



## Page 15


![Page 15](Book4_Ch03_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
2
2
1
2
0
x
x
−

2
2
1
2
0
x
x
−
=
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
−
x1
x2
1
1
 1
 1

图 14. 退化双曲线及不等式区域
根据以上区域划分，改写 (37) 得到：

2
2
1
1
2
2
2
2
1
2
1
0
1
0
x
x
x
x
x
x

= 
−


= 
−



(40)
由于x1和x2的取值范围均为 [−1, 1]，所以在图 14 所示阴影区域中，图像为两条竖直线段 (x1 =
±1)；类似地，在
2
2
1
2
0
x
x
−

对应区域中，图像为两条水平线段 (x2 = ±1)。
综合以上分析，可以得到 (36) 对应的图像，具体如图 15 所示。
x1
x2
1
1
 1
 1

图 15.


1
2
max
,
1
x
x
=  解析式图像

3.6 再谈距离度量
把 (2) 写成x 和q 两个列向量之差的Lp范数，可以得到：

</details>



## Page 16


![Page 16](Book4_Ch03_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
1/
1
2
1
1
2
1
p
D
p
D
p
j
j
j
p
p
p
D
p
x
x
x
q
q
q
q
x
=


−
−
+
+
−
=
−

−
=
+




x
q

(41)
其中，p ≥ 1，列向量x 和q 分别为：

1
1
2
2
,

D
D
x
q
x
q
x
q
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
x
q

(42)
q 常被称作查询点 (query point)。
如图 16 所示，(41) 相当于D 维空间中，x 和q 两点“距离”。距离
p
−
x
q
的取值为 [0, +∞)。Lp
范数的p 取不同值时，我们得到不同的距离度量。
白话说，Lp范数这个数学工具把向量变成了非负标量，这个标量代表“距离”远近。
x
q
...
p
−
x
q

图 16. D 维空间中x 和q 之间的“距离”

本系列丛书《数学要素》一册第7 章给出表 1，表格总结常见距离度量的等距线。我们又在表
中加入了不同距离度量的计算式。有了本章Lp范数这个数学工具，大家应该能够理解表 1 中欧氏
距离、城市街区距离、切比雪夫距离、闵氏距离的背后的数学思想。本书第20 章将简要介绍马氏
距离，本系列丛书《概率统计》有一章专门讲解马氏距离及其应用。标准化欧式距离可以看成是
特殊的马氏距离。

我们用Streamlit 和Plotly 制作了一个App，计算并可视化平面上不同点距离鸢尾花数据质心
的距离。App 包含表 1 中各种距离度量。请大家参考Streamlit_Bk4_Ch3_03.py。请大家特别注意马
氏距离的等高线，本书第20 章将介绍马氏距离的原理。

表 1. 常见距离定义及等距线形状，来自《数学要素》
距离度量
定义
平面直角坐标系中等距线

</details>



## Page 17


![Page 17](Book4_Ch03_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
欧氏距离
(Euclidean distance)
(
) (
)
T
−
−
x
q
x
q

标准化欧氏距离
(standardized Euclidean distance)
(
)
(
)
T
1
−
−
−
x
q
D
x
q
D 为对角方阵，对角线上元
素为每个特征的方差，即D =
diag(diag(Σ))

马氏距离 (Mahalanobis distance)
(
)
(
)
T
1
−
−
−
x
q
Σ
x
q
Σ 为协方差矩阵

城市街区距离 (city block distance)
1
−
x
q

切比雪夫距离 (Chebyshev distance)

−
x
q

闵氏距离 (Minkowski distance)
p
−
x
q

...
...
...

高斯核函数：从距离到亲近度
在很多应用场合，我们需要把“距离”转化为“亲近度”，就好比上一章余弦距离和余弦相似度之
间的关系。
为了把距离
p
−
x
q
转化成亲近度，我们需要借助复合函数这个工具。本系列丛书《数学要
素》一册介绍过高斯函数 (Gaussian function)。二元高斯函数的基本形式为：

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
,
exp
f x x
x
x

=
−
+

(43)

</details>



## Page 18


![Page 18](Book4_Ch03_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 17 所示γ 对二元高斯核函数形状影响。γ 越大坡面越陡峭。

(a) γ = 0.5
(b) γ = 1
(c) γ = 2
(d) γ = 3

图 17. 高斯核曲面随γ 变化

有了L2范数，我们就可以定义机器学习中一个重要的函数——高斯核函数：

(
)
(
)
(
)
2
2
RBF
2
,
exp
exp



=
−
−
=
−
−
x q
x
q
x
q

()
其中，γ > 0。
(44) 也可以写成：

(
)
2
2
RBF
exp
2
,






−




−
=
x
q
x q

()
高斯核函数也叫径向基核函数 (radial basis function kernel 或RBF kernel)。不难发现，上式函
数的取值范围为 (0, 1]。当x = q 时函数值为1；当x 和q 距离无穷远时，函数值无限接近0，却不
能取到0。
(44) 中
2
2
−
x
q
 是L2范数平方，即x 和q 两点欧几里得距离平方。径向基函数把代表距离的
2
2
−
x
q
 变成亲近度。也就是说，距离平方值
2
2
−
x
q
越大，径向基函数越小，代表x 和q 越疏
远。相反，距离平方值
2
2
−
x
q
越小，径向基函数越大，代表x 和q 越靠近。
从 (
)
−
x
q  到
2
−
x
q
、再到
(
)
2
2
exp

−
−
x
q
 是“向量 → 距离 (标量) → 亲近度 (标量)”的转化
过程。大家将会在多元高斯分布概率密度函数中看到类似的转化。

本章从几何视角和大家聊了Lp范数，向量范数从不同角度度量了向量的“大小”。以下这四幅
图像总结本章的主要内容。Lp范数在本系列丛书的应用主要有两大方面：1) 距离度量；2) 正则
化。请大家格外注意，只有p ≥ 1 时，才叫范数。

</details>



## Page 19


![Page 19](Book4_Ch03_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 3 向量范数  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
此外，请大家注意本章内容和本系列丛书《数学要素》第7 章的“等距线”和第9 章的“超椭
圆”这两个数学概念的联系。
矩阵也有范数，这是本书第18 章要讨论的话题之一。

图 18. 总结本章重要内容的四幅图，第一幅子图并非范数


</details>
