'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const MLAlgorithmExplorer = dynamic(() => import('@/components/book7/MLAlgorithmExplorer'), { ssr: false });
const SupervisedVsUnsupervisedDemo = dynamic(() => import('@/components/book7/SupervisedVsUnsupervisedDemo'), { ssr: false });

export default function Chapter01() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 1: 机器学习</h1>
          <p className="text-xl text-blue-100 mb-2">
            Machine Learning · 四大类算法全景图
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-blue-100 mt-4">
            <span>🤖 核心概念</span>
            <span>•</span>
            <span>📊 回归</span>
            <span>•</span>
            <span>🎯 分类</span>
            <span>•</span>
            <span>🔄 降维</span>
            <span>•</span>
            <span>🎨 聚类</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 mb-12 border border-blue-200">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">💡 本章学习目标</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              本章全面介绍机器学习的<strong>四大类算法</strong>：回归、分类、降维、聚类。
              我们将从多个视角理解每类算法的本质、应用场景和数学基础。
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="bg-white rounded-lg p-4 border border-blue-100">
                <div className="font-semibold text-blue-700 mb-2">✅ 有监督学习</div>
                <div className="text-sm text-slate-600">回归 + 分类：有标签数据训练</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-blue-100">
                <div className="font-semibold text-purple-700 mb-2">🔍 无监督学习</div>
                <div className="text-sm text-slate-600">降维 + 聚类：发现数据结构</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 1.1 什么是机器学习 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              1.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">什么是机器学习？</h2>
              <p className="text-slate-500">从数据中学习规律，无需显式编程</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              <strong>机器学习</strong>（Machine Learning, ML）是人工智能的核心分支，
              其本质是让计算机从数据中<strong>自动学习规律和模式</strong>，并用于预测或决策。
            </p>
          </div>

          <div className="mb-8 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 border border-cyan-200">
            <h3 className="font-bold text-cyan-800 mb-4 text-lg">🎯 核心定义</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-5 border border-cyan-100">
                <div className="font-semibold text-cyan-700 mb-3">Tom Mitchell (1997)</div>
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  &quot;A computer program is said to <strong>learn</strong> from experience <strong>E</strong> with respect to 
                  some class of tasks <strong>T</strong> and performance measure <strong>P</strong>, if its performance at tasks 
                  in T, as measured by P, improves with experience E.&quot;
                </p>
              </div>
              <div className="bg-white rounded-lg p-5 border border-cyan-100">
                <div className="font-semibold text-cyan-700 mb-3">中文解读</div>
                <div className="text-sm text-slate-600 space-y-2">
                  <div><strong className="text-cyan-700">E（经验）</strong>：训练数据</div>
                  <div><strong className="text-cyan-700">T（任务）</strong>：预测、分类、聚类等</div>
                  <div><strong className="text-cyan-700">P（性能）</strong>：准确率、损失函数等</div>
                  <div className="pt-2 border-t border-cyan-100 text-cyan-800">
                    通过数据E改进任务T的性能P
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4">🔗 与相关领域的关系</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border border-slate-200">
                <div className="text-2xl mb-2">🧠</div>
                <div className="font-semibold text-slate-800 mb-1">人工智能 (AI)</div>
                <div className="text-xs text-slate-600">机器学习是AI的子领域</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200">
                <div className="text-2xl mb-2">🤖</div>
                <div className="font-semibold text-slate-800 mb-1">机器学习 (ML)</div>
                <div className="text-xs text-slate-600">从数据中学习规律</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200">
                <div className="text-2xl mb-2">🔮</div>
                <div className="font-semibold text-slate-800 mb-1">深度学习 (DL)</div>
                <div className="text-xs text-slate-600">ML的子领域，神经网络</div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 交互组件1：有监督vs无监督 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              1.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">有监督 vs 无监督学习</h2>
              <p className="text-slate-500">标签决定学习方式</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              根据<strong>数据是否有标签</strong>，机器学习分为有监督学习和无监督学习。
              标签是指每个训练样本的"正确答案"。
            </p>
          </div>

          <SupervisedVsUnsupervisedDemo />
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 交互组件2：算法导航 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              1.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">四大类算法全景图</h2>
              <p className="text-slate-500">回归、分类、降维、聚类</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              机器学习算法根据<strong>任务类型</strong>和<strong>是否有标签</strong>可分为四大类。
              每类算法有不同的目标、方法和应用场景。
            </p>
          </div>

          <MLAlgorithmExplorer />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">📈</span>
                回归 (Regression)
              </h3>
              <p className="text-sm text-green-800 mb-3">
                <strong>目标</strong>：预测连续数值
              </p>
              <div className="bg-white rounded-lg p-4 mb-3">
                <div className="text-xs text-green-700 mb-1">典型算法</div>
                <div className="text-sm text-slate-700">线性回归、岭回归、Lasso、贝叶斯回归</div>
              </div>
              <div className="text-xs text-green-700">
                应用：房价预测、股价预测、需求预测
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-6 border-2 border-red-200">
              <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                分类 (Classification)
              </h3>
              <p className="text-sm text-red-800 mb-3">
                <strong>目标</strong>：预测离散类别
              </p>
              <div className="bg-white rounded-lg p-4 mb-3">
                <div className="text-xs text-red-700 mb-1">典型算法</div>
                <div className="text-sm text-slate-700">KNN、朴素贝叶斯、SVM、决策树</div>
              </div>
              <div className="text-xs text-red-700">
                应用：垃圾邮件识别、图像分类、疾病诊断
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-6 border-2 border-purple-200">
              <h3 className="font-bold text-purple-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">🔄</span>
                降维 (Dimension Reduction)
              </h3>
              <p className="text-sm text-purple-800 mb-3">
                <strong>目标</strong>：提取主要特征、压缩数据
              </p>
              <div className="bg-white rounded-lg p-4 mb-3">
                <div className="text-xs text-purple-700 mb-1">典型算法</div>
                <div className="text-sm text-slate-700">PCA、核PCA、CCA、流形学习</div>
              </div>
              <div className="text-xs text-purple-700">
                应用：数据可视化、特征提取、去噪
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-6 border-2 border-yellow-200">
              <h3 className="font-bold text-yellow-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">🎨</span>
                聚类 (Clustering)
              </h3>
              <p className="text-sm text-yellow-800 mb-3">
                <strong>目标</strong>：发现数据分组结构
              </p>
              <div className="bg-white rounded-lg p-4 mb-3">
                <div className="text-xs text-yellow-700 mb-1">典型算法</div>
                <div className="text-sm text-slate-700">K-Means、GMM、层次聚类、谱聚类</div>
              </div>
              <div className="text-xs text-yellow-700">
                应用：客户分群、图像分割、异常检测
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* 后续章节导读 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-slate-100 text-slate-700 rounded-xl font-bold text-lg">
              1.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">本书章节组织</h2>
              <p className="text-slate-500">从算法到应用的学习路径</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-l-4 border-blue-500">
              <div className="flex items-start gap-4">
                <span className="text-3xl">📈</span>
                <div className="flex-1">
                  <h3 className="font-bold text-blue-900 mb-2">第一部分：回归算法 (Ch02-07)</h3>
                  <div className="text-sm text-blue-800 space-y-1">
                    <div>• Ch02: 回归分析基础</div>
                    <div>• Ch03: 多元线性回归</div>
                    <div>• Ch04: 非线性回归</div>
                    <div>• Ch05: 正则化（岭/Lasso/弹性网络）</div>
                    <div>• Ch06: 贝叶斯回归</div>
                    <div>• Ch07: 高斯过程</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-rose-50 rounded-xl p-6 border-l-4 border-red-500">
              <div className="flex items-start gap-4">
                <span className="text-3xl">🎯</span>
                <div className="flex-1">
                  <h3 className="font-bold text-red-900 mb-2">第二部分：分类算法 (Ch08-13)</h3>
                  <div className="text-sm text-red-800 space-y-1">
                    <div>• Ch08: 最近邻分类 (KNN)</div>
                    <div>• Ch09: 朴素贝叶斯分类</div>
                    <div>• Ch10: 高斯判别分析</div>
                    <div>• Ch11: 支持向量机 (SVM)</div>
                    <div>• Ch12: 核技巧</div>
                    <div>• Ch13: 决策树</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-l-4 border-purple-500">
              <div className="flex items-start gap-4">
                <span className="text-3xl">🔄</span>
                <div className="flex-1">
                  <h3 className="font-bold text-purple-900 mb-2">第三部分：降维与聚类 (Ch14-23)</h3>
                  <div className="text-sm text-purple-800 space-y-1">
                    <div>• Ch14: 主成分分析 (PCA)</div>
                    <div>• Ch15: 截断型SVD</div>
                    <div>• Ch16-17: PCA进阶与回归</div>
                    <div>• Ch18: 核主成分分析</div>
                    <div>• Ch19: 典型相关分析 (CCA)</div>
                    <div>• Ch20-23: K-Means、GMM、层次聚类、谱聚类</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 元认知提示 */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border-2 border-indigo-200 mb-12">
          <h3 className="text-xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">🧭</span>
            学习建议：多视角理解机器学习
          </h3>
          <div className="space-y-3 text-indigo-800">
            <div className="flex items-start gap-3">
              <span className="text-indigo-600 mt-1">1.</span>
              <div>
                <strong>从数据视角</strong>：有标签 → 监督学习；无标签 → 无监督学习
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-indigo-600 mt-1">2.</span>
              <div>
                <strong>从任务视角</strong>：预测连续 → 回归；预测类别 → 分类；简化数据 → 降维；分组数据 → 聚类
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-indigo-600 mt-1">3.</span>
              <div>
                <strong>从数学视角</strong>：优化、概率、线性代数、统计推断
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-indigo-600 mt-1">4.</span>
              <div>
                <strong>从应用视角</strong>：每类算法的典型应用场景和案例
              </div>
            </div>
          </div>
        </div>

        {/* 底部导航 */}
        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link 
            href="/book7/ch00" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700 flex items-center gap-2 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章：正文前</span>
          </Link>
          <Link 
            href="/book7/ch02" 
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-semibold flex items-center gap-2 transition-colors"
          >
            <span>下一章：回归分析</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
