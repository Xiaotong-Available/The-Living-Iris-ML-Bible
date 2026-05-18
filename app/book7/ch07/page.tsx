'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const GaussianProcessPrior = dynamic(() => import('@/components/book7/GaussianProcessPrior'), { ssr: false });
const GaussianProcessPosterior = dynamic(() => import('@/components/book7/GaussianProcessPosterior'), { ssr: false });
const GaussianProcessRegression = dynamic(() => import('@/components/book7/GaussianProcessRegression'), { ssr: false });
const GaussianProcessClassification = dynamic(() => import('@/components/book7/GaussianProcessClassification'), { ssr: false });

export default function Chapter07() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-cyan-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 07: 高斯过程</h1>
          <p className="text-xl text-cyan-100">多元高斯分布的条件概率，协方差矩阵为核函数</p>
          <p className="text-sm text-cyan-200 mt-2">Gaussian Process</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch06" className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch06 贝叶斯回归</span>
          </Link>
          <Link href="/book7/ch08" className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2">
            <span>Ch08 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="space-y-16">
          {/* 章节概要 */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 border-l-4 border-cyan-500 p-6 rounded-r-lg">
            <p className="text-cyan-900 font-semibold mb-3 text-lg">📖 本章概要</p>
            <div className="text-cyan-800 space-y-2">
              <p>
                本章介绍<strong>高斯过程 (Gaussian Process, GP)</strong>，它是一种强大的概率模型，
                可用于回归和分类。高斯过程将函数视为无限维高斯分布，通过核函数定义协方差矩阵。
              </p>
              <p className="text-sm">
                <strong>核心思想：</strong>先验 + 样本数据 → 后验分布 → 预测 + 不确定性量化
              </p>
            </div>
          </div>

          {/* 7.1 高斯过程原理 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
                7.1
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">高斯过程原理</h2>
                <p className="text-slate-500">先验 + 数据 → 后验</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                高斯过程是一种概率模型，用于建模连续函数。核心思想是：
                任意一组数据点都可以被视为<strong>多元高斯分布</strong>的样本，
                该分布的均值和协方差矩阵由<strong>先验信息</strong>和<strong>核函数</strong>计算而得。
              </p>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-4">先验分布</h3>
            <GaussianProcessPrior />

            <h3 className="text-xl font-bold text-slate-800 mt-12 mb-4">后验分布</h3>
            <GaussianProcessPosterior />

            <div className="mt-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4 border-l-4 border-cyan-500">
              <p className="text-cyan-900 font-semibold mb-2">💡 7.1节小结</p>
              <div className="text-sm text-cyan-800 space-y-1">
                <div>• <strong>先验分布：</strong>y₂ ~ N(μ₂, K₂₂)，核函数定义协方差矩阵</div>
                <div>• <strong>高斯核：</strong>k(xᵢ, xⱼ) = exp(-||xᵢ - xⱼ||²/2l²)，l控制相似度衰减</div>
                <div>• <strong>联合分布：</strong>[y₁, y₂]ᵀ ~ N([μ₁, μ₂]ᵀ, [K₁₁, K₁₂; K₂₁, K₂₂])</div>
                <div>• <strong>后验分布：</strong>给定样本y₁后，y₂|y₁的条件分布</div>
                <div>• <strong>样本效应：</strong>样本点处方差为0，远离样本处方差增大</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 7.2 解决回归问题 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                7.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">解决回归问题</h2>
                <p className="text-slate-500">GaussianProcessRegressor</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                高斯过程回归通过<strong>后验均值</strong>进行预测，
                通过<strong>后验方差</strong>量化不确定性。
                在样本点附近置信区间窄（确信度高），远离样本处置信区间宽（不确定性高）。
              </p>
            </div>

            <GaussianProcessRegression />

            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border-l-4 border-blue-500">
              <p className="text-blue-900 font-semibold mb-2">💡 7.2节小结</p>
              <div className="text-sm text-blue-800 space-y-1">
                <div>• <strong>预测值：</strong>后验均值 μ₂|₁ = μ₂ + K₂₁K₁₁⁻¹(y₁ - μ₁)</div>
                <div>• <strong>不确定性：</strong>后验方差 Σ₂|₁ = K₂₂ - K₂₁K₁₁⁻¹K₁₂</div>
                <div>• <strong>95%置信区间：</strong>μ ± 2σ，量化预测不确定性</div>
                <div>• <strong>无噪声：</strong>回归曲线完全通过所有样本点</div>
                <div>• <strong>有噪声：</strong>回归曲线平滑拟合，考虑观测误差</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 7.3 解决分类问题 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                7.3
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">解决分类问题</h2>
                <p className="text-slate-500">GaussianProcessClassifier</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                高斯过程分类器通过<strong>后验概率</strong>进行分类，
                可以同时给出每个类别的概率预测。
                决策边界处后验概率接近，远离边界处某一类的概率接近1。
              </p>
            </div>

            <GaussianProcessClassification />

            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
              <p className="text-purple-900 font-semibold mb-2">💡 7.3节小结</p>
              <div className="text-sm text-purple-800 space-y-1">
                <div>• <strong>多分类：</strong>对每个类别计算后验概率</div>
                <div>• <strong>决策边界：</strong>不同类别后验概率相等的点</div>
                <div>• <strong>概率预测：</strong>量化分类的确信度</div>
                <div>• <strong>鸢尾花示例：</strong>根据花萼长度和宽度分类三个品种</div>
              </div>
            </div>
          </section>

          {/* 章节总结 */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 border-2 border-cyan-200 mb-12">
            <h3 className="text-xl font-bold text-cyan-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              <span>高斯过程核心要点</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4 border border-cyan-200">
                <div className="font-semibold text-cyan-900 mb-2">🔄 核心原理</div>
                <div className="text-sm text-slate-700">
                  <strong>先验：</strong>核函数定义协方差矩阵<br/>
                  <strong>数据：</strong>观测样本点<br/>
                  <strong>后验：</strong>条件高斯分布<br/>
                  <strong>预测：</strong>均值 + 不确定性
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-cyan-200">
                <div className="font-semibold text-blue-900 mb-2">🎯 应用场景</div>
                <div className="text-sm text-slate-700">
                  <strong>回归：</strong>预测连续值 + 置信区间<br/>
                  <strong>分类：</strong>概率预测 + 决策边界<br/>
                  <strong>优点：</strong>量化不确定性、小样本有效<br/>
                  <strong>缺点：</strong>计算复杂度O(n³)
                </div>
              </div>
            </div>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch06" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700 transition-colors">
            ← Ch06 贝叶斯回归
          </Link>
          <Link href="/book7/ch08" className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-semibold transition-colors">
            Ch08 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
