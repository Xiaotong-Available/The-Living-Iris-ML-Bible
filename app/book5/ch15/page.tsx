'use client';
import Link from 'next/link';
import RandomNumberGeneratorPlay from '@/components/books/book5/viz/RandomNumberGeneratorPlay';
import EstimateSqrtPlay from '@/components/books/book5/viz/EstimateSqrtPlay';
import EstimateIntegralPlay from '@/components/books/book5/viz/EstimateIntegralPlay';
import EstimateVolumePlay from '@/components/books/book5/viz/EstimateVolumePlay';
import AcceptRejectSamplingPlay from '@/components/books/book5/viz/AcceptRejectSamplingPlay';
import GaussianSumPlay from '@/components/books/book5/viz/GaussianSumPlay';
import CholeskyCorrelationPlay from '@/components/books/book5/viz/CholeskyCorrelationPlay';

export default function Chapter15() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            第15章 蒙特卡洛模拟
          </h1>
          <p className="text-xl text-purple-100 mb-2">Monte Carlo Simulation</p>
          <p className="text-lg text-purple-200">
            以概率统计为基础，基于伪随机数，进行数值模拟
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Quote */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-400 rounded-r-xl p-6 mb-12">
          <div className="flex items-start gap-3">
            <span className="text-3xl">💭</span>
            <div>
              <p className="text-slate-700 italic mb-2">
                "任何考虑用算术手段来产生随机数的人当然都是有原罪的。"
              </p>
              <p className="text-slate-600 text-sm italic mb-3">
                "Anyone who considers arithmetical methods of producing random digits is, of course, in a state of sin."
              </p>
              <p className="text-slate-500 text-sm">
                —— <strong>约翰·冯·诺伊曼</strong> (John von Neumann)<br/>
                美国籍数学家 | 1903 ~ 1957
              </p>
            </div>
          </div>
        </div>

        {/* Python Toolbox */}
        <div className="bg-slate-800 rounded-xl p-6 mb-12">
          <h3 className="text-white text-lg font-bold mb-4">🐍 Python工具箱</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">matplotlib.patches.Circle()</code>
              <p className="text-slate-300 text-xs mt-1">绘制正圆</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">matplotlib.pyplot.semilogx()</code>
              <p className="text-slate-300 text-xs mt-1">横轴设置为对数坐标</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">numpy.random.uniform()</code>
              <p className="text-slate-300 text-xs mt-1">均匀分布随机数</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">numpy.random.normal()</code>
              <p className="text-slate-300 text-xs mt-1">正态分布随机数</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">numpy.random.binomial()</code>
              <p className="text-slate-300 text-xs mt-1">二项分布随机数</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <code className="text-green-400 text-xs">scipy.integrate.quad()</code>
              <p className="text-slate-300 text-xs mt-1">求解定积分值</p>
            </div>
          </div>
        </div>

        {/* Chapter Overview */}
        <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 mb-12">
          <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">📋 本章内容概览</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-blue-700 mb-2">基础应用</div>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• 估算平方根</li>
                <li>• 估算积分</li>
                <li>• 估算体积</li>
                <li>• 估算圆周率</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-purple-700 mb-2">抽样方法</div>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• 布丰投针</li>
                <li>• 接受-拒绝抽样</li>
                <li>• 二项分布随机漫步</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-green-700 mb-2">高级应用</div>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• 高斯分布相加</li>
                <li>• 产生特定相关性</li>
                <li>• 数值模拟</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 15.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              15.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">蒙特卡洛模拟：基于伪随机数发生器</h2>
              <p className="text-slate-500">Monte Carlo Simulation: Based on Pseudo-Random Number Generators</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-purple-600">蒙特卡洛模拟</strong> (Monte Carlo simulation)，也称<strong>统计模拟方法</strong>，<br/>
              是以概率统计理论为核心的数值计算方法。
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              蒙特卡洛模拟将提供多种可能的结果以及通过大量随机数据样本得出的每种结果的概率。<br/>
              <strong>冯·诺伊曼</strong> (John von Neumann) 等三名科学家在20世纪40年代发明了蒙特卡洛模拟。<br/>
              他们以摩纳哥著名的赌城——<strong className="text-pink-600">蒙特卡洛</strong> (Monte Carlo) ——为其命名。
            </p>
          </div>

          {/* Interactive Component */}
          <RandomNumberGeneratorPlay />

          {/* NumPy Random Functions Table */}
          <div className="mt-10 bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">
              📊 表1. NumPy中和随机数有关的常见函数
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="px-4 py-2 text-left font-semibold text-slate-700">函数名称</th>
                    <th className="px-4 py-2 text-left font-semibold text-slate-700">函数介绍</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.beta()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成指定形状参数的贝塔分布随机数</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.binomial()</code></td>
                    <td className="px-4 py-2 text-slate-600">返回给定形状的随机二项分布数组</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.chisquare()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成指定自由度的卡方分布随机数</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.choice()</code></td>
                    <td className="px-4 py-2 text-slate-600">随机从给定的数组中选择元素</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.dirichlet()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成指定参数的狄利克雷分布随机数</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.exponential()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成指定尺度的指数分布随机数</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.gamma()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成指定形状和尺度的伽马分布随机数</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.lognormal()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成指定均值和标准差的对数正态分布随机数</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.multivariate_normal()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成多元正态分布随机数</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.normal()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成指定均值和标准差的正态分布随机数</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.poisson()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成指定均值的泊松分布随机数</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.power()</code></td>
                    <td className="px-4 py-2 text-slate-600">返回给定形状的随机幂律分布数组</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.rand()</code></td>
                    <td className="px-4 py-2 text-slate-600">返回一个给定形状的随机浮点数数组，值在0到1之间</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.randint()</code></td>
                    <td className="px-4 py-2 text-slate-600">返回一个给定形状的随机整数数组，值在给定范围之间</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.randn()</code></td>
                    <td className="px-4 py-2 text-slate-600">返回一个给定形状的随机浮点数数组，值遵循标准正态分布</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.random()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成[0, 1)之间的随机数</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.seed()</code></td>
                    <td className="px-4 py-2 text-slate-600">设置随机数生成器的种子，确保随机数生成的可重复性</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.shuffle()</code></td>
                    <td className="px-4 py-2 text-slate-600">随机打乱给定的数组</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-2"><code className="text-xs bg-blue-50 px-2 py-1 rounded">numpy.random.uniform()</code></td>
                    <td className="px-4 py-2 text-slate-600">生成指定范围内的均匀分布随机数</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-10 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-purple-700 mb-4 text-center">💡 本节小结</h3>
            <div className="text-sm text-purple-600 space-y-2">
              <p>
                <strong>蒙特卡洛模拟</strong>是一种基于随机抽样的数值计算方法，广泛应用于：
              </p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>物理模拟（粒子运动、热传导等）</li>
                <li>金融工程（期权定价、风险评估等）</li>
                <li>统计推断（贝叶斯估计、置信区间等）</li>
                <li>优化问题（全局优化、模拟退火等）</li>
              </ul>
              <p className="mt-4">
                本章将介绍几个<strong>最基本的蒙特卡洛模拟试验</strong>，帮助大家理解这一强大工具的原理和应用。
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 15.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              15.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">估算平方根</h2>
              <p className="text-slate-500">Estimating Square Root using Monte Carlo</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节用蒙特卡洛模拟估算<strong className="text-amber-600 text-xl">√2</strong>。
            </p>
          </div>

          {/* Interactive Component */}
          <EstimateSqrtPlay />

          {/* Theory Explanation */}
          <div className="mt-10 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">💡 理论推导</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">基本思路</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>
                    如图1所示，为了估算√2，可以在<strong>0 ~ 2</strong>的范围内产生大量服从均匀分布的随机数。
                  </p>
                  <p>
                    在0 ~ 2范围内，随机数在0 ~ √2出现的概率为<strong className="text-lg">√2 / 2</strong>。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">直接方法（理论）</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>√2则可以根据下式估计得到：</p>
                  <div className="bg-blue-50 rounded p-4 font-mono text-center my-3">
                    √2 = 2 × [n(x &lt; √2) / n_total]
                  </div>
                  <p className="text-xs">
                    其中 n() 计算频数。
                  </p>
                  <div className="bg-red-50 rounded p-3 text-red-600 text-xs mt-3">
                    <strong>问题：</strong>这个方法需要预先知道√2的值才能判断x是否小于√2，形成循环论证！
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">⭐ 平方技巧（实用方法）</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    由于√2未知，所以采用<strong>图1所示平方技巧</strong>，即√2可以根据下式得到：
                  </p>
                  <div className="bg-purple-50 rounded p-4 my-3">
                    <div className="text-center space-y-2">
                      <div className="font-bold text-lg">关键变换：</div>
                      <div className="font-mono">
                        x ∈ [0, 2] → x² ∈ [0, 4]
                      </div>
                      <div className="font-mono text-sm">
                        P(x &lt; √2) = P(x² &lt; 2)
                      </div>
                      <div className="font-mono text-lg font-bold text-purple-700 mt-3">
                        √2 = √[2 × n(x² &lt; 2) / n_total]
                      </div>
                    </div>
                  </div>
                  <div className="bg-green-50 rounded p-3 text-green-700 text-xs">
                    <strong>✅ 优势：</strong>只需要判断x²是否小于2（已知值），不需要预先知道√2！
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Figure 1 Explanation */}
          <div className="mt-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">📊 图1. 估算√2的几何解释</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <div className="font-bold text-indigo-700 mb-3 text-sm">原始空间：x = √2</div>
                <div className="text-xs text-indigo-600 space-y-2">
                  <div className="bg-indigo-50 rounded p-3">
                    <div className="font-mono text-center">
                      x ∈ [0, 2]
                    </div>
                    <div className="text-center mt-2 space-y-1">
                      <div>0 ——— 1 ——— √2 ——— 2</div>
                      <div className="text-[10px] text-slate-500">
                        目标：找到√2的位置
                      </div>
                    </div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-red-600">
                    问题：√2未知，无法判断x &lt; √2
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="font-bold text-purple-700 mb-3 text-sm">平方空间：x² = 2</div>
                <div className="text-xs text-purple-600 space-y-2">
                  <div className="bg-purple-50 rounded p-3">
                    <div className="font-mono text-center">
                      x² ∈ [0, 4]（理论）<br/>
                      实际：x² ∈ [0, 2²] = [0, 4]
                    </div>
                    <div className="text-center mt-2 space-y-1">
                      <div>0 ——— 1 ——— 2 ——— 3 ——— 4</div>
                      <div className="text-[10px] text-slate-500">
                        已知：2是固定的阈值
                      </div>
                    </div>
                  </div>
                  <div className="bg-green-50 rounded p-2 text-green-700">
                    ✅ 可以判断x² &lt; 2（2是已知的）
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">数学等价性</div>
              <div className="text-xs text-indigo-600">
                <div className="bg-indigo-50 rounded p-3 text-center font-mono">
                  x &lt; √2 ⟺ x² &lt; (√2)² ⟺ x² &lt; 2
                </div>
                <p className="mt-2 text-center">
                  两个条件完全等价，但右边的条件可以实际判断！
                </p>
              </div>
            </div>
          </div>

          {/* Code Reference */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                代码文件 <span className="text-green-400">Bk5_Ch15_01.py</span> 估算 √2。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 15.2 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">蒙特卡洛方法</div>
                <div className="text-xs text-slate-600">
                  • 用频率估计概率<br/>
                  • 基于大量随机样本<br/>
                  • 样本量↑ → 精度↑<br/>
                  • 简单但强大
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">平方技巧</div>
                <div className="text-xs text-slate-600">
                  • 避免循环论证<br/>
                  • x² 变换巧妙<br/>
                  • 已知值判断未知值<br/>
                  • 实用且可行
                </div>
              </div>
            </div>

            <div className="mt-4 bg-amber-100 rounded-lg p-4">
              <div className="font-bold text-amber-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-amber-700">
                平方技巧的本质：通过数学变换（x → x²），<br/>
                将一个需要已知答案才能判断的问题（x &lt; √2？），<br/>
                转化为一个可以直接判断的问题（x² &lt; 2？）。<br/>
                这就是蒙特卡洛方法的智慧所在！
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

        {/* Section 15.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              15.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">估算积分</h2>
              <p className="text-slate-500">Estimating Integrals using Monte Carlo</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节给出的例子用蒙特卡洛模拟方法估算<strong className="text-green-600">积分</strong>。
            </p>
          </div>

          {/* Interactive Component */}
          <EstimateIntegralPlay />

          {/* Function Definition */}
          <div className="mt-10 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📐 函数定义</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">给出如下函数 f(x)（公式3）：</div>
                <div className="text-sm text-blue-600">
                  <div className="bg-blue-50 rounded p-4 font-mono text-center text-lg my-3">
                    f(x) = (x/2) × sin(x) + 8
                  </div>
                  <div className="text-xs text-center text-slate-500">
                    这是一个周期性振荡的函数，基线在 y = 8 附近
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">计算 f(x) 在 [2, 10] 区间内定积分（公式4）：</div>
                <div className="text-sm text-blue-600">
                  <div className="bg-blue-50 rounded p-4 text-center space-y-2">
                    <div className="font-mono text-lg">
                      ∫₂¹⁰ [(x/2) × sin(x) + 8] dx
                    </div>
                    <div className="text-xs text-slate-600">
                      计算从 x = 2 到 x = 10 的曲线下方面积
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Monte Carlo Method */}
          <div className="mt-10 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">🎲 蒙特卡洛方法原理</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">步骤1：确定长方形区域</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>
                    如图2所示，在 [2, 10] 区间中，函数 f(x) 的<strong>最大值为 12</strong>。
                  </p>
                  <div className="bg-green-50 rounded p-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <strong>横轴范围：</strong> x ∈ [2, 10]<br/>
                        <strong>纵轴范围：</strong> y ∈ [0, 12]
                      </div>
                      <div>
                        <strong>长方形宽度：</strong> 10 - 2 = 8<br/>
                        <strong>长方形高度：</strong> 12 - 0 = 12<br/>
                        <strong>长方形面积：</strong> 8 × 12 = 96
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">步骤2：随机生成点</div>
                <div className="text-sm text-green-600">
                  <p>
                    在横轴取值从 2 ~ 10，纵轴取值从 0 ~ 12 的长方形空间里，<br/>
                    产生满足均匀分布的大量数据点（如1000个）。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">步骤3：判断点的位置</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>对于每个随机点 (x, y)，计算 f(x) 并判断：</p>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-blue-50 rounded p-3 border-2 border-blue-400">
                      <strong className="text-blue-700">蓝色点 (-)</strong><br/>
                      如果 y ≤ f(x)，点在曲线<strong>之下</strong>
                    </div>
                    <div className="bg-red-50 rounded p-3 border-2 border-red-400">
                      <strong className="text-red-700">红色点 (×)</strong><br/>
                      如果 y &gt; f(x)，点在曲线<strong>之上</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">步骤4：计算面积（公式5）</div>
                <div className="text-sm text-green-600">
                  <p>
                    图2中整个长方形的面积为 96，<br/>
                    定积分对应曲线之下的面积 A，可以通过下式估算得到：
                  </p>
                  <div className="bg-green-50 rounded p-4 my-3">
                    <div className="text-center font-mono space-y-2">
                      <div className="text-lg">
                        A ≈ 96 × [n(below f(x)) / 1000]
                      </div>
                      <div className="text-sm">
                        = 长方形面积 × (曲线下方点数 / 总点数)
                      </div>
                    </div>
                  </div>
                  <p className="text-xs">
                    n(below f(x)) 为 1000 个数据点中位于 f(x) 曲线之下的数量。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Figure 2 Explanation */}
          <div className="mt-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">📊 图2. 用蒙特卡洛模拟法求积分</h3>
            
            <div className="bg-white rounded-lg p-4">
              <div className="text-sm text-purple-600 space-y-3">
                <p>
                  图2展示了蒙特卡洛方法估算积分的可视化过程：
                </p>
                
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-purple-50 rounded p-3">
                    <div className="font-bold text-purple-700 mb-2">坐标系设置</div>
                    <div className="text-xs">
                      • 横轴：x ∈ [2, 10]<br/>
                      • 纵轴：y ∈ [0, 12]<br/>
                      • 显示函数曲线 f(x)
                    </div>
                  </div>
                  
                  <div className="bg-pink-50 rounded p-3">
                    <div className="font-bold text-pink-700 mb-2">随机点分布</div>
                    <div className="text-xs">
                      • 蓝色点：曲线下方<br/>
                      • 红色点：曲线上方<br/>
                      • 均匀分布在矩形内
                    </div>
                  </div>
                </div>

                <div className="bg-purple-100 rounded p-3">
                  <div className="font-bold text-purple-700 mb-2">关键观察</div>
                  <div className="text-xs">
                    蓝色点的比例 ≈ 曲线下方面积 / 长方形面积<br/>
                    因此：积分值 ≈ 长方形面积 × 蓝色点比例
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mathematical Insight */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-blue-50 border-l-4 border-indigo-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">数学洞察</h4>
                <div className="text-indigo-900/80 text-sm space-y-2">
                  <p>
                    蒙特卡洛积分的本质是<strong>用面积比估计积分</strong>：
                  </p>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    定积分 / 长方形面积 ≈ 曲线下方点数 / 总点数
                  </div>
                  <p>
                    这种方法特别适用于：
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>难以用解析方法求解的积分</li>
                    <li>高维积分（多重积分）</li>
                    <li>复杂区域上的积分</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Code Reference */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                代码文件 <span className="text-green-400">Bk5_Ch15_02.py</span> 估算积分。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 15.3 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">蒙特卡洛积分法</div>
                <div className="text-xs text-slate-600">
                  • 几何意义：定积分 = 面积<br/>
                  • 随机采样：均匀分布的点<br/>
                  • 比例估计：点数比 ≈ 面积比<br/>
                  • 简单有效：易于实现
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">方法优势</div>
                <div className="text-xs text-slate-600">
                  • 不需要求原函数<br/>
                  • 适用于复杂函数<br/>
                  • 可扩展到高维<br/>
                  • 误差可控
                </div>
              </div>
            </div>

            <div className="mt-4 bg-green-100 rounded-lg p-4">
              <div className="font-bold text-green-800 mb-2 text-sm">💡 核心思想</div>
              <div className="text-xs text-green-700">
                用随机点的<strong>空间分布比例</strong>来估计<strong>面积比例</strong>，<br/>
                进而计算定积分。这是概率思想在数值计算中的巧妙应用！<br/>
                样本量越大，估算越准确（大数定律）。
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

        {/* Section 15.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              15.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">估算体积</h2>
              <p className="text-slate-500">Estimating Volume using Monte Carlo</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节用蒙特卡洛模拟估算<strong className="text-indigo-600">空间体积</strong>大小。
            </p>
          </div>

          {/* Interactive Component */}
          <EstimateVolumePlay />

          {/* Surface Definition */}
          <div className="mt-10 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">🎨 二次曲面定义</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">图3(a)所示二次曲面解析式（公式6）：</div>
                <div className="text-sm text-blue-600">
                  <div className="bg-blue-50 rounded p-4 font-mono text-center text-xl my-3">
                    z = 2 - x² - y²
                  </div>
                  <div className="text-xs text-center text-slate-500 space-y-1">
                    <div>这是一个开口向下的抛物面（paraboloid）</div>
                    <div>顶点在 (0, 0, 2)，沿z轴负方向延伸</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">空间范围</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>
                    当 <strong>x 和 y 均在 [-1, 1] 范围内</strong>时，<br/>
                    估算图3(a)曲面和 <strong>z = 0 平面（蓝色）</strong>构造的空间体积。
                  </p>
                  <div className="bg-blue-50 rounded p-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <strong>x 范围：</strong> [-1, 1]<br/>
                        <strong>y 范围：</strong> [-1, 1]<br/>
                        <strong>z 范围：</strong> [0, 2]
                      </div>
                      <div>
                        <strong>立方体体积：</strong><br/>
                        2 × 2 × 2 = 8
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Double Integral */}
          <div className="mt-10 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">∬ 双重定积分（公式7）</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">体积的数学表达</div>
                <div className="text-sm text-purple-600">
                  <p className="mb-3">这个体积相当于如下双重定积分：</p>
                  <div className="bg-purple-50 rounded p-4 text-center space-y-2">
                    <div className="font-mono text-xl">
                      V = ∫₋₁¹ ∫₋₁¹ (2 - x² - y²) dx dy
                    </div>
                    <div className="text-xs text-slate-600 mt-3">
                      对 x 和 y 在 [-1, 1] 区间内进行二重积分
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">积分的几何意义</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <div className="bg-purple-50 rounded p-3">
                    <p><strong>理解方式1：</strong></p>
                    <p className="text-xs mt-1">
                      对于每个 (x, y) 点，函数值 2 - x² - y² 表示该点处的高度。<br/>
                      对所有点的高度求和（积分），就得到总体积。
                    </p>
                  </div>
                  <div className="bg-pink-50 rounded p-3">
                    <p><strong>理解方式2：</strong></p>
                    <p className="text-xs mt-1">
                      想象把区域 [-1,1] × [-1,1] 分成无数小方块，<br/>
                      每个小方块上方的"柱子"高度是 2 - x² - y²，<br/>
                      所有柱子的体积之和就是总体积。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Monte Carlo 3D Method */}
          <div className="mt-10 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">🎲 蒙特卡洛3D方法</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">方法步骤</div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="bg-green-50 rounded p-3">
                    <ol className="list-decimal list-inside space-y-2">
                      <li>
                        <strong>确定包围盒：</strong><br/>
                        立方体空间 [-1, 1] × [-1, 1] × [0, 2]，体积 = 8
                      </li>
                      <li>
                        <strong>生成随机点：</strong><br/>
                        在立方体内均匀产生大量随机点（如5000个）
                      </li>
                      <li>
                        <strong>判断位置：</strong><br/>
                        对每个点 (x, y, z)，计算 z_surface = 2 - x² - y²<br/>
                        如果 z ≤ z_surface，点在曲面下方
                      </li>
                      <li>
                        <strong>统计比例：</strong><br/>
                        计算曲面下方点数占总点数的比例
                      </li>
                      <li>
                        <strong>估算体积：</strong><br/>
                        体积 ≈ 立方体体积 × 曲面下方点比例
                      </li>
                    </ol>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">点的分类（图3b）</div>
                <div className="text-sm text-green-600">
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-blue-50 rounded p-3 border-2 border-blue-400">
                      <strong className="text-blue-700">蓝色点</strong><br/>
                      <p className="text-xs mt-1">
                        z ≤ 2 - x² - y²<br/>
                        点在曲面<strong>之下</strong><br/>
                        这些点对应我们要计算的体积
                      </p>
                    </div>
                    <div className="bg-red-50 rounded p-3 border-2 border-red-400">
                      <strong className="text-red-700">红色点</strong><br/>
                      <p className="text-xs mt-1">
                        z &gt; 2 - x² - y²<br/>
                        点在曲面<strong>之上</strong><br/>
                        这些点在立方体内但不在目标体积内
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Figure 3 Detailed Explanation */}
          <div className="mt-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">📊 图3. 利用蒙特卡洛估算体积</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <div className="font-bold text-indigo-700 mb-3 text-sm">图3(a)：二次曲面</div>
                <div className="text-xs text-indigo-600 space-y-2">
                  <div className="bg-indigo-50 rounded p-2">
                    <strong>曲面展示：</strong><br/>
                    • 3D图像显示抛物面 z = 2 - x² - y²<br/>
                    • 曲面颜色可能渐变显示高度<br/>
                    • 底部蓝色平面表示 z = 0
                  </div>
                  <div className="bg-purple-50 rounded p-2">
                    <strong>几何特征：</strong><br/>
                    • 顶点：(0, 0, 2)<br/>
                    • 对称性：关于 z 轴对称<br/>
                    • 开口：向下（负 z 方向）
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="font-bold text-pink-700 mb-3 text-sm">图3(b)：随机点分布</div>
                <div className="text-xs text-pink-600 space-y-2">
                  <div className="bg-pink-50 rounded p-2">
                    <strong>可视化：</strong><br/>
                    • 3D散点图显示随机点<br/>
                    • 蓝色点密集在曲面下方<br/>
                    • 红色点稀疏在曲面上方
                  </div>
                  <div className="bg-red-50 rounded p-2">
                    <strong>估算结果：</strong><br/>
                    Estimated volume = 5.3712<br/>
                    （图中标注的估算值）
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">从2D到3D的扩展</div>
              <div className="text-xs text-indigo-600">
                <div className="grid md:grid-cols-3 gap-2">
                  <div className="bg-indigo-50 rounded p-2">
                    <strong>15.2 估算√2：</strong><br/>
                    1D → 线段<br/>
                    判断 x &lt; √2
                  </div>
                  <div className="bg-purple-50 rounded p-2">
                    <strong>15.3 估算积分：</strong><br/>
                    2D → 面积<br/>
                    判断 y &lt; f(x)
                  </div>
                  <div className="bg-pink-50 rounded p-2">
                    <strong>15.4 估算体积：</strong><br/>
                    3D → 体积<br/>
                    判断 z &lt; f(x,y)
                  </div>
                </div>
                <p className="mt-2 text-center">
                  <strong>统一思想：</strong>用随机点的比例估计几何量的比例！
                </p>
              </div>
            </div>
          </div>

          {/* Code Reference */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                <span className="text-green-400">Bk5_Ch15_03.py</span> 估算本节体积。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 15.4 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">3D蒙特卡洛</div>
                <div className="text-xs text-slate-600">
                  • 双重积分 → 体积<br/>
                  • 立方体包围盒<br/>
                  • 3D随机点生成<br/>
                  • 曲面位置判断
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">方法扩展</div>
                <div className="text-xs text-slate-600">
                  • 从2D到3D自然扩展<br/>
                  • 原理完全一致<br/>
                  • 可推广到更高维<br/>
                  • 计算复杂度可控
                </div>
              </div>
            </div>

            <div className="mt-4 bg-indigo-100 rounded-lg p-4">
              <div className="font-bold text-indigo-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-indigo-700">
                蒙特卡洛方法的强大之处在于<strong>维度扩展性</strong>：<br/>
                无论是1D、2D还是3D，甚至更高维，<br/>
                核心思想都是一样的——<strong>用随机采样的比例来估计几何量</strong>。<br/>
                这使得蒙特卡洛成为处理高维积分问题的有力工具！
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

        {/* Section 15.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              15.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">接受-拒绝抽样法</h2>
              <p className="text-slate-500">Accept-Reject Sampling Method</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              随机变量<strong className="text-teal-600">X</strong>的概率密度函数为 f<sub>X</sub>(x)，<br/>
              但是 f<sub>X</sub>(x) <strong className="text-red-600">不可以直接抽样</strong>。<br/>
              我们可以采用本节介绍的<strong className="text-teal-600">接受-拒绝抽样法</strong> (accept-reject sampling method)。
            </p>
          </div>

          {/* Interactive Component */}
          <AcceptRejectSamplingPlay />

          {/* Problem Statement */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">❓</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">问题场景</h4>
                <div className="text-blue-900/80 text-sm space-y-2">
                  <p>
                    随机变量X的概率密度函数为 f<sub>X</sub>(x)，<br/>
                    但是 f<sub>X</sub>(x) 不可以直接抽样。
                  </p>
                  <p className="bg-blue-100 rounded p-3">
                    也就是说，<strong>不能直接产生满足 f<sub>X</sub>(x) 的随机数</strong>。
                  </p>
                  <p>
                    <strong>解决方案：</strong><br/>
                    接受-拒绝抽样法适合于<strong>概率密度函数复杂、不能直接抽样</strong>的情况。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Basic Idea */}
          <div className="mt-10 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">💡 基本思想</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">步骤1：生成辅助分布</div>
                <div className="text-sm text-purple-600">
                  <div className="bg-purple-50 rounded p-3">
                    接受-拒绝抽样法的基本思想是，<br/>
                    生成一个<strong>辅助分布</strong> (proposal distribution)，<br/>
                    并利用这个分布来生成随机数。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">步骤2：计算接受率</div>
                <div className="text-sm text-purple-600">
                  <div className="bg-pink-50 rounded p-3">
                    然后，计算<strong>目标概率分布</strong>在该点处的概率密度，<br/>
                    并将其除以<strong>辅助分布</strong>在该点处的概率密度，<br/>
                    得到<strong>接受率</strong> (acceptance ratio)。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">步骤3：判断接受或拒绝</div>
                <div className="text-sm text-purple-600">
                  <div className="bg-purple-50 rounded p-3">
                    随机生成一个介于0和1之间的均匀分布的随机数，<br/>
                    如果这个随机数小于接受率，则<strong>接受</strong>这个样本，<br/>
                    否则<strong>拒绝</strong>。<br/>
                    重复此过程，直到生成足够多的样本。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Figures 10-13 Explanation */}
          <div className="mt-10 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">📊 图10-13：可视化过程</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">图10. 随机变量X的概率密度函数</div>
                <div className="text-sm text-blue-600">
                  <div className="bg-blue-50 rounded p-3">
                    给定如图10所示的随机变量X的概率密度函数为 f<sub>X</sub>(x)。<br/>
                    显然没有<strong>"现成"的随机数发生器</strong>能够直接生成满足 f<sub>X</sub>(x) 的随机数。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">图11. 生成连续均匀分布随机数</div>
                <div className="text-sm text-purple-600">
                  <div className="bg-purple-50 rounded p-3">
                    我们首先生成如图11所示的<strong>连续均匀分布随机数</strong>。<br/>
                    在矩形区域内均匀采样：x ∈ [x_min, x_max]，y ∈ [0, y_max]
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">图12. "剪裁"连续均匀分布随机数</div>
                <div className="text-sm text-green-600">
                  <div className="bg-green-50 rounded p-3">
                    简单来说，如图12所示，接受-拒绝抽样法就是在图11中<br/>
                    <strong>"剪裁"</strong>得到形似图10的部分，并<strong>"接受"</strong>这些随机数。
                  </div>
                  <div className="bg-emerald-50 rounded p-3 mt-2">
                    <strong>剪裁规则：</strong><br/>
                    对于每个随机点 (x, y)：<br/>
                    • 如果 y ≤ f<sub>X</sub>(x)，则接受该样本<br/>
                    • 如果 y &gt; f<sub>X</sub>(x)，则拒绝该样本
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-teal-700 mb-3">图13. "接受" vs "拒绝"部分随机数</div>
                <div className="text-sm text-teal-600">
                  <div className="bg-teal-50 rounded p-3">
                    图13所示为用<strong>直方图</strong>可视化"拒绝"和"接受"部分的随机数。<br/>
                    大家很容易发现，图中<strong>浅蓝色部分</strong>矩形构成形状形似图10中的 f<sub>X</sub>(x)。
                  </div>
                  <div className="text-xs mt-2 text-center">
                    这正是接受-拒绝抽样法的精髓：通过"剪裁"获得目标分布！
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Advantages and Disadvantages */}
          <div className="mt-10 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4 text-center">⚖️ 优点与缺点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span className="text-xl">✓</span>
                  <span>优点</span>
                </div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="bg-green-50 rounded p-3">
                    <strong>简单易用</strong><br/>
                    <p className="text-xs mt-1">
                      算法原理直观，容易理解和实现
                    </p>
                  </div>
                  <div className="bg-green-50 rounded p-3">
                    <strong>适用范围广</strong><br/>
                    <p className="text-xs mt-1">
                      可以应用于各种不同的概率分布
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-red-700 mb-3 flex items-center gap-2">
                  <span className="text-xl">✗</span>
                  <span>缺点</span>
                </div>
                <div className="text-sm text-red-600 space-y-2">
                  <div className="bg-red-50 rounded p-3">
                    <strong>样本生成效率可能较低</strong><br/>
                    <p className="text-xs mt-1">
                      因为需要进行接受和拒绝的判断
                    </p>
                  </div>
                  <div className="bg-red-50 rounded p-3">
                    <strong>辅助分布选择重要</strong><br/>
                    <p className="text-xs mt-1">
                      在实践中，辅助分布的选择对于样本生成的效率和精度非常重要
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Geometric Interpretation */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-blue-50 border-l-4 border-indigo-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎨</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">几何直观理解</h4>
                <div className="text-indigo-900/80 text-sm space-y-2">
                  <p>
                    接受-拒绝抽样法的几何意义非常直观：
                  </p>
                  <div className="bg-indigo-100 rounded p-3">
                    1. <strong>均匀撒点：</strong>在矩形区域内均匀随机撒点<br/>
                    2. <strong>曲线判断：</strong>判断每个点是否在目标PDF曲线下方<br/>
                    3. <strong>接受下方：</strong>保留曲线下方的点，丢弃上方的点<br/>
                    4. <strong>形成分布：</strong>接受的点在x轴上的投影形成目标分布
                  </div>
                  <p className="mt-2">
                    这就像用<strong>"筛子"</strong>从均匀分布中筛选出目标分布的样本！
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Future Application */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">📖 后续应用</div>
              <div className="text-xs">
                我们将在本书<span className="text-purple-400 font-bold">第22章</span>用到接受-拒绝抽样法。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 15.7 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-teal-700 mb-2">方法核心</div>
                <div className="text-xs text-slate-600">
                  • 问题：目标PDF无法直接抽样<br/>
                  • 思想：从均匀分布"剪裁"<br/>
                  • 判断：y ≤ f_X(x)则接受<br/>
                  • 结果：形成目标分布
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">实践要点</div>
                <div className="text-xs text-slate-600">
                  • 辅助分布选择很关键<br/>
                  • 接受率影响效率<br/>
                  • 适用范围广泛<br/>
                  • 原理简单直观
                </div>
              </div>
            </div>

            <div className="mt-4 bg-teal-100 rounded-lg p-4">
              <div className="font-bold text-teal-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-teal-700">
                接受-拒绝抽样法是<strong>蒙特卡洛方法的重要技术</strong>：<br/>
                • 将复杂问题转化为简单的<strong>几何判断</strong><br/>
                • 用<strong>"剪裁"思想</strong>从简单分布获得复杂分布<br/>
                • 图10-13完美展示了<strong>从概念到实现</strong>的全过程<br/>
                • 在后续章节（第22章）会有更深入的应用！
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

        {/* Section 15.9 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              15.9
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">两个服从高斯分布的随机变量相加</h2>
              <p className="text-slate-500">Sum of Two Gaussian Random Variables</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              X<sub>1</sub> 和 X<sub>2</sub> 分别服从<strong className="text-purple-600">正态分布</strong>，<br/>
              它们的<strong className="text-indigo-600">和</strong>也服从正态分布。
            </p>
          </div>

          {/* Interactive Component */}
          <GaussianSumPlay />

          {/* Code Reference */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                <span className="text-green-400">Bk5_Ch15_06.py</span> 完成本节二叉树随机漫步试验。<br/>
                <span className="text-green-400">Bk5_Ch15_07.py</span> 绘制图22。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 15.9 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">正态分布性质</div>
                <div className="text-xs text-slate-600">
                  • 两正态分布相加仍为正态分布<br/>
                  • 均值：μY = μ₁ + μ₂<br/>
                  • 方差：σY² = σ₁² + σ₂² + 2ρσ₁σ₂<br/>
                  • 标准差：σY = √(σY²)
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">相关系数影响</div>
                <div className="text-xs text-slate-600">
                  • ρ &gt; 0：方差增大<br/>
                  • ρ = 0：独立，σY² = σ₁² + σ₂²<br/>
                  • ρ &lt; 0：方差减小<br/>
                  • 图22展示9种情况
                </div>
              </div>
            </div>

            <div className="mt-4 bg-purple-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-purple-700">
                正态分布的<strong>稳定性</strong>：<br/>
                • 正态分布的线性组合仍为正态分布<br/>
                • 这是正态分布的重要性质之一<br/>
                • 相关性通过协方差项影响和的方差<br/>
                • 蒙特卡洛模拟可以验证理论公式！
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

        {/* Section 15.10 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              15.10
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">产生满足特定相关性的随机数</h2>
              <p className="text-slate-500">Generate Correlated Random Numbers via Cholesky Decomposition</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              利用<strong className="text-indigo-600">Cholesky分解</strong>，<br/>
              我们可以产生满足<strong className="text-purple-600">特定相关性</strong>的随机数。
            </p>
          </div>

          {/* Interactive Component */}
          <CholeskyCorrelationPlay />

          {/* Matrix Power Connection */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📐</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">与《矩阵力量》的联系（图23）</h4>
                <div className="text-blue-900/80 text-sm space-y-2">
                  <p>
                    如图23所示，我们在<strong>《矩阵力量》第14章</strong>中学过如何完成<br/>
                    <strong>"单位圆（缩放）→ 正椭圆（剪切）→ 旋转椭圆"</strong>几何变换。
                  </p>
                  <div className="bg-blue-100 rounded p-3">
                    经过本书上一板块的学习，大家已经清楚：<br/>
                    • <strong>单位圆</strong>代表 N(0, I)<br/>
                    • <strong>旋转椭圆</strong>代表 N(0, Σ)<br/>
                    • 再经过<strong>平移</strong>，我们就可以到 N(μ, Σ)
                  </div>
                  <p className="text-xs mt-2">
                    图23用到的数学工具是LDL分解。<br/>
                    实际上，利用<strong>Cholesky分解</strong>我们可以通过<strong>一次矩阵乘法</strong><br/>
                    便完成"缩放 + 剪切"。<br/>
                    这便是利用Cholesky分解结果产生满足特定相关性随机数的<strong>技术路线</strong>。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Figure 24 Description */}
          <div className="mt-10 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">📊 图24. 矩阵运算示意图</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">步骤1：生成标准正态随机数矩阵</div>
                <div className="text-sm text-purple-600">
                  <div className="bg-purple-50 rounded p-3">
                    如图24所示，首先生成满足 N(0, I<sub>D×D</sub>) 的随机数矩阵 <strong>Z</strong>。<br/>
                    <div className="font-mono text-xs mt-2 text-center">
                      Z<sub>n×D</sub> ~ N(0, I<sub>D×D</sub>)
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">步骤2：Cholesky分解协方差矩阵</div>
                <div className="text-sm text-purple-600">
                  <div className="bg-pink-50 rounded p-3">
                    然后，对协方差矩阵 <strong>Σ</strong> 进行Cholesky分解，<br/>
                    得到下三角矩阵 R<sup>T</sup> 和上三角矩阵 R 乘积：
                    <div className="font-mono text-center mt-2">
                      Σ = R<sup>T</sup>R （公式21）
                    </div>
                    <div className="bg-red-50 rounded p-2 mt-2 text-xs">
                      <strong>注意：</strong>要求Σ为<strong>正定</strong>；否则，不能进行Cholesky分解。
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">步骤3：矩阵乘法与平移</div>
                <div className="text-sm text-purple-600">
                  <div className="bg-purple-50 rounded p-3">
                    矩阵R中含有图23中<strong>"剪切"</strong>、<strong>"缩放"</strong>两个成分。
                    <div className="font-mono text-center mt-2">
                      X = ZR + E(X) （公式22）
                    </div>
                    <div className="mt-2 text-xs">
                      Z服从N(0, I<sub>D×D</sub>)，<br/>
                      经过如下运算得到的多元随机数X服从N(E(X), Σ<sub>D×D</sub>)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Formula Derivation */}
          <div className="mt-10 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">🧮 公式23-25：协方差矩阵验证</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">向量定义（公式23）</div>
                <div className="text-sm text-green-600">
                  <div className="bg-green-50 rounded p-3 font-mono text-xs">
                    X = [x₁ x₂ ... x<sub>D</sub>]<br/>
                    Z = [z₁ z₂ ... z<sub>D</sub>]<br/>
                    E(X) = [μ₁ μ₂ ... μ<sub>D</sub>]
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">Z的协方差矩阵（公式24-25）</div>
                <div className="text-sm text-green-600">
                  <div className="bg-emerald-50 rounded p-3">
                    <div className="font-mono text-xs">
                      Σ<sub>Z</sub> = (1/(n-1)) Z<sup>T</sup>Z = I
                    </div>
                    <div className="mt-2 text-xs">
                      因为Z的每一列都是独立的标准正态分布，<br/>
                      所以协方差矩阵是<strong>单位矩阵I</strong>。
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">X的协方差矩阵推导</div>
                <div className="text-sm text-green-600">
                  <div className="bg-green-50 rounded p-3">
                    <div className="font-mono text-xs space-y-1">
                      Σ<sub>X</sub> = (1/(n-1)) (X - E(X))<sup>T</sup>(X - E(X))<br/>
                      = (1/(n-1)) (ZR)<sup>T</sup>(ZR)<br/>
                      = (1/(n-1)) R<sup>T</sup>Z<sup>T</sup>ZR<br/>
                      = R<sup>T</sup> · I · R<br/>
                      = R<sup>T</sup>R = Σ ✓
                    </div>
                    <div className="mt-2 text-xs bg-green-100 rounded p-2">
                      <strong>验证成功！</strong>X的协方差矩阵确实等于Σ
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2D Special Case */}
          <div className="mt-10 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">📝 二维情况（公式26-29）</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">目标分布（公式26）</div>
                <div className="text-sm text-amber-600">
                  <div className="bg-amber-50 rounded p-3">
                    二维随机变量χ满足如下二维高斯分布：
                    <div className="font-mono text-xs mt-2 text-center">
                      χ = [X₁, X₂]<sup>T</sup> ~ N(μ, Σ)
                    </div>
                    <div className="font-mono text-xs mt-2 text-center">
                      μ = [μ₁, μ₂]<sup>T</sup>
                    </div>
                    <div className="font-mono text-xs mt-2 text-center">
                      Σ = [σ₁², ρσ₁σ₂]<br/>
                      [ρσ₁σ₂, σ₂²]
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">标准正态分布（公式27）</div>
                <div className="text-sm text-amber-600">
                  <div className="bg-orange-50 rounded p-3">
                    而Z₁和Z₂服从标准正态分布，且不相关：
                    <div className="font-mono text-xs mt-2 text-center">
                      ς = [Z₁, Z₂]<sup>T</sup> ~ N(0, I₂ₓ₂)
                    </div>
                    <div className="font-mono text-xs mt-2 text-center">
                      Σ<sub>Z</sub> = [1, 0]<br/>
                      [0, 1]
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">Cholesky分解（公式28）</div>
                <div className="text-sm text-amber-600">
                  <div className="bg-amber-50 rounded p-3">
                    对协方差矩阵Σ进行Cholesky分解：
                    <div className="font-mono text-xs mt-2 text-center">
                      L = [σ₁, 0]<br/>
                      [ρσ₂, σ₂√(1-ρ²)]
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">变换关系（公式29）</div>
                <div className="text-sm text-amber-600">
                  <div className="bg-orange-50 rounded p-3">
                    χ与ς的关系为：
                    <div className="font-mono text-center mt-2">
                      χ = Lς + μ
                    </div>
                    <div className="mt-2 text-xs bg-amber-100 rounded p-2">
                      <strong>思考：</strong>为什么公式22采用上三角矩阵R，<br/>
                      而公式29采用下三角矩阵L？<br/>
                      （答：取决于矩阵乘法的顺序，ZR或Lς）
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">展开形式（公式32-33）</div>
                <div className="text-sm text-amber-600">
                  <div className="bg-amber-50 rounded p-3">
                    D=2时，展开公式29得到：
                    <div className="font-mono text-xs mt-2">
                      X₁ = σ₁·Z₁ + μ₁<br/>
                      X₂ = ρσ₂·Z₁ + σ₂√(1-ρ²)·Z₂ + μ₂
                    </div>
                    <div className="mt-2 text-xs">
                      这就是从标准正态分布生成相关正态分布的<strong>具体公式</strong>！
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Figure 25 Example */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-blue-50 border-l-4 border-indigo-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">图25. 具体示例</h4>
                <div className="text-indigo-900/80 text-sm space-y-2">
                  <p>
                    下面给出一个具体示例：
                  </p>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-indigo-100 rounded p-3">
                      <strong>图25 (a)：</strong><br/>
                      <div className="font-mono text-xs mt-1">
                        [Z₁, Z₂]<sup>T</sup> ~ N([0,0], I)
                      </div>
                      <div className="text-xs mt-1">
                        二维随机数满足标准正态分布
                      </div>
                    </div>
                    <div className="bg-blue-100 rounded p-3">
                      <strong>图25 (b)：</strong><br/>
                      <div className="font-mono text-xs mt-1">
                        [X₁, X₂]<sup>T</sup> ~ N([2,4], Σ)
                      </div>
                      <div className="font-mono text-xs mt-1">
                        Σ = [4, 2]<br/>
                        [2, 2]
                      </div>
                      <div className="text-xs mt-1">
                        满足特定质心和协方差要求
                      </div>
                    </div>
                  </div>
                  <p className="text-xs mt-2">
                    将服从<strong>IID二维标准正态分布</strong>随机数<br/>
                    转化为满足<strong>特定质心和协方差</strong>要求的随机数
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Multi-dimensional Case */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">🔢 多维随机数（图26）</div>
              <div className="text-xs">
                图26所示为采用<strong>多元高斯分布随机数发生器</strong>生成的随机数。<br/>
                这组随机数的<strong>均值、协方差矩阵和鸢尾花数据相同</strong>。<br/>
                请大家利用本节前文介绍的技术原理：<br/>
                • 首先生成满足 N(0, I<sub>D×D</sub>) 的随机数矩阵Z<br/>
                • 然后再生成满足 N(E(X), Σ<sub>D×D</sub>) 的随机数
              </div>
            </div>
          </div>

          {/* Code Reference */}
          <div className="mt-10 bg-slate-800 rounded-xl p-5">
            <div className="text-slate-200 text-sm">
              <div className="font-bold mb-2">💻 Python代码</div>
              <div className="font-mono text-xs">
                <span className="text-green-400">Bk5_Ch15_08.py</span> 生成图25。代码中用到了Cholesky分解。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 15.10 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">Cholesky分解</div>
                <div className="text-xs text-slate-600">
                  • Σ = R<sup>T</sup>R 或 Σ = LL<sup>T</sup><br/>
                  • 要求Σ正定<br/>
                  • 一次矩阵乘法完成缩放+剪切<br/>
                  • 下三角L或上三角R
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">变换公式</div>
                <div className="text-xs text-slate-600">
                  • X = ZR + E(X)<br/>
                  • Z ~ N(0, I) → X ~ N(μ, Σ)<br/>
                  • 图24完整流程<br/>
                  • 图25二维示例
                </div>
              </div>
            </div>

            <div className="mt-4 bg-indigo-100 rounded-lg p-4">
              <div className="font-bold text-indigo-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-indigo-700">
                Cholesky分解是<strong>产生相关随机数的核心技术</strong>：<br/>
                • 连接了《矩阵力量》的几何变换与蒙特卡洛模拟<br/>
                • 从简单的标准正态分布生成复杂的相关分布<br/>
                • 协方差矩阵的分解体现了"缩放+剪切"的几何意义<br/>
                • 图26展示了多维扩展的可能性（如鸢尾花数据）<br/>
                • 这是多元统计分析和机器学习中的基础技术！
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch14" className="flex items-center gap-2 text-purple-600 hover:text-purple-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第14章 随机变量的函数
          </Link>
          <Link href="/book5/ch16" className="flex items-center gap-2 text-purple-600 hover:text-purple-500 transition">
            第16章 →
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
