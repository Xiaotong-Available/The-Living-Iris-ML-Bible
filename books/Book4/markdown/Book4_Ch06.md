# Book4_Ch06_分块矩阵__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch06_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
6
Block Matrix
分块矩阵
将大矩阵切成小块，简化运算

数学的精髓在于自由。
The essence of mathematics is in its freedom.
—— 格奥尔格·康托尔 (Georg Cantor)  |  德国数学家  |  1845 ~ 1918

◄
numpy.kron() 计算矩阵张量积
◄
numpy.random.random_integers() 生成随机整数
◄
numpy.zeros_like() 用来生成和输入矩阵形状相同的零矩阵
◄
seaborn.heatmap() 绘制热图


</details>



## Page 2


![Page 2](Book4_Ch06_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

入门
将矩阵切成列
将矩阵切成行
将矩阵切成块
运算规则
转置
加减法
标量乘法
分块矩阵乘法
矩阵乘法两个视角
标量积展开
外积展开
分块矩阵乘法形态
分块矩阵求逆
矩阵张量积
运算规则
区分向量张量积
分块矩阵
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
+ ... +
@
=
+


</details>



## Page 3


![Page 3](Book4_Ch06_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
6.1 分块矩阵：横平竖直切豆腐
分块矩阵 (block matrix 或partitioned matrix) 将一个矩阵用若干条横线和竖线分割成多个子块
矩阵 (submatrices)。矩阵分块后可以简化运算，同时让运算过程变得更加清晰。
白话讲，矩阵分块好比横平竖直切豆腐；但是下刀的手法很有讲究，这是本章后文要着重探
讨的内容。

切丝、切条
实际上，本书一开始就已经不知不觉地使用了分块矩阵这一重要工具。
大家已经清楚知道，如图 1 所示，矩阵X 可以看做是由一系列行向量或列向量按照一定规则
构造而成。这实际上体现的就是分块矩阵的思想。

x1
x2
...
xD
X
X
n × D
n × D
x(1)
x(2)
x(3)
...
x(n 1)
x(n)

图 1. 矩阵可以写成一系列行向量或列向量

矩阵X 每行之间切一刀，得到一组行向量：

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




x
x
X
x

(1)
矩阵X 在每列之间切一刀，将X 切成一组列向量：

</details>



## Page 4


![Page 4](Book4_Ch06_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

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
= 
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

(2)

切块
下面介绍分块矩阵其他切法。给出如下矩阵A：

1
2
3
0
0
4
5
6
0
0
0
0
0
1
0
0
0
0
0
1






= 

−




A

(3)
我们把矩阵A 横竖都切一刀，得到四个子矩阵：

1
2
3
0
0
4
5
6
0
0
0
0
0
1
0
0
0
0
0
1






= 

−




A

(4)
给每个子矩阵起个名字，矩阵A 记做：

1,1
1,2
2,1
2,2


= 



A
A
A
A
A

(5)
也就是，

1,1
1,2
2,1
2,2
1
2
3
0
0
,
4
5
6
0
0
0
0
0
1
0
,
0
0
0
0
1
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
−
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
A
A
A
A

(6)
本书后文也会用行、列数来命名分块矩阵，比如：

(
)
(
)
(
) (
)
r q
r
D q
n D
n r
q
n r
D q


−

−

−

−


= 





X
X
X
X
X

(7)

Numpy 中矩阵分块可以用指定行、列序数就做到。numpy.block() 函数可以用子块矩阵结
合得到原矩阵。请大家参考Bk4_Ch6_01.py。


</details>



## Page 5


![Page 5](Book4_Ch06_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
鸢尾花数据为例
如图 2，将鸢尾花数据矩阵X 上下切两刀，均匀分成三块。这三个分块矩阵的大小都是 50 ×
4。本书第1 章提到，鸢尾花数据有三个亚属，即三类标签——山鸢尾 (setosa)、变色鸢尾
(versicolor) 和维吉尼亚鸢尾 (virginica)。图 2 右侧的每个分块代表一类鸢尾花的样本数据子集，每
个子集各有50 条记录。利用图 2 右侧的分块矩阵，我们可以分析某一类鸢尾花样本子集的均值、
质心 (列均值构成的向量)、方差、均方差、协方差、协方差矩阵、相关性系数、相关性系数矩阵
等等。
大家将会在本书第22 章，以及本系列丛书《概率统计》和《数据科学》两册中看到图 2
这种分块方式的用途。
X
C1 = setosa
C2 = versicolor
C3 = virginica

图 2. 鸢尾花数据矩阵上下切2 刀分成3 块

如图 3 所示，将鸢尾花数据矩阵X 左右切3 刀，得到4 个分块矩阵，即4 个列向量，形状都为
150 × 1。这4 个分块矩阵分别代表花萼长度 (sepal length)、花萼宽度 (sepal width)、花瓣长度
(petal length) 和花瓣宽度 (petal width) 四个特征的样本数据。
X
x1
x2
x3
x4
x1
x2
x3
x4

图 3. 鸢尾花数据矩阵左右切3 刀分成4 块


</details>



## Page 6


![Page 6](Book4_Ch06_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
转置
一般情况，Ai,j的行数记做ni，列数为Dj；如果矩阵A 的形状为n × D，按 (5) 分割得到的子
块矩阵的行、列数满足：

1
2
1
2
,
n
n
n
D
D
D
+
=
+
=

(8)
对 (5) 中A 求转置，得到：

T
T
1,1
2,1
T
T
T
1,2
2,2


= 





A
A
A
A
A

(9)
上式相当于由两层转置运算构成。第一层把子块当成元素，进行转置；第二层是子块矩阵转
置运算。代入具体值，得到：

T
1
4
0
0
2
5
0
0
3
6
0
0
0
0
1
0
0
0
0
1








=


−






A

(10)
请大家仔细对比 (4) 和 (10)，分析转置前后子块矩阵的变化。

标量乘法
(5) 中分块矩阵标量乘法规则如下：

1,1
1,2
2,1
2,2
k
k
k
k
k


= 



A
A
A
A
A

(11)

加减法
给定矩阵B，它的形状和 (5) 中A 相同，采用相同的分块法分割B，得到：

1,1
1,2
2,1
2,2


= 



B
B
B
B
B

(12)
矩阵A 和B 的相同位置的子块矩阵形状相同，A 和B 相加为对应位置子块分别相加：

1,1
1,2
1,1
1,2
1,1
1,1
1,2
1,2
2,1
2,2
2,1
2,2
2,1
2,1
2,2
2,2
+
+






+
=
+
=






+
+






A
A
B
B
A
B
A
B
A
B
A
A
B
B
A
B
A
B

(13)
上述规则也适用于减法。


</details>



## Page 7


![Page 7](Book4_Ch06_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
矩阵乘法
分块矩阵乘法规则也基于矩阵乘法规则。A 和B 相乘时，首先保证A 的列数等于B 的行数。
A 和B 分块时，保证A 的每一个子块矩阵的列数分别等于对应位置B 的每个子块的行数。这样A
和B 相乘可以展开写成：

1,1
1,2
1,1
1,2
1,1
1,1
1,2
2,1
1,1
1,2
1,2
2,2
2,1
2,2
2,1
2,2
2,1
1,1
2,2
2,1
2,1
1,2
2,2
2,2
+
+





=
=





+
+





A
A
B
B
A B
A B
A B
A B
AB
A
A
B
B
A B
A
B
A B
A
B

(14)
上式中分块矩阵的乘法有两层运算。第一层矩阵乘法将子块视作元素来完成矩阵乘法，第二
层是子块矩阵之间矩阵乘法。本章后文会深入讲解不同形态的分块矩阵乘法。

6.2 矩阵乘法第一视角：标量积展开
本书前文以两个 2 × 2 矩阵相乘为例讲解过观察矩阵乘法的两个视角。本节和下一节回顾这两
个视角的同时，进一步从分块矩阵视角理解矩阵乘法规则。
本节讨论矩阵乘法的常规视角——标量积展开 (scalar product expansion)。
首先回顾矩阵乘法规则。
当矩阵A 的列数等于矩阵B 的行数时，A 与B 可以相乘。比如下例中，矩阵A 的形状为n 行
D 列，矩阵B 的形状为D 行m 列。A 与B 相乘时，相当于D 被消去。
再次强调，一般情况，矩阵乘法不满足交换律，即AB ≠ BA。
A 与B 相乘得到的矩阵C 的行数等于矩阵A 的行数，C 的列数等于B 的列数，即AB 结果的
形状为n 行m 列：

1,1
1,2
1,
2,1
2,2
2,
,1
,2
,

@
C
A
B
A
B
m
m
n m
n D
D m
n D
D m
n
n
n m
c
c
c
c
c
c
c
c
c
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
=
= 








(15)
其中，

1,1
1,2
1,
1,1
1,2
1,
2,1
2,2
2,
2,1
2,2
2,
,1
,2
,
,1
,2
,
,
A
B
D
m
D
m
n D
D m
n
n
n D
D
D
D m
a
a
a
b
b
b
a
a
a
b
b
b
a
a
a
b
b
b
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

(16)
将矩阵A 写成一组行向量：

</details>



## Page 8


![Page 8](Book4_Ch06_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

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
1
D
D
n D
n
n
n
n D
n D
n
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








a
a
A
a

(17)
将矩阵B 写成一组列向量：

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
1
,1
,2
,
m
m
D m
m
m
D
D
D m
D m
b
b
b
b
b
b
b
b
b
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
=








B
b
b
b

(18)
利用 (17) 和 (18)，矩阵乘积AB 可以写作：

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
1
2
1
2
1
1
2
1
m
m
m
m
n
n
n
n
m
n
n m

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
a b
a b
a b
a
a
b
a
b
a
b
a
C
AB
b
b
b
a
b
a
b
a
b
a

(19)
上式便是矩阵乘法的常规视角，即第一视角，规则如图 4 所示。
n × D
D × m
A
B
j column
@
n × 1
a(1)
a(2)
a(3)
...
a(n 1)
a(n)
@
A
B
b1
...
bm
1 × m
i row

图 4. 矩阵乘法的常规视角

如图 5 所示，矩阵乘积C 的 (i,j) 元素ci,j为矩阵A 的第i 行行向量a(i) 和矩阵B 的第j 列列向量
bj的乘积：

( )
,
a b
i
i j
j
c
=

(20)
白话说，矩阵乘法的常规视角是，左侧矩阵的每个行向量，按规则分别乘右侧矩阵每个列向
量。


</details>



## Page 9


![Page 9](Book4_Ch06_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
n × 1
a(1)
a(2)
a(3)
...
a(n 1)
a(n)
@
A
B
b1
...
bm
1 × m
=
C
a(i)
@
bj
ci,j
ci,j = a(i)bj
n × m

图 5. 矩阵乘法的常规视角中，矩阵乘积C 的 (i,j) 元素

6.3 矩阵乘法第二视角：外积展开
本节回顾矩阵乘法规则的第二视角——外积展开 (outer product expansion)。
与上一节介绍的矩阵乘法常规视角不同，我们将矩阵A 写成一组列向量：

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
D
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
A
a
a
a

(21)
矩阵B 则写成一组行向量：

( )
( )
(
)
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
m
m
D
D
D
D m
b
b
b
b
b
b
b
b
b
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
b
b
B
b

(22)
这样，在计算矩阵乘积AB 时，我们便得到如图 6 所示这个全新的视角。


</details>



## Page 10


![Page 10](Book4_Ch06_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
n × D
D × m
A
B
j column
@
b(1)
b(2)
...
b(D)
@
A
B
a2
...
aD
a1

图 6. 矩阵乘法的第二视角

利用 (21) 和 (22)，矩阵乘积AB 展开写成：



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
1
2
1
2
1
1
1
D
D
i
D
D
i
D
i
D
D

=







=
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



b
b
C
AB
a
a
a
a b
a b
a b
a b
b

(23)
利用第二视角，矩阵乘法运算转化成求和运算。如图 7 所示，列向量ai和行向量b(i) 乘积的
结果的形状为n × m，即乘积C 矩阵的形状。
ai
@
b(i)
b(i)
=
aib(i)
n × 1
1 × m
n × m
图 7. 列向量ai和行向量b(i) 乘积的结果

令，

( )i
i
i
=
C
a b

(24)
通过观察 (23)，可以发现乘积C 矩阵相当于D 个矩阵Ci叠加之和：

1
2
1
D
D
i
i=
=
+
+
+
= 
C
C
C
C
C
(25)

</details>



## Page 11


![Page 11](Book4_Ch06_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
a1b(1)
a2b(2)
+
+   +
aDb(D)
=
C

图 8. 乘积C 矩阵相当于D 个矩阵叠加之和

张量积
用向量张量积运算规则，把 (23) 中矩阵C 写成一组向量张量积之和：

( )
(
)
( )
(
)
( )
(
)
( )
(
)
T
T
T
1
2
1
2
T
1
D
D
D
i
i
i=
=

+

+
+

=


C
a
b
a
b
a
b
a
b

(26)
请大家格外注意 (26) 中的转置运算。
矩阵乘法的第二视角不仅仅是常规视角的补充。在很多数据科学和机器学习算法中，矩阵乘
法第二视角扮演至关重要的角色。

热图示例
下面我们用具体数字和热图可视化矩阵乘法外积展开。

1
0
 1
0.5
 0.5
a2
a3
a4
a1
b(2)
b(3)
b(4)
b(1)
A
B
C
@
=

图 9. 矩阵乘法热图

图 9 所示为A 和B 矩阵乘法热图。将矩阵A 拆解为一组列向量，矩阵B 拆解为一组行向量。
按照 (23)，得到如图 10 所示4 幅热图。

</details>



## Page 12


![Page 12](Book4_Ch06_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

a1
b(1)
@
=
a2
b(2)
@
=
a3
b(3)
@
=
a4
b(4)
@
Ĉ1
Ĉ2
Ĉ3
Ĉ4
=

图 10. 四幅列向量乘行向量结果热图

同样，也可以用张量积来计算得到这4 幅热图，如图 11 所示。
a1

=
a2

=
a3
(b(3))T

=
a4

C1
C2
C3
C4
(b(1))T
(b(2))T
(b(4))T
=

图 11. 四幅张量积热图

如图 12 所示，将这4 幅热图叠加，我们可以得到乘积结果矩阵C。


</details>



## Page 13


![Page 13](Book4_Ch06_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
+
C1
C2
C3
C4
C
=
+
+

图 12. 四幅热图叠加

图 12 这个思路对于特征值分解 (Eigen Decomposition)、奇异值分解 (Singular Value
Decomposition, SVD)、主成分分析 (Principal Component Analysis, PCA) 非常重要。本书第13、14
章将专门讲解特征值分解原理和应用，第15、16 章专门介绍奇异值分解原理和应用。学好特征值
分解、奇异值分解的关键就是“多视角”——数据视角、向量视角、几何视角、空间视角、统计视
角等等。本书第18 章专门介绍理解特征值分解、奇异值分解的优化视角。本书第23 章则用奇异
值分解介绍“四个空间”。

Bk4_Ch6_02.py 绘制图 12 的每幅热图。

6.4 矩阵乘法更多视角：分块多样化
本节介绍常见几种分块矩阵乘法形态，它们都可以视作观察矩阵乘法的不同视角。

B 切成列向量
A 和B 矩阵相乘时，将B 分割成列向量，这样AB 结果为：




1
2
1
2
C
AB
A b
b
b
Ab
Ab
Ab
m
m
=
=
=

(27)
图 13 所示为上述运算示意图。
请大家格外注意这个视角，本书之后的投影运算中经常见到这种展开方法。


</details>



## Page 14


![Page 14](Book4_Ch06_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
n × D
D × m
n × m
A
B
C
=
@
1
b
2
b
3
b
m
b
...
D × 1
1
Ab
2
Ab
3
Ab
m
Ab
...
n × 1

图 13. A 和B 矩阵相乘时，将B 写成一组列向量

反向来看，如果存在以下一组矩阵乘法运算：

1
1
2
2
,
,

m
m
=
=
=
Ab
c
Ab
c
Ab
c
(28)
其中，列向量b1、b2 … bm的形状相同。(28) 中m 个等式可以合成得到：




1
2
1
2
m
m
=
B
C
A b
b
b
c
c
c

(29)

B 左右切一刀
B 先左右切一刀后，矩阵A 再左乘B，乘积AB 展开写成：




1
2
1
2
=
=
AB
A B
B
AB
AB

(30)
图 14 所示为上述运算示意图。

n × D
D × m
n × m
A
C
=
@
AB1
AB2
n × r
n × (m r)
B
B1
B2
D × r
D × (m r)

图 14. 将B 左右切一刀再右乘A

A 切成一组行向量
A 和B 矩阵相乘，将A 分割成一组行向量，乘积AB 结果为：

</details>



## Page 15


![Page 15](Book4_Ch06_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

( )
( )
( )
( )
( )
( )
1
1
2
2
1
1
@
n
n
n
n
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
a
a B
a
a
B
C
AB
B
a
a
B

(31)
图 15 所示为上述运算示意图。此外，请大家也试着从“合成”角度，逆向来看上述运算。

n × D
D × m
n × m
A
B
C
=
@
1 × D
1 × m
)
1
(a
)
2
(a
)
n
(a
...
B
)
1
(a
B
)
2
(a
B
)
n
(a
...

图 15. A 和B 矩阵相乘，将A 分割成一组行向量

A 上下切一刀
将A 先上下切一刀，A 再左乘B，乘积AB 结果为：

1
1
2
2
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
A
A B
AB
B
A
A B
(32)
图 16 所示为上述运算示意图。

n × D
D × m
n × m
A
B
C
=
@
A1
A2
k × D
(n k) × D
A1B
A2B
k × m
(n k) × m

图 16. A 上下切一刀，再左乘B

A 上下切，B 左右切
上下分块的A 乘左右分块的B，乘积AB 结果展开为：

</details>



## Page 16


![Page 16](Book4_Ch06_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com



1
1
1
1
2
1
2
2
2
1
2
2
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
A
A B
A B
AB
B
B
A
A B
A B

(33)
如图 17 所示，A1和A2的列数还是D，B1和B2的行数也是D。我们可以把A1和A2视作矩阵
A 的两个元素，B1和B2看成矩阵B 的两个元素。这个视角类似矩阵乘法的第一视角。

n × m
C
=
A1B1
A2B1
k × r
(n k) × r
k × (m r)
(n k) × (m r)
A1B2
A2B2
B
B1
B2
D × r
D × (m r)
n × D
A
@
A1
A2
k × D
(n k) × D
D × m

图 17. 上下分块的A 乘左右分块的B

A 左右切，B 上下切
左右分块的A 乘上下分块的B，乘积AB 结果展开为：



1
1
2
1
1
2
2
2


=
=
+




B
AB
A
A
A B
A B
B

(34)
如图 18 所示，A1列数等于B1行数，A2列数等于B2行数。这类似前面讲到的矩阵乘法的第二
视角。

n × D
D × m
n × m
A
B
A1B1
=
@
1
A
2
A
A2B2
+
n × m
n × s
n × (D s)
(D s) × m
s× m
1
B
2
B

图 18. 左右分块的A 乘以上下分块的B

A 和B 都“大卸四块”
A 和B 都上下左右分块，乘积AB 结果为：

</details>



## Page 17


![Page 17](Book4_Ch06_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1,1
1,2
1,1
1,2
1,1
1,1
1,2
2,1
1,1
1,2
1,2
2,2
2,1
2,2
2,1
2,2
2,1
1,1
2,2
2,1
2,1
1,2
2,2
2,2
+
+





=
=





+
+





A
A
B
B
A B
A B
A B
A B
AB
A
A
B
B
A B
A B
A B
A B

(35)
如图 19 所示，A1,1、A1,2、A2,1、A2,2的列数分别等于B1,1、B2,1、B1,2、B2,2的行数。图 19 中给出
的分块矩阵乘法相当于两个2 × 2 矩阵相乘，结果C 还是2 × 2。这也相当于矩阵乘法的第一视
角。

D × m
n × m
A
B
=
1,2
A
1,1
B
B
n × D
A
@
A1,1
k
(n k)
A1,2
A2,2
1,2
B
B1,2
B2,2
(D s)
s
(D s)
s
(m r)
r
(m r)
r
k
(n k)
C
1,1
C
1,2
C
C1,2
B2,2

图 19. A 和B 都上下左右分块

矩阵C 的四个元素分别为C1,1、C1,2、C2,1、C2,2。图 20 到图 23 分别展示如何计算C1,1、C1,2、
C2,1、C2,2。以C1,1为例，C1,1的行数等于A1,1的行数，C1,1的列数等于B1,1的列数。

D × m
n × m
A
B
=
1,1
B
B
n × D
A
@
A1,1
k
(n k)
A1,2
1,2
B
(D s)
s
(D s)
s
(m r)
r
(m r)
r
k
(n k)
C1,1 = A1,1B1,1+A1,2B2,1

图 20. 计算C1,1
D × m
n × m
A
B
=
2,1
B
B
n × D
A
@
A1,1
k
(n k)
A1,2
2,2
B
(D s)
s
(D s)
s
(m r)
r
(m r)
r
k
(n k)
C1,2 = A1,1B1,2+A1,2B2,2


</details>



## Page 18


![Page 18](Book4_Ch06_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 21. 计算C1,2
D × m
n × m
A
B
=
1,1
B
B
n × D
A
@
A2,1
k
(n k)
A2,2
1,2
B
(D s)
s
(D s)
s
(m r)
r
(m r)
r
k
(n k)
C2,1 = A2,1B1,1+A2,2B2,1

图 22. 计算C2,1
D × m
n × m
A
B
=
2,1
B
B
n × D
A
@
A2,1
k
(n k)
A2,2
2,2
B
(D s)
s
(D s)
s
(m r)
r
(m r)
r
k
(n k)
C2,2 = A2,1B1,2+A2,2B2,2

图 23. 计算C2,2

逐步分块
还有一个办法解释图 19 所示分块矩阵乘法——逐步分块。
首先将A 左右分块，B 上下分块，AB 乘积的结果如 (34)，乘积AB 结果写成A1B1和A2B2相
加，具体如图 24 所示。

A
B
=
@
1
A
2
A
1
B
2
B
A1
B1
@
1
A
1
B
A2
B2
@
2
A
2
B
+

图 24. 首先将A 左右分块，B 上下分块

然后再对A1和A2上下分块，B1和B2左右分块：

</details>



## Page 19


![Page 19](Book4_Ch06_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1,1
1,2
1
2
1
1,1
1,2
2
2,1
2,2
2,1
2,2
,
,
,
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




A
A
A
A
B
B
B
B
B
B
A
A

(36)
如图 25 所示，A1B1按如下方式计算得到：

1,1
1,1
1,1
1,1
1,2
1
1
1,1
1,2
2,1
2,1
1,1
2,1
1,2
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






A
A B
A B
A B
B
B
A
A B
A B

(37)

A1
B1
@
A1
B1
@
1,2
A
A1,1
1,1
B
B1,2
=
=
1,1
B
1,2
A
A1,1B1,1
2,1
B
1,2
A
A1,1B1,2
A1B1

图 25. 计算A1B1

同理，如图 26 所示，计算A2B2：

1,2
1,2
2,1
1,2
2,2
2
2
2,1
2,2
2,2
2,2
2,1
2,2
2,2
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






A
A B
A B
A B
B
B
A
A B
A B

(38)

A2
B2
@
A2
B2
@
2,2
A
A1,2
1,2
B
B2,2
=
=
1,2
B
2,2
A
A1,2B2,1
2,2
B
2,2
A
A1,2B2,2
A2B2

图 26. 计算A2B2

(37) 和 (38) 相加就可以获得 (35) 结果，即：

1,1
1,1
1,1
1,2
1,2
2,1
1,2
2,2
1,1
1,1
1,2
2,1
1,1
1,2
1,2
2,2
2,1
1,1
2,1
1,2
2,2
2,1
2,2
2,2
2,1
1,1
2,2
2,1
2,1
1,2
2,2
2,2
+
+






+
=






+
+






A B
A B
A B
A B
A B
A B
A B
A B
A B
A B
A B
A B
A B
A B
A B
A B

(39)
实际上，这个思路便是矩阵乘法第二视角。
本节内容足见矩阵乘法的灵活性，以及矩阵乘法两个视角的重要性。本书第11 章讲解QR 分
解、第16 章讲解四种奇异值分解类型时都会用到分块矩阵乘法。

</details>



## Page 20


![Page 20](Book4_Ch06_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

6.5 分块矩阵的逆
如图 27 所示，将一个方阵分割成四个子块矩阵A、B、C 和D，其中A 和D 为方阵。当原矩
阵可逆时，原矩阵的逆可以通过子块矩阵运算得到：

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


−
−
−




=






−
−
+
−




A
BD C
A
BD C
BD
A
B
C
D
D C A
BD C
D
D C A
BD C
BD

(40)

A
D
C
B

图 27. 分块矩阵求逆
令，

(
)
1
1
−
−
−
= A
BD C
H

(41)
(40) 分块矩阵的逆可以写成：

1
1
1
1
1
1
−
−
−
−
−
−


−


= 



−
+




A
B
BD
C
D
D C
D
D
H
D C
H
H
H
B

(42)
当然，这个分块矩阵的逆还有其他表达方式，本节不一一赘述。
分块矩阵的逆将会用在协方差矩阵上，特别是在求解条件概率、多元线性回归时。本系
列丛书《概率统计》一则会深入探讨这一话题。

6.6 克罗内克积：矩阵张量积
克罗内克积 (Kronecker product)，也叫矩阵张量积，是两个任意大小矩阵之间的运算，运算符
为 ⊗。
矩阵A 的形状为n × D，矩阵B 的形状为p × q，那么A⊗B 的形状为np × Dq，结果为：

</details>



## Page 21


![Page 21](Book4_Ch06_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1,1
1,2
1,
1,1
1,2
1,
2,1
2,2
2,
2,1
2,2
2,
,1
,2
,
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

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
B
B
B
B
B
B
A
B
B
B
B
B

(43)
上式中每个ai,j可以看成是缩放系数。
比如两个 2 × 2 矩阵A 和B 的张量积为4 × 4 矩阵：

1,1
1,2
1,1
1,2
1,1
1,2
2,1
2,2
2,1
2,2
2,1
2,2
1,1
1,2
1,1
1,2
1,1
1,1
1,2
2,1
2,2
2,1
2,2
1,1
1,2
1,1
1,2
2,1
2,2
2,1
2,2
2,1
2,2
a
a
b
b
a
a
a
a
b
b
a
a
b
b
b
b
a
a
a
b
b
b
b
b
b
b
b
a
a
b
b
b
b







=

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






=
=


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






B
B
A
B
B
B
1,1
1,1 1,2
1,2 1,1
1,2 1,2
1,1 2,1
1,1 2,2
1,2
2,1
1,2
2,2
2,1 1,1
2,1 1,2
2,2 1,1
2,2 1,2
2,1 2,1
2,1 2,2
2,2
2,1
2,2
2,2
b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
a b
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

(44)
numpy.kron() 可以用来计算矩阵张量积。
克罗内克积讲究顺序，一般情况A ⊗ B ≠ B ⊗ A。
请大家注意以下有关克罗内克积性质：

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
k
k
k

+
=

+

+

=

+


=

=



=



=

=
A
B
C
A
B
A
C
B
C
A
B
A
C
A
A
B
A
B
A
B
A
B
C
A
B
C
A
0
0
A
0

(45)

和向量张量积的关系
克罗内克积相当于向量张量积的推广；反过来，向量张量积也可以看做克罗内克积的特例。
但两者稍有不同，为了方便计算，两个2 × 1 列向量的张量积定义为 a ⊗ b = abT，也就是：

T
1
1
T
2
2
a
a
a
a





=

= 







b
a
b
b
b

(46)
请大家注意 (46) 中的转置运算。而 (43) 中不存在转置。

举个例子
A 和B 分别为：

1
1
0.5
0.6
,
0.7
0.4
0.8
0.3
−
−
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
−
−




A
B

(47)

</details>



## Page 22


![Page 22](Book4_Ch06_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
A 和B 的张量积A⊗B 为：

1
1
0.5
0.6
0.7
0.4
0.8
0.3
0.5
0.6
0.5
0.6
1
1
0.8
0.3
0.8
0.3
0.5
0.6
0.5
0.6
0.7
0.4
0.8
0.3
0.8
0.3
−
−





=





−
−





−
−





−







−
−






= 

−
−







−





−
−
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

(48)
图 28 所示为上述计算的热图。
A
B
A B
=

图 28. A 和B 的张量积A⊗B

再给出第三个2 × 2 矩阵C：

1
1
0.7
0.4
−


= 

−


C

(49)
在A⊗B⊗C 的张量积的运算如图 29 所示。也请大家尝试先计算B⊗C，再计算A⊗B⊗C。
A
B

C
=
A B C

图 29. A、B、C 的张量积A⊗B⊗C

Bk4_Ch6_03.py 计算张量积并绘制图 28。请大家自行绘制图 29。


</details>



## Page 23


![Page 23](Book4_Ch06_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 6 分块矩阵  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

虽然分块矩阵乘法运算让人看的眼花缭乱；但是，万变不离其宗，大家关键要把握的是矩阵
乘法规则，这是根本。其次，同等重要的就是，我们在本书中反复强调的——矩阵乘法两个视
角。
此外，大家注意矩阵乘法的“合成”，也就是分块矩阵乘法的逆向运算。掌握这个逆向思维方
式有助于理解和简化很多运算，大家将会在本书后文数据投影中看到大量实例。


</details>
