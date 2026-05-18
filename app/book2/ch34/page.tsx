import Link from 'next/link';
import SpirographExplorer from '@/components/book2/SpirographExplorer';
import SpirographGallery from '@/components/book2/SpirographGallery';

export default function Chapter34() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-pink-600 to-rose-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-pink-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第34章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">繁花曲线</h1>
          <p className="text-2xl text-pink-100 mb-2">Spirograph: Hypotrochoid & Epitrochoid</p>
          <p className="text-pink-200">万花尺背后的数学之美</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch33" className="text-pink-600 hover:text-pink-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch33 贝塞尔曲线</span>
          </Link>
          <Link href="/book2/ch35" className="text-pink-600 hover:text-pink-800 flex items-center gap-2 font-semibold">
            <span>Ch35 分形</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 34.1 繁花曲线简介 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-8 border-2 border-pink-300">
            <h2 className="text-3xl font-bold text-pink-900 mb-4">34.1 繁花曲线</h2>
            <div className="text-pink-800 space-y-4">
              <p className="text-lg">
                <strong>繁花曲线</strong>是一种由<strong>万花尺（Spirograph）</strong>绘制的曲线，
                相信很多读者小时候都玩过万花尺。万花尺由<strong>外图板（外圈）</strong>和<strong>内图板（内圆）</strong>两部分组成。
              </p>
              
              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-pink-900 mb-3">万花尺的构造</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>外图板（定圆）</strong>：内齿轮的大型圆孔，半径为 R<br/>
                    <strong>内图板（动圆）</strong>：小齿轮，半径为 r
                  </div>
                  <div>
                    <strong>笔孔</strong>：沿圆心不同半径位置的孔，距离为 d<br/>
                    <strong>原理</strong>：将铅笔放在笔孔中，动圆沿定圆滚动绘制图案
                  </div>
                </div>
              </div>

              <p className="text-lg">
                繁花曲线背后蕴藏着极富数学美感的原理，涉及到<strong>圆的运动学</strong>、<strong>参数方程</strong>概念。
                数学上，繁花曲线背后的工具叫<strong>内旋轮线（hypotrochoid）</strong>和<strong>外旋轮线（epitrochoid）</strong>。
              </p>
            </div>
          </div>
        </section>

        {/* 34.2 内旋轮线 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-8 border-2 border-blue-300">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">34.2 内旋轮线</h2>
            <div className="text-blue-800 space-y-4">
              <p className="text-lg">
                <strong>内旋轮线（Hypotrochoid）</strong>是小圆在大圆<strong>内部</strong>滚动时，
                小圆上一点P的轨迹。浅蓝色大圆就是万花尺的外图板，浅红色的小圆是内图板。
              </p>

              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-blue-900 mb-3">参数方程</h3>
                <div className="text-center my-3 font-mono bg-blue-50 p-3 rounded-lg text-sm">
                  x = (R-r)·cos(θ) + d·cos((R-r)/r·θ)<br/>
                  y = (R-r)·sin(θ) - d·sin((R-r)/r·θ)
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-3">
                <div className="bg-white rounded-lg p-3">
                  <h4 className="font-semibold text-blue-900 text-sm">d = 0</h4>
                  <p className="text-xs text-blue-700">P在小圆圆心，轨迹是圆</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <h4 className="font-semibold text-blue-900 text-sm">0 &lt; d &lt; r</h4>
                  <p className="text-xs text-blue-700">P在小圆内，平滑曲线</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <h4 className="font-semibold text-blue-900 text-sm">d = r</h4>
                  <p className="text-xs text-blue-700"><strong>内摆线</strong>（hypocycloid）</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <h4 className="font-semibold text-blue-900 text-sm">d &gt; r</h4>
                  <p className="text-xs text-blue-700">P在小圆外，有环状结构</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 34.3 外旋轮线 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-100 to-violet-100 rounded-2xl p-8 border-2 border-purple-300">
            <h2 className="text-3xl font-bold text-purple-900 mb-4">34.3 外旋轮线</h2>
            <div className="text-purple-800 space-y-4">
              <p className="text-lg">
                <strong>外旋轮线（Epitrochoid）</strong>是小圆在大圆<strong>外部</strong>滚动时，
                小圆上一点P的轨迹。与内旋轮线相比，公式中的(R-r)变为(R+r)。
              </p>

              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-purple-900 mb-3">参数方程</h3>
                <div className="text-center my-3 font-mono bg-purple-50 p-3 rounded-lg text-sm">
                  x = (R+r)·cos(θ) - d·cos((R+r)/r·θ)<br/>
                  y = (R+r)·sin(θ) - d·sin((R+r)/r·θ)
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-purple-900 mb-2">🔄 内外对比</h4>
                  <p className="text-sm text-purple-700">
                    <strong>内旋轮线</strong>：(R-r)，小圆在内<br/>
                    <strong>外旋轮线</strong>：(R+r)，小圆在外<br/>
                    仅一个符号差异，图案截然不同！
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-purple-900 mb-2">⚙️ 应用场景</h4>
                  <p className="text-sm text-purple-700">
                    d=r 时为<strong>外摆线</strong>（epicycloid）<br/>
                    齿轮设计、Wankel转子发动机<br/>
                    R=r, d=r 时为心形线（cardioid）
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 交互探索器 */}
        <section className="mb-16">
          <SpirographExplorer />
        </section>

        {/* 繁花曲线画廊 */}
        <section className="mb-16">
          <SpirographGallery />
        </section>

        {/* 内旋轮线Hypotrochoid - 详细说明 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-blue-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">内旋轮线详解</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                内旋轮线是小圆在大圆**内部**滚动时，小圆上一点P的轨迹。
                这是万花尺（Spirograph）玩具的数学原理。通过调整大圆半径R、小圆半径r
                和追踪点到小圆圆心的距离d，可以生成无穷多种优美的对称图案。
                当d=r时，退化为标准的内摆线（Hypocycloid）。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">参数方程</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-700 text-sm mb-2">
                    <strong>x坐标：</strong>
                  </p>
                  <p className="text-slate-900 font-mono text-sm">
                    x(θ) = (R-r)·cos(θ) + d·cos((R-r)/r·θ)
                  </p>
                </div>
                <div>
                  <p className="text-slate-700 text-sm mb-2">
                    <strong>y坐标：</strong>
                  </p>
                  <p className="text-slate-900 font-mono text-sm">
                    y(θ) = (R-r)·sin(θ) - d·sin((R-r)/r·θ)
                  </p>
                </div>
              </div>
              <div className="mt-4 text-sm text-slate-700">
                <p><strong>参数范围：</strong> θ ∈ [0, lcm(R,r)/R × 2π]</p>
                <p><strong>周期性：</strong> 曲线经过lcm(R,r)/R圈后闭合</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">📐 几何构造</h4>
                <p className="text-sm text-blue-800">
                  1. 固定大圆（半径R）<br/>
                  2. 小圆（半径r）在内部滚动<br/>
                  3. 追踪点P距圆心距离d<br/>
                  4. 小圆滚动一周，P画出轨迹
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">🔢 参数影响</h4>
                <p className="text-sm text-blue-800">
                  • <strong>R/r比值：</strong>决定花瓣数量<br/>
                  • <strong>d&lt;r：</strong>曲线在内侧<br/>
                  • <strong>d=r：</strong>标准内摆线<br/>
                  • <strong>d&gt;r：</strong>曲线有环或尖点
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">🌟 特殊情况</h4>
                <p className="text-sm text-blue-800">
                  • <strong>R=2r, d=r：</strong>直线<br/>
                  • <strong>R=3r, d=r：</strong>三角形（内摆线）<br/>
                  • <strong>R=4r, d=r：</strong>星形（四尖）<br/>
                  • <strong>d=0：</strong>退化为圆
                </p>
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-lg mb-6">
              <h4 className="text-lg font-semibold text-amber-900 mb-2">📚 参考资料</h4>
              <ul className="text-sm text-amber-800 space-y-1">
                <li>• <a href="https://en.wikipedia.org/wiki/Hypotrochoid" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Wikipedia: Hypotrochoid</a></li>
                <li>• <a href="https://mathworld.wolfram.com/Hypotrochoid.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Wolfram MathWorld: Hypotrochoid</a></li>
              </ul>
            </div>

            <div className="p-4 bg-slate-50 rounded-lg">
              <h4 className="text-lg font-semibold text-slate-800 mb-2">🎨 可视化要点</h4>
              <p className="text-sm text-slate-700 mb-2">
                原文展示了系统的参数扫描：
              </p>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• <strong>R = 2-7, r = 1：</strong>固定小圆半径，改变大圆半径（6组）</li>
                <li>• <strong>d = 0, 0.5, 1, 2：</strong>每组4个追踪点距离（24个图）</li>
                <li>• <strong>彩色版本：</strong>使用LineCollection和hsv色谱分段着色</li>
                <li>• <strong>复杂参数：</strong>展示大参数下的精细图案（R=23-59）</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 外旋轮线Epitrochoid */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">外旋轮线 Epitrochoid</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                外旋轮线是小圆在大圆**外部**滚动时，小圆上一点P的轨迹。
                与内旋轮线相比，公式中的(R-r)变为(R+r)，符号也有相应调整。
                外旋轮线的图案通常更加外展，具有不同的对称性和美学特征。
                当d=r时，退化为标准的外摆线（Epicycloid），在齿轮设计中有重要应用。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">参数方程</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-700 text-sm mb-2">
                    <strong>x坐标：</strong>
                  </p>
                  <p className="text-slate-900 font-mono text-sm">
                    x(θ) = (R+r)·cos(θ) - d·cos((R+r)/r·θ)
                  </p>
                </div>
                <div>
                  <p className="text-slate-700 text-sm mb-2">
                    <strong>y坐标：</strong>
                  </p>
                  <p className="text-slate-900 font-mono text-sm">
                    y(θ) = (R+r)·sin(θ) - d·sin((R+r)/r·θ)
                  </p>
                </div>
              </div>
              <div className="mt-4 text-sm text-slate-700">
                <p><strong>参数范围：</strong> θ ∈ [0, lcm(R,r)/R × 2π]</p>
                <p><strong>关键差异：</strong> 小圆圆心轨迹半径为R+r（而非R-r）</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">🔄 内外对比</h4>
                <p className="text-sm text-purple-800">
                  <strong>内旋轮线：</strong><br/>
                  (R-r), 小圆在内<br/><br/>
                  <strong>外旋轮线：</strong><br/>
                  (R+r), 小圆在外
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">⚙️ 齿轮应用</h4>
                <p className="text-sm text-purple-800">
                  外摆线（d=r）是齿轮设计的基础。<br/>
                  渐开线齿轮的齿形基于外摆线原理。
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">🌺 图案特征</h4>
                <p className="text-sm text-purple-800">
                  外旋轮线通常更外展，<br/>
                  花瓣向外伸展，<br/>
                  与内旋轮线形成对照。
                </p>
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-lg mb-6">
              <h4 className="text-lg font-semibold text-amber-900 mb-2">📚 参考资料</h4>
              <ul className="text-sm text-amber-800 space-y-1">
                <li>• <a href="https://en.wikipedia.org/wiki/Epitrochoid" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Wikipedia: Epitrochoid</a></li>
                <li>• <a href="https://mathworld.wolfram.com/Epitrochoid.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Wolfram MathWorld: Epitrochoid</a></li>
              </ul>
            </div>

            <div className="p-4 bg-slate-50 rounded-lg">
              <h4 className="text-lg font-semibold text-slate-800 mb-2">🎨 可视化要点</h4>
              <p className="text-sm text-slate-700 mb-2">
                原文展示了系统的参数扫描：
              </p>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• <strong>R = 1-7, r = 1：</strong>从R=r开始，逐步增大（7组）</li>
                <li>• <strong>d = 0, 0.5, 1, 2：</strong>每组4个追踪点距离（28个图）</li>
                <li>• <strong>彩色版本：</strong>使用LineCollection和hsv色谱</li>
                <li>• <strong>复杂参数：</strong>展示大参数下的精细图案（R=23-59）</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 交互探索器 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">交互式探索</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                通过调整参数R、r、d，亲自体验旋轮线的魅力。观察不同参数组合如何影响图案的对称性、
                花瓣数量和整体形状。切换内外旋轮线模式，对比两种曲线的差异。
                开启彩色模式，用渐变色展示曲线的绘制顺序。
              </p>
            </div>

            <SpirographExplorer />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                <h4 className="text-lg font-semibold text-blue-900 mb-2">🎯 探索建议</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• 固定R=5, r=1，逐步增大d，观察曲线变化</li>
                  <li>• 设置d=r，对比不同R值下的标准摆线</li>
                  <li>• 尝试R/r=整数，观察花瓣数量规律</li>
                  <li>• 切换内外旋轮线，对比同参数下的图案</li>
                  <li>• 开启彩色模式，观察曲线绘制过程</li>
                </ul>
              </div>
              <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                <h4 className="text-lg font-semibold text-purple-900 mb-2">🔬 数学性质</h4>
                <ul className="text-sm text-purple-800 space-y-1">
                  <li>• <strong>花瓣数：</strong>(R±r)/r，± 根据内外旋轮线</li>
                  <li>• <strong>周期：</strong>lcm(R,r)/R圈闭合</li>
                  <li>• <strong>对称性：</strong>具有旋转对称性</li>
                  <li>• <strong>代数曲线：</strong>可用多项式方程表示</li>
                  <li>• <strong>参数化：</strong>t参数可看作时间</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* LineCollection分段着色技术 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-pink-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">LineCollection分段着色技术</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                原文文件2和文件4展示了使用matplotlib的LineCollection技术对旋轮线进行分段着色。
                这种技术将连续曲线分解为多个小线段，每个线段可以独立设置颜色，
                配合hsv色谱，可以创造出美丽的渐变效果，同时也能直观地展示曲线的绘制顺序。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-2">🔧 实现步骤</h4>
                <ol className="text-sm text-slate-700 space-y-1 list-decimal list-inside">
                  <li>生成曲线点坐标数组</li>
                  <li>reshape为(-1, 1, 2)形状</li>
                  <li>concatenate相邻点形成线段</li>
                  <li>创建LineCollection对象</li>
                  <li>设置颜色映射（hsv色谱）</li>
                  <li>添加到axes并显示</li>
                </ol>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-2">💻 代码示例</h4>
                <p className="text-xs text-slate-700 font-mono">
                  points = np.array([x, y]).T.reshape(-1, 1, 2)<br/>
                  segments = np.concatenate([points[:-1], points[1:]], axis=1)<br/>
                  <br/>
                  norm = plt.Normalize(theta.min(), theta.max())<br/>
                  lc = LineCollection(segments, cmap='hsv', norm=norm)<br/>
                  lc.set_array(theta)<br/>
                  lc.set_linewidth(0.25)<br/>
                  ax.add_collection(lc)
                </p>
              </div>
            </div>

            <div className="p-4 bg-pink-50 rounded-lg">
              <h4 className="text-lg font-semibold text-pink-900 mb-2">🎨 hsv色谱优势</h4>
              <p className="text-sm text-pink-800 mb-2">
                hsv（色相-饱和度-明度）色谱特别适合表示周期性数据：
              </p>
              <ul className="text-sm text-pink-800 space-y-1">
                <li>• 色相从0°到360°自然循环（红→橙→黄→绿→蓝→紫→红）</li>
                <li>• 起点和终点颜色相近，视觉上连续</li>
                <li>• 颜色变化均匀，便于识别曲线进度</li>
                <li>• 饱和度和明度恒定，仅色相变化，避免干扰</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 border-2 border-pink-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-pink-900 mb-4">💡 核心洞察</h2>
            <p className="text-pink-800 leading-relaxed text-lg mb-4">
              旋轮线是几何学中最优雅的曲线之一，它将简单的滚动运动转化为复杂的对称图案。
              从儿童玩具万花尺到精密齿轮设计，从数学教学到艺术创作，旋轮线在各个领域都有应用。
              内旋轮线和外旋轮线仅在一个符号上有差异（R-r vs R+r），却产生截然不同的美学效果——
              前者内敛含蓄，后者外展张扬，体现了数学中"细微差别，巨大影响"的哲学。
            </p>
            <p className="text-pink-800 leading-relaxed text-lg mb-4">
              旋轮线的参数方程揭示了周期运动的叠加原理。两个不同频率的圆周运动
              （大圆旋转频率1，小圆旋转频率(R±r)/r）叠加，产生复杂但有序的轨迹。
              这种频率叠加的思想在物理学中无处不在——从行星轨道的摄动到电磁波的干涉，
              从分子振动到量子态的叠加。lcm(R,r)/R决定了曲线何时闭合，
              这是频率比为有理数的共振现象，也是音乐中协和音程的数学基础。
            </p>
            <p className="text-pink-800 leading-relaxed text-lg mb-4">
              参数d的作用展示了位置对轨迹的影响。当d=0时，追踪点就是小圆圆心，
              轨迹退化为简单的圆；当d=r时，追踪点恰好在小圆周上，形成标准的内外摆线，
              这些曲线在微分几何中有特殊地位——它们是最速降线和等时曲线；
              当d&gt;r时，追踪点在小圆之外，曲线出现环和尖点，这些奇点是微分几何研究的重要对象。
              通过一个简单的参数d，我们可以从退化的圆到标准的摆线再到复杂的旋轮线，
              这种连续变化揭示了几何对象之间的内在联系。
            </p>
            <p className="text-pink-800 leading-relaxed text-lg">
              从实用角度看，旋轮线不仅是数学美的体现，更有重要的工程应用。
              外摆线齿轮在精密机械中用于实现非圆运动，内摆线齿轮在行星齿轮系统中
              实现高传动比和紧凑结构。Wankel转子发动机的转子轮廓是内摆线（R=3r）。
              在光学中，旋轮线形状的透镜可以校正像差。在艺术设计中，旋轮线图案
              被用于装饰、纺织品和建筑。这个从玩具中诞生的数学对象，
              证明了数学之美与数学之用并非对立，而是相互统一的。
              理解旋轮线，不仅是掌握一类曲线，更是理解周期性、对称性、
              频率叠加这些贯穿物理、工程和艺术的普遍原理。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 34: 旋轮线</p>
        </footer>
      </main>
    </div>
  );
}
