'use client';
import Link from 'next/link';
import GaussianMixtureVisualization from '@/components/book7/GaussianMixtureVisualization';
import CovarianceTypeComparison from '@/components/book7/CovarianceTypeComparison';
import PosteriorProbabilitySurface from '@/components/book7/PosteriorProbabilitySurface';
import AICBICSelection from '@/components/book7/AICBICSelection';
import SoftHardClustering from '@/components/book7/SoftHardClustering';

export default function Chapter21() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book7" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 7目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">第21章：高斯混合模型</h1>
          <p className="text-2xl text-purple-100 mb-2">GMM - 多个高斯分布的组合</p>
          <p className="text-purple-200">用多个高斯分布来估计样本数据的分布</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book7/ch20" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch20 K-Means</span>
          </Link>
          <Link href="/book7/ch22" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <span>Ch22 EM算法</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-purple-900 mb-3">本章概要</h2>
          <div className="text-purple-800 space-y-2">
            <p>
              <strong>GMM（高斯混合模型）：</strong>一种概率模型，假设所有数据点由有限个参数未知的高斯分布混合生成。它是K-Means聚类的推广形式。
            </p>
            <p>
              <strong>与K-Means的核心区别：</strong>K-Means只使用质心并最小化SSE；GMM使用质心和协方差矩阵来最大化对数似然函数。GMM可以描述不同大小、形状和方向的簇。
            </p>
            <p>
              <strong>贝叶斯视角：</strong>GMM与贝叶斯分类和高斯判别分析密切相关。它使用贝叶斯定理计算后验概率p(Ck|x)进行软聚类。
            </p>
          </div>
        </div>

        <section id="gmm-principle" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            21.1 高斯混合模型原理
          </h2>
          
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-indigo-800 mb-3">🎯 核心思想</h3>
            <p className="text-slate-700 mb-4">
              GMM使用多个高斯分布来估计样本数据的分布。
              每个高斯分布称为一个分量（component），描述一个簇。
            </p>
            <div className="bg-white rounded-lg p-4 space-y-2 text-sm">
              <div><strong>一维情况：</strong> fₓ(x|θ) = Σₖ αₖ · N(μₖ, σₖ²)</div>
              <div><strong>多维情况：</strong> fₓ(x|θ) = Σₖ αₖ · N(μₖ, Σₖ)</div>
              <div className="text-slate-600">
                • αₖ = 先验概率（混合系数）<br/>
                • μₖ = 均值向量（质心）<br/>
                • Σₖ = 协方差矩阵（形状和方向）
              </div>
            </div>
          </div>

          <div className="mb-8">
            <GaussianMixtureVisualization />
          </div>

          <div className="bg-blue-50 p-6 rounded-lg mb-6">
            <h4 className="text-lg font-semibold text-blue-800 mb-3">📐 贝叶斯框架</h4>
            <div className="space-y-3 text-sm text-slate-700">
              <div className="bg-white p-4 rounded">
                <strong>全概率定理：</strong><br/>
                fₓ(x) = Σₖ p(Cₖ) · f(x|Cₖ)
              </div>
              <div className="bg-white p-4 rounded">
                <strong>贝叶斯定理：</strong><br/>
                联合概率 = 先验 × 似然<br/>
                f(Cₖ, x) = p(Cₖ) · f(x|Cₖ)
              </div>
              <div className="bg-white p-4 rounded">
                <strong>后验概率：</strong><br/>
                p(Cₖ|x) = [p(Cₖ) · f(x|Cₖ)] / Σⱼ[p(Cⱼ) · f(x|Cⱼ)]
              </div>
              <p className="text-slate-600 mt-3">
                对于无监督学习，样本标签未知。
                在GMM迭代过程中，似然f(x|Cₖ)和先验p(Cₖ)都会不断估计和更新，直到收敛。
              </p>
            </div>
          </div>

          <div className="mb-8">
            <PosteriorProbabilitySurface />
          </div>
        </section>

        <section id="covariance-types" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            21.2 四种协方差矩阵类型
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-cyan-800 mb-3">🔍 协方差矩阵决定高斯形状</h3>
            <p className="text-slate-700 mb-4">
              多元高斯分布f(x|Cₖ) = N(μₖ, Σₖ)由协方差矩阵Σₖ决定。
              sklearn.mixture支持四种协方差类型，具有不同的假设和决策边界。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">tied（绑定）：</strong>所有分量共享一个Σ<br/>
                <span className="text-sm text-slate-600">→ 线性决策边界</span>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">spherical（球形）：</strong>Σₖ = σₖ²I（圆形）<br/>
                <span className="text-sm text-slate-600">→ 圆弧边界</span>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-amber-700">diag（对角）：</strong>Σₖ对角矩阵（轴对齐）<br/>
                <span className="text-sm text-slate-600">→ 轴对齐二次曲线边界</span>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">full（完全）：</strong>Σₖ无限制<br/>
                <span className="text-sm text-slate-600">→ 任意二次曲线边界</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <CovarianceTypeComparison />
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <h4 className="text-lg font-semibold text-green-800 mb-3">💡 K-Means是GMM的特例</h4>
            <p className="text-sm text-slate-700">
              K-Means可以看作GMM的特例，所有簇共享相同的对角协方差矩阵且对角元素相等：Σₖ = σ²I（对所有k）。
              这意味着所有簇都是具有相同半径的球形。GMM通过允许不同的协方差矩阵来推广这一点，使得簇可以具有不同的大小、形状和方向。
            </p>
          </div>
        </section>

        <section id="model-selection" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            21.3 选择分量数量
          </h2>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-emerald-800 mb-3">📊 AIC和BIC准则</h3>
            <p className="text-slate-700 mb-4">
              与K-Means类似，GMM需要指定分量数量K。
              使用信息准则AIC和BIC来选择最优的K和协方差类型。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">AIC（赤池信息准则）：</strong><br/>
                <code className="text-sm">AIC = -2ln(L) + 2K</code><br/>
                <span className="text-sm text-slate-600">惩罚较小，倾向复杂模型</span>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">BIC（贝叶斯信息准则）：</strong><br/>
                <code className="text-sm">BIC = -2ln(L) + K·ln(n)</code><br/>
                <span className="text-sm text-slate-600">惩罚较大，倾向简单模型</span>
              </div>
            </div>
            <p className="text-sm text-slate-600 mt-3">
              L = 似然函数，K = 参数数量，n = 样本量。
              两者都遵循越小越好的原则。BIC惩罚随样本量增长，对过拟合更保守。
            </p>
          </div>

          <div className="mb-8">
            <AICBICSelection />
          </div>
        </section>

        <section id="soft-clustering" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            21.4 硬聚类 vs 软聚类
          </h2>

          <div className="bg-gradient-to-r from-violet-50 to-fuchsia-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-violet-800 mb-3">🎭 分类中的不确定性</h3>
            <p className="text-slate-700 mb-4">
              后验概率p(Cₖ|x)等同于隶属度分数。
              硬聚类分配明确标签；软聚类为不确定样本设置缓冲区。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">硬聚类：</strong><br/>
                <code className="text-sm">ŷ = argmax p(Cₖ|x)</code><br/>
                <span className="text-sm text-slate-600">在p = 0.5处有明确边界</span>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-violet-700">软聚类：</strong><br/>
                <code className="text-sm">if p(Cₖ|x) &gt; 阈值</code><br/>
                <span className="text-sm text-slate-600">不确定带 [0.3, 0.7]</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <SoftHardClustering />
          </div>

          <div className="bg-amber-50 p-6 rounded-lg">
            <h4 className="text-lg font-semibold text-amber-800 mb-3">⚡ 软聚类的应用</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>异常检测：</strong>不确定带中的样本可能是离群值</div>
              <div>• <strong>主动学习：</strong>为不确定样本请求标签</div>
              <div>• <strong>医疗诊断：</strong>标记模糊病例供专家审查</div>
              <div>• <strong>金融风控：</strong>对边界交易进行更严格的审查</div>
              <p className="mt-3 text-slate-600">
                软聚类保留了分类不确定性信息，
                避免强制分类错误。在对错误敏感的领域尤为重要。
              </p>
            </div>
          </div>
        </section>

        <section id="summary" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            本章总结
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-purple-900 mb-6">核心要点</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-purple-800 mb-3">🎯 核心概念</h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li>• <strong>GMM：</strong>高斯分布的混合</li>
                  <li>• <strong>分量：</strong>每个高斯描述一个簇</li>
                  <li>• <strong>参数θ：</strong>&#123;αₖ, μₖ, Σₖ&#125;，k=1...K</li>
                  <li>• <strong>贝叶斯视角：</strong>先验 × 似然 = 联合概率</li>
                  <li>• <strong>后验：</strong>p(Cₖ|x)用于分类</li>
                  <li>• <strong>EM算法：</strong>迭代参数优化</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-purple-800 mb-3">📐 关键公式</h4>
                <div className="space-y-3 text-sm">
                  <div className="bg-purple-50 p-3 rounded">
                    <strong>混合模型：</strong><br/>
                    <code>fₓ(x|θ) = Σₖ αₖ · N(x|μₖ, Σₖ)</code>
                  </div>
                  <div className="bg-purple-50 p-3 rounded">
                    <strong>后验概率：</strong><br/>
                    <code>p(Cₖ|x) = αₖ·f(x|Cₖ) / Σⱼ αⱼ·f(x|Cⱼ)</code>
                  </div>
                  <div className="bg-purple-50 p-3 rounded">
                    <strong>AIC：</strong> <code>-2ln(L) + 2K</code><br/>
                    <strong>BIC：</strong> <code>-2ln(L) + K·ln(n)</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h4 className="text-lg font-semibold text-purple-800 mb-3">🔗 与下一章的联系</h4>
              <p className="text-slate-700 text-sm">
                本章介绍了GMM，但没有详细说明参数θ如何迭代优化。
                <strong className="text-purple-700">第22章</strong>将重点讲解<strong>EM（期望最大化）算法</strong>，
                解释E步骤（计算后验）和M步骤（更新参数）。
                EM是一个通用的优化框架，不仅适用于GMM，还适用于隐马尔可夫模型和缺失数据问题。
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">🎨</div>
                <div className="font-semibold text-blue-900">5个交互组件</div>
                <div className="text-xs text-blue-700">混合、协方差、后验、AIC/BIC、软聚类</div>
              </div>
              <div className="bg-green-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">📊</div>
                <div className="font-semibold text-green-900">4种协方差类型</div>
                <div className="text-xs text-green-700">绑定、球形、对角、完全</div>
              </div>
              <div className="bg-purple-100 p-4 rounded text-center">
                <div className="text-2xl mb-2">🔍</div>
                <div className="font-semibold text-purple-900">2个选择准则</div>
                <div className="text-xs text-purple-700">AIC和BIC用于模型选择</div>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link href="/book7/ch20" className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all">
            ← Ch20 K-Means
          </Link>
          <Link href="/book7/ch22" className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-semibold transition-all">
            Ch22 EM算法 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
