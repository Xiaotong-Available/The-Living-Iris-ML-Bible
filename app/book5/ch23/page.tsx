'use client';
import Link from 'next/link';

export default function Chapter23() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-yellow-600 to-lime-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-yellow-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            第23章 马氏距离
          </h1>
          <p className="text-xl text-yellow-100">
            Mahalanobis Distance
          </p>
          <p className="text-lg text-yellow-200 mt-2">
            考虑相关性和方差的距离度量
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Quote */}
        <div className="bg-gradient-to-r from-yellow-50 to-lime-50 rounded-2xl p-8 mb-12 border-l-4 border-yellow-500">
          <blockquote className="text-lg text-slate-700 italic mb-4">
            "距离不仅仅是直线的长度，更要考虑方向的重要性。"
          </blockquote>
          <blockquote className="text-base text-slate-600 italic mb-4">
            "Distance is not just the length of a straight line, but also the importance of direction."
          </blockquote>
          <div className="text-sm text-slate-500">
            —— 普拉桑塔·钱德拉·马哈拉诺比斯 (Prasanta Chandra Mahalanobis) | 印度统计学家 | 1893 ~ 1972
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
              <code className="text-blue-600">numpy.linalg.inv()</code>
              <p className="text-slate-600 text-xs mt-1">矩阵求逆</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">numpy.dot()</code>
              <p className="text-slate-600 text-xs mt-1">矩阵乘法</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">scipy.spatial.distance.mahalanobis()</code>
              <p className="text-slate-600 text-xs mt-1">计算马氏距离</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">matplotlib.pyplot.contour()</code>
              <p className="text-slate-600 text-xs mt-1">等高线图</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">numpy.cov()</code>
              <p className="text-slate-600 text-xs mt-1">协方差矩阵</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">scipy.stats.chi2()</code>
              <p className="text-slate-600 text-xs mt-1">卡方分布</p>
            </div>
          </div>
        </section>

        {/* Chapter Overview */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-lime-50 to-yellow-50 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-lime-900 mb-4">本章概览</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-yellow-800 mb-2">🎯 核心内容</h3>
                <ul className="space-y-1 text-slate-700">
                  <li>• 欧氏距离的局限性</li>
                  <li>• 马氏距离的定义</li>
                  <li>• 几何直观理解</li>
                  <li>• 标准化与相关性</li>
                  <li>• 实际应用场景</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-lime-800 mb-2">📐 关键概念</h3>
                <ul className="space-y-1 text-slate-700 text-xs">
                  <li>• 协方差矩阵 Σ</li>
                  <li>• D² = (x-μ)ᵀΣ⁻¹(x-μ)</li>
                  <li>• 标准化马氏距离</li>
                  <li>• 等距离椭圆</li>
                  <li>• 异常值检测</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 23.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-yellow-100 text-yellow-700 rounded-xl font-bold text-lg">
              23.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">从欧氏距离到马氏距离</h2>
              <p className="text-slate-500">From Euclidean to Mahalanobis Distance</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在数据分析中，我们经常需要衡量<strong className="text-yellow-600">两点之间的距离</strong>。
              最常用的是<strong>欧氏距离</strong>，但它有一个致命的缺陷：
              <strong>没有考虑数据的分布特性</strong>。
              本节将介绍一种更智能的距离度量——<strong className="text-yellow-600">马氏距离</strong>。
            </p>
          </div>

          {/* Euclidean Distance Review */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📏 回顾：欧氏距离</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                <strong>欧氏距离</strong>是我们最熟悉的距离概念，也称为"直线距离"。
              </div>

              <div className="bg-blue-50 rounded p-5">
                <div className="font-bold text-blue-800 mb-3 text-center">二维欧氏距离</div>
                <div className="font-mono text-center text-base mb-3">
                  d = √[(x₁-y₁)² + (x₂-y₂)²]
                </div>
                <div className="text-xs text-center text-blue-700 border-t border-blue-200 pt-2">
                  公式(1)：二维空间中两点的欧氏距离
                </div>
              </div>

              <div className="bg-indigo-50 rounded p-5">
                <div className="font-bold text-indigo-800 mb-3 text-center">d维欧氏距离</div>
                <div className="font-mono text-center text-base mb-3">
                  d = √[Σᵢ(xᵢ-yᵢ)²] = √[(x-y)ᵀ(x-y)]
                </div>
                <div className="text-xs text-center text-indigo-700 border-t border-indigo-200 pt-2">
                  公式(2)：高维空间的推广形式
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 优点</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 直观易懂<br/>
                    • 计算简单<br/>
                    • 几何意义明确<br/>
                    • 符合日常经验
                  </div>
                </div>

                <div className="bg-red-50 rounded p-4">
                  <div className="font-bold text-red-800 mb-2 text-sm">⚠️ 局限</div>
                  <div className="text-xs text-red-700 space-y-1">
                    • 假设各维度同等重要<br/>
                    • 忽略变量间的相关性<br/>
                    • 受量纲影响大<br/>
                    • 不考虑数据分布
                  </div>
                </div>
              </div>

              <div className="bg-blue-100 rounded p-4">
                <div className="font-bold text-blue-800 mb-2 text-sm">🤔 思考</div>
                <div className="text-xs text-blue-700">
                  假设有两个特征：身高（单位cm）和体重（单位kg）。<br/>
                  点A=(170cm, 60kg)，点B=(171cm, 80kg)，点C=(190cm, 61kg)<br/>
                  哪个点离A更"近"？欧氏距离给出的答案合理吗？
                </div>
              </div>
            </div>
          </div>

          {/* Problem with Euclidean Distance */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6 mb-8 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">🚨 欧氏距离的问题</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700 mb-3">
                让我们通过几个具体例子来看欧氏距离的局限性。
              </div>

              <div className="space-y-4">
                {/* Problem 1: Scale */}
                <div className="bg-orange-50 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">⚖️</span>
                    <div className="flex-1">
                      <div className="font-bold text-orange-800 mb-2">问题1：量纲不一致</div>
                      <div className="text-xs text-orange-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>场景：</strong>比较房屋<br/>
                          • 特征1：面积（10-200 m²）<br/>
                          • 特征2：卧室数（1-5个）
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>问题：</strong><br/>
                          面积的数值范围远大于卧室数，<br/>
                          导致距离计算主要由面积主导
                        </div>
                        <div className="bg-orange-100 rounded p-2">
                          <strong>结果：</strong>卧室数的差异被"淹没"
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Problem 2: Variance */}
                <div className="bg-red-50 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">📊</span>
                    <div className="flex-1">
                      <div className="font-bold text-red-800 mb-2">问题2：方差不同</div>
                      <div className="text-xs text-red-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>场景：</strong>学生成绩<br/>
                          • 数学：均值70，标准差20<br/>
                          • 英语：均值70，标准差5
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>问题：</strong><br/>
                          数学分数波动大，英语分数波动小，<br/>
                          但欧氏距离对两者一视同仁
                        </div>
                        <div className="bg-red-100 rounded p-2">
                          <strong>结果：</strong>数学差1分 ≠ 英语差1分
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Problem 3: Correlation */}
                <div className="bg-amber-50 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🔗</span>
                    <div className="flex-1">
                      <div className="font-bold text-amber-800 mb-2">问题3：忽略相关性</div>
                      <div className="text-xs text-amber-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>场景：</strong>鸢尾花<br/>
                          • 花萼长度和花萼宽度<br/>
                          • 这两个特征高度相关
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>问题：</strong><br/>
                          两个特征沿某个方向变化时，<br/>
                          欧氏距离没有考虑这种相关性
                        </div>
                        <div className="bg-amber-100 rounded p-2">
                          <strong>结果：</strong>同样的欧氏距离，<br/>
                          沿相关方向和垂直方向的意义不同
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-red-100 rounded p-4">
                <div className="font-bold text-red-800 mb-2 text-sm text-center">💡 核心问题</div>
                <div className="text-xs text-red-700 text-center">
                  <strong>欧氏距离假设所有方向同等重要，</strong><br/>
                  但实际数据往往有不同的方差和相关性！<br/>
                  我们需要一种<strong>能够自动适应数据分布</strong>的距离度量。
                </div>
              </div>
            </div>
          </div>

          {/* Introducing Mahalanobis Distance */}
          <div className="bg-gradient-to-r from-yellow-50 to-lime-50 rounded-xl p-6 mb-8 border-2 border-yellow-300">
            <h3 className="text-lg font-bold text-yellow-800 mb-4">✨ 马氏距离：智能的距离度量</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-yellow-700 mb-3">
                <strong>马氏距离</strong>（Mahalanobis Distance）由印度统计学家P.C. Mahalanobis在1936年提出，
                它巧妙地解决了欧氏距离的所有问题。
              </div>

              <div className="bg-yellow-50 rounded-lg p-5">
                <div className="font-bold text-yellow-800 mb-3 text-center">马氏距离定义</div>
                <div className="space-y-3">
                  <div className="bg-white rounded p-4">
                    <div className="font-mono text-center text-base mb-2">
                      D²(x, μ) = (x - μ)ᵀ Σ⁻¹ (x - μ)
                    </div>
                    <div className="text-xs text-center text-yellow-700">
                      公式(3)：点x到分布中心μ的马氏距离的平方
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 gap-3 text-xs">
                    <div className="bg-blue-50 rounded p-3">
                      <strong>x：</strong>数据点<br/>
                      （d维向量）
                    </div>
                    <div className="bg-green-50 rounded p-3">
                      <strong>μ：</strong>分布中心<br/>
                      （均值向量）
                    </div>
                    <div className="bg-purple-50 rounded p-3">
                      <strong>Σ：</strong>协方差矩阵<br/>
                      （d×d矩阵）
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-lime-50 rounded-lg p-5">
                <div className="font-bold text-lime-800 mb-3 text-center">两点间的马氏距离</div>
                <div className="bg-white rounded p-4">
                  <div className="font-mono text-center text-base mb-2">
                    D²(x, y) = (x - y)ᵀ Σ⁻¹ (x - y)
                  </div>
                  <div className="text-xs text-center text-lime-700">
                    公式(4)：点x到点y的马氏距离（基于分布Σ）
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 神奇之处</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>1. 自动标准化</strong><br/>
                      Σ⁻¹考虑了各维度的方差
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>2. 去相关性</strong><br/>
                      Σ⁻¹去除了变量间的相关性
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>3. 量纲无关</strong><br/>
                      自动适应不同的量纲
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">🎯 特殊情况</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>如果Σ = I</strong><br/>
                      （单位矩阵）<br/>
                      马氏距离 = 欧氏距离
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>如果Σ是对角矩阵</strong><br/>
                      马氏距离 = 标准化欧氏距离
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-100 rounded p-4">
                <div className="font-bold text-yellow-800 mb-2 text-sm">💡 直观理解</div>
                <div className="text-xs text-yellow-700">
                  想象数据分布是一个<strong>椭圆形云团</strong>：<br/>
                  • <strong>欧氏距离</strong>：用圆形测量距离（各方向平等）<br/>
                  • <strong>马氏距离</strong>：用椭圆测量距离（沿主轴方向拉伸/压缩）<br/>
                  马氏距离把椭圆"拉"成圆，让距离更合理！
                </div>
              </div>
            </div>
          </div>

          {/* Step by Step Calculation */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🔢 马氏距离的计算步骤</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                让我们通过一个简单的二维例子，逐步计算马氏距离。
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3">示例数据</div>
                <div className="text-xs text-purple-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>数据点：</strong>x = [3, 4]ᵀ
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>分布中心：</strong>μ = [1, 2]ᵀ
                  </div>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    <strong>协方差矩阵：</strong>Σ = [[2, 1], [1, 2]]
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full font-bold text-sm">1</span>
                    <div className="font-bold text-blue-800">计算差值向量</div>
                  </div>
                  <div className="text-xs text-blue-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3 font-mono">
                      Δ = x - μ = [3-1, 4-2]ᵀ = [2, 2]ᵀ
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-green-600 text-white rounded-full font-bold text-sm">2</span>
                    <div className="font-bold text-green-800">计算协方差矩阵的逆</div>
                  </div>
                  <div className="text-xs text-green-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Σ⁻¹ = [[2, 1], [1, 2]]⁻¹<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;= (1/3) × [[2, -1], [-1, 2]]<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;= [[2/3, -1/3], [-1/3, 2/3]]
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full font-bold text-sm">3</span>
                    <div className="font-bold text-purple-800">计算中间结果</div>
                  </div>
                  <div className="text-xs text-purple-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Σ⁻¹Δ = [[2/3, -1/3], [-1/3, 2/3]] × [2, 2]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [2/3×2 - 1/3×2, -1/3×2 + 2/3×2]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [2/3, 2/3]ᵀ
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-orange-600 text-white rounded-full font-bold text-sm">4</span>
                    <div className="font-bold text-orange-800">计算最终距离</div>
                  </div>
                  <div className="text-xs text-orange-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      D² = Δᵀ Σ⁻¹ Δ<br/>
                      &nbsp;&nbsp;&nbsp;= [2, 2] × [2/3, 2/3]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;= 2×2/3 + 2×2/3<br/>
                      &nbsp;&nbsp;&nbsp;= 8/3 ≈ 2.67
                    </div>
                    <div className="bg-orange-100 rounded p-2 font-mono">
                      D = √(8/3) ≈ 1.63
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">📊 对比</div>
                <div className="text-xs text-purple-700 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>欧氏距离：</strong><br/>
                    d = √(2² + 2²) = √8 ≈ 2.83
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>马氏距离：</strong><br/>
                    D ≈ 1.63
                  </div>
                  <div className="bg-purple-200 rounded p-2">
                    马氏距离更小，因为考虑了相关性！
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Geometric Intuition */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">🎨 几何直观理解</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                马氏距离的几何意义可以通过<strong>等距离曲线</strong>来理解。
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-5">
                  <div className="font-bold text-blue-800 mb-3 text-center">欧氏距离</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>等距离曲线：</strong>圆<br/>
                      所有方向的距离增长速度相同
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>公式：</strong><br/>
                      (x-μ₁)² + (x-μ₂)² = r²
                    </div>
                    <div className="bg-blue-100 rounded p-2">
                      <strong>特点：</strong><br/>
                      • 各向同性（isotropic）<br/>
                      • 不考虑数据的椭圆形状
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <div className="font-bold text-green-800 mb-3 text-center">马氏距离</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>等距离曲线：</strong>椭圆<br/>
                      根据数据分布自动调整形状
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>公式：</strong><br/>
                      (x-μ)ᵀ Σ⁻¹ (x-μ) = r²
                    </div>
                    <div className="bg-green-100 rounded p-2">
                      <strong>特点：</strong><br/>
                      • 各向异性（anisotropic）<br/>
                      • 椭圆的形状和方向由Σ决定
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-50 rounded-lg p-5">
                <div className="font-bold text-cyan-800 mb-3 text-center">🔑 关键洞察</div>
                <div className="text-xs text-cyan-700 space-y-3">
                  <div className="bg-white rounded p-3">
                    <strong>1. 椭圆的长轴和短轴</strong><br/>
                    • 长轴：数据方差大的方向<br/>
                    • 短轴：数据方差小的方向<br/>
                    • 马氏距离在长轴方向"宽松"，短轴方向"严格"
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>2. 标准化效果</strong><br/>
                    马氏距离 = 标准化后的欧氏距离<br/>
                    相当于先把椭圆"拉"成圆，再计算欧氏距离
                  </div>
                  <div className="bg-cyan-100 rounded p-3">
                    <strong>3. 概率解释</strong><br/>
                    对于多元正态分布，等马氏距离曲线 = 等概率密度曲线<br/>
                    马氏距离相同 → 概率密度相同
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Properties */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">📋 马氏距离的性质</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="space-y-3">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✅</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2 text-sm">性质1：非负性</div>
                      <div className="text-xs text-green-700">
                        D²(x, μ) ≥ 0，且 D²(x, μ) = 0 当且仅当 x = μ
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✅</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2 text-sm">性质2：对称性</div>
                      <div className="text-xs text-blue-700">
                        D(x, y) = D(y, x)<br/>
                        （如果使用相同的协方差矩阵）
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✅</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2 text-sm">性质3：尺度不变性</div>
                      <div className="text-xs text-purple-700">
                        马氏距离不受量纲变化影响<br/>
                        （因为Σ自动考虑了各维度的尺度）
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✅</span>
                    <div className="flex-1">
                      <div className="font-bold text-orange-800 mb-2 text-sm">性质4：线性变换不变性</div>
                      <div className="text-xs text-orange-700">
                        对数据进行线性变换后，<br/>
                        马氏距离保持相对关系不变
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✅</span>
                    <div className="flex-1">
                      <div className="font-bold text-pink-800 mb-2 text-sm">性质5：卡方分布</div>
                      <div className="text-xs text-pink-700">
                        如果x ~ N(μ, Σ)，则 D²(x, μ) ~ χ²(d)<br/>
                        （d是维度，这是异常值检测的理论基础）
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-4">
                <div className="font-bold text-indigo-800 mb-2 text-sm text-center">💡 实践意义</div>
                <div className="text-xs text-indigo-700 text-center">
                  这些性质使得马氏距离在<strong>异常值检测</strong>、<strong>聚类分析</strong>、<br/>
                  <strong>分类算法</strong>等领域有广泛应用。
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 23.1 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">欧氏距离局限</div>
                <div className="text-xs text-slate-600">
                  • 量纲不一致<br/>
                  • 方差不同<br/>
                  • 忽略相关性<br/>
                  • 不考虑分布
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-yellow-700 mb-2">马氏距离</div>
                <div className="text-xs text-slate-600">
                  • D² = ΔᵀΣ⁻¹Δ<br/>
                  • 自动标准化<br/>
                  • 去相关性<br/>
                  • 量纲无关
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">几何理解</div>
                <div className="text-xs text-slate-600">
                  • 等距离椭圆<br/>
                  • 椭圆→圆变换<br/>
                  • 概率密度等高线<br/>
                  • 各向异性
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-yellow-100 to-lime-100 rounded-lg p-4">
              <div className="font-bold text-yellow-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-yellow-700">
                • <strong>智能距离</strong>：马氏距离能自动适应数据的分布特性<br/>
                • <strong>椭圆视角</strong>：把椭圆形数据云"拉"成圆，再测量距离<br/>
                • <strong>Σ⁻¹的威力</strong>：协方差矩阵的逆包含了所有分布信息<br/>
                • <strong>标准化本质</strong>：马氏距离 = 标准化后的欧氏距离<br/>
                • <strong>下一步</strong>：学习马氏距离的实际应用（23.2-23.3）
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

        {/* Section 23.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-lime-100 text-lime-700 rounded-xl font-bold text-lg">
              23.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">马氏距离的应用</h2>
              <p className="text-slate-500">Applications of Mahalanobis Distance</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在23.1节中，我们学习了马氏距离的定义和性质。
              本节将探讨马氏距离的<strong className="text-lime-600">实际应用</strong>，
              包括<strong>异常值检测</strong>、<strong>分类算法</strong>、<strong>聚类分析</strong>等。
            </p>
          </div>

          {/* Application 1: Outlier Detection */}
          <div className="bg-gradient-to-r from-red-50 to-rose-50 rounded-xl p-6 mb-8 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">🎯 应用1：异常值检测</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700">
                <strong>异常值检测</strong>是马氏距离最重要的应用之一，用于识别数据中的"离群点"。
              </div>

              <div className="bg-red-50 rounded-lg p-5">
                <div className="font-bold text-red-800 mb-3 text-center">基本思想</div>
                <div className="text-sm text-red-700 space-y-3">
                  <div className="bg-white rounded p-4">
                    正常数据点应该<strong>靠近分布中心</strong>，<br/>
                    异常值会有<strong>较大的马氏距离</strong>
                  </div>
                  <div className="bg-white rounded p-4 font-mono text-xs">
                    如果 D²(x, μ) {'>'} threshold<br/>
                    → x 是异常值
                  </div>
                </div>
              </div>

              <div className="bg-rose-50 rounded-lg p-5">
                <div className="font-bold text-rose-800 mb-3">理论基础：卡方分布</div>
                <div className="text-xs text-rose-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>前提：</strong>数据服从多元正态分布 x ~ N(μ, Σ)
                  </div>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    D²(x, μ) ~ χ²(d)
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>阈值设置：</strong><br/>
                    • 95%置信度：χ²₀.₀₅(d)<br/>
                    • 99%置信度：χ²₀.₀₁(d)<br/>
                    • 99.9%置信度：χ²₀.₀₀₁(d)
                  </div>
                  <div className="bg-rose-100 rounded p-3">
                    <strong>例如：</strong>d=2时<br/>
                    • 95%：χ²₀.₀₅(2) ≈ 5.99<br/>
                    • 99%：χ²₀.₀₁(2) ≈ 9.21
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 优势</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • <strong>考虑相关性：</strong>能识别在相关方向上的异常<br/>
                    • <strong>自动标准化：</strong>不受量纲影响<br/>
                    • <strong>多维有效：</strong>适用于高维数据<br/>
                    • <strong>统计理论：</strong>有明确的概率阈值
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">📊 实例：鸢尾花数据</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>场景：</strong>检测鸢尾花测量数据中的异常值
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>步骤：</strong><br/>
                      1. 计算各类别的均值μ和协方差Σ<br/>
                      2. 对每个样本计算D²(x, μ)<br/>
                      3. 设置阈值（如χ²₀.₀₅(4) ≈ 9.49）<br/>
                      4. 标记D² {'>'} 9.49的样本为异常值
                    </div>
                    <div className="bg-blue-100 rounded p-2">
                      <strong>结果：</strong>可以识别出测量错误或罕见变种
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-red-100 rounded p-4">
                <div className="font-bold text-red-800 mb-2 text-sm">⚠️ 注意事项</div>
                <div className="text-xs text-red-700 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>1. 正态性假设：</strong>数据应近似正态分布
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>2. 样本量：</strong>需要足够样本估计Σ（至少n {'>'} d）
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>3. 异常值影响：</strong>异常值会影响μ和Σ的估计<br/>
                    解决：使用稳健估计（如MCD）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Application 2: Classification */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🎯 应用2：分类算法</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                马氏距离可以用于<strong>基于距离的分类</strong>，特别是在贝叶斯分类中。
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3 text-center">最小马氏距离分类器</div>
                <div className="text-sm text-blue-700 space-y-3">
                  <div className="bg-white rounded p-4">
                    <strong>思想：</strong><br/>
                    将新样本x分类到马氏距离最小的类别
                  </div>
                  <div className="bg-white rounded p-4 font-mono text-xs">
                    ŷ = argmin<sub>k</sub> D²(x, μ<sub>k</sub>)<br/>
                    &nbsp;&nbsp;= argmin<sub>k</sub> (x-μ<sub>k</sub>)ᵀ Σ<sub>k</sub>⁻¹ (x-μ<sub>k</sub>)
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-5">
                <div className="font-bold text-indigo-800 mb-3">与贝叶斯分类的关系</div>
                <div className="text-xs text-indigo-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>假设：</strong>每类数据服从正态分布 N(μ<sub>k</sub>, Σ<sub>k</sub>)
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>对数似然：</strong><br/>
                    log p(x|C<sub>k</sub>) = -½D²(x,μ<sub>k</sub>) - ½log|Σ<sub>k</sub>| - 常数
                  </div>
                  <div className="bg-indigo-100 rounded p-3">
                    <strong>特殊情况：</strong>如果Σ<sub>k</sub>=Σ（协方差相同）<br/>
                    最小马氏距离 = 最大后验概率（MAP）
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 优势</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 自动考虑类别形状<br/>
                    • 处理不同方差的类<br/>
                    • 理论基础坚实<br/>
                    • 计算相对简单
                  </div>
                </div>

                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">⚠️ 局限</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • 假设正态分布<br/>
                    • 需要估计Σ<sub>k</sub>（可能不稳定）<br/>
                    • 计算Σ⁻¹成本高<br/>
                    • 样本量要求
                  </div>
                </div>
              </div>

              <div className="bg-blue-100 rounded p-4">
                <div className="font-bold text-blue-800 mb-2 text-sm">🔬 实践应用</div>
                <div className="text-xs text-blue-700 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>医疗诊断：</strong>根据多个指标分类疾病类型
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>人脸识别：</strong>基于面部特征向量的身份识别
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>质量控制：</strong>判断产品是否合格
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Application 3: Clustering */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🎯 应用3：聚类分析</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700">
                在聚类中，马氏距离可以更好地识别<strong>椭圆形簇</strong>。
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3 text-center">马氏距离聚类</div>
                <div className="text-sm text-purple-700 space-y-3">
                  <div className="bg-white rounded p-4">
                    <strong>思想：</strong><br/>
                    使用马氏距离代替欧氏距离进行聚类
                  </div>
                  <div className="bg-white rounded p-4">
                    <strong>常见算法：</strong><br/>
                    • K-means with Mahalanobis distance<br/>
                    • 高斯混合模型（GMM）<br/>
                    • 层次聚类（Ward方法）
                  </div>
                </div>
              </div>

              <div className="bg-pink-50 rounded-lg p-5">
                <div className="font-bold text-pink-800 mb-3">高斯混合模型（GMM）</div>
                <div className="text-xs text-pink-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>模型：</strong><br/>
                    每个簇是一个高斯分布 N(μ<sub>k</sub>, Σ<sub>k</sub>)
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>距离度量：</strong><br/>
                    自然使用马氏距离D²(x, μ<sub>k</sub>)
                  </div>
                  <div className="bg-pink-100 rounded p-3">
                    <strong>优势：</strong><br/>
                    • 可以发现不同形状、大小、方向的簇<br/>
                    • 软聚类：给出概率分配<br/>
                    • EM算法保证收敛
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">📊 对比：欧氏 vs 马氏</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>欧氏距离聚类：</strong><br/>
                      倾向于找到圆形簇
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>马氏距离聚类：</strong><br/>
                      可以找到椭圆形簇
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">🎯 适用场景</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      • 簇的形状不规则
                    </div>
                    <div className="bg-white rounded p-2">
                      • 不同簇方差不同
                    </div>
                    <div className="bg-white rounded p-2">
                      • 变量间有相关性
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">💡 实践提示</div>
                <div className="text-xs text-purple-700">
                  • <strong>初始化：</strong>用K-means初始化GMM<br/>
                  • <strong>正则化：</strong>添加小量到Σ对角线防止奇异<br/>
                  • <strong>模型选择：</strong>用BIC或AIC选择簇数<br/>
                  • <strong>可视化：</strong>绘制等马氏距离椭圆
                </div>
              </div>
            </div>
          </div>

          {/* Application 4: Feature Selection */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🎯 应用4：特征选择与降维</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700">
                马氏距离可以帮助评估<strong>特征的重要性</strong>和<strong>冗余性</strong>。
              </div>

              <div className="space-y-4">
                <div className="bg-emerald-50 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">📏</span>
                    <div className="flex-1">
                      <div className="font-bold text-emerald-800 mb-2">特征重要性评估</div>
                      <div className="text-xs text-emerald-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>思想：</strong><br/>
                          移除某个特征后，类别间的马氏距离变化
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>度量：</strong><br/>
                          • 特征i重要 → 移除后距离显著减小<br/>
                          • 特征i不重要 → 移除后距离变化小
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🔗</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2">冗余特征识别</div>
                      <div className="text-xs text-green-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>思想：</strong><br/>
                          两个特征高度相关 → Σ中相关系数大
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>策略：</strong><br/>
                          • 检查Σ的非对角元素<br/>
                          • 移除冗余特征，保留代表性特征
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-teal-50 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">📉</span>
                    <div className="flex-1">
                      <div className="font-bold text-teal-800 mb-2">与PCA的关系</div>
                      <div className="text-xs text-teal-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>联系：</strong><br/>
                          PCA找到的主成分方向 = Σ的特征向量
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>马氏距离视角：</strong><br/>
                          • 保留主成分 = 保留方差大的方向<br/>
                          • 等价于在主成分空间中计算距离
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Application 5: Other Uses */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 mb-8 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">🎯 应用5：其他重要应用</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-xl">🔍</span>
                    <div className="flex-1">
                      <div className="font-bold text-red-800 mb-2 text-sm">图像匹配</div>
                      <div className="text-xs text-red-700">
                        • 计算图像特征向量间的距离<br/>
                        • 考虑特征的协方差结构<br/>
                        • 提高匹配准确性
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-xl">📊</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2 text-sm">时间序列分析</div>
                      <div className="text-xs text-blue-700">
                        • 比较多变量时间序列<br/>
                        • 考虑变量间的相关性<br/>
                        • 异常模式检测
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-xl">🎯</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2 text-sm">推荐系统</div>
                      <div className="text-xs text-purple-700">
                        • 计算用户/物品相似度<br/>
                        • 考虑特征的分布特性<br/>
                        • 个性化推荐
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-xl">🏥</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2 text-sm">生物信息学</div>
                      <div className="text-xs text-green-700">
                        • 基因表达数据分析<br/>
                        • 识别差异表达基因<br/>
                        • 样本分类
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-xl">🌐</span>
                    <div className="flex-1">
                      <div className="font-bold text-yellow-800 mb-2 text-sm">入侵检测</div>
                      <div className="text-xs text-yellow-700">
                        • 网络流量异常检测<br/>
                        • 多维特征空间<br/>
                        • 实时监控
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-xl">📈</span>
                    <div className="flex-1">
                      <div className="font-bold text-pink-800 mb-2 text-sm">金融风险</div>
                      <div className="text-xs text-pink-700">
                        • 投资组合风险评估<br/>
                        • 信用评分<br/>
                        • 欺诈检测
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Practical Implementation */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">💻 实践：Python实现</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                让我们看看如何在Python中使用马氏距离。
              </div>

              <div className="bg-slate-900 rounded-lg p-5">
                <div className="font-bold text-slate-200 mb-3">基础实现</div>
                <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
from scipy.spatial.distance import mahalanobis
from scipy.stats import chi2

# 1. 计算马氏距离
def compute_mahalanobis(x, mean, cov):
    """
    x: 数据点 (d维)
    mean: 均值向量 (d维)
    cov: 协方差矩阵 (d×d)
    """
    inv_cov = np.linalg.inv(cov)
    diff = x - mean
    dist_sq = np.dot(np.dot(diff, inv_cov), diff)
    return np.sqrt(dist_sq)

# 或使用scipy
dist = mahalanobis(x, mean, np.linalg.inv(cov))`}
                </pre>
              </div>

              <div className="bg-slate-900 rounded-lg p-5">
                <div className="font-bold text-slate-200 mb-3">异常值检测</div>
                <pre className="text-xs text-green-400 overflow-x-auto">
{`# 2. 异常值检测
def detect_outliers(X, alpha=0.05):
    """
    X: 数据矩阵 (n×d)
    alpha: 显著性水平
    """
    n, d = X.shape
    mean = np.mean(X, axis=0)
    cov = np.cov(X.T)
    inv_cov = np.linalg.inv(cov)
    
    # 计算每个点的马氏距离平方
    distances = []
    for i in range(n):
        diff = X[i] - mean
        dist_sq = np.dot(np.dot(diff, inv_cov), diff)
        distances.append(dist_sq)
    
    # 卡方分布阈值
    threshold = chi2.ppf(1-alpha, df=d)
    
    # 标记异常值
    outliers = np.array(distances) > threshold
    return outliers, distances`}
                </pre>
              </div>

              <div className="bg-slate-900 rounded-lg p-5">
                <div className="font-bold text-slate-200 mb-3">分类应用</div>
                <pre className="text-xs text-green-400 overflow-x-auto">
{`# 3. 最小马氏距离分类
def mahalanobis_classifier(x, means, covs):
    """
    x: 新样本
    means: 各类别的均值 [μ₁, μ₂, ...]
    covs: 各类别的协方差 [Σ₁, Σ₂, ...]
    """
    distances = []
    for mean, cov in zip(means, covs):
        dist = compute_mahalanobis(x, mean, cov)
        distances.append(dist)
    
    return np.argmin(distances)  # 返回最近类别`}
                </pre>
              </div>

              <div className="bg-cyan-100 rounded p-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">💡 实用技巧</div>
                <div className="text-xs text-cyan-700 space-y-1">
                  • <strong>数值稳定性：</strong>使用np.linalg.lstsq代替直接求逆<br/>
                  • <strong>正则化：</strong>cov + λI 防止奇异矩阵<br/>
                  • <strong>高维数据：</strong>考虑使用收缩估计（shrinkage）<br/>
                  • <strong>大数据：</strong>使用增量算法或采样
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Summary */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">📊 总结：何时使用马氏距离？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="font-bold text-green-800 text-center mb-2">✅ 推荐使用</div>
                  
                  <div className="bg-green-50 rounded p-4">
                    <div className="font-bold text-green-800 mb-2 text-sm">数据特征</div>
                    <div className="text-xs text-green-700">
                      • 变量间有相关性<br/>
                      • 不同变量方差差异大<br/>
                      • 量纲不一致<br/>
                      • 数据近似正态分布
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-4">
                    <div className="font-bold text-emerald-800 mb-2 text-sm">应用场景</div>
                    <div className="text-xs text-emerald-700">
                      • 异常值检测<br/>
                      • 多元正态分类<br/>
                      • 椭圆形簇聚类<br/>
                      • 需要统计理论支撑
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="font-bold text-red-800 text-center mb-2">⚠️ 谨慎使用</div>
                  
                  <div className="bg-red-50 rounded p-4">
                    <div className="font-bold text-red-800 mb-2 text-sm">数据特征</div>
                    <div className="text-xs text-red-700">
                      • 样本量小（n {'<'} d）<br/>
                      • 非正态分布<br/>
                      • 协方差矩阵奇异<br/>
                      • 存在大量异常值
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded p-4">
                    <div className="font-bold text-orange-800 mb-2 text-sm">其他情况</div>
                    <div className="text-xs text-orange-700">
                      • 计算资源有限（Σ⁻¹昂贵）<br/>
                      • 实时系统（速度要求高）<br/>
                      • 简单数据（欧氏距离足够）<br/>
                      • 无法估计Σ
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-4">
                <div className="font-bold text-indigo-800 mb-2 text-sm text-center">🎯 决策建议</div>
                <div className="text-xs text-indigo-700 text-center">
                  如果数据有<strong>明显的协方差结构</strong>且样本量充足，<br/>
                  马氏距离通常比欧氏距离有显著优势。<br/>
                  但要注意<strong>样本量要求</strong>和<strong>正态性假设</strong>。
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 23.2 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">异常值检测</div>
                <div className="text-xs text-slate-600">
                  • D² ~ χ²(d)<br/>
                  • 设置阈值<br/>
                  • 考虑相关性<br/>
                  • 统计理论支撑
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">分类与聚类</div>
                <div className="text-xs text-slate-600">
                  • 最小距离分类<br/>
                  • 与贝叶斯联系<br/>
                  • GMM聚类<br/>
                  • 椭圆形簇
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">其他应用</div>
                <div className="text-xs text-slate-600">
                  • 特征选择<br/>
                  • 图像匹配<br/>
                  • 金融风险<br/>
                  • 生物信息
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-lime-100 to-yellow-100 rounded-lg p-4">
              <div className="font-bold text-lime-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-lime-700">
                • <strong>应用广泛</strong>：从异常检测到分类聚类，马氏距离无处不在<br/>
                • <strong>理论基础</strong>：卡方分布为异常检测提供统计依据<br/>
                • <strong>实践价值</strong>：Python实现简单，scipy提供现成工具<br/>
                • <strong>注意事项</strong>：样本量、正态性、数值稳定性都很重要<br/>
                • <strong>权衡考虑</strong>：马氏距离强大但有前提条件
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-lime-300 to-transparent"></div>
          <span className="text-lime-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-lime-300 to-transparent"></div>
        </div>

        {/* Section 23.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-yellow-100 text-yellow-700 rounded-xl font-bold text-lg">
              23.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">马氏距离的计算与优化</h2>
              <p className="text-slate-500">Computation and Optimization</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在实际应用中，马氏距离的<strong className="text-yellow-600">计算效率</strong>和<strong>数值稳定性</strong>至关重要。
              本节将探讨<strong>高维数据</strong>、<strong>大规模数据</strong>、<strong>稳健估计</strong>等实践中的关键问题。
            </p>
          </div>

          {/* Challenge 1: High Dimensional Data */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6 mb-8 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">🚨 挑战1：高维数据问题</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700">
                当数据维度d接近或超过样本量n时，协方差矩阵的估计变得<strong>不稳定甚至奇异</strong>。
              </div>

              <div className="bg-red-50 rounded-lg p-5">
                <div className="font-bold text-red-800 mb-3 text-center">维数灾难</div>
                <div className="text-sm text-red-700 space-y-3">
                  <div className="bg-white rounded p-4">
                    <strong>问题根源：</strong><br/>
                    估计d×d协方差矩阵需要d(d+1)/2个参数，<br/>
                    但只有n个样本
                  </div>
                  <div className="bg-white rounded p-4 font-mono text-xs">
                    如果 n {'<'} d：Σ̂ 必然奇异（不可逆）<br/>
                    如果 n ≈ d：Σ̂ 数值不稳定
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-orange-50 rounded-lg p-5">
                  <div className="font-bold text-orange-800 mb-3">症状表现</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>1. 矩阵奇异：</strong><br/>
                      det(Σ̂) ≈ 0，无法计算Σ̂⁻¹
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>2. 条件数大：</strong><br/>
                      最大特征值/最小特征值 → ∞<br/>
                      数值计算极不稳定
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>3. 过拟合：</strong><br/>
                      Σ̂对训练数据过度拟合，<br/>
                      泛化性能差
                    </div>
                  </div>
                </div>

                <div className="bg-rose-50 rounded-lg p-5">
                  <div className="font-bold text-rose-800 mb-3">解决方案</div>
                  <div className="text-xs text-rose-700 space-y-3">
                    <div className="bg-white rounded p-3">
                      <strong>方案1：正则化</strong><br/>
                      Σ̃ = Σ̂ + λI（岭正则化）<br/>
                      • λ确保矩阵正定<br/>
                      • 改善条件数<br/>
                      • 交叉验证选择λ
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>方案2：收缩估计（Shrinkage）</strong><br/>
                      Σ̃ = (1-α)Σ̂ + αT<br/>
                      • T是目标矩阵（如对角矩阵）<br/>
                      • α∈[0,1]是收缩系数<br/>
                      • Ledoit-Wolf方法自动选择α
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>方案3：降维</strong><br/>
                      先用PCA降到d'维（d' {'<'}{'<'} n）<br/>
                      然后在低维空间计算马氏距离
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>方案4：稀疏估计</strong><br/>
                      假设Σ⁻¹是稀疏的（Graphical Lasso）<br/>
                      减少需要估计的参数数量
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-red-100 rounded p-4">
                <div className="font-bold text-red-800 mb-2 text-sm">💡 实践经验</div>
                <div className="text-xs text-red-700">
                  <strong>经验法则：</strong><br/>
                  • n {'>'} 5d：可以直接使用样本协方差<br/>
                  • 2d {'<'} n {'<'} 5d：建议使用收缩估计<br/>
                  • n {'<'} 2d：必须降维或正则化<br/>
                  • n {'<'} d：样本协方差完全不可用
                </div>
              </div>
            </div>
          </div>

          {/* Challenge 2: Numerical Stability */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">⚡ 挑战2：数值稳定性</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                即使n {'>'} d，直接求逆Σ̂也可能导致<strong>数值问题</strong>。
              </div>

              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-5">
                  <div className="font-bold text-blue-800 mb-3">问题根源</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>1. 浮点数精度：</strong><br/>
                      64位浮点数约16位有效数字<br/>
                      条件数大时，误差放大
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>2. 矩阵求逆误差：</strong><br/>
                      inv(Σ̂)的误差 ∝ cond(Σ̂) × 机器精度<br/>
                      条件数越大，误差越大
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>3. 累积误差：</strong><br/>
                      (x-μ)ᵀΣ⁻¹(x-μ)涉及多次矩阵运算<br/>
                      误差层层累积
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 rounded-lg p-5">
                  <div className="font-bold text-indigo-800 mb-3">更好的计算方法</div>
                  <div className="text-xs text-indigo-700 space-y-3">
                    <div className="bg-white rounded p-3">
                      <strong>方法1：Cholesky分解</strong><br/>
                      Σ = LLᵀ（L是下三角矩阵）<br/>
                      D² = ||L⁻¹(x-μ)||²<br/>
                      • 只需解三角线性方程组<br/>
                      • 比直接求逆稳定<br/>
                      • 计算复杂度O(d³/6)
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>方法2：SVD分解</strong><br/>
                      Σ = UΛUᵀ（特征值分解）<br/>
                      D² = (x-μ)ᵀUΛ⁻¹Uᵀ(x-μ)<br/>
                      • 最稳定的方法<br/>
                      • 自动处理小特征值<br/>
                      • 计算复杂度较高O(d³)
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>方法3：QR分解</strong><br/>
                      适用于增量更新场景<br/>
                      在线算法的基础
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-lg p-5">
                <div className="font-bold text-slate-200 mb-3">Python实现对比</div>
                <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np

# ❌ 不推荐：直接求逆
inv_cov = np.linalg.inv(cov)
dist_sq = np.dot(diff, np.dot(inv_cov, diff))

# ✅ 推荐：Cholesky分解
L = np.linalg.cholesky(cov)
y = np.linalg.solve(L, diff)  # 解 Ly = diff
dist_sq = np.dot(y, y)

# ✅ 最稳定：SVD
U, s, _ = np.linalg.svd(cov)
inv_s = 1.0 / s
inv_s[s < 1e-10] = 0  # 处理小特征值
temp = np.dot(U, inv_s[:, None] * U.T)
dist_sq = np.dot(diff, np.dot(temp, diff))`}
                </pre>
              </div>

              <div className="bg-blue-100 rounded p-4">
                <div className="font-bold text-blue-800 mb-2 text-sm">🎯 选择建议</div>
                <div className="text-xs text-blue-700">
                  • <strong>正定且条件数小：</strong>Cholesky（最快）<br/>
                  • <strong>可能近奇异：</strong>SVD（最稳定）<br/>
                  • <strong>高维数据：</strong>先降维再计算<br/>
                  • <strong>大规模数据：</strong>考虑近似方法
                </div>
              </div>
            </div>
          </div>

          {/* Challenge 3: Robust Estimation */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🛡️ 挑战3：稳健估计</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700">
                样本均值和协方差对<strong>异常值极其敏感</strong>，一个异常值就能严重扭曲估计。
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3 text-center">异常值的影响</div>
                <div className="text-sm text-purple-700 space-y-3">
                  <div className="bg-white rounded p-4">
                    <strong>悖论：</strong><br/>
                    我们用马氏距离检测异常值，<br/>
                    但异常值会污染μ̂和Σ̂，<br/>
                    导致无法正确识别异常值！
                  </div>
                  <div className="bg-white rounded p-4">
                    <strong>掩蔽效应（Masking）：</strong><br/>
                    异常值拉动均值和协方差，<br/>
                    使自己看起来"正常"
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-pink-50 rounded-lg p-5">
                  <div className="font-bold text-pink-800 mb-3">稳健估计方法</div>
                  <div className="text-xs text-pink-700 space-y-3">
                    <div className="bg-white rounded p-3">
                      <strong>1. 最小协方差行列式（MCD）</strong><br/>
                      • 寻找h个点（h≈n/2）使det(Σ)最小<br/>
                      • 用这h个点估计μ和Σ<br/>
                      • 最多可容忍50%的异常值<br/>
                      • 计算复杂，但非常稳健
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>2. M估计量</strong><br/>
                      • 加权最小二乘，异常点权重小<br/>
                      • 迭代重加权算法<br/>
                      • Huber估计、Tukey估计等
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>3. 截尾估计</strong><br/>
                      • 移除最极端的α%数据<br/>
                      • 用剩余数据估计<br/>
                      • 简单但效果有限
                    </div>
                  </div>
                </div>

                <div className="bg-rose-50 rounded-lg p-5">
                  <div className="font-bold text-rose-800 mb-3">Python实现：MCD</div>
                  <div className="bg-slate-900 rounded-lg p-4 mt-3">
                    <pre className="text-xs text-green-400 overflow-x-auto">
{`from sklearn.covariance import MinCovDet

# 稳健协方差估计
mcd = MinCovDet(support_fraction=0.5, random_state=0)
mcd.fit(X)

# 稳健的均值和协方差
robust_mean = mcd.location_
robust_cov = mcd.covariance_

# 计算稳健马氏距离
robust_dist = mcd.mahalanobis(X)

# 异常值检测
threshold = chi2.ppf(0.95, df=X.shape[1])
outliers = robust_dist > threshold`}
                    </pre>
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">⚖️ 权衡考虑</div>
                <div className="text-xs text-purple-700">
                  <strong>稳健估计的代价：</strong><br/>
                  • 计算成本高（MCD约O(n²d³)）<br/>
                  • 在无异常值时效率略低于经典估计<br/>
                  • 需要足够样本量（n {'>'} 5d）<br/>
                  <strong>建议：</strong>怀疑有异常值时使用稳健估计
                </div>
              </div>
            </div>
          </div>

          {/* Challenge 4: Large Scale Data */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">📈 挑战4：大规模数据</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700">
                当数据量n很大时，完整存储和计算Σ变得<strong>内存和时间上不可行</strong>。
              </div>

              <div className="space-y-4">
                <div className="bg-emerald-50 rounded-lg p-5">
                  <div className="font-bold text-emerald-800 mb-3">挑战</div>
                  <div className="text-xs text-emerald-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>内存：</strong>d×d矩阵需要8d²字节（d=1000→8MB）
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>时间：</strong>计算Σ需要O(nd²)，求逆O(d³)
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>更新：</strong>新增数据时需要重新计算整个Σ
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-5">
                  <div className="font-bold text-green-800 mb-3">解决方案</div>
                  <div className="text-xs text-green-700 space-y-3">
                    <div className="bg-white rounded p-3">
                      <strong>1. 在线/增量算法</strong><br/>
                      • Welford算法更新均值和方差<br/>
                      • 无需存储所有数据<br/>
                      • O(d²)内存，O(d²)时间每个样本
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>2. 分块处理</strong><br/>
                      • 将数据分成小批次<br/>
                      • 每批计算局部统计量<br/>
                      • 合并得到全局统计量
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>3. 随机采样</strong><br/>
                      • 用子样本估计Σ<br/>
                      • 理论保证：样本量约O(d log d)足够<br/>
                      • 适用于非常大的n
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>4. 低秩近似</strong><br/>
                      • Σ ≈ UU^T + σ²I（低秩+对角）<br/>
                      • Woodbury矩阵恒等式快速求逆<br/>
                      • 适用于数据在低维子空间
                    </div>
                  </div>
                </div>

                <div className="bg-teal-50 rounded-lg p-5">
                  <div className="font-bold text-teal-800 mb-3">在线算法示例</div>
                  <div className="bg-slate-900 rounded-lg p-4 mt-3">
                    <pre className="text-xs text-green-400 overflow-x-auto">
{`class OnlineMahalanobis:
    def __init__(self, d):
        self.n = 0
        self.mean = np.zeros(d)
        self.M2 = np.zeros((d, d))  # 二阶矩
    
    def update(self, x):
        """增量更新统计量"""
        self.n += 1
        delta = x - self.mean
        self.mean += delta / self.n
        delta2 = x - self.mean
        self.M2 += np.outer(delta, delta2)
    
    def get_cov(self):
        """获取当前协方差估计"""
        if self.n < 2:
            return None
        return self.M2 / (self.n - 1)
    
    def mahalanobis(self, x):
        """计算马氏距离"""
        cov = self.get_cov()
        if cov is None:
            return None
        diff = x - self.mean
        # 使用Cholesky求解
        L = np.linalg.cholesky(cov + 1e-6*np.eye(len(x)))
        y = np.linalg.solve(L, diff)
        return np.sqrt(np.dot(y, y))`}
                    </pre>
                  </div>
                </div>
              </div>

              <div className="bg-green-100 rounded p-4">
                <div className="font-bold text-green-800 mb-2 text-sm">🚀 性能对比</div>
                <div className="text-xs text-green-700">
                  • <strong>批处理：</strong>O(nd²)时间，O(nd)内存<br/>
                  • <strong>在线算法：</strong>O(d²)时间每样本，O(d²)内存<br/>
                  • <strong>低秩近似：</strong>O(dk²)时间，O(dk)内存（k{'<'}{'<'}d）<br/>
                  • <strong>采样：</strong>O(md²)时间（m是样本量，m{'<'}{'<'}n）
                </div>
              </div>
            </div>
          </div>

          {/* Computational Complexity Summary */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">⏱️ 计算复杂度总结</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-cyan-100">
                      <th className="border border-cyan-300 p-2">操作</th>
                      <th className="border border-cyan-300 p-2">时间复杂度</th>
                      <th className="border border-cyan-300 p-2">空间复杂度</th>
                      <th className="border border-cyan-300 p-2">备注</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-blue-50">
                      <td className="border border-cyan-300 p-2 font-bold">计算Σ</td>
                      <td className="border border-cyan-300 p-2">O(nd²)</td>
                      <td className="border border-cyan-300 p-2">O(nd)</td>
                      <td className="border border-cyan-300 p-2">n个样本，d维</td>
                    </tr>
                    <tr className="bg-green-50">
                      <td className="border border-cyan-300 p-2 font-bold">直接求逆</td>
                      <td className="border border-cyan-300 p-2">O(d³)</td>
                      <td className="border border-cyan-300 p-2">O(d²)</td>
                      <td className="border border-cyan-300 p-2">不推荐</td>
                    </tr>
                    <tr className="bg-purple-50">
                      <td className="border border-cyan-300 p-2 font-bold">Cholesky</td>
                      <td className="border border-cyan-300 p-2">O(d³/6)</td>
                      <td className="border border-cyan-300 p-2">O(d²)</td>
                      <td className="border border-cyan-300 p-2">最快的稳定方法</td>
                    </tr>
                    <tr className="bg-orange-50">
                      <td className="border border-cyan-300 p-2 font-bold">SVD</td>
                      <td className="border border-cyan-300 p-2">O(d³)</td>
                      <td className="border border-cyan-300 p-2">O(d²)</td>
                      <td className="border border-cyan-300 p-2">最稳定</td>
                    </tr>
                    <tr className="bg-pink-50">
                      <td className="border border-cyan-300 p-2 font-bold">计算单个D²</td>
                      <td className="border border-cyan-300 p-2">O(d²)</td>
                      <td className="border border-cyan-300 p-2">O(d)</td>
                      <td className="border border-cyan-300 p-2">已有Σ⁻¹</td>
                    </tr>
                    <tr className="bg-yellow-50">
                      <td className="border border-cyan-300 p-2 font-bold">计算n个D²</td>
                      <td className="border border-cyan-300 p-2">O(nd²)</td>
                      <td className="border border-cyan-300 p-2">O(n)</td>
                      <td className="border border-cyan-300 p-2">批量计算</td>
                    </tr>
                    <tr className="bg-red-50">
                      <td className="border border-cyan-300 p-2 font-bold">MCD稳健估计</td>
                      <td className="border border-cyan-300 p-2">O(n²d³)</td>
                      <td className="border border-cyan-300 p-2">O(nd)</td>
                      <td className="border border-cyan-300 p-2">计算昂贵</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <div className="bg-blue-50 rounded p-3">
                  <div className="font-bold text-blue-800 mb-2 text-sm">小数据</div>
                  <div className="text-xs text-blue-700">
                    n {'<'} 10,000<br/>
                    d {'<'} 100<br/>
                    → 直接计算
                  </div>
                </div>
                <div className="bg-green-50 rounded p-3">
                  <div className="font-bold text-green-800 mb-2 text-sm">中等数据</div>
                  <div className="text-xs text-green-700">
                    n ~ 100,000<br/>
                    d ~ 1,000<br/>
                    → 分块/采样
                  </div>
                </div>
                <div className="bg-orange-50 rounded p-3">
                  <div className="font-bold text-orange-800 mb-2 text-sm">大数据</div>
                  <div className="text-xs text-orange-700">
                    n {'>'} 1,000,000<br/>
                    → 在线算法<br/>
                    d {'>'} 10,000<br/>
                    → 降维/低秩
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Best Practices */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">✨ 最佳实践指南</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">1️⃣</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2 text-sm">数据预处理</div>
                      <div className="text-xs text-blue-700">
                        • 检查缺失值和异常值<br/>
                        • 考虑数据变换（如log变换）<br/>
                        • 标准化可选（马氏距离自动标准化）
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">2️⃣</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2 text-sm">样本量检查</div>
                      <div className="text-xs text-green-700">
                        • 计算n/d比率<br/>
                        • n {'<'} 2d：必须正则化或降维<br/>
                        • 2d ≤ n {'<'} 5d：使用收缩估计<br/>
                        • n ≥ 5d：可以使用经典估计
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">3️⃣</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2 text-sm">选择合适的方法</div>
                      <div className="text-xs text-purple-700 space-y-1">
                        <strong>有异常值？</strong>→ 稳健估计（MCD）<br/>
                        <strong>高维？</strong>→ 收缩/正则化<br/>
                        <strong>大数据？</strong>→ 在线算法<br/>
                        <strong>实时？</strong>→ 预计算Σ⁻¹
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">4️⃣</span>
                    <div className="flex-1">
                      <div className="font-bold text-orange-800 mb-2 text-sm">数值稳定性</div>
                      <div className="text-xs text-orange-700">
                        • 使用Cholesky或SVD，避免直接求逆<br/>
                        • 添加小量正则化（cov + 1e-6*I）<br/>
                        • 检查条件数（cond(Σ) {'<'} 1e10）
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">5️⃣</span>
                    <div className="flex-1">
                      <div className="font-bold text-pink-800 mb-2 text-sm">验证结果</div>
                      <div className="text-xs text-pink-700">
                        • 检查D²的分布（应该近似χ²(d)）<br/>
                        • QQ图验证正态性<br/>
                        • 交叉验证评估性能<br/>
                        • 可视化等距离椭圆
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">6️⃣</span>
                    <div className="flex-1">
                      <div className="font-bold text-yellow-800 mb-2 text-sm">性能优化</div>
                      <div className="text-xs text-yellow-700">
                        • 预计算并缓存Σ⁻¹<br/>
                        • 批量计算多个距离<br/>
                        • 考虑GPU加速（大规模）<br/>
                        • 使用专业库（sklearn, scipy）
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Complete Workflow */}
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6 mb-8 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🔄 完整工作流程</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="space-y-3">
                <div className="bg-slate-900 rounded-lg p-5">
                  <div className="font-bold text-slate-200 mb-3">完整示例：异常值检测</div>
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
from sklearn.covariance import EmpiricalCovariance, MinCovDet
from sklearn.covariance import LedoitWolf
from scipy.stats import chi2
import matplotlib.pyplot as plt

def robust_mahalanobis_outliers(X, alpha=0.05, method='mcd'):
    """
    完整的异常值检测流程
    
    Parameters:
    -----------
    X : array-like (n, d)
        数据矩阵
    alpha : float
        显著性水平
    method : str
        'empirical', 'mcd', 'ledoit_wolf'
    """
    n, d = X.shape
    
    # 1. 检查样本量
    if n < 2 * d:
        print(f"警告：n={n}, d={d}, n/d={n/d:.2f} < 2")
        print("建议：使用收缩估计或降维")
        method = 'ledoit_wolf'
    
    # 2. 选择估计器
    if method == 'empirical':
        estimator = EmpiricalCovariance()
    elif method == 'mcd':
        estimator = MinCovDet(support_fraction=0.5)
    elif method == 'ledoit_wolf':
        estimator = LedoitWolf()
    
    # 3. 拟合估计器
    estimator.fit(X)
    
    # 4. 计算马氏距离
    dist_sq = estimator.mahalanobis(X)
    
    # 5. 设置阈值
    threshold = chi2.ppf(1 - alpha, df=d)
    
    # 6. 识别异常值
    outliers = dist_sq > threshold
    
    # 7. 可视化（2D情况）
    if d == 2:
        plt.figure(figsize=(10, 5))
        
        # 左图：数据点
        plt.subplot(1, 2, 1)
        plt.scatter(X[~outliers, 0], X[~outliers, 1], 
                   c='blue', label='Normal', alpha=0.6)
        plt.scatter(X[outliers, 0], X[outliers, 1], 
                   c='red', label='Outlier', alpha=0.8)
        plt.title('Outlier Detection')
        plt.legend()
        
        # 右图：距离分布
        plt.subplot(1, 2, 2)
        plt.hist(dist_sq[~outliers], bins=30, 
                alpha=0.6, label='Normal', density=True)
        plt.hist(dist_sq[outliers], bins=10, 
                alpha=0.6, label='Outlier', density=True)
        plt.axvline(threshold, color='red', 
                   linestyle='--', label='Threshold')
        plt.xlabel('Mahalanobis Distance²')
        plt.legend()
        plt.tight_layout()
        plt.show()
    
    # 8. 返回结果
    return {
        'outliers': outliers,
        'distances': np.sqrt(dist_sq),
        'threshold': np.sqrt(threshold),
        'mean': estimator.location_,
        'cov': estimator.covariance_,
        'n_outliers': outliers.sum()
    }

# 使用示例
# result = robust_mahalanobis_outliers(X, alpha=0.01, method='mcd')
# print(f"检测到 {result['n_outliers']} 个异常值")`}
                  </pre>
                </div>

                <div className="bg-amber-100 rounded p-4">
                  <div className="font-bold text-amber-800 mb-2 text-sm">💡 代码亮点</div>
                  <div className="text-xs text-amber-700 space-y-1">
                    • <strong>自动方法选择：</strong>根据n/d比率选择合适方法<br/>
                    • <strong>多种估计器：</strong>经典、稳健、收缩三种选择<br/>
                    • <strong>完整诊断：</strong>返回所有关键信息<br/>
                    • <strong>可视化：</strong>二维情况自动绘图<br/>
                    • <strong>统计理论：</strong>基于卡方分布设置阈值
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 23.3 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">高维问题</div>
                <div className="text-xs text-slate-600">
                  • n {'<'} d不可用<br/>
                  • 正则化/收缩<br/>
                  • 降维方法<br/>
                  • 稀疏估计
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">数值稳定</div>
                <div className="text-xs text-slate-600">
                  • Cholesky分解<br/>
                  • SVD最稳定<br/>
                  • 避免直接求逆<br/>
                  • 处理小特征值
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">稳健估计</div>
                <div className="text-xs text-slate-600">
                  • MCD方法<br/>
                  • M估计量<br/>
                  • 对抗异常值<br/>
                  • 掩蔽效应
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">大规模数据</div>
                <div className="text-xs text-slate-600">
                  • 在线算法<br/>
                  • 分块处理<br/>
                  • 随机采样<br/>
                  • 低秩近似
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-amber-700 mb-2">最佳实践</div>
                <div className="text-xs text-slate-600">
                  • 检查n/d比率<br/>
                  • 选择合适方法<br/>
                  • 验证结果<br/>
                  • 性能优化
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-yellow-100 to-lime-100 rounded-lg p-4">
              <div className="font-bold text-yellow-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-yellow-700">
                • <strong>实践挑战</strong>：高维、数值稳定、异常值、大规模是四大挑战<br/>
                • <strong>解决方案</strong>：正则化、Cholesky、稳健估计、在线算法<br/>
                • <strong>权衡考虑</strong>：准确性vs效率、稳健性vs速度<br/>
                • <strong>工具完备</strong>：sklearn提供了完整的工具链<br/>
                • <strong>实战导向</strong>：完整代码示例可直接使用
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

        {/* Section 23.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-lime-100 text-lime-700 rounded-xl font-bold text-lg">
              23.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">综合案例与总结</h2>
              <p className="text-slate-500">Case Study and Summary</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节通过<strong className="text-lime-600">完整的综合案例</strong>，
              展示马氏距离在实际数据分析中的应用，
              并对本章内容进行<strong>系统总结</strong>。
            </p>
          </div>

          {/* Comprehensive Case Study */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📊 综合案例：信用卡欺诈检测</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700 mb-3">
                让我们通过一个完整的信用卡欺诈检测案例，展示马氏距离的实际应用。
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3">问题背景</div>
                <div className="text-xs text-blue-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>任务：</strong>检测信用卡交易中的异常行为
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>数据：</strong>30个特征（交易金额、时间、地点等）
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>挑战：</strong><br/>
                    • 特征量纲差异大（金额vs时间）<br/>
                    • 特征间高度相关<br/>
                    • 正常交易远多于欺诈（不平衡）<br/>
                    • 实时检测要求
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-5">
                <div className="font-bold text-indigo-800 mb-3">完整解决方案</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.covariance import EmpiricalCovariance
from scipy.stats import chi2
import matplotlib.pyplot as plt

# 步骤1：数据加载与预处理
def preprocess_data(df):
    """预处理信用卡交易数据"""
    # 移除缺失值
    df = df.dropna()
    
    # 分离正常交易（用于训练）
    normal_transactions = df[df['fraud'] == 0].copy()
    X_normal = normal_transactions.drop(['fraud'], axis=1)
    
    # 特征选择：移除高度相关的特征
    corr_matrix = X_normal.corr().abs()
    upper = corr_matrix.where(
        np.triu(np.ones(corr_matrix.shape), k=1).astype(bool)
    )
    to_drop = [col for col in upper.columns 
               if any(upper[col] > 0.95)]
    X_normal = X_normal.drop(to_drop, axis=1)
    
    return X_normal, df

# 步骤2：构建马氏距离模型
class FraudDetector:
    def __init__(self, contamination=0.01, use_pca=True):
        self.contamination = contamination
        self.use_pca = use_pca
        self.pca = None
        self.cov_estimator = None
        self.threshold = None
        
    def fit(self, X_normal):
        """在正常交易上训练模型"""
        n, d = X_normal.shape
        
        # 降维（如果维度过高）
        if self.use_pca and d > 20:
            # 保留95%方差
            self.pca = PCA(n_components=0.95)
            X_train = self.pca.fit_transform(X_normal)
            print(f"PCA降维：{d} → {X_train.shape[1]}")
        else:
            X_train = X_normal
        
        # 估计协方差（根据样本量选择方法）
        n_train, d_train = X_train.shape
        if n_train > 5 * d_train:
            # 样本充足，使用经典估计
            self.cov_estimator = EmpiricalCovariance()
            print("使用经典协方差估计")
        else:
            # 样本不足，使用收缩估计
            from sklearn.covariance import LedoitWolf
            self.cov_estimator = LedoitWolf()
            print("使用Ledoit-Wolf收缩估计")
        
        self.cov_estimator.fit(X_train)
        
        # 计算训练数据的马氏距离
        dist_sq = self.cov_estimator.mahalanobis(X_train)
        
        # 设置阈值（卡方分布）
        self.threshold = chi2.ppf(
            1 - self.contamination, 
            df=d_train
        )
        
        print(f"阈值设置为：{np.sqrt(self.threshold):.2f}")
        print(f"训练集异常率：{(dist_sq > self.threshold).mean():.2%}")
        
        return self
    
    def predict(self, X):
        """预测新交易是否为欺诈"""
        # 应用相同的预处理
        if self.pca is not None:
            X = self.pca.transform(X)
        
        # 计算马氏距离
        dist_sq = self.cov_estimator.mahalanobis(X)
        
        # 判断异常
        is_fraud = dist_sq > self.threshold
        
        return is_fraud, np.sqrt(dist_sq)
    
    def score(self, X):
        """返回异常分数（距离）"""
        if self.pca is not None:
            X = self.pca.transform(X)
        dist_sq = self.cov_estimator.mahalanobis(X)
        return np.sqrt(dist_sq)

# 步骤3：模型评估
def evaluate_model(detector, X_test, y_test):
    """评估模型性能"""
    predictions, distances = detector.predict(X_test)
    
    from sklearn.metrics import (
        classification_report,
        confusion_matrix,
        roc_auc_score,
        roc_curve
    )
    
    # 混淆矩阵
    cm = confusion_matrix(y_test, predictions)
    print("\\n混淆矩阵：")
    print(cm)
    
    # 分类报告
    print("\\n分类报告：")
    print(classification_report(y_test, predictions))
    
    # ROC-AUC
    auc = roc_auc_score(y_test, distances)
    print(f"\\nROC-AUC: {auc:.4f}")
    
    # 可视化
    plt.figure(figsize=(12, 4))
    
    # 距离分布
    plt.subplot(1, 3, 1)
    plt.hist(distances[y_test==0], bins=50, 
            alpha=0.6, label='Normal', density=True)
    plt.hist(distances[y_test==1], bins=30, 
            alpha=0.6, label='Fraud', density=True)
    plt.axvline(np.sqrt(detector.threshold), 
               color='red', linestyle='--', label='Threshold')
    plt.xlabel('Mahalanobis Distance')
    plt.legend()
    plt.title('Distance Distribution')
    
    # ROC曲线
    plt.subplot(1, 3, 2)
    fpr, tpr, _ = roc_curve(y_test, distances)
    plt.plot(fpr, tpr, label=f'AUC={auc:.3f}')
    plt.plot([0, 1], [0, 1], 'k--')
    plt.xlabel('False Positive Rate')
    plt.ylabel('True Positive Rate')
    plt.legend()
    plt.title('ROC Curve')
    
    # 混淆矩阵热图
    plt.subplot(1, 3, 3)
    plt.imshow(cm, cmap='Blues')
    plt.colorbar()
    plt.title('Confusion Matrix')
    plt.tight_layout()
    plt.show()

# 步骤4：使用流程
# df = pd.read_csv('credit_card_transactions.csv')
# X_normal, df = preprocess_data(df)
# 
# detector = FraudDetector(contamination=0.01, use_pca=True)
# detector.fit(X_normal)
# 
# X_test = df[df['is_test']].drop(['fraud', 'is_test'], axis=1)
# y_test = df[df['is_test']]['fraud']
# evaluate_model(detector, X_test, y_test)`}
                  </pre>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 关键决策</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • <strong>PCA降维：</strong>d{'>'} 20时使用<br/>
                    • <strong>协方差估计：</strong>根据n/d自动选择<br/>
                    • <strong>阈值设置：</strong>卡方分布理论指导<br/>
                    • <strong>性能评估：</strong>ROC-AUC而非准确率
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">📈 预期结果</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • <strong>检测率：</strong>80%+ 欺诈被发现<br/>
                    • <strong>误报率：</strong>{'<'}1% 正常交易误判<br/>
                    • <strong>AUC：</strong>0.90+ 综合性能<br/>
                    • <strong>推理时间：</strong>{'<'}10ms 满足实时需求
                  </div>
                </div>
              </div>

              <div className="bg-blue-100 rounded p-4">
                <div className="font-bold text-blue-800 mb-2 text-sm">💡 为什么马氏距离有效？</div>
                <div className="text-xs text-blue-700">
                  • <strong>自动标准化：</strong>处理不同量纲的特征<br/>
                  • <strong>考虑相关性：</strong>捕捉特征间的关联模式<br/>
                  • <strong>理论基础：</strong>卡方分布提供统计阈值<br/>
                  • <strong>无监督：</strong>只需正常交易训练，适合不平衡数据
                </div>
              </div>
            </div>
          </div>

          {/* Euclidean vs Mahalanobis Comparison */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">⚖️ 欧氏距离 vs 马氏距离：全面对比</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-purple-100">
                      <th className="border border-purple-300 p-2">维度</th>
                      <th className="border border-purple-300 p-2">欧氏距离</th>
                      <th className="border border-purple-300 p-2">马氏距离</th>
                      <th className="border border-purple-300 p-2">获胜者</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-blue-50">
                      <td className="border border-purple-300 p-2 font-bold">定义</td>
                      <td className="border border-purple-300 p-2">√[Σ(xᵢ-yᵢ)²]</td>
                      <td className="border border-purple-300 p-2">√[(x-y)ᵀΣ⁻¹(x-y)]</td>
                      <td className="border border-purple-300 p-2 text-center">-</td>
                    </tr>
                    <tr className="bg-green-50">
                      <td className="border border-purple-300 p-2 font-bold">量纲敏感性</td>
                      <td className="border border-purple-300 p-2">❌ 高度敏感</td>
                      <td className="border border-purple-300 p-2">✅ 自动标准化</td>
                      <td className="border border-purple-300 p-2 text-center">🏆 马氏</td>
                    </tr>
                    <tr className="bg-yellow-50">
                      <td className="border border-purple-300 p-2 font-bold">处理相关性</td>
                      <td className="border border-purple-300 p-2">❌ 忽略</td>
                      <td className="border border-purple-300 p-2">✅ 考虑</td>
                      <td className="border border-purple-300 p-2 text-center">🏆 马氏</td>
                    </tr>
                    <tr className="bg-orange-50">
                      <td className="border border-purple-300 p-2 font-bold">方差差异</td>
                      <td className="border border-purple-300 p-2">❌ 一视同仁</td>
                      <td className="border border-purple-300 p-2">✅ 自适应</td>
                      <td className="border border-purple-300 p-2 text-center">🏆 马氏</td>
                    </tr>
                    <tr className="bg-red-50">
                      <td className="border border-purple-300 p-2 font-bold">计算复杂度</td>
                      <td className="border border-purple-300 p-2">✅ O(d) 极快</td>
                      <td className="border border-purple-300 p-2">❌ O(d²) 较慢</td>
                      <td className="border border-purple-300 p-2 text-center">🏆 欧氏</td>
                    </tr>
                    <tr className="bg-pink-50">
                      <td className="border border-purple-300 p-2 font-bold">样本量要求</td>
                      <td className="border border-purple-300 p-2">✅ 无要求</td>
                      <td className="border border-purple-300 p-2">⚠️ n {'>'} d</td>
                      <td className="border border-purple-300 p-2 text-center">🏆 欧氏</td>
                    </tr>
                    <tr className="bg-cyan-50">
                      <td className="border border-purple-300 p-2 font-bold">实现难度</td>
                      <td className="border border-purple-300 p-2">✅ 极简单</td>
                      <td className="border border-purple-300 p-2">⚠️ 中等</td>
                      <td className="border border-purple-300 p-2 text-center">🏆 欧氏</td>
                    </tr>
                    <tr className="bg-indigo-50">
                      <td className="border border-purple-300 p-2 font-bold">数值稳定性</td>
                      <td className="border border-purple-300 p-2">✅ 稳定</td>
                      <td className="border border-purple-300 p-2">⚠️ 需要注意</td>
                      <td className="border border-purple-300 p-2 text-center">🏆 欧氏</td>
                    </tr>
                    <tr className="bg-teal-50">
                      <td className="border border-purple-300 p-2 font-bold">异常值检测</td>
                      <td className="border border-purple-300 p-2">❌ 效果差</td>
                      <td className="border border-purple-300 p-2">✅ 优秀</td>
                      <td className="border border-purple-300 p-2 text-center">🏆 马氏</td>
                    </tr>
                    <tr className="bg-lime-50">
                      <td className="border border-purple-300 p-2 font-bold">理论基础</td>
                      <td className="border border-purple-300 p-2">⚠️ 简单</td>
                      <td className="border border-purple-300 p-2">✅ 统计理论</td>
                      <td className="border border-purple-300 p-2 text-center">🏆 马氏</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">🏆 马氏距离优势（5票）</div>
                  <div className="text-xs text-green-700">
                    • 量纲自动处理<br/>
                    • 考虑特征相关性<br/>
                    • 适应方差差异<br/>
                    • 异常检测优秀<br/>
                    • 坚实理论基础
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">🏆 欧氏距离优势（4票）</div>
                  <div className="text-xs text-blue-700">
                    • 计算极快<br/>
                    • 无样本量要求<br/>
                    • 实现极简单<br/>
                    • 数值稳定
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm text-center">🎯 选择建议</div>
                <div className="text-xs text-purple-700">
                  <strong>优先马氏距离：</strong><br/>
                  • 特征有不同量纲或方差<br/>
                  • 特征间存在相关性<br/>
                  • 异常值检测任务<br/>
                  • 有足够样本量（n {'>'} 5d）<br/><br/>
                  <strong>优先欧氏距离：</strong><br/>
                  • 特征已标准化且独立<br/>
                  • 计算资源极受限<br/>
                  • 样本量很小（n ≈ d）<br/>
                  • 简单快速原型
                </div>
              </div>
            </div>
          </div>

          {/* Decision Tree */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🌳 方法选择决策树</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700 mb-3">
                根据数据特征和任务需求，选择合适的距离度量方法。
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                  <div className="font-bold text-blue-800 mb-2">❓ 特征是否有不同量纲？</div>
                  <div className="text-xs text-blue-700 ml-4">
                    <strong>是</strong> → 继续下一步<br/>
                    <strong>否（已标准化）</strong> → 考虑欧氏距离
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500 ml-8">
                  <div className="font-bold text-purple-800 mb-2">❓ 特征间是否相关？</div>
                  <div className="text-xs text-purple-700 ml-4">
                    <strong>是（相关性{'>'} 0.3）</strong> → 继续下一步<br/>
                    <strong>否（近独立）</strong> → 标准化后用欧氏距离
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500 ml-16">
                  <div className="font-bold text-orange-800 mb-2">❓ 样本量 n 与维度 d 的关系？</div>
                  <div className="text-xs text-orange-700 ml-4 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>n {'>'} 5d：</strong>✅ 直接用马氏距离（经典估计）
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>2d {'<'} n {'<'} 5d：</strong>⚠️ 用马氏距离+收缩估计
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>d {'<'} n {'<'} 2d：</strong>⚠️ PCA降维后用马氏距离
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>n ≤ d：</strong>❌ 必须降维或用欧氏距离
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-500 ml-24">
                  <div className="font-bold text-red-800 mb-2">❓ 数据中有异常值？</div>
                  <div className="text-xs text-red-700 ml-4">
                    <strong>是或怀疑有</strong> → 使用稳健马氏距离（MCD）<br/>
                    <strong>否</strong> → 使用标准马氏距离
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500 ml-32">
                  <div className="font-bold text-green-800 mb-2">❓ 实时性要求？</div>
                  <div className="text-xs text-green-700 ml-4">
                    <strong>严格实时</strong> → 预计算Σ⁻¹，使用Cholesky<br/>
                    <strong>批处理</strong> → 标准实现即可
                  </div>
                </div>
              </div>

              <div className="bg-green-100 rounded p-4">
                <div className="font-bold text-green-800 mb-2 text-sm">🎯 快速决策表</div>
                <div className="text-xs text-green-700 grid md:grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <strong>简单数据：</strong>欧氏距离
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>复杂数据：</strong>马氏距离
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>高维数据：</strong>PCA+马氏
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>有异常值：</strong>稳健马氏（MCD）
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>大规模数据：</strong>在线马氏
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>实时系统：</strong>预计算+Cholesky
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter Summary */}
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6 mb-8 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">📚 本章总结</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-800 mb-2">23.1 基本概念</div>
                    <div className="text-xs text-blue-700">
                      • 欧氏距离的局限性<br/>
                      • 马氏距离定义：D²=(x-μ)ᵀΣ⁻¹(x-μ)<br/>
                      • 几何意义：椭圆→圆变换<br/>
                      • 5个重要性质<br/>
                      • 标准化的本质
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-800 mb-2">23.3 计算优化</div>
                    <div className="text-xs text-purple-700">
                      • 高维问题：正则化/收缩<br/>
                      • 数值稳定：Cholesky/SVD<br/>
                      • 稳健估计：MCD方法<br/>
                      • 大规模：在线算法<br/>
                      • 复杂度分析与最佳实践
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-800 mb-2">23.2 实际应用</div>
                    <div className="text-xs text-green-700">
                      • 异常值检测（卡方分布）<br/>
                      • 分类算法（最小距离）<br/>
                      • 聚类分析（GMM）<br/>
                      • 特征选择与降维<br/>
                      • 6个应用领域
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-4">
                    <div className="font-bold text-orange-800 mb-2">23.4 综合实践</div>
                    <div className="text-xs text-orange-700">
                      • 完整案例：欺诈检测<br/>
                      • 欧氏vs马氏全面对比<br/>
                      • 方法选择决策树<br/>
                      • 实战代码与技巧<br/>
                      • 性能评估方法
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-100 rounded p-4">
                <div className="font-bold text-amber-800 mb-2 text-sm">🎯 核心要点</div>
                <div className="text-xs text-amber-700">
                  <strong>1. 核心价值：</strong>马氏距离自动适应数据分布，解决欧氏距离的三大问题<br/>
                  <strong>2. 理论基础：</strong>协方差矩阵Σ⁻¹包含了所有分布信息<br/>
                  <strong>3. 实践关键：</strong>样本量、数值稳定性、异常值是三大挑战<br/>
                  <strong>4. 应用广泛：</strong>从异常检测到分类聚类，理论与实践结合<br/>
                  <strong>5. 工具完备：</strong>sklearn提供完整工具链，代码实现简单
                </div>
              </div>
            </div>
          </div>

          {/* Further Learning */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">📖 进一步学习</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">📚</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2 text-sm">相关主题</div>
                      <div className="text-xs text-blue-700">
                        • <strong>多元正态分布：</strong>马氏距离的概率基础<br/>
                        • <strong>协方差矩阵：</strong>深入理解Σ的性质<br/>
                        • <strong>主成分分析（PCA）：</strong>降维与马氏距离<br/>
                        • <strong>高斯混合模型（GMM）：</strong>聚类应用<br/>
                        • <strong>稳健统计：</strong>处理异常值的理论
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">🔧</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2 text-sm">高级技术</div>
                      <div className="text-xs text-green-700">
                        • <strong>核马氏距离：</strong>非线性推广<br/>
                        • <strong>局部马氏距离：</strong>自适应度量学习<br/>
                        • <strong>Graphical Lasso：</strong>稀疏协方差估计<br/>
                        • <strong>流形学习：</strong>非欧空间的距离<br/>
                        • <strong>深度度量学习：</strong>神经网络学习距离
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">💻</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2 text-sm">实践项目</div>
                      <div className="text-xs text-purple-700">
                        • 在UCI数据集上实现异常检测<br/>
                        • 对比不同协方差估计方法<br/>
                        • 开发实时欺诈检测系统<br/>
                        • 可视化等马氏距离椭圆<br/>
                        • 基准测试不同距离度量
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Final Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 第23章 最终要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">理论基础</div>
                <div className="text-xs text-slate-600">
                  • D²=ΔᵀΣ⁻¹Δ<br/>
                  • 椭圆→圆变换<br/>
                  • 卡方分布<br/>
                  • 5个性质
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">核心应用</div>
                <div className="text-xs text-slate-600">
                  • 异常检测<br/>
                  • 分类聚类<br/>
                  • 特征工程<br/>
                  • 6大领域
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">实践挑战</div>
                <div className="text-xs text-slate-600">
                  • 高维问题<br/>
                  • 数值稳定<br/>
                  • 异常值<br/>
                  • 大规模
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-orange-700 mb-2">方法选择</div>
                <div className="text-xs text-slate-600">
                  • 决策树<br/>
                  • 对比分析<br/>
                  • 最佳实践<br/>
                  • 工具链
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-yellow-100 to-lime-100 rounded-lg p-4">
              <div className="font-bold text-yellow-800 mb-2 text-sm">💡 最终洞察</div>
              <div className="text-xs text-yellow-700">
                <strong>马氏距离的本质：</strong>一种<strong>智能的</strong>、<strong>自适应的</strong>距离度量，通过协方差矩阵的逆Σ⁻¹，
                自动考虑了数据的<strong>量纲</strong>、<strong>方差</strong>和<strong>相关性</strong>。
                它把复杂的椭圆形数据分布"拉"成简单的圆形，让距离计算更加合理。
                虽然计算成本高于欧氏距离，但在<strong>异常检测</strong>、<strong>模式识别</strong>等领域有无可替代的价值。
                掌握马氏距离，就掌握了从<strong>几何空间</strong>到<strong>概率空间</strong>的桥梁！
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-lime-300 to-transparent"></div>
          <span className="text-lime-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-lime-300 to-transparent"></div>
        </div>

        {/* Section 23.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-yellow-100 text-yellow-700 rounded-xl font-bold text-lg">
              23.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">可视化与直观理解</h2>
              <p className="text-slate-500">Visualization and Intuition</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              马氏距离的<strong className="text-yellow-600">几何意义</strong>最好通过可视化来理解。
              本节将展示如何<strong>绘制等距离椭圆</strong>、<strong>可视化数据分布</strong>，
              以及理解马氏距离与欧氏距离的<strong>视觉差异</strong>。
            </p>
          </div>

          {/* 2D Visualization */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📊 二维可视化：等距离椭圆</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700 mb-3">
                在二维空间中，马氏距离的等距离曲线是<strong>椭圆</strong>，而欧氏距离是<strong>圆</strong>。
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3">核心概念</div>
                <div className="text-xs text-blue-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>等距离椭圆：</strong><br/>
                    所有满足 D(x, μ) = c 的点x构成一个椭圆
                  </div>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    (x-μ)ᵀΣ⁻¹(x-μ) = c²
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>椭圆参数：</strong><br/>
                    • 中心：μ（均值向量）<br/>
                    • 形状：由Σ决定<br/>
                    • 方向：Σ的特征向量<br/>
                    • 长短轴：Σ的特征值
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-5">
                <div className="font-bold text-indigo-800 mb-3">完整绘图代码</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import chi2
from matplotlib.patches import Ellipse

def plot_mahalanobis_ellipses(X, levels=[0.95, 0.99]):
    """
    绘制马氏距离等距离椭圆
    
    Parameters:
    -----------
    X : array-like (n, 2)
        二维数据
    levels : list
        置信水平列表
    """
    # 计算均值和协方差
    mean = np.mean(X, axis=0)
    cov = np.cov(X.T)
    
    # 创建图形
    fig, axes = plt.subplots(1, 3, figsize=(15, 5))
    
    # 子图1：原始数据 + 马氏距离椭圆
    ax1 = axes[0]
    ax1.scatter(X[:, 0], X[:, 1], alpha=0.5, s=20)
    ax1.scatter(mean[0], mean[1], c='red', s=100, 
               marker='x', linewidths=3, label='Mean')
    
    # 绘制马氏距离椭圆
    colors = ['blue', 'green', 'orange']
    for level, color in zip(levels, colors):
        # 卡方分布临界值
        chi2_val = chi2.ppf(level, df=2)
        
        # 计算椭圆参数
        eigenvalues, eigenvectors = np.linalg.eigh(cov)
        angle = np.degrees(np.arctan2(eigenvectors[1, 1], 
                                      eigenvectors[0, 1]))
        width = 2 * np.sqrt(chi2_val * eigenvalues[0])
        height = 2 * np.sqrt(chi2_val * eigenvalues[1])
        
        # 绘制椭圆
        ellipse = Ellipse(mean, width, height, angle=angle,
                         facecolor='none', edgecolor=color, 
                         linewidth=2, label=f'{level*100:.0f}%')
        ax1.add_patch(ellipse)
    
    ax1.set_title('Mahalanobis Distance Ellipses', fontsize=12)
    ax1.set_xlabel('X1')
    ax1.set_ylabel('X2')
    ax1.legend()
    ax1.grid(True, alpha=0.3)
    ax1.axis('equal')
    
    # 子图2：欧氏距离圆
    ax2 = axes[1]
    ax2.scatter(X[:, 0], X[:, 1], alpha=0.5, s=20)
    ax2.scatter(mean[0], mean[1], c='red', s=100, 
               marker='x', linewidths=3)
    
    # 绘制欧氏距离圆
    for level, color in zip(levels, colors):
        # 计算半径（使用标准差的平均值）
        radius = np.sqrt(chi2.ppf(level, df=2)) * np.mean(np.sqrt(np.diag(cov)))
        circle = plt.Circle(mean, radius, facecolor='none', 
                          edgecolor=color, linewidth=2, 
                          label=f'{level*100:.0f}%')
        ax2.add_patch(circle)
    
    ax2.set_title('Euclidean Distance Circles', fontsize=12)
    ax2.set_xlabel('X1')
    ax2.set_ylabel('X2')
    ax2.legend()
    ax2.grid(True, alpha=0.3)
    ax2.axis('equal')
    
    # 子图3：马氏距离热图
    ax3 = axes[2]
    
    # 创建网格
    x_min, x_max = X[:, 0].min() - 2, X[:, 0].max() + 2
    y_min, y_max = X[:, 1].min() - 2, X[:, 1].max() + 2
    xx, yy = np.meshgrid(np.linspace(x_min, x_max, 100),
                         np.linspace(y_min, y_max, 100))
    
    # 计算每个点的马氏距离
    grid_points = np.c_[xx.ravel(), yy.ravel()]
    diff = grid_points - mean
    inv_cov = np.linalg.inv(cov)
    dist_sq = np.sum(np.dot(diff, inv_cov) * diff, axis=1)
    dist = np.sqrt(dist_sq).reshape(xx.shape)
    
    # 绘制热图
    contour = ax3.contourf(xx, yy, dist, levels=20, cmap='viridis')
    ax3.scatter(X[:, 0], X[:, 1], c='red', s=20, alpha=0.6)
    ax3.scatter(mean[0], mean[1], c='white', s=100, 
               marker='x', linewidths=3)
    
    # 添加等距离线
    contour_lines = ax3.contour(xx, yy, dist, 
                                levels=[np.sqrt(chi2.ppf(0.95, df=2)),
                                       np.sqrt(chi2.ppf(0.99, df=2))],
                                colors=['white', 'yellow'], 
                                linewidths=2, linestyles='--')
    ax3.clabel(contour_lines, inline=True, fontsize=8)
    
    plt.colorbar(contour, ax=ax3, label='Mahalanobis Distance')
    ax3.set_title('Mahalanobis Distance Heatmap', fontsize=12)
    ax3.set_xlabel('X1')
    ax3.set_ylabel('X2')
    
    plt.tight_layout()
    plt.show()

# 示例使用
# 生成相关数据
np.random.seed(42)
mean = [0, 0]
cov = [[2, 1.5], [1.5, 1]]  # 相关性 = 1.5/√(2*1) ≈ 0.75
X = np.random.multivariate_normal(mean, cov, 200)

# 绘制
plot_mahalanobis_ellipses(X, levels=[0.68, 0.95, 0.997])`}
                  </pre>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">左图：马氏椭圆</div>
                  <div className="text-xs text-blue-700">
                    • 椭圆形状由Σ决定<br/>
                    • 方向沿特征向量<br/>
                    • 长短轴对应特征值<br/>
                    • 自动适应相关性
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">中图：欧氏圆</div>
                  <div className="text-xs text-green-700">
                    • 完美圆形<br/>
                    • 各方向平等<br/>
                    • 不考虑相关性<br/>
                    • 可能覆盖不当
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">右图：距离热图</div>
                  <div className="text-xs text-purple-700">
                    • 颜色表示距离<br/>
                    • 等距离线<br/>
                    • 直观展示分布<br/>
                    • 异常值明显
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Example */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🎮 交互式演示：调整协方差</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                通过调整协方差矩阵的参数，观察马氏距离椭圆的变化。
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3">交互式代码</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt
from matplotlib.widgets import Slider
from matplotlib.patches import Ellipse

def interactive_mahalanobis():
    """交互式马氏距离椭圆演示"""
    
    # 初始参数
    init_var1 = 2.0
    init_var2 = 1.0
    init_corr = 0.5
    
    # 创建图形
    fig, ax = plt.subplots(figsize=(10, 8))
    plt.subplots_adjust(left=0.1, bottom=0.25)
    
    # 生成数据
    np.random.seed(42)
    n_points = 200
    
    def update_plot(var1, var2, corr):
        ax.clear()
        
        # 构建协方差矩阵
        cov = [[var1, corr * np.sqrt(var1 * var2)],
               [corr * np.sqrt(var1 * var2), var2]]
        
        # 生成数据
        mean = [0, 0]
        X = np.random.multivariate_normal(mean, cov, n_points)
        
        # 绘制数据点
        ax.scatter(X[:, 0], X[:, 1], alpha=0.5, s=20, c='blue')
        ax.scatter(0, 0, c='red', s=100, marker='x', 
                  linewidths=3, label='Center', zorder=10)
        
        # 绘制马氏距离椭圆
        eigenvalues, eigenvectors = np.linalg.eigh(cov)
        angle = np.degrees(np.arctan2(eigenvectors[1, 1], 
                                      eigenvectors[0, 1]))
        
        colors = ['green', 'orange', 'red']
        levels = [1, 2, 3]  # 标准差倍数
        for level, color in zip(levels, colors):
            width = 2 * np.sqrt(level**2 * eigenvalues[0])
            height = 2 * np.sqrt(level**2 * eigenvalues[1])
            ellipse = Ellipse([0, 0], width, height, angle=angle,
                            facecolor='none', edgecolor=color, 
                            linewidth=2, label=f'{level}σ',
                            linestyle='--' if level > 1 else '-')
            ax.add_patch(ellipse)
        
        # 绘制主轴方向
        for i in range(2):
            length = 2 * np.sqrt(eigenvalues[i])
            dx = length * eigenvectors[0, i]
            dy = length * eigenvectors[1, i]
            ax.arrow(0, 0, dx, dy, head_width=0.2, 
                    head_length=0.3, fc='black', ec='black',
                    alpha=0.5, linestyle='--')
        
        # 设置
        ax.set_xlim(-8, 8)
        ax.set_ylim(-8, 8)
        ax.set_xlabel('X1', fontsize=12)
        ax.set_ylabel('X2', fontsize=12)
        ax.set_title(f'Variance: ({var1:.1f}, {var2:.1f}), '
                    f'Correlation: {corr:.2f}', fontsize=14)
        ax.legend()
        ax.grid(True, alpha=0.3)
        ax.axis('equal')
        
        # 显示协方差矩阵
        text = f'Σ = [[{var1:.2f}, {corr * np.sqrt(var1 * var2):.2f}]\\n'
        text += f'     [{corr * np.sqrt(var1 * var2):.2f}, {var2:.2f}]]'
        ax.text(0.02, 0.98, text, transform=ax.transAxes,
               fontsize=10, verticalalignment='top',
               bbox=dict(boxstyle='round', facecolor='wheat', alpha=0.8))
    
    # 初始绘制
    update_plot(init_var1, init_var2, init_corr)
    
    # 创建滑块
    ax_var1 = plt.axes([0.1, 0.15, 0.8, 0.03])
    ax_var2 = plt.axes([0.1, 0.10, 0.8, 0.03])
    ax_corr = plt.axes([0.1, 0.05, 0.8, 0.03])
    
    slider_var1 = Slider(ax_var1, 'Var(X1)', 0.1, 5.0, 
                        valinit=init_var1, valstep=0.1)
    slider_var2 = Slider(ax_var2, 'Var(X2)', 0.1, 5.0, 
                        valinit=init_var2, valstep=0.1)
    slider_corr = Slider(ax_corr, 'Correlation', -0.95, 0.95, 
                        valinit=init_corr, valstep=0.05)
    
    # 更新函数
    def update(val):
        var1 = slider_var1.val
        var2 = slider_var2.val
        corr = slider_corr.val
        update_plot(var1, var2, corr)
        fig.canvas.draw_idle()
    
    slider_var1.on_changed(update)
    slider_var2.on_changed(update)
    slider_corr.on_changed(update)
    
    plt.show()

# 运行交互式演示
# interactive_mahalanobis()`}
                  </pre>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">🎛️ 可调参数</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • <strong>Var(X1)：</strong>第一维方差<br/>
                    • <strong>Var(X2)：</strong>第二维方差<br/>
                    • <strong>Correlation：</strong>相关系数ρ<br/>
                    • 实时更新椭圆形状
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">👀 观察要点</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • 方差↑ → 椭圆该方向拉长<br/>
                    • 相关性↑ → 椭圆倾斜度↑<br/>
                    • ρ=0 → 椭圆轴对齐坐标轴<br/>
                    • ρ=±1 → 椭圆退化为直线
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Visualization */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🌐 三维可视化：等距离椭球</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700 mb-3">
                在三维空间中，马氏距离的等距离曲面是<strong>椭球</strong>。
              </div>

              <div className="bg-emerald-50 rounded-lg p-5">
                <div className="font-bold text-emerald-800 mb-3">3D绘图代码</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D

def plot_3d_mahalanobis(mean, cov, n_points=1000):
    """
    绘制三维马氏距离椭球
    
    Parameters:
    -----------
    mean : array-like (3,)
        均值向量
    cov : array-like (3, 3)
        协方差矩阵
    n_points : int
        采样点数量
    """
    # 生成数据
    X = np.random.multivariate_normal(mean, cov, n_points)
    
    # 创建图形
    fig = plt.figure(figsize=(15, 5))
    
    # 子图1：3D散点图
    ax1 = fig.add_subplot(131, projection='3d')
    ax1.scatter(X[:, 0], X[:, 1], X[:, 2], 
               c='blue', alpha=0.3, s=10)
    ax1.scatter(mean[0], mean[1], mean[2], 
               c='red', s=100, marker='x')
    ax1.set_xlabel('X1')
    ax1.set_ylabel('X2')
    ax1.set_zlabel('X3')
    ax1.set_title('3D Data Distribution')
    
    # 子图2：等距离椭球
    ax2 = fig.add_subplot(132, projection='3d')
    
    # 计算椭球参数
    eigenvalues, eigenvectors = np.linalg.eigh(cov)
    
    # 生成球面
    u = np.linspace(0, 2 * np.pi, 50)
    v = np.linspace(0, np.pi, 50)
    x_sphere = np.outer(np.cos(u), np.sin(v))
    y_sphere = np.outer(np.sin(u), np.sin(v))
    z_sphere = np.outer(np.ones_like(u), np.cos(v))
    
    # 转换为椭球（1σ）
    sphere_points = np.stack([x_sphere.flatten(),
                             y_sphere.flatten(),
                             z_sphere.flatten()], axis=1)
    
    # 缩放和旋转
    scaling = np.diag(np.sqrt(eigenvalues))
    ellipsoid_points = sphere_points @ scaling @ eigenvectors.T + mean
    
    x_ellipsoid = ellipsoid_points[:, 0].reshape(x_sphere.shape)
    y_ellipsoid = ellipsoid_points[:, 1].reshape(y_sphere.shape)
    z_ellipsoid = ellipsoid_points[:, 2].reshape(z_sphere.shape)
    
    # 绘制椭球
    ax2.plot_surface(x_ellipsoid, y_ellipsoid, z_ellipsoid,
                    alpha=0.3, color='green', edgecolor='none')
    
    # 绘制数据点
    ax2.scatter(X[:, 0], X[:, 1], X[:, 2], 
               c='blue', alpha=0.2, s=5)
    ax2.scatter(mean[0], mean[1], mean[2], 
               c='red', s=100, marker='x')
    
    # 绘制主轴
    for i in range(3):
        length = 2 * np.sqrt(eigenvalues[i])
        direction = eigenvectors[:, i]
        ax2.plot([mean[0], mean[0] + length * direction[0]],
                [mean[1], mean[1] + length * direction[1]],
                [mean[2], mean[2] + length * direction[2]],
                'k-', linewidth=2)
    
    ax2.set_xlabel('X1')
    ax2.set_ylabel('X2')
    ax2.set_zlabel('X3')
    ax2.set_title('Mahalanobis Distance Ellipsoid (1σ)')
    
    # 子图3：切片视图
    ax3 = fig.add_subplot(133, projection='3d')
    
    # 计算马氏距离
    diff = X - mean
    inv_cov = np.linalg.inv(cov)
    dist_sq = np.sum(np.dot(diff, inv_cov) * diff, axis=1)
    dist = np.sqrt(dist_sq)
    
    # 按距离着色
    scatter = ax3.scatter(X[:, 0], X[:, 1], X[:, 2],
                         c=dist, cmap='viridis', 
                         alpha=0.5, s=20)
    ax3.scatter(mean[0], mean[1], mean[2], 
               c='red', s=100, marker='x')
    
    plt.colorbar(scatter, ax=ax3, label='Mahalanobis Distance',
                shrink=0.5, aspect=10)
    
    ax3.set_xlabel('X1')
    ax3.set_ylabel('X2')
    ax3.set_zlabel('X3')
    ax3.set_title('Colored by Distance')
    
    plt.tight_layout()
    plt.show()

# 示例使用
mean = [0, 0, 0]
cov = [[2, 1, 0.5],
       [1, 3, 1],
       [0.5, 1, 1]]

plot_3d_mahalanobis(mean, cov, n_points=1000)`}
                  </pre>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">左图：数据分布</div>
                  <div className="text-xs text-blue-700">
                    • 3D散点图<br/>
                    • 红色×表示中心<br/>
                    • 椭球形云团<br/>
                    • 可旋转观察
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">中图：等距离椭球</div>
                  <div className="text-xs text-green-700">
                    • 1σ椭球表面<br/>
                    • 主轴方向<br/>
                    • 透明度显示内部<br/>
                    • 几何结构清晰
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">右图：距离着色</div>
                  <div className="text-xs text-purple-700">
                    • 颜色表示距离<br/>
                    • 中心近、外围远<br/>
                    • 异常值易识别<br/>
                    • 直观距离感
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Animation */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 mb-8 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">🎬 动画演示：从欧氏到马氏</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-orange-700 mb-3">
                通过动画展示如何将椭圆形分布"标准化"为圆形分布。
              </div>

              <div className="bg-amber-50 rounded-lg p-5">
                <div className="font-bold text-amber-800 mb-3">动画代码</div>
                <div className="bg-slate-900 rounded-lg p-4 mt-3">
                  <pre className="text-xs text-green-400 overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

def animate_standardization():
    """动画展示标准化过程"""
    
    # 生成相关数据
    np.random.seed(42)
    mean = [0, 0]
    cov = [[2, 1.5], [1.5, 1]]
    X = np.random.multivariate_normal(mean, cov, 200)
    
    # 计算变换矩阵
    eigenvalues, eigenvectors = np.linalg.eigh(cov)
    L = eigenvectors @ np.diag(np.sqrt(eigenvalues))
    L_inv = np.linalg.inv(L)
    
    # 创建图形
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))
    
    def init():
        ax1.clear()
        ax2.clear()
        return []
    
    def update(frame):
        t = frame / 100  # 0 到 1
        
        # 插值变换
        current_transform = np.eye(2) * (1 - t) + L_inv * t
        X_transformed = X @ current_transform.T
        
        # 左图：原始空间
        ax1.clear()
        ax1.scatter(X[:, 0], X[:, 1], alpha=0.5, s=20)
        ax1.scatter(0, 0, c='red', s=100, marker='x', linewidths=3)
        ax1.set_xlim(-5, 5)
        ax1.set_ylim(-5, 5)
        ax1.set_xlabel('X1')
        ax1.set_ylabel('X2')
        ax1.set_title(f'Original Space (t={t:.2f})')
        ax1.grid(True, alpha=0.3)
        ax1.axis('equal')
        
        # 绘制椭圆
        angle = np.degrees(np.arctan2(eigenvectors[1, 1], 
                                      eigenvectors[0, 1]))
        width = 2 * np.sqrt(5.99 * eigenvalues[0])  # 95% CI
        height = 2 * np.sqrt(5.99 * eigenvalues[1])
        
        from matplotlib.patches import Ellipse
        ellipse = Ellipse([0, 0], width, height, angle=angle,
                         facecolor='none', edgecolor='blue', 
                         linewidth=2, linestyle='--')
        ax1.add_patch(ellipse)
        
        # 右图：变换后空间
        ax2.clear()
        ax2.scatter(X_transformed[:, 0], X_transformed[:, 1], 
                   alpha=0.5, s=20)
        ax2.scatter(0, 0, c='red', s=100, marker='x', linewidths=3)
        ax2.set_xlim(-5, 5)
        ax2.set_ylim(-5, 5)
        ax2.set_xlabel('Z1')
        ax2.set_ylabel('Z2')
        ax2.set_title(f'Transformed Space (t={t:.2f})')
        ax2.grid(True, alpha=0.3)
        ax2.axis('equal')
        
        # 绘制圆
        circle = plt.Circle([0, 0], np.sqrt(5.99),
                          facecolor='none', edgecolor='green', 
                          linewidth=2, linestyle='--')
        ax2.add_patch(circle)
        
        return []
    
    anim = FuncAnimation(fig, update, init_func=init,
                        frames=101, interval=50, blit=True)
    
    plt.tight_layout()
    plt.show()
    
    return anim

# 运行动画
# anim = animate_standardization()
# 保存动画（可选）
# anim.save('mahalanobis_standardization.gif', writer='pillow', fps=20)`}
                  </pre>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">📽️ 动画过程</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • <strong>t=0：</strong>原始椭圆形分布<br/>
                    • <strong>0{'<'}t{'<'}1：</strong>逐渐变换<br/>
                    • <strong>t=1：</strong>标准圆形分布<br/>
                    • 变换矩阵：L⁻¹ = Σ⁻¹/²
                  </div>
                </div>

                <div className="bg-yellow-50 rounded p-4">
                  <div className="font-bold text-yellow-800 mb-2 text-sm">💡 关键洞察</div>
                  <div className="text-xs text-yellow-700 space-y-1">
                    • 椭圆→圆的变换<br/>
                    • 马氏距离=变换后欧氏距离<br/>
                    • 去相关+标准化<br/>
                    • 几何直观理解
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Summary */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">🎨 可视化总结</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-800 mb-2">欧氏距离</div>
                    <div className="text-xs text-blue-700">
                      • <strong>2D：</strong>同心圆<br/>
                      • <strong>3D：</strong>同心球<br/>
                      • <strong>特点：</strong>各向同性<br/>
                      • <strong>局限：</strong>不考虑分布形状
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-800 mb-2">等距离曲线/面</div>
                    <div className="text-xs text-purple-700">
                      • <strong>欧氏：</strong>圆/球<br/>
                      • <strong>马氏：</strong>椭圆/椭球<br/>
                      • <strong>关系：</strong>椭圆通过Σ⁻¹/²变换为圆<br/>
                      • <strong>本质：</strong>自适应度量
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-800 mb-2">马氏距离</div>
                    <div className="text-xs text-green-700">
                      • <strong>2D：</strong>同心椭圆<br/>
                      • <strong>3D：</strong>同心椭球<br/>
                      • <strong>特点：</strong>各向异性<br/>
                      • <strong>优势：</strong>自适应数据分布
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-4">
                    <div className="font-bold text-orange-800 mb-2">可视化工具</div>
                    <div className="text-xs text-orange-700">
                      • <strong>静态：</strong>椭圆/椭球+热图<br/>
                      • <strong>交互：</strong>滑块调整参数<br/>
                      • <strong>动画：</strong>变换过程展示<br/>
                      • <strong>3D：</strong>旋转观察
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-100 rounded p-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">🎯 可视化要点</div>
                <div className="text-xs text-cyan-700">
                  <strong>1. 椭圆形状：</strong>由协方差矩阵Σ完全决定<br/>
                  <strong>2. 主轴方向：</strong>对应Σ的特征向量<br/>
                  <strong>3. 长短轴比：</strong>对应Σ的特征值比<br/>
                  <strong>4. 相关性：</strong>椭圆倾斜角度反映变量相关程度<br/>
                  <strong>5. 等距离：</strong>椭圆上所有点到中心马氏距离相同
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 23.5 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">2D可视化</div>
                <div className="text-xs text-slate-600">
                  • 等距离椭圆<br/>
                  • 热图展示<br/>
                  • 对比圆形<br/>
                  • 直观理解
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">3D可视化</div>
                <div className="text-xs text-slate-600">
                  • 等距离椭球<br/>
                  • 主轴方向<br/>
                  • 距离着色<br/>
                  • 旋转观察
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">交互动画</div>
                <div className="text-xs text-slate-600">
                  • 参数调整<br/>
                  • 实时更新<br/>
                  • 变换动画<br/>
                  • 深度理解
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-cyan-100 to-teal-100 rounded-lg p-4">
              <div className="font-bold text-cyan-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-cyan-700">
                • <strong>椭圆的本质</strong>：马氏距离的等距离曲线是椭圆，形状由Σ决定<br/>
                • <strong>变换的视角</strong>：通过Σ⁻¹/²变换，椭圆→圆，马氏距离→欧氏距离<br/>
                • <strong>可视化价值</strong>：直观理解相关性、方差、异常值的几何意义<br/>
                • <strong>实践工具</strong>：matplotlib提供完整的2D/3D可视化能力<br/>
                • <strong>交互学习</strong>：通过滑块、动画深化对马氏距离的理解
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
