'use client';

import Link from 'next/link';
import RegularPolygonEvolution from '@/components/book3/RegularPolygonEvolution';
import InscribedCircumscribedDemo from '@/components/book3/InscribedCircumscribedDemo';
import PiApproximationDemo from '@/components/book3/PiApproximationDemo';
import ArchimedesPiDemo from '@/components/book3/ArchimedesPiDemo';

export default function Chapter03() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第03章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">几何：从正多边形到圆周率</h1>
          <p className="text-2xl text-blue-100 mb-2">Geometry: From Polygons to Pi</p>
          <p className="text-blue-200">探索正多边形、圆与圆周率π之间的深刻联系</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch02" 
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch02 乘除</span>
          </Link>
          <Link 
            href="/book3/ch04" 
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch04 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-blue-900 mb-3">📚 本章内容</h2>
          <p className="text-blue-800 mb-4">
            本章通过交互式动画展示正多边形如何逼近圆形，以及古希腊数学家阿基米德如何用几何方法估算圆周率π。
            这是数学史上最优美的几何证明之一。
          </p>
          <div className="grid md:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-cyan-700">3.1</strong>
              <div className="text-sm text-slate-600">正多边形演化</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">3.2</strong>
              <div className="text-sm text-slate-600">内接与外接</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">3.3</strong>
              <div className="text-sm text-slate-600">估算圆周率</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">3.4</strong>
              <div className="text-sm text-slate-600">阿基米德方法</div>
            </div>
          </div>
        </div>

        {/* 3.1 正多边形演化 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            3.1 正多边形：从三角形到圆
          </h2>
          
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              正多边形是指所有边长相等、所有内角相等的多边形。从最简单的三角形（3边）到正方形（4边），
              再到正五边形、正六边形...随着边数n的增加，正多边形的形状越来越接近圆形。
            </p>
            <div className="bg-white p-4 rounded">
              <strong className="text-cyan-700">内角和公式：</strong>
              <div className="font-mono text-lg mt-2">(n - 2) × 180°</div>
              <strong className="text-blue-700 mt-3 block">每个内角：</strong>
              <div className="font-mono text-lg mt-2">[(n - 2) × 180°] / n</div>
            </div>
          </div>

          <div className="mb-8">
            <RegularPolygonEvolution />
          </div>
        </section>

        {/* 3.2 内接与外接 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            3.2 正圆内接、外切正多边形
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              给定一个单位圆（半径r=1），我们可以构造两种正多边形：
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">内接正多边形</strong>
                <div className="text-sm text-slate-600 mt-2">
                  • 顶点位于圆上<br/>
                  • 半径 r = 1<br/>
                  • 周长 &lt; 2π（从下方逼近）
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">外接正多边形</strong>
                <div className="text-sm text-slate-600 mt-2">
                  • 边与圆相切<br/>
                  • 半径 r = 1/cos(π/n)<br/>
                  • 周长 &gt; 2π（从上方逼近）
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <InscribedCircumscribedDemo />
          </div>
        </section>

        {/* 3.3 估算圆周率 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            3.3 用正多边形估算圆周率
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              由于内接多边形的周长小于圆周长，外接多边形的周长大于圆周长，我们可以用它们来估算π：
            </p>
            <div className="bg-white p-4 rounded space-y-3">
              <div>
                <strong className="text-blue-700">下界公式（内接）：</strong>
                <div className="font-mono text-lg mt-1">π<sub>lower</sub> = n × sin(π/n)</div>
              </div>
              <div>
                <strong className="text-green-700">上界公式（外接）：</strong>
                <div className="font-mono text-lg mt-1">π<sub>upper</sub> = n × tan(π/n)</div>
              </div>
              <div className="bg-purple-50 p-3 rounded">
                <strong className="text-purple-700">极限性质：</strong>
                <div className="text-sm mt-2">当 n → ∞ 时，两个公式都收敛到 π</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <PiApproximationDemo />
          </div>
        </section>

        {/* 3.4 阿基米德方法 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            3.4 阿基米德估算圆周率
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              阿基米德（公元前287-212年）使用倍边法和递推公式来快速估算π。从正六边形开始，
              每次将边数翻倍（6 → 12 → 24 → 48 → 96），同时使用递推公式更新上下界：
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">下界更新公式：</strong>
                <div className="font-mono text-sm mt-2">
                  B<sub>n+1</sub> = √(A<sub>n</sub> × B<sub>n</sub>)
                </div>
                <div className="text-xs text-slate-600 mt-2">几何平均数</div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">上界更新公式：</strong>
                <div className="font-mono text-sm mt-2">
                  A<sub>n+1</sub> = 2A<sub>n</sub>B<sub>n</sub> / (A<sub>n</sub> + B<sub>n</sub>)
                </div>
                <div className="text-xs text-slate-600 mt-2">调和平均数</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <ArchimedesPiDemo />
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
            <h4 className="font-semibold text-amber-900 mb-2">🏛️ 历史成就</h4>
            <p className="text-amber-800 text-sm">
              阿基米德用96边形将π精确到 3.1408 &lt; π &lt; 3.1429，即π ≈ 3.14。
              这在公元前3世纪是惊人的数学成就，展示了几何方法的强大威力！
            </p>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-cyan-900 mb-6">关键洞察</h3>
            
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-4xl mb-2">📐</div>
                <div className="font-semibold text-cyan-900">离散到连续</div>
                <div className="text-xs text-slate-600 mt-2">正多边形 → 圆形</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-4xl mb-2">🔢</div>
                <div className="font-semibold text-blue-900">几何与代数</div>
                <div className="text-xs text-slate-600 mt-2">图形 → 数值计算</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-4xl mb-2">∞</div>
                <div className="font-semibold text-purple-900">极限思想</div>
                <div className="text-xs text-slate-600 mt-2">逼近与收敛</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心要点</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-1">▸</span>
                  <span>正多边形的边数趋向无穷时，它逐渐逼近圆形</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>内接多边形和外接多边形分别从下方和上方逼近圆</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>通过正多边形的周长可以估算圆周率π的上下界</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>阿基米德的倍边法和递推公式实现了快速收敛</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">▸</span>
                  <span>这展示了几何方法在数值计算中的威力</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch02" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch02 乘除
          </Link>
          <Link 
            href="/book3/ch04" 
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch04 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
