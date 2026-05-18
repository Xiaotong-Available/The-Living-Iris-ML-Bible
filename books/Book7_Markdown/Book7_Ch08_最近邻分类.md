# Book7_Ch08_最近邻分类


--- Page 1 ---

Page 1  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
8 
k-nearest neighbors algorithm 
k 最近邻分类 
小范围投票，少数服从多数 
 
 
如果一台计算机能够欺骗人类，让人类相信它也是人类一员；那么，这台计算机值得被称作智能机器。 
A computer would deserve to be called intelligent if it could deceive a human into believing that it was human. 
—— 艾伦·图灵 (Alan Turing)  |  英国计算机科学家、数学家，人工智能之父  |  1912 ~ 1954 
 
 
◄ 
enumerate() 函数用于将一个可遍历的数据对象，比如列表、元组或字符串等，组合为一个索引序列，同时列出数据和
数据下标，一般用在for 循环当中 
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
numpy.diag() 如果A 为方阵，numpy.diag(A) 函数提取对角线元素，以向量形式输入结果；如果a 为向量，
numpy.diag(a) 函数将向量展开成方阵，方阵对角线元素为a 向量元素 
◄ 
numpy.linalg.inv() 计算逆矩阵 
◄ 
numpy.linalg.norm() 计算范数 
◄ 
numpy.linspace()产生连续均匀向量数值 
◄ 
numpy.meshgrid() 创建网格化数据 
◄ 
numpy.r_() 按行叠加两个矩阵 
◄ 
numpy.ravel() 将矩阵扁平化 
◄ 
sklearn.neighbors.KNeighborsClassifier 为k-NN 分类算法函数；函数常用的mehods 为fit(X, y) 和 
predit(q)；fit(X, y)用来加载样本数据，predit(q)用来预测查询点q 的分类 
◄ 
sklearn.neighbors.NearestCentroid 最近质心分类算法函数 
 


--- Page 2 ---

Page 2  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
算法
原理
算法流程
优化问题
分类
近邻数量k影响投票结果
k最近邻分类
二分类
三分类
投票权重
最近质心分类器 
 
 
 
 


--- Page 3 ---

Page 3  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
8.1 k 近邻分类原理：近朱者赤，近墨者黑 
k 近邻算法 (k-nearest neighbors algorithm, k-NN) 是最基本监督学习方法之一。这种算法的优点是简
单易懂，不需要训练过程，对于非线性分类问题表现良好。 
然而，它也存在一些缺点，例如需要大量存储训练集、预测速度较慢、对于高维数据容易出现维数
灾难等。此外，在选择k 值时需要进行一定的调参工作，以保证算法的准确性和泛化能力。 
注意，k-NN 中的k 指的是“近邻”的数量。 
 
原理 
k-NN 思路很简单——“近朱者赤，近墨者黑”。更准确地说，小范围投票，少数服从多数 (majority 
rule)，如图 1。 
Neighborhood
 
图 1. k 近邻分类核心思想——小范围投票，少数服从多数 
 
算法流程 
给定样本数据X (x(1), x(2), …, x(n))，分别对应已知标签y (y(1), y(2), …, y(n))。查询点 (query point) q 标签
未知，待预测分类。 
k-NN 近邻算法流程如下： 
◄ 计算样本数据X 任意一点x 和查询点q 距离； 
◄ 找X 中距离查询点q 最近的k 个样本，即k 个“近邻”； 
◄ 根据k 个邻居已知标签，直接投票或加权投票；k 个邻居出现数量最多的标签即为查询点q 预测分类
结果。 
 
优化问题 


--- Page 4 ---

Page 4  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
用公式表示，k-NN 算法的优化目标如下， 预测分类 (predicted classification) ˆy ： 
 
( )
( )
(
)
( )
ˆ
arg max
k
i
k
C
i kNN
y
I y
C

=
=

q
q
 
(1) 
其中，kNN(q)为查询点q 近邻构成的集合，Ck为标签为Ck的样本数据集合，k = 1, 2, …, K。I 为指示函
数 (indicator function)，表示“一人一票”；当y(i) = Ck 成立时，I = 1；否则，I = 0。 
下面以二分类为例，和大家讲解如何理解k-NN 算法。 
8.2 二分类：非红，即蓝 
 
平面可视化 
假设，数据X 有两个特征，即D = 2；X 两个特征分别为x1和x2。也就是说，在x1x2平面上，X 的
第一列数值为横坐标，X 的第二列数值为纵坐标。 
y 有两类标签K = 2，即C1和C2；红色 ● 表示C1，蓝色 ● 表示C2。 
X 和y 数据形式及平面可视化如图 2 所示。 
显然这是个二分类 (binary classification, bi-class classification) 问题，查询点 q 的分类可能是C1 (红色 
●)，或者C2 (蓝色 ●)。 
Column
Row
1
1
2
3
n
n 1
n 2
x(1)
x(2)
x(3)
...
...
...
...
x(i)
x(n 2)
x(n 1)
x(n)
x1
x2
X
y
y(1)
y(2)
y(3)
...
...
y(i)
y(n 2)
y(n 1)
y(n)
(x(i), y(i))
  Class 1, C1         Class 2, C2
x1
x2
Query point, q
i
2
 
图 2. 两特征 (D = 2) 含标签样本数据可视化 
 
四个近邻投票 
对于二分类问题，即K = 2，(1) 可以写成： 


--- Page 5 ---

Page 5  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
( )
(
)
( )
1
2
1
2
,
ˆ
max
,
i
i
C C
i kNN
i kNN
y
I y
C
I y
C






=
=
=








q
q
q
 
(2) 
在图 3 所示平面上，× 为查询点q，以行向量表达。 
如果设定“近邻”数量 k = 4，以查询点q 为圆心圈定的圆形“近邻社区”里有4 个样本数据点 (x(1)、
x(2)、x(3) 和 x(4))。4 个点中，样本点x(1) 距离查询点q 距离d1最近，样本点x(4) 距离查询点q 距离d4最
远。 
显然，查询点q 近邻社区中四个查询点中，投票为“三比一”——3 个“近邻”标签为C1 (红色 ●)，1 个
“近邻”标签为C2 (蓝色 ●)。也就是： 
 
( )
(
)
( )
( )
(
)
( )
1
2
3
1
i
i kNN
i
i kNN
I y
C
I y
C


=
=
=
=


q
q
 
(3) 
Query point, Q
d4
d3
d2
d1
Neighborhood set, kNN, k = 4
x(4)
x(3)
x(2)
  Class 1, C1         Class 2, C2
x(1)
q
 
图 3. k 近邻原理 
将具体分类标签带入 (2)，可以得到： 
 
( )
(
)
(
)


1
2
1
2
1
,
ˆ
max 3
,1
C
C
C C
y
C
=
=
q
 
(4) 
由于近邻不分远近，投票权相同。图 3 中距离线段线宽代表投票权。少数服从多数，在k = 4 的条件
下，红色 ● “胜出”！因此，查询点q 的预测分类为C1 (红色 ●)。 
需要引起注意的是，近邻数量k 是自定义输入；观察图 3 可以发现，当k 增大时，查询点q 的预测分
类可能会发生变化。 
下一节将会讨论近邻数量k 如何影响分类预测结果。 
 
使用函数 


--- Page 6 ---

Page 6  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
sklearn.neighbors.KNeighborsClassifier 为Scikit-learn 工具包k-NN 分类算法函数。函
数默认的近邻数量n_neighbors 为5，默认距离度量metric 为欧氏距离 (Euclidean distance)。这个
函数常用的methods 为fit(X, y) 和 predit(q)；fit(X, y)用来拟合样本数据，predit(q)用来
预测查询点q 的分类。 
《数据有道》专门总结机器学习中常见距离度量。 
 
8.3 三分类：非红，要么蓝，要么灰 
鸢尾花分类问题为三分类问题，即K = 3。图 4 每个圆点 ● 代表一个数据点。其中，● 代表分类为
setosa (C1, y = 0)，● 代表 versicolor (C2, y = 1)，● 代表virginica (C3, y = 2)。 
图 4 所示为利用KNeighborsClassifier 获得的鸢尾花分类结果。输入数据选取鸢尾花数据2
个特征——花萼长度 x1，和花萼宽度x2。用户输入的近邻数量n_neighbors 为4。请大家注意，图 4
平面一些位置数据点存在叠合，也就是说一个圆点代表不止一个数据点。 
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
kNN classifier (k = 4, weights = 'uniform') 
Setosa, C1
Versicolor, C2
Virginica, C3 
Decision boundary
Decision boundary
4.5
5.0
5.5
6.0
6.5
7.0
7.5
8.
Sepal length, x1 (cm)
 
图 4. k 近邻分类，k = 4，采用2 个特征 (花萼长度 x1，和花萼宽度x2) 分类三种鸢尾花 
注意，欧几里德距离，也称欧氏距离，是最常见的距离度量，本章出现的距离均为欧氏距离。
此外，本节利用直接投票 (等权重投票)，而本章第三节将讲解加权投票原理。 
 
决策边界 


--- Page 7 ---

Page 7  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 4 中深蓝色曲线为决策边界 (decision boundary)。如果决策边界是直线、平面或超平面，那么这个
分类问题是线性的，分类是线性可分的；否则，分类问题非线性。图 4 所示k-NN 算法决策边界杂乱无
章，肯定是非线性，甚至不可能用某个函数来近似。 
很多分类算法获得的决策边界都可以通过简单或者复杂函数来描述，比如一次函数、二次函数、二
次曲线等等；这类模型也称参数模型 (parametric model)。与之对应的是，类似k-NN 这样的学习算法得
到的决策边界为非参数模型 (non-parametric model)。 
k-NN 基于训练数据，更准确地说是把训练数据以一定的形式存储起来完成学习任务，而不是泛化
得到某个解析解进行数据分析或预测。 
所谓泛化能力 (generalization ability) 是指机器学习算法对全新样本的适应能力。适应能力越强，泛
化能力越强；否则，泛化能力弱。 
举个简单例子解释“泛化能力弱”这一现象；一个学生平时做了很多练习题，每道练习题目都烂熟于
心；这个学生虽然刻苦练习，可惜他就题论题，不能举一反三，考试做新题时，分数总是很低。 
每当遇到一个新查询点，k-NN 分类器分析这个新查询点与早前存储样本数据的关系，并据此把一
个预测分类值赋给新查询点。值得注意的是，这些样本数据是以树形结构存储起来，常见的算法是kd
树。 
提醒大家注意，学习每一种学习算法时，注意观察决策边界形状特点，并总结规律。 
代码Bk7_Ch08_01.ipynb 可以用来实现本节分类问题，并绘制图 4。下面聊聊其中关键语句。 
# 近邻数量
k_neighbors = 4
    
# kNN分类器
clf = neighbors.KNeighborsClassifier(k_neighbors)
# 拟合数据
clf.fit(X, y)
# 查询点
q = np.c_[xx1.ravel(), xx2.ravel()];
# 预测
y_predict = clf.predict(q)
# 规整形状
y_predict = y_predict.reshape(xx1.shape)
a
b
c
d
e
f
 
代码 1. 用sklearn.neighbors.KNeighborsClassifier()分类  |  
Bk7_Ch08_01.ipynb 
 
a 定义近邻的数量为4，请大家尝试其他近邻数量。 
b 用sklearn.neighbors.KNeighborsClassifier()创建kNN 分类对象。 
c 调用kNN 分类对象，并拟合数据。 
d 这句话将网格坐标转化为二维数组。 
e 对网格数据进行分类预测。 


--- Page 8 ---

Page 8  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
f 将预测结果规整为和网格数据相同形状，以便于后续可视化。 
 
8.4 近邻数量k 影响投票结果 
近邻数量k 为用户输入值，而k 值直接影响查询点分类结果；因此，选取合适k 值格外重要。本节
和大家探讨近邻数量k 对分类结果影响。 
图 5 所示为k 取四个不同值时，查询点q 预测分类结果变化情况。如图 5 (a) 所示，当 k = 4 时，查
询点q 近邻中，3 个近邻为 ● (C1)，1 个近邻为 ● (C2)；采用等权重投票，查询点q 预测分类为● (C1)。 
当近邻数量k 提高到8 时，近邻社区中，4 个近邻为 ● (C1)，4 个近邻为 ● (C2)，如图 5 (b) 所示；等
权重投票的话，两个标签各占50%。因此k = 8 时，查询点q 恰好在决策边界上。 
如图 5 (c) 所示，当 k = 12 时，查询点q 近邻中5 个为 ● (C1)，7 个为 ● (C2)；等权重投票条件下，
查询点q 预测标签为 ● (C2)。当 k = 16 时，如图 5 (d) 所示，查询点q 预测标签同样为 ● (C2)。 
k-NN 算法选取较小的k 值虽然能准确捕捉训练数据的分类模式；但是，缺点也很明显，容易受到噪
声影响。 
(a) k = 4;   C1 (3/4, 75%);    C2 (1/4, 25%)
(b) k = 8;   C1 (4/8, 50%);    C2 (4/8, 50%)
(c) k = 12;   C1 (5/12, 41.67%);    C2 (7/12, 58.33%)
(d) k = 16;   C1 (6/16, 37.5%);    C2 (10/16, 62.5%)
Neighborhood, k = 4
Neighborhood, k = 8
Neighborhood, k = 12
Neighborhood, k = 16
Query point, q
 


--- Page 9 ---

Page 9  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 5. 近邻数量k 值影响查询点的分类结果 
 
影响决策边界形状 
图 6 所示为k 选取不同值时对鸢尾花分类影响。观察图 6 四副子图可以发现，当k 逐步增大时，局
部噪音样本对边界的影响逐渐减小，边界形状趋于平滑。 
较大的k 是会抑制噪声的影响，但是使得分类界限不明显。举个极端例子，如果选取k 值为训练样
本数量，即k = n，采用等权重投票，这种情况不管查询Bk7_Ch08_04 点q 在任何位置，预测结果仅有
一个。这种训练得到的模型过于简化，忽略样本数据中有价值的信息。 
 
4.5
5.0
5.5
6.0
6.5
7.0
7.5
8.0
Sepal length, x1 (cm)
(a) kNN classifier (k = 4, weights = 'uniform') 
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
4.5
5.0
5.5
6.0
6.5
7.0
7.5
8.0
Sepal length, x1 (cm)
(b) kNN classifier (k = 8, weights = 'uniform') 
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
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
(c) kNN classifier (k = 12, weights = 'uniform') 
(d) kNN classifier (k = 16, weights = 'uniform') 
Setosa, C1
Versicolor, C2
Virginica, C3 
 
图 6. k-NN，k 选取不同值时对鸢尾花分类影响 
图 7 所示为用Streamlit 搭建的App 展示k 对kNN 聚类结果影响。 
 


--- Page 10 ---

Page 10  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
图 7. 展示k 对kNN 聚类结果影响的App，Streamlit 搭建  |  
Streamlit_Bk7_Ch08_02.py 
 
 
代码Streamlit_Bk7_Ch08_02.py 搭建图 7 所示App，请大家自行学习。 
 
8.5 投票权重：越近，影响力越高 
本章前文强调，在“近邻社区”投票时，采用的是“等权重”方式；也就是说，只要在“近邻社区”之内，
无论距离远近，一人一票，少数服从多数。 
前文k 近邻分类函数，默认等权重投票，默认值 weights = 'uniform'。但是，很多k 近邻分
类问题采用加权投票则更有效。 
如图 8 所示，每个近邻的距离线段线宽wi代表各自投票权重。距离查询点越近的近邻，投票权重wi
越高；相反，越远的近邻，投票权重wi越低。 
对应的优化问题变成： 
 
( )
( )
(
)
( )
ˆ
arg max
k
i
i
k
C
i kNN
y
w I y
C

=

=

q
q
 
(5) 
sklearn.neighbors.KNeighborsClassifier 函数中，可以设定投票权重与查询点距离成反比，
weights = 'distance'。 
 


![图](.././Book7_Images/Book7_Ch08_最近邻分类/Book7_Ch08_最近邻分类_p010_i01.jpeg)

--- Page 11 ---

Page 11  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Query point, Q
d4
d3
d2
d1
Neighborhood, k = 4
x(4)
x(3)
x(2)
q
  Class 1, C1         Class 2, C2
x(1)
w4
w3
w1
w2
 
图 8. k 近邻原理，加权投票 
 
此外，近邻投票权wi还可以通过归一化 (normalization) 处理，如下式： 
 
(
)
(
)
(
)
NN
NN
NN
max
max
min
i
i
d
d
w
d
d
−
=
−
 
(6) 
dNN为所有近邻距离构成的集合，max(dNN) 和 min(dNN) 分别计算得到近邻距离最大和最小值。加权
投票权重还可以采用距离平方的倒数，这种权重随着距离增大衰减越快。 
使用scikit-learn 的kNN 分类器时，大家可以自定义加权投票权重函数。 
 
决策边界 
图 9 所示为，近邻数量为 k = 50 条件下，weights = 'distance'时，k 近邻分类算法获得决策边
界。 
 


--- Page 12 ---

Page 12  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
kNN classifier (k = 50, weights = 'distance') 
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
 
图 9. k = 50 时，鸢尾花分类决策边界，投票权重与查询点距离成反比 
 
8.6 最近质心分类：分类边界为中垂线 
最近质心分类器 (Nearest Centroid Classifier, NCC) 思路类似k-NN。 
本章前文讲过，k-NN 以查询点为中心，圈定k 个近邻，近邻投票。而最近质心分类器，先求解得到
不同类别样本数据簇质心位置µm (m = 1, 2, …, K)；查询点q 距离哪个分类质心越近，其预测分类则被划
定为这一类。因此，最近质心分类器不需要设定最近邻数量k。 
《矩阵力量》第22 章已经讨论过数据质心 (centroid) 这个概念，它的具体定义如下： 
 
(
)
( )
1
count
k
k
i C
k
i
C

=

μ
x
 
(7) 
其中，count() 计算某个标签为Ck的子集样本数据点的数量。 
注意，上式假定
( )i
x
和µk均为列向量。 
 
分类函数 
Python 工具包完成最近质心分类的函数为sklearn.neighbors.NearestCentroid。图 10 所示
为通过最近质心分类得到的鸢尾花分类决策边界。图 10 中µ1、µ2和µ3三点分别为 ● setosa (C1, y = 0)、● 
versicolor (C2, y = 1)和 ● virginica (C3, y = 2) 的质心所在位置。 
大家可能已经发现，图 10 中每段决策边界就是两个质心的中垂线！ 


--- Page 13 ---

Page 13  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
《矩阵力量》第19 章讲解过中垂线，请大家回顾。 
 
µ1
Decision Boundary, III
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
4.5
5.0
5.5
6.0
6.5
7.0
7.5
8.0
Sepal length, x1 (cm)
Decision Boundary, II
Decision Boundary, I
µ2
µ3
Setosa, C1
Versicolor, C2
Virginica, C3 
 
图 10. 鸢尾花分类决策边界，最近质心分类 
 
图解原理 
图 11 所示为最近质心分类器边界划分原理图。 
平面上，A 和B 两点中垂线上每一点距离A 和B 相等。中垂线垂直于AB 线段，并经过AB 线段中
点。图 11 中决策边界无非就是，µ1、µ2和µ3三个质心点任意两个构造中垂线。 
如图 11 所示，为了确定查询点q 的预测分类，计算q 到µ1、µ2和µ3三个质心点距离度量。比较
AQ、BQ 和CQ 三段距离长度，发现CQ 最短，因此查询点q 预测分类为 ● virginica (C3)。 
图 11 有专门的名字——沃罗诺伊图 (Voronoi diagram)。本书将会在K 均值聚类一章介绍。 
 


--- Page 14 ---

Page 14  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
µ2
µ3
Query point
CQ
Setosa, C1
Versicolor, C2
Virginica, C3 
µ1
l1
l2
l3
 
图 11. 最近质心分类决策边界原理 
 
收缩阈值 
sklearn.neighbors.NearestCentroid 函数还提供收缩阈值 (shrink threshold)，获得最近收
缩质心 (nearest shrunken centroid)。说的通俗一点，根据收缩阈值大小，每个类别数据质心向样本数据总
体质心µX靠拢。图 12 展示的是随着收缩阈值不断增大，分类数据质心不断向µX靠拢，分类边界不断变
化的过程。 
NearestCentroid 函数定义收缩阈值如何工作。对此感兴趣的话，大家可以自行打开
NearestCentroid 函数，查找if self.shrink_threshold:对应的一段。 
 
代码Bk7_Ch08_03.ipynb 绘制图 12 所示四幅图像。 
 
 


--- Page 15 ---

Page 15  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
(a) NCC, shrink threshold = None
(b) NCC, shrink threshold = 2
(c) NCC, shrink threshold = 5
(d) NCC, shrink threshold = 8
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, x2 (cm)
µX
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
5.0
5.5
6.0
6.5
7.0
7.5
8.0
Sepal length, x1 (cm)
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
5.0
5.5
6.0
6.5
7.0
7.5
8.0
Sepal length, x1 (cm)
Setosa, C1
Versicolor, C2
Virginica, C3 
 
图 12. 收缩阈值增大对决策边界影响 
 
8.7 k-NN 回归：非参数回归 
本章前文的k-NN 分类算法针对离散标签，比如C1 (红色 ●) 和C2 (蓝色 ●)。当输出值y 为连续数据
时，监督学习便是回归问题。本节讲解如何利用k-NN 求解回归问题。 
对分类问题，一个查询点的标签预测是由它附近k 个近邻中占多数的标签决定；同样，某个查询点
的回归值，也是由其附近k 个近邻的输出值决定。 
采用等权重条件下，查询点q 回归值ˆy 可以通过下式计算获得： 
 
( )
( )
( )
1
ˆ
i
i kNN
y
y
k 
=

q
q
 
(8) 
其中，kNN(q) 为查询点q 的k 个近邻构成的集合。 
 
举个例子 


--- Page 16 ---

Page 16  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
如图 13 所示，当 k = 3 时，查询点Q 附近三个近邻x(1)、x(2) 和x(3) 标记为蓝色 ●。这三个点对应的连
续输出值分别为y(1)、y(2) 和y(3)。根据 (8) 计算y(1)、y(2) 和y(3) 平均值，得到查询点回归预测值ˆy ： 
 
( )
( )
( )
( )
(
)
(
)
1
2
3
1
1
ˆ
5
3
4
4
3
3
y
y
y
y
=
+
+
=
+ +
=
q
 
(9) 
 
Neighborhood, k = 3
x(3)
y(2)
y(3)
d3
d2
x(2)
y(1)
d1
x(1)
x1
y
y(1) = 5
Q
y(3) = 4
y(2) = 3
 
图 13. k-NN 回归算法原理 
 
函数 
sklearn.neighbors.KNeighborsRegressor 函数完成k-NN 回归问题求解。默认等权重投
票，weights = 'uniform'。 
如果k-NN 回归中考虑近邻投票权重，查询点q 回归值ˆy 可以通过下式计算获得： 
 
( )
( )
( )
( )
1
ˆ
i k
i
NN
i kN
i
i
N
y
w y
w


=


q
q
q
 
(10) 
类似k-NN 分类，weights = 'distance'设置样本数据权重与到查询点距离成反比。 
图 14 所示为利用k-NN 回归得到的不同种类鸢尾花花萼长度 x1和花萼宽度x2回归关系。花萼宽度
x2相当于 (10) 中y。图 14 (a) 采用等权重投票，图 14 (b) 中投票权重与查询点距离成反比。 
 


--- Page 17 ---

Page 17  |  Chapter 8 k 最近邻分类  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
Sepal length, x (cm)
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, y (cm)
(b) kNN regressor, k = 8, weights = 'distance'
4.5
5.0
5.5
6.0
6.5
7.0
7.5
8.0
Sepal length, x (cm)
4.5
4.0
3.5
3.0
2.5
2.0
Sepal width, y (cm)
(a) kNN regressor, k = 8, weights = 'uniform'
Setosa, C1
Versicolor, C2
Virginica, C3 
 
图 14. k-NN 回归，不同种类鸢尾花花萼长度和花萼宽度回归关系 
 
 
代码Bk7_Ch08_04.ipynb 完成k-NN 回归，并绘制图 14 两幅图像。 
 
 
本章探讨最简单的监督学习方法之一——最近邻k-NN。最近邻方法可以用于分类问题，也可以用
于回归问题。本书后文将介绍如何用最近邻k-NN 完成回归任务。使用k-NN 算法时，要注意近邻k 值选
择、距离度量，以及是否采用加权投票。 
此外，最近质心分类NCC 可以看做k-NN 的简化版本，NCC 利用某一类成员质心表示该类别数
据，不需要用户提供近邻数量k 值，决策边界为中垂线。 
最近邻这一思路是很多其他机器学习算法的基础，比如DBSCAN (Density-Based Spatial Clustering 
of Applications with Noise)、流形学习 (manifold learning) 和谱聚类 (spectral clustering) 也是基于最近邻思
想。 
本章给出的例子中距离度量均为欧氏距离；而实际应用中，距离度量种类繁多，需要大家理解不同
距离度量的具体定义以及优缺点。 
 

