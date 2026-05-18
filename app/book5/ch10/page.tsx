'use client';
import Link from 'next/link';
import BivariateGaussianPlay from '@/components/books/book5/viz/BivariateGaussianPlay';
import MarginalDistributionPlay from '@/components/books/book5/viz/MarginalDistributionPlay';
import BivariateCDFPlay from '@/components/books/book5/viz/BivariateCDFPlay';
import EllipseAnalysisPlay from '@/components/books/book5/viz/EllipseAnalysisPlay';

export default function Chapter10() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">第10章 二元高斯分布</h1>
          <p className="text-xl text-purple-100">Bivariate Gaussian Distribution</p>
          <p className="text-sm text-purple-200 mt-4 italic">
            "自然之书是用数学语言写成的，符号是三角形、圆形和其他几何图形；<br/>
            不理解几何图形，别想读懂自然之书；没有它们，我们只能在黑暗的迷宫中徘徊不前。"<br/>
            —— 伽利略·伽利莱
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Chapter Introduction */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 border-2 border-purple-300">
            <h2 className="text-2xl font-bold text-purple-900 mb-4 text-center">🎯 本章导览</h2>
            
            <div className="bg-white rounded-xl p-6 mb-4 shadow-sm">
              <p className="text-slate-600 leading-relaxed">
                在上一章中，我们深入学习了<strong>一元高斯分布</strong>。
                本章将视野扩展到<strong>二元高斯分布</strong>，探索两个随机变量的联合分布。
                你将看到，二元高斯分布的等高线呈现出<strong>椭圆</strong>的形状——
                这个美丽的几何图形将贯穿整章。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <h3 className="font-bold text-purple-700 mb-3">核心主题</h3>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• 二元高斯分布的PDF解析式</li>
                  <li>• 椭圆等高线与参数关系</li>
                  <li>• 边缘分布与条件分布</li>
                  <li>• 协方差矩阵的几何意义</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <h3 className="font-bold text-pink-700 mb-3">关键概念</h3>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• 质心：(μ_X, μ_Y)</li>
                  <li>• 标准差：σ_X, σ_Y</li>
                  <li>• 相关系数：ρ ∈ (-1, 1)</li>
                  <li>• 椭圆的长轴、短轴、旋转角</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 10.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              10.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">二元高斯分布：看见椭圆</h2>
              <p className="text-slate-500">Seeing the Ellipse</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-purple-600">二元高斯分布</strong>（也叫二元正态分布）
              是一元高斯分布在二维空间的推广。它描述了两个随机变量 X 和 Y 的联合分布，
              其概率密度函数形成了一个优美的钟形曲面，而等高线则呈现出<strong>椭圆</strong>的形状。
            </p>
          </div>

          {/* PDF 解析式 */}
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 mb-10 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">⭐ 二元高斯分布 PDF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-sm text-purple-600 space-y-3">
                <p className="text-center">
                  概率密度函数 f<sub>X,Y</sub>(x, y) 的解析式：
                </p>
                <div className="bg-purple-50 rounded-lg p-4 overflow-x-auto">
                  <div className="font-mono text-xs text-center whitespace-nowrap">
                    f<sub>X,Y</sub>(x, y) = 1 / (2πσ<sub>X</sub>σ<sub>Y</sub>√(1-ρ²)) · exp(-G(x,y) / (2(1-ρ²)))
                  </div>
                  <div className="font-mono text-xs text-center mt-3 whitespace-nowrap">
                    G(x,y) = ((x-μ<sub>X</sub>)/σ<sub>X</sub>)² + ((y-μ<sub>Y</sub>)/σ<sub>Y</sub>)² - 2ρ((x-μ<sub>X</sub>)/σ<sub>X</sub>)((y-μ<sub>Y</sub>)/σ<sub>Y</sub>)
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-3">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-blue-700 mb-2">期望值</div>
                <div className="text-xs text-slate-600">
                  • μ<sub>X</sub>: X的期望值<br/>
                  • μ<sub>Y</sub>: Y的期望值<br/>
                  • 决定分布中心位置
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-green-700 mb-2">标准差</div>
                <div className="text-xs text-slate-600">
                  • σ<sub>X</sub>: X的标准差<br/>
                  • σ<sub>Y</sub>: Y的标准差<br/>
                  • 决定X、Y方向延展
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="font-bold text-purple-700 mb-2">相关系数</div>
                <div className="text-xs text-slate-600">
                  • ρ<sub>X,Y</sub> ∈ (-1, 1)<br/>
                  • 不能等于 ±1<br/>
                  • 决定椭圆倾斜程度
                </div>
              </div>
            </div>

            <div className="mt-4 bg-amber-50 rounded-lg p-4">
              <div className="text-sm text-amber-800">
                <strong>⚠️ 重要约束：</strong>ρ 的取值区间为 (-1, 1)，不能为 ±1；否则分母为 0，PDF 无定义。
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BivariateGaussianPlay />

          {/* PDF 曲面形状 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              PDF 曲面的形状特征
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                给定参数 μ<sub>X</sub> = 0, μ<sub>Y</sub> = 0, σ<sub>X</sub> = 1, σ<sub>Y</sub> = 2, ρ = 0.75，
                我们可以观察到二元正态分布密度函数曲面的特征：
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">质心的作用</div>
                  <div className="text-xs text-blue-600">
                    <strong>μ<sub>X</sub></strong> 和 <strong>μ<sub>Y</sub></strong> 决定曲面中心所在位置。
                    改变质心仅仅平移曲面，不改变形状。
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">标准差的作用</div>
                  <div className="text-xs text-green-600">
                    <strong>σ<sub>X</sub></strong> 和 <strong>σ<sub>Y</sub></strong> 影响曲面在 x 和 y 方向的形状。
                    标准差越大，曲面在该方向越扁平。
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">相关系数的作用</div>
                  <div className="text-xs text-purple-600">
                    <strong>ρ</strong> 提供了曲面的扭曲。实际上，σ<sub>X</sub>、σ<sub>Y</sub>、ρ 
                    共同影响曲面的倾斜程度。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 剖面线分析 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">✂️</span>
              从不同角度观察 PDF 曲面
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">沿 X 方向的剖面线</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>
                    将 y 固定为某个值（如 y = 0），观察 f<sub>X,Y</sub>(x, y=0) 随 x 的变化。
                    这些剖面线投影到 xz 平面上，呈现类似一元高斯分布的形状。
                  </p>
                  <div className="bg-indigo-50 rounded p-3 text-xs">
                    <strong>注意：</strong>剖面线看起来像一元高斯 PDF，但实际上并不是！
                    因为它和横轴围成的面积不为 1。经过适当的缩放（归一化），
                    它们可以成为<strong>条件高斯分布</strong>的 PDF。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">沿 Y 方向的剖面线</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    将 x 固定为某个值，观察 f<sub>X,Y</sub>(x=0, y) 随 y 的变化。
                    这些剖面线投影到 yz 平面上，同样呈现类似一元高斯分布的形状。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 等高线：看见椭圆 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">⭕</span>
              等高线：椭圆的出现
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                二元高斯分布 PDF 曲面的<strong>等高线</strong>是本章的核心主题。
                很明显，我们从等高线中看到了<strong>椭圆</strong>！
                特别是，一系列<strong>同心旋转椭圆</strong>清晰可见。
              </p>

              <div className="bg-purple-50 rounded-lg p-4">
                <div className="font-bold text-purple-700 mb-2">为什么是椭圆？</div>
                <div className="text-purple-600 text-xs space-y-2">
                  <p>
                    这并不奇怪，因为 PDF 解析式中的 exp() 函数内蕴含着一个<strong>椭圆解析式</strong>。
                  </p>
                  <div className="bg-white rounded p-3 font-mono text-xs">
                    G(x,y) = 常数 ⟺ 椭圆方程
                  </div>
                  <p className="mt-2">
                    这种椭圆形式正是我们在《数学要素》第9章讲过的特殊类型。
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-blue-700 mb-2">椭圆分布</div>
                <div className="text-blue-600 text-xs">
                  正因为等高线呈椭圆形状，高斯分布被称作一种<strong>椭圆分布</strong> (Elliptical Distribution)。
                  本章后续将揭开高斯分布和椭圆的更多联系。
                </div>
              </div>
            </div>
          </div>

          {/* 相关系数的影响 */}
          <div className="mt-10 bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-6 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔄</span>
              相关系数 ρ 的影响
            </h3>

            <div className="text-sm text-pink-600 mb-4">
              为了方便理解相关系数的作用，设定 σ<sub>X</sub> = 1, σ<sub>Y</sub> = 1，
              观察不同 ρ 值对曲面和等高线形状的影响：
            </div>

            <div className="grid md:grid-cols-5 gap-3">
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-pink-700 text-center mb-2">ρ = -0.8</div>
                <div className="text-xs text-pink-600">
                  强负相关<br/>
                  椭圆左上-右下倾斜
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-pink-700 text-center mb-2">ρ = -0.4</div>
                <div className="text-xs text-pink-600">
                  中等负相关<br/>
                  椭圆轻微倾斜
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-pink-700 text-center mb-2">ρ = 0</div>
                <div className="text-xs text-pink-600">
                  独立<br/>
                  椭圆变为圆（σ相等）
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-pink-700 text-center mb-2">ρ = 0.4</div>
                <div className="text-xs text-pink-600">
                  中等正相关<br/>
                  椭圆轻微倾斜
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-bold text-pink-700 text-center mb-2">ρ = 0.8</div>
                <div className="text-xs text-pink-600">
                  强正相关<br/>
                  椭圆左下-右上倾斜
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-xl p-4">
              <div className="text-xs text-slate-600 space-y-2">
                <div><strong>• ρ &gt; 0：</strong>正相关，X 增大时 Y 倾向于增大，椭圆左下-右上倾斜</div>
                <div><strong>• ρ = 0：</strong>X 和 Y 独立，无相关性，椭圆轴对齐坐标轴</div>
                <div><strong>• ρ &lt; 0：</strong>负相关，X 增大时 Y 倾向于减小，椭圆左上-右下倾斜</div>
                <div><strong>• |ρ| 越大：</strong>椭圆越扁平，相关性越强</div>
              </div>
            </div>
          </div>

          {/* 实际应用 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">二元高斯分布的应用</h4>
                <ul className="text-green-900/80 text-sm space-y-2">
                  <li>• <strong>数据建模：</strong>描述两个变量的联合分布，如身高与体重</li>
                  <li>• <strong>模式识别：</strong>二维特征的分类，如人脸识别中的特征对</li>
                  <li>• <strong>金融分析：</strong>两只股票收益率的联合分布</li>
                  <li>• <strong>信号处理：</strong>二维信号的噪声建模</li>
                  <li>• <strong>机器学习：</strong>高斯混合模型 (GMM) 的基础</li>
                  <li>• <strong>贝叶斯推断：</strong>二维参数的后验分布</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 10.1 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">PDF 解析式</div>
                <div className="text-xs text-slate-600">
                  • 5个参数：μ<sub>X</sub>, μ<sub>Y</sub>, σ<sub>X</sub>, σ<sub>Y</sub>, ρ<br/>
                  • 归一化系数保证体积为1<br/>
                  • exp()内含椭圆方程<br/>
                  • ρ ∈ (-1, 1)
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">椭圆等高线</div>
                <div className="text-xs text-slate-600">
                  • 同心旋转椭圆<br/>
                  • ρ决定倾斜程度<br/>
                  • σ决定延展程度<br/>
                  • 椭圆分布
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">参数作用</div>
                <div className="text-xs text-slate-600">
                  • μ：位置<br/>
                  • σ：形状<br/>
                  • ρ：相关性<br/>
                  • 共同决定分布
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 10.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              10.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">边缘分布：一元高斯分布</h2>
              <p className="text-slate-500">Marginal Distributions</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              大家可能已经注意到，不考虑 Y 的时候，<strong className="text-blue-600">X 应该服从一元高斯分布</strong>。
              而 μ<sub>X</sub> 和 σ<sub>X</sub> 是描述随机变量 X 的参数。
              也就是说，有了这两个参数，我们就可以写出 X 的<strong>边缘 PDF</strong>——一元高斯分布概率密度函数。
            </p>
          </div>

          {/* 边缘分布公式 */}
          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 mb-10 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">⭐ 边缘分布 PDF</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">X 的边缘分布</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>不考虑 Y 时，X 的边缘 PDF f<sub>X</sub>(x)：</p>
                  <div className="font-mono bg-blue-50 rounded p-3 text-center text-xs">
                    f<sub>X</sub>(x) = (1/√(2πσ<sub>X</sub>²)) · exp(-(x-μ<sub>X</sub>)²/(2σ<sub>X</sub>²))
                  </div>
                  <div className="text-xs mt-2">
                    <strong>即：</strong>X ~ N(μ<sub>X</sub>, σ<sub>X</sub>²)
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">Y 的边缘分布</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>不考虑 X 时，Y 的边缘 PDF f<sub>Y</sub>(y)：</p>
                  <div className="font-mono bg-green-50 rounded p-3 text-center text-xs">
                    f<sub>Y</sub>(y) = (1/√(2πσ<sub>Y</sub>²)) · exp(-(y-μ<sub>Y</sub>)²/(2σ<sub>Y</sub>²))
                  </div>
                  <div className="text-xs mt-2">
                    <strong>即：</strong>Y ~ N(μ<sub>Y</sub>, σ<sub>Y</sub>²)
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-purple-700 mb-3">关键观察</div>
              <div className="text-sm text-purple-600 space-y-2">
                <div className="bg-purple-50 rounded p-3">
                  <div className="text-xs space-y-1">
                    <div>• 边缘分布仅由各自的 <strong>μ</strong> 和 <strong>σ</strong> 决定</div>
                    <div>• <strong>与相关系数 ρ 无关！</strong></div>
                    <div>• X 和 Y 的边缘分布都是标准的一元高斯分布</div>
                    <div>• 这是二元高斯分布的重要性质</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <MarginalDistributionPlay />

          {/* 偏积分求边缘分布 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">∫</span>
              偏积分求边缘分布 PDF
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                下面以 Y 的边缘分布概率密度函数 f<sub>Y</sub>(y) 为例，
                证明二元高斯分布 PDF "偏积分"可以得到一元高斯分布 PDF。
              </p>

              <div className="bg-slate-100 rounded-lg p-4">
                <div className="font-bold text-slate-700 mb-2">基本原理</div>
                <div className="text-slate-600 text-xs space-y-2">
                  <p>
                    连续随机变量 Y 的边缘分布概率密度函数 f<sub>Y</sub>(y) 
                    可以通过 f<sub>X,Y</sub>(x, y) 对 x 偏积分得到：
                  </p>
                  <div className="font-mono bg-white rounded p-3 text-center">
                    f<sub>Y</sub>(y) = ∫<sub>-∞</sub><sup>+∞</sup> f<sub>X,Y</sub>(x, y) dx
                  </div>
                  <div className="mt-2">
                    <strong>消除 x：</strong>对 x 积分，保留 y
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">证明思路</div>
                <div className="text-blue-600 text-xs space-y-2">
                  <ol className="list-decimal list-inside space-y-2">
                    <li>
                      <strong>配方：</strong>将二元高斯 PDF 中的 G(x,y) 改写，
                      使其包含关于 x 的完全平方项
                    </li>
                    <li>
                      <strong>变量代换：</strong>引入新变量 t = μ<sub>X</sub> + (ρσ<sub>X</sub>/σ<sub>Y</sub>)(y - μ<sub>Y</sub>)，
                      t 仅是 y 的函数，与 x 无关
                    </li>
                    <li>
                      <strong>分离变量：</strong>将 G(x,y) 写成关于 x 和 y 的分离形式
                    </li>
                    <li>
                      <strong>高斯积分：</strong>利用高斯函数积分 ∫<sub>-∞</sub><sup>+∞</sup> exp(-u²) du = √π
                    </li>
                    <li>
                      <strong>化简：</strong>最终得到 f<sub>Y</sub>(y) = N(μ<sub>Y</sub>, σ<sub>Y</sub>²)
                    </li>
                  </ol>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2">高斯函数积分</div>
                <div className="text-green-600 text-xs space-y-2">
                  <p>
                    回忆《数学要素》中讲解过的高斯函数积分：
                  </p>
                  <div className="font-mono bg-white rounded p-3 text-center">
                    ∫<sub>-∞</sub><sup>+∞</sup> exp(-ax²) dx = √(π/a)
                  </div>
                  <p className="mt-2">
                    这个积分是证明边缘分布的关键工具。
                  </p>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-bold text-amber-700 mb-2">💡 重要结论</div>
                <div className="text-amber-600 text-xs">
                  通过偏积分证明，我们确认了：
                  <strong>二元高斯分布的边缘分布确实是一元高斯分布</strong>，
                  且参数仅由各自的均值和标准差决定，与相关系数无关。
                </div>
              </div>
            </div>
          </div>

          {/* 几何意义 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🎨</span>
              边缘分布的几何意义
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">投影视角</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>
                    从几何角度看，边缘分布对应于<strong>联合 PDF 曲面在坐标平面上的投影</strong>：
                  </p>
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• f<sub>X</sub>(x)：曲面投影到 xz 平面，沿 y 方向"压扁"</li>
                    <li>• f<sub>Y</sub>(y)：曲面投影到 yz 平面，沿 x 方向"压扁"</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">等高线视角</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    在平面等高线图中：
                  </p>
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• 边缘分布显示在图的顶部和右侧</li>
                    <li>• 它们是椭圆等高线在坐标轴方向的"剖面"</li>
                    <li>• 无论椭圆如何倾斜（ρ 如何变化），边缘分布形状不变</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 边缘分布 vs 条件分布 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              边缘分布 vs 条件分布
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                边缘分布和条件分布是两个容易混淆的概念，需要仔细区分：
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">边缘分布 f<sub>X</sub>(x)</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>定义：</strong>不考虑 Y，X 的分布
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>公式：</strong>f<sub>X</sub>(x) = ∫ f<sub>X,Y</sub>(x,y) dy
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>特点：</strong>对所有 y 值求和/积分
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>结果：</strong>一元高斯分布
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">条件分布 f<sub>X|Y</sub>(x|y)</div>
                  <div className="text-green-600 text-xs space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>定义：</strong>给定 Y=y 时，X 的分布
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>公式：</strong>f<sub>X|Y</sub>(x|y) = f<sub>X,Y</sub>(x,y) / f<sub>Y</sub>(y)
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>特点：</strong>y 固定为特定值
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>结果：</strong>条件高斯分布（第12章）
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-purple-700 mb-2">关键区别</div>
                <div className="text-purple-600 text-xs space-y-1">
                  <div>• <strong>边缘分布：</strong>"积掉"另一个变量，不固定任何值</div>
                  <div>• <strong>条件分布：</strong>"固定"另一个变量为特定值，然后归一化</div>
                  <div>• 边缘分布与 ρ 无关，条件分布与 ρ 密切相关</div>
                </div>
              </div>
            </div>
          </div>

          {/* 实际应用 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">边缘分布的应用</h4>
                <ul className="text-green-900/80 text-sm space-y-2">
                  <li>• <strong>降维分析：</strong>从联合分布提取单个变量的信息</li>
                  <li>• <strong>独立性检验：</strong>比较 f<sub>X,Y</sub>(x,y) 与 f<sub>X</sub>(x)·f<sub>Y</sub>(y)</li>
                  <li>• <strong>参数估计：</strong>分别估计各边缘分布的参数</li>
                  <li>• <strong>数据可视化：</strong>在散点图边缘显示各维度的分布</li>
                  <li>• <strong>概率计算：</strong>P(X ∈ A) 可通过边缘分布计算</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 10.2 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">边缘分布</div>
                <div className="text-xs text-slate-600">
                  • X ~ N(μ<sub>X</sub>, σ<sub>X</sub>²)<br/>
                  • Y ~ N(μ<sub>Y</sub>, σ<sub>Y</sub>²)<br/>
                  • 都是一元高斯<br/>
                  • 与 ρ 无关
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">偏积分</div>
                <div className="text-xs text-slate-600">
                  • 对一个变量积分<br/>
                  • 消除该变量<br/>
                  • 保留另一变量<br/>
                  • 数学证明
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">几何意义</div>
                <div className="text-xs text-slate-600">
                  • 曲面投影<br/>
                  • 坐标平面<br/>
                  • 独立于 ρ<br/>
                  • 可视化直观
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 10.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
              10.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">累积分布函数：概率值</h2>
              <p className="text-slate-500">Cumulative Distribution Function (CDF)</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              二元高斯分布的<strong className="text-emerald-600">累积分布函数</strong> (CDF) F<sub>X,Y</sub>(x, y) 
              是对 PDF f<sub>X,Y</sub>(x, y) 的<strong>二重积分</strong>。
              CDF 给出的是<strong>概率值</strong>，表示随机点 (X, Y) 落在点 (x, y) 左下方区域的概率。
            </p>
          </div>

          {/* CDF 公式 */}
          <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-6 mb-10 border-2 border-emerald-300">
            <h3 className="text-lg font-bold text-emerald-800 mb-4 text-center">⭐ 二元高斯 CDF</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="font-bold text-emerald-700 mb-3">CDF 定义</div>
              <div className="text-sm text-emerald-600 space-y-2">
                <p>二元高斯分布的累积分布函数：</p>
                <div className="font-mono bg-emerald-50 rounded p-3 text-center text-xs">
                  F<sub>X,Y</sub>(x, y) = ∫<sub>-∞</sub><sup>y</sup> ∫<sub>-∞</sub><sup>x</sup> f<sub>X,Y</sub>(s, t) ds dt
                </div>
                <div className="text-xs mt-2">
                  <strong>二重积分：</strong>先对 s 从 -∞ 到 x 积分，再对 t 从 -∞ 到 y 积分
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-teal-700 mb-3">概率意义</div>
                <div className="text-sm text-teal-600 space-y-2">
                  <div className="bg-teal-50 rounded p-3">
                    <div className="text-xs space-y-1">
                      <div>F<sub>X,Y</sub>(x, y) = P(X ≤ x, Y ≤ y)</div>
                      <div className="mt-2">表示随机点落在<strong>点 (x,y) 左下方矩形区域</strong>的概率</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">基本性质</div>
                <div className="text-sm text-cyan-600 space-y-2">
                  <div className="bg-cyan-50 rounded p-3">
                    <div className="text-xs space-y-1">
                      <div>• 0 ≤ F<sub>X,Y</sub>(x, y) ≤ 1</div>
                      <div>• 关于 x 和 y 单调递增</div>
                      <div>• F<sub>X,Y</sub>(+∞, +∞) = 1</div>
                      <div>• F<sub>X,Y</sub>(-∞, y) = 0</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BivariateCDFPlay />

          {/* CDF vs PDF */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              CDF vs PDF 的区别
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                PDF 和 CDF 是描述分布的两种不同方式，各有用途：
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">PDF（概率密度）</div>
                  <div className="text-purple-600 text-xs space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>定义：</strong>f<sub>X,Y</sub>(x, y)
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>意义：</strong>点 (x,y) 处的概率密度
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>积分：</strong>曲面体积 = 概率
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>用途：</strong>观察分布形状、找峰值
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 rounded-lg p-4">
                  <div className="font-bold text-emerald-700 mb-2">CDF（累积概率）</div>
                  <div className="text-emerald-600 text-xs space-y-2">
                    <div className="bg-white rounded p-2">
                      <strong>定义：</strong>F<sub>X,Y</sub>(x, y) = ∫∫ PDF
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>意义：</strong>左下方区域的累积概率
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>取值：</strong>直接给出概率值 [0,1]
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>用途：</strong>计算概率、分位数
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-blue-700 mb-2">关系</div>
                <div className="text-blue-600 text-xs space-y-1">
                  <div>• <strong>PDF 是 CDF 的偏导数：</strong>f<sub>X,Y</sub>(x, y) = ∂²F<sub>X,Y</sub>(x, y) / (∂x ∂y)</div>
                  <div>• <strong>CDF 是 PDF 的积分：</strong>F<sub>X,Y</sub>(x, y) = ∫∫ f<sub>X,Y</sub>(s, t) ds dt</div>
                  <div>• PDF 曲面下的体积 = CDF 在该点的值</div>
                </div>
              </div>
            </div>
          </div>

          {/* CDF 曲面特征 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              CDF 曲面的特征
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">曲面形状</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>
                    二元高斯 CDF 曲面呈现出<strong>S形上升</strong>的特征：
                  </p>
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• 从左下角 (−∞, −∞) 的 0 逐渐上升</li>
                    <li>• 在质心 (μ<sub>X</sub>, μ<sub>Y</sub>) 附近上升最快</li>
                    <li>• 最终趋向右上角 (+∞, +∞) 的 1</li>
                    <li>• 曲面光滑、单调递增</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">剖面线观察</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    与 PDF 类似，可以从不同方向观察 CDF 曲面：
                  </p>
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• <strong>沿 x 剖面：</strong>固定 y，观察 F<sub>X,Y</sub>(x, y) 随 x 的变化</li>
                    <li>• <strong>沿 y 剖面：</strong>固定 x，观察 F<sub>X,Y</sub>(x, y) 随 y 的变化</li>
                    <li>• 剖面线都呈现 S 形（sigmoid 形状）</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">边缘 CDF</div>
                <div className="text-sm text-pink-600 space-y-2">
                  <p>
                    边缘 CDF 是一元 CDF，可以通过联合 CDF 的极限得到：
                  </p>
                  <div className="bg-pink-50 rounded p-3 text-xs space-y-1">
                    <div>• F<sub>X</sub>(x) = F<sub>X,Y</sub>(x, +∞)</div>
                    <div>• F<sub>Y</sub>(y) = F<sub>X,Y</sub>(+∞, y)</div>
                    <div className="mt-2">边缘 CDF 也是 S 形曲线，从 0 到 1</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 概率计算 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🧮</span>
              使用 CDF 计算概率
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                CDF 的一个重要应用是计算矩形区域的概率：
              </p>

              <div className="bg-slate-100 rounded-lg p-4">
                <div className="font-bold text-slate-700 mb-2">矩形区域概率</div>
                <div className="text-slate-600 text-xs space-y-2">
                  <p>
                    计算 P(a &lt; X ≤ b, c &lt; Y ≤ d)：
                  </p>
                  <div className="font-mono bg-white rounded p-3 text-center">
                    P = F(b, d) - F(a, d) - F(b, c) + F(a, c)
                  </div>
                  <div className="mt-2">
                    这是<strong>容斥原理</strong>的应用，通过四个角点的 CDF 值计算
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">特殊情况</div>
                  <div className="text-blue-600 text-xs space-y-1">
                    <div>• P(X ≤ x) = F<sub>X</sub>(x)</div>
                    <div>• P(Y ≤ y) = F<sub>Y</sub>(y)</div>
                    <div>• P(X ≤ x, Y ≤ y) = F<sub>X,Y</sub>(x, y)</div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">实用技巧</div>
                  <div className="text-green-600 text-xs space-y-1">
                    <div>• 边缘概率：对一个变量取 +∞</div>
                    <div>• 条件概率：结合贝叶斯公式</div>
                    <div>• 分位数：CDF 的反函数</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 实际应用 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">CDF 的应用</h4>
                <ul className="text-green-900/80 text-sm space-y-2">
                  <li>• <strong>概率计算：</strong>直接计算区间概率，无需积分</li>
                  <li>• <strong>分位数查找：</strong>给定概率，找对应的值（反函数）</li>
                  <li>• <strong>假设检验：</strong>K-S 检验等基于 CDF 的检验方法</li>
                  <li>• <strong>随机数生成：</strong>逆变换采样（inverse transform sampling）</li>
                  <li>• <strong>风险评估：</strong>金融中的 VaR（Value at Risk）计算</li>
                  <li>• <strong>可靠性分析：</strong>失效概率、生存函数</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 重要提醒 */}
          <div className="mt-10 bg-amber-50 rounded-xl p-5 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-3 flex items-center gap-2">
              <span className="text-xl">⚠️</span>
              重要区别
            </h3>
            <div className="text-sm text-amber-700 space-y-2">
              <div className="bg-white rounded-lg p-3">
                <p className="mb-2">
                  再次强调，联合 PDF f<sub>X,Y</sub>(x, y) <strong>二重积分</strong>得到的是<strong>概率</strong>，
                  也就是曲面体积代表概率。
                </p>
                <p>
                  而 f<sub>X,Y</sub>(x, y) <strong>偏积分</strong>得到的还是<strong>概率密度</strong>，
                  即边缘概率密度 f<sub>X</sub>(x) 或 f<sub>Y</sub>(y)。
                  边缘 PDF 还需要进一步积分才得到概率。
                </p>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 10.3 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-emerald-700 mb-2">CDF 定义</div>
                <div className="text-xs text-slate-600">
                  • 二重积分 PDF<br/>
                  • P(X≤x, Y≤y)<br/>
                  • 累积概率<br/>
                  • 取值 [0, 1]
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-teal-700 mb-2">曲面特征</div>
                <div className="text-xs text-slate-600">
                  • S 形上升<br/>
                  • 单调递增<br/>
                  • 光滑曲面<br/>
                  • 从 0 到 1
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-cyan-700 mb-2">应用</div>
                <div className="text-xs text-slate-600">
                  • 概率计算<br/>
                  • 分位数<br/>
                  • 假设检验<br/>
                  • 风险评估
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 10.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              10.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">用椭圆解剖二元高斯分布</h2>
              <p className="text-slate-500">Dissecting Bivariate Gaussian with Ellipse</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              我们已经在二元高斯 PDF 解析式中看到了<strong className="text-orange-600">椭圆</strong>的身影。
              这一节我们对二元高斯分布和椭圆的关系进行<strong>定量研究</strong>，
              揭示椭圆的几何性质如何精确对应分布的统计参数。
            </p>
          </div>

          {/* G(x,y) 函数 */}
          <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl p-6 mb-10 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4 text-center">⭐ 二次曲面 G(x,y)</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="font-bold text-orange-700 mb-3">G(x,y) 的定义</div>
              <div className="text-sm text-orange-600 space-y-2">
                <p>利用 G(x,y) 可以简化二元高斯 PDF：</p>
                <div className="font-mono bg-orange-50 rounded p-3 text-center text-xs">
                  f<sub>X,Y</sub>(x, y) = (1/(2πσ<sub>X</sub>σ<sub>Y</sub>√(1-ρ²))) · exp(-G(x,y)/(2(1-ρ²)))
                </div>
                <div className="text-xs mt-2">
                  其中 G(x,y) 包含了椭圆的核心信息
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-amber-700 mb-3">G(x,y) = 常数 → 椭圆</div>
              <div className="text-sm text-amber-600 space-y-2">
                <p>令 G(x,y) = k（常数），得到椭圆方程：</p>
                <div className="bg-amber-50 rounded p-3">
                  <div className="text-xs space-y-1">
                    <div>• k = 1: 类似 μ ± σ 水平的椭圆</div>
                    <div>• k = 4: 类似 μ ± 2σ 水平的椭圆（√k = 2）</div>
                    <div>• k 越大，椭圆越大</div>
                    <div>• 所有椭圆同心，中心在 (μ<sub>X</sub>, μ<sub>Y</sub>)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <EllipseAnalysisPlay />

          {/* 椭圆与矩形相切 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">▭</span>
              椭圆与矩形相切
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                <strong>《数学要素》第9章</strong>介绍过，形如 G(x,y) = 1 的椭圆有一个重要特点：
              </p>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">相切矩形定理</div>
                <div className="text-blue-600 text-xs space-y-2">
                  <p>
                    <strong>椭圆与长 2σ<sub>X</sub>、宽 2σ<sub>Y</sub> 的矩形相切</strong>
                  </p>
                  <ul className="ml-4 space-y-1">
                    <li>• 矩形中心：(μ<sub>X</sub>, μ<sub>Y</sub>)</li>
                    <li>• 矩形宽度：2σ<sub>X</sub></li>
                    <li>• 矩形高度：2σ<sub>Y</sub></li>
                    <li>• 矩形边平行于坐标轴</li>
                  </ul>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-slate-100 rounded-lg p-4">
                  <div className="font-bold text-slate-700 mb-2">σ<sub>X</sub> &gt; σ<sub>Y</sub></div>
                  <div className="text-slate-600 text-xs">
                    矩形横向更宽，椭圆在 x 方向更宽
                  </div>
                </div>
                <div className="bg-slate-100 rounded-lg p-4">
                  <div className="font-bold text-slate-700 mb-2">σ<sub>X</sub> = σ<sub>Y</sub></div>
                  <div className="text-slate-600 text-xs">
                    矩形是正方形，ρ = 0 时椭圆是圆
                  </div>
                </div>
                <div className="bg-slate-100 rounded-lg p-4">
                  <div className="font-bold text-slate-700 mb-2">σ<sub>X</sub> &lt; σ<sub>Y</sub></div>
                  <div className="text-slate-600 text-xs">
                    矩形纵向更高，椭圆在 y 方向更高
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 四个切点 */}
          <div className="mt-10 bg-gradient-to-r from-red-100 to-rose-100 rounded-2xl p-6 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📍</span>
              四个切点的坐标
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-red-700 mb-3">切点坐标公式</div>
                <div className="text-sm text-red-600 space-y-2">
                  <p>椭圆与矩形有四个切点 A, B, C, D：</p>
                  <div className="bg-red-50 rounded p-3 font-mono text-xs space-y-1">
                    <div>A: (μ<sub>X</sub> + ρσ<sub>X</sub>, μ<sub>Y</sub> + σ<sub>Y</sub>)</div>
                    <div>B: (μ<sub>X</sub> + σ<sub>X</sub>, μ<sub>Y</sub> + ρσ<sub>Y</sub>)</div>
                    <div>C: (μ<sub>X</sub> - ρσ<sub>X</sub>, μ<sub>Y</sub> - σ<sub>Y</sub>)</div>
                    <div>D: (μ<sub>X</sub> - σ<sub>X</sub>, μ<sub>Y</sub> - ρσ<sub>Y</sub>)</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-rose-700 mb-3">切点的性质</div>
                <div className="text-sm text-rose-600 space-y-2">
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• 切点位置由 (μ, σ, ρ) 唯一确定</li>
                    <li>• ρ 改变时，切点沿矩形边移动</li>
                    <li>• ρ = 0 时，切点在矩形边的中点</li>
                    <li>• |ρ| 越大，切点离角越近</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 相关系数与椭圆倾斜 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">↗️</span>
              ρ 与椭圆倾斜方向
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">ρ &gt; 0（正相关）</div>
                  <div className="text-green-600 text-xs space-y-1">
                    <div>• 线性正相关</div>
                    <div>• 椭圆长轴指向<strong>东北方向</strong></div>
                    <div>• X 增大，Y 倾向增大</div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">ρ = 0（独立）</div>
                  <div className="text-blue-600 text-xs space-y-1">
                    <div>• X 和 Y 独立</div>
                    <div>• 椭圆为<strong>正椭圆</strong></div>
                    <div>• 长短轴平行坐标轴</div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">ρ &lt; 0（负相关）</div>
                  <div className="text-purple-600 text-xs space-y-1">
                    <div>• 线性负相关</div>
                    <div>• 椭圆长轴指向<strong>西北方向</strong></div>
                    <div>• X 增大，Y 倾向减小</div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-amber-700 mb-2">切点角度 θ</div>
                <div className="text-amber-600 text-xs space-y-2">
                  <p>从切点可以定义一个角度 θ：</p>
                  <div className="font-mono bg-white rounded p-2 text-center">
                    tan(θ) = (ρσ<sub>Y</sub>) / σ<sub>X</sub>
                  </div>
                  <p className="mt-2">
                    这个角度与<strong>条件概率</strong>和<strong>线性回归</strong>直接相关（第12章）
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 椭圆的长轴和短轴 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">↔️</span>
              椭圆的长轴和短轴
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">与协方差矩阵的关系</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>椭圆的长轴和短轴方向由<strong>协方差矩阵的特征向量</strong>决定：</p>
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• 长轴：对应最大特征值的特征向量方向</li>
                    <li>• 短轴：对应最小特征值的特征向量方向</li>
                    <li>• 长短轴长度：与特征值的平方根成正比</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">与 PCA 的联系</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    椭圆的长短轴方向与<strong>主成分分析 (PCA)</strong> 密切相关：
                  </p>
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• 长轴方向 = 第一主成分方向</li>
                    <li>• 短轴方向 = 第二主成分方向</li>
                    <li>• 这是本书第 14、25 章的内容</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 马氏距离 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📏</span>
              马氏距离
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <p>
                我们前面提到，椭圆上所有点代入 G(x,y) 的值相同。
                这个值的<strong>平方根</strong>就是<strong>马氏距离</strong>（Mahalanobis distance）：
              </p>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">马氏距离定义</div>
                <div className="text-blue-600 text-xs space-y-2">
                  <div className="font-mono bg-white rounded p-2 text-center">
                    d<sub>M</sub>(x, y) = √G(x, y)
                  </div>
                  <ul className="ml-4 space-y-1 mt-2">
                    <li>• G(x,y) = 1: 马氏距离 = 1（类似 μ ± σ）</li>
                    <li>• G(x,y) = 4: 马氏距离 = 2（类似 μ ± 2σ）</li>
                    <li>• 同一椭圆上的点，到中心的马氏距离相同</li>
                  </ul>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2">马氏距离的应用</div>
                <div className="text-green-600 text-xs space-y-1">
                  <div>• <strong>异常检测：</strong>马氏距离大的点是异常点</div>
                  <div>• <strong>聚类分析：</strong>考虑协方差的距离度量</div>
                  <div>• <strong>多元统计：</strong>Hotelling T² 检验</div>
                  <div>• 详见《矩阵力量》第20章和本书第23章</div>
                </div>
              </div>
            </div>
          </div>

          {/* 实际应用 */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-green-800 mb-2">椭圆分析的应用</h4>
                <ul className="text-green-900/80 text-sm space-y-2">
                  <li>• <strong>数据可视化：</strong>用椭圆表示二元数据的分布特征</li>
                  <li>• <strong>置信区域：</strong>统计推断中的置信椭圆</li>
                  <li>• <strong>异常检测：</strong>基于马氏距离的异常值识别</li>
                  <li>• <strong>主成分分析：</strong>椭圆的长短轴给出主成分方向</li>
                  <li>• <strong>线性回归：</strong>切点连线与回归直线的关系</li>
                  <li>• <strong>条件分布：</strong>AC、BD 线段与条件高斯分布（第12章）</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 10.4 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-orange-700 mb-2">椭圆方程</div>
                <div className="text-xs text-slate-600">
                  • G(x,y) = 常数<br/>
                  • 一系列同心椭圆<br/>
                  • 中心 (μ<sub>X</sub>, μ<sub>Y</sub>)<br/>
                  • 由 σ 和 ρ 决定形状
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-amber-700 mb-2">相切矩形</div>
                <div className="text-xs text-slate-600">
                  • 宽 2σ<sub>X</sub>, 高 2σ<sub>Y</sub><br/>
                  • 四个切点<br/>
                  • 切点公式<br/>
                  • 与 ρ 相关
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">几何意义</div>
                <div className="text-xs text-slate-600">
                  • 马氏距离<br/>
                  • 长短轴<br/>
                  • PCA 方向<br/>
                  • 条件分布
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Summary (持续更新) */}
        <section className="bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 rounded-3xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            📝 本章小结（持续更新）
          </h3>
          <div className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-semibold text-purple-700 mb-3">10.1 看见椭圆</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                    二元高斯PDF：5个参数决定分布
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                    等高线呈椭圆形：椭圆分布
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                    相关系数 ρ 决定椭圆倾斜程度
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-700 mb-3">10.2 边缘分布</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    X 和 Y 的边缘分布都是一元高斯
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    边缘分布与相关系数 ρ 无关
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    偏积分求边缘分布：消除一个变量
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-emerald-700 mb-3">10.3 累积分布函数</h4>
                <ul className="space-y-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    CDF = PDF 的二重积分
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    直接给出概率值，取值 [0,1]
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    S 形曲面，单调递增
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch09" className="flex items-center gap-2 text-purple-600 hover:text-purple-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第9章 一元高斯分布
          </Link>
          <Link href="/book5" className="text-slate-400 hover:text-slate-600 transition">
            返回目录
          </Link>
        </nav>
      </main>
    </div>
  );
}
