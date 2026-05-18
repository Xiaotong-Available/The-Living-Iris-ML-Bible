# Book4_Ch15_奇异值分解__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch15_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
15
Singular Value Decomposition
奇异值分解
最重要的矩阵分解，没有之一

就我而言，我一无所知，但满眼的繁星让我入梦。
For my part I know nothing with any certainty, but the sight of the stars makes me dream.
—— 文森特·梵高 (Vincent van Gogh)  |  荷兰后印象派画家  |  1853 ~ 1890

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


![Page 2](Book4_Ch15_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

几何解释
VT旋转
S缩放
U旋转
不同类型
完全型
经济型
紧凑型
截断型
左奇异向量矩阵U
正交矩阵
XXT特征值分解
特征值和奇异值关系
右奇异向量矩阵V
正交矩阵
XTX特征值分解
特征值和奇异值关系
两种视角
投影
叠加
SVD分解
=
@
@
=
@
@

@
@
=
@
@


</details>



## Page 3


![Page 3](Book4_Ch15_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
15.1 几何视角：旋转 → 缩放 → 旋转
本书第11 章简要介绍过奇异值分解 (Singular Value Decomposition, SVD) —— 宇宙中最重要
的矩阵分解。本节将从几何视角解剖奇异值分解。
对数据矩阵Xn×D奇异值分解得到：

T
n D
=
X
USV
(1)
其中，S 为对角阵，其主对角线元素sj (j = 1, 2, …, D) 为奇异值 (singular value)。
注意，SVD 分解得到的奇异值非负，即sj ≥ 0。此外注意，(1) 中矩阵V 的转置运算。
U 的列向量称作左奇异向量 (left singular vector)。
V 的列向量称作右奇异向量 (right singular vector)。
SVD 分解有四种主要形式，完全型是其中一种。在完全型SVD 分解中，U 和V 为正交矩
阵，即U 和自己转置UT的乘积为单位矩阵；V 和自己转置VT的乘积也是单位矩阵。
从向量空间角度来看，U = [u1, u2, …, un] 为
n 的规范正交基，V = [v1, v2, …, vD] 为
D 的规
范正交基。
根据这三个矩阵的形态，我们知道，从几何视角来看，正交矩阵U 和V 矩阵作用是旋转，而
对角矩阵S 的作用是缩放。
大家可能会问这和特征值分解对应的“旋转 → 缩放 →旋转”有何不同？
特征值分解中，三步几何变换是旋转 (V−1) → 缩放 (Λ) →旋转 (V)。
奇异值分解中，三步几何变换是旋转 (VT) → 缩放 (S) →旋转 (U)。一个明显的区别是，VT的
旋转发生在
D 空间，U 的旋转则发生在
n 空间。值得强调的是，这要求奇异分解为“完全型”。
本书后续会介绍包括“完全型”在内的四种SVD 分解。

几何视角
为了方便解释，我们用2 × 2 矩阵A 做例子。
利用矩阵A 完成z → x 线性映射，即x = Az。利用SVD 分解，将A = USVT代入映射运算得
到：

1
1
T
Rotate
Rotate Scale
2
2
z
x
z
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



Az
U S V
x

(2)
图 1 所示为几何变换角度解释奇异值分解，A 乘x，相当于先用VT旋转，再用S 缩放，最后
用U 旋转。

</details>



## Page 4


![Page 4](Book4_Ch15_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

A
VT
e1
s1
S
U
Rotate
Scale
Rotate
e2
s2
Ae1
Ae2

图 1. 几何角度解释奇异值分解

举个实例
下面用具体实例解释图 1。给定如下2 × 2 矩阵A：

1.625
0.6495
0.6495
0.875


= 



A

(3)
对矩阵A 进行SVD 分解：

T
T
0.866
0.5
2
0
0.866
0.5
0.5
0.866
0
0.5
0.5
0.866
−
−




=
= 







U
S
V
A
USV

(4)
即，

0.866
0.5
2
0
0.866
0.5
,
,
0.5
0.866
0
0.5
0.5
0.866
−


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


−






U
S
V

(5)
注意，如果特征值分解和奇异值分解的对象都是可对角化矩阵，两个分解得到的结果等
价。但是，奇异值分解的强大之处在于，任何实数矩阵都可以奇异值分解。

</details>



## Page 5


![Page 5](Book4_Ch15_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
给定e1和e2两个单位向量：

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
e
e

(6)
e1和e2经过A 转换分别得到：

1
2
1.625
0.6495
1
1.625
0.6495
0.875
0
0.6495
1.625
0.6495
0
0.6495
0.6495
0.875
1
0.875




=
=












=
=








Ae
Ae

(7)
图 2 所示为转换前后的结果对比。请大家注意转换前后向量的方向和长度 (模) 的变化。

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
x1
x2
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
x1
x2
e1
e2
A
Ae1
Ae2

图 2. e1和e2经过A 线性转换

分步几何变换
(7) 等价于“旋转 (VT) → 缩放 (S) → 旋转 (U)”，具体如图 3 所示。
e1和e2两个向量先通过VT进行旋转，得到：

T
1
T
2
0.866
0.5
1
0.866
0.5
0.866
0
0.5
0.866
0.5
0
0.5
0.5
0.866
1
0.866




=
=




−
−








=
=




−




V e
V e

(8)
在 (8) 基础上，再用对角矩阵S 进行缩放，得到：

</details>



## Page 6


![Page 6](Book4_Ch15_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
1
T
2
2
0
0.866
1.732
0
0.5
0.5
0.25
2
0
0.5
1
0
0.5
0.866
0.433





=
=





−
−










=
=










SV e
SV e

(9)
在之前“旋转 (VT)”和“缩放 (S)”两步基础上，最后再利用U 进行旋转，得到：

T
1
T
2
0.866
0.5
1.732
1.625
0.5
0.866
0.25
0.6495
0.866
0.5
1
0.6495
0.5
0.866
0.433
0.875
−





=
=





−





−





=
=










USV e
USV e

(10)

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
x1
x2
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
x1
x2
e1
e2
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
x1
x2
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
x1
x2
VT
Rotate
S
Scale
U
Rotate

图 3. e1和e2分别经过VT、S 和U 转换

</details>



## Page 7


![Page 7](Book4_Ch15_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Bk4_Ch15_01.py 绘制图 3 所有子图。

15.2 不同类型SVD 分解
SVD 分解分为完全型 (full)、经济型 (economy-size, thin)、紧凑型 (compact) 和截断型
(truncated) 四大类。
本节将简要介绍完全型和经济型两种奇异值分解之间的关系。下一章将深入讲解这四种SVD
分解。

完全型
图 4 所示为完全型SVD 分解热图，其中左奇异值矩阵U 为方阵，形状为n × n。S 的形状和X
相同，为n × D。S 的主对角线元素sj为奇异值，具体形式为：

1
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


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


S

(11)
约定俗成，这D 个奇异值的大小关系为s1 ≥ s2 ≥ … ≥ sD。
如图 4 所示，S 可以分块为上下两个子块——对角方阵、全0 矩阵O。
X
=
@
@
U
S
VT
 6
6
0
4
2
 2
 4
n × D
n × n
n × D
D × D
O
U1
U2

图 4. 矩阵X 的完全型SVD 分解


</details>



## Page 8


![Page 8](Book4_Ch15_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
注意，一般情况，数据矩阵为“细高”长方形，偶尔大家也会见到“宽矮”长方形的数据矩阵。
(1) 中X 为细高长方形，对X 转置便得到宽矮长方形矩阵XT。如图 5 所示，相应的，XT的SVD 分
解为：

T
T
T
=
X
VS U
(12)

XT
UT
ST
V
D × n
n × n
D × D
O
D × n
@
@
=

图 5. 矩阵XT的完全型SVD 分解

经济型
图 6 所示为经济型SVD 分解结果热图。可以发现，左奇异值矩阵U 形状和X 相同，均为为n
× D。而S 为方阵，形状为D × D。从图 4 到图 6，利用的是分块矩阵乘法，这个话题留到下一章讨
论。
X
=
@
@
U
S
VT
 6
6
0
4
2
 2
 4
n × D
n × D
D × D
D × D

图 6. 经济型SVD 分解

在经济型SVD 分解中，S 为对角方阵：

1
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


S

(13)
当S 为对角方阵时，(12) 可以写成：

</details>



## Page 9


![Page 9](Book4_Ch15_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
T
=
X
VSU
(14)

Bk4_Ch15_02.py 中Bk4_Ch15_02_A 部分绘制图 4 和图 6。

15.3 左奇异向量矩阵U
U 的列向量称作左奇异向量 (left singular vector)，U 和自己转置UT的乘积为单位矩阵：

T
=
U U
I
(15)
如图 7 所示，对于完全型SVD 分解，U 为方阵。
UT
U
@
=
I
 6
6
0
4
2
 2
 4

图 7. U 和自己转置UT的乘积为单位矩阵

特征值分解
本书前文提到过两次，细高的长方形矩阵X 不能进行特征值分解。但是，它的格拉姆矩阵
XTX 和XXT都是对称矩阵，可以进行特征值分解。下面，我们先分析XXT。
图 8 所示为X 和自己转置XT相乘得到第一个格拉姆矩阵XXT的热图，XXT为n × n 方阵。

X
n × D
@
D × n
XT
=
XXT
n × n


</details>



## Page 10


![Page 10](Book4_Ch15_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 8. X 和自己转置XT的乘积热图

对方阵XXT进行特征值分解，可以发现U 的列向量是特征向量，而SST是XXT的特征值矩
阵：

(
)(
)
(
)
T
T
T
T
T
T
T
T
T
=
=
=
XX
USV
USV
US V V S U
USS U

(16)
图 9 所示为XTX 特征值分解热图。
=
@
@
XXT
U
SST
UT
 6
6
0
4
2
 2
 4

图 9. 对XTX 特征值分解
SST主对角线为特征值，对SST展开得到：

2
1
1
1
2
2
1
2
2
2
T
2
0
0
D
D
D
D
n
s
s
s
s
s
s
s
s
s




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
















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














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
SS
 (17)
观察上式，发现当j = 1 ~ D 时，特征值λj和奇异值sj存在如下关系：

2
j
js
=

(18)
剩余的特征值均为0。

向量空间
如图 10 所示，XXT进行特征值分解得到正交矩阵U = [u1, u2, …, un] 是个规范正交基，张起的
空间为
n 。


</details>



## Page 11


![Page 11](Book4_Ch15_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
n
u1
ui
un
X
XXT
n × D
n × n
n × n
U
[u1, u2,    un]

图 10. 对Gram 矩阵XXT特征值分解得到规范正交基U

类比QR 分解
数据矩阵X 进行QR 分解得到：

=
X
QR
(19)
对于完全型QR 分解，Q 为正交矩阵，也是一个规范正交基 [q1, q2, …, qD]。
对X 进行完全型SVD 分解，把结果写成：

(
)
T
=
X
U SV

(20)
对比 (19) 和 (20)，Q 和U 都是正交矩阵，形状虽然相同，但是两者显然是不同的规范正交
基。
对于QR 分解，x1和q1平行。打个比方，x1像是一个锚，确定了 [q1, q2, …, qD] 的空间位置。
而SVD 分解则引入了一个优化视角——逐个最大化奇异值。本书第18 章将深入介绍这个优
化视角。
对比 (19) 和 (20)，R 则对应SVT。特别地，SVT结果正交，即SVT(SVT)T = SVTVST = SST。

Bk4_Ch15_02.py 中Bk4_Ch15_02_B 部分绘制图 7。请读者自行编写代码绘制图 8 和图
9。

15.4 右奇异向量矩阵V
V 的列向量称作右奇异向量 (right singular vector)，V 和其转置VT的乘积也是单位矩阵：

T
=
V V
I
(21)
图 11 所示为上式运算对应热图。

</details>



## Page 12


![Page 12](Book4_Ch15_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
值得强调的是，凡是满足VTV = VVT = I 的方阵V 都是正交矩阵 (orthogonal matrix)，对应规
范正交基。前文提过，并不是所有正交矩阵都是旋转矩阵 (rotation matrix)。只有det(V) = 1 的正交
矩阵才叫旋转矩阵，这种矩阵也叫特殊正交矩阵 (special orthogonal matrix)。
而一般正交矩阵的行列式值为±1，即det(V) = ±1。当det(V) = −1 时，V 对应的几何操作为“旋
转 + 镜像”。这也告诉我们，SVD 分解中V 和U 并不唯一，V 和U 的列向量都可以取负。当det(V)
= det(U) = −1 时，V 和U 都是“旋转 + 镜像”。但是为了方便，完全型SVD 结果中的V 和U，我们
还是管它们的几何操作叫“旋转”。

VT
V
@
=
I
 6
6
0
4
2
 2
 4

图 11. V 和其转置VT的乘积也是单位矩阵

特征值分解
图 12 所示为转置XT和X 相乘得到第二个格拉姆矩阵XTX 的热图，XTX 为D × D 方阵。
X
n × D
@
D × n
XT
=
XTX
D × D

图 12. 转置XT和X 乘积热图
对XTX 特征值分解得到：

(
) (
)
(
)
T
T
T
T
T
T
T
T
T
=
=
=
X X
USV
USV
VS
U U SV
VS SV

(22)
V 是XTX 的特征向量矩阵，STS 为特征值矩阵。图 13 所示为对XTX 进行特征值分解热图。


</details>



## Page 13


![Page 13](Book4_Ch15_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
XTX
=
@
@
V
STS
VT
 6
6
0
4
2
 2
 4

图 13. 对XTX 进行特征值分解

如图 14 所示，对XTX 进行特征值分解，STS 为特征值矩阵，奇异值和特征值也存在如下平方
关系：

2
1
1
2
2
2
T
2
D
D
s
s
s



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
S S

(23)
比较 (17) 和 (23)，我们容易发现两个不同格拉姆矩阵特征值之间的关系。
本书第24 章将总结分解对象不同时，奇异值和特征值之间的联系和差异。

λ1
λ2
λD
s1
s2
sD
sqrt()

图 14. 奇异值和特征值之间关系

向量空间
如图 10 所示，XTX 进行特征值分解得到正交矩阵V = [v1, v2, …, vD]，它也是个规范正交基，张
起的空间为
D 。
奇异值分解不但可以分解各种形状实数矩阵，并且一次性获得U = [u1, u2, …, un] 和 V = [v1,
v2, …, vD] 两个规范正交基。


</details>



## Page 14


![Page 14](Book4_Ch15_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
X
XTX
n × D
D × D
V
D
v1
vj
vD
...
...
D × D
[v1, v , …, vD]

图 15. 对Gram 矩阵XTX 特征值分解得到规范正交基V

Bk4_Ch15_02.py 中Bk4_Ch15_02_C 部分绘制图 11。请读者自行编写代码绘制图 12 和图
13。

15.5 两个视角：投影和数据叠加
本节用两个视角观察SVD 分解。这两个视角对应两种不同的矩阵乘法展开方式。

投影
对于经济型SVD 分解，将 (1) 等式左右两侧右乘V，可以得到：

n D

=
X
V
US
(24)
将V 和U 本身分别写成左右排列的列向量：




1
2
1
2
1
2
n D
D
D
D
s
s
s







=






X
v
v
v
u
u
u

(25)
(25) 进一步展开得到：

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
Xv
Xv
Xv
u
u
u

(26)
因此，

j
j
j
s
=
Xv
u
(27)
上式可以理解为X 向vj投影，结果为sjuj。对应运算热图如图 16 所示。注意，vj和uj都是单位
向量，即两者的模都是1。从另外一个角度来看，vj和uj都不含单位，而X 和sj含有单位。


</details>



## Page 15


![Page 15](Book4_Ch15_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
X
1v
@
=
×
1
u
1s
X
2v
@
=
×
2
u
2s
X
3v
@
=
×
3
u
3s
X
4v
@
=
×
4
u
4s

图 16. X 向vj映射结果为sjuj
(27) 左右都是向量，等式两侧分别求模，即L2范数，得到：

1
j
j
j
j
j
j
s
s
s
=
=
=
Xv
u
u

(28)
也就是说Xvj的模为对应奇异值sj。由于奇异值s1到s4从大到小排列，也就是说Xv1的模最
大。这个角度对于理解主成分分析 (principal component analysis, PCA) 极为重要。

叠加
第二种展开方式如下：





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
1
T
2
T
T
T
1
1
2
2
1
1
1
2
2
2
T
n D
D
D
D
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
+






v
v
X
u
u
u
v
v
v
u
u
u
u v
u v
u v
v

(29)
举个例子，对于D = 4 时：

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
3
3
3
4
4
4
s
s
s
s
=
+
+
+
X
u v
u v
u v
u v

(30)
(30) 中奇异值s1到s4从大到小排列，即s1 ≥ s2 ≥ s3 ≥ s4。

</details>



## Page 16


![Page 16](Book4_Ch15_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
注意，sjujvjT 的秩为1。
如图 17 所示，可以发现对应 (30) 等式右侧从左到右的四项相当于逐步还原X。特别地，请大
家注意图 17 左侧四幅热图由上到下颜色逐渐变浅。下一章会深入介绍通过叠加还原原始数据矩
阵。

X
s1u1v1
T
s2u2v2
T
s3u3v3
T
s4u4v4
T

图 17. 四幅热图叠加还原原始图像

张量积
再进一步，利用 (27) 给出的关系，我们将 (30) 写成张量积之和的形式：

(
)
(
)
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
3
3
3
4
4
4
T
T
T
T
1
1
2
2
3
3
4
4
T
T
T
T
1
1
2
2
3
3
4
4
1
1
2
2
3
3
4
4
s
s
s
s
=
+
+
+
=
+
+
+
=
+
+
+
=

+

+

+

X
u v
u v
u v
u v
Xv v
Xv v
Xv v
Xv v
X v v
v v
v v
v v
X v
v
v
v
v
v
v
v

(31)
这就是本书第10 章讲解的“二次投影”再“层层叠加”。
能完成类似 (31) 投影的规范正交基有无数组，为什么 V = [v1, v2, …, vD] 脱颖而出？V 的
特殊性体现在哪？回答这个问题需要优化方面的知识，这是本书第18 章要探讨的话题。

Bk4_Ch15_02.py 中Bk4_Ch15_02_D 部分绘制本节图像。


</details>



## Page 17


![Page 17](Book4_Ch15_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 15 奇异值分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

图 18 四幅子图总结本章主要内容。请大家特别注意，奇异值分解对应“旋转 → 缩放 → 旋
转”，不同于特征值分解的“旋转 → 缩放 → 旋转”。
任何实数矩阵都可以进行奇异值分解，但是只有可对角矩阵才能进行特征值分解。此外，奇
异值分解得到的两个正交矩阵U 和V 一般形状不同。
请大家注意，特征值和奇异值之间的关系。格拉姆矩阵是奇异值分解和特征值分解的桥梁，
这一点本书后续还要反复提到。

图 18. 总结本章重要内容的四幅图

数值线性代数是本书完全没有涉及的板块。
本书有关矩阵分解这个版块介绍了LU 分解、Cholesky 分解、QR 分解、特征值分解、奇异值
分解等等原理和应用，也介绍如何利用Python 函数完成矩阵分解。但是本书没有提到计算机如何
完成这些矩阵分解，也就是Python 库中这些函数的底层算法实现，这就是数值线性代数研究的问
题。
大家如果对这个话题感兴趣的话，可以参考Holger Wendland 的Numerical Linear Algebra: An
Introduction。


</details>
