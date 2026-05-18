'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const DecisionTreeStructureDemo = dynamic(() => import('@/components/book7/DecisionTreeStructureDemo'), { ssr: false });
const EntropyExplorer = dynamic(() => import('@/components/book7/EntropyExplorer'), { ssr: false });
const InformationGainDemo = dynamic(() => import('@/components/book7/InformationGainDemo'), { ssr: false });
const GiniIndexComparisonDemo = dynamic(() => import('@/components/book7/GiniIndexComparisonDemo'), { ssr: false });
const IrisDecisionTreeExplorer = dynamic(() => import('@/components/book7/IrisDecisionTreeExplorer'), { ssr: false });

export default function Chapter13() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 13: 决策树</h1>
          <p className="text-xl text-blue-100">Decision Tree</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch12" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="/book7/ch14" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="prose prose-slate prose-lg max-w-none">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
            <p className="text-blue-900 font-semibold mb-2">📖 本章概要</p>
            <p className="text-blue-800 text-base">
              决策树是一种基于树形结构的分类算法，通过递归二分法将数据划分为不同区域。
              本章介绍决策树的<strong>树形结构</strong>、<strong>信息熵</strong>、<strong>信息增益</strong>、
              <strong>基尼指数</strong>等核心概念，并通过<strong>鸢尾花分类实战</strong>展示如何使用决策树进行分类。
            </p>
          </div>

          {/* 13.1 决策树结构 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
                13.1
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">决策树：可以分类，也可以回归</h2>
                <p className="text-slate-500">Decision Tree • 图1-3</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                决策树类似二叉树结构，由<strong>根节点、内部节点和叶节点</strong>构成。
                每个节点根据某个特征的阈值进行<strong>二分划分</strong>，形成左右子树。
                通过控制<strong>最大叶节点数</strong>或<strong>最大深度</strong>可以进行剪枝，避免过拟合。
              </p>
            </div>

            <DecisionTreeStructureDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 13.2 信息熵 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                13.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">信息熵：不确定性度量</h2>
                <p className="text-slate-500">Information Entropy • 公式1-6 • 图4</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>信息熵</strong>起源于热力学，由香农(1948)引入信息论，用于度量随机变量的不确定性。
                对于二分类问题，Ent(Ω) = -p log₂(p) - (1-p) log₂(1-p)。
                信息熵越大，数据越混乱；信息熵越小，数据纯度越高。在p=0.5时熵最大。
              </p>
            </div>

            <EntropyExplorer />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 13.3 信息增益 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                13.3
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">信息增益：通过划分，提高确定度</h2>
                <p className="text-slate-500">Information Gain • 公式7-16 • 图5</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>信息增益</strong>量化划分前后信息熵的变化：Gain(Ω, a) = Ent(Ω) - Ent(Ω, a)。
                划分后的熵是各子集熵的<strong>加权和</strong>。决策树选择能<strong>最大化信息增益</strong>的特征和阈值进行划分，
                使得划分后的子集更加"纯净"，不确定性降低。
              </p>
            </div>

            <InformationGainDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 13.4 基尼指数 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
                13.4
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">基尼指数：指数越大，不确定性越高</h2>
                <p className="text-slate-500">Gini Index • 公式17-18 • 图6</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>基尼指数</strong>是另一种衡量数据集纯度的指标：Gini(Ω) = 1 - Σp²ᵢ。
                对于二分类，Gini(Ω) = 2p(1-p)。基尼指数与信息熵作用相似，但<strong>计算更简单</strong>，
                不涉及对数运算。<strong>sklearn默认使用Gini指数</strong>作为决策树划分标准。
              </p>
            </div>

            <GiniIndexComparisonDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 13.5-13.6 鸢尾花分类实战 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
                13.5-13.6
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">鸢尾花分类实战</h2>
                <p className="text-slate-500">Iris Classification • 最大叶节点数 • 最大深度 • 图7-15</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                使用sklearn的<strong>DecisionTreeClassifier</strong>对鸢尾花数据进行分类。
                通过调节<strong>max_leaf_nodes</strong>(最大叶节点数)或<strong>max_depth</strong>(最大深度)
                可以控制树的复杂度，实现<strong>剪枝</strong>，避免过拟合。
                图7-10展示不同叶节点数的效果，图12-15展示不同深度的效果。
              </p>
            </div>

            <IrisDecisionTreeExplorer />
          </section>

          <div className="mt-12 bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
            <p className="text-amber-900 font-semibold mb-2">🎓 本章总结</p>
            <div className="text-sm text-amber-800 space-y-2">
              <div>• <strong>决策树结构：</strong>根节点、内部节点、叶节点，通过二分法递归划分</div>
              <div>• <strong>信息熵：</strong>度量数据不确定性，熵越大越混乱，熵越小越纯净</div>
              <div>• <strong>信息增益：</strong>划分前后熵的差值，选择最大化信息增益的特征进行划分</div>
              <div>• <strong>基尼指数：</strong>另一种纯度度量，sklearn默认使用，计算比熵更简单</div>
              <div>• <strong>剪枝方法：</strong>通过max_leaf_nodes或max_depth控制树的复杂度，避免过拟合</div>
              <div>• <strong>实践建议：</strong>使用交叉验证选择最优超参数，在训练精度和泛化能力之间平衡</div>
            </div>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch12" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch14" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
