import Link from 'next/link';
import ColormapExplorer from '@/components/book2/ColormapExplorer';
import Surface3DColormap from '@/components/book2/Surface3DColormap';
import ContourColormap from '@/components/book2/ContourColormap';
import ColormapIn3DSpace from '@/components/book2/ColormapIn3DSpace';
import CustomColormapBuilder from '@/components/book2/CustomColormapBuilder';
import HeatmapColormapDemo from '@/components/book2/HeatmapColormapDemo';
import ColormapLab from '@/components/book2/ColormapLab';

export default function Chapter06() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-violet-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-violet-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第06章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">颜色映射</h1>
          <p className="text-2xl text-violet-100 mb-2">Colormap · 数值到颜色的映射艺术</p>
          <p className="text-violet-200">从基础色谱到自定义设计，掌握数据可视化的色彩语言</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book2/ch05" 
            className="text-violet-600 hover:text-violet-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch05 色彩空间</span>
          </Link>
          <Link 
            href="/book2/ch07" 
            className="text-violet-600 hover:text-violet-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch07 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-violet-50 to-purple-50 border-l-4 border-violet-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-violet-900 mb-3">🎨 章节概览</h2>
          <p className="text-violet-800 leading-relaxed mb-4">
            颜色映射（Colormap）是数据可视化的核心工具，它定义了从数值到颜色的映射规则。
            Matplotlib提供178个内置色谱，涵盖顺序型、发散型、循环型等多种类型。
            本章将系统学习色谱的选择、应用、空间位置分析，以及如何创建自定义色谱。
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">📚</div>
              <div className="font-semibold text-violet-900">基础知识</div>
              <div className="text-sm text-violet-700">178个内置色谱 · 数值映射</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🔬</div>
              <div className="font-semibold text-violet-900">空间分析</div>
              <div className="text-sm text-violet-700">RGB/HSV色彩空间轨迹</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎨</div>
              <div className="font-semibold text-violet-900">自定义设计</div>
              <div className="text-sm text-violet-700">LinearSegmentedColormap</div>
            </div>
          </div>
        </div>

        {/* 革命性交互组件：色谱实验室 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-100 via-pink-100 to-orange-100 border-4 border-purple-400 rounded-2xl p-8 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">🚀</span>
              <div>
                <h2 className="text-3xl font-bold text-purple-900">革命性交互体验</h2>
                <p className="text-purple-700">通过直接操作理解色谱-数据匹配原则</p>
              </div>
            </div>
            <div className="bg-white/70 p-4 rounded-lg">
              <p className="text-purple-800 font-semibold">
                💡 <strong>学习目标</strong>：在实验室中切换数据类型和色谱，实时观察适配性评分和智能建议。
                通过"做中学"建立色谱选择的直觉，理解为什么某些组合有效，某些会产生误导。
              </p>
            </div>
          </div>
          <ColormapLab />
        </section>

        {/* 6.1 颜色映射基础 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              6.1
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-800">颜色映射基础</h3>
              <p className="text-slate-600">Matplotlib Colormaps · 178个内置色谱</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <p className="text-blue-900">
              Matplotlib提供了丰富的内置色谱库，包括<strong>Sequential（顺序型）</strong>、
              <strong>Diverging（发散型）</strong>、<strong>Cyclic（循环型）</strong>等多种类型。
              每种色谱都有其特定的应用场景和感知特性。理解色谱的分类和使用方法是数据可视化的基础技能。
            </p>
          </div>
          <ColormapExplorer />
        </section>

        {/* 6.2 三维曲面色谱 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              6.2
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-800">用指定色谱绘制三维网格曲面</h3>
              <p className="text-slate-600">3D Surface · Peaks函数可视化</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
            <p className="text-purple-900">
              使用<code className="bg-purple-200 px-1 rounded">plot_surface()</code>绘制三维曲面时，
              色谱用于编码Z轴（高度）信息。通过<strong>cmap参数</strong>可以指定不同的色谱，
              如RdYlBu、viridis等。还可以通过<strong>cmap + &apos;_r&apos;</strong>翻转色谱方向。
            </p>
          </div>
          <Surface3DColormap />
        </section>

        {/* 6.3 等高线色谱 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              6.3
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-800">用指定色谱绘制等高线</h3>
              <p className="text-slate-600">Contour · 填充与非填充模式</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
            <p className="text-green-900">
              等高线图有两种模式：<strong>contourf()填充模式</strong>展示连续的色彩过渡，
              适合表现温度、高度等连续变量；<strong>contour()非填充模式</strong>只绘制等高线，
              常用于叠加到其他图形上。不同色谱会产生截然不同的视觉效果。
            </p>
          </div>
          <ContourColormap />
        </section>

        {/* 6.4 & 6.5 色谱在色彩空间中的位置 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              6.4
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-800">可视化色谱在色彩空间位置</h3>
              <p className="text-slate-600">RGB & HSV · 色谱轨迹分析</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-cyan-50 rounded-lg border-l-4 border-cyan-500">
            <p className="text-cyan-900">
              每个色谱实际上是RGB立方体或HSV圆柱中的一条<strong>曲线轨迹</strong>。
              通过三维可视化色谱的色号位置，可以理解不同色谱的空间特性：
              <strong>viridis</strong>是感知均匀的轨迹，<strong>rainbow/jet</strong>是绕RGB立方体的螺旋，
              <strong>hsv</strong>是HSV圆柱的完整环形。这种分析有助于理解色谱的感知特性。
            </p>
          </div>
          <ColormapIn3DSpace />
        </section>

        {/* 6.6 自定义色谱 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              6.6
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-800">自定义色谱</h3>
              <p className="text-slate-600">Custom Colormap · LinearSegmentedColormap</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-pink-50 rounded-lg border-l-4 border-pink-500">
            <p className="text-pink-900">
              使用<code className="bg-pink-200 px-1 rounded">LinearSegmentedColormap.from_list()</code>
              可以创建自定义色谱。通过指定<strong>颜色节点</strong>和<strong>位置</strong>，
              系统会自动在节点之间进行线性插值。节点可以均匀分布，也可以不均匀分布。
              不均匀节点的色谱可以强调特定数值范围，如离群值检测。
            </p>
          </div>
          <CustomColormapBuilder />
        </section>

        {/* 6.7 热图应用 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              6.7
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-800">使用自定义色谱绘制热图</h3>
              <p className="text-slate-600">Heatmap · 连续vs离散色谱</p>
            </div>
          </div>
          <div className="mb-6 p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
            <p className="text-orange-900">
              热图（Heatmap）是色谱最常见的应用场景。使用<strong>seaborn.heatmap()</strong>
              可以快速绘制热图。本节对比三种色谱类型：<strong>连续色谱（均匀节点）</strong>适合对称数据，
              <strong>连续色谱（不均匀节点）</strong>强调离群值，<strong>离散色谱</strong>用于区间分类。
              理解这些差异有助于选择合适的色谱。
            </p>
          </div>
          <HeatmapColormapDemo />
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
                <h3 className="font-semibold text-slate-800 mb-2">色谱分类与选择</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>Sequential（顺序型）</strong>：单调递增数据，如温度、高度</li>
                  <li>✓ <strong>Diverging（发散型）</strong>：有中心值的数据，如偏差、相关系数</li>
                  <li>✓ <strong>Cyclic（循环型）</strong>：周期性数据，如角度、时间</li>
                  <li>✓ <strong>Qualitative（定性型）</strong>：分类数据，无顺序关系</li>
                  <li>✓ viridis、plasma为感知均匀色谱，推荐优先使用</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">自定义色谱设计</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>LinearSegmentedColormap</strong>：连续色谱，线性插值</li>
                  <li>✓ <strong>ListedColormap</strong>：离散色谱，直接指定颜色</li>
                  <li>✓ <strong>均匀节点</strong>：颜色均匀分布，适合对称数据</li>
                  <li>✓ <strong>不均匀节点</strong>：强调特定范围，如离群值</li>
                  <li>✓ <strong>循环色谱</strong>：首尾颜色相同，用于周期数据</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-violet-50 rounded-lg border-l-4 border-violet-500">
              <p className="text-violet-900 text-sm">
                <strong>💡 核心洞察</strong>：
                色谱不仅是美学工具，更是<strong>信息编码</strong>的手段。
                好的色谱应该：(1) 感知均匀（数值变化 = 颜色变化），
                (2) 色盲友好（viridis、plasma），
                (3) 打印友好（避免纯黄、纯青），
                (4) 符合直觉（热图用暖色，冷图用冷色）。
              </p>
            </div>
          </div>
        </section>

        {/* 关键API速查 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💻</span>
              关键API速查表
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">获取和使用色谱</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    <div className="text-slate-500">// 获取色谱</div>
                    <div>cmap = plt.get_cmap(&apos;viridis&apos;)</div>
                    <div>color = cmap(0.5)  # RGBA元组</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    <div className="text-slate-500">// 数值归一化</div>
                    <div>from matplotlib.colors import Normalize</div>
                    <div>norm = Normalize(vmin=0, vmax=100)</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    <div className="text-slate-500">// 3D曲面</div>
                    <div>ax.plot_surface(X, Y, Z, cmap=&apos;RdYlBu_r&apos;)</div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">自定义色谱</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    <div className="text-slate-500">// 连续色谱</div>
                    <div>from matplotlib.colors import \\</div>
                    <div>    LinearSegmentedColormap</div>
                    <div>cmap = LinearSegmentedColormap.from_list(</div>
                    <div>    &apos;name&apos;, [&apos;blue&apos;, &apos;white&apos;, &apos;red&apos;])</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    <div className="text-slate-500">// 离散色谱</div>
                    <div>from matplotlib.colors import ListedColormap</div>
                    <div>cmap = ListedColormap([&apos;r&apos;, &apos;g&apos;, &apos;b&apos;])</div>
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
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch06_01.ipynb</code>
                <span>颜色映射基础</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch06_02.ipynb</code>
                <span>三维曲面色谱</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch06_03.ipynb</code>
                <span>等高线色谱</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch06_04.ipynb</code>
                <span>RGB空间分析</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch06_05.ipynb</code>
                <span>HSV空间分析</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch06_06.ipynb</code>
                <span>自定义色谱</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch06_07.ipynb</code>
                <span>热图应用</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-purple-50 rounded text-sm text-purple-800">
              📁 代码位置：<code className="bg-purple-100 px-1 rounded">books/Book2_Beauty-of-Data-Visualization/Book2_Ch06_Python_Codes/</code>
            </div>
          </div>
        </section>

        {/* 最佳实践 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              色谱选择最佳实践
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-amber-900 mb-2">✅ 推荐做法</h3>
                <ul className="space-y-1 text-sm text-amber-800">
                  <li>• 优先使用<strong>viridis、plasma、inferno、magma</strong></li>
                  <li>• 发散数据使用<strong>RdBu_r、coolwarm、seismic</strong></li>
                  <li>• 周期数据使用<strong>twilight、hsv</strong></li>
                  <li>• 分类数据使用<strong>tab10、Set1、Paired</strong></li>
                  <li>• 打印前检查灰度效果（color.rgb_to_hsv）</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-red-900 mb-2">❌ 避免做法</h3>
                <ul className="space-y-1 text-sm text-red-800">
                  <li>• 避免<strong>jet、rainbow</strong>（感知不均匀）</li>
                  <li>• 避免纯黄、纯青（打印时不清晰）</li>
                  <li>• 避免红绿组合（色盲不友好）</li>
                  <li>• 避免过多颜色段（视觉混乱）</li>
                  <li>• 避免深色背景上用深色色谱</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 6: 颜色映射</p>
          <p className="mt-1 text-slate-400 italic">&quot;Color is the keyboard, the eyes are the harmonies, the soul is the piano with many strings.&quot; — Wassily Kandinsky</p>
        </footer>
      </main>
    </div>
  );
}
