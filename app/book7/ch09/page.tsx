'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const BayesianPosterior3D = dynamic(() => import('@/components/book7/BayesianPosterior3D'), { ssr: false });
const BayesianFormulaDerivation = dynamic(() => import('@/components/book7/BayesianFormulaDerivation'), { ssr: false });
const JointProbability3D = dynamic(() => import('@/components/book7/JointProbability3D'), { ssr: false });
const MembershipScoreDemo = dynamic(() => import('@/components/book7/MembershipScoreDemo'), { ssr: false });
const ConditionalIndependenceDemo = dynamic(() => import('@/components/book7/ConditionalIndependenceDemo'), { ssr: false });
const Posterior3DSurfaces = dynamic(() => import('@/components/book7/Posterior3DSurfaces'), { ssr: false });
const NaiveBayesFlowchart = dynamic(() => import('@/components/book7/NaiveBayesFlowchart'), { ssr: false });
const GaussianNBFlowchart = dynamic(() => import('@/components/book7/GaussianNBFlowchart'), { ssr: false });
const GaussianLikelihood2D = dynamic(() => import('@/components/book7/GaussianLikelihood2D'), { ssr: false });
const GaussianJoint3DSurfaces = dynamic(() => import('@/components/book7/GaussianJoint3DSurfaces'), { ssr: false });
const GaussianDecisionBoundary = dynamic(() => import('@/components/book7/GaussianDecisionBoundary'), { ssr: false });
const GaussianEvidenceDensity = dynamic(() => import('@/components/book7/GaussianEvidenceDensity'), { ssr: false });

export default function Chapter09() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 09: 朴素贝叶斯分类</h1>
          <p className="text-xl text-blue-100">Naive Bayes Classifier</p>
          <p className="text-lg text-blue-200 mt-2">假设特征之间条件独立，最大化后验概率</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch08" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="/book7/ch10" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="prose prose-slate prose-lg max-w-none">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
            <p className="text-blue-900 font-bold mb-3 text-lg">📖 本章概要</p>
            <div className="text-blue-800 space-y-2">
              <p><strong>朴素贝叶斯分类</strong>是基于贝叶斯定理和特征条件独立假设的分类方法。</p>
              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">9.1 重逢贝叶斯</div>
                  <div className="text-sm text-blue-700">后验概率、成员值</div>
                </div>
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">9.2 朴素之处</div>
                  <div className="text-sm text-blue-700">特征条件独立假设</div>
                </div>
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">9.3 高斯你好</div>
                  <div className="text-sm text-blue-700">高斯朴素贝叶斯</div>
                </div>
              </div>
            </div>
          </div>

          {/* 9.1 重逢贝叶斯 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                9.1
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">重逢贝叶斯</h2>
                <p className="text-slate-500">比较后验概率大小</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                朴素贝叶斯分类核心思想是<strong>比较后验概率大小</strong>。
                对于二分类问题，比较f<sub>Y|χ</sub>(C₁ | x)和f<sub>Y|χ</sub>(C₂ | x)的大小来预测分类。
                本节通过<strong>可旋转的3D曲面</strong>和<strong>公式推导动画</strong>深入理解贝叶斯分类原理。
              </p>
            </div>

            {/* 公式推导动画 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">贝叶斯公式推导（步进动画）</h5>
              <BayesianFormulaDerivation />
            </div>

            {/* 后验概率3D曲面 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">后验概率3D曲面（可旋转）</h5>
              <BayesianPosterior3D />
            </div>

            {/* 联合概率3D曲面 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">联合概率3D曲面（阶段演示）</h5>
              <JointProbability3D />
            </div>

            {/* 成员值 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">成员值（Membership Score）</h5>
              <MembershipScoreDemo />
            </div>

            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border-l-4 border-blue-500">
              <p className="text-blue-900 font-semibold mb-2">💡 9.1节小结</p>
              <div className="text-sm text-blue-800 space-y-1">
                <div>• <strong>贝叶斯公式：</strong>后验 = 联合 / 证据，后验 ∝ 先验 × 似然</div>
                <div>• <strong>后验概率：</strong>f<sub>Y|χ</sub>(C<sub>k</sub> | x)表示给定x被分类为C<sub>k</sub>的概率</div>
                <div>• <strong>3D可视化：</strong>曲面高度表示概率，旋转查看空间分布</div>
                <div>• <strong>成员值：</strong>后验概率取值在[0, 1]之间，表示属于某类的可能性</div>
                <div>• <strong>决策规则：</strong>比较后验/联合概率，选择最大值对应的类别</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 9.2 朴素贝叶斯的"朴素"之处 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                9.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">朴素贝叶斯的"朴素"之处</h2>
                <p className="text-slate-500">假设特征之间条件独立</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                朴素贝叶斯分类，何以谓之"朴素"？答案是——<strong>假设特征之间条件独立</strong>！
                这是个"天真"的假设，但在实践中往往效果不错。
              </p>
            </div>

            <ConditionalIndependenceDemo />

            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">三类后验概率3D曲面（图16-18）</h5>
              <Posterior3DSurfaces />
            </div>

            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">朴素贝叶斯分类流程</h5>
              <NaiveBayesFlowchart />
            </div>

            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
              <p className="text-purple-900 font-semibold mb-2">💡 9.2节小结</p>
              <div className="text-sm text-purple-800 space-y-1">
                <div>• <strong>特征条件独立：</strong>f<sub>χ|Y</sub>(x | C<sub>k</sub>) = ∏<sub>j</sub> f<sub>X<sub>j</sub>|Y</sub>(x<sub>j</sub> | C<sub>k</sub>)</div>
                <div>• <strong>联合概率：</strong>f<sub>Y,χ</sub>(C<sub>k</sub>, x) = p<sub>Y</sub>(C<sub>k</sub>) · ∏<sub>j</sub> f<sub>X<sub>j</sub>|Y</sub>(x<sub>j</sub> | C<sub>k</sub>)</div>
                <div>• <strong>优化目标：</strong>最大化后验概率或联合概率</div>
                <div>• <strong>贝叶斯定理：</strong>连接先验、似然和后验</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 9.3 高斯你好 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
                9.3
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">高斯你好</h2>
                <p className="text-slate-500">Gaussian Naive Bayes</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>高斯朴素贝叶斯</strong>采用高斯分布估计特征条件边际分布。
                与基于KDE的朴素贝叶斯相比，高斯朴素贝叶斯决策边界更加平滑，且存在解析解。
                本节通过<strong>完整流程图</strong>、<strong>似然概率正椭圆</strong>、<strong>联合概率3D曲面</strong>、<strong>决策边界</strong>和<strong>证据子概率</strong>全面展示高斯朴素贝叶斯原理。
              </p>
            </div>

            {/* 高斯朴素贝叶斯流程图 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">高斯朴素贝叶斯分类流程（图21）</h5>
              <GaussianNBFlowchart />
            </div>

            {/* 似然概率与正椭圆等高线 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">似然概率与条件独立（图22-24）</h5>
              <GaussianLikelihood2D />
            </div>

            {/* 联合概率3D曲面 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">联合概率3D曲面（图25-27）</h5>
              <GaussianJoint3DSurfaces />
            </div>

            {/* 决策边界 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">决策边界可视化（图28）</h5>
              <GaussianDecisionBoundary />
            </div>

            {/* 证据子概率 */}
            <div className="mb-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">证据子概率密度（图29）</h5>
              <GaussianEvidenceDensity />
            </div>

            <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-l-4 border-green-500">
              <p className="text-green-900 font-semibold mb-2">💡 9.3节小结</p>
              <div className="text-sm text-green-800 space-y-1">
                <div>• <strong>流程完整：</strong>从训练数据→先验→边际分布→似然→联合→决策边界</div>
                <div>• <strong>高斯分布：</strong>f<sub>X<sub>j</sub>|Y</sub>(x<sub>j</sub> | C<sub>k</sub>) = N(μ<sub>j|C<sub>k</sub></sub>, σ²<sub>j|C<sub>k</sub></sub>)</div>
                <div>• <strong>正椭圆等高线：</strong>验证特征条件独立假设</div>
                <div>• <strong>3D可视化：</strong>联合概率曲面可旋转交互</div>
                <div>• <strong>决策边界：</strong>平滑曲线，区域着色清晰</div>
                <div>• <strong>证据因子：</strong>三类联合概率叠加形成证据子概率</div>
                <div>• <strong>sklearn实现：</strong>GaussianNB() 简单高效</div>
              </div>
            </div>
          </section>

          {/* 章节总结 */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-200 mt-12 mb-12">
            <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              <span>朴素贝叶斯分类核心要点</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">🎯 理论基础</div>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 贝叶斯定理</div>
                  <div>• 特征条件独立假设</div>
                  <div>• 最大化后验概率（MAP）</div>
                  <div>• 后验 ∝ 似然 × 先验</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">⚡ 实践优势</div>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 算法简单，计算高效</div>
                  <div>• 适用于多分类问题</div>
                  <div>• 处理高维数据表现良好</div>
                  <div>• 可解释性强（概率输出）</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">📊 概率类型</div>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 先验概率：p<sub>Y</sub>(C<sub>k</sub>)</div>
                  <div>• 似然概率：f<sub>χ|Y</sub>(x | C<sub>k</sub>)</div>
                  <div>• 联合概率：f<sub>Y,χ</sub>(C<sub>k</sub>, x)</div>
                  <div>• 后验概率：f<sub>Y|χ</sub>(C<sub>k</sub> | x)</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">⚠️ 注意事项</div>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 条件独立假设往往不成立</div>
                  <div>• 连续变量需概率密度估计</div>
                  <div>• KDE vs 高斯分布的选择</div>
                  <div>• 类别不平衡需调整先验</div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch08" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch10" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
