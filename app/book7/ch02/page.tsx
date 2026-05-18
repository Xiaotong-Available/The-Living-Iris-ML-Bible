'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const ANOVADecompositionDemo = dynamic(() => import('@/components/book7/ANOVADecompositionDemo'), { ssr: false });
const RegressionDiagnosticsDashboard = dynamic(() => import('@/components/book7/RegressionDiagnosticsDashboard'), { ssr: false });
const DataScatterVisualization = dynamic(() => import('@/components/book7/DataScatterVisualization'), { ssr: false });
const SSTVisualizationDetailed = dynamic(() => import('@/components/book7/SSTVisualizationDetailed'), { ssr: false });
const SSRVisualizationDetailed = dynamic(() => import('@/components/book7/SSRVisualizationDetailed'), { ssr: false });
const SSEVisualizationDetailed = dynamic(() => import('@/components/book7/SSEVisualizationDetailed'), { ssr: false });
const PythagoreanTheoremVisualization = dynamic(() => import('@/components/book7/PythagoreanTheoremVisualization'), { ssr: false });
const RSquaredVisualization = dynamic(() => import('@/components/book7/RSquaredVisualization'), { ssr: false });

export default function Chapter02() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 2: 回归分析</h1>
          <p className="text-xl text-purple-100 mb-2">
            Regression Analysis · 线性回归结果不能拿来就用
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-purple-100 mt-4">
            <span>📊 ANOVA</span>
            <span>•</span>
            <span>🎯 R²</span>
            <span>•</span>
            <span>🔍 假设检验</span>
            <span>•</span>
            <span>🔬 残差诊断</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch01" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="/book7/ch03" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-12 border border-purple-200">
          <h2 className="text-2xl font-bold text-purple-900 mb-4">💡 本章学习目标</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              线性回归不仅仅是拟合一条直线，更重要的是<strong>诊断和验证</strong>这条直线是否可靠。
              本章系统讲解回归分析的完整流程：从ANOVA到假设检验，从拟合优度到残差诊断。
            </p>
            <div className="bg-white rounded-lg p-5 border border-purple-100">
              <div className="font-semibold text-purple-700 mb-2">⚠️ 核心警告</div>
              <div className="text-sm text-slate-700">
                <strong>线性回归结果不能拿来就用！</strong>必须通过严格的统计检验和诊断，
                验证模型假设是否成立、参数是否显著、残差是否正态。
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.1 线性回归基础 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              2.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">线性回归：一个表格、一条直线</h2>
              <p className="text-slate-500">OLS回归结果表格解读</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              statsmodels的OLS回归会输出一个详细的结果表格，包含几十个统计量。
              本章的目标就是理解这个表格中<strong>每一个数值的含义</strong>。
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 mb-6">
            <h3 className="font-bold text-slate-800 mb-4">示例：股票收益率回归</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-slate-600 mb-2">因变量 (y)</div>
                <div className="bg-white rounded-lg p-3 border border-slate-200">
                  <div className="font-semibold text-slate-800">AAPL日收益率</div>
                  <div className="text-xs text-slate-500">苹果公司股票</div>
                </div>
              </div>
              <div>
                <div className="text-sm text-slate-600 mb-2">自变量 (x)</div>
                <div className="bg-white rounded-lg p-3 border border-slate-200">
                  <div className="font-semibold text-slate-800">S&P 500日收益率</div>
                  <div className="text-xs text-slate-500">标准普尔500指数</div>
                </div>
              </div>
            </div>
          </div>

          <DataScatterVisualization />

          <div className="mt-6 bg-purple-50 rounded-xl p-5 border-l-4 border-purple-500">
            <div className="font-bold text-purple-900 mb-2">🔑 核心概念：协方差与相关性</div>
            <div className="text-sm text-purple-800 space-y-2">
              <div>• <strong>协方差矩阵</strong>：描述变量间的共同变化趋势（未标准化）</div>
              <div>• <strong>相关系数矩阵</strong>：标准化的协方差，取值 [-1, 1]</div>
              <div>• <strong>角度矩阵</strong>：将相关性解释为向量夹角（几何视角）</div>
              <div>• 夹角越小 → 相关性越强 → 线性关系越明显</div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.2-2.6 ANOVA和三平方和 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              2.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">方差分析 ANOVA</h2>
              <p className="text-slate-500">SST = SSR + SSE 的分解过程</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              <strong>ANOVA</strong> (Analysis of Variance) 的核心是将因变量的<strong>总变异</strong>分解为
              <strong>回归解释的部分</strong>和<strong>残差部分</strong>。
            </p>
          </div>

          {/* ANOVA表格详解 */}
          <div className="bg-white rounded-xl p-6 border-2 border-blue-200 mb-8">
            <h4 className="font-bold text-blue-900 mb-4 text-lg">📊 ANOVA表格结构</h4>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-blue-100">
                    <th className="border border-blue-300 p-3 text-left text-blue-900">平方和</th>
                    <th className="border border-blue-300 p-3 text-left text-blue-900">定义</th>
                    <th className="border border-blue-300 p-3 text-center text-blue-900">图像</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-red-50">
                    <td className="border border-blue-200 p-3">
                      <div className="font-bold text-red-900">总离差平方和</div>
                      <div className="text-xs text-red-700">(Sum of Squares for Total, SST)</div>
                    </td>
                    <td className="border border-blue-200 p-3">
                      <div className="font-mono text-red-900 mb-2">SST = Σ(y⁽ⁱ⁾ - ȳ)²</div>
                      <div className="text-xs text-red-700">因变量y所有样本点与期望值ȳ的差异</div>
                    </td>
                    <td className="border border-blue-200 p-3 text-center">
                      <div className="inline-block bg-red-100 rounded px-3 py-2 border border-red-300">
                        <div className="text-xs text-red-600">y⁽ⁱ⁾ - ȳ</div>
                        <div className="text-red-900 font-bold">↕</div>
                        <div className="text-xs text-red-600">总变异</div>
                      </div>
                    </td>
                  </tr>
                  
                  <tr className="bg-green-50">
                    <td className="border border-blue-200 p-3">
                      <div className="font-bold text-green-900">回归平方和</div>
                      <div className="text-xs text-green-700">(Sum of Squares for Regression, SSR)</div>
                    </td>
                    <td className="border border-blue-200 p-3">
                      <div className="font-mono text-green-900 mb-2">SSR = Σ(ŷ⁽ⁱ⁾ - ȳ)²</div>
                      <div className="text-xs text-green-700">预测值ŷ与期望值ȳ的差异（模型解释部分）</div>
                    </td>
                    <td className="border border-blue-200 p-3 text-center">
                      <div className="inline-block bg-green-100 rounded px-3 py-2 border border-green-300">
                        <div className="text-xs text-green-600">ŷ⁽ⁱ⁾ - ȳ</div>
                        <div className="text-green-900 font-bold">↕</div>
                        <div className="text-xs text-green-600">已解释</div>
                      </div>
                    </td>
                  </tr>
                  
                  <tr className="bg-purple-50">
                    <td className="border border-blue-200 p-3">
                      <div className="font-bold text-purple-900">残差平方和</div>
                      <div className="text-xs text-purple-700">(Sum of Squares for Error, SSE)</div>
                    </td>
                    <td className="border border-blue-200 p-3">
                      <div className="font-mono text-purple-900 mb-2">SSE = Σ(y⁽ⁱ⁾ - ŷ⁽ⁱ⁾)²</div>
                      <div className="text-xs text-purple-700">实际值y与预测值ŷ的差异（未解释部分）</div>
                    </td>
                    <td className="border border-blue-200 p-3 text-center">
                      <div className="inline-block bg-purple-100 rounded px-3 py-2 border border-purple-300">
                        <div className="text-xs text-purple-600">y⁽ⁱ⁾ - ŷ⁽ⁱ⁾</div>
                        <div className="text-purple-900 font-bold">↕</div>
                        <div className="text-xs text-purple-600">残差</div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="font-bold text-blue-900 mb-2">核心关系式</div>
              <div className="font-mono text-xl text-center text-blue-900 py-2">
                SST = SSR + SSE
              </div>
              <div className="text-sm text-blue-700 text-center">
                总变异 = 模型解释的变异 + 残差变异
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-5 border-2 border-red-200">
              <div className="text-2xl mb-2">📏</div>
              <div className="font-bold text-red-900 mb-2">SST</div>
              <div className="text-sm text-red-700 mb-3">总离差平方和</div>
              <div className="font-mono text-xs text-red-600">Σ(yᵢ - ȳ)²</div>
              <div className="text-xs text-red-600 mt-2">因变量总变异</div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200">
              <div className="text-2xl mb-2">✅</div>
              <div className="font-bold text-green-900 mb-2">SSR</div>
              <div className="text-sm text-green-700 mb-3">回归平方和</div>
              <div className="font-mono text-xs text-green-600">Σ(ŷᵢ - ȳ)²</div>
              <div className="text-xs text-green-600 mt-2">模型解释部分</div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-5 border-2 border-purple-200">
              <div className="text-2xl mb-2">❌</div>
              <div className="font-bold text-purple-900 mb-2">SSE</div>
              <div className="text-sm text-purple-700 mb-3">残差平方和</div>
              <div className="font-mono text-xs text-purple-600">Σ(yᵢ - ŷᵢ)²</div>
              <div className="text-xs text-purple-600 mt-2">模型无法解释</div>
            </div>
          </div>

          <SSTVisualizationDetailed />

          <div className="mt-8">
            <SSRVisualizationDetailed />
          </div>

          <div className="mt-8">
            <SSEVisualizationDetailed />
          </div>

          <div className="mt-8">
            <ANOVADecompositionDemo />
          </div>

          <div className="mt-8">
            <PythagoreanTheoremVisualization />
          </div>

          <div className="mt-8 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border border-cyan-200">
            <h3 className="font-bold text-cyan-900 mb-3">🎯 几何视角：勾股定理</h3>
            <div className="text-slate-700 space-y-2">
              <div className="font-mono bg-white rounded p-3 border border-cyan-100">
                SST² = SSR² + SSE²
              </div>
              <div className="text-sm">
                三个平方和构成一个<strong>直角三角形</strong>：
              </div>
              <ul className="text-sm space-y-1 ml-4">
                <li>• 斜边：向量 (y - ȳ·1)，长度 = √SST</li>
                <li>• 直角边1：向量 (ŷ - ȳ·1)，长度 = √SSR</li>
                <li>• 直角边2：向量 (y - ŷ)，长度 = √SSE</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.7 拟合优度 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              2.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">拟合优度：评价拟合程度</h2>
              <p className="text-slate-500">决定系数R² · 修正R² · 过拟合</p>
            </div>
          </div>

          <RSquaredVisualization />

          <div className="mt-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
            <h4 className="font-bold text-green-900 mb-4 text-lg">修正决定系数 (24)</h4>
            
            <div className="prose prose-slate max-w-none mb-4">
              <p className="text-green-800">
                但是，仅仅使用 R² 是不够的。对于多元线性模型，不断增加解释变量个数 D 时，R² 将不断增大。
                我们可以利用<strong>修正决定系数</strong> (adjusted R squared)。简单来说，修正决定系数考虑到自变量的数目对决定系数的影响，
                避免了当自变量数量增加时决定系数的人为提高。
              </p>
            </div>

            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4 border border-green-200">
                <div className="font-mono text-center text-green-900 space-y-2">
                  <div>R²<sub>adj</sub> = 1 - MSE/MST</div>
                  <div>= 1 - [SSE/(n-k)] / [SST/(n-1)]</div>
                  <div>= 1 - [(n-1)/(n-k)] · (SSE/SST)</div>
                  <div>= 1 - [(n-1)/(n-k)] · (1-R²)</div>
                  <div>= 1 - [(n-1)/(n-D-1)] · (SSE/SST)</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-100 rounded-lg p-4 border border-green-300">
                  <div className="font-semibold text-green-900 mb-2">作用</div>
                  <div className="text-sm text-green-800 space-y-1">
                    <div>• 修正决定系数的作用在于：当模型中自变量的数目增加时，它能够抵消掉过拟合 (overfitting)</div>
                    <div>• 并导致了决定系数因为自变量个数增加而提高的问题</div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 border border-green-200">
                  <div className="font-semibold text-green-900 mb-2">过拟合警告</div>
                  <div className="text-sm text-green-800 space-y-1">
                    <div>• 过拟合是指一个模型在训练数据上表现良好，但在测试数据上表现较差的现象</div>
                    <div>• 在过拟合的情况下，模型过度学习了训练数据的特征和噪声，导致其在测试数据上的预测能力下降</div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-500">
                <div className="text-sm text-amber-900">
                  <strong>避免过拟合的方法：</strong>增加训练数据量、降低模型复杂度、采用正则化 (regularization) 技术等。
                  本书第5章将讲解正则化回归。
                </div>
              </div>

              <div className="bg-blue-100 rounded-lg p-4 border-2 border-blue-300">
                <div className="font-semibold text-blue-900 mb-2">代码6：计算决定系数和修正决定系数</div>
                <div className="font-mono text-sm text-blue-800 bg-white p-3 rounded space-y-1">
                  <div># 计算决定系数</div>
                  <div>R2 = SSR/SST</div>
                  <div></div>
                  <div># 计算修正决定系数</div>
                  <div>R2_adj = 1 - MSE/MST</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 假设检验概览 */}
        <div className="mb-12 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border-2 border-amber-200">
          <div className="flex items-center gap-3 mb-6">
            <span className="flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-700 rounded-xl font-bold text-2xl">
              2.8
            </span>
            <div>
              <h2 className="text-3xl font-bold text-amber-900">假设检验：F检验与t检验</h2>
              <p className="text-amber-700">验证模型和参数的显著性</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* F检验卡片 */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-300">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🎯</span>
                <h3 className="text-xl font-bold text-orange-900">F检验</h3>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-orange-200">
                  <div className="font-semibold text-orange-900 mb-1">检验目标</div>
                  <div className="text-orange-800">模型整体是否显著</div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-orange-200">
                  <div className="font-semibold text-orange-900 mb-1">原假设 H₀</div>
                  <div className="text-orange-800">所有系数 = 0</div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-orange-200">
                  <div className="font-semibold text-orange-900 mb-1">统计量</div>
                  <div className="font-mono text-orange-800">F = MSR / MSE</div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-orange-200">
                  <div className="font-semibold text-orange-900 mb-1">判断</div>
                  <div className="text-orange-800">F {'>'} F<sub>α</sub> 或 p {'<'} α → 拒绝H₀</div>
                </div>
              </div>
            </div>

            {/* t检验卡片 */}
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 border-2 border-rose-300">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">📌</span>
                <h3 className="text-xl font-bold text-rose-900">t检验</h3>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-rose-200">
                  <div className="font-semibold text-rose-900 mb-1">检验目标</div>
                  <div className="text-rose-800">某个系数是否显著</div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-rose-200">
                  <div className="font-semibold text-rose-900 mb-1">原假设 H₀</div>
                  <div className="text-rose-800">b<sub>j</sub> = 0（某个系数为0）</div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-rose-200">
                  <div className="font-semibold text-rose-900 mb-1">统计量</div>
                  <div className="font-mono text-rose-800">t = b̂<sub>j</sub> / SE(b̂<sub>j</sub>)</div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-rose-200">
                  <div className="font-semibold text-rose-900 mb-1">判断</div>
                  <div className="text-rose-800">|t| {'>'} t<sub>α/2</sub> 或 p {'<'} α → 拒绝H₀</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2.8 F检验详细内容 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              2.8
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">F检验：模型参数不全为0</h2>
              <p className="text-slate-500">检验线性回归模型参数是否显著</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              在线性回归中，F检验用于检验线性回归模型参数是否显著。它通过比较回归平方和和残差平方和的大小来判断模型是否具有显著的解释能力。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-200">
              <h3 className="font-bold text-orange-900 mb-4">统计量 (25)</h3>
              <div className="bg-white rounded-lg p-4 border border-orange-200 mb-4">
                <div className="font-mono text-center text-orange-900 space-y-2 text-sm">
                  <div>F = MSR / MSE</div>
                  <div>= (SSR/(k-1)) / (SSE/(n-k))</div>
                  <div>= [SSR·(n-k)] / [SSE·(k-1)]</div>
                  <div></div>
                  <div>= (SSR/D) / [SSE/(n-D-1)]</div>
                  <div>= [SSR·(n-D-1)] / [SSE·(D)]</div>
                  <div>= F(k-1, n-k)</div>
                </div>
              </div>
              
              <div className="bg-blue-100 rounded-lg p-4 border-2 border-blue-300">
                <div className="font-semibold text-blue-900 mb-2">代码7：F检验的统计量</div>
                <div className="font-mono text-xs text-blue-800 bg-white p-3 rounded space-y-1">
                  <div># 计算F检验的统计量</div>
                  <div>F_test = MSR/MSE</div>
                  <div>print(F_test)</div>
                  <div></div>
                  <div># 验证F检验的统计量</div>
                  <div>N = results.nobs</div>
                  <div>k = results.df_model+1</div>
                  <div>dfm, dfe = k-1, N - k</div>
                  <div>F = results.mse_model / results.mse_resid</div>
                  <div>print(F)</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-6 border-2 border-red-200">
              <h3 className="font-bold text-red-900 mb-4">假设检验 (26)</h3>
              
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-red-200">
                  <div className="font-semibold text-red-900 mb-1">原假设 H₀</div>
                  <div className="font-mono text-red-800">b₁ = b₂ = ··· = bₑ = 0</div>
                  <div className="text-xs text-red-700 mt-1">所有回归系数都等于零</div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-red-200">
                  <div className="font-semibold text-red-900 mb-1">备择假设 H₁</div>
                  <div className="font-mono text-red-800">bⱼ ≠ 0 for at least one j</div>
                  <div className="text-xs text-red-700 mt-1">至少有一个系数不为零</div>
                </div>

                <div className="bg-red-100 rounded-lg p-3 border border-red-300">
                  <div className="font-semibold text-red-900 mb-2">具体来说</div>
                  <div className="text-red-800 space-y-1">
                    <div>F检验的原假设是模型的所有回归系数都等于零，即自变量对因变量没有显著的影响。</div>
                    <div>如果F检验的p值小于设定的显著性水平，就可以拒绝零假设，认为模型是显著的，即自变量对因变量有显著的影响。</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-200">
              <h3 className="font-bold text-cyan-900 mb-4">临界值 (27)</h3>
              
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-cyan-200">
                  <div className="text-cyan-800 mb-2">
                    (25)得到的F值和临界值F<sub>α</sub>进行比较。临界值F<sub>α</sub>可根据两个自由度(k-1和n-k)以及显著性水平α查表获得。
                  </div>
                  <div className="bg-cyan-50 rounded p-3 font-mono text-center text-cyan-900">
                    F {'>'} F<sub>α</sub>(k-1, n-k)
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-cyan-200">
                  <div className="text-cyan-800">
                    在该置信水平上拒绝零假设 H₀，不认为自变量系数同时具有非显著性，即所有系数不大可能同时为零。
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-cyan-200">
                  <div className="text-cyan-800">
                    否则，接受H₀，自变量系数同时具有非显著性，即所有系数很可能同时为零。
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 border-2 border-violet-200">
              <h3 className="font-bold text-violet-900 mb-4">举个例子 (28)</h3>
              
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-violet-200">
                  <div className="text-violet-800 space-y-2">
                    <div>给定条件 α = 0.01，F<sub>1-α</sub>(1,250) = 6.7373。</div>
                    <div>图6结果告诉我们，F = 549.7 {'>'} 6.7373，表明可以显著地拒绝H₀。</div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-violet-200">
                  <div className="text-violet-800">
                    也可以用图6中p值：
                  </div>
                  <div className="bg-violet-50 rounded p-3 font-mono text-center text-violet-900 mt-2">
                    p-value = P(F {'<'} F<sub>α</sub>(k-1, n-k))
                  </div>
                  <div className="text-violet-800 mt-2">
                    如果p值小于α，则可以拒绝零假设 H₀。
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.9 t检验 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-red-100 text-red-700 rounded-xl font-bold text-lg">
              2.9
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">t检验：某个回归系数是否为0</h2>
              <p className="text-slate-500">检验线性回归模型中某个特定自变量的系数是否显著</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              在线性回归中，t检验主要用于检验线性回归模型中某个特定自变量的系数是否显著。具体地，t检验的假设设为特定回归系数等于零，
              即自变量对因变量没有显著的影响。如果t检验的p值小于设定的显著性水平，就可以拒绝零假设，认为该自变量的系数是显著不为零的，
              即自变量对因变量有显著的影响。
            </p>
          </div>

          <div className="bg-amber-50 rounded-xl p-5 border-l-4 border-amber-500 mb-6">
            <div className="text-amber-900">
              <strong>需要注意的是，</strong>t检验一般用来检验回归系数是否显著，而不能判断整个模型是否显著。如果需要判断整个模型的显著性，
              可以使用前文介绍的F检验。
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <h3 className="font-bold text-blue-900 mb-4">原假设、备择假设 (29)</h3>
              
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">对于一元线性回归，t检验原假设和备择假设分别为：</div>
                  <div className="bg-blue-50 rounded p-3 font-mono text-center text-blue-900 space-y-1">
                    <div>H₀: b₁ = b<sub>1,0</sub></div>
                    <div>H₁: b₁ ≠ b<sub>1,0</sub></div>
                  </div>
                  <div className="text-xs text-blue-700 mt-2">
                    一般b<sub>1,0</sub>取0，也就是检验回归系数是否为0。当然，b<sub>1,0</sub>也可以取其他值。
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <h3 className="font-bold text-green-900 mb-4">斜率系数 (30)(31)</h3>
              
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-green-200">
                  <div className="font-semibold text-green-900 mb-2">b₁的t检验统计量：</div>
                  <div className="bg-green-50 rounded p-3 font-mono text-center text-green-900">
                    t<sub>b1</sub> = (b̂₁ - b<sub>1,0</sub>) / SE(b̂₁)
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-green-200">
                  <div className="font-semibold text-green-900 mb-2">b̂₁为最小二乘法OLS线性回归估计得到的系数，SE(b̂₁)为其标准误：</div>
                  <div className="bg-green-50 rounded p-3 font-mono text-center text-green-900 text-xs space-y-1">
                    <div>SE(b̂₁) = √[MSE / Σ(x⁽ⁱ⁾ - x̅)²]</div>
                    <div>= √{'{'}[Σ(ε⁽ⁱ⁾)²/(n-2)] / [Σ(x⁽ⁱ⁾ - x̅)²]{'}'}</div>
                  </div>
                  <div className="text-xs text-green-700 mt-2">
                    上式中，MSE为本章前文介绍的残差均值 (mean squared error)，n是样本数据的数量（除去NaN）。标准误差越大，回归系数的估计值越不可靠。
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200 mb-6">
            <h3 className="font-bold text-indigo-900 mb-4">代码8：b₁的t检验统计量</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4 border border-indigo-200">
                <div className="font-mono text-xs text-indigo-800 space-y-1">
                  <div>MSE = SSE/DFE</div>
                  <div>MSE = MSE.values</div>
                  <div># 计算MSE</div>
                  <div></div>
                  <div>b1 = p.SP500</div>
                  <div># 斜率系数</div>
                  <div></div>
                  <div>SSD_x = np.sum((x_df.values - x_mean)**2)</div>
                  <div></div>
                  <div>SE_b1 = np.sqrt(MSE/SSD_x)</div>
                  <div># 标准误</div>
                  <div></div>
                  <div>T_b1 = (b1 - 0)/SE_b1</div>
                  <div># b1的t检验统计量</div>
                </div>
              </div>
              <div>
                <svg width="300" height="200" className="bg-white rounded border border-indigo-200">
                  <text x="150" y="100" textAnchor="middle" className="text-sm" fill="#4f46e5">
                    SE(b̂₁) = √[MSE / Σ(x⁽ⁱ⁾ - x̅)²]
                  </text>
                  <text x="150" y="130" textAnchor="middle" className="text-xs" fill="#6366f1">
                    t<sub>b1</sub> = (b̂₁ - b<sub>1,0</sub>) / SE(b̂₁)
                  </text>
                </svg>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 border-2 border-pink-200">
              <h3 className="font-bold text-pink-900 mb-4">临界值 (32)</h3>
              <div className="bg-white rounded-lg p-4 border border-pink-200 mb-3">
                <div className="text-pink-800 mb-2">如果下式成立，接受零假设 H₀：</div>
                <div className="bg-pink-50 rounded p-3 font-mono text-center text-pink-900">
                  -t<sub>1-α/2, n-2</sub> {'<'} T {'<'} t<sub>1-α/2, n-2</sub>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-pink-200">
                <div className="text-pink-800">否则，则拒绝零假设 H₀。</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-6 border-2 border-purple-200">
              <h3 className="font-bold text-purple-900 mb-4">截距项系数 (34)(35)</h3>
              <div className="space-y-3 text-sm">
                <div className="bg-white rounded-lg p-3 border border-purple-200">
                  <div className="text-purple-800 mb-2">对于一元线性回归，对截距项系数b₀的t检验统计量：</div>
                  <div className="bg-purple-50 rounded p-3 font-mono text-center text-purple-900 text-xs">
                    t<sub>b0</sub> = (b̂₀ - b<sub>0,0</sub>) / SE(b̂₀)
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-purple-200">
                  <div className="text-purple-800 mb-2">b̂₀为最小二乘法OLS线性回归估计得到的系数，SE(b̂₀)为其标准误：</div>
                  <div className="bg-purple-50 rounded p-3 font-mono text-center text-purple-900 text-xs space-y-1">
                    <div>SE(b̂₀) = √[MSE · (1/n + x̅²/Σ(x⁽ⁱ⁾ - x̅)²)]</div>
                    <div>= √{'{'}[Σ(ε⁽ⁱ⁾)²/(n-2)] · [1/n + x̅²/Σ(x⁽ⁱ⁾ - x̅)²]{'}'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-xl p-5 border-2 border-blue-300 mb-6">
            <h4 className="font-bold text-blue-900 mb-3">代码9：b₀的t检验统计量</h4>
            <div className="font-mono text-xs text-blue-800 bg-white p-4 rounded space-y-1">
              <div>b0 = p.const</div>
              <div># 截距系数</div>
              <div></div>
              <div>SE_b0 = np.sqrt(MSE*(1/n + x_mean**2/SSD_x))</div>
              <div># 标准误</div>
              <div></div>
              <div>T_b0 = (b0 - 0)/SE_b0</div>
              <div># b0的t检验统计量</div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.10 置信区间 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              2.10
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">置信区间：因变量均值的区间</h2>
              <p className="text-slate-500">预测ŷ⁽ⁱ⁾，给1-α置信区间</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              本书前文在介绍一元线性回归时，大家都注意到这个区域是的思像，图中的带宽代表预测的置信区间。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 border-2 border-indigo-200">
              <h3 className="font-bold text-indigo-900 mb-4">置信区间公式 (42)</h3>
              <div className="bg-white rounded-lg p-4 border border-indigo-200 mb-4">
                <div className="font-mono text-center text-indigo-900 text-sm space-y-2">
                  <div>ŷ⁽ⁱ⁾ ± t<sub>1-α/2, n-2</sub> · √MSE · √[1/n + (x⁽ⁱ⁾ - x̅)² / Σ(x⁽ⁱ⁾ - x̅)²]</div>
                </div>
              </div>
              
              <div className="text-sm text-indigo-800 space-y-2">
                <div className="bg-indigo-50 rounded-lg p-3">
                  <div className="font-semibold mb-1">置信区间的宽度为：</div>
                  <div className="font-mono text-xs">2 × t<sub>1-α/2, n-2</sub> · √MSE · √[1/n + (x⁽ⁱ⁾ - x̅)² / Σ(x⁽ⁱ⁾ - x̅)²]</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-200">
              <h3 className="font-bold text-cyan-900 mb-4">重要说明</h3>
              <div className="text-sm text-cyan-800 space-y-3">
                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold mb-1">随着 |x⁽ⁱ⁾ - x̅| 不断增大</div>
                  <div>置信区间宽度不断增大</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold mb-1">当 x⁽ⁱ⁾ = x̅ 时</div>
                  <div>置信区间宽度最窄</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold mb-1">随着 MSE (mean squared error) 减小</div>
                  <div>置信区间宽度越窄，在回归分析中，预测值置信区间用于评估回归模型的预测能力</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200 mb-6">
            <h4 className="font-bold text-blue-900 mb-4">图15. 一元线性回归置信区间 (95%和99%)</h4>
            <div className="bg-white rounded-lg p-4">
              <svg width="100%" height="400" viewBox="0 0 500 400" className="border border-blue-200 rounded">
                {/* 坐标轴 */}
                <line x1="50" y1="350" x2="450" y2="350" stroke="#334155" strokeWidth="2" />
                <line x1="50" y1="350" x2="50" y2="50" stroke="#334155" strokeWidth="2" />
                
                {/* 刻度 */}
                <text x="30" y="55" className="text-xs" fill="#64748b">0.15</text>
                <text x="30" y="125" className="text-xs" fill="#64748b">0.10</text>
                <text x="30" y="200" className="text-xs" fill="#64748b">0.05</text>
                <text x="30" y="275" className="text-xs" fill="#64748b">0.00</text>
                <text x="20" y="355" className="text-xs" fill="#64748b">-0.05</text>
                
                <text x="45" y="370" className="text-xs" fill="#64748b">-0.15</text>
                <text x="120" y="370" className="text-xs" fill="#64748b">-0.10</text>
                <text x="195" y="370" className="text-xs" fill="#64748b">-0.05</text>
                <text x="270" y="370" className="text-xs" fill="#64748b">0.00</text>
                <text x="340" y="370" className="text-xs" fill="#64748b">0.05</text>
                <text x="410" y="370" className="text-xs" fill="#64748b">0.10</text>
                
                <text x="230" y="395" className="text-sm font-semibold" fill="#334155">x</text>
                <text x="15" y="200" className="text-sm font-semibold" fill="#334155">y</text>
                
                {/* 99%置信区间 (浅蓝色) */}
                <path d="M 50 200 Q 250 180 450 160" fill="none" stroke="#93c5fd" strokeWidth="30" opacity="0.3" />
                <path d="M 50 300 Q 250 320 450 340" fill="none" stroke="#93c5fd" strokeWidth="30" opacity="0.3" />
                
                {/* 95%置信区间 (中蓝色) */}
                <path d="M 50 220 Q 250 200 450 180" fill="none" stroke="#60a5fa" strokeWidth="20" opacity="0.4" />
                <path d="M 50 280 Q 250 300 450 320" fill="none" stroke="#60a5fa" strokeWidth="20" opacity="0.4" />
                
                {/* 回归线 */}
                <line x1="50" y1="250" x2="450" y2="250" stroke="#ef4444" strokeWidth="3" />
                
                {/* 散点 */}
                {[...Array(50)].map((_, i) => {
                  const x = 50 + i * 8;
                  const baseY = 250;
                  const noise = (Math.random() - 0.5) * 60;
                  return <circle key={i} cx={x} cy={baseY + noise} r="3" fill="#3b82f6" opacity="0.6" />;
                })}
                
                {/* 标签 */}
                <text x="460" y="255" className="text-sm font-semibold" fill="#ef4444">回归线</text>
                <text x="460" y="185" className="text-xs" fill="#60a5fa">95%</text>
                <text x="460" y="165" className="text-xs" fill="#93c5fd">99%</text>
              </svg>
            </div>
            <div className="mt-3 text-sm text-blue-800">
              图示展示了一元线性回归的置信区间。粉红色阴影区域为95%置信区间，蓝色阴影区域为99%置信区间。
              可以看到，离中心点x̅越远，置信区间越宽。
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.11 预测区间 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-violet-100 text-violet-700 rounded-xl font-bold text-lg">
              2.11
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">预测区间：因变量特定值的区间</h2>
              <p className="text-slate-500">预测区间比置信区间更宽</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              预测区间 (prediction interval) 是指回归模型估计时，对于自变量给定的某个值x<sub>p</sub>，求出因变量y<sub>p</sub>的个别值的估计区间。
            </p>
          </div>

          <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 border-2 border-violet-200 mb-6">
            <h3 className="font-bold text-violet-900 mb-4">预测区间公式 (44)</h3>
            <div className="bg-white rounded-lg p-4 border border-violet-200 mb-4">
              <div className="font-mono text-center text-violet-900 text-sm space-y-2">
                <div>ŷ<sub>p</sub> ± t<sub>1-α/2, n-2</sub> · √MSE · √[1 + 1/n + (x<sub>p</sub> - x̅)² / Σ(x⁽ⁱ⁾ - x̅)²]</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-violet-100 rounded-lg p-4">
                <div className="font-semibold text-violet-900 mb-2">与置信区间的区别</div>
                <div className="text-sm text-violet-800 space-y-1">
                  <div>• 预测区间包含两方面的误差：回归方程中的估计误差和未来观测值的随机误差</div>
                  <div>• 与预测值的置信区间不同，预测区间考虑了未来观测值的随机性</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-violet-200">
                <div className="font-semibold text-violet-900 mb-2">预测区间更宽</div>
                <div className="text-sm text-violet-800 space-y-1">
                  <div>• 预测区间包含两方面的误差：回归方程中的估计误差和未来观测值的随机误差</div>
                  <div>• 与预测值的置信区间不同，预测区间考虑了未来观测值的随机性，因此通常比置信区间更宽</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
            <h4 className="font-bold text-purple-900 mb-4">图16. 一元线性回归预测区间</h4>
            <div className="bg-white rounded-lg p-4">
              <svg width="100%" height="400" viewBox="0 0 500 400" className="border border-purple-200 rounded">
                {/* 坐标轴 */}
                <line x1="50" y1="350" x2="450" y2="350" stroke="#334155" strokeWidth="2" />
                <line x1="50" y1="350" x2="50" y2="50" stroke="#334155" strokeWidth="2" />
                
                <text x="30" y="55" className="text-xs" fill="#64748b">0.15</text>
                <text x="30" y="125" className="text-xs" fill="#64748b">0.10</text>
                <text x="30" y="200" className="text-xs" fill="#64748b">0.05</text>
                <text x="30" y="275" className="text-xs" fill="#64748b">0.00</text>
                <text x="20" y="355" className="text-xs" fill="#64748b">-0.05</text>
                
                <text x="45" y="370" className="text-xs" fill="#64748b">-0.15</text>
                <text x="120" y="370" className="text-xs" fill="#64748b">-0.10</text>
                <text x="195" y="370" className="text-xs" fill="#64748b">-0.05</text>
                <text x="270" y="370" className="text-xs" fill="#64748b">0.00</text>
                <text x="340" y="370" className="text-xs" fill="#64748b">0.05</text>
                <text x="410" y="370" className="text-xs" fill="#64748b">0.10</text>
                
                <text x="230" y="395" className="text-sm font-semibold" fill="#334155">x</text>
                <text x="15" y="200" className="text-sm font-semibold" fill="#334155">y</text>
                
                {/* 预测区间 (浅紫色，更宽) */}
                <path d="M 50 150 Q 250 130 450 110" fill="none" stroke="#c084fc" strokeWidth="50" opacity="0.3" />
                <path d="M 50 350 Q 250 370 450 390" fill="none" stroke="#c084fc" strokeWidth="50" opacity="0.3" />
                
                {/* 回归线 */}
                <line x1="50" y1="250" x2="450" y2="250" stroke="#ef4444" strokeWidth="3" />
                
                {/* 散点 */}
                {[...Array(50)].map((_, i) => {
                  const x = 50 + i * 8;
                  const baseY = 250;
                  const noise = (Math.random() - 0.5) * 80;
                  return <circle key={i} cx={x} cy={baseY + noise} r="3" fill="#8b5cf6" opacity="0.6" />;
                })}
                
                <text x="460" y="255" className="text-sm font-semibold" fill="#ef4444">回归线</text>
                <text x="400" y="120" className="text-xs" fill="#c084fc">预测区间</text>
              </svg>
            </div>
            <div className="mt-3 text-sm text-purple-800">
              图示展示了一元线性回归的预测区间。紫色阴影区域为预测区间，明显比置信区间更宽。
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.12 对数似然函数 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
              2.12
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">对数似然函数：用在最大似然估计MLE</h2>
              <p className="text-slate-500">似然函数是一种关于统计模型中的参数的函数</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              似然函数是一种关于统计模型中的参数的函数，表示模型参数中的似然性。
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border-2 border-emerald-200 mb-6">
            <h3 className="font-bold text-emerald-900 mb-4">发差的定义 (45)</h3>
            <div className="bg-white rounded-lg p-4 border border-emerald-200 mb-3">
              <div className="font-mono text-center text-emerald-900">
                ε⁽ⁱ⁾ = y⁽ⁱ⁾ - ŷ⁽ⁱ⁾
              </div>
            </div>
            <div className="text-sm text-emerald-800">
              在OLS线性回归中，假设残差服从正态分布N(0, σ²)。因此：
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <h3 className="font-bold text-green-900 mb-4">残差的PDF (46)</h3>
              <div className="bg-white rounded-lg p-4 border border-green-200">
                <div className="font-mono text-center text-green-900 text-sm space-y-2">
                  <div>PDF(ε⁽ⁱ⁾) = (1/(σ√2π)) exp[-(y⁽ⁱ⁾ - ŷ⁽ⁱ⁾)²/(2σ²)]</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-200">
              <h3 className="font-bold text-teal-900 mb-4">似然函数 (47)</h3>
              <div className="bg-white rounded-lg p-4 border border-teal-200">
                <div className="font-mono text-center text-teal-900 text-sm space-y-2">
                  <div>L = ∏ PDF(ε⁽ⁱ⁾) = ∏ [(1/(σ√2π)) exp(-(y⁽ⁱ⁾ - ŷ⁽ⁱ⁾)²/(2σ²))]</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200 mb-6">
            <h3 className="font-bold text-blue-900 mb-4">常用对数似然 ln(L)</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">公式 (48)</div>
                <div className="font-mono text-center text-blue-900 text-sm">
                  ln(L) = -n/2 · ln(2πσ²) - SSE/(2σ²)
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">注意，MLE中的σ² (49)</div>
                <div className="font-mono text-center text-blue-900">
                  σ² = SSE/n
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">这样 ln(L) 可写成 (50)</div>
                <div className="font-mono text-center text-blue-900 text-sm">
                  ln(L) = -n/2 · ln(2πσ²) - n/2
                </div>
              </div>
            </div>

            <div className="mt-4 bg-blue-100 rounded-lg p-4 border border-blue-300">
              <div className="flex items-start gap-2">
                <span className="text-2xl">➡️</span>
                <div className="text-sm text-blue-900">
                  有关似然函数和对数似然函数，请大家回顾《统计至简》第16、24章。
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.13 信息准则 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              2.13
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">信息准则：选择模型的标准</h2>
              <p className="text-slate-500">AIC和BIC是线性回归模型选择中常用的信息准则</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              AIC和BIC是线性回归模型选择中常用的信息准则，用于在多个模型中选择最优模型。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-200">
              <h3 className="font-bold text-teal-900 mb-4">AIC (赤池信息量准则)</h3>
              <div className="text-sm text-teal-800 mb-3">
                AIC为<strong>赤池信息量准则</strong> (Akaike Information Criterion, AIC)，定义如下：
              </div>
              <div className="bg-white rounded-lg p-4 border-2 border-teal-300 mb-3">
                <div className="font-semibold text-teal-900 mb-2">公式 (51)</div>
                <div className="font-mono text-center text-teal-900 text-lg">
                  AIC = 2k - 2ln(L)
                </div>
                <div className="text-center text-xs text-teal-700 mt-2">
                  Penalty
                </div>
              </div>
              <div className="text-sm text-teal-800 space-y-2">
                <div>其中，k = D + 1；L是似然函数。</div>
                <div className="bg-teal-50 rounded p-3">
                  AIC鼓励数据拟合的优良性；但是，尽量避免出现过度拟合。(51)中2k项为<strong>惩罚项</strong> (penalty)。
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-200">
              <h3 className="font-bold text-cyan-900 mb-4">BIC (贝叶斯信息准则)</h3>
              <div className="text-sm text-cyan-800 mb-3">
                <strong>贝叶斯信息准则</strong> (Bayesian Information Criterion, BIC) 也称<strong>施瓦茨信息准则</strong> (Schwarz information criterion, SIC)，定义如下。
              </div>
              <div className="bg-white rounded-lg p-4 border-2 border-cyan-300 mb-3">
                <div className="font-semibold text-cyan-900 mb-2">公式 (52)</div>
                <div className="font-mono text-center text-cyan-900 text-lg">
                  BIC = k·ln(n) - 2ln(L)
                </div>
                <div className="text-center text-xs text-cyan-700 mt-2">
                  Penalty
                </div>
              </div>
              <div className="text-sm text-cyan-800 space-y-2">
                <div>其中，n为样本数据数量。BIC的惩罚项比AIC大。</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 border-2 border-amber-200">
            <h4 className="font-bold text-amber-900 mb-4">使用指南</h4>
            <div className="space-y-3 text-sm text-amber-800">
              <div className="bg-white rounded-lg p-3 border border-amber-200">
                <div className="font-semibold mb-1">选择原则</div>
                <div>在使用AIC和BIC进行模型选择时，应该选择具有<strong>最小AIC或BIC值</strong>的模型。这意味着，较小的AIC或BIC值表示更好的模型拟合和更小的模型复杂度。</div>
              </div>

              <div className="bg-white rounded-lg p-3 border border-amber-200">
                <div className="font-semibold mb-1">重要注意</div>
                <div>需要注意的是，AIC和BIC都是用来<strong>选择模型的工具</strong>，但并不保证选择的模型就是最优模型。在实际应用中，应该将AIC和BIC作为指导，结合领域知识和经验来选择最优模型。同时，还需要对模型的假设和限制进行检验，以确保模型的可靠性和实用性。</div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.14 残差分析 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-rose-100 text-rose-700 rounded-xl font-bold text-lg">
              2.14
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">残差分析：假设残差服从均值为0正态分布</h2>
              <p className="text-slate-500">检验模型假设</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              残差分析 (residual analysis) 通过残差来提供的信息，对回归模型进行评估。分析数据是否存在可能的误差。残差分析的基本思想是，如果回归模型能够很好地拟合数据，那么残差应该是随机分布，没有明显的模式或趋势。因此，对残差的分析可以提供关于模型的优劣的信息。
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200 mb-6">
            <h4 className="font-bold text-blue-900 mb-4">残差分析通常包括以下几步：</h4>
            <div className="space-y-3 text-sm text-blue-800">
              <div className="bg-white rounded-lg p-3 border-l-4 border-blue-400">
                <div className="font-semibold text-blue-900 mb-1">▶ 绘制残差图</div>
                <div>残差图是观测值的残差与预测值之间的散点图。如果残差呈现出随机分布、没有明显的模式或趋势，那么模型可能是合适的。</div>
              </div>

              <div className="bg-white rounded-lg p-3 border-l-4 border-indigo-400">
                <div className="font-semibold text-indigo-900 mb-1">▶ 检查残差分布</div>
                <div>通过绘制直方图来直观地检验残差是否服从正态分布。如果残差分布不是正态分布，那么可能需要采取转换或其他措施来改善模型的拟合。</div>
              </div>

              <div className="bg-white rounded-lg p-3 border-l-4 border-purple-400">
                <div className="font-semibold text-purple-900 mb-1">▶ 检查残差对自变量的函数形式</div>
                <div>通过绘制残差与自变量之间的散点图来检验是否存在系统性的变化。如果存在这种关系，那么可能需要更改模型或者更改拟合的函数形式。</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-4 border-2 border-rose-200">
              <h4 className="font-bold text-rose-900 mb-3">图17. 残差散点图</h4>
              <svg width="100%" height="300" viewBox="0 0 400 300" className="border border-rose-200 rounded bg-slate-50">
                <line x1="40" y1="260" x2="360" y2="260" stroke="#334155" strokeWidth="2" />
                <line x1="40" y1="260" x2="40" y2="40" stroke="#334155" strokeWidth="2" />
                <line x1="40" y1="150" x2="360" y2="150" stroke="#ef4444" strokeWidth="1" strokeDasharray="5,5" />
                
                <text x="170" y="290" className="text-xs" fill="#64748b">x</text>
                <text x="10" y="150" className="text-xs" fill="#64748b">Residual</text>
                
                {[...Array(100)].map((_, i) => {
                  const x = 40 + (Math.random() * 320);
                  const y = 150 + (Math.random() - 0.5) * 100;
                  return <circle key={i} cx={x} cy={y} r="2" fill="#3b82f6" opacity="0.6" />;
                })}
                
                <text x="300" y="30" className="text-xs font-semibold" fill="#ef4444">零线</text>
              </svg>
              <div className="mt-2 text-xs text-rose-800">
                图17所示为残差的散点图。理想情况下，我们希望残差均值为0的正态分布。
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border-2 border-rose-200">
              <h4 className="font-bold text-rose-900 mb-3">图18. 残差分布直方图</h4>
              <svg width="100%" height="300" viewBox="0 0 400 300" className="border border-rose-200 rounded bg-slate-50">
                <line x1="40" y1="260" x2="360" y2="260" stroke="#334155" strokeWidth="2" />
                <line x1="40" y1="260" x2="40" y2="40" stroke="#334155" strokeWidth="2" />
                
                <text x="170" y="290" className="text-xs" fill="#64748b">Residual</text>
                <text x="5" y="150" className="text-xs" fill="#64748b">Density</text>
                
                {/* 正态分布曲线 */}
                <path d="M 80 250 L 100 230 L 120 200 L 140 160 L 160 110 L 180 60 L 200 50 L 220 60 L 240 110 L 260 160 L 280 200 L 300 230 L 320 250" 
                      fill="none" stroke="#3b82f6" strokeWidth="2" />
                
                {/* 直方图 */}
                {[80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320].map((x, i) => {
                  const heights = [240, 220, 190, 150, 100, 55, 45, 55, 100, 150, 190, 220, 240];
                  return <rect key={i} x={x-8} y={heights[i]} width="16" height={260-heights[i]} fill="#60a5fa" opacity="0.6" />;
                })}
              </svg>
              <div className="mt-2 text-xs text-rose-800">
                图18所示为残差分布的直方图。
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200 mb-6">
            <h4 className="font-bold text-purple-900 mb-4">Omnibus正态检验</h4>
            <div className="prose prose-slate max-w-none mb-4">
              <p className="text-purple-800">
                <strong>Omnibus正态检验</strong> (Omnibus test for normality) 用于检验线性回归中残差是否服从正态分布。
                Omnibus正态检验利用残差的偏度S和峰度K，检验残差分布为正态分布的原假设。Omnibus正态检验
                的统计量为偏度平方、超值峰度平方两者之和。Omnibus正态检验利用χ2检验 (Chi-squared test)。
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-purple-200">
              <div className="font-mono text-sm text-purple-900">
                代码中我们利用 scipy.stats.normaltest() 复刻了本章前文的Omnibus正态检验统计量值。
              </div>
            </div>
            <div className="mt-3 bg-purple-100 rounded-lg p-4 border border-purple-300">
              <div className="flex items-start gap-2">
                <span className="text-2xl">➡️</span>
                <div className="text-sm text-purple-900">
                  《统计至简》第2章讲过偏度、峰度，请大家回顾。
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
            <h4 className="font-bold text-amber-900 mb-4">加权最小二乘法 (WLS)</h4>
            <div className="prose prose-slate max-w-none mb-4">
              <p className="text-amber-800">
                此外，<strong>加权最小二乘法</strong> (Weighted Least Squares, WLS) 是最小二乘法OLS的一种扩展形式。加权最小二乘法引入了权重因子，用于调整每个数据点的相对重要性。
              </p>
            </div>
            <div className="space-y-3 text-sm text-amber-800">
              <div className="bg-white rounded-lg p-3 border border-amber-200">
                <div className="font-semibold mb-1">使用场景</div>
                <div>使用加权最小二乘法的场景包括场分方差性 (heteroscedasticity)。当数据的方差不是恒定的时候，可以使用加权最小二乘法WLS来降低方差不稳定性的影响。</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-amber-200">
                <div className="font-semibold mb-1">处理异常值</div>
                <div>对于可能是异常值的数据点，可以通过WLS降低其权重来减少其对拟合的影响。</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-amber-200">
                <div className="font-semibold mb-1">总结</div>
                <div>总的来说，加权最小二乘法是在最小二乘法的基础上考虑了不同数据点的权重，使得拟合更加灵活。Statsmodels中有专门处理加权最小二乘法的工具，请大家参考。</div>
              </div>
            </div>
            <div className="mt-4 bg-amber-100 rounded-lg p-3 border border-amber-300">
              <a href="https://www.statsmodels.org/dev/generated/statsmodels.regression.linear_model.WLS.html" className="text-amber-900 hover:text-amber-700 text-sm break-all">
                https://www.statsmodels.org/dev/generated/statsmodels.regression.linear_model.WLS.html
              </a>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.15 自相关检测 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              2.15
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">自相关检测：Durbin-Watson</h2>
              <p className="text-slate-500">检验残差序列的自相关性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              Durbin-Watson用于<strong>检验序列的自相关</strong>。在线性回归中，<strong>自相关</strong> (autocorrelation) 用来分析模型中的
              残差与其在时间上的滞后版本之间的相关性。当模型中存在自相关时，它可能表明模型中遗漏了某些
              重要的变量，或者模型中的时间序列数据存在没有被正确处理。
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-200 mb-6">
            <h4 className="font-bold text-cyan-900 mb-4">诊断方法</h4>
            <div className="text-sm text-cyan-800 space-y-3">
              <div className="bg-white rounded-lg p-3 border-l-4 border-cyan-400">
                <div className="font-semibold mb-1">• 检验残差图来诊断</div>
                <div>如果残差图表现出明显的趋势性，例如呈现出周期性区域的情况，那么就可能存在自相关。</div>
              </div>
              <div className="bg-white rounded-lg p-3 border-l-4 border-blue-400">
                <div className="font-semibold mb-1">• 检验残差 ACF 图</div>
                <div>在这种情况下，可以考虑引入滞后多项自变量或使用时间序列分析方法来修正模型。</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200 mb-6">
            <h4 className="font-bold text-blue-900 mb-4">Durbin-Watson检验统计量 (53)</h4>
            <div className="bg-white rounded-lg p-4 border-2 border-blue-300 mb-4">
              <div className="font-mono text-center text-blue-900 text-sm space-y-2">
                <div>DW = Σ[(y⁽ⁱ⁾ - ŷ⁽ⁱ⁾) - (y⁽ⁱ⁻¹⁾ - ŷ⁽ⁱ⁻¹⁾)]² / Σ(y⁽ⁱ⁾ - ŷ⁽ⁱ⁾)²</div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="font-semibold text-green-900 mb-2">DW ≈ 2：无自相关</div>
                <div className="text-sm text-green-800">上式中 DW 的取值区间为 0 ~ 4。当 DW 值很小时，表明序列可能存在正自相关。</div>
              </div>

              <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                <div className="font-semibold text-red-900 mb-2">DW {'<'} 1：正自相关</div>
                <div className="text-sm text-red-800">当明时 DW {'<'} 1，表明序列可能存在正自相关。</div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <div className="font-semibold text-amber-900 mb-2">DW {'>'} 3：负自相关</div>
                <div className="text-sm text-amber-800">当 DW 值很大时 (DW {'>'} 3) 表明序列可能存在负自相关。</div>
              </div>
            </div>

            <div className="mt-4 bg-blue-100 rounded-lg p-4 border border-blue-300">
              <div className="text-sm text-blue-900">
                当 DW 值在 2 附近时 (1.5 {'<'} DW {'<'} 2.5)，表明序列无自相关。其余的取值区间则明确定是否存在自相关。
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border-2 border-cyan-200">
            <h4 className="font-bold text-cyan-900 mb-3">图19. 残差自相关</h4>
            <svg width="100%" height="300" viewBox="0 0 500 300" className="border border-cyan-200 rounded bg-slate-50">
              <line x1="40" y1="260" x2="460" y2="260" stroke="#334155" strokeWidth="2" />
              <line x1="40" y1="260" x2="40" y2="40" stroke="#334155" strokeWidth="2" />
              <line x1="40" y1="240" x2="460" y2="240" stroke="#93c5fd" strokeWidth="1" strokeDasharray="3,3" />
              
              <text x="220" y="290" className="text-xs" fill="#64748b">Lag</text>
              <text x="10" y="150" className="text-xs" fill="#64748b">ACF</text>
              
              {/* Y轴刻度 */}
              <text x="15" y="45" className="text-xs" fill="#64748b">1.0</text>
              <text x="15" y="105" className="text-xs" fill="#64748b">0.6</text>
              <text x="15" y="165" className="text-xs" fill="#64748b">0.2</text>
              <text x="15" y="245" className="text-xs" fill="#64748b">0.0</text>
              
              {/* X轴刻度 */}
              <text x="35" y="275" className="text-xs" fill="#64748b">0</text>
              <text x="120" y="275" className="text-xs" fill="#64748b">5</text>
              <text x="215" y="275" className="text-xs" fill="#64748b">10</text>
              <text x="310" y="275" className="text-xs" fill="#64748b">15</text>
              <text x="405" y="275" className="text-xs" fill="#64748b">20</text>
              
              {/* 第一个Lag的高值 */}
              <rect x="38" y="40" width="8" height="200" fill="#3b82f6" />
              <circle cx="42" cy="40" r="4" fill="#1e40af" />
              
              {/* 其他Lag的低值 */}
              {[80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x, i) => {
                const heights = [15, 8, 12, 6, 10, 8, 5, 12, 7, 9];
                return (
                  <g key={i}>
                    <rect x={x-4} y={240-heights[i]} width="8" height={heights[i]} fill="#60a5fa" />
                    <circle cx={x} cy={240-heights[i]} r="3" fill="#2563eb" />
                  </g>
                );
              })}
              
              {/* 置信区间阴影 */}
              <rect x="40" y="220" width="420" height="40" fill="#bfdbfe" opacity="0.3" />
              
              <text x="400" y="230" className="text-xs" fill="#64748b">置信区间</text>
            </svg>
            <div className="mt-2 text-xs text-cyan-800">
              图19所示为残差的自相关图。第一个Lag的自相关系数接近1，其他Lag的自相关系数都在置信区间内，说明不存在自相关。
            </div>
          </div>

          <div className="mt-6 bg-cyan-100 rounded-lg p-4 border border-cyan-300">
            <div className="flex items-start gap-2">
              <span className="text-2xl">➡️</span>
              <div className="text-sm text-cyan-900">
                有关，请大家参考。
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 2.16 条件数 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-fuchsia-100 text-fuchsia-700 rounded-xl font-bold text-lg">
              2.16
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">条件数：多重共线性</h2>
              <p className="text-slate-500">检验设计矩阵X<sub>kXk</sub>是否存在多重共线性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              在线性回归中，<strong>条件数</strong> (condition number) 常用来检验设计矩阵X<sub>kXk</sub>是否存在<strong>多重共线性</strong>
              (multicollinearity)。
            </p>
          </div>

          <div className="bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-xl p-6 border-2 border-fuchsia-200 mb-6">
            <h4 className="font-bold text-fuchsia-900 mb-4">什么是多重共线性？</h4>
            <div className="space-y-3 text-sm text-fuchsia-800">
              <div className="bg-white rounded-lg p-3 border-l-4 border-fuchsia-400">
                <div className="font-semibold mb-1">定义</div>
                <div>多重共线性是指在多元回归模型中，独立变量之间存在高度相关或线性相关的情况。</div>
              </div>

              <div className="bg-white rounded-lg p-3 border-l-4 border-pink-400">
                <div className="font-semibold mb-1">影响</div>
                <div>多重共线性会导致回归系数的估计不稳定，使模型的解释能力降低，甚至导致模型的预测精度下降。</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-xl p-6 border-2 border-purple-200 mb-6">
            <h4 className="font-bold text-purple-900 mb-4">条件数公式 (54)</h4>
            
            <div className="text-sm text-purple-800 mb-4">
              对 <strong>X'X</strong> 进行特征值分解，得到最大特征值 λ<sub>max</sub> 和最小特征值 λ<sub>min</sub>。条件数的公式为两者的比值的平方根：
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-purple-300 mb-4">
              <div className="font-mono text-center text-purple-900 text-lg">
                condition number = √(λ<sub>max</sub> / λ<sub>min</sub>)
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="font-semibold text-green-900 mb-2">Cond.No {'<'} 30</div>
                <div className="text-sm text-green-800">条件数较小，说明没有明显的多重共线性问题</div>
              </div>

              <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                <div className="font-semibold text-red-900 mb-2">Cond.No {'>'} 30</div>
                <div className="text-sm text-red-800">条件数较大，警告！可能存在严重的多重共线性问题</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200 mb-6">
            <h4 className="font-bold text-amber-900 mb-4">处理方法</h4>
            <div className="space-y-3 text-sm text-amber-800">
              <div className="bg-white rounded-lg p-3 border border-amber-200">
                <div className="font-semibold mb-1">特征选择</div>
                <div>在实际应用中，如果 X'X 的系数过大，可以考虑用特征选择来改善。</div>
              </div>

              <div className="bg-white rounded-lg p-3 border border-amber-200">
                <div className="font-semibold mb-1">正则化</div>
                <div>也可以使用正则化回归（如Ridge、Lasso）来改善。下一章节多元回归分析时，条件数的作用更明显。</div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
            <h4 className="font-bold text-blue-900 mb-4">代码示例</h4>
            <div className="bg-white rounded-lg p-4 border border-blue-200 mb-3">
              <div className="font-mono text-sm text-blue-900">
                Bk7_Ch02_03.ipynb 代码复刻图 1 中验 ANOVA 以外的其他统计量值。
              </div>
            </div>
            <div className="text-sm text-blue-800 space-y-2">
              <div>线性回归是一种用于研究自变量与因变量之间关系的统计模型。方差分析可以评价模型的整体拟合优度，其中的 F 检验可以用来检验模型参数是否显著。F 检验可以评估自变量整体是否显著，拟合优度指标都是统计数据及其分布的。常用 R² 来度量。</div>
              
              <div className="bg-blue-100 rounded p-3 mt-3">
                <div className="font-semibold mb-1">总结</div>
                <div>AIC 和 BIC 用于模型选择，可以在模型拟合度和模型复杂度的情况下，选出最平衡和有效最好的模型。自相关检验可以用来评估误差项之间的相关性，可以使用 Durbin-Watson 检验进行检测。条件数用于评估多重共线性性、预测能力和多重共线性等问题。这一章的内容较理论，现在不要求大家掌握所有的知识。</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-fuchsia-100 rounded-lg p-4 border border-fuchsia-300">
            <div className="flex items-start gap-2">
              <span className="text-2xl">👉</span>
              <div className="text-sm text-fuchsia-900">
                Scikit-learn 也提供线性回归分析工具，请大家参考下方网页。
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch01" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch03" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
