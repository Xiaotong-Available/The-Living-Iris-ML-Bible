# Book7_Ch09_朴素贝叶斯分类


--- Page 1 ---

Page 1  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
9 
Naive Bayes Classifier 
朴素贝叶斯分类 
假设特征之间条件独立，最大化后验概率 
 
 
大家使用朴素贝叶斯分类器时，假设特征 (条件) 独立。之所以称之“朴素”，是因为那真是个
“天真”的假设。 
A learner that uses Bayes’ theorem and assumes the effects are independent given the cause is called a Naïve 
Bayes classifier. That’s because, well, that’s such a naïve assumption. 
—— 佩德罗·多明戈斯 (Pedro Domingos)  |  《终极算法》作者，华盛顿大学教授  |  1965 ~ 
 
 
◄ 
matplotlib.axes.Axes.contour() 绘制平面和空间等高线图 
◄ 
matplotlib.Axes3D.plot_wireframe() 绘制三维单色网格图 
◄ 
matplotlib.pyplot.bar() 绘制直方图 
◄ 
matplotlib.pyplot.contour() 绘制等高线线图 
◄ 
matplotlib.pyplot.contourf() 绘制填充等高线图 
◄ 
matplotlib.pyplot.scatter() 绘制散点图 
◄ 
numpy.array() 创建array 数据类型 
◄ 
numpy.c_() 按列叠加两个矩阵 
◄ 
numpy.linspace()产生连续均匀向量数值 
◄ 
numpy.meshgrid() 创建网格化数据 
◄ 
numpy.r_() 按行叠加两个矩阵 
◄ 
numpy.ravel() 将矩阵扁平化 
◄ 
seaborn.barplot() 绘制直方图  
◄ 
seaborn.displot() 绘制一元和二元条件边际分布 
◄ 
seaborn.jointplot() 同时绘制分类数据散点图、分布图和边际分布图 
◄ 
seaborn.scatterplot() 绘制散点图 
◄ 
sklearn.datasets.load_iris() 加载鸢尾花数据集 
◄ 
sklearn.naive_bayes.GaussianNB 高斯朴素贝叶斯分类算法函数 
 


--- Page 2 ---

Page 2  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
朴素贝叶斯分类
贝叶斯定理
算法特征
假设特征之间条件独立 
优化问题
最大化 似然 × 先验 
最大化后验概率MAP
概率
似然
证据因子
联合
后验，成员值
先验
概率密度估计
后验   似然 × 先验
比例
高斯分布
高斯核密度估计 
 
 


--- Page 3 ---

Page 3  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
9.1 重逢贝叶斯 
贝叶斯是我们的老朋友，《统计至简》薄频率派，厚贝叶斯派，这本书用了很大篇幅介绍了贝
叶斯定理 (Bayes' theorem) 和应用。《统计至简》第18、19 章介绍贝叶斯分类的理论基础，第20、21、
22 章介绍贝叶斯统计推断。 
本章，贝叶斯定理将专门用来解决数据分类问题。这种分类方法叫做朴素贝叶斯分类 (Naive Bayes 
classification)。简单来说，朴素贝叶斯分类是一种基于贝叶斯定理和特征条件独立假设的分类方法，其
原理是利用已知分类标记的训练数据，计算每个类别的条件概率分布，并根据贝叶斯定理计算未知样本
属于每个类别的后验概率，最终将样本分配给具有最高概率的类别。 
朴素贝叶斯分类优点包括算法简单、计算高效、在处理大规模数据时表现良好，适用于多分类问题
和高维数据；缺点是对特征的条件独立性要求较高，可能导致分类准确度下降，同时对于连续型变量的
处理也存在一定困难。 
 
分类原理 
朴素贝叶斯分类核心思想是比较后验概率大小。 
比如，对于二分类问题 (K = 2)，就是比较某点x 处，后验概率 (posterior) fY|χ(C1 | x) 和 fY|χ(C2 | x) 的
大小。 
后验概率fY|χ(C1 | x) 和 fY|χ(C2 | x) 本质上是条件概率 (conditional probability)。白话说，fY|χ(C1 | x) 代表
“给定x 被分类为C1的概率”，fY|χ(C1 | x) 代表“给定x 被分类为C2的概率”。 
如果fY|χ(C1 | x) > fY|χ(C2 | x)，x 被预测分类为C1；反之，fY|χ(C1 | x) < fY|χ(C2 | x)，x 就被预测分类为
C2。倘若fY|χ(C1 | x) = fY|χ(C2 | x)，该点便在决策边界 (decision boundary) 上。 
 
0
1
fY|χ(C1 | x) > fY|χ(C2 | x)
fY|χ(C1 | x) < fY|χ(C2 | x)
fY|χ(C1 | x) = fY|χ(C2 | x)
Posterior 
(membership)
Decision boundary
 
图 1. 二分类，比较后验概率大小，基于KDE 
 


--- Page 4 ---

Page 4  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
比较图 1 所示fY|χ(C1 | x) 和fY|χ(C2 | x) 两个曲面。大家肯定已经发现，fY|χ(C1 | x) 和fY|χ(C2 | x) 的取值
在 [0, 1] 之间。实际上，fY|χ(C1 | x) 和 fY|χ(C2 | x) 并不是概率密度，它们本身就是概率值。《统计至简》
一册几次强调过这一点。 
根据fY|χ(C1 | x) 和fY|χ(C2 | x) 两个曲面高度值，即概率值，我们可以确定决策边界 (图 1 中深蓝色实
线)。 
此外，对于二分类问题，fY|χ(C1 | x) 和fY|χ(C2 | x) 之和为1，下面简单证明一下。 
 
全概率定理、贝叶斯定理 
对于二分类问题，根据全概率定理 (law of total probability) 和贝叶斯定理 (Bayes' theorem)，fχ(x) 可
以通过下式计算得到： 
 
( )
(
)
(
)
(
)
( )
(
)
( )
,
1
,
2
1
2
,
,
Y
Y
Y
Y
f
f
C
f
C
f
C
f
f
C
f
=
+
=
+
χ
χ
χ
χ
χ
χ
χ
x
x
x
x
x
x
x
 
(1) 
fχ(x) 不为0 时，(1) 左右消去 fχ(x)，得到： 
 
(
)
(
)
1
2
1
Y
Y
f
C
f
C
=
+
χ
χ
x
x  
(2) 
白话解释，对于二分类问题，某点x 要么属于C1，要么属于C2。 
 
成员值：比较大小 
后验概率值fY|χ(C1 | x) 和fY|χ(C2 | x) 取值在 [0, 1] 之间，且满足 (2)；因此，后验概率也常被称作成员
值 (membership score)。 
  Class 1, C1         Class 2, C2
fY|χ(C1 | x) = 0.7 (70%)
fY|χ(C1 | x) = 0.5 (50%)
fY|χ(C1 | x) = 0.3 (30%)
(a)
(b)
(c)
 
图 2. 二分类成员值 
如图 2 (a) 所示，fY|χ(C1 | x) = 0.7 (70%)，也就是说x 属于C1的可能性为70%，即成员值为0.7。这种
情况，x 预测分类为C1。 
fY|χ(C1 | x) = 0.5 (50%) 时，对于二分类问题，x 应该位于决策边界上，相当于“骑墙派”，如图 2 (b) 所
示。 
若fY|χ(C1 | x) = 0.3 (30%)，x 属于C1成员值为0.3。显然，x 应该被预测分类为C2,，如图 2 (c) 所示。 
仅对于二分类问题，如果fY|χ(C1 | x) > 0.5，可以预测x 分类为C1。 
 


--- Page 5 ---

Page 5  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
联合概率：比较大小 
根据贝叶斯定理，对于二分类问题，证据因子fχ(x) 不为0 时，后验概率fY|χ(C1 | x) 和fY|χ(C2 | x) 为： 
 
(
)
(
)
( )
(
)
(
)
( )
Joint
,
1
1
Posterior
Evidence
Joint
,
2
2
Posterior
Evidence
,
,
Y
Y
Y
Y
f
C
f
C
f
f
C
f
C
f


=






=



χ
χ
χ
χ
χ
χ
x
x
x
x
x
x
 
(3) 
观察 (3)，发现分母上均为证据因子fχ(x)。这说明，后验概率fY|χ(C1 | x) 和fY|χ(C2 | x) 正比于联合概率 
(joint probability, joint) fY,χ(C1, x) 和fY,χ(C2, x)，即： 
 
(
)
(
)
(
)
(
)
1
,
1
Joint
Posterior
2
,
2
Joint
Posterior
,
,
Y
Y
Y
Y
f
C
f
C
f
C
f
C






χ
χ
χ
χ
x
x
x
x
 
(4) 
对于二分类问题，比较联合概率fY,χ(C1, x) 和fY,χ(C2, x) 大小，便可以预测分类！ 
图 3 给出的是某个二分类问题中，联合概率fY,χ(C1, x) 和fY,χ(C2, x) 两个曲面。通过比较fY,χ(C1, x) 和
fY,χ(C2, x) 两个曲面高度，我们可以得出和图 1 一样的分类结论。 
 
fY,χ(C1, x) > fY,χ(C2, x) 
fY,χ(C1, x) = fY,χ(C2, x) 
Decision boundary
fY,χ(C1, x) < fY,χ(C2, x)
fY,χ(C1, x)
fY,χ(C2, x) 
Joint 
probability 
 
图 3. 二分类，比较联合概率大小，基于KDE 
 
推广：从二分类到多分类 
根据前文分析，我们可以总结得到朴素贝叶斯分类优化问题——最大化后验概率： 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p005_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p005_i02.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p005_i03.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p005_i04.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p005_i05.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p005_i06.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p005_i07.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p005_i08.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p005_i09.png)

--- Page 6 ---

Page 6  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
(
)
ˆ
argmax
k
k
Y
C
y
f
C
=
χ
x  
(5) 
其中，k = 1,2,…K。 
证据因子fχ(x) 不为0 时，后验概率正比于联合概率，即： 
 
(
)
(
)
,
Joint
Posterior
,
k
Y
k
Yf
C
f
C

χ
χ
x
x
 
(6) 
因此，(5) 等价于： 
 
(
)
,
ˆ
argmax
,
k
Y
k
C
y
f
C
=
χ
x
 
(7) 
由于后验 ∝ 似然 × 先验，最大化后验概率等价于最大化“似然 × 先验”。 
至此，我们解决了朴素贝叶斯分类的“贝叶斯”部分，下一节讨论何谓“朴素”。 
阅读这一节感到吃力的话，请大家回顾《统计至简》第18、19 章内容。 
 
9.2 朴素贝叶斯的“朴素”之处 
朴素贝叶斯分类，何以谓之“朴素”？ 
本章副标题已经给出答案——假设特征之间条件独立 (conditional independence)！ 
独立指两个事件A、B 之间没有任何关联，即A 的发生与B 的发生互不影响，可以表示为Pr(A ∩ B) 
= Pr(A) × Pr(B)。条件独立指在已知某些条件下，两个事件A、B 之间没有任何关联，比如给定条件C
下，A 的发生与B 的发生互不影响，可以表示为Pr(A ∩ B | C) = Pr(A | C) × Pr(B | C)。 
 
特征独立 
对于x1和x2两特征情况，“特征独立”指的是： 
 
( )
(
)
( )
(
)
1,
2
1
2
1
1
2
2
,
X
X
X
X
f
f
x x
f
x
f
x
=
=
χ x
 
(8) 
fX1(x1) 和 fX2(x2) 为两个特征上的边际概率密度函数，如图 4 所示。 
推广到D 个特征情况，“特征独立”指的是： 
 
( )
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
2
2
1
...
D
j
D
X
X
X
D
X
j
j
f
f
x
f
x
f
x
f
x
=
=
=
χ x
 
(9) 
图 4 中等高线为“特征独立”条件下，证据因子 fχ(x) 概率密度分布。不知道大家看到这幅图时，是否
想到《矩阵力量》中讲过的向量张量积。 
fX1(x1) 和 fX2(x2) 描述X1和X2两特征的分布还比较准确。但是，假设特征独立，用 (8) 估算证据因子
概率密度fχ(x) 时，偏差很大。比较图 4 等高线和散点分布就可以看出来。 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p006_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p006_i02.png)

--- Page 7 ---

Page 7  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
4
5
6
7
8
2
3
4
Sepal length, x1 (cm)
Sepal width, x2 (cm)
fX2(x2)
fX1(x1)
 
图 4. “特征独立”条件下，证据因子 fχ(x) 概率密度，基于KDE 
 
特征条件独立 
对于两特征 (D = 2)、两分类 (K = 2) 情况，“特征条件独立”指的是： 
 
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
1
2
1
1
1
2
1
1,
2
1
2
Likelihood
Conditional independence
1
2
2
1
2
2
2
1,
2
1
2
Likelihood
Conditional independence
,
,
X
X
Y
X Y
X
Y
X
X
Y
X Y
X
Y
f
x x C
f
x C
f
x C
f
x x C
f
x C
f
x C

=

=


 
(10) 
推广到D 个特征情况，“特征条件独立”假设下，似然概率为： 
 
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
2
1
2
1
Likelihood
...
D
j
D
k
k
k
D
k
j
k
Y
X Y
X
Y
X
Y
X Y
j
f
C
f
x C
f
x C
f
x C
f
x C
=
=
=
χ
x
 
(11) 
请大家格外注意，A 和B 相互独立，无法推导得到A 和B 条件独立。而A 和B 条件独立，也无
法推导得到A 和B 相互独立。《统计至简》第3 章专门介绍过条件独立。 
 
特征条件独立 → 联合概率 
根据贝叶斯定理，联合概率为： 
 
(
)
(
)
(
)
,
Prior
Joint
Likelihood
,
Y
k
Y
k
k
Y
f
C
p
C
f
C
=
χ
χ
x
x
 
(12) 
注意，先验概率pY(Ck) 为概率质量函数 (probability mass function, PMF)。这是因为Y 是离散随机
变量，Y 的取值为分类标签C1、C2 … CK，并非连续。 
将 (11) 代入 (12)，可以得到“特征条件独立”条件下，联合概率为： 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p007_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p007_i02.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p007_i03.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p007_i04.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p007_i05.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p007_i06.png)

--- Page 8 ---

Page 8  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
,
1
Prior
Prior
Joint
Likelihood
Conditional independence
,
j
D
Y
k
Y
k
k
Y
k
j
k
Y
X Y
j
f
C
p
C
f
C
p
C
f
x C
=
=
=

χ
χ
x
x
 
(13) 
 
“朴素”贝叶斯优化问题 
有了本节分析，基于 (13)，(7) 所示朴素贝叶斯优化问题可以写成： 
 
(
)
(
)
1
ˆ
argmax
j
k
D
Y
k
j
k
X Y
C
j
y
p
C
f
x C
=
=

 
(14) 
这样，我们便解决了“朴素贝叶斯”中的“朴素”部分！ 
 
朴素贝叶斯分类流程 
图 5 所示为朴素贝叶斯分类流程图，图中散点数据为鸢尾花前两个特征——花萼长度、花萼宽度。 
图 5 中概率密度基于核密度估计 (Kernel Density Estimation, KDE)。《统计至简》第17 章介绍
过KDE 方法。 
请大家现在快速浏览这幅图，完成本章学习之后，再回过头来再仔细观察图 5 细节。 
 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p008_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p008_i02.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p008_i03.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p008_i04.png)

--- Page 9 ---

Page 9  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
fX1|Y(x1 | C1)
C1
C2
C3
pY(C1) 
pY(C2) 
pY(C3) 
Training data
fX2|Y(x2 | C1)
fY,X1,X2(C1, x1, x2)
fY,X1,X2(C2, x1, x2)
fY,X1,X2(C3, x1, x2)
fY,X1,X2(C1, x1, x2) = 
pY(C1)·fX1|Y(x1 | C1)·fX2|Y(x2 | C1)
fY,X1,X2(C2, x1, x2) = 
pY(C2)·fX1|Y(x1 | C2)·fX2|Y(x2 | C2)
fY,X1,X2(C3, x1, x2) = 
pY(C3)·fX1|Y(x1 | C3)·fX2|Y(x2 | C3)
fX1|Y(x1 | C2)
fX2|Y(x2 | C2)
fX1|Y(x1 | C3)
fX2|Y(x2 | C3)
 
图 5. 朴素贝叶斯分类过程，基于KDE 
 
先验概率 
先验概率计算最为简单。鸢尾花数据C1、C2和C3三类对应的先验概率为： 
 
(
)
(
)
( )
(
)
(
)
( )
(
)
(
)
( )
3
1
2
1
2
3
count
count
count
,   
,   
,   
count
count
count
Y
Y
Y
p
C
C
p
C
p
C
C
C
=
=
=



 
(15) 


--- Page 10 ---

Page 10  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
鸢尾花数据共有150 个数据点，count(Ω) = 150；而C1、C2和C3三类各占50，因此， 
 
(
)
(
)
(
)
1
2
3
50
1
 
150
3
Y
Y
Y
p
C
p
C
p
C
=
=
=
=
 
(16) 
图 6 所示为鸢尾花数据先验概率结果。 
注意，一般情况各类数据先验概率并不相等。 
 
50
50
50
C1
Count
C2
C3
pY(C1) = pY(C2) = pY(C3) = 1/3
C1
Prior probability
C2
C3
Total observations = 150
pY(C1) + pY(C2) + pY(C3) = 1
(b)
(a)
 
图 6. 鸢尾花数据先验概率 
 
似然概率 
根据前三节所述，朴素贝叶斯分类算法核心在于三方面：(1) 贝叶斯定理建立似然概率、先验概率
和后验概率三者联系；(2) 估算似然概率时，假设特征之间条件独立；(3) 优化目标为，最大化后验概
率，或最大化联合概率 (似然 × 先验)。  
根据 (13)，想要获得联合概率，就先需要利用“特征条件独立”计算得到似然概率。 
下面，我们利用花萼长度 (x1) 和花萼宽度 (x2) 两个特征 (D = 2)，解决鸢尾花三分类 (K = 3, C1、C2
和C3) 问题。本节先讨论如何获得C1、C2和C3似然概率密度。 
 
C1的似然概率 
图 7 所示为求解似然概率密度fχ|Y(x | C1) 的过程。只考虑setosa (C1, y = 0) 样本数据点 ●，分别估算
两个特征的条件边际分布fX1|Y(x1 | C1) 和 fX2|Y(x2 | C1)。 
需要特别注意的是，图 7 中，fX1|Y(x1 | C1) 和 fX2|Y(x2 | C1) 曲线覆盖阴影区域面积均为1。 
 


--- Page 11 ---

Page 11  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
fX1|Y(x1 | C1)
fX2|Y(x2 | C1) 
fX1,X2|Y(x1, x2 | C1) 
Area = 1
Area = 1
 
图 7. 分类C1样本数据，鸢尾花花萼长度x1和花萼宽度x2条件独立，得到似然概率密度fX1,X2|Y(x1, x2 | C1) 
 
根据 (11)，似然概率 fX1,X2|Y(x1, x2 | C1) 可以通过下式计算得到： 
 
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
2
1
1
1
2
1
1,
2
1
2
,
Y
X
X
Y
X Y
X
Y
f
C
f
x x C
f
x C
f
x C
=
=

χ
x
 
(17) 
得到的fX1,X2|Y(x1, x2 | C1) 结果对应图 7 中等高线。而fX1,X2|Y(x1, x2 | C1) 曲面和水平面围成几何体的体
积为1，也就是说，fX1,X2|Y(x1, x2 | C1) 在
2 的二重积分结果为1，这个值是概率。而fX1,X2|Y(x1, x2 | C1) 的
“偏积分”为条件边际分布fX1|Y(x1 | C1) 或 fX2|Y(x2 | C1)，它们还是概率密度，并非概率值。 
《数学要素》第14 章聊过“偏求和”，第18 章聊过“偏积分”，建议大家回顾。 
本节估算条件边际分布时用的是高斯核密度估计方法。下一节则采用高斯分布 (Gaussian distribution) 
来估算条件边际分布。因此，下一节的分类算法被称作，高斯朴素贝叶斯分类 (Gaussian Naïve Bayes 
classification)。 
 
C2和C3的似然概率 
类似 (17)， C2和C3似然概率可以通过下式估算得到： 
 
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
1
2
2
1
2
2
2
1,
2
1
2
1
2
3
1
3
2
3
1,
2
1
2
,
,
X
X
Y
X Y
X
Y
X
X
Y
X Y
X
Y
f
x x C
f
x C
f
x C
f
x x C
f
x C
f
x C

=


=


 
(18) 
图 8 和图 9 等高线分别对应似然概率密度函数 fX1,X2|Y(x1, x2 | C2) 和fX1,X2|Y(x1, x2 | C3) 结果。有了上一
节的先验概率和本节得到的似然概率密度，我们可以求解联合概率。 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p011_i01.png)

--- Page 12 ---

Page 12  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
fX1|Y(x1 | C2)
fX2|Y(x2 | C2) 
fX1,X2|Y(x1, x2 | C2) 
Area = 1
Area = 1
 
图 8. 分类C2样本数据，鸢尾花花萼长度x1和花萼宽度x2条件独立，得到似然概率密度函数fX1,X2|Y(x1, x2 | C2) 
fX1|Y(x1 | C3)
fX2|Y(x2 | C3) 
fX1,X2|Y(x1, x2 | C3) 
Area = 1
Area = 1
 
图 9. 分类C3样本数据，鸢尾花花萼长度x1和花萼宽度x2条件独立，得到似然概率密度函数fX1,X2|Y(x1, x2 | C3) 
 
C1的联合概率 
根据 (13) 可以计算得到联合概率。对于鸢尾花三分类问题，假设“特征条件独立”，利用贝叶斯定
理，联合概率 fX1,X2,Y(x1, x2, C1) 可以通过下式得到： 
 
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
1,
2,
1
2
1
1
2
1
1
1,
2
Prior
Joint
Likelihood
1
1
2
1
1
1
2
Prior
Conditional independence
,
,
,
X
X
Y
Y
X
X
Y
Y
X Y
X
Y
f
x x C
f
x x C
p
C
f
x C
f
x C
p
C
=
=

 
(19) 
利用 (17) ，我们已经得到似然概率密度曲面 fX1,X2|Y(x1, x2 | C1)。(16) 给出先验概率pY(C1)，代入 (19) 
可以求得联合概率 fX1,X2,Y(x1, x2, C1)： 
 
(
)
(
)
1,
2,
1
2
1
1
2
1
1,
2
Joint
Likelihood
Prior
1
,
,
,
3
X
X
Y
X
X
Y
f
x x C
f
x x C
=

 
(20) 
容易发现，先验概率pY(C1) = 1/3 相当于一个缩放系数。 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p012_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p012_i02.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p012_i03.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p012_i04.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p012_i05.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p012_i06.png)

--- Page 13 ---

Page 13  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 10 所示为联合概率 fX1,X2,Y(x1, x2, C1) 概率密度曲面。图 10 的z 轴数值为概率密度值，并非概率。 
我们知道似然概率密度曲面 fX1,X2|Y(x1, x2 | C1) 和水平面围成三维形状的体积为1。而图 10 中联合概率 
fX1,X2,Y(x1, x2, C1) 和水平面围成体积为pY(C1) = 1/3。也就是说，fX1,X2,Y(x1, x2, C1) 在
2 的二重积分结果为
1/3，这个值是概率值。 
 
0
4
8
3
7
6
2
5
0.5
4
fX1,X2,Y(x1, x2, C1) 
 
图 10. fX1,X2,Y(x1, x2, C1) 概率密度曲面，基于KDE 
 
C2和C3的联合概率 
类似地，我们可以计算得到另外两个联合概率fX1,X2|Y(x1, x2 | C2) 和 fX1,X2|Y(x1, x2 | C3)，对应曲面分别如
图 11 和图 12 所示。 
 
0
4
8
3
7
6
2
5
0.5
4
fX1,X2,Y(x1, x2, C2) 
 
图 11. fX1,X2,Y(x1, x2, C2) 概率密度曲面，基于KDE 
 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p013_i01.png)

--- Page 14 ---

Page 14  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0
4
8
3
7
6
2
5
0.5
4
fX1,X2,Y(x1, x2, C3) 
 
图 12. fX1,X2,Y(x1, x2, C3) 概率密度曲面，基于KDE 
 
分类 
至此，根据 (7) 我们可以比较上述三个联合概率密度曲面高度，从而获得决策边界。图 13 所示为采
用朴素贝叶斯分类算法，基于KDE 估算条件边际概率密度，得到的鸢尾花三分类边界。 
请大家注意，目前Python 的Scikit-learn 工具包暂时不支持基于KDE 的朴素贝叶斯分类。Scikit-
learn 提供基于高斯分布的朴素贝叶斯分类器，这是下一节要介绍的内容。另外，KDE 朴素贝叶斯分类
得到的决策边界不存在解析解。而高斯朴素贝叶斯分类得到的决策边界存在解析解。 
利用 (7) 思想——比较联合概率大小——我们已经完成分类问题。但是，一般情况我们都会求出证
据因子，并求得后验概率。如前文所述，后验概率又叫成员值，可以直接表达分类可能性百分比，便于
可视化和解释结果。根据贝叶斯公式，要想得到后验概率，需要求得证据因子，这是下一节介绍的内
容。 
 


--- Page 15 ---

Page 15  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
4
5
6
7
8
2
3
4
Sepal length, x1 (cm)
Sepal width, x2 (cm)
 
图 13. 朴素贝叶斯决策边界，基于核密度估计KDE 
 
证据因子 
假设特征条件独立，利用全概率定理和 (13)，证据因子 fχ(x) 概率密度可以通过下式计算得到： 
 
( )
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
,
1
1
1
1
Prior
Prior
Evidence
Joint
Likelihood
Conditional independence
,
j
D
K
K
K
Y
k
Y
k
k
Y
k
j
k
Y
X Y
k
k
k
j
f
f
C
p
C
f
C
p
C
f
x C
=
=
=
=














=
=
=
























χ
χ
χ
x
x
x
 
(21) 
 
两特征、三分类问题 
当K = 3 时，对于两特征分类问题，证据因子fX1,X2(x1, x2) 可以利用下式求得： 
 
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
(
)
1,
2
1
2
1,
2,
1
2
1
1,
2,
1
2
2
1,
2,
1
2
3
Evidence
Joint
Joint
Joint
1
1
2
1
2
1
2
2
1,
2
1,
2
Prior
Prior
Likelihood
Like
,
,
,
,
,
,
,
,
,
X
X
X
X
Y
X
X
Y
X
X
Y
Y
Y
X
X
Y
X
X
Y
f
x x
f
x x C
f
x x C
f
x x C
p
C
f
x x C
p
C
f
x x C
=
+
+
=
+
(
)
(
)
3
1
2
3
1,
2
Prior
lihood
Likelihood
,
Y
X
X
Y
p
C
f
x x C
+
 (22) 
这步计算很容易理解，对于鸢尾花数据，上一节得到的三个联合概率曲面 (图 10 ~ 图 12) 叠加便得到
证据因子fX1,X2(x1, x2) 概率密度曲面。图 14 所示为运算过程。图 14 实际上也是一种概率密度估算的方
法。 
 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p015_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p015_i02.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p015_i03.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p015_i04.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p015_i05.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p015_i06.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p015_i07.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p015_i08.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p015_i09.png)

--- Page 16 ---

Page 16  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Setosa, C1
Versicolor, C2
Virginica, C3 
fX1,X2(x1, x2) 
fX1,X2,Y(x1, x2, C3) 
fX1,X2,Y(x1, x2, C1) 
fX1,X2,Y(x1, x2, C2) 
 
图 14. 估算证据因子概率密度，基于KDE 
 
概率密度估算 
图 15 所示为利用“特征条件独立”构造得到的证据因子fX1,X2(x1, x2) 概率密度曲面。fX1,X2(x1, x2) 概率密
度曲面和水平面构成的几何形体体积为1。 
图 4 所示为假设“特征独立”条估算的证据因子概率密度曲面。前文提过，图 4 这个曲面没有准确捕
捉样本数据分布特点；然而，图 15 曲面较为准确描述样本数据分布。 
 


--- Page 17 ---

Page 17  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0
4
8
3
7
6
2
5
0.5
4
fX1,X2(x1, x2) 
 
图 15. 估算得到的概率密度曲面，特征条件独立，基于KDE 
 
后验概率：成员值 
有了前两节计算得到联合概率和证据因子，本节我们计算后验概率。 
当K = 3 时，如果证据因子fX1,X2(x1, x2) 不为0，后验概率fY|X1,X2(C1 | x1, x2) 可以通过下式得到： 
 
(
)
(
)
(
)
Joint
1,
2,
1
2
1
1
1
2
1,
2
1,
2
1
2
Posterior
Evidence
,
,
,
,
X
X
Y
Y X
X
X
X
f
x x C
f
C x x
f
x x
=
 
(23) 
白话来讲，后验概率fY|X1,X2(C1 | x1, x2) 的含义是，给定 (x1, x2) 的具体值，分类标签为C1的可能性多
大？所以，fY|X1,X2(C1 | x1, x2) 并不是概率密度，fY|X1,X2(C1 | x1, x2) 是概率。 
图 16 所示为后验概率fY|X1,X2(C1 | x1, x2) 曲面，容易发现曲面高度在 [0, 1] 之间。 
同理，可以计算得到另外两个后验概率fY|X1,X2(C2 | x1, x2) 和 fY|X1,X2(C3 | x1, x2)。比较三个后验概率曲面
高度关系，可以得到和图 13 完全一致的决策边界。 
对于三分类问题，后验概率 (成员值) 存在以下关系： 
 
(
)
(
)
(
)
1
1
2
2
1
2
3
1
2
1,
2
1,
2
1,
2
Posterior
Posterior
Posterior
,
,
,
1
Y X
X
Y X
X
Y X
X
f
C x x
f
C x x
f
C x x
+
+
=  
(24) 
白话说，给定平面上任意一点 (x1, x2)，它的分类可能性只有三个——C1、C2、C3。因此，上式中，
三个条件概率之和为1。 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p017_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p017_i02.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p017_i03.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p017_i04.png)

--- Page 18 ---

Page 18  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
4
8
3
7
6
2
5
4
0
0.5
1
fY|X1,X2(C1 | x1, x2) 
 
图 16. fY|X1,X2(C1 | x1, x2) 后验概率曲面，基于KDE 
4
8
3
7
6
2
5
4
0
0.5
1
fY|X1,X2(C2 | x1, x2) 
 
图 17. fY|X1,X2(C2 | x1, x2) 后验概率曲面，基于KDE 
4
8
3
7
6
2
5
4
0
0.5
1
fY|X1,X2(C3 | x1, x2) 
 
图 18. fY|X1,X2(C3 | x1, x2) 后验概率曲面，基于KDE 
 
请大家特别注意以下几点： 
◄ 
贝叶斯定理和全概率定理是朴素贝叶斯分类器的理论基础； 


--- Page 19 ---

Page 19  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
◄ 
朴素贝叶斯分类器的“朴素”来自假设“特征条件独立”； 
◄ 
后验 ∝ 似然 × 先验； 
◄ 
比较联合概率 (似然 × 先验) 大小，可以预测分类； 
◄ 
假设“特征条件独立”，联合概率叠加得到证据因子，这是一种概率密度估算方法； 
◄ 
后验概率，本身就是概率值，取值范围在 [0, 1] 之间； 
◄ 
比较后验概率大小，同样可以预测分类。 
 
9.3 高斯你好 
高斯的足迹几乎踏遍数学的每个角落，他所到之处都留下了自己的名字。哪怕在机器学习算法中，
“高斯”这个金字招牌也反复出现。比如，本书提到几种算法： 
◄ 高斯朴素贝叶斯 (Gaussian Naive Bayes) 
◄ 高斯判别分析 (Gaussian discriminant analysis) 
◄ 高斯过程 (Gaussian process) 
◄ 高斯混合模型 (Gaussian mixture model) 
并不是高斯发明了这些算法；而是，后来人在创造这些算法时，都利用了高斯分布 (Gaussian 
distribution)。 
卡尔·弗里德里希·高斯 (Carl Friedrich Gauss)
德国数学家、物理学家、天文学家  |  1777 ~ 1855
常被称作 数学王子 ，在数学的每个领域开疆拓土。丛书关键词：  等差数列   高斯分布 
  最小二乘法   高斯朴素贝叶斯   高斯判别分析   高斯过程   高斯混合模型   高斯核函数
 
 
原理 
本章前文介绍了朴素贝叶斯分类，这种分类算法思路核心在于如下三点： 
◄ 贝叶斯定理； 
◄ 假设特征之间条件独立 (朴素之处)； 
◄ 优化目标为最大化后验概率，或最大化联合概率 (似然 × 先验)。 
本章前文在估算单一特征条件边际分布时，采用高斯核密度估计KDE。而本节介绍的高斯朴素贝叶
斯 (Gaussian Naive Bayes) 最大不同在于，采用高斯分布估计单一特征条件边际分布。 
最大化后验概率 
朴素贝叶斯分类的优化目标可以是——最大化后验概率。对于二分类问题，直接比较fY|χ(C1 | x) 和 
fY|χ(C2 | x) 两个后验概率大小，就可以预测分类。 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p019_i01.jpeg)

--- Page 20 ---

Page 20  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 19 所示为基于高斯分布得到的fY|χ(C1 | x) 和 fY|χ(C2 | x) 两个后验概率曲面。比较上一章基于KDE
的后验概率曲面，可以发现高斯后验概率曲面非常平滑。图 19 中深蓝色曲线就是决策边界。这条决策边
界实际上是二次曲线。 
这一点，我们将会在下一章讲解高斯判别分析 (Gaussian Discriminant Analysis, GDA) 时深入介
绍。 
0
1
fY|χ(C1 | x) > fY|χ(C2 | x)
fY|χ(C1 | x) < fY|χ(C2 | x)
fY|χ(C1 | x) = fY|χ(C2 | x)
Posterior 
(membership)
Decision boundary
 
图 19. 二分类，比较后验概率大小，基于高斯分布 
最大化联合概率 
本章前文提到，朴素贝叶斯分类的优化目标同样可以是——最大化联合概率。原因是，联合概率正
比于后验概率。图 20 所示为，二分类问题中，比较联合概率fY,χ(C1, x) 和fY,χ(C2, x) 两个曲面高度，可以
获得相同的决策边界。 
fY,χ(C1, x) > fY,χ(C2, x) 
fY,χ(C1, x) = fY,χ(C2, x) 
Decision boundary
fY,χ(C1, x) < fY,χ(C2, x)
fY,χ(C1, x)
fY,χ(C2, x) 
Joint 
probability 
 
图 20. 二分类，比较联合概率大小，基于高斯分布 
流程 


--- Page 21 ---

Page 21  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 5 所示为高斯朴素贝叶斯分类流程图。这一流程和本章前文介绍的朴素贝叶斯分类流程完全一
致。前文已经指出，高斯朴素贝叶斯分类器的特点是，估算特征条件边际分布时，高斯朴素贝叶斯分类
采用高斯分布。 
为方便大家学习，本节采用和前文几乎一样结构。建议大家对照边际分布曲线变化趋势，比较各种
概率曲面特征，特别是对比决策边界形态。此外，本节帮助读者回顾高斯分布，让大家了解到在机器学
习算法中如何引入高斯分布，以及明白高斯分布对决策边界形态有怎样的影响。 
贝叶斯定理、贝叶斯分类、贝叶斯推断中有两个重要概念——先验概率 (prior probability, 
prior)、后验概率 (posterior probability, posterior)。 
先验概率是指在考虑任何新证据之前，我们对一个事件或假设的概率的初始估计。它基于以前的经
验、先前的观察或领域知识。这种概率是“先验”的，因为它不考虑新数据或新证据，只是基于我们事先
已经了解的信息。 
假设我们要研究某地区的流感发病率。在流感季节之前，我们可能会查阅历史数据、了解流感传播
的模式以及人口的健康状况，从而得出在流感季节中某人患上流感的初始估计概率，这就是先验概率。 
后验概率是指在考虑了新证据或数据后，我们对一个事件或假设的概率进行更新后的估计。在得到
新的信息后，我们根据贝叶斯定理来更新先验概率，以得到后验概率。贝叶斯定理将先验概率和新的证
据结合起来，提供了一个更准确的概率估计。 
在流感季节中，我们开始收集实际发病数据，比如每天有多少人确诊患上流感。根据这些新数据，
我们可以使用贝叶斯定理来更新先前的先验概率，得到一个更准确的后验概率，以更好地预测未来发病
率或做出相关决策。 
图 5 所示为高斯朴素贝叶斯分类的流程图。 
高斯朴素贝叶斯分类假设每个特征在给定类别下是条件独立的，即给定类别的情况下，每个特征与
其他特征之间条件独立。这便是高斯朴素贝叶斯分类中“朴素”两个字的来由。然后，将每个类别的特征
分布建模为高斯分布，这则是高斯朴素贝叶斯分类中“高斯”两个字的来由。 
以图 5 为例，给定标签为C1 (红色点)，分别独立获得fX1|Y(x1 | C1) 和 fX2|Y(x2 | C1)。假设条件独立，
fY,X1,X2(C1, x1, x2) = pY(C1)·fX1|Y(x1 | C1)·fX2|Y(x2 | C1)。 
大家如果对上述内容有疑惑的话，请参考鸢尾花书《统计至简》第18、19 章。 
在训练时，算法从训练数据中学习每个类别的各个特征的 (条件) 均值和方差，用于计算每个特
征在该类别下的概率密度函数，即似然概率 (likelihood)。 
当有新的未标记样本输入时，算法将计算该样本在每个类别下的条件概率 (后验概率)，并选择具
有最高概率的类别作为预测结果。 
高斯朴素贝叶斯分类算法的优点是简单快速、易于实现和适用于高维数据。它还能够处理连续型数
据，因为它假设数据分布是高斯分布。 
 


--- Page 22 ---

Page 22  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
fX1|Y(x1 | C1)
C1
C2
C3
pY(C1) 
pY(C2) 
pY(C3) 
Training data
fX2|Y(x2 | C1)
fY,X1,X2(C1, x1, x2)
fY,X1,X2(C3, x1, x2)
fY,X1,X2(C1, x1, x2) = 
pY(C1)·fX1|Y(x1 | C1)·fX2|Y(x2 | C1)
fY,X1,X2(C2, x1, x2) = 
pY(C2)·fX1|Y(x1 | C2)·fX2|Y(x2 | C2)
fY,X1,X2(C3, x1, x2) = 
pY(C3)·fX1|Y(x1 | C3)·fX2|Y(x2 | C3)
fX1|Y(x1 | C2)
fX2|Y(x2 | C2)
fY,X1,X2(C2, x1, x2)
fX1|Y(x1 | C3)
fX2|Y(x2 | C3)
 
图 21. 高斯朴素贝叶斯分类过程 
 
似然概率 
朴素贝叶斯分类算法在估算似然概率时，假设特征之间条件独立： 


--- Page 23 ---

Page 23  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
(
)
(
)
1
Likelihood
j
D
k
j
k
Y
X Y
j
f
C
f
x C
=
=
χ
x
 
(25) 
比如，下式计算C1似然概率密度： 
 
(
)
(
)
(
)
1
2
1
1
1
2
1
1,
2
1
2
Likelihood
Conditional independence
,
X
X
Y
X Y
X
Y
f
x x C
f
x C
f
x C
=
 
(26) 
 
引入高斯分布 
高斯朴素贝叶斯中条件边际分布采用的是高斯分布估计。比如，上式中的fX1|Y(x1 | C1) 和 fX2|Y(x2 | C1) 
可以写成： 
 
(
)
(
)
2
1
1
1
1
2
2
2
1
1
1
1
1
1
1
2
2
1
2
2
1
1
1
1
exp
2
2
1
1
exp
2
2
C
X Y
C
C
C
X
Y
C
C
f
x C
f
x C
x
x









−



=
−

















−



=
−














 
(27) 
对于鸢尾花数据，µ1 | C1为标签为C1数据在花萼长度x1特征上的均值，σ1 | C1为C1数据在x1特征上
标准差；µ2 | C1为标签为C1数据在花萼宽度x2特征上的均值，σ2 | C1为C1数据在x2特征上标准差。 
图 22 中给出fX1|Y(x1 | C1) 和 fX2|Y(x2 | C1) 两个概率密度函数曲线，以及µ1 | C1和µ2 | C1所在位置。 
将 (27) 代入 (17)，可以得到fX1,X2|Y(x1, x2| C1)： 
 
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
1
1
2
1
1
1
2
1
1,
2
1
2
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
1
2
2
2
1
2
2
1
2
1
1
exp
exp
2
2
2
2
1
exp
2
,
2
X
X
Y
X Y
X
Y
C
C
C
C
C
C
C
C
C
C
C
C
f
C
x
x
x
x
x x C
f
x
f
x C

















−
−




−
−








=





−
−




−
+










=














=





 
(28) 
图 22 中等高线便是fX1,X2|Y(x1, x2| C1) 曲面等高线。 
大家可能已经发现，图 22 中等高线为正椭圆！对于本节情况，正椭圆说明特征条件独立。 
 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p023_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p023_i02.png)

--- Page 24 ---

Page 24  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Area = 1
Area = 1
µ2 | C1
µ1 | C1
fX2|Y(x2 | C1) 
fX1|Y(x1 | C1)
fX1,X2|Y(x1, x2 | C1) 
 
图 22. 分类C1样本数据，假设鸢尾花花萼长度x1和花萼宽度x2条件独立，得到似然概率 fX1,X2|Y(x1, x2 | C1)，基于高斯分布 
 
图 23 和图 24 所示为似然概率fX1,X2|Y(x1, x2 | C2) 和fX1,X2|Y(x1, x2 | C3) 结果。 
再次提醒大家注意，“特征条件独立”不同于“特征独立”。 
 
Area = 1
Area = 1
µ2 | C2
µ1 | C2
fX1|Y(x1 | C2)
fX2|Y(x2 | C2) 
fX1,X2|Y(x1, x2 | C2) 
 
图 23. 分类C2样本数据，假设鸢尾花花萼长度x1和花萼宽度x2条件独立，得到似然概率fX1,X2|Y(x1, x2 | C2)，基于高斯分布 


--- Page 25 ---

Page 25  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Area = 1
Area = 1
µ2 | C3
µ1 | C3
fX1|Y(x1 | C3)
fX2|Y(x2 | C3) 
fX1,X2|Y(x1, x2 | C3) 
 
图 24. 分类C3样本数据，假设鸢尾花花萼长度x1和花萼宽度x2条件独立，得到似然概率fX1,X2|Y(x1, x2 | C3)，基于高斯分布 
 
联合概率 
这一节利用下式估算联合概率： 
 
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
,
1
Prior
Prior
Joint
Likelihood
Conditional independence
,
j
D
Y
k
Y
k
k
Y
k
j
k
Y
X Y
j
f
C
p
C
f
C
p
C
f
x C
=
=
=

χ
χ
x
x
 
(29) 
 
三分类问题 
对于鸢尾花三分类 (K = 3) 问题，联合概率 fX1,X2,Y(x1, x2, Ck) (k = 1, 2, 3) 可以通过下式得到： 
 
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
1,
2,
1
2
1
2
1
2
1,
2
1
2
Prior
Prior
Joint
Likelihood
Conditional independence
,
,
,
X
X
Y
k
k
Y
k
k
k
Y
k
X
X
Y
X Y
X
Y
f
x x C
f
x x C
p
C
f
x C
f
x C
p
C
=
=

 
(30) 
再次注意，先验概率pY(Ck) 相当于一个缩放系数。 
图 25 ~ 图 27 所示为fX1,X2,Y(x1, x2, C1)、fX1,X2,Y(x1, x2, C2) 和fX1,X2,Y(x1, x2, C3) 三个联合概率密度函数曲
面。 
 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p025_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p025_i02.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p025_i03.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p025_i04.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p025_i05.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p025_i06.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p025_i07.png)

--- Page 26 ---

Page 26  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0.6
0.4
0.2
0.0
4
5
6
7
8
4
3
2
fX1,X2,Y(x1, x2, C1) 
 
图 25. fX1,X2,Y(x1, x2, C1) 概率密度曲面，基于高斯分布 
0.6
0.4
0.2
0.0
4
5
6
7
8
4
3
2
fX1,X2,Y(x1, x2, C2) 
 
图 26. fX1,X2,Y(x1, x2, C2) 概率密度曲面，基于高斯分布 
0.6
0.4
0.2
0.0
4
5
6
7
8
4
3
2
fX1,X2,Y(x1, x2, C3) 
 
图 27. fX1,X2,Y(x1, x2, C3) 概率密度曲面，基于高斯分布 
分类依据：最大化联合概率 


--- Page 27 ---

Page 27  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
根据本章前文介绍的高斯朴素贝叶斯优化目标之一——最大化联合概率；考虑到特征条件独立这一
假设，高斯朴素贝叶斯目标函数为： 
 
(
)
(
)
1
ˆ
argmax
j
k
D
Y
k
j
k
X Y
C
j
y
p
C
f
x C
=
=

 
(31) 
因此，比较图 25 ~ 图 27 三个曲面高度，可以进行鸢尾花分类预测。 
sklearn 工具包高斯朴素贝叶斯分类算法的函数为sklearn.naive_bayes.GaussianNB。同样，
这个函数常用的mehods 为fit(X, y) 和 predit(q)。fit(X, y)用来加载样本数据，predit(q)
用来预测查询点q 的分类。 
通过sklearn 高斯朴素贝叶斯分类算法得到的分类预测和决策边界。比较本章前文的决策边界，可以
发现高斯朴素贝叶斯分类算法得到的决策边界，形态上更简洁。图 28 中决策边界实际上是二次曲线。也
就是说，协方差矩阵为对角阵，即特征条件独立时，高斯判别分析算法得到的决策边界等同于高斯朴素
贝叶斯。这一点，下一章讲详细讲解。 
4.5
5.0
5.5
6.0
6.5
7.0
7.5
8.0
Sepal length, x1 (cm)
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
Decision boundary
Decision boundary
Setosa, C1
Versicolor, C2
Virginica, C3 
 
图 28. 鸢尾花分类预测，朴素贝叶斯决策边界，基于高斯分布 
 
代码Bk7_Ch09_01.ipynb 利用高斯朴素贝叶斯分类鸢尾花数据集并绘制图 28。下面聊聊其中核心语
句。 
a 用sklearn.naive_bayes.GaussianNB()创建朴素贝叶斯分类对象。 
b 调用朴素贝叶斯分类对象，并使用fit()方法拟合数据。 
c 构造网格查询点的二维数组。 
d 预测网格查询点的分类标签。 
e 将结果规整为和网格坐标同一形状，以便后续可视化。 


--- Page 28 ---

Page 28  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
# 朴素贝叶斯分类器
gnb = GaussianNB()
# 拟合数据
gnb.fit(X, y)
# 查询点
q = np.c_[xx1.ravel(), xx2.ravel()];
# 预测
y_predict = gnb.predict(q)
# 规整形状
y_predict = y_predict.reshape(xx1.shape)
a
b
c
d
e
 
代码 1. sklearn.naive_bayes.GaussianNB()完成朴素贝叶斯分类  |  
Bk7_Ch09_01.ipynb 
 
证据因子：一种概率估算方法 
根据全概率定理以及假设特征条件独立，证据因子 f(x) 可以这样计算： 
 
( )
(
)
(
)
1
1
Prior
Evidence
Conditional independence
j
D
K
Y
k
j
k
X Y
k
j
f
p
C
f
x C
=
=






=










χ x
 
(32) 
本章前文提到，上式本身是一种概率密度估算方法，具体如图 29 所示。 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p028_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p028_i02.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p028_i03.png)

--- Page 29 ---

Page 29  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Setosa, C1
Versicolor, C2
Virginica, C3 
fX1,X2(x1, x2) 
fX1,X2,Y(x1, x2, C3) 
fX1,X2,Y(x1, x2, C1) 
fX1,X2,Y(x1, x2, C2) 
 
图 29. 估算证据因子概率密度，基于高斯分布 
 
图 30 所示为估算得到的二元概率密度曲面fX1,X2(x1, x2)。注意，这个概率密度曲面主要基于以下两
点：(1) 假设特征条件独立；(2) 条件边际概率通过一元高斯分布估计。 


--- Page 30 ---

Page 30  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0
4
8
3
0.2
7
6
2
5
4
0.4
0.6
fX1,X2(x1, x2) 
 
图 30. 估算得到的二元概率密度曲面，特征条件独立，基于高斯分布 
后验概率：成员值 
利用先验概率、似然概率和证据因子，根据贝叶斯定理计算得到后验概率，即成员值： 
 
(
)
(
)
(
)
( )
Prior
E
o
videnc
Likeliho d
Posterior
e
k
Y
k
Y
k
Y
f
C
p
C
f
C
f
=
χ
χ
χ
x
x
x
 
(33) 
其中，假设分母中的证据因子不为0。 
如果假设“特征条件独立”，上式可以写成： 
 
(
)
(
)
(
)
( )
P
Likeli
rior
hood
1
Po
r
Ev
ste ior
idence
j
D
j
k
Y
k
X Y
j
k
Y
f
x C
p
C
f
C
f
=
=

χ
χ
x
x
 
(34) 
本章前文介绍过，朴素贝叶斯分类优化目标也可以是——最大化后验概率： 
 
(
)
ˆ
argmax
k
k
Y
C
y
f
C
=
χ
x  
(35) 
图 31 ~ 图 33 所示为fY|X1,X2(C1 | x1, x2)、fY|X1,X2(C2 | x1, x2) 和 fY|X1,X2(C3 | x1, x2) 三个后验概率曲面。 


![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p030_i01.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p030_i02.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p030_i03.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p030_i04.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p030_i05.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p030_i06.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p030_i07.png)

![图](.././Book7_Images/Book7_Ch09_朴素贝叶斯分类/Book7_Ch09_朴素贝叶斯分类_p030_i08.png)

--- Page 31 ---

Page 31  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
1.0
0.5
0.0
2
3
4
4
5
6
7
8
fY|X1,X2(C1 | x1, x2) 
 
图 31. fY|X1,X2(C1 | x1, x2) 后验概率曲面，基于高斯分布 
1.0
0.5
0.0
2
3
4
4
5
6
7
8
fY|X1,X2(C2 | x1, x2) 
 
图 32. fY|X1,X2(C2 | x1, x2) 后验概率曲面，基于高斯分布 
1.0
0.5
0.0
2
3
4
4
5
6
7
8
fY|X1,X2(C3 | x1, x2) 
 
图 33. fY|X1,X2(C3 | x1, x2) 后验概率曲面，基于高斯分布 
对于鸢尾花三分类问题，如图 34 所示，比较fY|X1,X2(C1 | x1, x2)、fY|X1,X2(C2 | x1, x2) 和 fY|X1,X2(C3 | x1, x2) 三
个后验概率密度曲面高度，可以预测分类，并获得决策边界。 
 


--- Page 32 ---

Page 32  |  Chapter 9 朴素贝叶斯分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
1.0
0.5
0.0
Posterior
2
3
4
4
5
6
7
8
fY|X1,X2(C3 | x1, x2) 
fY|X1,X2(C2 | x1, x2) 
fY|X1,X2(C1 | x1, x2) 
 
图 34. 比较三个后验概率曲面，基于高斯分布 
 
 
贝叶斯定理是机器学习和深度学习中重要的概率论工具，广泛应用于分类、聚类、推荐系统等领
域。本章介绍的朴素贝叶斯分类是贝叶斯定理的众多应用之一。 
贝叶斯派思想强调我们对未知事物的认识应该是不断修正和更新的。它通过贝叶斯定理将已有的先
验知识和新的实验数据结合起来，不断修正我们对未知事件的概率估计，实现对真实概率的逼近。贝叶
斯派思想应用于机器学习和人工智能领域，可以用于推断和预测，解决实际问题，例如自然语言处理、
图像识别、推荐系统等。贝叶斯派思想的优点是可以有效处理不确定性和噪声，具有广泛的应用前景。 
 

