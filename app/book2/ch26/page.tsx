import Link from 'next/link';
import TextAffineTransform from '@/components/book2/TextAffineTransform';
import AffineTransformExplorer from '@/components/book2/AffineTransformExplorer';
import CircleToEllipseTransform from '@/components/book2/CircleToEllipseTransform';
import ProjectionExplorer from '@/components/book2/ProjectionExplorer';
import MultiDirectionProjection from '@/components/book2/MultiDirectionProjection';

export default function Chapter26() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-violet-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-violet-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">仿射变换与投影</h1>
          <p className="text-2xl text-violet-100 mb-2">Affine Transformation & Projection</p>
          <p className="text-violet-200">从文字变换到网格变形，从圆到椭圆，从2D到1D投影</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* 扁平化文字对象的仿射变换 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-violet-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">扁平化文字对象的仿射变换</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                使用matplotlib的TextPath和Affine2D可以对文字进行各种几何变换。
                文字被转换为路径对象，然后应用平移、旋转、缩放、剪切等变换。
              </p>
            </div>

            <TextAffineTransform />

            <div className="grid md:grid-cols-3 gap-6 mb-8 mt-8">
              <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">原图</h3>
                <p className="text-blue-800 text-sm">
                  原始文字"Visualize"位于原点，未经任何变换。
                </p>
              </div>
              <div className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
                <h3 className="text-lg font-semibold text-indigo-900 mb-3">平移</h3>
                <p className="text-indigo-800 text-sm">
                  translate(50, 50)，文字整体移动到新位置。
                </p>
              </div>
              <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                <h3 className="text-lg font-semibold text-purple-900 mb-3">缩放</h3>
                <p className="text-purple-800 text-sm">
                  scale(2, 5)，横向放大2倍，纵向放大5倍。
                </p>
              </div>
              <div className="p-6 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg">
                <h3 className="text-lg font-semibold text-pink-900 mb-3">缩放、旋转、平移</h3>
                <p className="text-pink-800 text-sm">
                  scale(2,2).rotate(45).translate(20,20)，组合变换。
                </p>
              </div>
              <div className="p-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg">
                <h3 className="text-lg font-semibold text-orange-900 mb-3">缩放、沿y剪切</h3>
                <p className="text-orange-800 text-sm">
                  scale(2,2).skew_deg(0,20)，沿y轴剪切20度。
                </p>
              </div>
              <div className="p-6 bg-gradient-to-r from-yellow-50 to-lime-50 rounded-lg">
                <h3 className="text-lg font-semibold text-yellow-900 mb-3">缩放、沿x剪切</h3>
                <p className="text-yellow-800 text-sm">
                  scale(2,2).skew_deg(50,0)，沿x轴剪切50度。
                </p>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl">
              <h4 className="text-xl font-semibold text-violet-900 mb-3">💡 变换组合</h4>
              <p className="text-violet-800 mb-2">
                仿射变换可以通过矩阵乘法组合。变换的顺序很重要：
                先缩放再旋转 与 先旋转再缩放 的结果不同。
              </p>
              <p className="text-sm text-violet-700">
                使用链式调用时，变换从右向左应用（矩阵乘法的顺序）。
              </p>
            </div>
          </div>
        </section>

        {/* 平面网格的仿射变换 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-blue-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">平面网格的仿射变换</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                通过对正交网格应用不同的仿射变换，可以直观展示变换对平面的影响。
                仿射变换保持直线的平行性，但可能改变角度、距离和面积。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">产生网格数据</h3>
              <p className="text-slate-700">
                在[-5, 5] × [-5, 5]范围内生成11×11的正交网格，共121个点。
                网格的变换可视化了变换矩阵对整个平面的作用。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">自定义可视化函数</h3>
              <p className="text-slate-700">
                用灰色绘制原始网格，蓝色绘制变换后的网格，用彩虹色标注网格点。
              </p>
            </div>

            <AffineTransformExplorer />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">线性变换（过原点）</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-2">旋转</h4>
                    <p className="text-sm text-purple-800">
                      R(θ) = [[cosθ, -sinθ], [sinθ, cosθ]]<br/>
                      绕原点逆时针旋转30度
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">缩放</h4>
                    <p className="text-sm text-green-800">
                      等比例：S = [[k, 0], [0, k]]<br/>
                      非等比：S = [[a, 0], [0, b]]
                    </p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <h4 className="font-semibold text-orange-900 mb-2">镜像</h4>
                    <p className="text-sm text-orange-800">
                      横轴：M = [[1, 0], [0, -1]]<br/>
                      纵轴：M = [[-1, 0], [0, 1]]
                    </p>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h4 className="font-semibold text-red-900 mb-2">投影</h4>
                    <p className="text-sm text-red-800">
                      横轴：P = [[1, 0], [0, 0]]<br/>
                      纵轴：P = [[0, 0], [0, 1]]<br/>
                      直线：P = vv^T
                    </p>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-lg">
                    <h4 className="font-semibold text-amber-900 mb-2">剪切</h4>
                    <p className="text-sm text-amber-800">
                      沿x：T = [[1, 0], [k, 1]]<br/>
                      沿y：T = [[1, k], [0, 1]]
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">仿射变换（可不过原点）</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">平移</h4>
                    <p className="text-sm text-blue-800">
                      x' = x + t，其中t = [4.5, -1.5]<br/>
                      整体移动，不改变形状和方向
                    </p>
                  </div>
                  <div className="p-4 bg-cyan-50 rounded-lg">
                    <h4 className="font-semibold text-cyan-900 mb-2">先平移，再旋转</h4>
                    <p className="text-sm text-cyan-800">
                      x' = (x + t)R<br/>
                      先移动质心，再绕新质心旋转
                    </p>
                  </div>
                  <div className="p-4 bg-teal-50 rounded-lg">
                    <h4 className="font-semibold text-teal-900 mb-2">先旋转，再平移</h4>
                    <p className="text-sm text-teal-800">
                      x' = xR + t<br/>
                      先绕原点旋转，再平移
                    </p>
                  </div>
                  <div className="p-4 bg-indigo-50 rounded-lg">
                    <h4 className="font-semibold text-indigo-900 mb-2">先缩放，再旋转</h4>
                    <p className="text-sm text-indigo-800">
                      x' = xSR<br/>
                      结果为斜的椭圆网格
                    </p>
                  </div>
                  <div className="p-4 bg-violet-50 rounded-lg">
                    <h4 className="font-semibold text-violet-900 mb-2">先旋转，再缩放</h4>
                    <p className="text-sm text-violet-800">
                      x' = xRS<br/>
                      结果为正的椭圆网格
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 正圆散点的几何变换 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">正圆散点的几何变换</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                单位圆上的点经过旋转和Cholesky分解变换后，变为椭圆上的点。
                这展示了协方差矩阵如何决定多元高斯分布的形状和方向。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">产生数据</h3>
              <p className="text-slate-700 mb-2">
                在单位圆上均匀采样37个点，用彩虹色标记。
                同时绘制1/4正方形和完整正方形作为参考。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Chol分解</h3>
              <p className="text-slate-700 mb-2">
                协方差矩阵ΣIGMA = A^T A，通过Cholesky分解得到R。
                变换x' = U·R·x，其中U是旋转矩阵。
              </p>
              <p className="text-sm text-slate-600">
                这种变换将标准正态分布转换为具有任意协方差的多元正态分布。
              </p>
            </div>

            <CircleToEllipseTransform />

            <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
              <h4 className="text-xl font-semibold text-purple-900 mb-3">🎯 统计意义</h4>
              <p className="text-purple-800 mb-2">
                椭圆的主轴对应协方差矩阵的特征向量，
                主轴长度对应特征值的平方根。
              </p>
              <ul className="text-sm text-purple-700 space-y-1">
                <li>• 旋转角度决定椭圆的主方向</li>
                <li>• Cholesky分解决定椭圆的形状（长短轴比）</li>
                <li>• 正方形的变换展示了坐标系的扭曲</li>
                <li>• 彩色点的轨迹展示了变换的连续性</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 平面点线投影 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-cyan-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">平面点线投影</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                将鸢尾花数据投影到不同角度的直线上，观察投影后的分布特征。
                投影是降维的基本操作，用于特征提取和数据可视化。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">自定义函数</h3>
              <p className="text-slate-700 mb-2">
                normal_pdf_1d()：计算一元高斯分布的概率密度函数<br/>
                draw_vector()：绘制投影方向的箭头
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">导入数据</h3>
              <p className="text-slate-700">
                使用鸢尾花数据的前两个特征：sepal_length和sepal_width。
                计算马氏距离等高线作为背景。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">处理数据</h3>
              <p className="text-slate-700">
                对7个不同角度（0°, 15°, 30°, 45°, 60°, 75°, 90°）进行投影。
                计算每个投影方向的均值和标准差，标准差反映了该方向的方差。
              </p>
            </div>

            <ProjectionExplorer />

            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="p-4 bg-cyan-50 rounded-lg">
                <h4 className="font-semibold text-cyan-900 mb-2">📊 投影值</h4>
                <p className="text-sm text-cyan-800">
                  z = x·v = x₁cosθ + x₂sinθ<br/>
                  将2D点投影到1D直线，得到标量值
                </p>
              </div>
              <div className="p-4 bg-teal-50 rounded-lg">
                <h4 className="font-semibold text-teal-900 mb-2">📍 投影点</h4>
                <p className="text-sm text-teal-800">
                  x' = z·v<br/>
                  投影值乘以方向向量，得到2D平面上的投影点
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">📈 投影分布</h4>
                <p className="text-sm text-blue-800">
                  投影后的1D数据近似服从高斯分布，
                  用PDF曲线可视化
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 二维数据分别朝16个不同方向投影 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">二维数据分别朝16个不同方向投影</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                同时展示向16个均匀分布的方向（每隔22.5度）的投影结果。
                形成一个放射状的投影可视化，直观展示数据在各个方向的分布。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">自定义函数</h3>
              <p className="text-slate-700">
                normal_pdf_1d()：计算一元高斯分布PDF，用于绘制投影后的分布曲线。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">创建数据</h3>
              <p className="text-slate-700">
                生成具有相关性的二维数据，协方差矩阵cov = [[1, 0.86], [0.86, 1]]。
                相关系数ρ = 0.86表示强正相关。
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">可视化</h3>
              <p className="text-slate-700 mb-4">
                将16个投影方向均匀分布在360度范围内，用HSV色谱的不同颜色标记。
                每个方向的投影结果包括：投影点、连线、PDF曲线。
              </p>
            </div>

            <MultiDirectionProjection />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
                <h4 className="text-lg font-semibold text-indigo-900 mb-3">🌈 颜色编码</h4>
                <p className="text-indigo-800 mb-2">
                  16个投影方向用彩虹色标记，从红色到紫色循环。
                  相同颜色的元素（点、线、曲线）属于同一投影方向。
                </p>
              </div>
              <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                <h4 className="text-lg font-semibold text-purple-900 mb-3">📐 投影特性</h4>
                <p className="text-purple-800 mb-2">
                  投影到不过原点的直线：投影点分布在半径R=18的圆上。
                  每个方向的PDF曲线垂直于投影直线，展示1D分布。
                </p>
              </div>
            </div>

            <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
              <h4 className="text-xl font-semibold text-blue-900 mb-3">🎯 关键洞察</h4>
              <p className="text-blue-800 mb-2">
                在相关性较强的方向（对角线附近），投影后的方差最大，PDF曲线更扁平。
                在相关性较弱的方向，投影后的方差较小，PDF曲线更尖锐。
              </p>
              <p className="text-sm text-blue-700">
                主成分分析（PCA）就是寻找方差最大的投影方向。
              </p>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-violet-50 to-purple-50 border-2 border-violet-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-violet-900 mb-4">💡 核心洞察</h2>
            <p className="text-violet-800 leading-relaxed text-lg mb-4">
              仿射变换是理解数据几何的基础。从最简单的平移，到保持形状的旋转和缩放，
              再到改变角度的剪切和投影，每种变换都编码了对数据空间的不同操作。
              文字的变换展示了路径对象的灵活性，网格的变换揭示了矩阵对整个平面的作用，
              圆到椭圆的变换连接了线性代数与统计学——协方差矩阵决定了多元高斯分布的形状。
            </p>
            <p className="text-violet-800 leading-relaxed text-lg">
              投影是降维的核心操作。将高维数据投影到低维子空间，既是数据可视化的必要手段，
              也是特征提取的基本方法。不同投影方向保留了数据的不同信息——最大方差方向（PCA主成分）
              保留了最多的能量，Fisher判别方向最大化了类间分离。16个方向的投影可视化
              形成了一个完整的"指纹"，展示了数据在所有方向的特性。理解变换的几何意义——
              从保持什么（距离、角度、平行性）到改变什么（形状、大小、方向），
              能帮助我们选择合适的变换来解决实际问题。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 26: 仿射变换与投影</p>
        </footer>
      </main>
    </div>
  );
}
