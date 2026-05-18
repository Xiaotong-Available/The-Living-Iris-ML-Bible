import Link from 'next/link';
import LineGranularityLab from '@/components/book2/LineGranularityLab';
import StepFunctionDemo from '@/components/book2/StepFunctionDemo';
import StemPlotDemo from '@/components/book2/StemPlotDemo';
import ReferenceLinesDemo from '@/components/book2/ReferenceLinesDemo';
import MaskDemo from '@/components/book2/MaskDemo';
import IntersectionDemo from '@/components/book2/IntersectionDemo';
import GenerativeArtAnimator from '@/components/book2/GenerativeArtAnimator';

export default function Chapter08() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第08章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">线图</h1>
          <p className="text-2xl text-emerald-100 mb-2">Line Plots · 连续数据的可视化</p>
          <p className="text-emerald-200">从基础到艺术创作，掌握线图的12种技法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch07" className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch07 散点图</span>
          </Link>
          <Link href="/book2/ch09" className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold">
            <span>Ch09 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-emerald-900 mb-3">📈 章节概览</h2>
          <p className="text-emerald-800 leading-relaxed mb-4">
            线图是展示连续数据变化趋势的最佳工具。本章系统讲解线图的12种高级技法，
            包括颗粒度控制、阶跃图、火柴梗图、参考线、面具、交点标注、极值标记、
            色谱着色、分段渲染、网格绘制，以及用线条创作生成艺术。
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">📊</div>
              <div className="font-semibold text-emerald-900">基础技法</div>
              <div className="text-sm text-emerald-700">颗粒度、阶跃、火柴梗</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎯</div>
              <div className="font-semibold text-emerald-900">增强标注</div>
              <div className="text-sm text-emerald-700">参考线、交点、极值</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎨</div>
              <div className="font-semibold text-emerald-900">视觉编码</div>
              <div className="text-sm text-emerald-700">面具、色谱、分段渲染</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">✨</div>
              <div className="font-semibold text-emerald-900">生成艺术</div>
              <div className="text-sm text-emerald-700">网格、三角形、创意线条</div>
            </div>
          </div>
        </div>

        {/* 8.1 线图颗粒度 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-6 mb-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-blue-800 mb-2">8.1 平面线图颗粒度</h3>
            <p className="text-blue-700">控制采样密度，理解Nyquist-Shannon采样定理</p>
          </div>
          <LineGranularityLab />
        </section>

        {/* 8.2 阶跃函数 */}
        <section className="mb-16">
          <StepFunctionDemo />
        </section>

        {/* 8.3 火柴梗图 */}
        <section className="mb-16">
          <StemPlotDemo />
        </section>

        {/* 8.4 参考线 */}
        <section className="mb-16">
          <ReferenceLinesDemo />
        </section>

        {/* 8.5 面具mask */}
        <section className="mb-16">
          <MaskDemo />
        </section>

        {/* 8.6 交点标注 */}
        <section className="mb-16">
          <IntersectionDemo />
        </section>

        {/* 8.11-8.12 生成艺术 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-teal-50 to-emerald-50 border-l-4 border-teal-500 p-6 mb-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-teal-800 mb-2">8.11-8.12 生成艺术：用线条创作几何艺术</h3>
            <p className="text-teal-700">观察算法驱动的艺术创作过程，理解参数化设计</p>
          </div>
          <GenerativeArtAnimator />
        </section>

        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📚 章节总结</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">基础线图技法</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>颗粒度控制</strong>：调整采样点数</li>
                  <li>✓ <strong>阶跃图</strong>：离散值的连续展示</li>
                  <li>✓ <strong>火柴梗图</strong>：突出每个数据点</li>
                  <li>✓ <strong>参考线</strong>：标记关键值</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">高级标注技法</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>面具选择</strong>：条件筛选数据</li>
                  <li>✓ <strong>交点标注</strong>：曲线交叉点</li>
                  <li>✓ <strong>极值标记</strong>：最大/最小值</li>
                  <li>✓ <strong>色谱编码</strong>：多曲线区分</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">艺术创作</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>分段渲染</strong>：不同区间不同样式</li>
                  <li>✓ <strong>网格绘制</strong>：规则图案</li>
                  <li>✓ <strong>几何艺术</strong>：三角形生成</li>
                  <li>✓ <strong>生成艺术</strong>：创意线条作品</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-emerald-50 rounded-lg border-l-4 border-emerald-500">
              <p className="text-emerald-900 text-sm">
                <strong>💡 核心洞察</strong>：
                线图不仅是数据可视化工具，更是艺术创作媒介。通过12种技法的组合运用，
                可以创造出既科学严谨又视觉震撼的作品。从函数可视化到生成艺术，
                线图展现了数学与美学的完美结合。
              </p>
            </div>
          </div>
        </section>

        {/* 关键函数速查 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💻</span>
              关键函数速查表
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">基础绘图</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.plot(x, y, linewidth, linestyle, color)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.step(x, y, where=&apos;pre&apos;|&apos;post&apos;|&apos;mid&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.stem(x, y, linefmt, markerfmt, basefmt)
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">标注增强</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.axhline(y, color, linestyle, linewidth)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.axvline(x, color, linestyle, linewidth)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.annotate(text, xy, xytext, arrowprops)
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">高级技法</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    mask = (condition)
                    <br/>
                    y[mask] = value
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    cmap = plt.get_cmap(&apos;viridis&apos;)
                    <br/>
                    colors = cmap(np.linspace(0, 1, n))
                  </div>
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
              {Array.from({ length: 12 }, (_, i) => i + 1).map(num => (
                <div key={num} className="flex items-center gap-2 text-slate-700">
                  <code className="bg-slate-100 px-2 py-1 rounded text-xs">
                    BK_2_Ch08_{num.toString().padStart(2, '0')}.ipynb
                  </code>
                  <span>小节 8.{num}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-emerald-50 rounded text-sm text-emerald-800">
              📁 代码位置：<code className="bg-emerald-100 px-1 rounded">books/Book2_Beauty-of-Data-Visualization/Book2_Ch08_Python_Codes/</code>
            </div>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              线图应用场景
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">📈</div>
                <div className="font-semibold text-slate-800 mb-1">时间序列</div>
                <div className="text-xs text-slate-600">
                  股票价格、气温变化、网站流量等随时间变化的数据
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">📐</div>
                <div className="font-semibold text-slate-800 mb-1">函数可视化</div>
                <div className="text-xs text-slate-600">
                  数学函数、物理曲线、工程模拟结果的图形展示
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🔬</div>
                <div className="font-semibold text-slate-800 mb-1">科学实验</div>
                <div className="text-xs text-slate-600">
                  实验测量数据、传感器读数、信号处理结果
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">💹</div>
                <div className="font-semibold text-slate-800 mb-1">趋势分析</div>
                <div className="text-xs text-slate-600">
                  市场趋势、用户增长、性能指标的变化趋势
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🎨</div>
                <div className="font-semibold text-slate-800 mb-1">生成艺术</div>
                <div className="text-xs text-slate-600">
                  算法艺术、几何图案、参数化设计作品
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🔄</div>
                <div className="font-semibold text-slate-800 mb-1">比较分析</div>
                <div className="text-xs text-slate-600">
                  多条曲线对比、AB测试结果、模型性能比较
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 8: 线图</p>
          <p className="mt-1 text-slate-400 italic">&quot;Simplicity is the ultimate sophistication.&quot; — Leonardo da Vinci</p>
        </footer>
      </main>
    </div>
  );
}
