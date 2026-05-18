# Book7_Ch04_非线性回归


--- Page 1 ---

Page 1  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
4 
Moving Beyond Linearity 
非线性回归 
寻找因变量和自变量之间关系的非线性模型 
 
 
科学不去尝试辩解，甚至几乎从来不解读；科学主要工作就是数学建模。模型是一种数学构造；基于少
量语言说明，每个数学构造描述观察到的现象。数学模型合理之处是它具有一定的普适性；此外，数学
模型一般具有优美的形式——也就是不管它能解释多少现象，它必须相当简洁。 
The sciences do not try to explain, they hardly even try to interpret, they mainly make models. By a model is 
meant a mathematical construct which, with the addition of certain verbal interpretations, describes observed 
phenomena. The justification of such a mathematical construct is solely and precisely that it is expected to 
work. 
—— 约翰·冯·诺伊曼 (John von Neumann)  |  美国籍数学家  |  1903 ~ 1957 
 
 
◄ 
matplotlib.pyplot.contour() 绘制等高线线图 
◄ 
matplotlib.pyplot.contourf() 绘制填充等高线图 
◄ 
matplotlib.pyplot.getp() 获绘图对象的属性 
◄ 
matplotlib.pyplot.plot_wireframe() 绘制线框图 
◄ 
matplotlib.pyplot.scatter() 绘制散点图 
◄ 
matplotlib.pyplot.setp() 设置绘图对象的一个或者多个属性 
◄ 
numpy.random.normal() 产生服从高斯分布的随机数 
◄ 
numpy.random.rand() 产生服从均匀分布的随机数 
◄ 
numpy.random.randn() 产生服从标准正态分布的随机数 
◄ 
scipy.special.expit()  
◄ 
seaborn.jointplot() 绘制联合分布/散点图和边际分布 
◄ 
seaborn.kdeplot() 绘制概率密度估计曲线 
◄ 
seaborn.scatterplot() 绘制散点图 
◄ 
sklearn.linear_model.LinearRegression() 最小二乘法回归 
◄ 
sklearn.linear_model.LogisticRegression() 逻辑回归函数，也可以用来分类 
◄ 
sklearn.pipeline.Pipeline() 将许多算法模型串联起来形成一个典型的机器学习问题工作流 
◄ 
sklearn.preprocessing.FunctionTransformer() 根据函数对象或者自定义函数处理样本数据 
◄ 
sklearn.preprocessing.PolynomialFeatures() 建模过程中构造多项式特征 
 


--- Page 2 ---

Page 2  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
非线性回归
线性对数模型
多项式回归
线性-对数
逻辑回归
对数-线性
模型
概率视角
逻辑函数
分类
一元
二元
 
 
 
 


--- Page 3 ---

Page 3  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
4.1 线性回归 
本书前文介绍过线性回归，白话说，线性回归使用直线、平面或超平面来预测。多元线性回归的数
学表达式如下： 
 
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
可以发现x1, x２,…, xD这几个变量的次数都是一次，这也就是“线性”一词的来由。图 1 所示为最小二
乘法多元线性回归数据关系。 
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
 
图 1. 最小二乘法多元线性回归数据关系 
 
此外，特征还可以进行线性组合得到一系列新特征： 
 
(
)
1,
1
2,
2
,
1
2
,
,
,
k
k
k
D k
D
k
D
v
v
v

=
+
+
+
=
z
x
x
x
x x
x
 
(2) 
即 
 
(
)
(
)


1
1
1,1
1,
2,1
2,
1
2
,1
,
p
p
p
p
D
D
D p
v
v
v
v
v
v






=
=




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




Z
z
z
X
X
x
x
x
 
(3) 
然后可以用最小二乘求解回归系数： 
 
(
)
1
T
T
ˆ
−
=
y
Z Z Z
Z y  
(4) 
图 2 所示为线性组合的数据关系，得到的模型可以通过 (3) 反推得到基于x1, x２,…, xD这几个变量的
线性模型。本书后续介绍的基于主成分分析的回归方法采用的就是这一思路。 


![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p003_i01.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p003_i02.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p003_i03.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p003_i04.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p003_i05.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p003_i06.png)

--- Page 4 ---

Page 4  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
ε = y   ŷ
x1
x2
x3
xD
...
...
xj
z1 = ϕ1(x1, x2, ..., xD)
...
z2 = ϕ2(x1, x2, ..., xD)
zp = ϕp(x1, x2, ..., xD)
ŷ = b1z1 + b2z2 + ... + bpzp
y
 
图 2. 特征线性组合 
 
线性回归虽然简单，但是并非万能。图 3 给出的三组数据都不适合用线性回归来描述。本章就介绍
如何采用几种非线性回归方法来解决线性回归不能解决的问题。 
 
 
图 3. 线性回归失效的三个例子 
 
4.2 线性对数模型 
本书前文介绍过数据转换，一些回归问题可以对输入或输出进行数据转换，甚至对两者同时进行数
据转换，之后再来构造线性模型。本节介绍几个例子。 
观察图 4 (a)，容易发现样本数据呈现出“指数”形状，而且输出值y 大于0；容易想到对输出值y 取对
数，得到图 4 (b)。而图 4 (b) 展现出明显的线性回归特征，便于进行线性回归建模。 
利用以上思路便可以得到所谓对数-线性模型： 
 
0
1
ln y
b
b x

=
+
+
 
(5) 


--- Page 5 ---

Page 5  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 5 所示为通过拟合得到的对数-线性模型。 
500
0
1000
1500
2000
2500
3000
3500
y
101
102
103
ln(y)
1
2
3
4
5
6
x
1
2
3
4
5
6
x
(a)
(b)
 
图 4. 类似“指数”形状的样本数据 
500
0
1000
1500
2000
2500
3000
3500
y
101
102
103
ln(y)
1
2
3
4
5
6
x
1
2
3
4
5
6
x
Fitted
Data
Fitted
Data
 
图 5. 对数-线性模型 
 
反过来，当数据呈现类似“对数”形状时 (见图 6 (a))，可以对输入x 取对数，得到图 6 (b)。观察图 6 
(b)，可以发现数据展现出一定的线性关系。这样我们就可以使用线性-对数模型： 
 
0
1 ln
y
b
b
x

=
+
+
 
(6) 
图 7 所示为得到的线性-对数模型。 
 


--- Page 6 ---

Page 6  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
1
2
3
4
5
6
x
1
2
3
4
5
6
y
1
2
3
4
5
6
y
100
2×100
4×100
6×100
ln(x)
(a)
(b)
 
图 6. 类似“对数”形状的样本数据 
1
2
3
4
5
6
x
1
2
3
4
5
6
y
1
2
3
4
5
6
y
100
2×100
4×100
6×100
ln(x)
Fitted
Data
Fitted
Data
 
图 7. 线性-对数模型 
 
此外，我们可以理解同时对输入和输出数据取对数，然后再构造线性回归模型；这种模型叫做双对
数模型： 
 
0
1
ln
ln
y
b
b
x

=
+
+
 
(7) 
需要注意的是，进行对数变换的前提是，所有的观测值都必须大于0。当观测值中存在0 或者小于
0 的数值，可以对所有的观测值加 −min(x) + 1，然后再进行对数变换。 
 
 
Bk7_Ch04_01.ipynb 绘制本节图像，请大家自行学习。 
 


--- Page 7 ---

Page 7  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
4.3 非线性回归 
非线性回归是一种回归分析方法，建立自变量与因变量之间的非线性关系模型，用于预测连续变量
的值。非线性回归需要应对线性回归无法解决的复杂问题。 
有些情况下，简单的将数据做对数处理是不够的，需要对数据做进一步处理。模型如下所示： 
 
( )
y
f x

=
+
 
(8) 
f(x) 可以是任意函数，比如多项式函数，逻辑函数，甚至是分段函数。 
(8) 中 f(x) 可以是多项式，得到多项式回归 (polynomial regression)。比如，一元三次多项式回归： 
 
2
3
0
1
2
3
y
b
b x
b x
b x
=
+
+
+
 
(9) 
图 8 所示为一元三次多项式回归模型数据关系。 
 
ε = y   ŷ
ŷ = b0 + b1x + b2x2 + b3x3
y
x
b0
f2(x) = x2
f3(x) = x3
f1(x) = x
 
图 8. 一元三次多项式回归 
 
图 9 所示为利用一元三次多项式回归模型来拟合样本数据。下一节，我们将仔细讲解多项式回归。 
 


--- Page 8 ---

Page 8  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
x
y
Data
Fitted
 
图 9. 一元三次多项式回归模型 
 
逻辑回归 (logistic regression) 也是一种重要的非线性回归模型。一元逻辑回归模型如下： 
 
0
1
linear model
1
1
exp
y
b
b x
=






+
−
+









 
(10) 
图 10 所示为拟合数据得到的逻辑回归模型。图 11 所示为逻辑回归模型数据关系，逻辑回归模型可以
看做是线性模型通过逻辑函数转换得到。 
 
x
y
 
图 10. 逻辑回归模型 
 


![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p008_i01.png)

--- Page 9 ---

Page 9  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
ε = y   ŷ
ŷ 
y
1
s = b0 + b1x 
x
b1
b0 
x
f(b0 + b1x)
 
图 11. 逻辑回归数据关系 
 
逻辑回归虽然是个回归模型，但是常被用作分类模型，用于二分类。 
下一章将讲解逻辑回归。 
此外，我们还可以用分段函数来拟合数据。如图 12 所示，两段线性函数用来拟合样本数据，效果也
是不错的。 
 
x
y
Data
Fitted
 
图 12. 分段函数模型 
 
非参数回归 (non-parametric regression) 也是一种非常重要的非线性拟合方法。本章前面介绍的回归
模型都有自身的“参数”，但是非参数回归模型并不假设回归函数的具体形式。参数回归分析时假定变量
之间某种关系，然后估计参数；而非参数回归，则让数据本身说话。 
比如，图 13 所示为采用最邻近回归 (k-nearest neighbor regression)。最邻近可以用来分类，也可以用
来构造回归模型。本书后续将介绍最近邻模型。 
 


--- Page 10 ---

Page 10  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
x
y
 
图 13. 最邻近回归 
 
4.4 多项式回归 
多项式回归是回归分析的一种形式，多项式回归是指回归函数的自变量的指数大于1。在多项式回
归中，一元回归模型最佳拟合线不是直线，而是一条拟合了数据点的多项式曲线。 
图 14 所示为第一到五次一元函数的形状。 
 
x
x2
x3
x4
x5
 
图 14. 一次到五次一元函数 
 
自变量 x 和因变量 y 之间的关系被建模为关于x 的m 次多项式： 
 
2
0
1
2
ˆ
m
m
y
b
b x
b x
b x
=
+
+
+
+
 
(11) 
其中，m 为多项式函数最高次项系数。 
图 15 所示为一元多项式回归数据关系。 
《矩阵力量》第9 章介绍过采用矩阵运算得到多项式回归系数，请大家回顾。 
 


![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p010_i01.png)

--- Page 11 ---

Page 11  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
ε = y  ŷ
ŷ = b0 + b1z1 + b2z2 + ... + bmzm
y
x
z1 = f1(x) = x
z2 = f2(x) = x2
z3 = f3(x) = x3
...
zm = fm(x) = xm
b0
 
图 15. 一元多项式回归数据关系 
 
从数据角度来看，如图 16 所示，原本单一特征数据，利用简单数学运算，我们便获得多特征数
据。 
x4
x3
x2
x
1
x
1
x8
x7
x6
x5
x4
x3
x2
x
1
x
y
Degree = 8
Degree = 4
Degree = 1
n × (8 + 1)
n × (4 + 1)
n × (1 + 1)
 
图 16. 多项式回归特征数据形状 


![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p011_i01.png)

--- Page 12 ---

Page 12  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
从函数图像角度来讲，如图 17 所示，多项式回归模型好比若干曲线叠加的结果。 
x
x2
x3
x4
x5
1
b3
b2
b1
b0 
b4
b5
 
图 17. 一元五次函数可以看做是6 个图像叠加的结果 
 
图 18 所示为采用一次到四次一元多项式回归模型拟合样本数据。多项式回归的最大优点就是可以通
过增加自变量的高次项对数据进行逼近。 
 
Data
Fitted
y
x
Degree 1
y
x
Degree 2
y
x
Degree 3
y
x
Degree 4
 
图 18. 一元多项式回归，一次到四次 
 
但是，对于多项式回归，次数越高，越容易产生过度拟合 (overfitting) 问题。过拟合发生的原因
是，使用过于复杂的模型，导致模型过于精确地描述训练数据。 
如图 19 所示，采用过高次数的多项式回归模型，模型过于复杂，过度捕捉训练数据中的细节信息，
甚至是噪音，从而失去了泛化能力 (generalization capability, generalization)。使用
该模型预测其他样本数据时，会无法良好地预测未来观察结果。 
 


--- Page 13 ---

Page 13  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Data
Fitted
y
x
Degree 12
y
x
Degree 13
y
x
Degree 14
y
x
Degree 15
 
图 19. 一元多项式回归过度拟合，12 次到15 次 
 
此外，多项式回归可以有多个特征，而特征和特征之间可以形成较为复杂的多项式关系。比如，下
式给出的是二元二次多项式回归： 
 
(
)
2
2
1
2
0
1
1
2
2
3
1
2
4
1
5
2
,
f x x
b
b x
b x
b x x
b x
b x
=
+
+
+
+
+
 
(12) 
(12) 相当于以一定比例组合图 20 所示的六个平面。提高多项式项次数，可以获得更加复杂的曲线或
曲面，这样可以描述更加复杂的数据关系。因此不论因变量与其它自变量的关系如何，一般都可以尝试
用多项式回归来进行分析。 
图 21 所示为 (12) 所示的数据关系。 
 
 
图 20. 六个二元平面/曲面 
 


--- Page 14 ---

Page 14  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
ε = y  ŷ
ŷ = b0 + b1z1 + b2z2 + b3z3 + b4z4 + b5z5
y
x1
x2
z1 = x1
z2 = x2
z3 = x1x2
z4 = (x1)2
z5 = (x2)2
b0
 
图 21. 二元二次多项式回归数据关系 
 
Bk7_Ch04_02.ipynb 绘制本节图像。图 22 所示为我们在《编程不难》用Streamlit 搭建的App，用来展示
展示次数对多项式回归影响。 
 
 
图 22. 展示次数对多项式回归影响的App，Streamlit 搭建  |  
Streamlit_Bk7_Ch04_06.py 
 
 


![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p014_i01.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p014_i02.png)

--- Page 15 ---

Page 15  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
4.5 逻辑回归 
图 23 给出一组数据的散点图，取值为1 的数据点被标记为蓝色，取值为0 的数据点被标记为红色。
图 24 给出三种可以描述红蓝散点数据的函数。线性函数显然不适合这一问题。阶跃函数虽然可以捕捉函
数从0 到1 的跳变，但是函数本身不光滑。 
逻辑函数似乎能够胜任描述红蓝散点数据的任务。线性函数的因变量一般为连读数据；而逻辑函数
的因变量为离散数值，即分类数据。 
 
1
0
 
图 23. 红蓝数据的散点图 
 
 
图 24. 试图描述红蓝数据的函数 
 
逻辑函数 
回顾《数学要素》12 章讲过的逻辑函数。 
最简单的逻辑函数： 
 
( )
1
1
1
x
x
x
e
f x
e
e
−
=
=
+
+
 
(13) 
更一般的一元逻辑函数： 
 
( )
(
)
(
)
0
1
1
1
exp
f x
b
b x
= +
−
+
 
(14) 


--- Page 16 ---

Page 16  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 25 所示为b1影响一元逻辑函数图像的陡峭程度。图中，b0 = 0。可以发现函数呈现S 形，取值范
围在 [0, 1] 之间；函数在左右两端无限接近0 或1。函数的这一性质，方便从概率角度解释，这是下一
节要介绍的内容。 
 
b1 = 1
b1 = 2
b1 = 3
b1 = 4
b1 = 5
-3
-2
-1
0
1
2
3
0
0.2
0.4
0.6
0.8
1.0
-3
-2
-1
0
1
2
3
0
0.2
0.4
0.6
0.8
1.0
b1 =  1
b1 =  2
b1 =  3
b1 =  4
b1 =  5
 
图 25. b1影响一元逻辑函数图像的陡峭程度 
 
找到f(x) = 1/2 位置： 
 
( )
(
)
(
)
0
1
1
1
2
1 exp
f x
b
b x
=
=
+
−
+
 
(15) 
整理得到 f(x) = 1/2 对应的x 值： 
 
0
1
b
x
b
= −
 
(16) 
也就是当b1确定时，b0决定逻辑函数位置。注意，图 26 中，b1 = 0。 
 
0.0
0.2
0.4
0.6
0.8
1.0
 3
 2
 1
0
1
2
3
b0 =  2
b0 =  1
b0 = 0
b0 = 1
b0 = 2
 
图 26. b0决定逻辑函数位置，b1 = 0 
 
图 27 所示为根据数据的分布，选取不同的逻辑函数参数。 
 


--- Page 17 ---

Page 17  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
图 27. 根据数据的分布，选取不同的逻辑函数参数 
 
 
Bk7_Ch04_03.ipynb 绘制逻辑函数图像，请大家自行学习。 
 
多元 
对于多元情况，逻辑函数的一般式如下： 
 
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
1
2
2
1
,
,...,
1 exp
D
D
D
f x x
x
b
b x
b x
b x
= +
−
+
+
+
 
(17) 
利用矩阵运算表达多元逻辑函数： 
 
( )
(
)
T
1
1
exp
f
= +
−
x
b x  
(18) 
其中 
 




T
1
2
T
0
1
2
1
D
D
x
x
x
b
b
b
b
=
=
x
b
 
(19) 
令 
 
( )
T
0
1
1
2
2
D
D
s
b
b x
b x
b x
=
=
+
+
+
x
b x
 
(20) 
(18) 可以记做： 
 
( )
(
)
1
1
exp
f s
s
= +
−
 
(21) 
(20) 相当于是线性回归，经过如 (21) 逻辑函数映射，得到逻辑回归。图 28 所示为逻辑回归和线性回
归之间关系。图 28 这幅图已经让我们看到神经网络 (neural network) 的一点影子，逻辑函数f(s) 类似激活
函数 (activation function)。 
特别地，对于二元逻辑函数： 
 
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
1
2
2
1
,
1 exp
f x x
b
b x
b x
= +
−
+
+
 
(22) 
 


![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p017_i01.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p017_i02.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p017_i03.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p017_i04.png)

--- Page 18 ---

Page 18  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
ε = y  ŷ
ŷ = f(bTx)
y
1
x1
x2
xD
...
s = bTx 
x3
xD 1
bD 1
bD
b3
b2
b1
b0 
s
f(s)
 
图 28. 逻辑回归和线性回归之间关系 
 
概率视角 
形似 (14) 是逻辑分布的CDF 曲线，对应的表达式： 
 
(
)
(
)
1
1
1
,
tanh
2
2
2
1
exp
x
F x
s
s
x
s



−


=
=
+


−
−




+




 
(23) 
其中，µ 为位置参数，s 为形状参数。注意，对于逻辑分布，s > 0。 
逻辑回归可以用来解决二分类，标签为0 或1；这是因为逻辑回归可以用来估计事件发生的可能
性。 
标签为1 对应的概率为： 
 
(
)
(
)
(
)
0
1
1
Pr
1
1 exp
b
b x
y
x
−
=
+
= +
 
(24) 
标签为0 对应的概率为： 
 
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
0
1
0
1
exp
Pr
0
1
Pr
1
1
exp
b
b x
b
b x
y
x
y
x
−
+
= −
=
+
+
=
=
−
 
(25) 
图 29 所示为标签为1 和为0 的概率关系。 
 


![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p018_i01.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p018_i02.png)

![图](.././Book7_Images/Book7_Ch04_非线性回归/Book7_Ch04_非线性回归_p018_i03.png)

--- Page 19 ---

Page 19  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
y = 0
y = 1
1.0
0.8
0.6
0.4
0.2
0.0
Probability
x
 
图 29. 标签为1 和为0 的概率关系 
 
显然，对于二分类问题，对于任意一点x，标签为1 的概率和标签为0 的概率相加为1： 
 
(
)
(
)
P
0
P
1
1
y
x
y
x
=
+
=
=  
(26) 
白话说，某一点要么标签为1，要么标签为0，如图 30 所示。 
 
0
0.2
0.4
0.6
0.8
1
Probability
x
 
图 30. 逻辑回归模型用于二分类问题 
 
定义优势率 (odds ratio, OR) 如下， 
 
(
)
(
)
(
)
(
)
0
1
Pr
1
1
OR
odds ratio
exp
Pr
0
b
b x
y
x
y
x
=
−
=
+
=
=
=
 
(27) 
分界OR = 1，两者概率相同： 
 
(
)
(
)
0
1
1
1
exp
b
b x
−
+
=  
(28) 
整理得到： 
 
0
1
0
b
b x
+
=
 
(29) 
即 


--- Page 20 ---

Page 20  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
0
1
b
x
b
= −
 
(30) 
本章后文介绍如何用sklearn 中逻辑回归函数解决三分类问题。 
 
4.6 逻辑函数完成分类问题 
单特征 
本节介绍用sklearn.linear_model.LogisticRegression() 逻辑回归模型，根据鸢尾花花萼长度这一单一
特征数据进行分类。 
图 31 所示为鸢尾花花萼长度数据和真实三分类y 之间关系。 
 
Setosa, y = 0
Versicolor, y = 1
Virginica, y = 2
Real y
2
1
0
Sepal length, x1
4
5
6
7
8
Setosa, y = 0
Versicolor, y = 1
Virginica, y = 2
 
图 31. 鸢尾花花萼长度和真实分类之间关系 
 
图 32 所示为鸢尾花花萼长度数据分类概率密度估计。这幅图实际上已经能够透露出比较合适的分
类区间。 
 


--- Page 21 ---

Page 21  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0.3
0.2
0.1
0.0
Probability density
Sepal length, x1
4
5
6
7
8
Setosa, y = 0
Versicolor, y = 1
Virginica, y = 2
 
图 32. 鸢尾花花萼长度数据分类概率密度估计 
 
sklearn.linear_model.LogisticRegression() 模型结果可以输出各个分类的概率，得到的图像如图 33 所
示。比较三个类别的概率，可以进行分类预测。 
 
Sepal length, x1
4
5
6
7
8
Probability
1.0
0.8
0.6
0.4
0.2
0.0
Setosa, y = 0
Versicolor, y = 1
Virginica, y = 2
 
图 33. 逻辑回归估算得到的分类概率 
 
图 34 所示为鸢尾花分类预测结果。 
 


--- Page 22 ---

Page 22  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Sepal length, x1
4
5
6
7
8
Setosa, ŷ = 0
Predicted ŷ
Virginica, ŷ = 2
Versicolor, ŷ = 1
Setosa, y = 0
Versicolor, y = 1
Virginica, y = 2
2
1
0
 
图 34. 鸢尾花花萼长度和预测分类之间关系 
 
Bk7_Ch04_04.ipynb 绘制本节图像，下面聊聊其中关键语句。 
a 用sklearn.linear_model.LogisticRegression()创建逻辑回归分类模型实例。 
b 用训练数据 X 和目标数据 y 对 LogisticRegression 模型进行训练。 
c 用训练好的模型 clf 对测试数据进行预测，得到预测标签 y_hat。 
d 使用 predict_proba() 方法获取测试数据的类别概率，即预测为各个类别的概率。 
e 和f 提取训练好模型的参数。 
 
from sklearn.linear_model import LogisticRegression
clf = LogisticRegression()
clf.fit(X, y)
X_test = np.linspace(X.min()*0.9,
                     X.max()*1.1,
                     num = 100)
                     
X_test = X_test[:, np.newaxis]
y_hat = clf.predict(X_test)
y_prob = clf.predict_proba(X_test)
b1 = clf.coef_
b0 = clf.intercept_
a
b
c
d
e
f
 
代码 1. 用逻辑回归模型完成分类  |  
Bk7_Ch04_04.ipynb 
 
双特征分类 
本节介绍用sklearn.linear_model.LogisticRegression() 逻辑回归模型，根据鸢尾花花萼长度和花萼宽
度这两个特征数据进行分类。 


--- Page 23 ---

Page 23  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 35 所示为鸢尾花花萼长度和花萼宽度两个特征数据散点图和分类边际分布概率密度估计曲线。 
 
Setosa, y = 0
Versicolor, y = 1
Virginica, y = 2
4
5
6
7
8
Sepal length, x1 (cm)
4
3
2
Sepal width, x2 (cm)
5
 
图 35. 鸢尾花双特征数据和分类边际分布 
 
图 36 ~ 图 38 三幅图分别给出鸢尾花双特征分类概率预测曲面。比较三个曲面高度可以得到分类决策
边界。在分类问题中，决策边界 (decision boundary) 指的是将不同类别样本分开的平面或曲面。 
Sepal length, x1
Sepal width, x2
1.0
0.5
0.0
 
图 36. 鸢尾花双特征分类预测，ŷ = 0 
 


--- Page 24 ---

Page 24  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Sepal length, x1
Sepal width, x2
1.0
0.5
0.0
 
图 37. 鸢尾花双特征分类预测，ŷ = 1 
Sepal length, x1
Sepal width, x2
1.0
0.5
0.0
 
图 38. 鸢尾花双特征分类预测，ŷ = 2 
4
3
2
Sepal width, x2 (cm)
Setosa, C1
Versicolor, C2
Virginica, C3 
4
5
6
7
8
Sepal length, x1 (cm)
 
图 39. 利用逻辑回归得到的分类决策边界 


--- Page 25 ---

Page 25  |  Chapter 4 非线性回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
Bk7_Ch04_05.ipynb 绘制本节图像，请大家自行分析这段代码。 
 
 
非线性回归是一种用于建模非线性关系的统计方法。在非线性回归中，因变量和自变量之间的关系
不是线性的，而是可以通过非线性函数来描述。 
需要非线性回归的原因是许多自然现象和实际问题都不是线性的，例如，随着时间的推移，人口增
长率和经济增长率并不是线性的，这就需要非线性回归模型。 
常见的非线性回归方法包括多项式回归、指数回归、对数回归、幂函数回归、逻辑回归、等等。每
种方法都有其优缺点，例如多项式回归可以拟合大部分的非线性关系，但容易出现过拟合。 
逻辑回归将自变量和因变量之间的关系建模为一种逻辑函数，如sigmoid 函数。从概率视角来看，
逻辑回归可以将输出解释为给定输入的条件下，观察到给定类别的概率。它将自变量映射到一个概率
值，该值介于0 和1 之间，并使用这个概率来预测分类结果。 
 
 
欢迎读者阅读An Introduction to Statistical Learning: With Applications in R 一书第七章，这章专门介
绍非线性回归内容。图书开源，下载地址如下。 
https://www.statlearning.com/ 
 

