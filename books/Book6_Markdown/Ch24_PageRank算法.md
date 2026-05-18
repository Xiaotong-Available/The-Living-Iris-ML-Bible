# Chapter 24: PageRank算法



--- Page 1 ---

Page 1  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  24 PageRank Algorithm  
PageRank 算法  
用网络图中页面 之间链接关系，以衡量其重要性和排名  
 
 
远离那些试图贬低你的雄心壮志的人。小人物总是这样做，但真正伟大的人会让你相信你也可以变得伟
大。 
Keep away from those who try to belittle your ambitions. Small people always do that, but the really great 
make you believe that you too can become great.  
——  马克·吐温  (Mark Twain )  |  美国作家   |  1835 ~ 1910  
 
 
◄ networkx.adjacency_matrix()  计算邻接矩阵  
◄ networkx.circular_layout() 节点圆周布局  
◄ networkx.DiGraph() 创建有向图的类，用于表示节点和有向边的关系以进行图论分析  
◄ networkx.draw_networkx() 用于绘制图的节点和边，可根据指定的布局将图可视化呈现在平面上  
◄ networkx.to_numpy_matrix() 用于将图表示转换为  NumPy 矩阵，方便在数值计算和线性代数操作中使用  
◄ numpy.linalg.eig()  特征值分解  
◄ numpy.linalg.norm() 计算范数 
◄ numpy.ones() 按指定形状生成全 1矩阵 

--- Page 2 ---

Page 2  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
 
 
幂迭代两个假设转移矩阵邻接矩阵有向图基础
线性方程组PageRank 算法
修正幂迭代
 
 

--- Page 3 ---

Page 3  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  24.1 PageRank 算法  
互联网、社交网络都可以看做是图。  
PageRank 算法，即网页排名， 是由谷歌公司创始人 拉里·佩奇  (Larry Page ) 和谢尔盖·布林  (Sergey 
Brin) 于1996年提出的，是一种用于评估网页重要性的算法。  
PageRank 算法最初是为了优化搜索引擎结果而设计的。通过分析网页之间的链接结构， 搜索引擎 可
以更好地确定哪些网页更重要，从而为用户提供更相关和有质量的搜索结果。  
简单来说， PageRank 算法通过分析网页之间的链接关系，为每个网页赋予一个权重值，从而确定搜
索结果的排名顺序。 我们可以把 PageRank算法看做是在有向图。  
以图 1为例， 6个网页之间存在相互链接关系。 网页被越多的其他网页链接，就越重要。一个网页的
重要性可以通过其被其他网页链接的数量来衡量。 比如，有 5个网页都有指向网页 e的链接，显然网页
e很重要。 
根据这个思路，由于网页数量有限，我们已经可以给这些网页做个排名。但是 ，全球互联网的网页
数量已经以 10亿计，显然我们 需要量化手段来帮助排名。  
Page a Page b Page c Page d Page e Page f
bc
d
ef
ab
b
ee
cee
da
d
 
图 1. 6个网页之间的 链接关系  
 
有向图 
图 1这种关系显然可以用有向图来表示，具体如 图 2所示。这幅有向图有 6个节点，节点之间存在 16
条有向边。  
 

--- Page 4 ---

Page 4  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
b
ac
d
e f 
图 2. 6个网页之间的有向图  
 
邻接矩阵 
图 2这幅有向图的邻接矩阵为  
 
0 1 1 1 1 1
0 0 0 1 1 0
1 0 0 1 1 0
0 1 0 0 1 0
1 0 0 0 0 0
0 1 1 0 1 0



=



A  (1) 
图 3所示为邻接矩阵热图。  
 
 
图 3. 有向图对应邻接矩阵的热图  
 

--- Page 5 ---

Page 5  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  代码 1创建图 2，并计算有向图对应的邻接矩阵，下面聊聊其中关键语句。  
a
用networkx.DiGraph() 创建有向图对象。  
b
用add_nodes_from() 在有向图对象中增加节点。  
c
用add_edges_from () 在有向图对象中增加几组有向边 ，节点有先后顺序 。 
d
用networkx.circular_layout() 创建节点 在平面上 的圆形布局。  
e
创建节点颜色的列表，用在 networkx.draw_networkx() 的参数node_color 。 
f
用于生成有向图的邻接矩阵，并通过调用 .todense() 将这个邻接矩阵转换为一个密集矩阵形
式。 
 
import matplotlib .pyplot as plt
import networkx as nx
import numpy as np
import seaborn as sns
directed_G = nx.DiGraph()
# 创建有向图的实例
directed_G .add_nodes_from (['a', 'b', 'c', 'd', 'e', 'f'])
# 添加多个顶点
# 添加几组有向边
directed_G .add_edges_from ([('a','b'),('a','c'),('a','d'),
                           ('a','e'),('a','f')])
directed_G .add_edges_from ([('b','d'),('b','e')])
directed_G .add_edges_from ([('c','a'),('c','d'),('c','e')])
directed_G .add_edges_from ([('d','b'),('d','e')])
directed_G .add_edges_from ([('e','a')])
directed_G .add_edges_from ([('f','b'),('f','c'),('f','e')])
pos = nx.circular_layout (directed_G )
node_color = ['purple' , 'blue', 'green', 'orange' , 'red', 'pink']
# 可视化
plt.figure(figsize = (6,6))
nx.draw_networkx (directed_G , 
                 pos = pos,
                 node_color = node_color ,
                 node_size = 180)
plt.savefig('网页之间关系的有向图 .svg')
# 邻接矩阵
A = nx.adjacency_matrix (directed_G ).todense()
sns.heatmap(A, cmap = 'Blues', 
            annot = True, fmt = '.0f',
            xticklabels = list(directed_G .nodes), 
            yticklabels = list(directed_G .nodes),
            linecolor = 'k', square = True,
            linewidths = 0.2)
plt.savefig('邻接矩阵.svg')a
cb
d
e
f
 
代码 1. 创建网页关系的 有向图  |  
Bk6_Ch24_ 01.ipynb  
 

--- Page 6 ---

Page 6  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  转移矩阵 
把邻接矩阵转化为转移矩阵 T 
 
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0



=



T  (2) 
图 4所示为转移矩阵热图。 大家应该还记得本书前文讲过，邻接矩阵 A每行求和便得到 有向图节点
的出度；矩阵 A每行除以对应 出度结果再转置便得到上述转移矩阵 。图 5所示为从邻接矩阵到转移矩阵
的计算过程 。 
 
 
图 4. 有向图对应转移矩阵的热图  
 
Sum of each rowNormalizeTranspose
Sum = 1
Sum = 1A T
 
图 5. 从邻接矩阵到 转移矩阵的 计算过程  
 
矩阵乘法角度理解转移矩阵  

--- Page 7 ---

Page 7  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  下面聊聊 在PageRank算法的语境下几个不同角度理解 转移矩阵 T。 
首先来看转移矩阵 T的第 1列，这一列有 5个非零元素，值都是 1/5。如图 6所示，网页 a指向其他
5个网页。节点 a的出度为 5，取倒数得到 1/5，这样转移矩阵 T的第 1列元素之和为 1。 
换个角度来看，从网页 a出发有 1/5可能性到达其他 5个节点：  
 
0 0 1 3 0 1 0 1 0
1 5 0 0 1 2 0 1 3 0 1 5
1 5 0 0 0 0 1 3 0 1 5
1 5 1 2 1 3 0 0 0 0 1 5
1 5 1 2 1 3 1 2 0 1 3 0 1 5
1 5 0 0 0 0 0 0 1 5    
    
    
    
=     
    
    
    
          (3) 
也就是说，如果网页 a的影响力为 1，它将影响力均分为 5份，每份 1/5，分别给 b、c、d、e、f这
5个网页。  
 
b
ac
d
e f1/5
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0







1/5
1/5
1/5
1/5
 
图 6. 网页 a指向其他网页  
 
转移矩阵 T的第 2列有 2个非零元素，值都是 1/2，对应图 7。对于节点 b，它指向 2个网页  (d、
e)。从出度角度 来看，节点 b的出度为 2，取倒数结果为 1/2。 
从网页 b出发，到达其他网页的可能性为：  
 
0 0 1 3 0 1 0 0 0
1 5 0 0 1 2 0 1 3 1 0
1 5 0 0 0 0 1 3 0 0
1 5 1 2 1 3 0 0 0 0 1 2
1 5 1 2 1 3 1 2 0 1 3 0 1 2
1 5 0 0 0 0 0 0 0    
    
    
    
=     
    
    
    
          (4) 
如果网页 b的影响力为 1，它将影响力均分为 2份，每份 1/2，分别给 d、e这2个网页。  
 

--- Page 8 ---

Page 8  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
b
ac
d
e f1/21/3
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0








1/2 
图 7. 网页 b指向其他网页  
 
图 8对应如下矩阵乘法，  
 
0 0 1 3 0 1 0 0 1 3
1 5 0 0 1 2 0 1 3 0 0
1 5 0 0 0 0 1 3 1 0
1 5 1 2 1 3 0 0 0 0 1 3
1 5 1 2 1 3 1 2 0 1 3 0 1 3
1 5 0 0 0 0 0 0 0    
    
    
    
=     
    
    
    
          (5) 
如果网页 c的影响力为 1，它将影响力均分为 3份，每份 1/3，分别给 a、d、e这3个网页。  
 
b
ac
d
e f1/3
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0








1/31/3
 
图 8. 网页 c指向其他网页  
 
图 9对应如下矩阵乘法，  

--- Page 9 ---

Page 9  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com   
0 0 1 3 0 1 0 0 0
1 5 0 0 1 2 0 1 3 0 1 2
1 5 0 0 0 0 1 3 0 0
1 5 1 2 1 3 0 0 0 1 0
1 5 1 2 1 3 1 2 0 1 3 0 1 2
1 5 0 0 0 0 0 0 0    
    
    
    
=     
    
    
    
          (6) 
如果网页 d的影响力为 1，它将影响力均分为 2份，每份 1/2，分别给 b、e这2个网页。  
 
b
ac
d
e f1/21/2
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0








 
图 9. 网页 d指向其他网页  
 
图 10对应如下矩阵乘法，  
 
0 0 1 3 0 1 0 0 1
1 5 0 0 1 2 0 1 3 0 0
1 5 0 0 0 0 1 3 0 0
1 5 1 2 1 3 0 0 0 0 0
1 5 1 2 1 3 1 2 0 1 3 1 0
1 5 0 0 0 0 0 0 0    
    
    
    
=     
    
    
    
          (7) 
 

--- Page 10 ---

Page 10  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
b
ac
d
e f1
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0







 
图 10. 网页 e指向其他网页  
 
图 11对应如下矩阵乘法，  
 
0 0 1 3 0 1 0 0 0
1 5 0 0 1 2 0 1 3 0 1 3
1 5 0 0 0 0 1 3 0 1 3
1 5 1 2 1 3 0 0 0 0 0
1 5 1 2 1 3 1 2 0 1 3 0 1 3
1 5 0 0 0 0 0 1 0    
    
    
    
=     
    
    
    
          (8) 
请大家从矩阵乘法、出度、影响力传递角度自行 仔细分析 图 7 ~ 图 11。 
 
b
ac
d
e f 1/31/31/3
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0








 
图 11. 网页 f指向其他网页  
 
代码 2将邻接矩阵转化成转移矩阵 ，下面聊聊以下几句代码 。 
a
A.sum(axis=1) 计算 A 中每一行的元素和。参数  axis=1 表示沿着行的方向进行求和。在
图的邻接矩阵中，这等价于计算每个节点的出度，即从该节点出发的边的数量。  

--- Page 11 ---

Page 11  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  [:, np.newaxis]  将前面步骤得到的一维数组转换成二维数组的形式，具体来说，是增加了一
个新的轴，使得原本的一维数组变成了列向量。 np.newaxis 用于在指定位置增加一个轴，这里是将
一维数组变形为列向量，即把原本的形状  (n,) 转换为 (n, 1)，其中 n 是节点的数量。这样，
deg_out 就变成了一个列向量，其每一行的元素代表对应节点的出度。  
b
利用广播原则在行方向归一化邻接矩阵，结果的每一行元素之和为 1。这个结果也是一个转移矩
阵，只不过转置之后才能得到本书常用的转移矩阵形式，即
c 。 
 
deg_out = A.sum(axis=1)[:, np.newaxis]
# 节点出度
T_T = A /  deg_out
# 邻接矩阵的行归一化
T = T_T.T
# 转置获得转移矩阵
sns.heatmap(T, cmap = 'Blues', 
            annot = True, fmt = '.3f',
            xticklabels = list(directed_G .nodes), 
            yticklabels = list(directed_G .nodes),
            linecolor = 'k', square = True,
            linewidths = 0.2)
plt.savefig('转移矩阵.svg')a
b
c
 
代码 2. 计算转移矩阵   |  
Bk6_Ch24_01.ipynb  
 
24.2 线性方程组  
直觉告诉我们，一个被高排名网页指向的网页肯定也很重要。这便引出 PageRank 算法的两个基本
假设：  
► 数量假设：如果一个页面节点接收到的其他网页指向的入链数量越多，那么这个页面越重要。  
► 质量假设：质量高  (影响力大 ) 的页面会通过链接向其他页面传递更多的权重。 也就是说， 质量高的
页面指向 某个页面，则 该页面越重要。  
下面，我们需要做的就是想办法量化排名。  
通过前文 有关转移矩阵内容 的学习，大家应该知道，在一定条件下，如果 网页之间的影响力相互传
递存在稳态的话，各个节点的 稳态概率 就是 PageRank值。  
假设，最终计算得到网页 a、b、c、d、e、f的PageRank值分别为 ra、rb、rc、rd、re、rf，我们可以
构造如下向量 r， 

--- Page 12 ---

Page 12  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com   
a
b
c
d
e
fr
r
r
r
r
r



=



r  (9) 
稳态存在的话， Tr = r，即  
 
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0aa
bb
cc
dd
ee
ffrr
rr
rr
rr
rr
rr    
    
    
    
= = =     
    
    
    
         Tr r  (10) 
将上述矩阵乘法展开 得到如下线性方程组  
 
13
1 5 1 2 1 3
1 5 1 3
1 5 1 2 1 3
1 5 1 2 1 3 1 2 1 3
15c e a
a d f b
a f c
a b c d
a b c d f e
afr r r
r r r r
r r r
r r r r
r r r r r r
rr+= 
+ + =
 +=+ + =
+ + + + =
=   (11) 
显然，我们可以求解上述方程组 。 
但是我们并不急着求解结果，理解方程组每个等式的意义更重要。  
 
理解6个等式 
首先，让我们看  (11) 第1个等式  
 
13c e ar r r+=  (12) 
由于排名 ra相当于网页 a的“影响力”，而网页 a的影响力 来自于网页 c、e传递来的权重，分别为
1/3rc、re，具体如 图 12所示。特别地，网页 e把自己所有的影响力都传递给了 a。 
 

--- Page 13 ---

Page 13  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
b
ac
d
e f
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0aa
bb
cc
dd
ee
ffrr
rr
rr
rr
rr
rr    
    
    
    
=    
    
    
    
        1/3rc
re 
图 12. 网页 a接受其他网页传递来的权重  
下式是  (11) 的第 2个等式，  
 
1 5 1 2 1 3a d f br r r r+ + =  (13) 
这意味着，网页 b的影响力来自 3个网页  (a、d、f)。 
 
b
ac
d
e f
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0aa
bb
cc
dd
ee
ffrr
rr
rr
rr
rr
rr    
    
    
    
=    
    
    
    
        1/5ra1/2rd
1/3rf
 
图 13. 网页 b接受其他网页传递来的权重  
 
如图 14所示，网页 c的影响力来自 a、f： 
 
1 5 1 3a f cr r r+=  (14) 
 

--- Page 14 ---

Page 14  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
b
ac
d
e f
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0aa
bb
cc
dd
ee
ffrr
rr
rr
rr
rr
rr    
    
    
    
=    
    
    
    
        1/5ra
1/3rf 
图 14. 网页 c接受其他网页传递来的权重  
如图 15所示，网页 d的影响力来自 a、b、c： 
 
1 5 1 2 1 3a b c dr r r r+ + =  (15) 
 
b
ac
d
e f
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0aa
bb
cc
dd
ee
ffrr
rr
rr
rr
rr
rr    
    
    
    
=    
    
    
    
        1/5ra1/2rb1/3rc
 
图 15. 网页 d接受其他网页传递来的权重  
 
如图 16所示，网页 e的影响力 构成最为复杂 ： 
 
1 5 1 2 1 3 1 2 1 3a b c d f er r r r r r+ + + + =  (16) 
指向网页 e的网页很多，显然网页 e很重要；但是 网页 e又显得很“吝啬”，爱惜羽毛， 仅仅指向网
页a。 
 

--- Page 15 ---

Page 15  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
b
ac
d
e f
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0aa
bb
cc
dd
ee
ffrr
rr
rr
rr
rr
rr    
    
    
    
=    
    
    
    
        1/5ra1/2rb
1/3rc
1/2rd
1/3rf 
图 16. 网页 e接受其他网页传递来的权重  
 
图 17对应的等式 为 
 
15afrr=  (17) 
网页 f的影响力仅仅来自 a；即便网页 a的PageRank值大，也就是说 排名很高，网页 f的PageRank
值也未必高。  
 
b
ac
d
e f
0 0 1 3 0 1 0
1 5 0 0 1 2 0 1 3
1 5 0 0 0 0 1 3
1 5 1 2 1 3 0 0 0
1 5 1 2 1 3 1 2 0 1 3
1 5 0 0 0 0 0aa
bb
cc
dd
ee
ffrr
rr
rr
rr
rr
rr    
    
    
    
=    
    
    
    
        1/5rf
 
图 17. 网页 f接受其他网页传递来的权重  
 
读完本节和上一节，大家可能已经发现我们用的分析方法本质上就是矩阵乘法的不同视角。  
 

--- Page 16 ---

Page 16  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  24.3  幂迭代  
PageRank 本质上是基于有向图的随机 漫步，数学模型可以抽象为 一阶马尔可夫链。 如果马尔科夫链
满足特定条件 ，这个随机 漫步最终会收敛到一个平稳分布。在这个平稳分布中，每个节点被访问的概率
便是对应网页的 PageRank 值。  
幂迭代  (Power Iteration ) 是计算 PageRank 的一种常用方法，其基本思想是通过迭代计算，找到
PageRank 向量的稳定分布。  
幂迭代的基本思想是通过迭代地调整每个网页的 PageRank 值，使其趋于稳定。在实际计算中，通
常会对 PageRank 向量进行归一化，这样可以更好地体现网页的相对重要性。  
幂迭代算法的计算过程可以分为以下几个步骤：  
► 初始化：为每个网页分配一个初始的 PageRank 值。通常，所有网页的 PageRank 值之和为 1。 
► 迭代计算：通过多次迭代计算，不断更新每个网页的 PageRank 值。每次迭代都会考虑网页之间的链
接关系，根据链接数量和质量来调整 PageRank 值。  
► 收敛检测：在每次迭代后，检查 PageRank 值是否趋于稳定，即是否收敛。如果收敛，算法停止；否
则，继续迭代。  
► 计算结果：当算法收敛时，每个网页的 PageRank 值就是其最终的权重，可以根据这些值对网页进行
排序。  
图 18所示为利用幂迭代求解本章前文网页排名问题 的结果。当然，我们也可以使用特征值分解求解
这个问题，本章配套代码给出相关实践。  
图 18这个排名也复合前文的分析。  
先看前两名。  
首先网页 e的排名肯定不低，因为有 5个网页指向网页 e。 
而网页 e的唯一引出网页指向了 a，而网页 a在收到网页 e的所有影响力基础上又叠加了来自网页 c
的部分影响力；因此，不难理解网页 a的得分略高于 e。 
再分析后两名。  
网页 a影响力的 1/5分给了网页 f，这是 f接受的唯一影响力，因此网页 f排名垫底。  
网页 c也接受了网页 a分给的 1/5影响力，但是也有来自网页 f的1/3影响力；因此，网页 c排名略
高于网页 f。 
中间 b、d两个网页排名差距不大；两者都是“ 3进2出”。 
b影响力来自于 a、d、f。 
d影响力来自于 a、b、c。两者都有来自 a的等量影响力，这个因素排除。它们相互接受对方的影响
力，这起到的是均衡作用；也就是说， 因为这对有向边的存在，排名高的变低些，排名低的拉高些。 因
此，造成两者排名的因素就落在 f、c上了。恰好， f、c分别贡献给 b、d各自的 1/3影响力。 f、c的排名
则直接影响了 b、d排名。  
 

--- Page 17 ---

Page 17  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
ab
ac
d
e f0.4
0.2
0.00.10.3PageRank
0 5 10 15 20
Iteratione
fcbd 
图 18. 幂迭代求解网页排名  
 

--- Page 18 ---

Page 18  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
# 自定义函数幂迭代
def power_iteration (T_, num_iterations : int, L2_norm = False):
    
    # 初始状态
    r_k = np.ones((len(T_),1))/len(T_)
    r_k_iter = r_k
    for _ in range(num_iterations ):
        
        # 矩阵乘法 T @ r
        r_k1 = T_ @ r_k
        
        if L2_norm:
            # 计算L2范数
            r_k1_norm = np.linalg.norm(r_k1)
            # L2范数单位化
            r_k = r_k1 / r_k1_norm
        else:
            # 归一化
            r_k = r_k1 / r_k1.sum()
        
        # 记录迭代过程结果
        r_k_iter = np.column_stack ((r_k_iter ,r_k))
    return r_k,r_k_iter
 
# 调用自行函数完成幂迭代
r_k,r_k_iter = power_iteration (T, 20)
# 可视化幂迭代过程
fig, ax = plt.subplots ()
for i,node_i in zip(range(len(node_color )),list(directed_G .nodes)):
    ax.plot(r_k_iter [i,:], color = node_color [i], label = node_i)
ax.set_xlim (0,20)
ax.set_ylim (0,0.4)
ax.set_xlabel ('Iteration' )
ax.set_ylabel ('PageRank' )
ax.legend(loc = 'upper right' )
plt.savefig('幂迭代.svg')b
ca
d 
代码 3. 幂迭代  |  
Bk6_Ch24_01.ipynb  
 
修正幂迭代  
PageRank 算法中使用的幂迭代方法可能会失效，主要是在下列情况之一发生时 。 
► 陷阱：在图中，陷阱或悬挂节点是指没有出链接的节点。这些节点会导致 PageRank 的流失，因为算
法是基于概率分配的，而悬挂节点没有出链接来分配这些概率值。这会导致迭代过程中概率分配的
不一致，使得算法难以收敛。 将图 2中有向边 ea删除后，我们得到 图 19这幅有向图。我们发现， e没
有出链接， e像是一个陷阱。  
► 排他性循环：如果图形成了一个完全封闭的循环，其中所有的 PageRank 值在循环内的节点之间传
递，但没有足够的机制将其分配给循环外的节点，这可能导致幂迭代过程无法达到一个全局一致的
PageRank 值分配。  

--- Page 19 ---

Page 19  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  ► 分隔的子图：如果图中存在不相连的子图，即图不是完全连通的，那么 PageRank 算法可能会在各个
分隔的子图中独立收敛，但无法在整个图范围内达到一致的 PageRank 值。这是因为分隔的子图之间
没有链接，导致 PageRank 值无法在它们之间传递。  
 
b
ac
d
e f
 
图 19. 删除有向边 ea 
 
 
图 20. 有向图对应邻接矩阵的热图 ，删除有向边 ea 
 

--- Page 20 ---

Page 20  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
 
图 21. 有向图对应转移矩阵的热图 ，删除有向边 ea 
 
为了解决这些问题， PageRank 算法引入了一个随机跳转的概念，通常通过一个称为 阻尼系数  
(damping factor ) 的参数实现，通常设置为 0.85。这意味着有 85%的概率用户会按照链接继续浏览下一个
页面，而有 15%的概率用户会随机跳到任何一个页面。这个修正帮助算法避免了上述情况导致的失效问
题，确保了算法能够收敛到一个稳定的分布。  
具体迭代公式如下  
 
11
ttddn+−=+r Tr 1  (18) 
参数 d就是阻尼系数 ，这样保证 没有页面的 PageRank 值会是 0。 
 
ab
ac
d
e f0.4
0.2
0.00.10.3PageRank
0 5 10 15 20
Iteratione
fcbd
 
图 22. 修正幂迭代求解网页排名 ，删除有向边 ea 
 

--- Page 21 ---

Page 21  |  Chapter 24 PageRank 算法  |  Book 6《数据有道》   |  鸢尾花书：从加减乘除到机器学习  
本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。  
版权归清华大学出版社所有，请勿商用，引用请注明出处。  
代码及 PDF文件下载： https://github.com/Visualize -ML 
本书配套微课视频均发布在 B站——生姜 DrGinger ：https://space.bilibili.com/513194466  
欢迎大家批评指教，本书专属邮箱： jiang.visualize.ml@gmail.com  
# 幂迭代，修正
def power_iteration_adjust (T_, num_iterations : int, d = 0.85, 
                           tol=1e-6, L2_norm = False):
    
    n = len(T_)
    # 初始状态
    r_k = np.ones((len(T_),1))/n
    r_k_iter = r_k
    # 幂迭代过程
    for _ in range(num_iterations ):
        
        # 核心迭代计算式
        r_k1 = d * T_ @ r_k + (1-d)/n 
        # 检测是否收敛
        if np.linalg.norm(r_k - r_k1, 1) < tol:
            break
        if L2_norm:
            # 计算L2范数
            r_k1_norm = np.linalg.norm(r_k1)
            # L2范数单位化
            r_k = r_k1 / r_k1_norm
        else:
            # 归一化
            r_k = r_k1 / r_k1.sum()
        
        # 记录迭代过程结果
        r_k_iter = np.column_stack ((r_k_iter ,r_k))
    return r_k,r_k_iter
r_k_adj,r_k_iter_adj = power_iteration_adjust (T_2, 20, 0.85)
# 可视化修正幂迭代过程
fig, ax = plt.subplots ()
for i,node_i in zip(range(len(node_color )),list(directed_G .nodes)):
    ax.plot(r_k_iter_adj [i,:], color = node_color [i], label = node_i)
ax.set_xlim (0,20)
ax.set_ylim (0,0.4)
ax.set_xlabel ('Iteration' )
ax.set_ylabel ('PageRank' )
ax.legend(loc = 'upper right' )
plt.savefig('幂迭代，修正.svg')b
ca
d 
代码 4. 幂迭代修正   |  
Bk6_Ch24_01.ipynb  
 
 
PageRank 虽然是为网页排名设计的算法，但是其核心思想现在被广泛应用在各种场景。 PageRank
算法的学习过程，我们回顾了有向图、邻接矩阵、转移矩阵、马尔科夫链、线性方程组、幂迭代、特征
值分解等数据工具。  