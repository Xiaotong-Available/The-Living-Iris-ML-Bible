import Link from 'next/link';
import RGBPlaneVisualizer from '@/components/book2/RGBPlaneVisualizer';
import RGB3DVisualizer from '@/components/book2/RGB3DVisualizer';
import RGBSliceVisualizer from '@/components/book2/RGBSliceVisualizer';
import HSVPolarVisualizer from '@/components/book2/HSVPolarVisualizer';
import HSVUniformVisualizer from '@/components/book2/HSVUniformVisualizer';
import ColorPickerLab from '@/components/book2/ColorPickerLab';
import RGBCubeExplorer from '@/components/book2/RGBCubeExplorer';

export default function Chapter05() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-lime-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第05章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">色彩空间</h1>
          <p className="text-2xl text-emerald-100 mb-2">Color Space · RGB与HSV色彩空间可视化</p>
          <p className="text-emerald-200">从平面到三维，从切片到极坐标，全方位理解色彩空间的数学结构</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book2/ch04" 
            className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch04 装饰</span>
          </Link>
          <Link 
            href="/book2/ch06" 
            className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch06 颜色映射</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-emerald-50 to-lime-50 border-l-4 border-emerald-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-emerald-900 mb-3">🎨 章节概览</h2>
          <p className="text-emerald-800 leading-relaxed mb-4">
            本章深入探讨两种核心色彩空间：<strong>RGB（红绿蓝）</strong>和<strong>HSV（色调-饱和度-明度）</strong>。
            通过平面散点图、三维散点图、切片可视化和极坐标展示，从多个维度理解色彩空间的数学结构。
            这是数据可视化、计算机图形学和机器学习中色彩处理的理论基础。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🔲</div>
              <div className="font-semibold text-emerald-900">RGB色彩空间</div>
              <div className="text-sm text-emerald-700">三维立方体 [0,1]³ · 平面+立体+切片</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎡</div>
              <div className="font-semibold text-emerald-900">HSV色彩空间</div>
              <div className="text-sm text-emerald-700">圆柱坐标系 · 极坐标+均匀散点</div>
            </div>
          </div>
        </div>

        {/* 革命性交互组件：色彩实验室 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-100 via-pink-100 to-orange-100 border-4 border-purple-400 rounded-2xl p-8 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">🚀</span>
              <div>
                <h2 className="text-3xl font-bold text-purple-900">革命性交互体验</h2>
                <p className="text-purple-700">通过直接操作理解RGB与HSV色彩空间的转换关系</p>
              </div>
            </div>
            <div className="bg-white/70 p-4 rounded-lg">
              <p className="text-purple-800 font-semibold">
                💡 <strong>学习目标</strong>：在画布上直接取色，实时观察RGB和HSV数值的变化，
                体验两种色彩空间的本质差异。通过"做中学"建立色彩空间的直觉理解。
              </p>
            </div>
          </div>
          <ColorPickerLab />
        </section>

        {/* 第一部分：RGB色彩空间 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-red-50 via-green-50 to-blue-50 rounded-2xl p-6 mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-3">第一部分：RGB色彩空间可视化</h2>
            <p className="text-slate-700">
              RGB色彩空间是加法混色模型，由红（Red）、绿（Green）、蓝（Blue）三个颜色通道组成，
              构成一个单位立方体 [0,1]³。立方体的8个顶点对应8种基本颜色，6个面分为鲜亮面和暗淡面。
            </p>
          </div>

          {/* 5.1 RGB平面散点图 */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                5.1
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-800">平面散点展示RGB色彩空间</h3>
                <p className="text-slate-600">2D Scatter Plots · RGB立方体的6个平面</p>
              </div>
            </div>
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-blue-900">
                通过固定一个颜色通道（R、G或B），可以得到二维平面切片。
                立方体有6个面：当固定值为0时得到<strong>暗淡面</strong>（无该颜色分量），
                当固定值为1时得到<strong>鲜亮面</strong>（全该颜色分量）。
                这6个平面完整描述了RGB立方体的外表面。
              </p>
            </div>
            <RGBPlaneVisualizer />
          </div>

          {/* 5.2 RGB三维散点图 */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                5.2
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-800">三维空间散点展示RGB色彩空间</h3>
                <p className="text-slate-600">3D Scatter Plots · RGB立方体的立体可视化</p>
              </div>
            </div>
            <div className="mb-6 p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <p className="text-purple-900">
                在三维空间中完整展示RGB色彩立方体。可以选择显示<strong>鲜亮三面</strong>（至少有一个通道为1）、
                <strong>暗淡三面</strong>（至少有一个通道为0）或<strong>稀疏采样</strong>（完整立方体）。
                通过调整视角（elevation和azimuth），可以从不同角度观察立方体的结构。
              </p>
            </div>
            <RGB3DVisualizer />
          </div>

          {/* RGB立方体探索器（增强理解） */}
          <div className="mb-16">
            <div className="p-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl border-l-4 border-cyan-500 mb-6">
              <h4 className="font-semibold text-cyan-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">🎮</span>
                交互增强：RGB立方体探索器
              </h4>
              <p className="text-cyan-800">
                通过点击8个顶点，直观理解RGB色彩空间的结构。开启自动旋转，从不同角度观察立方体。
                这是对5.2节三维散点图的交互增强版本。
              </p>
            </div>
            <RGBCubeExplorer />
          </div>

          {/* 5.3 RGB切片可视化 */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                5.3
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-800">切豆腐展示RGB色彩空间内部</h3>
                <p className="text-slate-600">Slicing Visualization · 切片展示内部结构</p>
              </div>
            </div>
            <div className="mb-6 p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
              <p className="text-orange-900">
                "切豆腐"是一种直观的内部结构可视化方法。通过固定一个颜色通道在不同数值（0, 0.2, 0.4, 0.6, 0.8, 1.0），
                可以得到6个平行切片，展示RGB色彩空间从内到外的渐变过程。
                这种方法类似于医学影像中的CT扫描，可以"透视"立方体内部。
              </p>
            </div>
            <RGBSliceVisualizer />
          </div>
        </section>

        {/* 第二部分：HSV色彩空间 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50 rounded-2xl p-6 mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-3">第二部分：HSV色彩空间可视化</h2>
            <p className="text-slate-700">
              HSV色彩空间使用<strong>圆柱坐标系</strong>表示颜色，更符合人类对颜色的直觉认知。
              色调（Hue）对应极角（0-360°），饱和度（Saturation）对应极径（0-1），
              明度（Value）控制整体亮度（0-1）。HSV空间在色彩选择器、图像处理中广泛应用。
            </p>
          </div>

          {/* 5.4 HSV极坐标 */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                5.4
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-800">HSV色彩空间：极坐标网格</h3>
                <p className="text-slate-600">Polar Grid · 规则网格采样</p>
              </div>
            </div>
            <div className="mb-6 p-4 bg-pink-50 rounded-lg border-l-4 border-pink-500">
              <p className="text-pink-900">
                使用<strong>极坐标规则网格</strong>采样HSV色彩空间。
                径向（饱和度）和角向（色调）都采用均匀网格，生成 num_r × num_theta 个散点。
                通过调整明度（Value），可以观察从亮到暗的色彩变化。
                这种方法类似于 <code className="bg-pink-200 px-1 rounded">np.meshgrid()</code> 在极坐标下的应用。
              </p>
            </div>
            <HSVPolarVisualizer />
          </div>

          {/* 5.5 HSV均匀散点 */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                5.5
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-800">HSV色彩空间：均匀散点</h3>
                <p className="text-slate-600">Uniform Distribution · 视觉均匀采样</p>
              </div>
            </div>
            <div className="mb-6 p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <p className="text-green-900">
                为了避免极坐标网格在中心区域过密、边缘区域过疏的问题，
                使用<strong>均匀散点分布</strong>：每层散点数量与半径成正比（n = r × num_n）。
                这样可以实现视觉上的均匀分布，更好地展示色彩空间的完整结构。
                与5.4的极坐标网格相比，这种方法更适合打印和展示。
              </p>
            </div>
            <HSVUniformVisualizer />
          </div>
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
                <h3 className="font-semibold text-slate-800 mb-2">RGB色彩空间（加法混色）</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>三维立方体</strong> [0,1]³，8个顶点对应基本颜色</li>
                  <li>✓ <strong>6个面</strong>：3个鲜亮面 + 3个暗淡面</li>
                  <li>✓ <strong>平面切片</strong>：固定一个通道观察其他两个</li>
                  <li>✓ <strong>切豆腐</strong>：多层切片展示内部结构</li>
                  <li>✓ 应用：显示器、数码相机、图像存储</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">HSV色彩空间（感知模型）</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>圆柱坐标系</strong>：Hue × Saturation × Value</li>
                  <li>✓ <strong>Hue（色调）</strong>：极角 [0°, 360°]，色相环</li>
                  <li>✓ <strong>Saturation（饱和度）</strong>：极径 [0, 1]，纯度</li>
                  <li>✓ <strong>Value（明度）</strong>：[0, 1]，亮度</li>
                  <li>✓ 应用：色彩选择器、图像分割、物体识别</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-emerald-50 rounded-lg border-l-4 border-emerald-500">
              <p className="text-emerald-900 text-sm">
                <strong>💡 核心洞察</strong>：RGB空间适合硬件表示（显示器RGB像素），
                HSV空间更符合人类感知（"红色"、"浅粉"等描述）。
                在计算机视觉中，HSV常用于颜色分割（如肤色检测），因为Hue对光照变化更鲁棒。
              </p>
            </div>
          </div>
        </section>

        {/* 色彩空间对比 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔄</span>
              RGB ↔ HSV 转换
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-slate-700 mb-2">RGB → HSV</h3>
                <div className="bg-slate-50 p-3 rounded text-xs font-mono space-y-1">
                  <div>V = max(R, G, B)</div>
                  <div>S = (V - min(R,G,B)) / V  (if V ≠ 0)</div>
                  <div>H = f(R, G, B)  (分段函数)</div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-700 mb-2">HSV → RGB</h3>
                <div className="bg-slate-50 p-3 rounded text-xs font-mono space-y-1">
                  <div>C = V × S</div>
                  <div>X = C × (1 - |((H/60) mod 2) - 1|)</div>
                  <div>m = V - C</div>
                  <div>(R,G,B) = (R&apos;+m, G&apos;+m, B&apos;+m)</div>
                </div>
              </div>
            </div>
            <div className="mt-4 text-sm text-slate-600">
              Python实现：<code className="bg-slate-100 px-2 py-0.5 rounded">import colorsys</code> 
              提供 <code className="bg-slate-100 px-2 py-0.5 rounded">hsv_to_rgb()</code> 和 
              <code className="bg-slate-100 px-2 py-0.5 rounded">rgb_to_hsv()</code> 函数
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
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch05_01.ipynb</code>
                <span>平面散点展示RGB色彩空间（6张图）</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch05_02.ipynb</code>
                <span>三维空间散点展示RGB色彩空间（10张图）</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch05_03.ipynb</code>
                <span>切豆腐展示RGB色彩空间内部（3张大图）</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch05_04.ipynb</code>
                <span>HSV色彩空间，极坐标（7张图）</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded text-xs">BK_2_Ch05_05.ipynb</code>
                <span>HSV色彩空间，均匀散点（7张图）</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded text-sm text-blue-800">
              📁 代码位置：<code className="bg-blue-100 px-1 rounded">books/Book2_Beauty-of-Data-Visualization/Book2_Ch05_Python_Codes/</code>
              <div className="mt-2 text-xs">
                总计 <strong>33张图片</strong>，完整展示两种色彩空间的结构
              </div>
            </div>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              实际应用场景
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <h3 className="font-semibold text-purple-900 mb-2">RGB色彩空间</h3>
                <ul className="space-y-1 text-sm text-purple-800">
                  <li>• 显示器和投影仪（RGB像素）</li>
                  <li>• 数码相机传感器（Bayer滤镜）</li>
                  <li>• 图像文件存储（JPEG, PNG）</li>
                  <li>• Web颜色（#RRGGBB）</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h3 className="font-semibold text-pink-900 mb-2">HSV色彩空间</h3>
                <ul className="space-y-1 text-sm text-pink-800">
                  <li>• 图像编辑软件的色彩选择器</li>
                  <li>• 计算机视觉中的颜色分割</li>
                  <li>• 物体跟踪（如肤色检测）</li>
                  <li>• 图像增强和调色</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 5: 色彩空间</p>
          <p className="mt-1 text-slate-400 italic">&quot;Color is a power which directly influences the soul.&quot; — Wassily Kandinsky</p>
        </footer>
      </main>
    </div>
  );
}
