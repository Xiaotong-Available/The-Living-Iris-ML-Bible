# Book4_Ch11_矩阵分解__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch11_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
11
Matrix Decompositions
矩阵分解
类似代数中的因式分解

宇宙是一部鸿篇巨制，只有掌握它的文字和语言的人才能读懂宇宙；而数学便是解密宇宙的语
言。
The universe is a grand book which cannot be read until one first learns to comprehend the language
and become familiar with the characters in which it is composed. It is written in the language of
mathematics.
—— 伽利略·伽利莱 (Galilei Galileo)  |  意大利物理学家、数学家及哲学家  |  1564 ~ 1642

◄
matplotlib.pyplot.contour() 绘制等高线图
◄
matplotlib.pyplot.contourf() 绘制填充等高线图
◄
numpy.linalg.cholesky() Cholesky 分解
◄
numpy.linalg.eig() 特征值分解
◄
numpy.linalg.qr() QR 分解
◄
numpy.linalg.svd() 奇异值分解
◄
numpy.meshgrid() 生成网格化数据
◄
scipy.linalg.ldl() LDL 分解
◄
scipy.linalg.lu() LU 分解
◄
seaborn.heatmap() 绘制热图


</details>



## Page 2


![Page 2](Book4_Ch11_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

特征值分解
SVD分解
矩阵分解
@
=
@
=
@
=
@
=
@
@
=
@
LDL分解
Cholesky分解
LU分解
QR分解
经济型
完全型
紧凑型
截断型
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


![Page 3](Book4_Ch11_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
11.1 矩阵分解：类似因式分解
矩阵分解 (matrix decomposition) 将矩阵解构得到其组成部分，类似代数中的因式分解。
从矩阵乘法角度，矩阵分解将矩阵拆解为若干矩阵的乘积。
从几何角度，矩阵分解结果可能对应缩放、旋转、投影、剪切等等各种几何变换。而原矩阵
的映射作用就是这些几何变换按特定次序的叠加。
数据科学和机器学习很多算法都直接依赖矩阵分解。本章全景介绍以下几种矩阵分解：
◄ LU 分解 (lower–upper decomposition, LU decomposition)；
◄ Cholesky 分解 (Cholesky decomposition, Cholesky factorization)；
◄ LDL 分解 (lower-diagonal-lower transposed decomposition, LDL/LDLT decomposition)；
◄ QR 分解 (QR decomposition) 本质上就是本书前文介绍的Gram-Schmidt 正交化；
◄ 特征值分解 (eigendecomposition)；
◄ SVD 分解 (singular value decomposition)。
本章偶尔会出现“手算”矩阵分解的情况，这仅仅是为了演示在没有计算机辅助的情况下如何
进行特定矩阵分解。注意，本书完全不要求大家掌握矩阵分解“手算”技巧！
此外，仅仅会调用Numpy 库中函数完成矩阵分解也是远远不够的。
我们需要掌握的是各种不同分解背后的数学思想，更要掌握如何从数据、空间、几何、优
化、统计等角度理解这些矩阵分解，并且清楚它们之间的关系、局限性、应用场合。
在数据分析和机器学习很多算法中，Cholesky 分解、特征值分解和SVD 分解应用较
多，本书此后第12 ~ 16 章将专门讲解这三种矩阵分解。

11.2 LU 分解：上下三角
一说，LU 分解 (lower–upper decomposition, LU decomposition) 由图灵 (Alan Turing) 于1948
年发明；另一说，波兰数学家Tadeusz Banachiewicz 于1938 年发明LU 分解。
LU 分解将一个方阵A，分解为一个下三角矩阵 (lower triangular matrix ) L 和一个上三角矩阵
(upper triangular matrix) U 的乘积，即，

=
A
LU
(1)
(1) 展开来写：

</details>



## Page 4


![Page 4](Book4_Ch11_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1,1
1,2
1,
2,1
2,2
2,
1
1,1
1,
1,2
1,
2,1
2,2
2,2
2,
,1
,2
,
,
1,
,2
,
...
...
0
. .
0
0
0
0
0
.
m
m
m
m
m m
m m
m m
m m
m
m
m
m
m m
m m
a
u
a
a
a
a
a
l
u
u
l
l
u
u
a
l
l
a
l
a
u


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
= 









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










(2)
图 1 所示为LU 分解对应的矩阵运算示意图。LU 分解可以视为高斯消元法 (Gaussian
elimination) 的矩阵乘法形式。

A
=
@
L
U
m × m
m × m
m × m
图 1. LU 分解

本书常用scipy.linalg.lu() 函数进行LU 分解。注意，scipy.linalg.lu() 默认进
行PLU 分解，即，

=
A
PLU
(3)
其中，P 为置换矩阵 (permutation matrix)。scipy.linalg.lu() 函数得到的矩阵L 主对角
线均为1。
前文介绍过，置换矩阵的任意一行或列只有一个1，剩余均为0。置换矩阵的作用是交换矩阵
的行、列。
注意，本书中默认置换矩阵为方阵。置换矩阵的逆还是置换矩阵，置换矩阵必定是正交矩
阵。
图 2 所示为对方阵A 进行PLU 分解运算热图。注意，所有的方阵都可以进行PLU 分解。

A
P
L
U
=
@
@

图 2. 对矩阵A 的PLU 分解热图
PLU 分解有很高的数值稳定性。举个例子，如果 (1) 中矩阵A 中有一个元素的数值特别小，
LU 分解后，得到的L 和U 矩阵会出现数值很大的数。为了避免这种情况，如 (3) 所示，通过一个
置换矩阵P，先对矩阵A 进行变换，然后再进行LU 分解。

</details>



## Page 5


![Page 5](Book4_Ch11_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Bk4_Ch11_01.py 绘制图 2。

11.3 Cholesky 分解：适用于正定矩阵
Cholesky 分解 (Cholesky decomposition) 是LU 分解的特例。丛书在讲解协方差矩阵
(covariance matrix)、数据转换、蒙特卡洛模拟等内容都会使用Cholesky 分解。
Cholesky 分解把矩阵分解为一个下三角矩阵以及它的转置矩阵的乘积：

T
=
A
LL
(4)
也就是说：

1,1
1,2
1,
2,1
2,2
2,
1
1,1
1,
2,1
,1
2,1
2,2
2,2
,2
,1
,2
,
,
1,
,2
,
...
...
0
. .
0
0
0
0
0
.
m
m
m
m
m m
m m
m m
m m
m
m
m
m
m m
m m
a
l
a
a
a
a
a
l
l
l
l
l
l
l
a
l
l
a
l
a
l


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
= 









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










(5)
当然，利用上三角矩阵R，Cholesky 分解也可以写成：

T
=
A
R R
(6)
其中，R = LT。

A
=
@
L
LT
D × D
D × D
D × D
图 3. Cholesky 分解矩阵运算

Numpy 中进行Cholesky 分解的函数为numpy.linalg.cholesky()。请读者自行编写代码
并绘制图 4。

</details>



## Page 6


![Page 6](Book4_Ch11_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
A
L
LT
=
@

图 4. Cholesky 分解示例

注意，只有正定矩阵 (positive definite matrix) 才能Cholesky 分解。下一章将简单地介绍正
定性及其几何内涵。本书第21 章将专门讲解正定性。

LDL 分解：Cholesky 分解的扩展
Cholesky 分解可以进一步扩展为LDL 分解 (LDL decomposition)：

(
)
(
)
T
T
T
1/2
1/2
T
1/2
1/2
=
=
=
A
LDL
LD
D
L
LD
LD

(7)
其中，L 为下三角矩阵，但是对角线元素均为1；D 为对角矩阵，起到缩放作用；几何角度来看，
L 的作用就是“剪切”。也就是说，矩阵A 被分解成“剪切 → 缩放 → 剪切”。
(7) 展开来写：

1,1
2,1
,1
2,1
2,2
,2
,1
,2
1,1
1,2
1,
2,1
2,2
2,
,1
,2
,
,
1
0
0
0
0
1
1
0
0
0
0
1
1
0
0
...
...
.
0
0
1
..
m
m
m
m
m
m m
m m
m m
m m
m
m
m
m
m
m m
a
a
d
l
l
l
d
a
l
a
a
a
a
a
a
l
l
d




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









 (8)
图 5 所示为LDL 分解矩阵运算示意图。
1
1
1
1
A
=
L
m × m
@
D
m × m
m × m
1
1
1
1
@
LT
m × m
图 5. LDL 分解矩阵运算示意图

LDL 分解的函数为scipy.linalg.ldl()，注意这个函数的返回结果也包括置换矩阵。图
6 所示为LDL 分解运算热图。请读者根据前文代码自行绘制图 6。


</details>



## Page 7


![Page 7](Book4_Ch11_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
A
L
D
LT
=
@
@

图 6. LDL 分解示例热图

11.4 QR 分解：正交化
QR 分解 (QR decomposition, QR factorization) 和本书第9 章介绍的格拉姆-斯密特正交化联系
紧密。QR 分解有两种常见形式：
◄ 完全型 (complete)，Q 为方阵；
◄ 缩略型 (reduced)，Q 和原矩阵形状相同。
图 7 所示为形状对n × D 数据矩阵X 进行完全型QR 分解示意图，对应的等式为：

n D
n n
n D



=
X
Q
R

(9)
其中，Q 为方阵，形状为n × n；R 和X 形状一致，形状为n × D。
注意，任何实数矩阵都可以QR 分解。

X
=
Qn × n
@
Rn × D
n × D
n × n
n × D
q1
q2
qn
...

图 7. 完全型QR 分解示意图

图 8 所示为对某个细高数据矩阵X 进行完全型QR 分解运算热图。


</details>



## Page 8


![Page 8](Book4_Ch11_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
X
=
R
Q
n × D
n × n
n × D
@

图 8. 完全型QR 分解热图

方阵Q 为正交矩阵，也就是说：

T
T
n n
n n
n n
n n
n n





=
=
Q Q
Q
Q
I

(10)
图 9 所示为 (10) 运算对应热图。根据本书前文介绍的有关正交矩阵的性质，Q = [q1, q2, …, qn]
是一个规范正交基，张起的向量空间为
n 。

I
=
Q
n × n
n × n
@
QT
n × n

图 9. Q 为正交矩阵

把Q 展开写成 [q1, q2, …, qn]，X 的第一列向量x1可以通过下式得到：



1,1
2,1
1
1
2
1,1
1
2,1
2
,1
1,1
1
0
0
,1
n
n
n
n
r
r
r
r
r
r
r
=
=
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
=








x
q
q
q
q
q
q
q
(11)
上式相当于x1在规范正交基 [q1, q2, …, qn] 张成的空间坐标为 (r1,1, r2,1, …, rn,1)，即 (r1,1, 0, …,
0)。也就是说，x1和q1平行，方向同向或反向。这和本书第9 章介绍的格拉姆-施密特正交化第一
步一致。
q1是单位向量，也就是说：

1,1
1
r = x
(12)

</details>



## Page 9


![Page 9](Book4_Ch11_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
这一点已经说明QR 分解结果不唯一。但是，如果X 列满秩，且R 的对角元素为正实数的情
况下QR 分解唯一。
类似地，X 的第二列向量x2写成：



1,2
2,2
2
1
2
1,2
1
2,2
2
3,2
3
,2
1,2
1
2,2
2
0
0
,2
n
n
n
n
r
r
r
r
r
r
r
r
r
=
=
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
x
q
q
q
q
q
q
q
q
q
(13)
x2在规范正交基 [q1, q2, …, qn] 张成的空间坐标为 (r1,2, r2,2, r3,2, …, rn,1)，即 (r1,2, r2,2, 0, …, 0)。

缩略型
图 7 对应的完全型QR 分解可以进一步简化。将 (9) 中R 上下切一刀，让上方子块为方阵，下
方子块为零矩阵O。这样 (9) 可以写成分块矩阵乘法：

(
)
(
)
(
)
(
)
D D
n D
n D
D D
n D
D D
n
n D
n
n D
n D
D
n D
D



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




=
=
+
=





R
X
Q
Q
Q
R
Q
O
Q
R
O

(14)
其中，Qn × D和X 矩阵形状相同，而RD × D为上三角方阵。注意，上式中零矩阵O 的形状为(n
– D) × D，其所有元素均为0。
图 10 所示为QR 分解从完全型到缩略型简化过程。

X
=
Qn×n
@
Rn×D
n × D
n × n
n × D
q1
q2
qn
...
O
X
=
Qn×D
@
RD×D
n × D
n × D
D × D
q1
q2
qD
...


</details>



## Page 10


![Page 10](Book4_Ch11_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 10. QR 分解从完全型到缩略型简化过程

图 11 所示为对矩阵X 进行缩略型QR 分解运算热图。

Xn×D
=
RD×D
Qn×D
n × D
n × D
D × D
@

图 11. 缩略型QR 分解热图

列向量两两正交
虽然 (14) 中矩阵Qn × D不是一个方阵，但列向量也两两正交，因为，

(
)
T
n D
n D
D D



=
Q
Q
I

(15)
注意，Qn × D不再是正交矩阵。正交矩阵的前提是矩阵为方阵。
把Q 展开写成 [q1, q2, …, qD]，代入上式得到：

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
2
2
1
2
2
2
T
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
D D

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
q
q q
q q
q q
q
q q
q q
q q
Q Q
q
q
q
q
q q
q q
q q

(16)
其中，qj向量为n 行。图 12 所示为QTQ 运算对应的热图。

I
=
Q
@
QT
D × D
D × n
n × D
图 12. QTQ 运算对应的热图

</details>



## Page 11


![Page 11](Book4_Ch11_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
几何视角
从几何角度来看，如图 13 所示，QR 分解完成对数据矩阵X 的正交化。X 的列向量 [x1, x2, …,
xD] 可能并非两两正交，经过QR 分解得到的 [q1, q2, …, qD] 两两正交，且每个向量为单位向量。
[q1, q2, …, qD] 是一个规范正交基。[q1, q2, …, qD] 的重要特点是q1平行于x1，通过逐步正交投
影得到qj (j = 2, 3, …, D)。
当然，对数据矩阵X 的正交化方法并不唯一，不同正交化方法得到的规范正交基也不同。本
书后面还会介绍其他正交化方法，请大家注意区分结果的差异以及应用场合。

0
x1
x2
x3
xD
q1
q2
qD
...
Xn×D
x1 x2
...
xD
Qn×D
q1 q2
...
qD
...

图 13. QR 分解背后的几何意义

Bk4_Ch11_02.py 绘制本节热图。

11.5 特征值分解：刻画矩阵映射的特征

枯燥的定义
对于方阵A，如果存在非零向量 (non-zero vector) v 使得：

</details>



## Page 12


![Page 12](Book4_Ch11_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com


=
Av
v
(17)
v 就是的A 的特征向量 (eigen vector)，标量λ 被称作特征值 (eigen value)。特征向量v 代表方
向，通常是列向量；特征值λ 是在这个方向上的比例，特征值是标量。
(17) 可以写作：

(
)
0

−
=
A
I v

(18)
其中，I 是单位阵 (identity matrix)。
并不是所有方阵都可以特征值分解，只有可对角化矩阵 (diagonalizable matrix) 才能进行特征
值分解。如果一个方阵A 相似于对角矩阵，也就是说，如果存在一个可逆矩阵V 使得矩阵乘积
V−1AV 结果为对角矩阵，则A 就被称为可对角化 (diagonalizable)。大家是否还记得，本书前文讲
解几何变换时提到，我们更喜欢看到对角阵，因为几何角度来看对角阵代表“立方体”。

二维方阵
假设某个二维方阵A，有两个特征值和特征向量：

1
1 1
2
2
2


=
=
Av
v
Av
v
(19)
两个特征向量可以构成矩阵V，用两个特征值构造对角阵Λ，上式可以写成：




1
1
2
1
2
2
0
0




=




V
V
Λ
A v
v
v
v

(20)
即，

=
AV
VΛ
(21)
(21) 可以进一步写成：

1
−
=
A
VΛV

(22)
上式就叫做矩阵A 的特征分解 (eigen-decomposition)。Λ 被称作特征值矩阵，V 被称作特征向
量矩阵。

多维方阵
对于D × D 方阵A，如果存在如下一系列等式：

</details>



## Page 13


![Page 13](Book4_Ch11_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
1 1
2
2
2
D
D
D



=


=



=

Av
v
Av
v
Av
v

(23)
整理上式得到：




1
2
1 1
2
2
D
D
D



=
Av
Av
Av
v
v
v

(24)
即，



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






V
V
Λ
A v
v
v
v
v
v

(25)

特征多项式
方阵A 特征多项式 (characteristic polynomial) 可以这样获得：

( )
p 

=
−
A
I
(26)
A 的特征方程 (characteristic equation) 为：

0

−
=
A
I

(27)
特征方程可以用来求解矩阵的特征值，从而进一步求解对应的特征向量。

手算特征值分解
给定如下矩阵A：

1.25
0.75
0. 5
.25
7
1


= 


−
−

A

(28)
方阵A 的特征方程为：

(
)(
)
2
( )
1.25
2.5
1
2
0.5
0
1.25
0.75
0.75
p








−
−
=
−
−
−
=
−
=
−
+ =
−
=
A
I

(29)
求解 (29) 所示一元二次方程，得到p(λ) 的两个根分别为：

1
2
0.5,
2


=
=

(30)

</details>



## Page 14


![Page 14](Book4_Ch11_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
对于 λ1 = 0.5，

(
)
1,1
1
1
2,1
1.25
0.75
0.5
0
0.75
0
0.5
0
1.25
0
v
v











−
=
−
=












−






−

A
I v

(31)
得到如下等式：

2
1,1
,1
0
v
v
−
=

(32)
满足如上等式的向量都是特征向量，选择第一象限的单位向量为特征向量v1

1
2 2
2 2


= 





v

(33)
这一步可以看出特征向量不唯一。本书中，特征向量一般都是单位向量，除非特殊说明。
对于 λ2 = 2，

(
)
1,2
2
2
2,2
1.25
0.7
.
0
1.
2
25
5
0
0 75
0
2
0
v
v











−
=
−
=













−



−



A
I v

(34)
得到如下等式：

2
1,2
,2
0
v
v
+
=

(35)
同样，满足如上等式的向量都是特征向量，选择第二象限的单位向量为特征向量v2

2
2 2
2 2


−
= 





v

(36)
图 14 所示为候选特征向量之间关系。
v1
v2

图 14. 候选特征向量
这样我们可以得到特征向量矩阵V：

2 2
2 2
2 2
2 2


−
= 





V

(37)
V 的逆为：

</details>



## Page 15


![Page 15](Book4_Ch11_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
2 2
2 2
2 2
2 2
−


= 

−




V

(38)
大家可能已经发现：

T
1
−
=
V
V

(39)
这是因为 (28) 中A 为对称矩阵。
对称矩阵
对称矩阵的特征值分解又叫谱分解 (spectral decomposition)。如果A 为对称矩阵，则 (22) 可以
写作：

T
=
A
VΛV

(40)
V 为正交矩阵，即满足：

T =
VV
I
(41)
谱分解是特征值分解的一种特殊情况，本书第13 章会专门介绍。
几何视角
对于一个细高的长方形实数矩阵X 来说，它本身肯定不能进行特征值分解。但是，它的两个
格拉姆矩阵XTX 和XXT都是对称阵！如图 15 所示，XTX 和XXT都可以进行特征值分解，而且分解
得到的特征向量矩阵V 和U 都是正交矩阵。
V = [v1, v2, …, vD] 张起的向量空间为
D 。U = [u1, u2, …, un] 张起的向量空间为
n 。之所以
用V 和U 分别表达特征向量矩阵，是为了和下一节奇异值分解呼应。
X
XT
X
@
=
XTX
n × n
D × D
X
XT
@
=
XXT
V
U
n
D
v1
vj
vD
...
...
u1
ui
un
Eigen decomposition
Eigen decomposition

图 15. 对Gram 矩阵特征值分解

</details>



## Page 16


![Page 16](Book4_Ch11_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

如果本书有关特征值分解内容就此结束的话，相信所有读者会极其失望，说好的“图
解”呢？多视角呢？空间、几何、数据、优化、统计视角又在哪？特征值分解是矩阵分解中的一
道“大菜”，它在数据科学和机器学习领域应用非常广泛，本节仅仅介绍其皮毛。本书第13、14 章
专门讲解特征值分解及其应用。

11.6 奇异值分解：适用于任何实数矩阵
如果特征值分解是“大菜”，奇异值分解绝对就是矩阵分解中的“头牌”！本节将蜻蜓点水地介绍
一些奇异值分解最基本概念，并让大家尝尝手算奇异值分解的滋味！
本书第15、16 两章专门讲解奇异值分解和应用。本书最后三章还会梳理特征值分解和
奇异值分解之间关系，以及它们和数据、空间、统计等概念的关系，把大家对矩阵分解的认识提
高一个全新高度。

定义
对矩阵Xn×D奇异值分解 (Singular Value Decomposition, SVD)，得到：

T
n D
=
X
USV
(42)
S 主对角线元素si为奇异值 (singular value)。一些教材用Σ 代表奇异值矩阵，而本系列丛书专
门用Σ 作为协方差矩阵记号。本书也会用S 代表“缩放”矩阵，这和奇异值分解中的S 在功能上完
全一致。
U 的列向量称作左奇异值向量 (left singular vector)。
V 的列向量称作右奇异值向量 (right singular vector)。
常用的SVD 分解有四种类型。完全型SVD 分解中，U 和V 为方阵，S 和X 的形状相同，具
体如图 16 所示。本书第15、16 章会介绍SVD 的四种分解类型。
X
=
U
@
S
VT
n × D
n × n
n × D
D × D
@
u1
u2
un
...
s1
s2
sD
v1
T
v2
T
vD
T
...


</details>



## Page 17


![Page 17](Book4_Ch11_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 16. SVD 分解示意图
任何实数矩阵都可以SVD 分解。“任何”二字奠定了奇异值分解宇宙第一矩阵分解的地位！不
管是方阵，还是细高、宽矮矩阵，SVD 分解都能处理，可谓兵来将挡、水来土掩。

两个规范正交基
在完全SVD 分解中，U 和V 都是正交矩阵。这也就是说，向量空间视角下，U 和V 都是规
范正交基！如图 17 所示，这相当于一个SVD 完成了图 15 中两个特征值分解。
SVD 分解也是对原始数据矩阵进行正交化的工具，本章前文提到QR 分解和特征值分解都可
以得到规范正交基，这些矩阵分解之间的区别和联系是什么？得到的规范正交基有什么不同？它
们和向量空间又有怎样关系？这是本书最后三章“数据三部曲”要回答的问题。

X
V
U
n
D
v1
vj
vD
...
...
u1
ui
un

图 17. 对X 矩阵完全SVD 分解获得两个规范正交基
手算奇异值分解
给定矩阵X：

0
1
1
1
1
0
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
X

(43)
前文提过，细高或宽矮的长方形矩阵在进行矩阵运算时并不友好，我们通常需要将它们“平
方”，写成格拉姆矩阵XTX 这种形式。为求解V，先计算第一个格拉姆矩阵——XTX，

</details>



## Page 18


![Page 18](Book4_Ch11_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
T
0
1
0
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
0
1
0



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






X X

(44)
进一步计算得到XTX 特征值和特征向量：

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
2
2


=
=












−










=
=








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

v
v

(45)
然后，计算第二个格拉姆矩阵——XXT，

T
T
0
1
0
1
1
1
0
1
1
1
1
1
2
1
1
0
1
0
0
1
1










=
=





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
XX

(46)
注意区分，XTX 形状为2 × 2，XXT形状为3 × 3。
计算XXT特征值和特征向量：

2
1
3
2
3
1
3
0
1
3
2
6
3
2

2
0

3
6
3
2
1
3
2
6
3



=


=

=





































=
= 






= −


















−
























1
u
u
u

(47)
奇异值矩阵S 如下：

1
1
2
2
0
0
3
0
0
0
0
1
0
0
0
0
0
0
s
s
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






S

(48)
(45) 和 (47) 中都得到了λ1和λ2这两个特征值。奇异值矩阵S 对角线元素为λ1和λ2平方根。
这一点是特征值分解和SVD 分解的一个重要的区别，也是一个重要的联系。
因此，X 的完全型SVD 分解为：

</details>



## Page 19


![Page 19](Book4_Ch11_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 11 矩阵分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
T
1
2
3
2
3
6
2
2
3
0
2
3
2
2
0
0
1
3
6
2
2
0
0
2
2
1
2
3
2
3
6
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
−










−





=
−












X
USV

(49)
再次强调，本书绝不要求大家掌握如何徒手进行SVD 分解。大家需要掌握的是SVD 背后的
数学思想，如何利用不同视角理解SVD 分解。

本章开启了本书一个全新的板块——矩阵分解。以下四幅图总结本章的主要内容。请大家将
不同矩阵分解对号入座。

图 18. 总结本章重要内容的四幅图
矩阵分解看着让人眼花缭乱，但是万变不离其宗——矩阵乘法！大家很快就会看到，我们会
反复使用矩阵乘法的两个视角来分析各种矩阵分解。矩阵分解让我们从一个全新的高度领略到了
矩阵乘法的魅力。
数据视角、几何视角，这两点绝对是学好矩阵分解的利器，怎么强调都不为过。有数据的地
方，就有矩阵！有矩阵的地方，就有向量！有向量的地方，就有几何！
下面五章将展开讲解Cholesky 分解、特征值分解和奇异值分解。本书最后三章会结合几何、
数据、空间、应用等概念，再次升华矩阵分解！也就是说，有向量的地方，肯定有空间！

习惯通过做题学习数学的读者，给大家强推Nathaniel Johnston 编写的Introduction to Linear
and Matrix Algebra 和Advanced Linear and Matrix Algebra 两本线性代数教材。该书作者并非什么
“大家”，但是依我看，这两本书远好于绝大多数线性代数教材。

</details>
