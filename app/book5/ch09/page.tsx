'use client';
import Link from 'next/link';
import GaussianParamsPlay from '@/components/books/book5/viz/GaussianParamsPlay';
import GaussianCDFPPFPlay from '@/components/books/book5/viz/GaussianCDFPPFPlay';
import StandardGaussianPlay from '@/components/books/book5/viz/StandardGaussianPlay';
import GaussianRulePlay from '@/components/books/book5/viz/GaussianRulePlay';
import IrisGaussianFitPlay from '@/components/books/book5/viz/IrisGaussianFitPlay';
import IrisECDFPlay from '@/components/books/book5/viz/IrisECDFPlay';
import IrisQQPlotPlay from '@/components/books/book5/viz/IrisQQPlotPlay';
import GaussianTransformPlay from '@/components/books/book5/viz/GaussianTransformPlay';

export default function Chapter09() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">第9章 一元高斯分布</h1>
          <p className="text-xl text-blue-100">Univariate Gaussian Distribution</p>
          <p className="text-lg text-blue-200 mt-4 italic">
            "可能是应用最广泛的概率分布"
          </p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Quote */}
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-12 border-l-4 border-blue-500">
          <p className="text-lg text-slate-700 italic mb-2">
            "数学家站在彼此的肩膀上。"
          </p>
          <p className="text-base text-slate-600 italic mb-3">
            "Mathematicians stand on each other's shoulders."
          </p>
          <p className="text-sm text-slate-500">
            —— 卡尔·弗里德里希·高斯 (Carl Friedrich Gauss) | 德国数学家、物理学家、天文学家 | 1777 ~ 1855
          </p>
        </section>

        {/* Chapter Overview */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-500">
            📚 本章导览
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="font-bold text-slate-700 mb-2">期望 μ</h3>
              <p className="text-sm text-slate-600">决定分布的位置</p>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
              <div className="text-3xl mb-3">📈</div>
              <h3 className="font-bold text-slate-700 mb-2">标准差 σ</h3>
              <p className="text-sm text-slate-600">决定分布的形状</p>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
              <div className="text-3xl mb-3">📉</div>
              <h3 className="font-bold text-slate-700 mb-2">标准高斯</h3>
              <p className="text-sm text-slate-600">μ = 0, σ = 1</p>
            </div>
          </div>

          <div className="mt-6 bg-blue-50 rounded-xl p-5">
            <h4 className="font-bold text-blue-800 mb-3">本章主题</h4>
            <div className="grid md:grid-cols-2 gap-3 text-sm text-blue-700">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                概率密度函数 PDF
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                累积分布函数 CDF
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                百分点函数 PPF
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                68-95-99.7 法则
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                参数估计
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                QQ 图
              </div>
            </div>
          </div>
        </section>

        {/* Section 9.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              9.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">期望值决定位置，标准差决定形状</h2>
              <p className="text-slate-500">Mean for Location, Standard Deviation for Shape</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              一元高斯分布 (univariate normal distribution) 的概率密度函数 PDF 如下：
            </p>
          </div>

          {/* PDF公式 */}
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-6 mb-10 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">⭐ 一元高斯分布 PDF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-blue-700 text-lg mb-2">
                f(x) = (1 / (σ√(2π))) · exp(-(x-μ)² / (2σ²))
              </div>
              <div className="text-center text-sm text-blue-600 mt-3">
                其中，μ 为期望值，σ 为标准差
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">参数 μ（期望值）</div>
                <ul className="text-xs text-blue-600 space-y-1">
                  <li>• 决定分布的<strong>中心位置</strong></li>
                  <li>• PDF最大值位于 x = μ</li>
                  <li>• 曲线以 x = μ 为轴左右对称</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">参数 σ（标准差）</div>
                <ul className="text-xs text-indigo-600 space-y-1">
                  <li>• 决定分布的<strong>形状</strong></li>
                  <li>• σ 越大，曲线越扁平</li>
                  <li>• σ 越小，曲线越瘦高</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <GaussianParamsPlay />

          {/* 期望值的影响 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📍</span>
              期望值 μ 的影响
            </h3>

            <div className="text-sm text-slate-600 space-y-3">
              <p>
                一元高斯分布概率密度函数的形状为<strong>中间高两边低的钟形</strong>，
                其 PDF 最大值位于 <strong>x = μ</strong>。
              </p>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">关键特性：</div>
                <ul className="space-y-2 text-blue-600">
                  <li>• PDF 以 x = μ 为轴<strong>左右对称</strong></li>
                  <li>• 曲线向左右两侧远离 x = μ 呈<strong>逐渐均匀下降</strong>趋势</li>
                  <li>• 曲线两端与横轴 y = 0 <strong>无限接近但永不相交</strong></li>
                  <li>• 改变 μ 值会<strong>平移</strong>整条曲线，但不改变形状</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 标准差的影响 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📏</span>
              标准差 σ 的影响
            </h3>

            <div className="text-sm text-slate-600 space-y-3">
              <p>
                σ 也称为高斯分布的<strong>形状参数</strong>，
                从数据角度来讲，σ 描述数据分布的<strong>离散程度</strong>。
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">σ 越大：</div>
                  <ul className="space-y-1 text-purple-600 text-xs">
                    <li>• 曲线越<strong>扁平</strong></li>
                    <li>• 数据分布越<strong>分散</strong></li>
                    <li>• 不确定性越大</li>
                    <li>• 峰值越低</li>
                  </ul>
                </div>
                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-bold text-pink-700 mb-2">σ 越小：</div>
                  <ul className="space-y-1 text-pink-600 text-xs">
                    <li>• 曲线越<strong>瘦高</strong></li>
                    <li>• 数据分布越<strong>集中</strong></li>
                    <li>• 不确定性越小</li>
                    <li>• 峰值越高</li>
                  </ul>
                </div>
              </div>

              <div className="bg-slate-100 rounded-lg p-4 mt-4">
                <div className="font-bold text-slate-700 mb-2">💡 单位一致性：</div>
                <div className="text-slate-600 text-xs">
                  期望值、标准差的单位和随机变量的单位相同。
                  因此，直方图、概率密度图上常常出现 <strong>μ ± σ</strong>、<strong>μ ± 2σ</strong>、<strong>μ ± 3σ</strong> 等标注。
                </div>
              </div>
            </div>
          </div>

          {/* 拐点 */}
          <div className="mt-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔄</span>
              拐点：μ ± σ
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-purple-600 space-y-3">
                <p>
                  PDF 曲线的<strong>拐点</strong>（凹凸性变化的点）位于 <strong>μ - σ</strong> 和 <strong>μ + σ</strong> 处。
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="font-bold text-purple-700 text-xs mb-2">从 -∞ 到 μ：</div>
                    <ul className="text-xs text-purple-600 space-y-1">
                      <li>• 一阶导数 &gt; 0（递增）</li>
                      <li>• 二阶导数先正后负</li>
                      <li>• 在 μ - σ 处二阶导数 = 0</li>
                    </ul>
                  </div>
                  <div className="bg-pink-50 rounded-lg p-3">
                    <div className="font-bold text-pink-700 text-xs mb-2">从 μ 到 +∞：</div>
                    <ul className="text-xs text-pink-600 space-y-1">
                      <li>• 一阶导数 &lt; 0（递减）</li>
                      <li>• 二阶导数先负后正</li>
                      <li>• 在 μ + σ 处二阶导数 = 0</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-xs text-slate-600">
                在 <strong>x = μ</strong> 处：一阶导数 = 0（最大值），二阶导数 &lt; 0（凹函数）
              </div>
            </div>
          </div>

          {/* 关键观察 */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">关键观察</h4>
                <ul className="text-blue-900/80 text-sm space-y-2">
                  <li>• 改变 <strong>μ</strong>：曲线<strong>左右平移</strong>，形状不变</li>
                  <li>• 改变 <strong>σ</strong>：曲线<strong>胖瘦变化</strong>，位置不变</li>
                  <li>• μ 和 σ 共同决定了高斯分布的全部特征</li>
                  <li>• 高斯分布可以完全由这两个参数描述：N(μ, σ²)</li>
                </ul>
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

        {/* Section 9.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              9.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">累积概率密度：对应概率值</h2>
              <p className="text-slate-500">Cumulative Distribution Function (CDF)</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              一元高斯分布的累积概率密度函数 CDF 是 PDF 的积分，
              它将实数轴上的任意点 x 映射到 (0, 1) 之间的<strong>概率值</strong>。
            </p>
          </div>

          {/* CDF公式 */}
          <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 mb-10 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">⭐ 累积分布函数 CDF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-green-700 text-base mb-3">
                F(x) = ∫<sub>-∞</sub><sup>x</sup> f(t) dt = ∫<sub>-∞</sub><sup>x</sup> (1/(σ√(2π))) exp(-(t-μ)²/(2σ²)) dt
              </div>
              <div className="text-center text-sm text-green-600 mt-3">
                CDF 是 PDF 从 -∞ 到 x 的积分
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="text-sm font-medium text-emerald-700 mb-2">误差函数表达式</div>
              <div className="text-center font-mono text-emerald-600 text-sm">
                F(x) = (1/2)[1 + erf((x-μ)/(σ√2))]
              </div>
              <div className="text-xs text-emerald-500 mt-2 text-center">
                其中 erf(x) 为误差函数（error function）
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <GaussianCDFPPFPlay />

          {/* 期望值对CDF的影响 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📍</span>
              期望值 μ 对 CDF 的影响
            </h3>

            <div className="text-sm text-slate-600 space-y-3">
              <p>
                随着 x 不断靠近 <strong>-∞</strong>，CDF 取值不断接近于 <strong>0</strong>，但不等于 0；
                反之，随着 x 不断靠近 <strong>+∞</strong>，CDF 取值不断接近于 <strong>1</strong>，但不等于 1。
              </p>

              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2">关键特性：</div>
                <ul className="space-y-2 text-green-600">
                  <li>• CDF 是<strong>单调递增</strong>函数</li>
                  <li>• 在 x = μ 处，F(μ) = 0.5（50%）</li>
                  <li>• 改变 μ 会<strong>左右平移</strong> CDF 曲线</li>
                  <li>• CDF 的值域严格在 (0, 1) 之间</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 标准差对CDF的影响 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📏</span>
              标准差 σ 对 CDF 的影响
            </h3>

            <div className="text-sm text-slate-600 space-y-3">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">σ 越小：</div>
                  <ul className="space-y-1 text-purple-600 text-xs">
                    <li>• CDF 曲线越<strong>陡峭</strong></li>
                    <li>• 从 0 到 1 的过渡越快</li>
                    <li>• 数据越集中在 μ 附近</li>
                  </ul>
                </div>
                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-bold text-pink-700 mb-2">σ 越大：</div>
                  <ul className="space-y-1 text-pink-600 text-xs">
                    <li>• CDF 曲线越<strong>平缓</strong></li>
                    <li>• 从 0 到 1 的过渡越慢</li>
                    <li>• 数据越分散</li>
                  </ul>
                </div>
              </div>

              <div className="bg-slate-100 rounded-lg p-4 mt-4">
                <div className="font-bold text-slate-700 mb-2">💡 CDF 的意义：</div>
                <div className="text-slate-600 text-xs">
                  CDF 将实数轴 (-∞, +∞) 上的 x 转化为 (0, 1) 之间的某个值，
                  这个值恰好对应一个<strong>概率</strong>：P(X ≤ x)
                </div>
              </div>
            </div>
          </div>

          {/* PDF vs CDF */}
          <div className="mt-10 bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              PDF vs CDF：关键区别
            </h3>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3 flex items-center gap-2">
                  <span className="text-xl">📈</span>
                  PDF（概率密度函数）
                </div>
                <div className="text-sm text-blue-600 space-y-2">
                  <div>• y 轴：<strong>概率密度值</strong></div>
                  <div>• 不是概率，可以 &gt; 1</div>
                  <div>• 钟形曲线</div>
                  <div>• 面积 = 概率</div>
                  <div className="font-mono text-xs bg-blue-50 rounded p-2 mt-2">
                    ∫<sub>a</sub><sup>b</sup> f(x) dx = P(a ≤ X ≤ b)
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span className="text-xl">📉</span>
                  CDF（累积分布函数）
                </div>
                <div className="text-sm text-green-600 space-y-2">
                  <div>• y 轴：<strong>概率值</strong></div>
                  <div>• 范围严格在 (0, 1)</div>
                  <div>• S 型曲线</div>
                  <div>• 高度 = 概率</div>
                  <div className="font-mono text-xs bg-green-50 rounded p-2 mt-2">
                    F(x) = P(X ≤ x)
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-slate-700 mb-3">🔗 关系</div>
              <div className="text-sm text-slate-600">
                CDF 是 PDF 的积分：<strong>F(x) = ∫<sub>-∞</sub><sup>x</sup> f(t) dt</strong>
                <br/>
                PDF 是 CDF 的导数：<strong>f(x) = dF(x)/dx</strong>
              </div>
            </div>
          </div>

          {/* 百分点函数 PPF */}
          <div className="mt-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔄</span>
              百分点函数 PPF（Percent-Point Function）
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-purple-600 space-y-3">
                <p>
                  百分点函数 PPF 是 CDF 的<strong>逆函数</strong> (inverse CDF)。
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="font-bold text-purple-700 text-sm mb-2">CDF（正向）：</div>
                    <div className="font-mono text-xs text-purple-600 mb-2">
                      给定 x → 得到 p
                    </div>
                    <div className="font-mono text-xs bg-white rounded p-2">
                      F(x) = p
                    </div>
                    <div className="text-xs text-purple-500 mt-2">
                      "x 值对应的累积概率是多少？"
                    </div>
                  </div>
                  <div className="bg-pink-50 rounded-lg p-3">
                    <div className="font-bold text-pink-700 text-sm mb-2">PPF（逆向）：</div>
                    <div className="font-mono text-xs text-pink-600 mb-2">
                      给定 p → 得到 x
                    </div>
                    <div className="font-mono text-xs bg-white rounded p-2">
                      F⁻¹(p) = x
                    </div>
                    <div className="text-xs text-pink-500 mt-2">
                      "p% 的数据在哪个 x 值以下？"
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-slate-700 mb-3">💻 SciPy 函数</div>
              <div className="text-sm text-slate-600 space-y-2">
                <div className="font-mono text-xs bg-slate-100 rounded p-2">
                  <strong className="text-purple-600">CDF:</strong> scipy.stats.norm.cdf(x, mu, sigma)
                </div>
                <div className="font-mono text-xs bg-slate-100 rounded p-2">
                  <strong className="text-pink-600">PPF:</strong> scipy.stats.norm.ppf(p, mu, sigma)
                </div>
              </div>
            </div>
          </div>

          {/* 实际应用 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">实际应用场景</h4>
                <ul className="text-amber-900/80 text-sm space-y-2">
                  <li>• <strong>CDF：</strong>已知学生考试分数 85 分，计算该生超过了多少比例的学生</li>
                  <li>• <strong>PPF：</strong>要选出前 10% 的学生，应该设定多少分为分数线</li>
                  <li>• <strong>标准化：</strong>将任意高斯分布转换为标准正态分布 N(0,1)</li>
                  <li>• <strong>假设检验：</strong>查找临界值，如 95% 置信区间对应的 z 值</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 关键公式总结 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 公式总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs font-medium text-blue-700 mb-2 text-center">PDF</div>
                <div className="font-mono text-xs text-center text-slate-700">
                  f(x) = (1/(σ√(2π))) · e<sup>-(x-μ)²/(2σ²)</sup>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs font-medium text-green-700 mb-2 text-center">CDF</div>
                <div className="font-mono text-xs text-center text-slate-700">
                  F(x) = ∫<sub>-∞</sub><sup>x</sup> f(t) dt
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs font-medium text-purple-700 mb-2 text-center">PPF</div>
                <div className="font-mono text-xs text-center text-slate-700">
                  F⁻¹(p) = x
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

        {/* Section 9.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              9.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">标准高斯分布：期望为0，标准差为1</h2>
              <p className="text-slate-500">Standard Normal Distribution N(0, 1)</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              当 μ = 0 且 σ = 1 时，高斯分布为<strong className="text-indigo-600">标准正态分布</strong> (standard normal distribution)，
              记作 <strong>N(0, 1)</strong>。这是最重要的特殊高斯分布。
            </p>
          </div>

          {/* 标准正态分布PDF公式 */}
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 mb-10 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">⭐ 标准正态分布 PDF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center font-mono text-indigo-700 text-base mb-3">
                f(z) = (1/√(2π)) · exp(-z²/2)
              </div>
              <div className="text-center text-sm text-indigo-600 mt-3">
                记作：Z ~ N(0, 1)
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="text-sm font-medium text-purple-700 mb-2">特殊值</div>
              <div className="text-center font-mono text-purple-600 text-sm">
                f(0) = 1/√(2π) ≈ 0.399 ≈ 0.4
              </div>
              <div className="text-xs text-purple-500 mt-2 text-center">
                注意：0.4 是<strong>概率密度值</strong>，不是概率值！
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <StandardGaussianPlay />

          {/* PDF的导数分析 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📈</span>
              PDF 曲线的导数分析
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-bold text-amber-700 mb-2">一阶导数 f'(z)：</div>
                <ul className="space-y-2 text-amber-600">
                  <li>• 对称轴<strong>左半边</strong> (z &lt; 0)：f'(z) &gt; 0，PDF <strong>递增</strong></li>
                  <li>• 在 <strong>z = 0</strong> 处：f'(0) = 0，PDF 达到<strong>最大值</strong></li>
                  <li>• 对称轴<strong>右半边</strong> (z &gt; 0)：f'(z) &lt; 0，PDF <strong>递减</strong></li>
                </ul>
              </div>

              <div className="bg-red-50 rounded-lg p-4">
                <div className="font-bold text-red-700 mb-2">二阶导数 f''(z)：</div>
                <ul className="space-y-2 text-red-600">
                  <li>• 从 -∞ 到 <strong>z = -1</strong>：f''(z) &gt; 0，曲线<strong>凹</strong>（向上弯）</li>
                  <li>• <strong>z = -1</strong>：f''(-1) = 0，<strong>拐点</strong></li>
                  <li>• 从 <strong>z = -1</strong> 到 <strong>z = 1</strong>：f''(z) &lt; 0，曲线<strong>凸</strong>（向下弯）</li>
                  <li>• <strong>z = 1</strong>：f''(1) = 0，<strong>拐点</strong></li>
                  <li>• 从 <strong>z = 1</strong> 到 +∞：f''(z) &gt; 0，曲线<strong>凹</strong>（向上弯）</li>
                </ul>
              </div>

              <div className="bg-slate-100 rounded-lg p-4">
                <div className="font-bold text-slate-700 mb-2">💡 拐点的意义：</div>
                <div className="text-slate-600 text-xs">
                  PDF 曲线二阶导数为 0 正好对应 <strong>μ ± σ</strong> 这两点。
                  对于标准正态分布，μ = 0, σ = 1，所以拐点在 <strong>z = ±1</strong>。
                  这两点是 PDF 曲线凹凸性改变的点。
                </div>
              </div>
            </div>
          </div>

          {/* Z分数 */}
          <div className="mt-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              Z 分数（Z-score）：标准化度量
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-purple-600 space-y-3">
                <p>
                  Z 分数，也叫<strong>标准分数</strong> (standard score)，
                  是样本值 x 与平均数 μ 的差再除以标准差 σ 的结果：
                </p>
                
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-mono text-center text-purple-700 text-lg mb-2">
                    z = (x - μ) / σ
                  </div>
                  <div className="text-xs text-purple-500 text-center">
                    这个过程也叫做数据的<strong>标准化</strong> (standardize)
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">Z 分数的特点</div>
                <ul className="text-sm text-purple-600 space-y-2">
                  <li>• <strong>平均值 = 0</strong></li>
                  <li>• <strong>标准差 = 1</strong></li>
                  <li>• <strong>无单位</strong> (unitless)</li>
                  <li>• 可跨数据集比较</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">几何意义</div>
                <div className="text-sm text-pink-600 space-y-2">
                  <p>
                    z 表示数据点 x 和均值 μ 之间的距离为 <strong>z 倍标准差 σ</strong>
                  </p>
                  <div className="bg-pink-50 rounded p-3 mt-2">
                    <div className="text-xs">
                      • z = 2：距均值 2 倍标准差<br/>
                      • z = -1：在均值左侧 1 倍标准差
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Standardize vs Normalize */}
          <div className="mt-10 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              重要区分：Standardize vs Normalize
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">Standardize（标准化）</div>
                <div className="text-sm text-amber-600 space-y-2">
                  <div className="font-mono bg-amber-50 rounded p-2 text-xs">
                    z = (x - μ) / σ
                  </div>
                  <ul className="mt-2 space-y-1">
                    <li>• 转换为 <strong>Z 分数</strong></li>
                    <li>• 均值 = 0，标准差 = 1</li>
                    <li>• 保持数据分布形状</li>
                    <li>• 值域：<strong>(-∞, +∞)</strong></li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-orange-700 mb-3">Normalize（归一化）</div>
                <div className="text-sm text-orange-600 space-y-2">
                  <div className="font-mono bg-orange-50 rounded p-2 text-xs">
                    x' = (x - min) / (max - min)
                  </div>
                  <ul className="mt-2 space-y-1">
                    <li>• 转换到 <strong>[0, 1]</strong> 区间</li>
                    <li>• 最小值 = 0，最大值 = 1</li>
                    <li>• 改变数据分布形状</li>
                    <li>• 值域：<strong>[0, 1]</strong></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-xl p-4 shadow-sm">
              <div className="text-xs text-slate-600">
                <strong>注意：</strong>很多资料混用 "standardize" 和 "normalize"，请大家注意区分。
                在向量空间中，normalize 还可指<strong>向量单位化</strong>（将向量转化为 L₂ 模为 1 的单位向量）。
              </div>
            </div>
          </div>

          {/* 标准正态分布表 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📋</span>
              标准正态分布常用值
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-indigo-100">
                  <tr>
                    <th className="px-4 py-2 text-indigo-800">z 值</th>
                    <th className="px-4 py-2 text-indigo-800">F(z) = P(Z ≤ z)</th>
                    <th className="px-4 py-2 text-indigo-800">说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="px-4 py-2 font-mono text-center">0</td>
                    <td className="px-4 py-2 font-mono text-center">0.5000</td>
                    <td className="px-4 py-2 text-slate-600">中位数</td>
                  </tr>
                  <tr className="border-b bg-slate-50">
                    <td className="px-4 py-2 font-mono text-center">±1</td>
                    <td className="px-4 py-2 font-mono text-center">0.8413 / 0.1587</td>
                    <td className="px-4 py-2 text-slate-600">拐点位置</td>
                  </tr>
                  <tr className="border-b">
                    <td className="px-4 py-2 font-mono text-center">1.645</td>
                    <td className="px-4 py-2 font-mono text-center">0.9500</td>
                    <td className="px-4 py-2 text-slate-600">单侧 95%</td>
                  </tr>
                  <tr className="border-b bg-slate-50">
                    <td className="px-4 py-2 font-mono text-center">1.960</td>
                    <td className="px-4 py-2 font-mono text-center">0.9750</td>
                    <td className="px-4 py-2 text-slate-600">双侧 95% (常用)</td>
                  </tr>
                  <tr className="border-b">
                    <td className="px-4 py-2 font-mono text-center">2.326</td>
                    <td className="px-4 py-2 font-mono text-center">0.9900</td>
                    <td className="px-4 py-2 text-slate-600">单侧 99%</td>
                  </tr>
                  <tr className="border-b bg-slate-50">
                    <td className="px-4 py-2 font-mono text-center">2.576</td>
                    <td className="px-4 py-2 font-mono text-center">0.9950</td>
                    <td className="px-4 py-2 text-slate-600">双侧 99%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-mono text-center">3.291</td>
                    <td className="px-4 py-2 font-mono text-center">0.9995</td>
                    <td className="px-4 py-2 text-slate-600">双侧 99.9%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 text-xs text-slate-500 bg-slate-50 rounded p-3">
              这些值常用于 <strong>Z 检验</strong> (Z test) 和<strong>置信区间</strong>计算。
              例如：z = 1.96 对应 95% 双侧置信区间。
            </div>
          </div>

          {/* 实际应用示例 */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">Z 分数的实际应用</h4>
                <ul className="text-blue-900/80 text-sm space-y-2">
                  <li>• <strong>比较不同科目成绩：</strong>数学85分和英语90分哪个更好？通过 Z 分数比较</li>
                  <li>• <strong>异常值检测：</strong>|z| &gt; 3 的数据点通常被视为异常值</li>
                  <li>• <strong>跨数据集比较：</strong>将不同单位、不同量级的数据统一到同一尺度</li>
                  <li>• <strong>假设检验：</strong>计算检验统计量，查找 p 值</li>
                  <li>• <strong>机器学习预处理：</strong>特征标准化，加速模型收敛</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 四条曲线总结 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📊 四条曲线关系总结</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs font-medium text-green-700 mb-2">CDF F(z)</div>
                <div className="text-xs text-slate-600">
                  • S 型曲线<br/>
                  • 单调递增<br/>
                  • F(0) = 0.5
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs font-medium text-blue-700 mb-2">PDF f(z)</div>
                <div className="text-xs text-slate-600">
                  • 钟形曲线<br/>
                  • f(0) ≈ 0.4（最大值）<br/>
                  • 拐点在 z = ±1
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs font-medium text-amber-700 mb-2">一阶导数 f'(z)</div>
                <div className="text-xs text-slate-600">
                  • f'(0) = 0<br/>
                  • 左正右负<br/>
                  • 反映 PDF 增减
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs font-medium text-red-700 mb-2">二阶导数 f''(z)</div>
                <div className="text-xs text-slate-600">
                  • f''(±1) = 0（拐点）<br/>
                  • 反映凹凸性<br/>
                  • 决定曲线弯曲方向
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

        {/* Section 9.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              9.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">68-95-99.7 法则</h2>
              <p className="text-slate-500">Empirical Rule / Three-Sigma Rule</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              一元高斯分布有所谓的 <strong className="text-cyan-600">68-95-99.7 法则</strong>，
              具体是指一组近乎满足正态分布的样本数据，约 <strong>68.3%</strong>、<strong>95.4%</strong> 和 <strong>99.7%</strong> 
              样本位于距平均值正负 1 个、2 个和 3 个标准差范围之内。
            </p>
          </div>

          {/* 法则公式 */}
          <div className="bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl p-6 mb-10 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">⭐ 68-95-99.7 法则公式</h3>
            
            <div className="space-y-3">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-blue-700 text-sm">
                    P(-1 ≤ Z ≤ 1) ≈ 0.683
                  </div>
                  <div className="text-blue-600 text-sm font-bold">68.3%</div>
                </div>
                <div className="text-xs text-blue-500 mt-2">
                  约 68% 的数据在 <strong>μ ± σ</strong> 范围内
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-green-700 text-sm">
                    P(-2 ≤ Z ≤ 2) ≈ 0.954
                  </div>
                  <div className="text-green-600 text-sm font-bold">95.4%</div>
                </div>
                <div className="text-xs text-green-500 mt-2">
                  约 95% 的数据在 <strong>μ ± 2σ</strong> 范围内
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-amber-700 text-sm">
                    P(-3 ≤ Z ≤ 3) ≈ 0.997
                  </div>
                  <div className="text-amber-600 text-sm font-bold">99.7%</div>
                </div>
                <div className="text-xs text-amber-500 mt-2">
                  约 99.7% 的数据在 <strong>μ ± 3σ</strong> 范围内
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <GaussianRulePlay />

          {/* 标准正态分布 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📐</span>
              标准正态分布 N(0, 1)
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                以标准正态分布 N(0, 1) 为例，整条标准正态分布曲线和横轴包裹的面积为 1。
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">[-1, 1] 区间</div>
                  <div className="text-blue-600 space-y-2">
                    <div className="font-mono text-lg">≈ 0.68</div>
                    <div className="text-xs">
                      标准正态分布和横轴包裹的区域面积约为 68%
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">[-2, 2] 区间</div>
                  <div className="text-green-600 space-y-2">
                    <div className="font-mono text-lg">≈ 0.95</div>
                    <div className="text-xs">
                      对应的阴影区域面积约为 95%
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2">[-3, 3] 区间</div>
                  <div className="text-amber-600 space-y-2">
                    <div className="font-mono text-lg">≈ 0.997</div>
                    <div className="text-xs">
                      对应的阴影区域面积约为 99.7%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 一般正态分布 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              一般正态分布 N(μ, σ²)
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                对于一般正态分布 N(μ, σ²)，68-95-99.7 法则同样适用：
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-blue-700 text-sm">
                      P(μ - σ ≤ X ≤ μ + σ)
                    </div>
                    <div className="text-blue-600 font-bold">≈ 0.68</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-green-700 text-sm">
                      P(μ - 2σ ≤ X ≤ μ + 2σ)
                    </div>
                    <div className="text-green-600 font-bold">≈ 0.95</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-amber-700 text-sm">
                      P(μ - 3σ ≤ X ≤ μ + 3σ)
                    </div>
                    <div className="text-amber-600 font-bold">≈ 0.997</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 和分位数的关系 */}
          <div className="mt-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📏</span>
              68-95-99.7 法则与分位数
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-purple-600 space-y-3">
                <p>
                  68-95-99.7 法则可以与四分位、十分位、二十分位、百分位等概念联系起来：
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">常用分位数对应的标准差</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <div className="flex justify-between">
                    <span>90% 范围：</span>
                    <span className="font-mono">±1.645σ</span>
                  </div>
                  <div className="flex justify-between">
                    <span>95% 范围：</span>
                    <span className="font-mono">±1.960σ</span>
                  </div>
                  <div className="flex justify-between">
                    <span>98% 范围：</span>
                    <span className="font-mono">±2.326σ</span>
                  </div>
                  <div className="flex justify-between">
                    <span>99% 范围：</span>
                    <span className="font-mono">±2.576σ</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">单侧概率</div>
                <div className="text-sm text-pink-600 space-y-2">
                  <div className="flex justify-between">
                    <span>5% 尾部：</span>
                    <span className="font-mono">±1.282σ</span>
                  </div>
                  <div className="flex justify-between">
                    <span>2.5% 尾部：</span>
                    <span className="font-mono">±1.960σ</span>
                  </div>
                  <div className="flex justify-between">
                    <span>1% 尾部：</span>
                    <span className="font-mono">±2.326σ</span>
                  </div>
                  <div className="flex justify-between">
                    <span>0.5% 尾部：</span>
                    <span className="font-mono">±2.576σ</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 随机数示例 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎲</span>
              随机样本验证
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                如果随机数服从一元高斯分布 N(μ, σ²)：
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">μ ± σ 区间</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <p>
                      在 [μ - σ, μ + σ] 区间内，应该约有 <strong>68%</strong> 的随机数。
                    </p>
                    <div className="bg-white rounded p-2 font-mono text-xs">
                      样本 500 个<br/>
                      区间内 ≈ 340 个 (68%)<br/>
                      区间外 ≈ 160 个 (32%)
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">μ ± 2σ 区间</div>
                  <div className="text-green-600 text-xs space-y-2">
                    <p>
                      在 [μ - 2σ, μ + 2σ] 区间内，应该约有 <strong>95%</strong> 的随机数。
                    </p>
                    <div className="bg-white rounded p-2 font-mono text-xs">
                      样本 500 个<br/>
                      区间内 ≈ 475 个 (95%)<br/>
                      区间外 ≈ 25 个 (5%)
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-amber-700 mb-2">💡 实际意义</div>
                <div className="text-amber-600 text-xs">
                  68-95-99.7 法则帮助我们直观地理解一元高斯分布的形态和特征，
                  即<strong>大部分数据集中在均值周围，而远离均值的数据较为稀少</strong>。
                </div>
              </div>
            </div>
          </div>

          {/* 异常值检测 */}
          <div className="mt-10 bg-gradient-to-r from-red-100 to-orange-100 rounded-2xl p-6 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              异常值检测（Outlier Detection）
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-red-600 space-y-3">
                <p>
                  如果一组数据中存在明显偏离均值多个标准差的数据点，
                  就有可能是<strong>异常值</strong>或者<strong>离群值</strong>，需要进一步检查和分析。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-orange-700 mb-2">温和异常</div>
                <div className="text-xs text-orange-600">
                  <div className="font-mono bg-orange-50 rounded p-2 mb-2">
                    |z| &gt; 2
                  </div>
                  超出 ±2σ 范围<br/>
                  约占 5% 的数据<br/>
                  可能需要注意
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-red-700 mb-2">显著异常</div>
                <div className="text-xs text-red-600">
                  <div className="font-mono bg-red-50 rounded p-2 mb-2">
                    |z| &gt; 3
                  </div>
                  超出 ±3σ 范围<br/>
                  约占 0.3% 的数据<br/>
                  高度可疑
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-rose-700 mb-2">极端异常</div>
                <div className="text-xs text-rose-600">
                  <div className="font-mono bg-rose-50 rounded p-2 mb-2">
                    |z| &gt; 4
                  </div>
                  超出 ±4σ 范围<br/>
                  几乎不可能出现<br/>
                  需要检查数据
                </div>
              </div>
            </div>
          </div>

          {/* 实际应用 */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">68-95-99.7 法则的实际应用</h4>
                <ul className="text-blue-900/80 text-sm space-y-2">
                  <li>• <strong>快速估算：</strong>无需查表或计算，快速判断数据落在某个范围的概率</li>
                  <li>• <strong>质量控制：</strong>工业生产中的"六西格玛"管理（Six Sigma，±6σ）</li>
                  <li>• <strong>风险管理：</strong>金融领域的风险度量（VaR 值at风险）</li>
                  <li>• <strong>假设检验：</strong>快速判断观测值是否异常</li>
                  <li>• <strong>置信区间：</strong>约 95% 对应 ±2σ，常用于构建置信区间</li>
                  <li>• <strong>数据清洗：</strong>识别和处理离群值</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 六西格玛管理 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🏭 六西格玛管理（Six Sigma）</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-2">概念</div>
                <div className="text-xs text-slate-600">
                  六西格玛是一种质量管理方法，目标是将缺陷率降低到 <strong>±6σ</strong> 范围之外，
                  即每百万次机会中只有 3.4 次缺陷（99.9999998% 的产品合格）。
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-2">对比</div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>• ±3σ: 99.7% 合格（0.3% 缺陷）</div>
                  <div>• ±4σ: 99.994% 合格（0.006% 缺陷）</div>
                  <div>• ±6σ: 99.9999998% 合格（0.0000002% 缺陷）</div>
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

        {/* Section 9.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              9.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">用一元高斯分布估计概率密度</h2>
              <p className="text-slate-500">Probability Density Estimation with Gaussian Distribution</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在数据科学和机器学习中，<strong className="text-purple-600">概率密度估计</strong> (probability density estimation) 是经常遇到的一个问题。
              简单来说，概率密度估计就是从离散的样本数据中估计得到连续的概率密度函数曲线。
              白话讲，<strong>找到一条 PDF 曲线尽可能贴合样本数据分布</strong>。
            </p>
          </div>

          {/* 参数估计概述 */}
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 mb-10 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">⭐ 参数估计方法</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-purple-600 space-y-3">
                <p>
                  一元高斯分布 PDF 只需要两个参数——<strong>均值 (μ)</strong> 和 <strong>标准差 (σ)</strong>。
                  有些时候，一元高斯分布是估计某个特定特征样本数据分布的一个不错且很便捷的选择。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-purple-700 mb-2">步骤1：计算均值</div>
                <div className="text-sm text-purple-600">
                  <div className="font-mono bg-purple-50 rounded p-2 text-xs mb-2">
                    μ = (1/n) Σx_i
                  </div>
                  将所有样本数据求和，再除以样本数量
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-pink-700 mb-2">步骤2：计算标准差</div>
                <div className="text-sm text-pink-600">
                  <div className="font-mono bg-pink-50 rounded p-2 text-xs mb-2">
                    σ = √[(1/n) Σ(x_i - μ)²]
                  </div>
                  计算样本与均值的偏差平方和的均方根
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <IrisGaussianFitPlay />

          {/* 鸢尾花数据示例 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🌸</span>
              以鸢尾花数据为例
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                举个例子，样本数据中花萼长度的均值为 <strong>μ₁ = 5.843</strong>，
                标准差为 <strong>σ₁ = 0.825</strong>。注意，μ₁ 和 σ₁ 的单位均为厘米。
              </p>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">高斯分布估计公式</div>
                <div className="text-blue-600 text-xs space-y-2">
                  <p>
                    有了这两个参数，我们可以用一元高斯分布估计鸢尾花花萼长度随机变量 X₁ 概率密度函数：
                  </p>
                  <div className="font-mono bg-white rounded p-3 text-center">
                    f(x₁) = (1/(0.825√(2π))) · exp(-(x₁ - 5.843)²/(2·0.825²))
                  </div>
                </div>
              </div>

              <p>
                类似地，我们可以用一元高斯分布估计鸢尾花其他三个特征的 PDF。
              </p>

              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2">应用价值</div>
                <div className="text-green-600 text-xs">
                  有了概率密度函数，我们可以回答这样的问题：
                  比如鸢尾花的花萼长度在 <strong>[4, 6] cm</strong> 区间的概率大概多少？
                  利用<strong>定积分运算</strong>就可以得到量化结果。
                </div>
              </div>
            </div>
          </div>

          {/* 四个特征的参数 */}
          <div className="mt-10 bg-gradient-to-r from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📊 鸢尾花四个特征的统计参数</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-blue-700">花萼长度 (Sepal Length)</div>
                  <div className="text-xs text-blue-500">特征 x₁</div>
                </div>
                <div className="font-mono text-xs text-blue-600 space-y-1">
                  <div>μ₁ = 5.843 cm</div>
                  <div>σ₁ = 0.825 cm</div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-green-700">花萼宽度 (Sepal Width)</div>
                  <div className="text-xs text-green-500">特征 x₂</div>
                </div>
                <div className="font-mono text-xs text-green-600 space-y-1">
                  <div>μ₂ = 3.057 cm</div>
                  <div>σ₂ = 0.436 cm</div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-amber-700">花瓣长度 (Petal Length)</div>
                  <div className="text-xs text-amber-500">特征 x₃</div>
                </div>
                <div className="font-mono text-xs text-amber-600 space-y-1">
                  <div>μ₃ = 3.758 cm</div>
                  <div>σ₃ = 1.759 cm</div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-red-700">花瓣宽度 (Petal Width)</div>
                  <div className="text-xs text-red-500">特征 x₄</div>
                </div>
                <div className="font-mono text-xs text-red-600 space-y-1">
                  <div>μ₄ = 1.199 cm</div>
                  <div>σ₄ = 0.762 cm</div>
                </div>
              </div>
            </div>
          </div>

          {/* 方法的局限性 */}
          <div className="mt-10 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              高斯分布拟合的局限性
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-amber-600 space-y-3">
                <p>
                  给定样本数据，采用一元高斯分布估计单一特征概率密度函数很简单；
                  但是，这种估算方法对应的<strong>问题也很明显</strong>。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span>✓</span>
                  <span>拟合效果良好</span>
                </div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="bg-green-50 rounded p-3">
                    <div className="font-medium mb-1">花萼长度 (Sepal Length)</div>
                    <div className="text-xs">
                      用高斯分布描述鸢尾花花萼长度样本数据分布<strong>似乎还可以接受</strong>。
                      直方图呈现单峰对称特征，与高斯曲线贴合较好。
                    </div>
                  </div>
                  <div className="bg-green-50 rounded p-3">
                    <div className="font-medium mb-1">花萼宽度 (Sepal Width)</div>
                    <div className="text-xs">
                      同样呈现较好的单峰对称分布，高斯拟合基本合理。
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-red-700 mb-3 flex items-center gap-2">
                  <span>✗</span>
                  <span>拟合效果不佳</span>
                </div>
                <div className="text-sm text-red-600 space-y-2">
                  <div className="bg-red-50 rounded p-3">
                    <div className="font-medium mb-1">花瓣长度 (Petal Length)</div>
                    <div className="text-xs">
                      比较直方图和高斯分布，<strong>显然高斯分布不适合</strong>描述鸢尾花花瓣长度样本数据分布。
                      数据呈现<strong>多峰</strong>特征。
                    </div>
                  </div>
                  <div className="bg-red-50 rounded p-3">
                    <div className="font-medium mb-1">花瓣宽度 (Petal Width)</div>
                    <div className="text-xs">
                      同样存在明显的多峰特征，单一高斯分布无法准确刻画。
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 原因分析 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔍</span>
              为什么花瓣特征拟合不佳？
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                鸢尾花数据集包含三个不同的物种（Setosa, Versicolor, Virginica）。
                不同物种的花瓣长度和宽度差异显著，导致整体分布呈现<strong>多峰特征</strong>。
              </p>

              <div className="bg-slate-100 rounded-lg p-4">
                <div className="font-bold text-slate-700 mb-2">数据特点：</div>
                <ul className="text-slate-600 text-xs space-y-1">
                  <li>• <strong>花萼特征：</strong>三个物种间重叠较多，整体近似单峰分布</li>
                  <li>• <strong>花瓣特征：</strong>三个物种间差异明显，形成多个峰</li>
                  <li>• <strong>单一高斯：</strong>只能描述单峰对称分布</li>
                  <li>• <strong>混合高斯：</strong>多个高斯分布的加权组合，可以描述多峰分布</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 解决方案 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💡</span>
              更好的解决方案
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-2">核密度估计 (KDE)</div>
                <div className="text-sm text-indigo-600">
                  <div className="text-xs mb-2">
                    一种非参数方法，不假设数据服从特定分布，可以更灵活地拟合各种形状的分布。
                  </div>
                  <div className="bg-indigo-50 rounded p-2 text-xs">
                    <strong>预告：</strong>本书第 18 章将利用<strong>核密度估计</strong>解决这一问题。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-2">混合高斯模型 (GMM)</div>
                <div className="text-sm text-blue-600">
                  <div className="text-xs mb-2">
                    使用多个高斯分布的加权组合来拟合复杂的多峰分布。
                  </div>
                  <div className="bg-blue-50 rounded p-2 text-xs">
                    适用于数据明显分为多个子群体的情况。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 实际应用建议 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-cyan-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">使用高斯分布拟合的建议</h4>
                <ul className="text-green-900/80 text-sm space-y-2">
                  <li>• <strong>适用场景：</strong>数据呈现单峰、对称、接近正态分布</li>
                  <li>• <strong>优势：</strong>简单、快速、只需两个参数（μ, σ）</li>
                  <li>• <strong>检验方法：</strong>绘制直方图与拟合曲线对比，观察贴合程度</li>
                  <li>• <strong>不适用：</strong>多峰分布、严重偏态、离群值较多</li>
                  <li>• <strong>替代方案：</strong>核密度估计（KDE）、混合高斯模型（GMM）</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">参数估计</div>
                <div className="text-xs text-slate-600">
                  • 仅需 μ 和 σ<br/>
                  • 计算简单快速<br/>
                  • 适合初步分析
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">适用条件</div>
                <div className="text-xs text-slate-600">
                  • 单峰分布<br/>
                  • 对称性较好<br/>
                  • 无严重偏态
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">局限性</div>
                <div className="text-xs text-slate-600">
                  • 多峰无法描述<br/>
                  • 偏态拟合不佳<br/>
                  • 需要其他方法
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

        {/* Section 9.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              9.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">经验分布函数</h2>
              <p className="text-slate-500">Empirical Cumulative Distribution Function (ECDF)</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-teal-600">经验分布函数</strong> (ECDF) 是用来描述一组样本数据分布情况的统计工具。
              ECDF 将样本数据按照大小排序，并计算每个数据点对应的累计比例，
              形成一个类似<strong>阶梯函数</strong>的曲线。
            </p>
          </div>

          {/* ECDF 定义 */}
          <div className="bg-gradient-to-br from-teal-100 to-cyan-100 rounded-2xl p-6 mb-10 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4 text-center">⭐ ECDF 定义</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-teal-600 space-y-3">
                <p>
                  横坐标表示数据的取值，纵坐标表示<strong>小于等于横坐标的数据比例</strong>。
                </p>
                <div className="bg-teal-50 rounded-lg p-4">
                  <div className="font-bold text-teal-700 mb-2">关键特性：</div>
                  <ul className="space-y-2 text-teal-600 text-xs">
                    <li>• 如果有 <strong>n</strong> 个样本，ECDF 是在所有 n 个数据点上都跳跃 <strong>1/n</strong> 的阶跃函数</li>
                    <li>• ECDF 是<strong>非参数方法</strong>，直接从数据构建，无需假设分布</li>
                    <li>• 每个样本点对应一个跳跃，累积比例从 0 逐渐增加到 1</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-cyan-700 mb-2">双射函数（Bijection）</div>
              <div className="text-sm text-cyan-600">
                从函数角度来讲，双射指的是每一个输入值都有<strong>正好一个输出值</strong>，
                并且每一个输出值都有<strong>正好一个输入值</strong>。
                ECDF 是一个双射函数，因此存在逆函数。
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <IrisECDFPlay />

          {/* ECDF 的应用 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔍</span>
              ECDF 与理论 CDF 的比较
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                ECDF 常常用来与<strong>理论 CDF 分布函数</strong>进行比较，
                以检验样本数据是否符合某种假设的分布。
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded-lg p-4">
                  <div className="font-bold text-teal-700 mb-2">ECDF（经验）</div>
                  <div className="text-teal-600 text-xs space-y-2">
                    <div>• 基于实际样本数据</div>
                    <div>• 阶梯函数形式</div>
                    <div>• 每个样本点一个跳跃</div>
                    <div>• 非参数估计</div>
                  </div>
                </div>

                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2">CDF（理论）</div>
                  <div className="text-cyan-600 text-xs space-y-2">
                    <div>• 基于理论分布（如高斯）</div>
                    <div>• 平滑连续曲线</div>
                    <div>• 由参数 μ, σ 决定</div>
                    <div>• 参数估计</div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-100 rounded-lg p-4">
                <div className="font-bold text-slate-700 mb-2">💡 拟合判断：</div>
                <div className="text-slate-600 text-xs">
                  如果 ECDF 阶梯曲线与理论 CDF 平滑曲线<strong>贴合较好</strong>，
                  说明样本数据<strong>符合</strong>该理论分布假设；
                  如果<strong>偏离明显</strong>，则说明数据<strong>不符合</strong>该分布。
                </div>
              </div>
            </div>
          </div>

          {/* 逆经验累积分布函数 */}
          <div className="mt-10 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-2xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔄</span>
              逆经验累积分布函数（Inverse ECDF）
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-cyan-600 space-y-3">
                <p>
                  <strong>逆经验累积分布函数</strong> (inverse ECDF) 是 ECDF 的逆函数。
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-cyan-50 rounded-lg p-3">
                    <div className="font-bold text-cyan-700 text-sm mb-2">ECDF（正向）</div>
                    <div className="text-xs text-cyan-600">
                      <div className="font-mono bg-white rounded p-2 mb-2">
                        给定 x → 得到累积比例 p
                      </div>
                      输入：数据值<br/>
                      输出：累积概率
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="font-bold text-blue-700 text-sm mb-2">逆ECDF（逆向）</div>
                    <div className="text-xs text-blue-600">
                      <div className="font-mono bg-white rounded p-2 mb-2">
                        给定累积比例 p → 得到 x
                      </div>
                      输入：累积概率<br/>
                      输出：经验分位数
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-slate-700 mb-3">应用：为 QQ 图做准备</div>
              <div className="text-sm text-slate-600">
                逆 ECDF 用于计算<strong>经验分位数</strong>，
                这些分位数将与理论分布的分位数（通过 PPF 计算）进行比较，
                从而构建 <strong>QQ 图</strong>（分位-分位图）。
              </div>
            </div>
          </div>

          {/* 鸢尾花数据示例 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🌸</span>
              鸢尾花数据的 ECDF 分析
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                通过比较鸢尾花不同特征样本数据的 ECDF 和对应的高斯分布 CDF 曲线，
                我们可以直观判断哪些特征更符合高斯分布假设。
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">✓ 花萼特征</div>
                  <div className="text-green-600 text-xs space-y-2">
                    <div><strong>花萼长度：</strong>ECDF 与理论 CDF 贴合较好</div>
                    <div><strong>花萼宽度：</strong>ECDF 与理论 CDF 贴合较好</div>
                    <div className="bg-white rounded p-2 mt-2">
                      这两个特征的样本数据接近正态分布，
                      用高斯分布估计概率密度是合理的。
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-700 mb-2">✗ 花瓣特征</div>
                  <div className="text-red-600 text-xs space-y-2">
                    <div><strong>花瓣长度：</strong>ECDF 与理论 CDF 偏离明显</div>
                    <div><strong>花瓣宽度：</strong>ECDF 与理论 CDF 偏离明显</div>
                    <div className="bg-white rounded p-2 mt-2">
                      这两个特征呈现多峰分布，
                      单一高斯分布无法准确描述其分布特性。
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ECDF vs 直方图 */}
          <div className="mt-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              ECDF vs 直方图：两种可视化方法
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">直方图（Histogram）</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <div className="text-xs">
                    <strong>优势：</strong>
                    <ul className="ml-4 mt-1 space-y-1">
                      <li>• 直观展示分布形状</li>
                      <li>• 容易识别峰值和模式</li>
                      <li>• 与 PDF 对应</li>
                    </ul>
                  </div>
                  <div className="text-xs">
                    <strong>劣势：</strong>
                    <ul className="ml-4 mt-1 space-y-1">
                      <li>• 依赖箱数（bin）选择</li>
                      <li>• 损失部分信息</li>
                      <li>• 不同箱数结果不同</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">ECDF</div>
                <div className="text-sm text-pink-600 space-y-2">
                  <div className="text-xs">
                    <strong>优势：</strong>
                    <ul className="ml-4 mt-1 space-y-1">
                      <li>• 保留所有样本信息</li>
                      <li>• 无需选择参数</li>
                      <li>• 与 CDF 直接对应</li>
                      <li>• 便于分布检验</li>
                    </ul>
                  </div>
                  <div className="text-xs">
                    <strong>劣势：</strong>
                    <ul className="ml-4 mt-1 space-y-1">
                      <li>• 阶梯形式不够平滑</li>
                      <li>• 不如直方图直观</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 实际应用 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">ECDF 的实际应用</h4>
                <ul className="text-green-900/80 text-sm space-y-2">
                  <li>• <strong>分布检验：</strong>Kolmogorov-Smirnov 检验（KS 检验）基于 ECDF</li>
                  <li>• <strong>QQ 图构建：</strong>逆 ECDF 提供经验分位数，用于 QQ 图</li>
                  <li>• <strong>非参数估计：</strong>无需假设分布形式，直接从数据获得</li>
                  <li>• <strong>样本比较：</strong>比较两组样本的 ECDF，判断是否来自同一分布</li>
                  <li>• <strong>置信区间：</strong>构建 ECDF 的置信带，评估估计不确定性</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-teal-700 mb-2">ECDF 定义</div>
                <div className="text-xs text-slate-600">
                  • 阶梯函数<br/>
                  • 每点跳跃 1/n<br/>
                  • 累积比例 0→1<br/>
                  • 非参数方法
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">逆 ECDF</div>
                <div className="text-xs text-slate-600">
                  • ECDF 的逆函数<br/>
                  • 经验分位数<br/>
                  • 用于 QQ 图<br/>
                  • 双射特性
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">应用价值</div>
                <div className="text-xs text-slate-600">
                  • 分布检验<br/>
                  • 拟合度评估<br/>
                  • 样本比较<br/>
                  • KS 检验基础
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

        {/* Section 9.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              9.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">QQ 图：分位-分位图</h2>
              <p className="text-slate-500">Quantile-Quantile Plot</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-indigo-600">QQ 图</strong> (quantile-quantile plot) 中的 Q 代表分位数，
              常用于<strong>检查数据是否符合某个分布</strong>的统计图形。
              QQ 图是散点图，横坐标一般为假定分布（比如标准正态分布）分位数，
              纵坐标为待检验样本的分位数。
            </p>
          </div>

          {/* QQ 图原理 */}
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 mb-10 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">⭐ QQ 图原理</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-indigo-600 space-y-3">
                <p>
                  QQ 图的构建过程：
                </p>
                <ol className="space-y-2 text-indigo-600 text-sm ml-4">
                  <li><strong>步骤 1：</strong>首先计算每个样本 y<sub>(i)</sub> 对应的 <strong>ECDF 值</strong> q<sub>(i)</sub></li>
                  <li><strong>步骤 2：</strong>然后再利用标准正态分布 <strong>PPF</strong> 将 ECDF 值转化为 x<sub>(i)</sub></li>
                  <li><strong>步骤 3：</strong>这样我们便获得一系列散点 (x<sub>(i)</sub>, y<sub>(i)</sub>)</li>
                  <li><strong>步骤 4：</strong>将这些散点绘制成散点图</li>
                </ol>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-purple-700 mb-2">判断标准</div>
              <div className="text-sm text-purple-600 space-y-2">
                <div className="bg-purple-50 rounded p-3">
                  <div className="font-medium mb-1">✓ 符合分布：</div>
                  <div className="text-xs">
                    如果样本符合假定分布，则 QQ 图呈现出一条<strong>近似于直线的对角线</strong>。
                  </div>
                </div>
                <div className="bg-purple-50 rounded p-3">
                  <div className="font-medium mb-1">✗ 不符合分布：</div>
                  <div className="text-xs">
                    如果不符合，则呈现出<strong>偏离直线的曲线形状</strong>。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <IrisQQPlotPlay />

          {/* 鸢尾花数据示例 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🌸</span>
              鸢尾花数据的 QQ 图分析
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                通过观察鸢尾花数据四个特征样本数据的 QQ 图，
                我们可以判断哪个特征的数据分布更类似（贴合）正态分布。
                这和直方图、ECDF 分析得出的结论相同。
              </p>

              <div className="bg-slate-100 rounded-lg p-4">
                <div className="font-bold text-slate-700 mb-2">💡 与 ECDF 的关系：</div>
                <div className="text-slate-600 text-xs">
                  换个角度来看，<strong>QQ 图实际上就是 ECDF 的另外一种可视化方案</strong>。
                  ECDF 直接展示累积概率，而 QQ 图通过比较分位数来检验分布拟合度。
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">✓ 花萼特征</div>
                  <div className="text-green-600 text-xs space-y-2">
                    <div><strong>花萼长度：</strong>QQ 散点接近直线</div>
                    <div><strong>花萼宽度：</strong>QQ 散点接近直线</div>
                    <div className="bg-white rounded p-2 mt-2">
                      散点沿对角线分布，线性关系明显，
                      表明数据基本符合正态分布假设。
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-700 mb-2">✗ 花瓣特征</div>
                  <div className="text-red-600 text-xs space-y-2">
                    <div><strong>花瓣长度：</strong>QQ 散点偏离直线</div>
                    <div><strong>花瓣宽度：</strong>QQ 散点偏离直线</div>
                    <div className="bg-white rounded p-2 mt-2">
                      散点呈现曲线或多段折线形态，
                      明显偏离对角线，不符合正态分布。
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 特殊分布的 QQ 图特征 */}
          <div className="mt-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              特殊分布的 QQ 图特征
            </h3>

            <div className="text-sm text-purple-600 mb-4">
              通过 QQ 图的形态，我们可以判断数据分布的特征：
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">正态分布 (Normal)</div>
                <div className="text-sm text-green-600">
                  <div className="bg-green-50 rounded p-3 mb-2">
                    <strong>形态：</strong>散点几乎在一条直线上
                  </div>
                  <div className="text-xs">
                    当样本数据分布近似服从正态分布时，
                    QQ 图中的散点会紧密地分布在 y=x 对角线附近。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">双峰分布 (Two Peaks)</div>
                <div className="text-sm text-blue-600">
                  <div className="bg-blue-50 rounded p-3 mb-2">
                    <strong>形态：</strong>多段折线或 S 形
                  </div>
                  <div className="text-xs">
                    数据存在两个或多个峰值时，
                    QQ 图会呈现出明显的分段特征或复杂曲线。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">瘦尾分布 (Light-tailed)</div>
                <div className="text-sm text-amber-600">
                  <div className="bg-amber-50 rounded p-3 mb-2">
                    <strong>形态：</strong>两端向下弯曲
                  </div>
                  <div className="text-xs">
                    极端值较少的均匀分布类型，
                    QQ 图两端点会低于对角线。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-red-700 mb-3">肥尾分布 (Heavy-tailed)</div>
                <div className="text-sm text-red-600">
                  <div className="bg-red-50 rounded p-3 mb-2">
                    <strong>形态：</strong>两端向上翘起
                  </div>
                  <div className="text-xs">
                    极端值较多时（如t分布、Cauchy分布），
                    QQ 图两端点会高于对角线。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">左偏分布 (Left Skew)</div>
                <div className="text-sm text-cyan-600">
                  <div className="bg-cyan-50 rounded p-3 mb-2">
                    <strong>形态：</strong>左下角下弯，右上角上翘
                  </div>
                  <div className="text-xs">
                    数据左侧有长尾，右侧集中，
                    QQ 图呈现特定的非对称曲线。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">右偏分布 (Right Skew)</div>
                <div className="text-sm text-pink-600">
                  <div className="bg-pink-50 rounded p-3 mb-2">
                    <strong>形态：</strong>左下角上翘，右上角下弯
                  </div>
                  <div className="text-xs">
                    数据右侧有长尾，左侧集中，
                    QQ 图形态与左偏相反。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* QQ 图的灵活性 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              QQ 图的灵活性
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                QQ 图的横坐标一般是<strong>正态分布</strong>，
                但当然也可以是<strong>其他分布</strong>。
              </p>

              <div className="bg-slate-100 rounded-lg p-4">
                <div className="font-bold text-slate-700 mb-2">示例：均匀分布 QQ 图</div>
                <div className="text-slate-600 text-xs">
                  横轴为理论均匀分布的分位数，
                  纵轴为近似均匀分布的样本数据分位数。
                  用于检验数据是否服从均匀分布。
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-indigo-50 rounded-lg p-4">
                  <div className="font-bold text-indigo-700 mb-2">常见应用场景</div>
                  <ul className="text-indigo-600 text-xs space-y-1">
                    <li>• 正态性检验（最常见）</li>
                    <li>• 指数分布检验</li>
                    <li>• 均匀分布检验</li>
                    <li>• 任意理论分布检验</li>
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">QQ 图优势</div>
                  <ul className="text-purple-600 text-xs space-y-1">
                    <li>• 直观的图形化检验</li>
                    <li>• 易于识别偏离类型</li>
                    <li>• 适用于各种分布</li>
                    <li>• 可视化分位数对应关系</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 实际应用 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">QQ 图在实际中的应用</h4>
                <ul className="text-green-900/80 text-sm space-y-2">
                  <li>• <strong>正态性检验：</strong>回归分析、假设检验前的数据检查</li>
                  <li>• <strong>模型诊断：</strong>检查残差是否满足正态性假设</li>
                  <li>• <strong>数据探索：</strong>快速了解数据分布特征（偏态、峰度等）</li>
                  <li>• <strong>异常值识别：</strong>偏离直线的极端点可能是异常值</li>
                  <li>• <strong>分布比较：</strong>比较两组数据是否来自同一分布</li>
                  <li>• <strong>变换选择：</strong>根据 QQ 图形态选择合适的数据变换方法</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">QQ 图构建</div>
                <div className="text-xs text-slate-600">
                  • 计算样本 ECDF<br/>
                  • PPF 转换分位数<br/>
                  • 绘制散点图<br/>
                  • 对比理论分布
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">判读标准</div>
                <div className="text-xs text-slate-600">
                  • 接近直线 = 符合<br/>
                  • S形 = 偏态<br/>
                  • 两端翘 = 肥尾<br/>
                  • 两端弯 = 瘦尾
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">实际应用</div>
                <div className="text-xs text-slate-600">
                  • 正态性检验<br/>
                  • 模型诊断<br/>
                  • 异常值检测<br/>
                  • 分布比较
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

        {/* Section 9.8 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              9.8
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">从距离到一元高斯分布</h2>
              <p className="text-slate-500">几何变换：平移 + 缩放</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              现在回过头来再看一元高斯分布的 PDF 解析式。
              我们可以发现满足 N(μ, σ²) 的 X 可以通过<strong className="text-orange-600">"平移 + 缩放"</strong>变成
              满足 N(0, 1) 的 Z。这种几何变换揭示了高斯分布的本质特性。
            </p>
          </div>

          {/* 线性变换公式 */}
          <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl p-6 mb-10 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4 text-center">⭐ 线性变换公式</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-orange-700 mb-3">X → Z (标准化)</div>
                <div className="text-sm text-orange-600 space-y-2">
                  <div className="font-mono bg-orange-50 rounded p-3 text-center text-base mb-2">
                    Z = (X - μ) / σ
                  </div>
                  <div className="text-xs space-y-1">
                    <div><strong>步骤 1：</strong>平移 (Translate)：X - μ</div>
                    <div><strong>步骤 2：</strong>缩放 (Scale)：除以 σ</div>
                    <div className="bg-white rounded p-2 mt-2">
                      N(μ, σ²) → N(0, 1)
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-amber-700 mb-3">Z → X (反标准化)</div>
                <div className="text-sm text-amber-600 space-y-2">
                  <div className="font-mono bg-amber-50 rounded p-3 text-center text-base mb-2">
                    X = σZ + μ
                  </div>
                  <div className="text-xs space-y-1">
                    <div><strong>步骤 1：</strong>缩放 (Scale)：σZ</div>
                    <div><strong>步骤 2：</strong>平移 (Translate)：加上 μ</div>
                    <div className="bg-white rounded p-2 mt-2">
                      N(0, 1) → N(μ, σ²)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-slate-700 mb-3">一般线性变换：Y = aX + b</div>
              <div className="text-sm text-slate-600 space-y-2">
                <div className="bg-slate-100 rounded p-3">
                  <div className="font-mono text-sm mb-2">
                    如果 X ~ N(μ, σ²)，则 Y = aX + b ~ N(aμ + b, a²σ²)
                  </div>
                  <div className="text-xs space-y-1">
                    <div>• <strong>均值变换：</strong>E(Y) = aE(X) + b = aμ + b</div>
                    <div>• <strong>方差变换：</strong>Var(Y) = a²Var(X) = a²σ²</div>
                    <div>• <strong>正态性保持：</strong>线性变换后仍为正态分布</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <GaussianTransformPlay />

          {/* 平移与缩放的效果 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              平移与缩放的几何意义
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-700 mb-3 flex items-center gap-2">
                  <span className="text-xl">→</span>
                  平移 (Translation)
                </div>
                <div className="text-sm text-blue-600 space-y-2">
                  <div className="bg-white rounded p-3 mb-2">
                    <div className="font-mono text-xs">X' = X + c</div>
                  </div>
                  <ul className="text-xs space-y-1">
                    <li>• <strong>改变位置：</strong>改变随机变量的均值位置</li>
                    <li>• <strong>保持形状：</strong>不影响分布的离散程度</li>
                    <li>• <strong>均值移动：</strong>E(X') = E(X) + c</li>
                    <li>• <strong>方差不变：</strong>Var(X') = Var(X)</li>
                  </ul>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-5">
                <div className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span className="text-xl">↔</span>
                  缩放 (Scaling)
                </div>
                <div className="text-sm text-green-600 space-y-2">
                  <div className="bg-white rounded p-3 mb-2">
                    <div className="font-mono text-xs">X' = aX</div>
                  </div>
                  <ul className="text-xs space-y-1">
                    <li>• <strong>改变形状：</strong>改变分布的离散程度</li>
                    <li>• <strong>拉伸/压缩：</strong>|a| &gt; 1 拉伸，|a| &lt; 1 压缩</li>
                    <li>• <strong>均值缩放：</strong>E(X') = a·E(X)</li>
                    <li>• <strong>方差缩放：</strong>Var(X') = a²·Var(X)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
              <div className="font-bold text-purple-700 mb-2">组合变换：Y = aX + b</div>
              <div className="text-sm text-purple-600">
                先缩放后平移（或先平移后缩放），可以将任意 N(μ₁, σ₁²) 变换为 N(μ₂, σ₂²)。
                这在数据标准化、特征工程中有广泛应用。
              </div>
            </div>
          </div>

          {/* PDF 变换公式 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              概率密度函数的变换
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-indigo-600 space-y-3">
                <p>
                  假设 X 是连续随机变量，PDF 为 f_X(x)，经过线性变换得到 Y：
                </p>
                <div className="font-mono bg-indigo-50 rounded p-3 text-center">
                  Y = aX + b
                </div>
                <p>
                  则 Y 的 PDF 为：
                </p>
                <div className="font-mono bg-indigo-50 rounded p-3 text-center">
                  f_Y(y) = (1/|a|) · f_X((y - b)/a)
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-indigo-700 mb-2">关键要点</div>
                <ul className="text-xs text-indigo-600 space-y-1">
                  <li>• 需要除以 |a| 保证面积为 1</li>
                  <li>• 相当于仿射变换</li>
                  <li>• 正态性在变换下保持</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-purple-700 mb-2">应用示例</div>
                <ul className="text-xs text-purple-600 space-y-1">
                  <li>• 数据标准化 (Z-score)</li>
                  <li>• Min-Max归一化</li>
                  <li>• 特征缩放</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 面积归一化 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">∫</span>
              PDF 的基本要求：面积为 1
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                作为概率密度函数，f_X(x) 必须满足两个基本要求：
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-100 rounded-lg p-4">
                  <div className="font-bold text-slate-700 mb-2">要求 1：非负</div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    f_X(x) ≥ 0
                  </div>
                  <div className="text-xs mt-2">
                    概率密度不能为负数
                  </div>
                </div>

                <div className="bg-slate-100 rounded-lg p-4">
                  <div className="font-bold text-slate-700 mb-2">要求 2：面积为 1</div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    ∫<sub>-∞</sub><sup>+∞</sup> f_X(x) dx = 1
                  </div>
                  <div className="text-xs mt-2">
                    整个概率空间的总概率为 1
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">高斯函数的积分</div>
                <div className="text-blue-600 text-xs space-y-2">
                  <p>
                    高斯函数 g(x) = exp(-x²/2) 的积分结果为 <strong>√(2π)</strong>：
                  </p>
                  <div className="font-mono bg-white rounded p-2 text-center">
                    ∫<sub>-∞</sub><sup>+∞</sup> exp(-x²/2) dx = √(2π)
                  </div>
                  <p className="mt-2">
                    因此，为了让 PDF 的面积为 1，需要除以 <strong>√(2π)</strong>：
                  </p>
                  <div className="font-mono bg-white rounded p-2 text-center">
                    φ(z) = (1/√(2π)) · exp(-z²/2)
                  </div>
                  <p className="mt-2">
                    这就是标准正态分布 PDF 中分母 √(2π) 的由来！
                  </p>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-bold text-amber-700 mb-2">💡 历史趣闻</div>
                <div className="text-amber-600 text-xs">
                  历史上曾有其他正态分布 PDF 的定义，但它们的方差不方便（如 1/2 或 1/(2π)）。
                  最终采用当前形式是因为<strong>标准差为 1</strong>，计算和应用都更便捷。
                </div>
              </div>
            </div>
          </div>

          {/* 距离到亲密度 */}
          <div className="mt-10 bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-6 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💝</span>
              从距离到亲密度
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-pink-600 space-y-3">
                <p>
                  Z 分数代表"<strong>距离</strong>"，而高斯函数将"距离"转换成"<strong>亲近度</strong>"：
                </p>
                <div className="font-mono bg-pink-50 rounded p-3 text-center">
                  g(x) = exp(-x²) → "距离越近，亲近度越高"
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-rose-700 mb-3">距离视角</div>
                <div className="text-sm text-rose-600 space-y-2">
                  <div className="text-xs space-y-1">
                    <div>• <strong>Z = (X - μ) / σ：</strong>标准化距离</div>
                    <div>• <strong>|Z| 大：</strong>远离均值</div>
                    <div>• <strong>|Z| 小：</strong>靠近均值</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">亲密度视角</div>
                <div className="text-sm text-pink-600 space-y-2">
                  <div className="text-xs space-y-1">
                    <div>• <strong>exp(-Z²/2)：</strong>亲密度函数</div>
                    <div>• <strong>距离近：</strong>亲近度高，概率密度大</div>
                    <div>• <strong>距离远：</strong>疏远，概率密度小</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg p-4">
              <div className="text-sm text-rose-600">
                这种将距离转化为相似度/亲密度的思想，在机器学习中有广泛应用，
                如<strong>径向基函数 (RBF)</strong>、<strong>高斯核</strong>、<strong>注意力机制</strong>等。
              </div>
            </div>
          </div>

          {/* 实际应用 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">线性变换的实际应用</h4>
                <ul className="text-green-900/80 text-sm space-y-2">
                  <li>• <strong>数据标准化：</strong>机器学习中常用 Z-score 标准化消除量纲影响</li>
                  <li>• <strong>特征缩放：</strong>将不同尺度的特征映射到相同范围</li>
                  <li>• <strong>正态化处理：</strong>通过 Box-Cox 变换等方法使数据接近正态分布</li>
                  <li>• <strong>模拟生成：</strong>从标准正态生成任意参数的正态随机数</li>
                  <li>• <strong>分类与聚类：</strong>高斯混合模型、朴素贝叶斯等算法的基础</li>
                  <li>• <strong>异常检测：</strong>基于马氏距离检测离群点</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 章节预告 */}
          <div className="mt-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">🔮 下一章预告</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="text-sm text-blue-600 space-y-3">
                <p>
                  在实际应用中，高斯分布经常用于建模和分析<strong>连续型数据</strong>，
                  如测量值、物理量和经济指标等。在机器学习和数据分析中，
                  高斯分布也被广泛应用于<strong>分类、聚类、离群点检测</strong>等问题中。
                </p>
                <p className="font-bold text-blue-700">
                  但是，仅仅掌握一元高斯分布的知识是不够的！
                </p>
                <p>
                  从下一章开始，我们将探讨：
                </p>
                <ul className="space-y-2 ml-4">
                  <li>• <strong>二元高斯分布：</strong>两个变量的联合分布</li>
                  <li>• <strong>多元高斯分布：</strong>多维数据的建模</li>
                  <li>• <strong>条件高斯分布：</strong>给定部分变量后的分布</li>
                  <li>• <strong>协方差矩阵：</strong>变量间相关性的刻画</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 9.8 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-orange-700 mb-2">线性变换</div>
                <div className="text-xs text-slate-600">
                  • 平移改变位置<br/>
                  • 缩放改变形状<br/>
                  • 正态性保持<br/>
                  • Y = aX + b
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-amber-700 mb-2">参数变换</div>
                <div className="text-xs text-slate-600">
                  • E(Y) = aμ + b<br/>
                  • Var(Y) = a²σ²<br/>
                  • 仿射变换<br/>
                  • 可逆性
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-rose-700 mb-2">几何意义</div>
                <div className="text-xs text-slate-600">
                  • 距离 → 亲密度<br/>
                  • 面积归一化<br/>
                  • √(2π) 的由来<br/>
                  • 应用广泛
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter Conclusion */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 rounded-3xl p-8 border-2 border-indigo-300">
            <h2 className="text-2xl font-bold text-indigo-900 mb-6 text-center">🎓 第9章总结</h2>
            
            <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4">本章学习内容回顾</h3>
              <div className="text-sm text-slate-600 space-y-3">
                <p>
                  本章系统介绍了<strong>一元高斯分布</strong>（正态分布）的基本概念、性质和应用。
                  从参数到分布函数，从理论到实践，从估计到检验，
                  完整地构建了理解和使用高斯分布的知识体系。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <h4 className="font-bold text-blue-700 mb-3">核心概念</h4>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• <strong>PDF 参数：</strong>μ 决定位置，σ 决定形状</li>
                  <li>• <strong>CDF/PPF：</strong>累积概率与分位数互逆</li>
                  <li>• <strong>标准化：</strong>Z = (X - μ) / σ</li>
                  <li>• <strong>68-95-99.7：</strong>经验法则快速估算</li>
                  <li>• <strong>拐点：</strong>位于 μ ± σ</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <h4 className="font-bold text-green-700 mb-3">实用方法</h4>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• <strong>参数估计：</strong>用 μ 和 σ 拟合数据</li>
                  <li>• <strong>ECDF：</strong>非参数累积分布估计</li>
                  <li>• <strong>QQ 图：</strong>图形化分布检验</li>
                  <li>• <strong>拟合评估：</strong>直方图、ECDF、QQ 图综合判断</li>
                  <li>• <strong>异常检测：</strong>基于标准差倍数</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm mb-6">
              <h4 className="font-bold text-purple-700 mb-3">鸢尾花数据案例总结</h4>
              <div className="text-sm text-slate-600">
                <p className="mb-3">
                  通过对鸢尾花数据四个特征的全面分析，我们发现：
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2">✓ 适合高斯拟合</div>
                    <div className="text-xs text-green-600">
                      <strong>花萼长度、花萼宽度：</strong>
                      直方图单峰对称，ECDF 与理论 CDF 贴合，
                      QQ 图散点接近直线，可以用高斯分布描述。
                    </div>
                  </div>
                  <div className="bg-red-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2">✗ 不适合高斯拟合</div>
                    <div className="text-xs text-red-600">
                      <strong>花瓣长度、花瓣宽度：</strong>
                      呈现多峰分布，ECDF 偏离理论 CDF，
                      QQ 图散点偏离直线，需要其他方法（如核密度估计）。
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-5 border-2 border-indigo-200">
              <h4 className="font-bold text-indigo-800 mb-3">💡 关键要点</h4>
              <ul className="text-sm text-indigo-900/80 space-y-2">
                <li>• 高斯分布是统计学中最重要的连续分布之一</li>
                <li>• 参数估计简单（仅需 μ 和 σ），但要注意适用条件</li>
                <li>• 多种可视化工具（直方图、ECDF、QQ 图）可综合判断拟合度</li>
                <li>• 68-95-99.7 法则是快速估算和异常检测的有力工具</li>
                <li>• 并非所有数据都符合正态分布，需要检验后再使用</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-3xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            📝 本章小结（持续更新）
          </h3>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-blue-700 mb-3">9.1 期望值与标准差</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    μ 决定位置，σ 决定形状
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    拐点位于 μ±σ
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-green-700 mb-3">9.2 CDF 与 PPF</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    CDF：密度积分 = 概率
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    PPF：CDF 的逆函数
                  </li>
                </ul>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-semibold text-indigo-700 mb-3">9.3 标准高斯分布</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                    N(0, 1)：μ=0, σ=1
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                    Z分数：标准化度量
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-cyan-700 mb-3">9.4 68-95-99.7法则</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                    ±σ: 68%, ±2σ: 95%, ±3σ: 99.7%
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                    异常值检测与质量控制
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-purple-700 mb-3">9.5 参数估计</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                    用μ和σ拟合PDF
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                    适用于单峰对称分布
                  </li>
                </ul>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div>
                <h4 className="font-semibold text-teal-700 mb-3">9.6 经验分布函数</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                    ECDF：阶梯函数，每点跳跃 1/n
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                    逆ECDF：经验分位数，用于QQ图
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                    与理论CDF比较，检验分布拟合度
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-indigo-700 mb-3">9.7 QQ图</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                    分位-分位图：散点图检验分布
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                    接近直线 = 符合分布
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                    不同形态识别偏态、肥尾等特征
                  </li>
                </ul>
              </div>
            </div>
            <div className="grid md:grid-cols-1 gap-4 mt-4">
              <div>
                <h4 className="font-semibold text-orange-700 mb-3">9.8 几何变换</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                    平移 + 缩放：X → Z 标准化
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                    线性变换保持正态性
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                    距离 → 亲密度，机器学习基础
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch08" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第8章 条件概率
          </Link>
          <Link href="/book5/ch10" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            第10章 二元高斯分布
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </div>
    </div>
  );
}
