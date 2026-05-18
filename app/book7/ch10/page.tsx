'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// 动态导入组件
const SixTypesGDA = dynamic(() => import('@/components/book7/SixTypesGDA'), { ssr: false });
const GDAParameterExplorer = dynamic(() => import('@/components/book7/GDAParameterExplorer'), { ssr: false });
const LDAType1Demo = dynamic(() => import('@/components/book7/LDAType1Demo'), { ssr: false });
const LDAType1Interactive = dynamic(() => import('@/components/book7/LDAType1Interactive'), { ssr: false });
const LDAType2Interactive = dynamic(() => import('@/components/book7/LDAType2Interactive'), { ssr: false });
const LDAType3Interactive = dynamic(() => import('@/components/book7/LDAType3Interactive'), { ssr: false });
const QDAType4Interactive = dynamic(() => import('@/components/book7/QDAType4Interactive'), { ssr: false });
const QDAType6Interactive = dynamic(() => import('@/components/book7/QDAType6Interactive'), { ssr: false });
const LDAvsQDAComparison = dynamic(() => import('@/components/book7/LDAvsQDAComparison'), { ssr: false });
const CovarianceMatrixVisualizer = dynamic(() => import('@/components/book7/CovarianceMatrixVisualizer'), { ssr: false });
const DiscriminantFunctionDerivation = dynamic(() => import('@/components/book7/DiscriminantFunctionDerivation'), { ssr: false });
const DecisionBoundaryGallery = dynamic(() => import('@/components/book7/DecisionBoundaryGallery'), { ssr: false });

export default function Chapter10() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 10: 高斯判别分析</h1>
          <p className="text-xl text-blue-100">Gaussian Discriminant Analysis</p>
          <p className="text-lg text-blue-200 mt-2">假设后验概率为高斯分布，最小化分类错误</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch09" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="/book7/ch11" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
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
              <p><strong>高斯判别分析（GDA）</strong>假设似然概率服从多元高斯分布，是一种监督学习分类算法。</p>
              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">10.1 又见高斯</div>
                  <div className="text-sm text-blue-700">原理、优化目标</div>
                </div>
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">10.2 六类协方差矩阵</div>
                  <div className="text-sm text-blue-700">根据Σk分类</div>
                </div>
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-1">10.3-10.6 LDA与QDA</div>
                  <div className="text-sm text-blue-700">线性与二次判别</div>
                </div>
              </div>
            </div>
          </div>

          {/* 10.1 又见高斯 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                10.1
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">又见高斯</h2>
                <p className="text-slate-500">原理与优化目标</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                高斯判别分析（GDA）假设<strong>似然概率服从多元高斯分布</strong>。
                与朴素贝叶斯不同，GDA的优化目标是<strong>最小化错误分类</strong>。
              </p>
            </div>

            <div className="bg-amber-50 rounded-xl p-4 border-2 border-amber-200 mb-6">
              <p className="text-amber-900 font-semibold mb-2">💡 优化目标</p>
              <div className="text-sm text-amber-800 space-y-2">
                <div>• <strong>预测分类：</strong>ŷ = arg min<sub>Cm</sub> Σ<sub>k</sub> c(C<sub>m</sub>|C<sub>k</sub>) · f(C<sub>k</sub>|x)</div>
                <div>• <strong>惩罚因子：</strong>c(C<sub>m</sub>|C<sub>k</sub>) = 1 当m≠k（错误分类），= 0 当m=k（正确分类）</div>
                <div>• <strong>核心思路：</strong>最小化错误分类，而非最大化后验概率</div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border-l-4 border-blue-500">
              <p className="text-blue-900 font-semibold mb-2">💡 10.1节小结</p>
              <div className="text-sm text-blue-800 space-y-1">
                <div>• <strong>多元高斯分布：</strong>f(x|C<sub>k</sub>) = N(μ<sub>k</sub>, Σ<sub>k</sub>)</div>
                <div>• <strong>贝叶斯定理：</strong>后验 = 似然 × 先验 / 证据</div>
                <div>• <strong>优化方向：</strong>最小化分类错误</div>
                <div>• <strong>与朴素贝叶斯区别：</strong>不假设特征条件独立</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 10.2 六类协方差矩阵 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                10.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">六类协方差矩阵</h2>
                <p className="text-slate-500">根据Σk特点分类</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                根据协方差矩阵Σ<sub>k</sub>的特点，高斯判别分析可分为<strong>六类</strong>。
                前三类Σ<sub>1</sub> = Σ<sub>2</sub>，决策边界为<strong>直线</strong>（LDA）；
                后三类Σ<sub>1</sub> ≠ Σ<sub>2</sub>，决策边界为<strong>二次曲线</strong>（QDA）。
              </p>
            </div>

            {/* 六类对比表格 */}
            <div className="bg-white rounded-xl p-6 border-2 border-purple-200 mb-6">
              <h4 className="text-lg font-bold text-purple-900 mb-4">六类GDA对比</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-purple-50">
                    <tr>
                      <th className="p-3 text-left">类别</th>
                      <th className="p-3 text-left">Σk特点</th>
                      <th className="p-3 text-left">等高线形状</th>
                      <th className="p-3 text-left">决策边界</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr className="hover:bg-purple-50">
                      <td className="p-3 font-semibold">I（第一类）</td>
                      <td className="p-3">Σ₁ = Σ₂ = σ²I，对角阵，特征方差相同</td>
                      <td className="p-3">正圆，形状相同</td>
                      <td className="p-3 font-bold text-blue-700">直线</td>
                    </tr>
                    <tr className="hover:bg-purple-50">
                      <td className="p-3 font-semibold">II（第二类）</td>
                      <td className="p-3">Σ₁ = Σ₂，对角阵，特征方差不同</td>
                      <td className="p-3">正椭圆，形状相同</td>
                      <td className="p-3 font-bold text-blue-700">直线</td>
                    </tr>
                    <tr className="hover:bg-purple-50">
                      <td className="p-3 font-semibold">III（第三类）</td>
                      <td className="p-3">Σ₁ = Σ₂，非对角阵</td>
                      <td className="p-3">任意椭圆，形状相同</td>
                      <td className="p-3 font-bold text-blue-700">直线</td>
                    </tr>
                    <tr className="hover:bg-purple-50 bg-amber-50">
                      <td className="p-3 font-semibold">IV（第四类）</td>
                      <td className="p-3">Σ₁ ≠ Σ₂，对角阵，类内特征方差相同</td>
                      <td className="p-3">正圆，大小不同</td>
                      <td className="p-3 font-bold text-orange-700">二次曲线</td>
                    </tr>
                    <tr className="hover:bg-purple-50 bg-amber-50">
                      <td className="p-3 font-semibold">V（第五类）</td>
                      <td className="p-3">Σ₁ ≠ Σ₂，对角阵（高斯朴素贝叶斯）</td>
                      <td className="p-3">正椭圆，大小不同</td>
                      <td className="p-3 font-bold text-orange-700">二次曲线</td>
                    </tr>
                    <tr className="hover:bg-purple-50 bg-amber-50">
                      <td className="p-3 font-semibold">VI（第六类）</td>
                      <td className="p-3">Σ₁ ≠ Σ₂，无限制</td>
                      <td className="p-3">任意椭圆，大小不同</td>
                      <td className="p-3 font-bold text-orange-700">圆锥曲线</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 六类GDA可视化对比 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">六类GDA椭圆形状与决策边界对比</h5>
              <SixTypesGDA />
            </div>

            {/* 协方差矩阵可视化 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">协方差矩阵热图与椭圆形状对应关系</h5>
              <CovarianceMatrixVisualizer />
            </div>

            {/* 参数交互探索 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">参数交互探索器</h5>
              <GDAParameterExplorer />
            </div>

            {/* 决策边界形态画廊 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">决策边界形态展示（图4）</h5>
              <DecisionBoundaryGallery />
            </div>

            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
              <p className="text-purple-900 font-semibold mb-2">💡 10.2节小结</p>
              <div className="text-sm text-purple-800 space-y-1">
                <div>• <strong>LDA（I-III）：</strong>Σ₁ = Σ₂，决策边界为直线</div>
                <div>• <strong>QDA（IV-VI）：</strong>Σ₁ ≠ Σ₂，决策边界为二次曲线</div>
                <div>• <strong>高斯朴素贝叶斯：</strong>对应第五类GDA</div>
                <div>• <strong>关键区别：</strong>协方差矩阵决定椭圆形状和决策边界</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 10.3 决策边界解析解 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
                10.3
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">决策边界解析解</h2>
                <p className="text-slate-500">判别函数推导与决策边界形式</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本节推导<strong>判别函数gk(x)</strong>和<strong>决策边界解析解</strong>的一般形式。
                通过取对数简化多元高斯分布，得到决策边界方程。
              </p>
            </div>

            {/* 判别函数推导动画 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">判别函数推导（6步动画）</h5>
              <DiscriminantFunctionDerivation />
            </div>

            <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-l-4 border-green-500">
              <p className="text-green-900 font-semibold mb-2">💡 10.3节小结</p>
              <div className="text-sm text-green-800 space-y-1">
                <div>• <strong>判别函数：</strong>gk(x) = ln[p(Ck) · f(x|Ck)]</div>
                <div>• <strong>取对数作用：</strong>乘法→加法，去除exp()，简化计算</div>
                <div>• <strong>决策边界：</strong>g₁(x) = g₂(x)的点集</div>
                <div>• <strong>LDA特例：</strong>Σ₁ = Σ₂时，二次项消去，边界为直线</div>
                <div>• <strong>QDA一般：</strong>Σ₁ ≠ Σ₂时，保留二次项，边界为圆锥曲线</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 10.4-10.6 LDA与QDA实例 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
                10.4+
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">LDA与QDA实例</h2>
                <p className="text-slate-500">线性与二次判别分析详解</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                通过具体实例深入理解<strong>线性判别分析（LDA）</strong>和<strong>二次判别分析（QDA）</strong>的原理、决策边界推导和几何意义。
              </p>
            </div>

            {/* 第一类LDA：公式+图像+交互 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">第一类LDA：公式推导与实时交互可视化</h5>
              <LDAType1Interactive />
            </div>

            {/* 补充：3D曲面演示 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">补充：3D曲面对比（图5-6）</h5>
              <LDAType1Demo />
            </div>

            <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-l-4 border-green-500">
              <p className="text-green-900 font-semibold mb-2">💡 10.4节小结</p>
              <div className="text-sm text-green-800 space-y-1">
                <div>• <strong>第一类LDA：</strong>Σ = σ²I，正圆等高线，直线边界</div>
                <div>• <strong>关键：</strong>协方差矩阵为单位阵的倍数</div>
                <div>• <strong>决策边界：</strong>法向量w = μ₂ - μ₁</div>
                <div>• <strong>几何意义：</strong>p(C₁)=p(C₂)时为中垂线</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 10.5 第二类LDA */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
                10.5
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">第二类LDA</h2>
                <p className="text-slate-500">正椭圆等高线，直线决策边界</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                第二类高斯判别分析，<strong>Σk相等且为对角阵</strong>（协方差矩阵除主对角线外，其他元素为0，即特征条件独立）；
                但是，<strong>主对角线元素不相等</strong>（σ₁ ≠ σ₂）。
              </p>
            </div>

            {/* 第二类LDA交互组件 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">第二类LDA：公式推导与实时交互可视化（图7-8）</h5>
              <LDAType2Interactive />
            </div>

            {/* 特点说明 */}
            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <h5 className="text-lg font-bold text-purple-900 mb-4">第二类LDA核心特点</h5>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-purple-900 mb-2">📐 协方差矩阵</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• Σ₁ = Σ₂ = [σ₁² 0; 0 σ₂²]</div>
                    <div>• 对角阵：特征条件独立</div>
                    <div>• σ₁ ≠ σ₂：特征方差不同</div>
                    <div>• 等高线：正椭圆（轴对齐）</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-purple-900 mb-2">📏 决策边界</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 形态：直线（Σ₁ = Σ₂）</div>
                    <div>• 法向量：w = [(μ₂₁-μ₁₁)/σ₁²; (μ₂₂-μ₁₂)/σ₂²]</div>
                    <div>• 权重：被方差加权</div>
                    <div>• 方向：不同于质心连线</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-purple-900 mb-2">🔍 与第一类对比</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 第一类：σ₁ = σ₂ → 圆形</div>
                    <div>• 第二类：σ₁ ≠ σ₂ → 椭圆</div>
                    <div>• 共同点：都是直线边界</div>
                    <div>• 差异：法向量计算不同</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-purple-900 mb-2">💡 应用场景</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 特征独立但重要性不同</div>
                    <div>• 例如：身高方差 {'>'} 体重方差</div>
                    <div>• 简单线性分类</div>
                    <div>• 计算效率高</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-4 border-l-4 border-pink-500">
              <p className="text-pink-900 font-semibold mb-2">💡 10.5节小结</p>
              <div className="text-sm text-pink-800 space-y-1">
                <div>• <strong>协方差矩阵：</strong>Σ₁ = Σ₂，对角阵，σ₁ ≠ σ₂</div>
                <div>• <strong>等高线形状：</strong>正椭圆，长短轴对齐坐标轴</div>
                <div>• <strong>决策边界：</strong>直线，法向量被方差加权</div>
                <div>• <strong>关键区别：</strong>虽然椭圆长短不一，边界仍为直线（因Σ₁=Σ₂）</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 10.6 第三类LDA */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
                10.6
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">第三类LDA</h2>
                <p className="text-slate-500">旋转椭圆等高线，直线决策边界</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                第三类高斯判别分析特点是，<strong>假设类别协方差矩阵Σk完全一致</strong>；
                方差和条件独立<strong>不做任何限制</strong>。
                即非对角阵（σ₁₂ ≠ 0），特征之间存在<strong>相关性</strong>。
              </p>
            </div>

            {/* 第三类LDA交互组件 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">第三类LDA：公式推导与实时交互可视化（图9-10）</h5>
              <LDAType3Interactive />
            </div>

            {/* 特点说明 */}
            <div className="mt-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-200">
              <h5 className="text-lg font-bold text-cyan-900 mb-4">第三类LDA核心特点</h5>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-cyan-900 mb-2">📐 协方差矩阵</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• Σ₁ = Σ₂ = [σ₁₁ σ₁₂; σ₁₂ σ₂₂]</div>
                    <div>• 非对角阵：σ₁₂ ≠ 0</div>
                    <div>• 特征相关：条件不独立</div>
                    <div>• 等高线：旋转椭圆</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-cyan-900 mb-2">🔄 旋转角度</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 公式：θ = ½ arctan(2σ₁₂/(σ₁₁-σ₂₂))</div>
                    <div>• σ₁₂ {'>'} 0：正相关，斜率为正</div>
                    <div>• σ₁₂ {'<'} 0：负相关，斜率为负</div>
                    <div>• σ₁₂ = 0：退化为第二类</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-cyan-900 mb-2">📏 决策边界</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 形态：直线（Σ₁ = Σ₂）</div>
                    <div>• 法向量：w = Σ⁻¹(μ₂ - μ₁)</div>
                    <div>• 完整矩阵变换（非对角）</div>
                    <div>• 旋转不影响边界形态</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-cyan-900 mb-2">🔍 与前两类对比</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 第一类：σ₁₂=0, σ₁=σ₂ → 圆</div>
                    <div>• 第二类：σ₁₂=0, σ₁≠σ₂ → 椭圆</div>
                    <div>• 第三类：σ₁₂≠ 0 → 旋转椭圆</div>
                    <div>• 共同点：都是直线边界</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-cyan-50 to-sky-50 rounded-lg p-4 border-l-4 border-cyan-500">
              <p className="text-cyan-900 font-semibold mb-2">💡 10.6节小结</p>
              <div className="text-sm text-cyan-800 space-y-1">
                <div>• <strong>协方差矩阵：</strong>Σ₁ = Σ₂，非对角阵，σ₁₂ ≠ 0</div>
                <div>• <strong>等高线形状：</strong>旋转椭圆，旋转角θ = ½ arctan(2σ₁₂/(σ₁₁-σ₂₂))</div>
                <div>• <strong>决策边界：</strong>直线，法向量w = Σ⁻¹(μ₂-μ₁)，完整矩阵变换</div>
                <div>• <strong>关键洞察：</strong>虽然椭圆旋转了，边界仍为直线（因Σ₁=Σ₂）</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 10.7 第四类GDA (QDA) */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
                10.7
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">第四类 GDA（QDA）</h2>
                <p className="text-slate-500">圆形等高线，圆形决策边界</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                第四类高斯判别分析，<strong>Σk为对角阵</strong>（除主对角线之外元素为0），
                即类别内特征<strong>条件独立</strong>；并且，<strong>Σk各自对角线元素相同</strong>。
                不同于第一类，第四类<strong>不同类别Σk不同</strong>。
              </p>
            </div>

            {/* 第四类QDA交互组件 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">第四类QDA：公式推导与实时交互可视化（图11-12）</h5>
              <QDAType4Interactive />
            </div>

            {/* 特点说明 */}
            <div className="mt-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-200">
              <h5 className="text-lg font-bold text-orange-900 mb-4">第四类GDA（QDA）核心特点</h5>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-orange-900 mb-2">📐 协方差矩阵</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• Σ₁ = σ₁²I, Σ₂ = σ₂²I</div>
                    <div>• 对角阵：特征条件独立</div>
                    <div>• σ₁ ≠ σ₂：不同类方差不同</div>
                    <div>• 等高线：圆形（大小不同）</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-orange-900 mb-2">🔴 决策边界</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 形态：圆形（Σ₁ ≠ Σ₂）</div>
                    <div>• 方程：A(x₁²+x₂²) + Bx₁ + Cx₂ + D = 0</div>
                    <div>• A = 1/σ₁² - 1/σ₂²（二次项系数）</div>
                    <div>• σ₁ {'<'} σ₂时，围绕C₁</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-orange-900 mb-2">🔍 与LDA对比</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• LDA：Σ₁ = Σ₂ → 直线边界</div>
                    <div>• QDA：Σ₁ ≠ Σ₂ → 二次边界</div>
                    <div>• 第四类：圆形等高线+圆形边界</div>
                    <div>• 二次项不消去是关键</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-orange-900 mb-2">💡 几何意义</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 圆心：由所有参数决定</div>
                    <div>• 半径：受σ₁, σ₂, p(Ck)影响</div>
                    <div>• 先验概率影响圆大小</div>
                    <div>• 小σ类被大σ类围绕</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 border-l-4 border-orange-500">
              <p className="text-orange-900 font-semibold mb-2">💡 10.7节小结</p>
              <div className="text-sm text-orange-800 space-y-1">
                <div>• <strong>协方差矩阵：</strong>Σ₁ = σ₁²I, Σ₂ = σ₂²I，σ₁ ≠ σ₂</div>
                <div>• <strong>等高线形状：</strong>圆形，但两类大小不同</div>
                <div>• <strong>决策边界：</strong>圆形，A(x₁²+x₂²) + Bx₁ + Cx₂ + D = 0</div>
                <div>• <strong>关键转折：</strong>Σ₁ ≠ Σ₂ → 从直线LDA到曲线QDA</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 10.9 第六类GDA (QDA) */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                10.9
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">第六类 GDA（QDA）</h2>
                <p className="text-slate-500">任意椭圆等高线，一般二次曲线边界</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                第六类高斯判别分析对<strong>Σk不做任何限制</strong>。
                后验概率 PDF <strong>等高线为任意椭圆</strong>。第六类高斯判别分析的
                <strong>决策边界可以是二次的</strong>：平行直线、椭圆、双曲线、抛物线等。
              </p>
            </div>

            {/* 第六类QDA交互组件 */}
            <div className="mt-6">
              <h5 className="text-lg font-bold text-slate-800 mb-4">第六类QDA：公式推导与实时交互可视化（图15-16）</h5>
              <QDAType6Interactive />
            </div>

            {/* 特点说明 */}
            <div className="mt-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border-2 border-purple-200">
              <h5 className="text-lg font-bold text-purple-900 mb-4">第六类GDA（QDA）核心特点</h5>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-purple-900 mb-2">📐 协方差矩阵</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• Σk完全自由，不做限制</div>
                    <div>• 可以是任意正定矩阵</div>
                    <div>• 形状、大小、旋转角均不同</div>
                    <div>• 等高线：任意椭圆</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-purple-900 mb-2">📊 决策边界</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 形态：一般二次曲线</div>
                    <div>• Ax₁² + Bx₁x₂ + Cx₂² + Dx₁ + Ex₂ + F = 0</div>
                    <div>• 判别式Δ = B² - 4AC</div>
                    <div>• Δ{'>'}0→双曲线, Δ=0→抛物线, Δ{'<'}0→椭圆</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-purple-900 mb-2">🎯 两种典型示例</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• <strong>椭圆边界：</strong>一类小椭圆+一类大椭圆</div>
                    <div>• <strong>双曲线边界：</strong>两类相反旋转椭圆</div>
                    <div>• 通过参数可切换边界类型</div>
                    <div>• 最灵活的GDA模型</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-purple-900 mb-2">💡 与其他类对比</div>
                  <div className="text-sm text-slate-700 space-y-1">
                    <div>• 第1-3类：Σ₁=Σ₂ → 直线</div>
                    <div>• 第4类：圆形差异 → 圆</div>
                    <div>• 第6类：完全自由 → 二次曲线</div>
                    <div>• 涵盖所有GDA情形</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg p-4 border-l-4 border-purple-500">
              <p className="text-purple-900 font-semibold mb-2">💡 10.9节小结</p>
              <div className="text-sm text-purple-800 space-y-1">
                <div>• <strong>协方差矩阵：</strong>Σk完全自由，不做任何限制</div>
                <div>• <strong>等高线形状：</strong>任意椭圆，形状、大小、旋转角均可不同</div>
                <div>• <strong>决策边界：</strong>一般二次曲线（椭圆、双曲线、抛物线）</div>
                <div>• <strong>核心价值：</strong>最灵活的GDA模型，可拟合复杂决策边界</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 10.10 线性和二次判别分析 */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
                10.10
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">线性和二次判别分析</h2>
                <p className="text-slate-500">LDA vs QDA：投影原理、公式推导、对比分析</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>线性判别分析（Linear Discriminant Analysis, LDA）</strong>是一种监督学习方法，
                用于分类和降维。它基于假设：各类别的数据都满足<strong>高斯分布</strong>，
                并且<strong>不同类别的协方差矩阵相同</strong>。
                LDA的目标是<strong>找到一个投影方向</strong>，
                使得投影后的数据类间距离最大、类内方差最小。
              </p>
            </div>

            {/* LDA vs QDA 对比组件 */}
            <div className="mt-6">
              <LDAvsQDAComparison />
            </div>

            {/* 核心概念说明 */}
            <div className="mt-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 border-2 border-blue-200">
              <h5 className="text-lg font-bold text-blue-900 mb-4">核心概念与公式</h5>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-blue-900 mb-2">🎯 投影变换（公式27-28）</div>
                  <div className="text-sm text-slate-700 space-y-2">
                    <div className="font-mono text-xs bg-slate-50 p-2 rounded">wᵀx + b = 0</div>
                    <div>• w：直线法向量，单位矩阵</div>
                    <div>• 投影后均值：μ₁_w = wᵀμ₁</div>
                    <div>• 投影后方差：σ²₁_w = wᵀΣ₁w</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-blue-900 mb-2">📊 Fisher准则（公式30-31）</div>
                  <div className="text-sm text-slate-700 space-y-2">
                    <div className="font-mono text-xs bg-slate-50 p-2 rounded">
                      arg max_w (μ₁_w - μ₂_w)² / (σ²₁_w + σ²₂_w)
                    </div>
                    <div>• 分子：类间距离平方（最大化）</div>
                    <div>• 分母：类内方差之和（最小化）</div>
                    <div>• 比率越大，分类效果越好</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-blue-900 mb-2">🛠️ sklearn实现</div>
                  <div className="text-xs text-slate-700 space-y-2">
                    <div className="font-mono bg-slate-50 p-2 rounded">
                      from sklearn.discriminant_analysis import<br/>
                      LinearDiscriminantAnalysis<br/>
                      QuadraticDiscriminantAnalysis
                    </div>
                    <div>• LDA：适用于共享协方差矩阵</div>
                    <div>• QDA：适用于各类独立协方差矩阵</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-blue-900 mb-2">📚 参考资源</div>
                  <div className="text-xs text-slate-700 space-y-1">
                    <div>• 代码：Bk7_Ch10_02.ipynb</div>
                    <div>• 图17：投影角度影响对比</div>
                    <div>• 图18：LDA分类鸢尾花</div>
                    <div>• 图19：QDA分类鸢尾花</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-l-4 border-green-500">
              <p className="text-green-900 font-semibold mb-2">💡 10.10节小结</p>
              <div className="text-sm text-green-800 space-y-1">
                <div>• <strong>LDA原理：</strong>通过投影降维，找到最优方向w使类间距离最大、类内方差最小</div>
                <div>• <strong>Fisher准则：</strong>arg max_w (μ₁_w-μ₂_w)²/(σ²₁_w+σ²₂_w)，是一个广义特征值问题</div>
                <div>• <strong>LDA vs QDA：</strong>LDA假设Σ₁=Σ₂（直线边界），QDA允许Σ₁≠Σ₂（二次边界）</div>
                <div>• <strong>选择建议：</strong>样本少选LDA（避免过拟合），协方差差异大选QDA（更灵活）</div>
              </div>
            </div>
          </section>

          {/* 章节总结 */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-200 mt-12 mb-12">
            <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              <span>高斯判别分析核心要点</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">🎯 理论基础</div>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 多元高斯分布</div>
                  <div>• 贝叶斯定理</div>
                  <div>• 最小化错误分类</div>
                  <div>• 判别函数</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">⚡ LDA vs QDA</div>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• LDA：Σ₁ = Σ₂，直线边界</div>
                  <div>• QDA：Σ₁ ≠ Σ₂，二次曲线</div>
                  <div>• 六类协方差矩阵</div>
                  <div>• 解析解存在</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">📊 关键参数</div>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• μk：类别质心</div>
                  <div>• Σk：协方差矩阵</div>
                  <div>• p(Ck)：先验概率</div>
                  <div>• f(x|Ck)：似然</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-2">⚠️ sklearn实现</div>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• LinearDiscriminantAnalysis</div>
                  <div>• QuadraticDiscriminantAnalysis</div>
                  <div>• 自动参数估计</div>
                  <div>• 决策边界可视化</div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch09" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch11" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
