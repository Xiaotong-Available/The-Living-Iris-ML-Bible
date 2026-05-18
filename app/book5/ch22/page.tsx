'use client';
import Link from 'next/link';

export default function Chapter22() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-lime-600 to-green-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-lime-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            第22章 MCMC模拟
          </h1>
          <p className="text-xl text-lime-100">
            Markov Chain Monte Carlo Simulation
          </p>
          <p className="text-lg text-lime-200 mt-2">
            采样复杂后验分布的强大工具
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Quote */}
        <div className="bg-gradient-to-r from-lime-50 to-green-50 rounded-2xl p-8 mb-12 border-l-4 border-lime-500">
          <blockquote className="text-lg text-slate-700 italic mb-4">
            "在统计学中，蒙特卡洛方法是一种基于随机采样的计算方法。"
          </blockquote>
          <blockquote className="text-base text-slate-600 italic mb-4">
            "Monte Carlo methods are a broad class of computational algorithms that rely on repeated random sampling."
          </blockquote>
          <div className="text-sm text-slate-500">
            —— 统计学经典原理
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
              <code className="text-blue-600">numpy.random.normal()</code>
              <p className="text-slate-600 text-xs mt-1">正态分布随机数</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">scipy.stats.multivariate_normal()</code>
              <p className="text-slate-600 text-xs mt-1">多元正态分布</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">numpy.linalg.cholesky()</code>
              <p className="text-slate-600 text-xs mt-1">Cholesky分解</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">matplotlib.pyplot.scatter()</code>
              <p className="text-slate-600 text-xs mt-1">散点图</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">matplotlib.pyplot.plot()</code>
              <p className="text-slate-600 text-xs mt-1">轨迹线图</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">numpy.random.choice()</code>
              <p className="text-slate-600 text-xs mt-1">随机选择</p>
            </div>
          </div>
        </section>

        {/* Chapter Overview */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-green-50 to-lime-50 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-green-900 mb-4">本章概览</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-lime-800 mb-2">🎯 核心内容</h3>
                <ul className="space-y-1 text-slate-700">
                  <li>• 为什么需要MCMC方法</li>
                  <li>• 马尔可夫链基础概念</li>
                  <li>• Metropolis-Hastings算法</li>
                  <li>• Gibbs采样方法</li>
                  <li>• 收敛性诊断</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-green-800 mb-2">📐 关键概念</h3>
                <ul className="space-y-1 text-slate-700 text-xs">
                  <li>• 马尔可夫链（Markov Chain）</li>
                  <li>• 平稳分布（Stationary Distribution）</li>
                  <li>• 接受概率（Acceptance Probability）</li>
                  <li>• 提议分布（Proposal Distribution）</li>
                  <li>• 老化期（Burn-in Period）</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 22.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-lime-100 text-lime-700 rounded-xl font-bold text-lg">
              22.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">为什么需要MCMC？</h2>
              <p className="text-slate-500">Why Do We Need MCMC?</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在前面的章节中，我们学习了贝叶斯推断的基本原理。
              然而，在实际应用中，我们常常遇到一个<strong className="text-lime-600">关键困难</strong>：
              <strong>后验分布无法直接计算</strong>。
              本节将探讨这个问题，并介绍MCMC方法作为解决方案。
            </p>
          </div>

          {/* The Challenge */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6 mb-8 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">🚫 贝叶斯推断的计算瓶颈</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700">
                回顾贝叶斯定理的核心公式：
              </div>

              <div className="bg-red-50 rounded p-5">
                <div className="font-mono text-center text-base mb-3">
                  f<sub>Θ|X</sub>(θ|x) = f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ) / f<sub>X</sub>(x)
                </div>
                <div className="text-xs text-center text-red-700 border-t border-red-200 pt-2">
                  后验分布 = (似然 × 先验) / 证据
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 容易计算</div>
                  <div className="text-xs text-green-700">
                    <strong>似然 f<sub>X|Θ</sub>(x|θ)</strong><br/>
                    通常是已知的概率模型
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 容易指定</div>
                  <div className="text-xs text-green-700">
                    <strong>先验 f<sub>Θ</sub>(θ)</strong><br/>
                    根据经验或无信息先验设定
                  </div>
                </div>

                <div className="bg-red-50 rounded p-4">
                  <div className="font-bold text-red-800 mb-2 text-sm">❌ 计算困难</div>
                  <div className="text-xs text-red-700">
                    <strong>证据 f<sub>X</sub>(x)</strong><br/>
                    需要对θ积分，通常无解析解
                  </div>
                </div>
              </div>

              <div className="bg-red-100 rounded p-4">
                <div className="font-bold text-red-800 mb-2 text-sm">💥 证据因子的积分问题</div>
                <div className="text-xs text-red-700 space-y-2">
                  <div className="bg-white rounded p-3 font-mono">
                    f<sub>X</sub>(x) = ∫ f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ) dθ
                  </div>
                  <div>
                    <strong>困难原因：</strong><br/>
                    • θ可能是高维向量（d维）<br/>
                    • 积分区域复杂（如θ∈ℝ<sup>d</sup>）<br/>
                    • 被积函数没有简单形式<br/>
                    • 解析积分不可行
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Examples of Difficulty */}
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6 mb-8 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">📋 具体例子：何时会遇到计算困难？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="space-y-4">
                {/* Example 1 */}
                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                  <div className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                    <span className="text-lg">1️⃣</span>
                    高维参数空间
                  </div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>场景：</strong>多元回归模型<br/>
                      <strong>参数：</strong>θ = (β₀, β₁, ..., β<sub>d</sub>, σ²)<br/>
                      <strong>困难：</strong>需要计算 d+2 维积分<br/>
                      <strong>例如：</strong>d=10时，需要12维积分！
                    </div>
                  </div>
                </div>

                {/* Example 2 */}
                <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-400">
                  <div className="font-bold text-purple-800 mb-2 flex items-center gap-2">
                    <span className="text-lg">2️⃣</span>
                    复杂似然函数
                  </div>
                  <div className="text-xs text-purple-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>场景：</strong>混合模型（Mixture Model）<br/>
                      <strong>似然：</strong>Σ<sub>k</sub> π<sub>k</sub> f<sub>k</sub>(x|θ<sub>k</sub>)<br/>
                      <strong>困难：</strong>求和与积分交织<br/>
                      <strong>问题：</strong>无法交换顺序简化
                    </div>
                  </div>
                </div>

                {/* Example 3 */}
                <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-2 flex items-center gap-2">
                    <span className="text-lg">3️⃣</span>
                    非共轭先验
                  </div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>场景：</strong>使用了非共轭先验<br/>
                      <strong>例如：</strong>Logistic回归的先验<br/>
                      <strong>问题：</strong>后验不是已知分布族<br/>
                      <strong>结果：</strong>无法用Beta、Gamma等已知分布表示
                    </div>
                  </div>
                </div>

                {/* Example 4 */}
                <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-400">
                  <div className="font-bold text-orange-800 mb-2 flex items-center gap-2">
                    <span className="text-lg">4️⃣</span>
                    分层模型
                  </div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>场景：</strong>多层次贝叶斯模型<br/>
                      <strong>结构：</strong>θ₃ → θ₂ → θ₁ → x<br/>
                      <strong>积分：</strong>需要多重积分边缘化<br/>
                      <strong>复杂度：</strong>层数增加，计算爆炸
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-100 rounded p-3 text-xs text-amber-800">
                <strong>💡 共同特点：</strong>
                在所有这些情况下，虽然我们知道<strong>后验∝似然×先验</strong>的正比关系，
                但归一化常数（证据因子）无法解析计算，导致无法直接从后验分布采样。
              </div>
            </div>
          </div>

          {/* Previous Solutions Review */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">🔄 之前的解决方案回顾</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-indigo-700 mb-3">
                在前面的章节中，我们遇到过类似问题，使用了以下方法：
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-800 mb-3 text-center">✅ 有效但有限的方法</div>
                  
                  <div className="space-y-3 text-xs">
                    <div className="bg-white rounded p-3">
                      <strong className="text-green-700">1. 共轭先验</strong><br/>
                      <div className="text-slate-600 mt-1">
                        • Ch20：Beta先验+Bernoulli似然<br/>
                        • 后验也是Beta分布<br/>
                        • 利用Beta函数性质避免积分<br/>
                        • <span className="text-red-600">局限：</span>仅对特定模型组合有效
                      </div>
                    </div>

                    <div className="bg-white rounded p-3">
                      <strong className="text-green-700">2. MAP点估计</strong><br/>
                      <div className="text-slate-600 mt-1">
                        • Ch18-19：分类中的MAP决策<br/>
                        • 只需比较后验相对大小<br/>
                        • 不需要归一化常数<br/>
                        • <span className="text-red-600">局限：</span>丢失了分布的完整信息
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-800 mb-3 text-center">❌ 无法应对的情况</div>
                  
                  <div className="space-y-3 text-xs">
                    <div className="bg-white rounded p-3">
                      <strong className="text-red-700">1. 需要完整后验分布</strong><br/>
                      <div className="text-slate-600 mt-1">
                        • 不确定性量化<br/>
                        • 置信区间估计<br/>
                        • 预测分布计算<br/>
                        • 决策理论应用
                      </div>
                    </div>

                    <div className="bg-white rounded p-3">
                      <strong className="text-red-700">2. 复杂模型</strong><br/>
                      <div className="text-slate-600 mt-1">
                        • 高维参数空间<br/>
                        • 非共轭先验<br/>
                        • 分层结构模型<br/>
                        • 混合分布
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-4">
                <div className="font-bold text-indigo-800 mb-2 text-sm">🎯 核心需求</div>
                <div className="text-xs text-indigo-700">
                  我们需要一种方法，能够：<br/>
                  1. <strong>不需要计算证据因子</strong>（归一化常数）<br/>
                  2. <strong>生成后验分布的样本</strong><br/>
                  3. <strong>适用于任意复杂模型</strong><br/>
                  4. <strong>保证采样的准确性</strong>
                </div>
              </div>
            </div>
          </div>

          {/* MCMC as Solution */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">💡 MCMC：问题的解决方案</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                <strong>MCMC (Markov Chain Monte Carlo)</strong> 方法巧妙地解决了这个问题。
              </div>

              <div className="bg-cyan-50 rounded-lg p-5">
                <div className="font-bold text-cyan-800 mb-3 text-center text-lg">核心思想</div>
                <div className="text-sm text-cyan-700 space-y-3">
                  <div className="bg-white rounded p-4">
                    <strong>不直接计算后验分布，而是从后验分布中采样！</strong>
                  </div>
                  <div className="bg-white rounded p-4">
                    只要能生成足够多的样本 θ₁, θ₂, ..., θ<sub>N</sub> ~ f<sub>Θ|X</sub>(θ|x)，
                    就可以用这些样本来近似后验分布的任何性质。
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">🎲 Monte Carlo部分</div>
                  <div className="text-xs text-blue-700">
                    <strong>随机采样方法</strong><br/>
                    • 通过大量样本估计<br/>
                    • 样本越多，估计越准<br/>
                    • 法则：大数定律、中心极限定理<br/>
                    • 回顾Ch15：蒙特卡洛基础
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">⛓️ Markov Chain部分</div>
                  <div className="text-xs text-purple-700">
                    <strong>构造特殊的随机游走</strong><br/>
                    • 当前样本依赖上一个<br/>
                    • 形成马尔可夫链<br/>
                    • 平稳分布=目标后验<br/>
                    • 长期运行收敛到后验
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded p-4">
                <div className="font-bold text-green-800 mb-2 text-sm">✨ 神奇之处</div>
                <div className="text-xs text-green-700 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>1. 只需要后验∝似然×先验</strong><br/>
                    不需要知道归一化常数！
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>2. 适用于任意复杂模型</strong><br/>
                    高维、非共轭、分层模型都可以
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>3. 理论保证收敛</strong><br/>
                    在一定条件下，必然收敛到真实后验
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Analogy */}
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 mb-8 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4">🎨 直观类比：探索未知地形</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-pink-700">
                想象你在一片浓雾中探索山地，想了解地形的高度分布：
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded p-4 border-2 border-red-200">
                  <div className="font-bold text-red-800 mb-2 text-center">❌ 传统方法</div>
                  <div className="text-xs text-red-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>方法：</strong>画出整个地形图
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>需要：</strong>测量每个点的高度<br/>
                      （计算所有θ的后验概率）
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>问题：</strong><br/>
                      • 点太多，测不过来<br/>
                      • 高维空间更困难
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4 border-2 border-green-200">
                  <div className="font-bold text-green-800 mb-2 text-center">✅ MCMC方法</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>方法：</strong>随机游走采样
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>策略：</strong><br/>
                      • 从一个点开始<br/>
                      • 向高处走的概率大<br/>
                      • 向低处走的概率小<br/>
                      • 记录访问过的点
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>结果：</strong><br/>
                      高海拔区域访问次数多<br/>
                      → 样本分布反映地形
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-pink-100 rounded p-4">
                <div className="font-bold text-pink-800 mb-2 text-sm text-center">🗺️ 类比对应关系</div>
                <div className="text-xs text-pink-700 grid md:grid-cols-2 gap-3">
                  <div className="bg-white rounded p-2">
                    <strong>地形高度</strong> ↔ 后验概率
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>位置</strong> ↔ 参数θ
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>随机游走</strong> ↔ 马尔可夫链
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>访问记录</strong> ↔ MCMC样本
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* What Can We Do with Samples */}
          <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl p-6 mb-8 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">🔧 有了样本，我们能做什么？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-700 mb-3">
                假设我们通过MCMC获得了N个后验样本：θ₁, θ₂, ..., θ<sub>N</sub> ~ f<sub>Θ|X</sub>(θ|x)
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">📊</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2">1. 点估计</div>
                      <div className="text-xs text-blue-700 space-y-1">
                        <div className="bg-white rounded p-2 font-mono">
                          后验均值: E[θ|x] ≈ (1/N) Σ θᵢ
                        </div>
                        <div className="bg-white rounded p-2 font-mono">
                          后验中位数: median(θ₁, ..., θ<sub>N</sub>)
                        </div>
                        <div className="bg-white rounded p-2 font-mono">
                          MAP估计: argmax f(θ|x) ≈ 样本密度最大处
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">📏</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2">2. 不确定性量化</div>
                      <div className="text-xs text-green-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>后验标准差：</strong>std(θ₁, ..., θ<sub>N</sub>)
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>置信区间：</strong>2.5%和97.5%分位数 → 95% CI
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>最高密度区间：</strong>HPD (Highest Posterior Density)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">📈</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2">3. 后验分布可视化</div>
                      <div className="text-xs text-purple-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>直方图：</strong>样本的频率分布
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>核密度估计：</strong>平滑的概率密度曲线
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>轨迹图：</strong>观察采样过程和收敛性
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🔮</span>
                    <div className="flex-1">
                      <div className="font-bold text-orange-800 mb-2">4. 预测分布</div>
                      <div className="text-xs text-orange-700 space-y-1">
                        <div className="bg-white rounded p-2 font-mono text-xs">
                          f(x<sub>new</sub>|x) = ∫ f(x<sub>new</sub>|θ) f(θ|x) dθ
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>近似：</strong>(1/N) Σ f(x<sub>new</sub>|θᵢ)
                        </div>
                        <div className="bg-white rounded p-2">
                          对每个样本θᵢ生成预测，再平均
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🎯</span>
                    <div className="flex-1">
                      <div className="font-bold text-pink-800 mb-2">5. 假设检验</div>
                      <div className="text-xs text-pink-700 space-y-1">
                        <div className="bg-white rounded p-2">
                          <strong>后验概率：</strong>P(θ {'>'} 0 | x) ≈ #{'{'}{'{'}θᵢ {'>'} 0{'}'} / N
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>贝叶斯因子：</strong>比较不同模型
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>决策分析：</strong>基于后验的最优决策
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
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 22.1 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">计算瓶颈</div>
                <div className="text-xs text-slate-600">
                  • 证据因子积分困难<br/>
                  • 高维参数空间<br/>
                  • 非共轭先验<br/>
                  • 复杂模型结构
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">MCMC方案</div>
                <div className="text-xs text-slate-600">
                  • 不计算归一化常数<br/>
                  • 通过采样近似后验<br/>
                  • 马尔可夫链+蒙特卡洛<br/>
                  • 理论保证收敛
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">样本用途</div>
                <div className="text-xs text-slate-600">
                  • 点估计（均值/中位数）<br/>
                  • 置信区间<br/>
                  • 分布可视化<br/>
                  • 预测和决策
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-lime-100 to-green-100 rounded-lg p-4">
              <div className="font-bold text-lime-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-lime-700">
                • <strong>核心困难</strong>：复杂模型的后验分布无法直接计算<br/>
                • <strong>解决思路</strong>：用采样代替解析计算<br/>
                • <strong>关键创新</strong>：只需后验正比关系，不需归一化<br/>
                • <strong>实际价值</strong>：使得复杂贝叶斯模型成为可能<br/>
                • <strong>下一步</strong>：学习如何构造这样的马尔可夫链（22.2-22.3）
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

        {/* Section 22.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              22.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Metropolis-Hastings算法</h2>
              <p className="text-slate-500">The Metropolis-Hastings Algorithm</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在22.1节中，我们了解了为什么需要MCMC方法。
              本节将介绍MCMC的<strong className="text-green-600">第一个经典算法</strong>：
              <strong>Metropolis-Hastings (MH) 算法</strong>。
              这是一个优雅而强大的采样方法，至今仍在广泛使用。
            </p>
          </div>

          {/* Algorithm Overview */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🎯 算法核心思想</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                <strong>目标：</strong>从目标分布 π(θ)（通常是后验分布 f<sub>Θ|X</sub>(θ|x)）中采样
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3 text-center">基本策略</div>
                <div className="space-y-3 text-sm text-blue-700">
                  <div className="bg-white rounded p-4">
                    <strong>1. 提议（Proposal）：</strong><br/>
                    从当前位置θ<sub>t</sub>出发，用提议分布q(θ'|θ<sub>t</sub>)生成候选点θ'
                  </div>
                  <div className="bg-white rounded p-4">
                    <strong>2. 评估（Evaluation）：</strong><br/>
                    计算接受概率α，决定是否接受候选点
                  </div>
                  <div className="bg-white rounded p-4">
                    <strong>3. 决策（Decision）：</strong><br/>
                    以概率α接受θ'作为θ<sub>t+1</sub>，否则保留θ<sub>t</sub>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 关键优势</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 只需要π(θ)的正比形式<br/>
                    • 不需要归一化常数<br/>
                    • 自动调整接受率<br/>
                    • 理论保证收敛
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">🎨 直观理解</div>
                  <div className="text-xs text-purple-700 space-y-1">
                    • 像在山上随机游走<br/>
                    • 倾向于往高处走<br/>
                    • 但不是完全贪婪<br/>
                    • 保持足够的探索性
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Algorithm Steps */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-emerald-300">
            <h3 className="text-lg font-bold text-emerald-800 mb-4">📝 算法详细步骤</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="space-y-3">
                <div className="bg-indigo-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-full font-bold text-sm">0</span>
                    <div className="font-bold text-indigo-800">初始化</div>
                  </div>
                  <div className="text-xs text-indigo-700 ml-11 space-y-1">
                    • 选择初始值 θ₀（可以是随机的）<br/>
                    • 设置迭代次数 N<br/>
                    • 选择提议分布 q(θ'|θ<sub>t</sub>)
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full font-bold text-sm">1</span>
                    <div className="font-bold text-blue-800">生成候选点</div>
                  </div>
                  <div className="text-xs text-blue-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3 font-mono">
                      θ' ~ q(θ'|θ<sub>t</sub>)
                    </div>
                    <div>
                      从提议分布中采样一个候选值θ'
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-green-600 text-white rounded-full font-bold text-sm">2</span>
                    <div className="font-bold text-green-800">计算接受概率</div>
                  </div>
                  <div className="text-xs text-green-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      α = min{'{'}1, [π(θ') · q(θ<sub>t</sub>|θ')] / [π(θ<sub>t</sub>) · q(θ'|θ<sub>t</sub>)]{'}'} 
                    </div>
                    <div>
                      注意：π(θ)只需正比形式，归一化常数会约掉！
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full font-bold text-sm">3</span>
                    <div className="font-bold text-purple-800">接受/拒绝决策</div>
                  </div>
                  <div className="text-xs text-purple-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3">
                      • 生成随机数 u ~ Uniform(0, 1)<br/>
                      • 如果 u {'<'} α：接受，令 θ<sub>t+1</sub> = θ'<br/>
                      • 否则：拒绝，令 θ<sub>t+1</sub> = θ<sub>t</sub>（保持不变）
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-orange-600 text-white rounded-full font-bold text-sm">4</span>
                    <div className="font-bold text-orange-800">重复迭代</div>
                  </div>
                  <div className="text-xs text-orange-700 ml-11">
                    令 t = t + 1，返回步骤1，直到 t = N
                  </div>
                </div>
              </div>

              <div className="bg-emerald-100 rounded p-4">
                <div className="font-bold text-emerald-800 mb-2 text-sm">🎯 最终结果</div>
                <div className="text-xs text-emerald-700">
                  得到样本序列：θ₀, θ₁, θ₂, ..., θ<sub>N</sub><br/>
                  去除前B个"老化"样本后，剩余样本近似服从目标分布π(θ)
                </div>
              </div>
            </div>
          </div>

          {/* Acceptance Probability Explained */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🔍 接受概率深入解析</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700 mb-3">
                接受概率α是MH算法的核心，让我们详细理解它：
              </div>

              <div className="bg-purple-50 rounded p-5">
                <div className="font-mono text-center text-base mb-3">
                  α = min{'{'}1, R{'}'}
                </div>
                <div className="font-mono text-center text-sm mb-3">
                  其中 R = [π(θ') / π(θ<sub>t</sub>)] × [q(θ<sub>t</sub>|θ') / q(θ'|θ<sub>t</sub>)]
                </div>
                <div className="text-xs text-center text-purple-700 border-t border-purple-200 pt-2">
                  公式(1)：MH接受概率
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">第一项：目标分布比</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-2 font-mono">
                      π(θ') / π(θ<sub>t</sub>)
                    </div>
                    <div>
                      <strong>含义：</strong><br/>
                      • 新点相对于旧点的"好坏"<br/>
                      • 如果θ'更好（π(θ')更大），比值{'>'} 1<br/>
                      • 更倾向于接受更好的点
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">第二项：提议分布比（校正项）</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-2 font-mono">
                      q(θ<sub>t</sub>|θ') / q(θ'|θ<sub>t</sub>)
                    </div>
                    <div>
                      <strong>含义：</strong><br/>
                      • 校正提议分布的不对称性<br/>
                      • 如果对称（q(a|b)=q(b|a)），比值=1<br/>
                      • 保证细致平衡条件
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-800 mb-2 text-sm">情况1：R ≥ 1（新点更好）</div>
                  <div className="text-xs text-red-700">
                    • α = min{'{'}1, R{'}'} = 1<br/>
                    • <strong>总是接受</strong>新点θ'<br/>
                    • 符合直觉：往"山上"走
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-lg p-4">
                  <div className="font-bold text-yellow-800 mb-2 text-sm">情况2：R {'<'} 1（新点较差）</div>
                  <div className="text-xs text-yellow-700">
                    • α = R {'<'} 1<br/>
                    • <strong>以概率R接受</strong>新点θ'<br/>
                    • 不完全贪婪：允许往"山下"走<br/>
                    • 保持探索能力，避免困在局部
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">💡 为什么这样设计？</div>
                <div className="text-xs text-purple-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>1. 细致平衡条件（Detailed Balance）：</strong><br/>
                    π(θ) · P(θ→θ') = π(θ') · P(θ'→θ)<br/>
                    保证马尔可夫链的平稳分布是π(θ)
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>2. 平衡探索与利用：</strong><br/>
                    既要探索高概率区域（利用），也要保持足够的随机性（探索）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Proposal Distribution */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 mb-8 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🎲 提议分布的选择</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-amber-700 mb-3">
                提议分布q(θ'|θ<sub>t</sub>)的选择对算法性能有重要影响。
              </div>

              <div className="space-y-4">
                {/* Random Walk */}
                <div className="bg-blue-50 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🚶</span>
                    <div className="flex-1">
                      <div className="font-bold text-blue-800 mb-2">1. 随机游走（Random Walk）</div>
                      <div className="text-xs text-blue-700 space-y-2">
                        <div className="bg-white rounded p-3 font-mono">
                          θ' = θ<sub>t</sub> + ε, &nbsp; ε ~ N(0, σ²I)
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>特点：</strong><br/>
                          • 对称提议：q(θ'|θ<sub>t</sub>) = q(θ<sub>t</sub>|θ')<br/>
                          • 接受概率简化：α = min{'{'}1, π(θ')/π(θ<sub>t</sub>){'}'}<br/>
                          • 最常用的选择
                        </div>
                        <div className="bg-blue-100 rounded p-3">
                          <strong>参数选择：</strong><br/>
                          • σ太小：步长小，探索慢，但接受率高<br/>
                          • σ太大：步长大，探索快，但接受率低<br/>
                          • <strong>目标接受率：</strong>约23%-50%（经验法则）
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Independence Sampler */}
                <div className="bg-green-50 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🎯</span>
                    <div className="flex-1">
                      <div className="font-bold text-green-800 mb-2">2. 独立采样器（Independence Sampler）</div>
                      <div className="text-xs text-green-700 space-y-2">
                        <div className="bg-white rounded p-3 font-mono">
                          θ' ~ q(θ'), &nbsp; 不依赖θ<sub>t</sub>
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>特点：</strong><br/>
                          • 候选点独立于当前位置<br/>
                          • 需要好的提议分布（接近目标分布）<br/>
                          • 不常用，除非有先验知识
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Adaptive Proposals */}
                <div className="bg-purple-50 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-2xl">🔧</span>
                    <div className="flex-1">
                      <div className="font-bold text-purple-800 mb-2">3. 自适应提议（Adaptive Proposals）</div>
                      <div className="text-xs text-purple-700 space-y-2">
                        <div className="bg-white rounded p-3">
                          <strong>思想：</strong><br/>
                          根据已有样本，动态调整提议分布
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>例子：</strong><br/>
                          • 用前期样本估计协方差矩阵Σ<br/>
                          • 用 θ' = θ<sub>t</sub> + ε, ε ~ N(0, cΣ) 作为提议<br/>
                          • c是调整因子（如c=2.38²/d）
                        </div>
                        <div className="bg-purple-100 rounded p-3">
                          <strong>优势：</strong>自动适应参数空间的形状
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-100 rounded p-4">
                <div className="font-bold text-amber-800 mb-2 text-sm">💡 实践建议</div>
                <div className="text-xs text-amber-700 space-y-1">
                  • <strong>默认选择：</strong>对称随机游走（简单有效）<br/>
                  • <strong>调参策略：</strong>通过试验调整步长σ，目标接受率30%-50%<br/>
                  • <strong>多维情况：</strong>考虑参数间的相关性，使用协方差矩阵<br/>
                  • <strong>高级技巧：</strong>自适应方法（但需注意理论条件）
                </div>
              </div>
            </div>
          </div>

          {/* Simple Example */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">📊 简单例子：一维正态分布</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700 mb-3">
                让我们用一个简单例子来具体演示MH算法的工作过程。
              </div>

              <div className="bg-cyan-50 rounded-lg p-5">
                <div className="font-bold text-cyan-800 mb-3">目标</div>
                <div className="text-sm text-cyan-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    从标准正态分布 N(0, 1) 中采样
                  </div>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    π(θ) = (1/√(2π)) exp(-θ²/2)
                  </div>
                  <div className="bg-cyan-100 rounded p-2 text-xs">
                    注意：这里我们故意用MCMC来采样一个简单分布，<br/>
                    目的是验证算法的正确性（实际中N(0,1)可以直接采样）
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3">设置</div>
                <div className="text-xs text-blue-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>初始值：</strong>θ₀ = 0
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>提议分布：</strong>θ' = θ<sub>t</sub> + ε, ε ~ N(0, 1)
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>迭代次数：</strong>N = 10,000
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-5">
                <div className="font-bold text-green-800 mb-3">执行步骤（示例迭代）</div>
                <div className="text-xs text-green-700 space-y-3">
                  <div className="bg-white rounded p-3">
                    <strong>迭代1：</strong><br/>
                    • 当前：θ₀ = 0<br/>
                    • 提议：θ' = 0 + 0.5 = 0.5（假设ε=0.5）<br/>
                    • 计算：π(0.5)/π(0) = exp(-0.5²/2)/exp(0) = 0.882<br/>
                    • 对称提议，α = min{'{'}1, 0.882{'}'} = 0.882<br/>
                    • 假设u=0.6 {'<'} 0.882，接受！θ₁ = 0.5
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>迭代2：</strong><br/>
                    • 当前：θ₁ = 0.5<br/>
                    • 提议：θ' = 0.5 + 1.2 = 1.7（假设ε=1.2）<br/>
                    • 计算：π(1.7)/π(0.5) = exp(-1.7²/2)/exp(-0.5²/2) = 0.086<br/>
                    • α = min{'{'}1, 0.086{'}'} = 0.086<br/>
                    • 假设u=0.3 {'>'} 0.086，拒绝！θ₂ = 0.5（保持）
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3">预期结果</div>
                <div className="text-xs text-purple-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    • 样本的直方图应该近似正态分布形状<br/>
                    • 样本均值 ≈ 0<br/>
                    • 样本标准差 ≈ 1<br/>
                    • 接受率约40%-60%（取决于步长）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Practical Considerations */}
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-rose-300">
            <h3 className="text-lg font-bold text-rose-800 mb-4">⚙️ 实践中的考虑因素</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="space-y-4">
                <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-400">
                  <div className="font-bold text-red-800 mb-2">1. 老化期（Burn-in Period）</div>
                  <div className="text-xs text-red-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>问题：</strong>初始样本可能不代表目标分布
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>解决：</strong>丢弃前B个样本（如B=N/10）
                    </div>
                    <div className="bg-red-100 rounded p-2">
                      <strong>如何判断：</strong>观察轨迹图，看是否"稳定下来"
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-400">
                  <div className="font-bold text-orange-800 mb-2">2. 样本相关性（Autocorrelation）</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>问题：</strong>连续样本不独立，θ<sub>t</sub>和θ<sub>t+1</sub>相关
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>影响：</strong>有效样本量小于名义样本量
                    </div>
                    <div className="bg-orange-100 rounded p-2">
                      <strong>应对：</strong><br/>
                      • 增加总样本量<br/>
                      • 稀疏化（Thinning）：每k个取一个<br/>
                      • 改进提议分布（减少相关性）
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
                  <div className="font-bold text-yellow-800 mb-2">3. 收敛诊断</div>
                  <div className="text-xs text-yellow-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>方法1：</strong>轨迹图（Trace Plot）<br/>
                      观察样本序列是否在合理范围内稳定游走
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>方法2：</strong>Gelman-Rubin统计量<br/>
                      运行多条链，比较链间和链内方差
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>方法3：</strong>有效样本量（ESS）<br/>
                      考虑自相关性后的实际独立样本数
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-2">4. 多模态问题</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>挑战：</strong>目标分布有多个峰（模态）
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>困难：</strong>单条链可能困在一个模态中
                    </div>
                    <div className="bg-green-100 rounded p-2">
                      <strong>解决：</strong><br/>
                      • 多条链（不同初始值）<br/>
                      • 平行回火（Parallel Tempering）<br/>
                      • 使用更激进的提议分布
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Advantages and Limitations */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">⚖️ MH算法的优势与局限</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="font-bold text-green-800 text-center mb-2">✅ 优势</div>
                  
                  <div className="bg-green-50 rounded p-4 border-l-4 border-green-400">
                    <div className="font-bold text-green-800 mb-2 text-sm">1. 通用性强</div>
                    <div className="text-xs text-green-700">
                      适用于几乎任何目标分布，<br/>
                      只需知道正比形式
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-4 border-l-4 border-emerald-400">
                    <div className="font-bold text-emerald-800 mb-2 text-sm">2. 理论完善</div>
                    <div className="text-xs text-emerald-700">
                      在一定条件下，<br/>
                      理论保证收敛到目标分布
                    </div>
                  </div>

                  <div className="bg-teal-50 rounded p-4 border-l-4 border-teal-400">
                    <div className="font-bold text-teal-800 mb-2 text-sm">3. 实现简单</div>
                    <div className="text-xs text-teal-700">
                      算法逻辑清晰，<br/>
                      代码实现容易
                    </div>
                  </div>

                  <div className="bg-cyan-50 rounded p-4 border-l-4 border-cyan-400">
                    <div className="font-bold text-cyan-800 mb-2 text-sm">4. 灵活性高</div>
                    <div className="text-xs text-cyan-700">
                      提议分布可以灵活选择，<br/>
                      适应不同问题
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="font-bold text-red-800 text-center mb-2">⚠️ 局限</div>
                  
                  <div className="bg-red-50 rounded p-4 border-l-4 border-red-400">
                    <div className="font-bold text-red-800 mb-2 text-sm">1. 调参困难</div>
                    <div className="text-xs text-red-700">
                      提议分布的选择对性能影响大，<br/>
                      需要经验和试错
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded p-4 border-l-4 border-orange-400">
                    <div className="font-bold text-orange-800 mb-2 text-sm">2. 收敛慢</div>
                    <div className="text-xs text-orange-700">
                      高维空间中，<br/>
                      可能需要大量迭代
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded p-4 border-l-4 border-amber-400">
                    <div className="font-bold text-amber-800 mb-2 text-sm">3. 样本相关</div>
                    <div className="text-xs text-amber-700">
                      连续样本高度相关，<br/>
                      有效样本量减少
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded p-4 border-l-4 border-yellow-400">
                    <div className="font-bold text-yellow-800 mb-2 text-sm">4. 诊断困难</div>
                    <div className="text-xs text-yellow-700">
                      难以确定是否真正收敛，<br/>
                      特别是多模态情况
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-4 mt-4">
                <div className="font-bold text-indigo-800 mb-2 text-sm text-center">💡 实践建议</div>
                <div className="text-xs text-indigo-700 text-center">
                  MH算法是MCMC的"瑞士军刀"——通用但需要技巧。<br/>
                  对于特定问题（如有条件独立结构），<br/>
                  可以考虑更专门的方法，如Gibbs采样（22.3节）。
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 22.2 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">算法流程</div>
                <div className="text-xs text-slate-600">
                  • 提议候选点<br/>
                  • 计算接受概率<br/>
                  • 接受/拒绝决策<br/>
                  • 迭代重复
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">核心公式</div>
                <div className="text-xs text-slate-600">
                  • α = min{'{'}1, R{'}'}<br/>
                  • R = (π比) × (q比)<br/>
                  • 对称提议简化<br/>
                  • 细致平衡条件
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">实践要点</div>
                <div className="text-xs text-slate-600">
                  • 老化期处理<br/>
                  • 提议分布选择<br/>
                  • 收敛性诊断<br/>
                  • 接受率监控
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
              <div className="font-bold text-green-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-green-700">
                • <strong>关键创新</strong>：接受概率的巧妙设计，只需正比关系<br/>
                • <strong>平衡艺术</strong>：探索（接受较差点）vs 利用（倾向好的点）<br/>
                • <strong>提议重要</strong>：提议分布的选择直接影响效率<br/>
                • <strong>实用技巧</strong>：随机游走+对称提议是最常用组合<br/>
                • <strong>下一步</strong>：学习Gibbs采样，处理高维条件独立问题（22.3）
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-green-300 to-transparent"></div>
          <span className="text-green-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-green-300 to-transparent"></div>
        </div>

        {/* Section 22.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
              22.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Gibbs采样方法</h2>
              <p className="text-slate-500">Gibbs Sampling Algorithm</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在22.2节中，我们学习了通用的Metropolis-Hastings算法。
              本节将介绍另一个重要的MCMC算法：<strong className="text-emerald-600">Gibbs采样</strong>。
              它是MH算法的一个特例，但在<strong>高维条件独立</strong>问题中特别高效。
            </p>
          </div>

          {/* Core Idea */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 mb-8 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">💡 核心思想</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700">
                <strong>关键洞察：</strong>高维联合分布难以直接采样，但条件分布往往简单得多！
              </div>

              <div className="bg-cyan-50 rounded-lg p-5">
                <div className="font-bold text-cyan-800 mb-3 text-center">Gibbs采样策略</div>
                <div className="space-y-3 text-sm text-cyan-700">
                  <div className="bg-white rounded p-4">
                    <strong>问题：</strong>从联合分布 p(θ₁, θ₂, ..., θ<sub>d</sub>) 采样困难
                  </div>
                  <div className="bg-white rounded p-4">
                    <strong>观察：</strong>条件分布 p(θᵢ | θ₁, ..., θᵢ₋₁, θᵢ₊₁, ..., θ<sub>d</sub>) 容易采样
                  </div>
                  <div className="bg-white rounded p-4">
                    <strong>策略：</strong>每次只更新一个变量，固定其他变量<br/>
                    从该变量的条件分布中采样
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 巨大优势</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 不需要提议分布<br/>
                    • 接受率始终为1<br/>
                    • 实现简单直接<br/>
                    • 特别适合条件独立结构
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">🎯 关键条件</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • 需要知道所有条件分布<br/>
                    • 条件分布必须易于采样<br/>
                    • 适用于分层/图模型<br/>
                    • 变量有条件独立性
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Algorithm Steps */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">📝 Gibbs采样算法步骤</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-indigo-700 mb-3">
                假设目标分布为 p(θ₁, θ₂, ..., θ<sub>d</sub>)，有d个变量
              </div>

              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full font-bold text-sm">0</span>
                    <div className="font-bold text-blue-800">初始化</div>
                  </div>
                  <div className="text-xs text-blue-700 ml-11 space-y-1">
                    • 选择初始值 θ⁽⁰⁾ = (θ₁⁽⁰⁾, θ₂⁽⁰⁾, ..., θ<sub>d</sub>⁽⁰⁾)<br/>
                    • 设置迭代次数 N
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-green-600 text-white rounded-full font-bold text-sm">1</span>
                    <div className="font-bold text-green-800">更新第1个变量</div>
                  </div>
                  <div className="text-xs text-green-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3 font-mono">
                      θ₁⁽ᵗ⁺¹⁾ ~ p(θ₁ | θ₂⁽ᵗ⁾, θ₃⁽ᵗ⁾, ..., θ<sub>d</sub>⁽ᵗ⁾)
                    </div>
                    <div>
                      从第1个变量的条件分布采样，固定其他变量
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full font-bold text-sm">2</span>
                    <div className="font-bold text-purple-800">更新第2个变量</div>
                  </div>
                  <div className="text-xs text-purple-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3 font-mono">
                      θ₂⁽ᵗ⁺¹⁾ ~ p(θ₂ | θ₁⁽ᵗ⁺¹⁾, θ₃⁽ᵗ⁾, ..., θ<sub>d</sub>⁽ᵗ⁾)
                    </div>
                    <div>
                      注意：使用刚更新的θ₁⁽ᵗ⁺¹⁾（而非θ₁⁽ᵗ⁾）
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-orange-600 text-white rounded-full font-bold text-sm">⋮</span>
                    <div className="font-bold text-orange-800">依次更新其他变量</div>
                  </div>
                  <div className="text-xs text-orange-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3">
                      继续更新 θ₃, θ₄, ..., θ<sub>d</sub><br/>
                      每次都使用最新更新的值
                    </div>
                  </div>
                </div>

                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-pink-600 text-white rounded-full font-bold text-sm">d</span>
                    <div className="font-bold text-pink-800">更新第d个变量</div>
                  </div>
                  <div className="text-xs text-pink-700 ml-11 space-y-2">
                    <div className="bg-white rounded p-3 font-mono">
                      θ<sub>d</sub>⁽ᵗ⁺¹⁾ ~ p(θ<sub>d</sub> | θ₁⁽ᵗ⁺¹⁾, θ₂⁽ᵗ⁺¹⁾, ..., θ<sub>d-1</sub>⁽ᵗ⁺¹⁾)
                    </div>
                    <div>
                      完成一轮完整的扫描（sweep）
                    </div>
                  </div>
                </div>

                <div className="bg-teal-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 bg-teal-600 text-white rounded-full font-bold text-sm">↻</span>
                    <div className="font-bold text-teal-800">重复迭代</div>
                  </div>
                  <div className="text-xs text-teal-700 ml-11">
                    令 t = t + 1，返回步骤1，直到 t = N
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-4">
                <div className="font-bold text-indigo-800 mb-2 text-sm">🎯 关键特点</div>
                <div className="text-xs text-indigo-700">
                  • 每个变量的更新<strong>自动被接受</strong>（接受率=100%）<br/>
                  • 使用最新的值（Gauss-Seidel风格）<br/>
                  • 一次完整扫描称为一个<strong>迭代</strong>（iteration）<br/>
                  • 最终得到样本序列：θ⁽⁰⁾, θ⁽¹⁾, θ⁽²⁾, ..., θ⁽ᴺ⁾
                </div>
              </div>
            </div>
          </div>

          {/* Comparison with MH */}
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6 mb-8 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🔄 Gibbs采样 vs Metropolis-Hastings</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-amber-700 mb-3">
                Gibbs采样实际上是MH算法的特例，让我们看看它们的关系：
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-amber-100">
                      <th className="border border-amber-300 p-2">特征</th>
                      <th className="border border-amber-300 p-2">Metropolis-Hastings</th>
                      <th className="border border-amber-300 p-2">Gibbs采样</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-blue-50">
                      <td className="border border-amber-300 p-2 font-bold">提议分布</td>
                      <td className="border border-amber-300 p-2">
                        需要选择 q(θ'|θₜ)<br/>
                        需要调参
                      </td>
                      <td className="border border-amber-300 p-2">
                        使用条件分布<br/>
                        无需选择
                      </td>
                    </tr>
                    <tr className="bg-green-50">
                      <td className="border border-amber-300 p-2 font-bold">接受率</td>
                      <td className="border border-amber-300 p-2">
                        α = min{'{'}1, R{'}'}<br/>
                        可能拒绝候选点
                      </td>
                      <td className="border border-amber-300 p-2">
                        α = 1<br/>
                        总是接受
                      </td>
                    </tr>
                    <tr className="bg-purple-50">
                      <td className="border border-amber-300 p-2 font-bold">更新方式</td>
                      <td className="border border-amber-300 p-2">
                        同时更新所有变量<br/>
                        θ⁽ᵗ⁾ → θ⁽ᵗ⁺¹⁾
                      </td>
                      <td className="border border-amber-300 p-2">
                        逐个更新变量<br/>
                        θᵢ⁽ᵗ⁾ → θᵢ⁽ᵗ⁺¹⁾
                      </td>
                    </tr>
                    <tr className="bg-orange-50">
                      <td className="border border-amber-300 p-2 font-bold">适用范围</td>
                      <td className="border border-amber-300 p-2">
                        通用<br/>
                        任何目标分布
                      </td>
                      <td className="border border-amber-300 p-2">
                        需要条件分布<br/>
                        适合特定结构
                      </td>
                    </tr>
                    <tr className="bg-pink-50">
                      <td className="border border-amber-300 p-2 font-bold">效率</td>
                      <td className="border border-amber-300 p-2">
                        取决于提议分布<br/>
                        可能较低
                      </td>
                      <td className="border border-amber-300 p-2">
                        条件独立时高<br/>
                        强相关时低
                      </td>
                    </tr>
                    <tr className="bg-cyan-50">
                      <td className="border border-amber-300 p-2 font-bold">实现难度</td>
                      <td className="border border-amber-300 p-2">
                        需要调参和测试<br/>
                        中等
                      </td>
                      <td className="border border-amber-300 p-2">
                        如果知道条件分布<br/>
                        非常简单
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-amber-100 rounded p-4">
                <div className="font-bold text-amber-800 mb-2 text-sm">💡 理论联系</div>
                <div className="text-xs text-amber-700">
                  Gibbs采样是MH算法的特例，其中提议分布选为条件分布：<br/>
                  q(θ' | θₜ) = p(θᵢ' | θ₋ᵢ⁽ᵗ⁾)<br/>
                  此时接受概率α恰好等于1（这可以通过细致平衡条件证明）
                </div>
              </div>
            </div>
          </div>

          {/* Simple Example: Bivariate Normal */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📊 经典例子：二元正态分布</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700 mb-3">
                这是Gibbs采样最经典的例子，帮助理解算法的工作机制。
              </div>

              <div className="bg-blue-50 rounded-lg p-5">
                <div className="font-bold text-blue-800 mb-3">目标分布</div>
                <div className="text-sm text-blue-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    从二元正态分布采样：(θ₁, θ₂) ~ N(μ, Σ)
                  </div>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    μ = [0, 0]ᵀ, &nbsp; Σ = [[1, ρ], [ρ, 1]]
                  </div>
                  <div className="bg-blue-100 rounded p-2 text-xs">
                    ρ是相关系数（如ρ=0.8表示强正相关）
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-5">
                <div className="font-bold text-green-800 mb-3">条件分布（关键！）</div>
                <div className="text-xs text-green-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>条件分布1：</strong><br/>
                    <span className="font-mono">θ₁ | θ₂ ~ N(ρθ₂, 1-ρ²)</span>
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>条件分布2：</strong><br/>
                    <span className="font-mono">θ₂ | θ₁ ~ N(ρθ₁, 1-ρ²)</span>
                  </div>
                  <div className="bg-green-100 rounded p-3">
                    <strong>神奇之处：</strong><br/>
                    二元联合分布复杂，但每个条件分布都是简单的一元正态！
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-5">
                <div className="font-bold text-purple-800 mb-3">Gibbs采样步骤</div>
                <div className="text-xs text-purple-700 space-y-3">
                  <div className="bg-white rounded p-3">
                    <strong>初始化：</strong>θ⁽⁰⁾ = (0, 0)
                  </div>
                  <div className="bg-white rounded p-3">
                    <strong>迭代t：</strong><br/>
                    1. 采样 θ₁⁽ᵗ⁺¹⁾ ~ N(ρθ₂⁽ᵗ⁾, 1-ρ²)<br/>
                    2. 采样 θ₂⁽ᵗ⁺¹⁾ ~ N(ρθ₁⁽ᵗ⁺¹⁾, 1-ρ²)
                  </div>
                  <div className="bg-purple-100 rounded p-3">
                    重复N次，得到样本 (θ₁⁽ᵗ⁾, θ₂⁽ᵗ⁾), t=1,2,...,N
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 rounded-lg p-5">
                <div className="font-bold text-orange-800 mb-3">几何直观</div>
                <div className="text-xs text-orange-700 space-y-2">
                  <div className="bg-white rounded p-3">
                    • 样本点沿着<strong>坐标轴方向</strong>移动<br/>
                    • 第1步：水平移动（更新θ₁）<br/>
                    • 第2步：垂直移动（更新θ₂）<br/>
                    • 形成"之字形"轨迹
                  </div>
                  <div className="bg-orange-100 rounded p-3">
                    <strong>相关性影响：</strong><br/>
                    • ρ接近0：快速收敛（变量近独立）<br/>
                    • ρ接近1：收敛慢（强相关，之字形明显）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* When to Use Gibbs */}
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 mb-8 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">🎯 何时使用Gibbs采样？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="font-bold text-green-800 text-center mb-2">✅ 理想场景</div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-2xl">🔗</span>
                      <div className="flex-1">
                        <div className="font-bold text-green-800 mb-2 text-sm">1. 分层模型</div>
                        <div className="text-xs text-green-700">
                          • 贝叶斯分层模型<br/>
                          • 每层参数条件独立<br/>
                          • 条件分布已知<br/>
                          <strong>例：</strong>随机效应模型
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-2xl">📊</span>
                      <div className="flex-1">
                        <div className="font-bold text-emerald-800 mb-2 text-sm">2. 图模型</div>
                        <div className="text-xs text-emerald-700">
                          • 马尔可夫随机场<br/>
                          • 贝叶斯网络<br/>
                          • 变量有条件独立性<br/>
                          <strong>例：</strong>图像去噪
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-teal-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-2xl">🧩</span>
                      <div className="flex-1">
                        <div className="font-bold text-teal-800 mb-2 text-sm">3. 缺失数据</div>
                        <div className="text-xs text-teal-700">
                          • EM算法的贝叶斯版本<br/>
                          • 数据增强方法<br/>
                          • 隐变量模型<br/>
                          <strong>例：</strong>混合模型
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-cyan-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-2xl">🎲</span>
                      <div className="flex-1">
                        <div className="font-bold text-cyan-800 mb-2 text-sm">4. 共轭先验</div>
                        <div className="text-xs text-cyan-700">
                          • 条件后验是标准分布<br/>
                          • 易于采样<br/>
                          • 计算高效<br/>
                          <strong>例：</strong>正态-逆Gamma模型
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="font-bold text-red-800 text-center mb-2">⚠️ 不适合场景</div>
                  
                  <div className="bg-red-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-2xl">🔴</span>
                      <div className="flex-1">
                        <div className="font-bold text-red-800 mb-2 text-sm">1. 强相关变量</div>
                        <div className="text-xs text-red-700">
                          • 参数高度相关<br/>
                          • 之字形轨迹严重<br/>
                          • 收敛极慢<br/>
                          <strong>问题：</strong>混合缓慢
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-2xl">❓</span>
                      <div className="flex-1">
                        <div className="font-bold text-orange-800 mb-2 text-sm">2. 条件分布复杂</div>
                        <div className="text-xs text-orange-700">
                          • 条件分布无解析形式<br/>
                          • 无法直接采样<br/>
                          • 需要嵌套MCMC<br/>
                          <strong>问题：</strong>实现复杂
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-2xl">🚫</span>
                      <div className="flex-1">
                        <div className="font-bold text-amber-800 mb-2 text-sm">3. 约束参数空间</div>
                        <div className="text-xs text-amber-700">
                          • 参数有复杂约束<br/>
                          • 条件采样困难<br/>
                          • 需要投影或变换<br/>
                          <strong>问题：</strong>可能违反约束
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-2xl">⏱️</span>
                      <div className="flex-1">
                        <div className="font-bold text-yellow-800 mb-2 text-sm">4. 离散参数</div>
                        <div className="text-xs text-yellow-700">
                          • 大量离散状态<br/>
                          • 条件分布计算昂贵<br/>
                          • 更新低效<br/>
                          <strong>问题：</strong>每步计算成本高
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-teal-100 rounded p-4 mt-4">
                <div className="font-bold text-teal-800 mb-2 text-sm text-center">💡 选择建议</div>
                <div className="text-xs text-teal-700 text-center">
                  如果模型有明显的条件独立结构且条件分布易于采样，<br/>
                  Gibbs采样通常是首选。否则，考虑MH算法或混合使用。
                </div>
              </div>
            </div>
          </div>

          {/* Blocked Gibbs Sampling */}
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 mb-8 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4">🔧 分块Gibbs采样</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-pink-700 mb-3">
                改进Gibbs采样效率的一个重要技巧。
              </div>

              <div className="bg-pink-50 rounded-lg p-5">
                <div className="font-bold text-pink-800 mb-3 text-center">核心思想</div>
                <div className="text-sm text-pink-700 space-y-3">
                  <div className="bg-white rounded p-4">
                    <strong>标准Gibbs：</strong>每次更新一个变量<br/>
                    θ₁, θ₂, θ₃, ... 逐个更新
                  </div>
                  <div className="bg-white rounded p-4">
                    <strong>分块Gibbs：</strong>同时更新一组变量<br/>
                    (θ₁, θ₂), (θ₃, θ₄, θ₅), ... 按块更新
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">✅ 优势</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>1. 减少相关性</strong><br/>
                      同时更新相关变量，减少之字形轨迹
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>2. 加速收敛</strong><br/>
                      每次迭代信息量更大
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>3. 更好的混合</strong><br/>
                      参数空间探索更充分
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">🎯 分块策略</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>1. 自然分块</strong><br/>
                      按照模型结构分组
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>2. 相关性分块</strong><br/>
                      把强相关参数放一组
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>3. 层次分块</strong><br/>
                      分层模型按层分块
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-pink-100 rounded p-4">
                <div className="font-bold text-pink-800 mb-2 text-sm">💡 实例</div>
                <div className="text-xs text-pink-700">
                  <strong>回归模型：</strong>θ = (β, σ²)<br/>
                  • 标准Gibbs：依次更新β₁, β₂, ..., β<sub>p</sub>, σ²<br/>
                  • 分块Gibbs：先更新整个β向量，再更新σ²<br/>
                  • 效果：通常收敛更快，特别是β维度高时
                </div>
              </div>
            </div>
          </div>

          {/* Practical Tips */}
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">💡 实践技巧与陷阱</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="space-y-4">
                <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                  <div className="font-bold text-green-800 mb-2">✅ 技巧1：随机扫描顺序</div>
                  <div className="text-xs text-green-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>问题：</strong>固定顺序可能引入偏差
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>改进：</strong>每次迭代随机打乱变量更新顺序
                    </div>
                    <div className="bg-green-100 rounded p-2">
                      <strong>效果：</strong>理论上保证遍历性，实践中更稳健
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                  <div className="font-bold text-blue-800 mb-2">✅ 技巧2：过度松弛</div>
                  <div className="text-xs text-blue-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>思想：</strong>在Gibbs采样中引入"动量"
                    </div>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      θᵢ⁽ᵗ⁺¹⁾ = 2θ̃ᵢ - θᵢ⁽ᵗ⁾
                    </div>
                    <div className="bg-blue-100 rounded p-2">
                      θ̃ᵢ 是从条件分布采样的值，"过冲"减少相关性
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-400">
                  <div className="font-bold text-orange-800 mb-2">⚠️ 陷阱1：不可约性问题</div>
                  <div className="text-xs text-orange-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>问题：</strong>条件分布可能无法到达某些状态
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>例子：</strong>参数空间有多个不连通的区域
                    </div>
                    <div className="bg-orange-100 rounded p-2">
                      <strong>检查：</strong>确保链是不可约的（irreducible）
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-400">
                  <div className="font-bold text-red-800 mb-2">⚠️ 陷阱2：慢混合</div>
                  <div className="text-xs text-red-700 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>问题：</strong>强相关导致收敛极慢
                    </div>
                    <div className="bg-white rounded p-3">
                      <strong>表现：</strong>之字形轨迹，自相关系数衰减慢
                    </div>
                    <div className="bg-red-100 rounded p-2">
                      <strong>应对：</strong><br/>
                      • 使用分块Gibbs<br/>
                      • 重参数化减少相关性<br/>
                      • 考虑其他MCMC方法
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Advantages and Limitations */}
          <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl p-6 mb-8 border-2 border-slate-300">
            <h3 className="text-lg font-bold text-slate-800 mb-4">⚖️ Gibbs采样的优势与局限</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="font-bold text-green-800 text-center mb-2">✅ 优势</div>
                  
                  <div className="bg-green-50 rounded p-4">
                    <div className="font-bold text-green-800 mb-2 text-sm">1. 无需提议分布</div>
                    <div className="text-xs text-green-700">
                      自动使用条件分布，<br/>
                      无调参困扰
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-4">
                    <div className="font-bold text-emerald-800 mb-2 text-sm">2. 接受率100%</div>
                    <div className="text-xs text-emerald-700">
                      每个提议都被接受，<br/>
                      无样本浪费
                    </div>
                  </div>

                  <div className="bg-teal-50 rounded p-4">
                    <div className="font-bold text-teal-800 mb-2 text-sm">3. 实现简单</div>
                    <div className="text-xs text-teal-700">
                      逻辑清晰直观，<br/>
                      代码易于编写
                    </div>
                  </div>

                  <div className="bg-cyan-50 rounded p-4">
                    <div className="font-bold text-cyan-800 mb-2 text-sm">4. 理论完善</div>
                    <div className="text-xs text-cyan-700">
                      收敛性质清楚，<br/>
                      有丰富理论支撑
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded p-4">
                    <div className="font-bold text-blue-800 mb-2 text-sm">5. 自然并行化</div>
                    <div className="text-xs text-blue-700">
                      某些情况下<br/>
                      可并行更新多个变量
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="font-bold text-red-800 text-center mb-2">⚠️ 局限</div>
                  
                  <div className="bg-red-50 rounded p-4">
                    <div className="font-bold text-red-800 mb-2 text-sm">1. 适用范围受限</div>
                    <div className="text-xs text-red-700">
                      需要知道所有条件分布，<br/>
                      不如MH通用
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded p-4">
                    <div className="font-bold text-orange-800 mb-2 text-sm">2. 强相关时慢</div>
                    <div className="text-xs text-orange-700">
                      参数高度相关时，<br/>
                      收敛极慢
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded p-4">
                    <div className="font-bold text-amber-800 mb-2 text-sm">3. 条件分布复杂</div>
                    <div className="text-xs text-amber-700">
                      有时条件分布<br/>
                      难以采样
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded p-4">
                    <div className="font-bold text-yellow-800 mb-2 text-sm">4. 可能不可约</div>
                    <div className="text-xs text-yellow-700">
                      需要验证<br/>
                      马尔可夫链性质
                    </div>
                  </div>

                  <div className="bg-lime-50 rounded p-4">
                    <div className="font-bold text-lime-800 mb-2 text-sm">5. 诊断仍困难</div>
                    <div className="text-xs text-lime-700">
                      收敛判断<br/>
                      依然有挑战
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-100 rounded p-4 mt-4">
                <div className="font-bold text-slate-800 mb-2 text-sm text-center">🎯 总结建议</div>
                <div className="text-xs text-slate-700 text-center">
                  Gibbs采样是特定问题的"利器"——当模型结构合适时，<br/>
                  它比MH更简单高效；但遇到强相关或复杂条件分布时，<br/>
                  需要考虑混合策略或其他高级MCMC方法。
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 22.3 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">核心思想</div>
                <div className="text-xs text-slate-600">
                  • 逐个更新变量<br/>
                  • 使用条件分布<br/>
                  • 接受率100%<br/>
                  • MH的特例
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">适用场景</div>
                <div className="text-xs text-slate-600">
                  • 分层模型<br/>
                  • 图模型<br/>
                  • 条件独立结构<br/>
                  • 共轭先验
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">改进技巧</div>
                <div className="text-xs text-slate-600">
                  • 分块采样<br/>
                  • 随机顺序<br/>
                  • 过度松弛<br/>
                  • 重参数化
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-lg p-4">
              <div className="font-bold text-emerald-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-emerald-700">
                • <strong>精妙简化</strong>：用简单的条件分布采样代替复杂的联合分布<br/>
                • <strong>自动接受</strong>：巧妙的设计使得接受率自动为1<br/>
                • <strong>结构优势</strong>：最适合有明确条件独立结构的模型<br/>
                • <strong>相关陷阱</strong>：强相关参数是Gibbs采样的阿喀琉斯之踵<br/>
                • <strong>实践智慧</strong>：分块采样和随机顺序是重要改进技巧
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

