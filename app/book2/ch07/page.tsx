import Link from 'next/link';
import MatplotlibScatterDemo from '@/components/book2/MatplotlibScatterDemo';
import SeabornIrisScatter from '@/components/book2/SeabornIrisScatter';
import ConvexHullVisualizer from '@/components/book2/ConvexHullVisualizer';
import GapminderBubbleChart from '@/components/book2/GapminderBubbleChart';
import NormalDistribution68Rule from '@/components/book2/NormalDistribution68Rule';
import MonteCarloAnimator from '@/components/book2/MonteCarloAnimator';

export default function Chapter07() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第07章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">散点图</h1>
          <p className="text-2xl text-indigo-100 mb-2">Scatter Plots · 数据分布的直观展示</p>
          <p className="text-indigo-200">从基础到高级，掌握matplotlib、seaborn、plotly三大工具</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch06" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch06 颜色映射</span>
          </Link>
          <Link href="/book2/ch08" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <span>Ch08 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border-l-4 border-indigo-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-indigo-900 mb-3">📊 章节概览</h2>
          <p className="text-indigo-800 leading-relaxed mb-4">
            散点图是最基础也最重要的数据可视化方法之一。本章系统学习三大Python可视化库的散点图绘制方法，
            并通过鸢尾花数据集、正态分布、蒙特卡洛方法等实际案例，掌握散点图的应用技巧。
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white rounded-lg p-3">
              <div className="font-bold text-blue-700 mb-1">📐 Matplotlib</div>
              <div className="text-slate-600">基础散点图、网格与随机分布</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-bold text-purple-700 mb-1">🌺 Seaborn</div>
              <div className="text-slate-600">高级API、自动配色与分组</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-bold text-pink-700 mb-1">📈 Plotly</div>
              <div className="text-slate-600">交互式气泡图与动态探索</div>
            </div>
          </div>
        </div>

        {/* 7.1 Matplotlib散点图 */}
        <section className="mb-16">
          <MatplotlibScatterDemo />
        </section>

        {/* 7.2 Seaborn鸢尾花散点图 */}
        <section className="mb-16">
          <SeabornIrisScatter />
        </section>

        {/* 7.3 凸包可视化 */}
        <section className="mb-16">
          <ConvexHullVisualizer />
        </section>

        {/* 7.5 Gapminder气泡图 */}
        <section className="mb-16">
          <GapminderBubbleChart />
        </section>

        {/* 7.6 正态分布68-95-99.7法则 */}
        <section className="mb-16">
          <NormalDistribution68Rule />
        </section>

        {/* 7.7 蒙特卡洛估算圆周率 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-red-500 p-6 mb-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-red-800 mb-2">7.7 估算圆周率：蒙特卡洛方法</h3>
            <p className="text-red-700">通过随机撒点统计估算π的值，观察收敛过程</p>
          </div>
          <MonteCarloAnimator />
        </section>

        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📚 章节总结</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">工具对比</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>Matplotlib</strong>：基础灵活，适合科学绘图</li>
                  <li>✓ <strong>Seaborn</strong>：高级API，自动配色和样式</li>
                  <li>✓ <strong>Plotly</strong>：交互式，适合探索性分析</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">可视化编码</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>位置（x, y）</strong>：主要数据维度</li>
                  <li>✓ <strong>颜色（hue）</strong>：分类或连续变量</li>
                  <li>✓ <strong>大小（size）</strong>：数值大小</li>
                  <li>✓ <strong>形状（marker）</strong>：分类标签</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 7: 散点图</p>
        </footer>
      </main>
    </div>
  );
}
