'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const RollingWindowSimulator = dynamic(() => import('@/components/book6/RollingWindowSimulator'), { ssr: false });
const EWMAWeightVisualizer = dynamic(() => import('@/components/book6/EWMAWeightVisualizer'), { ssr: false });
const VolatilityBandExplorer = dynamic(() => import('@/components/book6/VolatilityBandExplorer'), { ssr: false });
const RollingCorrelationExplorer = dynamic(() => import('@/components/book6/RollingCorrelationExplorer'), { ssr: false });
const RollingRegressionExplorer = dynamic(() => import('@/components/book6/RollingRegressionExplorer'), { ssr: false });

export default function Chapter07() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 07: 移动窗口</h1>
          <p className="text-xl text-blue-100 mb-6">
            Rolling Window - 捕捉和分析统计量随时间变化的趋势和模式
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">移动平均</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">EWMA</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">波动率</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">异常检测</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* 引言 */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border-2 border-blue-200 mb-8">
            <div className="flex items-start gap-4">
              <span className="text-4xl">🔍</span>
              <div>
                <h2 className="text-2xl font-bold text-blue-900 mb-4">移动窗口：时间序列分析的核心工具</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  移动窗口（Rolling Window）就像一个在时间序列上滑动的<strong>放大镜</strong>，每次只观察一段局部数据，并计算统计量。通过窗口的不断移动，我们得到统计量随时间变化的新序列，从而捕捉数据的<strong>动态特征</strong>。
                </p>
                <p className="text-slate-700 leading-relaxed">
                  本章将介绍<strong>简单移动平均（MA）、指数加权移动平均（EWMA）、移动波动率、移动相关性</strong>等核心概念，并深入理解EWMA如何解决MA"尾大不掉的陈旧数据"问题。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span>🎯</span>
              <span>本章学习目标</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <span className="text-blue-500 text-xl">1</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">理解移动窗口机制</div>
                  <div className="text-slate-600">直观看到窗口如何滑动、统计量如何计算</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-500 text-xl">2</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">掌握窗口长度影响</div>
                  <div className="text-slate-600">理解平滑度与响应速度的权衡</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-green-500 text-xl">3</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">对比MA与EWMA</div>
                  <div className="text-slate-600">理解EWMA的指数衰减权重优势</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-red-500 text-xl">4</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">应用波动率带</div>
                  <div className="text-slate-600">用±2σ带进行异常值检测</div>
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

        {/* Section 7.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              7.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">移动窗口模拟器</h2>
              <p className="text-slate-500">看见窗口如何滑动</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              移动窗口的<strong>回望窗口长度（Lookback Window Length）</strong>决定了每次计算时使用多少个历史数据点。窗口越长，得到的统计量越平滑，但对数据变化的反应越慢。这就是<strong>平滑度与响应速度的权衡</strong>。
            </p>
          </div>

          <RollingWindowSimulator />

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <span>📊</span>
                <span>统计量类型</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• <strong>均值：</strong>最常用，平滑趋势</div>
                <div>• <strong>标准差：</strong>衡量波动率</div>
                <div>• <strong>最大值/最小值：</strong>监控极值变化</div>
                <div>• <strong>百分位：</strong>分布位置跟踪</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-2 flex items-center gap-2">
                <span>⚖️</span>
                <span>窗口长度选择</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• <strong>5天：</strong>一周（响应快）</div>
                <div>• <strong>20天：</strong>一个月</div>
                <div>• <strong>60天：</strong>一个季度</div>
                <div>• <strong>250天：</strong>一年（平滑）</div>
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

        {/* Section 7.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              7.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">EWMA：指数加权移动平均</h2>
              <p className="text-slate-500">解决"尾大不掉的陈旧数据"问题</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              简单移动平均（MA）给窗口内所有数据<strong>相同权重</strong>，导致陈旧数据"尾大不掉"。<strong>指数加权移动平均（EWMA）</strong>对越近期的数据给予更高权重，越陈旧的数据权重<strong>指数衰减</strong>，从而更快跟踪数据变化。
            </p>
          </div>

          <EWMAWeightVisualizer />

          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-green-500 text-xl">💡</span>
            <div className="text-green-800 text-sm">
              <strong>EWMA的优势：</strong>
              <div className="mt-2 space-y-1 text-xs">
                <div>• <strong>权重合理：</strong>新数据权重高，旧数据自然淡出</div>
                <div>• <strong>响应快：</strong>即使回望窗口长，也能快速跟踪变化</div>
                <div>• <strong>无边界效应：</strong>权重连续变化，不会突然进出</div>
                <div>• <strong>参数灵活：</strong>通过λ（衰减因子）调节响应速度</div>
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

        {/* Section 7.2, 7.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-red-100 text-red-700 rounded-xl font-bold text-lg">
              7.2/7.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">移动波动率与±2σ带</h2>
              <p className="text-slate-500">异常值检测与风险监控</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>移动波动率（标准差）</strong>衡量时间序列的波动程度。<strong>±2σ波动率带</strong>是常用的异常检测方法：如果数据服从正态分布，约95.4%的数据应落在±2σ内，超出的点可能是<strong>异常值</strong>。在金融领域，波动率带用于VaR（Value at Risk）风险度量和GARCH模型。
            </p>
          </div>

          <VolatilityBandExplorer />

          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-4 border-2 border-red-300">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <span>📉</span>
                <span className="text-sm">MA波动率</span>
              </h4>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 简单标准差计算</div>
                <div>• 窗口长→平滑</div>
                <div>• 响应较慢</div>
                <div>• 适合稳定市场</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
              <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                <span>📈</span>
                <span className="text-sm">EWMA波动率</span>
              </h4>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• σₙ² = λσₙ₋₁² + (1-λ)rₙ₋₁²</div>
                <div>• 快速响应</div>
                <div>• 捕捉波动变化</div>
                <div>• GARCH模型基础</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-300">
              <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
                <span>⚠️</span>
                <span className="text-sm">应用场景</span>
              </h4>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 异常值检测</div>
                <div>• 风险管理（VaR）</div>
                <div>• 布林带交易信号</div>
                <div>• 质量控制</div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">7.3</span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">移动相关性</h2>
              <p className="text-slate-500">追踪变量间动态关系</p>
            </div>
          </div>
          <RollingCorrelationExplorer />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">7.4</span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">移动回归系数</h2>
              <p className="text-slate-500">动态Beta与自适应模型</p>
            </div>
          </div>
          <RollingRegressionExplorer />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 章节总结 */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border-2 border-blue-300">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🎯</span>
              本章核心要点
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-blue-700 mb-3 flex items-center gap-2">
                  <span>🔍</span>
                  移动窗口机制
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>窗口滑动：</strong>从左向右逐步移动</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>局部计算：</strong>每个位置计算窗口内统计量</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>输出序列：</strong>统计量连成新时间序列</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>窗口长度：</strong>影响平滑度与响应速度</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span>📊</span>
                  MA vs EWMA
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>MA：</strong>等权重，简单但尾大不掉</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>EWMA：</strong>指数衰减权重，响应快</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>半衰期：</strong>权重衰减一半的时间</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>应用：</strong>GARCH模型、风险管理</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">🎓 核心公式总结</div>
              <div className="text-sm text-blue-700 space-y-2 mb-4">
                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold mb-1">EWMA迭代公式（波动率）：</div>
                  <div className="font-mono text-xs">σₙ² = λ · σₙ₋₁² + (1-λ) · rₙ₋₁²</div>
                  <div className="text-xs mt-1">
                    可看作"贝叶斯推断"：σₙ₋₁²为先验（权重λ），rₙ₋₁²为新数据（权重1-λ）
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold mb-1">半衰期（Half Life）：</div>
                  <div className="font-mono text-xs">HL = ln(0.5) / ln(λ) = -ln(2) / ln(λ)</div>
                  <div className="text-xs mt-1">
                    权重衰减一半所需时间，λ=0.94时HL≈11天
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold mb-1">λ与α的关系：</div>
                  <div className="font-mono text-xs">α = 1 - λ</div>
                  <div className="text-xs mt-1">
                    α为平滑系数（smoothing factor），pandas使用alpha参数
                  </div>
                </div>
              </div>

              <div className="font-bold text-blue-800 mb-2">🚀 进阶学习建议</div>
              <div className="text-sm text-blue-700 space-y-1">
                <div>• <strong>GARCH模型：</strong>条件异方差模型，波动率预测（GARCH(1,1)与EWMA关系）</div>
                <div>• <strong>DCC-GARCH：</strong>动态条件相关模型，时变协方差矩阵</div>
                <div>• <strong>技术分析：</strong>布林带（Bollinger Bands）、MACD、KDJ等指标</div>
                <div>• <strong>风险管理：</strong>RiskMetrics方法（J.P.Morgan开发，基于EWMA）</div>
                <div>• <strong>参考书籍：</strong>《编程不难》Pandas时间序列、《统计至简》第18章</div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-8 border-t border-slate-200">
          <Link 
            href="/book6/ch06"
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
          >
            <span>←</span>
            <span>上一章</span>
          </Link>
          <Link 
            href="/book6"
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            返回目录
          </Link>
          <Link 
            href="/book6/ch08"
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
          >
            <span>下一章</span>
            <span>→</span>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 mt-20 py-8">
        <div className="max-w-4xl mx-auto px-6 text-center text-slate-600 text-sm">
          <p>Book 6《数据有道》 | 鸢尾花书：从加减乘除到机器学习</p>
          <p className="mt-2">
            <a href="https://github.com/Visualize-ML" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              GitHub: Visualize-ML
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
