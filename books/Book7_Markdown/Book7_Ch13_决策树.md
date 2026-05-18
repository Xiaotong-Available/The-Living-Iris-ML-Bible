# Book7_Ch13_决策树


--- Page 1 ---

Page 1  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
13 
Decision Tree 
决策树 
数据纯度越高，不确定度越低，信息熵越小 
 
 
热力学两个基本定理是整个宇宙的基本规律：1. 宇宙能量守恒；2. 宇宙的熵不断增大。  
The fundamental laws of the universe which correspond to the two fundamental theorems of the mechanical 
theory of heat. 
1. The energy of the universe is constant. 
2. The entropy of the universe tends to a maximum. 
—— 鲁道夫·克劳修斯 (Rudolf Clausius)  |  德国物理学家  |  1822 ~ 1888 
 
 
◄ 
matplotlib.pyplot.contour() 绘制等高线线图 
◄ 
matplotlib.pyplot.contourf() 绘制填充等高线图 
◄ 
numpy.meshgrid() 创建网格化数据 
◄ 
seaborn.scatterplot() 绘制散点图 
◄ 
sklearn.datasets.load_iris() 加载鸢尾花数据集 
◄ 
sklearn.tree.DecisionTreeClassifier 决策树分类函数 
◄ 
sklearn.tree.plot_tree 绘制决策树树形 
 


--- Page 2 ---

Page 2  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
决策树
树形结构
节点
内部结点 
叶结点 
子树
左子树
右子树
根结点 
优化问题
信息增益 
基尼指数 
信息熵
决策边界
最大叶节点
最大深度
深度
 
 
 


--- Page 3 ---

Page 3  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
13.1 决策树：可以分类，也可以回归 
决策树分类算法是一种常用的机器学习算法，通过构建树形结构来对数据进行分类。决策树分类算
法具有易解释、易理解和易实现的优点，但在处理复杂问题时可能会出现过拟合的问题。因此，可以采
用剪枝等技术来提高决策树的泛化能力。 
 
决策树结构 
决策树 (decision tree) 类似《数学要素》第20 章介绍的二叉树 (binomial tree)。如图 1 所示，决策树
结构主要由结点 (node) 和子树 (branch) 构成；结点又分为根结点 (root node)、内部结点 (internal node) 和
叶结点 (leaf node)。其中，内部节点又叫母节点 (parent node)，叶节点又叫子节点 (child node)。 
每一个根节点和内部结点可以生长出一层二叉树，其中包括左子树 (left branch) 和右子树 (right 
branch)；构造子树的过程也是将结点数据划分为两个子集的过程。 
图 1 所示树形结构有4 个叶节点。请大家格外注意叶节点数目；决策树算法可以输入最大叶节点数
量 (maximum leaf nodes)，控制决策树大小，也称剪枝 (pruning)。 
此外，深度 (depth) 也可以控制树形大小，所谓深度就是二叉树的层数。比如，图 1 除了根节点之外
二叉树有三层，所以深度为3。深度也是决策树函数用户输入量之一。 
 
Root node
Leaf node
Leaf node
Internal node
Internal node
Leaf node
Binary split
Directed edge
Depth = 1
Depth = 2
Depth = 3
 
图 1. 决策树树形结构 
 
如何用决策树分类 
下面展开讲解决策树如何分类。 
图 2 展示的决策树第一步划分：样本数据中x1 ≥ a，被划分到右子树；样本数据中x1 < a，被划分到
左子树。经过第一步二叉树划分，原始数据被划分为A 和B 两个区域。A 区域以红色 ● (C1) 为主，B 区
域以蓝色 ● (C2) 为主。 
 


--- Page 4 ---

Page 4  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
x1 < a
x1   a
B
  Class 1, C1         Class 2, C2
x1
x2
x1 = a
A
 
图 2. 决策树第一步划分 
 
图 3 所示为图 2 右子树内部结点生长出一个新的二叉树。样本数据中x2 ≥ b，被划分到右子树；样本
数据中x2 < b，被划分到左子树。经过第二步二叉树划分，A 被划分为C 和D 两个区域。C 区域以红色 
● (C1) 为主，D 区域以蓝色 ● (C2) 为主。 
 
x1   a
x1 < a
x2   b
x2 < b
  Class 1, C1         Class 2, C2
x1
x2
x2 = b
B
C
D
 
图 3. 决策树第二步划分 
 
决策树分类算法有自己独特的优势。决策树的每个节点可以生长成一颗二叉树，这种基于某一特征
的二分法很容易解释。此外，得到的决策树很方便可视化，本章后续将介绍如何可视化决策树树形结
构。 
如老子所言，“一生二，二生三，三生万物”，根据数据的复杂程度，决策树树形可以不断生长。数
据结构越复杂，对应树形结构也就越复杂。但是，过于复杂的树形会导致过度拟合，模型泛化能力变
弱。这种情况需要控制叶节点数量或者最大深度来控制树形规模，从而避免过度拟合。 
有读者可能会问，依据什么标准选择划分的位置呢？比如图 2 中，a 应该选在什么位置？图 3 中的b
又该选择什么位置？这就是下几节要回答的问题。 
 


--- Page 5 ---

Page 5  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
13.2 信息熵：不确定性度量 
为了解决在决策树在哪划分节点的问题，需要介绍几个新概念：信息熵 (information entropy) 、信息
增益 (information gain) 和基尼指数 (Gini index)。本节首先介绍信息熵。 
 
熵 
熵 (entropy) 是物理系统混乱程度的度量。系统越混乱，熵越大；系统越有序，熵越小。熵这个概念
起源热力学。1854 年，德国物理学家鲁道夫·克劳修斯 (Rudolf Clausius) 引入熵这一概念。 
维纳过程 (Wiener process) 的提出者——诺伯特·维纳 (Norbert Wiener)，认为随着熵的增加，宇宙
以及宇宙中所有封闭系统都会自然地退化，并失去其独特性。 
 
信息熵 
在信息论 (information theory) 中，信息的作用是降低不确定性。信息熵 (information entropy) 可以用
来表示随机变量的不确定性度量。信息熵越大，不确定性越大。1948 年，香农 (Claude Shannon) 提出信
息熵这一概念，因此信息熵也常被称作香农熵 (Shannon entropy)。 
样本数据集合Ω 的信息熵定义为： 
 
(
)
2
1
Ent
log
n
k
k
k
p
p
=
= −
 
(1) 
其中，pk为Ω 中第k 类样本所占比例，即概率值。由于log20 不存在，特别指定0×log20 = 0。 
 
举个例子 
当样本数据集合Ω 只有两类 K = 2，类别序数k = 1, 2。 
令 
 
1
2
,   
1
p
p
p
p
=
= −
 
(2) 
其中，p 取值范围 [0, 1]。 
这种情况下，Ω 的信息熵Ent(Ω) 为： 
 
( )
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
2
2
1
2
2
Ent
log
log
log
log
1
log
1
k
k
k
p
p
p
p
p
p
p
p
p
p
=
−
= −
= −
+
= −
−
−

 
(3) 
其中，p1 = p，p2 = 1 – p。 
观察 (3)，可以发现 Ent(Ω) 是以p 为变量的函数。 
图 6 告诉我们，在A 和C 点，当样本只属于某一特定类别时 (p = 0 或 p = 1)，也就是数据纯度最
高，不确定性最低，信息熵 Ent(Ω) 最小。 


--- Page 6 ---

Page 6  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
在B 点，两类样本数据各占一半 (p = 0.5)，这时数据纯度最低，不确定性最高，信息熵 Ent(D) 最
大。 
从A 到B，信息熵不断增大；从B 到C，信息熵不断减小。 
 
Ω
Ω
Ω
0
0.2
0.4
0.6
0.8
1
0
0.2
0.4
0.6
0.8
1
p
Ent(Ω)
C
B
 
图 4. 信息熵 Ent(Ω) 随p 变化趋势 
 
K 类标签 
如果样本数据集合Ω 分为K 类时，即Ω = {C1, C2, ..., CK}，各类标签样本数量之和等于Ω 中所有样
本总数，即下式： 
 
(
)
( )
1
count
count
K
k
k
C
=
=


 
(4) 
其中，count(Ck) 计算Ck类样本数量。 
Ck类样本概率pk可以通过下式计算获得： 
 
(
)
( )
count
count
k
k
C
p =

 
(5) 
将 (5) 代入 (1)，得到样本数据集合Ω 的信息熵为： 
 
( )
(
)
( )
(
)
( )
2
2
1
1
count
count
Ent
log
log
count
count
K
K
k
k
k
k
k
k
C
C
p
p
=
=






= −
= −
















 
(6) 
 


--- Page 7 ---

Page 7  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
13.3 信息增益：通过划分，提高确定度 
假设存在某个特征a 将Ω 划分为m 个子集，即： 
 


1
2
,
,...,
m
= 

 
(7) 
而子集Ωj (j = 1, 2, ..., m) 中属于 Ck类样本集合为Ωj,k： 
 
,j k
j
k
C

= 
 
(8) 
类别Ck元素在Ωj中占比为： 
 
(
)
(
)
,
,
count
count
j k
j k
j
p

=

 
(9) 
计算子集Ωj信息熵： 
 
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
,
2
1
count
count
Ent
log
count
count
K
j k
j k
j
k
j
j
=











= −













 
(10) 
而经过特征a 划分后的集合Ω 的信息熵为，m 个子集Ωj信息熵的加权和： 
 
(
)
(
)
( )
(
)
1
Weighted sum of 
entropy after split
count
Ent
Ent
count
m
j
j
j
a
=






=









 
(11) 
将 (10) 代入 (11)，得到： 
 
(
)
(
)
( )
(
)
(
)
(
)
(
)
,
,
2
1
1
count
count
count
Ent
log
count
count
count
m
K
j
j k
j k
j
k
j
j
a
=
=















= −



















 
(12) 
经过特征a 划分后的Ω 信息熵减小，确定度提高。 
 
举个例子 
图 5 所示数据集Ω 有两个标签，C1和C2。特征a 将数据集Ω 划分为2 个子集——Ω1、Ω2。 
根据 (9) 类别C1元素在Ω1中占比为： 
 
(
)
(
)
1,1
1,1
1
count
count
p

=

 
(13) 
子集Ω1信息熵为： 
 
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
1,1
1,1
1,2
1,2
1
2
2
1
1
1
1
count
count
count
count
Ent
log
log
count
count
count
count













= −
−












 
(14) 
同理，可以计算得到Ω2子集信息熵。 
 


![图](.././Book7_Images/Book7_Ch13_决策树/Book7_Ch13_决策树_p007_i01.png)

![图](.././Book7_Images/Book7_Ch13_决策树/Book7_Ch13_决策树_p007_i02.png)

--- Page 8 ---

Page 8  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Ω1
Ω2
  Class 1, C1         Class 2, C2
Ω1
Ω2
1,1

x
2,1

x
Ω1 = Ω1,1 + Ω1,2
Ω2 = Ω2,1 + Ω2,2
1,2

x
2,2

x
 
图 5. 数据集Ω 划分为2 个子集 
 
信息增益 
信息增益 (information gain) 量化划分前后信息熵变化： 
 
(
)
(
)
(
)
Entropy
Weighted sum of 
before split
entropy after split
Gain
,
Ent
Ent
D a
D
D a
=
−
 
(15) 
最佳划分a 位置对应最大化信息增益： 
 
(
)
arg max Gain
,
a
D a  
(16) 
 
13.4 基尼指数：指数越大，不确定性越高 
类似信息熵，基尼指数 (Gini index) 也可以用来表征样本数据集合Ω 纯度。注意，这个基尼指数不
同于衡量国家或地区收入差距的基尼指数。 
基尼指数Gini(Ω) 定义如下： 
 
(
)
(
)
2
2
1
1
1
1
Gini
1
1
n
n
n
n
i
i
i
i
i
i
i
i
i
p
p
p
p
p
=
=
=
=
=
−
=
−
= −




 
(17) 
类似上节，当样本数据集合Ω 只有两类 K = 2。这种情况下，p1 = p，p2 = 1 – p。Ω 的信息熵Gini(Ω) 
为。 


![图](.././Book7_Images/Book7_Ch13_决策树/Book7_Ch13_决策树_p008_i01.png)

![图](.././Book7_Images/Book7_Ch13_决策树/Book7_Ch13_决策树_p008_i02.png)

--- Page 9 ---

Page 9  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
2
1
2
1
2
2
2
Ent
1
1
1
1
2
2
n
i
i
D
p
p
p
p
p
p
p
=
= −
= −
−
= −
−
−
= −
+

 
(18) 
如图 6 (a) 所示，Gini(Ω) 越大，不确定性越高，数据纯度越低。Gini(Ω) 最大值为1/2，对应图中 p = 
0.5，也就是两类标签样本数据各占一半。图 6 (b) 比较 2 × Gini(Ω) 和 Ent(Ω) 两图形关系。 
 
0
0.2
0.4
0.6
0.8
1
0
0.2
0.4
0.6
0.8
1
p
0
0.2
0.4
0.6
0.8
1
0
0.2
0.4
0.6
0.8
1
p
Gini(Ω)
2 × Gini(Ω)
Ent(Ω)
(a)
(b)
 
图 6. 比较信息熵和Gini 指数图像 
 
Scikit-learn 中决策树分类函数DecisionTreeClassifier，就是默认采用Gini 指数最大化作为
分割依据。 
 
13.5 最大叶节点：影响决策边界 
本节利用决策树算法分类鸢尾花样本数据，并着重展示最大叶节点数分类影响。Scikit-learn 工具包
决策树分类函数为sklearn.tree.DecisionTreeClassifier；该函数可以用最大叶节点数
max_leaf_nodes 控制决策树树形大小。 
同时，本节和下一节利用sklearn.tree.plot_tree 绘制决策树。 
 
最大叶节点数为2 
图 7 所示为当最大叶节点数L 为L = 2 时，鸢尾花数据分类情况。图 7 (a) 所示，根据花萼长度x1这一
特征，特征平面被划分为两个区域——A 和B。 
 


--- Page 10 ---

Page 10  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Sepal length, x1   5.45
Gini = 0.667
Samples = 150
Value = [50,50,50]
Gini = 0.237
Samples = 52
Value = [45,6,1]
Gini = 0.546
Samples = 98
Value = [5,44,49]
Setosa, C1
Versicolor, C2
Virginica, C3 
4
5
6
7
8
Sepal length, x1 (cm)
Sepal width, x2 (cm)
2
4
5
3
(a)
(b)
A
B
 
图 7. 最大叶节点数量为2，（画出百分比，饼图） 
 
图 7 (b) 树形图有大量重要信息。150 个样本数据Gini 指数为0.667，找到划分花萼长度x1最佳位置
为，x1 = 5.45。x1 ≤ 5.45 为区域A；x1 > 5.45 为区域B。 
区域A 中，样本数据 为52；其中，● (C1, y = 0) 为45 个，● (C2, y = 1) 为6 个，● (C3, y = 2) 为1
个。显然，区域A 预测分类为C1。区域A 的Gini 指数为0.237。 
区域B 中，样本数据 为98；其中，● (C1, y = 0) 为5 个，● (C2, y = 1) 为44 个，● (C3, y = 2) 为49
个。显然，区域A 预测分类为C3。区域B 的Gini 指数为0.546。 
根据 (11)，可以计算得到特征x1划分后信息熵： 
 
(
)
1
Weighted sum of 
entropy after split
52
98
Ent
5.45
0.237
0.546
0.4389
150
150
x

=
=

+

=
 
(19) 
根据 (15) 信息增益为： 
 
(
)
( )
(
)
1
Entropy
Weighted sum of 
before split
entropy after split
Gain
,
Ent
Ent
5.45
0.4389
0.228
0.667
D a
D
x
−
=
−

=
=
=
 
(20) 
 
最大叶节点数为3 
当最大叶节点数量L 继续提高到L = 3 时，图 7 (b) 某一叶节点将会在某一特征基础上继续划分。图 8
所示为L = 3，决策树分类鸢尾花结果。 
观察图 8 (a)，可以发现图 7 (a) 中B 区域沿着x1方向进一步被划分为C 和D。划分的位置为x1 = 
6.15。 
区域C 中，样本数据 为43；其中，● (C1, y = 0) 为5 个，● (C2, y = 1) 为28 个，● (C3, y = 2) 为10
个。显然，区域C 预测分类为C2。区域C 的Gini 指数为0.508。 
区域D 中，样本数据 为55；其中，● (C1, y = 0) 为0 个，● (C2, y = 1) 为16 个，● (C3, y = 2) 为39
个。显然，区域A 预测分类为C3。区域D 的Gini 指数为0.413。 
 


![图](.././Book7_Images/Book7_Ch13_决策树/Book7_Ch13_决策树_p010_i01.png)

![图](.././Book7_Images/Book7_Ch13_决策树/Book7_Ch13_决策树_p010_i02.png)

![图](.././Book7_Images/Book7_Ch13_决策树/Book7_Ch13_决策树_p010_i03.png)

--- Page 11 ---

Page 11  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Sepal length, x1   5.45
Gini = 0.667
Samples = 150
Value = [50,50,50]
Gini = 0.237
Samples = 52
Value = [45,6,1]
Sepal length, x1   6.15
Gini = 0.546
Samples = 98
Value = [5,44,49]
Gini = 0.413
Samples = 55
Value = [0,16,39]
Gini = 0.508
Samples = 43
Value = [5,28,10]
4
5
6
7
8
Sepal length, x1 (cm)
Sepal width, x2 (cm)
2
4
5
3
C
D
(a)
(b)
A
 
图 8. 最大叶节点数量为3，（画出百分比，饼图） 
 
 
最大叶节点数为4 
图 9 所示为最大叶节点数量L = 4 时，决策树分类结果和树形结构。可以发现图 8 中，A 区沿x2方向
被进一步划分为两个区域；其中一个区域44 个 ● (C1, y = 0)，1 个 ● (C2, y = 1)，Gini 指数进一步降低到
0.043。请读者自行计算Gini 指数变化。 
 
4
5
6
7
8
Sepal length, x1 (cm)
Sepal length, x1   5.45
Gini = 0.667
Samples = 150
Value = [50,50,50]
Gini = 0.413
Samples = 55
Value = [0,16,39]
Gini = 0.508
Samples = 43
Value = [5,28,10]
Gini = 0.043
Samples = 45
Value = [44,1,0]
Gini = 0.449
Samples =7
Value = [1,5,1]
Sepal width, x2   2.8
Gini = 0.237
Samples = 52
Value = [45,6,1]
Sepal length, x1   6.15
Gini = 0.546
Samples = 98
Value = [5,44,49]
Sepal width, x2 (cm)
2
4
5
3
(a)
(b)
C
 
图 9. 最大叶节点数量为4，（画出百分比，饼图） 
 
最大叶节点数为5 


--- Page 12 ---

Page 12  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 10 所示为最大叶节点数量L = 5 时，决策树分类结果和树形结构。比较图 10 和图 9，C 区沿x2方向
被进一步划分为两个区域，得到的一个区域全部样本数据为 ● (C1, y = 0)；因此，该区域的Gini 指数为
0，纯度最高。 
 
4
5
6
7
8
Sepal length, x1 (cm)
Sepal length, x1   5.45
Gini = 0.667
Samples = 150
Value = [50,50,50]
Gini = 0.413
Samples = 55
Value = [0,16,39]
Sepal width, x2   3.45
Gini = 0.508
Samples = 43
Value = [5,28,10]
Gini = 0.043
Samples = 45
Value = [44,1,0]
Gini = 0.449
Samples =7
Value = [1,5,1]
Sepal width, x2   2.8
Gini = 0.237
Samples = 52
Value = [45,6,1]
Sepal length, x1   6.15
Gini = 0.546
Samples = 98
Value = [5,44,49]
Gini = 0
Samples = 5
Value = [5, 0, 0]
Gini = 0.388
Samples = 38
Value = [0, 28, 10]
Sepal width, x2 (cm)
2
4
5
3
 
图 10. 最大叶节点数量为5，（画出百分比，饼图） 
 
下一节提供获得本节图像代码，代码中中最大叶节点数量包括10、15 和20 等更大数值。请大家自
行设定最大叶节点数量，比较决策边界和树形结构变化。 
图 11 所示为用Streamlit 搭建的展示最大叶节点书对决策树决策边界影响的App。 
Streamlit_Bk7_Ch13_02.py 搭建图 11 的App，请大家自行学习。 
 
 
图 11. 展示最大叶节点书对决策树决策边界影响的App，Streamlit 搭建  |  
Streamlit_Bk7_Ch13_02.py 


![图](.././Book7_Images/Book7_Ch13_决策树/Book7_Ch13_决策树_p012_i01.png)

--- Page 13 ---

Page 13  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
13.6 最大深度：控制树形大小 
类似最大叶节点数量，最大深度从二叉树层数角度控制树形大小。sklearn.tree. 
DecisionTreeClassifier 函数用max_depth 改变最大深度。 
图 12 所示为最大深度为1 时，鸢尾花的分类结果和树形图。可以发现，图 12 和图 7 结果完全一致。图 
13 所示为最大深度为2 时，鸢尾花的分类结果和树形图。可以发现，图 13 和图 9 结果完全一致。 
图 14 所示为最大深度为3 时，鸢尾花分类结果。图 15 所示树形结构有3 层二叉树。注意，当最大深
度不断增大时，如果某一区域样本数据为单一样本；则该区域Gini 指数为0，无法进一步划分。图 15 中
8 个叶节点中，有4 个纯度已经达到最高； 
 
Sepal length, x1   5.45
Gini = 0.667
Samples = 150
Value = [50,50,50]
Gini = 0.237
Samples = 52
Value = [45,6,1]
Gini = 0.546
Samples = 98
Value = [5,44,49]
Setosa, C1
Versicolor, C2
Virginica, C3 
4
4
5
6
7
8
Sepal length, x1 (cm)
Sepal width, x2 (cm)
2
4
5
3
Depth = 1
 
图 12. 最大深度为1，（画出百分比，饼图） 
 
4
5
6
7
8
Sepal length, x1 (cm)
Sepal length, x1   5.45
Gini = 0.667
Samples = 150
Value = [50,50,50]
Gini = 0.413
Samples = 55
Value = [0,16,39]
Gini = 0.508
Samples = 43
Value = [5,28,10]
Gini = 0.043
Samples = 45
Value = [44,1,0]
Gini = 0.449
Samples =7
Value = [1,5,1]
Sepal width, x2   2.8
Gini = 0.237
Samples = 52
Value = [45,6,1]
Sepal length, x1   6.15
Gini = 0.546
Samples = 98
Value = [5,44,49]
Sepal width, x2 (cm)
2
4
5
3
Depth = 2
 
图 13. 最大深度为2，（画出百分比，饼图） 


--- Page 14 ---

Page 14  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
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
Sepal length, x1 (cm)
Sepal width, x2 (cm)
2
4
5
3
 
图 14. 最大深度为3，分类结果 
 
Sepal length, x1   5.45
Gini = 0.667
Samples = 150
Value = [50,50,50]
Depth = 3
Gini = 0.0
Samples = 12
[0, 0, 12]
Gini = 0.467
Samples = 43
[0, 16, 27]
Gini = 0.0
Samples = 5
[5, 0, 0]
Gini = 0.388
Samples = 38
[0, 28, 10]
Gini = 0.278
Samples = 6
[5, 1, 0]
Gini = 0.0
Samples = 39
[39, 0, 0]
Gini = 0.278
Samples = 6
[0, 5, 1]
Gini = 0.0
Samples = 1
[1, 0, 0]
x1   5.35
Gini = 0.043
Samples = 45
Value = [44,1,0]
x1   4.7
Gini = 0.449
Samples =7
Value = [1,5,1]
x1   7.05
Gini = 0.413
Samples = 55
Value = [0,16,39]
x2   3.45
Gini = 0.508
Samples = 43
Value = [5,28,10]
Sepal width, x2   2.8
Gini = 0.237
Samples = 52
Value = [45,6,1]
Sepal length, x1   6.15
Gini = 0.546
Samples = 98
Value = [5,44,49]
 
图 15. 最大深度为3，树形结构，（画出百分比，饼图） 
 
代码Bk7_Ch13_01.ipynb 利用决策树方法分类鸢尾花数据，并绘制本节和上一节图像。下面聊聊其
中关键语句。 
a 用sklearn.tree.DecisionTreeClassifier()创建一个决策树分类器 (clf)，限制最大
叶子节点数为 3；然后使用 fit(X,y) 方法拟合模型，其中 X 是特征数据，y 是目标标签。 
b 使用训练好的决策树模型 (clf) 对输入的网格数据进行预测。xx 和 yy 是网格的坐标；
ravel()方法将多维数组展开成一维；np.c_() 是将两个数组按列连接的 NumPy 方法。 
c 用sklearn.tree.plot_tree()绘制决策树。 
 


--- Page 15 ---

Page 15  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
from sklearn.tree import DecisionTreeClassifier, plot_tree
# 创建一个决策树分类器 
clf = DecisionTreeClassifier(max_leaf_nodes=3).fit(X, y)
# 对输入的网格数据进行预测
Z = clf.predict(np.c_[xx.ravel(), yy.ravel()])
# 规整结果
Z = Z.reshape(xx.shape)
# 可视化树
fig, ax = plt.subplots()
plot_tree(clf, filled=True,
          feature_names=[names[0],names[1]], 
          rounded = True)
a
b
c
 
代码 1. 用sklearn.tree.DecisionTreeClassifier()进行分类 |  
Bk7_Ch13_01.ipynb 
 
 
图 16 所示为用Streamlit 搭建展示最大深度书对决策树决策边界影响的App。请大家自行学习
Streamlit_Bk7_Ch13_03.py。 
 
 
图 16. 展示最大深度书对决策树决策边界影响的App，Streamlit 搭建  |  
Streamlit_Bk7_Ch13_03.py 
 
决策树是一种基于树形结构的分类算法，其核心思想是通过一系列的问题来判断输入数据属于哪个
类别。在构建决策树时，需要选择合适的划分特征和划分点。为了进行这些选择，常用的指标包括信息
熵、信息增益和基尼指数。 


![图](.././Book7_Images/Book7_Ch13_决策树/Book7_Ch13_决策树_p015_i01.jpeg)

--- Page 16 ---

Page 16  |  Chapter 13 决策树  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
信息熵是衡量样本纯度的指标，熵越高表示样本的混乱程度越高。信息增益是在使用某个特征进行
分裂时，熵减少的程度，信息增益越大表示使用该特征进行划分所带来的纯度提升越大。基尼指数是另
一种用于衡量样本纯度的指标，可以用来评估每个候选分裂点的优劣程度。 
在构建决策树时，通常使用信息增益或基尼指数作为指标来选择最优的划分特征和划分点。不同的
指标适用于不同的数据集和问题类型。在实践中，可以通过交叉验证等技术来选择最佳的指标。 
 
 
利用决策树完成回归，请参考： 
https://scikit-learn.org/stable/auto_examples/tree/plot_tree_regression.html 

