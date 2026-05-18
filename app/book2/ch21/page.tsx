import Link from 'next/link';
import QuadraticForm2D from '@/components/book2/QuadraticForm2D';
import QuadraticForm3D from '@/components/book2/QuadraticForm3D';

export default function Chapter21() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">二次型可视化</h1>
          <p className="text-2xl text-indigo-100 mb-2">Quadratic Forms · 从碗形到马鞍形</p>
          <p className="text-indigo-200">理解矩阵定性的几何意义</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* 21.1 二元二次型 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                21.1
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-slate-800">二元二次型</h2>
                <p className="text-slate-600">矩阵A的特征值决定曲面形状</p>
              </div>
            </div>

            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                二次型是形如Q(x) = x<sup>T</sup>Ax的函数，其中x是向量x = [x₁, x₂, ..., xₙ]<sup>T</sup>，
                A<sub>n×n</sub>是对称矩阵。对于一元函数，f(x) = x²就是二次型；
                对于二元函数，f(x₁, x₂) = x₁x₂也是二次型。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                通过<strong>特征值</strong>和<strong>特征向量</strong>分析，我们可以揭示矩阵的定性和行为。
                特别是<strong>正定性</strong>在二次型分析、优化方法、机器学习中具有重要意义。
                通过研究二次型，我们可以深入理解多元函数的形式和特点，为解决实际问题提供数学基础。
              </p>
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500 my-4">
                <p className="text-blue-900 text-sm">
                  💡 <strong>提示</strong>：说到二次型，就必须聊聊正定性。本章用图解法介绍过A<sub>2×2</sub>正定性。
                  下面我们逐一回顾。
                </p>
              </div>
            </div>

            <QuadraticForm2D />

            <div className="mt-8 space-y-6">
              {/* 正定 */}
              <div className="p-6 bg-gradient-to-br from-green-50 to-lime-50 rounded-xl border-2 border-green-200">
                <h3 className="text-2xl font-semibold text-green-900 mb-3">✅ 正定 (Positive Definite)</h3>
                <p className="text-green-800 mb-4">
                  矩阵A<sub>2×2</sub>是<strong>正定</strong>的，意味着f(x) = x<sup>T</sup>@A<sub>2×2</sub>@x
                  是一个开口朝上的抛物面，形状像碗。
                  除了(0, 0)，f(x) = x<sup>T</sup>@A<sub>2×2</sub>@x均大于0。(0, 0)为最小值，图中箭头都背离(0, 0)。
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-green-900 mb-2">A = [1, 0; 0, 1]</div>
                    <div className="text-sm text-green-800">f(x₁,x₂) = x₁² + x₂²</div>
                    <div className="text-xs text-green-700 mt-2">标准圆形等高线</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-green-900 mb-2">A = [1, 0; 0, 2]</div>
                    <div className="text-sm text-green-800">f(x₁,x₂) = x₁² + 2x₂²</div>
                    <div className="text-xs text-green-700 mt-2">椭圆等高线</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-green-900 mb-2">A = [1.5, 0.5; 0.5, 1.5]</div>
                    <div className="text-sm text-green-800">f(x₁,x₂) = 1.5x₁² + x₁x₂ + 1.5x₂²</div>
                    <div className="text-xs text-green-700 mt-2">旋转椭圆等高线</div>
                  </div>
                </div>
              </div>

              {/* 半正定 */}
              <div className="p-6 bg-gradient-to-br from-lime-50 to-yellow-50 rounded-xl border-2 border-lime-200">
                <h3 className="text-2xl font-semibold text-lime-900 mb-3">📐 半正定 (Positive Semi-Definite)</h3>
                <p className="text-lime-800 mb-4">
                  矩阵A<sub>2×2</sub>是<strong>半正定</strong>的，意味着f(x) = x<sup>T</sup>@A<sub>2×2</sub>@x
                  是个开口朝上的山谷面。
                  除了(0, 0)，f(x) = x<sup>T</sup>@A<sub>2×2</sub>@x均大于等于0。
                  山谷的谷底都是极小值，图中箭头都背离谷底所在直线。
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-lime-900 mb-2">A = [1, 0; 0, 0]</div>
                    <div className="text-sm text-lime-800">f(x₁,x₂) = x₁²</div>
                    <div className="text-xs text-lime-700 mt-2">平行线等高线（沿x₂无变化）</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-lime-900 mb-2">A = [0.5, -0.5; -0.5, 0.5]</div>
                    <div className="text-sm text-lime-800">f(x₁,x₂) = 0.5x₁² - x₁x₂ + 0.5x₂²</div>
                    <div className="text-xs text-lime-700 mt-2">对角线平行线</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-lime-900 mb-2">A = [0, 0; 0, 1]</div>
                    <div className="text-sm text-lime-800">f(x₁,x₂) = x₂²</div>
                    <div className="text-xs text-lime-700 mt-2">平行线等高线（沿x₁无变化）</div>
                  </div>
                </div>
              </div>

              {/* 负定 */}
              <div className="p-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl border-2 border-red-200">
                <h3 className="text-2xl font-semibold text-red-900 mb-3">❌ 负定 (Negative Definite)</h3>
                <p className="text-red-800 mb-4">
                  矩阵A<sub>2×2</sub>是<strong>负定</strong>的，意味着f(x) = x<sup>T</sup>@A<sub>2×2</sub>@x
                  是个开口朝下的抛物面。
                  除了(0, 0)，f(x) = x<sup>T</sup>@A<sub>2×2</sub>@x均小于0。(0, 0)为最大值，
                  图中箭头都指向(0, 0)。
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-red-900 mb-2">A = [-1, 0; 0, -1]</div>
                    <div className="text-sm text-red-800">f(x₁,x₂) = -x₁² - x₂²</div>
                    <div className="text-xs text-red-700 mt-2">圆形等高线（向下开口）</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-red-900 mb-2">A = [-1, 0; 0, -2]</div>
                    <div className="text-sm text-red-800">f(x₁,x₂) = -x₁² - 2x₂²</div>
                    <div className="text-xs text-red-700 mt-2">椭圆等高线（向下开口）</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-red-900 mb-2">A = [-1.5, -0.5; -0.5, -1.5]</div>
                    <div className="text-sm text-red-800">f(x₁,x₂) = -1.5x₁² - x₁x₂ - 1.5x₂²</div>
                    <div className="text-xs text-red-700 mt-2">旋转椭圆（向下开口）</div>
                  </div>
                </div>
              </div>

              {/* 半负定 */}
              <div className="p-6 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border-2 border-orange-200">
                <h3 className="text-2xl font-semibold text-orange-900 mb-3">📐 半负定 (Negative Semi-Definite)</h3>
                <p className="text-orange-800 mb-4">
                  矩阵A<sub>2×2</sub>是<strong>半负定</strong>的，意味着f(x) = x<sup>T</sup>@A<sub>2×2</sub>@x
                  是个开口朝下的山脊面。除了(0, 0)，f(x) = x<sup>T</sup>@A<sub>2×2</sub>@x均小于等于0。
                  山脊的顶端都是极大值，图中箭头指向山脊顶端所在直线。
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-orange-900 mb-2">A = [-1, 0; 0, 0]</div>
                    <div className="text-sm text-orange-800">f(x₁,x₂) = -x₁²</div>
                    <div className="text-xs text-orange-700 mt-2">平行线等高线（沿x₂无变化）</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-orange-900 mb-2">A = [-0.5, 0.5; 0.5, -0.5]</div>
                    <div className="text-sm text-orange-800">f(x₁,x₂) = -0.5x₁² + x₁x₂ - 0.5x₂²</div>
                    <div className="text-xs text-orange-700 mt-2">对角线平行线</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-orange-900 mb-2">A = [0, 0; 0, -1]</div>
                    <div className="text-sm text-orange-800">f(x₁,x₂) = -x₂²</div>
                    <div className="text-xs text-orange-700 mt-2">平行线等高线（沿x₁无变化）</div>
                  </div>
                </div>
              </div>

              {/* 不定 */}
              <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
                <h3 className="text-2xl font-semibold text-purple-900 mb-3">🔀 不定 (Indefinite)</h3>
                <p className="text-purple-800 mb-4">
                  矩阵A<sub>2×2</sub><strong>不定</strong>，意味着f(x) = x<sup>T</sup>@A<sub>2×2</sub>@x
                  是个马鞍面。(0, 0)为鞍点。f(x) = x<sup>T</sup>@A<sub>2×2</sub>@x将不定。
                  图中有些箭头背离(0, 0)，有些指向(0, 0)。
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-purple-900 mb-2">A = [1, 0; 0, -1]</div>
                    <div className="text-sm text-purple-800">f(x₁,x₂) = x₁² - x₂²</div>
                    <div className="text-xs text-purple-700 mt-2">双曲线等高线</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-purple-900 mb-2">A = [-1, 0; 0, 1]</div>
                    <div className="text-sm text-purple-800">f(x₁,x₂) = -x₁² + x₂²</div>
                    <div className="text-xs text-purple-700 mt-2">双曲线等高线（旋转）</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-mono text-sm text-purple-900 mb-2">A = [0, 1; 1, 0]</div>
                    <div className="text-sm text-purple-800">f(x₁,x₂) = 2x₁x₂</div>
                    <div className="text-xs text-purple-700 mt-2">双曲线等高线（对角）</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
              <h3 className="text-xl font-semibold text-blue-900 mb-3">🧮 梯度的几何意义</h3>
              <p className="text-blue-800 leading-relaxed">
                对于二元函数，在函数曲面上任意一点的<strong>梯度</strong>(gradient)告诉我们在给定点上函数
                增长最快的方向，也就是"上山"最陡峭的方向。如果我们沿着梯度的方向走，函数值增加最快；
                反过来，梯度的反方向就是"下山"最快的方向。当然，我们每走一步，随着位置变化，
                梯度值一般会随之改变。
              </p>
            </div>
          </div>
        </section>

        {/* 21.2 三元二次型 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                21.2
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-slate-800">三元二次型</h2>
                <p className="text-slate-600">切豆腐：外立面与切片技术</p>
              </div>
            </div>

            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                三元二次型f(x₁, x₂, x₃) = x<sup>T</sup>Ax需要四维空间（三个输入+一个输出）。
                为了在三维空间中可视化，我们采用<strong>"切豆腐"</strong>策略：
                通过<strong>外立面</strong>和<strong>切片展开</strong>技术将高维信息降维呈现。
              </p>
              <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500 my-4">
                <p className="text-purple-900 text-sm">
                  📝 <strong>请大家思考</strong>：如何把可视化代码写成一个自定义函数？
                </p>
              </div>
            </div>

            <QuadraticForm3D />

            <div className="mt-8 space-y-6">
              {/* 外立面 */}
              <div className="p-6 bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-xl border-2 border-purple-200">
                <h3 className="text-2xl font-semibold text-purple-900 mb-3">🏠 外立面可视化</h3>
                <p className="text-purple-800 mb-4">
                  同时在三个坐标平面上绘制三维等高线（填充+轮廓线）：
                </p>
                <ul className="text-purple-800 space-y-2">
                  <li>• <strong>顶面</strong>：x₃ = max，展示f(x₁, x₂, x₃_max)的等高线</li>
                  <li>• <strong>前面</strong>：x₂ = min，展示f(x₁, x₂_min, x₃)的等高线</li>
                  <li>• <strong>左面</strong>：x₁ = min，展示f(x₁_min, x₂, x₃)的等高线</li>
                </ul>
                <p className="text-purple-800 mt-4">
                  通过颜色条(colorbar)显示函数值范围。绘制框线时，zorder控制呈现artist的先后顺序，
                  zorder越小置于越底层，赋值很大确保置于最顶层。
                </p>
              </div>

              {/* 切片展开 */}
              <div className="p-6 bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-xl border-2 border-fuchsia-200">
                <h3 className="text-2xl font-semibold text-fuchsia-900 mb-3">🔪 切片展开技术</h3>
                <p className="text-fuchsia-800 mb-4">
                  沿三个坐标轴方向分别切片，每个方向展示多个平行切片：
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-semibold text-fuchsia-900 mb-2">沿x₃切片</div>
                    <div className="text-sm text-fuchsia-800">
                      固定x₃ = c，展示f(x₁, x₂, c)在x₁-x₂平面的等高线。
                      从x₃ = -2到x₃ = 2，每隔一定间隔取一片。
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-semibold text-fuchsia-900 mb-2">沿x₂切片</div>
                    <div className="text-sm text-fuchsia-800">
                      固定x₂ = c，展示f(x₁, c, x₃)在x₁-x₃平面的等高线。
                      从x₂ = -2到x₂ = 2，每隔一定间隔取一片。
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="font-semibold text-fuchsia-900 mb-2">沿x₁切片</div>
                    <div className="text-sm text-fuchsia-800">
                      固定x₁ = c，展示f(c, x₂, x₃)在x₂-x₃平面的等高线。
                      从x₁ = -2到x₁ = 2，每隔一定间隔取一片。
                    </div>
                  </div>
                </div>
              </div>

              {/* 示例矩阵 */}
              <div className="p-6 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl border-2 border-pink-200">
                <h3 className="text-2xl font-semibold text-pink-900 mb-3">📐 示例：双曲抛物面</h3>
                <p className="text-pink-800 mb-4">
                  考虑对角矩阵A = diag(1, 0, -1)，矩阵秩为2，函数为f(x₁,x₂,x₃) = x₁² - x₃²。
                </p>
                <p className="text-pink-800">
                  这是一个经典的<strong>双曲抛物面</strong>（马鞍面）。沿x₁方向开口向上，
                  沿x₃方向开口向下，x₂方向无变化。三个方向的切片展示了这个曲面的完整特征：
                  外立面显示在边界的函数值分布，而内部切片揭示了函数如何在三维空间中变化。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4">💡 核心洞察</h2>
            <p className="text-indigo-800 leading-relaxed text-lg">
              二次型将抽象的矩阵运算具象化为可见的几何曲面。正定矩阵对应碗形（凸函数），
              负定对应倒碗形（凹函数），不定对应马鞍面，半定对应退化曲面。
              特征值的符号决定曲率方向，特征值的大小决定曲率陡峭程度。
              理解二次型的几何意义，是理解优化理论、机器学习中的损失函数、
              数据分析中的协方差矩阵的关键。梯度向量场指示函数值增长最快的方向，
              在优化算法中引导我们寻找极值点。三元及更高维二次型通过切片和投影技术降维可视化，
              让我们能够"看到"高维空间中的数学结构。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 21: 二次型可视化</p>
        </footer>
      </main>
    </div>
  );
}
