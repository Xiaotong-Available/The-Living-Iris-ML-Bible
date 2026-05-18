import Link from 'next/link';
import ComplexPlaneVisualizer from '@/components/book2/ComplexPlaneVisualizer';
import ComplexFunctionExplorer from '@/components/book2/ComplexFunctionExplorer';

export default function Chapter24() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">复数与复变函数</h1>
          <p className="text-2xl text-indigo-100 mb-2">Complex Numbers & Complex Functions</p>
          <p className="text-indigo-200">从复平面到域着色，探索复数的几何美</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* 可视化复数 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">可视化复数</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>复数</strong>z = x + yi可以在复平面上表示为点(x, y)或从原点出发的向量。
                复数有两个基本属性：<strong>辐角</strong>arg(z)表示向量与正实轴的夹角，
                <strong>模</strong>|z|表示向量的长度。通过不同的可视化方法，
                我们可以同时展示复数的位置、方向和大小信息。
              </p>
            </div>

            {/* 产生数据 */}
            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">产生数据</h3>
              <p className="text-slate-700 mb-2">
                生成复数网格z = x + yi，其中x, y ∈ [-2, 2]。
                高分辨率网格用于颜色渲染，低分辨率网格用于绘制箭头。
              </p>
              <div className="text-sm font-mono bg-white p-3 rounded">
                <p>zz = xx1 + xx2 * 1j</p>
                <p>zz_angle = np.angle(zz)  # 辐角</p>
                <p>zz_norm = np.abs(zz)     # 模</p>
              </div>
            </div>

            {/* 绘制箭头图 */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">绘制箭头图</h3>
              <p className="text-slate-700 mb-4">
                将每个复数表示为从原点出发的向量，直观展示复数的向量性质。
                17×17网格提供了清晰的向量分布视图。
              </p>
            </div>

            {/* 辐角 */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">辐角</h3>
              <p className="text-slate-700 mb-4">
                辐角arg(z) = arctan(y/x)表示复数的"方向"，范围[-π, π]。
                使用HSV色环编码：红色(0°)→绿色(90°)→青色(180°)→紫色(270°)。
                可以用热力图或彩色箭头两种方式展示。
              </p>
            </div>

            {/* 复数模 */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">复数模</h3>
              <p className="text-slate-700 mb-4">
                模|z| = √(x² + y²)表示复数的"大小"，是向量的长度。
                等模线是以原点为中心的同心圆。可以用2D热力图、3D曲面、
                或与辐角组合的方式展示。
              </p>
            </div>

            <ComplexPlaneVisualizer />

            <div className="mt-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-blue-900 mb-3">📐 辐角（Argument）</h4>
                  <p className="text-blue-800 mb-2">
                    辐角arg(z)是复数对应向量与正实轴的夹角，通常取主值范围(-π, π]。
                  </p>
                  <div className="text-sm text-blue-700 space-y-1">
                    <p>• arg(z) = arctan(y/x)，需要考虑象限</p>
                    <p>• arg(z₁·z₂) = arg(z₁) + arg(z₂)</p>
                    <p>• arg(z₁/z₂) = arg(z₁) - arg(z₂)</p>
                    <p>• 复数乘法对应向量旋转</p>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-cyan-900 mb-3">📏 模（Modulus）</h4>
                  <p className="text-cyan-800 mb-2">
                    模|z|是复数对应向量的长度，也称为复数的绝对值。
                  </p>
                  <div className="text-sm text-cyan-700 space-y-1">
                    <p>• |z| = √(x² + y²)</p>
                    <p>• |z₁·z₂| = |z₁|·|z₂|</p>
                    <p>• |z₁/z₂| = |z₁|/|z₂|</p>
                    <p>• |z|² = z·z̄（z̄是z的共轭）</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                <h3 className="text-xl font-semibold text-purple-900 mb-3">🎨 域着色法（Domain Coloring）</h3>
                <p className="text-purple-800 mb-3">
                  域着色是可视化复平面的强大技术。用<strong>颜色编码辐角</strong>，用<strong>亮度编码模</strong>：
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-3 bg-white rounded">
                    <h5 className="font-semibold text-purple-800 mb-2">颜色轮（HSV）</h5>
                    <ul className="text-sm text-purple-700 space-y-1">
                      <li>• 0°（正实轴）→ 红色</li>
                      <li>• 90°（正虚轴）→ 绿色</li>
                      <li>• 180°（负实轴）→ 青色</li>
                      <li>• 270°（负虚轴）→ 紫色</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <h5 className="font-semibold text-purple-800 mb-2">模等高线</h5>
                    <p className="text-sm text-purple-700">
                      以原点为中心的同心圆表示模的等值线。
                      圆环之间的间距反映了模变化的速率。
                      结合辐角颜色和模等高线，可以完整描述复数平面的结构。
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl">
                <h3 className="text-xl font-semibold text-amber-900 mb-3">🧮 复数运算的几何意义</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h5 className="font-semibold text-amber-800 mb-2">加法</h5>
                    <p className="text-sm text-amber-700">
                      z₁ + z₂对应向量的平行四边形法则，
                      就像二维向量加法。
                    </p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-amber-800 mb-2">乘法</h5>
                    <p className="text-sm text-amber-700">
                      z₁·z₂：模相乘，辐角相加。
                      对应旋转+缩放变换。
                    </p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-amber-800 mb-2">共轭</h5>
                    <p className="text-sm text-amber-700">
                      z̄ = x - yi对应关于实轴的镜像反射。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 复数函数 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">复数函数</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>复变函数</strong>w = f(z)将输入复平面映射到输出复平面。
                通过域着色法可以直观地看到函数如何变换复平面的结构。
              </p>
            </div>

            {/* 可视化函数 */}
            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">可视化函数</h3>
              <p className="text-slate-700 mb-2">
                定义通用的可视化函数，生成两幅子图：
              </p>
              <ul className="text-sm text-slate-700 space-y-1 ml-4">
                <li>• <strong>左图</strong>：输入平面，辐角着色+模等高线</li>
                <li>• <strong>右图</strong>：输出平面，辐角着色+网格线</li>
              </ul>
            </div>

            {/* 产生数据 */}
            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">产生数据</h3>
              <p className="text-slate-700 mb-2">
                生成高分辨率复数网格：zz = xx1 + xx2 * 1j，用于函数变换。
              </p>
            </div>

            {/* 旋转 */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">旋转</h3>
              <p className="text-slate-700 mb-2">
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">w = z · e^(iπ/6)</span>
                <br/>
                将所有复数绕原点旋转π/6（30°）角度，是最简单的复变换。
              </p>
            </div>

            {/* 多项式 */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">多项式</h3>
              <p className="text-slate-700 mb-2">
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">w = z^n</span>
                <br/>
                z^n将复平面"绕原点n次"，辐角扩大n倍。z^2产生2重对称，z^3产生3重对称。
              </p>
            </div>

            {/* 分式 */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">分式</h3>
              <p className="text-slate-700 mb-2">
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">w = 1/z</span>
                <br/>
                反演变换：内部↔外部，z=0是极点。将圆映射为圆（或直线）。
              </p>
            </div>

            {/* 根式 */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">根式</h3>
              <p className="text-slate-700 mb-2">
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">w = √(z+1)</span>
                <br/>
                平方根是多值函数，有分支点。沿负实轴有分支割线。
              </p>
            </div>

            {/* 三角 */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">三角</h3>
              <p className="text-slate-700 mb-2">
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">w = sin(z)</span>
                <br/>
                复正弦函数，周期为2π。定义为sin(z) = (e^(iz) - e^(-iz))/(2i)。
              </p>
            </div>

            {/* 乘幂 */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">乘幂</h3>
              <p className="text-slate-700 mb-2">
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">w = z^z</span>
                <br/>
                复数的自乘幂，产生极其复杂的图案，充满分形特征。
              </p>
            </div>

            {/* 自然指数 */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">自然指数</h3>
              <p className="text-slate-700 mb-2">
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">w = e^z</span>
                <br/>
                将垂直线映射为同心圆，水平线映射为射线。周期为2πi。
              </p>
            </div>

            {/* 自然对数 */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">自然对数</h3>
              <p className="text-slate-700 mb-2">
                <span className="font-mono bg-slate-100 px-2 py-1 rounded">w = log(z)</span>
                <br/>
                指数函数的逆，多值函数。将射线映射为水平线，圆映射为垂直线。
              </p>
            </div>

            <ComplexFunctionExplorer />

            <div className="mt-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-purple-900 mb-3">🔄 基本函数类</h4>
                  <div className="space-y-3 text-sm text-purple-800">
                    <div>
                      <h5 className="font-semibold mb-1">多项式 z^n</h5>
                      <p>将复平面"绕原点n次"，辐角扩大n倍，模变为n次幂。
                      z^n有n个分支，在原点有n重零点。</p>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">分式 1/z</h5>
                      <p>反演变换：内部↔外部，z=0是极点。
                      将圆映射为圆（或直线）。</p>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">根式 √z</h5>
                      <p>多值函数，有分支点。主值分支将半平面映射到扇形。
                      沿负实轴有分支割线。</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-fuchsia-900 mb-3">📐 超越函数</h4>
                  <div className="space-y-3 text-sm text-fuchsia-800">
                    <div>
                      <h5 className="font-semibold mb-1">指数 e^z</h5>
                      <p>将垂直线映射为同心圆，水平线映射为射线。
                      周期为2πi，无零点，在无穷远处是本性奇点。</p>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">对数 log(z)</h5>
                      <p>指数的逆函数，多值函数。主值分支有分支割线。
                      将射线映射为水平线，圆映射为垂直线。</p>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">三角 sin(z), cos(z)</h5>
                      <p>周期为2π，用指数定义：sin(z) = (e^(iz) - e^(-iz))/(2i)。
                      不再有界，在无穷远处趋于无穷。</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-900 mb-3">🎯 奇点理论</h3>
                <p className="text-blue-800 mb-3">
                  复变函数的奇点（singular points）是函数不解析的点，分为几类：
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-3 bg-white rounded">
                    <h5 className="font-semibold text-blue-800 mb-2">可去奇点</h5>
                    <p className="text-sm text-blue-700">
                      函数在该点有定义，可以通过补充定义使其解析。
                      例如：sin(z)/z在z=0是可去奇点，补充f(0)=1。
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <h5 className="font-semibold text-blue-800 mb-2">极点（Pole）</h5>
                    <p className="text-sm text-blue-700">
                      函数在该点趋于无穷。1/z在z=0是一阶极点。
                      极点附近有螺旋图案，颜色快速旋转。
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded">
                    <h5 className="font-semibold text-blue-800 mb-2">本性奇点</h5>
                    <p className="text-sm text-blue-700">
                      函数行为复杂。e^(1/z)在z=0是本性奇点，
                      附近有无限多圈螺旋，颜色混乱。
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl">
                <h3 className="text-xl font-semibold text-green-900 mb-3">🌐 保角映射的应用</h3>
                <p className="text-green-800 mb-3">
                  解析函数（除奇点外）保持角度，这使得复变函数在科学工程中有广泛应用：
                </p>
                <ul className="text-sm text-green-700 space-y-2">
                  <li>• <strong>流体力学</strong>：势流理论，流线和等势线正交</li>
                  <li>• <strong>电磁学</strong>：静电场、磁场的保角变换</li>
                  <li>• <strong>热传导</strong>：稳态温度分布</li>
                  <li>• <strong>地图投影</strong>：墨卡托投影等保角投影</li>
                  <li>• <strong>信号处理</strong>：滤波器设计，频域分析</li>
                  <li>• <strong>计算机图形学</strong>：纹理映射，网格变形</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4">💡 核心洞察</h2>
            <p className="text-indigo-800 leading-relaxed text-lg">
              复数将代数和几何统一，复变函数则揭示了平面变换的深层结构。
              从欧拉公式e^(iθ) = cos θ + i sin θ连接指数和旋转，
              到柯西-黎曼方程刻画解析性，到留数定理计算积分，
              复分析是现代数学最优美的理论之一。域着色法让我们"看见"复函数的行为：
              颜色的连续变化展示函数的连续性，颜色的旋转对应辐角的变化，
              亮暗的分布编码了模的大小。每一个复变函数都是一个几何变换，
              每一个奇点都讲述着函数的故事。在物理学中，量子力学的波函数是复值的；
              在工程中，傅里叶变换、拉普拉斯变换都离不开复分析；
              在数论中，黎曼ζ函数定义在复平面上。理解复数和复变函数，
              就打开了通往现代科学技术核心的大门。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 24: 复数与复变函数</p>
          <p className="text-xs mt-2">
            参考: 
            <a href="https://en.wikipedia.org/wiki/Domain_coloring" className="text-blue-600 hover:underline ml-2" target="_blank" rel="noopener noreferrer">Wikipedia: Domain Coloring</a> · 
            <a href="https://mathworld.wolfram.com/ComplexFunction.html" className="text-blue-600 hover:underline ml-2" target="_blank" rel="noopener noreferrer">MathWorld: Complex Function</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
