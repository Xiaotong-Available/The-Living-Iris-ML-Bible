import Link from 'next/link';
import DistanceVisualization from '@/components/book2/DistanceVisualization';
import EuclideanDistance2DExplorer from '@/components/book2/EuclideanDistance2DExplorer';
import DistanceColoredNetwork from '@/components/book2/DistanceColoredNetwork';
import LpNormVisualizer from '@/components/book2/LpNormVisualizer';
import IrisDistanceComparison from '@/components/book2/IrisDistanceComparison';

export default function Chapter25() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">距离与范数</h1>
          <p className="text-2xl text-emerald-100 mb-2">Distance & Norm Visualization</p>
          <p className="text-emerald-200">从欧氏距离到马氏距离，从L1到L∞范数</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* 平面两点连线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-emerald-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">平面两点连线</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                连线可视化是理解数据点之间关系的基础方法。通过不同的连线方式，
                可以展示数据点的分布特征、中心趋势、离散程度和投影关系。
              </p>
            </div>

            {/* 各种连线方式的小标题 */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">和原点连线</h3>
                <p className="text-sm text-blue-700">
                  所有数据点与原点(0,0)连线，展示径向距离分布。
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="text-lg font-semibold text-green-900 mb-2">质心</h3>
                <p className="text-sm text-green-700">
                  所有点与数据质心μ连线，质心是数据的均值点。
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h3 className="text-lg font-semibold text-purple-900 mb-2">簇质心</h3>
                <p className="text-sm text-purple-700">
                  每个点与所属簇的质心连线，展示簇内结构。
                </p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <h3 className="text-lg font-semibold text-red-900 mb-2">任意两点连线</h3>
                <p className="text-sm text-red-700">
                  所有点对之间连线，形成完全图，C(n,2)条边。
                </p>
              </div>
              <div className="p-4 bg-cyan-50 rounded-lg">
                <h3 className="text-lg font-semibold text-cyan-900 mb-2">水平方向</h3>
                <p className="text-sm text-cyan-700">
                  垂直投影到x轴，展示x坐标的分布。
                </p>
              </div>
              <div className="p-4 bg-indigo-50 rounded-lg">
                <h3 className="text-lg font-semibold text-indigo-900 mb-2">竖直方向</h3>
                <p className="text-sm text-indigo-700">
                  水平投影到y轴，展示y坐标的分布。
                </p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <h3 className="text-lg font-semibold text-orange-900 mb-2">沿y朝任意直线投影</h3>
                <p className="text-sm text-orange-700">
                  沿y方向投影到斜线y=0.3x+1。
                </p>
              </div>
              <div className="p-4 bg-pink-50 rounded-lg">
                <h3 className="text-lg font-semibold text-pink-900 mb-2">沿x朝任意直线投影</h3>
                <p className="text-sm text-pink-700">
                  沿x方向投影到斜线y=2x+1。
                </p>
              </div>
              <div className="p-4 bg-teal-50 rounded-lg">
                <h3 className="text-lg font-semibold text-teal-900 mb-2">朝过原点直线正交投影</h3>
                <p className="text-sm text-teal-700">
                  正交投影到过原点θ=15°的直线，保持垂直关系。
                </p>
              </div>
            </div>

            <DistanceVisualization />
          </div>
        </section>

        {/* 不同方式展示二元欧氏距离 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-blue-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">不同方式展示二元欧氏距离</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                二元欧氏距离函数f(x₁, x₂) = √(x₁² + x₂²)是最常用的距离度量。
                可以通过3D网格面、2D等高线、梯度场等多种方式可视化。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">二元函数</h3>
              <p className="text-slate-700 mb-2">
                距离函数定义：f(x₁, x₂) = √(x₁² + x₂²)
              </p>
              <p className="text-sm text-slate-600">
                这是从原点到点(x₁, x₂)的欧氏距离，等值线是同心圆。
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">网格面</h3>
              <p className="text-slate-700 mb-4">
                可以用3种方式展示：3D网格面+等高线、2D等高线、2D填充等高线+梯度向量场。
                梯度向量∇f指向距离增长最快的方向（径向）。
              </p>
            </div>

            <EuclideanDistance2DExplorer />

            <div className="grid md:grid-cols-3 gap-4 mt-8">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">3D曲面</h4>
                <p className="text-sm text-blue-800">
                  z = √(x₁² + x₂²)形成圆锥面，
                  顶点在原点，沿径向线性增长。
                </p>
              </div>
              <div className="p-4 bg-cyan-50 rounded-lg">
                <h4 className="font-semibold text-cyan-900 mb-2">等高线</h4>
                <p className="text-sm text-cyan-800">
                  同心圆族，圆心在原点，
                  半径r对应距离值f=r。
                </p>
              </div>
              <div className="p-4 bg-teal-50 rounded-lg">
                <h4 className="font-semibold text-teal-900 mb-2">梯度场</h4>
                <p className="text-sm text-teal-800">
                  ∇f = (x₁, x₂)/√(x₁² + x₂²)，
                  指向径向，模长为1。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 三维两点连线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">三维两点连线</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                在三维空间中可视化鸢尾花数据的距离关系。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">导入数据</h3>
              <p className="text-slate-700">
                使用鸢尾花数据的3个特征：sepal_length, sepal_width, petal_length。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-purple-50 rounded-lg">
                <h3 className="text-xl font-semibold text-purple-900 mb-3">散点和投影点连线</h3>
                <p className="text-purple-800 mb-2">
                  将3D散点投影到z=1平面，连线展示垂直距离。
                  投影点用×标记，连线显示z方向的偏离。
                </p>
              </div>
              <div className="p-6 bg-indigo-50 rounded-lg">
                <h3 className="text-xl font-semibold text-indigo-900 mb-3">散点和质心连线</h3>
                <p className="text-indigo-800 mb-2">
                  计算3D质心μ = (μ₁, μ₂, μ₃)，
                  所有点与质心连线，展示3D空间中的偏离程度。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 用切豆腐的方法展示三元欧氏距离 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-orange-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">用切豆腐的方法展示三元欧氏距离</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                三元函数f(x₁, x₂, x₃) = √(x₁² + x₂² + x₃²)无法直接可视化。
                通过"切片法"在三个坐标平面上绘制等高线，像切豆腐一样展开三维结构。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">三元函数</h3>
              <p className="text-slate-700 mb-2">
                定义三元二次型：f(x₁, x₂, x₃) = √(x^T A x)，其中A为单位矩阵时退化为欧氏距离。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="p-6 bg-orange-50 rounded-lg">
                <h3 className="text-xl font-semibold text-orange-900 mb-3">外立面</h3>
                <p className="text-orange-800">
                  在三个坐标平面的边界上同时绘制等高线，
                  形成3D"盒子"的外立面视图。
                </p>
              </div>
              <div className="p-6 bg-amber-50 rounded-lg">
                <h3 className="text-xl font-semibold text-amber-900 mb-3">切片展开</h3>
                <p className="text-amber-800">
                  沿某一坐标轴方向切片，
                  将多个切片展开排列，完整展示3D结构。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-red-50 rounded-lg">
                <h3 className="text-lg font-semibold text-red-900 mb-2">将等高线展开，沿x₃</h3>
                <p className="text-sm text-red-700">
                  固定x₃值，在x₁-x₂平面上绘制等高线切片。
                </p>
              </div>
              <div className="p-4 bg-rose-50 rounded-lg">
                <h3 className="text-lg font-semibold text-rose-900 mb-2">将等高线展开，沿x₂</h3>
                <p className="text-sm text-rose-700">
                  固定x₂值，在x₁-x₃平面上绘制等高线切片。
                </p>
              </div>
              <div className="p-4 bg-pink-50 rounded-lg">
                <h3 className="text-lg font-semibold text-pink-900 mb-2">将等高线展开，沿x₁</h3>
                <p className="text-sm text-pink-700">
                  固定x₁值，在x₂-x₃平面上绘制等高线切片。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 根据欧氏距离远近渲染两点连线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-pink-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">根据欧氏距离远近渲染两点连线</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                用颜色编码距离：近的点之间连线用冷色（蓝），远的点用暖色（红）。
                形成视觉上的"距离地图"。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                在单位正方形和圆盘上随机生成点，计算所有点对的欧氏距离，
                用RdYlBu色图映射到连线颜色。距离越远，连线越红；距离越近，连线越蓝。
              </p>
            </div>

            <DistanceColoredNetwork />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="p-6 bg-pink-50 rounded-lg">
                <h4 className="font-semibold text-pink-900 mb-2">💡 可视化原理</h4>
                <p className="text-sm text-pink-800">
                  对于n个点，有C(n,2) = n(n-1)/2条连线。
                  每条连线的颜色c = colormap(d/d_max)，
                  其中d是两点距离，d_max是最大可能距离。
                </p>
              </div>
              <div className="p-6 bg-fuchsia-50 rounded-lg">
                <h4 className="font-semibold text-fuchsia-900 mb-2">🎨 应用场景</h4>
                <p className="text-sm text-fuchsia-800">
                  网络可视化、社交网络分析、聚类结果展示、
                  相似度矩阵可视化。颜色直观展示关系强度。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 平面Lp范数等高线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">平面Lp范数等高线</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                Lp范数是欧氏距离的推广：||x||_p = (|x₁|^p + |x₂|^p)^(1/p)。
                不同的p值定义了不同的"距离"概念。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">创建数据</h3>
              <p className="text-slate-700">
                在[-2.5, 2.5] × [-2.5, 2.5]区域生成网格，计算Lp范数值。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">自定义Lp范数函数</h3>
              <p className="text-slate-700 mb-2">
                对于p = ∞，||x||_∞ = max(|x₁|, |x₂|)。
                对于有限p，使用通用公式计算。
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">可视化</h3>
              <LpNormVisualizer />
            </div>
          </div>
        </section>

        {/* 三维空间Lp范数 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-teal-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">三维空间Lp范数</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                三维Lp范数：||x||_p = (|x₁|^p + |x₂|^p + |x₃|^p)^(1/p)。
                单位球面（满足||x||_p = 1的所有点x）的形状随p变化：从八面体(p=1)到球(p=2)到立方体(p=∞)。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">自定义函数展示隐函数</h3>
              <p className="text-slate-700 mb-2">
                使用contour函数在XY、XZ、YZ三个平面上绘制等高线，
                通过zdir参数指定投影方向。
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">可视化</h3>
              <p className="text-slate-700 mb-4">
                展示4种视图：XY平面等高线、XZ平面等高线、YZ平面等高线、三平面组合视图。
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-teal-50 rounded-lg">
                <h4 className="font-semibold text-teal-900 mb-2">p = 1</h4>
                <p className="text-sm text-teal-800">
                  八面体，6个顶点在坐标轴上，
                  ||x||₁ = |x₁| + |x₂| + |x₃|
                </p>
              </div>
              <div className="p-4 bg-cyan-50 rounded-lg">
                <h4 className="font-semibold text-cyan-900 mb-2">p = 2</h4>
                <p className="text-sm text-cyan-800">
                  球面，最常见的单位球，
                  ||x||₂ = √(x₁² + x₂² + x₃²)
                </p>
              </div>
              <div className="p-4 bg-sky-50 rounded-lg">
                <h4 className="font-semibold text-sky-900 mb-2">p = ∞</h4>
                <p className="text-sm text-sky-800">
                  立方体，边界平行于坐标平面，
                  ||x||_∞ = max(|x₁|, |x₂|, |x₃|)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 基于鸢尾花数据各种距离度量等高线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-violet-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">基于鸢尾花数据各种距离度量等高线</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                在真实数据（鸢尾花）上比较不同距离度量的等高线形状。
                展示从L1到L∞范数，以及标准化欧氏距离和马氏距离。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">导入数据</h3>
              <p className="text-slate-700">
                使用sepal_length和petal_length两个特征，计算协方差矩阵Σ和相关矩阵ρ。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">自定函数产生旋转网格</h3>
              <p className="text-slate-700">
                通过特征向量V旋转正交网格，展示数据的主方向。
              </p>
            </div>

            <IrisDistanceComparison />

            <div className="grid md:grid-cols-2 gap-6 mb-6 mt-8">
              <div className="p-6 bg-violet-50 rounded-lg">
                <h3 className="text-xl font-semibold text-violet-900 mb-3">欧氏距离</h3>
                <p className="text-violet-800">
                  d = √((x-μ₁)² + (y-μ₂)²)，等距线是同心圆。
                </p>
              </div>
              <div className="p-6 bg-purple-50 rounded-lg">
                <h3 className="text-xl font-semibold text-purple-900 mb-3">L1范数</h3>
                <p className="text-purple-800">
                  d = |x-μ₁| + |y-μ₂|，等距线是菱形。
                </p>
              </div>
              <div className="p-6 bg-fuchsia-50 rounded-lg">
                <h3 className="text-xl font-semibold text-fuchsia-900 mb-3">L1.5范数</h3>
                <p className="text-fuchsia-800">
                  d = (|x-μ₁|^1.5 + |y-μ₂|^1.5)^(1/1.5)，介于菱形和圆之间。
                </p>
              </div>
              <div className="p-6 bg-pink-50 rounded-lg">
                <h3 className="text-xl font-semibold text-pink-900 mb-3">L4范数</h3>
                <p className="text-pink-800">
                  d = (|x-μ₁|^4 + |y-μ₂|^4)^(1/4)，接近正方形。
                </p>
              </div>
              <div className="p-6 bg-rose-50 rounded-lg">
                <h3 className="text-xl font-semibold text-rose-900 mb-3">L8范数</h3>
                <p className="text-rose-800">
                  d = (|x-μ₁|^8 + |y-μ₂|^8)^(1/8)，更接近正方形。
                </p>
              </div>
              <div className="p-6 bg-red-50 rounded-lg">
                <h3 className="text-xl font-semibold text-red-900 mb-3">L_inf范数</h3>
                <p className="text-red-800">
                  d = max(|x-μ₁|, |y-μ₂|)，等距线是正方形。
                </p>
              </div>
              <div className="p-6 bg-orange-50 rounded-lg">
                <h3 className="text-xl font-semibold text-orange-900 mb-3">标准欧氏距离</h3>
                <p className="text-orange-800">
                  d = √((x-μ₁)²/σ₁² + (y-μ₂)²/σ₂²)，考虑不同特征的标准差。
                </p>
              </div>
              <div className="p-6 bg-amber-50 rounded-lg">
                <h3 className="text-xl font-semibold text-amber-900 mb-3">马氏距离</h3>
                <p className="text-amber-800">
                  d = √((x-μ)^T Σ^(-1) (x-μ))，考虑特征间的协方差，等距线是椭圆。
                </p>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl">
              <h4 className="text-xl font-semibold text-violet-900 mb-3">🎯 马氏距离的特殊性</h4>
              <p className="text-violet-800 mb-2">
                马氏距离考虑了特征间的相关性，通过协方差矩阵Σ归一化。
                等距线沿数据的主方向（特征向量）拉伸，形成椭圆而非圆。
              </p>
              <ul className="text-sm text-violet-700 space-y-1">
                <li>• 当Σ为单位矩阵时，退化为欧氏距离</li>
                <li>• 当Σ为对角矩阵时，退化为标准化欧氏距离</li>
                <li>• 马氏距离在统计学、异常检测、聚类分析中广泛应用</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-emerald-900 mb-4">💡 核心洞察</h2>
            <p className="text-emerald-800 leading-relaxed text-lg">
              距离与范数是数据科学的基石。从最简单的欧氏距离，到考虑不同维度重要性的加权距离，
              再到考虑特征相关性的马氏距离，每种距离度量都编码了对"相似性"的不同理解。
              Lp范数族展示了从曼哈顿街区(p=1)到欧几里得几何(p=2)再到棋盘距离(p=∞)的连续过渡。
              在机器学习中，选择合适的距离度量至关重要：KNN用欧氏距离，聚类可能用马氏距离，
              稀疏优化偏爱L1范数，神经网络常用L2正则化。理解距离的几何意义——等距线的形状、
              投影的含义、质心的位置——能帮助我们选择正确的度量，构建更好的模型。
              每一种连线方式都讲述着数据点之间关系的不同故事，每一个范数都定义了空间的不同结构。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 25: 距离与范数</p>
        </footer>
      </main>
    </div>
  );
}
