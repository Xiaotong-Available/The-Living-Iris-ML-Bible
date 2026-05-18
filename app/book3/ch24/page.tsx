'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';

const NoInterceptRegression = dynamic(() => import('./components/NoInterceptRegression'), { ssr: false });
const WithInterceptRegression = dynamic(() => import('./components/WithInterceptRegression'), { ssr: false });
const MatrixRegressionSolver = dynamic(() => import('./components/MatrixRegressionSolver'), { ssr: false });
const StatisticalRegression = dynamic(() => import('./components/StatisticalRegression'), { ssr: false });

export default function Chapter24() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第24章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">鸡兔同笼2</h1>
          <p className="text-2xl text-blue-100 mb-2">Linear Systems II</p>
          <p className="text-blue-200">线性回归与最小二乘法：从无截距到有截距。</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch23" 
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link 
            href="/book3/ch25" 
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold"
          >
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold text-blue-900 mb-3">📚 本章导览</h2>
          <p className="text-slate-700 mb-3">
            本章在上一章线性方程组的基础上，深入探讨线性回归和最小二乘法。通过鸡兔同笼问题的扩展，介绍从无截距到有截距的回归模型，以及矩阵求解和统计视角的理解。
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-blue-700">24.1 拟合，无截距</div>
              <div className="text-sm text-slate-600">y = ax模型与最小二乘法</div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-green-700">24.2 回归，有截距</div>
              <div className="text-sm text-slate-600">y = ax + b模型与参数求解</div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-rose-700">24.3 矩阵运算求解</div>
              <div className="text-sm text-slate-600">最小二乘法的矩阵形式</div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-purple-700">24.4 统计视角</div>
              <div className="text-sm text-slate-600">协方差、相关系数与回归</div>
            </div>
          </div>
        </div>

        <section className="mb-16" id="section-24-1">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            24.1 拟合，无截距
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">比例模型 y = ax</h3>
            
            <p className="text-slate-700 mb-4">
              在某些情况下，我们假设变量之间存在比例关系，即通过原点的直线。对于鸡和兔子的数量，
              我们可以尝试用最简单的模型：
            </p>

            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-2">
                y<sub>pred</sub> = a · x
              </div>
              <p className="text-sm text-slate-600 text-center">
                其中 x 是鸡的数量，y 是兔子的数量，a 是待求的比例系数
              </p>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-3">最小二乘法目标</h4>
              <p className="text-sm text-slate-700 mb-2">
                找到最佳的 a 值，使得预测值与实际值之间的误差平方和（SSE）最小：
              </p>
              <div className="bg-white p-3 rounded font-mono text-center text-sm">
                SSE(a) = Σ(y<sub>i</sub> - a·x<sub>i</sub>)²
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">求解过程</h3>
            
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">步骤1：构建误差函数</div>
                <div className="font-mono text-sm bg-white p-3 rounded">
                  f(a) = 65428a² - 72228a + 20179
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">步骤2：求一阶导数</div>
                <div className="font-mono text-sm bg-white p-3 rounded">
                  df/da = 130856a - 72228
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">步骤3：令导数为零，求解</div>
                <div className="font-mono text-sm bg-white p-3 rounded mb-2">
                  130856a - 72228 = 0
                </div>
                <div className="font-mono text-sm bg-white p-3 rounded">
                  a* ≈ 0.5520
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg border-l-4 border-blue-500">
            <h3 className="text-lg font-bold text-blue-900 mb-3">💡 模型特点</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>过原点</strong>：模型假设当鸡的数量为0时，兔子数量也为0</li>
              <li>• <strong>一个参数</strong>：只需要确定斜率 a</li>
              <li>• <strong>简单快速</strong>：计算量小，适合比例关系明确的场景</li>
              <li>• <strong>局限性</strong>：无法处理有截距的情况</li>
            </ul>
          </div>

          <div className="mt-8">
            <NoInterceptRegression />
          </div>
        </section>

        <section className="mb-16" id="section-24-2">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            24.2 回归，有截距
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">线性模型 y = ax + b</h3>
            
            <p className="text-slate-700 mb-4">
              更一般的情况下，我们需要考虑截距项，即直线不一定通过原点：
            </p>

            <div className="bg-green-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-2">
                y<sub>pred</sub> = a · x + b
              </div>
              <p className="text-sm text-slate-600 text-center">
                a 是斜率，b 是截距（y轴截距）
              </p>
            </div>

            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-lg">
              <h4 className="font-semibold text-emerald-900 mb-3">两参数优化问题</h4>
              <p className="text-sm text-slate-700 mb-2">
                现在需要同时找到最优的 a 和 b，使得误差平方和最小：
              </p>
              <div className="bg-white p-3 rounded font-mono text-center text-sm">
                SSE(a,b) = Σ(y<sub>i</sub> - (a·x<sub>i</sub> + b))²
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">偏导数求解</h3>
            
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">误差函数</div>
                <div className="font-mono text-xs bg-white p-3 rounded">
                  f(a,b) = 65428a² + 1784ab - 72228a + 14b² - 1014b + 20179
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg">
                  <div className="font-semibold text-slate-800 mb-2">对 a 求偏导</div>
                  <div className="font-mono text-sm bg-white p-3 rounded">
                    ∂f/∂a = 130856a + 1784b - 72228 = 0
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg">
                  <div className="font-semibold text-slate-800 mb-2">对 b 求偏导</div>
                  <div className="font-mono text-sm bg-white p-3 rounded">
                    ∂f/∂b = 1784a + 28b - 1014 = 0
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border-2 border-green-300">
                <div className="font-semibold text-green-900 mb-2">最优解</div>
                <div className="grid md:grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="font-mono text-lg">a* ≈ 0.4434</div>
                    <div className="text-sm text-slate-600">斜率</div>
                  </div>
                  <div>
                    <div className="font-mono text-lg">b* ≈ 7.9641</div>
                    <div className="text-sm text-slate-600">截距</div>
                  </div>
                </div>
                <div className="text-center mt-3 text-sm text-slate-600">
                  最小误差：SSE ≈ 128.67
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-l-4 border-green-500">
            <h3 className="text-lg font-bold text-green-900 mb-3">🎯 模型改进</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>更灵活</strong>：可以拟合不通过原点的数据</li>
              <li>• <strong>误差更小</strong>：相比无截距模型，SSE显著降低</li>
              <li>• <strong>实际意义</strong>：截距b表示基础数量或偏移</li>
              <li>• <strong>广泛应用</strong>：线性回归的标准形式</li>
            </ul>
          </div>

          <div className="mt-8">
            <WithInterceptRegression />
          </div>
        </section>

        <section className="mb-16" id="section-24-3">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            24.3 矩阵运算求解回归参数
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">最小二乘法的矩阵形式</h3>
            
            <p className="text-slate-700 mb-4">
              使用矩阵运算可以更简洁地表示和求解线性回归问题。
            </p>

            <div className="bg-rose-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-rose-900 mb-3">比例模型：y = ax</h4>
              <div className="space-y-3">
                <div className="bg-white p-3 rounded">
                  <div className="text-sm text-slate-600 mb-1">矩阵形式</div>
                  <div className="font-mono text-sm">y = Xa</div>
                  <div className="text-xs text-slate-500 mt-1">其中 X 是鸡数量的列向量</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-sm text-slate-600 mb-1">最小二乘解</div>
                  <div className="font-mono text-sm">a* = (X<sup>T</sup>X)<sup>-1</sup>X<sup>T</sup>y</div>
                </div>
              </div>
            </div>

            <div className="bg-rose-100 p-4 rounded-lg">
              <h4 className="font-semibold text-rose-900 mb-3">线性模型：y = ax + b</h4>
              <div className="space-y-3">
                <div className="bg-white p-3 rounded">
                  <div className="text-sm text-slate-600 mb-1">增广矩阵</div>
                  <div className="font-mono text-sm">X = [1, x]</div>
                  <div className="text-xs text-slate-500 mt-1">第一列全为1（截距项），第二列为x（斜率项）</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-sm text-slate-600 mb-1">参数向量</div>
                  <div className="font-mono text-sm">[b, a]<sup>T</sup> = (X<sup>T</sup>X)<sup>-1</sup>X<sup>T</sup>y</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">NumPy实现</h3>
            
            <div className="space-y-4">
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-sm text-green-400 mb-2"># 比例模型</div>
                <code className="text-white text-sm">
                  <div>x = num_chickens[:, None]</div>
                  <div>y = num_rabbits[:, None]</div>
                  <div>a_star = np.linalg.inv(x.T @ x) @ x.T @ y</div>
                </code>
              </div>

              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-sm text-green-400 mb-2"># 线性模型</div>
                <code className="text-white text-sm">
                  <div>X = np.hstack((np.ones_like(x), x))</div>
                  <div>sol = np.linalg.inv(X.T @ X) @ X.T @ y</div>
                  <div>b_star = sol[0]  # 截距</div>
                  <div>a_star = sol[1]  # 斜率</div>
                </code>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg border-l-4 border-rose-500">
            <h3 className="text-lg font-bold text-rose-900 mb-3">⚡ 矩阵方法的优势</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>简洁表达</strong>：统一的数学形式</li>
              <li>• <strong>高效计算</strong>：利用优化的线性代数库</li>
              <li>• <strong>易于扩展</strong>：可以轻松处理多元回归</li>
              <li>• <strong>数值稳定</strong>：现代库提供稳定的求解算法</li>
            </ul>
          </div>

          <div className="mt-8">
            <MatrixRegressionSolver />
          </div>
        </section>

        <section className="mb-16" id="section-24-4">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            24.4 统计视角下的回归
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">统计量与回归系数</h3>
            
            <p className="text-slate-700 mb-4">
              从统计学角度，线性回归的参数可以用协方差和相关系数表示。
            </p>

            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-purple-900 mb-3">关键统计量</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded">
                  <div className="text-sm text-slate-600 mb-1">标准差</div>
                  <div className="font-mono text-sm">σ<sub>X</sub>, σ<sub>Y</sub></div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-sm text-slate-600 mb-1">相关系数</div>
                  <div className="font-mono text-sm">ρ<sub>XY</sub></div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-sm text-slate-600 mb-1">均值</div>
                  <div className="font-mono text-sm">x̄, ȳ</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-sm text-slate-600 mb-1">协方差</div>
                  <div className="font-mono text-sm">Cov(X,Y)</div>
                </div>
              </div>
            </div>

            <div className="bg-purple-100 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-3">回归系数公式</h4>
              <div className="space-y-3">
                <div className="bg-white p-3 rounded">
                  <div className="text-sm text-slate-600 mb-1">斜率</div>
                  <div className="font-mono text-sm text-center">a = ρ<sub>XY</sub> · (σ<sub>Y</sub> / σ<sub>X</sub>)</div>
                  <div className="text-xs text-slate-500 mt-2 text-center">或 a = Cov(X,Y) / Var(X)</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-sm text-slate-600 mb-1">截距</div>
                  <div className="font-mono text-sm text-center">b = ȳ - a · x̄</div>
                  <div className="text-xs text-slate-500 mt-2 text-center">回归线必过均值点 (x̄, ȳ)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">与sklearn的对比</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-3">统计公式计算</div>
                <div className="bg-white p-3 rounded font-mono text-xs">
                  <div>σ_X = num_chickens.std(ddof=1)</div>
                  <div>σ_Y = num_rabbits.std(ddof=1)</div>
                  <div>ρ_XY = np.corrcoef(x, y)[1][0]</div>
                  <div>a = ρ_XY * σ_Y / σ_X</div>
                  <div>b = ȳ - a * x̄</div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-3">sklearn实现</div>
                <div className="bg-white p-3 rounded font-mono text-xs">
                  <div>from sklearn.linear_model import LinearRegression</div>
                  <div>model = LinearRegression()</div>
                  <div>model.fit(x, y)</div>
                  <div>a = model.coef_[0]</div>
                  <div>b = model.intercept_</div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg mt-4 border-2 border-green-300">
              <div className="text-center">
                <div className="font-semibold text-green-900 mb-2">结果一致</div>
                <div className="font-mono">a ≈ 0.4434, b ≈ 7.9641</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg border-l-4 border-purple-500">
            <h3 className="text-lg font-bold text-purple-900 mb-3">📊 统计视角的意义</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>直观理解</strong>：通过相关性理解变量关系</li>
              <li>• <strong>标准化</strong>：相关系数消除了量纲影响</li>
              <li>• <strong>几何意义</strong>：回归线过均值点</li>
              <li>• <strong>统计推断</strong>：便于进行假设检验和置信区间估计</li>
            </ul>
          </div>

          <div className="mt-8">
            <StatisticalRegression />
          </div>
        </section>

        <section className="mb-16" id="summary">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-blue-50 via-cyan-50 to-indigo-50 p-8 rounded-xl shadow-sm">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-blue-700 mb-4">🎯 核心概念</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>线性回归</strong>：拟合数据的最佳直线</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>最小二乘法</strong>：最小化误差平方和</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>无截距vs有截距</strong>：模型复杂度权衡</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>矩阵求解</strong>：统一的数学框架</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>统计视角</strong>：协方差与相关性</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-green-700 mb-4">📐 关键公式</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-slate-50 p-3 rounded">
                    <div className="font-semibold text-slate-700 mb-1">无截距模型</div>
                    <div className="font-mono text-xs">a* = (X<sup>T</sup>X)<sup>-1</sup>X<sup>T</sup>y</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded">
                    <div className="font-semibold text-slate-700 mb-1">有截距模型</div>
                    <div className="font-mono text-xs">[b,a]<sup>T</sup> = (X<sup>T</sup>X)<sup>-1</sup>X<sup>T</sup>y</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded">
                    <div className="font-semibold text-slate-700 mb-1">统计公式</div>
                    <div className="font-mono text-xs">a = ρ·σ<sub>Y</sub>/σ<sub>X</sub></div>
                    <div className="font-mono text-xs mt-1">b = ȳ - a·x̄</div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-rose-700 mb-4">🔍 几何直观</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-600 font-bold">•</span>
                    <span>误差平方和对应点到直线的垂直距离平方和</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-600 font-bold">•</span>
                    <span>最优解是误差函数的极值点</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-600 font-bold">•</span>
                    <span>回归线总是经过数据的均值点</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-600 font-bold">•</span>
                    <span>等高线图展示误差在参数空间的分布</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-purple-700 mb-4">💻 实际应用</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">•</span>
                    <span><strong>预测模型</strong>：基于历史数据预测未来</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">•</span>
                    <span><strong>趋势分析</strong>：发现变量之间的线性关系</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">•</span>
                    <span><strong>机器学习</strong>：监督学习的基础算法</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">•</span>
                    <span><strong>科学研究</strong>：实验数据拟合与分析</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-slate-800 mb-3">🚀 从Ch23到Ch24的进展</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Ch23介绍了线性方程组的精确解，Ch24则处理过定方程组（数据点多于未知数）的情况，
                通过最小二乘法找到最佳近似解。这是从代数问题到统计问题的转变，
                也是机器学习中从求解到优化的重要思想转变。矩阵方法提供了统一的数学框架，
                而统计视角则给出了直观的几何和概率解释。
              </p>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch23" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← 上一章
          </Link>
          <Link 
            href="/book3/ch25" 
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all"
          >
            下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
