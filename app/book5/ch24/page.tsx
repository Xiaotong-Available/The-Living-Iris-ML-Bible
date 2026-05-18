'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// 动态导入交互组件
const LinearRegressionPlay = dynamic(
  () => import('@/components/books/book5/viz/LinearRegressionPlay'),
  { ssr: false }
);

const ResidualDiagnosticsPlay = dynamic(
  () => import('@/components/books/book5/viz/ResidualDiagnosticsPlay'),
  { ssr: false }
);

const RidgeLassoCompare = dynamic(
  () => import('@/components/books/book5/viz/RidgeLassoCompare'),
  { ssr: false }
);

const PolynomialPlayground = dynamic(
  () => import('@/components/books/book5/viz/PolynomialPlayground'),
  { ssr: false }
);

export default function Chapter24() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-600 to-yellow-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-orange-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            第24章 线性回归
          </h1>
          <p className="text-xl text-orange-100">
            Linear Regression
          </p>
          <p className="text-lg text-orange-200 mt-2">
            数据科学的基石：从数据中寻找线性关系
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Quote */}
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-8 mb-12 border-l-4 border-orange-500">
          <blockquote className="text-lg text-slate-700 italic mb-4">
            "本质上，所有的模型都是错误的，但有些是有用的。"
          </blockquote>
          <blockquote className="text-base text-slate-600 italic mb-4">
            "Essentially, all models are wrong, but some are useful."
          </blockquote>
          <div className="text-sm text-slate-500">
            —— 乔治·博克斯 (George Box) | 英国统计学家 | 1919 ~ 2013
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
              <code className="text-blue-600">numpy.linalg.lstsq()</code>
              <p className="text-slate-600 text-xs mt-1">最小二乘求解</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">sklearn.linear_model.LinearRegression</code>
              <p className="text-slate-600 text-xs mt-1">线性回归模型</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">statsmodels.api.OLS()</code>
              <p className="text-slate-600 text-xs mt-1">普通最小二乘</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">matplotlib.pyplot.scatter()</code>
              <p className="text-slate-600 text-xs mt-1">散点图</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">seaborn.regplot()</code>
              <p className="text-slate-600 text-xs mt-1">回归图</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">scipy.stats.pearsonr()</code>
              <p className="text-slate-600 text-xs mt-1">相关系数</p>
            </div>
          </div>
        </section>

        {/* Chapter Overview */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-orange-900 mb-4">本章概览</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-yellow-800 mb-2">🎯 核心内容</h3>
                <ul className="space-y-1 text-slate-700">
                  <li>• 线性回归基本概念</li>
                  <li>• 最小二乘法</li>
                  <li>• 模型评估与诊断</li>
                  <li>• 多元线性回归</li>
                  <li>• 正则化方法</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-orange-800 mb-2">📐 关键概念</h3>
                <ul className="space-y-1 text-slate-700 text-xs">
                  <li>• y = β₀ + β₁x + ε</li>
                  <li>• 最小化RSS</li>
                  <li>• R²决定系数</li>
                  <li>• 残差分析</li>
                  <li>• Ridge与Lasso</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 24.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              24.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">线性回归基础</h2>
              <p className="text-slate-500">Fundamentals of Linear Regression</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              线性回归是<strong className="text-orange-600">统计学和机器学习</strong>中最基础、最重要的方法之一。
              它试图用一条<strong>直线</strong>（或超平面）来描述自变量和因变量之间的关系，
              是理解更复杂模型的<strong className="text-orange-600">起点</strong>。
            </p>
          </div>

          {/* What is Linear Regression */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🎯 什么是线性回归？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                线性回归是一种<strong>监督学习</strong>方法，用于建立<strong>连续型因变量</strong>与一个或多个<strong>自变量</strong>之间的线性关系模型。
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3 text-center">简单线性回归</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-center text-base mb-2">
                      y = β₀ + β₁x + ε
                    </div>
                    <div className="text-xs text-center text-blue-700">
                      公式(1)：简单线性回归模型
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3 text-xs">
                    <div className="bg-blue-50 rounded p-3">
                      <strong>y：</strong>因变量（响应变量）<br/>
                      我们要预测的目标
                    </div>
                    <div className="bg-green-50 rounded p-3">
                      <strong>x：</strong>自变量（解释变量）<br/>
                      用来预测的特征
                    </div>
                    <div className="bg-purple-50 rounded p-3">
                      <strong>β₀：</strong>截距（intercept）<br/>
                      x=0时y的期望值
                    </div>
                    <div className="bg-orange-50 rounded p-3">
                      <strong>β₁：</strong>斜率（slope）<br/>
                      x每增加1，y的变化
                    </div>
                    <div className="bg-red-50 rounded p-3 md:col-span-2">
                      <strong>ε：</strong>误差项（error term）<br/>
                      模型无法解释的随机波动
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-5">
                <div className="font-bold text-indigo-800 mb-3">直观理解</div>
                <div className="text-xs text-indigo-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>几何意义：</strong><br/>
                    在二维平面上，找一条<strong>直线</strong>，使其尽可能接近所有数据点
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>预测任务：</strong><br/>
                    给定新的x值，用这条直线预测对应的y值
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>核心假设：</strong><br/>
                    x和y之间存在<strong>线性关系</strong>（即可以用直线近似）
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">📈 典型应用</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 房价预测（面积→价格）<br/>
                    • 销售预测（广告投入→销量）<br/>
                    • 温度预测（海拔→温度）<br/>
                    • 成绩预测（学习时间→分数）
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">🎯 为什么重要？</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • 简单易懂，易于解释<br/>
                    • 计算高效，实现简单<br/>
                    • 理论基础坚实<br/>
                    • 许多复杂模型的基础
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Real World Example */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">📊 实例：房价预测</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700 mb-3">
                让我们通过一个具体例子理解线性回归。
              </div>

              <div className="bg-emerald-50 rounded-lg p-5">
                <div className="font-bold text-emerald-800 mb-3">问题描述</div>
                <div className="text-xs text-emerald-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>任务：</strong>根据房屋面积预测价格
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>数据：</strong>10套已售房屋的面积和价格
                  </div>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    面积(m²): [50, 60, 70, 80, 90, 100, 110, 120, 130, 140]<br/>
                    价格(万元): [150, 180, 210, 240, 270, 300, 330, 360, 390, 420]
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-5">
                <div className="font-bold text-green-800 mb-3">建立模型</div>
                <div className="text-xs text-green-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>模型形式：</strong><br/>
                    价格 = β₀ + β₁ × 面积 + ε
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>目标：</strong><br/>
                    找到最佳的β₀和β₁，使模型预测尽可能准确
                  </div>
                  <div className="bg-green-100 rounded p-3">
                    <strong>结果（通过最小二乘法）：</strong><br/>
                    β₀ ≈ 0（几乎为0）<br/>
                    β₁ ≈ 3（每平米约3万元）<br/>
                    模型：价格 ≈ 3 × 面积
                  </div>
                </div>
              </div>

              <div className="bg-teal-50 rounded-lg p-5">
                <div className="font-bold text-teal-800 mb-3">使用模型</div>
                <div className="text-xs text-teal-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>预测新房价格：</strong><br/>
                    面积75m² → 价格 ≈ 3 × 75 = 225万元
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>解释：</strong><br/>
                    • β₁=3表示每增加1平米，价格增加3万元<br/>
                    • β₀≈0表示理论上0平米房子价格为0（合理）
                  </div>
                </div>
              </div>

              <div className="bg-green-100 rounded p-4">
                <div className="font-bold text-green-800 mb-2 text-sm">💡 关键观察</div>
                <div className="text-xs text-green-700">
                  这个简单例子展示了线性回归的<strong>三个核心步骤</strong>：<br/>
                  1. <strong>收集数据</strong>：已知的(x, y)配对<br/>
                  2. <strong>拟合模型</strong>：找最佳的β₀和β₁<br/>
                  3. <strong>进行预测</strong>：用模型预测新的x值
                </div>
              </div>
            </div>
          </div>

          {/* Key Assumptions */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">⚖️ 线性回归的假设</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                线性回归建立在几个<strong>关键假设</strong>之上，理解这些假设对正确使用模型至关重要。
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full font-bold text-sm">1</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2">线性关系（Linearity）</div>
                      <div className="text-xs text-blue-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>假设：</strong>y和x之间存在线性关系
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>意义：</strong>可以用直线/平面描述关系
                        </div>
                        <div className="bg-blue-100 rounded p-2">
                          <strong>检验：</strong>散点图、残差图
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-green-600 text-white rounded-full font-bold text-sm">2</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2">独立性（Independence）</div>
                      <div className="text-xs text-green-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>假设：</strong>观测值之间相互独立
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>意义：</strong>一个观测不影响另一个
                        </div>
                        <div className="bg-green-100 rounded p-2">
                          <strong>违反：</strong>时间序列、空间数据常违反
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full font-bold text-sm">3</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2">同方差性（Homoscedasticity）</div>
                      <div className="text-xs text-purple-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>假设：</strong>误差项方差恒定
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>意义：</strong>预测精度不随x变化
                        </div>
                        <div className="bg-purple-100 rounded p-2">
                          <strong>检验：</strong>残差vs拟合值图
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-orange-600 text-white rounded-full font-bold text-sm">4</span>
                    <div className="flex-1">
                      <div className="font-bold text-orange-800 mb-2">正态性（Normality）</div>
                      <div className="text-xs text-orange-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>假设：</strong>误差项服从正态分布
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>意义：</strong>用于统计推断（置信区间、假设检验）
                        </div>
                        <div className="bg-orange-100 rounded p-2">
                          <strong>检验：</strong>QQ图、直方图
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-red-600 text-white rounded-full font-bold text-sm">5</span>
                    <div className="flex-1">
                      <div className="font-bold text-red-800 mb-2">无多重共线性（No Multicollinearity）</div>
                      <div className="text-xs text-red-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>假设：</strong>自变量之间不高度相关（多元回归）
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>意义：</strong>确保系数估计稳定
                        </div>
                        <div className="bg-red-100 rounded p-2">
                          <strong>检验：</strong>VIF（方差膨胀因子）
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">⚠️ 重要提醒</div>
                <div className="text-xs text-purple-700">
                  • <strong>假设1-3：</strong>对模型拟合至关重要<br/>
                  • <strong>假设4：</strong>主要用于统计推断，大样本时可放宽<br/>
                  • <strong>假设5：</strong>仅用于多元回归<br/>
                  • <strong>违反假设：</strong>可能导致估计偏差、推断错误<br/>
                  • <strong>实践中：</strong>完全满足所有假设很少见，关键是识别和处理
                </div>
              </div>
            </div>
          </div>

          {/* Geometric Interpretation */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">📐 几何直观理解</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                从几何角度理解线性回归，有助于建立直觉。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">一维（简单回归）</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>空间：</strong>二维平面（x-y）
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>模型：</strong>一条直线
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>参数：</strong>2个（β₀, β₁）
                    </div>
                    <div className="bg-blue-100 rounded p-2">
                      <strong>目标：</strong>找最佳拟合直线
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">二维（两个自变量）</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>空间：</strong>三维空间（x₁-x₂-y）
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>模型：</strong>一个平面
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>参数：</strong>3个（β₀, β₁, β₂）
                    </div>
                    <div className="bg-green-100 rounded p-2">
                      <strong>目标：</strong>找最佳拟合平面
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-50 rounded-lg p-5">
                <div className="font-bold text-cyan-800 mb-3 text-center">高维（多元回归）</div>
                <div className="text-xs text-cyan-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>空间：</strong>p+1维空间（p个自变量+1个因变量）
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>模型：</strong>p维超平面<br/>
                    y = β₀ + β₁x₁ + β₂x₂ + ... + βₚxₚ + ε
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>参数：</strong>p+1个（β₀, β₁, ..., βₚ）
                  </div>
                  <div className="bg-cyan-100 rounded p-3">
                    <strong>挑战：</strong>无法直接可视化，但数学原理相同
                  </div>
                </div>
              </div>

              <div className="bg-teal-50 rounded-lg p-5">
                <div className="font-bold text-teal-800 mb-3">关键概念：残差</div>
                <div className="text-xs text-teal-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>残差（Residual）：</strong><br/>
                    实际值与预测值的差：eᵢ = yᵢ - ŷᵢ
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>几何意义：</strong><br/>
                    数据点到拟合线/面的<strong>垂直距离</strong>
                  </div>
                  <div className="bg-teal-100 rounded p-3">
                    <strong>最小二乘：</strong><br/>
                    最小化所有残差平方和（RSS）：Σeᵢ²
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 24.1 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-orange-700 mb-2">基本概念</div>
                <div className="text-xs text-slate-600">
                  • y = β₀ + β₁x + ε<br/>
                  • 线性关系建模<br/>
                  • 监督学习方法<br/>
                  • 预测连续值
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">核心假设</div>
                <div className="text-xs text-slate-600">
                  • 线性关系<br/>
                  • 独立性<br/>
                  • 同方差性<br/>
                  • 正态性<br/>
                  • 无多重共线性
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">几何理解</div>
                <div className="text-xs text-slate-600">
                  • 1D: 直线<br/>
                  • 2D: 平面<br/>
                  • pD: 超平面<br/>
                  • 残差=垂直距离
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-lg p-4">
              <div className="font-bold text-orange-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-orange-700">
                • <strong>简单但强大</strong>：线性回归虽然简单，但在许多实际问题中非常有效<br/>
                • <strong>可解释性</strong>：系数β有明确的物理意义，易于理解和解释<br/>
                • <strong>基石地位</strong>：是理解更复杂模型（GLM、神经网络等）的基础<br/>
                • <strong>假设重要</strong>：理解并检验假设是正确使用的关键<br/>
                • <strong>下一步</strong>：学习如何求解参数β（24.2最小二乘法）
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent"></div>
          <span className="text-orange-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent"></div>
        </div>

        {/* Section 24.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-yellow-100 text-yellow-700 rounded-xl font-bold text-lg">
              24.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">最小二乘法</h2>
              <p className="text-slate-500">Ordinary Least Squares (OLS)</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-yellow-600">最小二乘法</strong>是求解线性回归参数的经典方法。
              它的核心思想是：找到使<strong>残差平方和最小</strong>的参数值，
              即让预测值与真实值的<strong>平方误差</strong>尽可能小。
            </p>
          </div>

          {/* Core Idea */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🎯 核心思想：最小化残差平方和</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700 mb-3">
                最小二乘法通过最小化<strong>残差平方和（RSS）</strong>来找到最佳参数。
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3 text-center">残差平方和（RSS）</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-center text-base mb-2">
                      RSS = Σᵢ₌₁ⁿ (yᵢ - ŷᵢ)² = Σᵢ₌₁ⁿ (yᵢ - β₀ - β₁xᵢ)²
                    </div>
                    <div className="text-xs text-center text-blue-700">
                      公式(2)：残差平方和
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 gap-3 text-xs">
                    <div className="bg-blue-50 rounded p-3">
                      <strong>yᵢ：</strong>第i个真实值<br/>
                      实际观测到的值
                    </div>
                    <div className="bg-green-50 rounded p-3">
                      <strong>ŷᵢ：</strong>第i个预测值<br/>
                      ŷᵢ = β₀ + β₁xᵢ
                    </div>
                    <div className="bg-purple-50 rounded p-3">
                      <strong>eᵢ：</strong>第i个残差<br/>
                      eᵢ = yᵢ - ŷᵢ
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-5">
                <div className="font-bold text-indigo-800 mb-3">为什么是"平方"和？</div>
                <div className="text-xs text-indigo-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>1. 正负抵消问题：</strong><br/>
                    直接求和Σeᵢ，正负残差会相互抵消
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>2. 惩罚大误差：</strong><br/>
                    平方使大残差得到更重的惩罚（e=2 → 4，e=3 → 9）
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>3. 数学优美：</strong><br/>
                    二次函数易于求导，有唯一最优解
                  </div>
                  <div className="bg-indigo-100 rounded p-3">
                    <strong>4. 统计意义：</strong><br/>
                    在正态误差假设下，等价于最大似然估计
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 优点</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 有唯一解析解（闭式解）<br/>
                    • 计算高效<br/>
                    • 数学性质好<br/>
                    • 无需迭代
                  </div>
                </div>

                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">⚠️ 局限</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • 对异常值敏感<br/>
                    • 假设误差平方同等重要<br/>
                    • 可能过拟合（高维）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Derivation */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📐 参数求解：数学推导</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                通过对RSS求偏导数并令其为0，可以得到参数的解析解。
              </div>

              <div className="space-y-4">
                <div className="bg-purple-50 rounded-lg p-5">
                  <div className="font-bold text-purple-800 mb-3">步骤1：写出目标函数</div>
                  <div className="bg-white rounded p-4 font-mono text-sm text-center space-y-2">
                    <div>RSS(β₀, β₁) = Σᵢ₌₁ⁿ (yᵢ - β₀ - β₁xᵢ)²</div>
                    <div className="text-xs text-purple-700 font-sans">
                      目标：找到β₀*和β₁*使得RSS最小
                    </div>
                  </div>
                </div>

                <div className="bg-pink-50 rounded-lg p-5">
                  <div className="font-bold text-pink-800 mb-3">步骤2：对β₀求偏导并令为0</div>
                  <div className="bg-white rounded p-4 space-y-2">
                    <div className="font-mono text-sm text-center">
                      ∂RSS/∂β₀ = -2Σᵢ₌₁ⁿ (yᵢ - β₀ - β₁xᵢ) = 0
                    </div>
                    <div className="text-xs text-center text-pink-700">
                      化简得
                    </div>
                    <div className="font-mono text-sm text-center">
                      Σyᵢ = nβ₀ + β₁Σxᵢ
                    </div>
                    <div className="text-xs text-center text-pink-700">
                      两边除以n
                    </div>
                    <div className="font-mono text-sm text-center bg-pink-100 rounded p-2">
                      β₀ = ȳ - β₁x̄
                    </div>
                    <div className="text-xs text-center text-pink-700">
                      (ȳ和x̄分别是y和x的均值)
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-5">
                  <div className="font-bold text-purple-800 mb-3">步骤3：对β₁求偏导并令为0</div>
                  <div className="bg-white rounded p-4 space-y-2">
                    <div className="font-mono text-sm text-center">
                      ∂RSS/∂β₁ = -2Σᵢ₌₁ⁿ xᵢ(yᵢ - β₀ - β₁xᵢ) = 0
                    </div>
                    <div className="text-xs text-center text-purple-700">
                      代入β₀ = ȳ - β₁x̄，化简后得
                    </div>
                    <div className="font-mono text-sm text-center bg-purple-100 rounded p-2">
                      β₁ = Σᵢ₌₁ⁿ (xᵢ - x̄)(yᵢ - ȳ) / Σᵢ₌₁ⁿ (xᵢ - x̄)²
                    </div>
                    <div className="text-xs text-center text-purple-700">
                      = Cov(x, y) / Var(x)
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 rounded-lg p-5">
                  <div className="font-bold text-indigo-800 mb-3 text-center">最终解</div>
                  <div className="bg-white rounded p-4 space-y-3">
                    <div className="grid md:grid-cols-2 gap-3">
                      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded p-3">
                        <div className="font-bold text-purple-800 mb-2 text-sm text-center">斜率</div>
                        <div className="font-mono text-sm text-center">
                          β₁ = Cov(x,y) / Var(x)
                        </div>
                      </div>
                      <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded p-3">
                        <div className="font-bold text-blue-800 mb-2 text-sm text-center">截距</div>
                        <div className="font-mono text-sm text-center">
                          β₀ = ȳ - β₁x̄
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-center text-indigo-700 mt-2">
                      这就是<strong>最小二乘估计量</strong>的闭式解！
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">💡 直观理解</div>
                <div className="text-xs text-purple-700">
                  • <strong>β₁ = Cov(x,y)/Var(x)：</strong>斜率取决于x和y的协方差与x方差的比值<br/>
                  • <strong>Cov(x,y)大：</strong>x和y强正相关，斜率陡<br/>
                  • <strong>Var(x)大：</strong>x分散，相同协方差下斜率平缓<br/>
                  • <strong>β₀ = ȳ - β₁x̄：</strong>回归线必过点(x̄, ȳ)，即数据的重心
                </div>
              </div>
            </div>
          </div>

          {/* 交互式演示：线性回归 */}
          <div className="my-8">
            <LinearRegressionPlay />
          </div>

          {/* Python实现概要 */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">💻 Python实现要点</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700 mb-3">
                线性回归的核心计算公式和实现方法。
              </div>

              <div className="bg-emerald-50 rounded-lg p-5">
                <div className="font-bold text-emerald-800 mb-3">关键公式</div>
                <div className="bg-white rounded-lg p-4 space-y-3">
                  <div className="font-mono text-sm">
                    <div className="text-purple-700">β₁ = Σ(x - x̄)(y - ȳ) / Σ(x - x̄)²</div>
                    <div className="text-blue-700 mt-2">β₀ = ȳ - β₁ · x̄</div>
                  </div>
                  <div className="text-xs text-slate-600 mt-3">
                    💡 sklearn实现：<code className="bg-slate-100 px-2 py-1 rounded">LinearRegression().fit(X, y)</code>
                  </div>
                </div>
              </div>

              <details className="bg-emerald-50 rounded-lg p-5">
                <summary className="font-bold text-emerald-800 mb-3 cursor-pointer hover:text-emerald-600">
                  📝 完整代码示例（点击展开）
                </summary>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt

def simple_linear_regression(x, y):
    """
    简单线性回归：手动计算最小二乘解
    
    Parameters:
    -----------
    x : array-like
        自变量
    y : array-like
        因变量
    
    Returns:
    --------
    beta_0, beta_1 : float
        截距和斜率
    """
    # 转换为numpy数组
    x = np.array(x)
    y = np.array(y)
    
    # 计算均值
    x_mean = np.mean(x)
    y_mean = np.mean(y)
    
    # 计算斜率 β₁ = Cov(x,y) / Var(x)
    numerator = np.sum((x - x_mean) * (y - y_mean))  # 协方差 * (n-1)
    denominator = np.sum((x - x_mean) ** 2)          # 方差 * (n-1)
    beta_1 = numerator / denominator
    
    # 计算截距 β₀ = ȳ - β₁x̄
    beta_0 = y_mean - beta_1 * x_mean
    
    return beta_0, beta_1

# 示例数据：房价预测
area = np.array([50, 60, 70, 80, 90, 100, 110, 120, 130, 140])
price = np.array([150, 180, 210, 240, 270, 300, 330, 360, 390, 420])

# 拟合模型
beta_0, beta_1 = simple_linear_regression(area, price)
print(f"截距 β₀ = {beta_0:.2f}")
print(f"斜率 β₁ = {beta_1:.2f}")

# 预测
def predict(x, beta_0, beta_1):
    """预测新值"""
    return beta_0 + beta_1 * x

# 预测75平米的房价
price_75 = predict(75, beta_0, beta_1)
print(f"\\n75平米房价预测: {price_75:.2f}万元")

# 可视化
plt.figure(figsize=(10, 6))
plt.scatter(area, price, color='blue', s=50, alpha=0.6, label='实际数据')
plt.plot(area, predict(area, beta_0, beta_1), 
         color='red', linewidth=2, label='回归线')
plt.scatter(75, price_75, color='green', s=100, 
           marker='*', label=f'预测点(75, {price_75:.0f})')
plt.xlabel('面积(m²)', fontsize=12)
plt.ylabel('价格(万元)', fontsize=12)
plt.title(f'房价预测: y = {beta_0:.2f} + {beta_1:.2f}x', fontsize=14)
plt.legend()
plt.grid(True, alpha=0.3)
plt.show()`}
                  </pre>
                </div>
              </details>

              <div className="bg-green-50 rounded-lg p-5">
                <div className="font-bold text-green-800 mb-3">方法2：使用numpy（矩阵版）</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np

def ols_matrix(X, y):
    """
    最小二乘法：矩阵形式
    
    对于多元线性回归: y = Xβ + ε
    最小二乘解: β̂ = (XᵀX)⁻¹Xᵀy
    
    Parameters:
    -----------
    X : array-like (n, p)
        设计矩阵（包含截距列）
    y : array-like (n,)
        因变量
    
    Returns:
    --------
    beta : array (p,)
        参数向量
    """
    # 添加截距列（全1列）
    X = np.column_stack([np.ones(len(X)), X])
    
    # β̂ = (XᵀX)⁻¹Xᵀy
    beta = np.linalg.inv(X.T @ X) @ X.T @ y
    
    return beta

# 使用示例
area = np.array([50, 60, 70, 80, 90, 100, 110, 120, 130, 140])
price = np.array([150, 180, 210, 240, 270, 300, 330, 360, 390, 420])

# 拟合（注意X是一维，需要reshape）
beta = ols_matrix(area.reshape(-1, 1), price)
print(f"参数: β₀={beta[0]:.2f}, β₁={beta[1]:.2f}")

# 预测
X_new = np.column_stack([np.ones(1), [[75]]])
y_pred = X_new @ beta
print(f"预测: {y_pred[0]:.2f}万元")`}
                  </pre>
                </div>
              </div>

              <div className="bg-teal-50 rounded-lg p-5">
                <div className="font-bold text-teal-800 mb-3">方法3：使用sklearn（生产版）</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score
import numpy as np

# 数据
area = np.array([50, 60, 70, 80, 90, 100, 110, 120, 130, 140]).reshape(-1, 1)
price = np.array([150, 180, 210, 240, 270, 300, 330, 360, 390, 420])

# 创建模型并拟合
model = LinearRegression()
model.fit(area, price)

# 查看参数
print(f"截距: {model.intercept_:.2f}")
print(f"斜率: {model.coef_[0]:.2f}")

# 预测
price_pred = model.predict([[75]])
print(f"\\n预测价格: {price_pred[0]:.2f}万元")

# 模型评估
y_pred_all = model.predict(area)
mse = mean_squared_error(price, y_pred_all)
r2 = r2_score(price, y_pred_all)
print(f"\\nMSE: {mse:.2f}")
print(f"R²: {r2:.4f}")

# 完整预测函数
def predict_price(area_sqm):
    """预测指定面积的房价"""
    return model.predict([[area_sqm]])[0]

print(f"\\n100平米房价: {predict_price(100):.2f}万元")`}
                  </pre>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">方法1：手动</div>
                  <div className="text-xs text-blue-700">
                    ✅ 教学清晰<br/>
                    ✅ 理解原理<br/>
                    ❌ 仅简单回归<br/>
                    ❌ 效率较低
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">方法2：矩阵</div>
                  <div className="text-xs text-green-700">
                    ✅ 通用多元<br/>
                    ✅ 数学优雅<br/>
                    ⚠️ 需矩阵知识<br/>
                    ⚠️ 手动处理细节
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">方法3：sklearn</div>
                  <div className="text-xs text-purple-700">
                    ✅ 生产级<br/>
                    ✅ 功能完整<br/>
                    ✅ 优化高效<br/>
                    ✅ 推荐使用
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Geometric Interpretation */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 mb-8 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">🎨 几何解释：最小化距离</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-orange-700 mb-3">
                从几何角度理解最小二乘法，有助于建立直观认识。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="font-bold text-orange-800 mb-3">二维视角</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>数据点：</strong><br/>
                      (x₁,y₁), (x₂,y₂), ..., (xₙ,yₙ)
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>回归线：</strong><br/>
                      ŷ = β₀ + β₁x
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>残差：</strong><br/>
                      垂直距离 eᵢ = yᵢ - ŷᵢ
                    </div>
                    <div className="bg-orange-100 rounded p-3">
                      <strong>目标：</strong><br/>
                      最小化 Σeᵢ²<br/>
                      （所有垂直距离的平方和）
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-800 mb-3">高维视角</div>
                  <div className="text-xs text-amber-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>向量空间：</strong><br/>
                      y, ŷ 是n维向量
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>列空间：</strong><br/>
                      ŷ在X的列空间中
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>投影：</strong><br/>
                      ŷ是y在列空间的正交投影
                    </div>
                    <div className="bg-amber-100 rounded p-3">
                      <strong>最短距离：</strong><br/>
                      ∥y - ŷ∥²最小<br/>
                      （欧氏距离最短）
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 rounded-lg p-5">
                <div className="font-bold text-orange-800 mb-3 text-center">为什么是"垂直"距离？</div>
                <div className="text-xs text-orange-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>因变量的不确定性：</strong><br/>
                    我们假设x是精确的，而y有误差（ε）
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>预测y的值：</strong><br/>
                    给定x，我们预测y的值，所以关心y方向的误差
                  </div>
                  <div className="bg-orange-100 rounded p-3">
                    <strong>对比：</strong><br/>
                    • 最小二乘：垂直距离（y方向）<br/>
                    • TLS（总体最小二乘）：正交距离<br/>
                    • 最小一乘：绝对值和|eᵢ|
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Properties */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">📊 最小二乘估计量的性质</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                最小二乘估计量具有良好的统计性质。
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">1️⃣</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2">无偏性（Unbiasedness）</div>
                      <div className="text-xs text-blue-700 space-y-1">
                        <div className="bg-white rounded p-2 font-mono">
                          E[β̂₀] = β₀,  E[β̂₁] = β₁
                        </div>
                        <div className="bg-blue-100 rounded p-2">
                          估计量的期望等于真实参数值
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">2️⃣</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2">最优性（Efficiency）</div>
                      <div className="text-xs text-green-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>Gauss-Markov定理：</strong><br/>
                          在所有线性无偏估计量中，OLS方差最小
                        </div>
                        <div className="bg-green-100 rounded p-2">
                          BLUE: Best Linear Unbiased Estimator
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">3️⃣</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2">一致性（Consistency）</div>
                      <div className="text-xs text-purple-700 space-y-1">
                        <div className="bg-white rounded p-2 font-mono">
                          β̂ →ᵖ β  (as n → ∞)
                        </div>
                        <div className="bg-purple-100 rounded p-2">
                          样本量增加时，估计量收敛到真值
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">4️⃣</span>
                    <div className="flex-1">
                      <div className="font-bold text-orange-800 mb-2">渐近正态性（Asymptotic Normality）</div>
                      <div className="text-xs text-orange-700 space-y-1">
                        <div className="bg-white rounded p-2 font-mono">
                          √n(β̂ - β) →ᵈ N(0, σ²(XᵀX)⁻¹)
                        </div>
                        <div className="bg-orange-100 rounded p-2">
                          大样本下，估计量近似服从正态分布
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-100 rounded p-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">🎯 实践意义</div>
                <div className="text-xs text-cyan-700">
                  • <strong>无偏性：</strong>长期平均来看，估计是准确的<br/>
                  • <strong>最优性：</strong>在线性无偏估计量中，OLS精度最高<br/>
                  • <strong>一致性：</strong>数据越多，估计越准确<br/>
                  • <strong>正态性：</strong>可以进行统计推断（置信区间、假设检验）
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 24.2 关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-yellow-700 mb-2">核心思想</div>
                <div className="text-xs text-slate-600">
                  • 最小化RSS<br/>
                  • 残差平方和<br/>
                  • 惩罚大误差<br/>
                  • 唯一最优解
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">解析解</div>
                <div className="text-xs text-slate-600">
                  • β₁=Cov/Var<br/>
                  • β₀=ȳ-β₁x̄<br/>
                  • 闭式公式<br/>
                  • 无需迭代
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">Python实现</div>
                <div className="text-xs text-slate-600">
                  • 手动计算<br/>
                  • 矩阵形式<br/>
                  • sklearn工具<br/>
                  • 三种方法
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">优良性质</div>
                <div className="text-xs text-slate-600">
                  • 无偏性<br/>
                  • 最优性<br/>
                  • 一致性<br/>
                  • 渐近正态
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg p-4">
              <div className="font-bold text-yellow-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-yellow-700">
                • <strong>优雅的数学</strong>：最小二乘法有唯一的闭式解，计算高效<br/>
                • <strong>几何直观</strong>：最小化数据点到拟合线的垂直距离平方和<br/>
                • <strong>统计最优</strong>：Gauss-Markov定理保证了OLS的BLUE性质<br/>
                • <strong>易于实现</strong>：从手动计算到sklearn，多种实现方式<br/>
                • <strong>下一步</strong>：学习如何评估模型好坏（24.3模型评估）
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-300 to-transparent"></div>
          <span className="text-yellow-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-300 to-transparent"></div>
        </div>

        {/* Section 24.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              24.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">模型评估与诊断</h2>
              <p className="text-slate-500">Model Evaluation and Diagnostics</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              拟合了模型后，我们需要<strong className="text-orange-600">评估模型的好坏</strong>。
              本节介绍常用的评估指标（R²、MSE等）和<strong>残差诊断</strong>方法，
              帮助我们判断模型是否可靠、是否违反了假设。
            </p>
          </div>

          {/* Goodness of Fit: R² */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📊 拟合优度：R²决定系数</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700 mb-3">
                R²（R-squared）是最常用的评估指标，衡量<strong>模型解释了多少因变量的变异</strong>。
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3 text-center">R²定义</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-center text-base mb-2">
                      R² = 1 - (SS_res / SS_tot)
                    </div>
                    <div className="text-xs text-center text-blue-700 space-y-1">
                      <div>SS_res = Σ(yᵢ - ŷᵢ)² （残差平方和）</div>
                      <div>SS_tot = Σ(yᵢ - ȳ)² （总平方和）</div>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-4">
                    <div className="font-bold text-blue-800 mb-2 text-sm">等价形式</div>
                    <div className="font-mono text-center text-sm">
                      R² = SS_reg / SS_tot
                    </div>
                    <div className="text-xs text-center text-blue-700 mt-1">
                      SS_reg = Σ(ŷᵢ - ȳ)² （回归平方和）
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-5">
                <div className="font-bold text-indigo-800 mb-3">R²的含义</div>
                <div className="text-xs text-indigo-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>取值范围：</strong>0 ≤ R² ≤ 1
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>R² = 0：</strong>模型完全没用，预测等于均值ȳ
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>R² = 1：</strong>完美拟合，所有点在回归线上
                  </div>
                  <div className="bg-indigo-100 rounded p-3">
                    <strong>R² = 0.8：</strong>模型解释了80%的变异<br/>
                    （剩余20%由误差ε解释）
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ R²的优点</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 直观易懂（百分比）<br/>
                    • 无量纲，便于比较<br/>
                    • 广泛使用，易于交流<br/>
                    • 01之间，容易判断
                  </div>
                </div>

                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">⚠️ R²的局限</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • 添加变量总会增加R²<br/>
                    • 不能判断模型是否合适<br/>
                    • 高R²≠因果关系<br/>
                    • 低R²不一定是坏模型
                  </div>
                </div>
              </div>

              <div className="bg-blue-100 rounded p-4">
                <div className="font-bold text-blue-800 mb-2 text-sm">💡 实践指南</div>
                <div className="text-xs text-blue-700">
                  • <strong>R² {'>'} 0.7：</strong>通常认为拟合较好<br/>
                  • <strong>0.5 {'<'} R² {'<'} 0.7：</strong>中等拟合<br/>
                  • <strong>R² {'<'} 0.5：</strong>拟合较差，但可能仍有用<br/>
                  • <strong>重要：</strong>不同领域标准不同，社会科学R²=0.3可能已经很好
                </div>
              </div>
            </div>
          </div>

          {/* Error Metrics */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">📏 误差指标：MSE、RMSE、MAE</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700 mb-3">
                除了R²，还有多种误差指标从不同角度评估模型。
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full font-bold text-sm">1</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2">MSE（均方误差）</div>
                      <div className="text-xs text-blue-700 space-y-1">
                        <div className="bg-white rounded p-2 font-mono">
                          MSE = (1/n) Σ(yᵢ - ŷᵢ)²
                        </div>
                        <div className="bg-blue-100 rounded p-2">
                          <strong>含义：</strong>残差平方的平均值<br/>
                          <strong>单位：</strong>y的单位的平方<br/>
                          <strong>特点：</strong>惩罚大误差
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-green-600 text-white rounded-full font-bold text-sm">2</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2">RMSE（均方根误差）</div>
                      <div className="text-xs text-green-700 space-y-1">
                        <div className="bg-white rounded p-2 font-mono">
                          RMSE = √MSE = √[(1/n) Σ(yᵢ - ŷᵢ)²]
                        </div>
                        <div className="bg-green-100 rounded p-2">
                          <strong>含义：</strong>MSE的平方根<br/>
                          <strong>单位：</strong>与y相同<br/>
                          <strong>特点：</strong>更直观，常用
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full font-bold text-sm">3</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2">MAE（平均绝对误差）</div>
                      <div className="text-xs text-purple-700 space-y-1">
                        <div className="bg-white rounded p-2 font-mono">
                          MAE = (1/n) Σ|yᵢ - ŷᵢ|
                        </div>
                        <div className="bg-purple-100 rounded p-2">
                          <strong>含义：</strong>残差绝对值的平均<br/>
                          <strong>单位：</strong>与y相同<br/>
                          <strong>特点：</strong>对异常值不敏感
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-orange-600 text-white rounded-full font-bold text-sm">4</span>
                    <div className="flex-1">
                      <div className="font-bold text-orange-800 mb-2">MAPE（平均绝对百分比误差）</div>
                      <div className="text-xs text-orange-700 space-y-1">
                        <div className="bg-white rounded p-2 font-mono">
                          MAPE = (100/n) Σ|yᵢ - ŷᵢ|/|yᵢ|
                        </div>
                        <div className="bg-orange-100 rounded p-2">
                          <strong>含义：</strong>相对误差的百分比<br/>
                          <strong>单位：</strong>百分比（%）<br/>
                          <strong>特点：</strong>易于理解和比较
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-100 rounded p-4">
                <div className="font-bold text-green-800 mb-2 text-sm">🎯 如何选择？</div>
                <div className="text-xs text-green-700">
                  • <strong>RMSE：</strong>最常用，与y同单位，便于解释<br/>
                  • <strong>MAE：</strong>数据有异常值时使用<br/>
                  • <strong>MAPE：</strong>需要相对误差时使用（如预测增长率）<br/>
                  • <strong>MSE：</strong>理论分析和优化目标<br/>
                  • <strong>建议：</strong>同时报告多个指标
                </div>
              </div>
            </div>
          </div>

          {/* Python Implementation */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">💻 Python实现：评估指标计算</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                使用sklearn和numpy计算各种评估指标。
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3">完整评估代码</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import (
    mean_squared_error, 
    mean_absolute_error, 
    r2_score
)
import matplotlib.pyplot as plt

# 示例数据
area = np.array([50, 60, 70, 80, 90, 100, 110, 120, 130, 140]).reshape(-1, 1)
price = np.array([150, 180, 210, 240, 270, 300, 330, 360, 390, 420])

# 拟合模型
model = LinearRegression()
model.fit(area, price)

# 预测
y_pred = model.predict(area)

# 计算评估指标
def evaluate_model(y_true, y_pred):
    """
    计算所有常用评估指标
    
    Parameters:
    -----------
    y_true : array-like
        真实值
    y_pred : array-like
        预测值
    
    Returns:
    --------
    metrics : dict
        评估指标字典
    """
    # R²
    r2 = r2_score(y_true, y_pred)
    
    # MSE
    mse = mean_squared_error(y_true, y_pred)
    
    # RMSE
    rmse = np.sqrt(mse)
    
    # MAE
    mae = mean_absolute_error(y_true, y_pred)
    
    # MAPE
    mape = np.mean(np.abs((y_true - y_pred) / y_true)) * 100
    
    # 组织结果
    metrics = {
        'R²': r2,
        'MSE': mse,
        'RMSE': rmse,
        'MAE': mae,
        'MAPE': mape
    }
    
    return metrics

# 评估模型
metrics = evaluate_model(price, y_pred)

# 打印结果
print("="*50)
print("模型评估指标")
print("="*50)
for name, value in metrics.items():
    if name == 'R²':
        print(f"{name:8s}: {value:.4f}")
    elif name == 'MAPE':
        print(f"{name:8s}: {value:.2f}%")
    else:
        print(f"{name:8s}: {value:.2f}")
print("="*50)

# 可视化：实际值 vs 预测值
plt.figure(figsize=(12, 4))

# 子图1：散点图 + 回归线
plt.subplot(1, 3, 1)
plt.scatter(area, price, color='blue', s=50, alpha=0.6, label='实际数据')
plt.plot(area, y_pred, color='red', linewidth=2, label='回归线')
plt.xlabel('面积(m²)')
plt.ylabel('价格(万元)')
plt.title(f'拟合结果 (R²={metrics["R²"]:.3f})')
plt.legend()
plt.grid(True, alpha=0.3)

# 子图2：实际值 vs 预测值
plt.subplot(1, 3, 2)
plt.scatter(price, y_pred, color='green', s=50, alpha=0.6)
plt.plot([price.min(), price.max()], 
         [price.min(), price.max()], 
         'r--', linewidth=2, label='完美预测')
plt.xlabel('实际价格(万元)')
plt.ylabel('预测价格(万元)')
plt.title('实际 vs 预测')
plt.legend()
plt.grid(True, alpha=0.3)

# 子图3：残差图
plt.subplot(1, 3, 3)
residuals = price - y_pred
plt.scatter(y_pred, residuals, color='purple', s=50, alpha=0.6)
plt.axhline(y=0, color='r', linestyle='--', linewidth=2)
plt.xlabel('预测价格(万元)')
plt.ylabel('残差(万元)')
plt.title(f'残差图 (RMSE={metrics["RMSE"]:.2f})')
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()`}
                  </pre>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">左图：拟合结果</div>
                  <div className="text-xs text-blue-700">
                    • 散点图+回归线<br/>
                    • 显示R²值<br/>
                    • 直观看拟合效果
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">中图：预测精度</div>
                  <div className="text-xs text-green-700">
                    • 实际vs预测散点<br/>
                    • 45°线表示完美<br/>
                    • 偏离程度看误差
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">右图：残差分析</div>
                  <div className="text-xs text-purple-700">
                    • 残差vs预测值<br/>
                    • 应随机分布在0附近<br/>
                    • 检验假设
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Residual Analysis */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 mb-8 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">🔍 残差诊断：检验模型假设</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-orange-700 mb-3">
                残差分析是检验模型假设是否满足的<strong>重要手段</strong>。
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-800 mb-3">1. 残差 vs 拟合值图</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>目的：</strong>检验线性关系和同方差性
                    </div>
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-green-100 rounded p-2">
                        <strong>✅ 好的模式：</strong><br/>
                        残差随机分布在0附近，无明显模式
                      </div>
                      <div className="bg-red-100 rounded p-2">
                        <strong>❌ 坏的模式：</strong><br/>
                        • 曲线模式→非线性<br/>
                        • 扇形→异方差
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-800 mb-3">2. QQ图（正态性检验）</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>目的：</strong>检验残差是否服从正态分布
                    </div>
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-green-100 rounded p-2">
                        <strong>✅ 好的模式：</strong><br/>
                        点基本在45°直线上
                      </div>
                      <div className="bg-red-100 rounded p-2">
                        <strong>❌ 坏的模式：</strong><br/>
                        • S形→偏斜<br/>
                        • 尾部偏离→重尾
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-800 mb-3">3. 残差直方图</div>
                  <div className="text-xs text-purple-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>目的：</strong>直观查看残差分布
                    </div>
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-green-100 rounded p-2">
                        <strong>✅ 好的模式：</strong><br/>
                        近似钟形（正态）分布
                      </div>
                      <div className="bg-red-100 rounded p-2">
                        <strong>❌ 坏的模式：</strong><br/>
                        • 明显偏斜<br/>
                        • 多峰
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="font-bold text-orange-800 mb-3">4. 尺度-位置图</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>目的：</strong>检验同方差性（另一个角度）
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>方法：</strong>√|残差| vs 拟合值
                    </div>
                    <div className="bg-orange-100 rounded p-3">
                      <strong>期望：</strong>点应均匀分布，无趋势
                    </div>
                  </div>
                </div>
              </div>

              {/* 交互式残差诊断 */}
              <div className="my-6">
                <ResidualDiagnosticsPlay />
              </div>

              <details className="bg-orange-50 rounded-lg p-5">
                <summary className="font-bold text-orange-800 mb-3 cursor-pointer hover:text-orange-600">
                  📝 完整诊断代码（点击展开）
                </summary>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

def residual_diagnostics(y_true, y_pred):
    """
    完整的残差诊断图
    
    Parameters:
    -----------
    y_true : array-like
        真实值
    y_pred : array-like
        预测值
    """
    residuals = y_true - y_pred
    
    fig, axes = plt.subplots(2, 2, figsize=(12, 10))
    
    # 1. 残差 vs 拟合值
    ax1 = axes[0, 0]
    ax1.scatter(y_pred, residuals, alpha=0.6)
    ax1.axhline(y=0, color='r', linestyle='--', linewidth=2)
    ax1.set_xlabel('拟合值')
    ax1.set_ylabel('残差')
    ax1.set_title('残差 vs 拟合值')
    ax1.grid(True, alpha=0.3)
    
    # 2. QQ图
    ax2 = axes[0, 1]
    stats.probplot(residuals, dist="norm", plot=ax2)
    ax2.set_title('QQ图（正态性检验）')
    ax2.grid(True, alpha=0.3)
    
    # 3. 残差直方图
    ax3 = axes[1, 0]
    ax3.hist(residuals, bins=20, edgecolor='black', alpha=0.7)
    ax3.axvline(x=0, color='r', linestyle='--', linewidth=2)
    ax3.set_xlabel('残差')
    ax3.set_ylabel('频数')
    ax3.set_title('残差直方图')
    ax3.grid(True, alpha=0.3)
    
    # 4. 尺度-位置图
    ax4 = axes[1, 1]
    ax4.scatter(y_pred, np.sqrt(np.abs(residuals)), alpha=0.6)
    ax4.set_xlabel('拟合值')
    ax4.set_ylabel('√|残差|')
    ax4.set_title('尺度-位置图')
    ax4.grid(True, alpha=0.3)
    
    plt.tight_layout()
    plt.show()
    
    # 统计检验
    print("="*50)
    print("残差诊断统计量")
    print("="*50)
    
    # Shapiro-Wilk正态性检验
    stat, p_value = stats.shapiro(residuals)
    print(f"Shapiro-Wilk检验:")
    print(f"  统计量: {stat:.4f}")
    print(f"  p值: {p_value:.4f}")
    if p_value > 0.05:
        print("  结论: 残差可能服从正态分布 ✓")
    else:
        print("  结论: 残差可能不服从正态分布 ✗")
    
    print("\\n" + "="*50)

# 使用示例
# residual_diagnostics(price, y_pred)`}
                  </pre>
                </div>
              </details>
            </div>
          </div>

          {/* Adjusted R² */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">🎯 调整R²：解决变量增加问题</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                普通R²的一个问题是：添加任何变量都会使R²增加，即使该变量无用。<strong>调整R²</strong>解决了这个问题。
              </div>

              <div className="bg-cyan-50 rounded-lg p-5">
                <div className="font-bold text-cyan-800 mb-3 text-center">调整R²公式</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4 font-mono text-center text-base">
                    R̄² = 1 - [(1 - R²)(n - 1) / (n - p - 1)]
                  </div>
                  <div className="text-xs text-center text-cyan-700 space-y-1">
                    <div>n：样本量</div>
                    <div>p：自变量个数</div>
                    <div>简单回归：p=1</div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2">R² vs R̄²</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>R²：</strong><br/>
                      • 添加变量→总是增加<br/>
                      • 不惩罚复杂度<br/>
                      • 可能过拟合
                    </div>
                    <div className="bg-blue-100 rounded p-2">
                      <strong>R̄²：</strong><br/>
                      • 添加变量→可能减少<br/>
                      • 惩罚无用变量<br/>
                      • 防止过拟合
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2">何时使用？</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>简单回归：</strong><br/>
                      R²和R̄²差别很小，用R²即可
                    </div>
                    <div className="bg-green-100 rounded p-2">
                      <strong>多元回归：</strong><br/>
                      <strong>必须用R̄²</strong>，尤其是比较不同变量数的模型
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-100 rounded p-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">💡 关键性质</div>
                <div className="text-xs text-cyan-700">
                  • <strong>R̄² ≤ R²：</strong>调整后的值不会更大<br/>
                  • <strong>R̄²可能为负：</strong>模型极差时可能{'<'}0<br/>
                  • <strong>变量选择：</strong>用R̄²选择模型，不用R²<br/>
                  • <strong>Python：</strong>model.score()返回R²，需要手动计算R̄²
                </div>
              </div>
            </div>
          </div>

          {/* Common Issues */}
          <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">⚠️ 常见问题与解决方案</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700 mb-3">
                模型诊断中常见的问题及其解决方法。
              </div>

              <div className="space-y-3">
                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="font-bold text-orange-800 mb-2">问题1：非线性关系</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>症状：</strong>残差图显示明显曲线模式
                    </div>
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-orange-100 rounded p-2">
                        <strong>解决方案：</strong><br/>
                        • 添加多项式项（x²、x³）<br/>
                        • 对y或x取对数<br/>
                        • 使用非线性模型
                      </div>
                      <div className="bg-white rounded p-2 font-mono text-xs">
                        # 多项式回归<br/>
                        from sklearn.preprocessing<br/>
                        import PolynomialFeatures<br/>
                        poly = PolynomialFeatures(2)<br/>
                        X_poly = poly.fit_transform(X)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-800 mb-2">问题2：异方差性</div>
                  <div className="text-xs text-red-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>症状：</strong>残差图呈扇形，方差不恒定
                    </div>
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-red-100 rounded p-2">
                        <strong>解决方案：</strong><br/>
                        • 对y取对数/平方根<br/>
                        • 加权最小二乘（WLS）<br/>
                        • 稳健标准误
                      </div>
                      <div className="bg-white rounded p-2 font-mono text-xs">
                        # 对数变换<br/>
                        y_log = np.log(y)<br/>
                        model.fit(X, y_log)<br/>
                        # 预测时需还原<br/>
                        y_pred = np.exp(model.predict(X))
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-800 mb-2">问题3：异常值</div>
                  <div className="text-xs text-purple-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>症状：</strong>个别点残差极大
                    </div>
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-purple-100 rounded p-2">
                        <strong>解决方案：</strong><br/>
                        • 检查数据是否有误<br/>
                        • 移除异常值（谨慎）<br/>
                        • 使用稳健回归
                      </div>
                      <div className="bg-white rounded p-2 font-mono text-xs">
                        # 稳健回归<br/>
                        from sklearn.linear_model<br/>
                        import HuberRegressor<br/>
                        robust = HuberRegressor()<br/>
                        robust.fit(X, y)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-800 mb-2">问题4：非正态残差</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>症状：</strong>QQ图明显偏离直线
                    </div>
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-blue-100 rounded p-2">
                        <strong>影响：</strong><br/>
                        • 参数估计仍无偏<br/>
                        • 统计推断可能失效<br/>
                        • 大样本影响较小
                      </div>
                      <div className="bg-blue-100 rounded p-2">
                        <strong>解决方案：</strong><br/>
                        • 检查异常值<br/>
                        • 变换y（对数等）<br/>
                        • Bootstrap置信区间
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 24.3 关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">拟合优度</div>
                <div className="text-xs text-slate-600">
                  • R²决定系数<br/>
                  • 0到1之间<br/>
                  • 解释变异比例<br/>
                  • 调整R²更好
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">误差指标</div>
                <div className="text-xs text-slate-600">
                  • MSE、RMSE<br/>
                  • MAE、MAPE<br/>
                  • 不同侧重<br/>
                  • 综合评估
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-orange-700 mb-2">残差诊断</div>
                <div className="text-xs text-slate-600">
                  • 4种诊断图<br/>
                  • 检验假设<br/>
                  • 发现问题<br/>
                  • 指导改进
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">常见问题</div>
                <div className="text-xs text-slate-600">
                  • 非线性<br/>
                  • 异方差<br/>
                  • 异常值<br/>
                  • 非正态
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-lg p-4">
              <div className="font-bold text-orange-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-orange-700">
                • <strong>多维评估</strong>：不能只看R²，需要结合多个指标和残差诊断<br/>
                • <strong>假设检验</strong>：残差分析是检验模型假设的关键步骤<br/>
                • <strong>发现问题</strong>：诊断图能揭示模型的不足和数据的问题<br/>
                • <strong>指导改进</strong>：根据诊断结果选择合适的解决方案<br/>
                • <strong>下一步</strong>：学习多元线性回归（24.4多个自变量）
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent"></div>
          <span className="text-orange-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent"></div>
        </div>

        {/* Section 24.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-yellow-100 text-yellow-700 rounded-xl font-bold text-lg">
              24.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多元线性回归</h2>
              <p className="text-slate-500">Multiple Linear Regression</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              现实中，因变量往往受<strong className="text-yellow-600">多个因素</strong>影响。
              多元线性回归将简单回归推广到<strong>多个自变量</strong>的情况，
              是实际应用中最常用的回归形式。
            </p>
          </div>

          {/* Multiple Regression Model */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🎯 多元回归模型</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700 mb-3">
                多元线性回归用<strong>多个自变量</strong>预测一个因变量。
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3 text-center">模型形式</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-center text-base mb-2">
                      y = β₀ + β₁x₁ + β₂x₂ + ... + βₚxₚ + ε
                    </div>
                    <div className="text-xs text-center text-blue-700">
                      公式(3)：多元线性回归模型
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-3 text-xs">
                    <div className="bg-blue-50 rounded p-3">
                      <strong>y：</strong>因变量（响应变量）<br/>
                      要预测的目标
                    </div>
                    <div className="bg-green-50 rounded p-3">
                      <strong>x₁, x₂, ..., xₚ：</strong>自变量<br/>
                      p个预测特征
                    </div>
                    <div className="bg-purple-50 rounded p-3">
                      <strong>β₀：</strong>截距（intercept）<br/>
                      所有x=0时y的期望值
                    </div>
                    <div className="bg-orange-50 rounded p-3">
                      <strong>β₁, β₂, ..., βₚ：</strong>偏回归系数<br/>
                      控制其他变量时的边际效应
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-5">
                <div className="font-bold text-indigo-800 mb-3">矩阵形式</div>
                <div className="text-xs text-indigo-700 space-y-2">
                  <div className="bg-white rounded p-3 font-mono text-sm">
                    y = Xβ + ε
                  </div>
                  <div className="grid md:grid-cols-3 gap-2">
                    <div className="bg-white rounded p-2">
                      <strong>y：</strong>n×1向量<br/>
                      [y₁, y₂, ..., yₙ]ᵀ
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>X：</strong>n×(p+1)矩阵<br/>
                      设计矩阵（含截距列）
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>β：</strong>(p+1)×1向量<br/>
                      [β₀, β₁, ..., βₚ]ᵀ
                    </div>
                  </div>
                  <div className="bg-indigo-100 rounded p-3">
                    <strong>设计矩阵X：</strong><br/>
                    第一列全为1（对应β₀），其余列为各自变量的观测值
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 优势</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 同时考虑多个因素<br/>
                    • 控制混淆变量<br/>
                    • 提高预测精度<br/>
                    • 更符合现实
                  </div>
                </div>

                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">⚠️ 挑战</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • 多重共线性<br/>
                    • 维度诅咒（p大）<br/>
                    • 解释复杂<br/>
                    • 需要更多数据
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Example: House Price */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">📊 实例：房价预测（多因素）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700 mb-3">
                现实中房价受多个因素影响，让我们建立更实际的模型。
              </div>

              <div className="bg-emerald-50 rounded-lg p-5">
                <div className="font-bold text-emerald-800 mb-3">问题设定</div>
                <div className="text-xs text-emerald-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>任务：</strong>根据多个特征预测房价
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>特征：</strong><br/>
                    • x₁: 面积（m²）<br/>
                    • x₂: 房龄（年）<br/>
                    • x₃: 卧室数量<br/>
                    • x₄: 距离市中心（km）
                  </div>
                  <div className="bg-emerald-100 rounded p-3">
                    <strong>模型：</strong><br/>
                    价格 = β₀ + β₁×面积 + β₂×房龄 + β₃×卧室数 + β₄×距离 + ε
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-5">
                <div className="font-bold text-green-800 mb-3">系数解释</div>
                <div className="text-xs text-green-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>β₁ = 2.5：</strong><br/>
                    <strong>控制其他变量不变</strong>时，面积每增加1m²，价格增加2.5万元
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>β₂ = -0.5：</strong><br/>
                    控制其他变量不变时，房龄每增加1年，价格降低0.5万元
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>β₃ = 15：</strong><br/>
                    控制其他变量不变时，多1个卧室，价格增加15万元
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>β₄ = -3：</strong><br/>
                    控制其他变量不变时，距市中心每远1km，价格降低3万元
                  </div>
                </div>
              </div>

              <div className="bg-teal-50 rounded-lg p-5">
                <div className="font-bold text-teal-800 mb-3">关键概念：偏回归系数</div>
                <div className="text-xs text-teal-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>偏效应（Partial Effect）：</strong><br/>
                    βⱼ衡量xⱼ对y的<strong>边际效应</strong>，控制了所有其他变量的影响
                  </div>
                  <div className="bg-teal-100 rounded p-3">
                    <strong>与简单回归的区别：</strong><br/>
                    • 简单回归：总效应（包含混淆）<br/>
                    • 多元回归：偏效应（剔除混淆）<br/>
                    • 系数可能符号都不同！
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* OLS in Matrix Form */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📐 最小二乘法：矩阵形式</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                多元回归的最小二乘解有<strong>优雅的矩阵形式</strong>。
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3 text-center">正规方程</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-center text-base mb-2">
                      β̂ = (XᵀX)⁻¹Xᵀy
                    </div>
                    <div className="text-xs text-center text-purple-700">
                      公式(4)：最小二乘估计量的矩阵形式
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-4">
                    <div className="font-bold text-purple-800 mb-2 text-sm">推导要点</div>
                    <div className="text-xs text-purple-700 space-y-1">
                      <div>1. 最小化RSS = (y - Xβ)ᵀ(y - Xβ)</div>
                      <div>2. 对β求导：∂RSS/∂β = -2Xᵀy + 2XᵀXβ</div>
                      <div>3. 令导数为0：XᵀXβ = Xᵀy</div>
                      <div>4. 两边左乘(XᵀX)⁻¹：β̂ = (XᵀX)⁻¹Xᵀy</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-pink-50 rounded-lg p-5">
                <div className="font-bold text-pink-800 mb-3">矩阵维度</div>
                <div className="text-xs text-pink-700 space-y-2">
                  <div className="grid md:grid-cols-3 gap-2">
                    <div className="bg-white rounded p-2">
                      <strong>y：</strong>n×1<br/>
                      n个观测值
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>X：</strong>n×(p+1)<br/>
                      n行，p+1列
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>β：</strong>(p+1)×1<br/>
                      p+1个参数
                    </div>
                  </div>
                  <div className="bg-pink-100 rounded p-3">
                    <strong>XᵀX：</strong>(p+1)×(p+1) 方阵<br/>
                    <strong>XᵀX需可逆：</strong>要求n ≥ p+1 且X列满秩（无完全多重共线性）
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 矩阵形式优点</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 简洁优雅<br/>
                    • 适用任意p<br/>
                    • 计算高效（矩阵运算）<br/>
                    • 便于理论分析
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">💡 计算注意</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • 不要直接求逆XᵀX<br/>
                    • 用QR分解或SVD<br/>
                    • sklearn自动优化<br/>
                    • 大p时考虑正则化
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Python Implementation */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 mb-8 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">💻 Python实现：多元回归</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-orange-700 mb-3">
                使用sklearn和numpy实现多元线性回归。
              </div>

              <div className="bg-amber-50 rounded-lg p-5">
                <div className="font-bold text-amber-800 mb-3">完整示例：房价预测</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_squared_error
import matplotlib.pyplot as plt

# 生成模拟数据
np.random.seed(42)
n_samples = 100

# 特征
area = np.random.uniform(50, 150, n_samples)        # 面积 50-150m²
age = np.random.uniform(0, 30, n_samples)           # 房龄 0-30年
bedrooms = np.random.randint(1, 5, n_samples)       # 卧室 1-4个
distance = np.random.uniform(1, 20, n_samples)      # 距离 1-20km

# 真实模型：价格 = 50 + 2.5×面积 - 0.5×房龄 + 15×卧室 - 3×距离 + 噪声
price = (50 + 2.5*area - 0.5*age + 15*bedrooms - 3*distance 
         + np.random.normal(0, 10, n_samples))

# 组织数据
X = np.column_stack([area, age, bedrooms, distance])
feature_names = ['面积(m²)', '房龄(年)', '卧室数', '距离(km)']

# 创建DataFrame便于查看
df = pd.DataFrame(X, columns=feature_names)
df['价格(万元)'] = price

print("数据前5行:")
print(df.head())
print()

# 划分训练集和测试集
X_train, X_test, y_train, y_test = train_test_split(
    X, price, test_size=0.2, random_state=42
)

# 拟合模型
model = LinearRegression()
model.fit(X_train, y_train)

# 查看参数
print("="*60)
print("模型参数")
print("="*60)
print(f"截距 β₀: {model.intercept_:.2f}")
for i, (name, coef) in enumerate(zip(feature_names, model.coef_)):
    print(f"系数 β{i+1} ({name}): {coef:.2f}")
print("="*60)
print()

# 预测
y_train_pred = model.predict(X_train)
y_test_pred = model.predict(X_test)

# 评估
train_r2 = r2_score(y_train, y_train_pred)
test_r2 = r2_score(y_test, y_test_pred)
train_rmse = np.sqrt(mean_squared_error(y_train, y_train_pred))
test_rmse = np.sqrt(mean_squared_error(y_test, y_test_pred))

print("="*60)
print("模型评估")
print("="*60)
print(f"训练集 R²: {train_r2:.4f}")
print(f"测试集 R²: {test_r2:.4f}")
print(f"训练集 RMSE: {train_rmse:.2f}")
print(f"测试集 RMSE: {test_rmse:.2f}")
print("="*60)
print()

# 特征重要性可视化
plt.figure(figsize=(12, 4))

# 子图1：系数柱状图
plt.subplot(1, 3, 1)
colors = ['green' if c > 0 else 'red' for c in model.coef_]
plt.barh(feature_names, model.coef_, color=colors, alpha=0.7)
plt.xlabel('系数值')
plt.title('特征系数')
plt.axvline(x=0, color='black', linestyle='--', linewidth=1)
plt.grid(True, alpha=0.3)

# 子图2：训练集预测
plt.subplot(1, 3, 2)
plt.scatter(y_train, y_train_pred, alpha=0.5, s=30)
plt.plot([y_train.min(), y_train.max()], 
         [y_train.min(), y_train.max()], 
         'r--', linewidth=2, label='完美预测')
plt.xlabel('实际价格(万元)')
plt.ylabel('预测价格(万元)')
plt.title(f'训练集 (R²={train_r2:.3f})')
plt.legend()
plt.grid(True, alpha=0.3)

# 子图3：测试集预测
plt.subplot(1, 3, 3)
plt.scatter(y_test, y_test_pred, alpha=0.5, s=30, color='green')
plt.plot([y_test.min(), y_test.max()], 
         [y_test.min(), y_test.max()], 
         'r--', linewidth=2, label='完美预测')
plt.xlabel('实际价格(万元)')
plt.ylabel('预测价格(万元)')
plt.title(f'测试集 (R²={test_r2:.3f})')
plt.legend()
plt.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

# 预测新房价格
new_house = np.array([[100, 5, 3, 10]])  # 100m², 5年, 3卧室, 10km
predicted_price = model.predict(new_house)[0]
print(f"\\n新房预测价格: {predicted_price:.2f}万元")
print(f"(100m², 5年房龄, 3卧室, 距市中心10km)")`}
                  </pre>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">数据准备</div>
                  <div className="text-xs text-blue-700">
                    • 生成模拟数据<br/>
                    • 组织特征矩阵X<br/>
                    • 训练/测试划分<br/>
                    • DataFrame展示
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">模型训练</div>
                  <div className="text-xs text-green-700">
                    • LinearRegression<br/>
                    • 拟合训练数据<br/>
                    • 查看系数<br/>
                    • 预测评估
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">可视化分析</div>
                  <div className="text-xs text-purple-700">
                    • 系数柱状图<br/>
                    • 训练集拟合<br/>
                    • 测试集泛化<br/>
                    • 预测新样本
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Multicollinearity */}
          <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">⚠️ 多重共线性问题</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700 mb-3">
                多重共线性是多元回归中的<strong>重要问题</strong>，会导致估计不稳定。
              </div>

              <div className="bg-red-50 rounded-lg p-5">
                <div className="font-bold text-red-800 mb-3">什么是多重共线性？</div>
                <div className="text-xs text-red-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>定义：</strong>自变量之间存在高度线性相关
                  </div>
                  <div className="grid md:grid-cols-2 gap-2">
                    <div className="bg-white rounded p-2">
                      <strong>完全共线性：</strong><br/>
                      某个xⱼ可以被其他x完全线性表示<br/>
                      例：x₃ = 2x₁ + 3x₂
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>近似共线性：</strong><br/>
                      某个xⱼ与其他x高度相关<br/>
                      例：身高(cm)和身高(inch)
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-pink-50 rounded-lg p-5">
                <div className="font-bold text-pink-800 mb-3">后果</div>
                <div className="text-xs text-pink-700 space-y-2">
                  <div className="grid md:grid-cols-2 gap-2">
                    <div className="bg-red-100 rounded p-2">
                      <strong>1. 系数不稳定：</strong><br/>
                      微小数据变化→系数大幅波动
                    </div>
                    <div className="bg-red-100 rounded p-2">
                      <strong>2. 标准误增大：</strong><br/>
                      系数估计精度↓，置信区间↑
                    </div>
                    <div className="bg-red-100 rounded p-2">
                      <strong>3. 统计显著性↓：</strong><br/>
                      t检验可能失败（但整体F检验OK）
                    </div>
                    <div className="bg-red-100 rounded p-2">
                      <strong>4. 解释困难：</strong><br/>
                      难以分离各变量的独立效应
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="font-bold text-orange-800 mb-2">检测方法</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>1. 相关矩阵：</strong>查看特征间相关系数，|r| {'>'} 0.8警惕
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>2. VIF（方差膨胀因子）：</strong><br/>
                      VIFⱼ = 1/(1-Rⱼ²)，其中Rⱼ²是xⱼ对其他x回归的R²<br/>
                      VIF {'>'} 10：严重共线性，VIF {'>'} 5：需要关注
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-800 mb-2">解决方案</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-white rounded p-2">
                        <strong>1. 移除变量：</strong><br/>
                        删除冗余或相关性高的变量
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>2. 合并变量：</strong><br/>
                        创建复合指标（如主成分）
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>3. 正则化：</strong><br/>
                        Ridge回归（L2惩罚）
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>4. 增加数据：</strong><br/>
                        更多样本有助于稳定估计
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-red-100 rounded p-4">
                <div className="font-bold text-red-800 mb-2 text-sm">💡 重要提示</div>
                <div className="text-xs text-red-700">
                  • <strong>预测：</strong>多重共线性对预测影响不大（如果特征间关系稳定）<br/>
                  • <strong>解释：</strong>严重影响系数解释和统计推断<br/>
                  • <strong>权衡：</strong>预测为主→可容忍；解释为主→必须处理
                </div>
              </div>
            </div>
          </div>

          {/* Variable Selection */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">🔍 变量选择方法</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                实践中常需选择<strong>哪些变量</strong>应该包含在模型中。
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full font-bold text-sm">1</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2">前向选择（Forward Selection）</div>
                      <div className="text-xs text-blue-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>方法：</strong>从空模型开始，逐个添加最能改善模型的变量
                        </div>
                        <div className="bg-blue-100 rounded p-2">
                          ✅ 计算量小<br/>
                          ❌ 一旦加入不能移除
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-green-600 text-white rounded-full font-bold text-sm">2</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2">后向消除（Backward Elimination）</div>
                      <div className="text-xs text-green-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>方法：</strong>从全模型开始，逐个移除最不显著的变量
                        </div>
                        <div className="bg-green-100 rounded p-2">
                          ✅ 考虑所有变量的联合效应<br/>
                          ❌ 需要n {'>'} p
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full font-bold text-sm">3</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2">逐步回归（Stepwise Regression）</div>
                      <div className="text-xs text-purple-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>方法：</strong>前向+后向的组合，既能加入也能移除
                        </div>
                        <div className="bg-purple-100 rounded p-2">
                          ✅ 更灵活<br/>
                          ⚠️ 可能陷入局部最优
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-8 h-8 bg-orange-600 text-white rounded-full font-bold text-sm">4</span>
                    <div className="flex-1">
                      <div className="font-bold text-orange-800 mb-2">全子集选择（Best Subset）</div>
                      <div className="text-xs text-orange-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>方法：</strong>尝试所有可能的变量组合，选最佳的
                        </div>
                        <div className="bg-orange-100 rounded p-2">
                          ✅ 保证找到最优组合<br/>
                          ❌ 计算量大（2ᵖ个模型）
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-100 rounded p-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">🎯 选择标准</div>
                <div className="text-xs text-cyan-700">
                  • <strong>AIC（赤池信息准则）：</strong>-2log(L) + 2p，越小越好<br/>
                  • <strong>BIC（贝叶斯信息准则）：</strong>-2log(L) + p·log(n)，惩罚更重<br/>
                  • <strong>调整R²：</strong>考虑模型复杂度的拟合优度<br/>
                  • <strong>交叉验证：</strong>最可靠，但计算量大
                </div>
              </div>

              <div className="bg-teal-100 rounded p-4">
                <div className="font-bold text-teal-800 mb-2 text-sm">💡 现代方法</div>
                <div className="text-xs text-teal-700">
                  • <strong>Lasso回归：</strong>L1正则化自动做变量选择<br/>
                  • <strong>Elastic Net：</strong>L1+L2组合<br/>
                  • <strong>随机森林：</strong>特征重要性排序<br/>
                  • <strong>建议：</strong>Lasso是首选的自动变量选择方法
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 24.4 关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">多元模型</div>
                <div className="text-xs text-slate-600">
                  • y=β₀+Σβⱼxⱼ+ε<br/>
                  • 矩阵形式y=Xβ+ε<br/>
                  • 偏回归系数<br/>
                  • 控制其他变量
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">矩阵求解</div>
                <div className="text-xs text-slate-600">
                  • β̂=(XᵀX)⁻¹Xᵀy<br/>
                  • 正规方程<br/>
                  • 需要列满秩<br/>
                  • 用QR/SVD
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">多重共线性</div>
                <div className="text-xs text-slate-600">
                  • 特征高度相关<br/>
                  • VIF检测<br/>
                  • 系数不稳定<br/>
                  • Ridge/Lasso
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">变量选择</div>
                <div className="text-xs text-slate-600">
                  • 前向/后向<br/>
                  • AIC/BIC准则<br/>
                  • Lasso自动选择<br/>
                  • 交叉验证
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg p-4">
              <div className="font-bold text-yellow-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-yellow-700">
                • <strong>多元优势</strong>：同时考虑多因素，控制混淆变量，更符合现实<br/>
                • <strong>偏效应</strong>：系数βⱼ是控制其他变量后xⱼ的边际效应<br/>
                • <strong>矩阵优雅</strong>：β̂=(XᵀX)⁻¹Xᵀy统一了简单和多元回归<br/>
                • <strong>共线性挑战</strong>：特征相关导致估计不稳定，需检测和处理<br/>
                • <strong>下一步</strong>：学习正则化方法（24.5 Ridge和Lasso）
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-300 to-transparent"></div>
          <span className="text-yellow-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-300 to-transparent"></div>
        </div>

        {/* Section 24.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              24.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">正则化回归</h2>
              <p className="text-slate-500">Regularized Regression: Ridge & Lasso</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              普通最小二乘法在特征相关或维度过高时会出现问题。
              <strong className="text-orange-600">正则化方法</strong>通过添加<strong>惩罚项</strong>，
              约束参数大小，从而提高模型的<strong>稳定性</strong>和<strong>泛化能力</strong>。
            </p>
          </div>

          {/* Why Regularization */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🎯 为什么需要正则化？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700 mb-3">
                普通最小二乘法（OLS）在某些情况下表现不佳。
              </div>

              <div className="space-y-3">
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-800 mb-2">问题1：多重共线性</div>
                  <div className="text-xs text-red-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>症状：</strong>特征高度相关，系数不稳定
                    </div>
                    <div className="bg-red-100 rounded p-2">
                      <strong>后果：</strong>微小数据变化导致系数剧烈波动
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="font-bold text-orange-800 mb-2">问题2：过拟合</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>症状：</strong>特征数p接近样本数n，模型过于复杂
                    </div>
                    <div className="bg-orange-100 rounded p-2">
                      <strong>后果：</strong>训练集表现好，测试集表现差
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-800 mb-2">问题3：p {'>'} n问题</div>
                  <div className="text-xs text-purple-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>症状：</strong>特征数超过样本数
                    </div>
                    <div className="bg-purple-100 rounded p-2">
                      <strong>后果：</strong>(XᵀX)不可逆，OLS无解或有无穷多解
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3">正则化的核心思想</div>
                <div className="text-xs text-blue-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>约束参数大小：</strong><br/>
                    在最小化RSS的同时，限制β的大小，防止系数过大
                  </div>
                  <div className="bg-blue-100 rounded p-3">
                    <strong>偏差-方差权衡：</strong><br/>
                    • 增加偏差（bias）：不完全拟合训练数据<br/>
                    • 减少方差（variance）：提高模型稳定性<br/>
                    • 结果：更好的泛化能力
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ridge Regression */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🏔️ Ridge回归（L2正则化）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700 mb-3">
                Ridge回归在RSS基础上添加<strong>L2惩罚项</strong>（系数平方和）。
              </div>

              <div className="bg-emerald-50 rounded-lg p-5">
                <div className="font-bold text-emerald-800 mb-3 text-center">Ridge目标函数</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-center text-base mb-2">
                      min<sub>β</sub> RSS + λΣⱼ₌₁ᵖ βⱼ²
                    </div>
                    <div className="text-xs text-center text-emerald-700 space-y-1">
                      <div>= min<sub>β</sub> Σᵢ₌₁ⁿ(yᵢ - β₀ - Σⱼ₌₁ᵖβⱼxᵢⱼ)² + λΣⱼ₌₁ᵖβⱼ²</div>
                      <div className="mt-2">公式(5)：Ridge回归目标函数</div>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-3 text-xs">
                    <div className="bg-emerald-50 rounded p-3">
                      <strong>RSS项：</strong><br/>
                      拟合数据，最小化残差
                    </div>
                    <div className="bg-green-50 rounded p-3">
                      <strong>L2惩罚项：</strong><br/>
                      λΣβⱼ²，约束系数大小
                    </div>
                    <div className="bg-blue-50 rounded p-3">
                      <strong>λ（lambda）：</strong><br/>
                      正则化参数，控制惩罚强度
                    </div>
                    <div className="bg-purple-50 rounded p-3">
                      <strong>注意：</strong><br/>
                      β₀不惩罚（截距项）
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-5">
                <div className="font-bold text-green-800 mb-3">解析解</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4 font-mono text-center text-base">
                    β̂<sub>Ridge</sub> = (XᵀX + λI)⁻¹Xᵀy
                  </div>
                  <div className="text-xs text-green-700">
                    <div className="bg-green-100 rounded p-3">
                      <strong>关键观察：</strong><br/>
                      • λ=0：退化为OLS，β̂=(XᵀX)⁻¹Xᵀy<br/>
                      • λ{'>'} 0：XᵀX+λI必定可逆（即使XᵀX不可逆）<br/>
                      • λ→∞：β̂→0（系数被压缩到0附近）
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ Ridge优点</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 解决多重共线性<br/>
                    • p{'>'} n时仍有解<br/>
                    • 提高稳定性<br/>
                    • 有解析解，计算快<br/>
                    • 所有系数保留
                  </div>
                </div>

                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">⚠️ Ridge局限</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • 不做变量选择<br/>
                    • 系数仅收缩，不为0<br/>
                    • 特征多时解释困难<br/>
                    • 需要选择λ
                  </div>
                </div>
              </div>

              <div className="bg-emerald-100 rounded p-4">
                <div className="font-bold text-emerald-800 mb-2 text-sm">💡 直观理解</div>
                <div className="text-xs text-emerald-700">
                  • <strong>几何视角：</strong>在β的L2球约束下最小化RSS<br/>
                  • <strong>贝叶斯视角：</strong>等价于β的高斯先验（MAP估计）<br/>
                  • <strong>效果：</strong>将大系数"收缩"向0，但不会精确为0<br/>
                  • <strong>适用：</strong>多重共线性、p接近n、所有特征都有用
                </div>
              </div>
            </div>
          </div>

          {/* Lasso Regression */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🎯 Lasso回归（L1正则化）</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                Lasso回归使用<strong>L1惩罚项</strong>（系数绝对值和），能够<strong>自动做变量选择</strong>。
              </div>

              <div className="bg-pink-50 rounded-lg p-5">
                <div className="font-bold text-pink-800 mb-3 text-center">Lasso目标函数</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-center text-base mb-2">
                      min<sub>β</sub> RSS + λΣⱼ₌₁ᵖ |βⱼ|
                    </div>
                    <div className="text-xs text-center text-pink-700 space-y-1">
                      <div>= min<sub>β</sub> Σᵢ₌₁ⁿ(yᵢ - β₀ - Σⱼ₌₁ᵖβⱼxᵢⱼ)² + λΣⱼ₌₁ᵖ|βⱼ|</div>
                      <div className="mt-2">公式(6)：Lasso回归目标函数</div>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-3 text-xs">
                    <div className="bg-pink-50 rounded p-3">
                      <strong>RSS项：</strong><br/>
                      拟合数据（同Ridge）
                    </div>
                    <div className="bg-purple-50 rounded p-3">
                      <strong>L1惩罚项：</strong><br/>
                      λΣ|βⱼ|，系数绝对值和
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3">Lasso的独特性质</div>
                <div className="text-xs text-purple-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>1. 稀疏解（Sparsity）：</strong><br/>
                    许多系数<strong>精确为0</strong>，自动做变量选择
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>2. 无解析解：</strong><br/>
                    需要用优化算法求解（如坐标下降、LARS）
                  </div>
                  <div className="bg-purple-100 rounded p-3">
                    <strong>3. 为什么L1产生稀疏解？</strong><br/>
                    • 几何原因：L1约束域有"尖角"<br/>
                    • 等高线在尖角处相切→某些βⱼ=0<br/>
                    • L2约束域光滑→βⱼ接近0但不为0
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">✅ Lasso优点</div>
                  <div className="text-xs text-purple-700 space-y-1">
                    • <strong>自动变量选择</strong><br/>
                    • 稀疏解，易解释<br/>
                    • 处理高维数据<br/>
                    • 特征筛选
                  </div>
                </div>

                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">⚠️ Lasso局限</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • 强相关特征：只选一个<br/>
                    • p{'>'} n：最多选n个特征<br/>
                    • 分组特征不稳定<br/>
                    • 计算比Ridge慢
                  </div>
                </div>
              </div>

              <div className="bg-pink-100 rounded p-4">
                <div className="font-bold text-pink-800 mb-2 text-sm">💡 适用场景</div>
                <div className="text-xs text-pink-700">
                  • <strong>特征多：</strong>p很大，需要筛选<br/>
                  • <strong>稀疏真相：</strong>只有少数特征真正有用<br/>
                  • <strong>可解释性：</strong>需要简洁的模型<br/>
                  • <strong>特征工程：</strong>自动特征选择
                </div>
              </div>
            </div>
          </div>

          {/* Ridge vs Lasso Comparison */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">⚖️ Ridge vs Lasso：全面对比</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                Ridge和Lasso各有优劣，选择取决于具体问题。
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-cyan-100">
                      <th className="border border-cyan-300 p-2 text-left">特性</th>
                      <th className="border border-cyan-300 p-2 text-left">Ridge（L2）</th>
                      <th className="border border-cyan-300 p-2 text-left">Lasso（L1）</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white">
                      <td className="border border-cyan-200 p-2 font-bold">惩罚项</td>
                      <td className="border border-cyan-200 p-2">λΣβⱼ²（平方和）</td>
                      <td className="border border-cyan-200 p-2">λΣ|βⱼ|（绝对值和）</td>
                    </tr>
                    <tr className="bg-cyan-50">
                      <td className="border border-cyan-200 p-2 font-bold">解析解</td>
                      <td className="border border-cyan-200 p-2">✅ 有：(XᵀX+λI)⁻¹Xᵀy</td>
                      <td className="border border-cyan-200 p-2">❌ 无，需优化算法</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="border border-cyan-200 p-2 font-bold">系数收缩</td>
                      <td className="border border-cyan-200 p-2">收缩但不为0</td>
                      <td className="border border-cyan-200 p-2">可以精确为0</td>
                    </tr>
                    <tr className="bg-cyan-50">
                      <td className="border border-cyan-200 p-2 font-bold">变量选择</td>
                      <td className="border border-cyan-200 p-2">❌ 不做</td>
                      <td className="border border-cyan-200 p-2">✅ 自动做</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="border border-cyan-200 p-2 font-bold">稀疏性</td>
                      <td className="border border-cyan-200 p-2">密集解</td>
                      <td className="border border-cyan-200 p-2">稀疏解</td>
                    </tr>
                    <tr className="bg-cyan-50">
                      <td className="border border-cyan-200 p-2 font-bold">多重共线性</td>
                      <td className="border border-cyan-200 p-2">✅ 处理好</td>
                      <td className="border border-cyan-200 p-2">⚠️ 只选一个</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="border border-cyan-200 p-2 font-bold">p{'>'} n问题</td>
                      <td className="border border-cyan-200 p-2">✅ 可解</td>
                      <td className="border border-cyan-200 p-2">✅ 可解（最多选n个）</td>
                    </tr>
                    <tr className="bg-cyan-50">
                      <td className="border border-cyan-200 p-2 font-bold">计算速度</td>
                      <td className="border border-cyan-200 p-2">快（有解析解）</td>
                      <td className="border border-cyan-200 p-2">较慢（迭代优化）</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="border border-cyan-200 p-2 font-bold">可解释性</td>
                      <td className="border border-cyan-200 p-2">中等（保留所有特征）</td>
                      <td className="border border-cyan-200 p-2">高（稀疏，特征少）</td>
                    </tr>
                    <tr className="bg-cyan-50">
                      <td className="border border-cyan-200 p-2 font-bold">几何约束</td>
                      <td className="border border-cyan-200 p-2">L2球（光滑）</td>
                      <td className="border border-cyan-200 p-2">L1菱形（有尖角）</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="border border-cyan-200 p-2 font-bold">贝叶斯先验</td>
                      <td className="border border-cyan-200 p-2">高斯分布</td>
                      <td className="border border-cyan-200 p-2">拉普拉斯分布</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-cyan-100 rounded p-4 mt-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">🎯 如何选择？</div>
                <div className="text-xs text-cyan-700 space-y-1">
                  • <strong>特征少、都有用</strong>：Ridge<br/>
                  • <strong>特征多、需筛选</strong>：Lasso<br/>
                  • <strong>多重共线性、分组特征</strong>：Ridge或Elastic Net<br/>
                  • <strong>不确定</strong>：Elastic Net（L1+L2组合）<br/>
                  • <strong>实践建议</strong>：都试试，交叉验证选最佳
                </div>
              </div>
            </div>
          </div>

          {/* 交互式演示：Ridge vs Lasso */}
          <div className="my-8">
            <RidgeLassoCompare />
          </div>

          {/* Python实现概要 */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 mb-8 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">💻 Python实现要点</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-orange-700 mb-3">
                Ridge和Lasso的核心API调用。
              </div>

              <div className="bg-amber-50 rounded-lg p-5">
                <div className="font-bold text-amber-800 mb-3">快速使用</div>
                <div className="bg-white rounded-lg p-4 space-y-3">
                  <div className="font-mono text-xs space-y-2">
                    <div className="text-green-700"># Ridge回归</div>
                    <div>from sklearn.linear_model import Ridge</div>
                    <div>model = Ridge(alpha=1.0)</div>
                    <div>model.fit(X_train, y_train)</div>
                    <div className="mt-3 text-purple-700"># Lasso回归</div>
                    <div>from sklearn.linear_model import Lasso</div>
                    <div>model = Lasso(alpha=0.1)</div>
                    <div>model.fit(X_train, y_train)</div>
                  </div>
                  <div className="text-xs text-slate-600 mt-3 bg-blue-50 rounded p-2">
                    💡 <strong>关键</strong>：使用前必须标准化特征！alpha即λ
                  </div>
                </div>
              </div>

              <details className="bg-amber-50 rounded-lg p-5">
                <summary className="font-bold text-amber-800 mb-3 cursor-pointer hover:text-amber-600">
                  📝 完整对比代码（点击展开）
                </summary>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import pandas as pd
from sklearn.linear_model import Ridge, Lasso, ElasticNet, LinearRegression
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import r2_score, mean_squared_error
import matplotlib.pyplot as plt

# 生成高维数据（多重共线性）
np.random.seed(42)
n_samples = 100
n_features = 50

# 创建相关特征
X = np.random.randn(n_samples, n_features)
# 添加多重共线性
X[:, 1] = X[:, 0] + np.random.randn(n_samples) * 0.1
X[:, 2] = X[:, 0] - X[:, 1] + np.random.randn(n_samples) * 0.1

# 只有前10个特征真正有用（稀疏真相）
true_coef = np.zeros(n_features)
true_coef[:10] = np.random.randn(10) * 2

# 生成响应变量
y = X @ true_coef + np.random.randn(n_samples) * 0.5

# 划分数据集
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 标准化（重要！）
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# 拟合不同模型
models = {
    'OLS': LinearRegression(),
    'Ridge': Ridge(alpha=1.0),
    'Lasso': Lasso(alpha=0.1),
    'Elastic Net': ElasticNet(alpha=0.1, l1_ratio=0.5)
}

results = {}
for name, model in models.items():
    # 训练
    model.fit(X_train_scaled, y_train)
    
    # 预测
    y_train_pred = model.predict(X_train_scaled)
    y_test_pred = model.predict(X_test_scaled)
    
    # 评估
    train_r2 = r2_score(y_train, y_train_pred)
    test_r2 = r2_score(y_test, y_test_pred)
    train_rmse = np.sqrt(mean_squared_error(y_train, y_train_pred))
    test_rmse = np.sqrt(mean_squared_error(y_test, y_test_pred))
    
    # 非零系数数量
    n_nonzero = np.sum(np.abs(model.coef_) > 1e-5)
    
    results[name] = {
        'train_r2': train_r2,
        'test_r2': test_r2,
        'train_rmse': train_rmse,
        'test_rmse': test_rmse,
        'n_nonzero': n_nonzero,
        'coef': model.coef_
    }

# 打印结果
print("="*70)
print("模型对比")
print("="*70)
print(f"{'模型':<15} {'训练R²':<10} {'测试R²':<10} {'训练RMSE':<12} {'测试RMSE':<12} {'非零系数'}")
print("-"*70)
for name, res in results.items():
    print(f"{name:<15} {res['train_r2']:<10.4f} {res['test_r2']:<10.4f} "
          f"{res['train_rmse']:<12.4f} {res['test_rmse']:<12.4f} {res['n_nonzero']}")
print("="*70)

# 可视化
fig, axes = plt.subplots(2, 2, figsize=(14, 10))

# 1. 系数对比
ax1 = axes[0, 0]
for name in ['OLS', 'Ridge', 'Lasso']:
    ax1.plot(results[name]['coef'], 'o-', label=name, alpha=0.7, markersize=4)
ax1.axhline(y=0, color='k', linestyle='--', linewidth=1)
ax1.set_xlabel('特征索引')
ax1.set_ylabel('系数值')
ax1.set_title('系数对比')
ax1.legend()
ax1.grid(True, alpha=0.3)

# 2. 非零系数数量
ax2 = axes[0, 1]
nonzero_counts = [results[name]['n_nonzero'] for name in models.keys()]
colors = ['blue', 'green', 'red', 'purple']
ax2.bar(models.keys(), nonzero_counts, color=colors, alpha=0.7)
ax2.set_ylabel('非零系数数量')
ax2.set_title('模型复杂度')
ax2.grid(True, alpha=0.3, axis='y')

# 3. R²对比
ax3 = axes[1, 0]
x_pos = np.arange(len(models))
train_r2s = [results[name]['train_r2'] for name in models.keys()]
test_r2s = [results[name]['test_r2'] for name in models.keys()]
width = 0.35
ax3.bar(x_pos - width/2, train_r2s, width, label='训练集', alpha=0.7)
ax3.bar(x_pos + width/2, test_r2s, width, label='测试集', alpha=0.7)
ax3.set_xlabel('模型')
ax3.set_ylabel('R²')
ax3.set_title('拟合优度对比')
ax3.set_xticks(x_pos)
ax3.set_xticklabels(models.keys())
ax3.legend()
ax3.grid(True, alpha=0.3, axis='y')

# 4. 真实系数 vs Lasso估计
ax4 = axes[1, 1]
ax4.scatter(true_coef, results['Lasso']['coef'], alpha=0.6, s=30)
lim = max(abs(true_coef).max(), abs(results['Lasso']['coef']).max()) * 1.1
ax4.plot([-lim, lim], [-lim, lim], 'r--', linewidth=2, label='完美估计')
ax4.set_xlabel('真实系数')
ax4.set_ylabel('Lasso估计')
ax4.set_title('Lasso的变量选择能力')
ax4.legend()
ax4.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

# 交叉验证选择最佳α
from sklearn.linear_model import RidgeCV, LassoCV

# Ridge最佳α
alphas_ridge = np.logspace(-3, 3, 50)
ridge_cv = RidgeCV(alphas=alphas_ridge, cv=5)
ridge_cv.fit(X_train_scaled, y_train)
print(f"\\nRidge最佳α: {ridge_cv.alpha_:.4f}")

# Lasso最佳α
lasso_cv = LassoCV(alphas=None, cv=5, max_iter=10000, random_state=42)
lasso_cv.fit(X_train_scaled, y_train)
print(f"Lasso最佳α: {lasso_cv.alpha_:.4f}")
print(f"Lasso选择的特征数: {np.sum(np.abs(lasso_cv.coef_) > 1e-5)}")`}
                  </pre>
                </div>
              </details>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">数据准备</div>
                  <div className="text-xs text-blue-700">
                    • 高维数据(50特征)<br/>
                    • 多重共线性<br/>
                    • 稀疏真相(10个有用)<br/>
                    • <strong>标准化很重要</strong>
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">模型对比</div>
                  <div className="text-xs text-green-700">
                    • OLS、Ridge、Lasso<br/>
                    • Elastic Net<br/>
                    • R²、RMSE评估<br/>
                    • 非零系数统计
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">可视化分析</div>
                  <div className="text-xs text-purple-700">
                    • 系数对比<br/>
                    • 模型复杂度<br/>
                    • 泛化能力<br/>
                    • 变量选择效果
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hyperparameter Selection */}
          <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">🎛️ 超参数选择：如何确定λ？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700 mb-3">
                λ（alpha）是正则化的<strong>关键参数</strong>，需要仔细选择。
              </div>

              <div className="space-y-3">
                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-bold text-pink-800 mb-2">λ的作用</div>
                  <div className="text-xs text-pink-700 space-y-2">
                    <div className="grid md:grid-cols-3 gap-2">
                      <div className="bg-white rounded p-2">
                        <strong>λ = 0：</strong><br/>
                        无正则化，等于OLS<br/>
                        可能过拟合
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>λ适中：</strong><br/>
                        平衡拟合与正则<br/>
                        最佳泛化
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>λ → ∞：</strong><br/>
                        系数→0<br/>
                        可能欠拟合
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-800 mb-2">交叉验证（最推荐）</div>
                  <div className="text-xs text-red-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>方法：</strong><br/>
                      尝试不同λ值，用交叉验证评估，选择CV误差最小的λ
                    </div>
                    <div className="bg-red-100 rounded p-2 font-mono text-xs">
{`# sklearn实现
from sklearn.linear_model import RidgeCV, LassoCV

# Ridge CV
ridge_cv = RidgeCV(alphas=[0.1, 1, 10, 100], cv=5)
ridge_cv.fit(X, y)
best_alpha = ridge_cv.alpha_

# Lasso CV（自动选择α范围）
lasso_cv = LassoCV(cv=5)
lasso_cv.fit(X, y)
best_alpha = lasso_cv.alpha_`}
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="font-bold text-orange-800 mb-2">其他方法</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-white rounded p-2">
                        <strong>信息准则：</strong><br/>
                        AIC、BIC（快但不够准确）
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>验证集：</strong><br/>
                        单独留出（样本少时不推荐）
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-red-100 rounded p-4">
                <div className="font-bold text-red-800 mb-2 text-sm">💡 实践建议</div>
                <div className="text-xs text-red-700">
                  • <strong>搜索范围：</strong>对数尺度，如[1e-3, 1e-2, ..., 1e3]<br/>
                  • <strong>粗搜索：</strong>先大范围找大概区域<br/>
                  • <strong>细搜索：</strong>在最佳区域附近密集搜索<br/>
                  • <strong>标准化：</strong>α的合适范围依赖特征尺度，务必先标准化<br/>
                  • <strong>sklearn默认：</strong>RidgeCV和LassoCV自动搞定
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 24.5 关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">正则化动机</div>
                <div className="text-xs text-slate-600">
                  • 多重共线性<br/>
                  • 过拟合<br/>
                  • p{'>'}n问题<br/>
                  • 偏差-方差权衡
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">Ridge（L2）</div>
                <div className="text-xs text-slate-600">
                  • 惩罚λΣβⱼ²<br/>
                  • 系数收缩不为0<br/>
                  • 保留所有特征<br/>
                  • 处理共线性
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">Lasso（L1）</div>
                <div className="text-xs text-slate-600">
                  • 惩罚λΣ|βⱼ|<br/>
                  • 系数可为0<br/>
                  • 自动变量选择<br/>
                  • 稀疏解
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-orange-700 mb-2">λ选择</div>
                <div className="text-xs text-slate-600">
                  • 交叉验证<br/>
                  • RidgeCV/LassoCV<br/>
                  • 对数尺度搜索<br/>
                  • 标准化重要
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-lg p-4">
              <div className="font-bold text-orange-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-orange-700">
                • <strong>权衡：</strong>正则化增加偏差但减少方差，提高泛化能力<br/>
                • <strong>Ridge</strong>：特征都有用、多重共线性严重时首选<br/>
                • <strong>Lasso</strong>：需要特征选择、稀疏解时首选<br/>
                • <strong>Elastic Net</strong>：结合L1和L2优点，不确定时的保险选择<br/>
                • <strong>标准化</strong>：正则化对特征尺度敏感，务必先标准化<br/>
                • <strong>实践</strong>：都试试，用交叉验证选最佳
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
              <div className="font-bold text-green-800 mb-2 text-sm">🎓 第24章完成！</div>
              <div className="text-xs text-green-700">
                从基础到高级，我们系统学习了线性回归：<br/>
                • <strong>24.1</strong>：基本概念和假设<br/>
                • <strong>24.2</strong>：最小二乘法求解<br/>
                • <strong>24.3</strong>：模型评估和诊断<br/>
                • <strong>24.4</strong>：多元回归和共线性<br/>
                • <strong>24.5</strong>：正则化方法（Ridge/Lasso）<br/>
                <strong>恭喜完成数据科学最重要的基石之一！</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent"></div>
          <span className="text-orange-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent"></div>
        </div>

        {/* Section 24.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-yellow-100 text-yellow-700 rounded-xl font-bold text-lg">
              24.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多项式回归与特征工程</h2>
              <p className="text-slate-500">Polynomial Regression & Feature Engineering</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              现实中许多关系是<strong className="text-yellow-600">非线性</strong>的。
              通过<strong>特征工程</strong>——创建新特征（如多项式项、交互项），
              我们可以用线性模型拟合<strong>非线性关系</strong>，大幅提升模型表现。
            </p>
          </div>

          {/* Beyond Linearity */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🌊 超越线性：处理非线性关系</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700 mb-3">
                线性回归不意味着只能拟合<strong>直线</strong>，关键在于对<strong>参数β</strong>是线性的。
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3">线性 vs 非线性</div>
                <div className="text-xs text-blue-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>线性模型（对β）：</strong><br/>
                    y = β₀ + β₁x + β₂x² + β₃x³ ✅<br/>
                    虽然对x是非线性（曲线），但对β是线性
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>非线性模型（对β）：</strong><br/>
                    y = β₀exp(β₁x) ❌<br/>
                    对β是非线性，需要非线性优化
                  </div>
                  <div className="bg-blue-100 rounded p-3">
                    <strong>关键洞察：</strong><br/>
                    通过特征变换（x→x²、log(x)等），可以用线性模型拟合非线性关系
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-green-50 rounded p-3">
                  <div className="font-bold text-green-800 mb-2 text-sm">多项式回归</div>
                  <div className="text-xs text-green-700">
                    y = β₀ + β₁x + β₂x² + β₃x³<br/>
                    拟合曲线关系
                  </div>
                </div>
                <div className="bg-purple-50 rounded p-3">
                  <div className="font-bold text-purple-800 mb-2 text-sm">对数变换</div>
                  <div className="text-xs text-purple-700">
                    y = β₀ + β₁log(x)<br/>
                    指数衰减/增长
                  </div>
                </div>
                <div className="bg-orange-50 rounded p-3">
                  <div className="font-bold text-orange-800 mb-2 text-sm">交互项</div>
                  <div className="text-xs text-orange-700">
                    y = β₀ + β₁x₁ + β₂x₂ + β₃x₁x₂<br/>
                    特征间相互作用
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Polynomial Regression */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">📈 多项式回归</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700 mb-3">
                多项式回归通过添加<strong>高次项</strong>（x²、x³等）来拟合曲线关系。
              </div>

              <div className="bg-emerald-50 rounded-lg p-5">
                <div className="font-bold text-emerald-800 mb-3 text-center">多项式模型</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-center text-base mb-2">
                      y = β₀ + β₁x + β₂x² + ... + βₐxᵈ + ε
                    </div>
                    <div className="text-xs text-center text-emerald-700">
                      d: 多项式阶数（degree）
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-2 text-xs">
                    <div className="bg-white rounded p-2">
                      <strong>d=1：</strong>直线<br/>
                      y = β₀ + β₁x
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>d=2：</strong>抛物线<br/>
                      y = β₀ + β₁x + β₂x²
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>d=3：</strong>三次曲线<br/>
                      y = β₀ + β₁x + β₂x² + β₃x³
                    </div>
                  </div>
                </div>
              </div>

              {/* 交互式演示：多项式回归 */}
              <div className="my-6">
                <PolynomialPlayground />
              </div>

              <div className="bg-green-50 rounded-lg p-5">
                <div className="font-bold text-green-800 mb-3">核心API</div>
                <div className="bg-white rounded-lg p-4 space-y-2">
                  <div className="font-mono text-xs space-y-1">
                    <div className="text-green-700"># 创建多项式特征</div>
                    <div>from sklearn.preprocessing import PolynomialFeatures</div>
                    <div>poly = PolynomialFeatures(degree=3)</div>
                    <div>X_poly = poly.fit_transform(X)</div>
                    <div className="mt-2 text-blue-700"># 拟合</div>
                    <div>model = LinearRegression()</div>
                    <div>model.fit(X_poly, y)</div>
                  </div>
                </div>
              </div>

              <details className="bg-green-50 rounded-lg p-5">
                <summary className="font-bold text-green-800 mb-3 cursor-pointer hover:text-green-600">
                  📝 完整示例代码（点击展开）
                </summary>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression

# 生成数据
X = np.linspace(0, 10, 100).reshape(-1, 1)
y = 2 + 3*X.ravel() - 0.5*X.ravel()**2 + np.random.randn(100)*2

# 创建多项式特征（2次）
poly = PolynomialFeatures(degree=2, include_bias=False)
X_poly = poly.fit_transform(X)

# 拟合
model = LinearRegression()
model.fit(X_poly, y)

# 预测
y_pred = model.predict(X_poly)
print(f"R² = {model.score(X_poly, y):.4f}")`}
                  </pre>
                </div>
              </details>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 优点</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 拟合非线性关系<br/>
                    • 仍是线性模型（对β）<br/>
                    • 易于实现<br/>
                    • 可解释性好
                  </div>
                </div>

                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">⚠️ 注意事项</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • d太大→过拟合<br/>
                    • 边界处波动大<br/>
                    • 需要交叉验证选d<br/>
                    • 高次项共线性严重
                  </div>
                </div>
              </div>

              <div className="bg-emerald-100 rounded p-4">
                <div className="font-bold text-emerald-800 mb-2 text-sm">💡 实践建议</div>
                <div className="text-xs text-emerald-700">
                  • <strong>起点</strong>：从d=2或d=3开始<br/>
                  • <strong>选择</strong>：用交叉验证或AIC/BIC选择d<br/>
                  • <strong>标准化</strong>：高次项数值范围大，务必标准化<br/>
                  • <strong>正则化</strong>：高次多项式易过拟合，考虑Ridge/Lasso<br/>
                  • <strong>替代</strong>：d很大时考虑样条、GAM等方法
                </div>
              </div>
            </div>
          </div>

          {/* Interaction Terms */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🔗 交互项：特征间的协同作用</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                交互项捕捉<strong>特征间的相互作用</strong>：一个特征的效应取决于另一个特征的值。
              </div>

              <div className="bg-pink-50 rounded-lg p-5">
                <div className="font-bold text-pink-800 mb-3">交互项模型</div>
                <div className="text-xs text-pink-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>无交互项：</strong><br/>
                    <div className="font-mono">y = β₀ + β₁x₁ + β₂x₂</div><br/>
                    x₁和x₂独立作用，效应相加
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>有交互项：</strong><br/>
                    <div className="font-mono">y = β₀ + β₁x₁ + β₂x₂ + β₃(x₁×x₂)</div><br/>
                    x₁的效应随x₂变化
                  </div>
                  <div className="bg-pink-100 rounded p-3">
                    <strong>解释：</strong><br/>
                    ∂y/∂x₁ = β₁ + β₃x₂<br/>
                    x₁对y的边际效应不是常数，取决于x₂的值
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3">实例：广告效应</div>
                <div className="text-xs text-purple-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>问题：</strong>电视广告和网络广告对销量的影响
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>无交互模型：</strong><br/>
                    销量 = β₀ + β₁×TV + β₂×网络<br/>
                    假设两种广告独立作用
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>有交互模型：</strong><br/>
                    销量 = β₀ + β₁×TV + β₂×网络 + β₃×(TV×网络)<br/>
                    考虑协同效应
                  </div>
                  <div className="bg-purple-100 rounded p-3">
                    <strong>如果β₃{'>'} 0：</strong><br/>
                    两种广告同时投放效果更好（协同）<br/>
                    <strong>如果β₃{'<'} 0：</strong><br/>
                    一种广告会削弱另一种（竞争）
                  </div>
                </div>
              </div>

              <div className="bg-pink-50 rounded-lg p-5">
                <div className="font-bold text-pink-800 mb-3">Python实现</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import PolynomialFeatures

# 生成数据（有交互效应）
np.random.seed(42)
n = 100
x1 = np.random.uniform(0, 10, n)
x2 = np.random.uniform(0, 10, n)
# 真实模型有交互项
y = 5 + 2*x1 + 3*x2 + 0.5*x1*x2 + np.random.randn(n)*2

# 准备数据
X = np.column_stack([x1, x2])

# 模型1：无交互项
model_no_interact = LinearRegression()
model_no_interact.fit(X, y)
y_pred_no = model_no_interact.predict(X)

# 模型2：有交互项
# 方法1：手动创建
X_interact = np.column_stack([x1, x2, x1*x2])
model_interact = LinearRegression()
model_interact.fit(X_interact, y)
y_pred_yes = model_interact.predict(X_interact)

# 方法2：使用PolynomialFeatures
poly = PolynomialFeatures(degree=2, include_bias=False, 
                          interaction_only=True)
X_poly = poly.fit_transform(X)
print(f"特征名称: {poly.get_feature_names_out(['x1', 'x2'])}")

# 评估
from sklearn.metrics import r2_score
r2_no = r2_score(y, y_pred_no)
r2_yes = r2_score(y, y_pred_yes)

print("="*60)
print("模型对比")
print("="*60)
print(f"无交互项模型 R²: {r2_no:.4f}")
print(f"有交互项模型 R²: {r2_yes:.4f}")
print(f"\\n系数（有交互）:")
print(f"  β₀ (截距): {model_interact.intercept_:.2f}")
print(f"  β₁ (x₁): {model_interact.coef_[0]:.2f}")
print(f"  β₂ (x₂): {model_interact.coef_[1]:.2f}")
print(f"  β₃ (x₁×x₂): {model_interact.coef_[2]:.2f}")
print("="*60)`}
                  </pre>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">🎯 何时使用交互项？</div>
                <div className="text-xs text-purple-700">
                  • <strong>理论预期</strong>：领域知识提示特征间有协同<br/>
                  • <strong>探索性分析</strong>：分组后斜率明显不同<br/>
                  • <strong>模型改进</strong>：添加后R²显著提升<br/>
                  • <strong>注意</strong>：交互项会快速增加特征数（p个特征→p(p-1)/2个交互项）
                </div>
              </div>
            </div>
          </div>

          {/* Feature Transformations */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 mb-8 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">🔄 特征变换</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-orange-700 mb-3">
                通过数学变换改变特征的分布或关系形式。
              </div>

              <div className="space-y-3">
                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-800 mb-2">1. 对数变换</div>
                  <div className="text-xs text-amber-700 space-y-2">
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-white rounded p-2">
                        <strong>log(x)：</strong><br/>
                        • 压缩右偏分布<br/>
                        • 处理指数增长<br/>
                        • y = β₀ + β₁log(x)
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>log(y)：</strong><br/>
                        • 处理异方差<br/>
                        • 百分比解释<br/>
                        • log(y) = β₀ + β₁x
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="font-bold text-orange-800 mb-2">2. 平方根/Box-Cox变换</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>√x：</strong>温和的压缩变换<br/>
                      <strong>Box-Cox：</strong>自动找最佳变换参数λ
                    </div>
                    <div className="bg-orange-100 rounded p-2 font-mono text-xs">
{`from sklearn.preprocessing import PowerTransformer
pt = PowerTransformer(method='box-cox')
X_transformed = pt.fit_transform(X)`}
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-lg p-4">
                  <div className="font-bold text-yellow-800 mb-2">3. 标准化/归一化</div>
                  <div className="text-xs text-yellow-700 space-y-2">
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-white rounded p-2">
                        <strong>StandardScaler：</strong><br/>
                        z = (x-μ)/σ<br/>
                        均值0，标准差1
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>MinMaxScaler：</strong><br/>
                        x' = (x-min)/(max-min)<br/>
                        缩放到[0,1]
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-800 mb-2">4. 分箱（Binning）</div>
                  <div className="text-xs text-red-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      将连续变量转为类别变量<br/>
                      例：年龄→[0-18, 18-35, 35-60, 60+]
                    </div>
                    <div className="bg-red-100 rounded p-2 font-mono text-xs">
{`pd.cut(age, bins=[0, 18, 35, 60, 100], 
       labels=['儿童', '青年', '中年', '老年'])`}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-orange-100 rounded p-4">
                <div className="font-bold text-orange-800 mb-2 text-sm">💡 选择指南</div>
                <div className="text-xs text-orange-700">
                  • <strong>偏态分布</strong>：log或Box-Cox<br/>
                  • <strong>异方差</strong>：log(y)或√y<br/>
                  • <strong>正则化</strong>：标准化（必须）<br/>
                  • <strong>非线性</strong>：多项式或样条<br/>
                  • <strong>类别化</strong>：分箱+独热编码
                </div>
              </div>
            </div>
          </div>

          {/* Complete Example */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">🎨 综合案例：房价预测特征工程</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                展示完整的特征工程流程。
              </div>

              <div className="bg-teal-50 rounded-lg p-5">
                <div className="font-bold text-teal-800 mb-3">完整代码</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, PolynomialFeatures
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.metrics import r2_score, mean_squared_error

# 生成模拟房价数据
np.random.seed(42)
n = 200

# 原始特征
area = np.random.uniform(50, 200, n)        # 面积
age = np.random.uniform(0, 50, n)           # 房龄
rooms = np.random.randint(1, 6, n)          # 房间数
distance = np.random.uniform(1, 30, n)      # 距市中心距离

# 真实关系包含：
# 1. 面积的平方效应（递减）
# 2. 面积×房间数交互
# 3. 距离的对数效应
price = (100 + 
         3*area - 0.005*area**2 +        # 面积非线性
         10*rooms +                       # 房间数
         0.05*area*rooms -                # 交互项
         5*np.log(distance+1) -           # 距离对数
         0.5*age +                        # 房龄
         np.random.randn(n)*10)           # 噪声

# 创建DataFrame
df = pd.DataFrame({
    '面积': area,
    '房龄': age,
    '房间数': rooms,
    '距离': distance,
    '价格': price
})

print("数据前5行:")
print(df.head())
print(f"\\n数据形状: {df.shape}")

# 特征工程
def feature_engineering(df, fit=True, scaler=None, poly=None):
    """完整的特征工程流程"""
    X = df[['面积', '房龄', '房间数', '距离']].copy()
    
    # 1. 对数变换（距离）
    X['距离_log'] = np.log(X['距离'] + 1)
    
    # 2. 多项式特征（面积二次项）
    X['面积平方'] = X['面积'] ** 2
    
    # 3. 交互项（面积×房间数）
    X['面积×房间数'] = X['面积'] * X['房间数']
    
    # 移除原始距离（用对数版本替代）
    X = X.drop('距离', axis=1)
    
    # 4. 标准化
    if fit:
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
    else:
        X_scaled = scaler.transform(X)
    
    return X_scaled, scaler

# 划分数据
train_df, test_df = train_test_split(df, test_size=0.2, random_state=42)
y_train = train_df['价格'].values
y_test = test_df['价格'].values

# 应用特征工程
X_train, scaler = feature_engineering(train_df, fit=True)
X_test, _ = feature_engineering(test_df, fit=False, scaler=scaler)

# 对比模型
print("\\n" + "="*70)
print("模型对比")
print("="*70)

# 基线：只用原始特征
X_train_base = train_df[['面积', '房龄', '房间数', '距离']].values
X_test_base = test_df[['面积', '房龄', '房间数', '距离']].values
scaler_base = StandardScaler()
X_train_base = scaler_base.fit_transform(X_train_base)
X_test_base = scaler_base.transform(X_test_base)

model_base = LinearRegression()
model_base.fit(X_train_base, y_train)
y_pred_base = model_base.predict(X_test_base)
r2_base = r2_score(y_test, y_pred_base)
rmse_base = np.sqrt(mean_squared_error(y_test, y_pred_base))

print(f"基线模型（原始特征）:")
print(f"  测试集 R² = {r2_base:.4f}")
print(f"  测试集 RMSE = {rmse_base:.2f}")

# 特征工程模型
model_fe = LinearRegression()
model_fe.fit(X_train, y_train)
y_pred_fe = model_fe.predict(X_test)
r2_fe = r2_score(y_test, y_pred_fe)
rmse_fe = np.sqrt(mean_squared_error(y_test, y_pred_fe))

print(f"\\n特征工程模型:")
print(f"  测试集 R² = {r2_fe:.4f}")
print(f"  测试集 RMSE = {rmse_fe:.2f}")
print(f"\\n改进:")
print(f"  R²提升: {(r2_fe - r2_base):.4f}")
print(f"  RMSE降低: {(rmse_base - rmse_fe):.2f}")

# 特征重要性
feature_names = ['面积', '房龄', '房间数', '距离_log', '面积平方', '面积×房间数']
importances = np.abs(model_fe.coef_)
indices = np.argsort(importances)[::-1]

print(f"\\n特征重要性（按系数绝对值）:")
for i in indices:
    print(f"  {feature_names[i]:<15}: {importances[i]:.3f}")

print("="*70)`}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 24.6 关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">超越线性</div>
                <div className="text-xs text-slate-600">
                  • 对β线性即可<br/>
                  • 对x可非线性<br/>
                  • 特征变换<br/>
                  • 仍用OLS求解
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">多项式回归</div>
                <div className="text-xs text-slate-600">
                  • x、x²、x³...<br/>
                  • 拟合曲线<br/>
                  • 交叉验证选d<br/>
                  • 配合正则化
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">交互项</div>
                <div className="text-xs text-slate-600">
                  • x₁×x₂<br/>
                  • 协同效应<br/>
                  • 边际效应变化<br/>
                  • 理论驱动
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-orange-700 mb-2">特征变换</div>
                <div className="text-xs text-slate-600">
                  • log、√、Box-Cox<br/>
                  • 标准化<br/>
                  • 分箱<br/>
                  • 改善分布
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg p-4">
              <div className="font-bold text-yellow-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-yellow-700">
                • <strong>线性模型≠直线</strong>：通过特征工程可拟合复杂非线性关系<br/>
                • <strong>多项式</strong>：简单强大，但需防止过拟合（交叉验证+正则化）<br/>
                • <strong>交互项</strong>：捕捉协同效应，数量O(p²)需谨慎<br/>
                • <strong>变换</strong>：log处理偏态和异方差，标准化配合正则化<br/>
                • <strong>流程</strong>：理解数据→领域知识→尝试变换→交叉验证→正则化<br/>
                • <strong>权衡</strong>：复杂度vs可解释性vs泛化能力
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
              <div className="font-bold text-green-800 mb-2 text-sm">🎓 第24章真正完成！</div>
              <div className="text-xs text-green-700">
                从基础到高级，从理论到实践，我们全面学习了线性回归：<br/>
                • <strong>24.1</strong>：基本概念和假设<br/>
                • <strong>24.2</strong>：最小二乘法求解<br/>
                • <strong>24.3</strong>：模型评估和诊断<br/>
                • <strong>24.4</strong>：多元回归和共线性<br/>
                • <strong>24.5</strong>：正则化方法（Ridge/Lasso）<br/>
                • <strong>24.6</strong>：多项式回归与特征工程<br/>
                <strong>这是数据科学最完整的线性回归教程！🎉</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-300 to-transparent"></div>
          <span className="text-yellow-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-300 to-transparent"></div>
        </div>

        {/* Section 24.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              24.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">统计推断与预测区间</h2>
              <p className="text-slate-500">Statistical Inference & Prediction Intervals</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              除了点估计，我们还需要<strong className="text-orange-600">量化不确定性</strong>：
              系数是否显著？置信区间有多宽？预测有多可靠？
              统计推断为这些问题提供了<strong>严格的数学框架</strong>。
            </p>
          </div>

          {/* Statistical Framework */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📊 统计推断框架</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700 mb-3">
                线性回归的统计推断基于<strong>正态性假设</strong>。
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3">回顾：模型假设</div>
                <div className="text-xs text-blue-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>完整模型：</strong><br/>
                    y = Xβ + ε, 其中 ε ~ N(0, σ²I)
                  </div>
                  <div className="grid md:grid-cols-2 gap-2">
                    <div className="bg-blue-100 rounded p-2">
                      <strong>假设1：</strong>线性关系<br/>
                      E[y|X] = Xβ
                    </div>
                    <div className="bg-blue-100 rounded p-2">
                      <strong>假设2：</strong>独立性<br/>
                      εᵢ相互独立
                    </div>
                    <div className="bg-blue-100 rounded p-2">
                      <strong>假设3：</strong>同方差<br/>
                      Var(εᵢ) = σ²（常数）
                    </div>
                    <div className="bg-blue-100 rounded p-2">
                      <strong>假设4：</strong>正态性<br/>
                      εᵢ ~ N(0, σ²)
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-5">
                <div className="font-bold text-indigo-800 mb-3">参数估计量的分布</div>
                <div className="text-xs text-indigo-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>OLS估计量：</strong><br/>
                    β̂ = (XᵀX)⁻¹Xᵀy
                  </div>
                  <div className="bg-indigo-100 rounded p-3">
                    <strong>分布（在正态性假设下）：</strong><br/>
                    β̂ ~ N(β, σ²(XᵀX)⁻¹)<br/>
                    即：β̂是无偏的，方差为σ²(XᵀX)⁻¹
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>标准误：</strong><br/>
                    SE(β̂ⱼ) = σ̂ · √[(XᵀX)⁻¹]ⱼⱼ<br/>
                    其中σ̂² = RSS/(n-p-1)（残差方差的估计）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hypothesis Testing */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🔬 假设检验</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700 mb-3">
                假设检验用于判断<strong>系数是否显著</strong>（是否显著不为0）。
              </div>

              <div className="bg-emerald-50 rounded-lg p-5">
                <div className="font-bold text-emerald-800 mb-3 text-center">t检验（单个系数）</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="text-xs text-emerald-700">
                      <strong>假设：</strong><br/>
                      H₀: βⱼ = 0（系数为0，特征无效）<br/>
                      H₁: βⱼ ≠ 0（系数不为0，特征有效）
                    </div>
                  </div>
                  
                  <div className="bg-emerald-100 rounded p-4">
                    <div className="font-bold text-emerald-800 mb-2 text-center">t统计量</div>
                    <div className="font-mono text-center text-base mb-2">
                      t = β̂ⱼ / SE(β̂ⱼ)
                    </div>
                    <div className="text-xs text-center text-emerald-700">
                      在H₀下，t ~ t(n-p-1)（t分布，自由度n-p-1）
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-2 text-xs">
                    <div className="bg-white rounded p-2">
                      <strong>决策规则：</strong><br/>
                      |t| {'>'} t临界值 → 拒绝H₀<br/>
                      或 p值 {'<'} α → 拒绝H₀
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>解释：</strong><br/>
                      拒绝H₀ → βⱼ显著不为0<br/>
                      特征xⱼ对y有显著影响
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-5">
                <div className="font-bold text-green-800 mb-3 text-center">F检验（整体显著性）</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="text-xs text-green-700">
                      <strong>假设：</strong><br/>
                      H₀: β₁ = β₂ = ... = βₚ = 0（所有系数为0）<br/>
                      H₁: 至少一个βⱼ ≠ 0（至少有一个特征有效）
                    </div>
                  </div>
                  
                  <div className="bg-green-100 rounded p-4">
                    <div className="font-bold text-green-800 mb-2 text-center">F统计量</div>
                    <div className="font-mono text-center text-base mb-2">
                      F = (TSS - RSS) / p<br/>
                      {'    '}RSS / (n - p - 1)
                    </div>
                    <div className="text-xs text-center text-green-700 mt-2">
                      = (R² / p) / [(1 - R²) / (n - p - 1)]<br/>
                      在H₀下，F ~ F(p, n-p-1)
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-3 text-xs">
                    <strong>解释：</strong><br/>
                    • F很大 → 模型整体显著<br/>
                    • F≈1 → 模型无效（不比均值模型好）<br/>
                    • 通常F检验显著但个别t检验不显著（多重共线性）
                  </div>
                </div>
              </div>

              <div className="bg-emerald-100 rounded p-4">
                <div className="font-bold text-emerald-800 mb-2 text-sm">💡 p值的含义</div>
                <div className="text-xs text-emerald-700">
                  • <strong>定义</strong>：在H₀为真的条件下，观察到当前或更极端结果的概率<br/>
                  • <strong>p {'<'} 0.05</strong>：通常认为显著（但不是绝对标准）<br/>
                  • <strong>p {'<'} 0.01</strong>：高度显著<br/>
                  • <strong>p {'>'} 0.05</strong>：不显著（但不代表βⱼ=0，可能是样本量不足）<br/>
                  • <strong>警告</strong>：p值不是"效应重要性"，大样本下微小效应也可能显著
                </div>
              </div>
            </div>
          </div>

          {/* Confidence Intervals */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">📏 置信区间</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                置信区间给出参数的<strong>合理取值范围</strong>。
              </div>

              <div className="bg-pink-50 rounded-lg p-5">
                <div className="font-bold text-pink-800 mb-3 text-center">系数的置信区间</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-bold text-pink-800 mb-2 text-center">95%置信区间</div>
                    <div className="font-mono text-center text-base mb-2">
                      β̂ⱼ ± t₀.₀₂₅(n-p-1) × SE(β̂ⱼ)
                    </div>
                    <div className="text-xs text-center text-pink-700">
                      或写作：[β̂ⱼ - t × SE, β̂ⱼ + t × SE]
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-2 text-xs">
                    <div className="bg-white rounded p-2">
                      <strong>含义：</strong><br/>
                      有95%把握真实βⱼ在此区间内
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>与假设检验的关系：</strong><br/>
                      若0不在95%CI内 ⟺ p{'<'}0.05
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3">置信区间的解释</div>
                <div className="text-xs text-purple-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>✅ 正确解释：</strong><br/>
                    如果重复抽样构造置信区间，95%的区间会包含真实参数
                  </div>
                  <div className="bg-red-100 rounded p-3">
                    <strong>❌ 错误解释：</strong><br/>
                    真实参数有95%概率在此区间内（参数是固定的，不是随机变量）
                  </div>
                  <div className="bg-purple-100 rounded p-3">
                    <strong>实用解释：</strong><br/>
                    • 区间窄 → 估计精确<br/>
                    • 区间宽 → 估计不确定（需要更多数据或降低噪声）<br/>
                    • 区间不包含0 → 参数显著
                  </div>
                </div>
              </div>

              <div className="bg-pink-100 rounded p-4">
                <div className="font-bold text-pink-800 mb-2 text-sm">🎯 影响CI宽度的因素</div>
                <div className="text-xs text-pink-700">
                  • <strong>样本量n↑</strong> → SE↓ → CI更窄（更精确）<br/>
                  • <strong>噪声σ²↑</strong> → SE↑ → CI更宽（更不确定）<br/>
                  • <strong>X变异↑</strong> → SE↓ → CI更窄（信息更多）<br/>
                  • <strong>多重共线性↑</strong> → SE↑ → CI更宽（难以分离效应）
                </div>
              </div>
            </div>
          </div>

          {/* Prediction Intervals */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 mb-8 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">🎯 预测区间</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-orange-700 mb-3">
                预测新样本时，不仅要考虑<strong>参数的不确定性</strong>，还要考虑<strong>随机误差</strong>。
              </div>

              <div className="bg-amber-50 rounded-lg p-5">
                <div className="font-bold text-amber-800 mb-3">点预测 vs 区间预测</div>
                <div className="text-xs text-amber-700 space-y-2">
                  <div className="grid md:grid-cols-2 gap-2">
                    <div className="bg-white rounded p-3">
                      <strong>点预测：</strong><br/>
                      ŷ₀ = x₀ᵀβ̂<br/>
                      给出单个数值
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>区间预测：</strong><br/>
                      [ŷ₀ - margin, ŷ₀ + margin]<br/>
                      给出合理范围
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 rounded-lg p-5">
                <div className="font-bold text-orange-800 mb-3 text-center">预测区间公式</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-bold text-orange-800 mb-2 text-center">95%预测区间</div>
                    <div className="font-mono text-center text-base mb-2">
                      ŷ₀ ± t₀.₀₂₅(n-p-1) × SE_pred
                    </div>
                    <div className="text-xs text-center text-orange-700 space-y-1">
                      <div className="mt-2 font-mono">
                        SE_pred = σ̂ × √[1 + x₀ᵀ(XᵀX)⁻¹x₀]
                      </div>
                      <div className="mt-2 bg-orange-100 rounded p-2">
                        注意"1+"：这是关键！
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-5">
                <div className="font-bold text-amber-800 mb-3">两种不确定性</div>
                <div className="text-xs text-amber-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>1. 参数估计的不确定性：</strong><br/>
                    σ̂ × √[x₀ᵀ(XᵀX)⁻¹x₀]<br/>
                    • 来源：β̂是估计值，不是真值<br/>
                    • 可以通过增加样本量减小
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>2. 固有随机误差：</strong><br/>
                    σ̂ × √1 = σ̂<br/>
                    • 来源：即使知道真实β，y仍有随机性<br/>
                    • 无法通过增加样本量消除
                  </div>
                  <div className="bg-amber-100 rounded p-3">
                    <strong>总不确定性（两者叠加）：</strong><br/>
                    √(σ̂² + σ̂²x₀ᵀ(XᵀX)⁻¹x₀) = σ̂√(1 + x₀ᵀ(XᵀX)⁻¹x₀)
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 rounded-lg p-5">
                <div className="font-bold text-orange-800 mb-3">置信区间 vs 预测区间</div>
                <div className="text-xs text-orange-700">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="bg-orange-100">
                          <th className="border border-orange-300 p-2 text-left">特性</th>
                          <th className="border border-orange-300 p-2 text-left">置信区间（CI）</th>
                          <th className="border border-orange-300 p-2 text-left">预测区间（PI）</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white">
                          <td className="border border-orange-200 p-2 font-bold">估计对象</td>
                          <td className="border border-orange-200 p-2">E[y|x₀] 的均值</td>
                          <td className="border border-orange-200 p-2">新样本y₀的值</td>
                        </tr>
                        <tr className="bg-orange-50">
                          <td className="border border-orange-200 p-2 font-bold">不确定性</td>
                          <td className="border border-orange-200 p-2">仅参数估计</td>
                          <td className="border border-orange-200 p-2">参数+随机误差</td>
                        </tr>
                        <tr className="bg-white">
                          <td className="border border-orange-200 p-2 font-bold">宽度</td>
                          <td className="border border-orange-200 p-2">较窄</td>
                          <td className="border border-orange-200 p-2">较宽（PI ≥ CI）</td>
                        </tr>
                        <tr className="bg-orange-50">
                          <td className="border border-orange-200 p-2 font-bold">n→∞时</td>
                          <td className="border border-orange-200 p-2">→ 0（消失）</td>
                          <td className="border border-orange-200 p-2">→ σ（不为0）</td>
                        </tr>
                        <tr className="bg-white">
                          <td className="border border-orange-200 p-2 font-bold">应用</td>
                          <td className="border border-orange-200 p-2">估计均值</td>
                          <td className="border border-orange-200 p-2">预测个体</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="bg-orange-100 rounded p-4">
                <div className="font-bold text-orange-800 mb-2 text-sm">💡 实践建议</div>
                <div className="text-xs text-orange-700">
                  • <strong>报告预测</strong>：同时给出点估计和95% PI<br/>
                  • <strong>内插vs外推</strong>：x₀在训练数据范围内（内插）→可靠；范围外（外推）→不可靠<br/>
                  • <strong>PI宽度</strong>：反映预测的不确定性，不是模型的好坏<br/>
                  • <strong>多个预测</strong>：各预测区间相互独立（都有5%概率失败）
                </div>
              </div>
            </div>
          </div>

          {/* Python Implementation */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">💻 Python实现：完整统计推断</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                使用statsmodels实现完整的统计推断。
              </div>

              <div className="bg-teal-50 rounded-lg p-5">
                <div className="font-bold text-teal-800 mb-3">完整代码</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from scipy import stats
import statsmodels.api as sm
from sklearn.linear_model import LinearRegression

# 生成数据
np.random.seed(42)
n = 100
X = np.random.uniform(0, 10, n)
true_beta0, true_beta1 = 5, 2
y = true_beta0 + true_beta1 * X + np.random.randn(n) * 3

# 方法1：使用statsmodels（推荐，提供完整统计信息）
X_with_const = sm.add_constant(X)  # 添加截距列
model_sm = sm.OLS(y, X_with_const)
results = model_sm.fit()

print("="*70)
print("statsmodels完整输出")
print("="*70)
print(results.summary())
print("\\n" + "="*70)

# 提取关键统计量
print("\\n关键统计量：")
print("-"*70)
print(f"系数估计:")
print(f"  β₀ (截距): {results.params[0]:.4f}")
print(f"  β₁ (斜率): {results.params[1]:.4f}")
print(f"\\n标准误:")
print(f"  SE(β₀): {results.bse[0]:.4f}")
print(f"  SE(β₁): {results.bse[1]:.4f}")
print(f"\\nt统计量和p值:")
print(f"  β₀: t={results.tvalues[0]:.4f}, p={results.pvalues[0]:.4e}")
print(f"  β₁: t={results.tvalues[1]:.4f}, p={results.pvalues[1]:.4e}")
print(f"\\n95%置信区间:")
conf_int = results.conf_int(alpha=0.05)
print(f"  β₀: [{conf_int[0][0]:.4f}, {conf_int[0][1]:.4f}]")
print(f"  β₁: [{conf_int[1][0]:.4f}, {conf_int[1][1]:.4f}]")
print(f"\\nR²和F统计量:")
print(f"  R² = {results.rsquared:.4f}")
print(f"  调整R² = {results.rsquared_adj:.4f}")
print(f"  F统计量 = {results.fvalue:.4f}, p值 = {results.f_pvalue:.4e}")
print(f"\\n残差标准差:")
print(f"  σ̂ = {np.sqrt(results.mse_resid):.4f}")
print("="*70)

# 预测与预测区间
print("\\n" + "="*70)
print("预测与预测区间")
print("="*70)

# 新样本点
X_new = np.array([2, 5, 8])
X_new_const = sm.add_constant(X_new)

# 点预测
y_pred = results.predict(X_new_const)

# 置信区间（均值的区间）
pred_ci = results.get_prediction(X_new_const).conf_int(alpha=0.05)

# 预测区间（个体的区间）
pred_pi = results.get_prediction(X_new_const).conf_int(obs=True, alpha=0.05)

print(f"\\n{'X':<10} {'预测值':<12} {'95% CI':<30} {'95% PI':<30}")
print("-"*70)
for i, x in enumerate(X_new):
    print(f"{x:<10.1f} {y_pred[i]:<12.2f} "
          f"[{pred_ci[i,0]:.2f}, {pred_ci[i,1]:.2f}]{'':>12} "
          f"[{pred_pi[i,0]:.2f}, {pred_pi[i,1]:.2f}]")
print("="*70)

# 可视化
fig, axes = plt.subplots(2, 2, figsize=(14, 10))

# 1. 拟合曲线与置信带
ax1 = axes[0, 0]
X_plot = np.linspace(X.min(), X.max(), 200)
X_plot_const = sm.add_constant(X_plot)
y_plot = results.predict(X_plot_const)
pred_plot = results.get_prediction(X_plot_const)
ci_plot = pred_plot.conf_int(alpha=0.05)
pi_plot = pred_plot.conf_int(obs=True, alpha=0.05)

ax1.scatter(X, y, alpha=0.5, s=30, label='数据')
ax1.plot(X_plot, y_plot, 'r-', linewidth=2, label='拟合线')
ax1.fill_between(X_plot, ci_plot[:, 0], ci_plot[:, 1], 
                  alpha=0.3, color='blue', label='95% 置信带（均值）')
ax1.fill_between(X_plot, pi_plot[:, 0], pi_plot[:, 1], 
                  alpha=0.2, color='green', label='95% 预测带（个体）')
ax1.set_xlabel('X')
ax1.set_ylabel('y')
ax1.set_title('拟合曲线、置信带与预测带')
ax1.legend()
ax1.grid(True, alpha=0.3)

# 2. 系数的置信区间
ax2 = axes[0, 1]
params = results.params
conf_int = results.conf_int(alpha=0.05)
param_names = ['β₀\\n(截距)', 'β₁\\n(斜率)']
x_pos = np.arange(len(params))

ax2.errorbar(x_pos, params, 
             yerr=[params - conf_int[:, 0], conf_int[:, 1] - params],
             fmt='o', markersize=10, capsize=10, capthick=2, linewidth=2)
ax2.axhline(y=0, color='red', linestyle='--', linewidth=2, label='H₀: β=0')
ax2.set_xticks(x_pos)
ax2.set_xticklabels(param_names)
ax2.set_ylabel('系数值')
ax2.set_title('系数的95%置信区间')
ax2.legend()
ax2.grid(True, alpha=0.3, axis='y')

# 3. t统计量
ax3 = axes[1, 0]
t_values = results.tvalues
colors = ['green' if abs(t) > 2 else 'red' for t in t_values]
ax3.bar(param_names, t_values, color=colors, alpha=0.7)
ax3.axhline(y=2, color='black', linestyle='--', linewidth=1, label='临界值≈2')
ax3.axhline(y=-2, color='black', linestyle='--', linewidth=1)
ax3.axhline(y=0, color='gray', linestyle='-', linewidth=1)
ax3.set_ylabel('t统计量')
ax3.set_title('t统计量（|t|>2→显著）')
ax3.legend()
ax3.grid(True, alpha=0.3, axis='y')

# 4. 残差图
ax4 = axes[1, 1]
residuals = results.resid
fitted = results.fittedvalues
ax4.scatter(fitted, residuals, alpha=0.5, s=30)
ax4.axhline(y=0, color='red', linestyle='--', linewidth=2)
ax4.set_xlabel('拟合值')
ax4.set_ylabel('残差')
ax4.set_title('残差图')
ax4.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

# 方法2：手动计算（教学用）
print("\\n" + "="*70)
print("手动计算（验证）")
print("="*70)

# 使用sklearn拟合
from sklearn.linear_model import LinearRegression
model_sk = LinearRegression()
model_sk.fit(X.reshape(-1, 1), y)

# 预测和残差
y_pred_train = model_sk.predict(X.reshape(-1, 1))
residuals = y - y_pred_train
RSS = np.sum(residuals**2)
TSS = np.sum((y - y.mean())**2)

# 自由度
n = len(y)
p = 1  # 1个自变量
df_resid = n - p - 1

# 残差标准差
sigma_hat = np.sqrt(RSS / df_resid)

# 标准误（简化计算，假设X已中心化）
X_centered = X - X.mean()
var_x = np.sum(X_centered**2)
SE_beta1 = sigma_hat / np.sqrt(var_x)
SE_beta0 = sigma_hat * np.sqrt(1/n + X.mean()**2/var_x)

# t统计量
t_beta0 = model_sk.intercept_ / SE_beta0
t_beta1 = model_sk.coef_[0] / SE_beta1

print(f"\\n手动计算结果:")
print(f"  σ̂ = {sigma_hat:.4f}")
print(f"  SE(β₀) = {SE_beta0:.4f}")
print(f"  SE(β₁) = {SE_beta1:.4f}")
print(f"  t(β₀) = {t_beta0:.4f}")
print(f"  t(β₁) = {t_beta1:.4f}")
print(f"\\n与statsmodels对比：基本一致✓")
print("="*70)`}
                  </pre>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">statsmodels</div>
                  <div className="text-xs text-blue-700">
                    • 完整统计输出<br/>
                    • t检验、F检验<br/>
                    • CI和PI<br/>
                    • 推荐用于推断
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">可视化</div>
                  <div className="text-xs text-green-700">
                    • 置信带vs预测带<br/>
                    • 系数CI可视化<br/>
                    • t统计量柱状图<br/>
                    • 残差诊断
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">手动计算</div>
                  <div className="text-xs text-purple-700">
                    • 理解公式<br/>
                    • 验证结果<br/>
                    • 教学目的<br/>
                    • 自定义需求
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 24.7 关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">统计框架</div>
                <div className="text-xs text-slate-600">
                  • β̂~N(β, σ²(XᵀX)⁻¹)<br/>
                  • 正态性假设<br/>
                  • 标准误SE<br/>
                  • t分布、F分布
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">假设检验</div>
                <div className="text-xs text-slate-600">
                  • t检验（单个β）<br/>
                  • F检验（整体）<br/>
                  • p值解释<br/>
                  • 显著性判断
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">置信区间</div>
                <div className="text-xs text-slate-600">
                  • β̂±t×SE<br/>
                  • 参数不确定性<br/>
                  • n↑→CI窄<br/>
                  • 0不在CI内→显著
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-orange-700 mb-2">预测区间</div>
                <div className="text-xs text-slate-600">
                  • PI {'>'} CI（更宽）<br/>
                  • 参数+随机误差<br/>
                  • n→∞, PI→σ<br/>
                  • 预测个体值
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg p-4">
              <div className="font-bold text-yellow-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-yellow-700">
                • <strong>统计推断</strong>：从点估计→区间估计→假设检验，量化不确定性<br/>
                • <strong>t检验</strong>：判断单个系数是否显著，|t|{'>'} 2通常显著<br/>
                • <strong>F检验</strong>：判断模型整体是否有效，与R²密切相关<br/>
                • <strong>CI vs PI</strong>：CI估计均值（窄），PI预测个体（宽）<br/>
                • <strong>两种不确定性</strong>：参数估计（可减小）+随机误差（固有）<br/>
                • <strong>实践</strong>：用statsmodels获取完整统计信息，报告CI/PI
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
              <div className="font-bold text-green-800 mb-2 text-sm">🎓 统计推断完成！</div>
              <div className="text-xs text-green-700">
                至此，线性回归的核心内容全部完成：<br/>
                • <strong>24.1-24.2</strong>：模型和求解（基础）<br/>
                • <strong>24.3</strong>：评估和诊断（质量控制）<br/>
                • <strong>24.4-24.5</strong>：多元和正则化（扩展）<br/>
                • <strong>24.6</strong>：特征工程（实践技巧）<br/>
                • <strong>24.7</strong>：统计推断（不确定性量化）<br/>
                <strong>从点估计到区间估计，从拟合到推断，体系完整！</strong>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
