# Book7_Ch17_主成分分析与回归


--- Page 1 ---

Page 1  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
17 
PCA and Regressions 
主成分分析与回归 
正交回归、主元回归、偏最小二乘回归 
 
 
数学展现出秩序、对称和有限——这些都是美的极致形态。 
The mathematical sciences particularly exhibit order, symmetry, and limitations; and these are the greatest 
forms of the beautiful. 
—— 亚里士多德 (Aristotle)  |  古希腊哲学家  |  384 ~ 322 BC 
 
 
◄ 
numpy.linalg.eig() 特征值分解 
◄ 
numpy.linalg.svd() 奇异值分解 
◄ 
numpy.mean() 计算均值 
◄ 
numpy.std() 计算均方差 
◄ 
numpy.var() 计算方差 
◄ 
pandas_datareader.get_data_yahoo() 下载股价数据 
◄ 
scipy.odr 正交回归 
◄ 
scipy.odr.Model() 构造正交回归模型 
◄ 
scipy.odr.ODR() 设置正交回归数据、模型和初始自 
◄ 
scipy.odr.RealData() 加载正交回归数据 
◄ 
seaborn.heatmap() 绘制数据热图 
◄ 
seaborn.jointplot() 绘制联合分布和边际分布 
◄ 
seaborn.kdeplot() 绘制KDE 核概率密度估计曲线 
◄ 
seaborn.lineplot() 绘制线图 
◄ 
seaborn.relplot() 绘制散点图和曲线图 
◄ 
sklearn.decomposition.PCA() 主成分分析函数 
◄ 
statsmodels.api.add_constant() 线性回归增加一列常数1 
◄ 
statsmodels.api.OLS 最小二乘法线性回归 
 


--- Page 2 ---

Page 2  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
主成分分析与回归
正交回归
偏最小二乘回归
主元回归
 
 


--- Page 3 ---

Page 3  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
17.1 正交回归 
本章将介绍三种与主成分分析有着千丝万缕联系的回归方法——正交回归、主元回归、偏最小二乘
回归。让我们首先聊聊正交回归 (orthogonal regression)。 
正交回归，也叫做正交距离回归 (Orthogonal Distance Regression, ODR)，又叫全线性回归 (total 
linear regression)。正交回归通过将自变量通过主成分分析转换成互相正交的新变量，来消除自变量之间
的多重共线性问题，从而提高回归分析的准确性和稳定性。 
具体来说，正交回归通过以下步骤实现： 
1) 对自变量进行主成分分析，得到主成分变量，使它们互相正交。 
2) 对因变量和主成分变量进行回归分析，得到每个主成分变量的回归系数。 
3) 根据主成分变量的回归系数和主成分分析的结果，计算出每个自变量的回归系数和截距项。 
正交回归的优点之一是消除自变量之间的多重共线性，提高回归分析的准确性和稳定性。正交回归
可以在保证预测准确性的前提下，降低自变量的维度，提高回归模型的可解释性。 
正交回归的缺点是计算复杂度较高，需要进行主成分分析和回归分析等多个步骤。此外，由于正交
回归是基于主成分分析的，因此它可能会失去一些原始自变量的信息，因此需要在可接受的误差范围内
进行权衡。 
举个例子，平面上，最小二乘法线性回归OLS 仅考虑纵坐标方向上误差，如图 1 (a) 所示；而正交回
归TLS 同时考虑横纵两个方向误差，如图 1 (b) 所示。 
 
(a)
(b)
 
图 1. 对比OLS 和TLS 线性回归 
 
从主成分分析角度，正交回归特点是输入数据X 和输出数据y 都参与主成分分析。按照特征值从大
到小顺序排列特征向量 [v1, v2, ..., vD, vD+1]，用其中前D 个向量 [v1, v2, ..., vD] 构造一个全新超平面H。利
用vD+1垂直于超平面H 便可以求解出回归系数。 


--- Page 4 ---

Page 4  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
下面用两特征X = [x1, x2] 数据作例子，聊一下主成分回归的思想。如图 2 所示，x1和x2为输入数
据，y 为输出数据；通过主成分分析，x1、x2和y 正交化之后得到v1、v2和v3 (根据特征值从大到小排
列)；v1、v2和v3两两正交。第一主成分v1和第二主成分v2构造平面H。v3垂直于平面H，通过这层关系
求解出正交回归系数。  
 
v1
v2
v3
H
H
y
x1
x2
Orthogonalize
Plane spanned by column 
vectors of x1 and x2
Output
Second principal component
First principal component
Plane spanned by column 
vectors of v1 and v2
 
图 2. 通过主成分分析构造正交空间 
 
前文介绍的线性回归采用算法叫做普通最小二乘法 (Ordinary Least squares, OLS)；而正交回归采用
的算法叫做完全最小二乘法 (Total Least Squares, TLS)。 
如图 3 所示，最小二乘回归，将y 投影到x1和x2构造的平面上。而对于正交回归，将y 投影到H，
得到ŷ。而残差，ε = y – ŷ，平行于v3。再次强调，平面H 是由第一主成分v1和第二主成分v2构造。 
此外，建议读者完成本章学习之后，回过头来再比较图 3 和图 4。这样，相信大家会更清楚OLS 和
TLS 之间的区别。 
 


--- Page 5 ---

Page 5  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
ε = y   ŷ 
y
x1
x2
Center of data
Plane spanned by column 
vectors of x1 and x2
 
图 3. 最小二乘回归，将y 投影到x1和x2构造的平面上 
 
y
v1
v2
H
v3
H
Plane spanned by column 
vectors of v1 and v2
ŷ 
 
图 4. 正交回归，将输出数据y 投影到H 
 
下一节首先用一元正交回归给大家建立正交回归的直观印象，本章后续将逐步扩展到二元回归和多
元回归。 
 
17.2 一元正交回归 
设定一元正交回归解析式如下： 
 
0
1
y
b
b x
=
+
 
(1) 
其中，b0为截距项，b1为斜率。 
如图 5 所示，x-y 平面上任意一点 (x(i), y(i)) 和正交回归直线距离可以利用下式获得： 


--- Page 6 ---

Page 6  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
( )
( )
(
)
0
1
2
1
1
i
i
i
y
b
b x
d
b
−
+
=
+
 
(2) 
当i = 1 ~ n 时，di构成列向量为d： 
 
(
)
0
1
2
1
1
b
b
b
−
+
=
+
y
x
d
 
(3) 
 
di
(x(i), y(i))
 
图 5. 正交投影几何关系 
 
构造如下优化问题，b0和b1为优化变量，优化目标为最小化欧氏距离平方和： 
 
(
)
2
T
0
1
0, 1
argmin
,
b
b
f b b
=
=
d
d d
 
 
(4) 
将 (3) 代入 f(b0, b1) 得到： 
 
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
0
1
0
1
0
1
2
1
,
1
b
b
b
b
f b b
b
−
+
−
+
=
+
y
x
y
x
 
(5) 
为了方便计算，也引入全1 向量1，它和x 形状一样为n 行1 列向量；f(b0, b1) 展开整理为下式： 
 
(
)
2
T
2
T
T
T
T
0
0
1
1
0
1
0
1
2
1
2
2
2
,
1
nb
b b
b
b
b
f b b
b
+
+
−
−
+
=
+
x 1
x x
y 1
x y
y y
 
 
(6) 
f(b0, b1) 对b0偏导为0，构造如下等式： 
 
(
)
T
T
0
1
0
1
2
0
1
,
2
2
2
0
1
f b b
nb
b
b
b

+
−
=

=
+
x 1
y 1
 
(7) 
f(b0, b1) 对b1偏导为0，构造如下等式： 


--- Page 7 ---

Page 7  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
2
T
2
T
T
T
T
T
T
T
0
0
1
1
0
1
1
0
1
1
0
2
2
2
1
1
1
2
2
2
2
,
2
2
2
0
1
1
nb
b b
b
b
b
b
f b b
b
b
b
b
b

+
+
−
−
+
+
−
=
−
=
+
+

x 1
x x
y 1
x y
y y
x x
x 1
x y
 (8) 
观察 (7)，容易用b1表达b0： 
 
( )
( )
T
T
1
0
1
E
E
b
b
b
n
−
=
=
−
y 1
x 1
y
x  
(9) 
其中， 
 
( )
( )
( )
( )
T
1
T
1
E
E
n
i
i
n
i
i
x
n
n
y
n
n
=
=



=



=
=

=



x 1
x
y 1
y
 
(10) 
将 (9) 给出b0解析式代入 (8) 获得仅含有b1的一元二次方程： 
 
2
1
1
1
0
b
kb
+
−=
 
(11) 
其中， 
 
( )
( )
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
2
2
T
T
T
2
2
2
var
var
co
,
v
x
y
xy
x
y
n
n
k
n
n
n
n
n
n
n



−
−
+
=
−




−
−
−







−

=
−
−
=
=
x x
x 1x 1
y y
y 1y 1
x y
x 1y 1
x x
x 1x 1
y y
y 1y 1
x y
x 1y 1
x
y
x y
T
T
T
 
(12) 
上式，不区分求解方差协方差时，1/(n – 1)和1/n 之间差别。 
求解 (11) 一元二次方程，得到b1解如下： 
 
2
1
4
2
k
k
b
−
+
=
 
(13) 
将 (12) 给出的k，代入 (13)，整理得到b1解： 
 
(
)
(
)
(
)
2
2
2
2
1
2
2
4
2
y
x
x
y
xy
x
y
xy
x
y
b







−
=
−
+
 
(14) 
发现b1两个解即主成分分析 (principal component analysis, PCA) 主元方向。 
构造 [x, y] 数据矩阵，它的协方差矩阵 Σ 可以记做： 
 
2
2
x
xy
x
y
xy
x
y
y






= 



Σ
 
(15) 
对Σ 进行特征值分解，得到两个特征向量： 


--- Page 8 ---

Page 8  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
2
2
1
2
4
2
1
4
2
1
y
x
x
y
xy
x
y
xy
x
y
y
x
x
y
xy
x
y
xy
x
y














+
+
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


−
+


= 






−
−

−
−
v
v
 
(16) 
Σ 两个特征值，从大到小排列： 
 
(
)
(
)
2
2
1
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
2
2
2
2
2
x
x
x
y
x
y
x
y
x
y
x
y
y
y
y
x














+
−
=
+
+ 







+
−
=
−
+ 





 
(17) 
特征值较大的特征向量为正交回归直线切线向量；特征值较小特征向量对应直线法线向量，这样求
得b1斜率。有了上述思路，便可以用PCA 分解来获得正交回归系数，这是下一节要讲解的内容。 
Bk7_Ch17_01.ipynb 首先介绍如何利用scipy.odr 可以求解得到正交回归系数。构造线性函数
linear_func(b, x)，利用scipy.odr.Model(linear_func) 创建线性模型；然后，采用scipy.odr.RealData() 加载
数据，再用scipy.odr.ODR() 整合数据、模型和初始值，输出为odr。odr.run() 求解回归问题。然后，用
pprint()打印结果。 
Beta: [0.00157414 1.43773257] 
Beta Std Error: [0.00112548 0.05617699] 
Beta Covariance: [[ 1.21904872e-02 -2.43641786e-02] 
 [-2.43641786e-02  3.03712371e+01]] 
Residual Variance: 0.00010390932459480641 
Inverse Condition #: 0.22899877744275976 
Reason(s) for Halting: 
Sum of squares convergence 
 
一元正交回归的解析式为： 
 
1.4377
0.00157
y
x
=
+
 
(18) 
下一节将介绍如下采用主成分分析来求解一元正交回归系数，并比较正交回归和最小二乘法线性回
归。 
 
17.3 几何角度看正交回归 
图 6 所示为正交回归和PCA 分解关系，发现主元回归直线通过数据中心 (E(x), E(y))，回归直线方向
和主元方向v1平行，垂直于次元v2方向。即，次元方向v2和直线法向量n 平行。 
 


--- Page 9 ---

Page 9  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
v2 // n
Second principal component
First principal component
(E(x), E(y))
v2 
v1
n
 
图 6. 正交回归和PCA 分解关系 
 
对于 (1) 所示一元一次函数，构造二元F(x, y) 函数如下： 
 
(
)
0
1
,
F
y
b
b x
x y
+
=
−
 
(19) 
F(x, y) 法向量，即平面上形如 (1) 直线法向量n 可以通过下式求解： 
 
T
1
,
1
b
F
F
x
y






=
=




−






n
 
(20) 
如前文所示，n 方向即PCA 分解第二主元方向，即次元方向。 
为了方便计算，假设数据已经经过中心化处理，即已经完成如下运算： 
 
( )
( )
,
E
E
=
−
=
−
x
x
x
y
y
y
    
 
(21) 
由于x 和y 已经是中心化向量，协方差矩阵可以通过下式运算得到： 
 





T
T
T
T
T
T
T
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
x
x x
x y
Σ
x
y
x
y
x
y
y
y x
y y
 
(22) 
为了方便计算，本节计算协方差矩阵不考虑系数 1/(n – 1)。 
由于n 为Σ 次元方向： 
 
T
T
2
2
T
T




=

=




x x
x y
Σn
n
n
n
y x
y y
   
   
 
(23) 
将 (20) 代入 (23)，整理得到如下两个等式： 
 
T
T
T
T
1
2
1
1
1
2
T
T
T
T
1
2
1
1
b
b
b
b
b



−
=







=







−
−
−
= −








x x
x y
x x
x y
y x
y y
y x
y y
   
   
 
(24) 


--- Page 10 ---

Page 10  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
联立 (24) 两个等式，用λ2表示b1： 
 
(
)
1
T
T
1_ TLS
2
b

−
=
−
x x
x y  
(25) 
下式为本书前文获得的一元线性回归OLS 中b1解： 
 
(
)
1
T
T
1_ OLS
b
−
= x x
x y  
(26) 
对比OLS 和TLS；当 (25) 中λ2为0 时，两种回归方法得到斜率完全一致。λ2 = 0 时，y 和x 完全线
性相关。 
数据中心化前后，回归直线梯度向量不变；中心化之前的回归直线通过 (E(x), E(y)) 一点，即： 
 
( )
( )
0
1
E
E
b
b
=
+
y
x  
(27) 
获得回归式截距项b0表达式： 
 
( )
( )
0
1
E
E
b
b
=
−
y
x  
(28) 
图 7 所示为一元正交回归数据之间关系。发现自变量x 列向量和因变量y 列向量数据都参与PCA 分
解得到正交化向量v1和v2，然后用特征值中较大值对应特征向量v1作为一元正交回归直线切线向量。更
为简单计算方法是，用特征值较小值对应特征向量v2作为一元正交回归直线法向量。 
 
y
x
v1
v2
ŷ = b1x
Line spanned by column 
vector of v1
Centralize
Orthogonalize
Derive
v2   ŷ 
 
图 7. 一元正交回归TLS 数据关系 
 
图 8 所示为最小二乘法OLS 一元线性回归系数，对应的一元OLS 解析式为： 
 
1.1225
0.0018
y
x
=
+
 
(29) 
图 9 比较OLS 和TLS 结果。 
 


--- Page 11 ---

Page 11  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
                            OLS Regression Results                            
==============================================================================
Dep. Variable:                   AAPL   R-squared:                       0.687
Model:                            OLS   Adj. R-squared:                  0.686
Method:                 Least Squares   F-statistic:                     549.7
Date:                Thu, 07 Oct 2021   Prob (F-statistic):           4.55e-65
Time:                        07:08:46   Log-Likelihood:                 678.03
No. Observations:                 252   AIC:                            -1352.
Df Residuals:                     250   BIC:                            -1345.
Df Model:                           1                                         
Covariance Type:            nonrobust                                         
==============================================================================
                 coef    std err          t      P>|t|      [0.025      0.975]
------------------------------------------------------------------------------
const          0.0018      0.001      1.759      0.080      -0.000       0.004
SP500          1.1225      0.048     23.446      0.000       1.028       1.217
==============================================================================
Omnibus:                       52.424   Durbin-Watson:                   1.864
Prob(Omnibus):                  0.000   Jarque-Bera (JB):              210.804
Skew:                           0.777   Prob(JB):                     1.68e-46
Kurtosis:                       7.203   Cond. No.                         46.1
==============================================================================
 
图 8. 最小二乘法OLS 一元线性回归结果 
 
0.10
0.00
0.10
S&P 500 daily return, market
0.10
0.00
0.10
AAPL daily return
OLS
TLS
 
图 9. 比较OLS 和TLS 结果 
 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p011_i01.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p011_i02.png)

--- Page 12 ---

Page 12  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
Bk7_Ch17_01.ipynb 绘制本节图像。 
 
17.4 二元正交回归 
这一节用主成分分析讨论二元正交回归。 
首先也是对数据进行中心化处理： 
 
(
)
(
)
( )
1
1
1
2
2
2 ,
E
E
,
E
=
−
=
−
=
−
x
x
x
x
x
x
y
y
y
    
    
 
 
 
(30) 
根据PCA 计算法则，首先求解协方差矩阵。由于x1、x2和y 已经为中心化矩阵，因此协方差矩阵Σ
通过下式计算获得。 
 





T
1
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
1
2
1
T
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
T
T
T
T
1
2
=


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






Σ
x
x
y
x
x
y
x
x x
x x
x y
x
x
x
y
x x
x x
x
y
y
y x
y x
y y
 
(31) 
为了方便计算，本节也计算不考虑系数 1/(n – 1)。 
正交回归解析式表达： 
 
0
1 1
2
2
b
b x
y
b x
+
+
=
 
(32) 
构造二元F(x1, x2, y) 函数如下： 
 
(
)
1
2
0
1 1
2
2
,
,
F
y
y
x x
b
b x
b x
+
=
+
−
 
(33) 
F(x1, x2, y) 法向量即平面 f(x1, x2) 法向量n 通过下式求解： 
 


T
T
1
2
1
2
,
,
1
F
F
F
b
b
x
x
y





=
=
−







n
 
(34) 
n 平行于Σ 矩阵PCA 分解特征值最小特征向量，即： 
 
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
3
3
3
2
1
2
2
2
3
T
T
T
1
2






=

=






x x
x x
x y
Σv
v
x x
x x
x
y n
n
y x
y x
y y
   
   
 
(35) 
整理得到： 
 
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
1
1
1
2
1
1
1
1
1
3
1
1
2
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
2
3
2
T
T
T
T
T
T
2
1
1
2
2
3
2
2
1
2
1
1
b
b
b
b
b
b
b
b









−
+
=






=







+
−
=






−
−






x x
x x
x y
x x
x x
x y
x x
x x
x
y
x x
x x
x
y
y x
y x
y y
   
   
 
(36) 
n 平行于Σ 矩阵PCA 分解特征值最小特征向量v3，构造如下等式并求解b1和b2： 


--- Page 13 ---

Page 13  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
1
1
1,3
2
3
2
2,3
3,3
1
1
b
b
v
b
k
b
k v
v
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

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
−
−






v    
   
 
(37) 
根据 (37) 最后一行，可以求得k 
 
3,3
1
k
v
−
=
  
(38) 
b1和b2构成的列向量为： 
 
1,3
1
2,3
2
3,3
1 v
b
v
b
v




−
=








 
(39) 
回归方程常数项通过下式获得： 
 
( )
(
)
(
)
1
0
1
2
2
E
E
E
b
b
b


=
−





y
x
x
 
(40) 
为了方便多元正交回归运算，令： 
 








1
2
1
2
=

=
x
x
X
x
x
y
X
y
   
   
 
(41) 
协方差矩阵Σ 为： 
 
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
X X
X y
Σ
y X
y y
 
(42) 
上式Σ 也不考虑系数 1/(n – 1)： 
 
T
T
3
3
3
3
T
T




=

=




X X
X y
Σv
v
n
n
y X
y y
   
   
 
(43) 
构造b = [b1, b2]T这样重新构造特征值和特征向量以及Σ 之间关系： 
 
1
2
1
1
b
b






=
= 



−




−


b
n
 
(44) 
将 (44) 代入 (43)，整理得到b： 
 
(
)
T
T
1
T
T
3
3
T
T
1
1


−





=

=
−





−
−






b
b
X X
X y
b
X X
I
X y
y X
y y
   
   
 
(45) 
下一节将使用 (45) 这一解析式计算正交回归解析式系数。 
图 10 回顾本章第一节介绍的二元正交回归坐标转换过程。 
数据 [x1, x2, y] 中心化后，用PCA 正交化获得正交系 [v1, v2, v3]。v1, v2和v3对应特征值由大到小。前
两个主元向量v1和v2相互垂直，构成了一个平面H，特征值最小主元v3垂直于该平面。n 为H 平面法向
量，n 和v3两者平行。 


--- Page 14 ---

Page 14  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 10 还比较了OLS 和TLS 回归结果。值得大家注意的是，如图 10 上半部分所示，对于最小二乘回
归OLS，ŷ 在x1和x2构造的平面上；而如图 10 下半部分，正交回归TLS 中，ŷ 在v1和v2构造平面H
上。 
 
y
y
x1
x2
x2
x1
v1
v2
v3
H
H
Plane spanned by column 
vectors of x1 and x2
Plane spanned by column 
vectors of v1 and v2
OLS
TLS
 
图 10. 几何角度解释二元正交回归坐标转换 
图 11 解释二元正交回归数据关系。如前文反复强调，输入数据和输出数据都参与主成分分析，也就
是正交化过程，因此特征向量既有“输入”成分，也有“输出”成分，呈现“你中有我，我中有你”。 
y
x1
x2
v1
v2
v3
ŷ = b1x1 + b2x2
Principal components
Last component
Plane spanned by column 
vectors of v1 and v2
Centralize
Orthogonalize
Derive
v3   ŷ 
 


--- Page 15 ---

Page 15  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 11. 二元正交回归数据关系 
 
利用本书前文介绍的scipy.odr，可以求解一个二元正交回归的结果如下。利用主成分分析，我们可
以获得相同正交回归的系数。 
Beta: [-0.00061177  0.40795725  0.44382723] 
Beta Std Error: [0.00057372 0.02454606 0.02864744] 
Beta Covariance: [[ 5.46486647e-03 -2.24817813e-02  1.00466594e-02] 
 [-2.24817813e-02  1.00032390e+01 -7.07446738e+00] 
 [ 1.00466594e-02 -7.07446738e+00  1.36253753e+01]] 
Residual Variance: 6.02314210079386e-05 
Inverse Condition #: 0.16900716799896934 
Reason(s) for Halting: 
Sum of squares convergence 
 
二元正交回归的平面解析式为： 
 
1
2
0.4079
0.4438
0.00061
y
x
x
=
+
−
 
(46) 
图 12 所示为最小二乘法OLS 二元线性回归结果，对应的平面解析式如下： 
 
1
2
0.3977
0.4096
0.006
y
x
x
=
+
−
 
(47) 
 
                           OLS Regression Results                            
==============================================================================
Dep. Variable:                  SP500   R-squared:                       0.830
Model:                            OLS   Adj. R-squared:                  0.829
Method:                 Least Squares   F-statistic:                     607.4
Date:                Thu, 07 Oct 2021   Prob (F-statistic):           1.69e-96
Time:                        07:31:57   Log-Likelihood:                 831.06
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
Prob(Omnibus):                  0.000   Jarque-Bera (JB):              157.710
Skew:                           0.492   Prob(JB):                     5.67e-35
Kurtosis:                       6.749   Cond. No.                         59.4
==============================================================================
 
图 12. 最小二乘法OLS 二元线性回归结果 
 
图 13 比较OLS 和TLS 二元回归结果。 
 


--- Page 16 ---

Page 16  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
OLS
TLS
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
 
图 13. 比较OLS 和TLS 二元回归结果 
 
 
Bk7_Ch17_02.ipynb 完成本节回归运算。 
 
17.5 多元正交回归 
下面，把上述思路推广到D 维度X 矩阵。首先中心化数据，获得如下两个中心化X, y 向量： 
 
( )
,
E
1
T
n D
n



=
−
=
−




X
I
ll
X
y
y
y
   
 
 
 
(48) 
为了表达方便，假设X 和y 已经为中心化数据；这样，构造回归方程式时，不必考虑常数项b0，即
回归方程中没有截距项： 
 
1
1
2
2
1
1
D
D
D
D
y
b x
b x
b
x
b x
−
−
=
+
+
+
+
 
(49) 
为了进行PCA 分解，首先计算 [X, y] 矩阵协方差矩阵。 
X 和y 均是中心化数据，不考虑系数 1/(n – 1)，协方差矩阵通过下式简单运算获得： 
 
(
) (
)





T
T
T
T
1
1
T
T
T
,
,
,
D
D
+ 
+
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
X X
X y
Σ
X y
X y
X y
y
y X
y y
 
(50) 
上述协方差矩阵行列宽度均为D + 1。对它进行特征值分解得到： 
 
1
−
=
Σ
VΛV
 
(51) 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p016_i01.png)

--- Page 17 ---

Page 17  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
其中， 
 


1
2
1
2
1
1
1
2
1
,
D
D
D
D
D
D








+
+
+








=












=
Λ
V
v
v
v
v
    
 
(52) 
特征值矩阵对角线特征值从左到右，由大到小。有了本章之前内容铺垫，相信读者已经清楚正交回
归的矩阵运算过程，具体如图 14 所示。 
 
n × (D + 1)
[X, y]
Σ 
 (D + 1) × (D + 1)
V
Eigenvalue descends 
b
k
Compute 
covariance matrix
Eigen 
decomposition
  
图 14. 多元正交回归矩阵运算过程 
 
V 中第1 到第D 个列向量 [v1, v2, ..., vD] 构造超平面H，而vD+1垂直于该超平面。 
构造F(x1, x2, ..., xD, y) 函数： 
 
(
)
1
2
1
1
2
2
1
1
,
,...,
,
D
D
D
D
D
F x x
x
y
b x
b x
b
x
b x
y
−
−
=
+
+
+
+
−
 
(53) 
F(x1, x2, ..., xD, y) 法向量即平面上f(x1, x2, ..., xD) 法向量n 通过下式求解： 
 


1
T
T
1
2
,....,
,
1
1
D
D
F
F
F
b
b
b
x
x
y







=
=
−
=




−







b
n
 
(54) 
这样重新构造特征值λD+1和特征向量vD+1以及Σ 之间关系。注意，n 平行vD+1。n 对应Σ 矩阵PCA
分解特征值最小特征向量，即： 
 
T
T
1
1
1
1
T
T
D
D
D
D


+
+
+
+


=

=




X X
X y
Σv
v
n
n
y X
y y
   
   
 
(55) 
求解获得多元正交回归系数列向量b 解： 
 
(
)
T
T
1
1
TLS
1
T
T
1
1
D
D


−
+
+





=

=
−





−
−






b
b
X X
X y
b
X X
I
X y
y X
y y
T
T
   
   
 
(56) 
对比多元线性最小二乘系数向量结果： 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p017_i01.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p017_i02.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p017_i03.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p017_i04.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p017_i05.png)

--- Page 18 ---

Page 18  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
OLS
−
=
b
X X
X y  
(57) 
发现当λD+1等于0 时，y 完全被X 列向量解释，即两个共线性。 
这里我们再次区分一下最小二乘法和正交回归。最小二乘法寻找因变量和自变量之间残差平方和最
小超平面；几何角度上讲，将因变量投影在自变量构成超平面H，使得残差向量垂直H。正交回归则通
过正交化自变量和因变量，构造一个新正交空间；这个新正交空间基底向量为分解得到主元向量，具体
如图 15 所示。 
 
D dimensional hyperplane 
spanned by column vectors 
of v1, ..., vD-1 and vD
vq 1
vD+1
y
H
vD
v2
v1
v3
ŷ
n // vD+1
vD-1
x1
xD-1
Orthogonalize
D dimensional hyperplane 
spanned by column vectors 
of x1, x2, ..., xD-1 and xD
x2
xD
xD-2
x3
...
y
 
图 15. 几何角度解释多元正交回归 
 
n 平行于数据 [X, y] PCA 分解特征值最小特征向量vD+1，构造如下等式并求解b1, ..., bD： 
 
1,
1
1
2,
1
2
1
,
1
1,
1
1
1
1
D
D
D
D D
D
D
D
v
b
v
b
k
k
v
b
v
+
+
+
+
+
+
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
=
=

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








−
−







−



b
b
v
   
   
 
(58) 
求解k 得到： 
 
1,
1
1
D
D
k
v +
+
−
=
 
(59) 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p018_i01.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p018_i02.png)

--- Page 19 ---

Page 19  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
求解b 得到： 
 
1,
1
1
2,
1
2
1,
1
,
1
1
D
D
D
D
D D
D
v
b
v
b
v
v
b
+
+
+
+
+








−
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




b
 
(60) 
b0通过下式求得。 
 
( )
(
)
(
)
(
)
1
2
0
1
2
E
E
E
E
D
D
b
b
b
b






=
−








y
x
x
x
 
(61) 
图 16 展示多元正交回归运算数据关系。看到数据 [X, y] 均参与到了正交化中；正交化结果为D + 1
个正交向量 [v1, v2, ..., vD, vD+1]。通过向量vD+1垂直v1, v2, ..., vD构成超平面，推导出多元正交回归解析
式。 
 
y
x1
x2
xD
...
v1
v2
v3
v4
vD+1
...
vD
ŷ = b1x1 + b2x2 + ... + bD-1xD-1 + bDxD
ŷ
Principal components
Last component
D dimensional hyperplane spanned by 
column vectors of v1, ..., vD-1 and vD
Centralize
Orthogonalize
x3
xD 1
Derive
vD+1   ŷ 
 
图 16. 多元正交回归运算数据关系 
 
图 17 所示直方图，比较多元TLS 回归和多元OLS 回归系数。 
 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p019_i01.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p019_i02.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p019_i03.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p019_i04.png)

--- Page 20 ---

Page 20  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
const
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
COST
OLS
TLS
0.25
0.20
0.15
0.10
0.05
0.00
Coefficients
 
图 17. 比较多元TLS 回归和多元OLS 回归系数 
 
 
Bk7_Ch17_03.ipynb 完成本节回归运算。 
17.6 主元回归 
本节讲解主元回归 (Principal Components Regression, PCR)。 
主元回归类似本章前文介绍的正交回归。多元正交回归中，自变量和因变量数据 [X, y] 利用正交
化，按照特征值从大到小排列特征向量，用 [v1, v2, ..., vD] 构造一个全新超平面，vD+1垂直于超平面关系
求解出正交化回归系数。 
而主元回归，因变量数据y 完全不参与正交化，即仅仅X 参与PCA 分解，获得特征值由大到小排
列D 个主元 V = (v1, v2, ..., vD)；这D 个主元方向 (v1, v2, ..., vD) 两两正交。 
选取其中k (k < D) 个特征值较大主元 (v1, v2, ..., vk)，构造超平面；最后一步，用最小二乘法将因变
量y 投影在超平面上。 
图 18 提供一个例子，X 有三个维度数据，X = [x1, x2, x3]。 
首先对X 列向量PCA 分解，获得正交化向量 [v1, v2, v3]。然后，选取作为v1和v2主元，构造一个平
面；用最小二乘法，将因变量y 投影在平面上，获得回归方程。 
再次请大家注意，主元回归因变量y 数据并不参与正交化；另外，主元回归选取前P (P < D) 个特征
值较大主元 VD×P (v1, v2, ..., vP)，构造一个超平面。 
 


--- Page 21 ---

Page 21  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
x1
x2
Orthogonalization 
of x1, x2, and x3
y
x3
v1
v2
v3
P
v1
v2
v3
Project y to principal 
components
ŷ
 
图 18. 主元回归原理 
 
原始数据 
图 19 所示为归一化股价数据，将其转化为日收益率，作为数据X 和y；其中S&P 500 日收益率为数
据y，其余股票日收益率作为数据X。图 20 所示为数据X 和y 的热图。 
 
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
 
图 19. 股价走势，归一化数据 


--- Page 22 ---

Page 22  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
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
0.2
0.1
0.0
 
图 20. 数据X 和y 的热图 
 
图 21 几个分图给出的是数据X 和y 的KDE 分布。 
 
0.1
0.0
0.1
0.0
0.1
0.0
0.1
0.0
40
20
0
Density
40
20
0
Density
40
20
0
Density
40
20
0
Density
S&P 500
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
 
图 21. 数据X 和y 的KDE 分布 
 
主成分分析 
对数据X 进行主成分分析，可以获得如表 1 所示的前四个主成分VD×p参数。可以利用热图和线图对
VD×p进行可视化，如图 22 所示。 
 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p022_i01.jpeg)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p022_i02.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p022_i03.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p022_i04.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p022_i05.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p022_i06.png)

--- Page 23 ---

Page 23  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
表 1. 前四个主成分 
 
PC1 
PC2 
PC3 
PC4 
TSLA 
-0.947 
-0.004 
0.256 
0.121 
WMT 
-0.073 
0.016 
-0.193 
0.066 
MCD 
-0.056 
0.076 
-0.111 
0.115 
USB 
-0.021 
0.503 
0.122 
-0.502 
YUM 
-0.044 
0.188 
-0.037 
0.057 
NFLX 
-0.281 
-0.133 
-0.776 
-0.448 
JPM 
-0.019 
0.442 
0.167 
-0.425 
PFE 
-0.045 
0.174 
0.187 
0.118 
F 
-0.004 
0.457 
-0.179 
0.178 
GM 
0.007 
0.491 
-0.360 
0.518 
COST 
-0.096 
-0.027 
-0.203 
0.114 
JNJ 
-0.042 
0.108 
0.021 
0.066 
 
PC1
PC2
PC3
PC4
PC1
PC2
PC3
PC4
PC1
PC3
PC2
PC4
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
1.0
0.5
0.0
    
    
0.4
0.0
    
    
v1
v2
v3
v4
VD × p
 
图 22. 前四个主成分可视化 
 
图 22 所示VD×p两两正交，具有如下性质： 
 
T
D p
D p
p p



=
V
V
I
 
(62) 
图 23 所示为 (62) 计算热图。 
 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p023_i01.jpeg)

--- Page 24 ---

Page 24  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
VD × p
VD × p
T
@
=
Ip × p
1
1
1
1
 
图 23. VD×p两两正交 
 
数据投影 
如图 24 所示，原始数据X 在p 维正交空间 (v1, v2, ..., vp) 投影得到数据Zn×p： 
 
n p
n D
D p



=
Z
X
V
 
(63) 
图 25 所示为Zn×p数据热图。 
Zn×p
n × p
=
@
Xn×D
VD×p
n × D
D × p
v1
vp
...
 
图 24. PCA 分解部分数据关系 
 


--- Page 25 ---

Page 25  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0.2
0.1
0.0
PC1
PC2
PC3
PC4
Zn×p
 
图 25. 前四个主成分数据 
 
图 26 所示为Zn×p每列主成分数据的分布情况。容易注意到，第一主成分数据解释最大方差。 
 
0.1
0.0
20
10
0
Density
0.1
PC1
PC2
PC3
PC4
 
图 26. 前四个主成分数据分布 
 
图 27 所示为Zn×p数据协方差矩阵热图。 
 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p025_i01.jpeg)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p025_i02.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p025_i03.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p025_i04.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p025_i05.png)

--- Page 26 ---

Page 26  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0.0028
PC2
PC3
PC4
0.0017
0.00067
0.00038
PC1
PC2
PC3
PC4
PC1
0.0025
0.0020
0.0015
0.0010
0.0005
0.0000
 
图 27. 前四个主元的协方差矩阵 
前四个主成分对应的奇异值分别为： 
 
1
2
3
4
0.5915,   
0.4624,   
0.2911,    
0.2179
s
s
s
s
=
=
=
=
 
(64) 
所对应的特征值： 
 
2
2
1
1
2
2
2
2
2
2
3
3
2
2
4
4
0.5915
0.0028
1
126
0.4624
0.0017
1
126
0.2911
0.00067
1
126
0.2179
0.00038
1
126
s
n
s
n
s
n
s
n




=
=
=
−
=
=
=
−
=
=
=
−
=
=
=
−
 
(65) 
这四个特征值对应图 27 热图对角线元素。如图 28 所示陡坡图，前四个主元解释了84.87%方差。 
 
0.8
0.6
0.4
0.2
0.0
1.0
Variance explained (%)
0.0020
0.0015
0.0010
0.0005
0.0000
0.0025
Variance
Principal component
1
2
3
4
 
图 28. 陡坡图 
 
转化矩阵Zn×P仅包含X 部分信息，两者信息之间差距通过下式计算获得，如图 29： 
 
(
)
T
n D
n P
D P
n D




=
+
X
Z
V
E
 
(66) 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p026_i01.jpeg)

--- Page 27 ---

Page 27  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
X
E
=
ˆX
 
图 29. Zn×P还原数据和X 信息差距 
 
最小二乘法 
主元回归最后一步，用最小二乘法把因变量y 投影在数据Zn×P构造空间中： 
 
,1
1
,2
2
,
ˆ
...
Z
Z
Z P
P
b
b
b
=
+
+
+
y
z
z
z  
(67) 
写成矩阵运算： 
 


,1
,2
1
2
,
ˆ
Z
Z
P
n P
Z
Z P
b
b
b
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
y
z
z
z
Z
b  
(68) 
图 30 所示为上述运算过程。 
 
y
=
×
Zn×P
bZ
n × P
P × 1
+
n × 1
n × 1
ε
 
图 30. 最小二乘法回归获得 y = Zn×PbZ + ε 
 
根据本书前文讲解内容最小二乘法解，获得bZ： 
 
(
)
(
) (
)
(
) (
)
1
T
T
1
T
T
Z
n P
n P
n P
n D
D P
n D
D P
n D
D P
−



−






=
=
b
Z
Z
Z
y
X
V
X
V
X
V
y
 
(69) 
如图 30 所示，y、拟合数据ˆy 和数据Zn×P关系如下： 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p027_i01.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p027_i02.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p027_i03.png)

--- Page 28 ---

Page 28  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
ˆ
ˆ
n P
Z
n P
Z


=
+


=

=
−

y
Z
b
ε
y
Z
b
ε
y
y
 
(70) 
图 31 所示为最小二乘法线性回归结果。 
系数向量bZ结果如下： 
 


T
0.1039
0.1182
0.0941
0.0418
Z
−
−
−
=
b
 
(71) 
 
                            OLS Regression Results                            
==============================================================================
Dep. Variable:                  SP500   R-squared:                       0.552
Model:                            OLS   Adj. R-squared:                  0.537
Method:                 Least Squares   F-statistic:                     37.60
Date:                      XXXXXXXXXX   Prob (F-statistic):           1.82e-20
Time:                      XXXXXXXXXX   Log-Likelihood:                 450.53
No. Observations:                 127   AIC:                            -891.1
Df Residuals:                     122   BIC:                            -876.8
Df Model:                           4                                         
Covariance Type:            nonrobust                                         
==============================================================================
                 coef    std err          t      P>|t|      [0.025      0.975]
------------------------------------------------------------------------------
const         -0.0003      0.001     -0.520      0.604      -0.002       0.001
PC1           -0.1039      0.012     -8.647      0.000      -0.128      -0.080
PC2            0.1182      0.015      7.689      0.000       0.088       0.149
PC3           -0.0941      0.024     -3.854      0.000      -0.142      -0.046
PC4           -0.0418      0.033     -1.283      0.202      -0.106       0.023
==============================================================================
Omnibus:                        9.631   Durbin-Watson:                   2.087
Prob(Omnibus):                  0.008   Jarque-Bera (JB):               21.795
Skew:                           0.092   Prob(JB):                     1.85e-05
Kurtosis:                       5.021   Cond. No.                         51.7
==============================================================================
 
图 31. 最小二乘法线性回归结果 
 
下面将系数向量bZ利用 (v1, v2, ..., vP) 转换为bX，具体过程图 32 所示： 
 
(
)
1
T
T
X
D P
Z
D P
n P
n P
n P
−





=
=
b
V
b
V
Z
Z
Z
y  
(72) 
 
v1
vP
bX
D × 1
P × 1
bZ
VD×P
D × P
=
×
...
 
图 32. bz和bx之间转换关系 
 


--- Page 29 ---

Page 29  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
系数bX可以通过下式计算得到： 
 


T
0.1039
0.1182
0.0941
0.0418
X
D P
Z
D P


−
−
−
=
=
b
V
b
V
 
(73) 
图 33 所示为系数bX直方图。 
 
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
0.8
0.6
0.4
0.2
0.0
1.0
bX coefficients 
 
图 33. 系数bX直方图 
 
这样获得y、拟合数据ˆy 和数据X 之间关系，如图 34 所示： 
 
ˆ
ˆ
X
X
=
+


=

=
−

y
Xb
ε
y
Xb
ε
y
y
 
(74) 
 
X
n × D
y
@
+
ε
bX
D × 1
n × 1
=
n × 1
 
图 34. y 和数据X 之间回归方程 
计算截距项系数b0： 
 
( )
(
)
(
)
(
)
0
1
2
E
E
E
E
D
X
b =
−



y
x
x
x
b  
(75) 
计算截距项系数b0： 
 
( )
(
)
(
)
(
)
0
1
2
0.00034057
E
E
E
E
D
X
b =
−



= −
y
x
x
x
b  
(76) 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p029_i01.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p029_i02.png)

--- Page 30 ---

Page 30  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
最后主元回归函数可以通过下式计算得到： 
 




1
2
0
1
1
2
2
0
1
2
0
1
2
1
2
0
1
2
0
1
2
ˆ
D
D
D
D
X
D
z
z
p
Z
p
zp
b
b
y
b
b x
b x
b x
b
x
x
x
b
x
x
x
b
b
b
b
z
z
z
b
z
z
z
b






=
+
+
+
+
=
+
=
+
















=
+
=
+











b
b
 
(77) 
图 35 展示主元回归计算过程数据关系。 
 
x1
x2
x3
xD
...
v1
v2
v3
vP
vD
...
...
vP+1
...
...
y
ŷ = b1x1 + b2x2 + ... + bD-1xD-1 + bDxD
ŷ
High variance 
principal components
ŷ = w1v1 + w2v2 + ... + vPvP
ε = y   ŷ
ŷ   ε 
Low variance  
components
P dimensional hyperplane spanned by 
column vectors of v1, ..., vP-1 and vP
Centralize
Orthogonalize
 
图 35. 主元回归数据关系 
 
改变主元数量 
对于主元回归，当改变参与最小二乘法线性回归的主元数量时，线性回归结果会有很大变化；本节
将重点介绍主元数量对主元回归的影响。 
图 36 所示为主元数量从4 增加到9 时，累计已释方差和百分比变化情况。图 37 和图 38 展示两个视角
观察参与主元回归主元数量对于系数的影响。 
 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p030_i01.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p030_i02.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p030_i03.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p030_i04.png)

--- Page 31 ---

Page 31  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
80
60
40
20
0
100
5
6
7
8
9
4
Variance explained (%)
Number of principal components
 
图 36. 主元数量对累计已释方差和百分比 
 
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
PC1~4
PC1~5
PC1~6
PC1~7
PC1~8
PC1~9
0.20
0.15
0.10
0.05
0.00
 
图 37. 参与主元回归主元数量对于系数的影响 
 


--- Page 32 ---

Page 32  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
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
PC1~4
PC1~5
PC1~6
PC1~7
PC1~8
PC1~9
0.20
0.15
0.10
0.05
0.00
 
图 38. 参与主元回归主元数量对于系数的影响，第二视角 
 
 
Bk7_Ch17_04.ipynb 完成主元回归运算图像。 
 
17.7 偏最小二乘回归 
本章最后介绍偏最小二乘回归 (partial least squares regression, PLS)。 
类似主元回归，偏最小二乘回归也是一种降维回归方法。PLS 在降低自变量维度的同时，建立自变
量和因变量之间的线性关系模型，因此常被用于处理高维数据分析和建立多元回归模型。 
不同于主元回归，偏最小二乘回归利用因变量数据y 和自变量数据X (形状为n × q) 之间相关性构造
一个全新空间。y 和X 投影到新空间来确定一个线性回归模型。另外一个不同点，偏最小二乘回归采用
迭代算法 (iterative algorithm)。 
偏最小二乘法处理多元因变量，为方便区分，一元因变量被定义为y (形状为n × 1)，多元因变量被
定义为Y (形状为n × p)。偏最小二乘回归迭代方法很多，本节介绍较为经典一元因变量对多元自变量迭
代算法。迭代算法主要由七步构成；其中，第二步到第七步为循环。 
 
第一步 
获得中心化自变量数据矩阵X(0) 和因变量数据向量 y(0)： 


--- Page 33 ---

Page 33  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
0
0
0
0
T
1
2
0
T
E
1
1
q
n
n




=
−
=





=



=
−
−




X
I
ll
X
x
x
x
y
y
y
I
ll
y
 
(78) 
偏最小二乘回归是迭代运算，上标 (0) 代表迭代代次。 
 
(X(0))T
q × n
×
y(0)
=
n × 1
w1
q × 1
 
图 39. 计算权重系数列向量w1 
 
第二步 
计算y(0) 和X(0) 列向量相关性，构建权重系数列向量w1： 
 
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
T
0
0
0
0
1
1
T
0
0
0
0
T
2
0
0
2
1
T
0
0
0
0
cov
,
cov
,
1
cov
,
q
q
n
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
x
y
x
y
x
y
x
y
w
X
y
x
y
x
y
 
(79) 
其中，列向量w1行数为q 行。 
图 39 所示获得权重系数列向量计算过程；过程也可看做是一个投影运算，即将 (X(0))T 投影到 y(0)。 
为方便计算，将列向量w1单位化： 
 
1,1
2,1
1
1
1
,1
q
w
w
w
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
w
w
w
 
(80) 
列向量w1每个元素大小代表着y(0) 和X(0) 列向量相关性。 
第三步，利用上一步获得权重系数列向量w1和X(0) 构造偏最小二乘回归主元向量，z1： 
 
( )
0
1
1,1
1
2,1
2
,1
1
q
q
w
w
w
=
+
+
+
=
z
x
x
x
X
w  
(81) 
图 40 所示为计算偏最小二乘回归主元列向量z1。这样理解，主元列向量z1为X(0) 列向量通过加权构
造；y(0) 和X(0) 某一列向量相关性越高，这一列获得权重越高，在主元列向量z1成分越高。同样，过程等
价于投影过程，即X(0)  投影到w1。 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p033_i01.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p033_i02.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p033_i03.png)

![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p033_i04.png)

--- Page 34 ---

Page 34  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
X(0)
×
z1
=
w1
q × 1
n × 1
n × q
 
图 40. 计算偏最小二程回归主元列向量z1 
 
将自变量数据矩阵X(0) 和因变量数据向量 y(0)投影到主元z1方向上。 
 
第四步 
把自变量数据矩阵X(0)投影到主元列向量z1上，获得系数向量v1。先以X(0)第一列解释投影过程。 
 
Line spanned by column vector of z1
z1
( )
0
1
1,1 1
ˆ
v
=
x
z
( )
0
1x
( )
( )
0
0
1
1ˆ
=
−
ε
x
x
 
图 41. X(0)第一列投影在主元列向量z1 
 
如图 41 所示，将X(0) 第一列投影到主元列向量z1，得到
( )
0
1ˆx
： 
 
( )
0
1
1,1
1
ˆ
v
=
x
z  
(82) 
残差ε 则垂直于主元列向量z1，计算获得系数v1,1： 
 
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
0
0
0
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
1,1
1
T
0
0
T
1
1
1
1
1,1
T
T
1
1
1
1
ˆ
0
v
v
⊥

=
−
=
−
=

=
=
ε
z
z ε
z
x
x
z
x
z
x
z
z x
z z
z z
   
   
   
 
(83) 
上式说明偏最小二乘法回归核心仍是 OLS。同样，把X(0) 第二列投影在主元列向量z1，计算得到系
数v2,1： 


--- Page 35 ---

Page 35  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
( )
( )
(
)
T
0
0
T
2
1
1
2
2,1
T
T
1
1
1
1
v
=
=
x
z
z x
z z
z z
 
(84) 
类似，获得X(0) 每列投影在主元列向量z1系数，这些系数一个列向量v1。下式计算列向量v1： 
 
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
( )
1,1
T
T
0
0
0
0
1
1
2,1
1
1
T
0
T
T
0
0
T
1
1
1
1
1
1
,1
q
v
v
v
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




X
z
X
X
w
Σ
w
v
z z
w Σ
w
w
X
X
w
 
(85) 
 
第五步 
根据最小二乘回归原理，利用列向量v1和z1估算，并到拟合矩阵
( )
0
ˆX
： 
 
( )
( )
0
0
T
T
1
1
1
1
ˆ
=
=
X
z v
X
w v  
(86) 
原始数据矩阵X 和拟合数据矩阵
( )
0
ˆX
之差便是残差矩阵E(0)： 
 
( )
( )
( )
( )
( )
( ) (
)
0
0
0
0
0
0
T
T
1
1
1
1
ˆ
=
−
=
−
=
−
E
X
X
X
X
w v
X
I
w v
 
(87) 
而残差矩阵E(0) 便是进入迭代过程第二步数据矩阵X(1)： 
 
( )
( )
( )
( )
( ) (
)
1
0
0
0
0
T
1
1
ˆ
=
=
−
=
−
X
E
X
X
X
I
w v
 
(88) 
数据矩阵X(1) 和原始数据X(0) 之间关系如图 42 所示。 
 
X(0)
=
z1
1 × q
n × 1
n × q
×
(v1)T
X(1)
+
n × q
Explained 
Residual
Original
 
图 42. 计算得到数据矩阵X(1) 
 
第六步 
把因变量数据列向量y(0) 投影于主元列向量z1上，获得系数b1。类似第四步，如图 43 所示，用最小
二乘法计算获得系数b1： 
 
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
0
0
0
T
T
T
1
1
1
1
1
1
T
0
0
T
1
1
1
T
T
1
1
1
1
ˆ
0
b
b
⊥

=
−
=
−
=

=
=
ε
z
z ε
z
y
y
z
y
z
y
z
z y
z z
z z
   
   
   
 
(89) 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p035_i01.png)

--- Page 36 ---

Page 36  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
Line spanned by column vector of z1
z1
( )
0
1
1
ˆ
b
=
y
z
( )
( )
0
0
ˆ
=
−
ε
y
y
( )
0
y
 
图 43. y(0) 向量投影在主元列向量z1 
 
第七步 
根据OLS 原理，利用列向量b1和z1估算因变量列向量y，并到拟合
( )
0
ˆy
： 
 
( )
( )
( )
(
)
T
0
0
T
1
1
0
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
ˆ
b
=
=
=
y
z z
z y z
y
z
z z
z z
 
(90) 
原始因变量列向量y(0) 和拟合列向量
( )
0
ˆy
之差便是残差向量ε(0)： 
 
( )
( )
( )
( )
( )
( )
0
T
0
1
0
0
0
1
1
T
1
1
ˆ
=
=
−
=
−z y z
ε
y
y
y
y
z z
 
(91) 
而残差向量 ε(0) 便是进入迭代循环第二步数据向量y(1)。如图 44 所示，
( )
0
ˆy
解释部分y(0)。 
 
y(0)
=
n × 1
+
n × 1
n × 1
y(1)
z1
y(0)
=
n × 1
+
n × 1
n × 1
y(1)
Original
Explained 
Residual
b1z1
b1
×
 
图 44. 估算y(0) 
 
重复迭代 
将数据矩阵X(1) 和数据向量y(1) 带入如上迭代运算第二步到第七步。 
重复第二步得到权重系数列向量w2： 


--- Page 37 ---

Page 37  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
( )
T
1
1
2
T
1
1
=
X
y
w
X
y
 
(92) 
重复第三步，利用权重系数列向量w2和X(1) 构造偏最小二乘回归第二主元向量，z2： 
 
( )
1
2
2
=
z
X w  
(93) 
重复第四步，把自变量数据残差矩阵X(1) 投影于第二主元列向量z2上，获得系数向量v2： 
 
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
( )
1,2
T
T
1
1
1
1
2
2
2,2
2
2
T
1
T
T
1
1
T
2
2
2
2
2
2
,2
q
v
v
v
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




X
z
X
X w
Σ w
v
z z
w Σ w
w
X
X w
 
(94) 
重复第五步，用列向量v2和z2估算，并到拟合矩阵
( )
1
ˆX
： 
 
( )
( )
1
1
T
T
2
2
2
2
ˆ
=
=
X
z v
X w v  
(95) 
X(1) 和拟合数据矩阵
( )
1
ˆX
之差便是残差矩阵E(1)，E(1)便是再次进入迭代过程第二步数据矩阵X(2)： 
 
( )
( )
( )
( )
( ) (
)
2
1
1
1
1
T
2
2
ˆ
=
=
−
=
−
X
E
X
X
X
I
w v
 
(96) 
 
X(1)
=
z2
1 × q
n × 1
n × q
×
(v2)T
X(2)
+
n × q
Explained 
Residual
 
图 45. 计算得到数据矩阵X(2) 
 
X(0)
=
[z1, z2]
2 × q
n × 2
n × q
×
[v1, v2]T
X(2)
+
n × q
Explained 
Residual
Original
 
图 46. 前两个主元z1和z1还原数据矩阵X(0) 
 


![图](.././Book7_Images/Book7_Ch17_主成分分析与回归/Book7_Ch17_主成分分析与回归_p037_i01.png)

--- Page 38 ---

Page 38  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 42 和图 45 相结合获得图 46，这即前两个主元z1和z1还原数据矩阵X(0)。随着主元数量不断增
多，偏最小二乘回归更精确地还原原始数据X(0)；即说，对数据X(0)方差解释力度越强。 
重复第六步，把因变量数据列向量y(1) 投影在主元列向量z2上，获得系数b2： 
 
( )
( )
(
)
T
1
1
T
2
2
2
T
T
2
2
2
2
b =
=
y
z
z y
z z
z z
 
(97) 
重复第七步，利用b2和z2得到拟合列向量
( )
1
ˆy
： 
 
( )
1
2
2
ˆ
b
=
y
z  
(98) 
列向量y(1) 和拟合数据列向量
( )
1
ˆy
之差便是残差向量ε(1)： 
 
( )
( )
( )
( )
( )
0
2
1
1
1
2
2
ˆ
b
=
=
−
=
−
ε
y
y
y
y
z  
(99) 
而残差向量 ε(1) 也是进入下一次迭代过程第二步数据向量y(2)。 
 
y(1)
=
n × 1
+
n × 1
n × 1
y(2)
z2
y(1)
=
n × 1
+
n × 1
n × 1
y(2)
Original
Explained 
Residual
b2z2
b2
×
 
图 47. 估算y(1) 
 
图 48 结合图 44 和图 47，这幅图中前两个主元z1和z1还原部分数据列向量y(0)。同理，随着主元数
量不断增多，偏最小二乘回归更精确地还原原始因变量列向量y(0)；即，对y(0)方差解释力度越强。截止
目前，迭代循环已经完成两次。 
 
y(0)
=
n × 1
+
n × 2
n × 1
y(2)
Original
Explained 
Residual
[b1, b2]T
×
[z1, z2]
2 × 1
 
图 48. 前两个主元z1和z1还原部分数据列向量y(0) 


--- Page 39 ---

Page 39  |  Chapter 17 主成分分析与回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
Scikit-learn 中PLS 回归的函数为sklearn.cross_decomposition.PLSRegression()，请大家自行学习。 
 
正交回归和最小二乘法回归都是回归分析中的方法，但它们之间有很大的区别。 
OLS 通过最小化实际观测值与预测值之间的误差平方和，来确定回归系数。这种方法非常直观且易
于理解，但存在一些缺点，例如当数据存在多重共线性时，OLS 的估计结果可能会变得不稳定，且估计
结果受到极端值的影响较大。 
与OLS 不同，正交回归是一种基于主成分分析的回归方法。它通过将自变量通过主成分分析转换成
互相正交的新变量，来消除自变量之间的多重共线性问题，从而提高回归分析的准确性和稳定性。 
因此，正交回归方法相对于OLS 方法更加鲁棒，适用于多重共线性较强的数据集，同时也能够在保
证预测准确性的前提下，降低自变量的维度，提高回归模型的可解释性。 
主元回归PCR 是一种基于主成分分析的回归方法，它在回归建模之前，先对自变量进行主成分分
析，将自变量降维成少量的主成分变量，然后再对这些主成分变量进行回归分析。 
PCR 的基本思想是将自变量通过主成分分析转换成少数互相正交的主成分变量，从而消除自变量之
间的多重共线性问题，提高回归分析的准确性和稳定性。在降维过程中，PCR 保留了自变量中最主要的
信息，因此相比于直接使用全部自变量的回归分析，PCR 可以显著提高回归模型的准确性和可解释性。 
偏最小二乘PLS 也是一种基于主成分分析和回归分析的统计建模方法，它是对PCR 的一种改进，
主要用于解决多重共线性和高维数据分析问题。 
与PCR 不同的是，PLS 在主成分分析的过程中，不仅仅考虑了自变量之间的方差，还考虑了自变量
和因变量之间的协方差，从而将主成分分析与回归分析相结合，得到了一组互相正交的主成分变量，每
个主成分变量都包含了自变量和因变量的信息，可以用于回归分析。 
 
下例展示如何使用偏最小二乘回归。这个例子还比较了本书最后一章要介绍的典型相关分析。请大
家自行阅读学习： 
https://scikit-learn.org/stable/auto_examples/cross_decomposition/plot_compare_cross_decomposition.html 
 

