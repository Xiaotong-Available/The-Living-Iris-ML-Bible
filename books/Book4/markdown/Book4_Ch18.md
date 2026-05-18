# Book4_Ch18_拉格朗日乘子法__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch18_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
18
Lagrange Multiplier
拉格朗日乘子法
把有约束优化问题转化为无约束优化问题

伟大的事情是由一系列小事情聚集在一起实现的。
Great things are done by a series of small things brought together.
—— 文森特·梵高 (Vincent van Gogh)  |  荷兰后印象派画家  |  1853 ~ 1890

◄
numpy.linalg.eig() 特征值分解
◄
numpy.linalg.svd() 奇异值分解
◄
sklearn.decomposition.PCA() 主成分分析函数


</details>



## Page 2


![Page 2](Book4_Ch18_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

优化问题
极值和最值
约束条件
等式约束
构造拉格朗日函数
几何视角：梯度向量关系
分类
线性
非线性
不等式约束
两种情况
几何视角
KKT条件
线性代数
特征值分解
SVD
原数据
中心化数据
拉格朗日乘子法
矩阵范数


</details>



## Page 3


![Page 3](Book4_Ch18_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
18.1 回顾优化问题
本系列丛书《数学要素》第19 章专门讲解过优化问题入门内容，本节稍作回顾。

极值、最值
优化问题好比在一定区域范围内，徒步寻找山谷或山峰。图 1 中的优化问题的目标函数f(x)
就是海拔，优化变量是水平位置x。
极值 (extrema 或local extrema) 是极大值和极小值的统称。白话讲，极值是搜索区域内所有的
山峰和山谷，图 1 中A、B、C、D、E 和F 这六个点横坐标x 值对应极值点。

y = f(x)
x
A
B
C
D
E
F
Search domain

图 1. 爬上寻找山谷和山峰，图片来自《数学要素》

如果某个极值是整个指定搜索区域内的极大值或极小值，这个极值又被称作是最大值
(maximum 或global maximum) 或者最小值 (minimum 或global minimum)。最大值和最小值统称最
值 (global extrema)。
图 1 搜索域内有三座山峰 (A、B 和C)，即搜索域极大值。而B 是最高的山峰，因此B 叫全局
最大值，简称最大值，即站在B 点一览众山小。E 是最深的山谷，因此E 是全局最小值，简称最
小值。
一般情况下，标准优化问题都是最小化优化问题。最大化优化问题的目标函数取个负号便转
化为最小化优化问题。


</details>



## Page 4


![Page 4](Book4_Ch18_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
含约束最小化优化问题
结合约束条件，完整最小化优化问题形式为：

( )
( )
( )
eq
eq
eq
argmin

subject to:

0

0
f
c
c



=

=
x
x
l
x
u
Ax
b
A x
b
x
x

(1)
上式中，约束条件分为五类，按先后顺序：(a) 上下界 (lower and upper bounds)；(b) 线性不等
式 (linear inequalities)；(c) 线性等式 (linear equalities)；(d) 非线性不等式 (nonlinear inequalities)；(e)
非线性等式 (nonlinear equalities)。
当约束条件存在时，如图 2 所示，最值可能出现在搜索区域内部或约束边界上。本章介绍的
拉格朗日乘子法就是一种能够把有约束优化问题转化成无约束优化问题的方法。

(a)
(b)
Minimum
in interior
Maximum at
boundary
Maximum at
boundary
Minimum at
boundary

图 2. 最值和约束关系
《数学要素》还讲了如何利用导数和偏导数等数学工具求解一元和多元函数极值，本节
就不再赘述。有必要的话，大家可以在学习本章之前先翻翻《数学要素》一册相关内容。

18.2 等式约束条件
拉格朗日乘子法 (method of Lagrange multiplier) 把有约束的优化问题转化为无约束优化问题。
拉格朗日乘子法是以18 世纪法国著名数学家约瑟夫·拉格朗日 (Joseph Lagrange) 命名。本章后续
将主要从几何和数据视角来帮助大家理解拉格朗日乘子法。

拉格朗日函数

</details>



## Page 5


![Page 5](Book4_Ch18_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
给定含等式约束优化问题：

( )
( )
argmin

subject to:
0
f
h
=
x
x
x

(2)
其中，f(x) 和 h(x) 为连续函数。h(x) = 0 为等式约束条件。
构造拉格朗日函数 (Lagrangian function) L(x, λ)：

(
)
( )
( )
,
L
f
h


=
+
x
x
x
(3)
其中，λ 被称作拉格朗日乘子 (Lagrange multiplier)，或拉格朗日乘数。上式中，λ 前符号也可为负
号，不影响结果。本书正负号都用。
通过λ，(2) 这个含等式约束优化问题便转化为一个无约束优化问题：

( )
( )
(
)
argmin

  argmin
,
subject to:
0
f
L
h




=

x
x
x
x
x

(4)
L(x, λ) 对x 和λ 偏导都存在的情况下，最优解必要 (不是充分) 条件为一阶偏导数都零，即：

(
)
(
)
( )
( )
(
)
(
)
( )
,
,
,
,
0
L
L
f
h
L
L
h









=
= 
+ 
=





=
=
=



x
x
x
x
x
0
x
x
x
x

(5)
再次强调，(5) 存在一个重要前提，假定f(x) 和 h(x) 在x 的某一邻域内均有连续一阶偏
导。
(5) 中两式合并为：

(
)
,
,
L



=
x
x
0
(6)
求解上式得到驻点x。然后进一步判断驻点是极大值、极小值还是鞍点。
对于大部分读者来说，理解拉格朗日乘子法最大障碍在于下式：

( )
( )
f
h


+ 
=
x
x
0
(7)
下面结合具体图形解释上式含义。

梯度向量方向
(7) 变形得到：

( )
( )
f
h


= −
x
x
(8)
(8) 等式隐含一条重要信息，f(x) 和h(x) 在驻点x 处梯度同向或者反向。

</details>



## Page 6


![Page 6](Book4_Ch18_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 3 中彩色等高线展示目标函数 f(x) 变化趋势，暖色系对应较大函数值，冷色系对应较小函数
值。图中黑色直线对应h(x)，即线性约束条件。换句话说，变量x 取值范围限定在图 5 黑色直线
上。
图 3 中，等高线和黑色直线可以相交，甚至相切。相交意味着，交点处，沿着黑色直线稍微
移动，函数值可能增大，也可能减小。这说明，交点处既不是最大值，也不是最小值。
然而，相切说明，在切线处，沿着黑色直线稍微移动，函数值有可能只朝着一个方向变动，
即要么增大、要么减小。也就是说切点可能对应极值点，除非切点为驻点。
如果黑色直线和等高线相切，切点处f(x) 和h(x) 梯度向量平行 (同向或反向)。这就是 (8) 的
意义。
这种几何直觉就是理解 (8) 的“利器”。若梯度
( )
f

x 和梯度
( )
h

x 反向，λ 为正值，如图 3 (a)
所示。如果梯度
( )
f

x 和梯度
( )
h

x 正向，λ 为负值，如图 3 (b) 所示。简单来说，h(x) = 0 约束下
f(x) 取得极值时，某点处梯度
( )
f

x 和梯度
( )
h

x 平行。

f(x)
(a)
f(x)
(b)
( )
f

x
( )
h

x
( )
f

x
( )
h

x
h(x) = 0
h(x) = 0

图 3. 线性等式约束条件拉格朗日算子几何意义

梯度平行
图 4 是图 3 (a) 局部视图，我们借助它进一步展示梯度平行的几何意义。
先看图 4 中A 点，A 点黑色直线和某条等高线的切点。A 点处，梯度
( )
f

x 和梯度
( )
h

x 反
向。梯度
( )
f

x 方向为函数f(x) 上山方向，梯度下降方向
( )
f
−
x 为函数f(x) 下山方向。
A 点处，f(x) 在x 点处切线就是h(x)，该切线垂直于
( )
h

x ，也垂直于梯度
( )
f

x 。显然，A
点处，
( )
f

x 在h(x) 方向标量投影为0。

</details>



## Page 7


![Page 7](Book4_Ch18_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
如图 4 所示，若沿着h(x) = 0 黑色直线向左或者向右偏离A，f(x)都会增大 (对应等高线颜色
从冷色系变为暖色系)，因此A 点在h(x) = 0 等式约束条件下为极小值点。根据目标函数曲面特
征，我们可以进一步确定该极小值点为最小值点。

f(x)
h(x) = 0
A
B
(
)
B
f

x
(
)
A
f

x
(
)
B
f
−
x
(
)
B
h

x
(
)
A
h

x

图 4. 梯度平行几何意义
再来看图 4 中B 点，B 点是黑色直线和某条等高线交点。同样找到f(x) 梯度负方向
( )
f
−
x ，
即 f(x) 下山方向；容易发现
( )
f
−
x 在 h(x) 方向，在f(x) 减小方向存在投影分量。这说明，在B
点沿着h(x) 向右下方行走，f(x) 进一步减小。因此，B 点不是极值点。
注意，本节没有使用“最值”这一说法，这是因为对于多极值曲面，曲面和线性约束条件可能
存在多个“切点”，可能对应若干“极值”。

非线性等式约束条件
上述分析思路也同样适用于非线性等式约束条件。请大家用“交点 + 切点”和“梯度向量投影”两
个视角自行分析图 5 两幅子图。

( )
f

x
f(x)
h(x) = 0
( )
h

x
( )
f

x
f(x)
h(x) = 0
( )
h

x
(a)
(b)


</details>



## Page 8


![Page 8](Book4_Ch18_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 5. 非线性等式约束条件拉格朗日算子几何意义

进一步判断
用拉格朗日乘子计算出来的驻点到底是极大值、极小值、鞍点，还需要进一步判断。
图 6 给出四种极值常见情况。如图 6 (a) 所示，f(x) 自身为凹函数，f(x) 等高线图和h(x) = 0 相
切于A 点和B 点。在h(x) = 0 约束条件下，f(x) 在A 点取得极大值，在B 点取得极小值。进一步
判断，A 为最大值点，B 为最小值点。

(a)
(b)
h(x) = 0
h(x) = 0
f(x)
f(x)
A (Maxima)
B (Minima)
C (Minima)
D (Maxima)

图 6. 四种极值情况

而在图 6 (b)，f(x) 自身为凸函数，f(x) 等高线图和h(x) = 0 相切于C 点和D 点；在h(x) = 0 约
束条件下，f(x) 在C 点取得极小值，在D 点取得极大值。进一步判断，C 为最小值点，D 为最大
值点。
这里请大家注意，如果 h(x) = 0 为等式约束，不需要关注h(x) 自身函数值变化趋势。但
是，不等式约束g(x) ≤ 0 就必须考虑g(x) 函数自身变化趋势，本章后续将讨论这个话题。

说个题外话，天文中的拉格朗日点 (Lagrangian point) 很可能比本章介绍的拉格朗日乘子法更
出名。
两个天体环绕运行，比如太阳-地球 (日-地)、地球-月亮 (地-月)，在空间中可以找到满足两个
天体引力平衡五个点，如图 7 所示的L1 ~ L5。这五个点叫做拉格朗日点。欧拉于1767 年推算出前
三个拉格朗日点，拉格朗日于1772 年推导证明剩下两个。

</details>



## Page 9


![Page 9](Book4_Ch18_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
在L1 ~ L5这五个点任意一点放置质量可以忽略不计的第三个天体，使其和另外两个天体以相
同模式运转，这就是所谓的三体问题 (three-body problem)。

L1
L2
L3
L4
L5

图 7. 五个拉格朗日点

实际情况，第三天体不可能在拉格朗日点保持相对静止；人造卫星一般会围绕拉格朗日点附
近运转，完成观测或中继等任务，以节省大量燃料。
嫦娥二号完成探月任务后，专门飞往“日-地”拉格朗日L2点进行科学探测。我国探月时用
到的鹊桥中继星就是绕“地-月”拉格朗日L2点运转。詹姆斯·韦伯空间望远镜绕“日-地”拉格
朗日L2点运转。
之所以聊到这个话题是因为图 7 所示拉格朗日点、引力场等高线图和驻点、极值、梯度向量
场这些概念都有密切的关系。

18.3 线性等式约束
下面用一个简单例子来解释上一节介绍的等式约束优化问题。
给定一个优化问题如下：

( )
( )
2
2
1
2
1
2
argmin
subject to:
1
0
f
x
x
h
x
x
=
+
=
+
−=
x
x
x

(9)
这是一个二次规划问题，含一个线性等式约束条件h(x) = 0。

</details>



## Page 10


![Page 10](Book4_Ch18_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
利用矩阵运算，(9) 可以写成：

( )
( )
2
T
2
T
argmin
1
subject to:
1
0
1
f
h
=
=

=
−=


x
x
x x
x
x
x

(10)
根据上一章内容，请大家自行计算两个函数的梯度向量。
图 8 所示为h(x) 梯度向量场。观察图像，我们发现h(x) = 0 对应一条直线，直线上不同点处
的梯度向量均垂直于该直线。

x1
2
1
0
 1
 2
2
1
0
 1
 2
x2
h(x) = 0

图 8. h(x) 梯度向量场

如图 9 所示，x1x2平面上，目标函数f(x) 的等高线是一组同心圆。等式约束条件 x1 + x2 – 1 = 0
对应图中黑色直线。优化解只能在x1 + x2 – 1 = 0 限定的直线上选取。
图 9 中，黄色箭头代表h(x) 梯度方向，图中的黑色箭头是f(x) 梯度向量场。当同心圆和等式
约束相切于A 点，f(x) 取得最小值。显然，A 点处f(x) 和h(x) 梯度方向一致，或称平行。
黑色直线 (h(x) = 0) 上任何偏离A 点位置都会导致目标函数f(x) 增大。


</details>



## Page 11


![Page 11](Book4_Ch18_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
x1
2
1
0
 1
 2
2
1
0
 1
 2
x2
2
2
1
2
 (contour level)
x
x
c
+
=
A

图 9.拉格朗日算子求解二次规划，极值点A 处f(x) 和 h(x) 梯度同向，λ 小于0

拉格朗日函数
构造拉格朗日函数L(x, λ)：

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
1
L
x
x
x
x

=
+
+
+
−
x

(11)
构造下列偏导为0 等式组并求解 (x1, x2, λ)：

(
)
(
)
(
)
1
1
1
2
2
2
1
2
,
1
2
0
2
,
1
2
0
2
1
,
1
0
L
x
x
x
L
x
x
x
L
x
x










=
+
=

=







=
+
=

=





= −





=
+
−=



x
x
x

(12)
λ 为负值，这说明在优化解处，梯度
( )
f

x 和梯度
( )
h

x 同向。
将λ = −1 代回 (11) 得到如图 10 所示的拉格朗日函数L(x, λ = −1) 平面等高线。图 10 中我们发现
L(x, λ = −1) 最小值位置就是 (12) 的优化解。
从图像角度，我们将图 9 这个含有线性等式约束的优化问题转化成图 10 这个无约束优化问题。


</details>



## Page 12


![Page 12](Book4_Ch18_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
x1
2
1
0
 1
 2
2
1
0
 1
 2
x2
A

图 10. 拉格朗日函数平面等高线

另外一种记法
前文提过，很多文献λ 前采用负号，拉格朗日函数L(x, λ) 则为：

(
)
( )
( )
,
L
f
h


=
−
x
x
x
(13)
L(x, λ) 对x 和λ 偏导为0 对应等式组为：

(
)
(
)
( )
( )
(
)
(
)
( )
,
,
,
,
0
L
L
f
h
L
L
h









=
= 
−
=





=
=
=



x
x
x
x
x
0
x
x
x
x

(14)
这种拉格朗日函数构造，若梯度
( )
f

x 和梯度
( )
h

x 同向，λ 为正值。如果梯度
( )
f

x 和梯
度
( )
h

x 反向，λ 为负值。不管λ 前是正还是负，都不会影响结果。本章后续也会使用 (13) 这种
形式。

18.4 非线性等式约束
本节再看一个线性规划问题实例，它约束条件为非线性等式约束：

( )
( )
1
2
2
2
1
2
argmin

subject to:
1
0
f
x
x
h
x
x
=
+
=
+
−=
x
x
x

(15)
图 11 所示为，f(x) 和h(x) = 0 梯度向量场。大家自己是否能够根据图 11 梯度向量之间的关系，
判断 (15) 极大值和极小值位置。

</details>



## Page 13


![Page 13](Book4_Ch18_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

x1
2
1
0
 1
 2
2
1
0
 1
 2
x2
A
B

图 11. f(x) 和h(x) = 0 梯度向量场

拉格朗日函数
构造拉格朗日函数L(x, λ) 如下：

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
1
L
x
x
x
x


=
+
+
+
−
x

(16)
根据偏导为0 构造如下等式组：

(
)
(
)
(
)
1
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
2
1
2
,
1
1
2
0
2
,
1
1
2
0
2
1
0
,
1
0
L
x
x
x
L
x
x
x
x
x
L
x
x











= +
=

= −







= +
=

= −





+
−=





=
+
−=



x
x
x

(17)
根据上述等式组构造λ 等式，并求解λ：

2
2
1
1
2
1
0

2
2
2







+
−=

= 









(18)
λ 取正值获得最小值：

</details>



## Page 14


![Page 14](Book4_Ch18_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
2
2
2
2
2
2
2
x
x


= −



= −



=



(19)
λ 取负值获得最大值。
图 12 所示为拉格朗日函数L(x,
2 2
=
) 对应的平面等高线图。同样，利用拉格朗日乘子
法，我们将如图 11 所示的含有非线性等式约束的优化问题，转化成如图 12 所示的无约束优化问
题。
x1
2
1
0
 1
 2
2
1
0
 1
 2
x2
A

图 12. 拉格朗日函数等高线

18.5 不等式约束
本节介绍如何用KKT (Karush-Kuhn-Tucker) 条件将本章前文介绍的拉格朗日乘子法推广到不
等式约束问题。
给定如下不等式约束优化问题：

( )
( )
argmin

subject to:
0
f
g

x
x
x

(20)
其中，f(x) 和 g(x) 为连续函数。

几何视角

</details>



## Page 15


![Page 15](Book4_Ch18_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
如图 13 所示，黑色曲线和图 5 一样，代表等式情况，即g(x) = 0。图 13 中浅蓝色区域代表
g(x) < 0 情况。
优化解x 出现位置有两种情况：第一种情况，x 出现在边界上 (黑色线)，约束条件有效，如
图 13 (a)；第二种情况，x*出现在不等式区域内 (浅蓝色背景)，约束条件无效，如图 13 (b)。

( )
f

x
f(x)
g(x) = 0
( )
h

x
f(x)
(a)
(b)
g(x) < 0

图 13. 不等式约束条件下拉格朗日乘子法两种情况

在图 13(a) 中，第一种情况等价于图 5 讨论情况，即g(x) = 0 成立。
在图 13(b) 中，优化解x 出现在g(x) < 0 蓝色区域内。对于凸函数，如果在优化解的邻域内
f(x) 有连续的一阶偏导数，可以直接通过
( )
f

x  = 0 获得优化解，此时λ 为0。这种情况，含约束
优化问题直接变成为无约束问题。
结合上述两种情况，λg(x) = 0 恒成立。也就是说，要么g(x) = 0 (图 13(a))，要么λ = 0 (图
13(b))。

判断极值点性质
进一步讨论图 13 (a) 对应的情况。如图 14 所示，不等式内部区域g(x) < 0，而边界g(x) = 0。
而黑色边界外，g(x) > 0。因此，在黑色边界g(x) = 0 上，梯度向量指向区域外部。

</details>



## Page 16


![Page 16](Book4_Ch18_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
g(x) = 0
g(x) > 0
g(x) < 0

图 14. 不等式约束梯度方向

图 15 所示为
( )
f

x 和梯度
( )
g

x 反向和同向两种情况。
图 15 (a) 中，A 点处，f(x) 梯度
( )
f

x 是黑色箭头，指向右上方。而A 点处，g(x) 梯度
( )
g

x 是橙色箭头，和
( )
f

x 同向。A 点为g(x) ≤ 0 不等式条件约束下 f(x) 极大值。
图 15(b)中，B 点处，
( )
f

x 和
( )
g

x 方向相反，也就是λ > 0。B 点是g(x) ≤ 0 不等式条件约
束下 f(x) 极小值。
f(x)
( )
f

x
( )
g
x
(a)
(b)
f(x)
( )
f

x
( )
g
x
A
B

图 15. 梯度向量同方向和反方向

KKT 条件
结合以上讨论，对于g(x) ≤ 0 不等式条件约束下 f(x) 最小值问题，构造如下拉格朗日函数 L(x,
λ)：

</details>



## Page 17


![Page 17](Book4_Ch18_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
( )
( )
,
L
f
g


=
+
x
x
x
(21)
极小点x 出现位置满足以下条件：

( )
( )
( )
( )
0
0
0
0
f
g
g
g




+ 
=






=

x
x
x
x

(22)
以上这些条件合称KKT 条件。

合并两类约束条件
在不等式 g(x) ≤ 0 及等式约束h(x) = 0 条件下，构造最小化f(x) 优化问题：

( )
( )
( )
arg min

subject to:
0,
0
f
g
h

=
x
x
x
x

(23)
构造拉格朗日函数：

(
)
( )
( )
( )
,
h
g
L
f
h
g



=
+
+
x
x
x
x
(24)
KKT 条件如下：

( )
( )
( )
( )
( )
( )
0
0
0
0
0
h
g
g
g
f
h
g
h
g
g





+

+

=


=








=

x
x
x
x
x
x

(25)

多个约束条件
有以上讨论，把 (25) 推广到多个等式约束和多个不等式约束情况。
对于如下优化问题：

( )
( )
( )
argmin

0,
1,...,
subject to:
0,
1,...,
i
j
f
h
i
n
g
j
m

=
=


=

x
x
x
x

(26)
构造如下拉格朗日函数：

</details>



## Page 18


![Page 18](Book4_Ch18_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
( )
( )
( )
,
,
,
h i
i
g j
j
L
f
h
g



=
+
+


x
x
x
x
(27)
(27) 对应的KKT 条件如下：

(
)
( )
( )
( )
,
,
,
,
0
0
0
0
0,
x
i
j
g j
g j
j
L
h
g
g
j





=

=








=


x
x
x
x

(28)

18.6 再谈特征值分解：优化视角
这一节介绍一些线性代数中会遇到的含约束优化问题。利用拉格朗日乘子法，它们最终都可
以用特征值分解求解。

第一个优化问题
给定如下优化问题：

T
T
argmax
subject to:
1
=
v
v Av
v v

(29)
其中，A 为对称矩阵，列向量v 为优化变量。优化问题的等式约束条件是v 为单位向量。
构造拉格朗日函数：

(
)
(
)
T
T
,
1
L

=
−
−
v
v Av
v v

(30)
注意，为了满足特征值分解常用记法，(30) 中λ 前采用负号。
L(v, λ) 对v 偏导为0，得到等式：

(
)
,
2
2
L



=
−
=

v
Av
v
0
v

(31)
整理得到：


=
Av
v
(32)
最大化问题中，最优解为λmax，特征向量v 对应矩阵A 最大特征值λmax。
如果是最小化问题，即：

</details>



## Page 19


![Page 19](Book4_Ch18_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
T
argmin
subject to:
1
=
v
v Av
v v

(33)
最优解特征向量v 对应矩阵A 最小特征值λmin。
此外，(29) 约束条件也可以写成：

2
2
2
1,
1
=
=
v
v

(34)

第二个优化问题
给定如下优化问题：

T
T
argmax

x 0
A
x
x
x x
(35)
上式中，A 为已知数据矩阵，x 为优化变量。注意，xTx 在分母上，因此x 不能为零向量x。
这就是本书第14 章讲的瑞利商。上述优化问题等价于 (29)。本书前文多次强调过，上式分子、分
母都是标量。
类似 (35)，最小化优化问题：

T
T
argmin

x 0
x Ax
x x
(36)
上式等价于 (33)。
第三个优化问题
给定优化问题：

T
T
argmax
subject to:
1
=
v
v Av
v Bv

(37)
构造拉格朗日函数：

(
)
(
)
T
T
,
1
L


=
−
−
v
v Av
v Bv

(38)
L(v, λ) 对v 偏导为0，得到等式：

(
)
,
2
2
0
L



=
−
=

v
Av
Bv
v

(39)
整理得到：


=
Av
Bv
(40)
如果B 可逆，上式相当于对B−1A 进行特征值分解。特别地，当B = I 时对应 (29)。

</details>



## Page 20


![Page 20](Book4_Ch18_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
第四个优化问题
给定优化问题：

T
T
argmax

x 0
x Ax
x Bx
(41)
上式实际上是瑞利商的一般式。这个优化问题等价于 (37)。一般情况，矩阵B 为正定，这样

x
0 时，
T
0

x Bx
。
令：

1
2
−
=
x
B
y
(42)
代入 (41) 中的目标函数，得到：

T
1
1
2
2
1
1
T
T
2
2
T
T
1
1
2
2
−
−
−
−
−
−











=












B
y
A B
y
y B
AB
y
y y
B
y
B B
y

(43)
如果B 为正定矩阵，B 的特征值分解可以写成：

T
=
B
VΛV

(44)
而
1
2
−
B
为：

1
1
T
2
2
−
−
=
B
VΛ V
(45)
请大家自己将 (45) 代入 (43)，并完成推导。

第五个优化问题
给定优化问题：

argmin
subject to:
1
=
v
Av
v

(46)
(46) 也等价于：

T
T
T
argmin
subject to:
1
=
v
v A Av
v v

(47)
(46) 还等价于：

</details>



## Page 21


![Page 21](Book4_Ch18_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

2
T
T
T
argmin


=






x 0
Ax
x A Ax
x
x x

(48)
注意，x 不能是零向量0。
(46) 也等价于：

argmin

x 0
Ax
x

(49)
式中，对A 是否为对称矩阵没有限制，因为ATA 为对称矩阵。对ATA 的特征值分解，便可以
解决这个优化问题。这个优化问题实际上就是我们要在本章后文要讨论的SVD 分解的优化视角。

18.7 再谈SVD：优化视角
本节从优化视角再讨论SVD 分解。

从投影说起
如图 16 所示，数据矩阵X 中任意行向量x(i) 在v 上投影，得到标量投影结果为y(i)：

( )
( )
i
i
y
=
x v

(50)
其中，v 为单位向量。
n data points
Original data, X
n × D
@
=
D × 1
v
D features
x(i)
y(i)
y
n × 1

图 16. 数据矩阵X 中任意行向量x(i) 在v 上投影
如图 17 所示，y(i) 就是x(i)在v 上坐标，h(i) 为x(i) 到v 的距离。

</details>



## Page 22


![Page 22](Book4_Ch18_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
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
v
θ
x(i)
y(i)
h(i)
X
y = Xv

图 17. x(i) 在v 上投影

整个数据矩阵X 在v 上投影得到向量y：

=
Xv
y
(51)
数据矩阵X 对应图 17 中的圆点 ●，y 对应图 17 中的叉 ×。

构造优化问题
从优化问题角度，SVD 分解等价于最大化y(i) 平方和：

( )
(
)
2
1
max
n
i
i
y
=
v

(52)
上式相当于，最小化h(i) 平方和：

( )
(
)
2
1
min
n
i
i
h
=

(53)
而如下几个式子等价，

( )
(
)
(
) (
)
2
2
T
T
T
T
2
1
n
i
i
y
=
=
=
=
=

G
y
y y
Xv
Xv
v X X v
(54)
大家是否看到了 (48) 的影子。
构造如下优化问题：

T
T
1
T
argmax
       subject to:
1
=
=
v
v
v X Xv
v v

(55)

</details>



## Page 23


![Page 23](Book4_Ch18_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
上式中，X 为已知数据矩阵，v 为优化变量。
(55) 等价于：

T
T
1
T
argmax
=
v
v X Xv
v
v v

(56)
利用L2范数，(55) 还等价于：

1
argmax
       subject to:
1
=
=
v
v
Xv
v

(57)
(55) 也等价于：

argmax

x 0
Xx
x

(58)
上式中，x 为优化变量。
对X 进行奇异值分解得到的最大奇异值s1满足：

( )
(
)
2
1
1
1
1
2
1
n
i
i
s
y
=
=
=
= 
Xv
y

(59)
其中，Xv1 = y1。也就是说，奇异值s1代表，X 行向量在v 方向上投影结果y 的模的最大值。
格拉姆矩阵XTX 最大特征值λ1满足：

( )
(
)
2
2
2
2
1
1
1
1
1
2
2
1
n
i
i
s
y

=
=
=
=
= 
Xv
y

(60)
请大家格外注意理解这个优化视角，它阐释了奇异值分解的内核。

顺序求解其他右奇异向量
确定第一右奇异向量v1之后，我们可以依次构造类似如下优化问题求解其他右奇异向量：

2
1
argmax
       subject to:
1,
=
=
⊥
v
v
Xv
v
v
v

(61)
上式等价于：

T
T
2
1
argmax
       subject to:
1,
=
=
⊥
v
v
v X Xv
v
v
v

(62)


</details>



## Page 24


![Page 24](Book4_Ch18_images/page24.png)


<details>
<summary>页面文字内容</summary>

Page 24  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
中心化数据
数据矩阵X 中每一列数据xj分别减去本列均值可以得到中心化数据Xc。利用广播原则，X 减
去行向量E(X) 得到Xc：

(
)
E
c =
−
X
X
X
(63)
特别强调，SVD 分解中心化数据Xc得到的结果一般不同于SVD 分解原数据矩阵X。
如图 18 所示，中心化数据Xc在v 上投影得到向量yc：

c
c
=
X v
y
(64)
图 18 对应的优化问题为：

_1
argmax
       subject to:
1
c
c
=
=
v
v
X v
v

(65)
Xc的最大奇异值sc_1为：

_1
_1
c
c
c
s
= X v

(66)
也就是说，sc_1的平方为Xc所有点在vc_1方向上标量投影的平方值之和的最大值：

( )
(
)
(
) (
)
(
)
(
)
2
2
2
2
T
1
_1
2
2
1
T
T
T
T
_1
_1
_1
_1
_1
_1
1
1
n
i
c
c
c
c
c
c
i
c
c
c
c
c
c
c
c
c
c
n
s
y
n
=
−
=
=
=
=
=
=
=
−

Σ
X v
y
y
y
X v
X v
v
X
X v
v
Σv

(67)
相信大家已经注意到上式中的协方差矩阵。大家可能会对 (67) 感到困惑，SVD 分解怎么和协
方差矩阵Σ 扯到一起？这是本书最后三章要回答的问题。

( )i
cx
Project
v
( )i
cy


</details>



## Page 25


![Page 25](Book4_Ch18_images/page25.png)


<details>
<summary>页面文字内容</summary>

Page 25  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 18. 中心化数据在v 上投影

18.8 矩阵范数：矩阵 → 标量，矩阵“大小”
有了上一节的优化视角，本节要介绍几种机器学习算法中常用的矩阵范数 (matrix norm)。矩
阵范数相当于向量范数的推广。本书第3 章讲过向量范数代表某种“距离”，计算向量范数是某种
“向量 → 标量”映射。
类似向量范数，矩阵范数也是某种基于特定规则的“矩阵 → 标量”映射。矩阵范数也从不同角
度度量了矩阵的“大小”。

矩阵p-范数
形状为m × n 矩阵A 的p-范数定义为：

0
max
p
p
p

=
x
Ax
A
x

(68)
大家是否已经看到类似 (49) 的形式。
本节内容以如下矩阵A 为例：

3 2
0
1
1
1
1
0
m n






= 





A

(69)

矩阵1-范数
矩阵A 的1-范数，也叫列元素绝对值之和最大范数 (maximum absolute column sum norm)，具
体定义如下：

,
1
1
1
max
m
i j
j n i
a

=
=

A

(70)
(69) 给出的矩阵A 有2 列，先计算每一列元素绝对值之和，然后再取出其中最大值。这个最
大值就是矩阵A 的1-范数：

(
)
(
)
1
max 0 1 1,1 1
0
max 2,2
2
=
+ +
+ +
=
=
A

(71)

矩阵∞-范数

</details>



## Page 26


![Page 26](Book4_Ch18_images/page26.png)


<details>
<summary>页面文字内容</summary>

Page 26  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
矩阵A 的∞-范数，也叫行元素绝对值之和最大范数 (maximum absolute row sum norm)，具体
定义如下：

,
1
1
max
n
i j
i m j
a


=
=

A

(72)
(69) 给出的矩阵A 有3 行，先计算每一行元素绝对值之和，然后再取出其中最大值。这个最
大值就是矩阵A 的∞-范数：

(
)
(
)
max 0 1,1 1,1
0
max 1,2,1
2
=
+
+
+
=
=
A

(73)

矩阵2-范数
矩阵A 的2-范数就要用 (49) 这个优化问题。矩阵A 的2-范数具体定义如下：

1
1
2
0
max
s


=
=
=
x
Ax
A
x

(74)
根据本章前文所讲，
2
A
对应A 奇异值分解中最大奇异值
1
3
s =
。本书第11 章手算过矩阵
A 的奇异值分解。
2
A
也是A 的格拉姆矩阵ATA 特征值分解中最大特征值的平方根
1
3
=
。

矩阵F-范数
本节介绍的最后一个范数叫弗罗贝尼乌斯范数 (Frobenius norm)，简称F-范数，对应定义为：

2
,
1
1
m
n
i j
F
i
j
a
=
=
= 
A

(75)
矩阵A 的F-范数就是矩阵所有元素的平方和，再开方。
(69) 给出的矩阵A 有6 个元素，计算它们的平方和、再开方就是A 的F-范数：

2
2
2
2
2
2
0
1
1
1
1
0
4
2
F =
+
+
+
+
+
=
=
A

(76)
本书第5 章介绍过矩阵A 的所有元素平方和就是A 的格拉姆矩阵的迹，即：

(
)
2
T
,
1
1
tr
m
n
i j
F
i
j
a
=
=
=
=

A
A A
(77)
根据本书第13 章介绍过矩阵的迹等于其特征值之和，这样我们又得到了F-范数另一个计算
方法：

</details>



## Page 27


![Page 27](Book4_Ch18_images/page27.png)


<details>
<summary>页面文字内容</summary>

Page 27  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
2
T
,
1
1
1
tr
m
i
n
i j
F
i
i
j
n
a

=
=
=
=
=
=


A
A A

(78)
其中，
1
n
i
i

=
为
T
A A 的特征值之和。A 的形状为m × n，因此
T
A A 的形状为n × n。所以，
T
A A 有n 个特征值。一些教材会把
1
n
i
i

=
求和上限写成min(m, n)，即：

(
)
min
,
1
m n
F
i
i

=
=

A

(79)
这是因为格拉姆矩阵
T
A A 非0 特征值最多就min(m, n)。如果A 非满秩，非0 特征值更少。
(69) 给出的矩阵A 格拉姆矩阵
T
A A 有两个特征值1 和3，由此计算A 的F-范数：

1 3
4
2
F =
+
=
=
A

(80)
由于，
T
A A 的特征值和A 的奇异值存在等式关系
2
i
is
=
，(78) 还可以写成：

(
)
2
T
,
1
1
2
1
1
tr
n
n
i
i
i
i
m
n
i j
F
i
j
s
a

=
=
=
=
=
=
=
=



A
A A

(81)
对比 (74) 和 (81)，显然矩阵A 的2-范数不大于F-范数，即：

2
F

A
A

(82)

18.9 再谈数据正交投影：优化视角
本章最后从优化视角再谈数据正交投影。

正交投影
鸢尾花数据集的前两列构造数据矩阵X150 × 2。给定规范正交基 V = [v1, v2]，v1和横轴正方向夹
角为θ。
如图 19 所示，X 在v1方向标量投影结果为y1 = Xv1。y1为行数为150 的列向量，y1相当于X 在
v1方向的坐标。


</details>



## Page 28


![Page 28](Book4_Ch18_images/page28.png)


<details>
<summary>页面文字内容</summary>

Page 28  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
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
θ
v2
x(i)
y1
(i)
X
y1 = Xv1

图 19. X 在v1上投影

如图 20 所示，X 在v2方向标量投影结果为y2 = Xv2，y2则是X 在v2方向的坐标。

θ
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
x(i)
y2
(i)
X
y2 = Xv2

图 20. X 在v2上投影

向量特征、向量之间关系
作为列向量，y1和y2各自有其模 (|| y1 ||、|| y2 ||)，即向量长度。以y1为例，|| y1 ||2 写成：

</details>



## Page 29


![Page 29](Book4_Ch18_images/page29.png)


<details>
<summary>页面文字内容</summary>

Page 29  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
2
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
1
1
1
2 =
=
=
=
G
y
y y
Xv
Xv
v
X X v
v Gv
(83)
y1和y2的向量内积 (<y1, y2>)、夹角 (cos(y1, y2))、夹角的余弦值 (angle(y1, y2)) 可以用来度量y1
和y2之间关系，即：

(
)
(
)
T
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
2
,
,   cos
,
,   angle
,
arccos



=

=
=
=






y
y
y
y
y y
y
y
y y
y y
y y
y
y
y
y

(84)
观察图 19 和图 20，不难发现y1和y2两个列向量随θ 变化。也就是说，上述几个量值都会随着
θ 变化。有了变化，就会有最大值、最小值，这就进入了优化视角。
进一步，将y1和y2写成 Y = [y1, y2] = XV，Y 格拉姆矩阵可以写成：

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
X
Y
X
G
G
Y Y
XV
XV
V
X XV
V G V
(85)
将 V = [v1, v2] 代入 (85)，展开得到：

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
2
T
T
T
2
2
1
2
2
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



X
X
Y
X
X
X
X
v
v G v
v G v
G
V G V
G
v
v
v
v G v
v G v

(86)
这个格拉姆矩阵集成了y1和y2各自长度 (模)、相互关系 (向量相对夹角) 两方面信息。

统计视角
从统计视角来看，如图 21 所示，数据矩阵X 在规范正交基 [v1, v2] 投影的结果为y1和y2，它俩
无非就是两列各自含有150 样本数据的集合。


</details>



## Page 30


![Page 30](Book4_Ch18_images/page30.png)


<details>
<summary>页面文字内容</summary>

Page 30  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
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
θ
v2
X
y1 = Xv1
E(X)
E(X)v2
v2
TΣXv2
E(X)v1
v1
TΣXv1
y2 = Xv2

图 21. X 在 [v1, v2] 上投影，统计视角

y1和y2肯定都有自己统计量，比如均值 (E(y1)、E(y2))、方差 (var(y1)、var(y2))、标准差
(std(y1)、std(y2))。
而y1和y2之间也存在协方差 (cov(y1, y2))、相关性系数 (corr(y1, y2)) 这两个重要的统计量。
而上述统计度量值同样随着θ 变化。图 22 和图 23 展示一系列重要统计运算，下面逐个来说。
y1和y2均值 (期望值) E(y1)和E(y2)为：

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
1
1
2
2
2
E
E
E
,   E
E
E
=
=
=
=
y
Xv
X v
y
Xv
X v
(87)
这相当于数据质心 E(X) = [E(x1), E(x2)] 分别向v1和v2投影。


</details>



## Page 31


![Page 31](Book4_Ch18_images/page31.png)


<details>
<summary>页面文字内容</summary>

Page 31  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
X
v1
v2
y1 = Xv1
E(X)
E(y1) = E(X)v1
var(y1) = v1
TΣXv1

图 22. y1的统计特征
X
y2 = Xv2
E(y2) = E(X)v2
var(y2) = v2
TΣXv2
v1
v2
E(X)

图 23. y2的统计特征
y1和y2的方差var(y1) 和var(y2) 分别为：

(
)
(
)
T
T
1
1
1
2
2
2
var
,   var
=
=
X
X
y
v Σ v
y
v
Σ v
(88)
其中，ΣX为数据矩阵X 的协方差矩阵。
y1和y2的协方差分别为：

(
)
(
)
T
T
1
2
1
2
2
1
2
1
cov
,
cov
,
=
=
=
X
X
y y
v Σ v
y
y
v
Σ v
(89)
特别地，将y1和y2写成 Y = [y1, y2]，Y 的协方差矩阵可以写成：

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
T
T
T
1
1
2
T
1
1
1
2
1
1
2
T
T
T
2
1
2
2
1
2
2
2
var
cov
,
cov
,
var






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






X
X
Y
X
X
X
X
y
y y
v Σ v
v Σ v
v
Σ
Σ
v
v
V Σ V
y
y
y
v
Σ v
v
Σ v
v

(90)
比较 (86) 和 (90)，我们发现协方差矩阵和格拉姆矩阵存在大量相似性。本书最后三章和
《概率统计》还会继续深入讨论这一话题。
优化视角、连续变化
下面，我们用图 24 这展示本节前文介绍的有关y1和y2各种量化指标随θ 变化。容易发现，
其中部分曲线类似三角函数，这难道是个巧合？我们将会在《统计至简》一册回答这个问题。

</details>



## Page 32


![Page 32](Book4_Ch18_images/page32.png)


<details>
<summary>页面文字内容</summary>

Page 32  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
0°
45°
90°
135°
180°
225°
270°
315°
360°
E(y1), E(y2)
8
0
 8
E(y1)
E(y2)
<y1, y2>
4000
 4000
y1 y2
0
y1 y2
y1 y2
y1 y2
cos(y1, y2)
 1.0
1.0
0.0
angle(y1, y2)
180°
0°
90°
y1 y2
y1 y2
y1 y2
y1 y2
A
B
C
D
E
F
G
H
var(y1), var(y2)
var(y1) + var(y2) = 0.8756
1.0
0.0
var(y1)
var(y2)
||y1|| + ||y2||
||y1||, ||y2||
120
0
||y1||
||y2||
||y1||2 + ||y2||2 =  6654.24
||y1||2, ||y2||2
7000
0
corr(y1, y2)
 1.0
1.0
0.0
Uncorrelated
Uncorrelated
Uncorrelated
cov(y1, y2)
 0.3
0.0
0.3
std(y1), std(y2)
1.5
0.0
std(y1)
std(y2)

图 24. y1和y2各种量化关系随θ 变化

</details>



## Page 33


![Page 33](Book4_Ch18_images/page33.png)


<details>
<summary>页面文字内容</summary>

Page 33  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

请大家注意图 24 中两组θ 位置A、C、E、G 和B、D、F、H。
当θ 位于A、C、E、G 时，|| y1 ||2 和 || y2 ||2 取得极值，这四个位置对应y1和y2垂直，即 y1 ⊥
y2。
特别值得注意的是，不管θ 怎么变，|| y1 ||2和|| y2 ||2之和为定值：

2
2
2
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
1
2
1
1
2
2
2
2
2
2
6654.24
+
=
+
=
=
+
=
+
y
y
y y
y
y
x
x
x x
x
x
(91)
这是因为矩阵迹的重要性质——tr(AB) = tr(BA)，即：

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
tr
tr
tr
tr
tr


=
=
=
=




Y
X
X
X
X
I
G
V G V
V G
V
VV G
G

(92)
GY的迹为：

T
T
2
2
T
T
1
1
1
2
1
1
2
2
1
2
T
T
2
2
2
1
2
2
tr







=
+
=
+










Y
G
y y
y y
y y
y
y
y
y
y
y
y
y

(93)
而GX的迹为：

T
T
2
2
T
T
1
1
1
2
1
1
2
2
1
2
T
T
2
2
2
1
2
2
tr







=
+
=
+










X
G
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

(94)
特别地，如果 (92) 中V 来自于特征值分解，则 (93) 等于GX的两个特征值之和：

T
T
T
T
1
1
2
2
1
1
2
2
1
2


+
=
+
=
+
y y
y
y
x x
x
x

(95)
当θ 位于B、D、F、H 时，var(y1) 和 var(y2) 取得极值，对应y1和y2线性无关，即相关性系数
为0，不同于 y1 ⊥ y2。
同样值得注意的是，不管θ 怎么变，var(y1) 和 var(y2) 之和为定值：

(
)
(
)
1
2
var
var
0.8756
+
=
y
y

(96)
利用迹运算，同样得出类似结论，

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
tr
tr
tr
tr
tr


=
=
=
=




Y
X
X
X
X
I
Σ
V Σ V
V Σ
V
VV
Σ
Σ

(97)
ΣY的迹为：

</details>



## Page 34


![Page 34](Book4_Ch18_images/page34.png)


<details>
<summary>页面文字内容</summary>

Page 34  |  Chapter 18 拉格朗日乘子法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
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
var
cov
,
tr
var
var
cov
,
var







=
+










Y
G
y
y y
y
y
y
y
y

(98)
而ΣX的迹为：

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
1
2
1
2
2
1
2
var
cov
,
tr
var
var
cov
,
var







=
+










X
G
x
x x
x
x
x
x
x

(99)
也就是说：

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
var
var
var
var
0.8756
+
=
+
=
y
y
x
x

(100)
这一点非常重要，大家将会在主成分分析看到它的应用。

约束条件影响优化问题解的位置。拉格朗日乘子法可以把有约束优化问题转化为无约束优化
问题。本章分别从等式约束和不等式约束两方面来展开。需要大家格外注意的是，如何利用梯度
向量理解拉格朗日乘子法？此外，对于不等式约束，KKT 条件中每个式子背后的数学思想是什
么？
本章又从优化视角深入讨论了特征值分解、SVD 分解。请大家特别注意，SVD 分解中，分解
对象可以分别为原始数据矩阵、中心化数据矩阵，甚至是z 分数。它们的SVD 分解结果有着很大
差异。本书最后还会深入探讨，请大家留意。
本章最后从优化视角回顾了数据正交投影，建立了向量和统计描述之间的关系，这是本书最
后四章要涉及的话题。

图 25. 总结本章重要内容的四幅图


</details>
