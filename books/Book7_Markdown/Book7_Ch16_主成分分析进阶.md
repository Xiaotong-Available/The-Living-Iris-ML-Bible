# Book7_Ch16_主成分分析进阶


--- Page 1 ---

Page 1  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
16 
Dive into Principal Component Analysis 
主成分分析进阶 
区分联系六条基本PCA 技术路线 
 
 
我发现了! 
Eureka! 
—— 阿基米德 (Archimedes)  |  数学家、发明家、物理学家  |  287 ~ 212 BC 
 
 
◄ 
numpy.cov() 计算协方差矩阵 
◄ 
numpy.linalg.eig() 特征值分解 
◄ 
numpy.linalg.svd() 奇异值分解 
◄ 
seaborn.heatmap() 绘制热图 
◄ 
seaborn.kdeplot() 绘制KDE 核概率密度估计曲线 
◄ 
seaborn.pairplot() 绘制成对分析图 
◄ 
sklearn.decomposition.PCA() 主成分分析函数 
 


--- Page 2 ---

Page 2  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
六条PCA路线
SVD
格拉姆矩阵
协方差矩阵 
相关性系数矩阵 
标准化数据矩阵
中心化数据矩阵
原始数据矩阵
EVD
 
 


--- Page 3 ---

Page 3  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
16.1 从“六条技术路线”说起 
 
来自《矩阵力量》的表格 
表 1 来自《矩阵力量》第25 章，本章将讲解表 1 中六条PCA 技术路线的细节，并比较它们的差异。 
 
表 1. 六条PCA 技术路线，来自《矩阵分解》第25 章 
对象 
方法 
结果 
原始数据矩阵X 
奇异值分解 
X = UXSXVXT 
格拉姆矩阵G = XTX 
本章中用“修正”的格拉姆矩阵
T
1
n −
X X
G =
 
特征值分解 
G = VXΛXVXT 
中心化数据矩阵
(
)
E
c =
−
X
X
X  
奇异值分解 
Xc = UcScVcT 
协方差矩阵
(
)
(
)
(
)
(
)
T
E
E
1
n
−
−
−
X
X
X
X
Σ =
 
特征值分解 
Σ = VcΛcVcT 
标准化数据 (z 分数) 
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
diag diag
E
−
=
=
−
X
Z
X
X
D
D
Σ
 
奇异值分解 
ZX = UZSZVZT 
相关性系数矩阵
(
)
(
)
1
1
1
2
diag diag
−
−
=
=
P
D ΣD
D
Σ
 
特征值分解 
P = VZΛZVZT 
 
比较六个输入矩阵 
表 1 中有六个输入矩阵，它们都衍生自原始数据矩阵X。如图 1 所示，原始数据矩阵X 的形状为n × 
D。 
 


--- Page 4 ---

Page 4  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
数据的两个视角
行向量 x(i)
列向量 xj
两个方阵
格拉姆矩阵 G
余弦相似度矩阵 C
统计视角
质心 E(X)
中心化数据 Xc 
协方差矩阵 Σ 
相关性系数矩阵 P
标准化数据 ZX
X
µX
n × D
n × D
n × D
D × D
D × D
1 × D
D × 1
D × D
D × D
 
图 1. X 衍生得到的几个矩阵，来自《矩阵力量》 
 
X 的格拉姆矩阵G 为： 
 
T
=
G
X X  
(1) 
格拉姆矩阵G 形状为D × D。G 的主对角线元素是X 的每一列向量L2模的平方。 
中心化 (去均值) 矩阵Xc为： 
 
(
)
E
c =
−
X
X
X  
(2) 
即X 的每一列分别减去各自的均值得到Xc。几何角度，X 的质心位于E(X)，Xc的质心则位于原点
0。 
样本数据矩阵X 的协方差矩阵Σ 为： 
 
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
E
E
1
1
c
c
n
n
−
−
=
=
−
−
X
X
X
X
X
X
Σ
 
(3) 
容易发现，协方差相当于特殊的格拉姆矩阵。 
请大家特别注意，为了方便和协方差比较，本章中G 特别定义为： 


--- Page 5 ---

Page 5  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
T
1
n
=
−
X X
G
 
(4) 
标准化 (standardization 或z-score normalization) 数据矩阵ZX为： 
 
(
)
(
)
1
E
−
=
−
X
Z
X
X
D
 
(5) 
其中D 为对角方阵： 
 
(
)
(
)
1
1
2
2
diag diag
D









= 





=
D
Σ
 
(6) 
(5) 中的每一列都是每个特征的Z 分数。ZX的质心也位于原点，不同的是ZX每个特征的标准差都是
1。 
线性相关性系数矩阵P 为： 
 
1
1
−
−
=
P
D ΣD  
(7) 
P 实际上是ZX的协方差，即： 
 
T
1
n
=
−
X
X
Z
Z
P
 
(8) 
 
比较SVD 和EVD 
主成分分析的核心数学工具为奇异值分解 (Singular Value Decomposition, SVD) 和特征值分解 (Eigen 
Decomposition, EVD)。 
《矩阵力量》强调过SVD 和EVD 在主成分分析中具有等价性，这也就是为什么表 1 看上去是
六种技术路线，实际上可以归纳为三大类技术路线。下面简单说明一下。 
对原始矩阵X 进行经济型SVD 分解： 
 
T
=
X
X
X
X
U S V
 
(9) 
其中，SX为对角方阵。 
将 (9) 代入 (1)： 
 
2
T
=
X
X
X
G
V S
V
 
(10) 
上式便是格拉姆G 的特征值分解。 
对中心化数据矩阵Xc经济型SVD 分解： 
 
T
c
c
c
c
=
X
U S V
 
(11) 
而协方差矩阵Σ 则可以写成： 


![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p005_i01.png)

--- Page 6 ---

Page 6  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
2
T
1
c
c
c
n
=
−
S
Σ
V
V
 
(12) 
相信大家在上式中能够看到协方差矩阵Σ 的特征值分解。请大家注意 (11) 中奇异值和 (12) 中特征
值关系： 
 
2
_
_
1
c
j
c
j
s
n

=
−
 
(13) 
同样，对标准化数据矩阵ZX进行经济型SVD 分解： 
 
T
=
X
Z
Z
Z
Z
U S V
 
(14) 
相关性系数矩阵P 则可以写成： 
 
2
T
1
n
=
−
Z
Z
Z
S
P
V
V
 
(15) 
上式相当于对P 特征值分解。 
本章下面将分别讲解特征值分解 1) 协方差矩阵、2）格拉姆矩阵、3) 相关性系数矩阵，来完成主成
分分析。并利用诸如热图、饼图、直方图、陡坡图、双标图、椭圆等可视化工具分析三种路线。 
本章以下三节将采用完全相似的结构，方便大家比较三大类不同PCA 技术路线的异同。 
 
16.2 协方差矩阵：中心化数据 
本节讲解利用特征值分解协方差矩阵Σ 完成主成分分析。 
 
特征值分解 
图 2 所示为特征值分解协方差矩阵Σ。Σ 的对角线元素为方差，其他元素为协方差。Σ 的迹代表方
差之和： 
 
(
)
2
2
2
2
1
2
1
trace
D
D
j
j




=
=
+
+
+
= 
Σ
 
(16) 
图 2 中Σ 为对称矩阵，因此对Σ 的特征值分解实际上是谱分解。 
Λc为对角矩阵，对角线元素为特征值，特征值从大到小排列。Xc投影到规范正交基Vc中得到Yc，
即Yc = XcVc。Λc主对角线上的特征值实际上是Yc的方差，也就是说Λc是Yc的协方差矩阵。因此，在主
成分分析中，特征值也叫主成分方差。 
Yc的方差 (即Λc中特征值) 之和为： 
 
(
)
1
2
1
trace
D
c
D
j
j




=
=
+
+
= 
Λ
 
(17) 
 


![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p006_i01.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p006_i02.png)

--- Page 7 ---

Page 7  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Σ
=
Vc
@
Λc
Vc
T
@
 
图 2. 特征值分解协方差矩阵Σ 
 
图 3 对比协方差矩阵Σ 和Λc。 
下面，我们进一步分析这两个矩阵。 
 
Σ
Λc
(a)
(b)
X1
X2
X3
X4
X1
X2
X3
X4
PC1
PC2
PC3
PC4
PC1
PC2
PC3
PC4
0.686
 0.042
 0.042
1.274
1.274
0.516
0.516
0.190
 0.330
 0.330
3.116
 0.122
 0.122
1.296
1.296
0.581
4.228
0
0
0
0
0
0
0.243
0
0
0.078
0
0
0
0
0.024
 
图 3. 对比协方差矩阵Σ 和Λc热图 
 
分解前后 
大家在本书第12 章已经见过图 4 和图 5。 
如图 4 所示，数据矩阵X 中第三列 (即X3) 的方差最大，X3对方差和trace(Σ) 贡献超过68%。 
 
0.0
1.0
2.0
3.0
4.0
0.686
0.190
3.116
0.581
X1
X2
X3
X4
X1, 15.0%
X2, 4.2%
X3, 68.1%
X4, 12.7%
Variance
(a)
(b)
 
图 4. 协方差矩阵Σ 的主对角线成分，即方差 
我们在《矩阵力量》第13 章提过，特征值分解前后矩阵的迹不变，也就是说协方差矩阵Σ 的迹
trace(Σ) 等于的特征值方阵Λc迹trace(Λc)： 
 
(
)
(
)
trace
trace
c
=
Σ
Λ
 
(18) 


--- Page 8 ---

Page 8  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
即： 
 
2
1
1
D
D
j
j
j
j


=
=
=


 
(19) 
也就是说，PCA 不改变数据各个特征方差总和。 
而第j 个特征值λj 对trace(Λc) 的贡献百分比为： 
 
1
100%
j
D
i
i


=


 
(20) 
如图 5 所示，第一主成分的贡献超过92%，解释了数据中大部分“方差”。数据分析中，如果原始数据
特征很多，彼此之间又具有复杂的相关性，那么我们就可以考虑利用主成分分析对数据进行“降维”，减
少特征的数量。而这个过程又保留了原始数据主要的信息。 
PC1, 92.5%
PC2, 5.3%
4.228
0.243
0.078
0.024
0.0
1.0
2.0
3.0
4.0
(a)
(b)
PC1
PC2
PC3
PC4
 
图 5. Λc的主对角线成分，协方差矩阵Σ 的特征值 
陡坡图 
上一章介绍过我们经常用陡坡图可视化前p 个主成分解释总方差的百分比，即累积贡献率： 
 
1
1
100%
p
j
j
D
i
i


=
=



 
(21) 
图 6 所示为特征值分解协方差矩阵Σ 获得的陡坡图。观察陡坡图，可以帮助我们确定选取多少个主
成分。 
3
2
1
0
PC variance
4
0
40
80
20
60
100
Ratio of explained (%)
PC2
PC3
PC4
PC1
 
图 6. 陡坡图，特征值分解协方差矩阵Σ 
特征向量矩阵 
图 7 所示为特征向量矩阵Vc热图。Vc的每一列便代表一个主成分的方向，即Vc = [vc_1, vc_2, vc_3, vc_4] 
从左到右分别是第一、二、三、四主成分。这些主成分方向两两正交。 


--- Page 9 ---

Page 9  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
在主成分分析中，Vc叫主成分系数，也称为载荷 (loading)。注意，有一些参考文献中，载荷还要乘
上特征值的平方根，即
j
j
v
。 
Vc也可以通过经济型SVD 分解中心化矩阵Xc得到。 
0.36
 0.66
 0.085
 0.58
0.86
0.32
0.36
 0.73
0.6
0.17
0.076
 0.32
0.075
 0.48
0.55
0.75
PC1
PC2
PC3
PC4
vc_1
vc_2
vc_3
vc_4
Vc
 
图 7. 特征向量矩阵Vc热图 
投影 
由于Vc为正交矩阵，满足VcTVc = VcVcT = I，因此Vc本身也是规范正交基。如图 8 所示，将中心化
矩阵Xc投影到Vc这个规范正交基中得到数据矩阵Yc，即Yc = XcVc。通过图 8 中的Yc每一列的色差，我
们就可以看出来不同的次序主成分对数据总体方差的解释力度。 
《矩阵力量》第18 章介绍过SVD 分解的优化视角。 
利用L2范数，Vc的第一列列向量实际上是如下优化问题的解： 
 
_1
arg max  
       subject to: 
1
c
c
=
=
v
v
X v
v
 
(22) 
前文提过，ΛX本身是Yc的协方差矩阵。ΛX为对角方阵，因此Yc的任意两列之间线性相关系数为
0。也就是说，Vc完成了Xc的正交化，注意不是原始数据矩阵X 的正交化。 
请大家思考Yc的每一列的均值是多少？Yc的质心位置是什么？为什么？ 
Yc
Xc
=
@
Vc
 
图 8. 将中心化数据Xc投影到Vc 


--- Page 10 ---

Page 10  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
双标图 
如图 9 所示，双标图是可视化特征向量矩阵Vc的重要方法。 
以图 9 中蓝色背景的双标图为例，中心化数据Xc投影到第一、二主成分平面内的结果如四个箭头所
示。比如，X1、X2、X3、X4在PC1 上贡献的分量分别为0.36、−0.085、0.86、0.36，这正是如图 7 所示的
Vc第一列vc_1。 
我们还可以把投影数据的散点图也画在双标图上，大家已经在上一章看到很多例子，本章不再重
复。 
 
PC1
PC2
PC1
PC1
PC3
PC4
PC3
PC2
PC2
PC3
PC4
PC4
xc_1
xc_2
xc_3
xc_4
xc_1
xc_1
xc_1
xc_1
xc_1
xc_2
xc_2
xc_2
xc_2
xc_2
xc_3
xc_3
xc_3
xc_3
xc_3
xc_4
xc_4
xc_4
xc_4
xc_4
0.36
0.86
      
 
图 9. Vc双标图，特征值分解协方差矩阵Σ 
 
数据还原、误差 
将 (11) 展开写成： 


--- Page 11 ---

Page 11  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
T
T
_1
_1
T
_ 2
_ 2
_1
_ 2
_
T
_
_
T
T
T
T
_1
_1
_1
_ 2
_ 2
_ 2
_
_
_
_
_
_
1
c
c
c
c
c
c
c
c
c
c
c
D
c
D
c
D
D
c
c
c
c
c
c
c
D
c
D
c
D
c
j
c
j
c
j
j
s
s
s
s
s
s
s
=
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


= 















=
+
+
+
= 
U
S
V
v
v
X
u
u
u
v
u
v
u
v
u
v
u
v
 
(23) 
图 10 所示为用第一主成分逼近估计Xc，即： 
 
T
_1
_1
_1
First principal
ˆ
c
c
c
c
s
=
X
u
v
 
(24) 
图中可以看到，ˆ
c
X 和Xc非常相似；虽然ˆ
c
X 是个 150 × 4 矩阵，ˆ
c
X 的秩还是1。请大家回顾如何用
张量积计算ˆ
c
X 。图 10 中的Eε为误差，即
ˆ
c
c
=
−
E
X
X 。 
Eε
Xc
=
 
ˆ
c
X
 
图 10. 第一主成分估计Xc 
要想还原原始数据X，我们还需要考虑 (2) 这个等式关系，即： 
 
(
)
(
)
T
_
_
_
1
E
E
D
c
c
j
c
j
c
j
j
s
=
=
+
=
+

X
X
X
u
v
X  
(25) 
如果利用第一主成分估计原始数据矩阵X 的话，可以利用： 
 
(
)
T
_1
_1
_1
E
c
c
c
s

+
X
u
v
X  
(26) 
上式中，E(X) 为行向量，计算时用到了广播原则。 
大家可能会问，图 2 中特征值分解仅仅获得了Vc，没有Uc。难道我们还需要再对Xc做SVD 分解？
答案是不需要。 
《矩阵力量》第10 章介绍过“二次投影”，也就是说Xc可以写成： 
 
T
c
c
c
c
c
=
=
X
X I
X V V
 
(27) 
将Vc展开，上式可以写成： 


![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p011_i01.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p011_i02.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p011_i03.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p011_i04.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p011_i05.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p011_i06.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p011_i07.png)

--- Page 12 ---

Page 12  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
T
T
_1
T
_ 2
_1
_ 2
_
T
_
T
T
T
T
_1
_1
_ 2
_ 2
_
_
_
_
1
c
c
c
c
c
c
c
c
c
D
c
D
D
c
c
c
c
c
c
c
c
D
c
D
c
c
j
c
j
j=








=









=
+
+
+
=

V
V
v
v
X
X
v
v
v
v
X v
v
X v
v
X v
v
X
v
v
 
(28) 
所以，(24) 可以写成： 
 
T
_1
_1
_1
_1
ˆ
c
c
c
c
c
c
c
=
=

X
X v
v
X v
v
 
(29) 
(26) 则可以写成： 
 
(
)
_1
_1
E
c
c
c


+
X
X v
v
X  
(30) 
如果用第一、二主成分还原X，上式需要再加一项： 
 
(
)
_1
_1
_ 2
_ 2
Centroid
First principal
Second principal
E
c
c
c
c
c
c


+

+
X
X v
v
X v
v
X  
(31) 
鸢尾花书在不同位置反复强调数据单位，也就是量纲。如果原始数据的每列数据的量纲不一致，比
如高度、质量、时间、温度、密度、百分比、股价、收益率、GDP 等等。利用特征值分解协方差矩阵完
成PCA 就会有麻烦，因为大家通过图 9 可以看到每一个主成分是若干特征的“线性融合”。哪怕每一列数
据的量纲一致，比如鸢尾花前四列的单位都是厘米cm，这种PCA 技术路线还会受到不同特征方差大小
影响。解决这些问题的方法是特征值分解线性相关系数矩阵，这是本章后文要讨论的话题。 
 
椭圆：投影之前 
如图 11 所示，协方差矩阵Σ 椭球 (马氏距离为1) 在六个平面上的投影。 
通过旋转椭圆的形状、位置、旋转角度，我们可以读出标准差、相关性系数等重要信息。 
图 12 比较数据X 的分类和合并协方差矩阵对应的椭圆。 
对椭圆、合并方差这些概念感到陌生的话，请回顾《统计至简》第13 章。 


![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p012_i01.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p012_i02.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p012_i03.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p012_i04.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p012_i05.png)

![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p012_i06.png)

--- Page 13 ---

Page 13  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 2 cm
2 cm
0 cm
 2 cm
0 cm
2 cm
 X1   µ1
 X2   µ2
 X3   µ3
 X2   µ2
 X3   µ3
 X4   µ4
 
图 11. 马氏距离1 椭圆，协方差矩阵Σ 
 
Setosa
Versicolor
Virginica 
Pooled covariance matrix
 X1   µ1
 X2   µ2
 X3   µ3
 X2   µ2
 X3   µ3
 X4   µ4
 0.8 cm
0.8 cm
0 cm
 0.8 cm
0 cm
0.8 cm
 
图 12. 马氏距离1 椭圆，数据X 的分类、合并协方差矩阵Σ 
 
椭圆：投影之后 
将中心化数据Xc投影到Vc得到的结果为Yc： 


--- Page 14 ---

Page 14  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
c
c
c
=
Y
X V  
(32) 
Yc的协方差矩阵就是X 的协方差矩阵的特征值矩阵。 
图 13 所示为Yc的协方差矩阵在六个平面上的投影，这些椭圆都是正椭圆。Yc的协方差矩阵实际上
就是Σ 的特征值矩阵。 
图 14 比较数据Yc的分类和合并协方差矩阵对应的椭圆。 
 
PC1
PC2
PC3
PC2
PC3
PC4
 2 cm
2 cm
0 cm
 2 cm
0 cm
2 cm
 
图 13. 马氏距离1 椭圆，Yc的协方差矩阵 
 


--- Page 15 ---

Page 15  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
PC1
PC2
PC3
PC2
PC3
PC4
Setosa
Versicolor
Virginica 
Pooled covariance matrix
 
图 14. 马氏距离1 椭圆，数据Yc的分类、合并协方差矩阵Σ 
 
16.3 格拉姆矩阵：原始数据 
特征值分解 
图 15 所示为特征值分解格拉姆矩阵G。 
注意，前文提过为了便于和协方差矩阵比较，本章中用的格拉姆矩阵G 实际上是XTX/(n – 1)。 
图 15 中的格拉姆矩阵G 为对称矩阵，因此这个特征值分解同样是谱分解。 
VX为正交矩阵，满足VXTVX = VXVXT = I。ΛX为对角矩阵，对角线元素为特征值，特征值从大到小
排列。图 16 对比格拉姆矩阵G 和ΛX。下面，我们进一步分析这两个矩阵。 
 
G
=
VX
@
ΛX
VX
T
@
 
图 15. 特征值分解格拉姆矩阵G 
 


--- Page 16 ---

Page 16  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
G
ΛX
(a)
(b)
35.069 17.942
17.942
23.381
23.381
7.571
7.571
9.600
11.237
11.237 17.334
3.570
3.570
5.833
5.833
2.029
61.801
0
0
0
0
0
0
2.117
0
0
0.080
0
0
0
0
0.024
X1
X2
X3
X4
X1
X2
X3
X4
PC1
PC2
PC3
PC4
PC1
PC2
PC3
PC4
 
图 16. 对比G 和ΛX热图 
 
分解前后 
G 和ΛX的主对角线之和相同，即trace(G) = trace(ΛX)。如图 17 所示，矩阵G 的主对角成分为矩阵X
的每一列向量的模除以n – 1，代表某个特征相对于原点的分散情况，即“不去均值”的方差。 
而trace(G) 相当于数据整体相对于原点的分散度量。如图 17 所示，矩阵X 的第一列和第三列贡献最
大。经过特征值分解之后，如图 18 所示，第一主成分解释了大部分数据分散情况，占比高达96.3%。 
 
X1
X2
X3
X4
35.069
9.600
17.334
2.029
X1, 54.8%
X2, 15.0%
X3, 27.1%
X4, 3.2%
0
20
40
60
(a)
(b)
 
图 17. G 的主对角线成分 
0
20
40
60
PC1
PC2
PC3
PC4
61.801
2.117
0.080
0.024
PC1, 96.3%
PC2, 3.3%
(a)
(b)
 
图 18. ΛX的主对角线成分，格拉姆矩阵G 的特征值 
陡坡图 
图 19 所示为在特征值分解格拉姆矩阵G 主成分分析的陡坡图。 


--- Page 17 ---

Page 17  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
PC2
PC3
PC4
PC1
60
40
20
0
PC variance
0
40
80
20
60
100
Ratio of explained (%)
 
图 19. 陡坡图，特征值分解格拉姆矩阵G 
特征向量矩阵 
图 20 所示为特征向量矩阵VX热图。显然，图 20 不同于图 7。 
0.75
0.28
0.38
0.5
0.51
0.32
0.17
0.55
 0.68
 0.71
 0.06
 0.32
 0.34
 0.48
 0.54
0.75
PC1
PC2
PC3
PC4
vX_1
vX_2
vX_3
vX_4
VX
 
图 20. 特征向量矩阵VX热图 
投影 
图 21 是将原始数据X 投影到VX，即YX = XVX。YX的特点是其格拉姆矩阵为对角方阵，也就是说
YX的列向量两两正交。 
注意，两两正交不代表线性无关。 
YX
X
=
@
VX
 
图 21. 将原始数据X 投影到VX 
 


--- Page 18 ---

Page 18  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
正交矩阵VX也是一个规范正交基，VX是因原始数据X 而生。前文提到，Vc同样是一个规范正交
基，但是Vc是因中心化数据矩阵Xc而生。 
我们当然可以将X 投影到Vc这个规范正交基中，大家可以自行验证XVc的协方差和XcVc相同，都
是对角方阵。也就是说，XVc的列向量也是线性无关。但是，XVc的质心不再是原点。 
 
双标图 
图 22 所示为VX的双标图。请大家自行比较图 9 和图 22。 
 
PC1
PC2
PC1
PC1
PC3
PC4
PC3
PC2
PC2
PC3
PC4
PC4
x1
x2
x3
x4
x1
x1
x1
x1
x1
x2
x2
x2
x2
x2
x3
x3
x3
x3
x3
x4
x4
x4
x4
x4
 
图 22. VX双标图，特征值分解格拉姆矩阵G 
 
数据还原、误差 
由于本节中PCA 分析直接采用特征值分解格拉姆矩阵G，根据 (1)，利用第一主成分还原原始数据
X 时我们不需要加入质心成分： 
 
_1
_1


X
X
X
Xv
v
 
(33) 
如果用第一、二主成分还原X，上式也需要再加一项： 


--- Page 19 ---

Page 19  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
_1
_1
_ 2
_ 2
First principal
Second principal


+

X
X
X
X
X
Xv
v
Xv
v
 
(34) 
 
E
X
ˆX
=
 
 
图 23. 第一主成分估计X 
 
椭圆：投影之前 
图 24 所示为格拉姆矩阵G 对应的旋转椭圆。G 相当于“不去均值”的协方差矩阵。观察图 24，我们
发现椭圆的朝向都是一三象限，而且椭圆都细长。比较图 11 和图 24，大家应该理解为什么需要去均值。 
 X1
 X2
 X3
 X2
 X3
 X4
 8 cm
8 cm
0 cm
 8 cm
0 cm
8 cm
 
图 24. 马氏距离1 椭圆，“不去均值”的协方差矩阵Σ 
 
椭圆：投影之后 
经过YX = XVX投影之后，图 25 所示YX协方差矩阵对应的椭圆。 


![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p019_i01.png)

--- Page 20 ---

Page 20  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
PC1
PC2
PC3
PC2
PC3
PC4
 8 cm
8 cm
0 cm
 8 cm
0 cm
8 cm
 
图 25. 马氏距离1 椭圆，YX 的协方差矩阵 
16.4 相关性系数矩阵：标准化数据 
标准化数据ZX相当于是Z 分数，因此消除了特征量纲影响。因此，特征值分解相关系数矩阵不再
受量纲影响。此外，标准化数据每一列特征数据均值均为0，方差为1。这也消除了较大方差特征的影
响。 
 
特征值分解 
图 26 所示为特征值分解相关性系数矩阵P，P 的主对角线都是1，P 对角线之外的元素都是线性相
关系数。图 27 对比相关性系数矩阵P 和ΛZ热图。同样地，P 和ΛZ主对角线之和相同，即trace(P) = 
trace(ΛZ)。 
 
P
=
VZ
@
ΛZ
VZ
T
@
 
图 26. 特征值分解相关性系数矩阵P 
 


--- Page 21 ---

Page 21  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
P
ΛZ
(a)
(b)
X1
X2
X3
X4
X1
X2
X3
X4
PC1
PC2
PC3
PC4
PC1
PC2
PC3
PC4
2.918
0
0
0
0
0
0
0.914
0
0
0.147
0
0
0
0
0.021
1
 0.118
 0.118
0.872
0.872
0.818
0.818
1
 0.428
 0.428
1
 0.366
 0.366
0.963
0.963
1
 
图 27. 对比相关性系数矩阵P 和ΛZ热图 
 
分解前后 
图 4 中，X3对方差和trace(Σ) 贡献超过68%，而X2的贡献小于5%。而图 28 中每个特征经过标准化之
后，贡献率完全相同。方差小特征也可能含有重要的信息，利用特征值分解相关性系数完成PCA，可以
消除这种顾虑。 
 
X1, 25%
X2, 25%
X3, 25%
X4, 25%
0
1
2
X1
X2
X3
X4
(a)
(b)
 
图 28. 相关性系数矩阵P 主对角线成分 
PC1, 73.0%
PC2, 22.9%
0
1
2
PC1
PC2
PC3
PC4
2.918
0.914
0.147
0.021
(a)
(b)
 
图 29. ΛZ的主对角线成分，相关性系数矩阵P 特征值 
 
陡坡图 
图 30 所示为特征值分解相关性系数矩阵P 主成分分析结果陡坡图。第一主成分贡献小于80%。 
 


--- Page 22 ---

Page 22  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0
40
80
20
60
100
Ratio of explained (%)
2
1
0
PC variance
3
PC2
PC3
PC4
PC1
 
图 30. 陡坡图，特征值分解相关性系数矩阵P 
 
特征向量矩阵 
图 31 所示为特征向量矩阵VZ热图。这幅图和图 7、图 20 均不同。 
PC1
PC2
PC3
PC4
0.52
 0.38
 0.27
 0.72
0.58
0.26
0.56
 0.92
0.24
 0.024
0.14
 0.12
 0.067
 0.80
0.63
0.52
vZ_1
vZ_2
vZ_3
vZ_4
VZ
 
图 31. 特征向量矩阵VZ热图 
 
投影 
图 32 所示为标准化数据Z 投影到VZ得到数据矩阵YZ。同样地，正交矩阵VZ也是一个规范正交
基，而VZ是因中心化数据ZX而生。 
请大家将原数据X、中心化Xc 也投影到VZ中，并检验结果的协方差矩阵和质心。 
 
YZ
Z
=
@
VZ
 


--- Page 23 ---

Page 23  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 32. 中心化数据Z 投影到VZ 
 
双标图 
图 33 所示为VZ双标图，请大家比较本章三幅双标图。 
 
PC1
PC2
PC1
PC1
PC3
PC4
PC3
PC2
PC2
PC3
PC4
PC4
z1
z2
z3
z4
z1
z1
z1
z1
z1
z2
z2
z2
z2
z2
z3
z3
z3
z3
z3
z4
z4
z4
z4
z4
 
图 33. VZ双标图，特征值分解相关性系数矩阵P 
 
数据还原、误差 
图 34 所示为第一主成分估计ZX： 
 
_1
_1


X
X
X
X
Z
Z v
v
 
(35) 
 


--- Page 24 ---

Page 24  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
E
Z
=
 
ˆZ
 
图 34. 第一主成分还原ZX 
 
ZX可以写成： 
 
(
)
(
)
1
_
_
1
E
D
j
j
j
−
=
=
−
=


X
X
X
X
Z
X
X
D
Z v
v
 
(36) 
用VZ还原X： 
 
(
)
_
_
1
E
D
j
j
j=


=

+





X
X
X
X
Z v
v
D
X  
(37) 
用VZ第一主成分估计X： 
 
(
)
(
)
_1
_1
First principal
E


+
X
X
X
X
Z v
v
D
X  
(38) 
其中，D 起到缩放的作用，E(X) 是平移的作用。 
 
椭圆：投影之前 
图 35 所示为投影之前相关性系数矩阵P 对应的椭圆。请大家特别和前文协方差矩阵对应椭圆进行
比较。 
 


![图](.././Book7_Images/Book7_Ch16_主成分分析进阶/Book7_Ch16_主成分分析进阶_p024_i01.png)

--- Page 25 ---

Page 25  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 Z1
Z2
Z3
Z2
Z3
Z4
 2
 2
0
 2
0
2
 
图 35. 马氏距离1 椭圆，相关性系数矩阵P 
 
椭圆：投影之后 
图 36 所示为投影之后正椭圆的位置和形状。 
PC1
PC2
PC3
PC2
PC3
PC4
 2
 2
0
 2
0
2
 
图 36. 马氏距离1 椭圆，YZ 的协方差矩阵 
 
自定义函数 


--- Page 26 ---

Page 26  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
Bk7_Ch16_01.ipynb 绘制本章大部分图片。这段代码文件自定了很多函数，下面聊聊代码 1。这段代
码为自定义函数用来完成PCA。 
注意，这个函数还可以进一步简化，这个任务留给大家完成。 
a 计算原始数据的格拉姆矩阵。为了在数值上和其他方法具有可比性，这个格拉姆矩阵每个元素除
以(n – 1)；其中，n 为样本数。 
b 对数据去均值。 
c 计算原始数据的协方差矩阵。 
d 对数据标准化。 
e 计算原始数据的相关性系数矩阵。 
请大家自行学习Bk7_Ch16_01.ipynb 剩余自定义函数。 
 
#%% self-defined PCA function
def PCA(X, method = 'demean'):
    
    n = len(X) 
    # number of sample data
    
    if method == 'original':
        XX = X.dropna()
        GG = (XX.T @ XX)/(n - 1) 
        # devided by (n-1) to make results comparable
        variance_V, V = np.linalg.eig(GG)
        
    elif method == 'demean':
        XX = (X - X.mean()).dropna()
        GG = XX.T @ XX/(n - 1)
        variance_V, V = np.linalg.eig(GG)
        
    elif method == 'normalize':
        XX = (X - X.mean())/X.std().dropna()
        GG = XX.T @ XX/(n - 1)
        variance_V, V = np.linalg.eig(GG)
        
    else:
            print('Method does not exist. '
                  'Choose from original, demean, and normalize')
            
    original_variance = np.diag(GG)
   
    explained_variance_ratio = variance_V / np.sum(variance_V)
    return [explained_variance_ratio, 
            variance_V, V, 
            original_variance, GG, XX]
a
b
c
d
e
 
代码 1. 自定义PCA 函数  |  
Bk7_Ch16_01.ipynb 
 
 


--- Page 27 ---

Page 27  |  Chapter 16 主成分分析进阶  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
主成分分析是鸢尾花书的“常客”，我们用椭圆、数据、格拉姆矩阵、协方差矩阵、特征值分解、奇
异值分解、线性组合、优化、随机变量的线性函数等等视角探讨过主成分分析。换句话来说，机器学习
常用的数学工具在主成分分析处达到了一种融合，大家也看到了数学板块实际上不是一个个孤立的个
体，它们有其内在联系和网络。 
下一章我们将主要介绍和主成分分析相关的回归算法。此外，本书后续还要介绍核主成分分析。 
 
 
在用椭圆理解数据、解释主成分分析方面，以下论文给本章很多启发，欢迎大家阅读： 
https://arxiv.org/pdf/1302.4881.pdf 
 
 

