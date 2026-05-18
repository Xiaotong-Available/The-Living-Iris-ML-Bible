import Link from 'next/link';
import DirichletExplorer from '@/components/book2/DirichletExplorer';
import DirichletPlaneContour from '@/components/book2/DirichletPlaneContour';
import DirichletGallery from '@/components/book2/DirichletGallery';
import BarycentricRGBDemo from '@/components/book2/BarycentricRGBDemo';

export default function Chapter32() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第32章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">Dirichlet分布可视化</h1>
          <p className="text-2xl text-purple-100 mb-2">Visualizing Dirichlet Distribution</p>
          <p className="text-purple-200">从平面投影到重心坐标系的多维度可视化</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch31" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch31 上一章</span>
          </Link>
          <Link href="/book2/ch33" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <span>Ch33 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 border-2 border-purple-300">
            <h2 className="text-3xl font-bold text-purple-900 mb-4">32.1 平面上可视化Dirichlet分布</h2>
            <div className="text-purple-800 space-y-4">
              <p className="text-lg">
                Dirichlet分布是多元Beta分布的推广，定义在<strong>概率单纯形</strong>上：
                θ₁ + θ₂ + θ₃ = 1，且θᵢ ≥ 0。由于单纯形约束，可以将三维分布投影到二维平面进行可视化。
              </p>
              
              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-purple-900 mb-3">Dirichlet分布PDF</h3>
                <div className="text-center my-3 text-lg font-mono bg-purple-50 p-3 rounded-lg">
                  p(θ|α) = (1/B(α)) ∏ᵢ θᵢ^(αᵢ-1)
                </div>
                <p className="text-sm">
                  其中B(α)是多元Beta函数（归一化常数），α = (α₁, α₂, α₃)是参数向量。
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-purple-900 mb-2">📐 平面投影原理</h3>
                  <p className="text-sm text-purple-700">
                    在θ₁-θ₂平面上，θ₃ = 1 - θ₁ - θ₂隐含表示。<br/>
                    有效域是满足θ₁+θ₂ ≤ 1的三角形区域。<br/>
                    斜线θ₁+θ₂=1是单纯形边界。
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-purple-900 mb-2">🎨 可视化方法</h3>
                  <p className="text-sm text-purple-700">
                    生成1001×1001网格点<br/>
                    使用mask过滤超出约束的点<br/>
                    plt.contour绘制等高线图
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <DirichletPlaneContour />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-8 border-2 border-blue-300">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">32.2 Dirichlet分布PDF投影到斜面</h2>
            <div className="text-blue-800 space-y-4">
              <p className="text-lg">
                将二维平面上计算的等高线投影到三维空间中的θ₁+θ₂+θ₃=1斜面上，
                形成立体的可视化效果。可以添加三个坐标平面上的投影等高线。
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">θ₁-θ₂平面投影</h4>
                  <p className="text-sm text-blue-700">
                    zdir=&apos;z&apos;, offset=0<br/>
                    投影到z=0平面（底面）
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">θ₁-θ₃平面投影</h4>
                  <p className="text-sm text-blue-700">
                    zdir=&apos;y&apos;, offset=0<br/>
                    投影到y=0平面（侧面）
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">θ₂-θ₃平面投影</h4>
                  <p className="text-sm text-blue-700">
                    zdir=&apos;x&apos;, offset=0<br/>
                    投影到x=0平面（后面）
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-8 border-2 border-green-300">
            <h2 className="text-3xl font-bold text-green-900 mb-4">32.3 重心坐标系</h2>
            <div className="text-green-800 space-y-4">
              <p className="text-lg">
                <strong>重心坐标系（Barycentric Coordinates）</strong>用三角形三个顶点的权重表示平面上的点。
                对于等边三角形内任意点，其重心坐标(θ₁, θ₂, θ₃)满足：θ₁+θ₂+θ₃=1且θᵢ≥0。
              </p>

              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-green-900 mb-3">坐标转换</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-3 bg-green-50 rounded">
                    <h4 className="font-semibold mb-2">直角坐标 → 重心坐标</h4>
                    <p className="text-sm font-mono">
                      T = [r₁-r₃, r₂-r₃]<br/>
                      [θ₁, θ₂]ᵀ = T⁻¹ · (r - r₃)<br/>
                      θ₃ = 1 - θ₁ - θ₂
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 rounded">
                    <h4 className="font-semibold mb-2">重心坐标 → 直角坐标</h4>
                    <p className="text-sm font-mono">
                      r = θ₁·r₁ + θ₂·r₂ + θ₃·r₃
                    </p>
                    <p className="text-xs text-green-600 mt-2">线性组合，权重即为重心坐标</p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2">🔺 等边三角形顶点</h4>
                  <p className="text-sm text-green-700 font-mono">
                    r₁ = (0, 0) → θ₁=1方向<br/>
                    r₂ = (1, 0) → θ₂=1方向<br/>
                    r₃ = (0.5, √3/2) → θ₃=1方向
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2">📏 三角网格细分</h4>
                  <p className="text-sm text-green-700">
                    使用UniformTriRefiner<br/>
                    subdiv=2生成15个网格点<br/>
                    subdiv=8生成精细网格
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <BarycentricRGBDemo />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-indigo-100 to-violet-100 rounded-2xl p-8 border-2 border-indigo-300">
            <h2 className="text-3xl font-bold text-indigo-900 mb-4">32.4 重心坐标系展示Dirichlet分布</h2>
            <div className="text-indigo-800 space-y-4">
              <p className="text-lg">
                结合重心坐标系和三角形剖分技术，直接在等边三角形内绘制Dirichlet分布的等高线填充图。
                这是最直观的Dirichlet分布可视化方法，清晰展示分布的对称性和集中趋势。
              </p>
              
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-indigo-900 mb-2">🔧 技术实现</h4>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <strong>scipy.stats.dirichlet.pdf()</strong><br/>
                    计算给定重心坐标网格上点的Dirichlet分布概率密度函数值
                  </div>
                  <div>
                    <strong>plt.tricontourf()</strong><br/>
                    绘制基于三角形网格的等高线填充图
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <DirichletExplorer />
        </section>

        <section className="mb-16">
          <DirichletGallery />
        </section>

        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">参数α的影响规律</h2>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">α = [1,1,1]</h4>
                <p className="text-sm text-purple-800">
                  均匀分布<br/>
                  整个三角形内PDF相等
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">α &gt; 1（全部）</h4>
                <p className="text-sm text-purple-800">
                  向中心集中<br/>
                  α越大越集中
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">α &lt; 1（全部）</h4>
                <p className="text-sm text-purple-800">
                  向顶点/边界集中<br/>
                  稀疏分布
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">αᵢ不等</h4>
                <p className="text-sm text-purple-800">
                  偏向分布<br/>
                  αᵢ大则偏向θᵢ
                </p>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg">
              <h4 className="text-lg font-semibold text-amber-900 mb-2">📊 均值与模式公式</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-amber-800">
                <div>
                  <strong>均值 E[θᵢ]</strong> = αᵢ / Σαⱼ
                </div>
                <div>
                  <strong>模式 Mode[θᵢ]</strong> = (αᵢ-1) / (Σαⱼ-3)（当αᵢ&gt;1时）
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-purple-900 mb-4">🎯 核心洞察与应用</h2>
            <div className="text-purple-800 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-purple-900 mb-2">几何意义</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li>Dirichlet分布定义在概率单纯形上</li>
                    <li>重心坐标系是自然的参数化空间</li>
                    <li>参数α控制分布的形状和集中程度</li>
                    <li>三角形可视化揭示对称性和偏向性</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-purple-900 mb-2">贝叶斯应用</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>LDA主题模型</strong>：文档-主题分布的先验</li>
                    <li><strong>混合模型</strong>：混合权重的先验分布</li>
                    <li><strong>多项分布</strong>：共轭先验关系</li>
                    <li><strong>后验更新</strong>：观测数据更新α参数</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-4 p-4 bg-white rounded-lg">
                <p className="text-sm text-purple-700">
                  <strong>可视化方法对比</strong>：
                  平面投影利用隐含变量减少维度，3D斜面展示完整几何结构，
                  重心坐标三角形提供最直观的表示，RGB颜色混合揭示线性插值性质。
                  每种方法都从不同角度揭示Dirichlet分布的性质。
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 32: Dirichlet分布可视化</p>
        </footer>
      </main>
    </div>
  );
}
