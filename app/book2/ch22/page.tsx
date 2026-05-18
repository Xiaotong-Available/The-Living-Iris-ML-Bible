import Link from 'next/link';
import ContourLines2D from '@/components/book2/ContourLines2D';
import ConicSectionsExplorer from '@/components/book2/ConicSectionsExplorer';
import EllipseFamilyExplorer from '@/components/book2/EllipseFamilyExplorer';
import AstroidCurve from '@/components/book2/AstroidCurve';
import ContourSurfaces3D from '@/components/book2/ContourSurfaces3D';

export default function Chapter22() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-cyan-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">等高线与二次曲面</h1>
          <p className="text-2xl text-cyan-100 mb-2">Contour Lines & Quadric Surfaces</p>
          <p className="text-cyan-200">从直线到圆锥曲线，从抛物面到环面</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* 绘制线段和抛物线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-cyan-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">等高线：二维函数的可视化</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                等高线是可视化二元函数f(x, y)的基本方法。对于给定的常数c，
                满足f(x, y) = c的所有点(x, y)构成一条等高线。
                不同的c值对应不同的等高线，这些等高线族完整地描述了函数的形态。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>线性函数</strong>（如x + y = c, x - y = c）的等高线是平行直线族。
                直线的方向由系数决定，间距反映了函数变化的速率。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>二次函数</strong>（如x² + y = c）的等高线是抛物线族。
                抛物线的开口方向和形状由二次项的系数和符号决定。
              </p>
            </div>

            <ContourLines2D />

            <div className="mt-8 grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">📏 直线族</h4>
                <p className="text-sm text-blue-800">
                  x + y = c：斜率-1的平行线<br/>
                  x - y = c：斜率+1的平行线<br/>
                  x = c, y = c：垂直/水平线
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
                <h4 className="font-semibold text-cyan-900 mb-2">🌊 抛物线族</h4>
                <p className="text-sm text-cyan-800">
                  x² ± y = c：沿y轴开口的抛物线<br/>
                  x ± y² = c：沿x轴开口的抛物线<br/>
                  二次项决定开口方向
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg">
                <h4 className="font-semibold text-teal-900 mb-2">🎯 梯度方向</h4>
                <p className="text-sm text-teal-800">
                  梯度∇f垂直于等高线，指向函数值增长最快的方向。
                  等高线密集处梯度大，稀疏处梯度小。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 圆锥曲线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">圆锥曲线与椭圆族</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>圆锥曲线</strong>是平面与圆锥面相交产生的曲线。
                根据<strong>离心率e</strong>的不同值，圆锥曲线分为四类：
              </p>
              <ul className="text-lg text-slate-700 space-y-2">
                <li><strong>e = 0</strong>：圆 - 完全对称</li>
                <li><strong>0 &lt; e &lt; 1</strong>：椭圆 - 略微拉长的圆</li>
                <li><strong>e = 1</strong>：抛物线 - 开放曲线</li>
                <li><strong>e &gt; 1</strong>：双曲线 - 两支分离的开放曲线</li>
              </ul>
              <p className="text-lg text-slate-700 leading-relaxed">
                离心率定义为焦点到动点的距离与动点到准线距离之比。
                它决定了曲线偏离圆形的程度，是圆锥曲线最重要的参数。
              </p>
            </div>

            <ConicSectionsExplorer />

            <div className="mt-8 space-y-6">
              <div className="p-6 bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-xl">
                <h3 className="text-xl font-semibold text-purple-900 mb-3">🎨 椭圆切线的性质</h3>
                <p className="text-purple-800 mb-2">
                  椭圆方程为x²/a² + y²/b² = 1，点P(x₀, y₀)处的切线方程为：
                </p>
                <div className="font-mono text-sm text-purple-900 bg-white p-3 rounded">
                  x₀x/a² + y₀y/b² = 1
                </div>
                <p className="text-purple-800 mt-2">
                  椭圆上每一点的切线都与椭圆相切于该点。所有切线形成的包络线就是椭圆本身。
                  这展示了微分几何中切线与曲线的本质关系。
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-xl">
                <h3 className="text-xl font-semibold text-fuchsia-900 mb-3">🔄 椭圆与矩形的对偶</h3>
                <p className="text-fuchsia-800">
                  给定矩形[-m, m] × [-n, n]，存在无穷多个与之相切的椭圆。
                  反过来，给定椭圆x²/a² + y²/b² = 1，也存在无穷多个与之相切的矩形。
                  这种对偶关系体现了几何对象之间的深刻联系。
                </p>
                <p className="text-fuchsia-800 mt-2">
                  与椭圆相切的矩形族利用了<strong>马氏距离</strong>和协方差矩阵Σ的概念。
                  矩形的方向由Σ的逆矩阵决定，大小由椭圆的长短轴决定。
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl">
                <h3 className="text-xl font-semibold text-pink-900 mb-3">📐 等轴和椭圆族</h3>
                <p className="text-pink-800">
                  当长半轴的平方a²与短半轴的平方b²之和保持恒定时（a² + b² = 常数），
                  可以生成一族椭圆。随着a增大，b相应减小，椭圆从接近圆形逐渐拉长成细长的椭圆。
                  这类椭圆在正椭圆和旋转椭圆中都有应用。
                </p>
              </div>
            </div>

            <div className="mt-8">
              <EllipseFamilyExplorer />
            </div>
          </div>
        </section>

        {/* 星形曲线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-amber-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">星形曲线 Astroid</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                <strong>星形曲线</strong>（Astroid）是一种特殊的代数曲线，
                其方程可以表示为(x/c)² + (y/(1-c))² = 1的一组椭圆的包络线。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                当参数c从0变化到1时，这组椭圆的包络线形成一个四角星形。
                星形曲线也可以看作是一个圆在另一个半径为其四倍的圆内部滚动时，
                圆上一点的轨迹（内摆线的特殊情况）。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                将这组椭圆平移到不同位置，可以生成更复杂的图案，
                这在艺术设计和计算机图形学中有广泛应用。
              </p>
            </div>

            <AstroidCurve />

            <div className="mt-8 p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl">
              <h4 className="text-xl font-semibold text-amber-900 mb-3">⭐ 星形曲线的数学美</h4>
              <p className="text-amber-800">
                星形曲线展示了代数曲线的优雅：简单的参数方程，复杂的几何形状。
                它的对称性（4重旋转对称）和尖点特征使其成为研究奇点理论的经典例子。
              </p>
            </div>
          </div>
        </section>

        {/* 3D曲面 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">用等高线绘制三维几何体</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                三维隐函数f(x, y, z) = 0定义的曲面无法直接在二维平面上绘制。
                通过<strong>等高线投影技术</strong>，我们可以在三个坐标平面（XY、XZ、YZ）上
                分别绘制曲面的等高线，从而完整呈现三维几何体的形态。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                这种技术的核心思想是：固定一个坐标变量，在相应平面上求解二维等高线。
                例如，固定z = c，在XY平面上绘制f(x, y, c) = 0的曲线。
                不同c值对应不同的切片，所有切片组合起来就重构了整个曲面。
              </p>
            </div>

            <ContourSurfaces3D />

            <div className="mt-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-blue-900 mb-3">🔵 椭球面族</h4>
                  <ul className="text-blue-800 space-y-2 text-sm">
                    <li>• <strong>球面</strong>: x² + y² + z² = r²，所有方向曲率相同</li>
                    <li>• <strong>椭球</strong>: x²/a² + y²/b² + z²/c² = 1，三个主轴不同</li>
                    <li>• <strong>旋转椭球</strong>: 绕某轴旋转的椭球，两轴相等</li>
                  </ul>
                </div>

                <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-purple-900 mb-3">🌀 抛物面族</h4>
                  <ul className="text-purple-800 space-y-2 text-sm">
                    <li>• <strong>圆抛物面</strong>: x² + y² = z，碗形曲面</li>
                    <li>• <strong>双曲抛物面</strong>: x² - y² = z，马鞍形</li>
                    <li>• <strong>旋转抛物面</strong>: xy = z，旋转45°的马鞍</li>
                  </ul>
                </div>

                <div className="p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-orange-900 mb-3">⏳ 双曲面族</h4>
                  <ul className="text-orange-800 space-y-2 text-sm">
                    <li>• <strong>单叶双曲面</strong>: x² + y² - z² = c &gt; 0，冷却塔</li>
                    <li>• <strong>双叶双曲面</strong>: x² + y² - z² = c &lt; 0，分离两部分</li>
                    <li>• <strong>圆锥面</strong>: x² + y² = z²，双曲面的退化情况</li>
                  </ul>
                </div>

                <div className="p-6 bg-gradient-to-br from-green-50 to-teal-50 rounded-xl">
                  <h4 className="text-xl font-semibold text-green-900 mb-3">🎭 特殊曲面</h4>
                  <ul className="text-green-800 space-y-2 text-sm">
                    <li>• <strong>圆柱面</strong>: x² + y² = r²，沿轴无限延伸</li>
                    <li>• <strong>环面</strong>: 甜甜圈形状，拓扑亏格为1</li>
                    <li>• <strong>心形面</strong>: 艺术化的代数曲面</li>
                  </ul>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl">
                <h4 className="text-xl font-semibold text-cyan-900 mb-3">📊 范数球面</h4>
                <p className="text-cyan-800 mb-2">
                  向量范数||x||<sub>p</sub> = (|x₁|<sup>p</sup> + |x₂|<sup>p</sup> + |x₃|<sup>p</sup>)<sup>1/p</sup> = 1
                  定义的单位球面形状随p值变化：
                </p>
                <ul className="text-cyan-800 space-y-1 text-sm">
                  <li>• <strong>p = 0.6</strong> (非范数): 星形，向坐标轴凹陷</li>
                  <li>• <strong>p = 1</strong> (曼哈顿距离): 正八面体</li>
                  <li>• <strong>p = 2</strong> (欧几里得距离): 球面</li>
                  <li>• <strong>p → ∞</strong> (切比雪夫距离): 立方体</li>
                </ul>
                <p className="text-cyan-800 mt-2">
                  范数球面的形状变化反映了不同距离度量下"等距"概念的差异，
                  在机器学习中的正则化和优化问题中有重要应用。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border-2 border-cyan-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-cyan-900 mb-4">💡 核心洞察</h2>
            <p className="text-cyan-800 leading-relaxed text-lg">
              等高线是理解高维函数的窗口。从二维的直线和抛物线，到圆锥曲线的离心率分类，
              再到三维曲面的坐标平面投影，等高线技术贯穿始终。它不仅是可视化工具，
              更揭示了函数的本质结构：梯度垂直于等高线，等高线的疏密反映函数变化快慢，
              曲线的形状编码了函数的二阶导数信息。在机器学习中，损失函数的等高线指导
              优化算法的搜索方向；在数据分析中，密度等高线描绘分布的集中趋势；
              在物理学中，等势线和等温线揭示场的分布规律。掌握等高线，
              就掌握了从低维窥视高维、从静态理解动态的强大工具。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 22: 等高线与二次曲面</p>
          <p className="text-xs mt-2">参考: <a href="https://mathworld.wolfram.com/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">MathWorld</a> · <a href="https://tutorial.math.lamar.edu/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Paul's Online Math Notes</a></p>
        </footer>
      </main>
    </div>
  );
}
