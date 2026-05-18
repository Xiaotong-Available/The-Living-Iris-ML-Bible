'use client';
import Link from 'next/link';
import OLSvsTLSComparison from '@/components/book7/OLSvsTLSComparison';
import UnivariateOrthogonalRegression from '@/components/book7/UnivariateOrthogonalRegression';
import GeometricDerivationDemo from '@/components/book7/GeometricDerivationDemo';
import BivariateOrthogonalRegression from '@/components/book7/BivariateOrthogonalRegression';
import MultivariateOrthogonalRegression from '@/components/book7/MultivariateOrthogonalRegression';
import OrthogonalRegressionGeometry from '@/components/book7/OrthogonalRegressionGeometry';
import PCRExplorer from '@/components/book7/PCRExplorer';
import PLSRegressionDemo from '@/components/book7/PLSRegressionDemo';

export default function Chapter17() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 17: 主成分分析与回归</h1>
          <p className="text-xl text-blue-100">PCA & Regression</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch16" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="/book7/ch18" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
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
              本章介绍基于PCA的回归方法，包括<strong>正交回归（TLS）</strong>、<strong>主成分回归（PCR）</strong>和<strong>偏最小二乘回归（PLSR）</strong>。
              这些方法在处理多重共线性和高维数据时具有独特优势。
            </p>
          </div>

          <section id="ols-vs-tls" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
              17.1 正交回归概念：OLS vs TLS
            </h2>
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-slate-700 mb-3">📐 OLS vs TLS</h3>
              <p className="text-slate-700 mb-3">
                <strong>普通最小二乘法（OLS）</strong>仅考虑因变量y的误差，而<strong>全最小二乘法（TLS）</strong>同时考虑自变量X和因变量y的误差。
                TLS通过最小化观测点到回归线的<strong>正交距离</strong>（垂直距离）来确定回归系数。
              </p>
              <ul className="text-slate-600 space-y-2 text-sm">
                <li>• OLS：最小化y方向残差平方和</li>
                <li>• TLS：最小化正交距离平方和</li>
                <li>• TLS适用于X和y都存在测量误差的情况</li>
                <li>• TLS回归线与PCA第一主成分方向一致</li>
              </ul>
            </div>
            <OLSvsTLSComparison />
          </section>

          <section id="univariate-orthogonal" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
              17.2 一元正交回归：优化推导
            </h2>
            <div className="bg-gradient-to-r from-slate-50 to-green-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-slate-700 mb-3">🔬 公式推导与几何意义</h3>
              <p className="text-slate-700 mb-3">
                一元正交回归通过最小化目标函数<strong>f(b₀,b₁) = ||d||²</strong>求解回归系数。
                对b₀和b₁分别求偏导并令其为0，得到二次方程，最终解与<strong>PCA特征值</strong>密切相关。
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-600">
                <div>
                  <strong className="text-green-700">关键公式：</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 公式(4): f(b₀,b₁) = dᵀd</li>
                    <li>• 公式(5-7): 对b₀偏导求解</li>
                    <li>• 公式(9-14): b₁的二次方程</li>
                    <li>• 公式(15-17): PCA特征值连接</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-green-700">几何意义：</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 正交距离d：点到线的垂直距离</li>
                    <li>• 最小化Σd²：目标函数</li>
                    <li>• b₁两个解：主成分方向</li>
                    <li>• 选择λ₂对应方向作为回归线</li>
                  </ul>
                </div>
              </div>
            </div>
            <UnivariateOrthogonalRegression />
          </section>

          <section id="geometric-derivation" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
              17.3 几何角度看正交回归
            </h2>
            <div className="bg-gradient-to-r from-slate-50 to-cyan-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-slate-700 mb-3">🎯 从几何到代数</h3>
              <p className="text-slate-700 mb-3">
                从几何角度理解TLS：平面方程F(x,y) = b₀ + b₁x - y，
                法向量n = [b₁, -1]ᵀ平行于PCA第二主成分。通过构建<strong>协方差矩阵Σ</strong>，
                利用特征值方程Σn = λ₂n求解回归系数。
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-600">
                <div>
                  <strong className="text-cyan-700">关键步骤：</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 公式(19-20): 平面方程与法向量</li>
                    <li>• 公式(21-22): 数据中心化与协方差矩阵</li>
                    <li>• 公式(23-25): 特征值方程与TLS求解</li>
                    <li>• 公式(26-28): OLS对比与截距</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-cyan-700">几何意义：</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 中心化：平移数据到原点</li>
                    <li>• 协方差矩阵：数据的二阶统计</li>
                    <li>• 特征值λ₂：最小方差方向</li>
                    <li>• TLS vs OLS：考虑X误差的影响</li>
                  </ul>
                </div>
              </div>
            </div>
            <GeometricDerivationDemo />
          </section>

          <section id="bivariate-orthogonal" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-emerald-200">
              17.4 二元正交回归
            </h2>
            <div className="bg-gradient-to-r from-slate-50 to-emerald-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-slate-700 mb-3">🌐 从2D到3D</h3>
              <p className="text-slate-700 mb-3">
                二元正交回归将问题扩展到三维空间。回归平面<strong>y = b₁x₁ + b₂x₂</strong>通过原点（中心化后），
                法向量<strong>n = [b₁, b₂, -1]ᵀ</strong>垂直于该平面，对应3×3协方差矩阵Σ的最小特征向量。
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-600">
                <div>
                  <strong className="text-emerald-700">关键步骤：</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 公式(30): 三变量数据中心化</li>
                    <li>• 公式(31): 构造3×3协方差矩阵Σ</li>
                    <li>• 公式(32-34): 平面方程与法向量</li>
                    <li>• 公式(35): 特征值方程Σn = λ₃n</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-emerald-700">几何意义：</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 回归平面：最佳拟合数据点</li>
                    <li>• 法向量n：垂直于平面</li>
                    <li>• λ₃：最小特征值（残差方差）</li>
                    <li>• 扩展模式：D元→(D+1)维空间</li>
                  </ul>
                </div>
              </div>
            </div>
            <BivariateOrthogonalRegression />
          </section>

          <section id="multivariate-orthogonal" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
              17.5 多元正交回归
            </h2>
            <div className="bg-gradient-to-r from-slate-50 to-indigo-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-slate-700 mb-3">🚀 推广到D维矩阵</h3>
              <p className="text-slate-700 mb-3">
                多元正交回归将思路推广到<strong>D维自变量矩阵X</strong>。通过构造<strong>增广矩阵[X̃, ỹ]</strong>，
                计算(D+1)×(D+1)协方差矩阵Σ，特征值分解后得到D+1个正交向量。
                最小特征值λ_(D+1)对应的特征向量即为法向量n = [b₁, ..., b_D, -1]ᵀ。
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-600">
                <div>
                  <strong className="text-indigo-700">关键公式：</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 公式(48): 中心化X_(∞×D)和y</li>
                    <li>• 公式(50): Σ_(D+1)×(D+1) = [X̃,ỹ]ᵀ[X̃,ỹ]</li>
                    <li>• 公式(51-52): 特征值分解Σ = VΛV⁻¹</li>
                    <li>• 公式(56-57): b_tls = (XᵀX - λ_(D+1)I)⁻¹Xᵀy</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-indigo-700">实际应用：</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 股票回归：用市场指数预测个股收益</li>
                    <li>• λ_(D+1) ≈ 0：X和y完全线性相关</li>
                    <li>• λ_(D+1)较大：X存在测量误差</li>
                    <li>• 对比OLS和TLS系数差异</li>
                  </ul>
                </div>
              </div>
            </div>
            <MultivariateOrthogonalRegression />
          </section>

          <section id="orthogonal-geometry" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
              正交回归通用框架总结
            </h2>
            <div className="bg-gradient-to-r from-slate-50 to-green-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-slate-700 mb-3">🔄 PCA与正交回归的关系</h3>
              <p className="text-slate-700 mb-3">
                正交回归通过PCA分解数据矩阵[X, y]，获得正交化的主成分向量。最后一个主成分（最小特征值对应）垂直于数据分布的主要方向，
                其他D个主成分构成回归超平面。
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-600">
                <div>
                  <strong className="text-slate-700">一元回归：</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 数据点分布在2D平面</li>
                    <li>• v₁：第一主成分（回归线方向）</li>
                    <li>• v₂：第二主成分（垂直方向）</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-slate-700">多元回归：</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• 数据点分布在高维空间</li>
                    <li>• v₁,...,v<sub>D</sub>：构成回归超平面</li>
                    <li>• v<sub>D+1</sub>：垂直于超平面</li>
                  </ul>
                </div>
              </div>
            </div>
            <OrthogonalRegressionGeometry />
          </section>

          <section id="pcr" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
              17.6 主成分回归 PCR
            </h2>
            <div className="bg-gradient-to-r from-slate-50 to-purple-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-slate-700 mb-3">🎯 PCR核心思想</h3>
              <p className="text-slate-700 mb-3">
                主成分回归（PCR）是一种<strong>降维回归方法</strong>。与TLS不同，PCR中<strong>y不参与PCA分解</strong>，
                仅对自变量X进行PCA，获得D个正交主成分，然后选择前P个（P&lt;D）主成分构造超平面，
                最后用OLS将y投影到这个主成分空间。
              </p>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-600">
                <div className="bg-white p-3 rounded border border-purple-200">
                  <strong className="text-purple-700">步骤1：PCA分解</strong>
                  <p className="mt-1">对X进行PCA，获得主成分V</p>
                </div>
                <div className="bg-white p-3 rounded border border-purple-200">
                  <strong className="text-purple-700">步骤2：降维投影</strong>
                  <p className="mt-1">Z = X·V，投影到前P个主成分</p>
                </div>
                <div className="bg-white p-3 rounded border border-purple-200">
                  <strong className="text-purple-700">步骤3：OLS回归</strong>
                  <p className="mt-1">在Z空间对y进行OLS回归</p>
                </div>
              </div>
            </div>
            <PCRExplorer />
          </section>

          <section id="plsr" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
              17.7 偏最小二乘回归 PLSR
            </h2>
            <div className="bg-gradient-to-r from-slate-50 to-indigo-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-slate-700 mb-3">🔄 PLSR核心算法</h3>
              <p className="text-slate-700 mb-3">
                偏最小二乘回归（PLSR）是对PCR的改进。与PCR不同，PLSR在降维过程中<strong>同时考虑X和y的信息</strong>，
                利用y与X列向量的相关性构造权重，通过迭代算法逐步生成主元。每个主元都包含了X和y的协方差信息。
              </p>
              <div className="bg-white p-4 rounded border border-indigo-200">
                <strong className="text-indigo-700">迭代算法（7步循环）：</strong>
                <ol className="mt-2 space-y-1 text-sm text-slate-600 ml-4">
                  <li>1. 中心化X和y</li>
                  <li>2. 计算权重w = (X<sup>(i)</sup>)<sup>T</sup>y<sup>(i)</sup>（<strong>y参与</strong>）</li>
                  <li>3. 构造主元z = X<sup>(i)</sup>w</li>
                  <li>4. X在z上投影得v</li>
                  <li>5. 更新X残差：X<sup>(i+1)</sup> = X<sup>(i)</sup> - zv<sup>T</sup></li>
                  <li>6. y在z上投影得b</li>
                  <li>7. 更新y残差：y<sup>(i+1)</sup> = y<sup>(i)</sup> - bz</li>
                </ol>
              </div>
            </div>
            <PLSRegressionDemo />
          </section>

          <section id="comparison" className="mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-amber-200">
              方法对比与总结
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-lg border-2 border-blue-200">
                <h3 className="text-lg font-bold text-blue-800 mb-3">📊 TLS vs OLS</h3>
                <div className="space-y-2 text-sm text-slate-700">
                  <div><strong>OLS：</strong>仅y有误差，最小化y方向残差</div>
                  <div><strong>TLS：</strong>X和y都有误差，最小化正交距离</div>
                  <div><strong>关系：</strong>TLS回归线 = PCA第一主成分</div>
                  <div><strong>应用：</strong>测量误差存在于X和y时用TLS</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border-2 border-purple-200">
                <h3 className="text-lg font-bold text-purple-800 mb-3">🎯 PCR vs PLSR</h3>
                <div className="space-y-2 text-sm text-slate-700">
                  <div><strong>PCR：</strong>仅X做PCA，y不参与，一次性完成</div>
                  <div><strong>PLSR：</strong>X和y同时参与，迭代算法</div>
                  <div><strong>优势：</strong>PLSR预测性能通常更好</div>
                  <div><strong>应用：</strong>高维稀疏数据、多重共线性</div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-slate-100 to-blue-100 p-6 rounded-lg">
              <h4 className="font-bold text-slate-800 mb-3">🔑 核心要点</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• <strong>TLS（正交回归）：</strong>[X, y]一起PCA，最后一个主成分垂直于回归超平面</li>
                <li>• <strong>PCR（主成分回归）：</strong>仅X做PCA，选前P个主成分，在主成分空间OLS回归</li>
                <li>• <strong>PLSR（偏最小二乘）：</strong>y参与权重计算，迭代生成主元，同时考虑X和y的协方差</li>
                <li>• <strong>共同目标：</strong>处理多重共线性、降维、提高回归稳定性和预测性能</li>
              </ul>
            </div>
          </section>

          <div className="mt-12 bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
            <p className="text-green-900 font-semibold mb-2">✅ 本章完成</p>
            <p className="text-green-800 text-sm">
              本章通过4个交互式组件详细展示了基于PCA的三种回归方法：正交回归（TLS）、主成分回归（PCR）和偏最小二乘回归（PLSR）的原理、算法和应用场景。
            </p>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch16" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch18" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
