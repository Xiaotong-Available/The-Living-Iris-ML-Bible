'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const RegularizationOverview = dynamic(() => import('@/components/book7/RegularizationOverview'), { ssr: false });
const RidgeRegressionExplorer = dynamic(() => import('@/components/book7/RidgeRegressionExplorer'), { ssr: false });
const RidgeConstraintView = dynamic(() => import('@/components/book7/RidgeConstraintView'), { ssr: false });
const LassoRegressionExplorer = dynamic(() => import('@/components/book7/LassoRegressionExplorer'), { ssr: false });
const LassoGeometryExplorer = dynamic(() => import('@/components/book7/LassoGeometryExplorer'), { ssr: false });
const ElasticNetExplorer = dynamic(() => import('@/components/book7/ElasticNetExplorer'), { ssr: false });

export default function Chapter05() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 05: 正则化</h1>
          <p className="text-xl text-blue-100">Regularization</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch04" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="/book7/ch06" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="prose prose-slate prose-lg max-w-none">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
            <p className="text-blue-900 font-semibold mb-2">📖 本章概要</p>
            <p className="text-blue-800 text-base leading-relaxed">
              正则化通过在目标函数中引入<strong>正则项（惩罚项）</strong>来抑制过度拟合。
              本章介绍三种正则化方法：<strong>岭回归（L2）</strong>、<strong>套索回归（L1）</strong>和<strong>弹性网络（L1+L2）</strong>，
              从几何视角深入理解它们如何实现参数收缩和特征选择。
            </p>
          </div>

          {/* 5.1 正则化概述 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                5.1
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">正则化：抑制过度拟合</h2>
                <p className="text-slate-500">Regularization: Preventing Overfitting</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                正则化通过在损失函数中添加<strong>惩罚项</strong>来约束模型复杂度。
                正则项让参数变小甚至为0，这种现象称为<strong>特征缩减（shrinkage）</strong>。
              </p>
            </div>

            <RegularizationOverview />

            <div className="mt-6 grid md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
                <h5 className="font-semibold text-green-900 mb-2">⭕ L2正则（岭回归）</h5>
                <div className="text-sm text-green-800">
                  目标函数 + α||b||²₂<br/>
                  正圆约束，参数收缩
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
                <h5 className="font-semibold text-purple-900 mb-2">◇ L1正则（套索回归）</h5>
                <div className="text-sm text-purple-800">
                  目标函数 + α||b||₁<br/>
                  菱形约束，产生稀疏解
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-4 border-2 border-orange-300">
                <h5 className="font-semibold text-orange-900 mb-2">🔶 弹性网络</h5>
                <div className="text-sm text-orange-800">
                  目标函数 + α[ρ||b||₁ + (1-ρ)||b||²₂]<br/>
                  结合L1+L2优点
                </div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 5.2 岭回归 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
                5.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">岭回归（Ridge Regression）</h2>
                <p className="text-slate-500">L2正则化的几何解释与系数路径</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                岭回归在OLS目标函数中引入<strong>L2正则项</strong>（参数平方和），
                目标函数为：min ||y - Xb||² + α||b||²₂。
                L2正则项对应<strong>正圆约束</strong>，使参数向原点收缩，改善模型稳定性。
              </p>
            </div>

            <RidgeRegressionExplorer />

            <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-l-4 border-green-500">
              <p className="text-green-900 font-semibold mb-2">💡 5.2节小结</p>
              <div className="text-sm text-green-800 space-y-1">
                <div>• <strong>等高线分解：</strong>OLS椭圆 + L2圆 = 岭回归等高线</div>
                <div>• <strong>系数路径：</strong>α增大时，所有系数向0收缩（但不为0）</div>
                <div>• <strong>误差对比：</strong>岭系数与OLS系数的差距随α增大</div>
                <div>• <strong>多项式惩罚：</strong>α控制拟合曲线的平滑度</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 5.3 几何角度看岭回归 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
                5.3
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">几何角度看岭回归</h2>
                <p className="text-slate-500">约束优化视角 + αI山岭矩阵</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                从另一个角度看待岭回归，岭回归可以看做是<strong>OLS线性回归问题，加一个约束条件</strong>：
              </p>
              <div className="bg-slate-100 rounded-lg p-4 my-4">
                <div className="font-mono text-sm">
                  argmin ||y - Xb||²
                  <br />
                  subject to: ||b||² - c ≤ 0
                </div>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed">
                约束条件中<strong>c是一个阈值</strong>，就是把回归参数限制在一定范围之内。
                当D=2时，上式为一个正圆面，圆心位于原点，半径为√c。
                <strong>OLS对应的是旋转椭圆等高线和(9)正圆相切就是约束条件下优化解</strong>，也就是岭回归系数。
              </p>
            </div>

            <RidgeConstraintView />

            <div className="mt-6 bg-gradient-to-r from-blue-50 to-sky-50 rounded-lg p-4 border-l-4 border-blue-500">
              <p className="text-blue-900 font-semibold mb-2">💡 5.3节小结</p>
              <div className="text-sm text-blue-800 space-y-1">
                <div>• <strong>约束形式：</strong>岭回归 = OLS + L2球约束（||b||² ≤ c）</div>
                <div>• <strong>解的位置：</strong>约束圆与OLS等高线椭圆的相切点</div>
                <div>• <strong>c与α等价：</strong>约束半径√c ↔ 惩罚系数α</div>
                <div>• <strong>αI矩阵：</strong>对角线上形成"山岭"，改善X<sup>T</sup>X条件数</div>
                <div>• <strong>解析解：</strong>b = (X<sup>T</sup>X + αI)<sup>-1</sup>X<sup>T</sup>y</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 5.4 套索回归 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                5.4
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">套索回归（LASSO Regression）</h2>
                <p className="text-slate-500">目标函数分解与系数路径</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                套索回归（Least Absolute Shrinkage and Selection Operator）引入<strong>L1正则项</strong>（参数绝对值和），
                目标函数为：min (1/2n)||y - Xb||² + α||b||₁。
                L1正则项对应<strong>菱形约束</strong>，能够产生<strong>稀疏解</strong>，实现自动特征选择。
              </p>
            </div>

            <LassoRegressionExplorer />

            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
              <p className="text-purple-900 font-semibold mb-2">💡 5.4节小结</p>
              <div className="text-sm text-purple-800 space-y-1">
                <div>• <strong>等高线分解：</strong>OLS椭圆 + L1菱形 = 套索回归等高线</div>
                <div>• <strong>系数路径：</strong>α增大时，系数快速归零（产生稀疏解）</div>
                <div>• <strong>误差对比：</strong>套索系数与OLS系数的差距（S型曲线）</div>
                <div>• <strong>稀疏性：</strong>α足够大时，部分系数直接=0 → 自动特征选择</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 5.5 几何角度看套索回归 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                5.5
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">几何角度看套索回归</h2>
                <p className="text-slate-500">三维空间与 Lp 范数形状</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                类似地，本节从几何角度看套索回归。套索回归，可以看做是<strong>OLS线性回归问题，加一个约束条件</strong>：
              </p>
              <div className="bg-slate-100 rounded-lg p-4 my-4">
                <div className="font-mono text-sm">
                  argmin ||y - Xb||²
                  <br />
                  subject to: ||b||₁ - c ≤ 0
                </div>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed">
                约束条件中<strong>c是一个阈值</strong>，就是把回归参数限制在一定范围之内。
                不考虑常数系数，D=2时：|b₁| + |b₂| ≤ c
                <br />
                上式为一个<strong>旋转正方形</strong>，中心位于原点，半径为√c。
                OLS对应的是旋转椭圆等高线和正方形相切就是约束条件下优化解，也就是套索回归系数。
              </p>
            </div>

            <LassoGeometryExplorer />

            <div className="mt-6 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-4 border-l-4 border-teal-500">
              <p className="text-teal-900 font-semibold mb-2">💡 5.5节小结</p>
              <div className="text-sm text-teal-800 space-y-1">
                <div>• <strong>L1约束形状：</strong>旋转正方形/菱形（二维）、菱形金字塔（三维）</div>
                <div>• <strong>尖点位置：</strong>坐标轴、坐标平面交点 → OLS等高线易在尖点相切</div>
                <div>• <strong>Lp范数形状：</strong>p&lt;1（非凸）、p=1（L1套索）、p=2（L2岭）、p→∞（正方形）</div>
                <div>• <strong>为何L1稀疏：</strong>L2正圆根本没有尖角，任意系数为0的机会几乎为0</div>
                <div>• <strong>3D对比：</strong>L1金字塔（大量尖点）vs L2球体（光滑曲面）</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 5.6 弹性网络回归 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
                5.6
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">弹性网络回归（Elastic Net）</h2>
                <p className="text-slate-500">L1 + L2混合正则化</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                弹性网络回归<strong>同时引入L1和L2正则项</strong>，
                目标函数为：min (1/2n)||y - Xb||² + α[ρ||b||₁ + (1-ρ)||b||²₂/2]。
                参数<strong>ρ</strong>用来调节L1和L2的比例，结合了岭回归的稳定性和套索回归的稀疏性。
              </p>
            </div>

            <ElasticNetExplorer />

            <div className="mt-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4 border-l-4 border-orange-500">
              <p className="text-orange-900 font-semibold mb-2">💡 5.6节小结</p>
              <div className="text-sm text-orange-800 space-y-1">
                <div>• <strong>等高线分解：</strong>OLS椭圆 + L2圆×(1-ρ) + L1菱形×ρ = 弹性网络等高线</div>
                <div>• <strong>参数ρ控制形状：</strong>ρ=0纯L2圆，ρ=1纯L1菱形，0&lt;ρ&lt;1圆角菱形</div>
                <div>• <strong>2D→3D演化：</strong>从球体→圆角金字塔→尖锐金字塔（随ρ增大）</div>
                <div>• <strong>系数路径对比：</strong>弹性网络比套索收缩更平滑（L2缓冲作用）</div>
                <div>• <strong>误差趋势：</strong>弹性网络误差增长比套索更平缓，更稳健</div>
                <div>• <strong>优势结合：</strong>L2稳定性 + L1稀疏性，处理强相关特征，不过早淘汰特征</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 章节总结 */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border-2 border-indigo-200 mb-12">
            <h3 className="text-xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              <span>正则化回归方法总结</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4 border border-indigo-200">
                  <div className="font-semibold text-green-900 mb-2">⭕ 岭回归（Ridge）</div>
                  <div className="text-sm text-slate-700">
                    <strong>正则项：</strong>α||b||²₂（L2范数）<br/>
                    <strong>约束形状：</strong>正圆/正球<br/>
                    <strong>系数行为：</strong>收缩但不为0<br/>
                    <strong>特点：</strong>改善多重共线性，提高稳定性<br/>
                    <strong>应用：</strong>特征相关性强、需要保留所有特征
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 border border-indigo-200">
                  <div className="font-semibold text-purple-900 mb-2">◇ 套索回归（LASSO）</div>
                  <div className="text-sm text-slate-700">
                    <strong>正则项：</strong>α||b||₁（L1范数）<br/>
                    <strong>约束形状：</strong>菱形/菱形多面体<br/>
                    <strong>系数行为：</strong>部分系数=0（稀疏）<br/>
                    <strong>特点：</strong>自动特征选择<br/>
                    <strong>应用：</strong>高维数据、需要特征筛选
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4 border border-indigo-200">
                  <div className="font-semibold text-orange-900 mb-2">🔶 弹性网络（Elastic Net）</div>
                  <div className="text-sm text-slate-700">
                    <strong>正则项：</strong>α[ρ||b||₁ + (1-ρ)||b||²₂]<br/>
                    <strong>约束形状：</strong>圆角菱形<br/>
                    <strong>系数行为：</strong>稀疏+稳定<br/>
                    <strong>特点：</strong>结合L1+L2优点<br/>
                    <strong>应用：</strong>特征强相关+需要稀疏性
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 border border-indigo-200">
                  <div className="font-semibold text-slate-900 mb-2">🎯 选择指南</div>
                  <div className="text-sm text-slate-700">
                    • 特征数 &lt; 样本数 → 岭回归<br/>
                    • 需要特征选择 → 套索回归<br/>
                    • 特征强相关 → 弹性网络<br/>
                    • 解释性要求高 → 套索/弹性网络<br/>
                    • 稳定性优先 → 岭/弹性网络
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch04" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch06" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
