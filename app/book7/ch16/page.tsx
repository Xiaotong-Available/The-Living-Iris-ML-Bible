'use client';
import Link from 'next/link';
import PCARoutesComparison from '@/components/book7/PCARoutesComparison';
import PCAMethodExplorer from '@/components/book7/PCAMethodExplorer';

export default function Chapter16() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 16: 主成分分析进阶</h1>
          <p className="text-xl text-purple-100">Dive into Principal Component Analysis • 区分联系六条基本PCA技术路线</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch15" className="text-purple-600 hover:text-purple-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch15 SVD四种形式</span>
          </Link>
          <Link href="/book7/ch17" className="text-purple-600 hover:text-purple-800 flex items-center gap-2">
            <span>Ch17 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="prose prose-slate prose-lg max-w-none">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 mb-8 rounded-r-lg">
            <p className="text-purple-900 font-semibold mb-2">📖 本章学习目标</p>
            <ul className="text-purple-800 text-base space-y-2 mb-0">
              <li>理解六条PCA技术路线的联系与区别</li>
              <li>掌握SVD与EVD的等价性关系</li>
              <li>对比协方差、格拉姆、相关性矩阵三种方法</li>
              <li>可视化特征值分解、投影、双标图、椭圆演化</li>
            </ul>
          </div>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-3 border-b-4 border-purple-400">
              16.1 六条PCA技术路线对比
            </h2>
            <p className="text-slate-700 mb-6">
              主成分分析有六条技术路线，它们看似不同，实际上可以归纳为<strong className="text-purple-700">三大类</strong>：
              基于原始数据（X、G）、基于中心化数据（X<sub>c</sub>、Σ）、基于标准化数据（Z<sub>X</sub>、P）。
              每一类又分为对数据矩阵进行SVD分解，或对对应的对称矩阵（格拉姆/协方差/相关性）进行EVD分解。
            </p>

            <div className="bg-purple-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-purple-900 mb-3">核心洞察</h3>
              <div className="space-y-2 text-slate-700">
                <p>• <strong className="text-purple-700">六条路线，三大类：</strong>X/G（原始）、X<sub>c</sub>/Σ（中心化）、Z<sub>X</sub>/P（标准化）</p>
                <p>• <strong className="text-purple-700">SVD ↔ EVD等价：</strong>对数据矩阵SVD = 对对称矩阵EVD，右奇异向量 = 特征向量</p>
                <p>• <strong className="text-purple-700">关键关系：</strong>λ<sub>j</sub> = s<sub>j</sub>² / (n-1)，特征值 = 奇异值平方除以样本数减1</p>
              </div>
            </div>

            <PCARoutesComparison />

            <div className="mt-6 bg-slate-50 rounded-lg p-5 border-l-4 border-slate-400">
              <p className="text-sm text-slate-700">
                <strong>💡 为什么需要不同路线？</strong>
                协方差矩阵适合量纲一致的数据；格拉姆矩阵保留原点信息；相关性矩阵消除量纲和方差影响，适合多源异构数据。
              </p>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-3 border-b-4 border-red-400">
              16.2 协方差矩阵：基于中心化数据
            </h2>
            <p className="text-slate-700 mb-6">
              将数据中心化后（X<sub>c</sub> = X - E(X)），对协方差矩阵Σ进行特征值分解。
              这是<strong className="text-red-600">最常用</strong>的PCA方法，适合量纲一致的数据。
              协方差矩阵的对角线元素为方差，非对角线元素为协方差。
            </p>

            <div className="bg-red-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-red-900 mb-3">方法特点</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong className="text-red-700">输入：</strong>
                  <ul className="mt-2 space-y-1 text-slate-700">
                    <li>• X<sub>c</sub> = X - E(X)（中心化数据）</li>
                    <li>• Σ = X<sub>c</sub><sup>T</sup>X<sub>c</sub> / (n-1)</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-red-700">输出：</strong>
                  <ul className="mt-2 space-y-1 text-slate-700">
                    <li>• Λ<sub>c</sub>：特征值（主成分方差）</li>
                    <li>• V<sub>c</sub>：特征向量（主成分方向）</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-3 border-b-4 border-green-400">
              16.3 格拉姆矩阵：基于原始数据
            </h2>
            <p className="text-slate-700 mb-6">
              直接对原始数据X的格拉姆矩阵G = X<sup>T</sup>X / (n-1)进行特征值分解。
              <strong className="text-green-600">未去均值</strong>，因此椭圆形状细长且朝向原点。
              主对角线元素代表列向量模的平方，反映特征相对于原点的分散程度。
            </p>

            <div className="bg-green-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-green-900 mb-3">与协方差矩阵的区别</h3>
              <div className="space-y-2 text-slate-700 text-sm">
                <p>• <strong className="text-green-700">协方差Σ：</strong>去均值后的"分散度"，椭圆中心在原点</p>
                <p>• <strong className="text-green-700">格拉姆G：</strong>未去均值的"分散度"，椭圆偏向数据质心</p>
                <p>• <strong className="text-green-700">应用场景：</strong>图像处理、信号分析等需保留原点信息的场景</p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-3 border-b-4 border-purple-400">
              16.4 相关性系数矩阵：基于标准化数据
            </h2>
            <p className="text-slate-700 mb-6">
              将数据标准化为Z分数（Z<sub>X</sub> = (X - E(X)) / σ）后，对相关性系数矩阵P进行特征值分解。
              <strong className="text-purple-600">消除量纲和方差影响</strong>，所有特征贡献率相同（各25%），
              适合多源异构数据（如：身高cm、体重kg、温度℃、价格￥等混合特征）。
            </p>

            <div className="bg-purple-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-purple-900 mb-3">为什么选择相关性矩阵？</h3>
              <div className="space-y-2 text-slate-700 text-sm">
                <p>• <strong className="text-purple-700">问题：</strong>协方差矩阵受方差大小影响，方差大的特征主导PCA结果</p>
                <p>• <strong className="text-purple-700">解决：</strong>标准化后每个特征方差=1，主对角线全为1，消除偏见</p>
                <p>• <strong className="text-purple-700">代价：</strong>第一主成分贡献率下降（从92.5%降至73.0%），需要更多主成分</p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-3 border-b-4 border-pink-400">
              三种方法完整对比与可视化
            </h2>
            <p className="text-slate-700 mb-6">
              下面的交互组件展示协方差、格拉姆、相关性三种方法的<strong>完整分析流程</strong>：
              特征值分解、热图对比、方差分布、陡坡图、特征向量矩阵、投影过程、双标图、椭圆演化。
              切换不同方法和子视图，观察它们的异同。
            </p>

            <PCAMethodExplorer />

            <div className="mt-8 grid md:grid-cols-3 gap-4">
              <div className="bg-red-50 rounded-lg p-4 border-2 border-red-200">
                <div className="font-semibold text-red-700 mb-2">协方差矩阵Σ</div>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>✅ 最常用方法</div>
                  <div>✅ 量纲一致时首选</div>
                  <div>⚠️ 受方差大小影响</div>
                  <div>📊 PC1贡献：92.5%</div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                <div className="font-semibold text-green-700 mb-2">格拉姆矩阵G</div>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>✅ 保留原点信息</div>
                  <div>✅ 图像/信号处理</div>
                  <div>⚠️ 椭圆偏向质心</div>
                  <div>📊 PC1贡献：96.3%</div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                <div className="font-semibold text-purple-700 mb-2">相关性矩阵P</div>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>✅ 多源异构数据</div>
                  <div>✅ 消除量纲影响</div>
                  <div>⚠️ 需要更多主成分</div>
                  <div>📊 PC1贡献：73.0%</div>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-16 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
            <p className="text-purple-900 font-semibold mb-3">🎓 本章核心要点</p>
            <ul className="text-purple-800 text-sm space-y-2 mb-0">
              <li><strong>六条路线本质：</strong>三大类两种分解（SVD/EVD），结果完全等价</li>
              <li><strong>矩阵关系：</strong>X → X<sub>c</sub> → Z<sub>X</sub>，G → Σ → P</li>
              <li><strong>等价关系：</strong>λ<sub>j</sub> = s<sub>j</sub>² / (n-1)，特征值 ↔ 奇异值</li>
              <li><strong>方法选择：</strong>量纲一致用Σ，保留原点用G，多源数据用P</li>
              <li><strong>可视化工具：</strong>热图、陡坡图、双标图、椭圆演化揭示PCA过程</li>
            </ul>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch15" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700 transition-colors">
            ← Ch15 SVD四种形式
          </Link>
          <Link href="/book7/ch17" className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-semibold transition-colors">
            Ch17 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
