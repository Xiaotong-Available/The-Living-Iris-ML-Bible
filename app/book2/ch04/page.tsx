import Link from 'next/link';
import SpineCustomizer from '@/components/book2/SpineCustomizer';
import GridCustomizer from '@/components/book2/GridCustomizer';
import AxisCustomizer from '@/components/book2/AxisCustomizer';
import LogScaleExplorer from '@/components/book2/LogScaleExplorer';
import AnnotationDemo from '@/components/book2/AnnotationDemo';
import View3DExplorer from '@/components/book2/View3DExplorer';

export default function Chapter04() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-green-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第04章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">装饰</h1>
          <p className="text-2xl text-green-100 mb-2">Visual Decoration · 图表装饰与美化</p>
          <p className="text-green-200">掌握Matplotlib图脊、网格、轴、标注和三维视角控制</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book2/ch03" 
            className="text-green-600 hover:text-green-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch03 布局</span>
          </Link>
          <Link 
            href="/book2/ch05" 
            className="text-green-600 hover:text-green-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch05 色彩空间</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-green-900 mb-3">📐 章节概览</h2>
          <p className="text-green-800 leading-relaxed mb-4">
            本章深入探讨Matplotlib图表的装饰与美化技巧，包括图脊（spines）的显示与位置控制、
            网格（grid）的样式设定、坐标轴（axis）的刻度与标签格式化、对数坐标系的应用、
            标题与图例的布局，以及三维图形的视角调整。这些技能是创建专业级科学可视化的基础。
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🖼️</div>
              <div className="font-semibold text-green-900">图脊与网格</div>
              <div className="text-sm text-green-700">控制边框和背景网格</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">📊</div>
              <div className="font-semibold text-green-900">轴与坐标系</div>
              <div className="text-sm text-green-700">刻度、标签和对数坐标</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🔮</div>
              <div className="font-semibold text-green-900">标注与视角</div>
              <div className="text-sm text-green-700">标题、图例和3D视角</div>
            </div>
          </div>
        </div>

        {/* 4.1 修改图脊 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              4.1
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-800">修改图脊</h2>
              <p className="text-slate-600">Spines Customization · 控制图表边框的显示与样式</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <p className="text-blue-900">
              <strong>图脊（Spines）</strong>是图表的四条边框线（top、right、bottom、left）。
              通过控制图脊的可见性、位置、颜色和样式，可以创建简洁的科学图表，
              例如将底部和左侧图脊移至坐标原点，形成笛卡尔坐标系。
            </p>
          </div>
          <SpineCustomizer />
        </section>

        {/* 4.2 修改网格 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              4.2
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-800">修改网格</h2>
              <p className="text-slate-600">Grid Customization · 调整背景网格的样式和层级</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
            <p className="text-green-900">
              <strong>网格（Grid）</strong>分为主网格（major grid）和次网格（minor grid）。
              主网格对应主刻度线，次网格对应次刻度线。通过<code className="bg-green-200 px-1 rounded">set_axisbelow(True)</code>
              可将网格置于曲线下方，避免遮挡数据。还可以自定义网格颜色、线型和背景色。
            </p>
          </div>
          <GridCustomizer />
        </section>

        {/* 4.3 修改图轴 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              4.3
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-800">修改图轴</h2>
              <p className="text-slate-600">Axis Customization · 刻度、标签和格式化器</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
            <p className="text-purple-900">
              <strong>坐标轴（Axis）</strong>包括刻度线（ticks）和刻度标签（tick labels）。
              可以控制刻度的位置（bottom/top/both）、方向（in/out/inout）、长度和颜色。
              使用格式化器（Formatter）可以自定义标签格式，例如显示为π的倍数、保留小数位数等。
            </p>
          </div>
          <AxisCustomizer />
        </section>

        {/* 4.4 对数坐标 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              4.4
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-800">对数坐标</h2>
              <p className="text-slate-600">Logarithmic Scale · 处理跨度大的数据</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-indigo-50 rounded-lg border-l-4 border-indigo-500">
            <p className="text-indigo-900">
              <strong>对数坐标系</strong>将数值以对数尺度显示，适合展示跨越多个数量级的数据（如0.001到1000）。
              可以设置单轴对数（半对数图）或双轴对数（双对数图）。指数函数在半对数图中显示为直线，
              幂函数在双对数图中显示为直线。
            </p>
          </div>
          <LogScaleExplorer />
        </section>

        {/* 4.5 标注 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              4.5
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-800">标注</h2>
              <p className="text-slate-600">Annotations · 标题、轴标签和图例</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-pink-50 rounded-lg border-l-4 border-pink-500">
            <p className="text-pink-900">
              <strong>标注（Annotations）</strong>包括标题（title）、轴标签（xlabel/ylabel）和图例（legend）。
              可以控制标题的对齐方式（left/center/right）、支持多行标题、设置轴标签的位置，
              以及调整图例的位置（upper right/best等）。这些元素让图表更具可读性和专业性。
            </p>
          </div>
          <AnnotationDemo />
        </section>

        {/* 4.6 三维视角 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              4.6
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-800">三维视角</h2>
              <p className="text-slate-600">3D View Angles · Elevation和Azimuth</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-cyan-50 rounded-lg border-l-4 border-cyan-500">
            <p className="text-cyan-900">
              <strong>三维视角</strong>通过<code className="bg-cyan-200 px-1 rounded">view_init(elev, azim)</code>控制。
              <strong>Elevation（仰角）</strong>控制垂直视角（-90°到90°），0°为水平视角，90°为俯视。
              <strong>Azimuth（方位角）</strong>控制水平旋转角度（0°到360°）。
              原文展示了13×13=169个视角组合，帮助理解三维曲面的完整形状。
            </p>
          </div>
          <View3DExplorer />
        </section>

        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-3xl">📚</span>
              章节总结
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">核心技能</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ 图脊的显示/隐藏和位置控制</li>
                  <li>✓ 网格的主次分级和层级管理</li>
                  <li>✓ 刻度和标签的格式化</li>
                  <li>✓ 对数坐标系的应用场景</li>
                  <li>✓ 标题、标签和图例的布局</li>
                  <li>✓ 三维图形的视角调整</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">关键函数</h3>
                <ul className="space-y-1 text-slate-700 text-sm font-mono">
                  <li>• ax.spines[&apos;top&apos;].set_visible(False)</li>
                  <li>• ax.grid(which=&apos;major&apos;, linestyle=&apos;-&apos;)</li>
                  <li>• ax.tick_params(direction=&apos;in&apos;)</li>
                  <li>• ax.set_xscale(&apos;log&apos;)</li>
                  <li>• ax.set_xlabel(&apos;X&apos;, loc=&apos;left&apos;)</li>
                  <li>• ax.view_init(elev=30, azim=45)</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
              <p className="text-amber-900 text-sm">
                <strong>💡 学习建议</strong>：装饰是让图表从"能看"变为"好看"的关键步骤。
                建议先掌握基础的图脊和网格控制，再深入学习刻度格式化和对数坐标。
                三维视角需要多次实验才能找到最佳角度，可以使用原文提供的视角矩阵作为参考。
              </p>
            </div>
          </div>
        </section>

        {/* Python代码参考 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💻</span>
              Python代码参考
            </h2>
            <p className="text-slate-600 text-sm mb-3">
              本章内容对应以下Jupyter Notebook代码文件：
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">Bk_2_Ch04_01.ipynb</code>
                <span>修改图脊（18个示例）</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">Bk_2_Ch04_02.ipynb</code>
                <span>修改网格（6个示例）</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">Bk_2_Ch04_03.ipynb</code>
                <span>修改图轴（18个示例）</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">Bk_2_Ch04_04.ipynb</code>
                <span>对数坐标（4种组合）</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">Bk_2_Ch04_05.ipynb</code>
                <span>标注（6个示例）</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">Bk_2_Ch04_06.ipynb</code>
                <span>三维视角（169个视角矩阵）</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded text-sm text-blue-800">
              📁 代码位置：<code className="bg-blue-100 px-1 rounded">books/Book2_Beauty-of-Data-Visualization/Book2_Ch04_Python_Codes/</code>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 4: 装饰</p>
          <p className="mt-1 text-slate-400 italic">&quot;Details matter, it&apos;s worth waiting to get it right.&quot; — Steve Jobs</p>
        </footer>
      </main>
    </div>
  );
}
