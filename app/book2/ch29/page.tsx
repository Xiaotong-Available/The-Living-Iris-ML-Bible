import Link from 'next/link';
import RayleighQuotient2DExplorer from '@/components/book2/RayleighQuotient2DExplorer';
import RayleighQuotient3DExplorer from '@/components/book2/RayleighQuotient3DExplorer';
import SphereUnfoldingDemo from '@/components/book2/SphereUnfoldingDemo';

export default function Chapter29() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-pink-600 to-rose-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-pink-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第29章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">瑞利商可视化</h1>
          <p className="text-2xl text-pink-100 mb-2">Rayleigh Quotient Visualization</p>
          <p className="text-pink-200">从二维到三维，揭示瑞利商与特征值的几何关系</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch28" className="text-pink-600 hover:text-pink-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch28 奇异值分解</span>
          </Link>
          <Link href="/book2/ch30" className="text-pink-600 hover:text-pink-800 flex items-center gap-2 font-semibold">
            <span>Ch30 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-8 border-2 border-pink-300">
            <h2 className="text-3xl font-bold text-pink-900 mb-4">29.1 什么是瑞利商？</h2>
            <div className="text-pink-800 space-y-3">
              <div className="bg-white rounded-lg p-5">
                <p className="text-lg mb-3">
                  <strong>瑞利商（Rayleigh Quotient）</strong>定义为：
                </p>
                <div className="text-center my-4 text-xl font-mono bg-pink-50 p-4 rounded-lg">
                  R(x) = (x<sup>T</sup> Q x) / (x<sup>T</sup> x)
                </div>
                <p className="text-sm">
                  其中Q是对称矩阵，x是非零向量。分子x<sup>T</sup>Qx是<strong>标量</strong>，分母x<sup>T</sup>x也是<strong>标量</strong>。
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-pink-900 mb-2">📐 二元函数形式</h3>
                  <p className="text-sm text-pink-700">
                    对于2×2矩阵Q = [[a,c],[c,b]]，瑞利商是二元函数：<br/>
                    f(x₁,x₂) = (ax₁² + 2cx₁x₂ + bx₂²) / (x₁² + x₂²)
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-pink-900 mb-2">🎯 关键性质</h3>
                  <p className="text-sm text-pink-700">
                    • λ<sub>min</sub> ≤ R(x) ≤ λ<sub>max</sub><br/>
                    • 在特征向量方向取得极值<br/>
                    • 与特征值分解密切相关
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200 mb-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-3">29.2 二元瑞利商</h2>
            <div className="text-blue-800">
              <p className="mb-3">
                对于2×2对称矩阵Q，瑞利商可以看成是一个<strong>二元函数</strong>。
                通过可视化等高线和3D曲面，直观看到不同矩阵Q如何影响瑞利商的形状。
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white rounded p-3">
                  <strong>正定矩阵</strong>：开口朝上的椭圆面，λ<sub>min</sub> &gt; 0
                </div>
                <div className="bg-white rounded p-3">
                  <strong>负定矩阵</strong>：开口朝下的椭圆面，λ<sub>max</sub> &lt; 0
                </div>
                <div className="bg-white rounded p-3">
                  <strong>半定矩阵</strong>：山谷或山脊，λ<sub>min</sub>=0 或 λ<sub>max</sub>=0
                </div>
                <div className="bg-white rounded p-3">
                  <strong>不定矩阵</strong>：双曲面（鞍形），有正有负
                </div>
              </div>
            </div>
          </div>
          <RayleighQuotient2DExplorer />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl p-6 border-2 border-purple-200 mb-6">
            <h2 className="text-2xl font-bold text-purple-900 mb-3">29.3 在单位圆上看二元瑞利商</h2>
            <div className="text-purple-800 space-y-3">
              <p>
                在单位圆 x₁² + x₂² = 1 上，使用<strong>极坐标</strong>表示：
              </p>
              <div className="bg-white rounded-lg p-4">
                <div className="text-center font-mono text-lg mb-2">
                  x₁ = cos(θ), x₂ = sin(θ)
                </div>
                <p className="text-sm text-center text-purple-600">
                  瑞利商成为角度θ的函数：R(θ) = x<sup>T</sup> Q x（单位圆约束下）
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div className="bg-white rounded p-3">
                  <strong>左图</strong>：单位圆散点，颜色映射瑞利商值
                </div>
                <div className="bg-white rounded p-3">
                  <strong>右图</strong>：R(θ)曲线，θ ∈ [0, 2π]，值域恰好是[λ<sub>min</sub>, λ<sub>max</sub>]
                </div>
              </div>
              <p className="text-xs text-purple-600 mt-2">
                💡 极坐标视角下，瑞利商随方向变化的规律一目了然！
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 border-2 border-cyan-200 mb-6">
            <h2 className="text-2xl font-bold text-cyan-900 mb-3">29.4 在单位球上看三元瑞利商</h2>
            <div className="text-cyan-800 space-y-3">
              <p>
                三维情况下，在<strong>单位球面</strong> x₁² + x₂² + x₃² = 1 上，
                瑞利商 R(x) = x<sup>T</sup> Q x 直接等于二次型值。
              </p>
              <div className="bg-white rounded-lg p-4">
                <div className="font-mono text-sm mb-2">
                  <strong>球坐标参数化：</strong><br/>
                  x₁ = sin(θ)cos(φ), x₂ = sin(θ)sin(φ), x₃ = cos(θ)<br/>
                  θ ∈ [0, π]（极角），φ ∈ [0, 2π]（方位角）
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div className="bg-white rounded p-3">
                  <strong>球面线框图</strong>：展示几何结构
                </div>
                <div className="bg-white rounded p-3">
                  <strong>颜色渲染</strong>：RdYlBu色谱映射瑞利商值
                </div>
                <div className="bg-white rounded p-3">
                  <strong>球面展开</strong>：(φ, θ)平面散点图、等高线图
                </div>
              </div>
              <p className="text-xs text-cyan-600 mt-2">
                💡 通过颜色映射球面，可以看到瑞利商在不同方向的分布，识别特征向量的大致方向！
              </p>
            </div>
          </div>
          <RayleighQuotient3DExplorer />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl p-6 border-2 border-teal-200 mb-6">
            <h2 className="text-2xl font-bold text-teal-900 mb-3">29.5 平面上看三元瑞利商</h2>
            <div className="text-teal-800 space-y-3">
              <p>
                将球面展开到<strong>θ-φ平面</strong>，类似地图的圆柱形投影。
                这种展开让我们能够在平面上用散点图展示瑞利商分布。
              </p>
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm mb-2">
                  <strong>展开映射：</strong>球面(θ,φ) → 平面矩形<br/>
                  • 横轴φ: [0, 2π] → [0°, 360°] (方位角)<br/>
                  • 纵轴θ: [0, π] → [0°, 180°] (极角)
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div className="bg-white rounded p-3">
                  <strong>网格散点图</strong>：θ-φ网格着色
                </div>
                <div className="bg-white rounded p-3">
                  <strong>热力图</strong>：密集采样+颜色映射
                </div>
                <div className="bg-white rounded p-3">
                  <strong>等高线图</strong>：等值线分布
                </div>
              </div>
            </div>
          </div>
          <SphereUnfoldingDemo />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
            <h2 className="text-2xl font-bold text-indigo-900 mb-3">29.6 球面等高线展示三元瑞利商</h2>
            <div className="text-indigo-800 space-y-3">
              <p>
                在单位球面上直接绘制<strong>等高线</strong>，连接瑞利商值相等的点。
                这些曲线揭示了二次型能量的"等势线"。
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-indigo-900 mb-2">🎨 两种等高线方式</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>球面白色等高线</strong>：在彩色球面上叠加白色等值线</li>
                    <li><strong>球面彩色等高线</strong>：等高线本身用颜色编码</li>
                    <li>提取φ-θ平面等高线，映射回3D球面</li>
                    <li>技术路线：contour → 坐标变换 → 3D投影</li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-indigo-900 mb-2">💡 等高线的意义</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li>连接所有具有相同瑞利商值的方向</li>
                    <li>在特征向量方向，等高线最密集（梯度最大）</li>
                    <li>等高线分布揭示矩阵Q的定性（正定/负定/不定）</li>
                    <li>帮助识别极值点和鞍点</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 p-4 bg-white rounded-lg">
                <p className="text-sm text-indigo-700">
                  <strong>可视化策略</strong>：球面等高线与平面展开图互补——
                  球面版保留几何直觉，平面版便于精确测量。
                  <strong>RayleighQuotient3DExplorer</strong>组件已包含球面颜色渲染，
                  <strong>SphereUnfoldingDemo</strong>组件提供平面等高线视图。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 border-2 border-rose-300 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-rose-900 mb-4">🎯 核心洞察与应用</h2>
            <div className="text-rose-800 space-y-3">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-rose-900 mb-2">几何直觉</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li>瑞利商将抽象的特征值问题转化为<strong>几何优化问题</strong></li>
                    <li>在单位球/圆上，R(x)的最大值=λ<sub>max</sub>，最小值=λ<sub>min</sub></li>
                    <li>正定矩阵→山丘，负定→盆地，不定→鞍形</li>
                    <li>半定矩阵在某些方向为零（山谷/山脊底部）</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-rose-900 mb-2">实际应用</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>PCA主成分分析</strong>：最大化瑞利商找数据方差最大方向</li>
                    <li><strong>谱聚类</strong>：最小化归一化拉普拉斯矩阵的瑞利商</li>
                    <li><strong>量子力学</strong>：基态能量通过最小化哈密顿量的瑞利商估计</li>
                    <li><strong>变分原理</strong>：Rayleigh-Ritz定理的几何理解</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 p-4 bg-white rounded-lg">
                <p className="text-sm text-rose-700">
                  <strong>多视角可视化</strong>：从单位圆到单位球，从等高线到色彩映射，从球面到平面展开，
                  不同维度的可视化互补揭示瑞利商的几何结构，让抽象的代数概念变得触手可及。
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 29: 瑞利商可视化</p>
        </footer>
      </main>
    </div>
  );
}
