import Link from 'next/link';
import HeatmapLab from '@/components/book2/HeatmapLab';
import KNNClassifierAnimator from '@/components/book2/KNNClassifierAnimator';

export default function Chapter11() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-orange-600 to-amber-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-orange-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第11章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">热图与伪彩色</h1>
          <p className="text-2xl text-orange-100 mb-2">Heatmap & Pseudocolor · 矩阵数据的颜色编码</p>
          <p className="text-orange-200">从热图到分类可视化，掌握5种颜色编码技法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch10" className="text-orange-600 hover:text-orange-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch10 等高线/网格/三角剖分</span>
          </Link>
          <Link href="/book2/ch12" className="text-orange-600 hover:text-orange-800 flex items-center gap-2 font-semibold">
            <span>Ch12 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-orange-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-2xl font-bold text-orange-900 mb-3">🔥 章节概览</h2>
          <p className="text-orange-800 leading-relaxed mb-4">
            热图（Heatmap）使用颜色编码展示矩阵数据，是数据分析和机器学习中的重要可视化工具。
            本章系统讲解热图绘制、伪彩色网格图、kNN分类可视化、几何变换展示，
            以及非矢量图片处理等5种技法。通过颜色映射，将数值信息转化为直观的视觉表达，
            广泛应用于相关性分析、模型可视化、图像处理等领域。
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🔥</div>
              <div className="font-semibold text-orange-900">热图</div>
              <div className="text-sm text-orange-700">矩阵数据颜色编码</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎨</div>
              <div className="font-semibold text-orange-900">伪彩色</div>
              <div className="text-sm text-orange-700">连续函数可视化</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🤖</div>
              <div className="font-semibold text-orange-900">kNN分类</div>
              <div className="text-sm text-orange-700">分类器决策区域</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🖼️</div>
              <div className="font-semibold text-orange-900">图像处理</div>
              <div className="text-sm text-orange-700">非矢量图显示</div>
            </div>
          </div>
        </div>

        {/* 11.1 热图 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-orange-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                11.1
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">热图</h3>
                <p className="text-slate-600">Seaborn中的热图与聚类</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border-l-4 border-orange-500">
              <p className="text-orange-900 text-sm mb-2">
                <strong>🔥 Seaborn中的热图</strong>
              </p>
              <ul className="text-orange-800 text-sm space-y-1">
                <li>• <strong>图1</strong>：热图可视化差尾花数据（4个特征的矩阵）</li>
                <li>• <strong>图2</strong>：热图可视化差尾花数据（聚类热图clustermap，自动排序行列）</li>
                <li>• <strong>矩阵运算</strong>：用热图可视化矩阵分解（Gram Matrix、Cholesky、EVD、SVD）（图15）</li>
              </ul>
            </div>

            <div className="mt-6">
              <HeatmapLab />
            </div>
          </div>
        </section>

        {/* 11.2 伪彩色网格图 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-amber-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                11.2
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">伪彩色网格图</h3>
                <p className="text-slate-600">pcolormesh绘制连续函数与几何变换</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg border-l-4 border-amber-500">
              <p className="text-amber-900 text-sm mb-2">
                <strong>🎨 pcolormesh函数</strong>
              </p>
              <ul className="text-amber-800 text-sm space-y-1">
                <li>• <strong>图3</strong>：利用pcolormesh绘制伪彩色图（rasterized参数控制栅格化）</li>
                <li>• <strong>图4</strong>：利用pcolormesh绘制正网格</li>
                <li>• <strong>图16</strong>：用pcolormesh函数绘制分类决策边界</li>
                <li>• <strong>图17</strong>：用pcolormesh函数可视化线性、非线性变换（6个变换示例）</li>
              </ul>
            </div>

            <div className="mt-6">
              <KNNClassifierAnimator />
            </div>
          </div>
        </section>

        {/* 11.3 非矢量图片 */}
        <section className="mb-12">
          <div className="bg-white rounded-xl border-2 border-yellow-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                11.3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800">非矢量图片</h3>
                <p className="text-slate-600">imread读取图像与图像处理技术</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-yellow-50 to-lime-50 rounded-lg border-l-4 border-yellow-500">
              <p className="text-yellow-900 text-sm mb-2">
                <strong>🖼️ matplotlib.image模块</strong>
              </p>
              <ul className="text-yellow-800 text-sm space-y-1">
                <li>• <strong>图5</strong>：鸢尾花照片（imread读取，imshow显示2990×2714×3数组）</li>
                <li>• <strong>像素</strong>：图片的基本单位，有特定坐标和颜色亮度值</li>
                <li>• <strong>颜色</strong>：RGB值（红绿蓝三种颜色强度组合），8位数字表示256种颜色，2^24种颜色</li>
                <li>• <strong>图9</strong>：使用色谱展示红色通道</li>
                <li>• <strong>灰度</strong>：Scikit-image将彩色图片转化为灰度图（图10）</li>
                <li>• <strong>修改部分像素</strong>：左上角500×500白色（图11）</li>
                <li>• <strong>降低像素</strong>：采样降低图像大小为15×14（图12）</li>
                <li>• <strong>插值</strong>：imshow()使用interpolation参数控制插值方法（nearest、bilinear、bicubic等）（图13）</li>
                <li>• <strong>仿射变换</strong>：对图片采取各种伪射变换（图14）</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📚 章节总结</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">热图技法</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>imshow</strong>：显示矩阵为图像</li>
                  <li>✓ <strong>matshow</strong>：矩阵可视化</li>
                  <li>✓ <strong>pcolor</strong>：伪彩色网格</li>
                  <li>✓ <strong>colorbar</strong>：颜色条图例</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">机器学习应用</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>kNN分类</strong>：决策区域可视化</li>
                  <li>✓ <strong>混淆矩阵</strong>：热图展示</li>
                  <li>✓ <strong>相关性矩阵</strong>：特征关联</li>
                  <li>✓ <strong>权重可视化</strong>：神经网络</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">图像与变换</h3>
                <ul className="space-y-1 text-slate-700 text-sm">
                  <li>✓ <strong>图像读取</strong>：imread加载图片</li>
                  <li>✓ <strong>图像显示</strong>：imshow展示</li>
                  <li>✓ <strong>几何变换</strong>：伪彩色可视化</li>
                  <li>✓ <strong>颜色映射</strong>：colormap选择</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
              <p className="text-orange-900 text-sm">
                <strong>💡 核心洞察</strong>：
                热图通过颜色编码将数值矩阵转化为视觉图像，使数据模式一目了然。
                在数据分析中，相关性矩阵热图揭示特征间关系；在机器学习中，混淆矩阵热图展示分类性能；
                在图像处理中，伪彩色技术增强视觉效果。颜色映射（colormap）的选择至关重要，
                不同的colormap适合不同类型的数据（连续、发散、分类）。
              </p>
            </div>
          </div>
        </section>

        {/* 核心概念 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🎓</span>
              核心概念解析
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="p-4 bg-orange-50 rounded-lg">
                  <h4 className="font-semibold text-orange-900 mb-2">热图（Heatmap）</h4>
                  <div className="text-sm text-orange-800 space-y-1">
                    <div>• 用颜色编码表示矩阵中的数值大小</div>
                    <div>• 颜色深浅反映数值高低</div>
                    <div>• 适合展示相关性、混淆矩阵等</div>
                    <div>• 常用colormap：viridis、hot、coolwarm</div>
                  </div>
                </div>

                <div className="p-4 bg-amber-50 rounded-lg">
                  <h4 className="font-semibold text-amber-900 mb-2">伪彩色（Pseudocolor）</h4>
                  <div className="text-sm text-amber-800 space-y-1">
                    <div>• 将连续函数值映射到颜色</div>
                    <div>• 不同于真彩色（RGB）</div>
                    <div>• 用于科学可视化、地形图</div>
                    <div>• pcolormesh 高效绘制大规模网格</div>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h4 className="font-semibold text-yellow-900 mb-2">kNN分类可视化</h4>
                  <div className="text-sm text-yellow-800 space-y-1">
                    <div>• k近邻：根据邻居投票分类</div>
                    <div>• 决策区域：每个点的预测类别</div>
                    <div>• 用热图展示分类边界</div>
                    <div>• k值影响边界平滑度</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Colormap选择指南</h4>
                  <div className="text-sm text-blue-800 space-y-1">
                    <div>• <strong>Sequential</strong>（顺序）：viridis、plasma</div>
                    <div className="ml-4">→ 单向递增数据</div>
                    <div>• <strong>Diverging</strong>（发散）：coolwarm、RdBu</div>
                    <div className="ml-4">→ 有中心值的数据（如相关性）</div>
                    <div>• <strong>Qualitative</strong>（分类）：Set1、tab10</div>
                    <div className="ml-4">→ 离散分类标签</div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">图像数据结构</h4>
                  <div className="text-sm text-green-800 space-y-1">
                    <div>• <strong>灰度图</strong>：(H, W) 单通道</div>
                    <div>• <strong>RGB图</strong>：(H, W, 3) 三通道</div>
                    <div>• <strong>RGBA图</strong>：(H, W, 4) 含透明度</div>
                    <div>• 值范围：0-255（uint8）或0-1（float）</div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">应用场景</h4>
                  <div className="text-sm text-purple-800 space-y-1">
                    <div>• 相关性分析：特征关联热图</div>
                    <div>• 模型评估：混淆矩阵</div>
                    <div>• 地理数据：温度、降雨分布</div>
                    <div>• 生物信息：基因表达热图</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 关键函数速查 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💻</span>
              关键函数速查表
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">热图绘制</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.imshow(data, cmap=&apos;viridis&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.matshow(matrix, cmap=&apos;coolwarm&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.pcolor(X, Y, Z)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.colorbar(label=&apos;Value&apos;)
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">伪彩色网格</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.pcolormesh(X, Y, Z, shading=&apos;auto&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.contourf(X, Y, Z, levels=20)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.get_cmap(&apos;viridis&apos;)
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700">图像处理</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    img = plt.imread(&apos;file.png&apos;)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.imshow(img)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono">
                    plt.axis(&apos;off&apos;)  # 隐藏坐标轴
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              热图应用场景
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">📊</div>
                <div className="font-semibold text-slate-800 mb-1">相关性分析</div>
                <div className="text-xs text-slate-600">
                  用热图展示特征间的Pearson相关系数矩阵，
                  快速识别高度相关的特征，指导特征工程。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🎯</div>
                <div className="font-semibold text-slate-800 mb-1">混淆矩阵</div>
                <div className="text-xs text-slate-600">
                  分类模型的性能评估，对角线表示正确分类，
                  非对角线揭示常见误分类模式。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🧬</div>
                <div className="font-semibold text-slate-800 mb-1">基因表达</div>
                <div className="text-xs text-slate-600">
                  生物信息学中，热图展示不同样本下基因表达水平，
                  揭示基因调控模式和样本聚类。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🌡️</div>
                <div className="font-semibold text-slate-800 mb-1">地理数据</div>
                <div className="text-xs text-slate-600">
                  温度、降雨、污染等空间分布数据，
                  用伪彩色热图直观展示地理模式。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">🧠</div>
                <div className="font-semibold text-slate-800 mb-1">神经网络</div>
                <div className="text-xs text-slate-600">
                  可视化卷积核权重、激活图（activation map）、
                  注意力权重（attention）等。
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">📈</div>
                <div className="font-semibold text-slate-800 mb-1">时序数据</div>
                <div className="text-xs text-slate-600">
                  日历热图展示每天的活动强度，
                  如GitHub贡献图、健身打卡记录。
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Python代码文件 */}
        <section className="mb-12">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📂</span>
              Python代码文件
            </h2>
            <p className="text-slate-600 text-sm mb-3">
              本章内容对应以下Jupyter Notebook代码文件：
            </p>
            <div className="grid md:grid-cols-2 gap-2 text-sm">
              {Array.from({ length: 5 }, (_, i) => i + 1).map(num => (
                <div key={num} className="flex items-center gap-2 text-slate-700">
                  <code className="bg-slate-100 px-2 py-1 rounded text-xs">
                    BK_2_Ch11_{num.toString().padStart(2, '0')}.ipynb
                  </code>
                  <span>小节 11.{num}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-orange-50 rounded text-sm text-orange-800">
              📁 代码位置：<code className="bg-orange-100 px-1 rounded">books/Book2_Beauty-of-Data-Visualization/Book2_Ch11_Python_Codes/</code>
            </div>
          </div>
        </section>

        {/* Colormap推荐 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">🎨 Colormap推荐</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-900">Sequential（顺序型）</h4>
                <div className="text-sm text-blue-800 space-y-1">
                  <div>• <strong>viridis</strong>：默认，色盲友好</div>
                  <div>• <strong>plasma</strong>：紫红色系</div>
                  <div>• <strong>inferno</strong>：暗红色系</div>
                  <div>• <strong>cividis</strong>：蓝黄色系</div>
                  <div className="mt-2 text-xs">适用：单向递增数据</div>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-900">Diverging（发散型）</h4>
                <div className="text-sm text-blue-800 space-y-1">
                  <div>• <strong>coolwarm</strong>：蓝白红</div>
                  <div>• <strong>RdBu</strong>：红蓝对比</div>
                  <div>• <strong>seismic</strong>：地震色</div>
                  <div>• <strong>bwr</strong>：蓝白红</div>
                  <div className="mt-2 text-xs">适用：相关性、偏差数据</div>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-900">Qualitative（分类型）</h4>
                <div className="text-sm text-blue-800 space-y-1">
                  <div>• <strong>tab10</strong>：10种离散色</div>
                  <div>• <strong>Set1</strong>：9种明亮色</div>
                  <div>• <strong>Paired</strong>：成对配色</div>
                  <div>• <strong>Accent</strong>：强调色</div>
                  <div className="mt-2 text-xs">适用：分类标签</div>
                </div>
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-100 rounded text-sm text-blue-900">
              💡 <strong>选择建议</strong>：科学可视化首选viridis（感知均匀、色盲友好），
              相关性矩阵用coolwarm（中心为0），分类用tab10。
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 11: 热图与伪彩色</p>
          <p className="mt-1 text-slate-400 italic">&quot;Color is a power which directly influences the soul.&quot; — Wassily Kandinsky</p>
        </footer>
      </main>
    </div>
  );
}
