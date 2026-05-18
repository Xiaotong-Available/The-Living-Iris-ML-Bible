# Book7_Ch18_核主成分分析


--- Page 1 ---

Page 1  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
18 
Kernel Principal Component Analysis 
核主成分分析 
用核技巧，将非线性数据投影到高维度空间，再投影 
 
 
能够对一个想法抱有兴趣，而不全盘接受它，是受过教育的标志。 
It is the mark of an educated mind to be able to entertain a thought without accepting it. 
—— 亚里士多德 (Aristotle)  |  古希腊哲学家  |  384 ~ 322 BC 
 
 
 
◄ 
numpy.argsort() 返回数组中元素排序索引 
◄ 
numpy.linalg.eigh() 计算实对称矩阵的特征值和特征向量的函数 
◄ 
sklearn.datasets.make_circles() 生成一个具有圆形决策边界的二维二分类数据集 
◄ 
sklearn.decomposition.KernelPCA() 核主成分分析工具 
◄ 
sklearn.metrics.pairwise.euclidean_distances() 计算欧氏距离矩阵 
◄ 
sklearn.preprocessing.KernelCenterer() 中心化核矩阵的函数 
◄ 
sklearn.preprocessing.StandardScaler() 将数据进行标准化处理 


--- Page 2 ---

Page 2  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
 
核主成分分析
选择核函数
构建核矩阵
中心化矩阵
特征值分解
选择主成分
算法
基于核技巧的降维
 
 


--- Page 3 ---

Page 3  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
18.1 核PCA 
主成分分析不是万能的！ 
PCA 有个致命前提，PCA 假设数据服从多元高斯分布。如图 1 所示，对于这种非线性数据，PCA 在
降维提取最大方差上几乎起不到任何作用。本章要介绍的核主成分分析 (Kernel Principal Component 
Analysis, Kernel PCA, KPCA) 却可以帮助我们解决这类问题。 
 
图 1. 主成分分析不能处理的非线性数据 
核主成分分析KPCA 是主成分分析的一种扩展，KPCA 允许处理非线性数据集。PCA 中，数据被投
影到一个新的特征空间，以便在新的坐标系中最大化数据的方差。 
然而，对于非线性数据，PCA 可能不够灵活。KPCA 使用核技巧来解决这个问题，KPCA 通过应用
核函数来映射原始特征空间到一个更高维度的空间，使得数据在这个新空间中可以更好地被线性分离。
通过前文学习，大家知道常用的核函数包括多项式核、高斯核、Sigmoid 核。 
核PCA 的步骤如下。 
► 选择核函数：根据数据的性质选择适当的核函数，这取决于数据的非线性结构。 
► 构建核矩阵：计算每对样本之间的核函数值，形成核矩阵。这个矩阵反映了样本在新特征空间中的
相似性。 
► 中心化核矩阵：对核矩阵进行中心化处理，确保数据的行列均值同时为零。 
► 计算特征值和特征向量： 对中心化后的核矩阵进行特征值分解，得到特征值和对应的特征向量。 
► 选择主成分：选择前p 个最大特征值对应的特征向量，构成新的特征矩阵。选取的特征向量就是因
子得分，相当于投影结果。 
本章下文用高斯核为例介绍KPCA。 
 


--- Page 4 ---

Page 4  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
18.2 从PCA 说起 
读到这里，相信大家已经对PCA 了如指掌；即便如此，为了方便展开讲解KPCA，这一节还是简单
回顾PCA 原理。 
第一个格拉姆矩阵分解 
如图 2 所示，对矩阵X (形状n × D) 的格拉姆矩阵X TX (形状D × D) 进行特征值分解，我们便得到各
个主成分对应的载荷V。上述运算对应协方差矩阵特征值分解如下。 
 
T
T
=
X X
VΛV  
(1) 
特别地，本章默认矩阵X 已经标准化。标准化数据矩阵X 的格拉姆矩阵相当于原始数据的相关性系
数矩阵。此外，我们也不需要考虑 (n – 1) 对相关性系数矩阵的影响。 
X
XT
XTX
D × D
n × D
D × n
XTX = VΛVT
Eigenvalue decomposition
Λ
λ1λ2
V
D × D
D × D
v1
v2
 
图 2. 第一个格拉姆矩阵的特征值分解 
而因子得分Z 可以通过投影获得。 
 
=
Z
XV  
(2) 
根据奇异值分解 (X = USVT)，因子得分还可以写成。 
 
=
Z
US  
(3) 
上式展开来写。 
 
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
1
2
1
1
2
2
D
D
D
D
D
s
s
s
s
s
s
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


Z
U
S
z
z
z
u
u
u
u
u
u
 
(4) 


![图](.././Book7_Images/Book7_Ch18_核主成分分析/Book7_Ch18_核主成分分析_p004_i01.png)

![图](.././Book7_Images/Book7_Ch18_核主成分分析/Book7_Ch18_核主成分分析_p004_i02.png)

![图](.././Book7_Images/Book7_Ch18_核主成分分析/Book7_Ch18_核主成分分析_p004_i03.png)

![图](.././Book7_Images/Book7_Ch18_核主成分分析/Book7_Ch18_核主成分分析_p004_i04.png)

--- Page 5 ---

Page 5  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
U 的每个列向量uj 均为单位向量，即
1
j =
u
。由于矩阵S 为对角方阵 (对角线元素为奇异值sj)，S
中奇异值sj仅仅对U 的列向量提供缩放作用。投影结果列向量zj的模为sj，即
j
j
j
j
s
s

=
=
u
。 
第二个格拉姆矩阵分解 
而《矩阵力量》反复提过，矩阵X 还有第二个格拉姆矩阵XXT (形状D × D)，如图 3 所示。而XXT
也相当于线性核，其中每个元素为
( )
( )
(
)
T
i
j
x
x
。 
X
XT
XXT
n × n
n × D
D × n
XXT= UΛUT
n × n
n × n
U
Λ
Eigenvalue decomposition
λ1λ2
λ3 ~ n = 0
u1
u2
x(i)
x(j)
( )
( )
(
)
T
i
j
x
x
 
图 3. 第二个格拉姆矩阵的特征值分解 
如图 3 所示，对格拉姆矩阵XXT进行特征值分解，我们可以直接获得uj。 
 
T
T
=
XX
UΛU  
(5) 
注意，(1) 和 (5) 的特征值方阵形状不同，但是除0 以外，两者拥有相同特征值。此外，请大家格外
注意图 3 中uj，下一节讲解KPCA 时我们会用到相同的思路。 
如图 4 所示，联系上述两个格拉姆矩阵特征值分解正是奇异值分解。图 4 所示为经济型SVD 分解，
请大家绘制对应完全型SVD 分解的矩阵运算图解。 


--- Page 6 ---

Page 6  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
X
U
s1
D × D
v1
v2
D × D
S
VT
s2
=
@
@
u1
u2
n × D
n × D
 
图 4. 奇异值分解联系两个格拉姆矩阵特征值分解 
18.3 核主成分分析 
本节以高斯核为例介绍如何利用核技巧完成KPCA。 
 
欧氏距离成对距离矩阵 
大家已经知道要想计算高斯核矩阵，我们首先要计算欧氏成对距离矩阵。 
如图 5 所示，对于给定的散点，我们先计算其成对欧氏距离矩阵。任意两点，
( )i
x
和
( )j
x
，的欧氏距
离，即L2范数
( )
( )
2
i
j
−
x
x
。 
如图 6 所示为如何计算欧式距离平方，即
( )
( ) 2
2
i
j
−
x
x
。 
 
 
图 5. 成对欧氏距离 
 


--- Page 7 ---

Page 7  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
X
XT
n × n
n × D
D × n
x(i)
x(j)
( )
( )
2
i
j
−
x
x
( )
( ) 2
2
i
j
−
x
x
Eucliean distance, L2 norm
Eucliean distance squared, L2 norm squared
Square
 
图 6. 欧氏距离平方 
 
高斯核 
如图 7 所示根据欧氏距离平方
( )
( ) 2
2
i
j
−
x
x
，我们可以计算高斯核
( )
( )
(
)
( )
( )
(
)
2
2
,
exp
i
j
i
j


=
−
−
x
x
x
x
。
通过高斯函数，我们把距离度量转化为“亲近度”。 
高斯核中的γ 是需要调整的模型参数。注意，不同算法中高斯核函数的形式可能稍有差别。 
通过前文学习，我们知道核技巧是一种在机器学习中常用的技术，主要用于处理非线性问题。它的
基本思想是通过一个称为核函数的函数，将输入的特征映射到高维空间。 
核技巧的主要优势在于它避免了直接在高维空间中进行计算，而是通过核函数在低维空间中的计算
得到高维空间中的内积。这样做的好处是可以节省计算成本，并更有效地处理复杂的非线性关系。 
Eucliean distance squared, L2 norm squared
Gaussian kernel matrix
( )
( ) 2
2
i
j
−
x
x
( )
( )
(
)
( )
( )
(
)
2
2
,
exp
i
j
i
j


=
−
−
x
x
x
x
K
 
图 7. 高斯核矩阵 


--- Page 8 ---

Page 8  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
核中心化 
下一步，高斯核矩阵K 还需要经过行列中心化，获得Kc。Kc为中心矩阵 (centering matrix)。中心矩
阵的每一行、每一列的均值都是0。 
鸢尾花书读者对于中心化这个概念应该不陌生，《矩阵力量》第22 章第4 节。 
图 8 中的矩阵M 就是中心化矩阵，具体如下。 
 
T
1
n
=
−
M
I
11  
(6) 
注意，K 为对称矩阵，M 也是对称矩阵。 
上式中，
T
1
n 11 是一个n × n 矩阵，每个元素值都是1
n
。 
首先对高斯核矩阵K 列中心化，即去均值。 
 
col_demean =
K
MK  
(7) 
然后再对上述矩阵行中心化，结果就是Kc。 
 
(
)
(
)
(
)
(
)
T
T
T
T
T
col_demean
c =
=
=
K
M K
M MK
MKM  
(8) 
Kc也是对称矩阵。 
将 (6) 代入 (8) 展开可以得到。 
 
T
T
T
T
T
T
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
1
c
n
n
n
n
n
n
n
n




=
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




=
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
−
−
+
K
I
11
K I
11
I
11
K I
11
K
11 K
K
11
11 K
11
 
(9) 
K
Kc
MKMT
Centering
Centering matrix
Gaussian kernel matrix
 
图 8. 高斯核中心化 


--- Page 9 ---

Page 9  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
高斯核的特征值分解 
如图 9，下一步就是对Kc特征值分解。将特征值从大到小排列后，取出排名靠前的特征向量，这就
是经过“非线性投影”得到的因子得分。 
 
Kc
D × D
Kc = WDWT
Eigenvalue decomposition
W
D
d1d2
w1
w2
D × D
D × D
Descending eigenvalues
w1
w2
 
图 9. 高斯核的特征值分解 
 
Bk7_Ch18_01.ipynb 一步步实现上述核PCA 运算，下面让我们聊聊其中关键语句。 
a 利用sklearn.datasets.make_circles() 生成环形数据集。 
b 利用sklearn.preprocessing.StandardScaler()中fit_transform() 方法对数据进
行标准化。 
c 用sklearn.metrics.pairwise.euclidean_distances()计算成对欧氏距离平方。 
d 将上述成对欧氏距离平方矩阵转化为高斯核矩阵。 


--- Page 10 ---

Page 10  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
e 利用sklearn.preprocessing.KernelCenterer()中fit_transform()对高斯核矩阵
中心化。当然，这一句被注释掉，请大家自行和下文代码比较运算结果。 
f 计算中心化矩阵M。 
g 对高斯核矩阵中心化。 
h 利用numpy.linalg.eigh(): 对中心化后的核矩阵进行特征值分解，得到特征值eig_vals
和特征向量eig_vecs。注意，numpy.linalg.eigh() 专门用于对称/Hermitian 矩阵的特征值和
特征向量的计算。对于Hermitian 矩阵，特征值是实数，而且特征向量是正交的。
numpy.linalg.eig() 则适用于一般的矩阵，不要求输入矩阵是对称的，结果特征值可以是复数。 
i 利用numpy.argsort()获取特征值从大到小排序的索引。 
j 取出核主成分分析前两个主成分。 
 
from sklearn.datasets import make_circles
# 生成数据
X_original, y = make_circles(n_samples=200, 
                             factor=0.3, 
                             noise=0.05, 
                             random_state=0)
# 标准化
from sklearn.preprocessing import StandardScaler
X = StandardScaler().fit_transform(X_original)
# 计算欧氏距离 (平方) 矩阵
from sklearn.metrics.pairwise import euclidean_distances
dist = euclidean_distances(X, X, squared=True)
# 计算核函数矩阵，高斯核
gamma = 1 # 模型参数需要优化
K = np.exp(-gamma * dist)
# 中心化
from sklearn.preprocessing import KernelCenterer
# Kc = KernelCenterer().fit_transform(K)
# 比较结果
n = len(K)
M = (np.identity(n) - 1/n*np.ones((n,n)))
Kc = M @ K @ M.T
# 特征值分解
eig_vals, eig_vecs = np.linalg.eigh(Kc)
# 按特征值大小排序
idx = np.argsort(eig_vals)[::-1]
eig_vals = eig_vals[idx]
eig_vecs = eig_vecs[:,idx]
# 取出前两个主成分
num_PCs = 2
Xpca = eig_vecs[:,:2] 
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
 
代码 1. 逐步完成核PCA  |  
Bk7_Ch18_01.ipynb 


--- Page 11 ---

Page 11  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
升维过程 
图 10 展示的就是非线性投影产生的网格变化。虽然本例中，原始特征只有两个，但是经过分线性变
换我们可以得到各种奇形怪状的非线性投影网格。 
这个过程就是通过核函数达到的“升维”的效果。 
 
PC3
PC4
PC1
PC2
PC5
PC6
Original feature 1
Original feature 2
 
图 10. 非线性映射网格变化 
 


--- Page 12 ---

Page 12  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
举例 
在Scikit-learn 中有sklearn.decomposition.KernelPCA()函数专门完成核PCA。图 11 所示为利用这个函
数中的高斯核函数完成的环形数据的核PCA 分析，下面聊聊Bk7_Ch18_01.ipynb 这部分代码。 
a 用sklearn.decomposition.KernelPCA()完成核PCA。 
n_components=2 指定要保留的主成分数量为2。kernel='rbf'选择使用径向基函数核（RBF 
kernel），并设置核函数的参数gamma 为1。请大家翻阅技术文档，尝试使用其他核函数，并比较结
果。 
b 对输入数据X 进行核主成分分析，将结果存储在SK_PC_X 中。这一步将数据映射到新的主成分
空间。 
c 使用散点图可视化映射后的主成分空间。X 轴使用第一个主成分，Y 轴使用第二个主成分。点的
颜色由标签y 决定，使用'cool'颜色映射，边缘颜色为黑色，透明度为0.5。 
 
 
图 11. 核PCA 示例  |  
Bk7_Ch18_01.ipynb 
 
from sklearn.decomposition import KernelPCA
# 调用核PCA工具
SK_PCA = KernelPCA(n_components=2, kernel='rbf', gamma=1)
# 对输入数据X进行核主成分分析
SK_PC_X = SK_PCA.fit_transform(X)
# 可视化
fig, ax = plt.subplots(figsize = (6,6))
ax.scatter(SK_PC_X[:, 0], SK_PC_X[:, 1], 
           c=y, cmap = 'cool', 
           edgecolors = ['k'], alpha = 0.5)
ax.set_xlabel("PC1")
ax.set_ylabel("PC2")
a
b
c
 
代码 2. 用sklearn.decomposition.KernelPCA()完成核主成分分析  |  
Bk7_Ch18_01.ipynb 
 


--- Page 13 ---

Page 13  |  Chapter 18 核PCA  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便大家在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 12 和图 13 所示为利用Streamlit 搭建的两个App，展示高斯核KPCA 中参数Gamma 对结果影
响。 
 
 
图 12. 展示Gamma 对核主成分分析结果影响的App，环形数据，Streamlit 搭建  |  
Streamlit_Bk7_Ch18_02.py 
 
 
图 13. 展示Gamma 对核主成分分析结果影响的App，球形数据，Streamlit 搭建  |  
Streamlit_Bk7_Ch18_03.py 
 
 
核主成分分析通常用于非线性降维，它通过将数据映射到高维特征空间，然后在该空间中执行主成
分分析。虽然它本身不是分类或聚类算法，但在降维后，可以使用其他算法进行分类或聚类分析。 
 
有关核主成分分析背后的数学原理，请大家参考如下文章。 
https://arxiv.org/pdf/1207.3538.pdf 
 


![图](.././Book7_Images/Book7_Ch18_核主成分分析/Book7_Ch18_核主成分分析_p013_i01.jpeg)

![图](.././Book7_Images/Book7_Ch18_核主成分分析/Book7_Ch18_核主成分分析_p013_i02.jpeg)
