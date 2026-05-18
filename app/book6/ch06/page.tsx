'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const TimeSeriesVisualizer = dynamic(() => import('@/components/book6/TimeSeriesVisualizer'), { ssr: false });
const MissingValueInterpolation = dynamic(() => import('@/components/book6/MissingValueInterpolation'), { ssr: false });
const TrendSeasonalityAnalyzer = dynamic(() => import('@/components/book6/TrendSeasonalityAnalyzer'), { ssr: false });
const TimeSeriesDecomposition = dynamic(() => import('@/components/book6/TimeSeriesDecomposition'), { ssr: false });
const PopulationAnalysis = dynamic(() => import('@/components/book6/PopulationAnalysis'), { ssr: false });
const GDPLifeExpectancyExplorer = dynamic(() => import('@/components/book6/GDPLifeExpectancyExplorer'), { ssr: false });

export default function Chapter06() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 06: 时间数据</h1>
          <p className="text-xl text-blue-100 mb-6">
            Time Series - 具有时间戳的数据序列
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">时间序列分析</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">趋势与季节性</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">缺失值处理</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">数据讲故事</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* 引言 */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border-2 border-blue-200 mb-8">
            <div className="flex items-start gap-4">
              <span className="text-4xl">⏰</span>
              <div>
                <h2 className="text-2xl font-bold text-blue-900 mb-4">时间，数据分析的第四维度</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  <strong>时间序列（Time Series）</strong>是按时间顺序排列的数据点序列。与鸢尾花数据不同，时间序列数据的先后顺序不能随意打乱——时间的箭头只向前。
                </p>
                <p className="text-slate-700 leading-relaxed">
                  从股票价格到气温变化，从销售数据到失业率，时间序列无处不在。本章将带你掌握时间序列数据的分析方法，包括趋势识别、季节性分解、缺失值处理，以及如何用数据讲述动人的故事。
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
                  <div className="font-semibold mb-1">理解时间序列特性</div>
                  <div className="text-slate-600">时间戳、顺序性、归一化与收益率计算</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-green-500 text-xl">2</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">掌握缺失值处理</div>
                  <div className="text-slate-600">向前填充、向后填充、线性插值的选择</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-orange-500 text-xl">3</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">发现趋势与季节性</div>
                  <div className="text-slate-600">同比、环比分析，箱型图聚合</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-purple-500 text-xl">4</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">时间序列分解</div>
                  <div className="text-slate-600">拆解趋势、季节、循环和随机成分</div>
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

        {/* Section 6.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              6.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">时间序列数据</h2>
              <p className="text-slate-500">股票价格、收益率与归一化</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              时间序列是某一特征在不同时间点上<strong>顺序观察</strong>得到的序列。<strong>时间戳（timestamp）</strong>可以精确到年份、月份、日期，甚至是小时、分、秒。本节以2020年度9支股票的每日收盘价数据为例，介绍时间序列数据的基本概念。
            </p>
          </div>

          <TimeSeriesVisualizer />

          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <span>💰</span>
                <span>原始价格</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>✓ 直观展示股价水平</div>
                <div>✓ 容易理解涨跌幅度</div>
                <div>✗ 不同股票难以对比</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <span>📊</span>
                <span>归一化价格</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>✓ 统一起点便于对比</div>
                <div>✓ 清晰展示相对涨跌</div>
                <div>✓ 投资组合分析必备</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
                <span>📈</span>
                <span>收益率</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>✓ 金融分析标准指标</div>
                <div>✓ 对数收益率可加性</div>
                <div>✓ 便于统计建模</div>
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

        {/* Section 6.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              6.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">处理时间序列缺失值</h2>
              <p className="text-slate-500">向前、向后、线性插值方法对比</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              时间序列数据在分析建模之前，需要注意<strong>缺失值</strong>处理。由于时间序列数据是顺序观察的，在处理缺失值时有其特殊性。除了均值、众数、中位数等一般方法，还可以采用<strong>向前填充（ffill）</strong>、<strong>向后填充（bfill）</strong>和<strong>线性插值</strong>等时间序列专用方法。
            </p>
          </div>

          <MissingValueInterpolation />

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-blue-500 text-xl">💡</span>
            <div className="text-blue-800 text-sm">
              <strong>方法选择建议：</strong>
              <div className="mt-2 space-y-1 text-xs">
                <div>• <strong>无趋势数据：</strong>向前填充或向后填充，假设值短期不变</div>
                <div>• <strong>有趋势数据：</strong>线性插值，根据前后值估计中间值</div>
                <div>• <strong>季节性数据：</strong>先进行季节调整，再插值填充</div>
                <div>• <strong>重要数据：</strong>可采用更复杂的方法（样条插值、ARIMA预测）</div>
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

        {/* Section 6.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              6.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">从时间数据中发现趋势</h2>
              <p className="text-slate-500">失业率数据的多维度分析</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节利用美国失业率数据介绍如何从时间数据中发现趋势。数据从1950年开始到2021年，每月一个数据点。通过<strong>同比（Year-over-Year）</strong>、<strong>环比（Month-over-Month）</strong>以及<strong>箱型图聚合</strong>，我们可以从不同角度观察失业率的变化规律。
            </p>
          </div>

          <TrendSeasonalityAnalyzer />

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-300">
              <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                <span>📅</span>
                <span>同比与环比</span>
              </h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex gap-2">
                  <span className="text-blue-500">•</span>
                  <span><strong>同比：</strong>与历史同期比较，消除季节性影响</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-500">•</span>
                  <span><strong>环比：</strong>与上一时期比较，发现短期变化</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-500">•</span>
                  <span><strong>应用：</strong>经济指标分析、零售销售分析</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300">
              <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
                <span>📦</span>
                <span>箱型图聚合</span>
              </h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span><strong>年度聚合：</strong>观察长期趋势和波动</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span><strong>月份聚合：</strong>发现季节性模式</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span><strong>离群值：</strong>识别异常时期（如2008、2020）</span>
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

        {/* Section 6.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              6.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">时间序列分解</h2>
              <p className="text-slate-500">拆解趋势、季节、循环和随机成分</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              时间序列通常包含多个成分：<strong>趋势项T(t)</strong>表征长期变化方向，<strong>季节项S(t)</strong>表征固定周期的重复模式，<strong>循环项C(t)</strong>表征长周期波动，<strong>随机项I(t)</strong>表征不规则成分。根据成分的组合方式，可以分为<strong>加法模型</strong>和<strong>乘法模型</strong>。
            </p>
          </div>

          <TimeSeriesDecomposition />

          <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 mt-6">
            <h3 className="font-bold text-slate-800 mb-4">🔍 季节调整的重要性</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-orange-50 rounded-xl p-4">
                <h4 className="font-semibold text-orange-800 mb-3">为什么要季节调整？</h4>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• 消除季节性干扰，更清晰地观察趋势</li>
                  <li>• 便于比较不同时期的数据</li>
                  <li>• 提高预测模型的准确性</li>
                  <li>• 发现真实的经济或业务变化</li>
                </ul>
              </div>
              <div className="bg-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-3">实现工具</h4>
                <div className="text-sm text-slate-600 space-y-2">
                  <div>• <strong>Python：</strong>statsmodels.tsa.seasonal_decompose()</div>
                  <div>• <strong>R：</strong>decompose(), stl()</div>
                  <div>• <strong>进阶：</strong>X11, X13-ARIMA-SEATS</div>
                  <div>• 参考《统计至简》第17章了解更多</div>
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

        {/* Section 6.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              6.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">时间数据讲故事</h2>
              <p className="text-slate-500">用Gapminder数据探索世界发展</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节采用Plotly提供的世界国家地区<strong>人口、预期寿命、人均GDP数据</strong>，展示如何用数据讲述动人的故事。通过交互式可视化，我们可以观察不同国家在经济发展与健康水平上的演变轨迹，发现发展模式的多样性。
            </p>
          </div>

          <div className="mb-8">
            <h4 className="text-lg font-bold text-slate-800 mb-4">5.1 全球人口分析</h4>
            <PopulationAnalysis />
          </div>

          <div className="mb-8">
            <h4 className="text-lg font-bold text-slate-800 mb-4">5.2 经济发展与健康水平关系</h4>
            <GDPLifeExpectancyExplorer />
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-200 mt-6">
            <h3 className="font-bold text-cyan-800 mb-4">📖 Gapminder与Hans Rosling</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-blue-700 mb-3 text-sm">数据讲故事的艺术</h4>
                <div className="text-xs text-slate-600 space-y-2">
                  <div>• Hans Rosling教授通过动态气泡图讲述全球发展故事</div>
                  <div>• 将复杂的多维数据转化为直观的可视化</div>
                  <div>• 打破人们对世界发展的刻板印象</div>
                  <div>• TED演讲"你对世界的认知可能是错的"</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <h4 className="font-semibold text-green-700 mb-3 text-sm">可视化设计要点</h4>
                <div className="text-xs text-slate-600 space-y-2">
                  <div>• <strong>多维度：</strong>X轴、Y轴、大小、颜色、动画</div>
                  <div>• <strong>交互性：</strong>让观众主动探索数据</div>
                  <div>• <strong>叙事性：</strong>引导观众发现关键洞察</div>
                  <div>• <strong>工具：</strong>Plotly, D3.js, Observable</div>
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
                  <span>📚</span>
                  理论知识
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span>时间序列的顺序性：数据点不能随意打乱</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span>三种收益率：PnL、简单收益率、对数收益率</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span>四大成分：趋势T、季节S、循环C、随机I</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span>加法vs乘法：根据季节性波动特征选择</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span>🛠️</span>
                  实践技能
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span>归一化处理：消除量纲差异，便于对比</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span>缺失值插值：ffill、bfill、线性插值</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span>趋势发现：同比、环比、箱型图聚合</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span>序列分解：seasonal_decompose()函数</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">🚀 进阶学习路径</div>
              <div className="text-sm text-blue-700 space-y-1">
                <div>• <strong>统计建模：</strong>ARIMA、指数平滑、状态空间模型</div>
                <div>• <strong>机器学习：</strong>RNN、LSTM、Transformer用于时间序列预测</div>
                <div>• <strong>频域分析：</strong>傅里叶变换、功率谱密度</div>
                <div>• <strong>因果推断：</strong>Granger因果检验、向量自回归VAR</div>
                <div>• <strong>参考书籍：</strong>《统计至简》第17章（KDE）、第23章（马氏距离）</div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-8 border-t border-slate-200">
          <Link 
            href="/book6/ch05"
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
            href="/book6/ch07"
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
