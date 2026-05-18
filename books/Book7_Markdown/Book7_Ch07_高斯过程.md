# Book7_Ch07_高斯过程


--- Page 1 ---

Page 1  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
7 
Gaussian Process 
高斯过程 
多元高斯分布的条件概率，协方差矩阵为核函数 
 
 
生命就像一个永恒的春天，穿着崭新而绚丽的衣服站在我面前。 
Life stands before me like an eternal spring with new and brilliant clothes. 
—— 卡尔·弗里德里希·高斯 (Carl Friedrich Gauss)  |  德国数学家、物理学家、天文学家  |  1777 ~ 1855 
 
 
◄ 
sklearn.gaussian_process.GaussianProcessRegressor() 高斯过程回归函数 
◄ 
sklearn.gaussian_process.kernels.RBF() 高斯过程高斯核函数 
◄ 
sklearn.gaussian_process.GaussianProcessClassifier() 高斯过程分类函数 
 


--- Page 2 ---

Page 2  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
高斯过程
贝叶斯定理
监督学习
回归
分类
概率
后验
样本数据
先验
核函数 (高斯核)
 
 


--- Page 3 ---

Page 3  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
7.1 高斯过程原理 
高斯过程 (Gaussian Process, GP) 既可以用来回归，又可以用来分类。《数据有道》介绍过，高斯过
程是一种概率模型，用于建模连续函数或实数值变量的概率分布。在高斯过程中，任意一组数据点都可
以被视为多元高斯分布的样本，该分布的均值和协方差矩阵由先验信息和数据点间的相似度计算而得。
通过高斯过程，可以对函数进行预测并对其不确定性进行量化，这使得其在机器学习、优化和贝叶斯推
断等领域中被广泛应用。 
在使用高斯过程进行预测时，通常使用条件高斯分布来表示先验和后验分布。通过先验分布和数据
点的观测，可以计算后验分布，并通过该分布来预测新数据点的值。在高斯过程中，核函数起着重要的
作用，它定义了数据点间的相似性，不同的核函数也适用于不同的应用场景。一些常见的核函数包括线
性核、多项式核、高斯核、周期核等。 
《数据有道》专门介绍过高斯过程中常见核函数的特征，以及核函数的叠加。 
 
Prior
Bayes 
theorem
Posterior
Data
 
图 1. 高斯过程算法中贝叶斯定理的作用 
 
高斯过程具有许多优点，如对噪声和异常值具有鲁棒性、能够对预测结果的不确定性进行量化、对
于小样本也能够进行有效的预测等。然而，高斯过程的计算复杂度较高，通常需要通过一些技巧来提高
其效率。 
想要理解高斯过程，必须对多元高斯分布、条件概率、协方差矩阵、贝叶斯推断等数学工具烂熟于
心。《数据有道》详细讲过高斯过程原理，下面简要回顾一下。 
《统计至简》第11 章讲解多元高斯分布，第12 章将讲解条件高斯分布，第13 章介绍协方差
矩阵，第20、21 两章介绍贝叶斯推断，建议大家回顾。 


--- Page 4 ---

Page 4  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
先验 
x2为一系列需要预测的点，y2 = GP(x2) 对应高斯过程预测结果。 
高斯过程的先验为： 
 
(
)
2
2
22
,
N
y
μ K
 
(1) 
其中，
2
μ 为高斯过程的均值，
22
K
为协方差矩阵。之所以写成
22
K
这种形式，是因为高斯过程的协方差
矩阵通过核函数定义。 
本章主要利用高斯核 (Gaussian kernel)，也叫径向基核RBF。 
在Scikit-learn 中，高斯核的定义为： 
 
(
)
(
)
2
2
,
exp
2
i
j
i
j
x
x
x x
l



−


=
−




 
(2) 
当输入为多元的情况，上式分子为向量差的欧氏距离平方，即
2
2
i
j
−
x
x
。图 2 所示为l = 1 时，先验
协方差矩阵的热图。为了保证形式上和协方差矩阵一致，图 2 纵轴上下调转。 
 
 8
0
 4
4
8
 8
0
 4
4
8
 
图 2. 高斯过程的先验协方差矩阵，高斯核 
图 3 所示为参数l 对先验协方差矩阵的影响。 
 
(a) l = 1
(b) l = 2
(c) l = 4
 
图 3. 先验协方差矩阵随着参数l 变化，高斯核 


![图](.././Book7_Images/Book7_Ch07_高斯过程/Book7_Ch07_高斯过程_p004_i01.png)

--- Page 5 ---

Page 5  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
很多其他文献上中高斯核定义为： 
 
(
)
(
)
2
2
2
,
exp
2
i
j
i
j
x
x
x x
l




−


=
−




 
(3) 
其中，σ2决定了先验协方差矩阵中方差大小。本章采用Scikit-learn 中高斯核的定义，即 (2)。 
注意，高斯过程可以选择的核函数有很多，高斯核较为常见。此外，不同核函数还可以叠加组
合。 
图 4 所示每一条代表一个根据当前先验均值、先验协方差的函数采样。打个比方，在没有引入数据
之前，图 4 的曲线可以看成是一捆没有扎紧的丝带，随着微风飘动。 
图 4 中的红线为高斯过程的先验均值，本章假设均值为0。 
《统计至简》第9 章介绍过“68-95-99.7 法则”，图 4 中±2σ 对应约95%。即约95%样本位于距平均值
正负2 个标准差之内。 
 
 8
0
 4
4
8
 2
0
2
Mean
±σ
±2σ
x
y
 
图 4. 高斯过程先验分布的采样函数，高斯核，σ = 1 
 
样本 
观测到的样本数据定义为为 (x1, y1)。图 5 给出两个样本点，它们相当于扎紧丝带的两个节点。 
 
 8
0
 4
4
8
x
 2
0
2
y
( 4,  2)
(3, 1)
 
图 5. 给定样本数据 {(−4, −2), (3, 1)} 
 


--- Page 6 ---

Page 6  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
联合分布 
假设样本数据y1和预测值y2服从联合高斯分布： 
 
1
1
11
12
2
2
21
22
,
N 




















y
μ
K
K
y
μ
K
K
 
(4) 
简单来说，高斯过程对应的分布可以看成是无限多个随机变量的联合分布。图 6 中的协方差矩阵来
自 [x1, x2] 的核函数。 
 
y1
K11
µ1
K22
K21
K12
µ2
y2
Sample
Predicted
y1
y2
 
图 6. 样本数据y1和预测值y2 服从联合高斯分布 
 
后验 
利用贝叶斯定理，我们可以整合先验分布和样本数据获得后验分布为： 
 
(
)
(
)
1
1
2
1
21
11
1
1
2
22
21
11
12
Covariance matrix
Expectation
|
,
f
N
−
−




−
+
−




y
y
K K
y
μ
μ
K
K K
K
 
(5) 
图 7 所示为引入样本数据 {(−4, −2), (3, 1)} 后，后验协方差矩阵的热图。 
 
 8
0
 4
4
8
 8
0
 4
4
8
x =  4
x = 3
 
图 7. 高斯过程的后验协方差矩阵，高斯核 
图 8 所示为后验分布采样去洗，样本点位置上丝带被锁紧，而其余部分丝带仍然舞动。 
图 8 中红色曲线对应后验分布的均值： 
 
(
)
1
21
11
1
1
2
−
−
+
K K
y
μ
μ  
(6) 


![图](.././Book7_Images/Book7_Ch07_高斯过程/Book7_Ch07_高斯过程_p006_i01.png)

![图](.././Book7_Images/Book7_Ch07_高斯过程/Book7_Ch07_高斯过程_p006_i02.png)

![图](.././Book7_Images/Book7_Ch07_高斯过程/Book7_Ch07_高斯过程_p006_i03.png)

![图](.././Book7_Images/Book7_Ch07_高斯过程/Book7_Ch07_高斯过程_p006_i04.png)

--- Page 7 ---

Page 7  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
显然，红色曲线通过所有给定样本数据点。 
图 8 中带宽对应一系列标准差： 
 
(
)
(
)
1
22
21
11
12
sqrt diag
−
−
K
K K
K
 
(7) 
 
Mean
 8
0
 4
4
8
x
 2
0
2
y
 
图 8. 高斯过程后验分布的采样函数，高斯核 
其他几组情况 
图 9 所示为随着样本不断增加，后验概率分布的协方差矩阵热图、高斯过程后验分布采样函数变化
情况。 
(a)
(b)
( 4,  2)
(3, 1)
(5,  1)
( 4,  2)
(3, 1)
(5,  1)
( 1, 2)
( 4,  2)
(3, 1)
(5,  1)
( 1, 2)
( 7, 1)
(c)
 
图 9. 样本数据不断增加，后验分布协方差矩阵和采样曲线的变化 


--- Page 8 ---

Page 8  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
7.2 解决回归问题 
Scikit-learn 解决回归问题的函数为sklearn.gaussian_process.GaussianProcessRegressor()。 
图 10 (a) 中蓝色曲线为真实曲线，对应函数为f(x) = xsin(x)。图 10 (a) 中红色点为样本点，蓝色曲线为
高斯过程回归曲线，浅蓝色宽带为95%置信区间。 
图 10 (b) 所示为在样本点上加上噪音后的高斯回归结果。 
这个例子中使用的是高斯核函数，对应sklearn.gaussian_process.kernels.RBF()。请大家调整参数，观
察对回归结果的影响。此外，请大家试着使用其他核函数，并比较回归曲线。 
 
True function 
Observations (samples)
Mean prediction
95% interval
0
2
4
6
8
10
x
10
5
0
 5
 10
(a)
0
2
4
6
8
10
x
10
5
0
 5
 10
(b)
 
图 10. 使用高斯过程完成回归 
 
图 10 高斯过程回归参考如下Scikit-learn 示例，请大家自行学习： 
https://scikit-learn.org/stable/auto_examples/gaussian_process/plot_gpr_noisy_targets.html 
 
7.3 解决分类问题 
sklearn.gaussian_process.GaussianProcessClassifier() 是Scikit-learn 中专门用来解决高斯过程分类的函
数。本例利用这函数根据花萼长度、花萼宽度分类鸢尾花。图 11 所示为采用高斯过程分类得到的决策边
界。图 12 所示为三个后验曲面三维曲面和平面等高线。 
 


--- Page 9 ---

Page 9  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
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
Setosa, C1
Versicolor, C2
Virginica, C3 
 
图 11. 使用高斯过程完成鸢尾花分类 
 


--- Page 10 ---

Page 10  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
(a) Setosa
(b) Versicolor
(c) Virginica
5
6
7
8
Sepal length
5
6
7
8
Sepal length
5
6
7
8
Sepal length
4
3
2
Sepal width
4
3
2
Sepal width
4
3
2
Sepal width
1.0
0.8
0.6
0.4
0.2
0.0
Posterior
4
3
2
5
6
7
8
1.0
0.8
0.6
0.4
0.2
0.0
Posterior
4
3
2
5
6
7
8
1.0
0.8
0.6
0.4
0.2
0.0
Posterior
4
3
2
5
6
7
8
 
图 12. 后验概率曲面 
 
Bk7_Ch10_01.py 利用高斯过程完成鸢尾花分类，并绘制图 11 和图 12。代码 1 中关键语句已经注释，
请大家自行学习。 
 


--- Page 11 ---

Page 11  |  Chapter 7 高斯过程  |  《机器学习》  |  从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
from sklearn.gaussian_process import GaussianProcessClassifier
# 导入高斯过程分类器模块
from sklearn.gaussian_process.kernels import RBF
# 导入高斯核函数 (径向基RBF)
kernel = 1.0 * RBF([1.0])
# 长度参数为 l = 1, 方差也为1
gpc_rbf_isotropic = GaussianProcessClassifier(kernel=kernel).fit(X, y)
# 创建高斯过程分类器对象，并使用给定的数据X和标签y进行拟合训练
# 这里X是特征数据，y是相应的标签
# 查询点
q = np.c_[xx.ravel(), yy.ravel()];
# 预测分类
Z = gpc_rbf_isotropic.predict(q)
# 规整形状
y_predict = Z.reshape(xx.shape)
# 计算三个不同标签的后验概率值
predict_proba = gpc_rbf_isotropic.predict_proba(
    np.c_[xx.ravel(), yy.ravel()])
# 规整形状
predict_proba = predict_proba.reshape((
    xx.shape[0], xx.shape[1], 3))
a
g
b
c
d
e
f
h
i
 
代码 1. 利用高斯过程完成分类  |  
Bk7_Ch10_01.py 
 
 
高斯过程是一种基于概率论的非参数模型，可以用于建模连续函数或实数值变量的概率分布。在高
斯过程中，先验分布通过核函数和一些超参数来定义，数据点的观测可以通过似然函数与先验分布相结
合，计算后验分布。高斯过程中的核函数通常定义了数据点之间的相似性，超参数可以通过最大化似然
或最大化边缘似然来优化。 
在回归问题中，高斯过程可以用于预测连续变量的值，并估计预测值的不确定性。在分类问题中，
高斯过程分类器可以将先验分布定义为高斯分布，通过后验分布进行分类预测。高斯过程的优点包括模
型具有灵活性、能够对预测结果的不确定性进行量化、对噪声和异常值具有鲁棒性等。但高斯过程的计
算复杂度较高，需要进行计算优化和近似方法。 
 

