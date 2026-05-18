import Link from 'next/link';
import IrrationalNumberHeatmap from '@/components/book2/IrrationalNumberHeatmap';
import BivariateGaussianExplorer from '@/components/book2/BivariateGaussianExplorer';
import RandomWalkTrend from '@/components/book2/RandomWalkTrend';

export default function Chapter31() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">热图、概率密度与随机过程</h1>
          <p className="text-2xl text-indigo-100 mb-2">Heatmap, Density & Stochastic Process</p>
          <p className="text-indigo-200">从数字艺术到统计分布，再到随机行走</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* 用热图展示无理数的小数位 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-indigo-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">用热图展示无理数的小数位</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                使用高精度数学库mpmath获取无理数的大量小数位（1025位），
                将这些数字（0-9）映射为颜色，reshape为32×32矩阵，
                用seaborn热图可视化。这种方法将抽象的数字序列转化为视觉图案，
                揭示无理数小数位分布的随机性或潜在模式。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">高精度计算</h3>
              <p className="text-slate-700 text-sm mb-2">
                使用mpmath库设置精度：mp.dps = 2^10 + 1 = 1025位小数
              </p>
              <p className="text-xs text-slate-600 font-mono">
                mp.dps = 2**10 + 1<br/>
                digits = str(mp.pi)[2:]  # 去掉"3."<br/>
                digits_matrix = np.array([int(x) for x in digits]).reshape((32, 32))
              </p>
            </div>

            <IrrationalNumberHeatmap />

            <div className="grid md:grid-cols-4 gap-4 mt-8">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">🥧 π（圆周率）</h4>
                <p className="text-sm text-blue-800">
                  π = 3.14159265...<br/>
                  圆周长与直径之比
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">📈 e（自然常数）</h4>
                <p className="text-sm text-green-800">
                  e = 2.71828182...<br/>
                  自然对数的底数
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">📐 √2（根号2）</h4>
                <p className="text-sm text-purple-800">
                  √2 = 1.41421356...<br/>
                  正方形对角线长度
                </p>
              </div>
              <div className="p-4 bg-amber-50 rounded-lg">
                <h4 className="font-semibold text-amber-900 mb-2">✨ φ（黄金分割比）</h4>
                <p className="text-sm text-amber-800">
                  φ = 1.61803398...<br/>
                  (1+√5)/2
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 从散点到概率密度 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-cyan-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">从散点到概率密度</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                使用鸢尾花数据集（iris）展示如何从离散的散点图过渡到连续的概率密度估计（KDE）。
                核密度估计（Kernel Density Estimation）用高斯核对数据点进行平滑，
                估计二维空间中的概率密度函数。详细理论参考《统计至简》第17章。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-xl font-semibold text-slate-800 mb-3">KDE等高线图</h3>
                <p className="text-slate-700 text-sm mb-2">
                  使用seaborn.kdeplot绘制核密度估计等高线填充图
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  sns.kdeplot(data=iris, x="sepal_length", y="sepal_width",<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;fill=True, cmap='RdYlBu_r', n_levels=20)
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-xl font-semibold text-slate-800 mb-3">散点+等高线</h3>
                <p className="text-slate-700 text-sm mb-2">
                  使用scipy.stats.gaussian_kde计算PDF，叠加到散点图上
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  kernel = st.gaussian_kde(samples.T)<br/>
                  plt.contour(XX, YY, PDF, levels=15)
                </p>
              </div>
            </div>

            <div className="mb-8 p-4 bg-cyan-50 rounded-lg">
              <h3 className="text-xl font-semibold text-cyan-800 mb-3">用散点颜色代表概率密度</h3>
              <p className="text-slate-700 text-sm">
                将每个散点的颜色映射到该位置的概率密度值，
                密度高的区域点颜色深，密度低的区域点颜色浅。
              </p>
              <p className="text-xs text-cyan-700 mt-2 font-mono">
                sns.scatterplot(x="sepal_length", y="sepal_width",<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;hue=kernel(samples.T), palette='RdYlBu_r')
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">🎨 自定义色谱</h4>
                <p className="text-sm text-blue-800">
                  使用sns.light_palette('#0091FE', as_cmap=True)创建自定义蓝色渐变色谱。
                  也可使用dark_palette创建深色渐变。
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">🌸 按物种分类</h4>
                <p className="text-sm text-green-800">
                  设置hue="species"，为三个鸢尾花物种分别绘制KDE等高线，
                  fill=False仅显示等高线不填充。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 满足二元高斯分布的随机数 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">满足二元高斯分布的随机数</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                生成服从二元高斯分布的随机样本，叠加理论概率密度函数（PDF）的等高线。
                协方差矩阵控制两个变量的相关性：相关系数ρ决定椭圆的倾斜方向和程度。
                ρ&gt;0时正相关（右上倾斜），ρ&lt;0时负相关（左上倾斜），ρ=0时独立（圆形）。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">协方差矩阵</h3>
              <p className="text-slate-700 text-sm mb-2">
                SIGMA = [[σ_X², σ_X·σ_Y·ρ], [σ_X·σ_Y·ρ, σ_Y²]]
              </p>
              <p className="text-xs text-slate-600">
                当σ_X = σ_Y = 1时，SIGMA = [[1, ρ], [ρ, 1]]<br/>
                ρ ∈ [-1, 1]是相关系数，控制X和Y的线性相关性
              </p>
            </div>

            <BivariateGaussianExplorer />

            <div className="grid md:grid-cols-3 gap-4 mt-8">
              <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg">
                <h4 className="font-semibold text-red-900 mb-2">📈 ρ = +0.8</h4>
                <p className="text-sm text-red-800">
                  强正相关：X增大时Y倾向增大，
                  椭圆主轴右上-左下方向。
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg">
                <h4 className="font-semibold text-slate-900 mb-2">⭕ ρ = 0</h4>
                <p className="text-sm text-slate-800">
                  零相关（独立）：X和Y无线性关系，
                  分布呈圆形。
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">📉 ρ = -0.8</h4>
                <p className="text-sm text-blue-800">
                  强负相关：X增大时Y倾向减小，
                  椭圆主轴左上-右下方向。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 用色谱分段渲染一条曲线 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-rose-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">用色谱分段渲染一条曲线</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                使用matplotlib的LineCollection技术，将一条曲线打散成多个线段，
                每个线段用不同颜色渲染，形成连续的颜色梯度效果。
                这种技术特别适用于可视化时间序列、轨迹等数据，
                用颜色编码时间或其他连续变量。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-xl font-semibold text-slate-800 mb-3">1. 定义函数</h3>
                <p className="text-slate-700 text-sm mb-2">
                  <strong>colorline(x, y, cmap)</strong>：主函数
                </p>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• 调用make_segments将曲线打散</li>
                  <li>• 使用LineCollection创建线段集合</li>
                  <li>• array参数控制每段的颜色映射值</li>
                </ul>
                <p className="text-slate-700 text-sm mt-2">
                  <strong>make_segments(x, y)</strong>：辅助函数
                </p>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• 将点转换为形状(-1, 1, 2)</li>
                  <li>• 连接相邻点形成线段</li>
                </ul>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <h3 className="text-xl font-semibold text-slate-800 mb-3">2. 生成随机轨迹</h3>
                <p className="text-slate-700 text-sm mb-2">
                  二维随机行走：
                </p>
                <p className="text-xs text-slate-600 font-mono">
                  delta_x = np.random.normal(0, 1, N)<br/>
                  delta_y = np.random.normal(0, 1, N)<br/>
                  disp_x = np.cumsum(delta_x)<br/>
                  disp_y = np.cumsum(delta_y)
                </p>
                <p className="text-xs text-slate-600 mt-2">
                  累加生成连续轨迹，添加起点(0, 0)
                </p>
              </div>
            </div>

            <div className="mb-8 p-4 bg-rose-50 rounded-lg">
              <h3 className="text-xl font-semibold text-rose-800 mb-3">3-5. 可视化单条和多条曲线</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-rose-700">
                <div>
                  <p className="font-semibold mb-1">单条曲线（N_steps=10000）</p>
                  <ul className="text-xs space-y-1">
                    <li>• 黑色背景（dark_background）</li>
                    <li>• rainbow_r色谱（反向彩虹）</li>
                    <li>• 标记起点和终点（白色×）</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold mb-1">多条曲线（50条×200步）</p>
                  <ul className="text-xs space-y-1">
                    <li>• for循环绘制每条轨迹</li>
                    <li>• rainbow色谱分段着色</li>
                    <li>• σ=1, Δt=0.2参数</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">🎨 LineCollection</h4>
                <p className="text-sm text-purple-800">
                  matplotlib核心技术，
                  高效渲染大量线段并单独着色。
                </p>
              </div>
              <div className="p-4 bg-indigo-50 rounded-lg">
                <h4 className="font-semibold text-indigo-900 mb-2">🌈 颜色映射</h4>
                <p className="text-sm text-indigo-800">
                  array参数用np.linspace(0, 1, N)，
                  线性映射到色谱。
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">⏱️ 时间编码</h4>
                <p className="text-sm text-blue-800">
                  颜色代表时间进度，
                  直观展示轨迹演化过程。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 随机行走的趋势 */}
        <section className="mb-16">
          <div className="bg-white rounded-xl border-2 border-green-200 p-6">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">随机行走的趋势</h2>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-slate-700 leading-relaxed">
                生成带漂移率μ的随机行走，绘制多条路径、均值轨迹和置信区域。
                置信区域由理论公式 μt ± kσ√t 确定（k=1,2,3对应约68%, 95%, 99.7%）。
                漂移率μ控制长期趋势：μ&gt;0向上漂移，μ&lt;0向下漂移，μ=0无趋势。
              </p>
            </div>

            <div className="mb-8 p-4 bg-slate-50 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">增量公式</h3>
              <p className="text-slate-700 text-sm mb-2">
                ΔX ~ N(μ·Δt, σ·√Δt) = N(μ·Δt, σ²·Δt)
              </p>
              <p className="text-xs text-slate-600">
                • 无漂移：μ=0，纯随机游走（布朗运动）<br/>
                • 有漂移：μ≠0，带趋势的随机过程
              </p>
            </div>

            <RandomWalkTrend />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                <h4 className="text-lg font-semibold text-blue-900 mb-2">📐 置信区域公式</h4>
                <p className="text-sm text-blue-800 mb-2">
                  在时刻t，随机行走X_t的分布为：
                </p>
                <p className="text-xs text-blue-700 font-mono">
                  E[X_t] = μ·t<br/>
                  Var[X_t] = σ²·t<br/>
                  std[X_t] = σ·√t
                </p>
                <p className="text-xs text-blue-600 mt-2">
                  因此置信区域为：μt ± kσ√t，随时间扩大
                </p>
              </div>

              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                <h4 className="text-lg font-semibold text-green-900 mb-2">🎯 实际应用</h4>
                <div className="text-sm text-green-800 space-y-1">
                  <p><strong>金融：</strong>股价模型（几何布朗运动）</p>
                  <p><strong>物理：</strong>粒子扩散、热传导</p>
                  <p><strong>生物：</strong>种群动态、基因漂变</p>
                  <p><strong>工程：</strong>信号处理、控制系统</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border-2 border-indigo-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4">💡 核心洞察</h2>
            <p className="text-indigo-800 leading-relaxed text-lg mb-4">
              本章展示了数据可视化的多样性——从无理数的数字艺术到统计分布的概率密度，
              再到随机过程的时间演化。每种可视化方法都揭示了数据的不同侧面：
              热图将离散数字转化为连续色彩模式，KDE将散点平滑为概率密度曲面，
              二元高斯分布用等高线展示相关性的几何意义，分段着色用颜色编码时间信息，
              随机行走的置信带则揭示了不确定性如何随时间增长。
            </p>
            <p className="text-indigo-800 leading-relaxed text-lg mb-4">
              无理数的热图可视化虽然看似简单，却蕴含深刻意义——真正随机的数字序列
              不应呈现明显的视觉模式。这种"缺乏模式"本身就是一种模式，
              证明了无理数小数位的统计独立性。而在概率密度估计中，
              我们看到了从离散到连续的转化——KDE不仅仅是数据的平滑，
              更是从有限样本到总体分布的推断，这是统计学的核心思想。
            </p>
            <p className="text-indigo-800 leading-relaxed text-lg">
              二元高斯分布的相关性可视化直观展示了协方差矩阵的几何意义——
              正相关对应右上倾斜的椭圆，负相关对应左上倾斜，零相关对应圆形。
              这种几何直觉在多元统计、主成分分析、机器学习中无处不在。
              最后，随机行走的趋势带可视化揭示了随机过程的一个基本事实：
              不确定性随时间平方根速度增长（σ√t），而确定性趋势线性增长（μt）。
              这种"信噪比"随时间演化的规律，解释了为什么长期预测如此困难，
              也是金融风险管理、气候预测、流行病学模型的理论基础。
              从静态的热图到动态的随机过程，我们看到可视化如何帮助理解
              从确定性到随机性、从离散到连续、从静态到动态的数学概念。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 31: 热图、概率密度与随机过程</p>
        </footer>
      </main>
    </div>
  );
}
