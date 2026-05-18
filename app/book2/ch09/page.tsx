import Link from 'next/link';
import PolarCurveLab from '@/components/book2/PolarCurveLab';
import PolarScatterDemo from '@/components/book2/PolarScatterDemo';
import PolarBarChartDemo from '@/components/book2/PolarBarChartDemo';
import RadarChartDemo from '@/components/book2/RadarChartDemo';
import PolarArtAnimator from '@/components/book2/PolarArtAnimator';

export default function Chapter09() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第09章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">极坐标系</h1>
          <p className="text-2xl text-purple-100 mb-2">Polar Coordinate System · 圆形数据的自然表达</p>
          <p className="text-purple-200">从线图到艺术创作，探索极坐标的9种可视化技法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch08" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch08 线图</span>
          </Link>
          <Link href="/book2/ch10" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <span>Ch10 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-purple-900 mb-3">🎯 章节概览</h2>
          <p className="text-purple-800 leading-relaxed mb-4">
            极坐标系（Polar Coordinate System）使用角度θ和半径r来表示点的位置，
            特别适合展示周期性、循环性、方向性的数据。本章系统讲解极坐标系下的9种可视化技法，
            包括线图、散点图、柱状图、雷达图、等高线，以及用极坐标创作生成艺术。
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">📈</div>
              <div className="font-semibold text-purple-900">极坐标线图</div>
              <div className="text-sm text-purple-700">玫瑰线、心形线等</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎯</div>
              <div className="font-semibold text-purple-900">散点与柱状图</div>
              <div className="text-sm text-purple-700">角度分布、扇形展示</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🕸️</div>
              <div className="font-semibold text-purple-900">雷达图</div>
              <div className="text-sm text-purple-700">多维数据对比</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">✨</div>
              <div className="font-semibold text-purple-900">生成艺术</div>
              <div className="text-sm text-purple-700">极坐标创意图形</div>
            </div>
          </div>
        </div>

        {/* 9.1-9.2 极坐标线图 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-50 to-fuchsia-50 border-l-4 border-purple-500 p-6 mb-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-purple-800 mb-2">9.1-9.2 极坐标线图</h3>
            <p className="text-purple-700">探索玫瑰线、心形线、螺旋线等经典极坐标曲线的数学美</p>
          </div>
          <PolarCurveLab />
        </section>

        {/* 9.3 极坐标散点图 */}
        <section className="mb-16">
          <PolarScatterDemo />
        </section>

        {/* 9.5 极坐标柱状图 */}
        <section className="mb-16">
          <PolarBarChartDemo />
        </section>

        {/* 9.6 雷达图 */}
        <section className="mb-16">
          <RadarChartDemo />
        </section>

        {/* 9.8-9.9 生成艺术 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-500 p-6 mb-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-amber-800 mb-2">9.8-9.9 极坐标生成艺术</h3>
            <p className="text-amber-700">观察极坐标艺术图案的逐层生成过程，理解对称美学</p>
          </div>
          <PolarArtAnimator />
        </section>

        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📚 章节总结</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">基础图表</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>极坐标线图</strong>：r = f(θ) 函数曲线</li>
                  <li>✓ <strong>散点图</strong>：角度-半径分布</li>
                  <li>✓ <strong>柱状图</strong>：环形/角度柱状图</li>
                  <li>✓ <strong>扇形图</strong>：分区域展示</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">高级应用</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>雷达图</strong>：多维数据对比</li>
                  <li>✓ <strong>等高线</strong>：二维函数可视化</li>
                  <li>✓ <strong>风向玫瑰</strong>：气象数据</li>
                  <li>✓ <strong>时钟图</strong>：24小时数据</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">艺术创作</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>几何图案</strong>：对称美学</li>
                  <li>✓ <strong>螺旋艺术</strong>：黄金分割</li>
                  <li>✓ <strong>玫瑰曲线</strong>：n叶玫瑰</li>
                  <li>✓ <strong>生成艺术</strong>：参数化设计</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <p className="text-purple-900 text-sm">
                <strong>💡 核心洞察</strong>：
                极坐标系是圆形、周期性、方向性数据的自然表达方式。相比笛卡尔坐标系，
                极坐标能够更直观地展示角度分布、旋转对称、螺旋结构等特征。
                在气象学（风向）、生物学（花瓣）、物理学（波动）、艺术设计（对称图案）等领域有广泛应用。
              </p>
            </div>
          </div>
        </section>

        {/* 关键概念 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              极坐标系核心概念
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">坐标表示</h4>
                  <div className="text-sm text-purple-800 space-y-1">
                    <div>• <strong>极坐标 (r, θ)</strong>：半径 + 角度</div>
                    <div>• <strong>笛卡尔坐标 (x, y)</strong>：横纵坐标</div>
                    <div className="mt-2 p-2 bg-white rounded text-xs font-mono">
                      x = r · cos(θ)
                      <br/>
                      y = r · sin(θ)
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-indigo-50 rounded-lg">
                  <h4 className="font-semibold text-indigo-900 mb-2">经典曲线</h4>
                  <div className="text-sm text-indigo-800 space-y-1">
                    <div>• <strong>圆</strong>：r = a</div>
                    <div>• <strong>玫瑰线</strong>：r = a·sin(nθ)</div>
                    <div>• <strong>心形线</strong>：r = a(1 + cos(θ))</div>
                    <div>• <strong>阿基米德螺旋</strong>：r = aθ</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Matplotlib实现</h4>
                  <div className="text-xs font-mono bg-slate-800 text-green-400 p-3 rounded">
                    <pre>{`import matplotlib.pyplot as plt
import numpy as np

# 创建极坐标子图
fig, ax = plt.subplots(
    subplot_kw={'projection': 'polar'}
)

# 绘制玫瑰线
theta = np.linspace(0, 2*np.pi, 1000)
r = np.sin(5*theta)
ax.plot(theta, r)`}</pre>
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">应用场景</h4>
                  <div className="text-sm text-green-800 space-y-1">
                    <div>• 🌬️ <strong>气象</strong>：风向风速玫瑰图</div>
                    <div>• 🕐 <strong>时间</strong>：24小时循环数据</div>
                    <div>• 📡 <strong>信号</strong>：天线方向图</div>
                    <div>• 🧭 <strong>导航</strong>：方位角数据</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 常用图表类型 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              极坐标图表类型
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">📈</div>
                <div className="font-semibold text-slate-800 mb-1">极坐标线图</div>
                <div className="text-xs text-slate-600">
                  绘制 r = f(θ) 的函数曲线，展示半径随角度的变化规律。
                  适合展示周期性、螺旋性、对称性特征。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🎯</div>
                <div className="font-semibold text-slate-800 mb-1">极坐标散点图</div>
                <div className="text-xs text-slate-600">
                  在极坐标系中绘制离散数据点，颜色/大小可编码第三维信息。
                  适合展示角度分布和径向分布。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">📊</div>
                <div className="font-semibold text-slate-800 mb-1">极坐标柱状图</div>
                <div className="text-xs text-slate-600">
                  环形柱状图，柱子高度表示数值大小。
                  适合展示不同方向/时间段的数据对比。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🕸️</div>
                <div className="font-semibold text-slate-800 mb-1">雷达图</div>
                <div className="text-xs text-slate-600">
                  也称蜘蛛图，用于比较多个维度的数据。
                  每个维度是一个轴，数值映射为距中心的距离。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🌀</div>
                <div className="font-semibold text-slate-800 mb-1">极坐标等高线</div>
                <div className="text-xs text-slate-600">
                  在极坐标系中绘制二维函数的等高线。
                  适合展示具有旋转对称性的函数。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">✨</div>
                <div className="font-semibold text-slate-800 mb-1">生成艺术</div>
                <div className="text-xs text-slate-600">
                  利用极坐标的对称性和周期性，创作几何艺术作品。
                  通过参数调整产生无限变化。
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Python代码文件 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📂</span>
              Python代码文件
            </h2>
            <p className="text-slate-600 text-sm mb-3">
              本章内容对应以下Jupyter Notebook代码文件：
            </p>
            <div className="grid md:grid-cols-2 gap-2 text-sm">
              {Array.from({ length: 9 }, (_, i) => i + 1).map(num => (
                <div key={num} className="flex items-center gap-2 text-slate-700">
                  <code className="bg-slate-100 px-2 py-1 rounded text-xs">
                    BK_2_Ch09_{num.toString().padStart(2, '0')}.ipynb
                  </code>
                  <span>小节 9.{num}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-purple-50 rounded text-sm text-purple-800">
              📁 代码位置：<code className="bg-purple-100 px-1 rounded">books/Book2_Beauty-of-Data-Visualization/Book2_Ch09_Python_Codes/</code>
            </div>
          </div>
        </section>

        {/* 延伸阅读 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">📖 延伸阅读</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-900">数学基础</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• 极坐标与笛卡尔坐标的转换</li>
                  <li>• 极坐标下的微积分</li>
                  <li>• 经典极坐标曲线（玫瑰线、心形线、螺旋线）</li>
                  <li>• 黄金螺旋与斐波那契数列</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-900">实际应用</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• 气象学：风向风速玫瑰图</li>
                  <li>• 生物学：花瓣排列的数学规律</li>
                  <li>• 物理学：天线辐射方向图</li>
                  <li>• 设计学：对称图案生成</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 9: 极坐标系</p>
          <p className="mt-1 text-slate-400 italic">&quot;Nature uses only the longest threads to weave her patterns.&quot; — Richard Feynman</p>
        </footer>
      </main>
    </div>
  );
}
