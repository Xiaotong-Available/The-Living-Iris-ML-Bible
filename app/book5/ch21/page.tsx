'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import BivariateJoint3DPlay from '@/components/books/book5/viz/BivariateJoint3DPlay';
import BivariateLikelihood3DPlay from '@/components/books/book5/viz/BivariateLikelihood3DPlay';
import BivariateEvidence3DPlay from '@/components/books/book5/viz/BivariateEvidence3DPlay';
import BivariatePosterior3DPlay from '@/components/books/book5/viz/BivariatePosterior3DPlay';

// 动态导入新的革命性组件
const DimensionJumpVisualizer = dynamic(
  () => import('@/components/books/book5/viz/DimensionJumpVisualizer'),
  { ssr: false }
);

const DecisionBoundaryExplorer = dynamic(
  () => import('@/components/books/book5/viz/DecisionBoundaryExplorer'),
  { ssr: false }
);

export default function Chapter21() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-600 to-green-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            第21章 深入贝叶斯推断
          </h1>
          <p className="text-xl text-emerald-100">
            Advanced Bayesian Inference
          </p>
          <p className="text-lg text-emerald-200 mt-2">
            二元贝叶斯推断，用两个特征分类鸢尾花
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Quote */}
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 mb-12 border-l-4 border-emerald-500">
          <blockquote className="text-lg text-slate-700 italic mb-4">
            "概率论不过是把常识用数学公式表达出来。"
          </blockquote>
          <blockquote className="text-base text-slate-600 italic mb-4">
            "Probability theory is nothing but common sense reduced to calculation."
          </blockquote>
          <div className="text-sm text-slate-500">
            —— 皮埃尔-西蒙·拉普拉斯 (Pierre-Simon Laplace) | 法国数学家、天文学家 | 1749 ~ 1827
          </div>
        </div>

        {/* Python Toolbox */}
        <section className="mb-12 bg-slate-50 rounded-xl p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">🐍</span>
            Python工具箱
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">matplotlib.pyplot.contour()</code>
              <p className="text-slate-600 text-xs mt-1">绘制等高线</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">matplotlib.pyplot.contourf()</code>
              <p className="text-slate-600 text-xs mt-1">绘制填充等高线</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">mpl_toolkits.mplot3d.Axes3D()</code>
              <p className="text-slate-600 text-xs mt-1">创建3D坐标系</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">Axes3D.plot_surface()</code>
              <p className="text-slate-600 text-xs mt-1">绘制3D曲面</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">statsmodels.nonparametric.kde.KDEMultivariate()</code>
              <p className="text-slate-600 text-xs mt-1">多元KDE</p>
            </div>
          </div>
        </section>

        {/* Chapter Overview */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-emerald-900 mb-4">本章概览</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-emerald-800 mb-2">🎯 核心内容</h3>
                <ul className="space-y-1 text-slate-700">
                  <li>• 二元贝叶斯推断公式</li>
                  <li>• 二元似然、先验、联合、证据</li>
                  <li>• 二元后验概率3D曲面</li>
                  <li>• 用两个特征分类鸢尾花</li>
                  <li>• 对比一元和二元贝叶斯推断</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-green-800 mb-2">📐 关键公式</h3>
                <ul className="space-y-1 text-slate-700 text-xs font-mono">
                  <li>• 后验 = 联合 / 证据</li>
                  <li>• 联合 = 似然 × 先验</li>
                  <li>• 证据 = ∫∫ 联合 dx₁dx₂</li>
                  <li>• 后验 ∝ 似然 × 先验</li>
                  <li>• MAP分类决策边界</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent"></div>
          <span className="text-emerald-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent"></div>
        </div>

        {/* Section 21.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
              21.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">二元贝叶斯推断：更精准的分类</h2>
              <p className="text-slate-500">Bivariate Bayesian Inference: More Accurate Classification</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在第18章和第19章，我们只用<strong>鸢尾花花萼长度</strong>这一个特征进行贝叶斯分类。
              本节将探讨如何使用<strong>花萼长度和花萼宽度两个特征</strong>进行贝叶斯分类，
              这就是<strong className="text-emerald-600">二元贝叶斯推断 (Bivariate Bayesian Inference)</strong>。
            </p>
          </div>

          {/* Why Bivariate */}
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">🤔 为什么要用两个特征？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700">
                使用<strong>更多特征</strong>可以提高分类的<strong>准确性</strong>。
                就像医生诊断疾病，不会只看一个指标，而是综合多个检查结果。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded p-4 border-l-4 border-red-400">
                  <div className="font-bold text-red-800 mb-2 text-sm">⚠️ 一元分类的局限性</div>
                  <div className="text-xs text-red-700 space-y-2">
                    <div>
                      <strong>第18章</strong>：只用花萼长度X₁<br/>
                      • 三个类别有重叠区域<br/>
                      • Versicolor和Virginica难以区分<br/>
                      • 分类准确率受限
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 二元分类的优势</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div>
                      <strong>本章</strong>：同时用花萼长度X₁和花萼宽度X₂<br/>
                      • 增加一个维度的信息<br/>
                      • 类别区分更清晰<br/>
                      • 分类准确率提高
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-100 rounded p-3 text-xs text-cyan-800">
                <strong>💡 类比思考：</strong>
                就像用<strong>经度+纬度</strong>定位一个城市，比只用经度或只用纬度要精确得多。
                使用两个特征，相当于从<strong>一维空间</strong>扩展到<strong>二维平面</strong>。
              </div>
            </div>
          </div>

          {/* From Univariate to Bivariate */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📊 从一元到二元：公式对比</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-6">
              <div className="text-sm text-purple-700 mb-4">
                让我们对比一下一元和二元贝叶斯推断的公式，看看它们之间的关系。
              </div>

              {/* Univariate Formula */}
              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                  <span className="text-lg">📏</span>
                  一元贝叶斯推断（第18章）
                </div>
                
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="text-xs text-blue-600 mb-2">使用单个特征 X（花萼长度）</div>
                    <div className="font-mono text-sm text-center mb-2">
                      f<sub>Y|X</sub>(C<sub>k</sub>|x) = f<sub>X,Y</sub>(x,C<sub>k</sub>) / f<sub>X</sub>(x)
                    </div>
                    <div className="text-xs text-center text-blue-700 border-t border-blue-200 pt-2">
                      后验 = 联合 / 证据
                    </div>
                  </div>

                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-sm text-center mb-2">
                      f<sub>Y|X</sub>(C<sub>k</sub>|x) = [f<sub>X|Y</sub>(x|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)] / f<sub>X</sub>(x)
                    </div>
                    <div className="text-xs text-center text-blue-700 border-t border-blue-200 pt-2">
                      后验 = (似然 × 先验) / 证据
                    </div>
                  </div>

                  <div className="grid md:grid-cols-4 gap-2 text-xs">
                    <div className="bg-blue-100 rounded p-2 text-center">
                      <div className="font-bold text-blue-800 mb-1">似然</div>
                      <div className="font-mono text-blue-700">f<sub>X|Y</sub>(x|C<sub>k</sub>)</div>
                    </div>
                    <div className="bg-green-100 rounded p-2 text-center">
                      <div className="font-bold text-green-800 mb-1">先验</div>
                      <div className="font-mono text-green-700">p<sub>Y</sub>(C<sub>k</sub>)</div>
                    </div>
                    <div className="bg-purple-100 rounded p-2 text-center">
                      <div className="font-bold text-purple-800 mb-1">联合</div>
                      <div className="font-mono text-purple-700">f<sub>X,Y</sub>(x,C<sub>k</sub>)</div>
                    </div>
                    <div className="bg-amber-100 rounded p-2 text-center">
                      <div className="font-bold text-amber-800 mb-1">证据</div>
                      <div className="font-mono text-amber-700">f<sub>X</sub>(x)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bivariate Formula */}
              <div className="bg-emerald-50 rounded-lg p-5">
                <div className="font-bold text-emerald-800 mb-3 flex items-center gap-2">
                  <span className="text-lg">📐</span>
                  二元贝叶斯推断（本章）
                </div>
                
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="text-xs text-emerald-600 mb-2">使用两个特征 X₁ 和 X₂（花萼长度和宽度）</div>
                    <div className="font-mono text-sm text-center mb-2">
                      f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂) = f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>) / f<sub>X₁,X₂</sub>(x₁,x₂)
                    </div>
                    <div className="text-xs text-center text-emerald-700 border-t border-emerald-200 pt-2">
                      后验 = 联合 / 证据
                    </div>
                  </div>

                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-sm text-center mb-2">
                      f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂) = [f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)] / f<sub>X₁,X₂</sub>(x₁,x₂)
                    </div>
                    <div className="text-xs text-center text-emerald-700 border-t border-emerald-200 pt-2">
                      后验 = (似然 × 先验) / 证据
                    </div>
                  </div>

                  <div className="grid md:grid-cols-4 gap-2 text-xs">
                    <div className="bg-blue-100 rounded p-2 text-center">
                      <div className="font-bold text-blue-800 mb-1">似然</div>
                      <div className="font-mono text-blue-700">f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>)</div>
                    </div>
                    <div className="bg-green-100 rounded p-2 text-center">
                      <div className="font-bold text-green-800 mb-1">先验</div>
                      <div className="font-mono text-green-700">p<sub>Y</sub>(C<sub>k</sub>)</div>
                    </div>
                    <div className="bg-purple-100 rounded p-2 text-center">
                      <div className="font-bold text-purple-800 mb-1">联合</div>
                      <div className="font-mono text-purple-700">f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>)</div>
                    </div>
                    <div className="bg-amber-100 rounded p-2 text-center">
                      <div className="font-bold text-amber-800 mb-1">证据</div>
                      <div className="font-mono text-amber-700">f<sub>X₁,X₂</sub>(x₁,x₂)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Differences */}
              <div className="bg-purple-100 rounded-lg p-4">
                <div className="font-bold text-purple-800 mb-3 text-sm">🔑 关键差异</div>
                <div className="grid md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-2">
                    <div className="bg-white rounded p-3">
                      <div className="font-bold text-slate-700 mb-1">维度扩展</div>
                      <div className="text-slate-600">
                        • 一元：X ∈ ℝ（一维）<br/>
                        • 二元：(X₁, X₂) ∈ ℝ²（二维）
                      </div>
                    </div>
                    <div className="bg-white rounded p-3">
                      <div className="font-bold text-slate-700 mb-1">可视化</div>
                      <div className="text-slate-600">
                        • 一元：曲线（2D图）<br/>
                        • 二元：曲面（3D图）
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-white rounded p-3">
                      <div className="font-bold text-slate-700 mb-1">计算复杂度</div>
                      <div className="text-slate-600">
                        • 一元：相对简单<br/>
                        • 二元：需要二元KDE
                      </div>
                    </div>
                    <div className="bg-white rounded p-3">
                      <div className="font-bold text-slate-700 mb-1">公式结构</div>
                      <div className="text-slate-600">
                        • 核心思想完全一致<br/>
                        • 只是变量从x到(x₁,x₂)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                <strong>💡 核心洞察：</strong>
                从一元到二元，甚至到多元，<strong>贝叶斯推断的核心公式结构保持不变</strong>。
                唯一变化是变量维度和计算复杂度。这种<strong>数学优雅性</strong>是贝叶斯方法的魅力所在！
              </div>
            </div>
          </div>

          {/* 革命性交互组件：维度跳跃可视化器 */}
          <DimensionJumpVisualizer />

          {/* Formula Components Detailed */}
          <div className="space-y-8 mb-10">
            {/* Likelihood */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
              <h3 className="text-lg font-bold text-blue-800 mb-4">
                🔵 二元似然概率 f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>)
              </h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-blue-700">
                  <strong>定义：</strong>在给定类别 Y = C<sub>k</sub> 的条件下，
                  特征 (X₁, X₂) = (x₁, x₂) 出现的<strong>条件概率密度</strong>。
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-mono text-center text-sm mb-2">
                    f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>)
                  </div>
                  <div className="text-xs text-center text-blue-700">
                    给定类别C<sub>k</sub>，特征(x₁,x₂)的二元概率密度函数
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-3 text-xs">
                  <div className="bg-blue-50 rounded p-3">
                    <div className="font-bold text-blue-800 mb-1">C₁: Setosa</div>
                    <div className="text-blue-700">
                      f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁)<br/>
                      Setosa类的二元PDF
                    </div>
                  </div>
                  <div className="bg-green-50 rounded p-3">
                    <div className="font-bold text-green-800 mb-1">C₂: Versicolor</div>
                    <div className="text-green-700">
                      f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₂)<br/>
                      Versicolor类的二元PDF
                    </div>
                  </div>
                  <div className="bg-purple-50 rounded p-3">
                    <div className="font-bold text-purple-800 mb-1">C₃: Virginica</div>
                    <div className="text-purple-700">
                      f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₃)<br/>
                      Virginica类的二元PDF
                    </div>
                  </div>
                </div>

                <div className="bg-cyan-100 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">🔧 如何估计？</div>
                  <div className="text-xs text-cyan-700 space-y-2">
                    <div>
                      <strong>方法1：二元KDE</strong>（第17章）<br/>
                      • 对每个类别的数据进行二元核密度估计<br/>
                      • 得到平滑的二元概率密度曲面<br/>
                      • 需要选择带宽参数h
                    </div>
                    <div>
                      <strong>方法2：参数方法</strong>（第10-11章）<br/>
                      • 假设服从二元高斯分布<br/>
                      • 估计均值向量μ和协方差矩阵Σ<br/>
                      • 使用二元高斯PDF公式
                    </div>
                  </div>
                </div>

                <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                  <strong>📊 可视化：</strong>
                  二元似然概率是一个<strong>三维曲面</strong>，
                  横轴是 x₁（花萼长度），纵轴是 x₂（花萼宽度），
                  竖轴是概率密度值。三个类别分别对应三个不同的3D曲面。
                </div>
              </div>
            </div>

            {/* Prior */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
              <h3 className="text-lg font-bold text-green-800 mb-4">
                🟢 先验概率 p<sub>Y</sub>(C<sub>k</sub>)
              </h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-green-700">
                  <strong>好消息：</strong>先验概率<strong>与特征维度无关</strong>！
                  无论是一元、二元还是多元贝叶斯推断，先验概率都是相同的。
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-mono text-center text-sm mb-2">
                    p<sub>Y</sub>(C<sub>k</sub>) = count(C<sub>k</sub>) / count(total), k = 1,2,3
                  </div>
                  <div className="text-xs text-center text-green-700">
                    类别C<sub>k</sub>在样本中的占比
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-3 text-xs text-center">
                  <div className="bg-red-50 rounded p-3 border-2 border-red-200">
                    <div className="font-bold text-red-800 mb-2">p<sub>Y</sub>(C₁)</div>
                    <div className="text-3xl font-bold text-red-700 mb-1">1/3</div>
                    <div className="text-red-600">Setosa: 50/150</div>
                  </div>
                  <div className="bg-green-50 rounded p-3 border-2 border-green-200">
                    <div className="font-bold text-green-800 mb-2">p<sub>Y</sub>(C₂)</div>
                    <div className="text-3xl font-bold text-green-700 mb-1">1/3</div>
                    <div className="text-green-600">Versicolor: 50/150</div>
                  </div>
                  <div className="bg-purple-50 rounded p-3 border-2 border-purple-200">
                    <div className="font-bold text-purple-800 mb-2">p<sub>Y</sub>(C₃)</div>
                    <div className="text-3xl font-bold text-purple-700 mb-1">1/3</div>
                    <div className="text-purple-600">Virginica: 50/150</div>
                  </div>
                </div>

                <div className="bg-emerald-100 rounded p-3 text-xs text-emerald-800">
                  <strong>💡 关键理解：</strong>
                  先验概率反映的是<strong>类别的分布</strong>，与我们使用多少个特征无关。
                  它是<strong>离散的概率质量</strong>，不是连续的概率密度。
                </div>
              </div>
            </div>

            {/* Joint */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
              <h3 className="text-lg font-bold text-purple-800 mb-4">
                🟣 二元联合概率 f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>)
              </h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-purple-700">
                  <strong>定义：</strong>特征 (X₁, X₂) = (x₁, x₂) 和类别 Y = C<sub>k</sub> 
                  <strong>同时发生</strong>的联合概率密度。
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-mono text-center text-sm mb-3">
                    f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>) = f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)
                  </div>
                  <div className="text-xs text-center text-purple-700 border-t border-purple-200 pt-2">
                    联合 = 似然 × 先验
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-3 text-xs">
                  <div className="bg-purple-50 rounded p-3 text-center">
                    <div className="font-bold text-purple-800 mb-2">联合概率</div>
                    <div className="text-purple-700">f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>)</div>
                    <div className="text-purple-600 mt-1">三维联合分布</div>
                  </div>
                  <div className="bg-blue-50 rounded p-3 text-center">
                    <div className="font-bold text-blue-800 mb-2">似然</div>
                    <div className="text-blue-700">f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>)</div>
                    <div className="text-blue-600 mt-1">二元PDF</div>
                  </div>
                  <div className="bg-green-50 rounded p-3 text-center">
                    <div className="font-bold text-green-800 mb-2">先验</div>
                    <div className="text-green-700">p<sub>Y</sub>(C<sub>k</sub>)</div>
                    <div className="text-green-600 mt-1">标量 = 1/3</div>
                  </div>
                </div>

                <div className="bg-pink-100 rounded p-4">
                  <div className="font-bold text-pink-800 mb-2 text-sm">🔍 直观理解</div>
                  <div className="text-xs text-pink-700">
                    联合概率 = 似然 × 先验，意味着：<br/>
                    • 将似然概率曲面按先验概率<strong>缩放</strong><br/>
                    • 对于鸢尾花数据，缩放系数 = 1/3<br/>
                    • 三个类别的联合曲面高度相对关系保持不变<br/>
                    • 联合曲面比似然曲面<strong>低</strong>（乘以1/3）
                  </div>
                </div>

                <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                  <strong>📊 可视化：</strong>
                  联合概率也是一个<strong>三维曲面</strong>，形状与似然曲面相似，
                  但高度缩放为原来的1/3。三个类别分别对应三个不同的联合概率曲面。
                </div>
              </div>
            </div>

            {/* Evidence */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
              <h3 className="text-lg font-bold text-amber-800 mb-4">
                🟠 二元证据因子 f<sub>X₁,X₂</sub>(x₁,x₂)
              </h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-amber-700">
                  <strong>定义：</strong>证据因子是特征 (X₁, X₂) 的<strong>边缘概率密度</strong>，
                  通过对所有类别的联合概率进行<strong>求和</strong>得到。
                </div>

                <div className="bg-amber-50 rounded p-4">
                  <div className="font-mono text-xs mb-3">
                    f<sub>X₁,X₂</sub>(x₁,x₂) = Σ<sub>k=1</sub><sup>3</sup> f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>)
                  </div>
                  <div className="font-mono text-xs mb-3">
                    = Σ<sub>k=1</sub><sup>3</sup> f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)
                  </div>
                  <div className="text-xs text-center text-amber-700 border-t border-amber-200 pt-2">
                    证据 = Σ 联合 = Σ (似然 × 先验)
                  </div>
                </div>

                <div className="bg-orange-100 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">🧮 具体计算</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-3 font-mono">
                      f<sub>X₁,X₂</sub>(x₁,x₂) =<br/>
                      &nbsp;&nbsp;f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₁) × (1/3) +<br/>
                      &nbsp;&nbsp;f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₂) × (1/3) +<br/>
                      &nbsp;&nbsp;f<sub>X₁,X₂|Y</sub>(x₁,x₂|C₃) × (1/3)
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 text-xs">
                  <div className="bg-amber-50 rounded p-3">
                    <div className="font-bold text-amber-800 mb-2">关键性质</div>
                    <div className="text-amber-700">
                      • 与类别Y无关<br/>
                      • 只依赖于特征(x₁,x₂)<br/>
                      • 归一化常数<br/>
                      • 保证后验概率之和=1
                    </div>
                  </div>
                  <div className="bg-orange-50 rounded p-3">
                    <div className="font-bold text-orange-800 mb-2">几何意义</div>
                    <div className="text-orange-700">
                      • 三个联合曲面"叠加"<br/>
                      • 在(x₁,x₂)处的高度求和<br/>
                      • 形成新的证据曲面<br/>
                      • 曲面积分 = 1
                    </div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-3 text-xs text-amber-800">
                  <strong>💡 为什么叫"证据"？</strong>
                  因为它代表<strong>观测到特征(x₁,x₂)的总概率</strong>，
                  是我们拥有的"证据"。在分类时，我们要问：
                  "给定这个证据，哪个类别的可能性最大？"
                </div>
              </div>
            </div>

            {/* Posterior */}
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 border-2 border-pink-300">
              <h3 className="text-lg font-bold text-pink-800 mb-4">
                🔴 二元后验概率 f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂)
              </h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-pink-700">
                  <strong>定义：</strong>在观测到特征 (X₁, X₂) = (x₁, x₂) 的条件下，
                  样本属于类别 C<sub>k</sub> 的<strong>条件概率</strong>。
                  这是我们<strong>最终用于分类的依据</strong>！
                </div>

                <div className="bg-pink-50 rounded p-4">
                  <div className="font-mono text-xs mb-3">
                    f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂) = f<sub>X₁,X₂,Y</sub>(x₁,x₂,C<sub>k</sub>) / f<sub>X₁,X₂</sub>(x₁,x₂)
                  </div>
                  <div className="font-mono text-xs mb-3">
                    = [f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)] / f<sub>X₁,X₂</sub>(x₁,x₂)
                  </div>
                  <div className="text-xs text-center text-pink-700 border-t border-pink-200 pt-2">
                    后验 = 联合 / 证据 = (似然 × 先验) / 证据
                  </div>
                </div>

                <div className="bg-rose-100 rounded p-4">
                  <div className="font-bold text-rose-800 mb-3 text-sm">🎯 分类决策规则（MAP）</div>
                  <div className="bg-white rounded p-3 mb-3">
                    <div className="font-mono text-center text-sm mb-2">
                      ŷ = argmax<sub>k</sub> f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂)
                    </div>
                    <div className="text-xs text-center text-rose-700">
                      选择后验概率最大的类别作为预测结果
                    </div>
                  </div>
                  <div className="text-xs text-rose-700">
                    • 计算三个后验概率：P(C₁|x₁,x₂), P(C₂|x₁,x₂), P(C₃|x₁,x₂)<br/>
                    • 比较大小，选择最大的<br/>
                    • 这就是<strong>最大后验概率 (MAP)</strong> 分类
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-3 text-xs text-center">
                  <div className="bg-red-50 rounded p-3 border-2 border-red-300">
                    <div className="font-bold text-red-800 mb-1">如果最大</div>
                    <div className="text-red-700 mb-2">P(C₁|x₁,x₂)</div>
                    <div className="text-red-600">→ 预测为 Setosa</div>
                  </div>
                  <div className="bg-green-50 rounded p-3 border-2 border-green-300">
                    <div className="font-bold text-green-800 mb-1">如果最大</div>
                    <div className="text-green-700 mb-2">P(C₂|x₁,x₂)</div>
                    <div className="text-green-600">→ 预测为 Versicolor</div>
                  </div>
                  <div className="bg-purple-50 rounded p-3 border-2 border-purple-300">
                    <div className="font-bold text-purple-800 mb-1">如果最大</div>
                    <div className="text-purple-700 mb-2">P(C₃|x₁,x₂)</div>
                    <div className="text-purple-600">→ 预测为 Virginica</div>
                  </div>
                </div>

                <div className="bg-pink-100 rounded p-4">
                  <div className="font-bold text-pink-800 mb-2 text-sm">✨ 后验概率的优美性质</div>
                  <div className="text-xs text-pink-700 space-y-1">
                    <div className="bg-white rounded p-2">
                      <strong>性质1：归一化</strong><br/>
                      f<sub>Y|X₁,X₂</sub>(C₁|x₁,x₂) + f<sub>Y|X₁,X₂</sub>(C₂|x₁,x₂) + f<sub>Y|X₁,X₂</sub>(C₃|x₁,x₂) = 1
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>性质2：概率范围</strong><br/>
                      0 ≤ f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂) ≤ 1, 对所有k
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>性质3：分类置信度</strong><br/>
                      后验概率值越大，分类置信度越高
                    </div>
                  </div>
                </div>

                <div className="bg-pink-100 rounded p-3 text-xs text-pink-800">
                  <strong>📊 可视化：</strong>
                  后验概率有三个曲面（对应三个类别），
                  在任意点(x₁,x₂)，三个曲面的高度之和恰好等于1。
                  分类决策边界就是两个曲面相交的地方！
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Visualization Placeholder */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">
              📊 交互式可视化：从2D到3D
            </h3>
            <div className="bg-white rounded-xl p-5">
              <div className="text-sm text-indigo-700 mb-4">
                下面的交互式组件将展示二元贝叶斯推断的各个环节：
                似然、先验、联合、证据、后验。
                你可以通过<strong>旋转3D视角</strong>、<strong>调整参数</strong>来深入理解这些概念。
              </div>
              <div className="grid md:grid-cols-2 gap-4 text-xs">
                <div className="bg-blue-50 rounded p-3">
                  <div className="font-bold text-blue-800 mb-1">🎨 可视化特点</div>
                  <div className="text-blue-700">
                    • 3D交互式曲面<br/>
                    • 支持旋转和缩放<br/>
                    • 实时参数调整<br/>
                    • 多视角对比
                  </div>
                </div>
                <div className="bg-purple-50 rounded p-3">
                  <div className="font-bold text-purple-800 mb-1">🎯 学习要点</div>
                  <div className="text-purple-700">
                    • 观察曲面形状<br/>
                    • 理解概率关系<br/>
                    • 体验分类过程<br/>
                    • 决策边界位置
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Interactive Components */}
          <BivariateLikelihood3DPlay />
          
          <div className="my-8"></div>
          
          <BivariateJoint3DPlay />
          
          <div className="my-8"></div>
          
          <BivariateEvidence3DPlay />
          
          <div className="my-8"></div>
          
          <BivariatePosterior3DPlay />

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 21.1 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-emerald-700 mb-2">二元贝叶斯推断</div>
                <div className="text-xs text-slate-600">
                  • 使用两个特征(X₁, X₂)<br/>
                  • 从一维扩展到二维<br/>
                  • 公式结构保持不变<br/>
                  • 提高分类准确率
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">五个核心要素</div>
                <div className="text-xs text-slate-600">
                  • 似然：f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>)<br/>
                  • 先验：p<sub>Y</sub>(C<sub>k</sub>) = 1/3<br/>
                  • 联合：似然 × 先验<br/>
                  • 证据：Σ 联合<br/>
                  • 后验：联合 / 证据
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-emerald-100 to-green-100 rounded-lg p-4">
              <div className="font-bold text-emerald-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-emerald-700">
                • <strong>维度扩展</strong>：从1D曲线到2D曲面，再到3D体积<br/>
                • <strong>数学优雅</strong>：公式结构完全一致，贝叶斯推断可扩展到任意维度<br/>
                • <strong>3D可视化</strong>：交互式3D图帮助理解复杂的概率关系<br/>
                • <strong>MAP分类</strong>：argmax后验概率 = 最佳分类决策<br/>
                • <strong>实际应用</strong>：多特征分类更准确，更接近实际问题
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent"></div>
          <span className="text-emerald-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent"></div>
        </div>

        {/* Section 21.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              21.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">分类决策边界与实际应用</h2>
              <p className="text-slate-500">Decision Boundaries and Practical Applications</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在21.1节中，我们详细讲解了二元贝叶斯推断的五个核心要素。
              本节将探讨如何利用<strong className="text-green-600">后验概率</strong>进行分类决策，
              重点关注<strong>决策边界</strong>的形成和<strong>分类准确率</strong>的提升。
            </p>
          </div>

          {/* MAP Classification Review */}
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 mb-8 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4">🎯 MAP分类决策：回顾与深入</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-pink-700">
                <strong>最大后验概率 (Maximum A Posteriori, MAP)</strong> 分类是贝叶斯分类的核心。
                对于任意观测点 (x₁, x₂)，我们计算它属于每个类别的后验概率，然后选择概率最大的类别。
              </div>

              <div className="bg-pink-50 rounded p-5">
                <div className="font-mono text-center text-base mb-3">
                  ŷ = argmax<sub>k∈{'{1,2,3}'}</sub> f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂)
                </div>
                <div className="text-xs text-center text-pink-700 border-t border-pink-200 pt-2">
                  公式(1)：MAP分类决策规则
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-red-50 rounded p-4 border-2 border-red-200">
                  <div className="text-center mb-2">
                    <div className="font-bold text-red-800 text-sm mb-1">决策区域 D₁</div>
                    <div className="text-xs text-red-700">Setosa 区域</div>
                  </div>
                  <div className="bg-white rounded p-2 text-xs text-red-600">
                    P(C₁|x₁,x₂) &gt; P(C₂|x₁,x₂)<br/>
                    且<br/>
                    P(C₁|x₁,x₂) &gt; P(C₃|x₁,x₂)
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4 border-2 border-green-200">
                  <div className="text-center mb-2">
                    <div className="font-bold text-green-800 text-sm mb-1">决策区域 D₂</div>
                    <div className="text-xs text-green-700">Versicolor 区域</div>
                  </div>
                  <div className="bg-white rounded p-2 text-xs text-green-600">
                    P(C₂|x₁,x₂) &gt; P(C₁|x₁,x₂)<br/>
                    且<br/>
                    P(C₂|x₁,x₂) &gt; P(C₃|x₁,x₂)
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4 border-2 border-purple-200">
                  <div className="text-center mb-2">
                    <div className="font-bold text-purple-800 text-sm mb-1">决策区域 D₃</div>
                    <div className="text-xs text-purple-700">Virginica 区域</div>
                  </div>
                  <div className="bg-white rounded p-2 text-xs text-purple-600">
                    P(C₃|x₁,x₂) &gt; P(C₁|x₁,x₂)<br/>
                    且<br/>
                    P(C₃|x₁,x₂) &gt; P(C₂|x₁,x₂)
                  </div>
                </div>
              </div>

              <div className="bg-rose-100 rounded p-4">
                <div className="font-bold text-rose-800 mb-2 text-sm">📊 几何解释</div>
                <div className="text-xs text-rose-700">
                  在特征空间 (x₁, x₂) 中，三个决策区域 D₁, D₂, D₃ 将整个平面分割成三个部分。
                  每个区域内的所有点都被分类到同一个类别。
                  区域之间的<strong>分界线</strong>就是<strong>决策边界 (Decision Boundary)</strong>。
                </div>
              </div>
            </div>
          </div>

          {/* Decision Boundary Formation */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">📐 决策边界的形成</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-indigo-700">
                决策边界是两个后验概率曲面<strong>相交</strong>的地方。
                在决策边界上，两个类别的后验概率<strong>相等</strong>。
              </div>

              <div className="bg-indigo-50 rounded p-5 space-y-3">
                <div className="font-bold text-indigo-800 text-sm mb-2">三条决策边界</div>
                
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-red-700 text-xs mb-1">边界 B₁₂：Setosa vs Versicolor</div>
                  <div className="font-mono text-xs text-slate-700">
                    f<sub>Y|X₁,X₂</sub>(C₁|x₁,x₂) = f<sub>Y|X₁,X₂</sub>(C₂|x₁,x₂)
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-green-700 text-xs mb-1">边界 B₁₃：Setosa vs Virginica</div>
                  <div className="font-mono text-xs text-slate-700">
                    f<sub>Y|X₁,X₂</sub>(C₁|x₁,x₂) = f<sub>Y|X₁,X₂</sub>(C₃|x₁,x₂)
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-700 text-xs mb-1">边界 B₂₃：Versicolor vs Virginica</div>
                  <div className="font-mono text-xs text-slate-700">
                    f<sub>Y|X₁,X₂</sub>(C₂|x₁,x₂) = f<sub>Y|X₁,X₂</sub>(C₃|x₁,x₂)
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">🔍 边界性质</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • 决策边界是<strong>曲线</strong>（非线性）<br/>
                    • 形状取决于似然分布<br/>
                    • 使用KDE：边界平滑<br/>
                    • 使用高斯：边界可能是二次曲线<br/>
                    • 三条边界围成三个区域
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">💡 直观理解</div>
                  <div className="text-xs text-cyan-700 space-y-1">
                    • 就像地图上的<strong>国界线</strong><br/>
                    • 边界两侧属于不同"国家"<br/>
                    • 边界上的点：难以决策<br/>
                    • 远离边界：分类置信度高<br/>
                    • 靠近边界：分类不确定性大
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-3 text-xs text-indigo-800">
                <strong>🎨 可视化提示：</strong>
                在3D后验概率曲面图中，决策边界对应于<strong>两个曲面相交的轮廓线</strong>。
                在平面等高线图中，决策边界是不同颜色区域的<strong>分界线</strong>。
              </div>
            </div>
          </div>

          {/* 革命性交互组件：决策边界探索器 */}
          <DecisionBoundaryExplorer />

          {/* Comparison: Univariate vs Bivariate */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📊 对比：一元 vs 二元分类</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                让我们对比使用<strong>一个特征</strong>和<strong>两个特征</strong>进行贝叶斯分类的效果差异。
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Univariate */}
                <div className="space-y-3">
                  <div className="bg-blue-100 rounded-lg p-4">
                    <div className="font-bold text-blue-800 mb-3 text-center">一元分类（Ch18）</div>
                    <div className="space-y-2 text-xs">
                      <div className="bg-white rounded p-3">
                        <div className="font-bold text-blue-700 mb-1">特征</div>
                        <div className="text-blue-600">只用 X₁（花萼长度）</div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="font-bold text-blue-700 mb-1">决策边界</div>
                        <div className="text-blue-600">数轴上的<strong>点</strong><br/>两个阈值点分割</div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="font-bold text-blue-700 mb-1">可视化</div>
                        <div className="text-blue-600">2D曲线图</div>
                      </div>
                      <div className="bg-red-100 rounded p-3">
                        <div className="font-bold text-red-700 mb-1">局限性</div>
                        <div className="text-red-600">
                          • 信息有限<br/>
                          • 重叠区域多<br/>
                          • 准确率受限<br/>
                          • 难以区分C₂和C₃
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bivariate */}
                <div className="space-y-3">
                  <div className="bg-emerald-100 rounded-lg p-4">
                    <div className="font-bold text-emerald-800 mb-3 text-center">二元分类（本章）</div>
                    <div className="space-y-2 text-xs">
                      <div className="bg-white rounded p-3">
                        <div className="font-bold text-emerald-700 mb-1">特征</div>
                        <div className="text-emerald-600">X₁（长度）+ X₂（宽度）</div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="font-bold text-emerald-700 mb-1">决策边界</div>
                        <div className="text-emerald-600">平面上的<strong>曲线</strong><br/>三条边界曲线</div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="font-bold text-emerald-700 mb-1">可视化</div>
                        <div className="text-emerald-600">3D曲面 + 等高线</div>
                      </div>
                      <div className="bg-green-100 rounded p-3">
                        <div className="font-bold text-green-700 mb-1">优势</div>
                        <div className="text-green-600">
                          • 信息丰富<br/>
                          • 区分更清晰<br/>
                          • 准确率提高<br/>
                          • 更接近实际
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">📈 准确率提升示例</div>
                <div className="text-xs text-purple-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>假设数据：</strong><br/>
                    • 一元分类准确率：~85%<br/>
                    • 二元分类准确率：~95%<br/>
                    • 提升幅度：约10个百分点
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>提升原因：</strong><br/>
                    增加的第二个特征（花萼宽度）提供了<strong>互补信息</strong>，
                    使得原本在一元空间中重叠的样本，在二元空间中可以被更好地分离。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Practical Applications */}
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 mb-8 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">🌍 实际应用场景</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-6">
              <div className="text-sm text-teal-700">
                二元（甚至多元）贝叶斯推断在现实世界中有广泛应用。
                以下是几个典型场景：
              </div>

              {/* Medical Diagnosis */}
              <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl">🏥</span>
                  <div className="flex-1">
                    <div className="font-bold text-red-800 mb-2">医疗诊断</div>
                    <div className="text-xs text-red-700 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>场景：</strong>根据多个生理指标诊断疾病<br/>
                        <strong>特征：</strong>体温、血压、心率、血糖等<br/>
                        <strong>类别：</strong>健康、疑似、确诊<br/>
                        <strong>先验：</strong>疾病流行率数据
                      </div>
                      <div className="bg-red-50 rounded p-2 text-xs">
                        💡 <strong>优势：</strong>整合医生经验（先验）和检查结果（似然），
                        给出概率性诊断建议，而非简单的是/否判断
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Spam Filter */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl">📧</span>
                  <div className="flex-1">
                    <div className="font-bold text-orange-800 mb-2">垃圾邮件过滤</div>
                    <div className="text-xs text-orange-700 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>场景：</strong>判断邮件是否为垃圾邮件<br/>
                        <strong>特征：</strong>关键词频率、发件人、链接数量等<br/>
                        <strong>类别：</strong>正常邮件、垃圾邮件<br/>
                        <strong>先验：</strong>历史垃圾邮件比例
                      </div>
                      <div className="bg-orange-50 rounded p-2 text-xs">
                        💡 <strong>应用：</strong>朴素贝叶斯分类器是最经典的垃圾邮件过滤算法之一，
                        可以随着用户标记不断更新（迭代学习）
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendation System */}
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl">🎬</span>
                  <div className="flex-1">
                    <div className="font-bold text-purple-800 mb-2">推荐系统</div>
                    <div className="text-xs text-purple-700 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>场景：</strong>预测用户对商品/电影的偏好<br/>
                        <strong>特征：</strong>用户年龄、历史行为、商品属性等<br/>
                        <strong>类别：</strong>喜欢、不喜欢、不确定<br/>
                        <strong>先验：</strong>用户群体偏好统计
                      </div>
                      <div className="bg-purple-50 rounded p-2 text-xs">
                        💡 <strong>价值：</strong>贝叶斯方法能够自然地处理<strong>冷启动问题</strong>，
                        即使新用户数据很少，也能利用群体先验给出合理推荐
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Financial Risk */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl">💰</span>
                  <div className="flex-1">
                    <div className="font-bold text-green-800 mb-2">金融风险评估</div>
                    <div className="text-xs text-green-700 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>场景：</strong>评估贷款申请的违约风险<br/>
                        <strong>特征：</strong>收入、信用记录、负债率、年龄等<br/>
                        <strong>类别：</strong>低风险、中风险、高风险<br/>
                        <strong>先验：</strong>历史违约率数据
                      </div>
                      <div className="bg-green-50 rounded p-2 text-xs">
                        💡 <strong>关键：</strong>贝叶斯方法提供<strong>概率性风险评分</strong>，
                        而非简单的批准/拒绝，有助于制定差异化的利率策略
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Computer Vision */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl">👁️</span>
                  <div className="flex-1">
                    <div className="font-bold text-blue-800 mb-2">计算机视觉</div>
                    <div className="text-xs text-blue-700 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>场景：</strong>图像中的物体识别<br/>
                        <strong>特征：</strong>颜色直方图、纹理特征、边缘信息等<br/>
                        <strong>类别：</strong>猫、狗、鸟、其他<br/>
                        <strong>先验：</strong>不同物体出现频率
                      </div>
                      <div className="bg-blue-50 rounded p-2 text-xs">
                        💡 <strong>扩展：</strong>虽然深度学习已主导计算机视觉，
                        但贝叶斯方法仍在<strong>小样本学习</strong>和<strong>不确定性量化</strong>中发挥作用
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-teal-100 rounded p-4">
                <div className="font-bold text-teal-800 mb-2 text-sm">🔑 共同特点</div>
                <div className="text-xs text-teal-700 grid md:grid-cols-2 gap-3">
                  <div className="bg-white rounded p-3">
                    <strong>1. 多特征融合</strong><br/>
                    需要综合多个维度的信息
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>2. 先验知识</strong><br/>
                    可以利用历史数据或领域经验
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>3. 概率性输出</strong><br/>
                    不仅给出分类结果，还给出置信度
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>4. 持续学习</strong><br/>
                    可以随新数据不断更新模型
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Advantages and Limitations */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 mb-8 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">⚖️ 优势与局限</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Advantages */}
                <div className="space-y-3">
                  <div className="font-bold text-green-800 mb-3 text-center text-lg">✅ 优势</div>
                  
                  <div className="bg-green-50 rounded p-4 border-l-4 border-green-400">
                    <div className="font-bold text-green-800 mb-2 text-sm">1. 融合先验知识</div>
                    <div className="text-xs text-green-700">
                      可以自然地整合领域专家经验和历史数据，
                      在数据稀缺时特别有价值
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-4 border-l-4 border-emerald-400">
                    <div className="font-bold text-emerald-800 mb-2 text-sm">2. 概率性输出</div>
                    <div className="text-xs text-emerald-700">
                      不仅给出分类结果，还给出每个类别的概率，
                      便于评估分类的<strong>不确定性</strong>
                    </div>
                  </div>

                  <div className="bg-teal-50 rounded p-4 border-l-4 border-teal-400">
                    <div className="font-bold text-teal-800 mb-2 text-sm">3. 理论基础扎实</div>
                    <div className="text-xs text-teal-700">
                      基于<strong>概率论</strong>和<strong>贝叶斯定理</strong>，
                      数学原理清晰，可解释性强
                    </div>
                  </div>

                  <div className="bg-cyan-50 rounded p-4 border-l-4 border-cyan-400">
                    <div className="font-bold text-cyan-800 mb-2 text-sm">4. 迭代更新</div>
                    <div className="text-xs text-cyan-700">
                      后验可作为新先验，支持<strong>在线学习</strong>，
                      随数据流不断更新模型
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded p-4 border-l-4 border-blue-400">
                    <div className="font-bold text-blue-800 mb-2 text-sm">5. 小样本友好</div>
                    <div className="text-xs text-blue-700">
                      在样本量有限时，先验知识可以<strong>正则化</strong>模型，
                      避免过拟合
                    </div>
                  </div>
                </div>

                {/* Limitations */}
                <div className="space-y-3">
                  <div className="font-bold text-red-800 mb-3 text-center text-lg">⚠️ 局限</div>
                  
                  <div className="bg-red-50 rounded p-4 border-l-4 border-red-400">
                    <div className="font-bold text-red-800 mb-2 text-sm">1. 先验选择敏感</div>
                    <div className="text-xs text-red-700">
                      <strong>不合适的先验</strong>会误导推断结果，
                      尤其在数据量少时影响更大
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded p-4 border-l-4 border-orange-400">
                    <div className="font-bold text-orange-800 mb-2 text-sm">2. 计算复杂度高</div>
                    <div className="text-xs text-orange-700">
                      证据因子的积分<strong>往往无解析解</strong>，
                      需要数值方法（如MCMC），计算成本高
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded p-4 border-l-4 border-amber-400">
                    <div className="font-bold text-amber-800 mb-2 text-sm">3. 高维诅咒</div>
                    <div className="text-xs text-amber-700">
                      特征维度增加时，<strong>KDE等非参数方法</strong>
                      需要指数级增长的样本量
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded p-4 border-l-4 border-yellow-400">
                    <div className="font-bold text-yellow-800 mb-2 text-sm">4. 分布假设</div>
                    <div className="text-xs text-yellow-700">
                      参数方法（如假设高斯分布）在<strong>分布假设错误</strong>时
                      会导致较大偏差
                    </div>
                  </div>

                  <div className="bg-rose-50 rounded p-4 border-l-4 border-rose-400">
                    <div className="font-bold text-rose-800 mb-2 text-sm">5. 可扩展性问题</div>
                    <div className="text-xs text-rose-700">
                      对于<strong>超大规模数据集</strong>，
                      贝叶斯方法的计算效率可能不如某些判别式模型
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-100 rounded p-4 mt-4">
                <div className="font-bold text-amber-800 mb-2 text-sm text-center">💡 权衡与选择</div>
                <div className="text-xs text-amber-700 text-center">
                  贝叶斯方法不是万能的，但在<strong>需要融合先验知识</strong>、
                  <strong>量化不确定性</strong>、<strong>样本量有限</strong>的场景下，
                  它是一个强有力的工具。实际应用中要根据具体问题特点选择合适的方法。
                </div>
              </div>
            </div>
          </div>

          {/* Extension to Multivariate */}
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-6 mb-8 border-2 border-slate-300">
            <h3 className="text-lg font-bold text-slate-800 mb-4">🚀 扩展到多元贝叶斯推断</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-slate-700">
                从一元到二元，我们看到了维度扩展的威力。
                那么，能否继续扩展到<strong>三个、四个、甚至更多特征</strong>呢？
              </div>

              <div className="bg-slate-50 rounded p-5">
                <div className="font-bold text-slate-800 mb-3">答案是：当然可以！</div>
                
                <div className="space-y-3 text-xs">
                  <div className="bg-white rounded p-3">
                    <strong>数学形式：</strong><br/>
                    对于 d 个特征 X₁, X₂, ..., X<sub>d</sub>，贝叶斯推断公式为：<br/>
                    <div className="font-mono bg-slate-50 rounded p-2 my-2 text-center">
                      f<sub>Y|X₁,...,X<sub>d</sub></sub>(C<sub>k</sub>|x₁,...,x<sub>d</sub>) ∝ f<sub>X₁,...,X<sub>d</sub>|Y</sub>(x₁,...,x<sub>d</sub>|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded p-3">
                    <strong>鸢尾花数据：</strong><br/>
                    实际上有<strong>4个特征</strong>：花萼长度、花萼宽度、花瓣长度、花瓣宽度<br/>
                    使用全部4个特征的四元贝叶斯推断，分类效果会进一步提升
                  </div>

                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-green-50 rounded p-3">
                      <strong>✅ 优势：</strong><br/>
                      • 信息更全面<br/>
                      • 准确率更高<br/>
                      • 更符合实际问题
                    </div>
                    <div className="bg-orange-50 rounded p-3">
                      <strong>⚠️ 挑战：</strong><br/>
                      • 可视化困难（4D+）<br/>
                      • 计算复杂度上升<br/>
                      • 需要更多样本
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded p-4">
                <div className="font-bold text-indigo-800 mb-2 text-sm">🔮 未来方向</div>
                <div className="text-xs text-indigo-700">
                  • <strong>朴素贝叶斯</strong>：假设特征独立，简化计算<br/>
                  • <strong>贝叶斯网络</strong>：建模特征间的依赖关系<br/>
                  • <strong>深度贝叶斯</strong>：结合深度学习和贝叶斯方法<br/>
                  • <strong>MCMC方法</strong>（第22章）：处理复杂后验分布
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 21.2 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">MAP分类决策</div>
                <div className="text-xs text-slate-600">
                  • argmax 后验概率<br/>
                  • 三个决策区域<br/>
                  • 决策边界形成<br/>
                  • 曲线而非直线
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">一元vs二元</div>
                <div className="text-xs text-slate-600">
                  • 维度扩展优势<br/>
                  • 准确率提升<br/>
                  • 从点到曲线<br/>
                  • 信息更丰富
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-teal-700 mb-2">实际应用</div>
                <div className="text-xs text-slate-600">
                  • 医疗诊断<br/>
                  • 垃圾邮件过滤<br/>
                  • 推荐系统<br/>
                  • 风险评估
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
              <div className="font-bold text-green-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-green-700">
                • <strong>决策边界</strong>：后验概率曲面相交处，分割特征空间<br/>
                • <strong>维度优势</strong>：更多特征→更多信息→更高准确率<br/>
                • <strong>广泛应用</strong>：从医疗到金融，贝叶斯分类无处不在<br/>
                • <strong>优势局限</strong>：理论优雅但计算复杂，需权衡选择<br/>
                • <strong>可扩展性</strong>：原理可推广到任意维度，但需克服挑战<br/>
                • <strong>实践价值</strong>：概率性输出、融合先验、迭代学习的独特优势
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent"></div>
          <span className="text-emerald-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent"></div>
        </div>

        {/* Section 21.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              21.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">朴素贝叶斯假设与计算优化</h2>
              <p className="text-slate-500">Naive Bayes Assumption and Computational Optimization</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在21.1和21.2节中，我们学习了完整的二元贝叶斯推断。
              然而，在实际应用中，随着<strong className="text-blue-600">特征维度</strong>的增加，
              计算复杂度会<strong>指数级增长</strong>。
              本节将介绍一个重要的简化假设——<strong className="text-blue-600">朴素贝叶斯假设</strong>，
              以及相关的<strong>计算优化</strong>技巧。
            </p>
          </div>

          {/* The Curse of Dimensionality */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6 mb-8 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">⚠️ 维度灾难（Curse of Dimensionality）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700">
                随着特征维度 d 的增加，贝叶斯推断面临的<strong>计算挑战</strong>急剧上升。
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded p-4 border-2 border-blue-200">
                  <div className="text-center mb-2">
                    <div className="font-bold text-blue-800 text-sm">一元（d=1）</div>
                    <div className="text-2xl font-bold text-blue-700 my-2">O(n)</div>
                  </div>
                  <div className="text-xs text-blue-600">
                    • 1D KDE<br/>
                    • 样本密度：n<br/>
                    • 计算简单
                  </div>
                </div>

                <div className="bg-emerald-50 rounded p-4 border-2 border-emerald-200">
                  <div className="text-center mb-2">
                    <div className="font-bold text-emerald-800 text-sm">二元（d=2）</div>
                    <div className="text-2xl font-bold text-emerald-700 my-2">O(n²)</div>
                  </div>
                  <div className="text-xs text-emerald-600">
                    • 2D KDE<br/>
                    • 样本密度：√n<br/>
                    • 复杂度平方增长
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4 border-2 border-purple-200">
                  <div className="text-center mb-2">
                    <div className="font-bold text-purple-800 text-sm">多元（d≥3）</div>
                    <div className="text-2xl font-bold text-purple-700 my-2">O(n^d)</div>
                  </div>
                  <div className="text-xs text-purple-600">
                    • d-D KDE<br/>
                    • 样本密度：n^(1/d)<br/>
                    • 指数级增长
                  </div>
                </div>
              </div>

              <div className="bg-red-100 rounded p-4">
                <div className="font-bold text-red-800 mb-2 text-sm">💥 具体问题</div>
                <div className="text-xs text-red-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>1. 样本稀疏性：</strong><br/>
                    维度每增加1，需要的样本量呈指数增长。
                    例如，1D需要100个样本，2D需要10,000个，3D需要1,000,000个！
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>2. 计算成本：</strong><br/>
                    KDE需要计算每个查询点到所有训练样本的距离，
                    d维空间中的距离计算成本为O(d)，总复杂度O(nd)
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>3. 存储开销：</strong><br/>
                    需要存储d维协方差矩阵（d×d），
                    以及所有样本的d维坐标
                  </div>
                </div>
              </div>

              <div className="bg-orange-100 rounded p-3 text-xs text-orange-800">
                <strong>🎯 解决方案：</strong>
                我们需要一个<strong>简化假设</strong>来降低计算复杂度，
                这就是<strong>朴素贝叶斯假设</strong>的动机！
              </div>
            </div>
          </div>

          {/* Naive Bayes Assumption */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">🎯 朴素贝叶斯假设</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-indigo-700">
                <strong>核心思想：</strong>假设在给定类别Y的条件下，
                所有特征X₁, X₂, ..., X<sub>d</sub>之间<strong>条件独立</strong>。
              </div>

              <div className="bg-indigo-50 rounded p-5 space-y-3">
                <div className="font-bold text-indigo-800 text-center mb-3">朴素贝叶斯假设公式</div>
                
                <div className="bg-white rounded p-4">
                  <div className="font-mono text-center text-sm mb-3">
                    f<sub>X₁,X₂,...,X<sub>d</sub>|Y</sub>(x₁,x₂,...,x<sub>d</sub>|C<sub>k</sub>) = 
                    ∏<sub>i=1</sub><sup>d</sup> f<sub>X<sub>i</sub>|Y</sub>(x<sub>i</sub>|C<sub>k</sub>)
                  </div>
                  <div className="text-xs text-center text-indigo-700 border-t border-indigo-200 pt-2">
                    公式(2)：d维似然分解为d个一维似然的乘积
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-3">
                  <div className="font-bold text-blue-800 mb-2 text-sm">对于鸢尾花二元分类（d=2）：</div>
                  <div className="font-mono text-xs text-center bg-white rounded p-3">
                    f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) = f<sub>X₁|Y</sub>(x₁|C<sub>k</sub>) · f<sub>X₂|Y</sub>(x₂|C<sub>k</sub>)
                  </div>
                  <div className="text-xs text-blue-700 mt-2 text-center">
                    二维似然 = 花萼长度似然 × 花萼宽度似然
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ "朴素"的优势</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • <strong>计算简单</strong>：从O(n^d)降到O(nd)<br/>
                    • <strong>样本高效</strong>：每个特征独立估计<br/>
                    • <strong>易于实现</strong>：分别做一维KDE<br/>
                    • <strong>可解释性</strong>：每个特征独立作用<br/>
                    • <strong>鲁棒性强</strong>：部分特征缺失也能工作
                  </div>
                </div>

                <div className="bg-red-50 rounded p-4 border-l-4 border-red-400">
                  <div className="font-bold text-red-800 mb-2 text-sm">⚠️ "朴素"的代价</div>
                  <div className="text-xs text-red-700 space-y-1">
                    • <strong>假设强</strong>：特征实际可能相关<br/>
                    • <strong>信息损失</strong>：忽略特征间协同效应<br/>
                    • <strong>概率偏差</strong>：后验概率可能不准确<br/>
                    • <strong>决策边界</strong>：限制为轴对齐形状<br/>
                    • <strong>性能受限</strong>：准确率可能低于完整模型
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-3 text-xs text-indigo-800">
                <strong>🤔 为什么叫"朴素"（Naive）？</strong><br/>
                因为这个假设过于<strong>简单</strong>，甚至可以说有点"天真"。
                现实中的特征往往是相关的（如花萼长度和宽度通常正相关），
                但朴素贝叶斯<strong>"天真地"假设它们独立</strong>。
                尽管假设不成立，但在很多实际问题中<strong>效果依然很好</strong>！
              </div>
            </div>
          </div>

          {/* Conditional Independence Illustration */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🔗 条件独立 vs 独立</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700">
                朴素贝叶斯假设的是<strong>条件独立</strong>，而非<strong>无条件独立</strong>。
                这两个概念有重要区别！
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="font-bold text-red-800 text-center mb-2">❌ 不要求：无条件独立</div>
                  <div className="bg-red-50 rounded p-4">
                    <div className="font-mono text-xs mb-2 text-center">
                      f<sub>X₁,X₂</sub>(x₁,x₂) ≠ f<sub>X₁</sub>(x₁) · f<sub>X₂</sub>(x₂)
                    </div>
                    <div className="text-xs text-red-700">
                      <strong>含义：</strong><br/>
                      X₁和X₂在整体数据中<strong>可以相关</strong>。<br/>
                      例如：花萼长和宽通常正相关
                    </div>
                  </div>
                  <div className="bg-white rounded p-3 border-2 border-red-200">
                    <div className="text-xs text-red-600 text-center">
                      ✓ 允许特征在全局数据中相关
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="font-bold text-green-800 text-center mb-2">✅ 要求：条件独立</div>
                  <div className="bg-green-50 rounded p-4">
                    <div className="font-mono text-xs mb-2 text-center">
                      f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) = f<sub>X₁|Y</sub>(x₁|C<sub>k</sub>) · f<sub>X₂|Y</sub>(x₂|C<sub>k</sub>)
                    </div>
                    <div className="text-xs text-green-700">
                      <strong>含义：</strong><br/>
                      给定类别后，X₁和X₂<strong>条件独立</strong>。<br/>
                      例如：给定是Setosa，长宽独立
                    </div>
                  </div>
                  <div className="bg-white rounded p-3 border-2 border-green-200">
                    <div className="text-xs text-green-600 text-center">
                      ✓ 假设在给定类别内特征独立
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">🎓 直观理解</div>
                <div className="text-xs text-purple-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>类比：</strong>考试成绩和学习时间<br/>
                    • <strong>全局相关</strong>：学习时间长的学生，成绩通常较高<br/>
                    • <strong>类内独立</strong>：但如果限定"优秀学生"这个子群体，
                    学习时间和最终成绩可能就不那么相关了（都很高）
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>鸢尾花例子：</strong><br/>
                    • <strong>全局相关</strong>：整体数据中，花萼长度和宽度有相关性<br/>
                    • <strong>类内独立</strong>：但限定在Setosa类内部，
                    朴素贝叶斯假设长度和宽度的变化相互独立
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Computational Comparison */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">⚡ 计算复杂度对比</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                让我们具体比较完整贝叶斯和朴素贝叶斯的计算成本。
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-cyan-100">
                      <th className="border border-cyan-300 p-2">方法</th>
                      <th className="border border-cyan-300 p-2">似然估计</th>
                      <th className="border border-cyan-300 p-2">参数数量</th>
                      <th className="border border-cyan-300 p-2">样本需求</th>
                      <th className="border border-cyan-300 p-2">预测复杂度</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-blue-50">
                      <td className="border border-cyan-300 p-2 font-bold text-blue-800">完整贝叶斯<br/>(二元)</td>
                      <td className="border border-cyan-300 p-2 text-blue-700">
                        二维KDE<br/>
                        f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>)
                      </td>
                      <td className="border border-cyan-300 p-2 text-blue-700">
                        高斯：5参数<br/>
                        (μ₁, μ₂, σ₁₁, σ₂₂, σ₁₂)
                      </td>
                      <td className="border border-cyan-300 p-2 text-blue-700">
                        O(n²)<br/>
                        需要密集采样
                      </td>
                      <td className="border border-cyan-300 p-2 text-blue-700">
                        O(d²)<br/>
                        协方差矩阵计算
                      </td>
                    </tr>
                    <tr className="bg-green-50">
                      <td className="border border-cyan-300 p-2 font-bold text-green-800">朴素贝叶斯<br/>(二元)</td>
                      <td className="border border-cyan-300 p-2 text-green-700">
                        两个一维KDE<br/>
                        f<sub>X₁|Y</sub> · f<sub>X₂|Y</sub>
                      </td>
                      <td className="border border-cyan-300 p-2 text-green-700">
                        高斯：4参数<br/>
                        (μ₁, σ₁, μ₂, σ₂)
                      </td>
                      <td className="border border-cyan-300 p-2 text-green-700">
                        O(2n)<br/>
                        分别对每维采样
                      </td>
                      <td className="border border-cyan-300 p-2 text-green-700">
                        O(d)<br/>
                        独立计算相乘
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-3 gap-3 text-xs">
                <div className="bg-red-50 rounded p-3">
                  <div className="font-bold text-red-800 mb-1">参数减少</div>
                  <div className="text-red-700">
                    二维：5→4（20%减少）<br/>
                    三维：14→6（57%减少）<br/>
                    d维：d(d+3)/2 → 2d
                  </div>
                </div>
                <div className="bg-green-50 rounded p-3">
                  <div className="font-bold text-green-800 mb-1">样本效率</div>
                  <div className="text-green-700">
                    不需要覆盖整个d维空间<br/>
                    只需在每个维度上有足够样本
                  </div>
                </div>
                <div className="bg-blue-50 rounded p-3">
                  <div className="font-bold text-blue-800 mb-1">计算加速</div>
                  <div className="text-blue-700">
                    避免协方差矩阵求逆<br/>
                    并行计算每个维度
                  </div>
                </div>
              </div>

              <div className="bg-cyan-100 rounded p-3 text-xs text-cyan-800">
                <strong>📊 实际效果：</strong>
                对于鸢尾花分类，朴素贝叶斯的准确率可能从95%降到90-92%，
                但训练速度提升3-5倍，内存占用减少40%。
                这种<strong>性能-效率权衡</strong>在很多应用中是值得的！
              </div>
            </div>
          </div>

          {/* Practical Implementation */}
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6 mb-8 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🛠️ 朴素贝叶斯实现步骤</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-amber-700 mb-3">
                让我们看看如何在鸢尾花分类中实现朴素贝叶斯。
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-blue-500 text-white rounded-full font-bold text-sm">1</span>
                    <div className="font-bold text-blue-800">数据准备</div>
                  </div>
                  <div className="text-xs text-blue-700 ml-11">
                    • 提取特征：花萼长度X₁、花萼宽度X₂<br/>
                    • 按类别分组：C₁(Setosa)、C₂(Versicolor)、C₃(Virginica)<br/>
                    • 每类各50个样本
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-green-500 text-white rounded-full font-bold text-sm">2</span>
                    <div className="font-bold text-green-800">计算先验概率</div>
                  </div>
                  <div className="text-xs text-green-700 ml-11">
                    • p<sub>Y</sub>(C₁) = p<sub>Y</sub>(C₂) = p<sub>Y</sub>(C₃) = 1/3<br/>
                    • （鸢尾花数据类别均衡）
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-purple-500 text-white rounded-full font-bold text-sm">3</span>
                    <div className="font-bold text-purple-800">估计一维似然（关键！）</div>
                  </div>
                  <div className="text-xs text-purple-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>对每个类别k和每个特征i：</strong><br/>
                      • 使用该类的样本估计 f<sub>X<sub>i</sub>|Y</sub>(x<sub>i</sub>|C<sub>k</sub>)<br/>
                      • 方法1：一维KDE（第17章）<br/>
                      • 方法2：假设高斯分布，估计均值μ和方差σ²
                    </div>
                    <div className="bg-purple-100 rounded p-2">
                      <strong>共需估计：</strong> 3类 × 2特征 = 6个一维分布
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white rounded-full font-bold text-sm">4</span>
                    <div className="font-bold text-orange-800">计算后验概率</div>
                  </div>
                  <div className="text-xs text-orange-700 ml-11">
                    对于新样本(x₁, x₂)，计算每个类别的后验：<br/>
                    <div className="bg-white rounded p-2 my-2 font-mono text-xs">
                      P(C<sub>k</sub>|x₁,x₂) ∝ f<sub>X₁|Y</sub>(x₁|C<sub>k</sub>) · f<sub>X₂|Y</sub>(x₂|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)
                    </div>
                    注意：似然是两个一维概率的<strong>乘积</strong>
                  </div>
                </div>

                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-pink-500 text-white rounded-full font-bold text-sm">5</span>
                    <div className="font-bold text-pink-800">MAP分类决策</div>
                  </div>
                  <div className="text-xs text-pink-700 ml-11">
                    • 选择后验概率最大的类别<br/>
                    • ŷ = argmax<sub>k</sub> P(C<sub>k</sub>|x₁,x₂)<br/>
                    • 可以跳过归一化（证据因子）
                  </div>
                </div>
              </div>

              <div className="bg-amber-100 rounded p-4">
                <div className="font-bold text-amber-800 mb-2 text-sm">💻 伪代码</div>
                <div className="bg-slate-800 rounded p-3 text-xs font-mono text-green-400">
                  <div># 训练阶段</div>
                  <div>for each class k in {'{C₁, C₂, C₃}'}:</div>
                  <div>&nbsp;&nbsp;compute prior[k] = count(k) / total</div>
                  <div>&nbsp;&nbsp;for each feature i in {'{1, 2}'}:</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;estimate likelihood[k][i] using 1D KDE</div>
                  <div></div>
                  <div># 预测阶段</div>
                  <div>for each class k:</div>
                  <div>&nbsp;&nbsp;posterior[k] = prior[k]</div>
                  <div>&nbsp;&nbsp;for each feature i:</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;posterior[k] *= likelihood[k][i](x<sub>i</sub>)</div>
                  <div></div>
                  <div>prediction = argmax(posterior)</div>
                </div>
              </div>
            </div>
          </div>

          {/* When to Use Naive Bayes */}
          <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">🤔 何时使用朴素贝叶斯？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="font-bold text-green-800 text-center mb-2">✅ 适合使用的场景</div>
                  
                  <div className="bg-green-50 rounded p-4 border-l-4 border-green-400">
                    <div className="font-bold text-green-800 mb-2 text-sm">1. 高维数据</div>
                    <div className="text-xs text-green-700">
                      特征维度d较大（d&gt;10），
                      完整贝叶斯计算不可行
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-4 border-l-4 border-emerald-400">
                    <div className="font-bold text-emerald-800 mb-2 text-sm">2. 样本量有限</div>
                    <div className="text-xs text-emerald-700">
                      训练样本不足以可靠估计
                      高维联合分布
                    </div>
                  </div>

                  <div className="bg-teal-50 rounded p-4 border-l-4 border-teal-400">
                    <div className="font-bold text-teal-800 mb-2 text-sm">3. 实时预测需求</div>
                    <div className="text-xs text-teal-700">
                      需要快速分类，
                      计算资源受限
                    </div>
                  </div>

                  <div className="bg-cyan-50 rounded p-4 border-l-4 border-cyan-400">
                    <div className="font-bold text-cyan-800 mb-2 text-sm">4. 特征弱相关</div>
                    <div className="text-xs text-cyan-700">
                      特征间相关性较弱，
                      独立假设较合理
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded p-4 border-l-4 border-blue-400">
                    <div className="font-bold text-blue-800 mb-2 text-sm">5. 文本分类</div>
                    <div className="text-xs text-blue-700">
                      词袋模型，词与词
                      条件独立假设常成立
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="font-bold text-red-800 text-center mb-2">❌ 不适合使用的场景</div>
                  
                  <div className="bg-red-50 rounded p-4 border-l-4 border-red-400">
                    <div className="font-bold text-red-800 mb-2 text-sm">1. 特征强相关</div>
                    <div className="text-xs text-red-700">
                      特征间有明显的依赖关系
                      （如身高与体重）
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded p-4 border-l-4 border-orange-400">
                    <div className="font-bold text-orange-800 mb-2 text-sm">2. 需要准确概率</div>
                    <div className="text-xs text-orange-700">
                      不仅需要分类结果，
                      还需要精确的概率估计
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded p-4 border-l-4 border-amber-400">
                    <div className="font-bold text-amber-800 mb-2 text-sm">3. 低维精确任务</div>
                    <div className="text-xs text-amber-700">
                      特征少（d≤5）且样本充足，
                      可以用完整贝叶斯
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded p-4 border-l-4 border-yellow-400">
                    <div className="font-bold text-yellow-800 mb-2 text-sm">4. 特征交互重要</div>
                    <div className="text-xs text-yellow-700">
                      分类依赖特征间的
                      交互效应（如XOR问题）
                    </div>
                  </div>

                  <div className="bg-rose-50 rounded p-4 border-l-4 border-rose-400">
                    <div className="font-bold text-rose-800 mb-2 text-sm">5. 对性能要求极高</div>
                    <div className="text-xs text-rose-700">
                      可接受更高计算成本
                      以换取最佳准确率
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-teal-100 rounded p-4">
                <div className="font-bold text-teal-800 mb-2 text-sm text-center">💡 实践建议</div>
                <div className="text-xs text-teal-700 grid md:grid-cols-2 gap-3">
                  <div className="bg-white rounded p-3">
                    <strong>1. 先尝试朴素贝叶斯：</strong><br/>
                    作为baseline，快速验证思路
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>2. 性能不足再升级：</strong><br/>
                    如果准确率不够，再用完整模型
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>3. 结合特征工程：</strong><br/>
                    通过特征变换减少相关性
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>4. 混合使用：</strong><br/>
                    部分特征独立，部分联合建模
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Extensions and Variations */}
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-6 mb-8 border-2 border-slate-300">
            <h3 className="text-lg font-bold text-slate-800 mb-4">🔬 朴素贝叶斯的变体与扩展</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-5">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📊</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2">高斯朴素贝叶斯（Gaussian NB）</div>
                      <div className="text-xs text-blue-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>假设：</strong>每个特征在给定类别下服从高斯分布<br/>
                          <strong>参数：</strong>每类每特征估计μ和σ²<br/>
                          <strong>适用：</strong>连续特征，如身高、体重、温度
                        </div>
                        <div className="font-mono text-xs bg-slate-800 text-green-400 rounded p-2">
                          f<sub>X<sub>i</sub>|Y</sub>(x<sub>i</sub>|C<sub>k</sub>) = (1/√(2πσ²)) exp(-(x<sub>i</sub>-μ)²/(2σ²))
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🎲</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2">多项式朴素贝叶斯（Multinomial NB）</div>
                      <div className="text-xs text-green-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>假设：</strong>特征为计数数据（词频）<br/>
                          <strong>参数：</strong>每类每词的出现概率<br/>
                          <strong>适用：</strong>文本分类、词袋模型
                        </div>
                        <div className="bg-green-100 rounded p-2 text-xs">
                          💡 <strong>经典应用：</strong>垃圾邮件过滤、情感分析、主题分类
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-5">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✅</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2">伯努利朴素贝叶斯（Bernoulli NB）</div>
                      <div className="text-xs text-purple-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>假设：</strong>特征为二值（0/1）<br/>
                          <strong>参数：</strong>每类每特征的概率p<br/>
                          <strong>适用：</strong>文档中词是否出现、二元特征
                        </div>
                        <div className="font-mono text-xs bg-slate-800 text-green-400 rounded p-2">
                          P(X<sub>i</sub>=1|C<sub>k</sub>) = p<sub>ki</sub>, &nbsp; P(X<sub>i</sub>=0|C<sub>k</sub>) = 1-p<sub>ki</sub>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-5">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🎯</span>
                    <div className="flex-1">
                      <div className="font-bold text-orange-800 mb-2">半朴素贝叶斯（Semi-Naive Bayes）</div>
                      <div className="text-xs text-orange-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>思想：</strong>放松部分独立性假设<br/>
                          <strong>方法：</strong>允许某些特征对之间有依赖<br/>
                          <strong>优势：</strong>在完整模型和朴素贝叶斯间权衡
                        </div>
                        <div className="bg-orange-100 rounded p-2 text-xs">
                          🔬 <strong>研究方向：</strong>树增强朴素贝叶斯（TAN）、贝叶斯网络
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 21.3 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">朴素贝叶斯假设</div>
                <div className="text-xs text-slate-600">
                  • 条件独立假设<br/>
                  • 似然分解为乘积<br/>
                  • 计算复杂度降低<br/>
                  • 样本需求减少
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">优势与局限</div>
                <div className="text-xs text-slate-600">
                  • 简单高效可扩展<br/>
                  • 假设强信息损失<br/>
                  • 准确率可能降低<br/>
                  • 权衡性能效率
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">实际应用</div>
                <div className="text-xs text-slate-600">
                  • 文本分类经典<br/>
                  • 高维数据首选<br/>
                  • 实时系统友好<br/>
                  • 多种变体可选
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-blue-700">
                • <strong>维度灾难</strong>：特征增加导致计算和样本需求指数增长<br/>
                • <strong>朴素假设</strong>：条件独立简化，从O(n^d)降到O(nd)<br/>
                • <strong>意外有效</strong>：虽然假设不成立，但实际效果常出人意料地好<br/>
                • <strong>实践平衡</strong>：在准确率和效率间找到最佳权衡点<br/>
                • <strong>灵活扩展</strong>：多种变体适应不同数据类型<br/>
                • <strong>入门首选</strong>：作为baseline快速验证想法
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent"></div>
          <span className="text-emerald-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent"></div>
        </div>

        {/* Section 21.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              21.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">章节总结与实践指南</h2>
              <p className="text-slate-500">Chapter Summary and Practical Guidelines</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在本章的前三节中，我们深入学习了<strong className="text-purple-600">二元贝叶斯推断</strong>的完整体系。
              本节将对整章内容进行<strong>系统总结</strong>，
              并提供<strong>实践指南</strong>，帮助你在实际项目中灵活运用贝叶斯方法。
            </p>
          </div>

          {/* Chapter Roadmap */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">🗺️ 本章知识地图</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="bg-emerald-50 rounded-lg p-4 border-l-4 border-emerald-400">
                    <div className="font-bold text-emerald-800 mb-2 flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 bg-emerald-600 text-white rounded text-xs font-bold">21.1</span>
                      二元贝叶斯推断
                    </div>
                    <div className="text-xs text-emerald-700">
                      • 从一元到二元的扩展<br/>
                      • 五个核心要素详解<br/>
                      • 3D交互可视化<br/>
                      • 公式结构保持一致
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                    <div className="font-bold text-green-800 mb-2 flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 bg-green-600 text-white rounded text-xs font-bold">21.2</span>
                      决策边界与应用
                    </div>
                    <div className="text-xs text-green-700">
                      • MAP分类决策<br/>
                      • 决策边界形成<br/>
                      • 五大实际应用<br/>
                      • 优势与局限分析
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                    <div className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded text-xs font-bold">21.3</span>
                      朴素贝叶斯优化
                    </div>
                    <div className="text-xs text-blue-700">
                      • 维度灾难问题<br/>
                      • 条件独立假设<br/>
                      • 计算复杂度降低<br/>
                      • 多种变体扩展
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-400">
                    <div className="font-bold text-purple-800 mb-2 flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 bg-purple-600 text-white rounded text-xs font-bold">21.4</span>
                      总结与实践指南
                    </div>
                    <div className="text-xs text-purple-700">
                      • 知识体系梳理<br/>
                      • 方法选择决策树<br/>
                      • 实践经验总结<br/>
                      • 未来学习方向
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-3 text-xs text-indigo-800">
                <strong>🎯 学习路径：</strong>
                理论基础（21.1）→ 实际应用（21.2）→ 计算优化（21.3）→ 实践总结（21.4）
              </div>
            </div>
          </div>

          {/* Comparison: Chapters 18-21 */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">📚 贝叶斯分类章节对比</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                让我们回顾第18-21章，看看贝叶斯分类方法的完整演进过程。
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-cyan-100">
                      <th className="border border-cyan-300 p-2">章节</th>
                      <th className="border border-cyan-300 p-2">主题</th>
                      <th className="border border-cyan-300 p-2">特征数</th>
                      <th className="border border-cyan-300 p-2">关键内容</th>
                      <th className="border border-cyan-300 p-2">可视化</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-blue-50">
                      <td className="border border-cyan-300 p-2 font-bold text-blue-800 text-center">Ch18</td>
                      <td className="border border-cyan-300 p-2 text-blue-700">
                        贝叶斯分类入门
                      </td>
                      <td className="border border-cyan-300 p-2 text-blue-700 text-center">
                        1个<br/>
                        (花萼长度)
                      </td>
                      <td className="border border-cyan-300 p-2 text-blue-700">
                        • 似然、先验、联合<br/>
                        • 证据、后验<br/>
                        • 一维KDE<br/>
                        • 基础MAP分类
                      </td>
                      <td className="border border-cyan-300 p-2 text-blue-700">
                        2D曲线图
                      </td>
                    </tr>
                    <tr className="bg-indigo-50">
                      <td className="border border-cyan-300 p-2 font-bold text-indigo-800 text-center">Ch19</td>
                      <td className="border border-cyan-300 p-2 text-indigo-700">
                        深入贝叶斯分类
                      </td>
                      <td className="border border-cyan-300 p-2 text-indigo-700 text-center">
                        2个<br/>
                        (长度+宽度)
                      </td>
                      <td className="border border-cyan-300 p-2 text-indigo-700">
                        • 二维KDE<br/>
                        • 3D曲面<br/>
                        • 等高线投影<br/>
                        • 独立vs条件独立
                      </td>
                      <td className="border border-cyan-300 p-2 text-indigo-700">
                        3D曲面<br/>
                        等高线
                      </td>
                    </tr>
                    <tr className="bg-purple-50">
                      <td className="border border-cyan-300 p-2 font-bold text-purple-800 text-center">Ch20</td>
                      <td className="border border-cyan-300 p-2 text-purple-700">
                        贝叶斯推断入门
                      </td>
                      <td className="border border-cyan-300 p-2 text-purple-700 text-center">
                        1个<br/>
                        (参数θ)
                      </td>
                      <td className="border border-cyan-300 p-2 text-purple-700">
                        • 参数推断<br/>
                        • 迭代学习<br/>
                        • Beta先验<br/>
                        • MAP vs MLE
                      </td>
                      <td className="border border-cyan-300 p-2 text-purple-700">
                        分布演化<br/>
                        迭代更新
                      </td>
                    </tr>
                    <tr className="bg-emerald-50">
                      <td className="border border-cyan-300 p-2 font-bold text-emerald-800 text-center">Ch21</td>
                      <td className="border border-cyan-300 p-2 text-emerald-700">
                        深入贝叶斯推断
                      </td>
                      <td className="border border-cyan-300 p-2 text-emerald-700 text-center">
                        2个<br/>
                        (长度+宽度)
                      </td>
                      <td className="border border-cyan-300 p-2 text-emerald-700">
                        • 二元推断完整框架<br/>
                        • 决策边界<br/>
                        • 朴素贝叶斯<br/>
                        • 实践应用
                      </td>
                      <td className="border border-cyan-300 p-2 text-emerald-700">
                        3D交互<br/>
                        决策边界
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-cyan-100 rounded p-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">🔗 章节关系</div>
                <div className="text-xs text-cyan-700 grid md:grid-cols-2 gap-3">
                  <div className="bg-white rounded p-3">
                    <strong>Ch18+Ch19：</strong>分类问题<br/>
                    重点是如何分类鸢尾花（类别预测）
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>Ch20+Ch21：</strong>推断问题<br/>
                    重点是如何估计参数分布（参数推断）
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>Ch18+Ch20：</strong>一元问题<br/>
                    使用单个特征或参数
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>Ch19+Ch21：</strong>多元问题<br/>
                    使用多个特征或参数
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Method Selection Decision Tree */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 mb-8 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🌳 方法选择决策树</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-amber-700 mb-4">
                在实际项目中，如何选择合适的贝叶斯方法？跟随这个决策树！
              </div>

              <div className="space-y-3">
                {/* Level 1: Problem Type */}
                <div className="bg-indigo-50 rounded-lg p-4 border-2 border-indigo-300">
                  <div className="font-bold text-indigo-800 mb-3 text-center">
                    ❓ 第一步：确定问题类型
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-100 rounded p-3 text-center cursor-pointer hover:bg-blue-200 transition">
                      <div className="font-bold text-blue-800 mb-1">分类问题</div>
                      <div className="text-xs text-blue-700">
                        预测类别<br/>
                        (Ch18, Ch19)
                      </div>
                    </div>
                    <div className="bg-purple-100 rounded p-3 text-center cursor-pointer hover:bg-purple-200 transition">
                      <div className="font-bold text-purple-800 mb-1">参数推断</div>
                      <div className="text-xs text-purple-700">
                        估计参数分布<br/>
                        (Ch20, Ch21)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Level 2: Feature Dimension */}
                <div className="ml-8 bg-green-50 rounded-lg p-4 border-2 border-green-300">
                  <div className="font-bold text-green-800 mb-3 text-center">
                    📊 第二步：特征维度
                  </div>
                  <div className="grid md:grid-cols-3 gap-3">
                    <div className="bg-blue-100 rounded p-3 text-center">
                      <div className="font-bold text-blue-800 mb-1">低维 (d≤3)</div>
                      <div className="text-xs text-blue-700">
                        完整贝叶斯<br/>
                        可行
                      </div>
                    </div>
                    <div className="bg-emerald-100 rounded p-3 text-center">
                      <div className="font-bold text-emerald-800 mb-1">中维 (3&lt;d≤10)</div>
                      <div className="text-xs text-emerald-700">
                        考虑简化<br/>
                        权衡
                      </div>
                    </div>
                    <div className="bg-purple-100 rounded p-3 text-center">
                      <div className="font-bold text-purple-800 mb-1">高维 (d&gt;10)</div>
                      <div className="text-xs text-purple-700">
                        朴素贝叶斯<br/>
                        推荐
                      </div>
                    </div>
                  </div>
                </div>

                {/* Level 3: Sample Size */}
                <div className="ml-16 bg-orange-50 rounded-lg p-4 border-2 border-orange-300">
                  <div className="font-bold text-orange-800 mb-3 text-center">
                    🎲 第三步：样本量
                  </div>
                  <div className="grid md:grid-cols-3 gap-3">
                    <div className="bg-red-100 rounded p-3 text-center">
                      <div className="font-bold text-red-800 mb-1">小样本</div>
                      <div className="text-xs text-red-700">
                        n &lt; 100d<br/>
                        强先验+朴素贝叶斯
                      </div>
                    </div>
                    <div className="bg-yellow-100 rounded p-3 text-center">
                      <div className="font-bold text-yellow-800 mb-1">中样本</div>
                      <div className="text-xs text-yellow-700">
                        100d ≤ n ≤ 1000d<br/>
                        参数方法
                      </div>
                    </div>
                    <div className="bg-green-100 rounded p-3 text-center">
                      <div className="font-bold text-green-800 mb-1">大样本</div>
                      <div className="text-xs text-green-700">
                        n &gt; 1000d<br/>
                        KDE或完整模型
                      </div>
                    </div>
                  </div>
                </div>

                {/* Level 4: Computational Resources */}
                <div className="ml-24 bg-pink-50 rounded-lg p-4 border-2 border-pink-300">
                  <div className="font-bold text-pink-800 mb-3 text-center">
                    💻 第四步：计算资源
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-green-100 rounded p-3 text-center">
                      <div className="font-bold text-green-800 mb-1">资源充足</div>
                      <div className="text-xs text-green-700">
                        完整贝叶斯<br/>
                        追求最高准确率
                      </div>
                    </div>
                    <div className="bg-orange-100 rounded p-3 text-center">
                      <div className="font-bold text-orange-800 mb-1">资源受限</div>
                      <div className="text-xs text-orange-700">
                        朴素贝叶斯<br/>
                        平衡性能效率
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-100 rounded p-4 mt-4">
                <div className="font-bold text-amber-800 mb-2 text-sm">💡 快速参考</div>
                <div className="text-xs text-amber-700 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>文本分类：</strong>多项式朴素贝叶斯（词袋模型）
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>图像分类：</strong>高斯朴素贝叶斯或CNN（深度学习）
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>医疗诊断：</strong>完整贝叶斯（需要准确概率估计）
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>实时系统：</strong>朴素贝叶斯（快速预测）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Formulas Reference */}
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-6 mb-8 border-2 border-slate-300">
            <h3 className="text-lg font-bold text-slate-800 mb-4">📐 核心公式速查表</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {/* Univariate */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-800 mb-3 text-center">一元贝叶斯（Ch18）</div>
                  <div className="space-y-2 text-xs">
                    <div className="bg-white rounded p-2 font-mono">
                      后验 = (似然 × 先验) / 证据
                    </div>
                    <div className="bg-white rounded p-2 font-mono">
                      f<sub>Y|X</sub>(C<sub>k</sub>|x) = [f<sub>X|Y</sub>(x|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)] / f<sub>X</sub>(x)
                    </div>
                    <div className="bg-blue-100 rounded p-2">
                      证据: f<sub>X</sub>(x) = Σ<sub>k</sub> f<sub>X|Y</sub>(x|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)
                    </div>
                  </div>
                </div>

                {/* Bivariate */}
                <div className="bg-emerald-50 rounded-lg p-4">
                  <div className="font-bold text-emerald-800 mb-3 text-center">二元贝叶斯（Ch21）</div>
                  <div className="space-y-2 text-xs">
                    <div className="bg-white rounded p-2 font-mono">
                      后验 = (似然 × 先验) / 证据
                    </div>
                    <div className="bg-white rounded p-2 font-mono">
                      f<sub>Y|X₁,X₂</sub>(C<sub>k</sub>|x₁,x₂) = [f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)] / f<sub>X₁,X₂</sub>(x₁,x₂)
                    </div>
                    <div className="bg-emerald-100 rounded p-2">
                      证据: f<sub>X₁,X₂</sub>(x₁,x₂) = Σ<sub>k</sub> f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)
                    </div>
                  </div>
                </div>

                {/* Naive Bayes */}
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-800 mb-3 text-center">朴素贝叶斯（Ch21.3）</div>
                  <div className="space-y-2 text-xs">
                    <div className="bg-white rounded p-2 font-mono">
                      条件独立假设
                    </div>
                    <div className="bg-white rounded p-2 font-mono">
                      f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>k</sub>) = f<sub>X₁|Y</sub>(x₁|C<sub>k</sub>) · f<sub>X₂|Y</sub>(x₂|C<sub>k</sub>)
                    </div>
                    <div className="bg-purple-100 rounded p-2">
                      d维: f(x₁,...,x<sub>d</sub>|C<sub>k</sub>) = ∏<sub>i=1</sub><sup>d</sup> f(x<sub>i</sub>|C<sub>k</sub>)
                    </div>
                  </div>
                </div>

                {/* MAP Decision */}
                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-bold text-pink-800 mb-3 text-center">MAP分类决策</div>
                  <div className="space-y-2 text-xs">
                    <div className="bg-white rounded p-2 font-mono">
                      ŷ = argmax<sub>k</sub> P(C<sub>k</sub>|x)
                    </div>
                    <div className="bg-white rounded p-2 font-mono">
                      = argmax<sub>k</sub> [f<sub>X|Y</sub>(x|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)]
                    </div>
                    <div className="bg-pink-100 rounded p-2">
                      可以跳过证据因子计算
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Practical Implementation Checklist */}
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 mb-8 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">✅ 实践实施检查清单</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-700 mb-3">
                在实际项目中实施贝叶斯分类时，按照这个检查清单逐步进行。
              </div>

              <div className="space-y-3">
                {/* Phase 1: Data Preparation */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                    <span className="text-lg">📊</span>
                    阶段1：数据准备
                  </div>
                  <div className="space-y-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>收集并清洗数据，处理缺失值和异常值</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>探索性数据分析（EDA），了解特征分布</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>划分训练集、验证集、测试集（如70%/15%/15%）</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>标准化/归一化特征（如果需要）</span>
                    </label>
                  </div>
                </div>

                {/* Phase 2: Model Selection */}
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-800 mb-3 flex items-center gap-2">
                    <span className="text-lg">🎯</span>
                    阶段2：模型选择
                  </div>
                  <div className="space-y-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>确定特征类型（连续/离散/二值）</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>评估特征维度和样本量关系</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>选择似然估计方法（KDE/参数方法）</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>决定是否使用朴素贝叶斯简化</span>
                    </label>
                  </div>
                </div>

                {/* Phase 3: Training */}
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-800 mb-3 flex items-center gap-2">
                    <span className="text-lg">🔧</span>
                    阶段3：模型训练
                  </div>
                  <div className="space-y-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>计算先验概率 p<sub>Y</sub>(C<sub>k</sub>)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>对每个类别估计似然分布</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>调整超参数（如KDE带宽h）</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>使用交叉验证优化超参数</span>
                    </label>
                  </div>
                </div>

                {/* Phase 4: Evaluation */}
                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="font-bold text-orange-800 mb-3 flex items-center gap-2">
                    <span className="text-lg">📈</span>
                    阶段4：模型评估
                  </div>
                  <div className="space-y-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>在测试集上评估准确率、精确率、召回率</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>绘制混淆矩阵，分析错分类情况</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>检查后验概率的校准程度</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>与其他方法对比（如逻辑回归、决策树）</span>
                    </label>
                  </div>
                </div>

                {/* Phase 5: Deployment */}
                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-bold text-pink-800 mb-3 flex items-center gap-2">
                    <span className="text-lg">🚀</span>
                    阶段5：部署与监控
                  </div>
                  <div className="space-y-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>优化预测代码，提高推理速度</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>设置预测置信度阈值</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>监控模型性能，检测数据漂移</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>定期用新数据更新模型（增量学习）</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Common Pitfalls and Solutions */}
          <div className="bg-gradient-to-r from-red-50 to-rose-50 rounded-xl p-6 mb-8 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">⚠️ 常见陷阱与解决方案</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="space-y-4">
                <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-400">
                  <div className="font-bold text-red-800 mb-2">❌ 陷阱1：零概率问题</div>
                  <div className="text-xs text-red-700 mb-2">
                    <strong>问题：</strong>某个特征值在训练集中从未出现，导致似然概率为0，
                    整个后验概率变为0
                  </div>
                  <div className="bg-white rounded p-3 text-xs text-green-700">
                    <strong>✅ 解决：</strong>Laplace平滑（加法平滑），
                    给每个可能值加一个小的伪计数ε（如1或0.1）
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-400">
                  <div className="font-bold text-orange-800 mb-2">❌ 陷阱2：数值下溢</div>
                  <div className="text-xs text-orange-700 mb-2">
                    <strong>问题：</strong>多个小概率相乘，结果趋近于0，
                    超出浮点数表示范围
                  </div>
                  <div className="bg-white rounded p-3 text-xs text-green-700">
                    <strong>✅ 解决：</strong>使用对数概率，
                    log P = log P₁ + log P₂ + ... + log P<sub>n</sub>
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-400">
                  <div className="font-bold text-amber-800 mb-2">❌ 陷阱3：类别不平衡</div>
                  <div className="text-xs text-amber-700 mb-2">
                    <strong>问题：</strong>某个类别样本数远多于其他类别，
                    先验概率严重倾斜
                  </div>
                  <div className="bg-white rounded p-3 text-xs text-green-700">
                    <strong>✅ 解决：</strong>重采样（过采样少数类/欠采样多数类）、
                    调整先验概率、使用类别权重
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
                  <div className="font-bold text-yellow-800 mb-2">❌ 陷阱4：过拟合</div>
                  <div className="text-xs text-yellow-700 mb-2">
                    <strong>问题：</strong>KDE带宽h过小，模型过度拟合训练数据
                  </div>
                  <div className="bg-white rounded p-3 text-xs text-green-700">
                    <strong>✅ 解决：</strong>交叉验证选择合适的h，
                    使用更简单的参数模型，增加正则化
                  </div>
                </div>

                <div className="bg-lime-50 rounded-lg p-4 border-l-4 border-lime-400">
                  <div className="font-bold text-lime-800 mb-2">❌ 陷阱5：特征尺度不一致</div>
                  <div className="text-xs text-lime-700 mb-2">
                    <strong>问题：</strong>不同特征的数值范围差异巨大，
                    影响距离计算和KDE效果
                  </div>
                  <div className="bg-white rounded p-3 text-xs text-green-700">
                    <strong>✅ 解决：</strong>标准化（z-score）或归一化（min-max），
                    使特征在相同尺度上
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-2">❌ 陷阱6：忽略相关性</div>
                  <div className="text-xs text-green-700 mb-2">
                    <strong>问题：</strong>特征间强相关，但使用朴素贝叶斯假设独立
                  </div>
                  <div className="bg-white rounded p-3 text-xs text-green-700">
                    <strong>✅ 解决：</strong>特征工程（PCA降维、特征组合），
                    或使用完整贝叶斯/贝叶斯网络
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Future Learning Directions */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">🔮 未来学习方向</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-indigo-700 mb-3">
                掌握了本章内容后，你可以继续深入学习以下主题。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🔗</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2">贝叶斯网络</div>
                      <div className="text-xs text-purple-700">
                        建模变量间的条件依赖关系，
                        使用有向无环图（DAG）表示概率依赖结构，
                        比朴素贝叶斯更灵活
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🎲</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2">MCMC方法（Ch22）</div>
                      <div className="text-xs text-blue-700">
                        马尔可夫链蒙特卡洛，
                        用于复杂后验分布的采样和推断，
                        处理无解析解的情况
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🧠</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2">变分推断</div>
                      <div className="text-xs text-green-700">
                        用优化方法近似复杂后验分布，
                        比MCMC更快，适合大规模数据，
                        是深度学习中的重要工具
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">📊</span>
                    <div className="flex-1">
                      <div className="font-bold text-amber-800 mb-2">高斯过程</div>
                      <div className="text-xs text-amber-700">
                        函数空间上的贝叶斯推断，
                        用于回归和分类，
                        提供不确定性量化
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-teal-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🎯</span>
                    <div className="flex-1">
                      <div className="font-bold text-teal-800 mb-2">深度贝叶斯学习</div>
                      <div className="text-xs text-teal-700">
                        结合深度神经网络和贝叶斯方法，
                        如Bayesian Neural Networks，
                        量化深度模型的不确定性
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🔧</span>
                    <div className="flex-1">
                      <div className="font-bold text-pink-800 mb-2">贝叶斯优化</div>
                      <div className="text-xs text-pink-700">
                        用贝叶斯方法优化黑箱函数，
                        广泛应用于超参数调优，
                        比网格搜索更高效
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-4 mt-4">
                <div className="font-bold text-indigo-800 mb-2 text-sm">📚 推荐资源</div>
                <div className="text-xs text-indigo-700 space-y-1">
                  • <strong>书籍：</strong>Pattern Recognition and Machine Learning (Bishop)<br/>
                  • <strong>课程：</strong>CS228: Probabilistic Graphical Models (Stanford)<br/>
                  • <strong>实践：</strong>PyMC3, Stan (概率编程语言)<br/>
                  • <strong>应用：</strong>scikit-learn (朴素贝叶斯实现)
                </div>
              </div>
            </div>
          </div>

          {/* Chapter Summary */}
          <div className="bg-gradient-to-br from-emerald-100 to-green-100 rounded-2xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-emerald-900 mb-6 text-center">🎓 第21章总结</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-lg font-bold text-emerald-800 mb-3">核心成就</div>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>✅ 掌握二元贝叶斯推断完整框架</div>
                  <div>✅ 理解从一元到多元的扩展思路</div>
                  <div>✅ 熟悉决策边界的形成机制</div>
                  <div>✅ 学会朴素贝叶斯简化方法</div>
                  <div>✅ 了解5大实际应用场景</div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-lg font-bold text-green-800 mb-3">关键收获</div>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>💡 3D可视化帮助理解概率关系</div>
                  <div>💡 维度增加需要计算优化</div>
                  <div>💡 条件独立假设的威力与代价</div>
                  <div>💡 性能与效率的权衡艺术</div>
                  <div>💡 实践中的常见陷阱与解决方案</div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-emerald-50 rounded-lg p-5">
              <div className="font-bold text-emerald-800 mb-3 text-center">🌟 从本章到实践的桥梁</div>
              <div className="text-sm text-emerald-700 space-y-2">
                <div className="bg-white rounded p-3">
                  <strong>理论基础：</strong>完整的二元贝叶斯推断数学框架（21.1）
                </div>
                <div className="bg-white rounded p-3">
                  <strong>实际应用：</strong>5个真实场景的深入分析（21.2）
                </div>
                <div className="bg-white rounded p-3">
                  <strong>计算优化：</strong>朴素贝叶斯降低复杂度（21.3）
                </div>
                <div className="bg-white rounded p-3">
                  <strong>实践指南：</strong>方法选择和实施检查清单（21.4）
                </div>
              </div>
            </div>

            <div className="mt-4 text-center text-sm text-emerald-700">
              <strong>🎉 恭喜！</strong>你已经完成了深入贝叶斯推断的学习旅程！<br/>
              现在你具备了在实际项目中应用贝叶斯方法的能力。
            </div>
          </div>

          {/* Final Message */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <div className="text-center space-y-4">
              <div className="text-3xl">🚀</div>
              <div className="font-bold text-purple-900 text-xl">准备好迎接下一个挑战了吗？</div>
              <div className="text-sm text-purple-700">
                下一章（第22章）将学习<strong>MCMC马尔可夫链蒙特卡洛方法</strong>，<br/>
                探索如何处理更复杂的贝叶斯推断问题！
              </div>
              <div className="pt-4">
                <Link href="/book5/ch22" className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-bold transition-colors">
                  前往第22章 →
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
