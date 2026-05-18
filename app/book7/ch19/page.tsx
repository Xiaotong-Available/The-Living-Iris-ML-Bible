'use client';
import Link from 'next/link';
import CCAIntroduction from '../../components/book7/CCAIntroduction';
import CovarianceMatrixAnimation from '../../components/book7/CovarianceMatrixAnimation';
import MatrixComputationAnimation from '../../components/book7/MatrixComputationAnimation';
import EigenDecompositionCCA from '../../components/book7/EigenDecompositionCCA';
import IrisCCAExplorer from '../../components/book7/IrisCCAExplorer';

export default function Chapter19() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book7" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">Chapter 19: 典型相关分析</h1>
          <p className="text-2xl text-purple-100 mb-4">Canonical Correlation Analysis</p>
          <p className="text-lg text-purple-200">
            找到两组数据的整体相关性的最大线性组合
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch18" className="text-purple-600 hover:text-purple-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch18 核主成分分析</span>
          </Link>
          <Link href="/book7/ch20" className="text-purple-600 hover:text-purple-800 flex items-center gap-2">
            <span>Ch20 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="prose prose-slate prose-lg max-w-none">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 mb-8 rounded-r-lg">
            <p className="text-purple-900 font-semibold mb-3 text-xl">📖 本章概要</p>
            <p className="text-purple-800 text-base leading-relaxed mb-3">
              <strong>典型相关分析(Canonical Correlation Analysis, CCA)</strong>用于探究两组变量之间的关系。
              核心思想是将两组变量分别投影到新空间，使得投影后的两组变量尽可能相关。
            </p>
            <div className="grid md:grid-cols-3 gap-3 text-sm text-purple-800">
              <div className="bg-white p-3 rounded-lg">
                <strong className="text-purple-900">19.1 CCA原理</strong><br/>
                线性组合、优化问题、随机变量
              </div>
              <div className="bg-white p-3 rounded-lg">
                <strong className="text-purple-900">19.2 协方差矩阵</strong><br/>
                矩阵分块、P和Q计算
              </div>
              <div className="bg-white p-3 rounded-lg">
                <strong className="text-purple-900">19.3 鸢尾花实例</strong><br/>
                花萼与花瓣的整体相关性
              </div>
            </div>
          </div>

          <section id="cca-principle" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
              19.1 典型相关分析原理
            </h2>
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-indigo-800 mb-3">🎯 核心思想</h3>
              <p className="text-slate-700 mb-3">
                给定两组变量X (n×p) 和Y (n×q)，CCA找到线性组合s₁=Xu₁和t₁=Yv₁，
                使得corr(s₁, t₁)最大。这揭示了X和Y的"整体"关系，而非单个特征的关系。
              </p>
              <p className="text-slate-700">
                <strong>优化目标：</strong>argmax corr(s₁, t₁) = argmax (uᵀ₁ΣXYv₁) / √(uᵀ₁ΣXXu₁)·√(vᵀ₁ΣYYv₁)
              </p>
            </div>

            <CCAIntroduction />

            <div className="mt-6 bg-indigo-50 p-6 rounded-lg">
              <h4 className="text-lg font-semibold text-indigo-800 mb-3">CCA vs PCA</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-4 rounded-lg border border-indigo-200">
                  <strong className="text-indigo-700">PCA (主成分分析)</strong><br/>
                  • 单组变量X<br/>
                  • 最大化方差var(s₁)<br/>
                  • 特征向量来自XᵀX<br/>
                  • 降维目的
                </div>
                <div className="bg-white p-4 rounded-lg border border-purple-200">
                  <strong className="text-purple-700">CCA (典型相关分析)</strong><br/>
                  • 两组变量X和Y<br/>
                  • 最大化相关性corr(s₁, t₁)<br/>
                  • 特征向量来自P和Q<br/>
                  • 关系挖掘
                </div>
              </div>
            </div>
          </section>

          <section id="covariance-matrix" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
              19.2 从协方差矩阵考虑
            </h2>
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-emerald-800 mb-3">📐 矩阵分块与计算</h3>
              <p className="text-slate-700 mb-3">
                [X, Y]的协方差矩阵可分为四个子块：ΣXX (X的协方差)、ΣYY (Y的协方差)、
                ΣXY和ΣYX (互协方差)。通过这些子块构造P和Q矩阵，特征值分解即可得到u和v。
              </p>
            </div>

            <CovarianceMatrixAnimation />

            <h3 className="text-2xl font-semibold text-slate-800 mb-4 mt-12">P和Q矩阵计算</h3>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500 mb-6">
              <p className="text-sm text-blue-900">
                <strong>💡 关键公式：</strong><br/>
                P = Σ⁻¹ₓₓ ΣXY Σ⁻¹YY ΣYX (p×p)<br/>
                Q = Σ⁻¹YY ΣYX Σ⁻¹ₓₓ ΣXY (q×q)<br/>
                P和Q有相同的非零特征值！
              </p>
            </div>

            <MatrixComputationAnimation />

            <h3 className="text-2xl font-semibold text-slate-800 mb-4 mt-12">特征值分解求解</h3>
            <div className="bg-violet-50 p-4 rounded-lg border-l-4 border-violet-500 mb-6">
              <p className="text-sm text-violet-900">
                <strong>💡 求解步骤：</strong><br/>
                1. 对P进行特征值分解：P = UΛU⁻¹，得到u₁, u₂, ...<br/>
                2. 对Q进行特征值分解：Q = VΛV⁻¹，得到v₁, v₂, ...<br/>
                3. 典型相关系数：ρᵢ = √λᵢ<br/>
                4. 典型变量：sᵢ = Xuᵢ, tᵢ = Yvᵢ
              </p>
            </div>

            <EigenDecompositionCCA />

            <div className="mt-6 bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
              <h4 className="text-lg font-semibold text-green-800 mb-3">数学推导总结</h4>
              <ol className="list-decimal list-inside space-y-2 text-slate-700 text-sm">
                <li>构造协方差矩阵[X, Y]的四个分块：ΣXX, ΣYY, ΣXY, ΣYX</li>
                <li>计算P = Σ⁻¹ₓₓΣXYΣ⁻¹YYΣYX和Q = Σ⁻¹YYΣYXΣ⁻¹ₓₓΣXY</li>
                <li>对P和Q分别进行特征值分解，得到U和V</li>
                <li>特征值λ的平方根即为典型相关系数ρ</li>
                <li>特征向量U的列给出X的投影方向u，V的列给出Y的投影方向v</li>
              </ol>
            </div>
          </section>

          <section id="iris-example" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
              19.3 以鸢尾花数据为例
            </h2>
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-pink-800 mb-3">🌸 花萼与花瓣的整体关系</h3>
              <p className="text-slate-700 mb-3">
                将鸢尾花4个特征分为两组：X=花萼(长度、宽度)，Y=花瓣(长度、宽度)。
                CCA找到X的最佳组合s₁和Y的最佳组合t₁，使得corr(s₁, t₁)=0.94，
                远超任何单一特征对的相关性(最大0.87)。
              </p>
            </div>

            <IrisCCAExplorer />

            <div className="mt-6 bg-rose-50 p-6 rounded-lg border-l-4 border-rose-500">
              <h4 className="text-lg font-semibold text-rose-800 mb-3">CCA结果解读</h4>
              <ul className="list-disc list-inside space-y-2 text-slate-700 text-sm">
                <li><strong>第一对典型变量：</strong>s₁和t₁的相关系数为0.94，揭示花萼和花瓣的强整体关系</li>
                <li><strong>第二对典型变量：</strong>s₂和t₂的相关系数仅为0.12，几乎不相关</li>
                <li><strong>投影向量u₁：</strong>[0.92, -0.39]ᵀ，花萼长度贡献最大</li>
                <li><strong>投影向量v₁：</strong>[0.94, -0.33]ᵀ，花瓣长度贡献最大</li>
                <li><strong>生物学意义：</strong>花萼和花瓣的整体大小高度相关，这对品种识别很重要</li>
              </ul>
            </div>
          </section>

          <section id="implementation" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
              实践与应用
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                <h4 className="text-lg font-semibold text-purple-700 mb-4">📦 Scikit-learn实现</h4>
                <div className="bg-slate-50 p-4 rounded-lg font-mono text-xs mb-4">
                  <div className="text-green-600"># 导入库</div>
                  <div className="text-slate-700">from sklearn.cross_decomposition import CCA</div>
                  <div className="mt-2 text-green-600"># 创建CCA对象</div>
                  <div className="text-slate-700">cca = CCA(n_components=2)</div>
                  <div className="mt-2 text-green-600"># 拟合转换</div>
                  <div className="text-slate-700">cca.fit(X, Y)</div>
                  <div className="text-slate-700">S, T = cca.transform(X, Y)</div>
                </div>
                <p className="text-sm text-slate-700">
                  <strong>参数说明：</strong><br/>
                  • n_components: 典型变量对数<br/>
                  • 数据会自动标准化<br/>
                  • 返回S和T为典型变量
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                <h4 className="text-lg font-semibold text-purple-700 mb-4">🎯 应用场景</h4>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">✓</span>
                    <div>
                      <strong>多模态数据分析：</strong><br/>
                      图像与文本、音频与视频的关系
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">✓</span>
                    <div>
                      <strong>生物医学：</strong><br/>
                      基因表达与临床指标的相关性
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">✓</span>
                    <div>
                      <strong>经济学：</strong><br/>
                      宏观经济指标与微观企业数据
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">✓</span>
                    <div>
                      <strong>神经科学：</strong><br/>
                      脑电信号与行为数据的关联
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-8 border-2 border-purple-300">
              <h3 className="text-2xl font-bold text-purple-900 mb-4">📚 本章总结</h3>
              <div className="grid md:grid-cols-2 gap-6 text-slate-800">
                <div>
                  <h4 className="font-semibold text-purple-800 mb-3">核心概念</h4>
                  <ul className="space-y-2 text-sm">
                    <li>✓ CCA寻找两组变量的最大相关线性组合</li>
                    <li>✓ 典型变量：s=Xu, t=Yv</li>
                    <li>✓ 典型相关系数：ρ = √λ</li>
                    <li>✓ P和Q矩阵有相同的非零特征值</li>
                    <li>✓ 最多找到min(p, q)对典型变量</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-purple-800 mb-3">关键公式</h4>
                  <div className="space-y-2 text-sm font-mono bg-white p-4 rounded-lg">
                    <div>s₁ = Xu₁, t₁ = Yv₁</div>
                    <div>P = Σ⁻¹ₓₓΣXYΣ⁻¹YYΣYX</div>
                    <div>Q = Σ⁻¹YYΣYXΣ⁻¹ₓₓΣXY</div>
                    <div>P = UΛU⁻¹, Q = VΛV⁻¹</div>
                    <div>ρᵢ = √λᵢ</div>
                  </div>
                </div>
              </div>
              <div className="mt-6 bg-white p-4 rounded-lg">
                <p className="text-sm text-slate-700">
                  <strong className="text-purple-800">与其他方法的联系：</strong>
                  CCA是降维算法家族的重要成员。与PCA、PCR、PLS、KPCA一起，
                  构成了从单变量到多变量、从线性到非线性的完整降维体系。
                  掌握这些方法的异同，对机器学习实践至关重要。
                </p>
              </div>
            </div>
          </section>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch18" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700 transition-all">
            ← Ch18 核主成分分析
          </Link>
          <Link href="/book7/ch20" className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-semibold transition-all">
            Ch20 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
