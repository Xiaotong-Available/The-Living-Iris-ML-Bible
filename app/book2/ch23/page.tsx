import Link from 'next/link';
import CardioidExplorer from '@/components/book2/CardioidExplorer';
import LissajousCurves from '@/components/book2/LissajousCurves';
import ParametricSurfaces3D from '@/components/book2/ParametricSurfaces3D';

export default function Chapter23() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-rose-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-rose-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">参数曲线与曲面</h1>
          <p className="text-2xl text-rose-100 mb-2">Parametric Curves & Surfaces</p>
          <p className="text-rose-200">从心形线到利萨茹曲线，从球面到环面</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* 心形线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-rose-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">心形线：外摆线的浪漫形态</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>心形线</strong>（Cardioid）因其类似心形的优美曲线而得名。
                它是外摆线（Epicycloid）的特殊情况，当一个圆在另一个同半径圆外滚动时，
                圆上一点的轨迹就是心形线。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                心形线的参数方程为：<br/>
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">
                  x(φ) = 2a(1 ± cos φ)·cos φ, y(φ) = 2a(1 ± cos φ)·sin φ
                </span><br/>
                或<br/>
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">
                  x(φ) = 2a(1 ± sin φ)·cos φ, y(φ) = 2a(1 ± sin φ)·sin φ
                </span>
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                通过改变参数中的三角函数（cos/sin）和符号（+/-），
                可以生成指向上、下、左、右四个方向的心形线变体。
                这种对称性变换展示了参数曲线的灵活性和几何美感。
              </p>
            </div>

            <CardioidExplorer />

            <div className="mt-8 grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-gradient-to-r from-red-50 to-rose-50 rounded-xl">
                <h4 className="font-semibold text-red-900 mb-2">❤️ 几何定义</h4>
                <p className="text-sm text-red-800">
                  半径r的圆在另一个同半径圆外滚动，圆上定点的轨迹。
                  这是外摆线k=1的特殊情况（k为半径比）。
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl">
                <h4 className="font-semibold text-rose-900 mb-2">🔢 数学性质</h4>
                <p className="text-sm text-rose-800">
                  极坐标方程: r = a(1 ± cos θ)<br/>
                  周长: 16a<br/>
                  面积: 6πa²<br/>
                  曲率中心的轨迹也是心形线
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-pink-50 to-fuchsia-50 rounded-xl">
                <h4 className="font-semibold text-pink-900 mb-2">🎙️ 实际应用</h4>
                <p className="text-sm text-pink-800">
                  心形话筒的指向性图案、天线辐射模式、
                  光学焦散现象、声学反射图案等。
                  在音频工程中广泛用于抑制背景噪音。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 利萨茹曲线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-cyan-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">利萨茹曲线：振动的艺术</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>利萨茹曲线</strong>（Lissajous Curves）是两个正弦振动合成的参数曲线。
                当一个质点同时受到x和y方向的简谐振动时，其轨迹就是利萨茹曲线。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                参数方程为：<br/>
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">
                  x(t) = cos(2π·nx·t), y(t) = cos(2π·ny·t + k·π/4/nx)
                </span>
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                其中nx和ny是x和y方向的频率，k是相位参数。
                <strong>频率比nx:ny</strong>决定了曲线的基本形状：
                当频率比为简单整数比（如1:1, 1:2, 2:3）时，曲线是闭合的；
                当频率比为无理数时，曲线永不闭合，会填满整个矩形区域。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>相位差k</strong>控制x和y振动的时间关系。k=0时两个振动同相，
                曲线呈现对角线特征；k变化时，曲线形状连续演变，
                展示了相位对合成运动的影响。
              </p>
            </div>

            <LissajousCurves />

            <div className="mt-8 space-y-6">
              <div className="p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl">
                <h3 className="text-xl font-semibold text-cyan-900 mb-3">🎵 频率比的意义</h3>
                <p className="text-cyan-800 mb-2">
                  利萨茹曲线的形状编码了两个振动的频率关系：
                </p>
                <ul className="text-sm text-cyan-800 space-y-1">
                  <li>• <strong>1:1</strong> - 斜线或椭圆（取决于相位差）</li>
                  <li>• <strong>1:2</strong> - 8字形或抛物线</li>
                  <li>• <strong>2:3</strong> - 三叶草形</li>
                  <li>• <strong>3:4</strong> - 四瓣花形</li>
                  <li>• 一般地，nx:ny曲线在x方向有ny个峰，y方向有nx个峰</li>
                </ul>
              </div>

              <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-900 mb-3">🔬 科学应用</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-2">示波器测试</h4>
                    <p className="text-sm text-blue-700">
                      将两个正弦信号分别输入示波器的X和Y通道，
                      屏幕上显示的利萨茹图形可以快速判断两个信号的频率比和相位差。
                      这是电子工程中常用的频率比较和相位测量方法。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-2">声学与振动</h4>
                    <p className="text-sm text-blue-700">
                      研究振动系统、声波叠加、机械振动分析。
                      利萨茹曲线帮助工程师直观理解复杂振动的合成效果，
                      在结构振动分析和声学设计中有重要作用。
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl">
                <h3 className="text-xl font-semibold text-indigo-900 mb-3">📜 历史故事</h3>
                <p className="text-indigo-800">
                  法国物理学家<strong>Jules Antoine Lissajous</strong>（1822-1880）
                  在1857年用音叉振动实验发现了这些曲线。他用光学方法将两个垂直方向的振动
                  投影到屏幕上，首次展示了振动的合成图案。这些曲线后来以他的名字命名，
                  成为振动理论和信号处理的基础可视化工具。
                  在计算机时代之前，利萨茹曲线是实验物理学家最重要的分析工具之一。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 参数曲面 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">各种参数方程曲面</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                三维曲面可以用<strong>参数方程</strong>表示：
                r(u, v) = (x(u, v), y(u, v), z(u, v))，
                其中u和v是参数。这种表示方法比隐式方程F(x,y,z)=0更灵活，
                便于计算和可视化。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>球坐标系</strong>是描述球面及其变体的自然坐标系统：<br/>
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">
                  x = r sin θ cos φ, y = r sin θ sin φ, z = r cos θ
                </span><br/>
                其中θ ∈ [0, π]是从z轴的极角，φ ∈ [0, 2π]是方位角。
                通过限制参数范围，可以得到各种半球、扇形等部分曲面。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>柱坐标系</strong>适合描述圆柱类曲面：
                x = r cos φ, y = r sin φ, z = z。
                <strong>环面</strong>（Torus）则结合了圆周运动：
                一个小圆绕着远离圆心的轴旋转形成的曲面，
                类似救生圈或甜甜圈的形状。
              </p>
            </div>

            <ParametricSurfaces3D />

            <div className="mt-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-blue-900 mb-3">🌐 球面与半球</h4>
                  <ul className="text-sm text-blue-800 space-y-2">
                    <li>• <strong>上半球</strong>: θ ∈ [0, π/2]，z ≥ 0的半球</li>
                    <li>• <strong>下半球</strong>: θ ∈ [π/2, π]，z ≤ 0的半球</li>
                    <li>• <strong>左/右半球</strong>: 通过限制φ范围分割球面</li>
                    <li>• 球面是最对称的曲面，所有点到中心等距</li>
                  </ul>
                </div>

                <div className="p-6 bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-cyan-900 mb-3">📐 圆柱与圆锥</h4>
                  <ul className="text-sm text-cyan-800 space-y-2">
                    <li>• <strong>圆柱</strong>: x² + y² = r²，沿z轴无限延伸</li>
                    <li>• <strong>圆锥</strong>: z = ±√(x² + y²)，锥角45°</li>
                    <li>• <strong>对顶圆锥</strong>: 上下两个圆锥顶对顶连接</li>
                    <li>• 这些曲面在工程设计中有广泛应用</li>
                  </ul>
                </div>

                <div className="p-6 bg-gradient-to-br from-teal-50 to-green-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-teal-900 mb-3">🥚 椭球面</h4>
                  <p className="text-sm text-teal-800 mb-2">
                    将球面沿三个坐标轴方向拉伸不同倍数得到椭球：
                  </p>
                  <p className="text-xs font-mono text-teal-800 bg-white p-2 rounded mb-2">
                    x²/a² + y²/b² + z²/c² = 1
                  </p>
                  <p className="text-sm text-teal-800">
                    地球近似为旋转椭球（a=b≠c），赤道半径略大于极半径。
                    椭球在天文学、地理学、物理学中都有重要应用。
                  </p>
                </div>

                <div className="p-6 bg-gradient-to-br from-green-50 to-lime-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-green-900 mb-3">🍩 环面</h4>
                  <p className="text-sm text-green-800 mb-2">
                    环面的参数方程：
                  </p>
                  <p className="text-xs font-mono text-green-800 bg-white p-2 rounded mb-2">
                    x = (R + r cos u) cos v<br/>
                    y = (R + r cos u) sin v<br/>
                    z = r sin u
                  </p>
                  <p className="text-sm text-green-800">
                    R是大圆半径，r是小圆半径。
                    环面的拓扑亏格为1（有一个洞），在拓扑学中是基本的研究对象。
                  </p>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                <h3 className="text-xl font-semibold text-purple-900 mb-3">🎨 参数曲面的优势</h3>
                <p className="text-purple-800 mb-2">
                  相比隐式方程F(x,y,z)=0，参数方程r(u,v)有诸多优势：
                </p>
                <ul className="text-sm text-purple-800 space-y-1">
                  <li>• <strong>易于计算</strong>：给定参数值直接得到坐标点，无需求解方程</li>
                  <li>• <strong>便于可视化</strong>：遍历参数空间即可生成曲面网格</li>
                  <li>• <strong>曲面性质</strong>：切向量、法向量、曲率等几何量容易计算</li>
                  <li>• <strong>动画制作</strong>：参数随时间变化可以自然地产生曲面变形动画</li>
                  <li>• <strong>CAD/CAM</strong>：计算机辅助设计中广泛使用参数曲面表示复杂形状</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 border-2 border-rose-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-rose-900 mb-4">💡 核心洞察</h2>
            <p className="text-rose-800 leading-relaxed text-lg">
              参数方程是描述曲线和曲面最自然的语言。从心形线的浪漫对称，
              到利萨茹曲线编码振动关系，再到球面、锥面、环面的精确构造，
              参数方程将抽象的几何对象转化为可计算、可可视化的数学表达。
              在物理学中，参数通常是时间，描述质点的运动轨迹；
              在工程中，参数是设计变量，控制形状的生成；
              在计算机图形学中，参数空间的网格化直接对应屏幕上的像素。
              理解参数曲线与曲面，就掌握了从数学公式到视觉形态的桥梁，
              这是现代科学可视化、计算机动画、工业设计的基础。
              每一条参数曲线都是一个动态的故事，每一个参数曲面都是一个可探索的世界。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 23: 参数曲线与曲面</p>
          <p className="text-xs mt-2">
            参考: 
            <a href="https://mathworld.wolfram.com/Cardioid.html" className="text-blue-600 hover:underline ml-2" target="_blank" rel="noopener noreferrer">MathWorld: Cardioid</a> · 
            <a href="https://en.wikipedia.org/wiki/Lissajous_curve" className="text-blue-600 hover:underline ml-2" target="_blank" rel="noopener noreferrer">Wikipedia: Lissajous Curve</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
