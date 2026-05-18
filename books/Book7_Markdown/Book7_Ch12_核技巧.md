# Book7_Ch12_核技巧


--- Page 1 ---

Page 1  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
12 
Kernel Trick 
核技巧 
将数据映射到高维特征空间 
 
 
复杂理论，花拳绣腿；简单算法，立竿见影。 
Complex theories do not work; simple algorithms do. 
—— 弗拉基米尔·万普尼克 (Vladimir Vapnik)  |  俄罗斯统计学家、数学家  |  1936 ~ 
 
 
◄ 
sklearn.datasets.make_circles 生成环形数据 
◄ 
sklearn.datasets.make_moons 生成月牙形数据 
◄ 
sklearn.svm.SVC 支持向量机函数 
 
 
 


--- Page 2 ---

Page 2  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
12.1 映射函数：实现升维 
上一章简要介绍支持向量机核技巧 (kernel trick) 原理——将样本数据映射到高维特征空间中，使数
据在高维空间中线性可分。常用的核函数有线性核函数、多项式核函数和径向基函数核函数等。这种核
技巧可以有效地提高SVM 的性能和灵活性，因为它可以将低维输入空间中的非线性分类问题转化为高
维空间中的线性分类问题。通过使用核技巧，SVM 能够处理非线性问题并且具有更好的泛化能力。 
核技巧应用广泛，本章依托支持向量机，展开讲解核技巧及常用的几种核函数。 
请大家回顾《数据有道》介绍的高斯过程中的核函数和先验协方差的关系。 
 
映射函数 
首先，大家需要了解映射函数 (mapping function) 这个概念。x 经过特征映射 (feature map) 后得到
ϕ(x) 向量，ϕ() 叫映射函数。如图 1 所示，从x 到ϕ(x) 的过程便是一个升维过程。在原始数据特征空间线
性不可分的数据，在新特征空间中变得线性可分。 
 
ϕ(x)
Original data
Mapped data
ϕ()
x
 
图 1. 映射原理示意图 
 
丛书前文一再提及降维 (dimension reduction)，核技巧则采用升维解决分类问题；这一点，听着有点
不可思议。下面举几个例子解释。 
 
第一个例子 
图 2 所示为两组单一特征数据。图 2 (a) 中，原始数据左右两侧各4 个点标签为 ●；中间9 个点标签为 
●。 
在x1 这个单一维度上，样本数据不能直接线性分类；但是，经过类似二次函数映射后，在全新二维
空间中，样本数据便很容易被分类。 
 

( )
( )
T
2
1
1
1
x
x
x




=
⎯⎯⎯
→
= 

x
x
 
(1) 
 


--- Page 3 ---

Page 3  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Original data
Mapped data
ϕ() 
x1
 
图 2. 核技巧，原始数据为单一特征 
 
第二个例子 
图 2 (a) 中原始数据标签交替出现。采用类似正弦函数映射到二维空间后，数据线性可分。 
 

( )
( )
(
)
T
1
1
1
sin
x
x
x


=
⎯⎯⎯
→
= 



x
x
 
(2) 
 
Original data
Mapped data
ϕ() 
x1
 
图 3. 核技巧，原始数据为单一特征 
 
第三个例子 
图 4 所示原始数据有两个特征，也是线性不可分。但是利用XOR 函数映射之后，数据便容易分离。 
 


( )
( )
(
)
T
T
1
2
1
2
1
2
XOR
,
x
x
x
x
x x


=
⎯⎯⎯
→
= 



x
x
 
(3) 
 
(0, 0)
(0, 1)
(1, 0)
(1, 1)
ϕ() 
Original data
Mapped data
 
图 4. 核技巧，两特征数据 
 
XOR 为逻辑异或 (exclusive or) 函数，真值表如图 5。根据真值表，XOR(0, 1) = 1，XOR(1, 0) = 1；
而，XOR(1, 1) = 0，XOR(0, 0) = 0。 


--- Page 4 ---

Page 4  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
False, 0
Truth, 1
A
False, 0
Truth, 1
XOR(A, B)
False, 0
False, 0
Truth, 1
Truth, 1
B
 
图 5. XOR 逻辑异或真值表 
 
第四个例子 
上一章已经展示过类似图 6 环形数据，这种数据线性不可分。但是按照如下规则映射，在新的特征
空间中，数据变得线性可分。 
 


( )
( )
T
T
2
2
1
2
1
1
2
2
2
x
x
x
x x
x




=
⎯⎯⎯→
= 

x
x
 
(4) 
 
x1
x2
2
1x
2
2x
1
2
2x x
ϕ() 
 
图 6. 环形数据映射到新特征空间，变得线性可分 
 
改造支持向量机算法 
通过上一章学习，我们知道SVM 决策边界解析式为： 
 
( )
T
0
f
b
=
+
=
x
w x
 
(5) 
(5) 解析式代表超平面。 
经过特征映射后的，决策边界如下： 
 
( )
( )
T
Mapping
function
0
f
b

=
+
=
x
w
x
 
(6) 


--- Page 5 ---

Page 5  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
其中，w 和b 为模型参数。决策边界具体为哪一类曲面，取决于ϕ(x)。注意，(5) 和 (6) 中向量w 不同。
(6) 中，列向量w 和ϕ(x) 行数一致。 
一般情况，ϕ(x) 的特征数远多于原始数据x。因此，(6) 中，列向量w 行数一般比x 特征数多。极端
情况，ϕ(x) 的特征数量可能为无穷。 
需要大家格外注意的是，ϕ(x) 形式是并不重要！我们关心的是ϕ(x) 和自身内积结果。 
有了映射函数的铺垫，下一节构造核技巧支持向量机优化问题。 
 
12.2 核技巧SVM 优化问题 
在支持向量机中，核技巧将输入数据映射到高维空间中，使得原本的非线性问题转化为线性问题。
这个转化的过程中，涉及到一个最优化问题，即要找到一个最优的决策函数，使得分类边界最优化。因
此，通过核技巧转化后的SVM 问题就是求解一个最优化问题。优化问题可以通过求解拉格朗日函数的
最小值来解决。 
 
优化问题 
类似上一章硬间隔SVM，构建核技巧SVM 优化问题如下： 
 
( )
( )
(
)
,
Mapping
function
arg min   
2
subject to  
1,   
1,2,3,...,
b
i
i
y
b
i
n









+

=






w
w w
w
x
 
(7) 
 
拉格朗日函数 
同样，构造拉格朗日函数L(w, b, λ)： 
 
(
)
( )
( )
(
)
(
)
(
)
1
, ,
1
2
n
i
i
i
i
L
b
y
b


=

=
+
−

+

w w
w
λ
w
x
 
(8) 
 
偏导 
L(w, b, λ) 对w 和b 偏导为0，得到： 
 
(
)
( )
( )
(
)
(
)
( )
1
1
, ,
, ,
0
n
i
i
i
i
n
i
i
i
L
b
y
L
b
y
b



=
=


=
−
=




=
=





w
λ
w
x
0
w
w
λ
 
(9) 
整理 (9) 得到： 


![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p005_i01.png)

--- Page 6 ---

Page 6  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
( )
( )
(
)
( )
1
1
0
n
i
i
i
i
n
i
i
i
y
y



=
=

=


=



w
x
 
(10) 
类似上一章推导过程，将 (10) 两式带入 (8)，消去 (8) 中w 和b： 
 
(
)
( )
( )
(
)
(
)
(
)
( )
( )
( )
(
)
( )
(
)
1
Kernel function
1
1
1
, ,
1
2
2
n
i
i
i
i
n
n
i
j
i
j
i
j
n
i
j
i
i
L
b
y
b
y
y






=
=
=
=

=
+
−

+

=
−



w w
w
λ
w
x
x
x
 
(11) 
 
核函数 
(11) 中 
( )
(
)
( )
(
)
j
i



x
x
 中一项，可以记做： 
 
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
(
)
,
,
i
j
i
j
i
j





=

=
x
x
x
x
x
x
 
(12) 
其中，
( )
( )
(
)
,
i
j
x
x
 被称作核函数 (kernel function)。白话说，核函数按照某种规则完成“向量 → 标
量”运算。 
根据内积运算原理，下式成立： 
 
( )
( )
(
)
( )
( )
(
)
,
,
i
j
j
i


=
x
x
x
x
 
(13) 
 
简化拉格朗日函数 
利用核函数记法，(11) 可以整理为L(λ)： 
 
( )
( )
( )
( )
( )
(
)
Kernel
1
1
1
,
2
n
n
i
j
i
j
i
j
n
i
j
i
i
y
y
L



=
=
=
=
−


x
x
λ
 
(14) 
 
二次型、格拉姆矩阵 
特别地，当n = 2，即两个样本数据，(14) 可以展开为： 
 
( )
(
)
( )
( )
( )
( )
(
)
( )
( )
( )
( )
(
)
( )
( )
( )
( )
(
)
(
)
1
1
1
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
1
1
1
2
2
2
1
,
2
,
,
2
L
y
y
y
y
y
y








=
+
−
+
+
λ
x
x
x
x
x
x
 (15) 
(15) 整理为如下二次型： 
 
( )
(
)
( )
( )
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
1
1
1
2
1
1
2
1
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
,
,
1
2
,
,
y
L
y
y
y

















=
+
−












x
x
x
x
λ
x
x
x
x
 
(16) 
类似地，(14) 可以整理为： 


![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p006_i01.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p006_i02.png)

--- Page 7 ---

Page 7  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
( )
( )
( )
( )
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
( )
1
1
1
2
1
T
1
1
1
1
2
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
Gram matrix
,
,
,
,
,
,
1
2
,
,
,
n
n
n
i
i
n
n
n
n
n
n
n
n
y
y
y
y
L
y
y
















=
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


=
−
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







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
λ
x
x
x
x
x
x
 
(17) 
令格拉姆矩阵 (Gram matrix) K 为： 
 
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
( )
( )
(
)
1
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
Gram matrix
,
,
,
,
,
,
,
,
,
n
n
n
n
n
n
n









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
K
x
x
x
x
x
x
 
(18) 
 
X
XT
n × n
n × D
D × n
x(i)
x(j)
( )
( )
(
)
,
i
j
x
x
 
图 7. 格拉姆矩阵，非线性核 
 
(17) 可以整理为： 
 
( )
( )
( )
( )
( )
( )
( )
T
1
1
1
1
2
2
2
2
1
1
2
n
i
i
n
n
n
n
y
y
y
y
L
y
y







=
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
−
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

λ
K
 
(19) 
 
线性核：最简单的核函数 
下式上一章获得 L(λ) 函数： 


![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p007_i01.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p007_i02.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p007_i03.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p007_i04.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p007_i05.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p007_i06.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p007_i07.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p007_i08.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p007_i09.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p007_i10.png)

--- Page 8 ---

Page 8  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
( )
( )
( )
( )
( )
(
)
Linear kernel
1
1
1
2
n
n
i
j
i
j
i
j
n
j
i
i
i
y
y
L


=
=
=

=
−


x
x
λ
 
(20) 
对比 (14) 和 (20)，可以发现 
( )
( )
(
)
i
j

x
x
 实际上也是一种核函数——线性核 (linear kernel) ——最简单
的核函数。 
 
对偶问题 
至此，我们得到核技巧SVM 优化问题的对偶问题： 
 
( )
( )
( )
(
)
( )
(
)
( )
Kernel
1
1
1
1
arg max   
2
0
subject to  
0,   ,
1,2,3,...,
n
n
i
j
i
j
i
j
n
j
i
i
i
n
i
i
i
i
y
y
y
i j
n






=
=
=
=

−

=



=




λ
x
x
 
(21) 
 
决策边界 
整理得到核技巧SVM 决策边界如下： 
 
( )
( )
( )
( )
(
)
( )
1
Coefficients
0
n
i
i
i
i
f
b
y
b




=
=

+


=

+
=





x
w
x
x
x
 
(22) 
将ϕ(x) 乘到求和符号Σ 里，得到决策边界解析解为： 
 
( )
( )
( )
(
)
1
Kernel
,
0
n
i
i
i
i
f
y
b


=




=
+
=







x
x
x
 
(23) 
再次强调，x(i) 代表一个已知样本点，而x 代表未知量。注意，以上推导过程不再区分行、列向量。 
使用核技巧，二分类决策函数 p(x) 则可以表达为： 
 
( )
( )
(
)
( )
( )
(
)
1
Kernel
sign
sign
,
n
i
i
i
i
p
b
y
b



=
=

+




=
+







x
w
x
x
x
 
(24) 
对比线性核SVM 分类决策函数： 


![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p008_i01.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p008_i02.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p008_i03.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p008_i04.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p008_i05.png)

--- Page 9 ---

Page 9  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
( )
(
)
( )
( )
(
)
1
Linear kernel
sign
sign
n
i
i
i
i
p
b
y
b

=
=

+




=
+







x
w x
x
x
 
(25) 
请读者注意，scikit-learn 中决策函数 (decision function) 输出值指的是 (23) 结果。 
 
软间隔 + 核技巧 
引入惩罚因子C，可以构造软间隔核技巧SVM 优化问题： 
 
( )
( )
(
)
(
)
,
1
arg min   
2
1
,   
1,2,3,...,
subject to  
0
n
i
b
i
i
i
i
i
C
y
b
i
n




=

+


+
−
=





w
w w
w
x
 
(26) 
 
四种核函数 
本章后面将逐一介绍四种核函数： 
◄ 线性核 (linear kernel) 
◄ 多项式核 (polynomial kernel) 
◄ 高斯核 (Gaussian kernel)，也叫径向基核RBF (radial basis function kernel) 
◄ sigmoid 核 (sigmoid kernel) 
本章利用上述四种核函数求解图 8 所示三组数据——线性可分、月牙形和环形数据。请读者注意比
较不同核函数优劣以及决策边界形状。 
x1
x1
x1
x2
x2
x2
(a)
(b)
(c)
 
图 8. 三组数据——线性可分、月牙形和环形 
 


![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p009_i01.png)

--- Page 10 ---

Page 10  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
12.3 线性核：最基本的核函数 
线性核 (linear kernel) 是支持向量机SVM 的标配！线性核函形式为： 
 
(
)
,
,

=

=
x q
x q
x q  
(27) 
线性核SVM 决策边界形式如下： 
 
( )
( )
( )
Coefficients Variables
1
Hyperplane
0
n
i
i
i
i
f
y
b

=




=
+
=





x
x
x
 
(28) 
其中 (x(i), y(i)) 为第i 个样本数据点，λi为求解得到拉格朗日乘子具体值。反复强调，x 为变量构成的
列向量。 
 
超平面叠加 
定义函数fi(x)： 
 
( )
( )
( )
Coefficients
i
i
i
i
f
y

=
x
x
x  
(29) 
此外，观察 (29)，给定样本数据 (x(i), y(i))，优化得到的拉格朗日乘子λi 相当于权重。相信通过丛书
之前数学内容学习，大家已经清楚，(29) 所示fi(x) 空间形状为超平面 (hyperplane)。 
由此，(28) 可以记做： 
 
( )
( )
1
0
n
i
i
f
f
b
=
=
+
=

x
x
 
(30) 
而 (30) 告诉我们，线性核SVM 决策边界由n 个超平面叠加而成，如图 9 所示。因此，线性核决策
边界是超平面。 
 
f1(x)
+
+
+
+
...
=
f2(x)
f3(x)
f4(x)
fn(x)
+
f(x)
Σ 
n hyperplanes
Hyperplane
 
图 9. 线性核SVM 决策超平面由n 个超平面构造 
 
决策边界 
采用线性核预测图 8 所示三组形态不同数据分类。图 10、图 11 和图 12 分别为线性可分、月牙和环形数
据预测分类结果。观察这三幅图，可以发现f(x) 对应几何形状均为平面，决策边界 f(x) = 0 为直线。 
采用软间隔，线性核SVM 尚可以分类图 10 所示样本数据。但是，对于图 11 和图 12 这种完全线性不
可分数据，线性核SVM 显得力不从心。 


![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p010_i01.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p010_i02.png)

![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p010_i03.png)

--- Page 11 ---

Page 11  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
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
f(x)
 
图 10. 线性可分数据，线性核SVM 
 
x1
x2
x1
x2
(a)
(b)
f(x)
 
图 11. 月牙形数据，线性核SVM 
 


--- Page 12 ---

Page 12  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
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
f(x)
 
图 12. 环形数据，线性核SVM 
 
12.4 多项式核 
多项式核 (polynomial kernel) 形式如下： 
 
( ) (
)
(
)
(
)
poly
,
,
d
d
d
r
r



=
+
=
+
x q
x q
x q
 
(31) 
其中，γ (gamma) 为系数，d 为多项式次数，r 为常数。 
(31) 中d 主导多项式核形态，因此最为重要。线性核是多项式核特例，即次数d = 1。d = 2 时，(31) 
为二次核；d = 3 时，(31) 为三次核。 
 
以二次核为例 
系数γ = 1，常数r = 0，次数d = 2，特征数D = 2 条件下，(31) 可以写作： 
 
( ) (
)
(
)
2
poly 2
,

=

x q
x q
 
(32) 
其中， 
 




T
T
1
2
1
2
   
x
x
q
q
=
=
x
q
 
(33) 
将 (33) 代入 (32)，整理得到： 
 
( ) (
)
(
)
(
)
( )
( )
2
2
1 1
2
2
poly 2
2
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
2
,
2
2
2
x q
x q
x q
x q
x x q q
x
q
x
q
x x
q q



=

=
+
=
+
+
=

+

+

=

x q
x q
x
q
 
(34) 
其中， 


--- Page 13 ---

Page 13  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
( )
( )
T
2
2
1
2
1
2
T
2
2
1
2
1
2
2
2
x
x
x x
q
q
q q




= 



= 

x
q
 
(35) 
(34) 还可以写作： 
 
( ) (
)
( )
( )
2
2
2
2
1
1
2
2
1
2
1
2
2
1
2
1
poly 2
,
x
q
x
q
x x
q q
x x q q



=

+

+

+

=

x q
x
q
 
(36) 
其中， 
 
( )
( )
T
2
2
1
2
1
2
2
1
T
2
2
1
2
1
2
2
1
x
x
x x
x x
q
q
q q
q q




= 



= 

x
q
 
(37) 
比较 (35) 和 (37)，可以发现ϕ() 映射规则并不唯一。或者说，ϕ() 的具体形式并不重要，我们关心的
是映射规则和标量结果。ϕ(x) 搭建起从x 到核函数桥梁，如图 13 所示。 
 
ϕ(x)
x
Original data
ϕ()
ϕ(x)T
( )
( )
(
,
)


x
x
Kernel result
 
图 13. 映射原理 
 
再看一个例子，系数γ = 1，常数r = 1，次数d = 2，特征数D = 2 条件下，(31) 可以写作： 
 
( ) (
)
(
)
2
poly 2
,
1

=

+
x q
x q
 
(38) 
(38) 展开可以得到： 
 
( ) (
)
(
)
(
)
( )
( )
2
poly 2
2
1 1
2
2
2
2
2
2
1 1
2
2
1
1
2
2
1
2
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
1
2
2
1
2
1
2
,
1
1
1
2
2
2
1 1
2
2
2
2
2
2
x q
x q
x q
x q
x q
x q
x x q q
x
q
x
q
x
q
x
q
x x
q q



=

+
=
+
+
= +
+
+
+
+
= +

+

+

+

+

=

x q
x q
x
q
 
(39) 


--- Page 14 ---

Page 14  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
其中， 
 
( )
( )
T
2
2
1
2
1
2
1
2
T
2
2
1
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
2
2
2
x
x
x
x
x x
q
q
q
q
q q




= 



= 

x
q
 
(40) 
多项式核SVM 决策边界解析式为： 
 
( )
( )
( )
(
)
(
)
1
0
n
d
i
i
i
i
f
y
r
b


=
=

+
+
=

x
x
x
 
(41) 
类似 (29)，可以用n 个fi(x) 函数构造决策边界解析式。 
 
( )
( )
(
)
1
0
n
i
i
f
f
b
=
=
+
=

x
x
 
(42) 
其中， 
 
( )
( )
( )
(
)
d
i
i
i
i
f
y
r


=

+
x
x
x
 
(43) 
同理，(42) 可以解读为，多项式核超曲面 (hypersurface) 相当有n 个超曲面构造。图 14 所示为这一过
程。下面，我们用两节内容，分别介绍如何用二次核和三次核分类图 8 所示三组形数据。 
 
n hypersufaces
Hypersurface
f1(x)
+
+
+
+
...
=
f2(x)
f3(x)
f4(x)
fn(x)
+
f(x)
Σ 
 
图 14. 多项式核超曲面相当有n 个超曲面构造 
 
12.5 二次核：二次曲面 
二次核形式如下： 
 
( ) (
)
(
)
(
)
2
2
poly
,
,
d
r
r



=
+
=
+
x q
x q
x q
 
(44) 
图 15、图 16 和图 17 所示为二次核SVM 对线性可分、月牙形和环形数据预测分类结果。图 15 的决策面
为山谷面；图 16 为双曲抛物面；图 17 看似椭圆抛物面。 
请大家翻阅《数学要素》，回顾常见的二次曲面，并温习《矩阵力量》的正定性这个概念。 
不难发现，二次核适用范围比较窄，分类效果一般。要想构造复杂曲面，就需要提高多项式核次
数。 
 


--- Page 15 ---

Page 15  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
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
f(x)
 
图 15. 线性可分数据，二次核SVM 
 
x1
x2
x1
x2
(a)
(b)
f(x)
 
图 16. 月牙形数据，二次核SVM 
 
x1
x2
x1
x2
(a)
(b)
f(x)
 
图 17. 环形数据，二次核SVM 


--- Page 16 ---

Page 16  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
12.6 三次核：三次曲面 
三次核形式如下： 
 
( ) (
)
(
)
(
)
3
3
poly 3
,
,
r
r



=
+
=
+
x q
x q
x q
 
(45) 
图 18、图 19 和图 20 所示为三次核SVM 分类线性可分、月牙形和环形数据结果。对比二次核SVM 结
果，可以发现三次核分类结果远好于二次核。本章最后给出代码，请读者尝试不断提高多项式核次数，
并观察不同次数多项式核预测分类结果，仔细观察决策边界形状。 
多项式核次数不是越高越好；次数过高对带来过拟合 (overfitting)，泛化能力低的问题。过拟合指的
是机器学习模型在训练数据上表现良好，但在测试数据上表现不佳的现象。这是因为模型过度拟合训练
数据，学习了数据的噪声和细节，而忽略了数据的潜在模式。过拟合可能会导致模型的泛化性能下降，
因此需要采用一些技术来避免过拟合。 
 
x1
x2
x1
x2
(a)
(b)
f(x)
 
图 18. 线性可分数据，三次核SVM 
x1
x2
x1
x2
(a)
(b)
f(x)
 


--- Page 17 ---

Page 17  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 19. 月牙形数据，三次核SVM 
x1
x2
x1
x2
(a)
(b)
f(x)
 
图 20. 环形数据，三次核SVM 
 
12.7 高斯核：基于径向基函数 
对于刚接触支持向量机的读者，高斯核是谜一样的存在。它看上去那么简单，又那么神秘。本节就
帮助大家揭开高斯核的面纱一角。 
高斯核 (Gaussian kernel)，也叫径向基核函数 (radial basis function kernel, RBF kernel)，具体形式为： 
 
(
)
(
)
2
RBF
,
exp


=
−
−
x q
x
q
 
(46) 
(46) 有一个参数，γ (γ > 0)；γ 决定高斯核函数曲面的开口大小。 
 
形状 
对于单特征 (D = 1)，且 q = 0 时，(46) 可以写作： 
 
(
)
(
)
2
RBF
,0
exp
x
x


=
−
 
(47) 
图 21 给出γ 如何影响高斯核曲线。 
 
-3
-2
-1
0
1
2
3
0
0.5
1
γ = 2
γ = 1.75
γ = 1.5
γ = 1.25
γ = 1
γ = 0.75
γ = 0.5
γ = 0.25
exp( γx2)
x
 
图 21. γ 决定高斯核函数曲面的开口大小 
 


--- Page 18 ---

Page 18  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
试着找到映射函数 
γ = 1/2 时， 
 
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
2
RBF
2
2
2
2
1
,
exp
2
1
exp
2
1
exp
2
2
1
exp
exp
2



=
−
−






=
−
−

−






=
−
+
−







=
−
+





x q
x
q
x
q
x
q
x
q
x q
x
q
x q
 
(48) 
对 
(
)
exp

x q  泰勒展开 (Taylor expansion)： 
 
(
)
(
)
(
)
0
2
exp
!
1 1
...
2
j
j
j

=


=

= +

+
+

x q
x q
x q
x q
 
(49) 
可以发现
(
)
exp

x q 展开得到无限项。 
D = 2 时，仅考虑 (49) 前三项，exp(x · q) 可以展开并整理为： 
 
(
)
(
)
2
2
2
2
1
1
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
2
exp
1 1
2
x
q
x
q
x x
q q
x
q
x
q

+

+


+

+

+
x q
 
(50) 
将 (50) 代入 (48)，整理得到： 
 
(
)
(
)
( )
( )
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
2
1
2
RBF
1
1
2
2
2
2
1
1
,
exp
exp
1 1
2
2
2
x
q
x
q
x x
q q
x q
x
q






+

+






−
−
+

+

+












=

x q
x
q
x
q
 (51) 
其中，两个映射函数可以记做： 
 
( )
( )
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
2
1
2
1
2
1
2
1
exp
1
2
2
2
1
exp
1
2
2
2
x
x
x
x
x x
q
q
q
q
q q






=
−











=
−







x
x
q
q
 
(52) 
如上文所述，高斯核经过泰勒展开后，实际上映射函数有无数项。本书后文还会用到核技巧。 
 
试着找到映射函数 
高斯核SVM 对应的决策边界解析式： 
 
( )
( )
( )
(
)
2
1
exp
0
n
i
i
i
i
f
y
b


=


=
−
−
+
=





x
x
x
 
(53) 
和前文一样，用n 个fi(x) 函数构造f(x)： 


--- Page 19 ---

Page 19  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
( )
( )
(
)
1
0
n
i
i
f
f
b
=
=
+
=

x
x
 
(54) 
其中， 
 
( )
( )
( )
(
)
2
exp
i
i
i
i
f
y


=
−
−
x
x
x
 
(55) 
对于两特征D = 2，(55) 可以展开得到： 
 
( )
( )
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
1
,1
2
,2
exp
i
i
i
i
i
f
y
x
x
x
x


=
−
−
+
−
x
 
(56) 
其中，仅x1和x2为变量。(xi,1, xi,2) 决定曲面中心位置，γ 决定曲面“胖瘦”，
( )i
i y

决定曲面高矮。 
 
n hypersurfaces
Hypersurface
f1(x)
+
+
+
+
...
=
f2(x)
f3(x)
f4(x)
fn(x)
+
f(x)
Σ 
 
图 22. 高斯核SVM 决策曲面相当有n 个“高斯核曲面”构造 
 
分类结果 
图 23、图 24 和图 25 所示为高斯核SVM 求解线性可分、月牙形和环形数据分类问题结果。可以发现高
斯核SVM 得到的决策边界形状丰富多样，分类预测结果要好于前文介绍的二次核和三次核。 
 
x1
x2
x1
x2
(a)
(b)
f(x)
 
图 23. 线性可分数据，高斯核SVM 
 


--- Page 20 ---

Page 20  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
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
f(x)
 
图 24. 月牙形数据，高斯核SVM 
 
x1
x2
x1
x2
(a)
(b)
f(x)
 
图 25. 环形数据，高斯核SVM 
 
图 26 所示为用Streamlit 搭建的展示Gamma 对高斯核SVM 分类影响的App。读过《编程不难》的
读者对这个App 应该很熟悉了。 
 


--- Page 21 ---

Page 21  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
图 26. 展示Gamma 对高斯核SVM 分类影响的App，Streamlit 搭建  |  
Streamlit_Bk7_Ch12_02.py 
 
12.8 Sigmoid 核 
Sigmoid 核 (sigmoid kernel)，也叫S 形核，形式如下： 
 
(
)
(
)
Sigmoid
,
tanh
r


=

+
x q
x q
 
(57) 
其中，tanh() 为双曲正切函数 (hyperbolic tangent)。 
 
形状 
对于单特征 (D = 1)，且 q = 1、r = 0 时，(57) 可以写作： 
 
(
)
(
)
Sigmoid
,1
tanh
x
x


=
 
(58) 
丛书第一本数学部分介绍过双曲正切函数，图 27 给出γ 如何影响sigmoid 核曲线。tanh() 是机器学习
的常客，比如在神经网络中tanh()便是常用的激励函数之一。 


![图](.././Book7_Images/Book7_Ch12_核技巧/Book7_Ch12_核技巧_p021_i01.jpeg)

--- Page 22 ---

Page 22  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
-3
-2
-1
0
1
2
3
-1
-0.5
0
0.5
1
γ = 2
γ = 1.75
γ = 1.5
γ = 1.25
γ = 1
γ = 0.75
γ = 0.5
γ = 0.25
x
tanh(γx)
 
图 27. γ 影响双曲正切函数形状 
决策边界 
Sigmoid 核SVM 决策边界解析式如下： 
 
( )
( )
( )
(
)
(
)
1
tanh
0
n
i
i
i
i
f
y
r
b


=
=
+
+
=

x
x
x
 
(59) 
和前文一样，f(x) 可以由n 个fi(x) 构造： 
 
( )
( )
(
)
1
0
n
i
i
f
f
b
=
=
+
=

x
x
 
(60) 
其中， 
 
( )
( )
( )
(
)
tanh
i
i
i
i
f
y
r


=

+
x
x
x
 
(61) 
如图 28 所示，sigmoid 核曲面可以由若干sigmoid 曲面构造得到。 
n hypersurfaces
Hypersurface
f1(x)
+
+
+
+
...
=
f2(x)
f3(x)
f4(x)
fn(x)
+
f(x)
Σ 
 
图 28. Sigmoid 核曲面可以由若干sigmoid 曲面构造 
 
分类结果 
图 29、图 30 和图 31 所示为sigmoid 核SVM 解决三组样本数据结果。类似高斯核，sigmoid 核能够构
造比较复杂的曲面形状。 


--- Page 23 ---

Page 23  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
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
f(x)
 
图 29. 线性可分数据，sigmoid 核SVM 
 
x1
x2
x1
x2
(a)
(b)
f(x)
 
图 30. 月牙形数据，sigmoid 核SVM 
 


--- Page 24 ---

Page 24  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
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
f(x)
 
图 31. 环形数据，Sigmoid 核SVM 
 
代码Bk7_Ch12_01.ipynb 可以获得本章线性可分、月牙形和环形数据，并且利用线性核、多项式
核、高斯核和sigmoid 核求解这三类数据分类。下面聊聊其中关键语句。 
a 用sklearn.datasets.make_classification() 生成样本数据。n_features=2 代表
两个特征。n_redundant 设置冗余特征数量，n_informative 设置信息特征数量，
random_state 设置随机种子，n_clusters_per_class 设置每个类别中的簇数量。 
b 用sklearn.preprocessing.StandardScaler() 标准化处理将特征数据 X 进行标准
化，使其均值为 0，方差为 1。 
c 用sklearn.svm.SVC()创建一个径向基核的支持向量机分类器 (clf)，设置 gamma 值为 
0.7，正则化参数为 3。 
d 使用 fit 方法训练支持向量机分类器，将标准化后的数据 X 和目标标签 y 传递给模型。 
e 使用决策函数方法 decision_function() 获取输入网格点的决策值 (Z)，其中 xx 和 
yy 是网格的坐标。 
f 将决策值 Z 重新塑造成与网格坐标相同的形状，以便后续可视化。 
g 使用决策函数获取训练数据的决策函数值。 
 
 


--- Page 25 ---

Page 25  |  Chapter 12 核技巧  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
from sklearn.preprocessing import StandardScaler
from sklearn.datasets import make_classification
from sklearn import svm
# 生成数据
X, y = make_classification(n_features=2, 
                           n_redundant=0, 
                           n_informative=2,
                           random_state=1, 
                           n_clusters_per_class=1)
# 标准化处理
X = StandardScaler().fit_transform(X)
# 创建SVM分类器
clf = svm.SVC(kernel='rbf', gamma=0.7, C=3)
# 训练数据
clf.fit(X, y)
# 计算网格点决策函数值
Z = clf.decision_function(np.c_[xx.ravel(), yy.ravel()])
Z = Z.reshape(xx.shape)
# 计算样本点决策函数值
Z_0 = clf.decision_function(X)
# 提取支持向量
x1_sp_vec = clf.support_vectors_[:, 0]
x2_sp_vec = clf.support_vectors_[:, 1]
a
g
b
c
d
e
f
 
代码 1. 用sklearn.svm.SVC() 完成分类  |  
Bk7_Ch12_01.ipynb 
 
 
在SVM 中，核技巧可以将输入数据映射到高维空间中，使得原本的非线性问题转化为线性问题，
从而提高模型的分类性能。常用的核函数包括线性核函数、多项式核函数和径向基函数RBF 核函数等。 
线性核函数适用于线性可分的数据集，可以在低维空间中很好地工作，但在处理非线性问题时效果
较差。多项式核函数可以处理一些简单的非线性问题，但需要调整多项式的次数。RBF 核函数是最常用
的核函数之一，能够处理更加复杂的非线性问题。 
不同的核函数适用于不同的数据集和问题类型。选择适当的核函数和调整参数是使用SVM 的关
键。在实践中，可以使用交叉验证等技术来选择最佳的核函数和参数。 

