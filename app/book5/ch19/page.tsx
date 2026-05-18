'use client';
import Link from 'next/link';
import BivariateLikelihood3DPlay from '@/components/books/book5/viz/BivariateLikelihood3DPlay';
import BivariateJoint3DPlay from '@/components/books/book5/viz/BivariateJoint3DPlay';
import BivariateEvidence3DPlay from '@/components/books/book5/viz/BivariateEvidence3DPlay';
import BivariatePosterior3DPlay from '@/components/books/book5/viz/BivariatePosterior3DPlay';
import IndependenceVsConditionalPlay from '@/components/books/book5/viz/IndependenceVsConditionalPlay';

export default function Chapter19() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">第19章 贝叶斯分类进阶</h1>
          <p className="text-xl text-indigo-100">Dive into Bayesian Classification</p>
          <p className="text-lg text-indigo-200 mt-4">
            计算后验概率，利用花萼长度和宽度分类鸢尾花
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Quote */}
        <div className="mb-12 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-2xl p-8 border-l-4 border-indigo-400">
          <div className="flex items-start gap-4">
            <span className="text-4xl">💪</span>
            <div>
              <p className="text-lg text-slate-700 italic mb-2">
                "杀不死你的，会让你更强大。"
              </p>
              <p className="text-sm text-slate-600 italic mb-2">
                "What doesn't kill you, makes you stronger."
              </p>
              <p className="text-sm text-slate-500">
                —— 弗里德里希 · 尼采 (Friedrich Nietzsche) | 德国哲学家 | 1844 ~ 1900
              </p>
            </div>
          </div>
        </div>

        {/* Python Tools */}
        <div className="mb-12 bg-slate-800 rounded-xl p-6">
          <h3 className="text-white font-bold mb-4 text-lg">🐍 Python工具箱</h3>
          <div className="space-y-2 text-slate-200 text-sm font-mono">
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">matplotlib.pyplot.contour3D()</code>
                <span className="text-slate-400 ml-2">绘制三维等高线图</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">matplotlib.pyplot.contourf()</code>
                <span className="text-slate-400 ml-2">绘制平面填充等高线</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">matplotlib.pyplot.fill_between()</code>
                <span className="text-slate-400 ml-2">区域填充颜色</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">matplotlib.pyplot.plot_wireframe()</code>
                <span className="text-slate-400 ml-2">绘制线框图</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">matplotlib.pyplot.scatter()</code>
                <span className="text-slate-400 ml-2">绘制散点图</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">scipy.stats.gaussian_kde()</code>
                <span className="text-slate-400 ml-2">高斯核密度估计</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <div>
                <code className="text-yellow-300">numpy.outer()</code>
                <span className="text-slate-400 ml-2">计算外积，张量积</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter Introduction */}
        <div className="mb-12 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-300">
          <div className="flex items-start gap-3">
            <span className="text-3xl">📚</span>
            <div>
              <h3 className="text-lg font-bold text-cyan-800 mb-3">本章概述</h3>
              <div className="bg-white rounded-lg p-4 text-sm text-cyan-700 space-y-2">
                <p>
                  本章也是采用<strong>鸢尾花数据</strong>对鸢尾花分类进行预测；
                  不同的是，本章采用<strong className="text-indigo-600">花萼长度、花萼宽度两个特征</strong>，
                  相当于上一章贝叶斯分类的<strong className="text-indigo-600">"升维"</strong>。
                </p>
                <p>
                  本章和上一章的编排类似，请大家<strong>对照阅读</strong>；
                  因此，这两章也<strong>共享一个知识导图</strong>。
                </p>
                <div className="bg-cyan-50 rounded p-3 text-xs">
                  <strong>关键变化：</strong><br/>
                  • 第18章：一维特征 (x) → 一维KDE<br/>
                  • 第19章：二维特征 (x₁, x₂) → 二维KDE<br/>
                  • 从曲线到曲面<br/>
                  • 从平面到三维空间
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 19.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              19.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">似然概率：给定分类条件下的概率密度</h2>
              <p className="text-slate-500">Likelihood: Conditional Probability Density</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              为了估算 <strong className="text-indigo-600">f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁)</strong>，
              首先提取标签为 <strong>C₁ (Setosa)</strong> 的50个样本，
              根据样本所在具体位置利用<strong>高斯KDE</strong>估计 f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁)。
            </p>
          </div>

          {/* Interactive Component */}
          <BivariateLikelihood3DPlay />

          {/* Detailed Explanation */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🎲 似然概率PDF曲面特性</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                <strong>图1分析：f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁) 曲面</strong>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">几何特性</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • <strong>体积 = 1</strong><br/>
                    • 曲面与水平面包裹的几何体<br/>
                    • 需要二重积分计算概率<br/>
                    • 高度表示概率密度
                  </div>
                </div>

                <div className="bg-indigo-50 rounded p-4">
                  <div className="font-bold text-indigo-800 mb-2 text-sm">C₁数据分布</div>
                  <div className="text-xs text-indigo-700 space-y-1">
                    • <strong>花萼长度</strong>：4.5 ~ 5.5 cm<br/>
                    • <strong>花萼宽度</strong>：3 ~ 4 cm<br/>
                    • 这个区域曲面高度最高<br/>
                    • 即可能性最大
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded p-3 text-xs text-blue-800">
                <strong>💡 关键概念：</strong><br/>
                • <strong>条件概率密度</strong>：给定类别C₁，花萼长度x₁和宽度x₂的联合分布<br/>
                • <strong>二重积分</strong>：对f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁)进行二重积分得到概率<br/>
                • <strong>偏积分</strong>：对f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁)"偏积分"得到条件边缘概率密度 f<sub>X₁|Y</sub>(x₁|C₁) 或 f<sub>X₂|Y</sub>(x₂|C₁)
              </div>
            </div>
          </div>

          {/* Three Class Comparison */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📊 三个类别的似然概率曲面</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-red-50 rounded p-4 border-l-4 border-red-400">
                  <div className="font-bold text-red-800 mb-2 text-sm">图1：C₁ (Setosa)</div>
                  <div className="text-xs text-red-700 space-y-1">
                    • 花萼长度：较短<br/>
                    • 花萼宽度：较宽<br/>
                    • 峰值位置明显<br/>
                    • 与其他类别分离
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-2 text-sm">图2：C₂ (Versicolor)</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 花萼长度：中等<br/>
                    • 花萼宽度：中等<br/>
                    • 峰值在中间区域<br/>
                    • 与C₃有重叠
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4 border-l-4 border-purple-400">
                  <div className="font-bold text-purple-800 mb-2 text-sm">图3：C₃ (Virginica)</div>
                  <div className="text-xs text-purple-700 space-y-1">
                    • 花萼长度：较长<br/>
                    • 花萼宽度：中等<br/>
                    • Volume = 1 标注<br/>
                    • 与C₂有重叠
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                <strong>📐 数学性质总结：</strong><br/>
                • 每个类别的似然概率曲面都满足：∬ f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) dx₁dx₂ = 1<br/>
                • 曲面高度反映在该位置观测到数据的可能性<br/>
                • 三个曲面的峰值位置不同，反映了三个类别在特征空间中的分布差异
              </div>
            </div>
          </div>

          {/* Figure 4: Comparison */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">🗺️ 图4：比较三个似然概率曲面（平面等高线）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-700">
                图4比较 f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁)、f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₂)、f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₃) 
                三个似然概率<strong>平面等高线</strong>。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded p-4">
                  <div className="font-bold text-teal-800 mb-2 text-sm">等高线的意义</div>
                  <div className="text-xs text-teal-700 space-y-1">
                    • 将3D曲面投影到平面<br/>
                    • 每条等高线代表相同高度<br/>
                    • 密集区域概率密度高<br/>
                    • 便于观察分布重叠
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">三类对比观察</div>
                  <div className="text-xs text-cyan-700 space-y-1">
                    • C₁在左上角（短且宽）<br/>
                    • C₂在中间区域<br/>
                    • C₃在右侧（长且中等）<br/>
                    • C₂和C₃有重叠区域
                  </div>
                </div>
              </div>

              <div className="bg-teal-100 rounded p-3 text-xs text-teal-800">
                <strong>🔍 关键观察：</strong><br/>
                通过等高线可以清楚地看到三个类别在二维特征空间中的分布情况。
                C₁与C₂、C₃分离较好，而C₂和C₃之间有一定重叠，这为后续分类决策提供了直观的几何解释。
              </div>
            </div>
          </div>

          {/* Connection to Chapter 6 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <div className="flex items-start gap-3">
              <span className="text-3xl">📖</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2 text-lg">回顾与链接</h4>
                <div className="bg-white rounded-lg p-4 text-sm text-amber-700 space-y-2">
                  <p>
                    本书<strong>第6章</strong>还给出过条件概率 
                    f<sub>X₁,X₂|Y</sub>(x₁,x₂|y=C₁) <strong>平面等高线</strong>和<strong>条件边缘概率密度曲线</strong>，
                    请大家回顾。
                  </p>
                  <div className="bg-amber-50 rounded p-3 text-xs">
                    <strong>知识串联：</strong><br/>
                    • 第6章：条件概率的基础概念<br/>
                    • 第17章：KDE方法原理<br/>
                    • 第18章：一维贝叶斯分类<br/>
                    • 第19章：二维贝叶斯分类（升维）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bayesian Theorem Connection */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">🔗 贝叶斯定理连接</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-indigo-700">
                本章计算<strong>先验概率</strong>的方式和上一章完全一致，请大家回顾。
                然后利用贝叶斯定理，根据<strong>似然概率</strong>和<strong>先验概率</strong>就可以计算
                <strong>联合概率</strong>和<strong>证据因子</strong>。
              </div>

              <div className="bg-indigo-50 rounded p-4">
                <div className="font-mono text-center text-sm space-y-2">
                  <div>后验概率 = (似然概率 × 先验概率) / 证据因子</div>
                  <div className="text-xs text-indigo-600">
                    f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂) = [f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)] / f<sub>X₁,X₂</sub>(x₁,x₂)
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-blue-50 rounded p-3 text-center">
                  <strong className="text-blue-800">第18章（一维）</strong><br/>
                  <span className="text-blue-600">f<sub>Y|X</sub>(C<sub>k</sub>|x)</span>
                </div>
                <div className="bg-indigo-50 rounded p-3 text-center">
                  <strong className="text-indigo-800">第19章（二维）</strong><br/>
                  <span className="text-indigo-600">f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 19.1 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">二维KDE</div>
                <div className="text-xs text-slate-600">
                  • 两个特征：x₁和x₂<br/>
                  • 高斯核密度估计<br/>
                  • 3D曲面可视化<br/>
                  • 体积为1
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">三类对比</div>
                <div className="text-xs text-slate-600">
                  • C₁、C₂、C₃曲面<br/>
                  • 平面等高线投影<br/>
                  • 分布区域差异<br/>
                  • 重叠与分离
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4">
              <div className="font-bold text-indigo-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-indigo-700">
                • <strong>图1-3</strong>：三个似然概率3D曲面，展示各类别在二维特征空间的分布<br/>
                • <strong>图4</strong>：平面等高线对比，直观展示三类区域重叠情况<br/>
                • <strong>升维</strong>：从一维到二维，从曲线到曲面，从平面到三维空间<br/>
                • <strong>体积=1</strong>：每个似然概率曲面与水平面包裹的几何体体积为1<br/>
                • <strong>偏积分</strong>：可得到条件边缘概率密度<br/>
                • <strong>下一节</strong>：将讨论联合概率曲面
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

        {/* Section 19.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              19.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">联合概率：可以作为分类标准</h2>
              <p className="text-slate-500">Joint Probability: Classification Criterion</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              联合概率 <strong className="text-purple-600">f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>)</strong> 
              描述三个事件 <strong>X₁=x₁</strong>、<strong>X₂=x₂</strong>、<strong>Y=C<sub>k</sub></strong> 
              同时发生的可能性。
            </p>
            <p className="text-slate-600">
              根据贝叶斯定理，联合概率可以通过<strong>似然概率</strong>和<strong>先验概率</strong>相乘得到。
            </p>
          </div>

          {/* Interactive Component */}
          <BivariateJoint3DPlay />

          {/* Scaling Effect */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📏 先验概率的缩放作用</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700">
                对于鸢尾花分类问题，<strong>Y</strong>为离散随机变量，
                而先验概率 p<sub>Y</sub>(C<sub>k</sub>) 本身为<strong>概率质量函数</strong>，
                p<sub>Y</sub>(C<sub>k</sub>) 在公式1中<strong>仅仅起到缩放作用</strong>。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">从似然到联合</div>
                  <div className="text-xs text-purple-700 space-y-1">
                    • 似然曲面体积 = 1<br/>
                    • 乘以先验概率 1/3<br/>
                    • 联合曲面体积 = 1/3<br/>
                    • 仅高度缩放，形状不变
                  </div>
                </div>

                <div className="bg-pink-50 rounded p-4">
                  <div className="font-bold text-pink-800 mb-2 text-sm">体积意义</div>
                  <div className="text-xs text-pink-700 space-y-1">
                    • 似然：∬ f dx₁dx₂ = 1<br/>
                    • 联合：∬ f dx₁dx₂ = 1/3<br/>
                    • 体积 = 先验概率<br/>
                    • 三个联合体积之和 = 1
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                <strong>💡 关键理解：</strong><br/>
                联合概率曲面和水平面包裹的几何体的体积为 p<sub>Y</sub>(C<sub>k</sub>) = 1/3。
                这是因为先验概率对似然概率曲面进行了统一的缩放，
                使得体积从1变为先验概率值。
              </div>
            </div>
          </div>

          {/* Three Surfaces */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🎲 三个联合概率曲面</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-red-50 rounded p-4 border-l-4 border-red-400">
                  <div className="font-bold text-red-800 mb-2 text-sm">图5：C₁联合概率</div>
                  <div className="text-xs text-red-700 space-y-1">
                    • f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₁)<br/>
                    • 体积 = p<sub>Y</sub>(C₁) = 1/3<br/>
                    • Setosa的分布<br/>
                    • 峰值在左上区域
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-2 text-sm">图6：C₂联合概率</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₂)<br/>
                    • 体积 = p<sub>Y</sub>(C₂) = 1/3<br/>
                    • Versicolor的分布<br/>
                    • 峰值在中间区域
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4 border-l-4 border-purple-400">
                  <div className="font-bold text-purple-800 mb-2 text-sm">图7：C₃联合概率</div>
                  <div className="text-xs text-purple-700 space-y-1">
                    • f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₃)<br/>
                    • 体积 = p<sub>Y</sub>(C₃) = 1/3<br/>
                    • Virginica的分布<br/>
                    • 峰值在右侧区域
                  </div>
                </div>
              </div>

              <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                <strong>📊 数学验证：</strong><br/>
                三个联合概率曲面的体积之和：1/3 + 1/3 + 1/3 = 1<br/>
                这验证了全概率定理：所有互不相容事件的联合概率之和等于1
              </div>
            </div>
          </div>

          {/* Classification Criterion */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">🎯 联合概率作为分类标准</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-700">
                <strong>上一章介绍过</strong>，比较三个联合概率曲面高度可以用作鸢尾花分类预测的依据。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded p-4">
                  <div className="font-bold text-teal-800 mb-2 text-sm">分类规则</div>
                  <div className="text-xs text-teal-700">
                    给定观测点(x₁, x₂)，计算：<br/>
                    • f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₁)<br/>
                    • f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₂)<br/>
                    • f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₃)<br/>
                    <br/>
                    预测类别 = argmax<sub>k</sub> f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>)
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">为什么可行？</div>
                  <div className="text-xs text-cyan-700">
                    • 后验 ∝ 联合 / 证据<br/>
                    • 证据因子对所有类相同<br/>
                    • 比较联合 ≡ 比较后验<br/>
                    • 无需计算证据因子<br/>
                    • 简化计算过程
                  </div>
                </div>
              </div>

              <div className="bg-teal-100 rounded p-3 text-xs text-teal-800">
                <strong>🔔 重要结论：</strong><br/>
                联合概率可以直接用作分类标准，无需计算后验概率。
                这是因为在比较不同类别时，证据因子（分母）是相同的，
                因此argmax后验概率 = argmax联合概率。
              </div>
            </div>
          </div>

          {/* Comparison with Chapter 18 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🔄 与第18章的对比</h3>
            
            <div className="bg-white rounded-xl p-5">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-amber-100">
                      <th className="p-2 text-left">维度</th>
                      <th className="p-2 text-left">第18章（一维）</th>
                      <th className="p-2 text-left">第19章（二维）</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="p-2 font-bold">特征</td>
                      <td className="p-2">x (花萼长度)</td>
                      <td className="p-2">(x₁, x₂) 长度+宽度</td>
                    </tr>
                    <tr className="border-t bg-amber-50">
                      <td className="p-2 font-bold">似然</td>
                      <td className="p-2">f<sub>X|Y</sub>(x|C<sub>k</sub>) 曲线</td>
                      <td className="p-2">f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) 曲面</td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-2 font-bold">联合</td>
                      <td className="p-2">f<sub>X,Y</sub>(x,C<sub>k</sub>) 曲线</td>
                      <td className="p-2">f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>) 曲面</td>
                    </tr>
                    <tr className="border-t bg-amber-50">
                      <td className="p-2 font-bold">积分</td>
                      <td className="p-2">一重积分</td>
                      <td className="p-2">二重积分</td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-2 font-bold">面积/体积</td>
                      <td className="p-2">面积 = 1/3</td>
                      <td className="p-2">体积 = 1/3</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 bg-amber-100 rounded p-3 text-xs text-amber-800">
                <strong>核心规律：</strong>无论是一维还是二维，
                联合概率都是似然概率与先验概率的乘积，
                都可以作为分类标准，数学原理完全一致。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 19.2 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">联合概率计算</div>
                <div className="text-xs text-slate-600">
                  • Joint = Likelihood × Prior<br/>
                  • 公式1的应用<br/>
                  • 缩放作用明显<br/>
                  • 体积 = 1/3
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">分类标准</div>
                <div className="text-xs text-slate-600">
                  • 比较三个曲面高度<br/>
                  • 无需计算证据因子<br/>
                  • 等价于比较后验<br/>
                  • 简化分类过程
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-purple-700">
                • <strong>图5-7</strong>：三个联合概率3D曲面，体积都是1/3<br/>
                • <strong>公式1</strong>：Joint = Likelihood × Prior，先验仅起缩放作用<br/>
                • <strong>分类依据</strong>：比较联合概率曲面高度即可分类<br/>
                • <strong>体积验证</strong>：三个曲面体积之和 = 1/3 + 1/3 + 1/3 = 1<br/>
                • <strong>升维一致性</strong>：一维到二维，数学原理完全相同<br/>
                • <strong>下一节</strong>：将讨论证据因子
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

        {/* Section 19.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              19.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">证据因子：和分类无关</h2>
              <p className="text-slate-500">Evidence Factor: Independent of Classification</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              证据因子 <strong className="text-orange-600">f<sub>X₁,X₂</sub>(x₁,x₂)</strong> 
              描述样本数据的分布情况，<strong>和分类无关</strong>。
            </p>
            <p className="text-slate-600">
              C₁、C₂、C₃为一组<strong>不相容分类</strong>，对鸢尾花数据样本空间Ω形成分割。
              根据<strong>全概率定理</strong>，证据因子可以通过联合概率求和得到。
            </p>
          </div>

          {/* Interactive Component */}
          <BivariateEvidence3DPlay />

          {/* Total Probability Theorem */}
          <div className="mt-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">📐 全概率定理的应用</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700">
                C₁、C₂、C₃为一组<strong>不相容分类</strong>，对鸢尾花数据样本空间Ω形成<strong>分割</strong>。
                根据全概率定理，下式成立：
              </div>

              <div className="bg-cyan-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>X₁,X₂</sub>(x₁,x₂) = Σ<sub>k=1</sub><sup>3</sup> f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>)
                </div>
                <div className="text-xs text-center text-cyan-700">
                  公式2：全概率定理形式
                </div>
              </div>

              <div className="text-sm text-cyan-700">
                把公式2展开来写，证据因子可以通过下式计算得到：
              </div>

              <div className="bg-blue-50 rounded p-4 space-y-2">
                <div className="font-mono text-sm">
                  f<sub>X₁,X₂</sub>(x₁,x₂) = f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₁) + f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₂) + f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₃)
                </div>
                <div className="font-mono text-xs">
                  = f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁)·p<sub>Y</sub>(C₁) + f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₂)·p<sub>Y</sub>(C₂) + f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₃)·p<sub>Y</sub>(C₃)
                </div>
                <div className="text-xs text-center text-blue-700 mt-2">
                  公式3：证据因子的展开式
                </div>
              </div>

              <div className="bg-cyan-100 rounded p-3 text-xs text-cyan-800">
                <strong>💡 理解：</strong><br/>
                • 证据因子是三个联合概率的<strong>和</strong><br/>
                • 每个联合概率 = 似然 × 先验<br/>
                • 三个联合概率体积：1/3 + 1/3 + 1/3 = 1<br/>
                • 因此证据因子的体积也是1
              </div>
            </div>
          </div>

          {/* Figure 8: Stacking Process */}
          <div className="mt-10 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">🔄 图8：叠加联合概率曲面，估算证据因子</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-orange-700">
                图8所示为<strong>叠加联合概率PDF曲面</strong>，计算证据因子PDF的过程。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">左侧：三个联合概率</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₁)<br/>
                    • f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₂)<br/>
                    • f<sub>X₁,X₂,Y</sub>(x₁,x₂,C₃)<br/>
                    • 体积分别为 p<sub>Y</sub>(C₁)、p<sub>Y</sub>(C₂)、p<sub>Y</sub>(C₃)<br/>
                    • 三者之和为 1
                  </div>
                </div>

                <div className="bg-amber-50 rounded p-4">
                  <div className="font-bold text-amber-800 mb-2 text-sm">右侧：证据因子</div>
                  <div className="text-xs text-amber-700 space-y-1">
                    • f<sub>X₁,X₂</sub>(x₁,x₂)<br/>
                    • 三个曲面垂直叠加<br/>
                    • 逐点相加求和<br/>
                    • 体积 = 1<br/>
                    • 与分类无关
                  </div>
                </div>
              </div>

              <div className="bg-orange-100 rounded p-3 text-xs text-orange-800">
                <strong>🎯 关键过程：</strong><br/>
                图8左侧三个几何体的体积分别为 p<sub>Y</sub>(C₁)、p<sub>Y</sub>(C₂)、p<sub>Y</sub>(C₃)。
                显然 p<sub>Y</sub>(C₁) + p<sub>Y</sub>(C₂) + p<sub>Y</sub>(C₃) = 1/3 + 1/3 + 1/3 = 1。
                将这三个曲面叠加（逐点相加），就得到右侧的证据因子曲面。
              </div>
            </div>
          </div>

          {/* Figure 9: Evidence Surface */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">🗺️ 图9：证据因子曲面及平面等高线</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-700">
                图9所示为 f<sub>X₁,X₂</sub>(x₁,x₂) 的<strong>曲面和平面等高线图</strong>。
                可以发现 f<sub>X₁,X₂</sub>(x₁,x₂) <strong>较好地描述了样本数据分布</strong>。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded p-4">
                  <div className="font-bold text-teal-800 mb-2 text-sm">3D曲面特性</div>
                  <div className="text-xs text-teal-700 space-y-1">
                    • 描述所有数据分布<br/>
                    • 不区分类别<br/>
                    • 体积 = 1<br/>
                    • 峰值在数据密集区<br/>
                    • 综合三类信息
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">等高线意义</div>
                  <div className="text-xs text-cyan-700 space-y-1">
                    • 平面投影<br/>
                    • 展示数据密度<br/>
                    • 等高线密集处概率高<br/>
                    • 覆盖所有150个样本<br/>
                    • 边缘PDF的二维形式
                  </div>
                </div>
              </div>

              <div className="bg-teal-100 rounded p-3 text-xs text-teal-800">
                <strong>📊 数据分布描述：</strong><br/>
                证据因子 f<sub>X₁,X₂</sub>(x₁,x₂) 是<strong>边缘PDF</strong>，
                它综合了所有150个鸢尾花样本（不分类别）在二维特征空间(x₁, x₂)中的分布情况。
                从图9可以看出，数据主要分布在花萼长度4.5-7.5cm、花萼宽度2-4cm的区域。
              </div>
            </div>
          </div>

          {/* Independence from Classification */}
          <div className="mt-10 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-6 border-2 border-rose-300">
            <h3 className="text-lg font-bold text-rose-800 mb-4">🔍 为什么与分类无关？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-rose-50 rounded p-4">
                  <div className="font-bold text-rose-800 mb-2 text-sm">定义角度</div>
                  <div className="text-xs text-rose-700">
                    • 证据因子是<strong>边缘PDF</strong><br/>
                    • f<sub>X₁,X₂</sub>(x₁,x₂) 只关心(x₁,x₂)<br/>
                    • 不涉及类别变量Y<br/>
                    • 描述X的整体分布<br/>
                    • 对所有类别都相同
                  </div>
                </div>

                <div className="bg-pink-50 rounded p-4">
                  <div className="font-bold text-pink-800 mb-2 text-sm">计算角度</div>
                  <div className="text-xs text-pink-700">
                    • 是所有联合概率之和<br/>
                    • 包含所有类别信息<br/>
                    • 在分类时作为<strong>分母</strong><br/>
                    • 对所有类别是<strong>常数</strong><br/>
                    • 因此可以约掉
                  </div>
                </div>
              </div>

              <div className="bg-rose-100 rounded p-3 text-xs text-rose-800">
                <strong>🔔 贝叶斯分类中的作用：</strong><br/>
                在计算后验概率时，证据因子作为分母：<br/>
                Posterior = Joint / Evidence<br/>
                <br/>
                在比较不同类别时，证据因子对所有类别都相同，因此：<br/>
                argmax<sub>k</sub> Posterior = argmax<sub>k</sub> Joint<br/>
                <br/>
                这就是为什么我们可以直接比较联合概率进行分类，无需计算证据因子。
              </div>
            </div>
          </div>

          {/* Comparison with Chapter 18 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">🔄 与第18章的对比</h3>
            
            <div className="bg-white rounded-xl p-5">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-indigo-100">
                      <th className="p-2 text-left">项目</th>
                      <th className="p-2 text-left">第18章（一维）</th>
                      <th className="p-2 text-left">第19章（二维）</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="p-2 font-bold">证据因子</td>
                      <td className="p-2">f<sub>X</sub>(x) 曲线</td>
                      <td className="p-2">f<sub>X₁,X₂</sub>(x₁,x₂) 曲面</td>
                    </tr>
                    <tr className="border-t bg-indigo-50">
                      <td className="p-2 font-bold">计算方法</td>
                      <td className="p-2">Σ三个联合概率曲线</td>
                      <td className="p-2">Σ三个联合概率曲面</td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-2 font-bold">积分</td>
                      <td className="p-2">一重积分 = 1</td>
                      <td className="p-2">二重积分 = 1</td>
                    </tr>
                    <tr className="border-t bg-indigo-50">
                      <td className="p-2 font-bold">作用</td>
                      <td className="p-2">归一化，与分类无关</td>
                      <td className="p-2">归一化，与分类无关</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 bg-indigo-100 rounded p-3 text-xs text-indigo-800">
                <strong>一致性原理：</strong>无论一维还是二维，
                证据因子都是通过全概率定理从联合概率求和得到，
                都与分类无关，都起归一化作用，数学原理完全一致。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 19.3 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-orange-700 mb-2">证据因子计算</div>
                <div className="text-xs text-slate-600">
                  • 全概率定理应用<br/>
                  • 三个联合概率求和<br/>
                  • 公式2和公式3<br/>
                  • 体积 = 1
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-amber-700 mb-2">与分类无关</div>
                <div className="text-xs text-slate-600">
                  • 边缘PDF<br/>
                  • 不涉及类别变量<br/>
                  • 对所有类别相同<br/>
                  • 分类时可约掉
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg p-4">
              <div className="font-bold text-orange-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-orange-700">
                • <strong>图8</strong>：叠加过程，三个联合曲面（左）→ 证据因子（右）<br/>
                • <strong>图9</strong>：证据因子3D曲面和平面等高线，良好描述数据分布<br/>
                • <strong>公式2-3</strong>：全概率定理的完整展开<br/>
                • <strong>体积验证</strong>：1/3 + 1/3 + 1/3 = 1<br/>
                • <strong>独立性</strong>：与分类无关，仅描述数据整体分布<br/>
                • <strong>归一化作用</strong>：在后验概率计算中作为分母<br/>
                • <strong>下一节</strong>：将讨论后验概率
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

        {/* Section 19.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
              19.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">后验概率：也是分类的依据</h2>
              <p className="text-slate-500">Posterior Probability: Classification Criterion</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-pink-600">f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂)</strong> 
              作为条件概率，指的是在 X₁=x₁ 和 X₂=x₂ 发生条件下，事件 Y=C<sub>k</sub> 发生的概率。
            </p>
            <p className="text-slate-600">
              上一章提到，f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂) 本身为<strong>概率</strong>，
              取值范围为 <strong>[0, 1]</strong>；因此，后验概率又叫<strong>成员值</strong>。
            </p>
          </div>

          {/* Interactive Component */}
          <BivariatePosterior3DPlay />

          {/* Posterior Properties */}
          <div className="mt-10 bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4">📊 后验概率的特性</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-pink-700">
                根据贝叶斯定理，当 f<sub>X₁,X₂</sub>(x₁,x₂) &gt; 0 时，
                后验概率 f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂) 可以根据下式计算得到：
              </div>

              <div className="bg-pink-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂) = f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>) / f<sub>X₁,X₂</sub>(x₁,x₂)
                </div>
                <div className="text-xs text-center text-pink-700">
                  公式4：贝叶斯定理计算后验概率
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-pink-50 rounded p-4">
                  <div className="font-bold text-pink-800 mb-2 text-sm">条件概率</div>
                  <div className="text-xs text-pink-700 space-y-1">
                    • 给定(x₁,x₂)条件下的概率<br/>
                    • 取值范围 [0, 1]<br/>
                    • 不是PDF，是真正的概率<br/>
                    • 成员值 (membership score)
                  </div>
                </div>

                <div className="bg-rose-50 rounded p-4">
                  <div className="font-bold text-rose-800 mb-2 text-sm">计算方法</div>
                  <div className="text-xs text-rose-700 space-y-1">
                    • Posterior = Joint / Evidence<br/>
                    • = (Likelihood × Prior) / Evidence<br/>
                    • 分子：联合概率<br/>
                    • 分母：证据因子（归一化）
                  </div>
                </div>
              </div>

              <div className="bg-pink-100 rounded p-3 text-xs text-pink-800">
                <strong>💡 关键理解：</strong><br/>
                后验概率是在给定观测值(x₁,x₂)条件下，样本属于类别C<sub>k</sub>的概率。
                它综合了先验知识（先验概率）和观测数据（似然概率），
                通过贝叶斯定理得到最终的分类依据。
              </div>
            </div>
          </div>

          {/* Figure 10-12: Three Posterior Surfaces */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🎲 图10-12：三个后验概率曲面</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-red-50 rounded p-4 border-l-4 border-red-400">
                  <div className="font-bold text-red-800 mb-2 text-sm">图10：C₁后验概率</div>
                  <div className="text-xs text-red-700 space-y-1">
                    • f<sub>Y|X₁,X₂</sub>(C₁|x₁,x₂)<br/>
                    • Setosa的成员值<br/>
                    • 取值 [0, 1]<br/>
                    • 左上区域值高
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-2 text-sm">图11：C₂后验概率</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • f<sub>Y|X₁,X₂</sub>(C₂|x₁,x₂)<br/>
                    • Versicolor的成员值<br/>
                    • 取值 [0, 1]<br/>
                    • 中间区域值高
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4 border-l-4 border-purple-400">
                  <div className="font-bold text-purple-800 mb-2 text-sm">图12：C₃后验概率</div>
                  <div className="text-xs text-purple-700 space-y-1">
                    • f<sub>Y|X₁,X₂</sub>(C₃|x₁,x₂)<br/>
                    • Virginica的成员值<br/>
                    • 取值 [0, 1]<br/>
                    • 右侧区域值高
                  </div>
                </div>
              </div>

              <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                <strong>📐 曲面特性：</strong><br/>
                • 每个后验概率曲面展示一个类别的成员值在二维特征空间的分布<br/>
                • 曲面高度表示概率值，范围 [0, 1]<br/>
                • 在该类别数据密集区域，后验概率接近1<br/>
                • 在其他类别区域，后验概率接近0
              </div>
            </div>
          </div>

          {/* Formula 5: Sum to 1 */}
          <div className="mt-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">📐 公式5：后验概率之和为1</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700">
                上一章提到，后验概率（成员值）存在以下关系：
              </div>

              <div className="bg-cyan-50 rounded p-4">
                <div className="font-mono text-center text-lg mb-2">
                  Σ<sub>k=1</sub><sup>3</sup> f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂) = 1
                </div>
                <div className="text-xs text-center text-cyan-700">
                  公式5：三个后验概率之和恒等于1
                </div>
              </div>

              <div className="text-sm text-cyan-700">
                这意味着，图10、图11、图12三幅图曲面<strong>叠加在一起</strong>得到高度为1的"平台"。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">数学意义</div>
                  <div className="text-xs text-cyan-700 space-y-1">
                    • 三个后验概率互补<br/>
                    • 在任意点(x₁,x₂)处<br/>
                    • P(C₁)+P(C₂)+P(C₃)=1<br/>
                    • 完整的概率分配
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">几何意义</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • 三个曲面垂直叠加<br/>
                    • 每点高度和为1<br/>
                    • 形成平坦平台<br/>
                    • 归一化的体现
                  </div>
                </div>
              </div>

              <div className="bg-cyan-100 rounded p-3 text-xs text-cyan-800">
                <strong>🔔 重要性质：</strong><br/>
                这个性质保证了后验概率是完整的概率分配，
                对于任意观测点(x₁,x₂)，样本必然属于三个类别之一，
                三个类别的成员值之和必然为1。这是概率论的基本要求。
              </div>
            </div>
          </div>

          {/* Figure 13: Comparison */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">📊 图13：比较三个后验概率曲面</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-700">
                在给定任意花萼长度 x₁ 和花萼宽度 x₂ 的条件下，
                比较图13所示三个后验概率 f<sub>Y|X₁,X₂</sub>(C₁|x₁,x₂)、f<sub>Y|X₁,X₂</sub>(C₂|x₁,x₂)、f<sub>Y|X₁,X₂</sub>(C₃|x₁,x₂) 大小，
                <strong>最大后验概率对应的标签</strong>就可以作为鸢尾花分类依据。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded p-4">
                  <div className="font-bold text-teal-800 mb-2 text-sm">平面等高线对比</div>
                  <div className="text-xs text-teal-700 space-y-1">
                    • 三个子图并排展示<br/>
                    • (a) C₁ 后验概率<br/>
                    • (b) C₂ 后验概率<br/>
                    • (c) C₃ 后验概率<br/>
                    • 填充等高线显示分布
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">分类规则</div>
                  <div className="text-xs text-cyan-700 space-y-1">
                    • 计算三个后验概率<br/>
                    • 找出最大值<br/>
                    • 最大值对应的类别<br/>
                    • 即为预测结果<br/>
                    • argmax Posterior
                  </div>
                </div>
              </div>

              <div className="bg-teal-100 rounded p-3 text-xs text-teal-800">
                <strong>💡 直观理解：</strong><br/>
                通过对比三个等高线图，可以清楚地看到每个类别在特征空间中的"势力范围"。
                在某个区域，如果某个类别的后验概率明显高于其他两个，
                那么该区域的样本就应该被分类为该类别。
              </div>
            </div>
          </div>

          {/* Optimization Objective */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🎯 优化目标：最大化后验概率</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700">
                也就是说，这个分类问题对应的<strong>优化目标</strong>为<strong>最大化后验概率</strong>，即：
              </div>

              <div className="bg-purple-50 rounded p-4">
                <div className="font-mono text-center text-lg mb-2">
                  ŷ = argmax<sub>k</sub> f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂)
                </div>
                <div className="text-xs text-center text-purple-700 mt-2">
                  其中，k = 1, 2, ..., K。对于鸢尾花三分类问题，K = 3。
                </div>
              </div>

              <div className="text-sm text-purple-700">
                根据 <strong>后验 ∝ 似然 × 先验</strong>，我们也可以最大化"似然 × 先验"：
              </div>

              <div className="bg-pink-50 rounded p-4">
                <div className="font-mono text-center text-sm">
                  ŷ = argmax<sub>k</sub> [f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)]
                </div>
                <div className="text-xs text-center text-pink-700 mt-2">
                  等价形式：最大化联合概率
                </div>
              </div>

              <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                <strong>🔔 两种等价方式：</strong><br/>
                • <strong>方式1</strong>：最大化后验概率（需要计算证据因子）<br/>
                • <strong>方式2</strong>：最大化联合概率（无需计算证据因子）<br/>
                • 由于证据因子对所有类别相同，两种方式结果一致<br/>
                • 实践中通常使用方式2，因为计算更简单
              </div>
            </div>
          </div>

          {/* Figure 14: Decision Boundary */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🗺️ 图14：朴素贝叶斯决策边界</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-amber-700">
                图14这幅图中曲线就是所谓<strong>决策边界 (decision boundary)</strong>，
                决策边界将平面划分成<strong>三个区域</strong>，每个区域对应一类鸢尾花标签。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-amber-50 rounded p-4">
                  <div className="font-bold text-amber-800 mb-2 text-sm">决策边界定义</div>
                  <div className="text-xs text-amber-700 space-y-1">
                    • 两类后验概率相等的位置<br/>
                    • 分类切换的临界线<br/>
                    • 非线性边界<br/>
                    • 基于KDE估计<br/>
                    • 数据驱动的边界
                  </div>
                </div>

                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">三个分类区域</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • <strong>C₁区域</strong>：左上，Setosa<br/>
                    • <strong>C₂区域</strong>：中间，Versicolor<br/>
                    • <strong>C₃区域</strong>：右侧，Virginica<br/>
                    • 区域内：该类后验概率最大<br/>
                    • 边界上：两类后验概率相等
                  </div>
                </div>
              </div>

              <div className="bg-amber-100 rounded p-3 text-xs text-amber-800">
                <strong>📚 知识延伸：</strong><br/>
                《机器学习》一册将探讨更多分类算法，包括：
                线性判别分析(LDA)、逻辑回归、支持向量机(SVM)、决策树、随机森林、
                神经网络等。每种算法都有其独特的决策边界形式和适用场景。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 19.4 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">后验概率</div>
                <div className="text-xs text-slate-600">
                  • 条件概率，取值[0,1]<br/>
                  • 成员值 (membership)<br/>
                  • 公式4：贝叶斯定理<br/>
                  • 公式5：和为1
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-rose-700 mb-2">分类依据</div>
                <div className="text-xs text-slate-600">
                  • argmax 后验概率<br/>
                  • 图13：三类对比<br/>
                  • 图14：决策边界<br/>
                  • 平面划分三区域
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-pink-100 to-rose-100 rounded-lg p-4">
              <div className="font-bold text-pink-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-pink-700">
                • <strong>图10-12</strong>：三个后验概率3D曲面，取值[0,1]<br/>
                • <strong>图13</strong>：平面等高线对比，直观展示三类势力范围<br/>
                • <strong>图14</strong>：决策边界，将平面划分为三个分类区域<br/>
                • <strong>公式4</strong>：后验 = 联合 / 证据<br/>
                • <strong>公式5</strong>：三个后验之和 = 1（完整概率分配）<br/>
                • <strong>优化目标</strong>：argmax后验 = argmax联合<br/>
                • <strong>基于KDE</strong>：非参数贝叶斯分类器<br/>
                • <strong>下一节</strong>：将讨论独立与条件独立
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

        {/* Section 19.5 & 19.6 Combined */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              19.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">独立 ≠ 条件独立</h2>
              <p className="text-slate-500">Independence vs Conditional Independence</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本章最后以鸢尾花数据为例再次区分<strong>"独立"</strong>和<strong>"条件独立"</strong>这两个概念。
            </p>
          </div>

          {/* Interactive Component */}
          <IndependenceVsConditionalPlay />

          {/* 19.5: Independence */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🔵 19.5 独立：不代表条件独立</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                如果假设鸢尾花花萼长度 X₁ 和花萼宽度 X₂ 两个随机变量<strong>独立</strong>，
                联合概率 f<sub>X₁,X₂</sub>(x₁,x₂) 可以通过下式计算得到：
              </div>

              <div className="bg-blue-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>X₁,X₂</sub>(x₁,x₂) = f<sub>X₁</sub>(x₁) · f<sub>X₂</sub>(x₂)
                </div>
                <div className="text-xs text-center text-blue-700">
                  公式7：独立假设 - Joint = Marginal₁ × Marginal₂
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">图15：独立假设结果</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • 联合概率 f<sub>X₁,X₂</sub>(x₁,x₂)<br/>
                    • 两个边缘PDF的乘积<br/>
                    • 3D曲面和等高线<br/>
                    • 呈现规则的椭圆形状
                  </div>
                </div>

                <div className="bg-indigo-50 rounded p-4">
                  <div className="font-bold text-indigo-800 mb-2 text-sm">图16：投影分析</div>
                  <div className="text-xs text-indigo-700 space-y-1">
                    • 在不同平面的投影<br/>
                    • 相当于边缘分布缩放<br/>
                    • 对数据贴合度较差<br/>
                    • 没有捕捉真实相关性
                  </div>
                </div>
              </div>

              <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                <strong>⚠️ 重要观察：</strong><br/>
                观察图15等高线，容易发现假设 X₁ 和 X₂ 独立估算得到的联合概率 f<sub>X₁,X₂</sub>(x₁,x₂) 
                <strong>并没有很好地描述鸢尾花数据分布</strong>。
                等高线过于规则，无法反映数据的真实聚类结构。
              </div>
            </div>
          </div>

          {/* 19.6: Conditional Independence */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🟣 19.6 条件独立：不代表独立</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700">
                回顾本书第3章讲过的<strong>条件独立</strong>。
                如果 Pr(A,B|C) = Pr(A|C) · Pr(B|C)，则称事件 A、B 对于给定事件 C 是条件独立的。
                也就是说，当 C 发生条件下，A 发生与否与 B 发生与否无关。
              </div>

              <div className="text-sm text-purple-700">
                对于鸢尾花样本数据，<strong>给定 Y=C<sub>k</sub> 的条件下</strong>，
                如果假设花萼长度 X₁、花萼宽度 X₂ 条件独立，则下式成立：
              </div>

              <div className="bg-purple-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) = f<sub>X₁|Y</sub>(x₁|C<sub>k</sub>) · f<sub>X₂|Y</sub>(x₂|C<sub>k</sub>)
                </div>
                <div className="text-xs text-center text-purple-700">
                  公式8：条件独立假设 - 一个类别一个类别地分析数据
                </div>
              </div>

              <div className="text-sm text-purple-700 font-bold mt-4 mb-2">
                三个条件独立公式：
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-red-50 rounded p-4 border-l-4 border-red-400">
                  <div className="font-bold text-red-800 mb-2 text-sm">Y=C₁ 条件（公式9）</div>
                  <div className="text-xs text-red-700 space-y-1">
                    • 图17展示<br/>
                    • f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁)<br/>
                    • = f<sub>X₁|Y</sub>(x₁|C₁) · f<sub>X₂|Y</sub>(x₂|C₁)<br/>
                    • Setosa条件下独立
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-2 text-sm">Y=C₂ 条件（公式10）</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 图18展示<br/>
                    • f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₂)<br/>
                    • = f<sub>X₁|Y</sub>(x₁|C₂) · f<sub>X₂|Y</sub>(x₂|C₂)<br/>
                    • Versicolor条件下独立
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4 border-l-4 border-purple-400">
                  <div className="font-bold text-purple-800 mb-2 text-sm">Y=C₃ 条件（公式11）</div>
                  <div className="text-xs text-purple-700 space-y-1">
                    • 图19展示<br/>
                    • f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₃)<br/>
                    • = f<sub>X₁|Y</sub>(x₁|C₃) · f<sub>X₂|Y</sub>(x₂|C₃)<br/>
                    • Virginica条件下独立
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                <strong>📚 回顾第6章：</strong><br/>
                本书第6章给出过假设条件独立情况下 f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁)、
                边缘似然概率 f<sub>X₁|Y</sub>(x₁|C₁)、f<sub>X₂|Y</sub>(x₂|C₁) 三者关系。
                如果把 f<sub>X₁|Y</sub>(x₁|C₁)、f<sub>X₂|Y</sub>(x₂|C₁) 看做两个向量，
                f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁) 就是两者的<strong>张量积</strong>。
              </div>
            </div>
          </div>

          {/* Evidence Factor under Conditional Independence */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">🔄 估算证据因子（条件独立假设）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-700">
                假设条件独立，证据因子 f<sub>X₁,X₂</sub>(x₁,x₂) 可以通过下式计算得到：
              </div>

              <div className="bg-teal-50 rounded p-4">
                <div className="font-mono text-xs mb-2">
                  f<sub>X₁,X₂</sub>(x₁,x₂) = 
                </div>
                <div className="font-mono text-xs ml-4">
                  f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁) · p<sub>Y</sub>(C₁) +
                </div>
                <div className="font-mono text-xs ml-4">
                  f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₂) · p<sub>Y</sub>(C₂) +
                </div>
                <div className="font-mono text-xs ml-4">
                  f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₃) · p<sub>Y</sub>(C₃)
                </div>
                <div className="text-xs text-center text-teal-700 mt-3">
                  公式12：条件独立假设下的证据因子
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded p-4">
                  <div className="font-bold text-teal-800 mb-2 text-sm">图20：叠加过程</div>
                  <div className="text-xs text-teal-700 space-y-1">
                    • 三个条件独立似然曲面<br/>
                    • 加权叠加（权重=先验）<br/>
                    • 合成证据因子<br/>
                    • 多元概率密度估算方法
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">图21：最终结果</div>
                  <div className="text-xs text-cyan-700 space-y-1">
                    • f<sub>X₁,X₂</sub>(x₁,x₂) 曲面<br/>
                    • 平面等高线<br/>
                    • 对数据贴合度更好<br/>
                    • 捕捉了真实分布
                  </div>
                </div>
              </div>

              <div className="bg-teal-100 rounded p-3 text-xs text-teal-800">
                <strong>✅ 优势明显：</strong><br/>
                如图22所示，显然采用<strong>条件独立假设</strong>估算得到的证据因子概率密度函数 f<sub>X₁,X₂</sub>(x₁,x₂) 
                对样本数据分布的<strong>贴合度更高</strong>。
                条件独立这一假设对于朴素贝叶斯方法至关重要。
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">📊 独立 vs 条件独立对比</h3>
            
            <div className="bg-white rounded-xl p-5">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-amber-100">
                      <th className="p-2 text-left">项目</th>
                      <th className="p-2 text-left">独立假设</th>
                      <th className="p-2 text-left">条件独立假设</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="p-2 font-bold">公式</td>
                      <td className="p-2">f(x₁,x₂) = f(x₁) · f(x₂)</td>
                      <td className="p-2">f(x₁,x₂|Cₖ) = f(x₁|Cₖ) · f(x₂|Cₖ)</td>
                    </tr>
                    <tr className="border-t bg-amber-50">
                      <td className="p-2 font-bold">含义</td>
                      <td className="p-2">X₁ 和 X₂ 无关</td>
                      <td className="p-2">给定类别，X₁ 和 X₂ 无关</td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-2 font-bold">分析单位</td>
                      <td className="p-2">整体数据</td>
                      <td className="p-2">一个类别一个类别</td>
                    </tr>
                    <tr className="border-t bg-amber-50">
                      <td className="p-2 font-bold">对数据贴合</td>
                      <td className="p-2">较差（图15）</td>
                      <td className="p-2">较好（图21）</td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-2 font-bold">等高线形状</td>
                      <td className="p-2">规则椭圆</td>
                      <td className="p-2">符合聚类结构</td>
                    </tr>
                    <tr className="border-t bg-amber-50">
                      <td className="p-2 font-bold">应用</td>
                      <td className="p-2">简单模型</td>
                      <td className="p-2">朴素贝叶斯分类</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 bg-amber-100 rounded p-3 text-xs text-amber-800">
                <strong>核心区别：</strong>
                独立假设忽略了类别信息，而条件独立假设充分利用了类别标签，
                能够更好地刻画每个类别内部特征之间的关系。
              </div>
            </div>
          </div>

          {/* Naive Bayes Connection */}
          <div className="mt-10 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-6 border-2 border-rose-300">
            <h3 className="text-lg font-bold text-rose-800 mb-4">🎓 朴素贝叶斯分类器</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-rose-700">
                条件独立这一假设对于<strong>朴素贝叶斯方法</strong>至关重要。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-rose-50 rounded p-4">
                  <div className="font-bold text-rose-800 mb-2 text-sm">朴素假设</div>
                  <div className="text-xs text-rose-700 space-y-1">
                    • "朴素"指条件独立假设<br/>
                    • 简化多维概率计算<br/>
                    • 降低计算复杂度<br/>
                    • 只需估计一维分布<br/>
                    • 实践中效果良好
                  </div>
                </div>

                <div className="bg-pink-50 rounded p-4">
                  <div className="font-bold text-pink-800 mb-2 text-sm">机器学习应用</div>
                  <div className="text-xs text-pink-700 space-y-1">
                    • 朴素贝叶斯分类器<br/>
                    • 高斯朴素贝叶斯<br/>
                    • 多项式朴素贝叶斯<br/>
                    • 文本分类常用<br/>
                    • 《机器学习》详细介绍
                  </div>
                </div>
              </div>

              <div className="bg-rose-100 rounded p-3 text-xs text-rose-800">
                <strong>📚 知识延伸：</strong><br/>
                《机器学习》一册将分别介绍朴素贝叶斯分类和高斯朴素贝叶斯分类。
                这些方法都基于条件独立假设，在实际应用中非常高效且效果出色。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 19.5-19.6 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">独立假设</div>
                <div className="text-xs text-slate-600">
                  • 公式7：f(x₁,x₂)=f(x₁)·f(x₂)<br/>
                  • 图15-16展示<br/>
                  • 对数据贴合差<br/>
                  • 不代表条件独立
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">条件独立假设</div>
                <div className="text-xs text-slate-600">
                  • 公式8-11：分类别分析<br/>
                  • 图17-21展示<br/>
                  • 对数据贴合好<br/>
                  • 朴素贝叶斯基础
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4">
              <div className="font-bold text-indigo-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-indigo-700">
                • <strong>独立≠条件独立</strong>：两个完全不同的概念<br/>
                • <strong>图15</strong>：独立假设，等高线规则但贴合差<br/>
                • <strong>图17-19</strong>：三个条件独立似然曲面，分类别建模<br/>
                • <strong>图20-21</strong>：条件独立下的证据因子，贴合度高<br/>
                • <strong>公式12</strong>：多元概率密度估算的实用方法<br/>
                • <strong>朴素贝叶斯</strong>：条件独立假设的经典应用<br/>
                • <strong>张量积</strong>：条件边缘概率的几何理解
              </div>
            </div>
          </div>
        </section>

        {/* Chapter Summary */}
        <section className="mb-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 text-center">🎓 第19章总结</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="text-lg font-bold text-indigo-800 mb-3">二维贝叶斯分类体系</div>
              <div className="text-sm text-slate-700 space-y-2">
                <div><strong>19.1 似然概率</strong> - 图1-4，二维KDE</div>
                <div><strong>19.2 联合概率</strong> - 图5-7，先验缩放</div>
                <div><strong>19.3 证据因子</strong> - 图8-9，全概率定理</div>
                <div><strong>19.4 后验概率</strong> - 图10-14，分类依据</div>
                <div><strong>19.5-19.6</strong> - 图15-21，独立vs条件独立</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="text-lg font-bold text-purple-800 mb-3">核心公式汇总</div>
              <div className="text-xs text-slate-700 space-y-1 font-mono">
                <div>公式1：Joint = Likelihood × Prior</div>
                <div>公式2-3：Evidence = Σ Joint</div>
                <div>公式4：Posterior = Joint / Evidence</div>
                <div>公式5：Σ Posterior = 1</div>
                <div>公式7：独立假设</div>
                <div>公式8-11：条件独立假设</div>
                <div>公式12：条件独立下证据因子</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-xl p-5 shadow-sm">
            <div className="text-lg font-bold text-slate-800 mb-3 text-center">从第18章到第19章：升维之旅</div>
            <div className="text-sm text-slate-700 text-center">
              从<strong>一维特征</strong>到<strong>二维特征</strong>，
              从<strong>曲线</strong>到<strong>曲面</strong>，
              从<strong>2D图</strong>到<strong>3D图</strong>，
              完整实现了<strong>贝叶斯分类器</strong>的二维版本。
              所有概念、公式、图表完全<strong>活起来</strong>！
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch18" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第18章 贝叶斯分类
          </Link>
          <Link href="/book5/ch20" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-500 transition">
            第20章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
