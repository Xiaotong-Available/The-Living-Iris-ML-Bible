# Book4_Ch16_深入奇异值分解__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch16_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
16
Dive into Singular Value Decomposition
深入奇异值分解
四种类型、数据还原、正交化

人不过是一根芦苇，世界最脆弱的生灵；但是，人是会思考的芦苇。
Man is but a reed, the most feeble thing in nature, but he is a thinking reed.
—— 布莱兹·帕斯卡 (Blaise Pascal)  |  法国哲学家、科学家  |  1623 ~ 1662

◄
matplotlib.pyplot.quiver() 绘制箭头图
◄
numpy.linspace() 在指定的间隔内，返回固定步长的数据
◄
numpy.linalg.svd() 进行SVD 分解
◄
numpy.diag() 以一维数组的形式返回方阵的对角线元素,或将一维数组转换成对角阵


</details>



## Page 2


![Page 2](Book4_Ch16_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

完全型
左奇异向量矩阵为方阵
X满秩时，奇异值特点
经济型
左奇异向量矩阵左右分块
奇异值矩阵上下分块
紧凑型
X非满秩时，奇异值特点
奇异值矩阵分为四块
截断型
对原始矩阵近似
数据还原
不同展开方式
矩阵叠加
张量积
估计与误差
=
@
@
=
@
@
=
@
@

@
@
SVD分解
=
+
+
数据正交化


</details>



## Page 3


![Page 3](Book4_Ch16_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
16.1 完全型：U 为方阵
上一章介绍过奇异值分解有四种类型：
◄ 完全型 (full)；
◄ 经济型 (economy-size, thin)；
◄ 紧凑型 (compact)；
◄ 截断型 (truncated)。
本章将深入介绍这四种奇异值分解。
首先回顾完全型SVD 分解。图 1 所示为矩阵X6×4进行完全SVD 分解的结果热图。一般情况，
丛书常见的数据矩阵X 形状n > D，即细高型。

X
=
@
@
U
S
VT
 3
3
0
2
1
 1
 2
x1
x2
x3
x4
u1
u2
u3
u4
u5
u6
s1
s2
s3
s4
v1
T
v2
T
v3
T
v4
T

图 1. 数据X 完全型SVD 分解矩阵热图

完全型SVD 分解中，左奇异向量矩阵U 为方阵，形状为n × n。U = [u1, u2, …, un] 是张成
n
空间的规范正交基。
Sn×D的形状和X 相同，为n × D。虽然Sn×D也是对角阵，但是它不是方阵。
如果X 满秩，rank(X) = D，S 的主对角线元素 (奇异值sj) 一般大小关系为：

1
2
0
D
s
s
s




(1)
右奇异向量矩阵V 形状为D × D。V = [v1, v2, …, vD] 是张成
D 空间的规范正交基。
本章大量使用分块矩阵乘法法则，大家如果感到吃力，请回顾本书第6 章。


</details>



## Page 4


![Page 4](Book4_Ch16_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Bk4_Ch16_01.py 中Bk4_Ch16_01_A 部分绘制图 1。

16.2 经济型：S 去掉零矩阵，变方阵
在完全型SVD 分解基础上，长方对角阵Sn×D上下分块为一个对角方阵和一个零矩阵O：

(
)
1
2
0
0
0
0
0
0
D D
n D
D
n D
D
s
s
s


−













=
= 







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
S
S
O

(2)
将Un×n写成左右分块矩阵 [Un×D, Un×(n−D)]，其中Un×D和X 形状相同。
利用分块矩阵乘法，完全型SVD 分解可以简化成经济型SVD 分解：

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
D D
n D
n D
n
n D
n D
D
n D
D D
n
n D
n D
D
n D
D D




−
−




−
−







=





=
+
=
S
X
U
U
V
O
U
S
U
O
V
U
S
V

(3)
图 2 和图 3 比较完全型和经济型SVD 分解结果热图。图 2 中阴影部分为消去的矩阵子块。比较
完全型和经济型SVD，分解结果中唯一不变的就是矩阵V，它一直保持方阵形态。
从向量空间角度来讲，Un×D 和 Un×(n−D) 有怎样的差异和联系？这是本书第23 章要回答的
问题。
X
=
@
@
U
S
VT
 3
3
0
2
1
 1
 2
x1
x2
x3
x4
u1
u2
u3
u4
u5
u6
s1
s2
s3
s4
v1
T
v2
T
v3
T
v4
T
O


</details>



## Page 5


![Page 5](Book4_Ch16_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 2. 数据X 完全型SVD 分解分块热图
X
=
@
@
U
S
VT
 3
3
0
2
1
 1
 2
x1
x2
x3
x4
u1
u2
u3
u4
s1
s2
s3
s4
v1
T
v2
T
v3
T
v4
T

图 3. 数据X 经济型SVD 分解热图

Bk4_Ch16_01.py 中Bk4_Ch16_01_B 部分绘制图 3。

16.3 紧凑型：非满秩
本节介绍在经济型SVD 分解基础上获得紧凑型SVD 分解。
特别地，如果rank(X) = r < D，奇异值sj满足：

1
2
1
2
0,
0
r
r
r
D
s
s
s
s
s
s
+
+



=
=
=

(4)
这种条件下，经济型SVD 分解得到的奇异值方阵S 可以分成四个子块：

(
)
(
)
(
) (
)
r r
r
D r
D r
r
D r
D r


−
−

−

−


= 





S
O
S
O
O

(5)
上式中，矩阵Sr×r对角线元素奇异值均大于0。
将 (5) 代入经济型SVD 分解 (3)，整理得到：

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
r r
r
D r
n D
n r
D r
n
D r
D
D r
D r
r
D r
D r
D r
n r
r r
n
D r
D
D r
n r
r r
D r


−




−

−
−

−

−




−

−









=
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






= 




=
S
O
X
U
U
V
V
O
O
V
U
S
O
V
U
S
V

(6)

</details>



## Page 6


![Page 6](Book4_Ch16_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
大家特别注意 (6) 中，矩阵V 先分块后再转置。
图 4 和图 5 比较经济型和紧凑型SVD 分解，图 4 阴影部分为消去子块。为了展示紧凑型SVD
分解，我们用X 第一、二列数据之和替代X 矩阵第四列，即x4 = x1 + x2。这样X 矩阵列向量线性
相关，rank(X) = 3，而s4 = 0。再次强调，只有X 为非满秩情况下，才存在紧缩型SVD 分解。紧
缩型SVD 分解中，U 和V 都不是方阵。

X
=
@
@
U
S4×4
VT
s4 = 0
x1
x2
x3
x4
u1
u2
u3
u4
s1
s2
s3
v1
T
v2
T
v3
T
v4
T

图 4. 数据X 经济型SVD 分解热图

X
=
@
@
Ur
Sr
Vr
T
x1
x2
x3
x4
u1
u2
u3
s1
s2
s3
v1
T
v2
T
v3
T

图 5. 数据X 紧凑型SVD 分解热图

Bk4_Ch16_01.py 中Bk4_Ch16_01_C 部分绘制图 4。

16.4 截断型：近似
如果rank(X) = r ≤ D，取经济型奇异值分解中前p 个奇异值 (p < r) 对应的U、S、V 矩阵成
分，用它们还原原始数据就是截断型奇异值分解：

(
)
T
ˆ
n D
n D
n p
p p
D p






=
X
X
U
S
V

(7)

</details>



## Page 7


![Page 7](Book4_Ch16_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
请大家自行补足上式中矩阵分块和对应的乘法运算。
(7) 不是等号，也就是截断型奇异值分解不能完全还原原始数据。换句话，截断型奇异值分
解是对原矩阵X 的一种近似。图 6 所示为SVD 截断型分解热图，可以发现
n D

X
 和 ˆ
n D

X
 两幅热图
存在一定“色差”。

ˆX

X
=
@
@
U
S
VT
x1
x2
x3
x4
u1
u2
s1
s2
v1
T
v2
T

图 6. 采用截断型SVD 分解还原数据运算热图

Bk4_Ch16_01.py 中Bk4_Ch16_01_D 绘制图 6。

16.5 数据还原：层层叠加
上一章介绍过，经济型SVD 分解可以展开写作：



1
2
T
1
1
T
2
2
1
2
T
T
T
T
1
1
1
2
2
2
D
n D
D
D
D
D
D
D
s
s
s
s
s
s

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


=
+
+
+
X
X
X
v
v
X
u
u
u
v
u v
u v
u v

(8)
上式中奇异值从大到小排列，即s1 ≥ s2 ≥ … sD。图 7 所示上述运算热图，D = 4。
u1
X
= s1 ×
v1
T
@
+
u2
s2 ×
v2
T
@
+
u3
s3 ×
v3
T
@
+
u4
s4 ×
v4
T
@


</details>



## Page 8


![Page 8](Book4_Ch16_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 7. SVD 分解展开计算热图

组成部分
定义矩阵Xj为：

T
j
j
j
j
s
=
X
u v

(9)
矩阵Xj形状和X 相同。图 8 所示为矩阵 Xj (j = 1, 2, 3, 4) 计算过程热图。
观察图 8 每幅矩阵Xj热图不难发现，矩阵Xj自身列向量之间存在倍数关系。也就是说，矩阵
Xj的秩为1，即rank(Xj) = 1。
=
u4
s4 ×
v4
T
@
=
u3
s3 ×
v3
T
@
u2
s2 ×
v2
T
@
=
u1
s1
v1
T
@
=
×
X1
X2
X3
X4

图 8. 还原数据的叠加成分

还原
(9) 代入 (8) 得到：

1
2
n D
D
=
+
+
+
X
X
X
X
(10)
当j = 1 ~ D 时，将 Xj 一层层叠加、最后还原原始数据矩阵X，如图 9 所示。


</details>



## Page 9


![Page 9](Book4_Ch16_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
X
=
X1
X2
X3
X4

图 9. 还原原始数据

张量积
利用向量张量积，(8) 可以写成：

1
2
1
1
1
2
2
2
1
ˆ
ˆ
ˆ D
D
D
D
D
j
j
j
j
s
s
s
s
=
=

+

+
+

=


X
X
X
X
u
v
u
v
u
v
u
v
(11)
图 10 所示为张量积
j
j

u
v 计算热图，可以发现热图色差并不明显。这说明
j
j

u
v 本身并不能
区分Xj，这是因为uj和vj都是单位向量。本书前文提过，uj和vj都不含单位。

u1
v1

=
u1 v1
u2
v2

=
u2 v2
u3
v3

=
u3 v3
u4
v4

=
u4 v4

图 10. 向量张量热图

然后再用奇异值sj乘以对应张量积
j
j

u
v 得到Xj，具体如图 11 所示。可以发现X1热图色差最
明显。也就是说，奇异值sj的大小决定了成分的重要性，而uj和vj决定了投影方向。


</details>



## Page 10


![Page 10](Book4_Ch16_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
=
s4
×
=
s3
×
s2
×
=
s1
=
×
u1 v1
u2 v2
u3 v3
u4 v4
X1
X2
X3
X4

图 11. 奇异值标量乘张量积结果

正交投影
上一章指出vj和uj存在如下关系：

j
j
j
s
=
Xv
u
(12)
将 (12) 代入 (11)，就得到：

(
)
1
2
1
1
2
2
ˆ
ˆ
ˆ
1
1
2
2
D
D
D
D
D
=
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
+

X
X
X
X
Xv
v
Xv
v
Xv
v
X v
v
v
v
v
v

(13)
这就是本书第9、10 章反复提到的“二次投影 + 层层叠加”。以v1为例，数据X 在span(v1) 中
投影在
D 中的像就是
1
1

Xv
v 。span(v1) 是
D 的子空间，维度为1。这就意味着
1
1

Xv
v 的秩为
1，即
(
)
1
1
rank
1

=
Xv
v
。
之所以选择v1做第一投影方向，就是因为在所有的一维方向中，v1方向对应的奇异值s1
最大。大家可能又会好奇，几何视角下，奇异值s1到底是什么？卖个关子，这个问题在本书第18
章回答。

Bk4_Ch16_01.py 中Bk4_Ch16_01_E 计算张量积并绘制热图。


</details>



## Page 11


![Page 11](Book4_Ch16_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
16.6 估计与误差：截断型SVD
把数据矩阵X 对应的热图看做一幅图像，本节介绍如何采用较少数据尽可能还原原始图像，
并准确知道误差是多少。

两层叠加
奇异值按大小排列，选取s1和s2还原原始数据，其中s1最大，s2其次。
根据上一节讨论，从图像还原角度，s1对应X1，X1还原了X 图像大部分特征；s2对应X2，X2
在X1基础上进一步还原X。
X1和X2叠加得到ˆX 。如图 12 所示，X 和ˆX 热图的相似度已经很高：

1
2
ˆ
n D
n D



=
+
X
X
X
X
(14)
X 和ˆX 热图误差矩阵为：

ˆ
n D
n D



=
−
E
X
X

(15)
我们给Eε加了个下角标，以便区分标准正交基E。
X
Eε
ˆX

=
X1
X2

图 12. 利用前两个奇异值对应的矩阵还原数据
将 (14) 展开写成：



T
1
1
T
T
1
1
1
2
2
2
1
2
T
2
2
ˆ
s
s
s
s





=
+
=







v
X
X
u v
u v
u
u
v

(16)

</details>



## Page 12


![Page 12](Book4_Ch16_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
上式实际上就是主成分分析中，用前两个主元还原原始数据对应的计算，具体热图如图 13 所
示。
本系列丛书《概率统计》一册将从中心化数据、z 分数、协方差矩阵、相关性系数矩阵
等角度讲解主成分分析的不同技术途径，而《数据科学》一册将从数据应用角度再谈主成分分
析。
ˆX
=
@
@
U
S
VT

图 13. 用前两个主元还原原始数据

三层叠加
图 14 所示为利用前三个奇异值对应矩阵还原数据，可以发现X 和ˆX 热图误差进一步缩小。
X
Eε
ˆX

=
X1
X2
X3

图 14. 利用前三个奇异值对应的矩阵还原数据
当D = 4 时，采用s1、s2、s3还原原始数据时，误差Eε只剩一个成分：

T
4
4
4
4
4
ˆ
s
−
=
=

X
X
u v
Xv
v
(17)
如果采用全部成分还原原始数据，请大家自行计算误差矩阵是否为O 矩阵。

</details>



## Page 13


![Page 13](Book4_Ch16_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Bk4_Ch16_01.py 中Bk4_Ch16_01_F 绘制本节数据还原和误差热图。

在Bk4_Ch16_01.py 基础上，我们用Streamlit 做了一个App，用不同数量成分还原鸢尾花原
始数据矩阵X。请大家参考Streamlit_Bk4_Ch16_01.py。

鸢尾花照片
我们在本书第1 章见过图 15 (a) 这幅鸢尾花照片，这张黑白照片本身就是数据矩阵。对这个数
据矩阵进行奇异值分解，并依照本节介绍的数据还原方法用不同主成分 (Principal Component, PC)
还原原始图片。
(a) X: original data
(b) Image reproduced with 1 PC
0
1000
2000
0
1000
2000
0
1000
2000
0
1000
2000
(c) Image reproduced with 2 PCs
(d) Image reproduced with 16 PCs
0
1000
2000
0
1000
2000
0
1000
2000
0
1000
2000


</details>



## Page 14


![Page 14](Book4_Ch16_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 15. 还原原始图片
这个主成分对应的投影方向就是本节规范正交基向量v1、v2、v3 等等。图 15 (b) 和 (c) 所示为
分别采用一个和两个主成分还原原始图片，我们还很难从图片中看到鸢尾花的踪影。从向量空间
角度来说，图 15 (b) 图片的数据的秩为1，维度也是1；图 15 (c) 图片的数据的秩为2，维度也是
2。图 15 (d) 则是采用前16 个主成分还原原始图片，图片中已经明显看到鸢尾花样子，而这幅图片
的数据量却小于原图像的1%。
本系列丛书《数据科学》还会采用图 15 这个例子深入探讨主成分分析。

16.7 正交投影：数据正交化
本书之前第10 章介绍过，下式相当于数据矩阵X 向规范正交基 V = [v1, v2, …, vD] 构成的D
维空间投影：

=
Z
XV
(18)
乘积结果Z 代表X 在新的规范正交基 [v1, v2, …, vD] 下的坐标。本章介绍的SVD 分解恰好帮
我们找到了一个规范正交基V。本节聊聊投影结果Z 的性质。

Z
=
@
X
V
z1
z2
z3
z4
x1
x2
x3
x4
v1
v2
v3
v4

图 16. X 向规范正交基V 投影

由于X = USVT，代入 (18) 得到：





1
2
T
1
2
1
1
2
2
D
D
D
D
s
s
s
s
s
s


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


Z
USV V
US
u
u
u
u
u
u

(19)
即，




1
2
1
1
2
2
D
D
D
s
s
s
=
Z
US
z
z
z
u
u
u

(20)

</details>



## Page 15


![Page 15](Book4_Ch16_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
如图 17 所示，上式给了我们计算Z 的第二条路径。换句话说，uj实际上就是“单位化”的投影
坐标，sj是zj向量的模，即 ||Xvj|| = ||zj|| = ||sjuj|| = sj||uj|| = sj。

Z
=
@
U
S
z1
z2
z3
z4
u1
u2
u3
u4
s1
s2
s3
s4
O

图 17. 第二条计算Z 的路径

格拉姆矩阵
对Z 求格拉姆矩阵：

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

(21)
请大家将上式写成向量内积形式。
将 (19) 代入得到 (21)：

(
)
T
T
T
T
2
1
2
2
2
D
s
s
s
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

=
=

I
US
US
Z
S U U S
Z

(22)
如图 18 所示，发现Z 的格拉姆矩阵为对角阵，也就是说Z 的列向量两两正交，即：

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

(23)
回看图 16，X → Z 的过程就是正交化 (orthogonalization)。也请大家回顾本书第10 章相关内
容，特别是“二次投影 + 层层叠加”。


</details>



## Page 16


![Page 16](Book4_Ch16_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 16 深入奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Λ
=
@
ZT
Z

图 18. Z 的格拉姆矩阵

如下四幅图最能概括本章的核心内容。奇异值分解的四种不同类型都有特殊意义，都有不同
应用场合。
=
@
@
=
@
@
=
@
@

@
@

图 19. 总结本章重要内容的四幅图

再次强调，矩阵分解的内核还是矩阵乘法。相信大家已经在本章奇异值分解中看到矩阵乘法
的不同视角、分块矩阵乘法等数学工具的应用。此外，张量积和正交投影这两个工具在解释奇异
值分解上有立竿见影的效果。
本章留了个悬念，奇异值分解中的奇异值的几何内涵到底是什么？我们将在本书第18 章回答
这个问题。在那里，大家会用优化视角一睹奇异值分解的几何本质。
本章虽然是矩阵分解板块的最后一章，但是本书有关矩阵分解的故事远没有结束。本书后续
会从优化角度、数据角度、空间角度、应用角度一次次回顾这些线性代数的有力武器。


</details>
