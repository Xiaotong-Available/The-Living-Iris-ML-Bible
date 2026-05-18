# Book4_Ch12_Cholesky分解__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch12_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
12
Cholesky Decomposition
Cholesky 分解
适用于正定矩阵

每个人都是天才。但是，如果你以爬树的能力来评判一条鱼，那么那条鱼终其一生都会认为自己
愚蠢无能。
Everybody is a genius. But if you judge a fish by its ability to climb a tree, it will live its whole life
believing that it is stupid.
—— 阿尔伯特·爱因斯坦 (Albert Einstein)  |  理论物理学家  |  1879 ~ 1955

◄
ax.contour3D() 绘制三维曲面等高线
◄
ax.plot_wireframe() 绘制线框图
◄
math.radians() 将角度转换成弧度
◄
matplotlib.pyplot.contour()绘制平面等高线
◄
matplotlib.pyplot.contourf ()绘制平面填充等高线
◄
matplotlib.pyplot.plot() 绘制线图
◄
matplotlib.pyplot.quiver() 绘制箭头图
◄
matplotlib.pyplot.scatter() 绘制散点图
◄
numpy.arccos() 计算反余弦
◄
numpy.cos() 计算余弦值
◄
numpy.deg2rad() 将角度转化为弧度
◄
numpy.linalg.cholesky() Cholesky 分解
◄
numpy.linalg.eig() 特征值分解


</details>



## Page 2


![Page 2](Book4_Ch12_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

分解
下三角、上三角乘积
LDL分解
正定性
正定
半正定
负定
半负定
不定
几何角度
开合
三维空间向量夹角
相似度矩阵
Cholesky分解


</details>



## Page 3


![Page 3](Book4_Ch12_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
12.1 Cholesky 分解
实数矩阵的Cholesky 分解由法国军官、数学家安德烈·路易·科列斯基 (André-Louis
Cholesky) 最先发明。科列斯基本人在一战结束前夕战死沙场，Cholesky 分解是由科列斯基的同事
在他死后发表的，并以科列斯基的名字命名。
通过上一章学习，大家知道Cholesky 分解将方阵A 分解为一个下三角矩阵L 以及它的转置
LT的乘积：

T
=
A
LL
(1)
利用上三角矩阵R (= LT)，(1) 可以写成：

T
=
A
R R
(2)

LDL 分解
在Cholesky 分解基础上，上一章又介绍了LDL 分解。LDL 分解将上述矩阵A 分解成下三角
矩阵L、对角阵方阵D、LT三者乘积，即，

T
=
A
LDL
(3)
(3) 中下三角矩阵L 为对角线元素均为1。从几何视角来看，L 相当于我们在本书第8 章中提
到剪切。
假设对角方阵D 对角线元素非负，LDL 分解可以进一步写成：

(
)
(
)
T
T
1/2
1/2
T
1/2
1/2
=
=
A
LD
D
L
LD
LD

(4)
D1/2也是个对角方阵，D1/2对角线上元素是D 的对角线元素的非负平方根。
令，

1/2
=
B
D

(5)
(4) 可写成：

(
)
T
=
A
LB LB

(6)
LB 相当于A 的平方根。
用上三角矩阵R 替换LT，(6) 可以写成：

(
)
T
T
=
=
A
R BBR
BR
BR
(7)


</details>



## Page 4


![Page 4](Book4_Ch12_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
12.2 正定矩阵才可以进行Cholesky 分解
上一章提到，并非所有矩阵都可以做Cholesky 分解，只有正定矩阵 (positive-definite matrix)
才能Cholesky 分解。
在x 为非零列向量 (x ≠ 0) 条件下，如果方阵A 满足：

T
0

x Ax

(8)
则称方阵A 为正定矩阵 (positive definite matrix)。(8) 中列向量x 的行数和矩阵A 行数一致。
二次型xTAx 的结果是标量。此外，正定矩阵的特征值均为正。

几何视角
从几何角度更容易理解正定矩阵，以如下2 × 2 矩阵为例：

a
b
b
c


= 



A

(9)
注意，正定矩阵都是对称方阵。
定义二元函数y = f(x1, x2)：

(
)


1
T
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
=
2
x
a
b
y
f x x
x
x
ax
bx x
cx
x
b
c




=
=
=
+
+







x Ax

(10)
函数 y = f(x1, x2) 就是本书第5 章提到的二次型。更重要的是，上式把正定性和丛书《数学要
素》讲过的二次曲面联系起来。
除了正定矩阵，还有半正定、负定、半负定、不定这几种正定性。表 1 总结几种正定性、曲
面、等高线特征。希望读者能够通过表中几何图形建立正定性的直观印象。此外，请大家自行分
析表中曲面的极值特征。
本书第21 章将专门讨论矩阵的正定性。

表 1. 几种正定性
正定性
例子
三维曲面
平面等高线
正定
(positive definite)
开口向上正圆抛
物面
1
0
0
1


= 



A


</details>



## Page 5


![Page 5](Book4_Ch12_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
开口向上正椭圆
抛物面
2
0
0
0.5


= 



A

开口向上旋转椭
圆抛物面
1.5
0.5
0.5
1.5


= 



A

半正定
(positive semi-
definite)
山谷面
1
0
0
0


= 



A

旋转山谷面
0.5
0.5
0.5
0.5
−


= 

−


A

负定
(negative
definite)
开口向下正椭圆
抛物面
0.5
0
0
2
−


= 

−


A

开口向下旋转椭
圆抛物面
1.5
0.5
0.5
1.5
−


= 

−


A

半负定
(negative semi-
definite)
山脊面
0
0
0
1


= 

−


A


</details>



## Page 6


![Page 6](Book4_Ch12_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
旋转山脊面
0.5
0.5
0.5
0.5
−


= 

−


A

不定
(indefinite)
马鞍面
1
0
0
1


= 

−


A

旋转马鞍面
0
1
1
0
−


= 

−


A

Bk4_Ch12_01.py 绘制表 1 三维曲面和等高线。请注意改变a、b、c 三个系数取值。

12.3 几何角度：开合
本节，我们从一个有趣的几何视角分析一种特殊矩阵的Cholesky 分解。

以2 × 2 矩阵为例
给定如2 × 2 矩阵P，它的主对角元素为1，非主对角线元素为余弦值cosθ1,2：

1,2
1,2
1
cos
cos
1




= 



P

(11)
对矩阵P 进行Cholesky 分解可以得到：

T
1,2
1,2
T
1,2
1,2
1,2
1,2
1
0
1
cos
1
cos
cos
sin
0
sin
cos
1











=
=
=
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
L
L
P
LL

(12)
利用上三角矩阵R，矩阵P 的Cholesky 分解还可以写成：

</details>



## Page 7


![Page 7](Book4_Ch12_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
1,2
T
1,2
1,2
1,2
1
0
1
cos
cos
sin
0
sin







=
= 





R
R
P
R R

(13)
将R 写成：



1,2
1
2
1,2
1
cos
0
sin




=
=




R
r
r

(14)
在平面直角坐标系中，e1和e2分别代表水平和竖直正方向的单位向量，[e1, e2] 是
2 空间的标
准正交基。R 分别乘e1和e2，得到r1和r2：

1,2
1
1
1,2
1,2
1,2
2
2
1,2
1,2
1
cos
1
1
0
sin
0
0
1
cos
cos
0
0
sin
sin
1









=
=
=












=
=
=










r
Re
r
Re

(15)
很容易判断r1和r2均为单位向量。
而向量r1和r2夹角余弦值正是cosθ1,2：

1
2
1,2
1
2
cos
cos



=
=
r r
r
r

(16)

几何视角
如图 1 所示，从几何角度来讲，R 相当于把原本正交的 [e1, e2] 标准正交基转化成具有一定夹
角的 [r1, r2] 非正交基，且e1 = r1，相当于“锚定”。
再次强调，虽然 [r1, r2] 中每个列向量为单位向量，但是并不正交，因此 [r1, r2] 为非正交
基。
如图 1 所示，[e1, e2] 的夹角为90 度，经过R 变换后，[r1, r2] 的夹角变成θ1,2。这种几何变换像
是“门合页”的开合。我们给这种几何变换取个名字，就叫做“开合”。

e1
r1
r2
cosθ1,2
θ1,2
e2
sinθ1,2
R

图 1. 开合


</details>



## Page 8


![Page 8](Book4_Ch12_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 2 所示为四种不同开合角度。0 < cosθ1,2 < 1 时，即0° < θ1,2 < 90°，“门合页”从直角90°关闭
至θ1,2，具体如图 2 (a) (b) 所示两例。
−1 < cosθ1,2 < 0 时，即90° < θ1,2 < 180°，“合页”从直角90°打开至θ1,2，具体如图 2 (c) (d) 所示
两例。

r1
r2
(a) θ1,2 = 30°
r1
r2
r1
r2
(b) θ1,2 = 60°
(c) θ1,2 = 120°
r1
r2
(d) θ1,2 = 150°

图 2. 不同的开合角度cosθ1,2

行列式值
计算 (14) 中R 的行列式值：

1,2
1,2
1,2
1
cos
sin
0
sin



=
=
R

(17)
这个行列式值结果表明“开合”前后，图形的面积缩放比例为sinθ1,2。这和我们在图 3 中看到一
致。[e1, e2] 构造正方形面积为1，而 [r1, r2] 构造的平行四边形面积为sinθ1,2。

e1
r1 = e1
r2
θ1,2
e2
Area = sinθ1,2
R
Area = 1
sinθ1,2
1

图 3. 开合对应的面积变化

举个例子
给定P 为：

1
cos60
1
0.5
cos60
1
0.5
1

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





P

(18)
对P 进行Cholesky 分解得到：

</details>



## Page 9


![Page 9](Book4_Ch12_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
T
1
0
1
0.5
0.5
3 2
0
3 2



=
= 





R
R
P
R R

(19)
图 4 所示为e1和e2经过 (19) 中R 转换得到向量r1和r2，而正圆经过R 转换变成旋转椭圆。
大家可能会问这个旋转椭圆的半长轴和半短轴长度分别为多少，这就需要借助特征值分解来计
算。

R
 2
 1
0
1
2
 2
 1
0
1
2
x1
x2
e1
e2
 2
 1
0
1
2
 2
 1
0
1
2
x1
x2

r1
r2

图 4. e1和e2经过R 转换得到向量r1和r2

12.4 几何变换：缩放 → 开合
给定Σ 具体形式如下：

2
1,2
2
1,2
cos
cos
a
a b
a b
b





= 






Σ

(20)
其中，a 和b 都是正数。
先把Σ 写成：

1,2
1,2
1
cos
cos
1
a
a
b
b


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
S
S
P
Σ

(21)
将 (11) 代入 (21)，得到：

(
) (
)
T
T
1,2
1,2
1,2
1,2
1
0
1
cos
0
0
cos
sin
0
sin
0
0
a
a
b
b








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









S
S
R
R
Σ
RS
RS

(22)
上式相当于对Σ 直接进行Cholesky 分解的结果。

</details>



## Page 10


![Page 10](Book4_Ch12_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
将RS (S 先、R 后) 作用在在e1和e2上，得到x1和x2：

1,2
1
1
1,2
1,2
1,2
2
2
1,2
1,2
1
cos
0
1
1
0
sin
0
0
0
1
cos
cos
0
0
0
sin
sin
0
1
a
a
b
a
b
b










=
=
=















=
=
=












x
RSe
x
RSe

(23)
这相当于，对e1和e2先缩放 (S)，再开合 (R)。

ae1
x1
x2
bcosθ1,2
θ1,2
be2
bsinθ1,2
R
e1
e2
S
a

图 5. 先缩放再开合
计算 (23) 中，向量x1和x2夹角余弦值为：

1,2
1
2
1,2
1
2
cos
cos
cos
a b
a b





=
=
=

x
x
x
x

(24)
发现向量x1和x2夹角等同于向量r1和r2夹角。

举个例子
给定Σ 具体值为：

2
2
2.25
1.5
1.5
1.5 2 cos60
1.5
4
1.5 2 cos60
2






=
=










Σ

(25)
对Σ 进行Cholesky 分解得到：

(
) (
)
T
1.5
0
1.5
1
1
1.732
0
1.732



=
= 





Σ
Σ
Σ
R
R

(26)
图 6 所示为e1和e2经过RΣ转换得到向量x1和x2。


</details>



## Page 11


![Page 11](Book4_Ch12_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Σ
R
 2
 1
0
1
2
 2
 1
0
1
2
x1
x2
e1
e2
 2
 1
0
1
2
 2
 1
0
1
2
x1
x2
x1
x2

图 6. e1和e2经过RΣ转换得到向量x1和x2
按照 (22)，Σ 可以分解成：

(
)
T
T
1
0
1
0.5
1.5
0
1.5
0
0
2
0
2
0.5
3 2
0
3 2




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









S
S
R
R
Σ
RS
RS
(27)
图 7 所示为e1和e2分别经过S 和R 转换，得到向量x1和x2。
S
Scale
R
Hinge
 2
 1
0
1
2
 2
 1
0
1
2
x1
x2
e1
e2
 2
 1
0
1
2
 2
 1
0
1
2
x1
x2
x1
x2

 2
 1
0
1
2
 2
 1
0
1
2
x1
x2
ae1
be2


</details>



## Page 12


![Page 12](Book4_Ch12_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
图 7. e1和e2分别经过S 和R 转换

对 (25) 中Σ 进行LDL 分解：

T
2.25
1.5
1
0
2.25
0
1
2 3
1.5
4
2 3
1
0
3
0
1






=
=












L
D
L
Σ

(28)
将对角矩阵D 写成BB，

(
)
T
T
T
T
1.5
0
1.5
0
2.25
1.5
1
0
1
2 3
1.5
4
2 3
1
0
1
0
3
0
3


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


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


L
B
B
L
Σ
BL
BL
(29)
上式中的L 对应的几何变换为剪切，B 对应缩放。也就是说，先剪切 (LT) 再缩放 (B)，我们
也可以获得图 6 右图。请大家自行绘制分步几何变换图像。
本系列丛书一般用Σ 来代表协方差矩阵。本节之所以用矩阵Σ，这是因为大家很快会发现
Cholesky 分解和协方差矩阵之间的紧密联系。而本章前文中提到的矩阵P，就是本书之后要讲的
相关性系数矩阵。类比的话，矩阵P 中的余弦值就是相关性系数。
请大家特别关注《统计至简》第13、14、15 这三章。
12.5 推广到三维空间
本节利用立体几何视角探讨Cholesky 分解。
给定如下3 × 3 矩阵P，

1,2
1,3
1,2
2,3
1,3
2,3
1
cos
cos
cos
1
cos
cos
cos
1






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
P

(30)
其中，θ1,2、θ1,3、θ2,3三个角度均大于等于0°。
对P 进行Cholesky 分解：

T
=
P
R R
(31)
其中，

</details>



## Page 13


![Page 13](Book4_Ch12_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
1,2
1,3
2,3
1,3
1,2
2
1,2
2
1,2
2
2,3
1,3
1,2
2
1,3
2
1,2
1
cos
cos
cos
cos
cos
0
cos
cos
cos
cos
cos
0
0
1 cos
1 cos
1
1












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
−


=






−


−
−
−




−
−
R

(32)
相当于：

(
)
1,3
1,2
2,3
1,3
1,2
2
1
2
1,2
2
2
1,2
2
2,3
1,3
1,2
2
1,3
2
1,2
cos
cos
1
cos
cos
cos
0 ,
cos
,
cos
0
0
cos
cos
cos
1 cos
1 cos
1
1
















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
−



=
=
=















−


−
−
−




−
−
r
r
r

(33)
将 R = [r1, r2, r3] 代入 (31) 得到：



T
T
T
T
1,2
1,3
1
1
1
1
2
1
3
1
1
1
2
1
3
T
T
T
T
1,2
2,3
2
1
2
3
2
1
2
2
2
3
2
1
2
2
2
3
T
T
T
T
1,3
2,3
3
3
1
3
2
3
3
3
1
3
2
3
3
1
cos
cos
cos
1
cos
cos
cos
1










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




=
=
=
=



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











r
r r
r r
r r
r r
r r
r r
P
r
r
r
r
r r
r r
r r
r
r
r
r
r
r
r
r r
r r
r r
r r
r r
r r
 (34)
观察 (34) 对角线，可以容易判断r1、r2、r3均为单位向量，但是 [r1, r2, r3] 为非正交基。
而P 中非对角线元素cosθi,j就是ri和rj向量夹角的余弦值。下面验证一下。
计算向量r1和r2夹角的余弦值：

1
2
1,2
1
2
cos

=
r r
r
r

(35)
r1和r3夹角的余弦值为：

1
3
1,3
1
3
cos

=
r r
r
r

(36)
r2和r3夹角的余弦值为：

2
3
2,3
2
3
cos

=
r r
r
r

(37)

几何视角
如图 8 所示，利用R，我们完成了标准正交基 [e1, e2, e3] 向非正交基 [r1, r2, r3] 的转换。

</details>



## Page 14


![Page 14](Book4_Ch12_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
换个角度，(30) 中矩阵P 指定了目标向量两两“相对夹角”余弦值cosθ1,2、cosθ1,3、cosθ2,3。即
r1和r2的相对夹角余弦值为cosθ1,2，r1和r3的相对夹角余弦值为cosθ1,3，r2和r3的相对夹角余弦
值为cosθ2,3。我们想要找到空间中满足这个条件的三个单位向量。
对P 进行Cholesky 分解得到矩阵R，它的列向量r1、r2、r3就是我们想要找的三个向量的空
间坐标点。特别地，r1和e1相同。好就好比，在构造 [r1, r2, r3] 这个非正交基时，r1锚定在e1。
再次强调一下，cosθ1,2、cosθ1,3、cosθ2,3确定的角度是向量之间的“相对夹角”。而 [r1, r2, r3]
两两列向量确定的角度则是参考标准正交基的“绝对夹角”，这是因为r1 = e1。

θ1,2
θ1,3
θ2,3
R
e1
e2
e3
r1 = e1
r2
r3

图 8. 三维系转化成满足指定两两夹角的坐标系

两个例子
图 9 给出两个例子，在给定cosθ1,2、cosθ1,3、cosθ2,3三个角度条件下，我们可以利用Cholesky
分解矩阵P 计算得到满足夹角条件的三个单位向量r1、r2、r3。

(a) θ1,2 = 60°, θ1,3 = 90°, θ2,3 = 120°
(b) θ1,2 = 135°, θ1,3 = 60°, θ2,3 = 120°

图 9. 给定三个夹角，确定向量三维空间位置

前提条件

</details>



## Page 15


![Page 15](Book4_Ch12_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
在图 8 中，任意两个夹角之和必须大于等于第三个夹角，且任意角度不能为0°，也就是必须
满足如下三个不等式：

1,2
1,3
2,3
1,2
2,3
1,3
1,3
2,3
1,2
0
0
0









+


+


+



(38)
另外，三个角度夹角必须小于等于360°：

1,2
1,3
2,3
360



+
+


(39)
试想一个有趣的现象，在图 8 中，如果θ1,2 = θ1,3 + θ2,3，这意味着r1、r2、r3三个向量在一个
平面上，r1、r2、r3线性相关。这种情况，矩阵R 不满秩，也就是说P 也不满秩，因此P 不可以
Cholesky 分解。
而三个夹角之和等于360°时，即θ1,2 + θ1,3 + θ2,3 = 360°，r1、r2、r3三个向量也在一个平面
上，P 也不可以Cholesky 分解。
最后，如果θ1,2、θ1,3、θ2,3任一角度为0°，这意味着存在两个向量共线，这种情况P 也不可以
Cholesky 分解。
也就是为了保证 (30) 中P 可以Cholesky 分解，即正定，需要满足以下条件：

1,2
1,3
2,3
1,2
1,3
2,3
1,2
2,3
1,3
1,3
2,3
1,2
1,2
1,3
2,3
0 ,
0 ,
0
,
,
360


















+

+

+

+
+



(40)

夹角相同
再看一组特殊情况，(30) 中P 两两夹角相同，即，

1,2
1,3
2,3




=
=
=

(41)
此时，P 可以写成：

1
cos
cos
cos
1
cos
cos
cos
1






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
P

(42)
打个比方，这个例子像是一把雨伞的开合。假设雨伞只有三个伞骨，雨伞开合时，伞骨之间
的两两夹角相等。
雨伞合起来时，三个伞骨并拢，相当于三个向量之间夹角为0°，即共线。三个向量必然线性
相关。
如果雨伞最大开度可以让伞面为平面，这时三个伞骨之间夹角为120°，三个向量在一个平面
上，也线性相关。

</details>



## Page 16


![Page 16](Book4_Ch12_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
有了这两个极限情况，我们知道向量之间夹角θ 取值范围为 [0°, 120°]，而cosθ 的取值范围为
[−0.5, 1] (cos(120°) = −0.5, cos(0°) = 1)。这也就是说，这种情况下，P 的两个极端取值为：

1
0.5
0.5
1 1 1
0.5
1
0.5 ,
1 1 1
0.5
0.5
1
1 1 1
−
−








= −
−
=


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
P
P

(43)
上式中两个P 都不能进行Cholesky 分解，因为P 都不满秩。
图 10 给出四个不同开合角度。图 10 (d) 对应的 (43) 第一个矩阵P，θ1,2、θ1,3、θ2,3三个角度都是
120°，因此r1、r2、r3在一个平面上，线性相关。
从统计角度来看，P 代表相关性系数矩阵。如果其中任意两个随机变量的相关性系数相等，
满足 (42) 相关性系数的取值范围为 [−0.5, 1]。
至此，我们利用空间几何视角，探讨了Cholesky 分解以及满足Cholesky 分解条件。

r1
r2
r3
(a) θ1,2 = 30°, θ1,3 = 30°, θ2,3 = 30°
r1
r2
r3
(b) θ1,2 = 60°, θ1,3 = 60°, θ2,3 = 60°
(c) θ1,2 = 90°, θ1,3 = 90°, θ2,3 = 90°
(d) θ1,2 = 120°, θ1,3 = 120°, θ2,3 = 120°
r1
r1
r2
r2
r3
r3

图 10. 相等角度条件下，确定向量三维空间位置


</details>



## Page 17


![Page 17](Book4_Ch12_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
Bk4_Ch12_02.py 绘制图 9 和图 10。请读者自行设定夹角条件，看看哪些角度组合能够进行
Cholesky 分解，哪些不能。

12.6 从格拉姆矩阵到相似度矩阵
有了本章前文内容铺垫，下面我们回头来看一下格拉姆矩阵。

xi
T
xj
XTX
D × D
X
XT
xi
Txj = <xi, xj>
n × D
D × n

图 11. 格拉姆矩阵

如图 11 所示，数据矩阵X 的格拉姆矩阵G 可以写成标量积形式：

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

(44)

确定列向量坐标
对G 进行Cholesky 分解得到：

T
=
G
G
G
R
R
(45)
将RG写成一排列向量：

,1
,2
,D


= 

G
G
G
G
R
r
r
r

(46)
将 (46) 代入 (45) 得到：

</details>



## Page 18


![Page 18](Book4_Ch12_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

T
,1
,1
,1
,2
,1
,
,1
T
,2
,1
,2
,2
,1
,
,2
,1
,2
,
T
,
,
,1
,
,2
,
,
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


=
= 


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







G
G
G
G
G
G
G
G
G
G
G
G
G
G
G
G
G
G
G
G
G
G
G
G
r
r
r
r
r
r
r
r
r
r
r
r
r
r
G
r
r
r
r
r
r
r
r
r
r

(47)
(44) 等价于 (47)，向量模和向量夹角之间完全等价。这“相当于”在
D 中找到了X 每个列向量
的具体坐标！
以鸢尾花数据矩阵X 为例，X 可以写成四个列向量左右排列，即 X = [x1, x2, x3, x4]。这些列向
量都有150 个元素，显然不能直接在
4 空间中展示。
图 12 所示为计算X 的Gram 矩阵G 过程热图。如前文所述，矩阵G 中包含了 [x1, x2, x3, x4] 各
个列向量的模，以及它们之间两两夹角余弦值。
一个向量就两个元素——大小和方向，G 这相当于集成了 [x1, x2, x3, x4] 每个向量关键信息。
XT
X
@
=
G
x1
x2
x3
x4
x1
T
x2
T
x3
T
x4
T

图 12. 鸢尾花数据矩阵X 格拉姆矩阵，图片来自本书第10 章

如图 13 所示，对Gram 矩阵G 进行Cholesky 分解得到上三角矩阵RG，RG的列向量长度为4，
它们在在
4 空间中，“等价于” [x1, x2, x3, x4]。
G
RG
T
@
=
RG
rG,1
rG,2
rG,3 rG,4

图 13. 对格拉姆矩阵G 进行Cholesky 分解


</details>



## Page 19


![Page 19](Book4_Ch12_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
向量夹角
以向量夹角余弦形式展开G 中向量积：

1
1
1,1
1
2
2,1
1
1,
2
1
1,2
2
2
2,2
2
2,
1
1,
2
2,
,
cos
cos
cos
cos
cos
cos
cos
cos
cos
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
D D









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

(48)
观察矩阵G，它包含了数据矩阵X 中列向量的两个重要信息——模 ||xi||、方向 (向量两两夹角
余弦值cosθi,j)。
定义缩放矩阵S，具体形式如下：

1
2
D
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
x
x
S
x

(49)
对G 左右分别乘上S 的逆，得到C：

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
1
1
2
1
2
2
2
1
2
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
D
D
D
D
−
−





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
=
= 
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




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
x
x
x
x
x
x
C
S GS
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

(50)
矩阵C 中元素就是向量两两夹角余弦值。

余弦相似度矩阵
矩阵C 有自己的名字——余弦相似度矩阵 (cosine similarity matrix)。这是因为C 的每个元素
实际上计算的是xi和xj向量的相对夹角θi,j余弦值cosθi,j，即，

2,1
1,
1,2
2,
1,
2,
1
cos
cos
cos
1
cos
cos
cos
1
D
D
D
D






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
C

(51)
相比格拉姆矩阵G，余弦相似度矩阵C 中只包含了X 列向量两两夹角cosθi,j这个单一信息。
对C 进行Cholesky 分解得到：

T
T
=
=
C
LL
R R
(52)

</details>



## Page 20


![Page 20](Book4_Ch12_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
将 R 写成 [r1, r1, …, rD]，C 可以写成：



T
T
T
T
2,1
1,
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
1,2
2,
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
1,
2,
1
2
1
cos
cos
cos
1
cos
cos
cos
1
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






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






r
r r
r r
r r
r
r r
r r
r r
C
R R
r
r
r
r
r
r
r
r
r
r
(53)
根据本章前文分析，我们知道r1, r1, …, rD都是单位向量。
图 14 所示为鸢尾花数据矩阵的格拉姆矩阵G，先转化成相似度矩阵C，再转化成角度矩阵。
角度越小说明特征越相似。
当然，我们也可以对鸢尾花数据先中心化，得到矩阵Xc。再Xc计算的格拉姆矩阵，然后再
计算其相似度矩阵，最后计算角度矩阵。请大家自行完成上述运算，并和图 14 结果比较。
G
C
1.00 0.98 0.95 0.90
0.98
0.95
0.90
1.00
1.00
1.00
0.87
0.87
0.81
0.81 0.98
0.98
Angles (degrees)
0°
12°
12°
18°
26°
26°
0°
0°
0°
10°
10°
36°
29°
36°
29°
18°

图 14. 格拉姆矩阵G 转化成相似度矩阵C，再转化成角度

本节介绍的内容在蒙特卡洛模拟 (Monte Carlo simulation) 中有重要应用。如图 15 所示，本章
介绍的Cholesky 分解结果可以用来产生满足指定相关性系数的随机数。
本系列丛书《概率统计》和《数据科学》两本会从理论、应用两个角度讲解蒙特卡洛模
拟。
x1
R
x2
z1
z2

图 15. 产生满足指定相关性矩阵要求的随机数

本章从几何视角讲解了Cholesky 分解。只有正定矩阵才可以进行Cholesky 分解，这一点可以
用来判断矩阵是否为正定。我们创造了“开合”这个词用来描述Cholesky 分解得到的上三角矩阵对
应的几何变换。

</details>



## Page 21


![Page 21](Book4_Ch12_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 12 Cholesky 分解  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
对Gram 矩阵进行Cholesky 分解可以帮我们确定原数据矩阵的列向量空间等价坐标。此外，
我们将在本系列丛书《概率统计》中有关协方差矩阵和蒙特卡罗模拟中再聊到Cholesky 分解。

图 16. 总结本章重要内容的四幅图

</details>
