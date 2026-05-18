import Link from 'next/link';
import SierpinskiTriangleDemo from '@/components/book2/SierpinskiTriangleDemo';
import KochSnowflakeDemo from '@/components/book2/KochSnowflakeDemo';
import MandelbrotJuliaDemo from '@/components/book2/MandelbrotJuliaDemo';
import BarnsleyFernDemo from '@/components/book2/BarnsleyFernDemo';
import DragonCurveDemo from '@/components/book2/DragonCurveDemo';

export default function Chapter35() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第35章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">分形</h1>
          <p className="text-2xl text-purple-100 mb-2">Fractals</p>
          <p className="text-purple-200">自相似的无限之美</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch34" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch34 繁花曲线</span>
          </Link>
          <Link href="/book2/ch36" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <span>Ch36 网络图</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-2xl p-8 border-2 border-purple-300">
            <h2 className="text-3xl font-bold text-purple-900 mb-4">35.1 什么是分形</h2>
            <div className="text-purple-800 space-y-4">
              <p className="text-lg">
                <strong>分形（Fractal）</strong>是一类具有<strong>自相似性</strong>的几何形状——
                整体与局部在结构上相似，无论放大多少倍，都能看到相似的图案。
                分形几何由Benoît Mandelbrot在1975年正式提出，是20世纪数学最重要的发现之一。
              </p>
              
              <div className="bg-white rounded-lg p-5">
                <h3 className="font-bold text-purple-900 mb-3">分形的核心特征</h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="p-3 bg-purple-50 rounded">
                    <strong>自相似性</strong><br/>
                    局部与整体结构相似
                  </div>
                  <div className="p-3 bg-purple-50 rounded">
                    <strong>无限精细</strong><br/>
                    任意放大都有细节
                  </div>
                  <div className="p-3 bg-purple-50 rounded">
                    <strong>分数维度</strong><br/>
                    维度可以是非整数
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-purple-900 mb-2">🔢 Hausdorff维度</h4>
                  <p className="text-sm text-purple-700">
                    分形的维度不一定是整数。例如科赫曲线维度≈1.26，
                    介于1维（线）和2维（面）之间，这种"分数维"是分形的标志性特征。
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-purple-900 mb-2">🌿 自然界的分形</h4>
                  <p className="text-sm text-purple-700">
                    海岸线、山脉、云朵、树枝、血管、肺泡...
                    自然界中到处都是分形结构，分形几何提供了描述这些形态的数学语言。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-8 border-2 border-blue-300">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">35.2 谢尔宾斯基三角形</h2>
            <div className="text-blue-800 space-y-4">
              <p className="text-lg">
                <strong>谢尔宾斯基三角形（Sierpiński Triangle）</strong>是最经典的分形之一，
                由波兰数学家Wacław Sierpiński在1915年描述。构造方法极为简单：
                从一个实心等边三角形开始，不断挖去中心的倒三角形。
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <SierpinskiTriangleDemo />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-cyan-100 to-sky-100 rounded-2xl p-8 border-2 border-cyan-300">
            <h2 className="text-3xl font-bold text-cyan-900 mb-4">35.3 科赫雪花</h2>
            <div className="text-cyan-800 space-y-4">
              <p className="text-lg">
                <strong>科赫雪花（Koch Snowflake）</strong>由瑞典数学家Helge von Koch在1904年构造，
                是第一个被描述的"处处连续但处处不可微"的曲线。
                它展示了一个反直觉的事实：有限面积可以被无限长的边界包围。
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <KochSnowflakeDemo />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 border-2 border-purple-300">
            <h2 className="text-3xl font-bold text-purple-900 mb-4">35.4 Mandelbrot与Julia集合</h2>
            <div className="text-purple-800 space-y-4">
              <p className="text-lg">
                <strong>Mandelbrot集合</strong>和<strong>Julia集合</strong>是复数迭代产生的最著名的分形。
                简单的公式 z → z² + c 经过无限次迭代后，根据结果是否发散来着色，
                产生了数学史上最美丽、最复杂的图形。
              </p>
              
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-purple-900 mb-2">📐 迭代公式</h4>
                <div className="text-center font-mono text-lg bg-purple-50 p-3 rounded">
                  z_{'{'}n+1{'}'} = z_n² + c
                </div>
                <div className="grid md:grid-cols-2 gap-3 mt-3 text-sm">
                  <div>
                    <strong>Mandelbrot</strong>：z₀ = 0，c遍历复平面<br/>
                    黑色区域是不发散的c值
                  </div>
                  <div>
                    <strong>Julia</strong>：c固定，z₀遍历复平面<br/>
                    每个c对应一个Julia集
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <MandelbrotJuliaDemo />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-8 border-2 border-green-300">
            <h2 className="text-3xl font-bold text-green-900 mb-4">35.5 IFS迭代函数系统</h2>
            <div className="text-green-800 space-y-4">
              <p className="text-lg">
                <strong>IFS（Iterated Function System）</strong>是生成分形的强大方法。
                通过随机或确定性地反复应用一组<strong>仿射变换</strong>，可以生成各种自相似图形。
                Barnsley蕨和龙曲线都是IFS的经典应用。
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2">🎲 随机IFS</h4>
                  <p className="text-sm text-green-700">
                    根据概率随机选择变换，如Barnsley蕨。
                    少数变换+概率权重=复杂自然形态
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2">📐 确定性IFS</h4>
                  <p className="text-sm text-green-700">
                    按固定规则应用所有变换，如龙曲线。
                    等价于L-System的几何解释
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <BarnsleyFernDemo />
        </section>

        <section className="mb-16">
          <DragonCurveDemo />
        </section>

        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">分形画廊：更多经典分形</h2>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-purple-50 rounded-lg text-center">
                <div className="text-3xl mb-2">🟪</div>
                <h4 className="font-semibold text-purple-900 mb-1">谢尔宾斯基地毯</h4>
                <p className="text-xs text-purple-700">
                  删除中心正方形<br/>
                  维度 ≈ 1.893
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg text-center">
                <div className="text-3xl mb-2">🌲</div>
                <h4 className="font-semibold text-purple-900 mb-1">毕达哥拉斯树</h4>
                <p className="text-xs text-purple-700">
                  正方形递归分支<br/>
                  勾股定理可视化
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg text-center">
                <div className="text-3xl mb-2">➕</div>
                <h4 className="font-semibold text-purple-900 mb-1">Vicsek分形</h4>
                <p className="text-xs text-purple-700">
                  十字形递归<br/>
                  维度 ≈ 1.465
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg text-center">
                <div className="text-3xl mb-2">🔷</div>
                <h4 className="font-semibold text-purple-900 mb-1">康托尔集</h4>
                <p className="text-xs text-purple-700">
                  删除中间三分之一<br/>
                  维度 ≈ 0.631
                </p>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg">
              <h4 className="text-lg font-semibold text-amber-900 mb-2">📊 分形维度公式</h4>
              <div className="text-sm text-amber-800">
                <p className="font-mono mb-2">D = log(N) / log(r)</p>
                <p className="text-xs">
                  N = 自相似部分数量，r = 缩放比例<br/>
                  例：谢尔宾斯基三角形 D = log(3)/log(2) ≈ 1.585
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-purple-900 mb-4">🎯 核心洞察与应用</h2>
            <div className="text-purple-800 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-purple-900 mb-2">科学应用</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>计算机图形学</strong>：山脉、云朵、植物生成</li>
                    <li><strong>信号处理</strong>：分形天线设计</li>
                    <li><strong>金融市场</strong>：价格波动的分形分析</li>
                    <li><strong>生物学</strong>：血管、神经网络建模</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-purple-900 mb-2">哲学意义</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>简单规则</strong>产生<strong>无限复杂</strong></li>
                    <li>自然界的<strong>自组织</strong>现象</li>
                    <li>打破整数维度的<strong>传统观念</strong></li>
                    <li>数学与艺术的<strong>完美统一</strong></li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-4 p-4 bg-white rounded-lg">
                <p className="text-sm text-purple-700">
                  <strong>Mandelbrot的洞见</strong>：
                  "为什么几何学经常被描述为'冷酷'和'干燥'？一个原因是它无法描述云朵、山脉、
                  海岸线或树木的形状。云朵不是球体，山脉不是圆锥，海岸线不是圆，树皮不是光滑的，
                  闪电也不是直线传播的。"分形几何弥补了这一空白，为描述自然界的不规则形态
                  提供了数学语言。
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 35: 分形</p>
        </footer>
      </main>
    </div>
  );
}
