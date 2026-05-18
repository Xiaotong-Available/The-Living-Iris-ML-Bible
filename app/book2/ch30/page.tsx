'use client';

import Link from 'next/link';
import ModularMultiplicationExplorer from '@/components/book2/ModularMultiplicationExplorer';
import ModularMultiplicationTable from '@/components/book2/ModularMultiplicationTable';
import CardioidGallery from '@/components/book2/CardioidGallery';

// 禁用静态生成
export const dynamic = 'force-dynamic';

export default function Chapter30() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第30章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">从心形线到模数乘法表</h1>
          <p className="text-2xl text-purple-100 mb-2">Modular Multiplication Visualization</p>
          <p className="text-purple-200">用模运算绘制令人惊叹的几何图案</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch29" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch29 瑞利商可视化</span>
          </Link>
          <Link href="/book2/ch31" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <span>Ch31 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 border-2 border-purple-300">
            <h2 className="text-3xl font-bold text-purple-900 mb-4">30.1 心形线</h2>
            <div className="text-purple-800 space-y-3">
              <p className="text-lg">
                在单位圆上均匀分布N个点（编号0到N-1），对每个点i，
                连接到点j = (i×k) mod N。不同的k值产生完全不同的几何图案。
              </p>
              
              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-purple-900 mb-2">生成步骤</h3>
                <ol className="text-sm space-y-1 list-decimal list-inside">
                  <li><strong>生成圆上36等分点</strong>：获得36个点，从0开始编号</li>
                  <li><strong>HSV颜色映射</strong>：用HSV色谱为每条弦分配颜色（彩虹渐变）</li>
                  <li><strong>连接规则</strong>：点i → 点j，其中j = (i×k) mod N</li>
                  <li><strong>绘制线段</strong>：每条线用不同颜色，线宽0.1</li>
                </ol>
              </div>

              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div className="bg-white rounded p-3">
                  <strong>k=2（心形线）</strong>：最经典的图案，形成爱心形状
                </div>
                <div className="bg-white rounded p-3">
                  <strong>k为N的因数</strong>：产生对称的星形图案
                </div>
                <div className="bg-white rounded p-3">
                  <strong>k接近N</strong>：相邻点连接，形成近似圆环
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <ModularMultiplicationExplorer />
        </section>

        <section className="mb-16">
          <CardioidGallery />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-8 border-2 border-green-300">
            <h2 className="text-3xl font-bold text-green-900 mb-4">扩展到其他形状</h2>
            <div className="text-green-800 space-y-4">
              <p className="text-lg">
                同样的模数乘法连接规则可以应用到<strong>正方形</strong>和<strong>等边三角形</strong>上。
                不同的几何形状产生不同的对称性和美学效果。
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-green-900 mb-2">⬜ 正方形</h3>
                  <p className="text-sm text-green-700 mb-2">
                    在正方形的四条边上均匀分布N个点（每边约N/4个点）：
                  </p>
                  <ul className="text-xs space-y-1 list-disc list-inside">
                    <li>AB边：(0,0) → (1,0)</li>
                    <li>BC边：(1,0) → (1,1)</li>
                    <li>CD边：(1,1) → (0,1)</li>
                    <li>DA边：(0,1) → (0,0)</li>
                  </ul>
                  <p className="text-xs text-green-600 mt-2">
                    产生<strong>四重对称</strong>的图案
                  </p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-green-900 mb-2">🔺 等边三角形</h3>
                  <p className="text-sm text-green-700 mb-2">
                    在三角形的三条边上均匀分布N个点（每边约N/3个点）：
                  </p>
                  <ul className="text-xs space-y-1 list-disc list-inside">
                    <li>A = (0, 0)</li>
                    <li>B = (1, 0)</li>
                    <li>C = (1/2, √3/2)</li>
                  </ul>
                  <p className="text-xs text-green-600 mt-2">
                    产生<strong>三重对称</strong>的图案（C₃旋转对称）
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-green-900 mb-2">💡 形状与对称性</h4>
                <p className="text-sm text-green-700">
                  • <strong>圆形</strong>：连续旋转对称，产生流畅的曲线图案<br/>
                  • <strong>正方形</strong>：90°旋转对称（C₄），棱角分明的图案<br/>
                  • <strong>三角形</strong>：120°旋转对称（C₃），三瓣式图案<br/>
                  相同的k值在不同形状上产生完全不同的视觉效果！
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-cyan-100 to-blue-100 rounded-2xl p-8 border-2 border-cyan-300">
            <h2 className="text-3xl font-bold text-cyan-900 mb-4">30.2 模数乘法表</h2>
            <div className="text-cyan-800 space-y-4">
              <p className="text-lg">
                用<strong>矩阵热力图</strong>展示模数乘法：table[i][j] = (i×j) mod m。
                颜色深浅表示结果值的大小，揭示模运算的周期性和对称性。
              </p>

              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-cyan-900 mb-2">关键性质</h3>
                <div className="grid md:grid-cols-3 gap-3 text-sm">
                  <div>
                    <strong>🔄 对称性</strong><br/>
                    由于乘法交换律i×j = j×i，表格关于主对角线对称
                  </div>
                  <div>
                    <strong>⭕ 第0行/列</strong><br/>
                    任何数乘以0结果都是0，第0行和第0列全为0（最浅色）
                  </div>
                  <div>
                    <strong>📐 主对角线</strong><br/>
                    对角线元素 = i² mod m，展示平方数的模运算模式
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-cyan-900 mb-2">💡 与心形线的联系</h4>
                <p className="text-sm text-cyan-700">
                  模数乘法表的<strong>每一列</strong>对应心形线可视化中的一个k值。
                  例如，第2列展示2×0, 2×1, 2×2, ... 的模运算结果，
                  这些值决定了k=2时的连接模式（心形线）。
                  表格中的周期性和对称性解释了为什么某些k值产生特定的几何图案。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <ModularMultiplicationTable />
        </section>

        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-purple-900 mb-4">🎯 核心洞察与应用</h2>
            <div className="text-purple-800 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-purple-900 mb-2">数学之美</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li>从简单规则（点i→点(i×k) mod N）到复杂图案</li>
                    <li>模运算的周期性产生重复和对称的结构</li>
                    <li>互质性（gcd(k,N)=1）决定图案的连通性</li>
                    <li>不同k值的细微差异导致图案剧烈变化</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-purple-900 mb-2">实际应用</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>艺术设计</strong>：织物图案、建筑装饰</li>
                    <li><strong>数学教育</strong>：模运算、数论的可视化教学</li>
                    <li><strong>密码学</strong>：理解模运算在加密中的作用</li>
                    <li><strong>图论</strong>：环图（Circulant Graph）的研究</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 p-4 bg-white rounded-lg">
                <p className="text-sm text-purple-700">
                  <strong>跨学科融合</strong>：模数乘法可视化完美展示了数学、艺术和计算的结合。
                  简单的数学公式通过计算机可视化，产生令人惊叹的美学效果。
                  从心形线到星形，从圆形到多边形，每个图案都是数学规律的艺术表达。
                  这些可视化不仅帮助我们理解抽象的数学概念，更让我们欣赏到数学的内在之美——
                  简洁性中蕴含无穷的丰富性和多样性。
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 30: 从心形线到模数乘法表</p>
        </footer>
      </main>
    </div>
  );
}
