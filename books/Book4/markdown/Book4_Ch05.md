# Book4_Ch05_矩阵乘法__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch05_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
5
Dive into Matrix Multiplication
矩阵乘法
代数、几何、统计、数据交融的盛宴

只要持续进步，千万别泼冷水，哪怕蜗行牛步。
Never discourage anyone who continually makes progress, no matter how slow.
—— 柏拉图 (Plato)  |  古希腊哲学家  |  424/423 ~ 348/347 BC

◄
numpy.array() 构造多维矩阵/数组
◄
numpy.einsum() 爱因斯坦求和约定
◄
numpy.linalg.inv() 求矩阵逆
◄
numpy.matrix() 构造二维矩阵
◄
numpy.multiply() 矩阵逐项积
◄
numpy.random.random_integers() 生成随机整数
◄
seaborn.heatmap() 绘制数据热图


</details>



## Page 2


![Page 2](Book4_Ch05_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

@
=
=
@
@
=
向量和向量
矩阵和向量
方阵相关
对角阵
长方阵
矩阵乘法
@
@
=
@
=
@
=
@
=
@
=
@
=
@
@
=
=
@
@
@
=
@
=


</details>



## Page 3


![Page 3](Book4_Ch05_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
5.1 矩阵乘法：形态丰富多样
矩阵乘法是线性映射的灵魂。因此，矩阵乘法是矩阵运算中最重要的规则，没有之一！
矩阵乘法的规则本身并不难理解；但是，横在我们面前最大的困难是——矩阵乘法的灵活
性。这种灵活性主要体现在矩阵乘法不同视角、矩阵乘法形态的多样性这两方面。
本书前文和大家讨论了矩阵乘法的两个视角，本书后续还将在分块矩阵中继续探讨矩阵乘法
更多视角。而本章将介绍常见矩阵乘法形态。
注意，学习本章时，请大家多从代数、几何、数据、统计几个角度理解不同矩阵乘法形
态，特别是几何和数据这两个角度。
本章的作用就是鸟瞰全景，让大家开开眼界，不需要大家关注运算细节。如果你之前曾经系
统学过线性代数，这一章会让你有寻他千百度、蓦然回首的感觉！作者在学习线性代数的时候，
就特别希望能找到一本书能够把常见的矩阵乘法形态和应用场景都娓娓道来。
如果你刚刚接触线性代数相关内容，不要被本章大量术语吓到，大家现在不需要记住它们。
本章可以视作全书重要知识点的总结。希望大家在本书不同学习阶段时，能够不断回头翻阅本
章，让自己对矩阵乘法的认识一步步加深。
下面，我们就开始“鸟瞰”各种形态的矩阵乘法。

5.2 向量和向量
给定两个等行数列向量x 和y：

1
1
2
2
,
n
n
x
y
x
y
x
y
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

(1)
x 和y 向量内积可以写成x 转置乘y，或者y 转置乘x：

(
)
T
T
T
T
1
1
2
2
1
,
n
n
n
i
i
i
x y
x y
x y
x y
=

=

=
=
=
=
=
+
+
= 
x y
y x
x y
x y
x y
y x

(2)
(2) 告诉我们，xTy 和yTx 相当于向量元素分别相乘，再求和，结果为标量。这和向量内积的
运算结果完全一致，因此我们常用矩阵乘法替代向量内积运算。
观察图 1，xTy 和yTx 结果均为标量，相当于1 × 1 矩阵；这就是为什么xTy = (xTy)T。
如果x 和y 正交 (orthogonal)，则两者向量内积为0：

</details>



## Page 4


![Page 4](Book4_Ch05_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
T
T
T
T
,
0

=

=
=
=
=
=
x y
y x
x y
x y
x y
y x

(3)
正交相当于“垂直”的推广。本书中出现“正交”最多的场合就是“正交投影
(orthogonal projection)”。本书第9、10 两章专门讲解“正交投影”。

@
yT
x
=
@
xT
y
=

图 1. 标量积

全1 列向量
全1 列向量1 是非常神奇的存在，多元统计离不开全1 列向量。下面举几个例子。
如图 2 所示，全1 列向量1 乘行向量a，相当于对行向量a 进行复制、向下叠放。1@a 结果如
下：

1
1
1
1
@
@
1
m
n
n m









=
=






a
a
1
a
a
a

(4)
上式结果为矩阵。复制的份数取决于全1 列向量1 的元素个数。再次强调，上式中a 为行向
量。

@
1
a
=
a
a
a
a
a
a
1
1
1
1
1
1

图 2. 复制行向量a

类似地，如图 3 所示，列向量b 乘全1 列向量1 转置，相当于对列向量b 复制、左右排列：

</details>



## Page 5


![Page 5](Book4_Ch05_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com



T
T
1
1
@
@
1



=
=



b
1
b
b
b
b
(5)
上式结果为矩阵。
@
b
1T
=
b
b
b
b

图 3. 复制列向量b

统计视角
下式为利用1 对列向量x 元素求和：

T
T
1
2
1
n
n
i
i
x
x
x
x
=

=
=
=
+
+
=
1 x
1 x
x 1

(6)
上式结果为标量。
@
1T
x
=
1
1
1
1

图 4. 求和运算

(6) 除以n 便是向量x 元素平均值：

( )
T
T
1
2
1
1
E
n
n
i
i
x
x
x
x
n
n
n
n
n
=
+
+

=
=
=
=
=

1 x
1 x
x 1
x

(7)
上式假设前提是，X 为有n 个等概率值1/n 的平均分布。否则，我们要把1/n 替换成具体的概
率值pi。不做特殊说明时，本章默认总体或样本都为等概率。
下式为向量x 元素各自平方后再求和：

</details>



## Page 6


![Page 6](Book4_Ch05_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
2
2
2
2
1
2
1
n
n
i
i
x
x
x
x
=

=
=
+
+
=
x x
x x

(8)
上式结果为标量。
@
xT
x
=

图 5. 平方和运算

计算样本方差时也用到类似 (8) 计算：

(
)
(
)
2
1
1
var
1
n
i
i
X
x
n

=
=
−
−

(9)
上式中，随机数X 的样本点构成列向量x，x 方差则为：

( )
T
T
T
T
T
1
1
var
1
1
n
n
n
n
n
n


















=
−
−
=
−
−
−
−


x
x
x
x
x
x
x
1 x
1
1 x
1

(10)
本书第22 章将讲解如何展开上式。
前文介绍过，在计算样本协方差时，我们用过类似 (2) 运算：

(
)
(
)
(
)
( )
(
)
1
1
cov
,
E
E
1
n
i
i
i
X Y
x
X
y
Y
n
=
=
−
−
−

(11)
注意，如果计算总体方差、协方差的话，(9) 和 (11) 分母的n – 1 则应该改为n。当n 足够
大，可以不区分n – 1 或n。
上式中，随机数X 和Y 的样本点写成列向量x 和y，也就是说，(11) 可以写成：

(
)
T
T
T
T
T
1
1
cov
,
1
1
n
n
n
n
n
n







=












=
−
−
−
−
−
−
y
y
x y
x
1 x
1
1 x
y
x
y
1

(12)
统计和线性代数之间有着千丝万缕的联系，本书第22 章还会继续这一话题。

几何视角
如果x 为n 维单位列向量，则下两式成立：

2
T
T
2
2
,
1,
,
1

=
=
=
=

=
=
=
=
x x
x x
x x
x
x x
x x
x x
x

(13)

</details>



## Page 7


![Page 7](Book4_Ch05_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
整理以上不同等式都得到同一等式：

2
2
2
1
2
1
n
x
x
x
+
+
=
(14)
提醒大家注意，但凡遇到矩阵乘积结果为标量的情况，请考虑是否能从“距离”角度理解这个
矩阵乘积。
几何角度，如图 6 (a) 所示，若n = 2，(13) 代表平面上的单位圆 (unit circle)。如图 6 (b) 所示，
若n = 3，(13) 代表三维空间的单位球体 (unit sphere)。当n > 3 时，在多维空间中，(13) 代表n 维
单位球面 (unit n-sphere) 或单位超球面 (unit hyper-sphere)。
x1
x2
x1
x2
x3
|| x || = 1
|| x || = 1
(a)
(b)

图 6. 单位圆和单位球体
单位圆、单位球、单位超球面内部的点满足：

2
T
T
2
2
,
1,
,
1

=
=
=


=
=
=

x x
x x
x x
x
x x
x x
x x
x

(15)
即，

2
2
2
1
2
1
n
x
x
x
+
+

(16)
单位圆、单位球、单位超球面外部的点满足：

2
T
T
2
2
,
1,
,
1

=
=
=


=
=
=

x x
x x
x x
x
x x
x x
x x
x

(17)
即，

2
2
2
1
2
1
n
x
x
x
+
+

(18)

张量积
列向量x 和自身的张量积结果为方阵，相当于x 和xT的乘积：

1 1
1 2
1
2 1
2 2
2
1
2
T
@
n
n
n
n
n n
x x
x x
x x
x x
x x
x x
x x
x x
x x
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

=
=


x
x
x
x

(19)

</details>



## Page 8


![Page 8](Book4_Ch05_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 7 所示为 (19) 计算过程。
xT
@
=
x
xxT

x
=
x

图 7. 张量积运算
用两种方式展开 (19)，可以得到：

T
T
T
T
T
1
1
2
2
1
2
1
2
n
n
n
n
x
x
x
x
x
x
x
x
x
x
x
x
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

=
=
= 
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
=
=








x
x
x
x
xx
x
x
x
x
x
x

(20)
本书前文提过，向量张量积的行向量、列向量都存在“倍数关系”。这实际上解释了为什么非0
向量张量积的秩 (rank) 为1。本书第7 章将介绍“秩”这个概念。另外，请大家注意如图 8 所示的两
种形状的张量积和矩阵乘法关系，并注意区分结果形状。
yT
@
=
x
xyT

x
=
y
xT
@
=
y
yxT

y
=
x

图 8. 另外两种形状的张量积


</details>



## Page 9


![Page 9](Book4_Ch05_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
5.3 再聊全1 列向量
本节主要介绍全1 列向量1 在求和方面的用途。
有关Σ 求和，本系列丛书《数学要素》第14 章中讲过。本节主要从矩阵乘法角度再深
入探讨。

每列元素求和
如图 9 所示，全1 列向量1 转置左乘数据矩阵X，相当于对X 每一列元素求和。计算结果为行
向量，行向量的每个元素是X 对应列元素之和：

(
)


1,1
1,2
1,
T
2,1
2,2
2,
1
,1
,2
,
1
1
1
1
1
,1
,2
,
1 1
1
D
n
n
n
D
n
i
i
i D
n
i
i
i
D
n
n
n D
n D
x
x
x
x
x
x
x
x
x
x
x
x


=
=
=










=
= 














1
X

(21)
请大家格外注意矩阵形状。全1 列向量1 的形状为n × 1，转置之后1T的形状为1 × n。数据
矩阵X 的形状为n × D。矩阵乘积1TX 的结果形状为1 × D。上式就是我们在《数学要素》第14
章中介绍的“偏求和”的一种。
=
n × D
X
1T
1 × n
@

图 9. 列方向求和

(21) 左右除以n，便得到每一列元素均值构成的行向量E(X)：

(
)


T
,1
,2
,
1
1
1
1
2
E
n
n
n
i
i
i D
i
i
i
D
x
x
x
n
n
n
n



=
=
=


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





1 X
X

(22)
E(X) 常被称作数据矩阵X 的质心 (centroid)。我们也常用µX表达质心。µX为列向量，是行向
量E(X) 的转置：

</details>



## Page 10


![Page 10](Book4_Ch05_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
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
2
E
D
n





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


X
X 1
μ
X

(23)
注意，本系列丛书定义 E(X) 为行向量。而 µX 为列向量，µX和E(X) 就差在转置上。E(X)
一般常配合原始数据矩阵X 一起出现，比如利用广播原则去均值。而µX多用在分布相关运算中，
比如多元高斯分布。

去均值
上一节提到，全1 列向量有复制的功能。很多应用场合需要将 (22) 复制n 份，得到一个和原
矩阵形状相同的矩阵。下式可以完成这个计算：

(
)
1
2
T
1
2
1
1
1
1
1
2
@E
D
D
n
n
n
D
D
n D
n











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
= 





1 1
X
1
X

(24)
上式结果和数据矩阵X 形状一致，都是n × D。其中，
T
1
1
n
n


1 1
相当于向量张量积
1
1
n
n



1
1
，
结果为n × n 全1 方阵。利用向量张量积，(24) 可以写成：

(
)
1
1
1
1
@E
n
n
n
D
n





= 1
1
1
X
X
(25)
上式相当于是X 向1 正交投影，这是本书第10 章要探讨的内容。
对X 去均值 (demean 或centralize) 就是X 的每个元素减去X 对应列方向数据均值，即X 减去
(24) 得到去均值数据矩阵Xc：

1,1
1
1,2
2
1,
T
2,1
1
2,2
2
2,
,1
1
,2
2
,
D
D
D
D
c
n
n
n D
D
n D
x
x
x
x
x
x
n
x
x
x










−
−
−




−
−
−


=
−
= 



−
−
−




11 X
X
X

(26)
上式可以整理为：

T
T
T
n
n
n


−
=
−
=
−




11 X
11 X
11
X
IX
I
X
(27)
其中，I 是单位矩阵，对角线元素都是1，其余为0。上式I 形状为n × n。
有关去均值运算，本书第22 章还要深入这一话题。


</details>



## Page 11


![Page 11](Book4_Ch05_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
如图 10 所示，从几何视角来看，去均值相当于将数据的质心平移到原点。为了方便，我们一
般利用广播原则计算去均值矩阵Xc，即Xc = X – E(X)。

Centralize

图 10. 去均值的几何视角

用张量积1 ⊗ 1，(26) 可以写成：

c
n

=
−1
1
X
X
X
(28)
前文提到，张量积1 ⊗ 1 是个n × n 方阵，矩阵的元素都是1。张量积1 ⊗ 1 再除以n 得到的
方阵每个元素都是1/n。

每行元素求和
如图 11 所示，矩阵X 乘全1 列向量1，相当于对X 每一行元素求和，结果为列向量：

1,
1
1,1
1,2
1,
2,
2,1
2,2
2,
1
1
,1
,2
,
1
,
1
1
1
1
1
D
j
j
D
D
j
D
j
n D
D
n
n
n D
D
n D
D
n j
j
n
x
x
x
x
x
x
x
x
x
x
x
x
=
=




=




















=
= 

























X
1

(29)
注意，(22) 和 (29) 两式中的全1 向量长度不同。(29) 中全1 列向量1 形状为D × 1。
而 (29) 除以D 结果是X 每行元素平均值，即：

</details>



## Page 12


![Page 12](Book4_Ch05_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1,
1
2,
1
1
,
1
1
D
j
j
D
j
n D
D
j
D
n j
j
n
x
D
x
D
D
x
D
=


=
=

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
= 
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



X
1

(30)
@
n × D
X
1
D × 1
=
#1
#2
#20
...
Time
t1
t2
...
t50

图 11. 行方向求和
大家可能会好奇，数据矩阵的列均值、行均值有怎样的应用场景？
举个例子，假设图 11 中数据矩阵X 为某个班级20 名学生一个学期不同时间t 连续50 次数学
测验成绩。每一列的均值代表的是某个学生的平均成绩，每一行的均值则代表一个班级在某次数
学测验的整体表现。采用直方图分析列均值，我们可以得到该学期学生平均成绩的分布。采用线
图分析行均值，我们可以得到班级学生平均成绩随时间变化趋势。

所有元素的和
图 12 所示，数据矩阵X 分别左乘1T、右乘全1 向量，结果为X 所有元素求和：

T
,1
,2
,
,
1
1
1
1
1
1
1
1
n
n
n
D
n
i
i
i D
i j
i
i
i
j
i
x
x
x
x
=
=
=
=
=




=
=









1 X1

(31)
上式结果除以nD，得到的是整个数据矩阵X 所有元素的均值。

</details>



## Page 13


![Page 13](Book4_Ch05_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
=
n × D
X
1T
1 × n
@
@
D × 1
1

图 12. 矩阵所有元素求和
注意，上式中两个全1 列向量长度也不同，具体形状如图 12 所示。再强调一点，希望大家
在看到代数式时，要联想可能的线性代数运算式。本章后续还会继续给出更多示例，以便强化代
数和线性代数的联系。
5.4 矩阵乘向量：线性方程组
矩阵A 为n 行、D 列：

1,1
1,2
1,
2,1
2,2
2,
,1
,2
,
D
D
n D
n
n
n D
a
a
a
a
a
a
a
a
a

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




A

(32)
x 为D 个未知量x1、x1 … xD构成的列向量，b 为n 个常数b1、b1 … bn构成的列向量：

1
1
2
2
1
1
,
D
n
n
D
b
x
b
x
b
x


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
= 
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
b

(33)
如图 13 所示，Ax = b 可以写成：

1
1
1,1
1,2
1,
1
1
2,1
2,2
2,
2
2
,1
,2
,
D
n
n D
D
D
n
n
n D
n
D
a
a
a
b
x
a
a
a
b
x
a
a
a
b
x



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





=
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







x
b
A

(34)
(34) 展开得到线性方程组 (system of linear equations)：

1,1 1
1,2 2
1,
1
2,1 1
2,2 2
2,
2
,1 1
,2 2
,
D
D
D
D
n
n
n D
D
n
a x
a
x
a
x
b
a
x
a
x
a
x
b
a
x
a
x
a
x
b
+
+
+
=


+
+
+
=



+
+
+
=


(35)

</details>



## Page 14


![Page 14](Book4_Ch05_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

x
@
=
b
n × D
D × 1
n × 1
A

图 13. 长方阵乘列向量

解的个数
若 (34) 有唯一一组解，矩阵A 可逆，即：

1

−
=

=
Ax
b
x
A b
(36)
此时称Ax = b 为恰定方程组。
有无穷多解的方程组被称作欠定方程组 (underdetermined system)。
解不存在的方程组被称作超定方程组 (overdetermined system)。
特别地，如果ATA 可逆，x 可以通过下式求解：

(
)
1
T
T
T
T

+
−
=

=

=
A
Ax
b
A Ax
A b
x
A A
A b
(37)
(
)
1
T
T
−
A A
A 常被称作广义逆 (generalized inverse)，或伪逆 (pseudoinverse)。
注意，如果ATA 非满秩，则ATA 不可逆。这种情况，我们就需要摩尔-彭若斯广义逆 (Moore–
Penrose inverse)。函数numpy.linalg.pinv() 计算摩尔-彭若斯广义逆。这个函数用的实际上是奇异值
分解获得的摩尔-彭若斯广义逆。本书第15、16 章将讲解奇异值分解。
本系列丛书《数学要素》一册介绍过最小二乘法 (ordinary least squares, OLS) 和广义逆
之间的关系。本系列丛书《概率统计》和《数据科学》两册还会深入讲解最小二乘法回归。
线性代数本身具有“代数”属性，这也就是为什么很多教材以求解Ax = b 为起点讲解线性代
数。而本书则试图跳出“代数”的桎梏，从向量、几何、空间、数据等视角理解Ax = b。

线性组合视角
下面用另外一个视角看Ax = b。

</details>



## Page 15


![Page 15](Book4_Ch05_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本书前文反复提到，矩阵A 可以看做由一组列向量构造而成：



1
2
n D
D

=
A
a
a
a

(38)
如图 14 所示，(34) 可以写成：



1
2
1
2
1
1
1
D
n
D
D
D
x
x
x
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
a
a
a
b

(39)

A
x
@
=
b
1 × D
D × 1
a2
...
aD
a1

图 14. 线性组合视角看线性方程组

展开 (39) 得到：

1 1
2 2
1
D
D
n
x
x
x

+
+
+
=
a
a
a
b

(40)
即，

1
2
1,1
1,2
1,
1
2,1
2,2
2,
2
1
2
,1
,2
,
D
D
D
D
n
n
n D
n
a
a
a
b
a
a
a
b
x
x
x
a
a
a
b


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












a
a
a

(41)
当x1、x1 … xD取具体值时，上式代表线性组合 (linear combination)。用腊八粥举个例子，上
式相当于不同比例的原料混合，xi就是比例，ai就是不同的原料。而b 就是混合得到的八宝粥。
线性组合这个概念非常重要，本书第7 章将专门介绍。

映射视角
如图 15 所示，从线性映射 (linear mapping) 角度来看，(34) 代表从
D 空间到
n 空间的某种特
定映射。列向量xD×1在
D 中，而列向量bn×1在
n 中。当且仅当矩阵A 可逆，可以完成从
n 空
间到
D 空间的映射。这种情况下，n = D，也就是两个空间相同，我们管这种线性映射叫线性变
换 (linear transformation)。

</details>



## Page 16


![Page 16](Book4_Ch05_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

An×DxD×1 = bn×1
n
D
xD×1
bn×1
b
D × 1
n × 1
x
?

图 15. 线性映射
几何视角
如果2 维向量x = [x1, x2]T的模为1，x 的起点位于原点，终点则位于单位圆上。给定如下矩阵
S 和R：

2
2 2
2 2
,
1
2 2
2 2


−


=
= 









S
R

(42)
利用矩阵乘法，x 分别经过S 和R (A = RS) 映射得到y：

2 2
2 2
2
1
2 2
2 2


−


=
=
= 







S
R
y
Ax
RSx
x
(43)
如图 16 所示，(43) 代表“缩放 → 旋转”。请大家注意几何变换的先后顺序，缩放 (S) 先作用于
x，对应矩阵乘法Sx；然后，旋转 (R)再作用于Sx，得到RSx。准确来说，图 16 中的这两种几何
变换叫做线性变换，这是本书第8 章要探讨的话题。
也就是说，矩阵连乘代表一系列有先后顺序的几何变换。此外，以上分析还告诉我们矩阵A
可以分解为S 和R 相乘，用到的数学工具就是第11 章要讲的矩阵分解。

</details>



## Page 17


![Page 17](Book4_Ch05_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
xTx = 1
S
R
x
Sx
RSx
RS

图 16. 几何变换视角
向量模
凡是向量就有自己的长度，即向量模、L2范数。bn×1的向量模、L2范数为：

=
b
Ax
(44)
注意，b 的模是标量。
利用矩阵乘法，上式可以写成：

T
T
T
=
=
b
b b
x A Ax
(45)
b 的模的平方则为：

2
T
T
T
2 =
=
b
b b
x A Ax
(46)
T
T
x A Ax 这种矩阵乘法的结果为非负标量，其中
T
A A 叫做A 的格拉姆矩阵。
T
T
x A Ax 就是下
一节要介绍的二次型。
举个例子，如果向量x 的模为1，平面上向量x 的终点在单位圆上。如图 17 所示，经过如下
Ax = b 的线性映射得到的向量b 终点在旋转椭圆上：

2
1.25
0.
1.
0
5
75
.75






−
=
= −
A
b
Ax
x
(47)
而矩阵A 恰好可逆，通过如下运算，我们把旋转椭圆变换成单位圆：

1
1
0
1.
1.25
0.75
.7
25
5
−
−

=
= 



A
x
A b
x
(48)

</details>



## Page 18


![Page 18](Book4_Ch05_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
大家可能会好奇，该如何计算旋转椭圆的半长轴、半短轴的长度，以及长轴旋转角度等信
息？本书第14 章将给出答案。
b
x   b: b = Ax
x
b   x: x = A 1b

图 17. 单位圆到旋转椭圆
5.5 向量乘矩阵乘向量：二次型
二次型 (quadratic form) 的矩阵算式为：

T
q
=
x Qx

(49)
其中，Q 为对称阵，q 为实数。Q 和x 分别为：

1,1
1,2
1,
1
2,1
2,2
2,
2
,1
,2
,
,
D
D
D
D
D D
D
q
q
q
x
q
q
q
x
q
q
q
x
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
= 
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
Q

(50)
(49) 对应的矩阵运算过程如图 18 所示。
xTQx 像极了xTx，也就是说xTQx 类似
2
2
x
，结果都是“标量”。几何角度，
2
2
x
代表向量x 长
度的平方，xTQx 似乎也代表着某种“距离的平方”，本书后续将会专门介绍。
Q
xT
@
@
D × D
q
1 × D
x
=
D × 1

图 18. xTQx = q 矩阵运算
将 (50) 代入 (49)，展开得到：

T
2
,
,
1
1
1
,
D
D
D
i i i
i j i
j
i
i
j
q x
q
x x
q
i
j
=
=
=
=
+
=



x Qx

(51)

</details>



## Page 19


![Page 19](Book4_Ch05_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
观察上式，发现单项式变量的最高次数为2，这就是为什么xTQx 叫二次型的原因。

举个例子
比如x 和Q 分别为：

1
2
,
x
a
b
x
c
d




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
Q

(52)
代入 (49) 得到：



(
)
1
2
2
1
2
1
1
2
2
2
x
a
b
x
x
ax
b
c x x
dx
q
x
c
d




=
+
+
+
=








(53)
可以发现，(53) 对应本系列丛书中《数学要素》介绍过各种二次曲线，比如正圆、椭圆、抛
物线或双曲线，具体如图 19 所示。
本书第20 章还要用线性代数工具深入探讨这些圆锥曲线。

图 19. 四种二次曲线

将 (53) 写成二元函数形式 f(x1, x2)：

(
) 

(
)
1
2
2
1
2
1
2
1
1
2
2
2
,
x
a
b
f x x
x
x
ax
b
c x x
dx
x
c
d




=
=
+
+
+








(54)
(54) 对应着如图 20 所示的几种曲面。而f(x1, x2) = q，相当于曲面某个高度的等高线。

图 20. 常见二次型曲面

</details>



## Page 20


![Page 20](Book4_Ch05_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本书第21 章将探讨图 20 这些曲面和正定性、极值之间的联系。

高斯分布
二次型的应用无处不在。举个例子，二元正态分布的概率密度函数解析式如下：

(
)
(
)
Ellipse
2
2
1
1
1
1
2
2
2
2
1,
2
1
2
1,2
2
2
1
1
2
2
1,2
1
2
1,2
1
1
1
,
exp
2
2
1
2π
1
X
X
x
x
x
x
f
x x





























−
−
−
−
−






=

−
+













−
−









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

(55)
大家应该记得我们在本系列丛书《数学要素》第9 章介绍过这种形式椭圆。
而多元正态分布的概率密度函数为：

( )
(
)
(
)
(
)
2
Ellipse
T
1
1
2
1
exp
2
2π
D
f
−




−
−
−






=
χ
x
μ
Σ
x
μ
x
Σ

(56)
分子中已经明显看到类似 (49) 的矩阵乘法。本书第20 章会继续这一话题。
比较上两式，大家也应该清楚，为什么进入多元领域，比如多元微积分、多元概率统计，我
们便离不开线性代数。二元正态分布的概率密度函数解析式已经如此复杂，更不用说三元、四
元，乃至D 元。

三个方阵连乘
我们再看另外矩阵乘法一种形式，具体如下：

T
V ΣV
(57)
其中，V 和Σ 都是 D × D 方阵，上式结果也是D × D 方阵。特别地，实际应用中V 多为正交
矩阵，即为V 方阵且满足 VVT = I。
将V 写成 V = [v1, v2, .., vD]，展开 (57) 得到：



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
2
1
2
2
2
1
2
T
T
T
T
1
2
D
D
D
D
D
D
D
D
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
v
v Σv
v Σv
v Σv
v
v
Σv
v
Σv
v
Σv
Σ v
v
v
v
v
Σv
v
Σv
v
Σv

(58)
结果中，矩阵 (i, j) 元素viTΣvj便是一个二次型，viTΣvj对应的运算示意图如图 21 所示。这说
明，上式包含了D × D 个二次型。


</details>



## Page 21


![Page 21](Book4_Ch05_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Σ
vi
T
@
@
D × D
vi
TΣvj
1 × D
vj
=
D × 1

图 21. viTΣvj矩阵运算
二次型在多元微积分、正定性、多元正态分布、协方差矩阵、数据映射和优化方法中都
有举足轻重的分量。本书后续将会深入探讨。

5.6 方阵乘方阵：矩阵分解
和方阵有关的矩阵乘法中，方阵乘方阵最为简单。图 22 所示两种方阵乘法常见于LU 分解、
Cholesky 分解、特征值分解等场合。
本节不展开讲解矩阵分解，本书第11 ~ 16 章将专门介绍不同类别矩阵分解。

A
@
@
B
C
D × D
D × D
D × D
=
D
D × D
A
@
=
B
C
D × D
D × D
D × D

图 22. 方阵乘方阵

特别地，方阵A 如果满足：

2 =
A
A
(59)
则称A 为幂等矩阵 (idempotent matrix)。

</details>



## Page 22


![Page 22](Book4_Ch05_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
我们会在本书统计部分和最小二乘法线性回归中再谈及幂等矩阵。此外，丛书每册均有
涉及线性回归这个话题，本书采用的是线性代数和向量几何视角，《概率统计》则利用统计视角
理解线性回归，而《数据科学》则是从数据分析视角介绍如何应用这个模型。

5.7 对角阵：批量缩放
如果形状相同的方阵A 和B 都为对角阵，两者乘积还是一个对角阵：

1
1
1 1
2
2
2
2
D D
D D
D
D
D
D
a
b
a b
a
b
a b
a
b
a b

















=
=















A
B

(60)
对角阵Λ 的逆也是一个对角阵：

(
)
1
1
1
2
2
1
1
1
1
1
1
D D
D D
D D
D
D






−


















=
=
=















Λ
Λ
I

(61)
其中，λj ≠ 0。注意，本书中经常采用Λ (capital lambda) 和S 代表对角阵。

右乘
矩阵X 乘D × D 对角方阵Λ：





1
2
1
2
1 1
2
2
0
0
0
0
0
0
n D
D D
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
=
X
Λ
x
x
x
x
x
x

(62)
观察 (62) 发现，Λ 的对角线元素相当于缩放系数，分别对矩阵X 的每一列数值进行不同比例
缩放。


</details>



## Page 23


![Page 23](Book4_Ch05_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
X
@
=
Λ
XΛ
D × D
n × D
n × D

图 23. X 乘对角方阵Λ

左乘
n × n 对角阵Λ 左乘矩阵X：

( )
( )
( )
( )
( )
( )
1
1
1
1
2
2
2
2
1
1
0
0
0
0
0
0
n n
n D
n
n
n
n n
n
n
n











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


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








x
x
x
x
Λ
X
x
x

(63)
观察 (63)，可以发现Λ 的对角线元素分别对矩阵X 的每一行数值进行批量缩放。
X
@
=
Λ
ΛX
n × n
n × D
n × D

图 24. 对角阵Λ 乘方阵X

乘行向量
特别地，行向量x(1) 乘D × D 对角阵Λ，相当于对行向量每个元素以不同比例分别缩放：

( )
1
1
2
1,1
1,2
1,
1 1,1
2
1,2
1,
0
0
0
0
0
0
D D
D
D
D
D
D D
x
x
x
x
x
x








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
=










x
Λ

(64)


</details>



## Page 24


![Page 24](Book4_Ch05_images/page24.png)


<details>
<summary>页面文字内容</summary>

Page 24  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
乘列向量
类似地，n × n 对角阵Λ 乘列向量x，相当于对列向量每个元素以不同比例分别缩放：

1
1
1 1
2
2
2 2
1
1
1
0
0
0
0
0
0
n n
n
n
n
n n
n n
n
n
x
x
x
x
x
x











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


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








Λ
x

(65)

左右都乘
再看下例，D × D 对角方阵Λ 分别左乘、右乘D × D 方阵B：

1,1
1,2
1,
1
1
2,1
2,2
2,
2
2
,1
,2
,
1 1 1,1
1 2 1,2
1
1,
2 1 2,1
2
2 2,2
2
2,
1
,1
2
,2
0
0
0
0
0
0
0
0
0
0
0
0
D
D
D
D
D D
D
D
D
D
D
D
D
D
D
D
D
D
b
b
b
b
b
b
b
b
b
b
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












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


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


=
ΛBΛ
,
D D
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



(66)
看到 (66) 结果形式，大家是否想到了协方差矩阵。λi相当于均方差，bi,j相当于相关性系数。

B
@
=
ΛBΛ
D × D
@
Λ
D × D
Λ
D × D
D × D
图 25. 对角阵Λ 分别左乘、右乘方阵B

二次型特例
再看一个二次型的特例：

T
1
1
1
2
2
2
T
2
2
2
2
1 1
2 2
1
0
0
0
0
0
0
D
D D
D
D
j
j
j
D
D
D
x
x
x
x
x
x
x
x
x
x








=












=
=
+
+
+
=













x Λ
x

(67)

</details>



## Page 25


![Page 25](Book4_Ch05_images/page25.png)


<details>
<summary>页面文字内容</summary>

Page 25  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 26 所示为上述运算的示意图。

xT
@
@
Λ
D × D
1 × D
D × 1
x
=
xTΛx

图 26. xTΛx 对应的矩阵运算

几何视角
看到类似 (67) 形式运算，希望大家能联想到正椭圆、正椭球、正椭圆抛物面。比如，如果
λ1 > λ2 > 0，且k > 0，下式对应正椭圆：



1
1
1
2
2
2
0
0
x
x
x
k
x




=







(68)
这个椭圆的半长轴长度为
2
k ，半短轴长度为
1
k 。
举个例子，下式对应的正椭圆半长轴长度为2，半短轴长度为1：

T
1
1
2
2
1
2
2
2
1 4
1
1
1
4
x
x
x
x
x
x






=
+
=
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



(69)
再次强调，如果在矩阵运算时遇到对角阵，请试着从几何体缩放角度来看。

5.8 置换矩阵：调换元素顺序
行向量a 乘副对角矩阵，如果副对角线上元素都为1，得到左右翻转的行向量：





1
2
1
1
1
1
1
1
D
D
D
D
D D
a
a
a
a
a
a
−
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

(70)
实际上，(70) 中完成左右翻转的方阵是置换矩阵 (permutation matrix) 的一种特殊形式。
置换矩阵是由0 和1 组成的方阵。置换矩阵的每一行、每一列都恰好只有一个1，其余元素
均为0。置换矩阵的作用是调换元素顺序。
举个例子：

</details>



## Page 26


![Page 26](Book4_Ch05_images/page26.png)


<details>
<summary>页面文字内容</summary>

Page 26  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com





1
2
3
4
3
1
4
2
1
1
1
1
a
a
a
a
a
a
a
a





=







(71)

调整列向量顺序
置换矩阵同样可以作用于矩阵，将 (71) 中行向量元素替换成列向量，即，

1,1
1,2
1,3
1,4
2,1
2,2
2,3
2,4
1
2
3
4
3,1
3,2
3,3
3,4
4,1
4,2
4,3
4,4
,
,
,
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a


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




a
a
a
a

(72)
可以得到：

1,1
1,2
1,3
1,4
1,3
1,1
2,1
2,2
2,3
2,4
2,3
2,1
3,1
3,2
3,3
3,4
3,3
3,1
4,1
4,2
4,3
4,4
4,3
4,1
1
1
1
1
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a
a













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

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



=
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



















1,4
1,2
2,4
2,2
3,4
3,2
4,4
4,2
a
a
a
a
a
a
a
a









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









(73)
大家看到置换矩阵右乘矩阵A，让A 的列向量顺序改变。

调整行向量顺序
这个置换矩阵左乘矩阵A，可以改变A 的行向量的排序：

( )
( )
( )
( )
( )
( )
( )
( )
1
2
2
4
3
1
4
3
1
1
1
1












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














a
a
a
a
a
a
a
a

(74)
置换矩阵可以用来简化一些矩阵运算。

5.9 矩阵乘向量：映射到一维
前文提到过，任何矩阵乘法都可以从线性映射 (linear mapping) 角度理解。本节和下一节专门
从几何角度聊聊线性映射。
形状为n × D 矩阵X 乘D × 1 列向量v 得到n × 1 列向量z：

</details>



## Page 27


![Page 27](Book4_Ch05_images/page27.png)


<details>
<summary>页面文字内容</summary>

Page 27  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
1
n D
D
n



=
X
v
z

(75)
如图 27 所示，矩阵X 有D 列，对应D 个特征。而结果z 只有一列，也就是一个特征。类似
(41)，(75) 也可以写成“线性组合”：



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
v
v
v
v
v
v





=
+
+
+
=






X
v
x
x
x
x
x
x
z
(76)

v
@
=
z
n × D
D × 1
n × 1
X
x(1)
x(2)
x(3)
...
x(n 1)
x(n)
z(1)
z(2)
z(3)
...
z(n 1)
z(n)

图 27. 矩阵乘法Xv = z
此外，Xv = z 可以展开写成：

( )
( )
( )
( )
( )
( )
( )
( )
( )
1
1
1
2
2
2
n
n
n
z
z
z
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


x
x
v
x
x
v
Xv
v
x
x
v

(77)
几何视角来看，矩阵X 中任意一行x(i) 看做是多维坐标系的一个点，运算x(i)v 则是点x(i) 在v
方向映射，z(i) 则是结果在v 上的坐标。如图 28 所示，(75) 这个矩阵乘法运算过程相当于降维。

z
...
x1
x2
x3
xD
...

图 28. 多维到一维映射

</details>



## Page 28


![Page 28](Book4_Ch05_images/page28.png)


<details>
<summary>页面文字内容</summary>

Page 28  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

以鸢尾花数据为例
为了方便理解，下面我们将给v 赋予具体数值来讲解。
以鸢尾花数据为例，矩阵X 的4 列分别对应4 个特征——花萼长度、花萼宽度、花瓣长度、
花瓣宽度。Xv = z 结果只有1 列，相当于只有1 个特征。
举个例子，如果v 中第三个元素为1，其余元素均为0，如图 29 所示。向量乘积Xv 的结果是
从X 中提取第3 列x3：

1
2
3
4
3
0
0
1
0



=
=






Xv
x
x
x
x
x
(78)
也就是说，运算结果只保留第三列花瓣长度相关数据。

v
@
=
z = x3
150 × 4
4 × 1
1
X
x1
x2
x3
x4
150 × 1

图 29. v 只有第三个元素为1，其余均为0
再举个例子，若我们想要计算每个样本花萼长度 (x1)、花萼宽度 (x2) 的平均值，可以通过如
下运算得到：

1
2
1
2
3
4
1 2
1 2
0
2
0




+


=
=









x
x
Xv
x
x
x
x

(79)
同理，下式计算每个样本花萼长度 (x1)、花萼宽度 (x2)、花瓣长度 (x3)、花瓣宽度 (x4) 四个特
征平均值：

1
2
3
4
1
2
3
4
1 4
1 4
1 4
4
1 4




+
+
+


=
=









x
x
x
x
Xv
x
x
x
x

(80)

</details>



## Page 29


![Page 29](Book4_Ch05_images/page29.png)


<details>
<summary>页面文字内容</summary>

Page 29  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
几何角度来看上式运算，(80) 相当于4 维空间的散点，被压缩到了一条轴上，具体如图 30。
图 30 中4 维空间的散点仅仅是示意图而已。

x1
x2
x3
x4

图 30. 4 维空间散点压缩到1 维

5.10 矩阵乘矩阵：映射到多维
有了上一节内容做基础，这一节我们介绍矩阵乘法在多维映射中扮演色的角色。

两个方向映射
还是以鸢尾花数据矩阵X 为例，矩阵乘法X[v1, v2] 代表X 将朝着 [v1, v2] 两个方向映射。如果
[v1, v2] 的取值如图 31 所示，矩阵乘法X[v1, v2] 提取X 的第1、3 两列，并将两者顺序调换。
1
1
v1
@
=
D × 2
v2
x3
x1
X
x1
x2
x3
x4
[v1, v2]
[x3, x1]

图 31. X 朝两个方向映射

想象一个由鸢尾花四个维度构造的空间
4 ，图 31 相当于将鸢尾花数据映射在一个平面上
2 ，得到的是平面散点图，过程如图 32 所示。

</details>



## Page 30


![Page 30](Book4_Ch05_images/page30.png)


<details>
<summary>页面文字内容</summary>

Page 30  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
看到这里，大家是否想到了本书第1 章的成对散点图？每幅散点图的背后实际上都有类似图
31 的矩阵乘法运算。

x1
x2
x3
x4

图 32. 4 维空间散点压缩到平面上

多个方向映射
矩阵X 有D 个维度，可以通过矩阵乘法，将X 映射到另外一个D 维度的空间中。
下例中，V = [v1, v2, …, vD]，Z 对应的每一行元素则是新坐标系的坐标值：

( )
( )
( )


( )
( )
( )
( )
( )
( )
( )
( )
( )
( )
( )
( )
1
1
1
1
1
1
2
2
2
2
2
2
1
2
1
2
1
2
D
D
D
n
n
n
n
n
D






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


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








x
v
x
v
x
v
x
z
x
v
x
v
x
v
x
z
XV
v
v
v
Z
x
v
x
v
x
v
x
z

(81)
其中，矩阵V 为方阵。
如果V 可逆，V 就是X 和Z 相互转化的桥梁：

( )
( )
( )
( )
( )
( )
1
1
1
2
2

n
n
−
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








V
V
x
z
x
z
X
Z
x
z

(82)
本书第10 章还会深入讨论上式。


</details>



## Page 31


![Page 31](Book4_Ch05_images/page31.png)


<details>
<summary>页面文字内容</summary>

Page 31  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
@
X
V
n × D
D × D
=
Z
n × D

图 33. 一个D 维度空间X 数据映射到另一个D 维度空间

列向量形式
大家见到如下形式时，也不用慌张。如图 34 所示，这个也是上文介绍的映射，只不过x 为列
向量：

T
=
V x
z
(83)

VT
x
@
=
z
D × D
D × 1
D × 1

图 34. VTx = z 运算示意图

如图 35 所示，(83) 左右转置，便得到类似 (81) 的结构：

T
T
=
x V
z
(84)
约定俗成，各种线性代数工具定义偏好列向量；但是，在实际应用中，更常用行向量代表数
据点。两者之间的桥梁就是——转置。
V
xT
@
=
D × D
1 × D
zT
1 × D

图 35. 等式VTx = z 左右转置
可以说，本书后续介绍的内容几乎都离不开映射，比如几何变换、正交投影、特征值分解、
奇异值分解等等。

</details>



## Page 32


![Page 32](Book4_Ch05_images/page32.png)


<details>
<summary>页面文字内容</summary>

Page 32  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

5.11 长方阵：奇异值分解、格拉姆矩阵、张量积
本节介绍和长方形矩阵有关的重要矩阵乘法。

奇异值分解
请读者格外注意图 36 所示的矩阵乘法结构。这两种形式经常出现在奇异值分解 (singular vector
decomposition, SVD) 和主成分分析 (principal component analysis, PCA)。
请大家注意图 36 中，D 和p 的大小关系；不同大小关系对应着不同类型的奇异值分解。本
书第16 章将深入讲解。
X
=
@
@
A
B
C
n × D
n × p
p × p
p × D

图 36. 三个矩阵相乘

格拉姆矩阵
将矩阵X 写成一组列向量，如下：



1,1
1,2
1,
2,1
2,2
2,
1
2
,1
,2
,
D
D
n D
D
n
n
n D
x
x
x
x
x
x
x
x
x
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
X
x
x
x

(85)
如图 37 所示，利用 (85)，转置XT (D × n) 乘矩阵X (n × D)，得到一个 D × D 方阵XTX，可以
写成：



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
T
2
2
1
2
2
2
1
2
T
T
T
T
1
2
D
D
D
D
D
D
D
D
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
x x
x x
x x
x
x
x
x
x
x
x
G
X X
x
x
x
x
x
x
x
x
x
x

(86)
上式是矩阵乘法的第一视角。

</details>



## Page 33


![Page 33](Book4_Ch05_images/page33.png)


<details>
<summary>页面文字内容</summary>

Page 33  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
(86) 中的G 有自己的名字——格拉姆矩阵 (Gram matrix)。格拉姆矩阵在数据分析、机器学习
算法中有重要作用。

@
X
XT
XTX
=
n × D
x2
...
xD
x1
D × n
x1
T
x2
T
...
xD
T
D × D

图 37. XTX 运算过程

如图 38 所示，XTX 的 (i,j) 元素是X 中第i 列向量转置乘以X 的第j 列向量：

(
)
T
T
,
i
j
i j =
X X
x x
(87)
当i = j 时，
T
i
i
x x 对应的是格拉姆矩阵G 的对角线元素，也可以写成L2范数形式
2
2
ix
。
再次强调，凡是看到矩阵乘积为标量的情况，要停下来思考一下，能够将矩阵乘积写成L2范
数形式。原因很简单，L2范数代表欧氏距离，这给我们提供一个几何视角。

@
X
XT
XTX
=
n × D
x2
...
xD
x1
n × D
x1
T
x2
T
...
xD
T
D × D
xi
Tx,j

图 38. XTX 的 (i,j) 元素

标量积
G 还可以写成标量积：

</details>



## Page 34


![Page 34](Book4_Ch05_images/page34.png)


<details>
<summary>页面文字内容</summary>

Page 34  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
1
1
2
1
1
1
1
2
1
2
1
2
2
2
2
1
2
2
2
1
2
1
2
,
,
,
,
,
,
,
,
,
D
D
D
D
D
D
D
D
D
D
D
D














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











x x
x x
x x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
G
x
x
x
x
x
x
x
x
x
x
x
x

(88)
任何一个单独向量，它的Lp范数，特别是L2范数，代表它的“长度”；而几个向量之间的相对
关系，则可以通过向量内积来呈现。再进一步，为了方便比较，我们可以用向量夹角余弦值作为
度量向量之间相对夹角的数学工具。
格拉姆矩阵之所以重要，一方面是因为它集成了向量长度 (L2范数) 和相对夹角 (夹角余弦值)
两部分重要信息。另一方面，格拉姆矩阵G 为对称矩阵：

(
)
T
T
T
T
=
=
=
G
X X
X X
G
(89)
一般情况，数据矩阵X 都是“细高”长方形矩阵，矩阵运算时这种形状不够友好。比如，细高
的X 显然不存在转置。而把X 转化为方阵G (= XTX) 之后，很多运算都变得更加容易。
此外，XTX 相当于X 的“平方”。大家需要注意XTX 的单位。比如，鸢尾花数据X 单位为厘
米，XTX 中每个元素的单位就变成了平方厘米。实践中，碰到矩阵乘法运算，要留意每个矩阵的
单位。
本书第22 章介绍协方差矩阵 (covariance matrix) 时，也将采用类似 (86) 的计算思路。

张量积
将矩阵X 写成一系列行向量，如下：

( )
( )
( )
1
1,1
1,2
1,
2
2,1
2,2
2,
,1
,2
,
D
D
n D
n
n
n
n D
x
x
x
x
x
x
x
x
x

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
= 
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
x
X
x

(90)
利用 (90)，格拉姆矩阵XTX，可以写成一系列张量积的和：

( )
( )
( )
( )
( )
( )
( )
( )
( )
( )
1
2
1
2
T
T
T
T
T
1
1
n
n
n
i
i
i
i
i
i
n
=
=








=
=
=
=












x
x
G
X X
x
x
x
x
x
x
x
x

(91)
上式是矩阵乘法的第二视角。

另一个格拉姆矩阵

</details>



## Page 35


![Page 35](Book4_Ch05_images/page35.png)


<details>
<summary>页面文字内容</summary>

Page 35  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本节前文的数据矩阵X 是细高的，它转置之后得到宽矮的矩阵XT。而XT也有自己的格拉姆
矩阵，即矩阵X (n × D) 乘其转置XT (D × n)，得到一个 n × n 格拉姆矩阵：



T
1
T
T
2
1
2
T
T
T
T
1 1
2
2
T
1
D
D
D
D
D
i
i
i=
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
=
+
+
+
=
x
x
XX
x
x
x
x
x x
x x
x x
x x

(92)
观察 (92)，大家是否也发现了张量积的影子？

@
X
XT
XXT
=
n × D
x2
...
xD
x1
x1
T
x2
T
...
xD
T
n × D
n × n

图 39. XXT运算过程

元素平方和
此外，下式可以计算得到矩阵X 的所有元素的平方和：

(
)
1
1
1
2
1
2
1
2
2
2
T
1
2
1
1
2
2
2
2
2
2
,1
,2
,
,
1
1
1
1
1
trace
trace
D
D
D
D
D
D
D
D
n
n
n
D
n
i
i
i D
i j
i
i
i
j
i
x
x
x
x
=
=
=
=
=












=









=

+

+
+

=
+
+
+
=




x
x
x
x
x
x
x
x
x
x
x
x
X X
x
x
x
x
x
x
x
x
x
x
x
x

(93)
上一章讲解矩阵迹 (trace) 时提到，如果AB 和BA 都存在，tr(AB) = tr(BA)。也就是说，对于
(93)，下式成立：

(
)
(
)
T
T
2
,
1
1
trace
trace
D
n
i j
j
i
x
=
=
=
=
X X
XX

(94)

</details>



## Page 36


![Page 36](Book4_Ch05_images/page36.png)


<details>
<summary>页面文字内容</summary>

Page 36  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
本书后文还会在不同位置用到tr(AB) = tr(BA)，请大家格外注意。
此外，向量的范数度量了向量的大小。任意向量L2范数的平方值，就是向量每个元素平方之
和。而矩阵X 的所有元素的平方和实际上也度量了某种矩阵“大小”。一个矩阵的所有元素平方
和、再开方叫做矩阵F-范数。本书第18 章将介绍常见矩阵范数。

5.12 爱因斯坦求和约定
本书之前的所有矩阵运算都是适用于二阶情况，比如n × D 的这种n 行、D 列形式。在数据
科学和机器学习很多实践中，我们不可避免地要处理高阶矩阵，比如图 40 所示三阶矩阵。Python
中Xarray 专门用来存储和运算高阶矩阵。

i
jj
k

图 40. 三维数组，三阶矩阵

本节则要引出一种简洁表达高阶矩阵运算的数学工具——爱因斯坦求和约定 (Einstein
summation convention 或Einstein notation)。本节特别介绍如何用numpy.einsum() 函数完成本
书前文介绍的主要线性代数运算。此外，PyTorch 中torch.einsum() 函数原理和
numpy.einsum() 基本相同，本书不特别介绍。
使用numpy.einsum()时，大家记住一个要点——输入中重复的索引代表元素相乘，输出
中消去的索引意味着相加。
举个例子，矩阵A 和B 相乘用numpy.einsum()函数可以写成：
np.einsum('ij,jk->ik', A, B)
“->” 之前分别为矩阵A 和B 的索引，它们用逗号隔开。矩阵A 行索引为i，列索引为j。矩
阵B 行索引为j，列索引为k。j 为重复索引，因此在这个方向上元素相乘。
“->” 之后为输出结果的索引。输出结果索引为ik，没有j，因此在j 索引方向上存在求和
运算。
表 1 总结如何使用numpy.einsum() 完成常见线性代数运算。现在不需要大家掌握
numpy.einsum()。希望大家在日后用到爱因斯坦求和约定时，再回过头来深入学习。


</details>



## Page 37


![Page 37](Book4_Ch05_images/page37.png)


<details>
<summary>页面文字内容</summary>

Page 37  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
表 1. 使用numpy.einsum()完成常见线性代数运算
运算
使用numpy.einsum()完成运算
向量a 所有元素求和 (结果为标量)
np.einsum('ij->',a)
np.einsum('i->',a_1D)
等行数列向量a 和b 的逐项积
np.einsum('ij,ij->ij',a,b)
np.einsum('i,i->i',a_1D,b_1D)
等行数列向量a 和b 的向量内积 (结果为标量)
np.einsum('ij,ij->',a,b)
np.einsum('i,i->',a_1D,b_1D)
向量a 和自身的张量积
np.einsum('ij,ji->ij',a,a)
np.einsum('i,j->ij',a_1D,a_1D)
向量a 和b 的张量积
np.einsum('ij,ji->ij',a,b)
np.einsum('i,j->ij',a_1D,b_1D)
矩阵A 的转置
np.einsum('ji',A)
np.einsum('ij->ji',A)
矩阵A 所有元素求和 (结果为标量)
np.einsum('ij->',A)
矩阵A 对每一列元素求和
np.einsum('ij->j',A)
矩阵A 对每一行元素求和
np.einsum('ij->i',A)
提取方阵A 的对角元素 (结果为标量)
np.einsum('ii->i',A)
计算方阵A 的迹trace(A) (结果为标量)
np.einsum('ii->',A)
计算矩阵A 和B 乘积
np.einsum('ij,jk->ik', A, B)
乘积AB 结果所有元素求和 (结果为标量)
np.einsum('ij,jk->', A, B)
矩阵A 和B 相乘后再转置，即(AB)T
np.einsum('ij,jk->ki', A, B)
形状相同矩阵A 和B 逐项积
np.einsum('ij,ij->ij', A, B)

表 1 中变量定义和运算都在Bk4_Ch5_01.py 中。

5.13 矩阵乘法的几个雷区
本章最后聊聊运用矩阵乘法时几个潜伏的雷区。


</details>



## Page 38


![Page 38](Book4_Ch05_images/page38.png)


<details>
<summary>页面文字内容</summary>

Page 38  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
不满足交换律
代数中，乘法满足交换律，比如ab = ba。
但是，一般情况，矩阵乘法不满足交换律：

AB
BA


(95)
本书在第8 章将通过几何变换角度解释为什么矩阵乘法一般不满足交换律。

平方
如果方阵A 和B 满足：

2
2
=
A
B
(96)
不能得到：

= 
A
B
(97)
对于非方阵A，ATA 或AAT相当于A 的“平方”。
如果A 和B 非方阵，且满足：

T
T
=
A A
B B
(98)
上式也无法推导得到 (97)。
同理，下式也无法推导得到 (97)：

T
T
=
AA
BB
(99)

和的平方
代数中，(a + b)2 = a2 + 2ab + b2。
如果A 和B 为方阵，两者和的平方展开得到：

(
)
(
)(
)
2
2
2
+
=
+
+
=
+
+
+
A
B
A
B
A
B
A
AB
BA
B
(100)
上式中，AB 和BA 不能随意合并。
如果A 和B 非方阵，下式相当于两者和的平方：

(
) (
) (
)(
)
T
T
T
T
T
T
T
+
+
=
+
+
=
+
+
+
A
B
A
B
A
B
A
B
A A
A B
B A
B B
(101)
上式显然不同于下式：

(
)(
)
(
)(
)
T
T
T
T
T
T
T
+
+
=
+
+
=
+
+
+
A
B
A
B
A
B
A
B
AA
AB
BA
BB
(102)

</details>



## Page 39


![Page 39](Book4_Ch05_images/page39.png)


<details>
<summary>页面文字内容</summary>

Page 39  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

矩阵相等
如果a ≠ 0，ab = ac 可以推导a(b – c) = 0，继而得到b = c。但是矩阵乘法中，如果A 不是零
矩阵，即A ≠ O，并且：

=
AB
AC
(103)
可以推导得到：

(
)
−
=
A B
C
O
(104)
但是，不能直接得出B = C。
举个例子，给定：

1
2
2
2
4
2
,
,
2
4
0
1
1
1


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


−






A
B
C

(105)
如下等式成立：

1
2
2
2
1
2
4
2
2
4
@
@
2
4
0
1
2
4
1
1
4
8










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
−










A
B
A
C

(106)
显然B ≠ C。这是因为 (105) 给出的矩阵A 不可逆！
如果A 可逆，我们需要“老老实实”地在等式 (103) 左右分别左乘A−1，一步步推导得到：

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
1

−
−
−
−
=

=

=

=
A
AB
A
AC
A A B
A A C
IB
IC
B
C
(107)
如果下式对于
n 中任意x 都成立，则A = B：

1
1
m n
n
m n
n




=
A
x
B
x

(108)

零矩阵
如果 ab = 0，可以得知a = 0 或b = 0。但是，如果AB = O，则无法得到A = O 或B = O。
举个例子，如下A 和B 乘积为零矩阵，但是显然它们都不是零矩阵。

0
1
3
4
0
0
@
0
2
0
0
0
0






=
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


A
B
O

(109)
如果kA = O，标量k = 0 或矩阵A = O。
注意，AO = O 中，两个零矩阵的形状很可能不一致。


</details>



## Page 40


![Page 40](Book4_Ch05_images/page40.png)


<details>
<summary>页面文字内容</summary>

Page 40  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
注意顺序
在多个矩阵连乘展开遇到求逆或置换时，大家需要格外注意调换顺序，比如：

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
) (
) (
)
(
) (
) (
)
1
1
1
1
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
1
1
T
T
T
−
−
−
−
−
−
−
−
−
−
−
−
−
−
=
=
=
=
=
ABC
C B A
ABC
C B A
ABC
C B A
A
B
C
A
B
C

(110)
其中，A、B、C 均可逆。注意，(
)
(
)
1
T
T
1
−
−
=
A
A
。

标量乘法
遇到标量乘法时注意：

(
)
(
)
1
1
T
T
1
k
k
k
k
−
−
=
=
A
A
A
A

(111)
上式中，k 非零。此外，
1
−
A 代表矩阵的逆，不能类比成代数中的“倒数”。因此，
1
−
A 不能写
成1 A 或1
A ，它俩在线性代数中没有定义。

结果可能是标量
矩阵的乘积结果可能是个标量。本章前文给出过几个例子，总结如下：

(
)
T
T
T
T
T
T
2
T
2
T
2
T
T
T
,
,
,
,
,   i
j

=

=
=
=
=

=
=

=
=
=

=
=
=
x y
y x
x y
x y
x y
y x
1 x
1 x
x 1
x x
x x
x x
x
x x
x x
x x
x
1 X1
x Qx
v Σv

(112)
上述结果相当于是1 × 1 矩阵。1 × 1 矩阵的转置为其本身。反复强调，遇到矩阵乘积为标量
的情况，请大家考虑矩阵乘积能否看做是某种“距离”。

不能消去
当矩阵乘积为标量时，写在算式分母上就不足为奇了，比如：

</details>



## Page 41


![Page 41](Book4_Ch05_images/page41.png)


<details>
<summary>页面文字内容</summary>

Page 41  |  Chapter 5 矩阵乘法  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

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
,
,
,
x y
x Ax
x Ax
x A QAx
x x
x x
x Bx
x A Ax
(113)
如果分子、分母上都出现同一个矩阵，绝不能消去。显然，(113) 中xT和x 都不能消去！最
后一个分式中AT和A 也不能消去。

本章全景展示了常见的矩阵乘法形态。每种形态的矩阵乘法都很重要，因此也不能用四幅图
来总结本章主要内容。
大家想要活用线性代数这个宝库中的各种数学工具，熟练掌握矩阵乘法规则是绕不过去的一
道门槛。再强调一次，大家在学习不同的矩阵运算时，要试图从几何和数据这两个视角去理解。
这也是本书要特别强化的一点。
此外，本章针对矩阵乘法运算也没有给出任何代码，因为在Numpy 中矩阵乘法常用运算符就
是 @。本章还介绍了爱因斯坦求和约定，不要求大家掌握。本章最后聊了聊矩阵乘法运算的常见
雷区，希望大家格外小心。
矩阵乘法规则像是枷锁，它条条框框、冷酷无情、不容妥协；但是，在枷锁下，我们看到了
矩阵乘法的另一面——无拘无束、血脉偾张、海纳百川。
希望大家一边学习本书剩余内容，一边能够不断回头看这一章内容，相信大家一定会和我一
样，叹服于矩阵乘法展现出来的自由、包容，和纯粹的美。

</details>
