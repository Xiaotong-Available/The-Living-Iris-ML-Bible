# Book7_Ch19_典型相关分析


--- Page 1 ---

Page 1  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
19 
Canonical Correlation Analysis 
典型相关分析 
找到两组数据的整体相关性的最大线性组合 
 
 
人类生而好奇，这正是科学的火种。 
Men love to wonder, and that is the seed of science. 
—— 拉尔夫·爱默生 (Ralph Waldo Emerson)  |  美国思想家、文学家  |  1803 ~ 1882 
 
 
◄ 
numpy.linalg.eig() 特征值分解 
◄ 
numpy.linalg.inv() 矩阵求逆 
◄ 
seaborn.heatmap() 绘制热图 
◄ 
seaborn.jointplot() 绘制散点图，含边缘分布 
◄ 
seaborn.pairplot() 成对散点图 
◄ 
seaborn.scatterplot() 绘制散点图 
◄ 
sklearn.cross_decomposition.CCA() 典型相关分析 
 


--- Page 2 ---

Page 2  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
典型相关分析
原理
线性组合视角
优化问题
特征值分解 
随机变量视角
 
 
 
 


--- Page 3 ---

Page 3  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
19.1 典型相关分析原理 
典型相关分析 (Canonical Correlation Analysis, CCA) 是一种用于探究两组变量之间关系的多元统计分
析方法。其核心思想是将两组变量分别投影到新的低维空间中，使得这两组变量在新空间中的投影尽可
能相关。 
CCA 常用于处理两组多元变量之间的关系。通过CCA 可以发现这两组变量中的某些维度之间存在
相关性，这种相关性可以帮助研究者更好地理解两组变量之间的关系。 
使用CCA 时，一般需要先对两组变量进行标准化处理，然后计算它们的相关系数矩阵。接着，
CCA 会生成一组线性组合，使得两组变量在新的低维空间中的投影尽可能相关。这些线性组合称为典型
变量，相关系数则称为典型相关系数。最终的结果是一组典型变量和对应的典型相关系数。 
 
原理 
下面以X 和Y 为例介绍典型相关分析原理。 
n × p 数据矩阵X 可以写成： 
 
1
2
n p
p



= 

X
x
x
x
 
(1) 
n × q 数据矩阵Y 可以写成： 
 
1
2
n q
q



= 

Y
y
y
y
 
(2) 
注意，X 和Y 的行数一致。 
X 朝向量u1投影结果为s1： 
 
1
1
n p

=
s
X
u  
(3) 
其中，u1的形状为p × 1，s1的形状为n × 1。 
注意，很多参考文献中，向量一般记做a 和b，投影结果一般记做u 和v；但是本书u 和v 特指代表
投影方向的向量，所以本章依然沿用这种记法。 
展开 (3) 得到如下线性组合形式： 
 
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
,1
p
p
p
p
u
u
u
u
u
u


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









s
x
x
x
x
x
x  
(4) 
Y 朝向量v1投影结果为t1： 
 
1
1
n q

=
t
Y
v  
(5) 
其中，v1的形状为q × 1，t1的形状为n × 1。p 和q 可以不相等，也就是说u1、v1形状可能不同。但是
s1、t1形状相同。 
展开 (5) 得到如下线性组合形式： 


![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p003_i01.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p003_i02.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p003_i03.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p003_i04.png)

--- Page 4 ---

Page 4  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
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
,1
q
q
q
q
v
v
v
v
v
v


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









t
y
y
y
y
y
y  
(6) 
 
X
ZX
u1
s1
@
=
n × p
n × p
p × 1
n × 1
Y
ZY
v1
t1
@
=
n × q
n × q
q × 1
n × 1
Maximize the correlation between S1 and T1
S1
T1
Standardize
Project
Standardize
Project
 
图 1. 典型相关分析原理 
 
优化问题 
如图 1 所示，典型相关分析CCA 的问题便是找到u1和v1，使得s1和t1相关性最大。 
注意，如图 1 所示，从数据角度来看，一般情况X 和Y 都先经过标准化处理。 
 
随机变量 


![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p004_i01.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p004_i02.png)

--- Page 5 ---

Page 5  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
用随机变量来写的话，S1对应s1，T1对应t1。随机变量S1可以写成如下线性变换： 
 
1
2
T
1
1
1,1
2,1
,1
1,1
1
2,1
2
,1
p
p
p
p
X
X
S
u
u
u
u X
u X
u
X
X








=
=
=
+
+
+









u χ
 
(7) 
同理，随机变量T1可以写成： 
 
1
2
T
1
1
1,1
2,1
,1
1,1 1
2,1 2
,1
q
q
q
q
Y
Y
T
v
v
v
v Y
v Y
v Y
Y








=
=
=
+
+
+









v γ
 
(8) 
S1和T1是第一对典型变量 (first pair of canonical variables)。 
S1和T1的相关性系数为： 
 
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
cov
,
corr
,
var
,
var
,
S T
S T
S S
T T
=
 
(9) 
这样寻找第一对典型变量的优化问题可以写成： 
 
(
)
1
1
1
1
,
argmaxcorr
,
S T
u v
 
(10) 
有关随机变量的线性变换，请大家回顾《统计至简》第14 章。 
 
寻找更多典型变量 
如图 2 所示，再找到第一对典型变量之后，依然最大化相关性系数可以找到第二对典型变量 (second 
pair of canonical variables)。约束条件是第一、第二对典型变量不相关。 
用向量来写，s2也是 
1
2
p




x
x
x
 的线性组合： 
 
1,2
2,2
2
2
1
2
1,1
1
2,1
2
,1
,2
p
p
p
p
u
u
u
u
u
u








=
=
=
+
+









s
Xu
x
x
x
x
x
x  
(11) 
上式相当于X 朝u2投影。 
t2为 
1
2
q




y
y
y
 的线性组合： 
 
1,2
2,2
2
1
2
1,2
1
2,2
2
,2
,2
q
q
q
q
v
v
v
v
v
v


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









t
y
y
y
y
y
y  
(12) 
上式相当于Y 朝v2投影。 
通过最大化的s2和t2相关性系数，可以找到第二对典型变量。这步优化问题的约束条件为： 


![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p005_i01.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p005_i02.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p005_i03.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p005_i04.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p005_i05.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p005_i06.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p005_i07.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p005_i08.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p005_i09.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p005_i10.png)

--- Page 6 ---

Page 6  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
T
1
2
T
1
2
T
1
2
T
1
2
0
0
0
0
=
=
=
=
u u
v v
u v
v u
 
(13) 
 
x1
x2
x3
...
xp 1
xp
s1
s2
y1
y2
yq
t1
t2
Canonical correlation
max(corr(s1, t1))
max(corr(s2, t2))
...
u1   u2
v1   v2
 
图 2. 线性组合角度看CCA 
 
随机变量S2可以写成： 
 
1
2
T
2
2
1,2
2,2
,2
1,2
1
2,2
2
,2
p
p
p
p
X
X
S
u
u
u
u X
u
X
u
X
X








=
=
=
+
+
+









u
χ
 
(14) 
随机变量T2可以写成： 
 
1
2
T
2
2
1,2
2,2
,2
1,2 1
2,2
2
,2
q
p
q
q
Y
Y
T
v
v
v
v Y
v Y
v
Y
Y








=
=
=
+
+
+









v γ
 
(15) 
考虑到一般情况下X 和Y 已经标准化，E(X) = 0 且E(Y) = 0。这样E(U1) = 0，E(V1) = 0。 
这个步骤最多重复 min(p, q) 次，可以最多找到 min(p, q) 对典型变量。min(p, q) 对应X 和Y 的列数
最小值。 
 
19.2 从一个协方差矩阵考虑 
[X, Y] 的协方差矩阵可以按图 3 所示形式分成四个子块。ΣXX为X 的协方差矩阵，ΣYY为Y 的协方差
矩阵，它俩都是方阵。ΣXY、ΣYX都是X、Y 的互协方差矩阵 (cross-covariance matrix)，它俩互为转置。 


![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p006_i01.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p006_i02.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p006_i03.png)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p006_i04.png)

--- Page 7 ---

Page 7  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
《统计至简》第13 章特别介绍过协方差矩阵分块，请大家回顾。 
S1和T1各自的方差、协方差为： 
 
(
)
( )
(
)
T
1
1
1
T
1
1
1
T
1
1
1
1
var
var
cov
,
S
T
S T
=
=
=
XX
YY
XY
u Σ
u
v Σ
v
u Σ
v
 
(16) 
如果大家对上式概念模糊的话，请回顾《统计至简》第14 章。 
 
p
q
p
q
ΣXX
ΣYY
ΣXY
ΣYX
 
图 3. [X, Y] 的协方差矩阵分块 
 
这样，(9) 的相关性系数可以写成： 
 
(
)
T
1
1
1
1
T
T
1
1
1
1
corr
,
S T
=
XY
XX
YY
u Σ
v
u Σ
u
v Σ
v
 
(17) 
观察上式，大家是否发现它实际上是个瑞利商 (Rayleigh quotient)。 
我们在《矩阵力量》第14 章了解过瑞利商。 
 
优化结果 
利用拉格朗日乘子法，我们可以求得优化问题的解。此处，省略推导过程，直接给出结果。 
向量u 是
1
1
−
−
=
XX
XY
YY
YX
P
Σ
Σ
Σ
Σ
的特征向量。如图 4 所示，P 为p × p 方阵。 
向量v 是
1
1
−
−
=
YY
YX
XX
XY
Q
Σ
Σ
Σ
Σ
的特征向量。如图 5 所示，Q 为q × q 方阵。 
值得大家注意的是，如图 1 所示，一般CCA 算法中，数据先要经过标准化处理。也就是说图 3 中真
正参与运算的是相关性系数矩阵，而非协方差矩阵。 
本章下面要使用的sklearn.cross_decomposition.CCA() 函数就是先对数据标准化，再进行CCA 分
析。 
 


--- Page 8 ---

Page 8  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
(ΣXX) 1
@
ΣXY
@
@
(ΣYY) 1
ΣYX
p × p
p × q
q × q
q × p
=
P
p × p
 
图 4. 
1
1
−
−
XX
XY
YY
YX
Σ
Σ
Σ
Σ
对应运算 
(ΣXX) 1
@
ΣXY
@
(ΣYY) 1
ΣYX
p × p
p × q
q × q
q × p
@
=
Q
q × q
 
图 5. 
1
1
−
−
YY
YX
XX
XY
Σ
Σ
Σ
Σ
对应运算 
19.3 以鸢尾花数据为例 
本节以鸢尾花数据为例介绍如何完成典型相关分析。 
如所示，我们把鸢尾花数据4 列均分为X 和Y 两个矩阵。X 代表花萼 (长度、宽度)，Y 代表花瓣 (长
度、宽度)。 
X
Y
150 × 4
150 × 2
150 × 2
Sepal length
Sepal width
Petal length
Petal width
Sepal
Petal 
 
图 6. 把鸢尾花数据均分成两个子块 
 
典型相关分析就是，将花萼数据X 的两列合成一列s1，将花瓣数据Y 的两列合成一列t1。通过合适
的组合方式，让s1和t1的相关性最大。可以理解为找到花萼、花瓣之间“整体”关系。 


--- Page 9 ---

Page 9  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 7 所示为鸢尾花数据的相关性系数矩阵。请大家特别关注热图中黄色框高亮的两个子块，花萼和
花瓣之间最大的相关性存在于花萼长度和花瓣长度 (0.87)。 
比0.87 更大的相关性系数是0.96，这个相关性系数是花瓣长度、宽度之间的关系，而非花萼、花瓣
之间的关系。 
此外，CCA 分析中，图 7 的相关性系数矩阵就相当于图 3 的协方差矩阵。 
 
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
Sepal length, X1
Sepal width, X2
Petal length, X3
Petal width, X4
1
 0.12
0.87
0.82
 0.12
1
1
1
 0.43
 0.43
 0.37
0.82
 0.37
0.87
0.96
0.96
1.0
0.8
0.6
0.4
0.2
0.0
 0.2
 0.4
 
图 7. 鸢尾花数据的相关性系数矩阵 
 
CCA 结果 
通过CCA 分析，我们得到的结果如图 8 (a) 所示。大家可以在本章代码中自行验算，可以发现图 8 (a) 
中每一列均值均为0。 
S1
S2
T1
T2
 2
 1
0
1
2
S1
S2
T1
T2
S1
S2
T1
T2
(a)
(b)
0.94
0.94
1.00
1.00
1.00
1.00
0.12
0.12
0
0
0
0
0
0
0
0
 
图 8. CCA 分析结果 
图 8 (b) 所示为图 8 (a) 结果的相关性系数矩阵。S1和T1的相关性系数达到0.94。此外，大家发现图 8 
(b) 中很多相关性系数为0 的情况，这就是本章前文介绍的优化问题约束条件。 
图 9 所示为用散点图可视化S1和T1的关系。图 9 (b) 还考虑了鸢尾花分类。观察图 9 (a)，大家可能已
经发现S1和T1均方差明显不同。 
图 10 所示为CCA 结果成对特征散点图。 


![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p009_i01.jpeg)

![图](.././Book7_Images/Book7_Ch19_典型相关分析/Book7_Ch19_典型相关分析_p009_i02.jpeg)

--- Page 10 ---

Page 10  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
S1
 2.0
0.0
2.0
S1
 2.0
0.0
2.0
2.0
1.0
0.0
T1
 1.0
 2.0
2.0
1.0
0.0
T1
 1.0
 2.0
Setosa
Versicolor
Virginica
(a)
(b)
 
图 9. S1和T1的散点图 
 
S1
S2
T1
T2
S1
S2
T1
T2
 
图 10. CCA 结果成对特征散点图 
 
投影 
大家可能会好奇到底怎样的u1、v1让S1和T1的相关性系数如此之大？ 
sklearn.cross_decomposition.CCA() 函数同样返回u1、v1，具体如图 11 所示。 


--- Page 11 ---

Page 11  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0.92
0.46
 0.39
0.89
U
u1
u2
V
v1
v2
0.94
 1.45
 0.33
1.57
 
图 11. CCA 投影向量结果 
假设X = [x1, x2] 已经标准化，x1和x2按如下方式线性组合得到s1： 
 


1
150 2
1
1
2
1
2
0.92
0.92
0.39
0.39



=
=
=
−


−


s
X
u
x
x
x
x  
(18) 
大家可以自己验证u1为单位向量。 
同样，假设Y = [y1, y2] 已经标准化，y1和y2按如下方式线性组合得到t1： 
 


1
150 2 1
1
2
1
2
0.94
0.94
0.33
0.33



=
=
=
−


−


t
Y
v
y
y
x
x  
(19) 
 
X
Y
150 × 4
150 × 2
150 × 2
Sepal length
Sepal width
Petal length
Petal width
Sepal
Petal 
Standardized data 
(z scores)
 
图 12. 标准化的鸢尾花数据 
 


--- Page 12 ---

Page 12  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
X
150 × 2
u1
@
=
s1
150 × 1
Y
150 × 2
v1
@
=
t1
150 × 1  
图 13. 通过投影计算s1和t1 
 
特征值分解 
下面我们利用特征值分解自行求解u1、v1。根据图 4 和图 5，我们先需要计算P 和Q 两个方阵。具体
过程如图 14、图 15 所示。 
 
(ΣXX) 1
@
ΣXY
@
@
(ΣYY) 1
ΣYX
=
P
0.73
 0.37
 0.30
0.17
1.01
1.01
0.12
0.12
0.87
0.82
 0.43
 0.37
13.72
13.72
 13.21
 13.21
0.87
0.82
 0.43
 0.37
 
图 14. 计算矩阵P 
 
13.72
13.72
 13.21
 13.21
0.87
0.82
 0.43
 0.37
1.01
1.01
0.12
0.12
0.87
0.82
 0.43
 0.37
@
(ΣYY) 1
ΣYX
(ΣXX) 1
@
ΣXY
@
=
Q
1.31
 0.41
 0.46
1.19
 
图 15. 计算矩阵Q 
 
然后对P 和Q 分别进行特征值分解，具体如图 16、图 17 所示。 
注意，图 17 中矩阵V 的第2 列向量v2和图 11 中不同，但是两者为倍数关系，即共线。 
 
0.73
 0.37
 0.30
0.17
0.92
0.46
 0.39
0.89
0.92
 0.46
0.39
0.89
0.89
0.02
0
0
P
=
@
@
U
U 1
ΛP
u1
u2
 


--- Page 13 ---

Page 13  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 16. 矩阵P 特征值分解 
 
2.02
1.45
0.71
1.57
0.94
 0.68
 0.33
0.73
1.31
 0.41
 0.46
1.19
0.89
0.02
0
0
Q
=
@
@
V
V 1
ΛQ
v1
v2
 
图 17. 矩阵Q 特征值分解 
 
Bk7_Ch19_01.ipynb 完成本章CCA 分析及可视化。下面聊聊其中关键语句。 
a 导入鸢尾花数据。 
b 取出花萼两个特征数据。c 取出花瓣两个特征数据。 
d 用sklearn.cross_decomposition.CCA()创建一个 CCA 对象，指定要保留的主成分数为 
2。 
e 使用 fit() 方法拟合模型，将花萼特征 (X) 和花瓣特征 (Y) 传递给 CCA 模型。 
f 使用 transform() 方法将原始数据投影到 CCA 空间，得到投影后的数据 S 和 T。 
Bk7_Ch19_01.ipynb 这段代码还复刻了上述CCA 运算，请大家自行学习。 
 
from sklearn.cross_decomposition import CCA
from sklearn.datasets import load_iris
# 导入鸢尾花数据
iris_sns = sns.load_dataset("iris") 
X_df = iris_sns[['sepal_length', 'sepal_width', 
                 'petal_length', 'petal_width']]
# 花萼两个特征
X = iris_sns[['sepal_length', 'sepal_width']]
# 花瓣两个特征
Y = iris_sns[['petal_length', 'petal_width']]
# CCA分析
Iris_CCA = CCA(n_components=2)
Iris_CCA.fit(X, Y)
S, T = Iris_CCA.transform(X, Y)
# 整理结果
S_T_df = pd.DataFrame({"s1":S[:, 0],
                       "s2":S[:, 1],
                       "t1":T[:, 0],
                       "t2":T[:, 1]})
a
b
c
d
e
f
 
代码 1. 利用sklearn.cross_decomposition.CCA()完成典型相关分析  |  
Bk7_Ch19_01.ipynb 
 


--- Page 14 ---

Page 14  |  Chapter 19 典型相关分析  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
至此，我们完成了本书所有有关“降维”算法的学习。请大家务必掌握六种不同主成分的异同，以及
经济型SVD 分解、截断型SVD 分解。 
另外，大家需要了解PCA 算法的局限性。对于非线性数据降维，大家可以试着用核PCA；核PCA
将非线性数据投影到高维度空间，再投影。也请大家自行学习流形学习等其他降维算法。 
 

