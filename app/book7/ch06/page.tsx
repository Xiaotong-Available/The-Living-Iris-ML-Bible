'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const BayesianInferenceFlow = dynamic(() => import('@/components/book7/BayesianInferenceFlow'), { ssr: false });
const UninformativePriorDerivation = dynamic(() => import('@/components/book7/UninformativePriorDerivation'), { ssr: false });
const BayesianRegressionSimulator = dynamic(() => import('@/components/book7/BayesianRegressionSimulator'), { ssr: false });
const PriorDistributionExplorer = dynamic(() => import('@/components/book7/PriorDistributionExplorer'), { ssr: false });
const LassoPriorDerivation = dynamic(() => import('@/components/book7/LassoPriorDerivation'), { ssr: false });
const RegularizationPathExplorer = dynamic(() => import('@/components/book7/RegularizationPathExplorer'), { ssr: false });

export default function Chapter06() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 06: 贝叶斯回归</h1>
          <p className="text-xl text-indigo-100">用贝叶斯推断求解回归模型参数</p>
          <p className="text-sm text-indigo-200 mt-2">Bayesian Regression</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch05" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch05 正则化回归</span>
          </Link>
          <Link href="/book7/ch07" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2">
            <span>Ch07 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="space-y-16">
          {/* 章节概要 */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 rounded-r-lg">
            <p className="text-indigo-900 font-semibold mb-3 text-lg">📖 本章概要</p>
            <div className="text-indigo-800 space-y-2">
              <p>
                本章介绍<strong>贝叶斯回归</strong>，即用贝叶斯推断求解回归模型参数。
                贝叶斯推断结合"经验（先验）"和"实践（样本）"，得出"结论（后验）"。
              </p>
              <p className="text-sm">
                <strong>核心公式：</strong>后验 ∝ 似然 × 先验
              </p>
            </div>
          </div>

          {/* 6.1 回顾贝叶斯推断 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
                6.1
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">回顾贝叶斯推断</h2>
                <p className="text-slate-500">Prior + Data → Posterior</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                贝叶斯推断 (Bayesian inference) 就是结合<strong>"经验（先验）"</strong>和<strong>"实践（样本）"</strong>，
                得出<strong>"结论（后验）"</strong>。贝叶斯推断把模型参数看作随机变量。
              </p>
              <div className="bg-slate-100 rounded-lg p-4 my-4">
                <div className="font-mono text-sm">
                  f(θ|y) = [f(y|θ) × f(θ)] / f(y)
                  <br />
                  后验 = (似然 × 先验) / 证据因子
                </div>
              </div>
            </div>

            <BayesianInferenceFlow />

            <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 border-l-4 border-indigo-500">
              <p className="text-indigo-900 font-semibold mb-2">💡 6.1节小结</p>
              <div className="text-sm text-indigo-800 space-y-1">
                <div>• <strong>贝叶斯推断流程：</strong>先验 + 数据（似然）→ 后验分布</div>
                <div>• <strong>最大后验估计（MAP）：</strong>argmax f(θ|y) ≈ 找到后验分布的峰值</div>
                <div>• <strong>样本增加效应：</strong>随着样本增多，后验分布逐渐收敛到真实参数</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 6.2 贝叶斯回归：无信息先验 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                6.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">贝叶斯回归：无信息先验</h2>
                <p className="text-slate-500">f(θ) = 1 → MAP = MLE</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                没有先验信息，或者先验分布不清楚时，可以用<strong>常数或均匀分布</strong>作为先验分布，
                比如 f(θ) = 1。此时<strong>最大后验优化（MAP）= 最大似然估计（MLE）</strong>。
              </p>
            </div>

            <UninformativePriorDerivation />

            <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-l-4 border-blue-500">
              <p className="text-blue-900 font-semibold mb-2">💡 6.2节小结</p>
              <div className="text-sm text-blue-800 space-y-1">
                <div>• <strong>无信息先验：</strong>f(θ) = 1，对参数没有偏好</div>
                <div>• <strong>MAP = MLE：</strong>最大后验估计等于最大似然估计</div>
                <div>• <strong>MAP = OLS：</strong>进一步等价于普通最小二乘法</div>
                <div>• <strong>意义：</strong>OLS是贝叶斯推断在无信息先验下的特例</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 6.3 使用PyMC完成贝叶斯回归 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                6.3
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">使用PyMC完成贝叶斯回归</h2>
                <p className="text-slate-500">MCMC采样 + 后验分布可视化</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                PyMC 是一个用于概率编程的Python库，主要用于进行贝叶斯统计建模和贝叶斯推断。
                使用<strong>MCMC（马尔科夫链蒙特卡洛）</strong>算法来进行贝叶斯推断，估计参数的后验分布。
              </p>
            </div>

            <BayesianRegressionSimulator />

            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
              <p className="text-purple-900 font-semibold mb-2">💡 6.3节小结</p>
              <div className="text-sm text-purple-800 space-y-1">
                <div>• <strong>PyMC建模：</strong>定义先验分布（Normal、HalfNormal）+ 似然函数</div>
                <div>• <strong>MCMC采样：</strong>生成后验分布的随机样本，评估参数不确定性</div>
                <div>• <strong>后验分析：</strong>轨迹图、直方图、HDI可信区间</div>
                <div>• <strong>预测：</strong>后验样本对应的回归线，红线为平均预测</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 6.4-6.5 贝叶斯视角理解正则化 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
                6.4
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">贝叶斯视角理解正则化</h2>
                <p className="text-slate-500">先验分布 → 正则化项</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>正则化项可以视为参数的先验分布：</strong>
              </p>
              <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 my-4">
                <div className="text-sm text-green-900 space-y-2">
                  <div>
                    <strong>岭回归（Ridge）：</strong>
                    <br />
                    先验：f(θ) = Normal(0, τ²) → L2正则项 α||θ||²
                  </div>
                  <div>
                    <strong>套索回归（Lasso）：</strong>
                    <br />
                    先验：f(θ) = Laplace(0, b) → L1正则项 α||θ||₁
                  </div>
                </div>
              </div>
            </div>

            <PriorDistributionExplorer />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 6.5 贝叶斯视角理解套索正则化 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                6.5
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">贝叶斯视角理解套索正则化</h2>
                <p className="text-slate-500">拉普拉斯先验 → L1正则</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                如果先验分布为<strong>拉普拉斯分布</strong>，从贝叶斯推断角度可以推导出套索回归的优化问题。
                拉普拉斯分布在零处有<strong>尖峰</strong>，这正是套索回归产生稀疏性的根源。
              </p>
            </div>

            <LassoPriorDerivation />

            <div className="mt-8">
              <RegularizationPathExplorer />
            </div>

            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
              <p className="text-purple-900 font-semibold mb-2">💡 6.5节小结</p>
              <div className="text-sm text-purple-800 space-y-1">
                <div>• <strong>拉普拉斯先验：</strong>f(θⱼ) = (1/2b) exp(-|θⱼ|/b) → 零处尖峰</div>
                <div>• <strong>公式推导：</strong>后验对数展开 → OLS项 + L1正则项</div>
                <div>• <strong>正则化系数：</strong>λ = 2σ²/b（噪声和先验参数共同决定）</div>
                <div>• <strong>套索路径：</strong>两段式路径（OLS→轴→原点），系数分步归零</div>
                <div>• <strong>稀疏性来源：</strong>尖峰先验 → L1范数 → 参数归零</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 6.4-6.5总结对比 */}
          <section>
            <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border-l-4 border-green-500">
              <p className="text-green-900 font-semibold mb-2">💡 6.4-6.5节总结对比</p>
              <div className="text-sm text-green-800 space-y-1">
                <div>• <strong>正态先验（6.4）：</strong>τ越小 → λ越大 → 平滑收缩（贝叶斯收缩）</div>
                <div>• <strong>拉普拉斯先验（6.5）：</strong>b越小 → λ越大 → 稀疏归零</div>
                <div>• <strong>岭回归路径：</strong>从OLS解平滑收缩到原点（直线）</div>
                <div>• <strong>套索回归路径：</strong>沿坐标轴方向快速归零（折线）</div>
                <div>• <strong>统一框架：</strong>先验分布 = 正则化约束，MAP优化 = 正则化回归</div>
              </div>
            </div>
          </section>

          {/* 章节总结 */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border-2 border-indigo-200 mb-12">
            <h3 className="text-xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              <span>贝叶斯回归核心要点</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4 border border-indigo-200">
                <div className="font-semibold text-indigo-900 mb-2">🔄 贝叶斯推断框架</div>
                <div className="text-sm text-slate-700">
                  <strong>公式：</strong>后验 ∝ 似然 × 先验<br/>
                  <strong>优化：</strong>MAP = argmax f(θ|y)<br/>
                  <strong>特点：</strong>参数是随机变量，量化不确定性<br/>
                  <strong>工具：</strong>PyMC + MCMC采样
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-indigo-200">
                <div className="font-semibold text-purple-900 mb-2">🎯 正则化贝叶斯解释</div>
                <div className="text-sm text-slate-700">
                  <strong>岭回归：</strong>正态先验 → L2正则<br/>
                  <strong>套索回归：</strong>拉普拉斯先验 → L1正则<br/>
                  <strong>贝叶斯收缩：</strong>向先验均值收缩<br/>
                  <strong>统一框架：</strong>先验 = 正则化约束
                </div>
              </div>
            </div>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch05" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700 transition-colors">
            ← Ch05 正则化回归
          </Link>
          <Link href="/book7/ch07" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors">
            Ch07 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
