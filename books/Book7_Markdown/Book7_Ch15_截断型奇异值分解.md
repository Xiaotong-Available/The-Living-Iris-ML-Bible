# Book7_Ch15_截断型奇异值分解


--- Page 1 ---

Page 1  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
15 
Truncated Singular Value Decomposition 
截断奇异值分解 
用截断型SVD 完成主成分分析 
 
 
给我一个立足之地，一个足够长的杠杆，我将撬动世界。 
Give me a place to stand, and a lever long enough, and I will move the world.  
—— 阿基米德 (Archimedes)  |  古希腊数学家、物理学家  |  287 BC ~ 212 BC 
 
 
◄ 
seaborn.heatmap() 绘制数据热图 
◄ 
numpy.linalg.eig() 特征值分解 
◄ 
numpy.linalg.svd() 奇异值分解 
◄ 
sklearn.decomposition.TruncatedSVD() 截断SVD 分解 
 
 
 
截断奇异值分解
四种SVD
经济型
完全型
几何视角
紧凑型
截断型
优化视角
 
 


--- Page 2 ---

Page 2  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
15.1 几何视角看奇异值分解 
奇异值分解 (Singular Value Decomposition, SVD) 是机器学习重要的数学利器；因此，鸢尾花书从
《编程不难》开始就从各个角度展示奇异值分解。 
比如，《可视之美》介绍过4 种不同形状矩阵 (2 × 2 方阵、3 × 3 方阵、3 × 2 细高矩阵、2 × 3 矮胖
矩阵) SVD 分解结果对应的几何变换。 
下面，我们简单回顾图 1 所示3 × 2 细高矩阵的完全型SVD 分解的几何视角。 
 
3 × 2
A
=
U
S
VT
3 × 2
3 × 3
2 × 2
@
@
 
图 1. 细高型矩阵的完全型SVD 分解 
 
矩阵A 的完全型SVD 分解结果为。 
 
T
=
A
USV  
(1) 
其中，S 为对角阵，其主对角线元素sj (j = 1, 2, …, D) 为奇异值 (singular value)。 
U 的列向量称作左奇异向量 (left singular vector)。 
V 的列向量称作右奇异向量 (right singular vector)。 
SVD 分解有四种主要形式，完全型是其中一种。 
在完全型SVD 分解中，U 和V 为正交矩阵，即U @ UT = I 且V @ VT = I。 
举个例子，对形状为3 × 2 的矩阵A 进行SVD 分解 
 
T
1
6
2 2
3 3
0
1
3
2 2
2 2
1
1
2
6
0
3 3 @
1 @
2 2
2 2
1
0
1
6
2 2
3 3














=
=
−








−










−








V
S
U
A
 
(2) 
从几何角度来看，图 2 中Ax = y 完成的几何操作可以写成USVTx = y。 
 
3 × 2
A
x
@
2 × 1
3 × 1
y
=
Ax = y
 
图 2. 列向量x 在细高矩阵A 映射下结果为列向量y 
 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p002_i01.png)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p002_i02.png)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p002_i03.png)

--- Page 3 ---

Page 3  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
也就是说，矩阵A 完成的几何变换可以拆解为三步——旋转 (VT) → 缩放 (S) →旋转 (U)。 
如图 3 所示，VT的旋转发生在
2 ，U 的旋转则发生在
3 。缩放 (S) 虽然将数据“升维”，但是结果还
是在三维空间的一个 (过原点) 斜面上。 
有关图 3 介绍的可视化方案，请大家参考《可视之美》；有关奇异值的数学原理请大家参考
《矩阵力量》。 
 
0
1
1
1
1
0




= 





A
1
6
2 2
3 3
2
6
0
3 3
1
6
2 2
3 3




=
−




−




U
3
1




= 





S
2D rotation
Scaling + 
dimensionality 
expansion
3D rotation
T
2 2
2 2
2 2
2 2


= 

−




V
 
图 3. 完全型SVD 分解的几何视角 
 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p003_i01.png)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p003_i02.png)

--- Page 4 ---

Page 4  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
15.2 四种SVD 分解 
《矩阵力量》第16 章介绍了四种奇异值分解——完全型 (full)、经济型 (economy-size, thin)、紧凑型 
(compact)、截断型 (truncated)。图 4 ~ 图 7 展示了它们之间的关系。 
图 7 中截断型SVD 分解就是本章用于主成分分析的数学工具，并注意图中的约等号。请大家格外注
意紧缩型SVD 分解存在的前提。 
sklearn.decomposition.TruncatedSVD() 这个函数就是用截断型SVD 分解完成PCA。 
请大家参考矩阵力量第16 章将推导过程写到对应图像上。 
请大家顺便回顾《矩阵力量》第6 章有关分块矩阵乘法相关内容。 
 
X
=
Un×n
@
Sn×D
VT
n × D
n × n
n × D
D × D
@
 
图 4. 完全型SVD 分解 
 
X
=
Un×n
@
Sn×D
VT
n × D
n × n
n × D
D × D
X
=
Un×D
@
SD×D
VT
n × D
n × D
D × D
D × D
@
@
 
图 5. 从完全型到经济型 
 


--- Page 5 ---

Page 5  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
X
=
Un×D
@
SD×D
VT
n × D
n × D
D × D
D × D
X
=
Un×r
@
Sr×r
(VD×r)T
n × D
n × r
r × r
r × D
@
@
S(D r)×(D r) = O
 
图 6. 从经济型到紧缩型 
 
X
=
Un×r
@
Sr×r
(VD×r)T
n × D
n × r
r × r
r × D
=
Un×p
@
Sp×p
(VD×p)T
n × D
n × p
p × p
p × D
ˆX
 
@
n × D
X
@
 
图 7. 从紧缩型到截断型 
 
15.3 几何视角看截断型SVD 
如图 5 下图所示，对于形状为n × D 原始数据矩阵X，其经济型SVD 分解为。 


--- Page 6 ---

Page 6  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
T
n D
n D
D D
D D




=
X
U
S
V
 
(3) 
其中，U 和X 的形状相同，U 的列向量为单位向量且两两正交；V 还是D × D 方阵，V 的列向量也
是单位向量且两两正交。 
 
X
=
@
@
U
S
VT
n × D
u1
n × D
D × D
D × D
s1
v1
T
 
图 8. 原始数据经济型SVD 分解 
 
矩阵乘法第二视角 
《矩阵力量》介绍过理解矩阵乘法的两个视角。根据矩阵乘法第二视角，原始数据矩阵X 的经济型
SVD 分解可以展开写成D 个矩阵相加。 
 


T
1
1
T
2
T
T
T
T
2
1
2
1
1 1
2
2
2
1
T
n D
D D
D D
D
n D
D
D
D
D
j
j
j
j
D
D
s
s
s
s
s
s
s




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
=
=
+
+
+
=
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

U
V
S
v
v
X
u
u
u
u v
u v
u v
u v
v
 (4) 
由于uj和vj都是单位向量，即L2模都为1；它们之间只存在方向分别，不存在大小的分别。因此，
奇异值sj的大小体现出主成分的重要性。 
上一章在绘制陡坡图时采用的是特征值；当然，陡坡图也可以用奇异值来画。 
 
u1
s1
v1
T
s1u1v1
T
@
=
×
u2
s2
v2
T
s2u2v2
T
@
=
×
 
图 9. 前两个主成分还原部分原始数据 
 
如果奇异值s1、s2 … sD由小到大排列，v1就是第一主成分载荷，u1就是第一主成分因子得分。 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p006_i01.png)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p006_i02.png)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p006_i03.png)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p006_i04.png)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p006_i05.png)

--- Page 7 ---

Page 7  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
X
s1u1v1
T
s2u2v2
T
sDuDvD
T
=
+
+
...
+
 
图 10. 原始数据相当于由D 个形状相同矩阵求和的结果 
 
如图 11 所示，用前p 个主成分还原原始数据 
 
(
)
T
T
1
ˆ
p
n D
n D
n p
p p
D p
j
j
j
j
s





=

=
= 
X
X
U
S
V
u v
 
(5) 
注意，如果假设前p 个奇异值sj均大于0。这样，矩阵ˆ
n D

X
的秩为p。也就是说，在sj均大于0 的
前提下，上式中每叠加一层
T
j
j
j
s u v
，ˆ
n D

X
的秩就增大1。 
举个例子，
T
1
1 1
ˆ
n D
s

=
X
u v
的秩为1；
T
T
1
1 1
2
2
2
ˆ
n D
s
s

=
+
X
u v
u v
的秩为2。 
 
X
Eerror
=
 
s1u1v1
T
s2u2v2
T
spupvp
T
+
+   +
Un×p
Sp×p
(VD×p)T
n × D
n × p
p × p
p × D
ˆX
@
@
n × D
n × D
n × D
n × D
n × D
 
 
图 11. 用前p 个主成分还原原始数据 
 


--- Page 8 ---

Page 8  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
投影视角 
下面，我们再从投影视角理解截断型SVD 分解。 
将 (3) 写成 
 
n D
D D
n D
D D




=
X
V
U
S
 
(6) 
上式相当于将X 投影到V 空间中。 
 
X
@
=
@
V
U
S
n × D
v1
n × D
D × D
D × D
s1
u1
Project
 
图 12. 原始数据向V 投影 
 
也用矩阵乘法第二视角，将 (6) 写成 
 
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
D D
n D
n D
D
D
V
D
s
s
s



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


U
X
v
v
v
u
u
u
 
(7) 
进一步展开得到 
 




1
2
1
1
2
2
D
D
D
s
s
s
=
Xv
Xv
Xv
u
u
u
 
(8) 
从几何角度，X 朝vj投影结果为
j
j
s u 。 
 
j
j
j
s
=
Xv
u  
(9) 
图 13 所示为原始数据朝v1投影结果为
1
1
s u 。由于
1
j =
u
，
j
js
=
Xv
。 
 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p008_i01.png)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p008_i02.png)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p008_i03.png)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p008_i04.png)

--- Page 9 ---

Page 9  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
X
@
=
n × D
v1
n × 1
s1
u1
Project
×
D × 1
 
图 13. 原始数据向v1投影 
 
那么问题来了，如何找到v1？这就需要构造优化问题。 
 
15.4 优化视角看截断型SVD 
有了上面的铺垫，我们便可以讨论奇异值分解中的优化问题。 
 
最大L2 范数 
如图 14 所示，我们要在
D 中找到一个单位向量v 让投影结果y = Xv 的L2范数最大，即。 
 
arg max
subject to: 
1
=
v
Xv
v
 
(10) 
而上式的最大值为奇异值s1。 
 
X
@
=
n × D
v
n × 1
y
Project
D × 1
x(i)
y(i)
 
图 14. 原始数据向v 投影 
如图 15 所示，列向量y 的元素y(i) 就是在v 方向上y(i) 到原点的距离。 
 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p009_i01.png)

--- Page 10 ---

Page 10  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
O
v
X
y
x(i)
y(i)
 
图 15. 几何角度来看原始数据向v 投影 
 
格拉姆矩阵最大特征值 
将Xv 平方后，(10) 等价于。 
 
2
2
arg max
subject to: 
1
=
v
Xv
v
 
(11) 
这便是最大化图 15 中投影结果平方和。 
(11) 相当于找到格拉姆矩阵G = XTX 的最大特征值λ1，即 
 
T
arg max
subject to: 
1
=
v
v Gv
v
 
(12) 
显然，最大值特征值和最大奇异值之间的关系为
2
1
1s
=
。请大家回顾如何用拉格朗日乘子法求解上
述优化问题。 
 
瑞利商 
《矩阵力量》第18 章介绍过，(12) 等价于 
 
T
T
arg max
x
x Gx
x x  
(13) 
其中，x 不为零向量。上式就是求解瑞利商的最大值。图 16 所示为理解瑞利商的两个视角，请大家
自行回顾《可视之美》相关内容。 
 


--- Page 11 ---

Page 11  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0 (0°)
π/2 (90°)
π (180°)
θ
π/2 (90°)
π (180°)
3π/2 (270°)
2π (360°)
0 (0°)
φ 
φ 
θ
 
图 16. 两个理解瑞利商的视角 
 
矩阵F-范数 
《矩阵力量》第18 章专门介绍过矩阵的弗罗贝尼乌斯范数 (Frobenius norm)，简称F-范数： 
 
2
,
1
1
m
n
i j
F
i
j
a
=
=
= 
A
 
(14) 
也就是说，矩阵A 的F-范数就是矩阵所有元素的平方和，再开方。 
由于矩阵A 的所有元素平方和就是A 的格拉姆矩阵 (ATA) 的迹，即： 
 
(
)
2
T
,
1
1
tr
m
n
i j
F
i
j
a
=
=
=
=

A
A A  
(15) 
而上述结果还可以写成： 
 
(
)
min
,
1
m n
F
i
i

=
=

A
 
(16) 
其中，
(
)
min
,
1
m n
i
i

=
为格拉姆矩阵
T
A A 的特征值之和。 
由于，格拉姆矩阵
T
A A 的特征值和A 的奇异值存在等式关系
2
i
is
=
，(16) 还可以写成： 
 
2
1
1
n
n
i
i
i
i
F
s

=
=
=
= 

A
 
(17) 
如果矩阵A 的奇异值分解为A = USV，这样A 的F-范数还可以写成 
 
2
1
n
i
F
i
F
s
=
=
=

A
S
 
(18) 
有了矩阵F-范数，我们便多了一个理解截断奇异值分解的视角。 
对于数据矩阵X，ˆX 是其秩不超过p 的最优近似，则。 


--- Page 12 ---

Page 12  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
2
2
2
2
1
2
1
ˆ
D
i
p
p
F
D
i
p
s
s
s
s
+
+
= +
=
+
−
=
+

X
X
 
(19) 
上式便代表降维数据相对原始数据的“信息损失”。 
还是回到图 15，我们可以发现 (11) 是最大化投影结果的平方和；而上式则代表另外一个优化问题的
解——最小化真实数据点和投影数据之间距离的平方和。 
 
O
v
X
ˆX
 
图 17. 最小化原始数据X 和近似数据ˆX 之间“距离” 
 
数据是否中心化、标准化 
如图 18 所示，当数据中心化后，其质心移动到了原点。对中心化数据进行SVD 分解相当于对原始
数据协方差矩阵的EVD 分解。而当数据标准化后，对标准化数据进行SVD 分解相当于对原始数据相关
性系数矩阵的EVD 分解。这是下一章要重点展开讨论的内容。 
 
Xc = X   E(X)
v
y(i)
 
图 18. 几何角度来看中心化数据向v 投影 
 
15.5 分析鸢尾花照片 
本节用截断奇异值分解分析鸢尾花照片。图 19 所示为作者拍的一章鸢尾花照片，经过黑白化处理后
的每个像素都是 [0, 1] 范围内的数字。所以整幅图片可以看成一个数据矩阵。 
《可视之美》一册专门介绍过彩色和黑白图像之间转换。 
 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p012_i01.png)

--- Page 13 ---

Page 13  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
0
500
1000
1500
2000
2500
0
500
1000
1500
2000
2500
 
图 19. 鸢尾花图片，经过黑白处理 
图 20 所示为利用SVD 分解得到的奇异值随主成分变化。图 21 所示为特征值随主成分变化。图 22 所示
为累积解释方差百分比随主成分变化。我们可以发现前10 个主成分已经解释超过90%的方差。 
 
100
101
102
103
Principal component
1200
1000
800
600
400
200
0
Singular value
 
图 20. 奇异值随主成分变化 
100
101
102
103
Principal component
500
400
300
200
100
0
Eigen value
 
图 21. 特征值随主成分变化 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p013_i01.jpeg)

--- Page 14 ---

Page 14  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
100
101
102
103
Principal component
94
92
88
85
Cumulative variance 
explained (%)
100
 
图 22. 累积解释方差百分比随主成分变化 
 
图 23 所示为利用第1 主元还原鸢尾花图片，左图为还原结果，右图为误差。左图中，鸢尾花还难觅
踪影。图 24 所示为利用第1、2 主元还原鸢尾花照片。如图 25 所示，这幅图相当于由2 个秩一矩阵叠加而
成。图 26 所示为利用前4 个主元还原鸢尾花照片。这幅图相当于由4 个秩一矩阵叠加而成，具体如图 27
所示。 
在图 24 和图 26 两幅图的左图中我们仅仅能够看到“格子”。 
图 28 的左图利用前16 个主元还原照片，我们已经能够看到鸢尾花的样子。注意这幅图的秩为16，
也就是说它是由16 个秩一矩阵叠加而成。 
图 29 所示为利用前64 个主元还原鸢尾花图片，图形已经很清晰。相比原图片，图 29 的数据发生大
幅压缩，仅仅保留了大概2.5% (64/2714)。 
这种利用PCA 进行图像降维方法用途很广泛。比如，在人脸识别中，特征脸 (eigenface) 是一种基
于PCA 的特征提取方法，用于将人脸图像转换成低维特征向量进行分类或识别。特征脸是指由PCA 分
解出来的主成分图像，它们是一组基于训练数据集的线性组合，每个特征脸表示了一个数据集中的特定
方向，可以看作是数据集的主要特征或重要性征。 
特征脸的提取过程可以分为以下几步：1) 对人脸图像进行预处理，比如灰度化、尺度归一化、去除
噪声等。2) 将预处理后的图像转换成向量形式。3) 将向量集合进行PCA 降维，得到一组主成分向量，
也就是特征脸。4） 将人脸图像向量投影到主成分向量上，得到每个人脸的特征向量表示。 
特征脸在人脸识别中的作用是对人脸图像进行有效的特征提取和降维，使得原始图像数据被压缩到
一个低维空间中，并且保留了原始数据中的大部分信息。通过比较人脸图像的特征向量之间的相似度，
可以进行人脸识别、验证等应用。 
 


--- Page 15 ---

Page 15  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
X reproduced with 1 PC
Error
0
1000
2000
0
1000
2000
0
1000
2000
0
1000
2000
 
图 23. 利用第1 主元还原鸢尾花照片 
X reproduced with 2 PCs
Error
0
1000
2000
0
1000
2000
0
1000
2000
0
1000
2000
 
图 24. 利用第1、2 主元还原鸢尾花照片 
 
s1u1v1
T
s2u2v2
T
X reproduced 
with 4 PCs
=
+
2 rank-one matrices
 
图 25. 前2 个秩一矩阵叠加 
 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p015_i01.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p015_i02.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p015_i03.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p015_i04.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p015_i05.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p015_i06.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p015_i07.jpeg)

--- Page 16 ---

Page 16  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
X reproduced with 4 PCs
Error
0
1000
2000
0
1000
2000
0
1000
2000
0
1000
2000
 
图 26. 利用第1、2、3、4 主元还原鸢尾花照片 
 
s1u1v1
T
s2u2v2
T
s3u3v3
T
s4u4v4
T
X reproduced 
with 4 PCs
=
+
+
+
4 rank-one matrices
 
图 27. 前4 个秩一矩阵叠加 
 
X reproduced with 16 PCs
Error
0
1000
2000
0
1000
2000
0
1000
2000
0
1000
2000
 
图 28. 利用前16 个主元还原鸢尾花照片 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p016_i01.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p016_i02.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p016_i03.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p016_i04.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p016_i05.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p016_i06.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p016_i07.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p016_i08.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p016_i09.jpeg)

--- Page 17 ---

Page 17  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
X reproduced with 64 PCs
Error
0
1000
2000
0
1000
2000
0
1000
2000
0
1000
2000
 
图 29. 利用前64 个主元还原鸢尾花照片 
 
Bk7_Ch15_01.ipynb 绘制本节图片。鸢尾花照片也在文件夹中。下面首先聊聊代码 1 中关键语句。 
a 用skimage.io.imread()先将照片读入，然后再用skimage.color.rgb2gray()将照片
转化为灰度图片，数据保存在X 中。矩阵X 中元素的取值范围为 [0, 1]，代表灰度值。 
利用X.shape 大家可以知道矩阵X 的形状为(2990, 2714)。 
同时，利用np.linalg.matrix_rank(X)，我们可以知道数据矩阵的秩为2714。 
b 用matplotlib.pyplot.imshow()可视化灰度照片，并指定颜色映射为灰度。 
c 利用numpy.linalg.svd()对矩阵X 进行SVD 分解。 
d 可视化奇异值变化。Bk7_Ch15_01.ipynb 还给出代码展示特征值变化，请大家自行学习。 
e 设置横轴为对数刻度以更清晰地显示奇异值的分布。 
f 设定近似矩阵的秩为16，也就是用16 层秩一矩阵叠加还原原始数据，计算过程对应g 。 
h 还是用matplotlib.pyplot.imshow()可视化近似矩阵。 
i 可视化误差。 
 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p017_i01.jpeg)

![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p017_i02.jpeg)

--- Page 18 ---

Page 18  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
from skimage import color
from skimage import io
# 读入照片，并将其转化为黑白
X = color.rgb2gray(io.imread('iris_photo.jpg'))
# 可视化照片
fig, axs = plt.subplots()
plt.imshow(X, cmap='gray')
# SVD分解
U, S, V = np.linalg.svd(X)
# 可视化奇异值
fig, ax = plt.subplots()
plt.plot(component_idx, S)
plt.grid()
ax.set_xscale('log')
plt.xlabel("Principal component")
plt.ylabel("Singular value")
rank = 16
# 近似数据
X_reconstruction = U[:, :rank] * S[:rank] @ V[:rank,:]
fig, axs = plt.subplots(1, 2)
axs[0].imshow(X_reconstruction, cmap='gray')
axs[0].set_title('X_reproduced with ' + 
                 str(rank) + 
                 ' PCs')
# 误差
axs[1].imshow(X - X_reconstruction, cmap='gray')
axs[1].set_title('Error')
a
g
b
c
d
e
f
h
i
 
代码 1. numpy.linalg.svd()完成截断奇异值分解  |  
Bk7_Ch15_01.ipynb 
 
代码 2 介绍如何使用sklearn.decomposition.TruncatedSVD() 完成截断奇异值分解。 
a 利用sklearn.decomposition.TruncatedSVD() 创建截断奇异值分解实例svd，并指定
要保留的主成分数量为16 (n_components=16)。 
b 使用fit_transform 方法对输入数据X 进行降维，得到降维后的结果X_reduced。 
c 打印其形状。在这个例子中，降维后的数据矩阵的形状为(2990, 16)，即2990 个样本，每个
样本有16 个特征。 
d 使用inverse_transform 方法对降维后的数据进行反变换，得到近似原始数据X_approx。 
e 打印X_approx 形状。在这个例子中，近似的原始数据矩阵的形状为(2990, 2714)，与原始
数据的形状相同。 
f 用numpy.linalg.matrix_rank() 函数计算近似的原始数据矩阵X_approx 的秩，打印结
果为16。这表明近似的原始数据矩阵中确实只包含了截断SVD 所保留的16 个主成分。 
 


--- Page 19 ---

Page 19  |  Chapter 15 截断奇异值分解  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
from sklearn.decomposition import TruncatedSVD
svd = TruncatedSVD(n_components=16)
# 降维后的结果
X_reduced = svd.fit_transform(X)
print(X_reduced.shape)
# 结果为(2990, 16)
# 反变换，获取近似数据
X_approx = svd.inverse_transform(X_reduced)
print(X_approx.shape)
# 结果为(2990, 2714)
print(np.linalg.matrix_rank(X_approx))
# 结果为16
a
b
c
d
e
f
 
代码 2. sklearn.decomposition.TruncatedSVD()完成截断奇异值分解  |  
Bk7_Ch15_01.ipynb 
 
 
我们还用Streamlit 搭建了图 30 所示App，用来展示主元数量对图片还原的影响，请大家自行学习
Streamlit_Bk7_Ch15_02.py。 
 
 
图 
30. 
展示
主元
还原
图片
的
App
，
Stre
amli
t 搭建  |  
Streamlit_Bk7_Ch15_02.py 
 
 
本章介绍了如何用截断型SVD 分解完成主成分分析。这一章也是回顾奇异值分解的好机会。此
外，请大家注意EVD 和SVD 的联系。 
下一章，我们将比较六种PCA 技术路线。 
 


![图](.././Book7_Images/Book7_Ch15_截断型奇异值分解/Book7_Ch15_截断型奇异值分解_p019_i01.jpeg)
