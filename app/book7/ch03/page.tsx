'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const MatrixRegressionVisualizer = dynamic(() => import('@/components/book7/MatrixRegressionVisualizer'), { ssr: false });
const OLSOptimizationSurface = dynamic(() => import('@/components/book7/OLSOptimizationSurface'), { ssr: false });
const ProjectionGeometry3D = dynamic(() => import('@/components/book7/ProjectionGeometry3D'), { ssr: false });
const FourOrthogonalTriangles = dynamic(() => import('@/components/book7/FourOrthogonalTriangles'), { ssr: false });
const ThreeSumsOfSquaresMatrix = dynamic(() => import('@/components/book7/ThreeSumsOfSquaresMatrix'), { ssr: false });
const TTestCoefficientVisualizer = dynamic(() => import('@/components/book7/TTestCoefficientVisualizer'), { ssr: false });
const MultivariateRegressionDataExplorer = dynamic(() => import('@/components/book7/MultivariateRegressionDataExplorer'), { ssr: false });
const MulticollinearityDashboard = dynamic(() => import('@/components/book7/MulticollinearityDashboard'), { ssr: false });
const ConditionalProbabilityRegression = dynamic(() => import('@/components/book7/ConditionalProbabilityRegression'), { ssr: false });

export default function Chapter03() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 03: 多元线性回归</h1>
          <p className="text-xl text-blue-100">Multiple Linear Regression</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* 3.1 多元线性回归 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              3.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多元线性回归模型</h2>
              <p className="text-slate-500">用多个自变量预测因变量</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              多元线性回归是一种统计分析方法，用于研究<strong>两个或多个自变量</strong>与一个因变量之间的关系。
              它通过拟合一个包含多个自变量的线性模型来预测因变量的值。
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200 mb-6">
            <h4 className="font-bold text-blue-900 mb-4">模型表达式 (1)</h4>
            <div className="font-mono text-center text-blue-900 bg-white rounded-lg p-4 border border-blue-300 text-sm">
              y = b₀ + b₁x₁ + b₂x₂ + ... + bᴅxᴅ + ε
            </div>
            <div className="mt-4 grid md:grid-cols-4 gap-3 text-sm">
              <div className="bg-white rounded-lg p-3 border border-blue-200">
                <div className="font-semibold text-blue-900">b₀</div>
                <div className="text-blue-700">截距项</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-blue-200">
                <div className="font-semibold text-blue-900">b₁,...,bᴅ</div>
                <div className="text-blue-700">自变量系数</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-blue-200">
                <div className="font-semibold text-blue-900">D</div>
                <div className="text-blue-700">自变量个数</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-blue-200">
                <div className="font-semibold text-blue-900">ε</div>
                <div className="text-blue-700">残差项</div>
              </div>
            </div>
          </div>

          <MatrixRegressionVisualizer />

          <div className="mt-6 bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
            <p className="text-sm text-blue-900">
              <strong>🎯 几何视角：</strong>从几何角度看，多元线性回归得到一个<strong>超平面</strong> (hyperplane)。
              在三维空间中（两个自变量），这个超平面是一个平面；更高维度时，它是一个n维超平面。
            </p>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 3.2 优化问题：OLS */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              3.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">优化问题：OLS最小二乘法</h2>
              <p className="text-slate-500">通过最小化SSE求解最优参数</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              OLS线性最小二乘法通过<strong>最小化残差平方和SSE</strong>来计算得到最佳的拟合回归参数。
              这是一个凸优化问题，存在唯一的全局最优解。
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200 mb-6">
            <h4 className="font-bold text-purple-900 mb-4">优化目标 (7)</h4>
            <div className="font-mono text-center text-purple-900 bg-white rounded-lg p-4 border border-purple-300">
              argmin<sub>b</sub> SSE = argmin<sub>b</sub> ||y - Xb||²
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
              <h5 className="font-semibold text-purple-900 mb-2">目标函数 (9-10)</h5>
              <div className="font-mono text-xs bg-purple-50 p-3 rounded space-y-1">
                <div>f(b) = (y-Xb)<sup>T</sup>(y-Xb)</div>
                <div>= b<sup>T</sup>X<sup>T</sup>Xb - 2b<sup>T</sup>X<sup>T</sup>y + y<sup>T</sup>y</div>
              </div>
              <p className="text-xs text-purple-700 mt-2">二次项+一次项+常数项</p>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
              <h5 className="font-semibold text-purple-900 mb-2">梯度 (11-12)</h5>
              <div className="font-mono text-xs bg-purple-50 p-3 rounded space-y-1">
                <div>∇f(b) = 2X<sup>T</sup>Xb - 2X<sup>T</sup>y</div>
                <div>令 ∇f(b) = 0</div>
              </div>
              <p className="text-xs text-purple-700 mt-2">极值点条件</p>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
              <h5 className="font-semibold text-purple-900 mb-2">OLS解 (13)</h5>
              <div className="font-mono text-xs bg-purple-50 p-3 rounded">
                b = (X<sup>T</sup>X)<sup>-1</sup>X<sup>T</sup>y
              </div>
              <p className="text-xs text-purple-700 mt-2">最小二乘法解析解</p>
            </div>
          </div>

          <OLSOptimizationSurface />

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
              <h5 className="font-semibold text-green-900 mb-2">黑塞矩阵 (14)</h5>
              <div className="font-mono text-sm bg-white p-3 rounded mb-2">
                H = ∇²f(b) = 2X<sup>T</sup>X
              </div>
              <p className="text-sm text-green-800">
                对于列满秩的X，H为<strong>正定矩阵</strong>，保证f(b)在极值点处取得最小值
              </p>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
              <h5 className="font-semibold text-blue-900 mb-2">帽子矩阵 (18)</h5>
              <div className="font-mono text-sm bg-white p-3 rounded mb-2">
                H = X(X<sup>T</sup>X)<sup>-1</sup>X<sup>T</sup>
              </div>
              <p className="text-sm text-blue-800">
                <strong>幂等矩阵</strong>：H² = H，用于计算预测值 ŷ = Hy
              </p>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 3.3 几何解释：投影 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              3.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">几何解释：向量投影</h2>
              <p className="text-slate-500">理解回归的几何本质</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              从<strong>向量投影的角度</strong>理解多元线性回归：回归问题可以看作是将因变量向量y
              在自变量向量所张成的子空间上的<strong>正交投影</strong>。
            </p>
          </div>

          <ProjectionGeometry3D />

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 border-2 border-green-200">
              <h5 className="font-semibold text-green-900 mb-2">预测值 (20-21)</h5>
              <div className="font-mono text-xs bg-green-50 p-3 rounded space-y-1">
                <div>ŷ = b₁x₁ + b₂x₂ + ... + bᴅxᴅ</div>
                <div>ŷ = y + ε</div>
              </div>
              <p className="text-xs text-green-700 mt-2">x₁,...,xᴅ的线性组合</p>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-green-200">
              <h5 className="font-semibold text-green-900 mb-2">残差 (22)</h5>
              <div className="font-mono text-xs bg-green-50 p-3 rounded">
                ε = y - ŷ
              </div>
              <p className="text-xs text-green-700 mt-2">预测值与真实值之差</p>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-green-200">
              <h5 className="font-semibold text-green-900 mb-2">正交性 (23)</h5>
              <div className="font-mono text-xs bg-green-50 p-3 rounded">
                X<sup>T</sup>ε = 0
              </div>
              <p className="text-xs text-green-700 mt-2">残差垂直于超平面H</p>
            </div>
          </div>

          <div className="mt-6 bg-emerald-50 rounded-lg p-4 border-l-4 border-emerald-500">
            <p className="text-sm text-emerald-900">
              <strong>💡 核心洞察：</strong>OLS寻找的是y在X张成的超平面H上的正交投影ŷ。
              这个投影使得残差向量ε垂直于H，从而最小化||ε||²。这就是为什么OLS能给出"最佳"拟合的几何原因。
            </p>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 3.4 二元线性回归实例 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-violet-100 text-violet-700 rounded-xl font-bold text-lg">
              3.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">二元线性回归实例</h2>
              <p className="text-slate-500">用两个股票日收益率预测S&P 500日收益率</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              本节用实例讲解<strong>二元线性回归</strong>，利用两个股票日收益率（AAPL和MCD）预测S&P 500日收益率。
              这是一个典型的多元线性回归应用场景。
            </p>
          </div>

          <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 border-2 border-violet-200 mb-6">
            <h4 className="font-bold text-violet-900 mb-4">二元线性回归表达式 (25)</h4>
            <div className="bg-white rounded-lg p-4 border-2 border-violet-300 mb-4">
              <div className="font-mono text-center text-violet-900 text-lg">
                ŷ = b₀1 + b₁x₁ + b₂x₂
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-3 text-sm">
              <div className="bg-white rounded-lg p-3 border border-violet-200">
                <div className="font-semibold text-violet-900">y：S&P 500日收益率</div>
                <div className="text-violet-700">响应变量</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-violet-200">
                <div className="font-semibold text-violet-900">x₁：AAPL日收益率</div>
                <div className="text-violet-700">解释变量1</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-violet-200">
                <div className="font-semibold text-violet-900">x₂：MCD日收益率</div>
                <div className="text-violet-700">解释变量2</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border-2 border-violet-200">
              <h4 className="font-bold text-violet-900 mb-4">图9. 二元线性回归数据</h4>
              <div className="bg-slate-50 rounded-lg p-4 border border-violet-200 mb-3">
                <p className="text-sm text-violet-800">
                  三维散点图展示了[y, x₁, x₂]的数据关系。可以看到数据点在三维空间中的分布，回归平面将穿过这些点云。
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-violet-200">
              <h4 className="font-bold text-violet-900 mb-4">图10. 成对特征分析图</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-slate-50 rounded-lg p-3 border border-violet-200">
                  <div className="font-semibold text-violet-900 mb-1">对角线：直方图</div>
                  <div className="text-xs text-violet-700">展示每个变量的分布</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-violet-200">
                  <div className="font-semibold text-violet-900 mb-1">下三角：散点图</div>
                  <div className="text-xs text-violet-700">变量间的线性关系</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-violet-200">
                  <div className="font-semibold text-violet-900 mb-1">上三角：等高线</div>
                  <div className="text-xs text-violet-700">联合分布密度</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-violet-200">
              <h4 className="font-bold text-violet-900 mb-4">图11. 协方差矩阵、相关性和夹角热图</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-violet-50 rounded-lg p-4 border border-violet-300">
                  <div className="font-semibold text-violet-900 mb-2">协方差矩阵</div>
                  <div className="text-xs text-violet-800 space-y-1">
                    <div>• 对角线：方差</div>
                    <div>• 非对角线：协方差</div>
                    <div>• 量纲依赖</div>
                  </div>
                </div>
                <div className="bg-violet-50 rounded-lg p-4 border border-violet-300">
                  <div className="font-semibold text-violet-900 mb-2">相关系数矩阵</div>
                  <div className="text-xs text-violet-800 space-y-1">
                    <div>• 范围：[-1, 1]</div>
                    <div>• 无量纲</div>
                    <div>• 标准化的协方差</div>
                  </div>
                </div>
                <div className="bg-violet-50 rounded-lg p-4 border border-violet-300">
                  <div className="font-semibold text-violet-900 mb-2">夹角矩阵</div>
                  <div className="text-xs text-violet-800 space-y-1">
                    <div>• 范围：[0°, 90°]</div>
                    <div>• θ = arccos(ρ)</div>
                    <div>• 几何解释</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-violet-200">
              <h4 className="font-bold text-violet-900 mb-4">图12. 二元OLS线性回归分析结果</h4>
              <div className="bg-slate-50 rounded-lg p-4 border border-violet-300 mb-4">
                <div className="font-mono text-sm text-slate-800 space-y-1">
                  <div className="flex justify-between"><span>R-squared:</span><span className="text-blue-600 font-bold">0.830</span></div>
                  <div className="flex justify-between"><span>Adj. R-squared:</span><span className="text-blue-600 font-bold">0.829</span></div>
                  <div className="flex justify-between"><span>F-statistic:</span><span className="text-orange-600 font-bold">607.4</span></div>
                  <div className="flex justify-between"><span>Prob (F-statistic):</span><span className="text-green-600 font-bold">1.69e-96</span></div>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-white rounded-lg p-3 border-l-4 border-violet-400">
                  <div className="font-semibold text-violet-900 mb-1">const (b₀)</div>
                  <div className="text-sm text-slate-700">系数：-0.0006</div>
                  <div className="text-xs text-slate-600">P{'>'}|t|: 0.326</div>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-blue-400">
                  <div className="font-semibold text-blue-900 mb-1">AAPL (b₁)</div>
                  <div className="text-sm text-slate-700">系数：0.3977</div>
                  <div className="text-xs text-green-600 font-semibold">P{'>'}|t|: 0.000 ***</div>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-green-400">
                  <div className="font-semibold text-green-900 mb-1">MCD (b₂)</div>
                  <div className="text-sm text-slate-700">系数：0.4096</div>
                  <div className="text-xs text-green-600 font-semibold">P{'>'}|t|: 0.000 ***</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-violet-200">
              <h4 className="font-bold text-violet-900 mb-4">图13. 三维空间、回归平面</h4>
              <div className="bg-slate-50 rounded-lg p-4 border border-violet-200">
                <p className="text-sm text-violet-800 mb-3">
                  回归平面（红色网格）穿过蓝色散点数据，使得所有数据点到平面的垂直距离平方和最小。
                  这就是OLS在三维空间中的几何表现。
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="w-3 h-3 bg-blue-500 rounded"></span>
                  <span>数据点</span>
                  <span className="w-3 h-3 bg-red-500 rounded ml-4"></span>
                  <span>回归平面</span>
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

        {/* 3.5 多元线性回归实例 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-fuchsia-100 text-fuchsia-700 rounded-xl font-bold text-lg">
              3.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多元线性回归实例</h2>
              <p className="text-slate-500">交互式探索12只股票数据（图14-20）</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              本节介绍<strong>多元回归问题</strong>，构造多元OLS线性回归模型用12只股票日收益率预测S&P 500日收益率。
              使用交互式数据探索器，你可以：选择不同视图、调整时间范围、点击股票查看详情、观察热图数值。
            </p>
          </div>

          <MultivariateRegressionDataExplorer />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 3.6 正交关系 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              3.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">正交关系：四个直角三角形</h2>
              <p className="text-slate-500">理解回归中的勾股定理</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              多元回归中存在<strong>四个重要的直角三角形</strong>，它们揭示了向量之间的正交关系和方差分解的几何本质。
              这些正交关系是理解回归分析的关键。
            </p>
          </div>

          <FourOrthogonalTriangles />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 3.7 三个平方和 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              3.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">三个平方和的矩阵形式</h2>
              <p className="text-slate-500">通过动画理解SST、SSR、SSE的矩阵计算过程</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              对于多元OLS线性回归，<strong>SST、SSR和SSE这三个平方和</strong>可以通过矩阵运算求得。
              通过矩阵形式，我们可以更清楚地看到这些统计量的几何意义和计算过程。
            </p>
          </div>

          <ThreeSumsOfSquaresMatrix />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 3.8 t检验 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-rose-100 text-rose-700 rounded-xl font-bold text-lg">
              3.8
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">t检验：系数显著性</h2>
              <p className="text-slate-500">通过交互动画理解回归系数t检验的完整过程</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              简单来说，<strong>t检验用于检验每个自变量的回归系数是否显著不等于零</strong>。
              对于多元OLS线性回归模型，模型参数b₀、b₁、b₂...bD的协方差矩阵C可以通过下式计算得到。
              通过计算t统计量并与临界值比较，我们可以判断系数是否显著。
            </p>
          </div>

          <TTestCoefficientVisualizer />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 3.9 多重共线性 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              3.9
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多重共线性诊断</h2>
              <p className="text-slate-500">VIF、条件数与共线性检测</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              当模型的解释变量存在<strong>多重共线性</strong>时，将导致最小二乘法得到的模型参数估计量非有效且方差变大，
              参数估计量经济含义不合理。可以通过条件数、VIF等指标诊断共线性。
            </p>
          </div>

          <MulticollinearityDashboard />

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border-2 border-amber-200">
              <h5 className="font-semibold text-amber-900 mb-2">VIF公式 (52-53)</h5>
              <div className="font-mono text-xs bg-amber-50 p-3 rounded space-y-1">
                <div>VIF<sub>i</sub> = 1 / (1 - R<sub>i</sub>²)</div>
                <div className="text-xs text-amber-700 mt-2">R<sub>i</sub>²：X<sub>i</sub>对其余变量回归的拟合优度</div>
                <div className="text-xs text-amber-700">VIF {'>'} 10 表明严重共线性</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-amber-200">
              <h5 className="font-semibold text-amber-900 mb-2">条件数 (51)</h5>
              <div className="font-mono text-xs bg-amber-50 p-3 rounded space-y-1">
                <div>Cond.No = √(λ<sub>max</sub> / λ<sub>min</sub>)</div>
                <div className="text-xs text-amber-700 mt-2">det(X<sup>T</sup>X) ≠ 0 时矩阵可逆</div>
                <div className="text-xs text-amber-700">Cond.No {'<'} 30 可接受</div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 3.10 条件概率视角 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              3.10
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">条件概率视角看多元线性回归</h2>
              <p className="text-slate-500">从多元正态分布推导回归系数</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              《统计至简》第12章介绍，<strong>多元线性回归可以从条件概率视角理解</strong>。
              如果随机变量χ和y服从多元高斯分布，通过协方差矩阵分块和条件期望公式（54-58），
              可以直接推导出回归系数，这与OLS的结果完全等价。
            </p>
          </div>

          <ConditionalProbabilityRegression />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 章节总结 */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border-2 border-indigo-200 mb-12">
          <h3 className="text-xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">📋</span>
            <span>多元回归完整流程</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-full text-sm font-bold">1</span>
                <div className="flex-1">
                  <div className="font-semibold text-indigo-900">矩阵表达</div>
                  <div className="text-sm text-indigo-700">y = Xb + ε，设计矩阵X包含全1列</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-full text-sm font-bold">2</span>
                <div className="flex-1">
                  <div className="font-semibold text-indigo-900">OLS求解</div>
                  <div className="text-sm text-indigo-700">b = (X<sup>T</sup>X)<sup>-1</sup>X<sup>T</sup>y</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-full text-sm font-bold">3</span>
                <div className="flex-1">
                  <div className="font-semibold text-indigo-900">几何理解</div>
                  <div className="text-sm text-indigo-700">投影到超平面，ŷ = Hy，ε ⊥ X</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-full text-sm font-bold">4</span>
                <div className="flex-1">
                  <div className="font-semibold text-indigo-900">正交关系</div>
                  <div className="text-sm text-indigo-700">四个直角三角形，SST = SSR + SSE</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-full text-sm font-bold">5</span>
                <div className="flex-1">
                  <div className="font-semibold text-indigo-900">方差分析</div>
                  <div className="text-sm text-indigo-700">矩阵形式计算SST、SSR、SSE</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-full text-sm font-bold">6</span>
                <div className="flex-1">
                  <div className="font-semibold text-indigo-900">t检验</div>
                  <div className="text-sm text-indigo-700">检验每个系数是否显著不为0</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-full text-sm font-bold">7</span>
                <div className="flex-1">
                  <div className="font-semibold text-indigo-900">共线性诊断</div>
                  <div className="text-sm text-indigo-700">VIF、条件数检测多重共线性</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-full text-sm font-bold">8</span>
                <div className="flex-1">
                  <div className="font-semibold text-indigo-900">条件概率视角</div>
                  <div className="text-sm text-indigo-700">E[y|x] = μ<sub>y</sub> + Σ<sub>yx</sub>Σ<sub>xx</sub><sup>-1</sup>(x-μ<sub>x</sub>)</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch02" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch04" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
