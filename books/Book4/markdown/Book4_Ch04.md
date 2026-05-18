# Book4_Ch04_矩阵__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch04_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
4
Matrix
矩阵
所有矩阵运算都是重要数学工具，都有应用场景

数字统治万物。
Number rules the universe.
—— 毕达哥拉斯 (Pythagoras)  |  古希腊哲学家、数学家  |  570 ~ 495 BC

◄
numpy.add() 矩阵加法运算，等同于 +
◄
numpy.array() 构造多维矩阵/数组
◄
numpy.linalg.det() 计算行列式值
◄
numpy.linalg.inv() 计算矩阵逆
◄
numpy.linalg.matrix_power() 计算矩阵幂
◄
numpy.matrix() 构造二维矩阵，有别于numpy.array()
◄
numpy.multiply() 矩阵逐项积
◄
numpy.ones() 生成全1 矩阵，输入为矩阵形状
◄
numpy.ones_like() 用来生成和输入矩阵形状相同的全1 矩阵
◄
numpy.subtract() 矩阵减法运算，等同于 -
◄
numpy.trace() 计算矩阵迹
◄
numpy.zeros() 生成零矩阵，输入为矩阵形状
◄
numpy.zeros_like() 用来生成和输入矩阵形状相同的零矩阵
◄
tranpose() 矩阵转置，比如A.transpose()，等同于A.T


</details>



## Page 2


![Page 2](Book4_Ch04_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

矩阵基础
行数、列数
矩阵元素序号
分割成列向量、行向量
矩阵形状
向量
行向量
列向量
方阵
对称矩阵
对角矩阵
单位矩阵
上三角
下三角
长方形矩阵
矩阵乘法
乘法规则
一般不满足交换律
矩阵的幂
两个视角
标量积展开
外积展开
矩阵逆
运算规则
行列式值不为零，方阵存在逆
其他运算
转置
迹
逐项积
行列式值
矩阵
基本运算
加、减
标量乘法


</details>



## Page 3


![Page 3](Book4_Ch04_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
4.1 矩阵：一个不平凡的表格
别怕，矩阵无非就是一个表格！
一般来说，矩阵是由标量组成的矩形数组 (array)。但是，矩阵内的元素不局限于标量，也可
以是虚数、符号，乃至代数式、偏导等等。
在有些语境下，更高维度的数组叫张量 (tensor)，因此向量和矩阵可以分别看作是一维和二维
的张量。严格来讲，张量是不同参考系间特定的变换法则。从这个角度来看，矩阵完成特定的线
性映射 (linear mapping)，矩阵的不平凡之处就在于此。
本书矩阵通常由粗体、斜体、大写字母表示，比如X、V、A、B 等。特别地，我们用X 表达
样本数据矩阵。
注意，如果是随机变量Xj构成的列向量，本系列丛书会用希腊字母χ，比如D 维随机变
量χ = [X1, X2, …, XD]T。
如图 1 所示，一个n × D (n by capital D) 矩阵X，具体如下：

1,1
1,2
1,
2,1
2,2
2,
,1
,2
,
D
D
n D
n
n
n D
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

(1)
其中，n 是矩阵行数 (number of rows in the matrix)，D 是矩阵列数 (number of columns in the
matrix)。
n × D
n rows
D columns
First row
First column
ith row
jth column
xi,j

图 1. n × D  矩阵X

从数据角度，n 是样本个数，D 是样本数据特征数。比如，鸢尾花数据集，不考虑标签 (即鸢
尾花三大类setosa、versicolor、virginica)，数据集本身n = 150，D = 4。

</details>



## Page 4


![Page 4](Book4_Ch04_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本系列丛书《数学要素》第1 章专门聊过为什么会选择n 和D 这两个字母，这里就不再
重复。

矩阵构造
矩阵X 中，元素 (element) xi,j被称作 (i, j) 元素 (i j entry 或 i j element)。xi,j出现在i 行、j 列
(appears in row i and column j)。
注意i 和j 的先后次序，先说行，再说列。
重要的事情说几遍都不嫌多！如图 2 所示，矩阵X 可以看做是由一组行向量或列向量按照一
定规则构造。比如，矩阵X 可以写成一组上下叠放的行向量：

( )
( )
( )
1
1,1
1,2
1,
2
2,1
2,2
2,
,1
,2
,
D
D
n D
n
n
n
n D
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




x
x
X
x

(2)
其中，行向量 x(i) 为矩阵X 第i 行，具体为：

( )
,1
,2
,
i
i
i
i D
x
x
x


= 

x

(3)
以鸢尾花数据集为例，它的每一行代表一朵花。
x1
x2
...
xD
x(1)
x(2)
x(3)
...
x(n 1)
x(n)
X
X
n × D
n × D

图 2. 矩阵可以看做是由行向量或列向量构造
矩阵X 也可以写成一组左右放置的列向量：

</details>



## Page 5


![Page 5](Book4_Ch04_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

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
n D
D
n
n
n D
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
=
= 







X
x
x
x

(4)
其中，列向量 xj 为矩阵X 第j 列：

1,
2,
,
j
j
j
n j
x
x
x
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

(5)
还是以鸢尾花数据集为例，它的每一列代表一个特征，比如花萼长度。再次强调，一般情
况，本书单独给出一个向量时默认其为列向量，除非具体说明。而在数据矩阵中，每一行行向量
代表一个数据点。
实际上，图 2 思路是用纵线或横线将矩阵划分成分块矩阵 (block matrix)。
分块矩阵有助于简化矩阵运算，本书第6 章将深入介绍分块矩阵相关内容。

Bk4_Ch4_01.py 介绍如何用不同方式构造矩阵。注意，numpy.matrix() 和numpy.array() 都
可以构造矩阵。但是两者结果有显著区别。numpy.matrix() 产生的数据类型是严格的2 维<class
'numpy.matrix'>；而numpy.array()产生的数据可以是1 维、2 维、乃至n 维，类型统称为<class
'numpy.ndarray'>。此外，在乘法和乘幂运算时，这两种不同方式构造的矩阵也会有明显差别，本
章后续将逐步介绍。

4.2 矩阵形状：每种形状都有特殊用途
矩阵形状对于矩阵运算至关重要。本书之前介绍的行向量 (row vector) 和列向量 (column
vector) 也是特殊形状的矩阵。稍作回顾，行向量可以看做一行多列的矩阵，列向量是一列多行矩
阵。
图 3 总结几种常见矩阵形状，本节逐一讲解。


</details>



## Page 6


![Page 6](Book4_Ch04_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Vector
Row vector
Column vector
Multiple rows
and columns
Square
Symmetric
Diagonal
Antidiagonal
Triangular
Lower triangular
Upper triangular
Rectangular
Tall
Wide
Matrix

图 3. 几种常见矩阵形状

方阵
方阵 (square matrix) 指的是行、列数相等的矩阵。n × n 矩阵被称作n 阶方阵 (n-square
matrix)。
对称矩阵 (symmetric matrix) 是一种特殊方阵。对称矩阵的右上和左下方元素以主对角线
(main diagonal) 镜像对称。主对角线和副对角线 (antidiagonal, secondary diagonal, minor diagonal)
的位置如图 4 所示。
对称矩阵转置 (transpose) 结果为本身。比如，满足下式的矩阵A 便是对称矩阵：

T
=
A
A
(6)
本章后续将详细介绍转置运算。

</details>



## Page 7


![Page 7](Book4_Ch04_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Antidiagonal
Main diagonal

图 4. 主对角线和副对角线

对角矩阵
对角矩阵 (diagonal matrix) 是主对角线之外的元素皆为0 (its non-diagonal entries of a square
matrix are all zero) 的矩阵，比如下例：

1
2
0
0
0
0
0
0
n n
n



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
Λ

(7)
图 5 比较对称矩阵和对角矩阵。

图 5. 对称矩阵和对角矩阵之间关系

但是，对角矩阵也可以是长方形矩阵，如图 6 所示。图 6 右侧两种对角矩阵可以叫做长方形对
角矩阵 (rectangular diagonal matrix)。我们将在奇异值分解 (Singular Value Decomposition, SVD) 中
看到它们的应用。
请大家注意，不加说明时，本书中的对角矩阵都是方阵。为了方便区分，本书一般管形状
为方阵的对角矩阵叫“对角方阵”。

</details>



## Page 8


![Page 8](Book4_Ch04_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

图 6. 三种对角矩阵

副对角矩阵 (anti-diagonal matrix) 是副对角线之外元素皆为0 的矩阵。
本书还常用diag() 函数。如图 7 所示，diag(A) 提取矩阵A 主对角线元素，结果为列向量。此
外，diag(a) 将向量a 展成对角方阵D，D 主对角线元素依次为向量a 元素。
Python 中，完成diag() 函数为numpy.diag()。注意，numpy.diag(A) 提取矩阵A 对角
线元素，结果为一维数组。结果虽然形似行向量，但是严格来说它并不是行向量。

A
diag(A)
a
diag(a)
D

图 7. diag() 函数

Bk4_Ch4_02.py 展示如何使用numpy.diag()。

单位矩阵
单位矩阵 (identity matrix) 是一种特殊对角矩阵。n 阶单位矩阵 (n-square identity matrix) 的特
点是n × n 方阵对角线上的元素为1，其他为0。本书中，单位矩阵用I 来表达：

1
0
0
0
1
0
0
0
1
n n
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
I

(8)

</details>



## Page 9


![Page 9](Book4_Ch04_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
也有很多文献用E 代表单位矩阵。本书的E 专门用来代表标准正交基 (standard orthonormal
basis)。本书第7 章会讲解标准正交基和其他类型基底。

三角矩阵
三角矩阵 (triangular matrix) 也是特殊的方阵。如果方阵对角线以下元素均为零，这个矩阵被
称作上三角矩阵 (upper triangular matrix)：

1,1
1,2
1,
2,2
2,
,
...
0
...
0
0
...
n
n
n n
n n
u
u
u
u
u
u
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




U

(9)
如果方阵对角线以上元素均为零，这个矩阵被称作下三角矩阵 (lower triangular matrix)：

1,1
2,1
2,2
,1
,2
,
0
...
0
...
0
...
n n
n
n
n n
l
l
l
l
l
l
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




L

(10)
提一嘴，如果矩阵A 为可逆矩阵 (invertible matrix, non-singular matrix)，A 可以通过LU 分解
变成一个下三角矩阵L 与一个上三角矩阵U 的乘积。
本书第11 ~ 16 章将介绍包括LU 分解在内的各种常见矩阵分解。

长方形矩阵
长方形矩阵 (rectangular matrix) 是指行数和列数不相等的矩阵，可以是“细高”或“宽矮”。常见
的数据矩阵几乎都是“细高”长方形矩阵，形状类似图 1。
计算时，长方形矩阵的形状并不“友好”。比如，很多矩阵分解都是针对方阵。图 8 所示为将细
高数据矩阵X 变成两个不同方阵的矩阵乘法运算过程。图 8 结果叫格拉姆矩阵 (Gram matrix)，XTX
可以理解为X 的“平方”。XTX 还是对称矩阵，即满足XTX = (XTX)T。本书后文将会在，Cholesky
分解、特征值分解、空间等话题中见到格拉姆矩阵。
多说一嘴，处理长方形矩阵有一个利器，这就是宇宙无敌的奇异值分解 (Singular Value
Decomposition)，即SVD。SVD 分解可以说是最重要的矩阵分解，没有之一。请大家格外关注本
书第15、16 章。此外，本书最后三章“数据三部曲”，也离不开SVD 分解。


</details>



## Page 10


![Page 10](Book4_Ch04_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
X
XT
X
@
=
XTX
n × D
n × n
D × D
X
XT
@
=
XXT

图 8. 将长方形矩阵变成方阵

4.3 基本运算：加减和标量乘法

矩阵加减
两个相同大小的矩阵A 和B 相加，指的是把这两个矩阵对应位置元素分别相加，具体如下：

1,1
1,1
1,2
1,2
1,
1,
2,1
2,1
2,2
2,2
2,
2,
,1
,1
,2
,2
,
,
...
...
...
n
n
n
n
m n
m n
m
m
m
m
m n
m n
m n
a
b
a
b
a
b
a
b
a
b
a
b
a
b
a
b
a
b



+
+
+




+
+
+


= 



+
+
+




A
+ B

(11)
矩阵加法交换律 (commutative property) 指的是：

+
=
+
A
B
B
A
(12)
矩阵加法结合律 (associative property) 指的是：

(
)
(
)
+
+
=
+
+
=
+
+
A
B
C
A
B
C
A
B
C
(13)
矩阵减法的运算规则和加法一致。

零矩阵
丛书用O 表示元素全为0 的矩阵，即零矩阵 (zero matrix)。

</details>



## Page 11


![Page 11](Book4_Ch04_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
零矩阵具有以下性质：

+
=
+
=
−
=
A
O
O
A
A
A
A
O

(14)
上式中，A 和O 形状相同。
注意，零矩阵O 参与任何矩阵运算时，请格外考察O 的形状。
numpy.zeros() 用来生成零矩阵，输入为矩阵形状。numpy.zeros_like() 用来生成和
输入矩阵形状相同的零矩阵。
类似地，numpy.ones() 可以生成全1 矩阵，输入为矩阵形状。numpy.ones_like() 用
来生成和输入矩阵形状相同的全1 矩阵。

Bk4_Ch4_03.py 介绍如何完成矩阵加减法运算。

矩阵标量乘法
当矩阵乘以某一标量时，矩阵的每一个元素均乘以该标量，这种运算叫做标量乘法 (scalar
multiplication)。
标量k 和矩阵X 的乘积 (the product of the matrix X by a scalar k) 记做kX：

1,1
1,2
1,
2,1
2,2
2,
,1
,2
,
X
D
D
n
n
n D
k x
k x
k x
k x
k x
k x
k
k x
k x
k x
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
= 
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

(15)
注意，标量k 字母为小写、斜体。当k = 0 时，上式的结果为零矩阵O，形状为n × D。

Bk4_Ch4_04.py 展示如何完成矩阵标量乘法。

4.4 广播原则
NumPy 中的矩阵加减运算常使用广播原则 (broadcasting)。当两个数组的形状并不相同的时
候，可以通过广播原则扩展数组来实现相加、相减等操作。


</details>



## Page 12


![Page 12](Book4_Ch04_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
矩阵和标量之和
图 9 所示为，一个矩阵A 和标量k 之和，相当于矩阵A 的每一个元素加k。比如，

1
2
1
2
2
2
1
2
2
2
3
4
3
4
2
3
4
2
2
3
2
4
2
5
6
5
6
5
6
2
2
5
2
6
2
7
8
+
+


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


+
=
+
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



(16)
上述运算规则也适用于减法。

k
A
+
=
A
+
k
k
k
k
k
k
k
k
k
k
k
k

图 9. 广播原则，矩阵加标量

矩阵和列向量之和
当矩阵A 行数和列向量c 行数相同时，A 和c 可以相加。
如图 10 所示，矩阵A 和列向量c 相加，相当于A 的每一列和c 相加。另外一个视角，列向量
c 首先自我复制，左右排列得到和A 形状相同的矩阵，再和A 相加。

1
2
3
1
2
3
3
1 3
2
3
4
5
3
4
2
3
4
2
2
3
2
4
2
5
6
5
6
1
5
6
1
1
5 1
6 1
6
7
+
+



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









+
=
+
=
+
+
=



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









+
+












(17)
上述规则也同样适用于减法。

c
A
+
=
A
+
c
c
c

图 10. 广播原则，矩阵加列向量

矩阵和行向量之和

</details>



## Page 13


![Page 13](Book4_Ch04_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
同理，当矩阵A 列数和行向量r 列数相同时，A 和r 可以利用广播原则相加减。如图 11 所
示，矩阵A 和行向量r 相加，相当于A 的每一行和r 分别相加。
另外一个视角，行向量r 首先自我复制，上下叠加得到和A 形状相同的矩阵，再和A 相加：



1
2
1
2
2
1
1
2
2 1
3
3
3
4
2
1
3
4
2
1
3
2
4 1
5
5
5
6
5
6
2
1
5
2
6 1
7
7
+
+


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


+
=
+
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



(18)

r
r
r
r
r
A
+
=
A
+

图 11. 广播原则，矩阵加行向量

列向量和行向量之和
利用广播原则，列向量可以和行向量相加。
如图 12 所示，列向量c 自我复制，左右排列得到矩阵的列数和r 列数一致。行向量r 自我复
制，上下叠加得到矩阵和c 的行数一致。然后完成加法运算，比如：



3
3
3
2
1
3
2
3 1
5
4
2
2
1
2
2
2
1
2
2
2 1
4
3
1
1
1
2
1
1
2
1 1
3
2
+
+


















+
=
+
=
+
+
=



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





+
+










(19)
上式中，调转行、列向量顺序，不影响结果。

r
c
+
=
+
r
r
r
r
c
c
c

图 12. 广播原则，列向量加行向量


</details>



## Page 14


![Page 14](Book4_Ch04_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Bk4_Ch4_05.py 完成上述所示广播原则计算。此外，请大家把加号改成减号，验证广播原
则在减法上的运算。

4.5 矩阵乘法：线性代数的运算核心
法国数学家，雅克·菲利普·玛丽·比奈 (Jacques Philippe Marie Binet) 在1812 年首先提出矩
阵乘法运算规则。
毫不夸张地说，矩阵乘法 (matrix multiplication) 在各种矩阵运算中居于核心地位，规则本身
就是人类一项伟大创造！
大家记住，矩阵两大主要功能：1) 表格；2) 线性映射。
线性映射就体现在矩阵乘法中。比如Ax = b 完成
→
x
b 的线性映射；反之，如果A 可逆，
A−1完成
→
b
x 的线性映射。

1
−
=
=
Ax b
x A b
x
b
(20)

规则
矩阵A 的列数等于矩阵B 的行数，A 和B 两个矩阵可以相乘。如果，矩阵A 的形状是n ×
D，矩阵B 的形状是D × m，两个矩阵的乘积结果C = AB 的形状是n × m：

1,1
1,2
1,
2,1
2,2
2,
,1
,2
,

@
C
A
B
A
B
m
m
n m
n D
D m
n D
D m
n
n
n m
c
c
c
c
c
c
c
c
c











=
=
= 








(21)
其中，

1,1
1,2
1,
1,1
1,2
1,
2,1
2,2
2,
2,1
2,2
2,
,1
,2
,
,1
,2
,
,
A
B
D
m
D
m
n D
D m
n
n
n D
D
D
D m
a
a
a
b
b
b
a
a
a
b
b
b
a
a
a
b
b
b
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

(22)
矩阵乘法是一种 “矩阵 → 矩阵” 的运算规则。注意，向量也是特殊的矩阵。为了配合NumPy
计算，丛书也用 @ 代表矩阵乘法运算符。

矩阵乘法规则
图 13 所示为矩阵乘法规则示意图。A 第i 行元素分别和B 的第j 列元素相乘，再求和，得到C
的 (i, j) 元素：

</details>



## Page 15


![Page 15](Book4_Ch04_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

,
,1 1,
,2 2,
,
,
...
i j
i
j
i
j
i D D j
c
a b
a b
a
b
=
+
+
+

(23)

n × D
D × m
n × m
C
A
B
i row
j column
ci,j
D columns
D rows
=
@
a(i)
bj

图 13. 矩阵乘法规则

用矩阵乘法来表达 (23)，即，

( )
,
i
i j
j
c
= a
b
(24)
其中，a(i) 是A 第i 行元素构成的行向量，bj 是B 的第j 列元素构成的列向量。a(i) 和 bj 元素个
数都是D 个。(24) 也可以写成两个列向量的向量内积，即，

( )
( )
T
T
,
,
i
i
i j
j
j
c
=

=
a
b
a
b

(25)
a(i) 为行向量，转置后a(i)T为列向量。
这是理解矩阵乘法的“第一视角”，下一节我们会从两个不同视角来看矩阵乘法。
此外，本书在第6 章讲解分块矩阵时会介绍更多矩阵乘法视角。

Bk4_Ch4_06.py 介绍如何借助Numpy 完成矩阵乘法运算。值得注意的是，对于两个由
numpy.array() 产生的数据，使用*相乘，得到的乘积是对应元素分别相乘，广播法则有效；
而两个由numpy.matrix() 产生的2 维矩阵，使用*相乘，则得到结果等同于@。如果，分别由
numpy.array() 和 numpy.matrix() 产生的数据，使用*相乘，则等同于@。请大家运行
Bk4_Ch4_07.py 给出的三个乘法例子，自行比较结果。

规则

</details>



## Page 16


![Page 16](Book4_Ch04_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
一般情况，矩阵乘法不满足交换律：

AB
BA


(26)
另外，请大家注意以下矩阵乘法规则：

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
(
)
k
k
k
k
=
=
=
=
=
=
+
=
+
AO
O
ABC
A BC
AB C
AB
A B
A
B
AB
A B
C
AB
AC

(27)
矩阵和单位矩阵的乘法：

m n n n
m n
m m
m n
m n






=
=
A
I
A
I
A
A

(28)
注意，上式中两个单位矩阵的形状不同。
下一章最后部分将探讨矩阵乘法常见的“雷区”，请大家留意。

矩阵的幂
n 阶方阵 (n-square matrix) A 的矩阵的幂 (powers of matrices) 为：

0
1
2
1
n
n
+
=
=
=
=
A
I
A
A
A
AA
A
A A

(29)

Bk4_Ch4_08.py 展示如何计算矩阵幂。乘幂运算符**对numpy.array() 和
numpy.matrix() 生成的数据有不同的运算规则。numpy.matrix() 生成矩阵A，A**2，是
矩阵乘幂；numpy.array() 生成的矩阵B，B**2 是对矩阵B 元素分别平方。请大家比较
Bk4_Ch4_09.py 给出的两个例子。

4.6 两个视角解剖矩阵乘法
为了更好理解矩阵乘法，我们用两个 2 × 2 矩阵相乘来讲解，具体如下：

</details>



## Page 17


![Page 17](Book4_Ch04_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1,1
1,2
1,1
1,2
2,1
2,2
2,1
2,2
1,1 1,1
1,2
2,1
1,1 1,2
1,2
2,2
2,1 1,1
2,2
2,1
2,1 1,2
2,2
2,2
@
AB
A
B
a
a
b
b
a
a
b
b
a b
a b
a b
a b
a b
a b
a b
a b
=



= 





+
+


= 

+
+



(30)
图 14 所示为两个2 × 2 矩阵相乘如何得到结果的每一个元素。这部分内容虽然在本系列丛书
《数学要素》一册已经讲过一遍，为了加强大家对矩阵乘法理解，请学过的大家也耐心把本节内
容扫读一遍。
下面，我们从两个视角来剖析矩阵乘法。

@
=
a1,1
a1,2
a2,1
a2,2
b1,1
b1,2
b2,1
b2,2
a1,1b1,1 + a1,2b2,1
a1,1b1,2 + a1,2b2,2
a2,1b1,1 + a2,2b2,1
a2,1b1,2 + a2,2b2,2
@
a1,1
a1,2
b1,1
b2,1
a1,1b1,1 + a1,2b2,1
@
a1,1
a1,2
b1,2
b2,2
a1,1b1,2 + a1,2b2,2
@
a2,1
a2,2
b1,1
b2,1
a2,1b1,1 + a2,2b2,1
@
a2,1
a2,2
b1,2
b2,2
a2,1b1,2 + a2,2b2,2
=
=
=
=
A
B
C
a(1)
a(1)
a(2)
a(2)
b1
b2
b1
b2
c1,1
c1,2
c2,1
c2,2

图 14. 矩阵乘法规则，两个2 × 2 矩阵相乘为例

第一视角
第一视角是矩阵运算的常规视角，也叫做标量积展开。
如图 14 所示，矩阵乘法AB 中，位于左侧的A 写成一组行向量；位于右侧的B 写成一组列向
量。
A 的第i 行a(i) 乘以B 的第j 列bj，得到乘积C 的 (i, j) 元素ci,j：

</details>



## Page 18


![Page 18](Book4_Ch04_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
( )


( )
( )
( )
( )
1,1
1,2
1,1
1,2
1 2
2,1
2,2
2 1
2 1
2,1
2,2
1 2
1
1
1
1
2
1
2 1 2
2
2
2
1
2
2 1
2 2
1,1 1,1
1,2
2,1
1,1 1,2
1,2
2,2
2,1 1,1
2,2
2,1
2,1 1,2
@
a
a
b
b
b
b
a
a
a b
a b
a b
a b
a b
a b
a b
a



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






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


















=
= 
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
+
+
=
+
+
AB
A
B
a b
a b
a
b
b
a
b
a
b
a
1,1
1,2
2,2
2,2
2,1
2,2
c
c
b
c
c




=









(31)

第二视角
矩阵乘法的第二视角叫做外积展开。
将矩阵乘法AB 中，位于左侧的A 写成一组列向量；位于右侧的B 写成一组行向量。如下所
示，我们把AB 展开写成矩阵加法：



( )
( )
( )
( )
1,1
1,2
1,1
1,2
1 2
2,1
2,2
2 1
2 1
2,1
2,2
1 2
1
1,1
1,2
1
2
1
2
1
2
1,1
1,2
2,1
2,2
1 2
2
1 2
1 2
2,1
2,2
2 1
2 1
2 1
1,1 1,1
1,
@
@
@
b
b
a
a
a
a
b
b
a
a
b
b
b
b
a
a
a b
a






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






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























=
=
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
=
AB
A
B
b
a
a
a b
a b
b
1 1,2
1,2
2,1
1,2
2,2
2,1 1,1
2,1 1,2
2,2
2,1
2,2
2,2
2 2
2 2
1,1 1,1
1,2
2,1
1,1 1,2
1,2
2,2
1,1
1,2
2,1 1,1
2,2
2,1
2,1 1,2
2,2
2,2
2,1
2,2
b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
c
c
a b
a b
a b
a b
c
c






+








+
+




=
=




+
+





(32)
矩阵乘法极其重要，本书第5、6 章还将深入探讨矩阵乘法，并介绍更多视角。

4.7 转置：绕主对角线镜像
矩阵的行列互换得到的新矩阵的操作为矩阵转置 (matrix transpose)。转置是一种“矩阵 → 矩
阵”运算。
如图 15 所示，一个n × D 矩阵A 转置得到D × n 矩阵B，整个过程相当于矩阵A 绕主对角线
镜像。矩阵A 的转置 (the transpose of a matrix A) 记作AT或A'。为了和求导记号区分，本书仅采
用AT记法。


</details>



## Page 19


![Page 19](Book4_Ch04_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
B = AT
A = BT
A
B
n × D
D × n
a1
a2
a3
a4
a1
T
a2
T
a3
T
a4
T

图 15. 矩阵转置

如图 15 所示，将矩阵A 写成一组列向量：

1
2
3
4
= 



A
a
a
a
a

(33)
矩阵A 转置AT可以展开写成：

T
1
T
2
T
T
3
T
4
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
a
a
A
a
a

(34)
反之，将图 15 中矩阵A 写成一组行向量：

( )
( )
( )
1
2
6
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




a
a
A
a

(35)
AT可以写成：

( )
( )
( )
1
2
6
T
T
T
T


= 



A
a
a
a

(36)
如上文所述，一个n × D 矩阵A 转置结果为自身，则称A 对称 (symmetric)：

T
=
A
A
(37)
列向量和自身的张量积，比如

a
a ，就是对称矩阵。
矩阵转置如下几个重要性质值得大家重视：

</details>



## Page 20


![Page 20](Book4_Ch04_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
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
T
T
T
T
T
T
T
T
T
T
T
T
T
T
T
T
T
T
T
1
2
3
3
2
1
k
k
k
k
=
+
=
+
=
=
=
=
A
A
A
B
A
B
A
A
AB
B A
ABC
C B A
A A A
A
A
A A A

(38)
等长列向量a 和b 的标量积等价于a 的转置乘b，或b 的转置乘a：

T
T
1 1
2
2
,
n
n
a b
a b
a b

=

=
=
=
=
+
+
+
a b
b a
a b
a b
b a

(39)
a 的模 (L2范数) 也可以写成a 转置乘自身，再开方：

2
T
T
2
,

,
=

=
=

=

=
=
a
a a
a a
a a
a
a a
a a
a a
(40)
如果A 和B 不是方阵，但是形状相同，下两式“相当于”A、B 和的平方：

(
) (
) (
)(
)
(
)(
)
(
)(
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
T
T
T
T
T
+
+
=
+
+
=
+
+
+
+
+
=
+
+
=
+
+
+
A
B
A
B
A
B
A
B
A A
A B
B A
B B
A
B
A
B
A
B
A
B
AA
AB
BA
BB

(41)

Bk4_Ch4_10.py 计算矩阵转置。

4.8 矩阵逆：“相当于”除法运算
方阵A 如果可逆 (invertible)，仅当存在矩阵B 使得：

AB
BA
I
=
=

(42)
B 叫做矩阵A 的逆 (inverse)，一般记做A−1。
矩阵可逆 (invertible) 也称非奇异 (non-singular)；否则就称矩阵不可逆 (non-invertible)，或称
奇异 (singular)。如果A 的逆存在，A 的逆唯一。矩阵求逆是一种“矩阵 → 矩阵”运算。
本书的8 章将从几何视角介绍如何理解矩阵求逆。
强调一下，矩阵求逆“相当于”除法运算，但是两者有本质上的区别。矩阵的逆本质上还是矩
阵乘法。

</details>



## Page 21


![Page 21](Book4_Ch04_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
请大家注意以下和矩阵逆有关的运算规则：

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
1
1
A
A
AB
B A
ABC
C B A
A
A
k
k
−
−
−
−
−
−
−
−
−
−
−
=
=
=
=

(43)
其中，假设A、B、C、AB 和ABC 逆存在，k ≠ 0。下一章最后会介绍几种矩阵乘法的雷
区，其中就包括使用矩阵逆这个数学工具时要注意的事项。
如果A 的逆存在，如下等式成立：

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
1
1
1
1
1
n
n
n
n
n
n
−
−
−
−
−
−
−
−
−
−
=
=
=
=
=
A
A
A
A
A A
A
A
A
A

(44)
一般情况，

(
)
1
1
1
A
B
A
B
−
−
−
+

+

(45)
特别地，对于给定 2 × 2 矩阵A：

A
a
b
c
d


= 




(46)
矩阵A 的逆A−1可以通过下式获得，

1
1
1
a
b
d
b
c
d
c
a
−
−
−




=
=




−




A
A

(47)
其中

ad
bc
=
−
A

(48)
|A| 被称作矩阵A 行列式 (determinant)。
注意，观察 (47)，我们容易发现行列式值 |A| 不为0 时，矩阵A 才存在逆。本章后续将详
细讲解行列式值计算。
若下式成立，方阵A 是正交矩阵 (orthogonal matrix)：

T
1
T
T

−
=

=
=
A
A
A A
AA
I
(49)

</details>



## Page 22


![Page 22](Book4_Ch04_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
正交矩阵在本书有很重的戏份。本书第9、10 章将深入探讨正交矩阵的性质和应用，本
节不做展开。

Bk4_Ch4_11.py 展示用Numpy 库函数numpy.linalg.inv() 计算矩阵逆。注意，对于
numpy.matrix() 产生的矩阵A，可以通过A.I 计算矩阵A 的逆，比如Bk4_Ch4_12.py 给出
的例子。但是，这一方法不能使用在numpy.array() 生成的矩阵。numpy.array() 生成的矩
阵求逆，一般用numpy.linalg.inv()。

4.9 迹：主对角元素之和
n × n 矩阵A 的迹 (trace) 为其主对角线元素之和：

( )
,
1,1
2,2
,
1
tr
n
i i
n n
i
a
a
a
a
=
=
=
+
+
+

A

(50)
矩阵迹是一种“矩阵 → 标量”运算。
举个例子，

( )
1
1
0
tr
tr
3
2
4
1
2
3
6
2
0
3

−







=
= +
+
=








−




A

(51)
注意，“迹”这个运算是针对“方阵”定义的。

Bk4_Ch4_13.py 介绍如何计算矩阵的迹。

请大家注意以下有关矩阵迹的性质：

(
)
( )
( )
(
)
( )
(
)
( )
(
)
(
)
T
tr
tr
tr
tr
tr
tr
tr
tr
tr
k
k
+
=
+
=

=
=
A
B
A
B
A
A
A
A
AB
BA

(52)

</details>



## Page 23


![Page 23](Book4_Ch04_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
注意，上式假设AB 和BA 两个乘法都存在。
如果x 和y 列向量行数相同，则如几个运算等价：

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
,
tr
tr
tr
=
=

=

=
=
=
=

x y
y x
x y
y x
x y
xy
yx
x
y
(53)

本书后续会介绍椭圆可以用来表达协方差矩阵 (covariance matrix)。举个例子，给定一个协方
差矩阵为：

2.5
1.5
1.5
2.5


= 



Σ

(54)
图 16 左图就是代表上述协方差矩阵的旋转椭圆。

图 16. 协方差矩阵和椭圆关系
经过旋转操作，椭圆的长轴和横轴重合，得到图 16 右图正椭圆，对应的协方差矩阵为：

rotated
4
0
0
1


= 



Σ

(55)
相信大家已经注意到，两个协方差矩阵的迹相同，都是5，即：

(
)
(
)
rotated
tr
2.5
2.5
tr
4 1
=
+
=
=
+
Σ
Σ

(56)
这一点非常重要，本系列丛书后续会在不同板块中探讨。
大家可能会问，(54) 和 (55) 两个协方差矩阵之间有怎样的联系？或者说，如何从 (54) 计算得
到 (55)？椭圆之间的旋转角度怎么确定？本书第13、14 章介绍的特征值分解将回答这些疑问。


</details>



## Page 24


![Page 24](Book4_Ch04_images/page24.png)


<details>
<summary>页面文字内容</summary>

Page 24  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
4.10 逐项积：对应元素相乘
在讲解向量运算时，我们介绍过元素乘积 (element-wise multiplication)，也称为阿达玛乘积
(Hadamard product) 或逐项积 (piecewise product)。
逐项积也可以用在矩阵上。两个形状相同的矩阵的逐项积是矩阵对应元素相乘，结果形状不
变：

1,1 1,1
1,2
1,2
1,
1,
2,1
2,1
2,2
2,2
2,
2,
,1
,1
,2
,2
,
,
A
B
D
D
D
D
n D
n D
n
n
n
n
n D
n D
n D
a b
a b
a b
a b
a b
a
b
a b
a b
a
b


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





(57)
图 17 所示为矩阵逐项积运算法则示意图。逐项积是一种“矩阵 → 矩阵”运算。

n × D
n × D
n × D
A
B
A B

=

图 17. 矩阵逐项积

Bk4_Ch4_14.py 介绍如何计算逐项积。

4.11 行列式：将矩阵映射到标量值
每个“方阵”都有自己的行列式 (determinant)，方阵A 的行列式值可以表达为 |A| 或 det(A)。如
果方阵的行列式值非零，方阵则称可逆或非奇异。
白话说，行列式是将一个方阵A 根据一定的规则映射到一个标量。因此，行列式是一种“矩阵
→ 标量”运算。注意，矩阵的行列式值可正可负，也可以为0。
一阶方阵的行列式值：

</details>



## Page 25


![Page 25](Book4_Ch04_images/page25.png)


<details>
<summary>页面文字内容</summary>

Page 25  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

11
11
a
a
=

(58)
二阶方阵的行列式值：

11
12
11 22
12 21
21
22
a
a
a a
a a
a
a
=
−

(59)
三阶方阵的行列式值：

11
12
13
11
12
13
21
22
23
21
22
23
21
22
23
21
22
23
31
32
33
31
32
33
31
32
33
31
32
33
22
23
21
23
21
22
11
12
13
32
33
31
33
31
32
0
0
0
0
0
0
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
=
+
+
=
−
+

(60)
根据以上规律，可以发现 n × n 矩阵A 的行列式值可以通过递归计算得到。

更多性质
特别地，对角阵的行列式值为：

11
22
11 22 33
33
0
0
0
0
0
0
a
a
a a a
a
=

(61)
三角阵的行列式值为：

11
12
13
22
23
11 22 33
33
0
0
0
a
a
a
a
a
a a a
a
=

(62)
上述规则也适用于计算下三角矩阵的行列式值。
请大家注意以下行列式性质：

(
)
( )
( )
(
)
( )
(
)
( )
(
)
( )
(
)
( )
T
1
det
det
det
det
det
det
det
det
det
1
det
det
n
n n
n
n
c
c

−
=

=
=
=
=
AB
A
B
A
A
A
A
A
A
A
A

(63)
一般情况，

(
)
( )
( )
det
det
det
+

+
A
B
A
B
(64)

</details>



## Page 26


![Page 26](Book4_Ch04_images/page26.png)


<details>
<summary>页面文字内容</summary>

Page 26  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

向量积
本书前文介绍的向量积也可以通过行列式计算得到，比如：

(
)
(
)
(
)
1
2
3
1
2
3
2
3
1
3
1
2
2
3
1
3
1
2
2 3
3 2
3 1
1 3
1 2
2 1
=
=
a
a
a
b
b
b
a
a
a
a
a
a
b
b
b
b
b
b
a b
a b
a b
a b
a b
a b

=
−
+
−
+
−
+
−
i
j
k
i
j
k
a
b
i
j
k

(65)
还用上一章的例子，给定a 和b 向量：

2
2
=
+
+
= −
−
−
i
j
k
i
j
k
a
b

(66)
a × b 结果如下：

2
1
1
1
2
1
1
1
2
1
2
1
2
=
1
1
1
1
2
=
3

= −
−
−
−
−
−
+
−
−
−
−
−
+ k
i
j
k
a
i
k
j
b
i
j

(67)

几何视角
给定2 × 2 方阵A，具体为：

11
12
21
22
a
a
a
a


= 



A

(68)
图 18 给出的是二阶矩阵行列式的几何意义。
A 写成左右排列的两个列向量：



1
2
=
A
a
a

(69)
即：

11
12
1
2
21
22
,
a
a
a
a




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
a
a

(70)
如图 18 所示，以a1和a2为两条边构造得到一个平行四边形。这个平行四边形的面积就是A 的
行列式值。下面我们推导一下。

</details>



## Page 27


![Page 27](Book4_Ch04_images/page27.png)


<details>
<summary>页面文字内容</summary>

Page 27  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

11
1
21
a
a


= 



a
12
2
22
a
a


= 



a
11
12
1
2
21
22
a
a
a
a
+


+
= 

+


a
a
21
22
a
a
+
11
12
a
a
+
a21
a22
a11
a12

图 18. 二阶矩阵的行列式的几何意义

如图 19 所示，矩形和三角形的面积很容易计算。
(
)(
)
11
12
21
22
a
a
a
a
+
+
21
22
a
a
+
12
a
(
)
12
21
22
2
a
a
a
+
21
a
11
12
a
a
+
(
)
21
11
12
2
a
a
a
+
11
12
a
a
+
21
22
a
a
+

图 19. 三个几何形状的面积

如图 20 所示，平行四边形的面积，就是矩形面积减去两倍的绿色三角形面积，再减去两倍的
橙色三角形面积，即：

(
)(
)
(
)
(
)
11
12
21
22
12
21
22
21
11
12
11
22
12
21
Area
a
a
a
a
a
a
a
a
a
a
a a
a a
=
+
+
−
+
−
+
=
−

(71)
这和 (59) 行列式结果一致。


</details>



## Page 28


![Page 28](Book4_Ch04_images/page28.png)


<details>
<summary>页面文字内容</summary>

Page 28  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

图 20. 求平行四边形面积

Bk4_Ch4_15.py 介绍计算行列式值。

表 1 给出了几个特殊2 × 2 方阵的行列式值和对应的平面形状。希望大家仔细对比表中几幅图
中向量a1和a2逆时针方向先后次序，很容发现这种次序和行列式值正、负、零之间的关系。

表 1. 几个特殊2 × 2 方阵的行列式值
行列式值
向量
图形
2
0
6
0
3 =

1
2
2
0
,
0
3


=
=




a
a

0
2
6
3
0 = −
1
2
0
2
,
3
0


=
=




a
a

2
0
6
1
3 =

1
2
2
0
,
1
3


=
=




a
a


</details>



## Page 29


![Page 29](Book4_Ch04_images/page29.png)


<details>
<summary>页面文字内容</summary>

Page 29  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
0
2
6
3
1 = −
1
2
0
2
,
3
1


=
=




a
a

2
1
6
0
3 =

1
2
2
1
,
0
3


=
=




a
a

1
2
6
3
0 = −
1
2
1
2
,
3
0


=
=




a
a

2
4
0
1
2 =
1
2
2
4
,
1
2


=
=




a
a

我们用Streamlit 制作了一个应用，绘制表 1 不同平行四边形。大家可以改变矩阵A 元素值，
并让A 作用于e1、e2，即Ae1 = a1、Ae2 = a2。e1和e2构造的是“方格”，而a1和a2构造的就是“平行
且等距网格”。请大家参考Streamlit_Bk4_Ch4_16.py。此外，本书第7、8 章会介绍“平行且等距网
格”代表什么。

从面积到体积
本节前文讲解行列式值用的例子中矩阵都是 2 × 2，现在聊一聊3 × 3 方阵的行列式值的几何
意义。
我们先看一个最简单例子，给定如下 3 × 3 对角方阵：

1
2
3











(72)

</details>



## Page 30


![Page 30](Book4_Ch04_images/page30.png)


<details>
<summary>页面文字内容</summary>

Page 30  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
如图 21 所示，上式代表三维空间中边长分别为1、2、3 的立方体，而行列式值为6 则说明立
方体的体积为6。

+x
+y
+z
(1, 2, 3)
O (0, 0, 0)

图 21. 立方体的体积为6

对 (72) 稍作修改，将第三个对角元素值改为0，得到矩阵：

1
2
0











(73)
这时，矩阵的行列式值为0。从图 21 上来看，这个立方体“趴”在xy 平面上，对应浅蓝色阴
影，显然它的体积为0。
如图 22 (a) 所示，而对于任意 3 × 3 方阵A，它的行列式值的几何含义就是由其三个列向量
a1、a2、a3构造的平行六面体的体积。注意，这个体积值也有正负。特别地，如果a3在a1、a2构
造的平面中，也就是a3躺在图 22 (b) 中浅蓝色平面上，平行六面体体积为0，即方阵A 行列式值
为0。
行列式中某行或某列全为0，行列式值为0。从几何角度很容易理解，因为这个平行体的某条
边长为0，因此它的体积就是0。
再看到单位矩阵I，大家就可以把I 看成单位正方形 (unit square)、单位正方体 (unit cube)。单
位矩阵行列式 |I| = 1，可以理解成单位正方形的面积为1，或者单位正方体的体积为1。

图 22 (b) 这种情况下，a1、a2、a3线性相关，A 的秩为2，这是本书第7 章要介绍的内
容。此外，在线性变换中，变换矩阵的行列式值代表面积或体积缩放比例。本书第8 章将展开讲
解。


</details>



## Page 31


![Page 31](Book4_Ch04_images/page31.png)


<details>
<summary>页面文字内容</summary>

Page 31  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(a)
(b)
a1
a2
a3
a1
a2
a3

图 22. 3 × 3 方阵A 行列式值的几何含义

多维
再进一步，给定如下D × D 对角方阵：

1
2
D
D D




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



(74)
上式说明，在D 维空间中，这个“长方体”的边长分别为λ1、λ2、… λD。而这个长方体的体积
就是这些值连乘。
举个例子，在多元高斯分布的概率密度函数中，我们可以在分母上看到矩阵的行列式值
1
2
Σ
，
1
2
Σ
起到的作用就是体积缩放：

( )
(
)
(
)
(
)
2
T
1
1
2
1
exp
2
2π
D
f
−


−
−
−




=
χ
x
μ
Σ
x
μ
x
Σ

(75)
本书第20 章会使用各种线性代数工具解剖多元高斯分布概率密度函数。

几何变换：平行四边形 → 矩形
大家会逐渐发现，我们遇到的方阵大部分不是对角方阵，计算其面积或体积显然不容易。有
没有一种办法能够将这些方阵转化成对角方阵？也就是说，把平行四边形转化成矩形，把平行六
面体转化为立方体？
答案是肯定的，用到的方法就是本书后续要讲解的特征值分解 (eigen decomposition)。注意，
并不是所有的方阵都可以转化为对角方阵，能够完成对角化的矩阵叫可对角化矩阵 (diagonalizable
matrix)。这实际上告诉我们特征值分解的前提——矩阵可对角化。
举个例子，如图 23 所示，通过“特征值分解”，我们把平行四边形变成一个长方形。显然两个
矩阵的行列式值相同，即两个几何形状具有相同面积。大家很快就会发现，长方形的边长——2

</details>



## Page 32


![Page 32](Book4_Ch04_images/page32.png)


<details>
<summary>页面文字内容</summary>

Page 32  |  Chapter 4 矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
和5——叫做特征值 (eigen value)。2 和5 是对角方阵的对角线元素。此外，值得大家注意的是图
23 中两个矩阵的迹相同，即3 + 4 = 2 + 5。
Area = 10
Area = 10
2
0
0
5






3
2
1
4







图 23. 把平行四边形变成长方形
类似地，如图 24 所示，通过神奇的“特征值分解”，我们可以把平行六面体变成长方体。特征
值的奇妙用途还不止这些，请大家关注本书第13、14 章。
a1
a2
a3

图 24. 把平行六面体变成长方体

本章走马观花地介绍几种常见矩阵运算。必须强调的是，每一种矩阵运算规则都是重要的数
学工具，都有自己的应用场景。而在所有线性代数的运算法则中，矩阵乘法居于核心地位。
就像儿时背诵九九乘法表一样，矩阵乘法规则就是我们的“成人乘法表”——必须要熟练掌
握！随着本书对线性代数知识抽丝剥茧，大家会由浅入深认识到矩阵乘法的伟力。

强烈推荐大家参考Immersive Linear Algebra。这本书配套大量可交互动画展示线性代数概
念。全册免费阅读，网址如下：
http://immersivemath.com/ila/index.html

</details>
