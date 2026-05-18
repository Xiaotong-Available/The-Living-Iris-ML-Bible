'use client';
import Link from 'next/link';
import RandomVariableFunctionsPlay from '@/components/books/book5/viz/RandomVariableFunctionsPlay';
import LinearTransformationPlay from '@/components/books/book5/viz/LinearTransformationPlay';
import SingleDirectionProjectionPlay from '@/components/books/book5/viz/SingleDirectionProjectionPlay';
import OrthogonalProjectionPlay from '@/components/books/book5/viz/OrthogonalProjectionPlay';
import EllipseProjectionPlay from '@/components/books/book5/viz/EllipseProjectionPlay';
import PCAProjectionPlay from '@/components/books/book5/viz/PCAProjectionPlay';
import OrthogonalProjectionFigurePlay from '@/components/books/book5/viz/OrthogonalProjectionFigurePlay';

export default function Chapter14() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 14 随机变量的函数</h1>
          <p className="text-xl text-indigo-100">Functions of Random Variables</p>
          <p className="text-indigo-200 mt-2">从几何视角探讨随机变量的线性变换</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Chapter Quote */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-50 rounded-xl p-6 mb-12 border-l-4 border-indigo-500">
          <p className="text-slate-700 italic mb-2">
            "自然的一般规律在大多数情况下不是直接的感知对象。"
          </p>
          <p className="text-slate-500 text-sm italic mb-3">
            "The general laws of Nature are not, for the most part, immediate objects of perception."
          </p>
          <p className="text-slate-600 text-sm text-right">
            —— 乔治·布尔 (George Boole) | 英格兰数学家和哲学家 | 1815-1864
          </p>
        </div>

        {/* Python Functions */}
        <div className="bg-slate-800 rounded-xl p-6 mb-12 text-slate-100">
          <h3 className="text-lg font-bold mb-4 text-slate-200">📦 Python工具箱</h3>
          <div className="grid md:grid-cols-2 gap-3 text-sm font-mono">
            <div className="bg-slate-700 rounded p-2">
              <span className="text-green-400">numpy.cov()</span>
              <div className="text-xs text-slate-300 mt-1">计算协方差矩阵</div>
            </div>
            <div className="bg-slate-700 rounded p-2">
              <span className="text-green-400">numpy.linalg.eig()</span>
              <div className="text-xs text-slate-300 mt-1">特征值分解</div>
            </div>
            <div className="bg-slate-700 rounded p-2">
              <span className="text-green-400">numpy.linalg.svd()</span>
              <div className="text-xs text-slate-300 mt-1">奇异值分解</div>
            </div>
            <div className="bg-slate-700 rounded p-2">
              <span className="text-green-400">sklearn.decomposition.PCA()</span>
              <div className="text-xs text-slate-300 mt-1">主成分分析</div>
            </div>
            <div className="bg-slate-700 rounded p-2">
              <span className="text-green-400">seaborn.heatmap()</span>
              <div className="text-xs text-slate-300 mt-1">绘制热图</div>
            </div>
            <div className="bg-slate-700 rounded p-2">
              <span className="text-green-400">seaborn.kdeplot()</span>
              <div className="text-xs text-slate-300 mt-1">核密度估计曲线</div>
            </div>
            <div className="bg-slate-700 rounded p-2">
              <span className="text-green-400">seaborn.pairplot()</span>
              <div className="text-xs text-slate-300 mt-1">成对分析图</div>
            </div>
          </div>
        </div>

        {/* Section 14.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              14.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">随机变量的函数：以鸢尾花为例</h2>
              <p className="text-slate-500">Functions of Random Variables: Iris Example</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              随机变量的函数可以分为两类：<strong className="text-blue-600">线性变换</strong>（linear transformation）、
              <strong className="text-purple-600">非线性变换</strong>（nonlinear transformation）。
              线性变换是本章的核心内容。
            </p>
          </div>

          {/* Interactive Component */}
          <RandomVariableFunctionsPlay />

          {/* 回顾：色子点数的"花式玩法" */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎲</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">回顾：色子点数的"花式玩法"</h4>
                <div className="text-amber-900/80 text-sm space-y-2">
                  <p>
                    我们在本书第3、4章聊过色子点数的"花式玩法"，<br/>
                    比如点数之和、点数平均值、点数之差、点数平方、点数之商等等。<br/>
                    这些"花式玩法"都可以叫做<strong>随机变量的函数</strong>。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 线性变换 vs 非线性变换 */}
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
              <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📐 线性变换</h3>
              
              <div className="space-y-3">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-blue-700 mb-2 text-sm">定义</div>
                  <div className="text-xs text-blue-600">
                    <p>对于随机变量X₁和X₂，以下都是线性变换：</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="font-bold text-blue-700 text-sm">点数之和</div>
                    <div className="font-mono text-xs">Y = X₁ + X₂</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="font-bold text-blue-700 text-sm">点数之差</div>
                    <div className="font-mono text-xs">Y = X₁ - X₂</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="font-bold text-blue-700 text-sm">点数平均值</div>
                    <div className="font-mono text-xs">Y = (X₁ + X₂)/2</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="font-bold text-blue-700 text-sm">去均值</div>
                    <div className="font-mono text-xs">Y = X₁ - E(X₁)</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="font-bold text-blue-700 text-sm">标准化</div>
                    <div className="font-mono text-xs">Y = (X₁ - E(X₁))/std(X₁)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
              <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">🎨 非线性变换</h3>
              
              <div className="space-y-3">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-purple-700 mb-2 text-sm">定义</div>
                  <div className="text-xs text-purple-600">
                    <p>线性变换之外的随机变量变换都统称为非线性变换：</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="font-bold text-purple-700 text-sm">平方</div>
                    <div className="font-mono text-xs">Y = X₁²</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="font-bold text-purple-700 text-sm">平方求和</div>
                    <div className="font-mono text-xs">Y = ∑Xⱼ²</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="font-bold text-purple-700 text-sm">乘积</div>
                    <div className="font-mono text-xs">Y = X₁ × X₂</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="font-bold text-purple-700 text-sm">比例</div>
                    <div className="font-mono text-xs">Y = X₁ / X₂</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="font-bold text-purple-700 text-sm">倒数</div>
                    <div className="font-mono text-xs">Y = 1/X₁</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="font-bold text-purple-700 text-sm">对数变换</div>
                    <div className="font-mono text-xs">Y = ln(X₁)</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="font-bold text-purple-700 text-sm">ECDF</div>
                    <div className="text-xs">经验分布累积函数，转换为(0,1)分位值</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 重要提示 */}
          <div className="mt-10 bg-red-50 rounded-lg p-5 border-l-4 border-red-400">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h4 className="font-bold text-red-800 mb-2">重要提示</h4>
                <div className="text-red-700 text-sm">
                  <p>
                    注意，经过转换后的随机变量，其<strong>分布类型、期望、方差</strong>等都可能会发生变化。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 以鸢尾花数据为例 */}
          <div className="mt-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">🌸 以鸢尾花数据为例</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">数据说明</div>
                <div className="text-sm text-green-600">
                  <p>鸢尾花数据的前4列特征分别为：</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>X₁</strong>：花萼长度（sepal length）</li>
                    <li><strong>X₂</strong>：花萼宽度（sepal width）</li>
                    <li><strong>X₃</strong>：花瓣长度（petal length）</li>
                    <li><strong>X₄</strong>：花瓣宽度（petal width）</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">研究目标</div>
                <div className="text-sm text-green-600">
                  <p>
                    假如在一个有关鸢尾花的研究中，为了进一步挖掘鸢尾花数据中可能存在的量化关系，<br/>
                    我们可以分析如下几个指标：
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="font-bold text-blue-700 text-sm mb-1">花萼长度去均值</div>
                  <div className="font-mono text-xs">Y₁ = X₁ - E(X₁)</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="font-bold text-blue-700 text-sm mb-1">花萼宽度去均值</div>
                  <div className="font-mono text-xs">Y₂ = X₂ - E(X₂)</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="font-bold text-blue-700 text-sm mb-1">花萼长度、宽度之和</div>
                  <div className="font-mono text-xs">Y₃ = X₁ + X₂</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="font-bold text-blue-700 text-sm mb-1">花萼长度、宽度之差</div>
                  <div className="font-mono text-xs">Y₄ = X₁ - X₂</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <div className="font-bold text-purple-700 text-sm mb-1">花萼长度、宽度乘积</div>
                  <div className="font-mono text-xs">Y₅ = X₁ × X₂</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <div className="font-bold text-purple-700 text-sm mb-1">花萼长度、宽度比例</div>
                  <div className="font-mono text-xs">Y₆ = X₁ / X₂</div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">图1：成对特征散点图</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>
                    图1所示为经过上述转换后得到的鸢尾花新特征之间的<strong>成对特征散点图</strong>（pairplot）。
                  </p>
                  <p>这些新特征之间的成对关系中：</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>有些展现出明显的<strong className="text-blue-700">线性关系</strong></li>
                    <li>有些特征更方便<strong className="text-green-700">判别鸢尾花分类</strong></li>
                    <li>有些特征展现出更好的<strong className="text-purple-700">"正态性"</strong></li>
                    <li>有些则更容易发现<strong className="text-red-700">"离群值"</strong></li>
                  </ul>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-bold text-amber-700 mb-2 text-sm">思考练习</div>
                <div className="text-xs text-amber-600 space-y-1">
                  <div>• 利用成对特征图分析更多鸢尾花特征的随机变量函数</div>
                  <div>• 依照同样的方法分析花瓣长度、宽度数据（X₃、X₄）</div>
                  <div>• 交叉分析花萼、花瓣量化关系</div>
                </div>
              </div>
            </div>
          </div>

          {/* 数据转化 */}
          <div className="mt-10 bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <h4 className="font-bold text-cyan-800 mb-2">从数据角度看</h4>
                <div className="text-cyan-900/80 text-sm space-y-2">
                  <p>
                    从数据角度来看，以上变换又叫<strong>数据转化</strong>（data transformation）。<br/>
                    这是《鸢尾花书：数据有道》一册的话题。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 14.1 关键要点总结</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">线性变换</div>
                <div className="text-xs text-slate-600">
                  • Y = aX + b（仿射变换）<br/>
                  • 加法、减法、数乘<br/>
                  • 去均值、标准化<br/>
                  • 期望和方差可预测
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">非线性变换</div>
                <div className="text-xs text-slate-600">
                  • 乘积、比例、平方<br/>
                  • 对数、指数、倒数<br/>
                  • ECDF分位变换<br/>
                  • 改变分布形状
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">鸢尾花应用</div>
                <div className="text-xs text-slate-600">
                  • 6种特征变换示例<br/>
                  • 成对特征散点图<br/>
                  • 发现新的关系<br/>
                  • 提高判别能力
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-amber-700 mb-2">重要性质</div>
                <div className="text-xs text-slate-600">
                  • 分布可能改变<br/>
                  • 期望可能改变<br/>
                  • 方差可能改变<br/>
                  • 需重新分析
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 14.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              14.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">线性变换：投影视角</h2>
              <p className="text-slate-500">Linear Transformation: Projection Perspective</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              《矩阵力量》第25章介绍过随机变量的线性变换，我们部分内容"抄"过来。<br/>
              本章后文会用<strong className="text-indigo-600">鸢尾花数据</strong>展开讲解。
            </p>
          </div>

          {/* Interactive Component */}
          <LinearTransformationPlay />

          {/* 一元随机变量 */}
          <div className="mt-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📊 一元随机变量</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">基本定义（公式1-2）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>如果X为一个随机变量，对X进行函数变换，可以得到其他的随机变量Y：</p>
                  <div className="bg-blue-50 rounded p-3 font-mono text-center">
                    Y = h(X)  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(1)
                  </div>
                  <p className="mt-2">特别地，如果h()为线性函数，则X到Y进行的就是<strong>线性变换</strong>：</p>
                  <div className="bg-blue-50 rounded p-3 font-mono text-center">
                    Y = h(X) = aX + b  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(2)
                  </div>
                  <p className="text-xs mt-1">其中，a和b为常数。</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">期望变换（公式3）</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      E(Y) = E(aX + b)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= aE(X) + b
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">方差变换（公式4）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      var(Y) = var(aX + b)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= a²var(X)
                    </div>
                    <div className="bg-amber-50 rounded p-2 mt-2 text-[10px]">
                      注意：平移b不影响方差
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">几何解释</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>上式相当于几何中的<strong>缩放、平移</strong>两步操作。在线性代数中，上式相当于<strong>仿射变换</strong>（affine transformation）。</p>
                  <p className="mt-2">
                    展开来说，在线性代数中，仿射变换是指一类在二维或三维欧几里得空间中的变换，<br/>
                    可以描述为一种<strong>线性变换和一个平移向量的组合</strong>。
                  </p>
                  <div className="bg-blue-50 rounded p-3 mt-2">
                    <strong>对比：</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li><strong>仿射变换</strong>：线性变换 + 平移，Y = aX + b</li>
                      <li><strong>纯线性变换</strong>：仅由矩阵乘法表达，可以缩放、旋转、镜像、剪切，但<strong>不能平移</strong></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 二元随机变量 */}
          <div className="mt-10 bg-gradient-to-br from-cyan-100 to-teal-100 rounded-2xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">📐 二元随机变量</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">基本形式（公式5-6）</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <p>如果Y和二元随机变量(X₁, X₂)存在如下关系：</p>
                  <div className="bg-cyan-50 rounded p-3 font-mono text-center">
                    Y = aX₁ + bX₂  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(5)
                  </div>
                  <p className="mt-2">(5)可以写成：</p>
                  <div className="bg-cyan-50 rounded p-3 font-mono text-sm">
                    Y = [a b][X₁ X₂]ᵀ = vᵀχ  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(6)
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">期望（公式7-8）</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <p>Y和二元随机变量(X₁, X₂)期望之间存在如下关系：</p>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      E(Y) = E(aX₁ + bX₂)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= aE(X₁) + bE(X₂)  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(7)
                    </div>
                    <p className="mt-2">(7)可以写成如下矩阵运算形式：</p>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      E(Y) = [a b][E(X₁) E(X₂)]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= vᵀμ  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(8)
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">方差、协方差（公式9-12）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <p>Y和二元随机变量(X₁, X₂)方差、协方差存在如下关系：</p>
                    <div className="bg-white rounded p-3 font-mono text-[10px]">
                      var(Y) = var(aX₁ + bX₂)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= a²var(X₁) + b²var(X₂) + 2ab·cov(X₁,X₂)  &nbsp;&nbsp;&nbsp;&nbsp;(9)
                    </div>
                    <p className="mt-2">(9)可以写成：</p>
                    <div className="bg-white rounded p-3 font-mono text-[10px]">
                      var(Y) = [a b][[var(X₁), cov(X₁,X₂)],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[cov(X₁,X₂), var(X₂)]][a b]ᵀ  &nbsp;&nbsp;(10)
                    </div>
                    <p className="mt-2">相信大家已经在上式中看到了如下协方差矩阵：</p>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Σ = [[var(X₁), cov(X₁,X₂)],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[cov(X₁,X₂), var(X₂)]]  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(11)
                    </div>
                    <p className="mt-2">也就是说，(10)可以写成：</p>
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      var(Y) = [a b]Σ[a b]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= vᵀΣv  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(12)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* D维随机变量：朝单一方向投影 */}
          <div className="mt-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">🎯 D维随机变量：朝单一方向投影</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">投影定义（公式13）</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>如果随机向量χ = [X₁, X₂, ..., X_D]ᵀ服从N(μ_χ, Σ_χ)，χ在单位向量v方向上投影得到Y：</p>
                  <div className="bg-purple-50 rounded p-3 font-mono text-sm text-center">
                    Y = vᵀχ = v₁X₁ + v₂X₂ + ... + v_DX_D  &nbsp;&nbsp;&nbsp;&nbsp;(13)
                  </div>
                  <p className="text-xs mt-1">其中v是单位向量：||v|| = 1</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">Y的期望（公式14）</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      E(Y) = E(vᵀχ)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= vᵀE(χ)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= vᵀμ  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(14)
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      投影后的期望是原期望在v方向上的投影
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">Y的方差（公式15）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      var(Y) = var(vᵀχ)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= vᵀΣv  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(15)
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      投影后的方差是二次型vᵀΣv
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">几何解释</div>
                <div className="text-sm text-purple-600">
                  <div className="bg-purple-50 rounded p-3">
                    <strong>投影的本质：</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>将D维数据投影到<strong>1维直线</strong>上</li>
                      <li>v是投影方向（单位向量）</li>
                      <li>Y = vᵀχ是χ在v方向上的<strong>标量投影</strong></li>
                      <li>这是<strong>降维</strong>的一种方式</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* D维随机变量：朝正交系投影 */}
          <div className="mt-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">🔄 D维随机变量：朝正交系投影</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">投影定义（公式16）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>χ = [X₁, X₂, ..., X_D]ᵀ服从N(μ_χ, Σ_χ)，χ在规范正交系V投影得到γ = [Y₁, Y₂, ..., Y_D]ᵀ：</p>
                  <div className="bg-indigo-50 rounded p-3 font-mono text-sm text-center">
                    γ = Vᵀχ  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(16)
                  </div>
                  <p className="text-xs mt-1">其中V = [v₁, v₂, ..., v_D]是规范正交系：VᵀV = I</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">γ的期望（公式17）</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      E(γ) = E(Vᵀχ)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= VᵀE(χ)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= Vᵀμ  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(17)
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      质心在新坐标系中的坐标
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">γ的协方差矩阵（公式18）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      var(γ) = var(Vᵀχ)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= VᵀΣV  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(18)
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      协方差矩阵在新坐标系中的表示
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">特殊情况：V是Σ的特征向量矩阵</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3">
                      如果V是协方差矩阵Σ的特征向量矩阵，即Σ = VΛVᵀ，则：
                    </div>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      var(γ) = VᵀΣV<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= VᵀVΛVᵀV<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= Λ（对角矩阵）
                    </div>
                    <div className="bg-blue-100 rounded p-3 mt-2">
                      <strong>🎯 重要结论：</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>新坐标系中的协方差矩阵是<strong>对角矩阵</strong></li>
                        <li>各分量<strong>不相关</strong></li>
                        <li>这就是<strong>主成分分析（PCA）</strong>的核心思想！</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">协方差性质</div>
                  <div className="text-xs text-amber-600 space-y-2">
                    <p>上式还告诉我们，v_iᵀχ和v_jᵀχ的协方差为：</p>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      cov(v_iᵀχ, v_jᵀχ) = v_iᵀΣv_j
                    </div>
                    <div className="bg-white rounded p-3 mt-2">
                      如果V是特征向量矩阵，则v_iᵀΣv_j = 0（当i≠j时），<br/>
                      即不同方向的投影<strong>不相关</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 14.2 关键要点总结</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">一元变换</div>
                <div className="text-xs text-slate-600">
                  • Y = aX + b<br/>
                  • E(Y) = aE(X) + b<br/>
                  • var(Y) = a²var(X)<br/>
                  • 仿射变换 = 缩放 + 平移
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">二元变换</div>
                <div className="text-xs text-slate-600">
                  • Y = aX₁ + bX₂<br/>
                  • E(Y) = vᵀμ<br/>
                  • var(Y) = vᵀΣv<br/>
                  • 涉及协方差矩阵
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">单方向投影</div>
                <div className="text-xs text-slate-600">
                  • Y = vᵀχ（v是单位向量）<br/>
                  • E(Y) = vᵀμ<br/>
                  • var(Y) = vᵀΣv<br/>
                  • D维 → 1维降维
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">正交系投影</div>
                <div className="text-xs text-slate-600">
                  • γ = Vᵀχ（V是正交系）<br/>
                  • E(γ) = Vᵀμ<br/>
                  • var(γ) = VᵀΣV<br/>
                  • V是特征向量 → PCA
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 14.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              14.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">单方向投影：鸢尾花两特征为例</h2>
              <p className="text-slate-500">Single Direction Projection: Iris Two Features</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节以鸢尾花数据<strong className="text-cyan-600">花萼长度、花萼宽度</strong>两特征为例讲解线性变换。<br/>
              我们首先看两个最简单的例子，将数据分别投影到横轴、纵轴。然后再看更一般的情况。
            </p>
          </div>

          {/* Interactive Component */}
          <SingleDirectionProjectionPlay />

          {/* 投影到x轴 */}
          <div className="mt-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📊 投影到x轴（图2）</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">数据说明</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>鸢尾花数据矩阵为X = [x₁, x₂]，对应随机变量为χ = [X₁, X₂]ᵀ。</p>
                  <p className="mt-2">如图2所示，将X投影到横轴，即：</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">数据投影（公式20）</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      y = Xv = X[1 0]ᵀ = x₁
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      投影结果就是花萼长度数据
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">随机变量投影（公式21）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      Y = vᵀχ = [1 0][X₁ X₂]ᵀ = X₁
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      随机变量Y就是X₁
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">统计量计算</div>
                <div className="text-sm text-blue-600 space-y-3">
                  <div className="bg-blue-50 rounded p-3">
                    <strong>X的质心（公式22）：</strong>
                    <div className="font-mono text-xs mt-1">
                      E(X) = [5.8433, 3.0573]ᵀ
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded p-3">
                    <strong>y的质心（公式23）：</strong>
                    <div className="font-mono text-xs mt-1">
                      E(y) = E(Xv) = [5.8433, 3.0573][1 0]ᵀ = 5.8433
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded p-3">
                    <strong>X的协方差矩阵（公式24）：</strong>
                    <div className="font-mono text-xs mt-1">
                      Σ_X = [[0.6856, -0.0424],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[-0.0424, 0.1899]]
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded p-3">
                    <strong>y的方差（公式25）：</strong>
                    <div className="font-mono text-xs mt-1">
                      var(y) = vᵀΣ_Xv<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [1 0][[0.6856, -0.0424],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[-0.0424, 0.1899]][1 0]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 0.6856
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-bold text-amber-700 mb-2 text-sm">马氏距离投影</div>
                <div className="text-xs text-amber-600 space-y-2">
                  <p>
                    注意，图2中椭圆代表<strong>马氏距离</strong>。<br/>
                    三个黑色旋转椭圆分别代表马氏距离为1、2、3。
                  </p>
                  <p className="mt-2">
                    将图2中三个椭圆也投影到横轴上，大家会发现得到的三条线段分别代表：<br/>
                    μ₁ ± σ₁、μ₁ ± 2σ₁、μ₁ ± 3σ₁
                  </p>
                  <div className="bg-white rounded p-2 mt-2">
                    <strong>这绝不是几何上的巧合！</strong><br/>
                    本章后续会展开讲解。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 投影到y轴 */}
          <div className="mt-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">📐 投影到y轴（图3）</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">投影公式</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>如图3所示，将X投影到纵轴，即：</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-bold text-pink-700 mb-2 text-sm">数据投影（公式26）</div>
                  <div className="text-xs text-pink-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      y = Xv = [x₁ x₂][0 1]ᵀ = x₂
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      投影结果就是花萼宽度数据
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">随机变量投影（公式27）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      Y = vᵀχ = [0 1][X₁ X₂]ᵀ = X₂
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      随机变量Y就是X₂
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">y的质心（公式28）</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      E(y) = E(Xv)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [5.8433, 3.0573][0 1]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 3.0573
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">y的方差（公式29）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      var(y) = vᵀΣ_Xv<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [0 1]Σ_X[0 1]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 0.1899
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 其他情况 */}
          <div className="mt-10 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">🔄 其他投影方向（图4-图7）</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">更多投影场景</div>
                <div className="text-sm text-indigo-600">
                  <p>图4~图7所示为其他四个投影场景，请大家自己分析。</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-indigo-50 rounded-lg p-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">图4：逆时针5°</div>
                  <div className="text-xs text-indigo-600 space-y-2">
                    <div className="bg-white rounded p-2">
                      v = [cos(5°), sin(5°)]ᵀ<br/>
                      v ≈ [0.996, 0.087]ᵀ
                    </div>
                    <div className="bg-white rounded p-2">
                      略微倾斜，接近x轴方向
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">图5：逆时针45°</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-2">
                      v = [cos(45°), sin(45°)]ᵀ<br/>
                      v ≈ [0.707, 0.707]ᵀ
                    </div>
                    <div className="bg-white rounded p-2">
                      对角方向，X₁和X₂等权重
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">图6：逆时针75°</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-white rounded p-2">
                      v = [cos(75°), sin(75°)]ᵀ<br/>
                      v ≈ [0.259, 0.966]ᵀ
                    </div>
                    <div className="bg-white rounded p-2">
                      接近y轴，更偏向花萼宽度<br/>
                      μ_Y = 4.466（示例值）
                    </div>
                  </div>
                </div>

                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">图7：逆时针-5°</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <div className="bg-white rounded p-2">
                      v = [cos(-5°), sin(-5°)]ᵀ<br/>
                      v ≈ [0.996, -0.087]ᵀ
                    </div>
                    <div className="bg-white rounded p-2">
                      顺时针倾斜，负角度示例
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">一般投影公式</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>对于任意角度θ，投影向量为：</p>
                  <div className="bg-indigo-50 rounded p-3 font-mono text-sm">
                    v = [cos(θ), sin(θ)]ᵀ
                  </div>
                  <p className="mt-2">投影后的统计量：</p>
                  <div className="bg-indigo-50 rounded p-3 font-mono text-xs">
                    E(Y) = vᵀμ = cos(θ)·μ₁ + sin(θ)·μ₂<br/>
                    var(Y) = vᵀΣv<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= cos²(θ)·σ₁² + sin²(θ)·σ₂²<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+ 2cos(θ)sin(θ)·cov(X₁,X₂)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Python代码 */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                代码 <span className="text-green-400">Bk5_Ch14_01.py</span> 绘制图2~图7。
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 14.3 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">投影到x轴</div>
                <div className="text-xs text-slate-600">
                  • v = [1, 0]ᵀ<br/>
                  • Y = X₁（花萼长度）<br/>
                  • E(Y) = 5.8433<br/>
                  • var(Y) = 0.6856
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">投影到y轴</div>
                <div className="text-xs text-slate-600">
                  • v = [0, 1]ᵀ<br/>
                  • Y = X₂（花萼宽度）<br/>
                  • E(Y) = 3.0573<br/>
                  • var(Y) = 0.1899
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">任意方向</div>
                <div className="text-xs text-slate-600">
                  • v = [cos(θ), sin(θ)]ᵀ<br/>
                  • E(Y) = vᵀμ<br/>
                  • var(Y) = vᵀΣv<br/>
                  • 6个示例（图2-7）
                </div>
              </div>
            </div>

            <div className="mt-4 bg-amber-100 rounded-lg p-4">
              <div className="font-bold text-amber-800 mb-2 text-sm">🎯 重要观察</div>
              <div className="text-xs text-amber-700">
                椭圆（马氏距离d=1,2,3）投影到投影轴上，得到的线段对应μ_Y ± dσ_Y。<br/>
                这揭示了马氏距离与投影方差之间的深刻联系！
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 14.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              14.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">正交系投影：鸢尾花两特征为例</h2>
              <p className="text-slate-500">Orthogonal Projection: Iris Two Features</p>
            </div>
          </div>

          {/* Interactive Component */}
          <OrthogonalProjectionPlay />
          
          {/* 补充教材样式的正交系投影图（14.4 补充） */}
          <div className="mt-6">
            <OrthogonalProjectionFigurePlay />
          </div>

          {/* 正交系定义 */}
          <div className="mt-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">📐 正交系定义</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">正交系V（公式30）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>给定正交系V：</p>
                  <div className="bg-indigo-50 rounded p-3 font-mono text-sm text-center">
                    V = [[cos(θ), -sin(θ)],<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[sin(θ), cos(θ)]]
                  </div>
                  <p className="text-xs mt-2">
                    这是一个旋转矩阵，VᵀV = I（正交矩阵）
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">数据投影（公式31-32）</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <p>如图8所示，数据X可以投影到正交系V中得到数据Y：</p>
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      Y = XV
                    </div>
                    <p className="mt-2">展开上式得到：</p>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      [y₁ y₂] = X[v₁ v₂]<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [Xv₁ Xv₂]
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">随机变量投影（公式33-34）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <p>随机变量χ = [X₁, X₂]ᵀ投影到V得到γ = [Y₁, Y₂]ᵀ：</p>
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      γ = Vᵀχ
                    </div>
                    <p className="mt-2">展开上式得到：</p>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      [Y₁ Y₂]ᵀ = Vᵀχ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [v₁ᵀχ v₂ᵀχ]ᵀ
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-bold text-amber-700 mb-2 text-sm">⚠️ 注意</div>
                <div className="text-xs text-amber-600">
                  注意比较(31)和(33)的<strong>转置关系</strong>。<br/>
                  数据矩阵：Y = XV（右乘）<br/>
                  随机向量：γ = Vᵀχ（左乘转置）
                </div>
              </div>
            </div>
          </div>

          {/* 向第一方向投影 */}
          <div className="mt-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📊 向第一方向投影</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">v₁定义（公式35）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>先考虑X向v₁投影：</p>
                  <div className="bg-blue-50 rounded p-3 font-mono text-sm text-center">
                    v₁ = [cos(θ), sin(θ)]ᵀ
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">数据投影（公式36）</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      y₁ = Xv₁
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">随机变量（公式37）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Y₁ = [X₁ X₂]v₁<br/>
                      &nbsp;&nbsp;&nbsp;= [X₁ X₂][cos(θ) sin(θ)]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;= cos(θ)X₁ + sin(θ)X₂
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">Y₁的质心（公式38）</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      E(Y₁) = E(Xv₁)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [5.8433 3.0573][cos(θ) sin(θ)]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 3.0573sin(θ) + 5.8433cos(θ)
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">Y₁的方差（公式39）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-[10px]">
                      var(Y₁) = v₁ᵀΣ_Xv₁<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [cos(θ) sin(θ)]Σ_X[cos(θ) sin(θ)]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= -0.0424sin(2θ) + 0.2478cos(2θ)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+ 0.4378
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 向第二方向投影 */}
          <div className="mt-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">📐 向第二方向投影</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">v₂定义（公式40）</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>同理，给定v₂：</p>
                  <div className="bg-purple-50 rounded p-3 font-mono text-sm text-center">
                    v₂ = [-sin(θ), cos(θ)]ᵀ
                  </div>
                  <p className="text-xs mt-2">
                    注意：v₁和v₂正交，v₁ᵀv₂ = 0
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-bold text-pink-700 mb-2 text-sm">数据投影（公式41）</div>
                  <div className="text-xs text-pink-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm">
                      y₂ = Xv₂
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">随机变量（公式42）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Y₂ = [X₁ X₂]v₂<br/>
                      &nbsp;&nbsp;&nbsp;= [X₁ X₂][-sin(θ) cos(θ)]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;= -sin(θ)X₁ + cos(θ)X₂
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">Y₂的质心（公式43）</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      E(Y₂) = E(Xv₂)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [5.8433 3.0573][-sin(θ) cos(θ)]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= -5.8433sin(θ) + 3.0573cos(θ)
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">Y₂的方差（公式44）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-[10px]">
                      var(Y₂) = v₂ᵀΣ_Xv₂<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [-sin(θ) cos(θ)]Σ_X[-sin(θ) cos(θ)]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 0.0424sin(2θ) - 0.2478cos(2θ)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+ 0.4378
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 协方差 */}
          <div className="mt-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">🔗 协方差</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">Y₁和Y₂的协方差（公式45）</div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="bg-green-50 rounded p-3 font-mono text-xs">
                    cov(Y₁, Y₂) = v₁ᵀΣ_Xv₂<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [cos(θ) sin(θ)]Σ_X[-sin(θ) cos(θ)]ᵀ<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= -0.2478sin(2θ) - 0.0424cos(2θ)
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">三角函数关系</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>利用如下三角函数关系：</p>
                  <div className="bg-green-50 rounded p-3 font-mono text-xs">
                    sin(2θ) = 2sin(θ)cos(θ)<br/>
                    cos(2θ) = cos²(θ) - sin²(θ)
                  </div>
                  <p className="mt-2 text-xs">
                    我们可以进一步整理(38)、(39)、(43)、(44)、(45)，这部分推导交给大家完成。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 方差之和 */}
          <div className="mt-10 bg-amber-50 rounded-lg p-6 border-2 border-amber-400">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">🎯 重要性质：方差之和为定值</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">方差和公式（公式48）</div>
                <div className="text-sm text-amber-600 space-y-2">
                  <p>如图9所示，期望、方差、协方差随θ变化。<br/>
                  请大家特别注意Y₁和Y₂的方差之和为定值，即：</p>
                  <div className="bg-amber-50 rounded p-4 font-mono text-xs">
                    var(Y₁) + var(Y₂)<br/>
                    = [-0.0424sin(2θ) + 0.2478cos(2θ) + 0.4378]<br/>
                    &nbsp;&nbsp;+ [0.0424sin(2θ) - 0.2478cos(2θ) + 0.4378]<br/>
                    = 0.8756
                  </div>
                  <div className="bg-white rounded p-3 mt-3">
                    <strong>重要结论：</strong><br/>
                    无论θ取何值，var(Y₁) + var(Y₂)始终等于0.8756<br/>
                    这个值恰好等于原协方差矩阵的<strong>迹</strong>：tr(Σ_X) = σ₁² + σ₂² = 0.6856 + 0.1899 = 0.8756
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded-lg p-4">
                <div className="font-bold text-indigo-700 mb-2 text-sm">📚 理论联系</div>
                <div className="text-xs text-indigo-600">
                  以上内容实际上解释了鸢尾花书《矩阵力量》第18章中看到的曲线趋势。
                </div>
              </div>
            </div>
          </div>

          {/* 协方差矩阵 */}
          <div className="mt-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">📊 协方差矩阵Σ_γ</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">γ的协方差矩阵（公式49）</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>γ = [Y₁, Y₂]ᵀ的协方差矩阵Σ_γ为：</p>
                  <div className="bg-indigo-50 rounded p-3 font-mono text-sm text-center">
                    var(γ) = Σ_γ = VᵀΣ_XV
                  </div>
                  <div className="bg-white rounded p-3 mt-2 font-mono text-xs">
                    Σ_γ = [[var(Y₁), cov(Y₁,Y₂)],<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[cov(Y₁,Y₂), var(Y₂)]]
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">图10：协方差矩阵可视化</div>
                <div className="text-sm text-indigo-600">
                  <p>图10所示为当θ取不同值时，协方差矩阵Σ_γ的三种不同可视化方案的变化情况。</p>
                </div>
              </div>

              <div className="bg-red-50 rounded-lg p-4 border-2 border-red-400">
                <div className="font-bold text-red-700 mb-2 text-sm">⭐ 特殊角度：PCA</div>
                <div className="text-xs text-red-600 space-y-2">
                  <p>
                    特别地，如图10(b)所示，当<strong>θ约为-4.85度</strong>时，<br/>
                    协方差矩阵Σ_γ为<strong>对角方阵</strong>。
                  </p>
                  <div className="bg-white rounded p-3 mt-2">
                    <strong>这意味着：</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>Y₁和Y₂的<strong>相关性系数为0</strong></li>
                      <li>两个投影方向<strong>完全不相关</strong></li>
                      <li>这就是<strong>主成分分析（PCA）</strong>的核心！</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2 text-sm">方差极值</div>
                <div className="text-xs text-blue-600 space-y-2">
                  <p>在图9中，我们可以发现，当θ约为-4.85度时：</p>
                  <div className="bg-white rounded p-3 mt-2">
                    <ul className="list-disc list-inside space-y-1">
                      <li><strong>var(Y₁)</strong>取得<strong>最大值</strong></li>
                      <li><strong>var(Y₂)</strong>取得<strong>最小值</strong></li>
                    </ul>
                  </div>
                  <p className="mt-2">
                    如图11所示为数据矩阵在这个正交坐标系中投影的结果。<br/>
                    这一点对于本章后续要讲解的<strong>主成分分析</strong>非常重要。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 14.4 关键要点总结</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">正交系投影</div>
                <div className="text-xs text-slate-600">
                  • V = [[cos(θ), -sin(θ)], [sin(θ), cos(θ)]]<br/>
                  • 数据：Y = XV<br/>
                  • 随机变量：γ = Vᵀχ<br/>
                  • 两个正交方向同时投影
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">第一方向投影</div>
                <div className="text-xs text-slate-600">
                  • v₁ = [cos(θ), sin(θ)]ᵀ<br/>
                  • Y₁ = cos(θ)X₁ + sin(θ)X₂<br/>
                  • E(Y₁) = 3.0573sin(θ) + 5.8433cos(θ)<br/>
                  • var(Y₁) = -0.0424sin(2θ) + 0.2478cos(2θ) + 0.4378
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">第二方向投影</div>
                <div className="text-xs text-slate-600">
                  • v₂ = [-sin(θ), cos(θ)]ᵀ<br/>
                  • Y₂ = -sin(θ)X₁ + cos(θ)X₂<br/>
                  • E(Y₂) = -5.8433sin(θ) + 3.0573cos(θ)<br/>
                  • var(Y₂) = 0.0424sin(2θ) - 0.2478cos(2θ) + 0.4378
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">协方差与方差和</div>
                <div className="text-xs text-slate-600">
                  • cov(Y₁,Y₂) = -0.2478sin(2θ) - 0.0424cos(2θ)<br/>
                  • var(Y₁) + var(Y₂) = 0.8756（常数）<br/>
                  • 等于tr(Σ_X)，旋转不变<br/>
                  • Σ_γ = VᵀΣ_XV
                </div>
              </div>
            </div>

            <div className="mt-4 bg-red-100 rounded-lg p-4">
              <div className="font-bold text-red-800 mb-2 text-sm">🎯 PCA关键角度</div>
              <div className="text-xs text-red-700">
                θ ≈ -4.85°时：<br/>
                • Σ_γ对角化，cov(Y₁,Y₂) = 0<br/>
                • var(Y₁)最大，var(Y₂)最小<br/>
                • 这就是主成分分析的核心思想！
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 14.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
              14.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">以椭圆投影为视角看线性变换</h2>
              <p className="text-slate-500">Linear Transformation from Ellipse Projection Perspective</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节将从<strong className="text-pink-600">椭圆投影</strong>视角理解随机变量的线性转换。
            </p>
          </div>

          {/* Interactive Component */}
          <EllipseProjectionPlay />

          {/* "正"矩形 */}
          <div className="mt-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📐 "正"矩形（图12）</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">与椭圆相切的矩形</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>
                    如图12所示，三个"正"矩形的四条边分别和马氏距离为1、2、3的椭圆相切。<br/>
                    其中，和马氏距离为1的矩形相切的矩形的长、宽分别为<strong>2σ₁、2σ₂</strong>。
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">矩形面积</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <p>上一章提到过，图12中这个大矩形的面积为：</p>
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      面积 = 4σ₁σ₂
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">对角线长度</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <p>矩形对角线长度为：</p>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      对角线 = √(σ₁² + σ₂²)
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-bold text-amber-700 mb-2 text-sm">1/4矩形（阴影区域）</div>
                <div className="text-xs text-amber-600 space-y-2">
                  <p>上一章特别强调图12中阴影区域对应的1/4矩形。</p>
                  <div className="bg-white rounded p-3 mt-2">
                    <strong>1/4矩形的面积：</strong> σ₁σ₂
                  </div>
                  <div className="bg-white rounded p-3 mt-2">
                    <strong>1/4矩形对角线长度：</strong> √(σ₁² + σ₂²)<br/>
                    这个值是其协方差迹的平方根：√tr(Σ) = √(σ₁² + σ₂²)
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-4">
                <div className="font-bold text-indigo-700 mb-2 text-sm">矩形边的位置</div>
                <div className="text-xs text-indigo-600 space-y-2">
                  <p>根据本章有关随机变量线性变换内容，如图12所示：</p>
                  <div className="grid md:grid-cols-2 gap-2 mt-2">
                    <div className="bg-white rounded p-3">
                      <strong>三个矩形"长边"所在位置：</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>μ₁ ± σ₁</li>
                        <li>μ₁ ± 2σ₁</li>
                        <li>μ₁ ± 3σ₁</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>"宽边"所在位置：</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>μ₂ ± σ₂</li>
                        <li>μ₂ ± 2σ₂</li>
                        <li>μ₂ ± 3σ₂</li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-red-100 rounded p-3 mt-2">
                    <strong>这并不是巧合！</strong><br/>
                    本节后续将用数学工具加以证明。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* "主轴"矩形 */}
          <div className="mt-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">🔄 "主轴"矩形（图13-14）</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">无数个旋转矩形（图13）</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    如图13所示，和马氏距离为1的椭圆相切的矩形有<strong>无数个</strong>。<br/>
                    观察这些矩形，大家能够发现它们的顶点位于正圆之上。
                  </p>
                  <div className="bg-purple-50 rounded p-3 mt-2">
                    <strong>重要性质：</strong><br/>
                    这意味着这些矩形的<strong>对角线长度相同</strong>，都是 2√(λ₁ + λ₂)。
                  </div>
                  <div className="bg-amber-100 rounded p-2 mt-2 text-xs">
                    想要证明这个观察，需要用到矩阵迹的性质，证明留给大家自行完成。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">"主轴"矩形定义（图14）</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    除了图12中的"正"矩形之外，还有一个"旋转"矩形特别值得我们关注。<br/>
                    这就是图14所示的<strong>"主轴"矩形</strong>。
                  </p>
                  <div className="bg-white rounded p-3 mt-2">
                    <strong>为什么叫"主轴"矩形？</strong><br/>
                    因为这个矩形的四条边<strong>平行于椭圆的两条主轴</strong>（长轴、短轴）。
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-4">
                <div className="font-bold text-indigo-700 mb-2 text-sm">数学工具：特征值分解</div>
                <div className="text-xs text-indigo-600 space-y-2">
                  <p>
                    而<strong>特征值分解协方差矩阵</strong>就是获得椭圆主轴方向、长轴长度、短轴长度的数学工具。
                  </p>
                  <div className="bg-white rounded p-3 mt-2">
                    请大家根据上一章内容自行分析图14中和马氏距离为1椭圆相切的"主轴"矩形的几何特征。
                  </div>
                  <div className="bg-white rounded p-3 mt-2">
                    请大家回忆协方差特征值分解得到的特征值和投影获得的两个分布的<strong>方差、标准差</strong>关系。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 椭圆切线 */}
          <div className="mt-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">📏 椭圆切线（图15）</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">问题：如何绘制旋转矩形？</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>大家可能好奇如何绘制图13这组旋转矩形。</p>
                  <p className="mt-2">
                    如图15所示，首先，计算椭圆圆心μ和椭圆上任意一点p切线的距离h。<br/>
                    <strong>2h</strong>就是矩形一条边长度。
                  </p>
                  <p className="mt-2">
                    而切线的梯度向量n可以用来定位矩形的旋转角度。<br/>
                    然后，根据矩形的对角线长度为2√(λ₁+λ₂)，我们便得到矩形另外一条边的长度。
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2 text-sm">问题：如何计算距离h和梯度向量n？</div>
                <div className="text-xs text-blue-600">
                  <p>我们在《矩阵力量》第20章介绍过如何求解椭圆切线。</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">图15中椭圆的解析式（公式50）</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      (x - μ)ᵀΣ⁻¹(x - μ) - 1 = 0
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">p在椭圆上（公式51）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      (p - μ)ᵀΣ⁻¹(p - μ) - 1 = 0
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 rounded-lg p-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">定义函数f(x)（公式52）</div>
                  <div className="text-xs text-indigo-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      f(x) = (x - μ)ᵀΣ⁻¹(x - μ) - 1 = 0
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">梯度向量n（公式53-54）</div>
                  <div className="text-xs text-amber-600 space-y-2">
                    <p>f(x)对x求偏导便得到梯度向量n：</p>
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      n = ∇f(x) = 2Σ⁻¹(x - μ)  (53)
                    </div>
                    <p className="mt-2">也就是说，图13中椭圆上p点处切线的法向量为：</p>
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      n = 2Σ⁻¹(p - μ)  (54)
                    </div>
                    <div className="bg-amber-100 rounded p-2 mt-2 text-xs">
                      上式用到了《矩阵力量》第17章的多元微分。
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">距离h的计算</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <p>
                      切点p和椭圆圆心μ的距离向量p - μ，对应图13中的绿色箭头。<br/>
                      而距离h就是向量p - μ在梯度向量n上的<strong>标量投影</strong>。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-100 rounded-lg p-4">
                <div className="font-bold text-slate-700 mb-2 text-sm">💻 编程练习</div>
                <div className="text-xs text-slate-600">
                  <p>有了以上推导，请大家自行编写代码绘制图14。</p>
                  <p className="mt-2">《可视之美》一册详细讲解过这段可视化代码。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 14.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              14.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">主成分分析：换个视角看数据</h2>
              <p className="text-slate-500">Principal Component Analysis: A New Perspective</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              下面以<strong className="text-green-600">鸢尾花数据</strong>作为原始数据，<br/>
              从随机变量的线性变换角度理解<strong className="text-green-600">主成分分析</strong>。
            </p>
          </div>

          {/* Interactive PCA Component */}
          <PCAProjectionPlay />

          {/* 数据中心化和投影 */}
          <div className="mt-10 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">📊 数据中心化和投影</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">步骤1：数据中心化</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <p>
                    首先将鸢尾花花萼长度、花萼宽度数据中心化，即获得：
                  </p>
                  <div className="bg-cyan-50 rounded p-3 font-mono text-sm text-center">
                    X_c = X - E(X)
                  </div>
                  <p className="mt-2">
                    图16所示为中心化数据的散点图。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">步骤2：投影到正交系</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <p>
                    将数据投影到角度为逆时针30度的正交系V = [v₁, v₂]中。<br/>
                    如前文所述，数据投影到正交系中好比在V中观察数据，如图17所示。
                  </p>
                  <p className="mt-2">
                    在V中，我们看到代表协方差矩阵的椭圆发生了明显旋转。<br/>
                    在v₁和v₂方向上，我们可以求得投影数据的分布情况。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 多组投影角度 */}
          <div className="mt-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">🔄 多组投影角度示例</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">不同角度的投影</div>
                <div className="text-sm text-indigo-600">
                  <p>图18~图23所示为其他3组投影角度。</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">图16-17：30°旋转</div>
                  <div className="text-xs text-blue-600">
                    正交系逆时针30度<br/>
                    数据顺时针旋转30度
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">图18-19：45°旋转</div>
                  <div className="text-xs text-purple-600">
                    正交系逆时针45度<br/>
                    数据顺时针旋转45度
                  </div>
                </div>

                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">图20-21：-30°旋转</div>
                  <div className="text-xs text-cyan-600">
                    正交系逆时针-30度<br/>
                    数据顺时针旋转-30度
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4 border-2 border-red-400">
                  <div className="font-bold text-red-700 mb-2 text-sm">⭐ 图22-23：-4.85°旋转</div>
                  <div className="text-xs text-red-600">
                    <strong>最优化角度！</strong><br/>
                    正交系逆时针-4.85度<br/>
                    数据顺时针旋转-4.85度
                  </div>
                </div>
              </div>

              <div className="bg-red-50 rounded-lg p-4 border-2 border-red-400">
                <div className="font-bold text-red-700 mb-2 text-sm">🎯 PCA角度</div>
                <div className="text-xs text-red-600 space-y-2">
                  <p>
                    请大家格外注意<strong>图22和图23</strong>，这就是前文说的最优化角度。
                  </p>
                  <div className="bg-white rounded p-3 mt-2">
                    这两幅图中的<strong>v₁和v₂</strong>分别为<br/>
                    <strong className="text-lg">第一、第二主成分方向</strong>。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PCA理论说明 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📚</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">理论深入</h4>
                <div className="text-amber-900/80 text-sm space-y-2">
                  <p>
                    本章仅仅从随机变量的线性函数角度介绍主成分分析，<br/>
                    本书<strong>第25章</strong>将深入介绍主成分分析。
                  </p>
                  <p className="mt-2">
                    《矩阵力量》第25章介绍过，<br/>
                    特征值分解协方差矩阵仅仅是主成分分析<strong>六条基本技术路径之一</strong>，<br/>
                    《数据有道》还会介绍其他路径，并做区分。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 章节总结 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 第14章总结</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-slate-700 space-y-3">
                <p>
                  随机变量的函数是指一个或多个随机变量组成的函数，其值也是一个随机变量。<br/>
                  它们可以用来描述随机变量之间的关系或随机事件的性质。
                </p>
                <p>
                  随机变量的函数在概率论和统计学中都有广泛的应用，<br/>
                  例如用于建立概率模型、描述随机事件的分布和性质、进行概率推断和预测等。
                </p>
                <p>
                  这一章，我们特别关注的是<strong className="text-blue-700">随机变量的线性变换</strong>。<br/>
                  这是指将一个随机变量通过一个线性函数转化为另一个随机变量的过程，<br/>
                  相当于线性代数中的<strong>仿射变换</strong>。
                </p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <div className="font-bold text-blue-700 mb-2 text-sm">应用领域</div>
              <div className="text-xs text-blue-600">
                <p>
                  随机变量的线性变换在统计学和概率论中经常被用来描述随机变量之间的关系，例如：
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li><strong>线性回归模型</strong></li>
                  <li><strong>协方差矩阵</strong></li>
                  <li><strong>主成分分析</strong></li>
                </ul>
                <p className="mt-2">
                  通过线性变换，可以将随机变量从原始空间中转换到一个新的空间，<br/>
                  从而发现不同随机变量之间的联系和规律。
                </p>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4 mt-4">
              <div className="font-bold text-purple-700 mb-2 text-sm">🔑 核心视角</div>
              <div className="text-xs text-purple-600">
                <p>
                  请大家特别重视通过<strong>投影</strong>、<strong>椭圆</strong>视角理解随机变量的线性变换。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch13" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第13章 协方差矩阵
          </Link>
          <Link href="/book5/ch15" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            第15章 →
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 py-8 mt-16">
        <div className="max-w-4xl mx-auto px-6 text-center text-slate-600 text-sm">
          <p className="mb-2">本PDF文件为作者草稿，发布目的为方便读者在移动终端学习，终稿内容以清华大学出版社纸质出版物为准。</p>
          <p className="mb-2">版权归清华大学出版社所有，请勿商用，引用请注明出处。</p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="https://github.com/Visualize-ML" className="text-blue-600 hover:text-blue-500">GitHub</a>
            <a href="https://space.bilibili.com/513194466" className="text-blue-600 hover:text-blue-500">B站视频</a>
            <a href="mailto:jiang.visualize.ml@gmail.com" className="text-blue-600 hover:text-blue-500">联系作者</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
