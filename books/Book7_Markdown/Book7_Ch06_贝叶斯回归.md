# Book7_Ch06_贝叶斯回归


--- Page 1 ---

Page 1  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
6 
Bayesian Regression 
贝叶斯回归 
用贝叶斯推断求解回归模型参数 
 
 
审视数学，你会发现，它不仅是颠扑不破的真理，而且是至高无上的美丽——那种冷峻而朴素的美，不
需要唤起人们任何的怜惜，没有绘画和音乐的浮华装饰，纯粹，只有伟大艺术才能展现出来的严格完
美。 
Mathematics, rightly viewed, possesses not only truth, but supreme beauty — a beauty cold and austere, like 
that of sculpture, without appeal to any part of our weaker nature, without the gorgeous trappings of painting 
or music, yet sublimely pure, and capable of a stern perfection such as only the greatest art can show.  
—— 伯特兰·罗素 (Bertrand Russell)  |  英国哲学家、数学家  |  1872 ~ 1970 
 
 
◄ 
pymc3.Normal() 定义正态先验分布 
◄ 
pymc3.HalfNormal() 定义半正态先验分布 
◄ 
pymc3.plot_posterior() 绘制后验分布 
◄ 
pymc3.sample() 产生随机数 
◄ 
pymc3.traceplot() 绘制后验分布随机数轨迹图 
 


--- Page 2 ---

Page 2  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
 
 
贝叶斯回归
贝叶斯定理
正则化
岭回归
无信息先验
概率
似然
证据因子
联合
后验
先验
套索回归
后验   似然 × 先验
比例
PyMC3模拟
 
 


--- Page 3 ---

Page 3  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
6.1 回顾贝叶斯推断 
简单来说，贝叶斯推断 (Bayesian inference) 就是结合“经验 (先验)”和“实践 (样本)”，得出“结论 (后
验)”。贝叶斯推断把模型参数看作随机变量。在得到样本之前，根据主观经验和既有知识给出未知参数
的概率分布叫做先验分布 (prior)。获得样本数据后，根据贝叶斯定理，基于给定的样本数据先计算似然
分布 (likelihood)，然后模型参数的后验分布 (posterior)。 
 
Prior
Bayes 
theorem
Posterior
Data
 
图 1. 贝叶斯推断 
 
上面这段文字对应如下这个公式： 
 
(
)
(
)
( )
(
)
( )
Likelihood
Prior
Posterior
|
|
|
|
|
|
d
X
X
X
f
x
f
f
x
f
x
f












=

 
(1) 
最后根据参数的后验分布进行统计推断。贝叶斯推断对应的优化问题为最大化后验概率 (Maximum 
A Posteriori, MAP)。本章介绍如何利用贝叶斯推断完成线性回归。 
大家如果对 (1) 感到陌生的话，请回顾《统计至简》第20、21 两章。 
 
线性回归模型 
为了配合贝叶斯推断，把多元线性回归模型写成： 
 
( )
( )
( )
( )
0
1 1
2
2
ˆ i
i
i
i
D
D
y
x
x
x




=
+
+
+
+
 
(2) 
其中，i 为样本序号，D 为特征数。 
当D = 1 时，一元线性回归模型为： 
 
( )
( )
0
1 1
ˆ i
i
y
x


=
+
 
(3) 
 
似然 


![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p003_i01.png)

![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p003_i02.png)

![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p003_i03.png)

--- Page 4 ---

Page 4  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
似然函数可以写成： 
 
(
)
( )
( )
( )
( )
(
)
(
)
2
0
1 1
2
2
|
2
2
1
1
|
exp
2
2π
i
i
i
i
n
D
D
i
y
x
x
x
f







=


−
+
+
+
+


=
−







γ
y θ
 
(4) 
这意味着假设残差ε 服从N(0, σ2)。 
 
贝叶斯定理 
利用贝叶斯定理，我们可以得到后验分布： 
 
(
)
(
)
( )
( )
|
|
|
|
f
f
f
f




=
γ
γ
γ
y θ
θ
θ y
y
 
(5) 
最大后验优化： 
 
(
)
MAP
|
ˆ
argmax
|
f
=
γ
θ
θ
θ y  
(6) 
如图 2 所示，随着样本不断引入，MAP 优化结果不断接近真实参数。 
由于后验 ∝ 似然 × 先验，最大后验优化等价于： 
 
(
)
( )
MAP
|
ˆ
argmax
|
f
f


=

γ
θ
θ
y θ
θ  
(7) 
为了避免算数下溢，取对数后，优化问题可以写成： 
 
(
)
( )
(
)
MAP
|
ˆ
argmaxln
|
f
f


=

γ
θ
θ
y θ
θ
 
(8) 
鸢尾花书之前介绍过，算术下溢 (arithmetic underflow) 也称为浮点数下溢 (floating point underflow)，
是指计算机浮点数计算的结果小于可以表示的最小数。 
(8) 进一步整理为： 
 
(
)
( )
MAP
|
ˆ
argmaxln
|
ln
f
f


=
+
γ
θ
θ
y θ
θ  
(9) 
 


![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p004_i01.png)

--- Page 5 ---

Page 5  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
θ0
θ1
x
y
Actual
Actual
Predicted
x
y
x
y
x
y
x
y
x
y
Actual
Actual
Predicted
Predicted
Actual
Actual
θ0
θ1
θ0
θ1
y =  θ0 + θ1x1 
y =  θ0 + θ1x1 
y =  θ0 + θ1x1 
Posterior
Posterior
Posterior
Actual
Actual
MAP
Actual
MAP
MAP
 
图 2. 贝叶斯回归后验概率随样本变化 
 
6.2 贝叶斯回归：无信息先验 
《统计至简》第20 章介绍过无信息先验 (uninformative prior)。 
没有先验信息，或者先验分布不清楚，我们可以用常数或均匀分布作为先验分布，比如f(θ) = 1。最
大后验优化就可以写成： 
 
(
)
MAP
|
ˆ
argmaxln
|
f 
=
γ
θ
θ
y θ  
(10) 
这和MLE 的目标函数一致： 
 
(
)
MLE
ˆ
argmaxln
;
f
=
θ
θ
y θ  
(11) 


--- Page 6 ---

Page 6  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
将 (4) 代入 
(
)
ln
|
f
y θ  得到： 
 
(
)
( )
( )
( )
( )
(
)
(
)
2
|
0
1 1
2
2
2
2
1
Constant
2
2
2
2
Constant
1
1
ln
|
ln
2
2π
1
ln
2
2π
n
i
i
i
i
D
D
i
f
y
x
x
x
n
n









=
= −
−
+
+
+
+
+
−
= −
+

γ
y θ
y
Xθ
 
(12) 
忽略常数，最大化后验MAP 优化问题等价于如下最小化问题： 
 
2
MAP
2
ˆ
arg min
=
−
θ
θ
y
Xθ
 
(13) 
这和前文的OLS 线性回归优化问题一致。 
 
6.3 使用PyMC 完成贝叶斯回归 
本节利用PyMC 完成模型为y = θ0 + θ1x1贝叶斯回归。PyMC 是一个用于概率编程的Python 库，主
要用于进行贝叶斯统计建模和贝叶斯推断。 PyMC 允许用户使用贝叶斯统计方法来建模复杂的问题。通
过定义随机变量、概率分布和观测数据，用户可以构建灵活的概率模型。PyMC 使用先进的MCMC 算
法来进行贝叶斯推断。这些算法帮助估计参数的后验分布。 
如图 3 所示，黑色线为真实模型，参数为截距θ0  = 1、斜率θ1  = 2。图 3 中蓝色散点为样本点。 
 
3.0
2.0
1.0
y
Actual
y = 1 + 2x
0.0
0.2
0.4
0.6
x
0.8
1.0
 
图 3. 真实模型和样本点 
 
Bk7_Ch06_01.ipynb 绘制本节图像，下面我们聊聊其中关键代码片段。 
代码 1 构造贝叶斯回归模型。 


![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p006_i01.png)

![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p006_i02.png)

![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p006_i03.png)

--- Page 7 ---

Page 7  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
a 将pymc3 导入，简作pm。请大家特别注意，目前pymc3 版本已经被pymc 代替。想要使用
pymc 的话，建议大家专门创建合适的虚拟环境，请参考。 
https://www.pymc.io/projects/docs/en/latest/installation.html 
b 创建了一个贝叶斯推断模型的基础对象 basic_model，它是 pm.Model() 的实例。这个对
象将用于容纳整个概率模型的定义。 
c 使用 with 语句，确保在接下来的代码块中定义的所有随机变量和分布都被正确地添加到 
basic_model 中。 
d 这一行定义了一个随机变量 intercept，表示线性回归模型中的截距项。它的先验分布是正态
分布，使用 pm.Normal()创建，命名为 'alpha'，平均值 mu 为 0，标准差 sigma 为 20。 
e 定义了另一个随机变量 slope，表示线性回归模型中的斜率项。同样，它的先验分布是正态分
布，也是使用 pm.Normal() 创建，命名为 'beta'，平均值 mu 为 0，标准差 sigma 为 20。 
f 定义了一个随机变量 sigma，表示线性回归模型中的误差项的标准差。先验分布选择了半正态
分布，使用 pm.HalfNormal() 创建，并且设置了标准差为 20。 
g 定义了线性回归模型。 
h 定义了观测数据的似然分布。Y_obs 表示观测数据的随机变量，其分布是正态分布，均值 mu 
由线性模型给出，标准差 sigma 为前面定义的误差项的标准差。observed=y 表示将实际观测数据 
y 传递给这个分布，用于贝叶斯推断。 
 
import pymc3 as pm
basic_model = pm.Model()
# 创建贝叶斯推断模型
# 模型定义
with basic_model:
    # 先验
    intercept = pm.Normal('alpha', mu=0, sigma=20) # b_0
    # 截距项先验为正态分布
    
    slope     = pm.Normal('beta', mu=0, sigma=20) # b_1
    # 斜率项先验也是正态分布
    
    sigma     = pm.HalfNormal('sigma', sigma=20) # or pm.HalfCauchy
    # 误差项为半正态分布
    mu = intercept + slope*x
    # 线性回归模型
    # 似然，引入实际观测数据
    Y_obs = pm.Normal('Y_obs', mu=mu, sigma=sigma, observed=y)
a
g
b
c
d
e
f
h
 
代码 1. 构造贝叶斯回归模型  |  
Bk7_Ch06_01.ipynb 
 
图 4 所示为三个参数的后验分布随机数轨迹图。随机数轨迹由PyMC3 中马尔科夫链蒙特卡洛 
(Markov Chain Monte Carlo, MCMC) 生成。图中只绘制达到平稳状态后的轨迹。每个参数模拟两条轨
迹。 


--- Page 8 ---

Page 8  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
前文提过残差ε 服从N(0, σ2)，所以残差也是一个模型参数。本章配套代码中，残差的先验分布为半
正态分布 (half normal distribution)，如图 5 所示。有关半正态分布，大家可以参考： 
https://www.pymc.io/projects/docs/en/latest/api/distributions/generated/pymc.HalfNormal.html 
 
(a) θ0
0.6
0.8
1.0
1.2
1.4
0
200
400
600
800
0
200
400
600
800
0
200
400
600
800
1.5
1.0
2.5
1.5
0.6
0.4
(b) θ1
1.2
1.6
2.0
2.4
(c) σ 
0.4
0.5
0.6
0.7
 
图 4. 后验分布随机数轨迹图 
 
代码 2 用MCMC 生成后验分布样本并绘制图 4。 
a 是一个上下文管理器，确保在 basic_model 定义的范围内正确管理资源。 
b 使用马尔科夫链蒙特卡洛模拟MCMC 生成后验分布的样本。draws=1000 设定生成1000 个后
验样本。chains=2 表示使用两条链进行采样。tune=200 在开始采样之前进行200 步的调整，以帮
助MCMC 模拟收敛。discard_tuned_samples=True 表示在采样结束后，丢弃调整期间的样本，只
保留后验采样的样本。trace 是 pm.sample() 返回的包含后验样本的对象。 
c traceplot 提供了一个方便的方式来可视化参数的后验分布。通常，追踪图包括直方图和核密
度图，以及沿MCMC 链的参数值随迭代次数的演变图，可以用于分析参数的不确定性和收敛情况。 
 
with basic_model:
    
    # 使用MCMC对模型进行采样，生成后验分布样本
    trace = pm.sample(draws=1000, chains=2, tune=200, 
                      discard_tuned_samples=True)
# 绘制后验分布样本的轨迹图
pm.traceplot(trace)
a
b
c
 


--- Page 9 ---

Page 9  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
代码 2. 用MCMC 生成后验分布样本并绘制轨迹图  |  
Bk7_Ch06_01.ipynb 
 
σ = 0.2
σ = 0.8
σ = 1.2
σ = 1.6
σ = 2.0
0
2
4
PDF
0
2
4
 
图 5. 半正态分布概率密度曲线 
 
图 6 所示为后验分布随机数的直方图，用plot_posterior() 方法绘制。直方图合并两条MCMC 轨迹。
图中均值可以视作MAP 的优化解。HDI 代表最大密度区间 (highest density interval)，即后验分布的可信
区间。可信区间越窄，后验分布的确信度越高。图 7 所示为参数θ0和θ1后验分布随机生数构成的分布。 
图 8 所示为贝叶斯线性回归的结果，图中红色线为预测模型。图中的浅蓝色线为50 条后验分布的采
样函数，它们对应图 7 中的50 个散点。红色线相当于这些浅蓝色线“取平均”。 
 
(a) θ0
1.0
0.5
1.5
Mean = 1.04
94% HDI
1.3
0.81
1.0
1.5
2.0
2.5
2.3
1.5
Mean = 1.9
94% HDI
(b) θ1
(c) σ 
0.2
0.4
0.6
0.8
Mean = 0.46
94% HDI
0.55
0.37
 
图 6. 后验分布直方图 
 


--- Page 10 ---

Page 10  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
2.5
θ1
2.0
1.5
1.0
0.6
θ0
0.8
1.0
1.2
1.4
 
图 7. 参数θ0和θ1后验分布随机生数构成的分布 
 
Actual
Predicted
y = 1.04 + 1.88x
y = 1 + 2x
0.0
0.2
0.4
0.6
x
0.8
1.0
3.0
2.0
1.0
y
 
图 8. 贝叶斯线性回归结果 
 
代码 3 绘制图 8，下面聊聊其中关键语句。 
a 创建索引数组，采样频率为40，即每40 个样本保留一个。这样可以减少后续绘图数量，保证
图形清晰。 
b 和c 分别计算alpha 和beta 的后验均值，用于在后续可视化中绘制平均回归线。 


--- Page 11 ---

Page 11  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
d 中for 循环每次迭代绘制一条回归线，展示贝叶斯回归模型中的不确定性。e 绘制真实回归
线。 
f 绘制平均预测线。 
 
fig, ax = plt.subplots(figsize=(5, 5))
idx_array = range(0, len(trace['alpha']), 40)
alpha_m = trace['alpha'].mean()
beta_m = trace['beta'].mean()
for idx in idx_array:
    plt.plot(x, trace['alpha'][idx] + trace['beta'][idx] *x, 
             c='k', alpha = 0.1);
ax.plot(x, true_regression_line, 
    color = 'k',
    label="True regression line", lw=2.0)
label_2 = 'Prediction: y = {:.2f} + {:.2f}* x'.format(alpha_m, beta_m)
plt.plot(x, alpha_m + beta_m * x, c='r', 
         label=label_2)
plt.xlabel('$x$')
plt.ylabel('$y$', rotation=0)
plt.legend(loc=2)
plt.xlim(0,1)
a
b
c
d
e
f
 
代码 3. 绘制贝叶斯回归结果  |  
Bk7_Ch06_01.ipynb 
 
6.4 贝叶斯视角理解Ridge 正则化 
上一章的岭回归可以从贝叶斯推断角度理解。 
本章中假设线性回归参数服从正态分布： 
 
(
)
2
2
2
1
exp
2
2π
j
j
j
f







=
−






 
(14) 
图 9 所示为先验分布随τ 变化。τ 越大代表越不确信，τ 越小代表确信程度越高。 
1.0
τ = 1
τ = 2
τ = 3
τ = 4
τ = 5
0.8
0.6
0.4
0.2
0.0
 4
 2
0
2
4
PDF
 


--- Page 12 ---

Page 12  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
图 9. 先验分布随τ 变化 
 
(8) 所示的优化问题等价于： 
 
( )
( )
( )
( )
(
)
(
)
2
2
0
1 1
2
2
2
2
2
2
1
1
1
1
arg max ln
exp
ln
exp
2
2
2π
2π
i
i
i
i
n
D
D
D
j
i
j
y
x
x
x









=
=




−
+
+
+
+






−
+
−




















θ
 (15) 
上式目标函数可以分为两部分整理。大家已经清楚，第一部分为： 
 
2
2
2
2
Constant
1
ln
2
2π
n


−
−
+
y
Xθ
 
(16) 
第二部分为： 
 
2
2
2
2
Constant
1
ln
2
2π
D


−
+
θ
 
(17) 
忽略常数后，(15) 优化问题进一步整理为： 
 
2
2
2
2
2
2
arg max
2
2




−


−
−




θ
y
Xθ
θ
 
(18) 
将上式最大化问题调整为最小化问题： 
 
2
2
2
2
2
2
2
1
arg min 2





−
+




θ
y
Xθ
θ
 
(19) 
令 
 
2
2



=
 
(20) 
(19) 等价于： 
 
2
2
2
2
r
O
r
L
l
S
L2 regu a ize
arg min

−
+
θ
y
Xθ
θ
 
(21) 
这和上一章的岭回归优化问题完全一致。 
《统计至简》第20 章介绍过，先验的影响力很大，MAP 的结果向先验均值“收缩”。这种效果
常被称作贝叶斯收缩 (Bayes shrinkage)。 
根据 (20)，σ 保持不变条件下，τ 越小代表确信度越高，λ 越大，通过MAP 得到的优化解向原点0 
(先验均值) 收缩。图 10 上可以看到，优化解随着约束项参数λ 不断增大运动轨迹，“收缩”的这种现象显
而易见。 
 


![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p012_i01.png)

![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p012_i02.png)

![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p012_i03.png)

![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p012_i04.png)

--- Page 13 ---

Page 13  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
λ increases
OLS solution
θ0 
θ1 
(0, 0)
 
图 10. 不断增大λ，岭回归优化解变化路径 
 
6.5 贝叶斯视角理解套索正则化 
如果先验分布为拉普拉斯分布： 
 
(
)
1 exp
2
j
j
j
f
b
b







=
−




 
(22) 
 
b = 1
b = 2
b = 3
b = 4
b = 5
 4
 2
0
2
4
1.0
0.8
0.6
0.4
0.2
0.0
 
图 11. 先验分布随b 变化 
 
(8) 所示的优化问题等价于： 
 
( )
( )
( )
( )
(
)
(
)
2
0
1 1
2
2
2
2
1
1
1
argmax ln
exp
ln
2
p
2π
1 ex
2
i
i
i
i
n
D
D
D
i
j
j
x
x
x
b
y
b







=
=




−
+
+
+
+




−
+















−







θ
 (23) 


![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p013_i01.png)

--- Page 14 ---

Page 14  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
也是分两部分来看上式。第一部分和上一节完全相同： 
 
2
2
2
2
Constant
1
ln
2
2π
n


−
−
+
y
Xθ
 
(24) 
第二部分为： 
 
1
1
Constant
Constant
1
1
1
1
ln
ln
2
2
D
j
j
b
b
b
b
D
D

=
−
+
= −
+

θ
 
(25) 
忽略常数后，优化问题为： 
 
2
2
2
1
1
arg max
2
b

−
−
−
θ
y
Xθ
θ  
(26) 
最大化问题调整为最小化问题得到： 
 
2
2
2
1
2
arg min
b

−
+
θ
y
Xθ
θ
 
(27) 
令 
 
2
2
b

=
 
(28) 
(27) 等价于 
 
2
2
1
arg min

−
+
θ
y
Xθ
θ
 
(29) 
这和上一章套索回归的优化问题的目标函数本质上一致。 
图 12 所示为不断增大λ，套索回归参数变化轨迹；可以发现参数变化轨迹有两段，第一段从OLS
结果为起始点，几乎沿着斜线靠近y 轴 (θ0 = 0)，直至到达y 轴。到达y 轴时，回归系数θ0为0。第二
段，沿着y 轴朝着原点运动。 
请大家自己思考，从贝叶斯推断视角来看，套索回归的先验概率分布应该是什么？ 
 


![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p014_i01.png)

![图](.././Book7_Images/Book7_Ch06_贝叶斯回归/Book7_Ch06_贝叶斯回归_p014_i02.png)

--- Page 15 ---

Page 15  |  Chapter 6 贝叶斯回归  |  Book 7《机器学习》  |  鸢尾花书：从加减乘除到机器学习 
本PDF 文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。 
版权归清华大学出版社所有，请勿商用，引用请注明出处。 
代码及PDF 文件下载：https://github.com/Visualize-ML 
本书配套微课视频均发布在B 站——生姜DrGinger：https://space.bilibili.com/513194466 
欢迎大家批评指教，本书专属邮箱：jiang.visualize.ml@gmail.com 
λ  increases
OLS solution
θ0 
θ1 
(0, 0)
 
图 12. 不断增大λ，套索回归优化解变化轨迹 
 
贝叶斯回归是一种基于贝叶斯理论的回归分析方法，它不仅考虑了自变量与因变量之间的线性关
系，还考虑了模型的不确定性和误差。在贝叶斯回归中，模型的参数被视为概率变量，因此可以通过贝
叶斯定理来计算模型参数的后验分布，从而得到对未来数据的预测结果。 
贝叶斯回归不仅可以有效地避免过拟合和欠拟合等问题，还可以处理噪声和缺失数据等复杂情况，
具有广泛的应用前景。 
从贝叶斯回归角度理解正则化回归，可以将正则化项视为参数的先验分布。正则化回归通过在损失
函数中加入先验分布，来约束模型参数的取值范围，从而避免过拟合和提高泛化能力。在贝叶斯回归
中，先验分布可以通过经验知识或者领域知识来确定，这种方法可以更好地适应实际问题的复杂性和不
确定性。因此，正则化回归可以看作是贝叶斯回归在参数估计中的一种特殊情况。 
 
想深入学习贝叶斯推断和贝叶斯回归的读者可以参考开源图书Bayesian Modeling and Computation in 
Python： 
https://bayesiancomputationbook.com/welcome.html 
 

