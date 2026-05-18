import Link from 'next/link';
import LinearFunction1D from '@/components/book2/LinearFunction1D';
import LinearFunction2D from '@/components/book2/LinearFunction2D';
import LinearFunction3D from '@/components/book2/LinearFunction3D';

export default function Chapter20() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">线性函数可视化</h1>
          <p className="text-2xl text-blue-100 mb-2">从一维直线到高维超平面</p>
          <p className="text-blue-200">理解线性关系的几何本质</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* 一元一次函数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">一元一次函数：直线的世界</h2>
          
          <div className="prose max-w-none mb-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              一元一次函数f(x) = ax + b是最基础的线性关系。参数a称为斜率，控制直线的倾斜程度；
              参数b称为截距，决定直线与y轴的交点位置。斜率为正时函数递增，为负时递减，
              斜率的绝对值越大，直线越陡峭。
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              最简单的例子是f(x) = x，这条通过原点的45度直线。它体现了最纯粹的线性关系：
              输出等于输入，每增加一个单位x，f(x)也增加一个单位。这种关系在机器学习的线性回归中是基础模型。
            </p>
          </div>

          <LinearFunction1D />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
              <h3 className="text-xl font-semibold text-blue-900 mb-3">📐 斜率的几何意义</h3>
              <p className="text-blue-800">
                斜率a = Δy/Δx，表示y随x变化的速率。在物理学中对应速度、加速度；
                在经济学中对应边际成本、边际收益。理解斜率是理解变化率的关键。
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl">
              <h3 className="text-xl font-semibold text-cyan-900 mb-3">📍 截距的作用</h3>
              <p className="text-cyan-800">
                截距b决定直线的初始位置。改变截距只会上下平移直线，不改变倾斜度。
                在实际问题中，截距常表示初始值或基准线。
              </p>
            </div>
          </div>
        </section>

        {/* 二元一次函数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">二元一次函数：三维空间的平面</h2>
          
          <div className="prose max-w-none mb-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              二元一次函数f(x₁, x₂) = ax₁ + bx₂ + c需要三维空间才能完整展示。
              这个函数在三维空间中表现为一个平面，两个自变量x₁和x₂确定平面上的位置，
              函数值f确定该位置的"高度"。
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              最简单的例子f(x₁, x₂) = x₁ + x₂形成一个通过原点的倾斜平面。
              我们可以用多种方式可视化这个平面：网格曲面展示完整的三维形状；
              等高线连接函数值相等的点，将三维信息投影到二维平面；
              沿不同方向的切片展示平面在特定截面的轮廓。
            </p>
          </div>

          <LinearFunction2D />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl">
              <h3 className="text-xl font-semibold text-indigo-900 mb-3">🌐 三维曲面</h3>
              <p className="text-indigo-800">
                网格曲面直观展示平面的空间形态。拖拽旋转视角，
                从不同角度观察平面，理解其倾斜方向和坡度。
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-xl">
              <h3 className="text-xl font-semibold text-purple-900 mb-3">📊 等高线投影</h3>
              <p className="text-purple-800">
                等高线是三维降二维的关键技术。线性函数的等高线是平行直线，
                间距反映函数值变化的快慢（梯度大小）。
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-xl">
              <h3 className="text-xl font-semibold text-fuchsia-900 mb-3">🔪 切片视图</h3>
              <p className="text-fuchsia-800">
                固定一个变量，观察函数在另一维度的变化。
                这种降维方法帮助我们从简单视角理解复杂关系。
              </p>
            </div>
          </div>
        </section>

        {/* 三元一次函数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">三元一次函数：超越三维的挑战</h2>
          
          <div className="prose max-w-none mb-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              三元一次函数f(x₁, x₂, x₃) = ax₁ + bx₂ + cx₃ + d需要四维空间（三个输入维度+一个输出维度）。
              由于人类只能感知三维空间，我们无法直接"看到"这个函数的完整形态。
              但通过巧妙的可视化技术，我们仍然可以理解它的性质。
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              <strong>等值面</strong>可视化显示函数值相等的三维曲面。对于线性函数，
              这些等值面是平行的平面，体现了函数的层次结构。
              <strong>切片技术</strong>则固定一个维度，将四维问题降到三维。
              沿x₁、x₂或x₃方向切片，每个切片都是一个二元函数的平面。
            </p>
          </div>

          <LinearFunction3D />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl">
              <h3 className="text-xl font-semibold text-purple-900 mb-3">📦 等值面：四维的投影</h3>
              <p className="text-purple-800">
                等值面技术将四维信息投影到三维。多个透明平行平面的叠加，
                让我们"看到"函数在不同值下的空间分布。线性函数的等值面总是平行的，
                这反映了线性关系的本质：恒定的变化率。
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-xl">
              <h3 className="text-xl font-semibold text-violet-900 mb-3">🔪 切片：降维的艺术</h3>
              <p className="text-violet-800">
                切片是理解高维函数的强大工具。固定x₃=c，得到一个f(x₁,x₂)平面；
                移动切片位置，观察平面如何平行移动。这种"连续切片"的思维方式，
                是理解高维数据的关键。
              </p>
            </div>
          </div>
        </section>

        {/* 线性的本质 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">📐 线性的本质</h2>
            <p className="text-blue-800 leading-relaxed text-lg mb-4">
              无论是一维直线、二维平面还是高维超平面，线性函数都具有两个核心性质：
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-900 mb-2">🔢 可加性</h3>
                <p className="text-blue-800">
                  f(x + y) = f(x) + f(y)<br/>
                  函数值的加法等于加法后的函数值
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-900 mb-2">✖️ 齐次性</h3>
                <p className="text-blue-800">
                  f(kx) = kf(x)<br/>
                  缩放输入等于缩放输出
                </p>
              </div>
            </div>
            <p className="text-blue-800 leading-relaxed text-lg mt-4">
              这两个性质确保了线性函数的"均匀性"：没有曲率，变化率恒定。
              在机器学习中，线性模型是最简单但也最基础的模型，
              更复杂的非线性模型往往建立在线性基础之上。
            </p>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">🔬 实际应用</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
              <h3 className="text-xl font-semibold text-blue-900 mb-3">🤖 机器学习</h3>
              <ul className="text-blue-800 space-y-2">
                <li>• <strong>线性回归</strong>：拟合数据趋势，预测连续值</li>
                <li>• <strong>逻辑回归</strong>：线性分类器的基础</li>
                <li>• <strong>神经网络</strong>：每层都是线性变换+激活</li>
                <li>• <strong>支持向量机</strong>：寻找最优分离超平面</li>
              </ul>
            </div>
            <div className="p-6 bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl">
              <h3 className="text-xl font-semibold text-cyan-900 mb-3">🔬 科学计算</h3>
              <ul className="text-cyan-800 space-y-2">
                <li>• <strong>物理场</strong>：电场、温度场的线性叠加</li>
                <li>• <strong>优化问题</strong>：线性规划求最优解</li>
                <li>• <strong>信号处理</strong>：线性滤波器、傅里叶变换</li>
                <li>• <strong>经济模型</strong>：供需关系、成本函数</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">💡 核心洞察</h2>
            <p className="text-blue-800 leading-relaxed text-lg">
              线性函数是简单的，但绝不是平凡的。从一维到高维，线性关系始终保持其核心性质。
              理解线性函数的几何表示——直线、平面、超平面——是理解更复杂函数的基础。
              可视化技术帮助我们突破维度限制：等高线将高维降到低维，切片将复杂分解为简单，
              等值面让我们"看到"不可见的维度。这些思维方式不仅适用于线性函数，
              更是理解整个数学和机器学习世界的钥匙。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 20: 线性函数可视化</p>
        </footer>
      </main>
    </div>
  );
}
