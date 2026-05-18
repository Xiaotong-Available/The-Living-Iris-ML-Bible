# Book4_Ch07_向量空间__矩阵力量__从加减乘除到机器学习



## Page 1


![Page 1](Book4_Ch07_images/page1.png)


<details>
<summary>页面文字内容</summary>

Page 1  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
7
Vector Space

Mathematics is the language in which God has written the universe.

 (Galilei Galileo)  |
  |  1564 ~ 1642

◄
numpy.linalg.matrix_rank()


</details>



## Page 2


![Page 2](Book4_Ch07_images/page2.png)


<details>
<summary>页面文字内容</summary>

Page 2  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

向量空间
定义
8条公理
基底
非正交基
正交基
规范正交基
线性组合
张成
子空间
线性相关
线性无关
坐标
秩
行秩
列秩
满秩
基底转换
标准正交基
投影
向量空间


</details>



## Page 3


![Page 3](Book4_Ch07_images/page3.png)


<details>
<summary>页面文字内容</summary>

Page 3  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
7.1 向量空间：从直角坐标系说起

 (vector space)
 1
n  (n = 2, 3)

2
 (x1, x2)
x1e1 + x2e2
2

3
x1e1 + x2e2 + x3e3

e1
e2
e1
e2
e3
(a)
(b)

 1.

F
F
V
V
V
u
v
V
u + v
V
v
k
V
kv

V
V

1
 (commutativity of vector addition)
V
u
v


</details>



## Page 4


![Page 4](Book4_Ch07_images/page4.png)


<details>
<summary>页面文字内容</summary>

Page 4  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

+
=
+
u
v
v
u
(1)
2
 (associativity of vector addition)
V
u
v
w

(
)
(
)
+
+
=
+
+
u
v
w
u
v
w
(2)
3
 (addictive identity)
V
0
V
v

+
=
v
0
v
(3)
4
 (existence of additive inverse)
V
v
V
−v

(
)
+ −
=
v
v
0
(4)
5
 (distributivity of vector sums)
k
V
u
v

(
)
k
k
k
+
=
+
u
v
u
v
(5)
6
 (distributivity of scalar sum)
k
t
V
v

(
)
k
t
k
t
+
=
+
v
v
v
(6)
7
 (associativity of scalar multiplication)
k
t
V
v

(
)
( )
kt
k t
=
v
v
(7)
8
 (scalar multiplication identity)
V
v

1
=
v
v
(8)

v1
v2 … vD
V
v1
v2 … vD
 (linear
combination)

1 1
2
2
D
D



+
+
+
v
v
v
(9)
α1
α2 … αD
 2
 (9)


</details>



## Page 5


![Page 5](Book4_Ch07_images/page5.png)


<details>
<summary>页面文字内容</summary>

Page 5  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
v1
v2
...
vD 1
vD
x
αD
αD 1
αi
α2
α1

 2.

v1
v2 … vD
v1
v2 … vD
 (span)
 span(v1, v2 … vD)

V = [v1, v2, ... , vD]
α1
α2
...
αD

1
1
2
2
3
3
...
D
D




+
+
+
+
=
v
v
v
v
0
(10)
V
 (linear dependence
linearly dependent)
V
 (linear independence
linearly independent)

 3

v1
v2
v2
v1

 3.


</details>



## Page 6


![Page 6](Book4_Ch07_images/page6.png)


<details>
<summary>页面文字内容</summary>

Page 6  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
X
 (column rank)
X
 (row
rank)
X

X



1
2
n D
D
=
X
x
x
x

(11)
 V = {x1, x2, … , xD}
 S = {x1, x2, … , xr}
 S = {x1, x2, … , xr}
 F = {x1, x2, … , xD}
 (maximal linearly independent
subset)

r
 V = {x1, x2, … , xD}
V

X
 (rank)
rank(X)
rank(X)
min(D, n)
rank(X)
 min(D, n)
rank(X)
 D

 4
rank(X)
span(X)

X
D
rank(X) = D
X
x1, x2, … , xD

(a) rank(X) = 1
span(x1, x2, ..., xD)
(b) rank(X) = 2
span(x1, x2, ..., xD)
(c) rank(X) = 3
span(x1, x2, ..., xD)

 4. rank(X)
span(X)

1



10 1
10 4
1
1
2
3
4
1
1
1
2
3
4
1 ,
,
,   1
2
3
4
1
1
1
2
3
4


























(12)
numpy.linalg.matrix_rank()

AB
AB


</details>



## Page 7


![Page 7](Book4_Ch07_images/page7.png)


<details>
<summary>页面文字内容</summary>

Page 7  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

(
)
( )
( )
(
)
rank
min rank
,rank

AB
A
B

(13)
AD×D
rank(A) = D
A

X

(
)
(
)
(
)
(
)
rank
rank
rank
rank
T
T
T
=
=
=
X X
XX
X
X

(14)

V
 (basis vector)
V
v1
v2 ... vD
 (span)
V
V = span(v1, v2, ... , vD)

 [v1, v2, ... , vD]
V
 (vector basis
basis)
V
 [v1, v2, ... , vD]

{e1, e2}
2
2
x1e1 + x2e2
 (x1, x2)
 [e1, e2]

{e1, e2}
 [e1, e2]
 [e1, e2]
“
e1
e2”
 {e1, e2}
 [e1, e2]
E

 (dimension)
dim()

0
span(0)
0

 1 (a)
2  = span(e1, e2)
2
dim(
2 ) = 2
 [e1, e2]
2

 1 (b)
3  = span(e1, e2, e3)
3
dim(
3 ) = 3
[e1, e2, e3]
3

 5
6
1
0
0


</details>



## Page 8


![Page 8](Book4_Ch07_images/page8.png)


<details>
<summary>页面文字内容</summary>

Page 8  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
span(e1)
span(e2)
span(e3)
span(e1 + e2)
span(e1 + e3)
span(e2 + e3)
0
0
0
0
0
0

 5.
1

 6
2
 6

span(e1) ⊂ span(e1, e2)
span(e2) ⊂ span(e1, e2)

span(e1, e2)
span(e1 + e2, e2 + e3)
span(e1, e3)
span(e2, e3)
span(e1 + e3, e2 + e3)
span(e1 + e2, e1 + e3)
0
0
0
0
0
0

 6.
2


</details>



## Page 9


![Page 9](Book4_Ch07_images/page9.png)


<details>
<summary>页面文字内容</summary>

Page 9  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
 7
2

span(e1, e2, e1 + e2)
span(e2, e3, e2 + e3)
span(e1, e3, e1 + e3)
0
0
0

 7.
2

 8
3
span(e1, e2, e3)
span(e1, e2, e2 + e3)
span(e1, e2, e1 + e3)
span(e2, e3, e1 + e2)
span(e2, e3, e1 + e3)
span(e1, e3, e1 + e2)
0
0
0
0
0
0

 8.
3


</details>



## Page 10


![Page 10](Book4_Ch07_images/page10.png)


<details>
<summary>页面文字内容</summary>

Page 10  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

 5
 6
 7
 8
 9
 9
span(e2)
span(e1, e3)
span(e2, e3)
0
0
0
t
span(e2) + t
t
span(e1, e3) + t
span(e2, e3) + t
t
 9.

[e1, e2]
2
 10

[e1, e2]
[v1, v2]
[w1, w2]
2

2  = span(e1, e2) = span(v1, v2) = span(w1,
w2)

 10
2
x
 [e1, e2]
[v1, v2]
[w1, w2]

v1
v2
w1
w2
e1
e2
x (x1, x2)
(a)
(b)
(c)
x
x

 10.
x


</details>



## Page 11


![Page 11](Book4_Ch07_images/page11.png)


<details>
<summary>页面文字内容</summary>

Page 11  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

 10
[e1, e2]
[v1, v2]
[w1, w2]
 || e1
|| = || e2 || = || v1 || = || v2 || = || w1 || = || w2 || = 1

e1
e2
v1
v2
w1
w2
 (orthogonal basis)

1
 (orthonormal basis)
 10
 [e1, e2]
[v1, v2]
[w1, w2]

2
 [e1, e2]
 [v1, v2]
 [w1, w2]

[e1, e2]
2
 (standard orthonormal basis)

(standard basis)
 [e1, e2]
2
[e1, e2]

[e1, e2, e3]
3
[e1, e2, …, eD]
D

2
 (non-orthogonal basis)

 11
2
2  = span(a1, a2) = span(b1, b2)

a2
a1
b2
b1

 11.

 12


</details>



## Page 12


![Page 12](Book4_Ch07_images/page12.png)


<details>
<summary>页面文字内容</summary>

Page 12  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

Orthogonal
Non-orthogonal
Basis
Orthonormal
Standard

 12.

 (change of basis)

 13
a
e1
e2

1
2
2
2
2
2

=
=
+


a
e
e
(15)
(2, 2)
a
 [e1, e2]

e1
e2
a


</details>



## Page 13


![Page 13](Book4_Ch07_images/page13.png)


<details>
<summary>页面文字内容</summary>

Page 13  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
 13.
a

 14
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
(a)
(b)
(c)
(d)
(e)
(f)
(g)
(h)
(i)
v1
v2
w1
w2

 14.
a

 13
x



1
1
2
2
x
x


=
=




x
x
e
e
Ex
(16)
(x1, x2)
x
 [e1, e2]


</details>



## Page 14


![Page 14](Book4_Ch07_images/page14.png)


<details>
<summary>页面文字内容</summary>

Page 14  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
 [v1, v2]
x
 (z1, z2)
x
v1
v2



1
1 1
2
2
1
2
2
z
z
z
z


=
+
=




x
v
v
v
v

(17)



1
1
2
2
,
z
z


=
= 



V
v
v
z

(18)
(17)

=
x
Vz
(19)
z = [z1, z2]T

1
−
=
z
V
x
(20)
2 × 2
V
V

 14 (a)
V



1
2
2
0
0
2


=
= 



V
v
v

(21)
a
 14 (a) [v1, v2]

1
1
2
0
2
1
0
2
2
1
−
−




=
=
=








z
V
x

(22)
 14 (d)
W = [w1, w2]



1
2
1
1
1
1
−


=
= 



W
w
w

(23)
x
 [w1, w2]

=
x
Wy
(24)
y
x
 [w1, w2]

W
x
 14 (d) [w1, w2]

1
1
1
1
2
2
1
1
2
0
−
−
−




=
=
=








y
W
x

(25)
 (19)
 (24)

=
Vz
Wy
(26)
z
y


</details>



## Page 15


![Page 15](Book4_Ch07_images/page15.png)


<details>
<summary>页面文字内容</summary>

Page 15  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
−
=
y
W Vz
(27)

1
1
1
2
0
1
0.5
0.5
2
0
1
2
1
1
0
2
1
0.5
0.5
0
2
1
0
−
−








=
=








−








z
y

(28)

Streamlit
 14
A
A
e1
e2
Ae1 = a1
Ae2 = a2
e1
e2
a1
a2
Streamlit_Bk4_Ch7_01.py

 15
y
10
10
5
w1
A
 3
1
w2
B
 1
2
w1
w2
A-B
H = span(w1, w2)
 [w1, w2]
H
 [w1, w2]

 15
y
H
a

Combo B, w2
Combo A, w1
y
ε
a
10 ×
10 ×
5 ×
B
A
10 ×
10 ×
5 ×

 15.
A-B
5

H
a
w1
w2


</details>



## Page 16


![Page 16](Book4_Ch07_images/page16.png)


<details>
<summary>页面文字内容</summary>

Page 16  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
1
2
2


=
+
a
w
w
(29)
(α1, α2)
a
 [w1, w2]
a
w1
w2

y
H
w1
w2
y
w1
w2

y
w1
w2
y − a
y − a
H
 (ordinary least square, OLS)

7.2 给向量空间涂颜色：RGB 色卡
“
”

 16
 (RGB color mode)
 (Red)
 (Green)
 (Blue)

RGB

Blue [0, 0, 1]T
Green [0, 1, 0]T
Cyan [0, 1, 1]T
Red [1, 0, 0]T
Yellow [1, 1, 0]T
Magenta [1, 0, 1]T
White
[1, 1, 1]T

 16.

 17
 [e1, e2, e3]

1 1
2
2
3 3



+
+
e
e
e
(30)
α1
α2
α3
 [0, 1]


</details>



## Page 17


![Page 17](Book4_Ch07_images/page17.png)


<details>
<summary>页面文字内容</summary>

Page 17  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
e1
e2
e3

1
2
3
1
0
0
0 ,
1 ,
0
0
0
1






=
=
=









e
e
e

(31)
RGB
8
0 ~ 255
RGB
16
#DEEAF6

z, blue
x, red
y, green
e1
e2
e3

 17.

e1
e2
e3
0

1
2
1
3
2
3
1
0
1
0
0
0
0
1
0,
0
0
0,
1
0
0
0
0
0
1
0
1







=

=

=

=

=

=









e e
e e
e
e

(32)
e1
e2
e3

1
2
3
2
2
2
1,
1,
1
=
=
=
e
e
e

(33)
V
[e1, e2, e3]
V

RGB
α1
α2
α3
0

e1 ([1, 0, 0]T red)
e2 ([0, 1, 0]T green)
e3 ([0, 0, 1]T blue)


</details>



## Page 18


![Page 18](Book4_Ch07_images/page18.png)


<details>
<summary>页面文字内容</summary>

Page 18  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
7.3 张成空间：线性组合红、绿、蓝三原色
RGB

e1
e2
e3
α1
 [0, 1]
α1
e1
a

1 1

=
a
e
(34)
RGB
(34)

 18
α1
e1
e1
span(e1)
1
span(e1)
RGB
V

α2
e2
α3
e3
 18
1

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
0
0.2
0.4
0.6
0.8
1
1
1
0
0


= 


e
2
0
1
0


= 


e
3
0
0
1


= 


e

 18.

 19
e1
e2
span(e1, e2)
 19

1 1
2
2


=
+
a
e
e
(35)
span(e1, e2)
2
 [e1, e2]
2

 19
span(e1, e2)
e1 + e2
e1 + e2
span(e1, e2)
span(e1, e2)
RGB
V

e1
e2
e1 + e2
 19
span(e1, e2) = span(e1, e2, e1 + e2)

 {e1, e2, e1 + e2}
e2
 [e1, e1 + e2]
[e1, e1 + e2]
 19
 19
 (e1)
 (e1 + e2)


</details>



## Page 19


![Page 19](Book4_Ch07_images/page19.png)


<details>
<summary>页面文字内容</summary>

Page 19  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
 20
e1
e3
span(e1, e3)
[e1, e3]
span(e1, e3)
e1 + e3

 21
e2
e3
span(e2, e3)
[e2, e3]
span(e2, e3)
e2 + e3

1
1
0
0


= 


e
2
0
1
0


= 


e
1
2
1
1
0


+
= 


e
e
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

 19.
e1
e2

3
0
0
1


= 


e
1
1
0
0


= 


e
1
3
1
0
1


+
= 


e
e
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


</details>



## Page 20


![Page 20](Book4_Ch07_images/page20.png)


<details>
<summary>页面文字内容</summary>

Page 20  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
 20.
e1
e3

3
0
0
1


= 


e
2
0
1
0


= 


e
2
3
0
1
1


+
= 


e
e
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

 21.
e2
e3

e1 ([1, 0, 0]T red)
e2 ([0, 1, 0]T green)
e3 ([0, 0, 1]T blue)
span(e1, e2,
e3)
 22
span(e1, e2, e3)
3
 [e1, e2, e3]
 [e1, e2, e3]

 22

e1
e2
e3

(
)
1
2
3

+
+
e
e
e

(36)
 22
 (0, 0, 0)
 (1, 1, 1)

 23

(
)
(
)
1
2
3
1
2
3
1
0
1
1 ,   0
0
1
0





+
+
=

+
+
=






e
e
e
e
e
e

(37)

</details>



## Page 21


![Page 21](Book4_Ch07_images/page21.png)


<details>
<summary>页面文字内容</summary>

Page 21  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
0
0
0.2
0
0.2
0.2
0.4
0.4
0.4
0.6
0.6
0.6
0.8
0.8
0.8
1
1
1
1
1
0
0


= 


e
2
0
1
0


= 


e
3
0
0
1


= 


e
1
2
3
1
1
1


+
+
= 


e
e
e
2
3
0
1
1


+
= 


e
e
1
3
1
0
1


+
= 


e
e
1
2
1
1
0


+
= 


e
e

 22.

0
0.2
0.4
0.6
0.8
1
+
+
1
2
3
1
1
1


+
+
= 


e
e
e

 23.

Streamlit
Plotly
 22
Streamlit_Bk4_Ch7_02.py

7.4 线性无关：红色和绿色，调不出青色


</details>



## Page 22


![Page 22](Book4_Ch07_images/page22.png)


<details>
<summary>页面文字内容</summary>

Page 22  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
 24
e1 (
)
e2 (
)
H1 = span(e1, e2)
H1
e1
e2
e1
e2

1
1
2
2
ˆ


=
+
a
e
e
(38)
e3
H1
e3
H1
 (orthogonal complement)
9

 24
a
a
H1
a
e1
e2
a
e1
e2

a
H1
a − â
H1
a
a − â
a
â

e1
e2
e3
a
â = α1e1 + α2e2
a   â
H1

 24.
e1
e2
H1
a
H1

 25
e1
e3
H2
b
H2
b̂
 26
e2
e3
H3
c
H3


</details>



## Page 23


![Page 23](Book4_Ch07_images/page23.png)


<details>
<summary>页面文字内容</summary>

Page 23  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
e1
e2
e3
b
b̂  = α1e1 + α3e3
b   b̂
H2

 25.
e1
e3
H2
e1
e2
e3
c
ĉ = α2e2 + α3e3
c   ĉ
H3

 26.
e2
e3
H3

</details>



## Page 24


![Page 24](Book4_Ch07_images/page24.png)


<details>
<summary>页面文字内容</summary>

Page 24  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

7.5 非正交基底：青色、品红、黄色
e1 ([1, 0, 0]T red)
e2 ([0, 1, 0]T green)
e3 ([0, 0, 1]T blue)
v1 ([0, 1, 1]T cyan)
v2 ([1, 0, 1]T magenta)
v3 ([1, 1, 0]T yellow)

1
2
3
2
1
3
3
1
2
0
0
0
1
0
1
1
0
1
1
0
1 ,
0
0
0 ,
0
1
1
0
1
1
0
1
1
0
0
0


















=
+
=
+
=
=
+
=
+
=
=
+
=
+
=



























v
e
e
v
e
e
v
e
e

(39)
 27
v1
e2
e3
v2
e1
e3
v3
e1
e2

v1
v2
v3
 [v1, v2, v3]

 (CMYK color model)
 [v1, v2, v3]
CMYK
 (cyan)
 (magenta)
 (yellow)
 (black)

e1
e2
e3
v2 = e1 + e3
v1 = e2 + e3
v3 = e1 + e2

 27.

v1
v2
v3
v1
v2
v3
60°


</details>



## Page 25


![Page 25](Book4_Ch07_images/page25.png)


<details>
<summary>页面文字内容</summary>

Page 25  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

1
2
1
3
2
3
1
2
,
1
2
1
3
,
1
3
2
3
,
2
3
1
1
cos
2
2
2
1
1
cos
2
2
2
1
1
cos
2
2
2




=
=
=


=
=
=


=
=
=

v v
v v
v v
v
v
v
v
v
v
v
v
v
v
v
v

(40)
[v1, v2, v3]

 28
v1
v2
v3
span(v1)
span(v2)
span(v3)
1

 28
span(v1)
span(v2)
span(v3)

0
0.2
0.4
0.6
0.8
1
=
+
0
0.2
0.4
0.6
0.8
1
=
+
0
0.2
0.4
0.6
0.8
1
=
+
2
1
3
1
0
1


=
+
= 


v
e
e
1
2
3
0
1
1


=
+
= 


v
e
e
3
1
2
1
1
0


=
+
= 


v
e
e

 28.

 29 ~
 31
v1
v2
v3
span(v1, v2)
span(v1, v3)
span(v2,
v2)
2


</details>



## Page 26


![Page 26](Book4_Ch07_images/page26.png)


<details>
<summary>页面文字内容</summary>

Page 26  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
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
0
0.2
0.4
0.6
0.8
1
v2
v1
v3

 29.
v1
v2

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
0
0.2
0.4
0.6
0.8
1
v2
v1
v3

 30.
v1
v3


</details>



## Page 27


![Page 27](Book4_Ch07_images/page27.png)


<details>
<summary>页面文字内容</summary>

Page 27  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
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
0
0.2
0.4
0.6
0.8
1
v2
v1
v3

 31.
v2
v3

7.6 基底转换：从红、绿、蓝，到青色、品红、黄色
RGB
[e1, e2, e3]
CMYK
[v1, v2, v3]
 (change of basis)
RGB
CMYK

A
 [e1, e2, e3]
 [v1, v2, v3]




1
2
3
1
2
3
=
v
v
v
e
e
e
A
(41)
A
 (transition matrix)

 (41)

0
1
1
1
0
0
1
0
1
0
1
0
1
1
0
0
0
1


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






A
(42)
A


</details>



## Page 28


![Page 28](Book4_Ch07_images/page28.png)


<details>
<summary>页面文字内容</summary>

Page 28  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com

0
1
1
1
0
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

(43)
 [v1, v2, v3]
 [e1, e2, e3]
A−1





1
1
2
3
1
2
3
−=
v
v
v
A
e
e
e

(44)
A−1

1
0.5
0.5
0.5
0.5
0.5
0.5
0.5
0.5
0.5
−
−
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


A

(45)
 32
 [e1, e2, e3]
 [v1, v2, v3]

RGB
CMYK

e1
e2
e3
v2
v1
v3
A
A 1

 32.
 [e1, e2, e3]
 [v1, v2, v3]

 [v1, v2, v3]

1
2
3
0
1
1
1

   1
0
1
0
1
1
0
0
x
x
x








=

=












Ax
b

(46)



1
1
2
3
2
1 1
2
2
3
3
3
x
x
x
x
x
x



=
+
+
=






v
v
v
v
v
v
b
(47)

</details>



## Page 29


![Page 29](Book4_Ch07_images/page29.png)


<details>
<summary>页面文字内容</summary>

Page 29  |  Chapter 7 向量空间  |  Book 4《矩阵力量》  |  鸢尾花书：从加减乘除到机器学习
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。
版权归清华大学出版社所有，请勿商用，引用请注明出处。
代码及PDF 文件下载：https://github.com/Visualize-ML
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com
 [v1, v2, v3]

RGB

 33.


</details>
