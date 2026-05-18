# Book4_Ch09_正交投影__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch09_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
9
Orthogonal Projection
正交投影
应用几乎无处不在

数学好比给了人类第六感。
Mathematics seems to endow one with something like a new sense.
—— 查尔斯·达尔文 (Charles Darwin)  |  进化论之父  |  1809 ~ 1882

◄
numpy.random.randn() 生成满足正态分布的随机数
◄
numpy.linalg.qr() QR 分解
◄
seaborn.heatmap() 绘制热图


</details>



## Page 2


![Page 2](Book4_Ch09_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

标量投影
向量内积
矩阵乘法
向量夹角
向量投影
和标量投影的关系
在横轴、纵轴上投影分量
在任意方向上向量投影
正交矩阵
定义
规范正交基
常见正交矩阵实例
正交矩阵线性变换
向量长度不变
向量夹角不变
行列式值
投影视角看镜像
回归
一元线性回归
多元线性回归
多项式回归
帽子矩阵，更一般的正交投影
正交投影
格拉姆-施密特正交化


</details>



## Page 3


![Page 3](Book4_Ch09_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
9.1 标量投影：结果为标量

正交
打个比方，正交投影 (orthogonal projection) 类似正午头顶阳光将物体投影到地面上，如图 1 所
示。此时，假设光线之间相互平行和地面垂直。

Projection
x
v
θ
z
x   z

图 1. 正交投影的意义

把列向量x 看成是一根木杆，而列向量v 方向代表地面水平方向。x 在v 方向上的投影结果为
z。向量z 的长度 (向量模) 就是x 在v 方向上的标量投影 (scalar projection)。
令，标量s 为向量z 的模。
由于z 和非零向量v 共线，因此z 与v 的单位向量共线，它们之间的关系为：

s
=
v
z
v
(1)
很明显，如图 1 所示，x – z 垂直于v，因此两者向量内积为0：

(
)
0
−

=
x
z
v

(2)
用矩阵乘法，(2) 可以写成，

(
)
T
0
−
=
x
z
v

(3)
将 (1) 代入 (3) 得到：

</details>



## Page 4


![Page 4](Book4_Ch09_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
0
s


−
=






v
x
v
v

(4)
(4) 经过整理，得到s 的解析式，也就是x 在v 方向上的标量投影为：

T
s = x v
v

(5)
上式可以写成如下几种形式：

T
T
,
s


=
=
=
=
= x v
x v
v x
x v
v x
v
v
v
v
v

(6)
注意，x 和v 为等行数列向量。
特别地，如果v 本身就是单位向量，(6) 可以写作：

T
T
,
s =
=
=

=

=
x v
v x
x v
v x
x v
(7)
本系列丛书，一般会用e、v、u 等代表单位向量。

向量夹角
下面介绍如何从向量夹角入手推导标量投影。
如图 1 所示，向量x 和v 的相对夹角为θ，这个夹角的余弦值cosθ 可以通过下式求解：

T
T
cos
,



=
=
=
=
=
x v
v x
x v
v x
x v
x v
x v
x
x
v
v
x v
(8)
而x 在v 方向上的标量投影s 便是向量x 的模乘cosθ：

T
T
,
cos
s



=
=
=
=
=
=
x v
v x
x v
v x
x
v
v
v
x
v
v
v

(9)
这样，我们便得到和 (6) 一致的结果。

9.2 向量投影：结果为向量
相对标量投影，我们更经常使用向量投影 (vector projection)。
顾名思义，向量投影就是标量投影结果再乘上v 的方向，即s 乘以v 的单位向量。因此，x 在
v 方向上的向量投影实际上就是 (1)，即：

</details>



## Page 5


![Page 5](Book4_Ch09_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
T
T
2
T
T
proj
s



=
=
=
=
=
=


v
v
x v
v x
x v
x v
v x
x
v
v
v
v
v
v
v v
v v
v v
v v
v

(10)
用尖括号<>表达标量积，x 在v 方向上的向量投影可以记做：

( )
,
proj
,
=
v
x v
x
v
v v

(11)
特别地，如果v 为单位向量，x 在v 方向上的向量投影则可以写成：

( )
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
proj
,
=
=

=

=
=
v x
x v v
x v v
v x v
x v v
v x v
(12)

举个例子
实际上，获得平面上某一个向量的横、纵轴坐标，或者计算横、纵轴的向量分量，也是一个
投影过程。
下面看一个实例。给定如下列向量x，

4
3

= 

x

(13)
如图 2 所示，列向量x 既可以代表平面直角坐标系上的一点，也可以代表一个起点为原点 (0,
0)、终点为 (4, 3) 的向量。
Projection
x
i
proji(x)
j
projj(x)

图 2. x 向i 和j 投影
x 向单位向量 i = [1, 0]T方向上投影得到的标量投影为x 横轴坐标：

T
T
T
4
1
4
3
0

=
=
=


i x
x i

(14)
x 向单位向量 j = [0, 1]T方向上投影得到的标量投影就是x 纵轴坐标：

T
T
T
4
0
3
3
1

=
=
=


j x
x j

(15)

</details>



## Page 6


![Page 6](Book4_Ch09_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
x 在单位向量 i = [1, 0]T方向上向量投影就是x 在横轴上的分量：

( ) (
)
T
T
4
1
proj
4
3
0

=
=
=


i x
x i i
i
i
(16)
x 在单位向量 j = [0, 1]T方向上向量投影就是x 在纵轴上的分量：

( ) (
)
T
T
4
0
proj
3
3
1

=
=
=


j x
x j j
j
j
(17)
如果单位向量v 为，

4 5
3 5


= 



v

(18)
x 在v 方向上投影得到的标量投影为：

T
T
4
4 5
5
3
3 5


=
=
=




x v
x
(19)
如图 3 所示，可以发现，x 和v 实际上共线，也就是夹角为0°。这显然是个特例。
从向量空间角度来看，向量v 张起的空间为span(v)，这个向量空间维度为1。由于x = 5v，x
在span(v) 坐标为5。
x
v

图 3. x 向v 的投影

推导投影坐标
上一章在讲解线性变换时介绍过，点 (x1, x2) 在通过原点、切向量为τ [τ1, τ2]T 直线方向上正交
投影得到点的坐标 (z1, z2) 为：

</details>



## Page 7


![Page 7](Book4_Ch09_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

2
1
1
1
2
2
2
2
2
1
1
2
2
1
z
x
z
x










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
τ

(20)
下面利用本节知识简单推导 (20)。
x 在τ 方向上的向量投影为：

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
2
2
1
1
2
2
1
1
1
1
2
2
1
2
2
2
2
2
2
1
1
2
2
2
1
2
1
2
1
2
2
2
1
1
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
x
x
x
x
x
x




















+

=
=





+

+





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
+
+








x τ
z
τ
τ
τ
τ
τ
τ

(21)
注意，不做特殊说明的话，本书中“投影”都是正交投影。
图 4 所示为点A 向一系列通过原点、方向不同直线的投影坐标。
本书第7 章强调过，向量空间一定都通过原点。大家可能会问，空间某点朝任意直线或
超平面投影时，如果直线或超平面不通过原点，该如何计算投影点的坐标？这个问题将在本书第
19 章揭晓答案。

图 4. 点A 向一系列通过原点的直线投影

Bk4_Ch9_01.py 绘制图 4。

向量张量积：无处不在

</details>



## Page 8


![Page 8](Book4_Ch09_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
回过头再看 (12)，假设v 为单位列向量，(12) 可以写成如下含有向量张量积的形式：

( )
(
)
(
)
(
)
T
T
T
Scaler
Scaler
proj
=
=
=
=

v x
v x v
v v x
vv x
v
v x
(22)
我们称

v
v 为投影矩阵 (projection matrix)。
利用向量张量积，(21) 可以写成：

(
)
(
)
2
1
ˆ
ˆ


=

=

=







τ
τ
z
τ
τ x
x
τ
τ x
τ
τ
τ

(23)
其中，ˆτ 代表τ 的单位向量。
一般情况，数据矩阵X 中样本点的坐标值以行向量表达，X 向单位向量v 方向投影得到的标
量投影，即X 在span(v) 的坐标：

=
Z
Xv
(24)
X 向单位向量v 方向投影得到的向量投影坐标则为：

(
)
T
=
=

Z
Xvv
X v
v
(25)
请大家格外注意 (25)，我们下一章还要继续这个话题。此外，(25) 也是下一章要讨论的
核心运算。

9.3 正交矩阵：一个规范正交基
本章前文介绍的是朝一个向量方向投影，比如向量x 向v 方向投影，这可以视作x 向v 张起
的向量空间span(v) 投影。同理，向量x 也可以向一个有序基构造的平面/超平面投影。这个有序
基可以是正交基，可以是非正交基。
数据科学和机器学习实践中，最常用的基底是规范正交基。正交矩阵的本身就是规范正交
基。本节主要介绍正交矩阵的性质。

正交矩阵
满足下式的方阵V 为正交矩阵 (orthogonal matrix)：

T
V V
I
=

(26)
强调一下，V 为方阵是前提；否则即便满足上式也不能称之为正交矩阵。比如，如下长方形
矩阵A 也满足上式，但A 不是正交矩阵：

</details>



## Page 9


![Page 9](Book4_Ch09_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
2 2
2 2
2 2
2 2
0
1
2 2
2 2
1
2 2
2 2
0
0
0


−






=






−











I
A
A

(27)
但是，A 的列向量为单位向量、且两两正交，所以A = [a1, a2] 是规范正交基。
正交矩阵基本性质：

T
T
T
1
VV
V V
I
V
V −
=
=
=

(28)
(28) 中两式经常使用，必须烂熟于心。
举个实例，图 5 所示热图为一个4 × 4 正交矩阵V 和自己转置VT乘积为单位阵I。
I
V
VT
@
=
D × D
D × D
D × D
v1
v2
...
vD
v1
T
v2
T
...
vD
T

图 5. 正交阵V 和自己转置VT乘积为单位阵I
前文的例子
其实我们已经接触过几种正交矩阵。本书前文提到的如下两个矩阵都是正交矩阵：





1
2
1
2
3
1
2
2
2
2
2
2
,
1
3
2
2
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
V
v
v
W
w
w

(29)
(29) 中V 和W 都满足方阵和自身转置乘积为单位阵，即：

T
T
3
1
3
1
1
0
2
2
2
2
0
1
1
3
1
3
2
2
2
2
2
2
2
2
1
0
2
2
2
2
0
1
2
2
2
2
2
2
2
2



−








=
= 






−









−








=
= 






−






V V
W W

(30)

</details>



## Page 10


![Page 10](Book4_Ch09_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本书上一章讲过的矩阵R、T 和P 都是正交矩阵：

cos
sin
cos2
sin 2
,
,
sin
cos
sin
o
1
1
1
2
c s2
1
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


−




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
−








R
T
P

(31)
其中，R 代表旋转，T 代表镜像，P 是置换矩阵。也就是说，正交矩阵的几何操作可能对应
“旋转”、“镜像”、“置换”，或者它们的组合，比如“旋转 + 镜像”。

矩阵乘法第一视角展开
将 (26) 中矩阵V 写成一排列向量：



1,1
1,2
1,
2,1
2,2
2,
1
2
,1
,2
,
D
D
D D
D
D
D
D D
v
v
v
v
v
v
v
v
v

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




V
v
v
v

(32)
(26) 左侧可以写成：



T
1
T
2
1
2
T
T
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
=

V
v
v
v
v
v
V
v

(33)
(33) 展开得到：

T
T
T
1
1
1
2
1
T
T
T
2
1
2
2
2
T
T
T
1
2
T
1
0
0
0
1
0
0
0
1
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









=





V
v v
v v
v v
v v
v v
v v
v
v
v
v
v
v
V

(34)
大家应该已经意识到，(34) 就是VTV 矩阵乘法的第一视角。
VTV 主对角线结果为1，即，

2
T
1
1,2,...,
j
j
j
j
j
j
D
=

=
=
=
v v
v
v
v

(35)
也就是说，矩阵V 的每个列向量vj为单位向量。
(34) 主对角线以外元素均为0：

T
0,
v v
i
j
i
j
=


(36)
即V 中任意两个列向量两两正交，即垂直。

</details>



## Page 11


![Page 11](Book4_Ch09_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
至此，可以判定 {v1, v2, …, vD} 为规范正交基。写成有序基形式，就是矩阵V = [v1, v2, …,
vD]。V 张起一个D 维向量空间span(v1, v2, …, vD)，
D  = span(v1, v2, …, vD)。也就是说，[v1,
v2, …, vD] 是张起
D 无数规范正交基的一组。
顺便提一嘴，由于VTV = VVT = I，VT本身也是一个规范正交基。VT可以展开写成 VT = [v(1)T,
v(2)T, …, v(j)T]。

批量化计算向量模和夹角
此外，(34) 告诉我们“批量”计算一系列向量模和两两夹角的方式——格拉姆矩阵 (Gram
matrix)！
VTV 相当于V 的格拉姆矩阵，通过对 (34) 的分析，我们知道格拉姆矩阵包含原矩阵的所有向
量模、向量两两夹角这两类信息。
再举个例子，给定矩阵X，将其写成一组列向量X = [x1, x2, …, xD]。X 的格拉姆矩阵为：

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
G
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

(37)
借助向量夹角余弦展开G 中向量积：

1
1
1,1
1
2
1,2
1
1,
2
1
2,1
2
2
2,2
2
2,
1
,1
2
,2
,
cos
cos
cos
cos
cos
cos
cos
cos
cos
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
D D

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
G
x
x
x
x
x
x

(38)
观察矩阵G，它包含了数据矩阵X 中列向量的两个重要信息——模 ||xi||、方向 (向量两两夹角
cosθi,j)。再次强调，θi,j为相对角度。
我们将会在本书第12 章讲解Cholesky 分解时继续深入探讨这一话题。

矩阵乘法第二视角展开
有了第一视角，大家自然会想到矩阵乘法的第二视角。
还是将V 写成 [v1, v2, …, vD]，VVT则可以按如下方式展开：



T
1
T
T
T
T
2
1
2
1 1
2
2
T
T
D
D
D
D D
D






=
+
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
=
V
v
v
v
v
v
v v
v v
v v
I
v
V

(39)

</details>



## Page 12


![Page 12](Book4_Ch09_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(39) 可以写成一系列张量积之和：

1
1
2
2
T
D
D
D D


+

+

=
= v
v
v
v
v
v
I
VV

(40)
上一节 (25) 对应数据矩阵X 向单位向量v 向量投影。如果X 向规范正交基 V = [v1, v2, …, vD]
张起的D 维空间投影，得到的标量投影就是Z = XV，而向量投影结果为：

(
)
1
2
1
1
2
2
2
T
1
1
2
D
n D
n D
D D
n D
D
D
D
D





+

+
+

=

+

+
=
=
+

=
Z
Z
Z
X
v
v
v
v
v
v
v
v
v
VV
X
X
X
X
X
I
v
v
X
v

(41)
大家可能已经糊涂了，上式折腾了半天，最后得到的还是原数据矩阵X 本身！
 (41) 已经非常接近本书第15、16 章要讲解的奇异值分解的思路。下一章我们一起搞清
楚 (41) 背后的数学思想。
再进一步，如图 6 所示，下式代表一个规范正交基对单位矩阵的分解：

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
D
j
D
=


+

+
+

=

=

I
v
v
v
v
v
v
v
v
(42)
其中，每个
j
j

v
v 都是一个特定方向的投影矩阵 (projection matrix)。这个视角同样重要，本
章和下一章还将继续深入讨论。
1
1

v
v
2
2

v
v
3
3

v
v
4
4

v
v
I

图 6. 对单位矩阵的分解
9.4 规范正交基性质
本节以 (29) 中矩阵V 为例介绍更多规范正交基的性质。
坐标

</details>



## Page 13


![Page 13](Book4_Ch09_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
将V 分解成两个列向量，

1
2
1
3
2
2
,
1
3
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

(43)
这两个向量长度为1，都是单位向量。
显然，V 的转置和V 本身乘积是一个 2 × 2 单位矩阵。用矩阵乘法第一视角展开VTV 得到：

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
1
0
0
1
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
v
v v
v v
V V
v
v
I
v
v v
v v

(44)
给定列向量x = [4, 3]T。如图 7 (a) 所示，x 在标准正交基 [e1, e2] 中的坐标为 (4, 3)。
e1
e2
x
x
v1
v2
(a)
(b)

图 7. x 在不同规范正交系中的坐标
如图 7 (b) 所示，将x 投影到V 这个规范正交系中，得到的结果就是在 [v1, v2] 这个规范正交系
的坐标：

( )
( )
1
2
T
T
T
1
1
T
T
2
2
3
1
proj
4
4.964
2
2
3
0.598
proj
1
3
2
2















=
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















−




v
v
x
v
v x
V x
x
x
v
v
x

(45)
这说明，向量x 在规范正交系 [v1, v2] 中的坐标为 (4.964, 0.598)。

向量长度不变
经过正交矩阵V 线性变换后，向量x 的L2范数，即向量模，没有变化：

</details>



## Page 14


![Page 14](Book4_Ch09_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
) (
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
2
2
T
T
2
=

=
=
=
=
=

=
V x
V x V x
V x
V x
x V Vx
x Ix
x x
x x
x

(46)
比较图 7 (a) 和 (b) 可以发现，不同规范正交系中x 的长度确实没有变化。向量x 在 [v1, v2] 中
坐标为 (4.964, 0.598)，计算其向量模：

2
2
2
2
4.964
0.598
4
3
5
+
=
+
=

(47)
图 8 所示为平面上给定向量在不同规范正交基中的投影结果。

图 8. 平面中向量在不同坐标系的投影

Bk4_Ch9_02.py 绘制图 8。

</details>



## Page 15


![Page 15](Book4_Ch09_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

夹角不变
xi和xj经过正交矩阵V 线性转化得到zi和zj。zi和zj夹角等同于xi和xj夹角：

(
)
T
T
T
T
T
T
i
j
i
j
i
j
i
j
i
j
i
j
i
j
i
j
i
j
i
j
i
j
i
j




=
=
=
=
=
V x
V x
z
z
z
z
V x V x
x x
x
x
z
z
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

(48)
如图 9 所示，经过正交矩阵V 线性变换后，xi和xj两者相对角度等同于zi和zj相对角度。这也
不难理解，变化前后，向量都还在
2 中，只不过是坐标参考系发生了旋转，而xi 和xj 之间的“相
对角度”完全没有发生改变。

e1
e2
ix
zi
v1
v2
(a)
(b)
xj
zj

图 9. 不同规范正交系中，xi和xj的夹角不变

行列式值
正交矩阵V 还有一个有趣性质，V 行列式值为1 或−1：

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
T
det
det
det
det
det
1
=
=
=
=
V
V
V
V V
I

(49)
也就是说，经过2 × 2 方阵V 线性变换后，图形面积不变。当det(V) = −1 时，图形会发生翻
转。


</details>



## Page 16


![Page 16](Book4_Ch09_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
9.5 再谈镜像：从投影视角
上一章聊几何变换时，我们介绍了镜像，并且直接给出完成镜像操作转换矩阵T 的一种形
式，具体如下：

cos2
sin2
sin2
cos2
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
T

(50)
本节用正交投影推导 (50)。
如图 10 所示，镜像对称轴l 这条直线通过原点，直线切向量τ 为：

cos
sin




= 



τ

(51)
向量x 关于对称轴l 镜像得到z。

x
z
h
cos
sin




= 



τ
h
p
l
v

图 10. 投影视角看镜像

从投影角度来看，向量x 在τ 方向投影为向量p。利用张量积 (投影矩阵) 形式，向量p 可以
写成：

(
)
=

p
τ
τ x
(52)
将 (51) 代入 (52)，整理得到：

(
)
cos cos
cos sin
cos sin
sin sin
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

= 



p
τ
τ x
x
(53)
利用三角恒等式，上式可以整理为：

</details>



## Page 17


![Page 17](Book4_Ch09_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
(
)
cos2
1 2
sin2
2
sin2
2
1 cos2
2





+

= 

−


p
x
(54)
令，向量h 为p、x 之差，即：

=
−
h
p
x
(55)
根据正交投影，h 显然垂直p。观察图 10，由于z 和x 为镜像关系，因此两者之差为2h，也就
是下式成立：

2
=
+
z
x
h
(56)
将 (55) 代入 (56) 整理得到：

2
=
−
z
p
x
(57)
从另外一个角度来看，x + z = 2p。
将 (54) 代入 (57) 得到：

(
)
(
)
(
)
(
)
cos2
1
2
sin 2
2
2
sin 2
2
1
cos2
2
2
cos2
1
2 1
2 sin 2
2
2 sin 2
2
2
1
cos2
2 1
cos2
sin 2
sin 2
cos2













+

=
−


−



+
−


= 



−
−




= 

−


z
x
Ix
x
x

(58)
这样，我们便用投影视角推导得到 (50) 结果。

豪斯霍尔德矩阵
此外，将 (52) 代入 (57)，整理得到：

(
)
(
)
2
2
=

−
=

−
z
τ
τ x
x
τ
τ
I x
(59)
在图 10 中，定义单位向量v 垂直于切向量τ，[τ, v] 为规范正交基，满足：


+

=
τ
τ
v
v
I
(60)

τ
τ 可以写成：


=
−

τ
τ
I
v
v
(61)
将 (61) 代入 (59) 得到：

(
)
2
=
−

H
z
I
v
v x
(62)
令H 为：

</details>



## Page 18


![Page 18](Book4_Ch09_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

2
=
−

H
I
v
v
(63)
矩阵H 有自己的名字——豪斯霍尔德矩阵 (Householder matrix)。矩阵H 完成的转换叫做豪斯
霍尔德反射 (Householder reflection)，也叫初等反射。图 10 中向量v 的方向就是反射面所在方向。

9.6 格拉姆-施密特正交化
格拉姆-施密特正交化 (Gram-Schmidt orthogonalization) 是求解规范正交基的一种方法。整个
过程用到核心数学工具就是正交投影。
给定非正交D 个线性不相关的向量 [x1, x2, x3, …, xD]，通过格拉姆-施密特正交化，可以得到
D 个单位正交向量 {q1, q2, q3, …, qD}，它们可以构造一个规范正交基 [q1, q2, q3, …, qD]。

正交化过程
格拉姆-施密特正交化过程如下所示：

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
3
3
3
1
1
2
2
3
1
1
proj
proj
proj
proj
j
D
D
D
D
j
−
=
=
=
−
=
−
−
=
−
η
η
η
η
η
x
η
x
x
η
x
x
x
η
x
x

(64)

前两步
图 11 所示为格拉姆-施密特正交化前两步。

x1 (η1)
x2
projη1(x2)
η2 = x2   projη1(x2)
Project

图 11. 格拉姆-施密特正交化前两步

获得η1很容易，只需要η1 = x1。

</details>



## Page 19


![Page 19](Book4_Ch09_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
求解η2需要利用η2垂直于η1这一条件，即：

( )
1
2
T
0
=
η
η

(65)
如图 11 所示，x2在η1方向上向量投影为projη1(x2)，剩余的向量分量垂直于x1 (η1)，这个分量
就是η2：

(
)
1
1
T
2
2
T
2
1
2
2
1
1
proj
−
=
−
=
η
x η
η
x
x
x
η
η η

(66)
η2 也有自己的名字，叫η1 的正交补 (orthogonal complement)。也可以说，η1 和η2 互为正交
补。下面验证η1和η2相互垂直：

(
)
(
)
T
T
T
2
T
Scalar
T
2
1
1
2
1
1
1
1
1
1
2
1
1
a
1
1
T
T
T
T
2
2
T
Sc l
2
a
1
r
1
0

−
−
=
−


=



=
=
x η
η
η
x
x
η
η η
x x x x
x x
x x
x x
x x

(67)

第三步
如图 12 所示，第三步是x3向 [η1, η2] 张成的平面投影。令η3为x3中不在 [η1, η2] 平面上的向量
分量，即：

(
)
(
)
1
2
3
3
3
3
proj
proj
−
−
=
η
η
η
x
x
x

(68)
显然，η3垂直span(η1, η2)，也就是说η3分别垂直η1和η2。η3和span(η1, η2) 互为正交补。
按此思路，不断反复投影直至得到所有正交向量 {η1, η2, η3, …, ηD}。

η1
η2
η3 = x3   projη1(x3)   projη2(x3)
Project
x3
projη1(x3)
projη2(x3)
projη1(x3) + projη2(x3)

图 12. 格拉姆-施密特正交化第三步


</details>



## Page 20


![Page 20](Book4_Ch09_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
单位化
最后单位化，获得单位正交向量 {q1, q2, q3, …, qD}：

3
2
2
3
3
1
1
2
1
,
,
,
,
D
D
D
=
=
=
=
η
η
η
η
q
q
q
q
η
η
η
η

(69)
值得强调的是，规范正交基 [q1, q2, q3, …, qD] 的特别之处在于q1平行x1。本书后续还会介绍
其他获得规范正交基的算法，请大家注意比对。

举个实例
给定x1和x2两个向量，利用格拉姆-施密特正交化获得两个正交向量：

2
1
3
,
4

1
1


=
=




x
x

(70)
η1就是x1，即，

1
1
4
1

=
= 

η
x

(71)

x1 (η1)
x2
projη1(x2)
η2 = x2   projη1(x2)

图 13. 格拉姆-施密特正交化第三步

x2在η1 (x1) 方向上投影，得到向量投影：

(
)
1
2
1
2
1
1
1
4
4
4 1 1 3
7
proj
1
1
4 4 1 1
17


+ 
=





=
=
+ 





η
x
η
x
η
η η

(72)
计算η2：

</details>



## Page 21


![Page 21](Book4_Ch09_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
1
2
2
2
proj
1
4
11
7
1
3
1
44
17
17
=
−
−




−
=




=






η
η
x
x

(73)
最后对η1和η2单位化，得到q1和q2：

1
2
2
2
1
1
4
1
1
17
1
1
4
17


=
=




−



=
=






η
q
η
η
q
η

(74)
格拉姆-施密特正交化可以通过QR 分解完成，这是第11 章矩阵分解要讲解的内容之
一。

9.7 投影视角看回归
本系列丛书《数学要素》鸡兔同笼三部曲中简单介绍过如何通过投影视角理解线性回归。本
节在此基础上展开讲解。

一元线性回归
列向量y 在x 方向上正交投影得到向量ŷ。向量差y – ŷ 垂直于x。据此构造如下等式：

(
)
T
ˆ
0
−
=
x
y
y

(75)
显然ŷ 和x 共线，因此下式成立：

ˆ
b
=
y
x
(76)
其中，b 为实数系数。大家在上式中是否已经看到线性回归的影子？
从向量空间角度来看，span(x) 张起的向量空间维度为1。ŷ 在span(x) 中，ŷ 和x 线性相关。
从数据角度思考，x 为自变量，y 为因变量。数据x 方向能够解释y 的一部分，即ŷ。不能解
释的部分就是残差 (residuals)，即ε = y – ŷ。ε 和x 互为正交补。
ε = y   ŷ
x
y
ŷ = bx
O


</details>



## Page 22


![Page 22](Book4_Ch09_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 14. 向量y 向x 正交投影得到向量投影ŷ

将 (76) 代入 (75)，得到：

(
)
T
0
b
−
=
x
y
x

(77)
容易求得系数b 为：

(
)
1
T
T
b
−
= x x
x y
(78)
从而，ŷ 为：

(
)
1
T
T
ˆ
−
=
y
x x x
x y
(79)
这样，利用向量投影这个数学工具，我们解释了一元线性回归。
注意，在上述分析中，我们没有考虑常数项。也就是说，上述线性回归模型为比例函数，
截距为0。从图像上来看，比例函数过原点。

二元线性回归
下面我们聊一下二元线性回归。
如图 15 所示，两个线性无关向量x1和x2张成一个平面span(x1, x2)。向量y 向该平面投影得到
向量ŷ。向量ŷ 是x1和x2线性组合：



1
1
1
2
2
1
2
2
ˆ
b
b
b
b


=
+
=
=




X
b
y
x
x
x
x
Xb
(80)
其中，b1和b2为系数。span(x1, x2) 和 ε = y – ŷ 互为正交补。

Plane spanned by
vectors of x1 and x2
y
x2
x1
ε = y   ŷ

图 15. 向量y 向平面span(x1, x2) 投影


</details>



## Page 23


![Page 23](Book4_Ch09_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
y − ŷ 垂直于X = [x1, x2]，也就是说y − ŷ 分别垂直x1和x2，据此构造如下两个等式：

(
)
(
)
(
)
T
T
1
1
T
T
2
2
ˆ
0
0
ˆ
0
ˆ
0
−
=






−
=




−
=





x
y
y
x
y
y
x
x
y
y

(81)
注意，并不要求x1和x2相互正交。
整理 (81) 得到：

(
)
T
ˆ
−
=
X
y
y
0
(82)
将 (80) 代入 (82) 得到：

(
)
T
−
=
X
y
Xb
0
(83)
从而推导得到b 的解析式：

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
(84)
(84) 代入 (80)，可以得到：

(
)
1
T
T
ˆ
−
=
y
X X X
X y
(85)
上式中，X(XTX)−1XT 常被称作帽子矩阵 (hat matrix)。必须强调一点，只有X 为列满秩时，
XTX 才存在逆。
X(XTX)−1XT是我们在本书第5 章提到的幂等矩阵 (idempotent matrix)，即下式成立：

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
1
1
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
−
−
−
−
=
=
I
X X X
X
X X X
X X X X
X
X X X
X
(86)

多元线性回归
以上结论也可以推广到如图 16 所示多元线性回归情形。D 个向量x1、x2、...、xD 张成超平面
H = span(x1, x2, …, xD)，向量y 在超平面H 上投影结果为ŷ，即，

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
=
+
+
+
y
x
x
x
(87)
误差y − ŷ 垂直垂直于 H = span(x1, x2, …, xD)，也就是说 y − ŷ 分别垂直于x1, x2, …, xD，即：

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
1
1
T
T
2
2
T
T
ˆ
0
0
ˆ
0
0
ˆ
0
ˆ
0
D
D

−
=







−
=





−
=









−
=




X
x
y
y
x
x
y
y
x
y
y
x
x
y
y

(88)
span(x1, x2, …, xD) 和 ε = y – ŷ 互为正交补。

</details>



## Page 24


![Page 24](Book4_Ch09_images/page24.png)


<details>
<summary>页面文字内容</summary>

Page 24  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
用之前的推导思路，我们也可以得到 (85)。

y
x2
x1
y   ŷ
xD
Hyperplane H spanned by
vectors of x1, x2 ,..., xD

图 16. 向量y 向超平面span(x1, x2, …, xD) 投影

考虑常数项
而考虑常数项b0，无非就是在 (87) 中加入一个全1 列向量1，即，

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
y
1
x
x
x
(89)
而D + 1 个向量1、x1、x2、...、xD张成一个全新超平面span(1, x1, x2, …, xD)。而1 经常写成
x0，新的X 则为 [x0, x1, x2, …, xD]。按照本节前文思路，我们同样可以得到 (85)。
在多元线性回归中，X 也叫设计矩阵 (design matrix)。
数据角度来看，x0, x1, x2, …, xD 是一列列数值，但是几何视角下它们又是什么？本书第
12 章就试图回答这个问题。
多项式回归
有些应用场合，自变量和因变量之间存在明显的非线性关系，线性回归不足以描述这种关
系。这种情况，我们需要借助非线性回归模型，比如多项式回归 (polynomial regression)。
举个例子，一元三次多项式回归模型可以写成：

2
3
0
1
2
3
ˆy
b
b x
b x
b x
=
+
+
+

(90)
这时，设计矩阵X 为：

2
3
1
1
1
2
3
2
2
2
2
3
4
1
1
1
n
n
n
n
x
x
x
x
x
x
x
x
x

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

(91)

</details>



## Page 25


![Page 25](Book4_Ch09_images/page25.png)


<details>
<summary>页面文字内容</summary>

Page 25  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
举个例子，x 和y 取值图 17 所示。
0
2
4
6
8
10
0
2
4
6
8
10
x
y
(x, y)
(x, ŷ)
ε = y   ŷ
2
3
ˆ
8.539
12.211
2.643
0.16
y
x
x
x
−
=
+
+
−

图 17. 一元三次多项式回归

一元三次多项式回归模型的自变量x、因变量y、设计矩阵X 分别为：

8 1
8 1
8 4
1
1
1
1
1
1
2
7
1
2
4
8
4
8
1
4
16
64
5
6
1
5
25
125
,
,
6
5
1
6
36
216
7
2
1
7
49
343
8
2
1
8
64
512
9
4
1
9
81
729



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













=
=
=
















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
x
y
X

(92)
利用 (84) 计算得到系数向量b：

T
1
0
1
T
2
3
8
42
276
1998
8.539
42
276
1998
15252
12.211
276
1998
15252
120582
2.643
1998
15252
120582
977676
0.160
b
b
b
b
−


























=
=

















−











−

X X
b
X y

(93)
三次一元多项式回归模型可以写成：

2
3
ˆ
8.539 12.211
2.643
0.16
y
x
x
x
−
=
+
+
−

(94)
对于给定的因变量y，因变量预测值为ˆy ，误差为ε，它们的具体值如下：

</details>



## Page 26


![Page 26](Book4_Ch09_images/page26.png)


<details>
<summary>页面文字内容</summary>

Page 26  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

8 1
8 1
8 1
1
1.189
0.189
7
6.592
0.408
8
8.266
0.266
6
6.457
0.457
ˆ
ˆ
,
,
5
4.165
0.835
2
2.351
0.351
2
1.976
0.024
4
4.001
0.001



−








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


−





−





=
=
=
−
=










−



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


−










y
y
ε
y
y

(95)

更具一般性的正交投影
最后再回过头来看 (85)，我们可以发现这个式子实际上代表了更具一般性的正交投影。
数据矩阵Xn × D的列向量 [x1, x2, ..., xD] 张成超平面H = span(x1, x2, …, xD)。即便 [x1, x2, ..., xD]
之间并非两两正交，向量y 依然可以在超平面H 上正交投影，得到ŷ。
特殊地，如果假设X 的列向量 [x1, x2, ..., xD] 两两正交，且列向量本身都是单位向量，可以得
到：



T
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
0
0
0
1
0
0
0
1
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
X
X
x
x x
x x
x x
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

(96)
即：

T
=
X X
I
(97)
显然，Xn × D不能叫做正交矩阵，这是因为Xn × D的形状为n × D，不是方阵。
将 (97) 代入 (85) 得到：

T
ˆ =
y
XX y
(98)
将X 写成 [x1, x2, ..., xD]，并展开上式得到：



(
)
T
T
1
T
2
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
ˆ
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
x
x
y
x
x
x
y
x x
x x
x x
y
x

(99)
进一步，使用向量张量积将上式写成：

(
)
1
1
2
2
ˆ
D
D
=

+

+

y
x
x
x
x
x
x
y
(100)

</details>



## Page 27


![Page 27](Book4_Ch09_images/page27.png)


<details>
<summary>页面文字内容</summary>

Page 27  |  Chapter 9 正交投影  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
再次强调，上式成立的前提是——X 的列向量 [x1, x2, ..., xD] 两两正交，且列向量本身都是
单位向量。
这从另外一个侧面解释了我们为什么需要格拉姆-施密特正交化！也就是说，通过格拉姆-施
密特正交化，X = [x1, x2, ..., xD] 变成 Q = [q1, q2, ..., qD]。而 [q1, q2, ..., qD] 两两正交，且列向量都是
单位向量，即满足下式：



T
T
1
T
2
T
1
2
T
1
0
0
0
1
0
0
0
1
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




Q
Q
q
q
Q Q
q
q
q
q

(101)
从X 到Q，本章利用的是格拉姆-施密特正交化，而本书第11 章将用QR 分解。此外，
本书最后一章将介绍如何用矩阵分解结果计算线性回归系数。
到目前为止，相信大家已经领略到了矩阵乘法的伟力所在！本章前前后后用的无非就是矩阵
乘法的各种变形、各种视角。强烈建议大家回过头来再读一遍本书第5 章，相信你会有一番新的
收获。

本章从几何角度讲解正交投影及其应用，以下四幅图总结本书重要内容。

图 18. 总结本章重要内容的四幅图
本书后续内容离不开投影这个线性代数工具！大家务必熟练掌握标量/向量投影，不管是用向
量内积、矩阵乘法，还是张量积。
正交矩阵本身就是规范正交基。我们将会在数据投影、矩阵分解、数据空间等一系列话题
中，反复用到正交矩阵。请大家务必注意正交矩阵的性质，以及两个展开视角。
手算格拉姆-施密特正交化没有意义，大家理解这个正交化思想就好。本书后续还会介绍其他
正交化方法，重要的是大家能从几何、空间、数据视角区分不同正交化方法得到结果差异。
重要的事情，强调多少遍都不为过。有向量的地方，就有几何！几何视角是理解线性回归的
最佳途径，本系列丛书《概率统计》、《数据科学》还会从不同角度展开讲解线性回归。
下一章以数据为视角，和大家聊聊正交投影如何帮助我们解密数据。

</details>
