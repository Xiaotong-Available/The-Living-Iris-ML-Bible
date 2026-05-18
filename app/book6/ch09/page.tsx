'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const GaussianProcessExplorer = dynamic(() => import('@/components/book6/GaussianProcessExplorer'), { ssr: false });
const GaussianKernelCovarianceExplorer = dynamic(() => import('@/components/book6/GaussianKernelCovarianceExplorer'), { ssr: false });
const PosteriorComputationVisualizer = dynamic(() => import('@/components/book6/PosteriorComputationVisualizer'), { ssr: false });
const KernelComparison = dynamic(() => import('@/components/book6/KernelComparison'), { ssr: false });
const KernelCompositionStudio = dynamic(() => import('@/components/book6/KernelCompositionStudio'), { ssr: false });

export default function Chapter09() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 09: 高斯过程</h1>
          <p className="text-xl text-purple-100">
            用于机器学习中的非线性回归和分类
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              Gaussian Process
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              核函数
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              贝叶斯推断
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              非参数模型
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-12 border-2 border-purple-300">
          <div className="flex items-start gap-4">
            <span className="text-4xl">🎯</span>
            <div>
              <h2 className="text-2xl font-bold text-purple-900 mb-4">高斯过程：贝叶斯与高斯分布的完美结合</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                1827年，英国植物学家罗伯特·布朗通过显微镜观察悬浮于水中的花粉，发现微粒呈现出<strong>不规则的运动</strong>。这种现象后来被称作<strong>布朗运动</strong>，成为随机过程理论的基石。
              </p>
              <p className="text-slate-700 leading-relaxed">
                <strong>高斯过程</strong>（Gaussian Process, GP）是一种强大的概率模型，用于建模连续函数或实数值变量的概率分布。它通过<strong>核函数</strong>定义数据点间的相似性，并使用<strong>贝叶斯推断</strong>整合先验知识和观测数据，实现对函数的预测并量化不确定性。
              </p>
            </div>
          </div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              9.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">高斯过程原理</h2>
              <p className="text-slate-500">从先验到后验的贝叶斯更新</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              高斯过程的核心思想是：<strong>任意一组数据点都可以被视为多元高斯分布的样本</strong>。通过先验分布和数据点的观测，我们可以计算后验分布，并通过该分布来预测新数据点的值。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
            <h4 className="font-bold text-slate-800 mb-4">📐 核心数学框架</h4>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="font-semibold text-blue-800 mb-3">先验分布</div>
                <div className="font-mono text-sm text-center mb-2">
                  y₂ ~ N(μ₂, K₂₂)
                </div>
                <div className="text-xs text-slate-600">
                  • μ₂：先验均值（通常为0）
                  <br/>• K₂₂：由核函数定义的协方差矩阵
                  <br/>• 描述无数据时的不确定性
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-4">
                <div className="font-semibold text-green-800 mb-3">联合分布</div>
                <div className="font-mono text-sm text-center mb-2">
                  [y₁, y₂]ᵀ ~ N([μ₁, μ₂]ᵀ, [[K₁₁, K₁₂], [K₂₁, K₂₂]])
                </div>
                <div className="text-xs text-slate-600">
                  • y₁：已观测样本数据
                  <br/>• K₁₂, K₂₁：互协方差矩阵
                  <br/>• 样本数据与预测值的联合高斯分布
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
              <div className="font-semibold text-purple-800 mb-3">后验分布（条件分布）</div>
              <div className="font-mono text-sm text-center mb-3">
                y₂ | y₁ ~ N(μ<sub>post</sub>, Σ<sub>post</sub>)
              </div>
              <div className="grid md:grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="font-semibold text-slate-700 mb-1">后验均值：</div>
                  <div className="font-mono">μ<sub>post</sub> = μ₂ + K₂₁K₁₁⁻¹(y₁ - μ₁)</div>
                </div>
                <div>
                  <div className="font-semibold text-slate-700 mb-1">后验协方差：</div>
                  <div className="font-mono">Σ<sub>post</sub> = K₂₂ - K₂₁K₁₁⁻¹K₁₂</div>
                </div>
              </div>
            </div>
          </div>

          <GaussianProcessExplorer />

          <div className="mt-8 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🔍 "丝带收紧"的直观理解</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <p>
                <strong>先验：</strong>想象一捆松散的丝带在微风中飘动，每条丝带代表一个可能的函数。在没有数据的情况下，任何平滑函数都有可能。
              </p>
              <p>
                <strong>引入数据：</strong>当我们观测到样本点时，就像用针在特定位置扎紧了丝带。在这些位置，不确定性降为0（无噪音情况）。
              </p>
              <p>
                <strong>后验：</strong>丝带在样本点位置被锁定，但在远离样本点的位置仍然保持一定的飘动，表示这些位置的预测仍有较大不确定性。
              </p>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              9.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">协方差矩阵</h2>
              <p className="text-slate-500">高斯核构造的"人造"协方差</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              高斯过程中的协方差矩阵是通过<strong>核函数</strong>（kernel function）构造的。这个矩阵实际上是<strong>无限大</strong>的——因为在连续区间内有无数个点。核函数定义了不同位置点之间的<strong>协同运动</strong>关系。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
            <h4 className="font-bold text-slate-800 mb-4">📊 高斯核（RBF核）</h4>
            
            <div className="bg-purple-50 rounded-xl p-4 mb-6">
              <div className="font-semibold text-purple-800 mb-2">核函数定义</div>
              <div className="font-mono text-center mb-3">
                k(xᵢ, xⱼ) = σ² exp(-|xᵢ - xⱼ|² / (2l²))
              </div>
              <div className="grid md:grid-cols-2 gap-4 text-xs text-slate-700">
                <div>
                  • <strong>σ²：</strong>方差参数，控制函数的振幅
                </div>
                <div>
                  • <strong>l：</strong>长度尺度（length scale），控制平滑度
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5">
                <h5 className="font-bold text-blue-700 mb-3">对角元素（方差）</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• k(xᵢ, xᵢ) = σ²（最大值）</div>
                  <div>• 所有点的方差相同</div>
                  <div>• 体现每个点的"不确定性"</div>
                  <div>• 解释了"丝带"在各处的飘动范围</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5">
                <h5 className="font-bold text-green-700 mb-3">非对角元素（协方差）</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• Δx越小，协方差越大（相关性强）</div>
                  <div>• Δx越大，协方差越小（相关性弱）</div>
                  <div>• l越大，影响范围越广</div>
                  <div>• 解释了"丝带"的平滑性</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-xl">💡</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">关键洞察</div>
                <div className="text-xs text-yellow-800 space-y-1">
                  <div>• <strong>位置坐标x：</strong>提供输入空间的位置信息</div>
                  <div>• <strong>预测值y=GP(x)：</strong>不同位置的y值通过核函数建立协方差关系</div>
                  <div>• <strong>平滑性来源：</strong>相邻点高度相关（高协方差），导致曲线平滑</div>
                  <div>• <strong>可定制性：</strong>通过选择不同核函数，可以"设计"不同的协方差结构</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <GaussianKernelCovarianceExplorer />
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              9.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">分块协方差矩阵</h2>
              <p className="text-slate-500">样本、预测与互协方差</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              为了计算后验分布，我们需要将联合分布的协方差矩阵<strong>分块</strong>为四个部分：K₁₁（样本间协方差）、K₂₂（预测点间协方差）、K₁₂和K₂₁（互协方差矩阵，互为转置）。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-4">🔢 矩阵分块结构</h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5">
                <h5 className="font-bold text-purple-700 mb-3">K₁₁：样本协方差矩阵</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• 维度：n_samples × n_samples</div>
                  <div>• 由样本点x₁计算得到</div>
                  <div>• 加噪声项：K₁₁ + σ²ε I</div>
                  <div>• 需要求逆：K₁₁⁻¹</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5">
                <h5 className="font-bold text-blue-700 mb-3">K₂₂：预测协方差矩阵</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• 维度：n_pred × n_pred</div>
                  <div>• 由预测点x₂计算得到</div>
                  <div>• 表示先验不确定性</div>
                  <div>• 后验中会被修正</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5">
                <h5 className="font-bold text-green-700 mb-3">K₁₂：互协方差矩阵</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• 维度：n_samples × n_pred</div>
                  <div>• 由样本点x₁和预测点x₂计算</div>
                  <div>• K₁₂ = K₂₁ᵀ（互为转置）</div>
                  <div>• 建立样本与预测的关联</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-5">
                <h5 className="font-bold text-orange-700 mb-3">K₂₁：互协方差矩阵（转置）</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• 维度：n_pred × n_samples</div>
                  <div>• K₂₁ = K₁₂ᵀ</div>
                  <div>• 用于计算后验均值</div>
                  <div>• 用于计算后验协方差</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
              9.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">后验分布计算</h2>
              <p className="text-slate-500">贝叶斯更新的矩阵运算</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              通过<strong>条件高斯分布</strong>的性质，我们可以从联合分布推导出后验分布。这个过程体现了<strong>贝叶斯定理</strong>的精髓：整合先验知识和观测数据。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-4">🔄 后验计算步骤</h4>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4">
                <div className="font-semibold text-blue-800 mb-2">步骤1：计算后验均值</div>
                <div className="font-mono text-sm mb-2">
                  μ<sub>post</sub> = μ₂ + K₂₁K₁₁⁻¹(y₁ - μ₁)
                </div>
                <div className="text-xs text-slate-600">
                  • 修正先验均值μ₂
                  <br/>• K₂₁K₁₁⁻¹：权重矩阵
                  <br/>• (y₁ - μ₁)：观测残差
                  <br/>• 结果：预测均值曲线
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
                <div className="font-semibold text-purple-800 mb-2">步骤2：计算后验协方差</div>
                <div className="font-mono text-sm mb-2">
                  Σ<sub>post</sub> = K₂₂ - K₂₁K₁₁⁻¹K₁₂
                </div>
                <div className="text-xs text-slate-600">
                  • 减少先验协方差K₂₂
                  <br/>• 对角元素：后验方差（不确定性）
                  <br/>• 样本点处方差降为0（无噪音时）
                  <br/>• 结果：不确定性带宽
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4">
                <div className="font-semibold text-green-800 mb-2">步骤3：提取标准差</div>
                <div className="font-mono text-sm mb-2">
                  σ<sub>post</sub> = sqrt(diag(Σ<sub>post</sub>))
                </div>
                <div className="text-xs text-slate-600">
                  • 取对角元素（后验方差）
                  <br/>• 开平方得到标准差
                  <br/>• 用于绘制置信区间
                  <br/>• ±1σ、±2σ区间
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <PosteriorComputationVisualizer />
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              9.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">噪音处理</h2>
              <p className="text-slate-500">考虑观测数据的不确定性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在实际应用中，观测数据往往存在<strong>噪音</strong>（随机误差）。通过在样本协方差矩阵K₁₁的对角线上加入噪声项σ²εI，可以反映这种不确定性。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-4">🔊 噪音模型</h4>
            
            <div className="bg-orange-50 rounded-xl p-4 mb-6">
              <div className="font-semibold text-orange-800 mb-2">修正后的K₁₁</div>
              <div className="font-mono text-center mb-3">
                K₁₁<sub>noisy</sub> = K₁₁ + σ²<sub>ε</sub>I
              </div>
              <div className="text-xs text-slate-600 text-center">
                σ²<sub>ε</sub>：噪音方差，I：单位矩阵
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5">
                <h5 className="font-bold text-blue-700 mb-3">σ<sub>ε</sub> = 0（无噪音）</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• 模型完全拟合样本点</div>
                  <div>• 样本点处不确定性为0</div>
                  <div>• 可能过拟合</div>
                  <div>• "丝带"完全扎紧</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-5">
                <h5 className="font-bold text-red-700 mb-3">σ<sub>ε</sub> &gt; 0（有噪音）</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• 模型不完全拟合样本点</div>
                  <div>• 样本点处仍有不确定性</div>
                  <div>• 更鲁棒，泛化能力强</div>
                  <div>• "丝带"保持一定松弛</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
              9.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">核函数</h2>
              <p className="text-slate-500">设计协方差结构的工具</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>核函数</strong>（kernel function）在高斯过程中起着至关重要的作用，它定义了输入空间中数据点之间的<strong>相似性或相关性</strong>。不同的核函数适用于不同的应用场景，可以捕捉不同类型的数据模式。
            </p>
          </div>

          <KernelComparison />

          <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-4">📚 常用核函数总结</h4>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">核函数</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">公式</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">特点</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">应用场景</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-4 py-3 font-medium text-slate-700">常数核</td>
                    <td className="px-4 py-3 font-mono text-xs">k = c</td>
                    <td className="px-4 py-3 text-xs">所有点等相关</td>
                    <td className="px-4 py-3 text-xs">基线模型</td>
                  </tr>
                  <tr className="bg-blue-50">
                    <td className="px-4 py-3 font-medium text-blue-700">线性核</td>
                    <td className="px-4 py-3 font-mono text-xs">k = σ²(x-c)(x'-c)</td>
                    <td className="px-4 py-3 text-xs">线性关系</td>
                    <td className="px-4 py-3 text-xs">线性回归</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-slate-700">多项式核</td>
                    <td className="px-4 py-3 font-mono text-xs">k = ((x-c)(x'-c) + offset)ᵈ</td>
                    <td className="px-4 py-3 text-xs">多项式关系</td>
                    <td className="px-4 py-3 text-xs">非线性回归</td>
                  </tr>
                  <tr className="bg-purple-50">
                    <td className="px-4 py-3 font-medium text-purple-700">高斯核（RBF）</td>
                    <td className="px-4 py-3 font-mono text-xs">k = σ²exp(-|x-x'|²/(2l²))</td>
                    <td className="px-4 py-3 text-xs">平滑、局部</td>
                    <td className="px-4 py-3 text-xs">通用（首选）</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-slate-700">有理二次核</td>
                    <td className="px-4 py-3 font-mono text-xs">k = σ²(1 + |x-x'|²/(2αl²))⁻ᵅ</td>
                    <td className="px-4 py-3 text-xs">多尺度</td>
                    <td className="px-4 py-3 text-xs">不同长度尺度</td>
                  </tr>
                  <tr className="bg-green-50">
                    <td className="px-4 py-3 font-medium text-green-700">周期核</td>
                    <td className="px-4 py-3 font-mono text-xs">k = σ²exp(-2sin²(π|x-x'|/p)/l²)</td>
                    <td className="px-4 py-3 text-xs">周期性</td>
                    <td className="px-4 py-3 text-xs">季节性数据</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
              <h5 className="font-bold text-purple-800 mb-3">🔵 高斯核（RBF）</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>优势：</strong>无限可微、局部性</div>
                <div>• <strong>参数l：</strong>控制影响范围</div>
                <div>• <strong>应用：</strong>大多数非线性问题</div>
                <div>• <strong>建议：</strong>不确定时的首选</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-200">
              <h5 className="font-bold text-blue-800 mb-3">📈 线性核</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>优势：</strong>简单、可解释</div>
                <div>• <strong>特点：</strong>方差随距离增长</div>
                <div>• <strong>应用：</strong>线性趋势数据</div>
                <div>• <strong>组合：</strong>常与高斯核组合</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-5 border border-green-200">
              <h5 className="font-bold text-green-800 mb-3">🔄 周期核</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>优势：</strong>捕捉周期模式</div>
                <div>• <strong>参数p：</strong>控制周期长度</div>
                <div>• <strong>应用：</strong>时间序列、季节性</div>
                <div>• <strong>组合：</strong>常与高斯核相乘</div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              9.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">核函数组合</h2>
              <p className="text-slate-500">构建更复杂的协方差结构</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              通过<strong>加法</strong>或<strong>乘法</strong>组合不同的核函数，可以构建更复杂、更灵活的核函数。这使得高斯过程模型能够更好地适应不同类型的数据模式，捕捉多层次的结构特征。
            </p>
          </div>

          <KernelCompositionStudio />

          <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-4">🔗 核函数组合数学</h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5">
                <h5 className="font-bold text-orange-700 mb-3">✖️ 乘法组合</h5>
                <div className="font-mono text-sm mb-3 text-center">
                  k(x, x') = k₁(x, x') × k₂(x, x')
                </div>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• <strong>含义：</strong>同时满足两个核的特性</div>
                  <div>• <strong>例子1：</strong>高斯核 × 线性核 = 局部非线性 + 全局趋势</div>
                  <div>• <strong>例子2：</strong>高斯核 × 周期核 = 平滑周期模式</div>
                  <div>• <strong>应用：</strong>结合两个核的优势</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-5">
                <h5 className="font-bold text-yellow-700 mb-3">➕ 加法组合</h5>
                <div className="font-mono text-sm mb-3 text-center">
                  k(x, x') = k₁(x, x') + k₂(x, x')
                </div>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• <strong>含义：</strong>叠加两个核的特性</div>
                  <div>• <strong>例子1：</strong>线性核 + 高斯核 = 长期趋势 + 局部波动</div>
                  <div>• <strong>例子2：</strong>周期核 + 高斯核 = 季节性 + 噪声</div>
                  <div>• <strong>应用：</strong>处理多层次结构</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6 border border-cyan-200">
            <h4 className="font-bold text-cyan-800 mb-4">🎯 实际应用示例</h4>
            
            <div className="grid md:grid-cols-3 gap-4 text-xs">
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-slate-800 mb-2">📊 股票价格建模</div>
                <div className="text-slate-600 space-y-1">
                  <div><strong>核函数：</strong>线性核 + (高斯核 × 周期核)</div>
                  <div><strong>解释：</strong>长期上涨趋势 + 季节性平滑波动</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-slate-800 mb-2">🌡️ 气温预测</div>
                <div className="text-slate-600 space-y-1">
                  <div><strong>核函数：</strong>周期核 + 高斯核</div>
                  <div><strong>解释：</strong>年度季节性 + 短期天气变化</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-slate-800 mb-2">📈 销售预测</div>
                <div className="text-slate-600 space-y-1">
                  <div><strong>核函数：</strong>(线性核 × 周期核) + 高斯核</div>
                  <div><strong>解释：</strong>增长 × 季节性 + 促销活动</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border-2 border-blue-300">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🎯</span>
              本章核心要点
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-blue-700 mb-3 flex items-center gap-2">
                  <span>🔍</span>
                  高斯过程本质
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>非参数模型：</strong>不假设固定函数形式</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>贝叶斯框架：</strong>先验 + 数据 → 后验</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>不确定性量化：</strong>提供预测置信区间</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>核函数驱动：</strong>协方差结构可定制</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-purple-700 mb-3 flex items-center gap-2">
                  <span>📐</span>
                  核心数学
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>先验：</strong>y ~ N(μ, K)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>后验均值：</strong>μ<sub>post</sub> = μ₂ + K₂₁K₁₁⁻¹(y₁ - μ₁)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>后验协方差：</strong>Σ<sub>post</sub> = K₂₂ - K₂₁K₁₁⁻¹K₁₂</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>核函数：</strong>k(x, x') 定义相似性</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span>🔧</span>
                  实践要点
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>核函数选择：</strong>首选高斯核（RBF）</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>参数调优：</strong>length scale和variance</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>噪音建模：</strong>加入σ²εI避免过拟合</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>核函数组合：</strong>捕捉复杂模式</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-orange-700 mb-3 flex items-center gap-2">
                  <span>💡</span>
                  关键洞察
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>"丝带收紧"：</strong>数据减少不确定性</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>协方差物理意义：</strong>点间协同运动</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>Length scale作用：</strong>控制平滑度</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>高斯分布+贝叶斯：</strong>完美结合</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-8 border border-slate-300">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">📚</span>
              延伸学习资源
            </h2>
            
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-5">
                <h4 className="font-bold text-slate-800 mb-3">📖 深入学习</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>
                    • <strong>权威书籍：</strong>
                    <a href="https://gaussianprocess.org/gpml/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-2">
                      Gaussian Processes for Machine Learning
                    </a>
                  </div>
                  <div>
                    • <strong>核函数设计：</strong>
                    <a href="https://www.cs.toronto.edu/~duvenaud/thesis.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-2">
                      David Duvenaud博士论文
                    </a>
                  </div>
                  <div>
                    • <strong>最佳可视化：</strong>
                    <a href="https://distill.pub/2019/visual-exploration-gaussian-processes/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-2">
                      Distill.pub交互式文章
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h4 className="font-bold text-slate-800 mb-3">💻 Scikit-learn实现</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• <code className="bg-slate-100 px-2 py-1 rounded">sklearn.gaussian_process.GaussianProcessRegressor()</code> - 回归</div>
                  <div>• <code className="bg-slate-100 px-2 py-1 rounded">sklearn.gaussian_process.GaussianProcessClassifier()</code> - 分类</div>
                  <div>• <code className="bg-slate-100 px-2 py-1 rounded">sklearn.gaussian_process.kernels.RBF()</code> - 高斯核</div>
                  <div>• <code className="bg-slate-100 px-2 py-1 rounded">sklearn.gaussian_process.kernels.Matern()</code> - Matérn核</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-5 border border-yellow-300">
                <div className="font-bold text-yellow-900 mb-3">🚀 下一步</div>
                <div className="text-sm text-yellow-800 space-y-2">
                  <div>• 《机器学习》一册将介绍如何使用Scikit-learn的高斯过程工具完成实际回归和分类任务</div>
                  <div>• 学习如何用交叉验证选择最优核函数和超参数</div>
                  <div>• 探索高斯过程在贝叶斯优化中的应用</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
