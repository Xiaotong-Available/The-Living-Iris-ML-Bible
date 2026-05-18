import Link from 'next/link';
import Image from 'next/image';
import UnivariateGaussianExplorer from '@/components/book2/UnivariateGaussianExplorer';
import BetaDistributionExplorer from '@/components/book2/BetaDistributionExplorer';
import PeaksFunctionExplorer from '@/components/book2/PeaksFunctionExplorer';
import GridSpecDemo from '@/components/book2/GridSpecDemo';
import DirichletDistributionExplorer from '@/components/book2/DirichletDistributionExplorer';

export default function Chapter03() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-teal-600 to-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-teal-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第03章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">布局</h1>
          <p className="text-2xl text-teal-100 mb-2">Layout Design · 图表布局与子图系统</p>
          <p className="text-teal-200">掌握Matplotlib布局系统：subplots、GridSpec与嵌套子图</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book2/ch02" 
            className="text-teal-600 hover:text-teal-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch02 说图</span>
          </Link>
          <Link 
            href="/book2/ch04" 
            className="text-teal-600 hover:text-teal-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch04 装饰</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-teal-50 to-green-50 border-l-4 border-teal-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-teal-900 mb-3">📚 章节概述</h2>
          <p className="text-teal-800 mb-4">
            数据可视化中，布局设计至关重要。本章深入讲解Matplotlib中的多种布局方案，
            从基础的subplots到灵活的GridSpec，再到复杂的嵌套子图系统，帮助你创建专业级的复合图表。
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-sm">
            <div className="bg-white p-3 rounded">
              <strong className="text-teal-700">📐 基础布局</strong>
              <div className="text-slate-600 mt-1">subplots规则网格布局</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-teal-700">🎯 灵活布局</strong>
              <div className="text-slate-600 mt-1">GridSpec自定义子图大小</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-teal-700">🔄 嵌套布局</strong>
              <div className="text-slate-600 mt-1">subgridspec多层次结构</div>
            </div>
          </div>
        </div>

        {/* Section 3.1: 图片对象规格 */}
        <section id="figure-params" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            3.1 图片对象规格
          </h2>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">plt.rcParams - Matplotlib全局参数</h3>
            <p className="text-slate-700 mb-4">
              <code className="bg-slate-100 px-2 py-1 rounded text-sm">plt.rcParams</code> 是一个字典对象，
              包含了Matplotlib所有可配置的参数。通过修改这些参数，可以定制图表的各个方面。
            </p>

            <div className="bg-slate-50 rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-slate-800 mb-3">主要参数类别：</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong className="text-teal-700">axes.*</strong>
                  <div className="text-slate-600 mt-1">坐标轴属性：颜色、线宽、标签大小等</div>
                </div>
                <div>
                  <strong className="text-teal-700">figure.*</strong>
                  <div className="text-slate-600 mt-1">图片整体属性：大小、DPI、背景色</div>
                </div>
                <div>
                  <strong className="text-teal-700">font.*</strong>
                  <div className="text-slate-600 mt-1">字体属性：family、size、weight</div>
                </div>
                <div>
                  <strong className="text-teal-700">grid.*</strong>
                  <div className="text-slate-600 mt-1">网格属性：颜色、线型、透明度</div>
                </div>
                <div>
                  <strong className="text-teal-700">legend.*</strong>
                  <div className="text-slate-600 mt-1">图例属性：位置、字体、边框</div>
                </div>
                <div>
                  <strong className="text-teal-700">lines.*</strong>
                  <div className="text-slate-600 mt-1">线条属性：线宽、线型、标记</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-lg p-4 mb-4">
              <pre className="text-green-400 text-sm overflow-x-auto"><code>{`import matplotlib.pyplot as plt
import numpy as np

# 查看所有默认参数
plt.rcParams  

# 常用参数修改示例
plt.rcParams['figure.figsize'] = (10, 6)  # 图片大小
plt.rcParams['font.size'] = 12             # 字体大小
plt.rcParams['axes.grid'] = True           # 显示网格
plt.rcParams['grid.alpha'] = 0.3           # 网格透明度`}</code></pre>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-green-50 border-l-4 border-teal-500 p-4 rounded-r-lg">
              <p className="text-sm text-teal-900">
                <strong>💡 最佳实践：</strong>
                在大型项目中，建议创建统一的样式配置文件（.mplstyle），保持整个项目图表风格一致。
              </p>
            </div>

            <div className="my-8">
              <PeaksFunctionExplorer />
            </div>
          </div>
        </section>

        {/* Section 3.2: 混合二维、三维可视化 */}
        <section id="2d-3d-mixed" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            3.2 混合二维、三维可视化方案
          </h2>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">MATLAB Peaks函数可视化</h3>
            <p className="text-slate-700 mb-4">
              Peaks函数是MATLAB中经典的测试函数，用于展示二元函数的可视化效果。
              本节展示如何使用Python重现该函数，并进行多种形式的可视化。
            </p>

            <div className="bg-slate-900 rounded-lg p-4 mb-4">
              <pre className="text-green-400 text-sm overflow-x-auto"><code>{`from sympy import symbols, exp, lambdify
import numpy as np

x, y = symbols("x, y")

# 定义MATLAB二元函数 peaks()
f_xy = 3*(1-x)**2*exp(-(x**2) - (y+1)**2) \\
    - 10*(x/5 - x**3 - y**5)*exp(-x**2-y**2) \\
    - 1/3*exp(-(x+1)**2 - y**2)

# 转换为Python函数
f_xy_fcn = lambdify([x,y], f_xy)

# 创建网格
x_vals = np.linspace(-3, 3, 100)
y_vals = np.linspace(-3, 3, 100)
X, Y = np.meshgrid(x_vals, y_vals)
Z = f_xy_fcn(X, Y)`}</code></pre>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
              <div className="bg-slate-50 p-4 rounded-lg">
                <strong className="text-teal-700">二维可视化方法</strong>
                <ul className="list-disc list-inside mt-2 text-slate-600 space-y-1">
                  <li>等高线图（contour）</li>
                  <li>填充等高线（contourf）</li>
                  <li>热力图（imshow）</li>
                  <li>矢量场（quiver）</li>
                </ul>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <strong className="text-teal-700">三维可视化方法</strong>
                <ul className="list-disc list-inside mt-2 text-slate-600 space-y-1">
                  <li>曲面图（plot_surface）</li>
                  <li>线框图（plot_wireframe）</li>
                  <li>三维等高线（contour3D）</li>
                  <li>投影等高线</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3.3: subplots绘制多子图 */}
        <section id="subplots" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            3.3 使用subplots绘制规则网格布局
          </h2>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">subplots - 快速创建规则网格</h3>
            <p className="text-slate-700 mb-4">
              <code className="bg-slate-100 px-2 py-1 rounded text-sm">plt.subplots()</code> 是创建多子图最简单的方法，
              适用于规则的行列布局。
            </p>

            <div className="bg-slate-900 rounded-lg p-4 mb-4">
              <pre className="text-green-400 text-sm overflow-x-auto"><code>{`from scipy.stats import norm
import matplotlib.pyplot as plt
import numpy as np

# 创建5x5的子图网格
fig, axs = plt.subplots(nrows=5, ncols=5, figsize=(10, 10))

x_array = np.linspace(-5, 5, 200)
mu_array = [-2, -1, 0, 1, 2]
sigma_array = [0.5, 0.75, 1, 1.5, 2]

# 使用meshgrid生成参数组合
mu_array_, sigma_array_ = np.meshgrid(mu_array, sigma_array)

# 遍历每个子图
for mu_idx, sigma_idx, ax in zip(mu_array_.ravel(), 
                                   sigma_array_.ravel(), 
                                   axs.ravel()):
    # 计算一元高斯分布PDF
    pdf_vals = norm.pdf(x_array, loc=mu_idx, scale=sigma_idx)
    
    # 绘制曲线
    ax.plot(x_array, pdf_vals, 'b-', linewidth=1.5)
    ax.fill_between(x_array, pdf_vals, alpha=0.2)
    
    # 设置标题
    ax.set_title(f'μ={mu_idx}, σ={sigma_idx}', fontsize=8)
    ax.set_xlim(-5, 5)
    ax.set_ylim(0, None)
    
plt.tight_layout()
plt.show()`}</code></pre>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-blue-900 mb-2">📊 一元高斯分布参数效果</h4>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div>
                  <strong className="text-blue-700">均值 μ 的作用：</strong>
                  <div className="text-slate-600 mt-1">控制分布的中心位置，曲线沿x轴平移</div>
                </div>
                <div>
                  <strong className="text-blue-700">标准差 σ 的作用：</strong>
                  <div className="text-slate-600 mt-1">控制分布的宽度，σ越大曲线越平缓分散</div>
                </div>
              </div>
            </div>

            <div className="my-8">
              <UnivariateGaussianExplorer />
            </div>

            <h4 className="text-lg font-semibold text-slate-800 mb-3 mt-6">Beta分布可视化</h4>
            <p className="text-slate-700 mb-4">
              Beta分布是定义在[0,1]区间上的连续概率分布，由两个形状参数α和β控制。
            </p>

            <div className="bg-slate-900 rounded-lg p-4 mb-4">
              <pre className="text-green-400 text-sm overflow-x-auto"><code>{`from scipy.stats import beta

x_array = np.linspace(0, 1, 200)
alpha_array = [0.5, 1, 2, 4, 8]
beta_array = [0.5, 1, 2, 4, 8]

fig, axs = plt.subplots(nrows=5, ncols=5, figsize=(10, 10))

alpha_array_, beta_array_ = np.meshgrid(alpha_array, beta_array)

for alpha_idx, beta_idx, ax in zip(alpha_array_.ravel(), 
                                     beta_array_.ravel(), 
                                     axs.ravel()):
    pdf_vals = beta.pdf(x_array, alpha_idx, beta_idx)
    ax.plot(x_array, pdf_vals, 'r-', linewidth=1.5)
    ax.fill_between(x_array, pdf_vals, alpha=0.2, color='red')
    ax.set_title(f'α={alpha_idx}, β={beta_idx}', fontsize=8)
    ax.set_xlim(0, 1)
    
plt.tight_layout()`}</code></pre>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">📊 Beta分布形状特点</h4>
              <ul className="text-sm text-slate-700 space-y-1 list-disc list-inside">
                <li><strong>α &lt; 1, β &lt; 1：</strong>U形分布，两端概率密度大</li>
                <li><strong>α = β = 1：</strong>均匀分布</li>
                <li><strong>α &gt; 1, β &gt; 1：</strong>单峰分布，峰值位置取决于α和β的相对大小</li>
                <li><strong>α = β：</strong>关于0.5对称</li>
              </ul>
            </div>

            <div className="my-8">
              <BetaDistributionExplorer />
            </div>
          </div>
        </section>

        {/* Section 3.4: GridSpec布局 */}
        <section id="gridspec" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            3.4 使用GridSpec创建灵活布局
          </h2>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">GridSpec - 自定义子图大小和位置</h3>
            <p className="text-slate-700 mb-4">
              GridSpec提供了比subplots更灵活的布局控制，可以创建不同大小的子图，
              实现主图与边缘分布图的组合布局。
            </p>

            <div className="bg-slate-900 rounded-lg p-4 mb-4">
              <pre className="text-green-400 text-sm overflow-x-auto"><code>{`import matplotlib.pyplot as plt
import numpy as np

# 生成二元高斯分布随机数
mean = [0, 0]
cov = [[1, 1], [1, 2]]
x, y = np.random.multivariate_normal(mean, cov, 1000).T

# 创建4x4的GridSpec
fig = plt.figure(figsize=(6, 6))
grid = plt.GridSpec(4, 4, hspace=0.3, wspace=0.3)

# 主图占据右上3x3区域
main_ax = fig.add_subplot(grid[:-1, 1:])
# x轴边缘直方图占据底部1x3区域
x_hist = fig.add_subplot(grid[-1, 1:], yticklabels=[])
# y轴边缘直方图占据左侧3x1区域
y_hist = fig.add_subplot(grid[:-1, 0], xticklabels=[])

# 绘制散点图
main_ax.plot(x, y, 'ob', markersize=3, alpha=0.2)
main_ax.set_xticks([])
main_ax.set_yticks([])

# 绘制x边缘直方图
x_hist.hist(x, 40, orientation='vertical', color='b',
            edgecolor='white', linewidth=0.5)
x_hist.invert_yaxis()  # 反转y轴，让直方图向下
x_hist.set_xticks([])
x_hist.set_yticks([])

# 绘制y边缘直方图
y_hist.hist(y, 40, orientation='horizontal', color='b',
            edgecolor='white', linewidth=0.5)
y_hist.invert_xaxis()  # 反转x轴，让直方图向左
y_hist.set_xticks([])
y_hist.set_yticks([])

plt.show()`}</code></pre>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">🎯 主图位于右上</h4>
                <div className="text-sm text-slate-700">
                  <code className="bg-white px-1 rounded">grid[:-1, 1:]</code><br/>
                  主图占据除最后一行和第一列外的区域
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">🎯 主图位于左下</h4>
                <div className="text-sm text-slate-700">
                  <code className="bg-white px-1 rounded">grid[1:, :-1]</code><br/>
                  主图占据除第一行和最后一列外的区域
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-green-50 border-l-4 border-teal-500 p-4 rounded-r-lg">
              <p className="text-sm text-teal-900">
                <strong>💡 设计要点：</strong>
                边缘分布图展示了二维分布在各个维度上的投影，帮助理解数据的单变量特征。
                这种布局在探索性数据分析中非常常用。
              </p>
            </div>

            <div className="my-8">
              <GridSpecDemo />
            </div>
          </div>
        </section>

        {/* Section 3.5: Dirichlet分布与GridSpec */}
        <section id="dirichlet-gridspec" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            3.5 Dirichlet分布与边缘Beta分布可视化
          </h2>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">联合分布与边缘分布的GridSpec布局</h3>
            <p className="text-slate-700 mb-4">
              Dirichlet分布是Beta分布在多维空间的推广。本节展示如何使用GridSpec
              同时绘制Dirichlet联合分布的等高线和边缘Beta分布。
            </p>

            <div className="bg-slate-50 rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-slate-800 mb-3">数学关系：</h4>
              <div className="space-y-2 text-sm text-slate-700">
                <div className="bg-white p-3 rounded">
                  <strong className="text-purple-700">Dirichlet分布：</strong>
                  <div className="mt-1">Dir(α₁, α₂, α₃), 其中 x₁ + x₂ + x₃ = 1</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-purple-700">边缘分布：</strong>
                  <div className="mt-1">x₁ ~ Beta(α₁, α₂ + α₃)</div>
                  <div className="mt-1">x₂ ~ Beta(α₂, α₁ + α₃)</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-lg p-4 mb-4">
              <pre className="text-green-400 text-sm overflow-x-auto"><code>{`import scipy.stats as stats
import matplotlib.gridspec as gridspec

# Dirichlet参数
alpha_1, alpha_2, alpha_3 = 2, 2, 2
alpha_0 = alpha_1 + alpha_2 + alpha_3

# 创建网格
x1 = np.linspace(0, 1, 201)
x2 = np.linspace(0, 1, 201)
xx1, xx2 = np.meshgrid(x1, x2)
xx3 = 1.0 - xx1 - xx2
xx3 = np.where(xx3 > 0.0, xx3, np.nan)

# 计算Dirichlet PDF
alphas = np.array([alpha_1, alpha_2, alpha_3])
rv = stats.dirichlet(alphas)
PDF_ff = rv.pdf(np.array([xx1.ravel(), xx2.ravel(), xx3.ravel()]))
PDF_ff = np.reshape(PDF_ff, xx1.shape)

# 计算边缘Beta分布
beta_1 = alpha_0 - alpha_1
f_x1 = stats.beta.pdf(x1, alpha_1, beta_1)

beta_2 = alpha_0 - alpha_2
f_x2 = stats.beta.pdf(x2, alpha_2, beta_2)

# 创建2x2 GridSpec布局
fig = plt.figure(figsize=(6, 6))
gs = gridspec.GridSpec(2, 2, 
                       width_ratios=[3, 1], 
                       height_ratios=[3, 1])

# 左上：联合分布等高线
ax1 = plt.subplot(gs[0])
ax1.contour(xx1, xx2, PDF_ff, 20, cmap='RdYlBu_r')
ax1.set_title(f'Dirichlet({alpha_1}, {alpha_2}, {alpha_3})')

# 右上：x₂边缘分布
ax2 = plt.subplot(gs[1])
ax2.plot(f_x2, x2, color='#0070C0')
ax2.fill_between(f_x2, x2, alpha=0.2)
ax2.set_xlabel('PDF')
ax2.invert_xaxis()

# 左下：x₁边缘分布
ax3 = plt.subplot(gs[2])
ax3.plot(x1, f_x1, color='#0070C0')
ax3.fill_between(x1, f_x1, alpha=0.2)
ax3.set_ylabel('PDF')

# 右下：隐藏
ax4 = plt.subplot(gs[3])
ax4.set_visible(False)`}</code></pre>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
              <p className="text-sm text-purple-900">
                <strong>💡 布局特点：</strong>
                使用<code className="bg-white px-1 rounded">width_ratios</code>和
                <code className="bg-white px-1 rounded">height_ratios</code>参数，
                可以精确控制主图与边缘图的尺寸比例，通常设为3:1或4:1效果最佳。
              </p>
            </div>

            <div className="my-8">
              <DirichletDistributionExplorer />
            </div>
          </div>
        </section>

        {/* Section 3.6: 嵌套子图 */}
        <section id="nested-subplots" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            3.6 使用subgridspec创建嵌套子图
          </h2>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">多层次嵌套布局</h3>
            <p className="text-slate-700 mb-4">
              <code className="bg-slate-100 px-2 py-1 rounded text-sm">subgridspec</code> 允许在GridSpec的每个单元格内
              再创建一个子GridSpec，实现复杂的多层次布局结构。
            </p>

            <div className="bg-slate-900 rounded-lg p-4 mb-4">
              <pre className="text-green-400 text-sm overflow-x-auto"><code>{`import matplotlib.pyplot as plt
import numpy as np

def squiggle_xy(a, b, c, d, i=np.arange(0.0, 2*np.pi, 0.05)):
    """生成参数化曲线"""
    return np.sin(i*a)*np.cos(i*b), np.sin(i*c)*np.cos(i*d)

fig = plt.figure(figsize=(8, 8), constrained_layout=False)

# 创建4x4的外层网格
outer_grid = fig.add_gridspec(4, 4, wspace=0, hspace=0)

# 在每个外层单元格中创建3x3的内层网格
for a in range(4):
    for b in range(4):
        # 嵌套GridSpec
        inner_grid = outer_grid[a, b].subgridspec(3, 3, 
                                                   wspace=0, hspace=0)
        axs = inner_grid.subplots()  # 创建内层所有子图
        
        # 在每个内层子图中绘制参数曲线
        for (c, d), ax in np.ndenumerate(axs):
            ax.plot(*squiggle_xy(a + 1, b + 1, c + 1, d + 1))
            ax.set(xticks=[], yticks=[])

# 只显示最外层边框
for ax in fig.get_axes():
    ss = ax.get_subplotspec()
    ax.spines.top.set_visible(ss.is_first_row())
    ax.spines.bottom.set_visible(ss.is_last_row())
    ax.spines.left.set_visible(ss.is_first_col())
    ax.spines.right.set_visible(ss.is_last_col())

plt.show()`}</code></pre>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">📊 布局层次</h4>
                <ul className="text-sm text-slate-700 space-y-1 list-disc list-inside">
                  <li>外层：4×4 = 16个大格子</li>
                  <li>内层：每个大格子内3×3 = 9个小格子</li>
                  <li>总计：16×9 = 144个子图</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">🎨 应用场景</h4>
                <ul className="text-sm text-slate-700 space-y-1 list-disc list-inside">
                  <li>参数空间扫描</li>
                  <li>多层次数据对比</li>
                  <li>复杂模式展示</li>
                  <li>科学研究报告</li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
              <p className="text-sm text-amber-900">
                <strong>⚠️ 注意事项：</strong>
                嵌套子图布局功能强大但也增加了复杂度。建议在确实需要展示多层次结构时使用，
                并注意控制图片尺寸和分辨率，避免单个子图过小难以辨识。
              </p>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-gradient-to-r from-teal-50 to-green-50 border-2 border-teal-200 rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-teal-900 mb-4">📋 本章总结</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-teal-800 mb-3">核心知识点</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 font-bold">1.</span>
                  <span><strong>plt.rcParams：</strong>全局参数配置，统一图表风格</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 font-bold">2.</span>
                  <span><strong>plt.subplots：</strong>规则网格布局，快速创建多子图</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 font-bold">3.</span>
                  <span><strong>GridSpec：</strong>灵活布局，自定义子图大小和位置</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 font-bold">4.</span>
                  <span><strong>subgridspec：</strong>嵌套布局，实现多层次结构</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-teal-800 mb-3">布局选择建议</h3>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-3 rounded-lg">
                  <strong className="text-blue-700">规则网格 →</strong>
                  <span className="text-slate-600 ml-2">使用 subplots</span>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <strong className="text-green-700">主图+边缘图 →</strong>
                  <span className="text-slate-600 ml-2">使用 GridSpec</span>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <strong className="text-purple-700">多层次结构 →</strong>
                  <span className="text-slate-600 ml-2">使用 subgridspec</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* References */}
        <section className="bg-white rounded-xl p-6 border-2 border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">📚 参考资源</h3>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>
              <a href="https://matplotlib.org/stable/tutorials/intermediate/arranging_axes.html" 
                 target="_blank"
                 className="text-teal-600 hover:text-teal-800 underline">
                Matplotlib官方教程 - Arranging Multiple Axes
              </a>
            </li>
            <li>
              <a href="https://matplotlib.org/stable/gallery/userdemo/demo_gridspec06.html" 
                 target="_blank"
                 className="text-teal-600 hover:text-teal-800 underline">
                GridSpec嵌套示例
              </a>
            </li>
            <li>
              <a href="https://www.mathworks.com/help/matlab/ref/peaks.html" 
                 target="_blank"
                 className="text-teal-600 hover:text-teal-800 underline">
                MATLAB Peaks函数参考
              </a>
            </li>
          </ul>
        </section>

        {/* Navigation */}
        <nav className="mt-12 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book2/ch02" 
            className="text-teal-600 hover:text-teal-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch02 说图</span>
          </Link>
          <Link 
            href="/book2/ch04" 
            className="text-teal-600 hover:text-teal-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch04 装饰</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm">
          <p>Book 2 《可视之美》第03章 - 布局设计</p>
          <p className="mt-2 text-slate-500">基于《可视之美：从加减乘除到机器学习》原书内容整理</p>
        </div>
      </footer>
    </div>
  );
}
