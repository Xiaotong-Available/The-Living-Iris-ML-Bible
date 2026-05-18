# Book7_Ch03_多元线性回归


--- Page 1 ---

Page 1  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
3 
Multivariate Linear Regression 
多元线性回归 
用多个解释变量来预测响应变量结果 
 
 
科学不知道它对想象力的依赖。 
Science does not know its debt to imagination. 
—— 拉尔夫·沃尔多·爱默生 (Ralph Waldo Emerson)  |  美国思想家、文学家  | 1942 ~ 2018 
 
 
◄ 
matplotlib.pyplot.quiver() 绘制箭头图 
◄ 
numpy.arccos() 反余弦函数 
◄ 
numpy.cov() 计算协方差矩阵 
◄ 
numpy.identity() 构造单位矩阵 
◄ 
numpy.linalg.det() 计算矩阵的行列式值 
◄ 
numpy.linalg.inv() 求矩阵逆 
◄ 
numpy.linalg.matrix_rank() 计算矩阵的秩 
◄ 
numpy.matrix() 构造矩阵 
◄ 
numpy.ones() 构造全1 矩阵或向量 
◄ 
numpy.ones_like() 按照给定矩阵或向量形状构造全1 矩阵或向量 
◄ 
plot_wireframe() 绘制线框图 
◄ 
scipy.stats.f.cdf() F 分布累积分布函数 
◄ 
seaborn.heatmap() 绘制热图 
◄ 
seaborn.jointplot() 绘制联合分布/散点图和边际分布 
◄ 
seaborn.kdeplot() 绘制KDE 核概率密度估计曲线 
◄ 
seaborn.pairplot() 绘制成对分析图 
◄ 
statsmodels.api.add_constant() 线性回归增加一列常数1 
◄ 
statsmodels.api.OLS() 最小二乘法函数 
◄ 
statsmodels.stats.outliers_influence.variance_inflation_factor() 计算方差膨胀因子 
 


--- Page 2 ---

Page 2  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
四组正交关系
多重共线性
线性代数
优化问题
最小二乘法
投影
QR分解
SVD分解
多元回归
三个平方和
SST
SSE
SSR
t检验
统计量
备择假设
原假设
临界值
条件概率视角
 
 


--- Page 3 ---

Page 3  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
3.1 多元线性回归 
这一章将探讨多元线性回归。多元线性回归是一种统计分析方法，用于研究两个或多个自变量与一
个因变量之间的关系。它通过拟合一个包含多个自变量的线性模型来预测因变量的值。 
多元线性回归的表达式如下： 
 
0
1 1
2
2
...
D
D
y
b
b x
b x
b x

=
+
+
+
+
+
 
(1) 
其中，b0为截距项，b1, b２,…, bD代表自变量系数，ε 为残差项，D 为自变量个数。几何角度来看，
多元线性回归得到一个超平面 (hyperplane)。 
用矩阵运算表达 (1)： 
 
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
+
y
y
1
x
x
x
ε  
(2) 
其中，1 为全1 列向量。 
换一种方式来写 (2)： 
 
ˆ
=
+
y
y
Xb
ε  
(3) 
其中， 
 
(
)


(
)
( )
( )
( )
1
1,1
1,
1
0
2
2,1
2,
2
1
1
2
1
,1
,
1
1
1
,
,
,
1
D
D
D
n
D
n
n
n D
n
D
n
D
x
x
y
b
x
x
y
b
x
x
y
b




+

+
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


X
1
x
x
x
y
b
ε
   
   
  
 
(4) 
矩阵X 常被称作设计矩阵 (design matrix)。图 1 所示矩阵运算对应 (3)。 
 
X
b
@
=
ε
y
+
 
图 1. 多元线性回归模型矩阵运算 
 
预测值构成的列向量ŷ，通过下式计算得到： 
 
ˆ =
y
Xb  
(5) 
残差向量的算式为： 


![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p003_i01.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p003_i02.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p003_i03.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p003_i04.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p003_i05.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p003_i06.png)

--- Page 4 ---

Page 4  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
ˆ
=
−
=
−
ε
y
y
y
Xb  
(6) 
如图 2 所示，第i 个观测点的残差项，可以通过下式计算得到： 
( )
( )
( )
( )
( )
ˆ
i
i
i
i
i
y
y
y

=
−
=
−x b  
 
X
b
@
=
ε
y
+
x(i)
εi
yi
 
图 2. 计算第i 个观测点的残差项 
 
图 3 所示为多元OLS 线性回归数据关系。也就是说，ˆy 可以看成设计矩阵X 的列向量线性组合。 
 
y
ε = y   ŷ
1
x1
x2
xD
...
ŷ = b01 + b1x1 + b2x2 + ... + bD-1xD-1 + bDxD
x3
xD 1
ŷ   ε 
Hyperplane spanned by column vectors 
of 1, x1, x2, ..., xD-1 and xD
bD 1
bD
b3
b2
b1
b0 
 
图 3. 多元OLS 线性回归数据关系 
 
注意，矩阵X 为n 行，D + 1 列，第一列为全1 列向量；增加一列全1 列向量目的是为了引入常
数项。 
如图 4 所示，如果数据都已经中心化 (去均值)，则可以不必考虑常数项。 
 


--- Page 5 ---

Page 5  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
ε = y   ŷ
ŷ = b1x1 + b2x2 + ... + bD-1xD-1 + bDxD
ŷ   ε 
Hyperplane spanned by column 
vectors of x1, x2, ..., xD-1 and xD
bD 1
bD
b3
b2
b1
x1
x2
xD
...
Centralize
x3
xD 1
Centralize
y
y
 
图 4. 多元OLS 线性回归数据关系，中心化数据 
 
3.2 优化问题：OLS 
一般通过如下两种方式求得线性回归参数： 
◄ 
最小二乘法 (Ordinary Least Square, OLS)，因变量和拟合值之间的欧氏距离最小化； 
◄ 
最大似然概率估计 (Maximum Likelihood Estimation, MLE)，用样本数据反推最可能的模型参数值。 
OLS 线性最小二乘法通过最小化残差值平方和SSE 来计算得到最佳的拟合回归线参数： 
 
argmin  SSE
b
 
(7) 
对于多元线性回归，残差平方和SSE 为： 
 
( )
(
)
(
) (
)
2
2
2
T
T
2
2
1
SSE
n
i
i

=
=
= =
=
=
−
−
=
−

ε ε
ε
ε ε
y
Xb
y
Xb
y
Xb
 
(8) 
OLS 多元线性优化问题的目标函数可以写成： 
 
( )
(
) (
)
T
f
=
−
−
b
y
Xb
y
Xb  
(9) 
f(b) 可以整理为： 
 
( )
(
) (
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
T
Quadratic term
Linear term
Constant
2
f
=
−
−
=
−
−
=
−
−
+
=
−
+
b
y
Xb
y
Xb
y
b X
y
Xb
y y
y Xb
b X y
b X Xb
b X Xb
b X y
y y
 
 
(10) 
观察上式，发现f(b) 可以看成一个多元二次函数，含有二次项、一次项和常数项。 


![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p005_i01.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p005_i02.png)

--- Page 6 ---

Page 6  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
因此，对于二元回归，不考虑常数项系数b0的话，b1和b2构成的曲面f(b1, b2) 为椭圆抛物面，如图 5
所示。 
 
b1
b2
f(b1, b2)
 
图 5. f(b1, b2) 函数曲面 
 
f(b) 梯度向量如下： 
 
( )
( )
f
f


=

b
b
b
 
 
(11) 
f(b) 为连续函数，取得极值时，梯度向量为零向量： 
 
( )
T
T
f

=

−
=
b
0
X Xb
X y
0
 
   
   
  
(12) 
如果
T
X X 可逆，b 的解为： 
 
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
(13) 
《矩阵力量》介绍过，如果
T
X X 不可逆，可以用奇异值分解求伪逆。 
f(b) 的黑塞矩阵为： 
 
( )
( )
2
T
T
2
2
f
f


= 
=

b
b
X X
b b
 
 
(14) 
下面，判断f(b) 黑塞矩阵为正定矩阵，从而判定极值点为最小值点。 
对于任意非零向量a，下式恒大于等于0： 
 
(
)
(
) (
)
2
T
T
T
0
=
=

a
X X a
Xa
Xa
Xa
 
(15) 
等号成立时，即Xa = 0，即当X 列向量线性相关，我们暂时不考虑这种情况。因此，对于X 为列满
秩，f(b) 黑塞矩阵为正定矩阵，f(b) 在极值点处取得最小值。 
模型拟合值向量ŷ 为： 
 
(
)
1
T
T
ˆ
−
=
=
y
Xb
X X X
X y  
(16) 
残差向量ε 为： 


--- Page 7 ---

Page 7  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
(
)
1
T
T
−
=
−
ε
y
X X X
X y  
(17) 
(
)
1
T
T
−
X X X
X 为《矩阵力量》第9 章介绍的帽子矩阵 (hat matrix) H，它常出现在矩阵投影运算
中。 
令， 
 
(
)
1
T
T
−
=
H
X X X
X  
(18) 
《矩阵力量》还提过，帽子矩阵H 为幂等矩阵 (idempotent matrix)，幂等矩阵是指一个矩阵与自身
相乘后仍等于它本身的矩阵，即满足H2 = H。幂等矩阵在线性代数中有广泛的应用，特别是在投影、几
何变换等领域。 
在投影中，幂等矩阵可以用来描述一个向量在一个子空间上的投影；在几何变换中，幂等矩阵可以
用来描述一个对象在进行相应变换后仍等于它本身。最简单的幂等矩阵就是单位矩阵I，满足I2 = I。 
利用帽子矩阵H， 
 
(
)
ˆ =
=
−

y
Hy
ε
I
H y  
(19) 
 
3.3 几何解释：投影 
图 6 所示为多维空间视角下的数据矩阵；矩阵X = [x1, x2, …, xD] 每一列代表一个特征，每一列可以
看做一个向量。 
鸢尾花书《矩阵力量》一书中，我们反复探讨过这一点。 
 
Column perspective
x1
x2
xD
...
x1
x2
...
xD
X
n × D
n dimensional space
 
图 6. 多维空间视角下的矩阵X 
 
不考虑常数项，预测值向量ŷ 可以通过下式计算得到： 
 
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
(20) 


![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p007_i01.png)

--- Page 8 ---

Page 8  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
(20) 说明，预测值向量ŷ 是自变量向量x1, x2, …, xD的线性组合。如果x1, x2, …, xD构成一个超平面
H，ŷ 在H 这个平面内。 
有了这一思想，构造因变量向量y 和自变量向量x1, x2, …, xD的线性回归模型，相当于y 向x1, x2, …, 
xD构成的超平面H 投影。如图 7 所示，预测值向量ŷ 是因变量向量y 在H 的投影结果： 
 
ˆ
=
+
y
y
ε  
(21) 
简单来说，从向量投影的角度来理解多元线性回归，可以将回归问题看作是将因变量向量在自变量
向量所张成的子空间上的投影。 
D dimensional hyperplane spanned by 
column vectors of X (x1, x2, ..., xD-1, xD)
ε = y   ŷ 
y
x1
x2
xD-1
xD
H
Centroid
 
图 7. 几何角度解释多元最小二乘法线性回归 
 
而残差项向量ε 是预测值向量ŷ 和因变量向量y 两者之差： 
 
ˆ
=
−
ε
y
y  
(22) 
残差项向量ε 垂直于x1, x2, …, xD构成的超平面H。 
由上所述，残差 ε (ε = y – ŷ) 是无法通过 (x0, x1, ..., xD-1, xD) 解释部分向量，垂直于超平面： 
 
T
0
⊥

=
ε
X
X ε
   
   
 
(23) 
得到 
 
(
)
T
T
T
0
−
=

=
X
y
Xb
X Xb
X y
   
   
 
(24) 
这和上一节得到的结果完全一致，但是从几何视角看OLS，让求解过程变得非常简洁。 
请大家再次注意，只有X 为列满秩时，格拉姆矩阵XTX 才存在逆。 
此外，我们可以很容易在X 最左侧加入一列全1 向量1，残差项向量ε 则垂直于1, x1, x2, …, xD构成
的超平面H。 
《统计至简》介绍过OLS 线性回归假设条件。OLS 线性回归的假设条件是用来保证模型的有效性
和可靠性。简单来说，这些假设条件主要包括线性关系、正态分布、同方差性、独立性和残差之和为
零。 


--- Page 9 ---

Page 9  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
首先，线性关系假设要求因变量和自变量之间的关系是线性的，即在自变量变化时，因变量的变化
量是按照线性关系变化的。这个假设是OLS 回归分析的前提条件，否则回归结果将会失真。 
其次，正态分布假设要求模型的残差应该满足正态分布。正态分布是概率论和统计学中最为重要的
分布之一，如果残差不满足正态分布，可能会导致回归结果失真。 
同方差性假设要求残差的方差在各个自变量取值下都相等。如果残差的方差不相等，会导致回归结
果的可靠性下降。 
独立性假设要求各个观测值之间是独立的，即一个观测值的取值不受其他观测值的影响。如果存在
相关性，回归结果可能会失真。 
最后，残差之和为零要求模型的残差的总和为零，这是保证回归分析的正确性的必要条件。 
总之，这些假设条件对于OLS 线性回归的结果具有重要影响，需要在回归分析中进行检验和确认。 
表 1 所示为用矩阵方式表达OLS 线性回归假设。 
 
表 1. 用矩阵运算表达OLS 线性回归假设 
假设 
矩阵表达 
线性模型 
=
+
y
Xb
ε  
残差服从正态分布 
(
)
2ˆ
,
N

ε X
0
I  
残差期望值为0 
(
)
E
=
ε X
0  
残差同方差性 
(
)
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
(
)
1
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
var
cov
,
cov
,
cov
,
var
cov
,
ˆ
var
cov
,
cov
,
var
n
n
n
n
n
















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
ε X
I  
矩阵X 不存在多重共线性 
(
)
(
)
T
rank
1
det
0
D
=
+

X
X X
 
 
3.4 二元线性回归实例 
为了方便大家理解，本节用实例讲解二元线性回归。 
二元线性回归解析式为： 
 
0
1
1
2
2
ˆ
b
b
b
=
+
+
y
1
x
x  
(25) 
图 8 所示为二元OLS 线性回归数据关系。 
 


![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p009_i01.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p009_i02.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p009_i03.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p009_i04.png)

--- Page 10 ---

Page 10  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
y
ε = y   ŷ
1
ŷ = b01 + b1x1 + b2x2 
x1
x2
ŷ   ε 
Plane spanned by column 
vectors of 1, x1, and x2
b2
b1
b0 
 
图 8. 二元OLS 线性回归数据关系 
 
本节介绍利用两个股票日收益率解释S&P 500 日收益率。图 9 所示为参与回归数据 [y, x1, x2] 的散点
图。 
图 10 所示为 [y, x1, x2] 数据的成对特征分析图。 
图 11 所示为 [y, x1, x2] 数据的协方差矩阵、相关性和夹角热图。 
图 12 所示为二元OLS 线性回归结果。图 13 所示为三维数据散点图和回归平面。 
 
0.1
0.0
 0.1
S&P 500, y
 0.1
0.0
0.1
 0.1
0.0
0.1
 
图 9. 二元线性回归数据 
 


--- Page 11 ---

Page 11  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 0.1
S&P 500, y
MCD, x2
AAPL, x1
0.1
0.0
0.1
 0.1
0.0
0.1
0.0
 0.1
 0.1
0.1
0.0
 0.1
0.1
0.0
 0.1
0.0
0.1
S&P 500, y
AAPL, x1
MCD, x2
 
图 10. 二元线性回归数据  [y, x1, x2] 成对特征分析图 
 
S&P 500, y
MCD, x2
AAPL, x1
S&P 500, y
MCD, x2
AAPL, x1
S&P 500, y
MCD, x2
AAPL, x1
S&P 500, y
MCD, x2
AAPL, x1
S&P 500, y
MCD, x2
AAPL, x1
S&P 500, y
MCD, x2
AAPL, x1
(b)
(c)
(c)
0.00047 0.00053 0.00044
0.00044
0.00053 0.00087 0.00045
0.00045 0.00064
1
0.83
0.8
0.8
0.83
1
0.61
0.61
1
0°
34°
36°
36°
34°
0°
52°
52°
0°
 
图 11. [y, x1, x2] 数据的协方差矩阵、相关性和夹角热图 
 


--- Page 12 ---

Page 12  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
                            OLS Regression Results                            
==============================================================================
Dep. Variable:                  SP500   R-squared:                       0.830
Model:                            OLS   Adj. R-squared:                  0.829
Method:                 Least Squares   F-statistic:                     607.4
Date:                XXXXXXXXXXXXXXXX   Prob (F-statistic):           1.69e-96
Time:                XXXXXXXXXXXXXXXX   Log-Likelihood:                 831.06
No. Observations:                 252   AIC:                            -1656.
Df Residuals:                     249   BIC:                            -1646.
Df Model:                           2                                         
Covariance Type:            nonrobust                                         
==============================================================================
                 coef    std err          t      P>|t|      [0.025      0.975]
------------------------------------------------------------------------------
const         -0.0006      0.001     -0.984      0.326      -0.002       0.001
AAPL           0.3977      0.024     16.326      0.000       0.350       0.446
MCD            0.4096      0.028     14.442      0.000       0.354       0.465
==============================================================================
Omnibus:                       37.744   Durbin-Watson:                   1.991
Prob(Omnibus):                  0.000   Jarque-Bera (JB):              157.711
Skew:                           0.492   Prob(JB):                     5.67e-35
Kurtosis:                       6.749   Cond. No.                         59.4
==============================================================================
 
图 12. 二元OLS 线性回归分析结果 
 
0.1
0.0
 0.1
S&P 500, y
 0.1
0.0
0.1
 0.1
0.0
0.1
 
图 13. 三维空间，回归平面 
 
Bk7_Ch03_01.ipynb 完成本节二元线性回归。 
a 使用 yfinance 下载了股票数据，包括AAPL、MCD 和标准普尔500 指数 (^GSPC)，时间范
围为2020 年1 月1 日至2020 年12 月31 日。 
b 将下载的数据保存为名为 'y_X_df.pkl' 的 pickle 文件。 
c 计算股票的每日收益率，通过对 'Adj Close' 列应用 pct_change() 方法实现。 
d 移除包含缺失值的行。 


--- Page 13 ---

Page 13  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
e 使用 statsmodels 的 add_constant() 函数，为特征矩阵 X_df 添加一个截距列。 
f 使用 statsmodels 中的最小二乘法 (OLS) 方法构建线性回归模型。 
g 对模型进行拟合，得到拟合结果。 
h 打印线性回归模型的摘要统计信息。 
i 获取线性回归模型的参数，并打印出来。 
 
import yfinance as yf
import statsmodels.api as sm
y_X_df = yf.download(['AAPL','MCD','^GSPC'], 
                     start='2020-01-01', 
                     end='2020-12-31')
y_X_df.to_pickle('y_X_df.pkl')
y_X_df = y_X_df['Adj Close'].pct_change()
y_X_df.dropna(inplace = True)
y_X_df.rename(columns={"^GSPC": "SP500"},
              inplace = True)
X_df = y_X_df[['AAPL','MCD']]
y_df = y_X_df[['SP500']]
X_df = sm.add_constant(X_df)
model = sm.OLS(y_df, X_df)
results = model.fit()
print(results.summary())
p = model.fit().params
print(p)
xx1,xx2 = np.meshgrid(np.linspace(-0.15,0.15,20), 
                      np.linspace(-0.15,0.15,20))
yy = p.AAPL*xx1 + p.MCD*xx2 + p.const
a
g
b
c
d
e
f
h
i
 
代码 1. 二元线性回归  |  
Bk7_Ch03_01.ipynb 
 
3.5 多元线性回归实例 
本节介绍一个多元回归问题，构造多元OLS 线性回归模型用12 只股票日收益率预测S&P 500 日收
益率。图 14 所示股价数据。 
 


--- Page 14 ---

Page 14  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Normalized closing price
3.0
2.0
1.0
SP500
TSLA
WMT
MCD
USB
F
GM
COST
JNJ
YUM
NFLX
JPM
PFE
 
图 14. 股价数据，起始值归一化 
 
根据股价水平计算得到的日收益率。图 15 所示为日收益率热图。图 16 所示为[y, X] 数据协方差矩
阵。图 17 所示为均方差 (即波动率) 直方图。 
图 18 所示为 [y, X] 数据相关性系数矩阵热图。图 19 所示为几只不同股票股价收益率和S&P 500 收
益率相关性系数柱状图。利用余弦相似性，根据相关性系数矩阵，可以计算得到[y, X] 标准差向量夹
角，矩阵热图如图 20 所示。图 21 所示为多元OLS 线性回归解。 
 
X
y
SP500
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
 0.1
 0.2
0.0
0.1
0.2
 
图 15. [y, X] 日收益率热图 
 


![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p014_i01.jpeg)

--- Page 15 ---

Page 15  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
SP500
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
SP500
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
 
图 16. [y, X] 数据协方差矩阵 
 
SP500
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
Daily volatility (standard deviation)
0.05
0.04
0.03
0.02
0.01
0.00
 
图 17. 日波动率柱状图 
 


--- Page 16 ---

Page 16  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
1.000
0.463
0.359
0.505
0.417
0.571
0.386
0.433
0.341
0.390
0.340
0.517
0.570
0.463
1.000
0.211
0.238
0.044
0.150
0.420
0.052
0.143
-0.009
-0.039
0.353
0.193
0.359
0.211
1.000
0.148
-0.021
0.160
0.282
0.020
-0.040
0.111
0.104
0.562
0.149
0.505
0.238
0.148
1.000
0.152
0.508
0.188
0.132
-0.003
0.352
0.305
0.358
0.243
0.417
0.044
-0.021
0.152
1.000
0.456
-0.127
0.908
0.309
0.631
0.497
-0.193
0.327
0.571
0.150
0.160
0.508
0.456
1.000
-0.003
0.438
0.276
0.488
0.410
0.180
0.365
0.386
0.420
0.282
0.188
-0.127
-0.003
1.000
-0.183
-0.143
-0.074
-0.011
0.468
-0.013
0.433
0.052
0.020
0.132
0.908
0.438
-0.183
1.000
0.338
0.608
0.455
-0.167
0.331
0.341
0.143
-0.040
-0.003
0.309
0.276
-0.143
0.338
1.000
0.227
0.238
0.011
0.479
0.390
-0.009
0.111
0.352
0.631
0.488
-0.074
0.608
0.227
1.000
0.721
0.039
0.269
0.340
-0.039
0.104
0.305
0.497
0.410
-0.011
0.455
0.238
0.721
1.000
0.045
0.308
0.517
0.353
0.562
0.358
-0.193
0.180
0.468
-0.167
0.011
0.039
0.045
1.000
0.229
0.570
0.193
0.149
0.243
0.327
0.365
-0.013
0.331
0.479
0.269
0.308
0.229
1.000
SP500
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
SP500
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
 
图 18. [y, X] 数据相关性系数矩阵热图 
 
SP500
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
Correlation coefficient with S&P 500
1.0
0.8
0.6
0.4
0.2
0.0
 
图 19. 股价收益率和S&P 500 收益率相关性系数柱状图 
 


--- Page 17 ---

Page 17  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
SP500
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
SP500
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
0.0
62.4
69.0
59.7
65.3
55.2
67.3
64.3
70.1
67.1
70.1
58.9
55.2
62.4
0.0
77.8
76.2
87.5
81.4
65.1
87.0
81.8
90.5
92.3
69.3
78.9
69.0
77.8
0.0
81.5
91.2
80.8
73.6
88.9
92.3
83.6
84.0
55.8
81.4
59.7
76.2
81.5
0.0
81.3
59.4
79.2
82.4
90.2
69.4
72.2
69.0
76.0
65.3
87.5
91.2
81.3
0.0
62.9
97.3
24.7
72.0
50.9
60.2
101.1
70.9
55.2
81.4
80.8
59.4
62.9
0.0
90.2
64.0
74.0
60.8
65.8
79.6
68.6
67.3
65.1
73.6
79.2
97.3
90.2
0.0
100.6
98.2
94.2
90.6
62.1
90.7
64.3
87.0
88.9
82.4
24.7
64.0
100.6
0.0
70.2
52.6
62.9
99.6
70.7
70.1
81.8
92.3
90.2
72.0
74.0
98.2
70.2
0.0
76.9
76.2
89.4
61.4
67.1
90.5
83.6
69.4
50.9
60.8
94.2
52.6
76.9
0.0
43.8
87.8
74.4
70.1
92.3
84.0
72.2
60.2
65.8
90.6
62.9
76.2
43.8
0.0
87.4
72.1
58.9
69.3
55.8
69.0
101.1
79.6
62.1
99.6
89.4
87.8
87.4
0.0
76.8
55.2
78.9
81.4
76.0
70.9
68.6
90.7
70.7
61.4
74.4
72.1
76.8
0.0
 
图 20. [y, X] 标准差向量夹角矩阵热图，余弦相似性 
 


--- Page 18 ---

Page 18  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
                           OLS Regression Results                            
==============================================================================
Dep. Variable:                  SP500   R-squared:                       0.774
Model:                            OLS   Adj. R-squared:                  0.750
Method:                 Least Squares   F-statistic:                     32.48
Date:                XXXXXXXXXXXXXXXX   Prob (F-statistic):           3.03e-31
Time:                XXXXXXXXXXXXXXXX   Log-Likelihood:                 493.88
No. Observations:                 127   AIC:                            -961.8
Df Residuals:                     114   BIC:                            -924.8
Df Model:                          12                                         
Covariance Type:            nonrobust                                         
==============================================================================
                 coef    std err          t      P>|t|      [0.025      0.975]
------------------------------------------------------------------------------
const         -0.0005      0.000     -1.038      0.302      -0.001       0.000
TSLA           0.0248      0.011      2.248      0.027       0.003       0.047
WMT            0.0272      0.041      0.667      0.506      -0.054       0.108
MCD            0.1435      0.057      2.536      0.013       0.031       0.256
USB            0.0164      0.051      0.322      0.748      -0.084       0.117
YUM            0.1469      0.047      3.114      0.002       0.053       0.240
NFLX           0.0972      0.021      4.539      0.000       0.055       0.140
JPM            0.1415      0.055      2.583      0.011       0.033       0.250
PFE            0.0546      0.033      1.662      0.099      -0.010       0.120
F             -0.0068      0.036     -0.187      0.852      -0.078       0.065
GM            -0.0105      0.027     -0.388      0.699      -0.064       0.043
COST           0.2176      0.059      3.713      0.000       0.101       0.334
JNJ            0.2414      0.056      4.350      0.000       0.131       0.351
==============================================================================
Omnibus:                        7.561   Durbin-Watson:                   1.862
Prob(Omnibus):                  0.023   Jarque-Bera (JB):                8.445
Skew:                           0.400   Prob(JB):                       0.0147
Kurtosis:                       3.978   Cond. No.                         156.
==============================================================================
 
图 21. 多元OLS 线性回归分析结果 
 
 
Bk7_Ch03_02.ipynb 完成本节多元线性回归。 
 
3.6 正交关系 
 
第一个直角三角形 
通过上一章学习，大家都很清楚第一个勾股关系： 
 
2
2
2
2
2
2
SST
SSR
SSE
ˆ
ˆ
y
y
−
=
−
+
−
y
1
y
1
y
y
 
(26) 
具体如图 22 所示。上一章提到这一个直角三角形可以帮助我们解释R2。 
 


![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p018_i01.png)

--- Page 19 ---

Page 19  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Hyperplane spanned by column vectors of X 
ε = y   ŷ 
y
H
Origin
θ
y
−
y
1
ˆ
y
−
y
1
y1
ˆy
 
图 22. 第一个直角三角形 
 
第二个直角三角形 
除了 (26) 这个重要的直角三角形的勾股定理之外，还有另外一个重要的直角三角形勾股定理关系。 
 
2
2
2
2
2
2
2
2
2
2
ˆ
ˆ
ˆ
=
+
−
=
+
y
y
y
y
y
ε
 
(27) 
具体如图 23 所示。图 23 这个直角很容易理解。残差向量ε 垂直于超平面H 内的一切向量，显然ε 垂
直ˆy 。 
 
Hyperplane spanned by column vectors of X 
ε = y   ŷ 
y
H
Origin
θ
ˆy
 
图 23. 第二个直角三角形 
 
第三个直角三角形 
此外，《矩阵力量》第22 章介绍过，向量
y
−
y
1 垂直于向量y1 ： 
 
(
) (
)
T
0
y
y
−
=
1
y
1
 
(28) 


--- Page 20 ---

Page 20  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
具体如图 24 所示。上式体现的核心思想就是y 中可以被均值解释的部分为y1 。 
 
Hyperplane spanned by column vectors of X 
y
H
Origin
θ
y
−
y
1
y1
 
图 24. 第三个直角三角形 
 
第四个直角三角形 
OLS 假设残差之和为0： 
 
( )
1
0
n
i
i

=
=

 
(29) 
注意，如果总残差不为0，就说明预测值的总和与实际观测值的总和不相等，这意味着模型存在偏
差，不能很好地解释数据。 
对应向量运算： 
 
T
T
0
=
=
1 ε
ε 1
 
(30) 
残差向量可以写成： 
 
(
)
ˆ
ˆ
y
y
=
−
=
−
−
−
ε
y
y
y
1
y
1  
(31) 
上式左乘1T，得到： 
 
(
)
(
)
T
T
T
0
0
ˆ
y
y
=
−
−
−
1 ε
1
y
1
1
y
1  
(32) 
即 
 
(
)
T ˆ
0
y
−
=
1
y
1
 
(33) 
也就是说，如图 25 所示，ˆ
y
−
y
1 垂直于向量y1 ： 
 
(
)
T
ˆ
0
y
y
−
=
1
y
1
 
(34) 
上式体现的核心思想就是ˆy 的均值也是y 。 


![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p020_i01.png)

--- Page 21 ---

Page 21  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
Hyperplane spanned by column vectors of X 
H
Origin
θ
ˆ
y
−
y
1
y1
ˆy
 
图 25. 第四个直角三角形 
 
3.7 三个平方和 
这一节介绍对于多元OLS 线性回归，如何求解SST、SSR 和SSE 这三个平方和。 
对于多元OLS 线性回归模型，SST 可以通过矩阵运算求得： 
 
T
SST =
n


−




J
y
I
y  
(35) 
其中矩阵J 为全1 方阵，形状为n × n： 
 
T
1 1
1
1 1
1
1 1
1
n n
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


J
11
 
(36) 
SSR 可以通过矩阵运算求得： 
 
T
SSR =
n


−




J
y
H
y  
(37) 
其中矩阵H 为本书前文所讲的帽子矩阵，形状为n × n： 
 
(
)
1
T
T
−
=
H
X X X
X  
(38) 
同样，对于多元OLS 线性回归模型，SSE 可以通过矩阵运算求得： 
 
(
)
T
SSE =
−
y
I
H y  
(39) 
对于多元OLS 线性回归模型，MSE 的矩阵运算为： 


![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p021_i01.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p021_i02.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p021_i03.png)

--- Page 22 ---

Page 22  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
(
)
(
)
2
2
T
T
T
2
T
T
T
MSE =
2
n
k
n
k
n
k
n
k
−
−
−
+
=
−
−
=
−
−
=
−
I
H y
y y
y Hy
y H y
y y
y Hy
y
I
H y
 
(40) 
注意，k = D + 1。上式推导过程采用帽子矩阵重要的性质。 
代码 2 完成本节上述运算，请大家自行对照学习。 
 
# 帽子矩阵H
H = X@np.linalg.inv(X.T@X)@X.T
# 计算系数
b = np.linalg.inv(X.T@X)@X.T@y
y_hat = H@y
e = y - y_hat
# 方差分析
n = y.shape[0]
k = X.shape[1]
D = k - 1
I = np.identity(n)
J = np.ones((n,n))
vec_1 = np.ones_like(y)
y_bar = vec_1.T@y/n
# Sum of Squares for Total, SST
SST = y.T@(I - J/n)@y
MST = SST/(n - 1)
MST = MST[0,0]
# Sum of Squares for Error, SSE
SSE = y.T@(I - H)@y
# mean squared error, MSE
MSE = SSE/(n - k)
MSE_ = e.T@e/(n - k)
MSE = MSE[0,0]
# Sum of Squares for Regression, SSR
SSR = y.T@(H - J/n)@y
MSR = SSR/D
MSR = MSR[0,0]
a
g
b
c
d
e
f
h
i
j
k
 
代码 2. 方差分析  |  
Bk7_Ch03_02.ipynb 
 


--- Page 23 ---

Page 23  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
3.8 t 检验 
简单来说，t 检验用于检验每个自变量的回归系数是否显著不等于零。对于多元OLS 线性回归模
型，模型系数b0、b1、b2 … bD的协方差矩阵C 可以通过下式计算得到： 
 
(
)
1
2
T
ˆ
−
=
C
X X
 
(41) 
其中， 
 
T
2ˆ
MSE
n
k

=
=
−
ε ε  
(42) 
矩阵C 的对角线元素Cj+1, j+1为ˆ
jb 的方差，非对角线元素为ˆ
jb 和ˆ
kb 的协方差。 
ˆ
jb 的标准误 
( )
ˆ
SE
jb
 为： 
 
( )
1,
1
ˆ
SE
j
j
j
b
+
+
=
C
 
(43) 
对于多元线性回归，假设检验原假设和备择假设分别为： 
 
0
,0
1
,0
:  
:  
j
j
j
j
H
b
b
H
b
b
=



 
(44) 
bj的t 检验统计值： 
 
( )
,0
ˆ
ˆ
SE
j
j
j
j
b
b
T
b
−
=
 
(45) 
类似地，如果下式成立，接受零假设H0： 
 
1
2, 
1
2, 
n k
j
n k
t
T
t


−
−
−
−
−


 
(46) 
否则，则拒绝零假设H0。 
系数bj的1 – α 置信区间为： 
 
( )
1
2, 
ˆ
ˆ
SE
j
n k
j
b
t
b

−
−


 
(47) 
对于多元OLS 线性模型，预测值
( )
ˆ i
y
，的1 – α 置信区间： 
 
( )
( ) (
)
( )
(
)
T
1
T
1
2, 
2
ˆ
MSE
i
i
i
n
y
t

−
−
−



x
X X
x
 
(48) 
x(i) 为矩阵X 的第i 行： 
 
( )
,1
,2
,
1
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
 
(49) 
类似地，对于多元OLS 线性回归模型，yp的预测区间估计为： 
 
( )
( ) (
)
( )
(
)
T
1
T
1
2, 
2
ˆ
MSE
1
i
i
i
n
y
t

−
−
−



+ x
X X
x
 
(50) 


![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p023_i01.png)

--- Page 24 ---

Page 24  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
代码 3 完成本节上述t 检验运算，并计算拟合优度、F 检验、对数似然、AIC、BIC 等，请大家自行
对照学习。 
 
# R squared goodness of fit
R_squared = SSR/SST
R_sqaured_adj = 1 - MSE/MST
# F test
F = MSR/MSE
from scipy import stats
p_value_F = 1.0 - stats.f.cdf(F,k - 1,n - k)
# Log-likelihood
sigma_MLE = np.sqrt(SSE/n)
ln_L = -n*np.log(sigma_MLE*np.sqrt(2*np.pi)) - SSE/2/sigma_MLE**2
AIC = 2*k - 2*ln_L
BIC = k*np.log(n) - 2*ln_L
# t test
C = MSE*np.linalg.inv(X.T@X)
SE_b = np.sqrt(np.diag(C))
SE_b = np.matrix(SE_b).T
T = b/SE_b
p_one_side = 1 - stats.t(n - k).cdf(np.abs(T))
p = p_one_side*2
# P > |t|
# confidence interval of coefficients, 95%
alpha = 0.05
t = stats.t(n - k).ppf(1 - alpha/2)
b_lower_CI = b - t*SE_b # 0.025
b_upper_CI = b + t*SE_b # 0.975
a
b
c
d
e
f
g
 
代码 3. 拟合优度、F 检验、对数似然、AIC、BIC、t 检验  |  
Bk7_Ch03_02.ipynb 
 
3.9 多重共线性 
线性回归模型的解释变量不满足相互独立的基本假设前提下，如果模型的解释变量存在多重共线
性，将导致最小二乘法得到的模型参数估计量非有效且方差变大，参数估计量经济含义不合理等。 
上一章介绍过采用条件数 (Condition number) 来判定多重共线性。对XTX 进行特征值分解，得到最
大特征值λmax和最小特征值λmin。条件数的定义为两者的比值的平方根。条件数小于30，可以不必担心
多重共线性。 
如果XTX 可逆，XTX 的行列式值不为0： 
 
(
)
T
det
0

X X
 
(51) 


--- Page 25 ---

Page 25  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
这里再介绍一个评价共线性的度量指标，方差膨胀因子 (variance inflation factor, VIF)，也称为方差
扩大因子。 
简单来说，VIF 的计算方法是将每个自变量作为因变量，其他剩余自变量作为预测变量进行回归。
一个含有n 个解释变量的矩阵，其中的任意解释变量
i
X 对应的方差膨胀因子VIFi 可由下式计算： 
 
2
1
VIF
1
i
iR
= −
 
(52) 
其中
2
iR 是解释变量
i
X 与剩余解释变量
,
j
X
j
i
回归模型的决定系数： 
 
0
1,
=
+
D
i
j
j
i
j
j i
X
X



=

+ 
 
(53) 
当某个变量
i
X 能被剩余其他变量完全线性解释时，
2
iR 的值趋近于1，
i
VIF 的值将趋近于无穷大；
所以，各个变量的VIF 值越小，说明共线性越弱。最常用的VIF 阈值是10，即解释变量的VIF 值都不
大于10 时，认为共线性在可接受范围内。更多有关VIF 相关内容，请大家参考Kutner、Nachtsheim、
Neter 编写的Applied Linear Regression Models。 
代码 4 计算数据的秩、格拉姆矩阵的行列式、VIF 值，这些都可以用来度量多重共线性，请大家自
行学习。 
 
print('Rank of X')
print(np.linalg.matrix_rank(X))
print('det(X.T@X)')
print(np.linalg.det(X.T@X))
from statsmodels.stats.outliers_influence import variance_inflation_factor 
as VIF
# 不含全1向量
X_df_no_1 = y_X_df[tickers[1:]]
# 计算VIF
# 包含全1向量
VIF_X_df = pd.Series([VIF(X_df.values, i) 
                      for i in range(X_df.shape[1])], 
                      index=X_df.columns)
# 不包含全1向量                      
VIF_X_no_1_df = pd.Series([VIF(X_df_no_1.values, i) 
               for i in range(X_df_no_1.shape[1])], 
              index=X_df_no_1.columns)
a
b
c
d
 
代码 4. 多重共线性  |  
Bk7_Ch03_02.ipynb 
 


--- Page 26 ---

Page 26  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
3.10 条件概率视角看多元线性回归 
《统计至简》第12 章介绍过，多元线性回归本质上就是条件概率中的条件期望值。 
如果随机变量向量χ 和γ 服从多维高斯分布： 
 
,
N























χ
χχ
χγ
γ
γχ
γγ
μ
Σ
Σ
χ
γ
μ
Σ
Σ
 
(54) 
其中，χ 为随机变量Xi构成的列向量，γ 为随机变量Yj构成的列向量： 
 
1
1
2
2
,   
D
M
X
Y
X
Y
X
Y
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
χ
γ
 
(55) 
 
χ 
γ 
χ 
γ 
χ 
γ 
Σγχ
Σχγ
Σχχ
Σγγ
µχ
µγ
 
图 26. 均值向量、协方差矩阵形状，图片来自鸢尾花书《统计至简》第12 章 
 
如图 27 所示，给定χ = x 的条件下γ 的条件期望为： 
 
(
)
(
)
1
E
−
=
=
=
=
−
+
γχ
χχ
χ
γ
γ χ x
γ χ
x
μ
Σ Σ
x
μ
μ  
(56) 
 
Σγχ
@
(Σχχ) 1
@
(x   µχ)
+
µγ
=
µγ|χ = x
 
图 27. 给定χ = x 的条件下γ 的期望值的矩阵运算，图片来自鸢尾花书《统计至简》第12 章 
 
对于本例，我们对 (56) 进行转置得到： 
 
( )
(
)
(
)(
)
1
E
E
y

−
=
+
−
XX
Xy
x
b
y
x
X
Σ
Σ
 
(57) 


![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p026_i01.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p026_i02.png)

![图](.././Book7_Images/Book7_Ch03_多元线性回归/Book7_Ch03_多元线性回归_p026_i03.png)

--- Page 27 ---

Page 27  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
[y, X] 对应的协方差矩阵如图 28 所示。图 29 为对ΣXX求逆。 
 
SP500
SP500
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
X
X
y
y
ΣXX
ΣXy
ΣyX
Σyy
 
图 28. [y, X] 协方差矩阵 
ΣXX
(ΣXX) 1
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
 
图 29. 分块协方差矩阵求逆 
 
如图 30 所示，截距系数之外的多元线性回归系数向量为： 
 
(
)
1
1~D
−
=
XX
Xy
b
Σ
Σ
 
(58) 


--- Page 28 ---

Page 28  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
如图 31 所示，b0为： 
 
( )
(
)
0
1~
E
E
D
b =
−
y
X b
 
(59) 
其中，E(X) 为行向量。 
 
(ΣXX) 1
@
ΣXy
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
SP500
=
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
b1~D
 
图 30. 求线性回归参数，除截距以外 
 
=
b0
E(y)
 
E(X)
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
@
TSLA
WMT
MCD
USB
YUM
NFLX
JPM
PFE
F
GM
COST
JNJ
b1~D
 
图 31. 求截距系数 
 
Bk7_Ch03_03.ipynb 完成本节运算。 
 


--- Page 29 ---

Page 29  |  Chapter 3 多元线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
OLS 线性回归是一种在机器学习中常用的算法，它可以通过最小化残差平方和来建立线性模型，从
而用于预测和分析因变量与自变量之间的关系。OLS 线性回归适用于数据分析、预测模型、异常检测、
特征工程等多种机器学习任务。 
通过使用OLS 线性回归，可以得出自变量对因变量的影响程度、探索自变量之间的关系、预测因变
量的取值，以及识别异常值等。OLS 线性回归是一种简单但可靠的机器学习算法，为数据分析和预测建
模提供了强大的工具和方法。 
鸢尾花书从不同视角介绍过OLS 线性回归。《数学要素》从代数、几何、优化角度讲过线性回归，
《矩阵力量》从线性代数、正交投影、矩阵分解视角分析线性回归。《统计至简》又增加了条件概率、
MLE 这两个视角。鸢尾花书有关OLS 线性回归的讲解至此告一段落，本书后续将介绍回归中的正则
化、贝叶斯回归、非线性回归等话题。 
 

