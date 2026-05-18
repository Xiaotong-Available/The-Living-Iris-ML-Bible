# Book7_Ch21_高斯混合模型


--- Page 1 ---

Page 1  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
21 
Gaussian Mixture Model 
高斯混合模型 
组合若干高斯分布，期望最大化 
 
 
每当竭力厘清某一数学话题后，我便径直离开，投身另一处昏暗角落； 
孜孜以求的人如此奇怪，求解一个问题后，他不会自我陶醉、故步自封，而是踏上新的旅程。 
When I have clarified and exhausted a subject, then I turn away from it, in order to go into darkness again; 
the never satisfied man is so strange if he has completed a structure, then it is not in order to dwell in it 
peacefully, but in order to begin another. 
—— 卡尔·弗里德里希·高斯 (Carl Friedrich Gauss)  |  德国数学家、物理学家、天文学家  |  1777 ~ 1855 
 
 
◄ 
matplotlib.patches.Ellipse() 绘制椭圆 
◄ 
numpy.arctan2() 输入正切值分子分母两个数，输出为反正切，值域为 [-pi, pi] 
◄ 
numpy.linalg.eigh () 返回实对称矩阵的特征值和特征向量 
◄ 
numpy.linalg.norm() 默认L2 范数 
◄ 
numpy.linalg.svd() SVD 分解函数 
◄ 
plt.quiver() 绘制箭头图 
◄ 
seaborn.barplot() 绘制直方图 
◄ 
sklearn.mixture.GaussianMixture 高斯混合模型聚类函数 
 


--- Page 2 ---

Page 2  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
高斯混合模型
贝叶斯定理
分量数量
最大期望算法
M步
E步
概率
似然
证据因子
联合
后验，成员值
先验
多元高斯分布混合
AIC
BIC
软聚类
硬聚类
聚类类型
 
 
 


--- Page 3 ---

Page 3  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
21.1 高斯混合模型 
高斯混合模型 (Gaussian Mixture Model, GMM) 是一种常用的无监督机器学习算法，它的核心思维是
——用多个高斯密度函数估计样本数据分布。高斯混合模型是一种概率模型，它假定所有数据点都是由
有限个参数未知的高斯分布混合产生。 
某种意义上讲，高斯混合模型是K 均值聚类的推广。高斯混合模型和K 均值聚类都是采用迭代方法
求解优化问题。K 均值利用簇质心，最小化簇内残差平方和SSE；而高斯混合模型利用簇质心和协方
差，最大化对数似然函数。 
此外，高斯混合模型和本书监督学习部分讲解的贝叶斯分类和高斯判别分析联系紧密。 
前文说过，高斯混合模型是若干个高斯分布混合；下面分别一元和二元高斯分布来介绍这以思想。 
 
一元高斯分布混合 
大家对一元高斯分布概率密度函数fX(x) 再熟悉不过： 
 
( )
2
1
1
exp
2
2
X
x
f
x






−
−


=










 
(1) 
其中，µ 为均值/期望值，σ 为标准差。对于一元高斯分布，给定µ 和σ 就确定分布形状。 
对于单一特征样本数据，高斯混合模型的意义就是利用若干一元高斯分布来描述样本分布。 
图 1 给出的是鸢尾花样本数据花萼长度和花萼宽度两个特征。分别观察这两个特征，可以发现用单
一高斯分布都不能准确描述数据的边际分布，但是组合三个高斯分布却可以描述数据特征分布。 
注意，对于无监督学习，样本数据没有标签，即并不知道样本数据的类别。高斯混合模型算法
通过一系列运算估计预测样本数据类别。 
通常，称高斯混合模型GMM 每一高斯分布为一个分量 (component)。对于一元高斯分布，高斯混合
分布算法难点就是确定每个分量各自的参数，µk和σk。 
本书前文在贝叶斯分类部分介绍过，根据全概率定理，C1, C2,…, CK为一组不相容分类，对样本空
间Ω 形成分割，下式成立： 
 
( )
(
)
,
1
Joint
,
K
X
Y X
k
k
f
x
f
C
x
=
= 
 
(2) 
根据贝叶斯定理，联合概率、似然概率、先验概率存在如下关系： 
 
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
Y X
k
k
Y
k
X Y
f
C
X
f
x C
p
C
=
 
(3) 


![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p003_i01.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p003_i02.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p003_i03.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p003_i04.png)

--- Page 4 ---

Page 4  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Petal length
Petal width
 
图 1. 用三个高斯一元分布描述样本数据边际分布 
 
将 (3) 代入 (2) 得到： 
 
( )
(
)
(
)
1
Prior
Likelihood
K
X
k
Y
k
X Y
k
f
x
f
x C
p
C
=
= 
 
(4) 
对于高斯混合模型GMM，
(
)
k
X Y
f
x C
为似然概率 (likelihood) 用高斯分布描述，
(
)
Y
k
p
C
 为先验概
率 (prior)，表达样本集合中Ck类样本占比。 
对于无监督学习，样本数据标签未知；因此，高斯混合模型GMM 迭代过程中，似然概率
(
)
k
X Y
f
x C
 和先验概率 
(
)
Y
k
p
C
不断估算更新，直到满足迭代停止条件。 
而对于有监督学习，样本标签数据已知，即Ck确定；比如，高斯朴素贝叶斯算法，直接就可以估算
似然概率
(
)
k
X Y
f
x C
 和先验概率 
(
)
Y
k
p
C
。 
对于单一特征样本数据，且K = 3，图 2 对应的边际分布 
(
)
Y
k
p
C
 可以用三个一元高斯分布叠加获
得： 
 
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
2
2
3
3
Prior
Prior
Prior
Likelihood
Likelihood
Likel
1
2
1
ihood
1
1
2
2
2
3
3
3
1
1
2
1
,
,
,
,
,
,
1
1
exp
exp
2
2
2
Y
C
X
Y
Y
Y
X Y
X
X Y
f
x
p
C
f
x C
p
C
f
x C
p
C
f
x C
N x
N x
N x
x
x












=
+
+




−
−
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
=
+
+
+
2
3
2
2
3
2
3
2
3
2
3
1
exp
2
2
2
C
C
x

















−




−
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






+
 
(5) 
如图 2 所示，μ1、μ2和μ3为期望值，描述三个正态分布质心位置；σ1、σ2和σ3为标准差，刻画三个
正态分布的离散程度；而先验概率α1、α2和α3给出三个正态分布对
( )
Xf
x 的贡献。 
 


![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i01.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i02.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i03.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i04.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i05.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i06.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i07.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i08.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i09.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i10.png)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p004_i11.png)

--- Page 5 ---

Page 5  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
α1fX|Y(x|C1) = α1N(μ1, σ1)
α2fX|Y(x|C2) = α2N(μ2, σ2)
α3fX|Y(x|C3) = α3N(μ3, σ3)
C1
C2
C3
2σ1
μ1
2σ2
μ2
2σ3
μ3
x
 
图 2. 三个一元高斯分布重要统计描述量 
 
令： 
 


1
2
3
1
2
3
1
2
3









=
θ
 
(6) 
三个一元高斯分布叠加产生的高斯混合分布记做 fX(x | θ)。 
 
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
1
|
1
2
|
2
3
|
3
|
,
,
,
Y
X Y
Y
X Y
Y
X Y
f x
p
C
f
x C
p
C
f
x C
p
C
f
x C
=
+
+
θ
θ
θ
θ  
(7) 
 
多元高斯分布混合 
下面考虑样本数据多特征情况。Ck类数据条件概率
(
)
|
X Y
k
f
x C
分布服从多元高斯分布： 
 
(
)
(
)
(
)
(
)
T
1
|
1
exp
2
2
k
k
k
D
Y
k
k
Xf
x C

−
=


−
−
−




x
μ
Σ
x
μ
Σ
 
(8) 
其中，D 为特征数量，即多元高斯分布维数；x 为列向量，μk为Ck类簇质心位置，即期望值/均值；Σk为
Ck类数据协方差矩阵，刻画正态分布离散程度和相关性。 
 
Petal length
Petal width
α1N(μ1, Σ1)
α3N(μ3, Σ3)
α2N(μ2, Σ2)
fX(x)
 
图 3. 三个二元高斯分布叠加描述鸢尾花数据分布 
 


--- Page 6 ---

Page 6  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 3 展示的鸢尾花花萼长度和宽度样本数据分布。显然，样本数据不适合用一个二元高斯分布，也
不能用两个二元高斯分布叠加得。但是，每个高斯分布描述一簇数据，采用三个高斯分布叠加就可以比
较准确的描述数据分布情况： 
 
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
(
)
(
)
1
2
3
1
1
1
2
2
2
|
3
3
1
|
1
2
3
2
3
|
3
|
,
,
,
,
,
,
,
,
,
Y
Y
Y
Y
Y
Y
C
C
C
f
p
C
f
C
p
C
f
C
p
C
f
C
N
N
N



=
+
+
=
+
+
χ
χ
χ
x θ
x
θ
x
θ
x
θ
x μ Σ
x μ
Σ
x μ
Σ
 
(9) 
定义参数θ 为： 
 


1
2
3
1
2
3
1
2
3



=
θ
μ
μ
μ
Σ
Σ
Σ
 
(10) 
再次强调，作为无监督学习，样本数据标签未知；高斯混合模型GMM 通过迭代求解优化问题，迭
代过程，参数θ 不断更新。当迭代收敛时，参数θ 更新变化平缓。因此，(10) 定义的θ，实际上是某一
轮迭代时参数估计的快照。 
 
后验概率 
根据贝叶斯定理，计算后验概率： 
 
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
|
|
|
|
1
,
,
,
,
,
Y
k
Y
Y
K
k
k
Y
k
Y
k
Y
k
Y
k
k
p
C
f
C
p
C
f
C
f
C
f
p
C
f
C
=
=
=

χ
χ
χ
χ
χ
x
θ
x
θ
x θ
x θ
x
θ
 
(11) 
由K 个高斯分布构造的混合分布函数如下所示： 
 
(
)
(
)
(
)
(
)
|
1
1
,
,
,
Y
k
Y
k
k
k
K
k
k
k
K
f
p
C
f
C
N

=
=
=
=


χ
χ
x θ
x
θ
μ
Σ
 
(12) 
其中，第i 个高斯分布参数有两个，分别是均值向量μk和协方差矩阵Σk。αk为混合系数，是混合成分的
先验概率，αi > 0。 
参数θ 定义为： 
 


,
,
   
1,2,...,
k
k
k
k
K

=
=
θ
μ
Σ
 
(13) 
K 个混合系数之和为1： 
 
1
1
k
K
k

=
=

 
(14) 
高斯混合模型，分量数量K 是一个用户输入值。本章后续会介绍如何选取合适分量数量K。 
 
三聚类 
假设数据聚类为C1、C2和C3三类，后验概率 
(
)
|
1
,
Yf
C
χ
x θ 、
(
)
|
2
,
Yf
C
χ
x θ 和 
(
)
|
3
,
Yf
C
χ
x θ 可以通过
下式获得： 


![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p006_i01.png)

--- Page 7 ---

Page 7  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
|
1
|
1
2
|
2
|
2
3
|
3
|
3
,
,
,
,
,
,
,
,
,
Y
Y
Y
Y
Y
Y
Y
Y
Y
p
C
f
C
f
C
f
p
C
f
C
f
C
f
p
C
f
C
f
C
f

=




=




=

χ
χ
χ
χ
χ
χ
χ
χ
χ
x
θ
x θ
x θ
x
θ
x θ
x θ
x
θ
x θ
x θ
 
(15) 
其中， 
 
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
1
|
1
2
|
2
3
|
3
,
,
,
,
Y
Y
Y
Y
Y
Y
f
p
C
f
C
p
C
f
C
p
C
f
C
=
+
+
χ
χ
χ
χ
x θ
x
θ
x
θ
x
θ  
(16) 
图 4 所示后验概率
(
)
|
1
,
Yf
C
χ
x θ 、
(
)
|
2
,
Yf
C
χ
x θ 和
(
)
|
3
,
Yf
C
χ
x θ 三曲面。比较这三个曲面高度便可以
确定预测聚类区域。高斯混合模型迭代过程，
(
)
|
1
,
Yf
C
χ
x θ 、
(
)
|
2
,
Yf
C
χ
x θ 和
(
)
|
3
,
Yf
C
χ
x θ 三曲面形状不
断变化，决策边界也不断变化。 
 
0
1
(
)
|
1
,
Yf
C
χ
x θ
(
)
|
2
,
Yf
C
χ
x θ
(
)
|
3
,
Yf
C
χ
x θ
 
图 4. GMM 模型下后验概率曲面 
 
给定无标记样本数据，可以采用高斯混合模型对数据进行聚类；类似贝叶斯分类，后验概率可以判
定聚类决策边界。因此高斯混合模型聚类这个问题的优化目标，便是找到满足条件的参数θ。 
下一节，我们将采用最大期望算法 (expectation maximization, EM)，简称EM 算法，解决这一问
题。而下一章将专门讲解最大期望算法。 
 
21.2 四类协方差矩阵 
多元高斯分布用来刻画Ck类数据条件概率fX|Y(x | Ck)；而多元高斯分布中，协方差矩阵Σk决定高斯
分布的形状。本书前文在高斯判别分析GDA 中介绍过六类GDA，这六类GDA 中协方差矩阵Σk各有特
点。 


--- Page 8 ---

Page 8  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
如表 1 总结，scikit-learn 工具包中sklearn.mixture 高斯混合模型支持四种协方差矩阵——tied 
(平移)、spherical (球面)、diag (对角)和full (完全)。 
tied 指的是，所有分量共享一个非对角协方差矩阵Σ；tied 类似第三类高斯判别分析。每个分量
PDF 等高线为大小相等旋转椭圆。根据本书前文分析，由于不同分量协方差相同，决策边界解析式二次
项消去；因此tied 对应的决策边界为直线。 
spherical 指的是，每个分量协方差矩阵Σk不同，但是每个分量Σk均为对角阵；且Σk对角元素
相同，即特征方差相同；spherical 类似第四类高斯判别分析。每个分量PDF 等高线为正圆。
spherical 对应的决策边界为圆形弧线。 
diag 指每个分量有各自独立的对角协方差矩阵，也就是Σk为对角阵，特征条件独立；但是对Σk对
角线元素大小不做限制。diag 对应第五类高斯判别分析。每个分量PDF 等高线正椭圆，diag 对应的
决策边界为正圆锥曲线。 
full 指每个分量有各自独立协方差矩阵，即对Σk不做任何限制。full 对应第六类高斯判别分
析。full 对应的决策边界为任意圆锥曲线。 
 
表 1. 根据方差-协方差矩阵特点将高斯混合模型分为4 类 
参数设置 
Σi 
Σi特点 
PDF 等高线 
决策边界 
tied (第三类)  
相同 
非对角阵 
任意椭圆 
直线 
spherical (第四类) 
不相同 
对角阵，对角线元素等值 
正圆 
正圆 
diag (第五类) 
对角阵 
正椭圆 
正圆锥曲线 
full (第六类) 
非对角阵 
任意椭圆 
圆锥曲线 
 
和K 均值聚类算法一样，高斯混合模型GMM 也需要指定K 值；高斯混合模型也是利用迭代求解优
化问题。不同的是，GMM 利用协方差矩阵，可以估算后验概率/成员值。GMM 的协方差矩阵有四种类
型，每种类型对应不同假设，获得不同决策边界类型。 
K 均值聚类可以看作是高斯混合模型一个特例。如图 5 所示，K 均值聚类对应的GMM 特点是，各簇
协方差矩阵Σk相同，Σk为对角阵，并且Σk主对角线元素相等。 
 


--- Page 9 ---

Page 9  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
µ1
µ2
µ3
 
图 5. K 均值聚类可以看作是高斯混合模型一个特例 
 
以鸢尾花数据为例 
下面，我们分别利用sklearn.mixture 四种协方差矩阵设置，比较鸢尾花数据的聚类结果。相
信读过《编程不难》的读者应该还记得图 6 ~ 图 9。 
图 6 中，GMM 的协方差矩阵设置为tied；容易发现获得的决策边界为直线，这是因为所有分量公
用一个非对角协方差矩阵。 
图 7 中，GMM 的协方差矩阵设置为spherical；对应的决策边界显然为三段圆弧构造。 
图 8 中，GMM 的协方差矩阵设置为diag；图 8 中椭圆弧线长度较短，不容易直接判断它们对应的
椭圆是否为正圆锥曲线。 
图 9 中，GMM 的协方差矩阵设置为full；决策边界为任意圆锥曲线。读者可以回顾本书高斯判别
分析中有关决策边界形态内容。 
另外，图 6 ~ 图 9 这四幅图中，还给出高斯分布椭圆等高线的半长轴和半短轴向量指向。 
此外，表 2 总结了sklearn.mixture.GaussianMixture() 函数协方差数据样式，请大家参
考。 
 


--- Page 10 ---

Page 10  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Sepal length (cm)
Sepal length (cm)
Sepal width (cm)
Sepal width (cm)
 
图 6. K 均值聚类，协方差矩阵为 'tied' 
 
Sepal length (cm)
Sepal length (cm)
Sepal width (cm)
Sepal width (cm)
 
图 7. K 均值聚类，协方差矩阵为 'spherical' 
 
Sepal length (cm)
Sepal length (cm)
Sepal width (cm)
Sepal width (cm)
 
图 8. K 均值聚类，协方差矩阵为 'diag' 


--- Page 11 ---

Page 11  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
Sepal length (cm)
Sepal length (cm)
Sepal width (cm)
Sepal width (cm)
 
图 9. K 均值聚类，协方差矩阵为 'full' 
 
表 2. sklearn.mixture.GaussianMixture() 函数协方差数据样式 
协方差类型 
数据形状 
可视化协方差矩阵 
'spherical' 
(n_components,) 
一维数组，簇协方差矩阵为对角阵，且每个簇本身的
对角元素相同 
n_components 代表簇维度 
 
'tied' 
(n_features, n_features) 
二维数组，完整协方差矩阵 
不同簇共享一个协方差矩阵 
n_features 代表特征维度 
 
'diag' 
(n_components, n_features) 
二维数组，簇协方差矩阵为对角阵 
 
'full' 
(n_components, n_features, n_features) 
三维数组，协方差矩阵没有限制 
 
 
代码Bk7_Ch21_01.ipynb 完成本节分类问题。我们在《编程不难》讲过这段代码中的核心
语句，请大家自行回顾学习。 
 


--- Page 12 ---

Page 12  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
图 10 所示为用Streamlit 搭建的展示GMM 种不同的协方差矩阵设置的App。读过《编程不难》的读者
应该对这个App 很熟悉了，请大家自行回顾学习。 
 
 
图 10. 展示GMM 种不同的协方差矩阵设置的App，Streamlit 搭建  |  
Streamlit_Bk7_Ch21_02.py 
 
21.3 分量数量 
前文介绍，高斯混合模型GMM 的分量数量K 是用户输入值。选取合适K 值，对于GMM 聚类效果
至关重要。本节介绍采用AIC 和BIC 选择高斯混合模型分量数量。 
 
赤池信息量准则 
本册前文讲解回归分析时介绍过AIC 和BIC。AIC 为赤池信息量准则 (Akaike information criterion, 
AIC)，定义如下： 
 
( )
Penalty
AIC
2
2ln
K
L
=
−
 
(17) 
其中，K 是分量数量，即聚类数量；L 是似然函数。 
Scikit-learn 工具包中AIC 计算形式稍有不同。AIC 鼓励数据拟合的优良性；但是，尽量避免出现过
度拟合。(17) 中2K 项为惩罚项 (penalty)。 
 
贝叶斯信息准则 
贝叶斯信息准则 (Bayesian Information Criterion, BIC) 也称施瓦茨信息准则 (Schwarz information 
criterion, SIC)，定义如下： 
 
( )
( )
Penalty
BIC
ln
2ln
K
n
L
=
−
 
(18) 


![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p012_i01.jpeg)

![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p012_i02.png)

--- Page 13 ---

Page 13  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
其中，n 为样本数据数量。BIC 的惩罚项比AIC 大。 
图 11 所示为三簇数据构成的样本数据。采用高斯混合模型聚类算法，K 取不同值 (K = 1, 2, …, 6)，
协方差矩阵分别采用前文介绍的四种设置——tied (平移)、spherical (球面)、diag (对角)和
full (完全)。对于这24 种组合，我们取出对应模型AIC 和BIC 结果。 
图 12 所示为AIC 随协方差形状和分量数变化直方图。图 13 所示为BIC 随协方差形状和分量数变化
直方图。可以发现，24 种设置组合中，spherical (球面) 和 K = 3 参数组合对图 11 所示样本数据聚类
效果最好。 
 
 
图 11. 三簇数据构成的样本数据 
 
5500
5000
4500
4000
AIC
Cov type
Spherical
Tied
Diag
Full
1
2
3
4
5
6
K, number of clusters
 
图 12. AIC 随协方差形状和分量数变化 
 


--- Page 14 ---

Page 14  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Cov type
Spherical
Tied
Diag
Full
6000
5500
5000
4500
4000
BIC
1
2
3
4
5
6
K, number of clusters
 
图 13. BIC 随协方差形状和分量数变化 
 
 
代码Bk7_Ch21_02.ipynb 绘制本节图像。 
 
21.4 硬聚类和软聚类 
本书朴素贝叶斯分类算法中提到，后验概率相当于成员值。硬聚类 (hard clustering) 指的根据成员值
大小，决策边界清楚划定；但是软聚类 (soft clustering) 则设定缓冲带，当后验概率/成员值在这个缓冲带
内，样本数据没有明确的聚类。这样，软聚类的决策边界不再“泾渭分明”，而变成了一条宽带。 
给定如图 14 所示450 个样本数据。利用高斯混合模型算法获得fY|χ(C1 | x) 和fY|χ(C2 | x) 两后验概率曲
面，如图 15 所示。 
 
 
图 14. 样本数据 


--- Page 15 ---

Page 15  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
如图 15 所示，以成员值大小排列这450 个样本数据；对于二聚类问题，硬聚类以后验概率0.5 为分
界线。当fY|χ(C1 | x) = 0.5 对应着决策边界；当fY|χ(C1 | x) > 0.5，x 被聚类到C1簇；当fY|χ(C1 | x) < 0.5，x 被
聚类到C2簇。 
0.2
0.4
0.6
0.8
1.0
0.0
0.2
0.4
0.6
0.8
1.0
0.0
x1
x1
x2
x2
0.2
0.4
0.6
0.8
1.0
0.0
(a)
(b)
fY|χ(C1 | x) 
fY|χ(C2 | x) 
 
图 15. fY|χ(C1 | x) 和fY|χ(C2 | x) 两后验概率曲面 
软聚类 
而对于软聚类，后验概率在一段阈值内，比如 [0.3, 0.7]，数据没有明确的分类。图 17 所示为聚类结
果，加黑圈的样本数据，位于“决策带”之内，没有明确预测分类。 
 
0.0
0.2
0.4
0.6
0.8
1.0
Posterior/membership score
Membership score, [0.3, 0.7]
Membership score, [0.3, 0.7]
Soft clustering
Clustered into C2
Clustered into C1
 
图 16. 成员值与软聚类 
 


![图](.././Book7_Images/Book7_Ch21_高斯混合模型/Book7_Ch21_高斯混合模型_p015_i01.png)

--- Page 16 ---

Page 16  |  Chapter 21 高斯混合模型  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
图 17. 软聚类分区和决策带 
 
高斯混合模型是一种概率模型，用于对多维数据进行建模和聚类。它将一个数据集看作由多个多元
高斯分布的线性组合构成，每个多元高斯分布代表着一个簇，而簇的个数是由用户指定的。 
GMM 通过最大化似然函数来估计参数，其中参数包括每个高斯分布的均值、方差和系数 (即每个高
斯分布在总分布中的占比)。在训练结束后，GMM 可以用于聚类、密度估计和生成新的数据点。与 k-
means 算法相比，GMM 具有更强的建模能力和更大的灵活性，但其计算复杂度更高。 
GMM 的参数估计通常使用最大期望算法EM 完成，下一章专门介绍EM。本章和下一章共用一个
思维导图。 
 

