'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const SVDGeometricView = dynamic(() => import('@/components/book7/SVDGeometricView'), { ssr: false });
const SVDTypesComparison = dynamic(() => import('@/components/book7/SVDTypesComparison'), { ssr: false });
const TruncatedSVDExplorer = dynamic(() => import('@/components/book7/TruncatedSVDExplorer'), { ssr: false });
const ProjectionOptimizationDemo = dynamic(() => import('@/components/book7/ProjectionOptimizationDemo'), { ssr: false });
const ImageReconstructionDemo = dynamic(() => import('@/components/book7/ImageReconstructionDemo'), { ssr: false });

export default function Chapter15() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 15: 截断型奇异值分解</h1>
          <p className="text-xl text-blue-100">Truncated SVD</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch14" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="/book7/ch16" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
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
              <strong>截断型奇异值分解(Truncated SVD)</strong>是完成主成分分析的重要数学工具。
              本章从几何视角回顾SVD分解，介绍完全型、经济型、紧缩型、截断型<strong>四种SVD形式</strong>，
              详解秩一矩阵叠加原理，从<strong>投影、格拉姆矩阵、瑞利商、F-范数</strong>等优化视角理解SVD，
              最后用鸢尾花图片演示截断SVD的图像压缩应用。
            </p>
          </div>

          {/* 15.1 几何视角回顾 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                15.1
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">几何视角看奇异值分解</h2>
                <p className="text-slate-500">矩阵形式 • 线性变换 • 旋转→缩放→旋转</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>15.1节</strong>从几何视角回顾奇异值分解(SVD)的基本概念。
                <strong>图1</strong>展示了3×2矩阵A的完全型SVD分解结构：A = U @ S @ Vᵀ，
                其中U是3×3正交方阵（左奇异向量），S是3×2对角矩阵（奇异值），V是2×2正交方阵（右奇异向量）。
                <strong>图2</strong>说明线性变换Ax = y的几何意义，将向量x从ℝ²映射到ℝ³。
                <strong>图3</strong>揭示SVD的核心几何直觉：任意矩阵变换可分解为<strong>旋转(Vᵀ)→缩放(S)→旋转(U)</strong>三步，
                这是理解PCA、降维、图像压缩等应用的数学基础。
              </p>
            </div>

            <SVDGeometricView />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 15.2 四种SVD分解 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                15.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">四种SVD分解形式</h2>
                <p className="text-slate-500">完全型 • 经济型 • 紧缩型 • 截断型</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>15.2节</strong>介绍奇异值分解的四种主要形式及其演化关系。
                从<strong>完全型SVD</strong>（U和V都是正交方阵）开始，
                逐步演化为<strong>经济型</strong>（去除U中的零列），
                再到<strong>紧缩型</strong>（只保留非零奇异值），
                最后得到<strong>截断型</strong>（只保留前p个最大奇异值用于降维）。
              </p>
            </div>

            <SVDTypesComparison />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 15.3 截断SVD几何视角 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
                15.3
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">截断SVD的几何视角</h2>
                <p className="text-slate-500">秩一矩阵叠加 • 投影视角 • 秩的增长</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>15.3节</strong>从几何角度理解截断型SVD分解。
                原始数据矩阵X可以写成<strong>D个秩一矩阵</strong>的叠加：X = Σsⱼuⱼvⱼᵀ。
                每叠加一个秩一矩阵，重建矩阵X̂的<strong>秩就增加1</strong>。
                从投影视角看，X朝vⱼ投影的结果为sⱼuⱼ，即XV = US。
                用前p个主成分重建数据，相当于只保留前p个最大奇异值对应的秩一矩阵。
              </p>
            </div>

            <TruncatedSVDExplorer />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 15.4 优化视角 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
                15.4
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">优化视角看截断型SVD</h2>
                <p className="text-slate-500">最大投影 • 格拉姆矩阵 • 瑞利商 • F-范数</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>15.4节</strong>从优化角度理解截断型SVD分解。
                寻找第一主成分v₁等价于求解<strong>最大L2范数投影</strong>：arg max ||Xv||（约束||v||=1）。
                这等价于求<strong>格拉姆矩阵G=XᵀX的最大特征值</strong>，也等价于求<strong>瑞利商的最大值</strong>。
                从<strong>F-范数</strong>角度，截断SVD给出秩不超过p的最优近似：min ||X - X̂||_F。
                最大奇异值s₁与最大特征值λ₁的关系为λ₁ = s₁²。
              </p>
            </div>

            <ProjectionOptimizationDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 15.5 图像分析应用 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
                15.5
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">鸢尾花照片分析</h2>
                <p className="text-slate-500">图像压缩 • 特征脸 • 降维应用</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>15.5节</strong>用截断SVD分析鸢尾花照片。
                黑白化后的图像每个像素都是[0,1]范围内的数字，整幅图可看作数据矩阵。
                用<strong>1个主成分</strong>重建时图像难以辨识，<strong>16个主成分</strong>已能看到鸢尾花样子，
                <strong>64个主成分</strong>图像清晰且数据压缩至2.5%。
                这种方法在<strong>人脸识别的特征脸(Eigenface)</strong>技术中应用广泛：
                将人脸图像转换为低维特征向量进行识别。
              </p>
            </div>

            <ImageReconstructionDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 章节总结 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">章节总结</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🔀</span>
                  <h3 className="text-lg font-bold text-purple-900">四种SVD形式</h3>
                </div>
                <ul className="text-sm text-purple-800 space-y-2">
                  <li>• <strong>完全型</strong>：U(n×n)和V(D×D)都是正交方阵</li>
                  <li>• <strong>经济型</strong>：U(n×D)与X形状相同</li>
                  <li>• <strong>紧缩型</strong>：只保留非零奇异值(r &le; min(n,D))</li>
                  <li>• <strong>截断型</strong>：只保留前p个最大奇异值(p &lt; r)</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🎯</span>
                  <h3 className="text-lg font-bold text-blue-900">几何与优化视角</h3>
                </div>
                <ul className="text-sm text-blue-800 space-y-2">
                  <li>• <strong>秩一叠加</strong>：X = Σsⱼuⱼvⱼᵀ，每项贡献一个秩</li>
                  <li>• <strong>投影视角</strong>：X朝vⱼ投影结果为sⱼuⱼ</li>
                  <li>• <strong>优化问题</strong>：arg max ||Xv|| (||v||=1)</li>
                  <li>• <strong>等价关系</strong>：λ₁ = s₁²，特征值=奇异值平方</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">⚡</span>
                  <h3 className="text-lg font-bold text-green-900">优化等价形式</h3>
                </div>
                <ul className="text-sm text-green-800 space-y-2">
                  <li>• <strong>最大投影</strong>：max ||Xv||，v为单位向量</li>
                  <li>• <strong>格拉姆矩阵</strong>：max vᵀGv，G = XᵀX</li>
                  <li>• <strong>瑞利商</strong>：max (xᵀGx)/(xᵀx)</li>
                  <li>• <strong>F-范数</strong>：min ||X - X̂||_F，秩约束</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🖼️</span>
                  <h3 className="text-lg font-bold text-orange-900">图像压缩应用</h3>
                </div>
                <ul className="text-sm text-orange-800 space-y-2">
                  <li>• <strong>1个PC</strong>：图像难以辨识</li>
                  <li>• <strong>16个PC</strong>：可以看到鸢尾花</li>
                  <li>• <strong>64个PC</strong>：清晰，压缩至2.5%</li>
                  <li>• <strong>特征脸</strong>：人脸识别的PCA特征提取</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 关键公式汇总 */}
          <section className="mb-12">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
              <h3 className="text-xl font-bold text-indigo-900 mb-4">🔑 关键公式汇总</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-indigo-800 mb-2">经济型SVD（公式3）：</div>
                  <div className="font-mono text-center bg-indigo-50 py-2 rounded">X = U @ S @ Vᵀ</div>
                  <div className="text-xs text-slate-600 mt-1">n×D = n×D @ D×D @ D×D</div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-indigo-800 mb-2">秩一叠加（公式4）：</div>
                  <div className="font-mono text-center bg-indigo-50 py-2 rounded">X = Σsⱼuⱼvⱼᵀ</div>
                  <div className="text-xs text-slate-600 mt-1">j = 1, 2, ..., D</div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-indigo-800 mb-2">截断重建（公式5）：</div>
                  <div className="font-mono text-center bg-indigo-50 py-2 rounded">X̂ ≈ Σ(j=1 to p) sⱼuⱼvⱼᵀ</div>
                  <div className="text-xs text-slate-600 mt-1">p &lt; D，近似重建</div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-semibold text-indigo-800 mb-2">投影关系（公式9）：</div>
                  <div className="font-mono text-center bg-indigo-50 py-2 rounded">Xvⱼ = sⱼuⱼ</div>
                  <div className="text-xs text-slate-600 mt-1">||uⱼ|| = 1，||Xvⱼ|| = sⱼ</div>
                </div>
              </div>
            </div>
          </section>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch14" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch16" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
