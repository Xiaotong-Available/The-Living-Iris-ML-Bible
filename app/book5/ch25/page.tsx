'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// 动态导入交互组件
const PCAStepsPlay = dynamic(
  () => import('@/components/books/book5/viz/PCAStepsPlay'),
  { ssr: false }
);

const PCAVisualization2D = dynamic(
  () => import('@/components/books/book5/viz/PCAVisualization2D'),
  { ssr: false }
);

const VarianceExplainedPlay = dynamic(
  () => import('@/components/books/book5/viz/VarianceExplainedPlay'),
  { ssr: false }
);

const DataMatrixHeatmap = dynamic(
  () => import('@/components/books/book5/viz/DataMatrixHeatmap'),
  { ssr: false }
);

const FeatureDistributionPlay = dynamic(
  () => import('@/components/books/book5/viz/FeatureDistributionPlay'),
  { ssr: false }
);

const CovarianceEllipse3D = dynamic(
  () => import('@/components/books/book5/viz/CovarianceEllipse3D'),
  { ssr: false }
);

const ProjectionVisualization3D = dynamic(
  () => import('@/components/books/book5/viz/ProjectionVisualization3D'),
  { ssr: false }
);

const EllipseGeometryPlay = dynamic(
  () => import('@/components/books/book5/viz/EllipseGeometryPlay'),
  { ssr: false }
);

const CoordinateTransformPlay = dynamic(
  () => import('@/components/books/book5/viz/CoordinateTransformPlay'),
  { ssr: false }
);

const SVDTypesVisualization = dynamic(
  () => import('@/components/books/book5/viz/SVDTypesVisualization'),
  { ssr: false }
);

const SVDPCARelation = dynamic(
  () => import('@/components/books/book5/viz/SVDPCARelation'),
  { ssr: false }
);

export default function Chapter25() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            第25章 主成分分析
          </h1>
          <p className="text-xl text-purple-100">
            Principal Component Analysis
          </p>
          <p className="text-sm text-purple-200 mt-4">
            以概率统计、几何、矩阵分解、优化为视角
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* 引言 */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-12 border-l-4 border-purple-500">
          <p className="text-lg text-slate-700 italic mb-4">
            "掌握我们的命运的不是星象，而是我们自己。"
          </p>
          <p className="text-sm text-slate-600">
            — 威廉·莎士比亚 (William Shakespeare) | 英国剧作家 | 1564 ~ 1616
          </p>
        </div>

        {/* Python工具箱 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-6 text-white">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              🐍 Python工具箱
            </h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-mono text-purple-300 mb-1">numpy.cov()</div>
                <div className="text-slate-300 text-xs">计算协方差矩阵</div>
              </div>
              <div>
                <div className="font-mono text-purple-300 mb-1">numpy.linalg.eig()</div>
                <div className="text-slate-300 text-xs">特征值分解</div>
              </div>
              <div>
                <div className="font-mono text-purple-300 mb-1">numpy.linalg.svd()</div>
                <div className="text-slate-300 text-xs">奇异值分解</div>
              </div>
              <div>
                <div className="font-mono text-purple-300 mb-1">sklearn.decomposition.PCA()</div>
                <div className="text-slate-300 text-xs">主成分分析函数</div>
              </div>
              <div>
                <div className="font-mono text-purple-300 mb-1">seaborn.heatmap()</div>
                <div className="text-slate-300 text-xs">绘制热图</div>
              </div>
              <div>
                <div className="font-mono text-purple-300 mb-1">seaborn.pairplot()</div>
                <div className="text-slate-300 text-xs">绘制成对分析图</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 25.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              25.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">再聊主成分分析</h2>
              <p className="text-slate-500">Principal Component Analysis Revisited</p>
            </div>
          </div>

          {/* 核心概念 */}
          <div className="prose max-w-none mb-8">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              主成分分析 (Principal Component Analysis, PCA) 是重要的<strong className="text-purple-600">降维工具</strong>。PCA 可以显著减少数据的维数，同时保留数据中对方差贡献最大的成分。
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mb-6">
              <h3 className="text-lg font-bold text-blue-800 mb-2">💡 核心思想</h3>
              <p className="text-slate-700">
                通过<strong>线性变换</strong>将高维数据映射到低维空间中，使得映射后的数据能够尽可能地保留原始数据的信息，同时去除噪声和冗余信息，从而更好地描述数据的本质特征。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-2">🎯 应用场景</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• <strong>降维</strong>：减少数据维度</li>
                  <li>• <strong>可视化</strong>：多维数据投影到2D/3D</li>
                  <li>• <strong>特征提取</strong>：提取主要特征</li>
                  <li>• <strong>去噪</strong>：过滤冗余信息</li>
                </ul>
              </div>
              
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <h4 className="font-bold text-orange-800 mb-2">📚 相关主题</h4>
                <ul className="text-sm text-orange-700 space-y-1">
                  <li>• 协方差矩阵</li>
                  <li>• 特征值分解</li>
                  <li>• 奇异值分解 (SVD)</li>
                  <li>• 主成分回归 (PCR)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 无监督学习 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">无监督学习</h3>
            <p className="text-slate-700 mb-4">
              主成分分析是重要的<strong className="text-purple-600">无监督学习</strong> (unsupervised learning) 算法。无监督学习是一种机器学习方法，它处理<strong>没有标签或输出值</strong>的数据。
            </p>

            <div className="bg-purple-50 rounded-xl p-6 mb-4">
              <h4 className="font-bold text-purple-800 mb-3">无监督学习的主要类型：</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-3 border border-purple-200">
                  <div className="font-bold text-purple-700 mb-1">🔵 聚类 (Clustering)</div>
                  <p className="text-xs text-slate-600">
                    将相似的数据点分组到不同的簇中，将数据分割为具有内在结构的不同子集。
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-3 border border-purple-200">
                  <div className="font-bold text-purple-700 mb-1">📉 降维 (Dimensionality Reduction)</div>
                  <p className="text-xs text-slate-600">
                    从高维数据中提取出具有代表性的低维特征，减少计算复杂度、提高可视化效果。<strong>PCA就是常用的降维算法。</strong>
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-3 border border-purple-200">
                  <div className="font-bold text-purple-700 mb-1">⭐ 异常检测 (Outlier Detection)</div>
                  <p className="text-xs text-slate-600">
                    检测数据集中的异常数据点，这些数据点与其它数据点存在显著差异。马氏距离常用来发现离群值。
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-3 border border-purple-200">
                  <div className="font-bold text-purple-700 mb-1">🔗 关联规则挖掘 (Association Rules)</div>
                  <p className="text-xs text-slate-600">
                    在大规模数据集中寻找频繁出现的关联项集，发现数据中的相关性和关联性。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 交互式PCA流程演示 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">PCA一般步骤</h3>
            <p className="text-slate-700 mb-4">
              如下图所示，PCA 的一般步骤如下：
            </p>
            
            <PCAStepsPlay />
          </div>

          {/* 步骤详细说明 */}
          <div className="bg-slate-50 rounded-xl p-6 mb-8">
            <h4 className="font-bold text-slate-800 mb-4">📋 详细步骤说明</h4>
            
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
                <div>
                  <div className="font-bold text-slate-800">计算协方差矩阵</div>
                  <p className="text-sm text-slate-600">
                    计算原始数据 <strong>X</strong><sub>n×D</sub> 的协方差矩阵 <strong>Σ</strong><sub>D×D</sub>
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">2</div>
                <div>
                  <div className="font-bold text-slate-800">特征值分解</div>
                  <p className="text-sm text-slate-600">
                    对 <strong>Σ</strong> 特征值分解，获得特征值 λ<sub>i</sub> 与特征向量矩阵 <strong>V</strong><sub>D×D</sub>
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
                <div>
                  <div className="font-bold text-slate-800">特征值排序</div>
                  <p className="text-sm text-slate-600">
                    对特征值 λ<sub>i</sub> 从大到小排序，选择其中特征值最大的 <em>p</em> 个特征向量
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center font-bold">4</div>
                <div>
                  <div className="font-bold text-slate-800">降维投影</div>
                  <p className="text-sm text-slate-600">
                    将原始数据（中心化数据）投影到这 <em>p</em> 个正交向量构建的低维空间中，获得得分 <strong>Z</strong><sub>n×p</sub>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 数据预处理说明 */}
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg mb-8">
            <h4 className="font-bold text-yellow-800 mb-2">⚠️ 数据预处理</h4>
            <p className="text-sm text-slate-700 mb-2">
              在第一步之前，通常需要对数据进行预处理：
            </p>
            <ul className="text-sm text-slate-700 space-y-1 ml-4">
              <li>• <strong>标准化 (Standardization)</strong>：计算 Z 分数，防止不同特征上方差差异过大</li>
              <li>• <strong>中心化 (Centering)</strong>：去均值，将数据质心移到原点，E(<strong>X</strong><sub>c</sub>) = <strong>0</strong></li>
            </ul>
            <p className="text-xs text-slate-600 mt-2">
              💡 标准化数据的协方差矩阵实际上就是原数据的相关性系数矩阵。
            </p>
          </div>

          {/* 2D可视化 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">主成分方向可视化</h3>
            <p className="text-slate-700 mb-4">
              在二维空间中，我们可以直观地看到主成分的方向。<strong className="text-purple-600">第一主成分 (PC1)</strong> 指向数据方差最大的方向，<strong className="text-blue-600">第二主成分 (PC2)</strong> 与PC1正交，指向次大方差方向。
            </p>
            
            <PCAVisualization2D />
          </div>

          {/* 方差解释 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">方差贡献与主成分选择</h3>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-4">
              <h4 className="font-bold text-blue-800 mb-3">🔑 核心概念：迹与总方差</h4>
              <p className="text-sm text-slate-700 mb-3">
                协方差矩阵 <strong>Σ</strong> 的迹 trace(<strong>Σ</strong>) 等于特征值方阵 <strong>Λ</strong> 的迹 trace(<strong>Λ</strong>)：
              </p>
              <div className="bg-white rounded-lg p-3 font-mono text-sm text-slate-800 mb-3">
                trace(Σ) = σ₁² + σ₂² + ... + σ_D² = λ₁ + λ₂ + ... + λ_D = trace(Λ)
              </div>
              <p className="text-xs text-slate-600">
                从统计学角度来讲，λ<sub>j</sub> 是第 <em>j</em> 个主成分所贡献的方差。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-2">📊 个体方差贡献</h4>
                <p className="text-sm text-slate-700 mb-2">
                  第 <em>j</em> 个特征值对总方差的贡献百分比：
                </p>
                <div className="bg-white rounded p-2 font-mono text-xs text-center">
                  λ<sub>j</sub> / Σλ<sub>i</sub> × 100%
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h4 className="font-bold text-purple-800 mb-2">📈 累积方差解释</h4>
                <p className="text-sm text-slate-700 mb-2">
                  前 <em>p</em> 个主成分的总方差解释：
                </p>
                <div className="bg-white rounded p-2 font-mono text-xs text-center">
                  (Σλ<sub>1...p</sub>) / (Σλ<sub>1...D</sub>) × 100%
                </div>
              </div>
            </div>

            <VarianceExplainedPlay />

            <div className="bg-slate-50 rounded-lg p-4 mt-4">
              <h4 className="font-bold text-slate-800 mb-2">📖 术语解释</h4>
              <p className="text-sm text-slate-700">
                <strong>"Total Variance Explained"</strong> 指的是原始数据中所有变量的总方差被 PCA 模型中所选的主成分所解释的比例。这个值通常以百分比的形式给出，可以帮助我们了解每个主成分对数据的解释程度，以及所有主成分的总体效果。
              </p>
              <p className="text-xs text-slate-600 mt-2">
                💡 主成分分析中，我们常用<strong>陡坡图 (scree plot)</strong> 和<strong>累积方差曲线</strong>可视化这个百分比。
              </p>
            </div>
          </div>

          {/* 两种实现方式对比 */}
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-bold text-orange-800 mb-4">🔄 两种实现路径</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border-2 border-orange-300">
                <h4 className="font-bold text-orange-700 mb-2 flex items-center gap-2">
                  <span className="text-2xl">📐</span>
                  方法一：特征值分解
                </h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <div className="font-mono text-xs bg-orange-50 p-2 rounded">
                    1. Σ = X_c^T X_c / (n-1)
                  </div>
                  <div className="font-mono text-xs bg-orange-50 p-2 rounded">
                    2. Σ = VΛV^T
                  </div>
                  <div className="font-mono text-xs bg-orange-50 p-2 rounded">
                    3. Z = X_c V_p
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    ✓ 适用于协方差矩阵<br/>
                    ✓ 直接获得特征值和特征向量
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-yellow-300">
                <h4 className="font-bold text-yellow-700 mb-2 flex items-center gap-2">
                  <span className="text-2xl">🎯</span>
                  方法二：奇异值分解
                </h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <div className="font-mono text-xs bg-yellow-50 p-2 rounded">
                    1. X_c = UΣV^T (SVD)
                  </div>
                  <div className="font-mono text-xs bg-yellow-50 p-2 rounded">
                    2. V 即为主成分方向
                  </div>
                  <div className="font-mono text-xs bg-yellow-50 p-2 rounded">
                    3. Z = X_c V_p
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    ✓ 直接分解数据矩阵<br/>
                    ✓ 数值稳定性更好
                  </p>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-600 mt-4 text-center">
              💡 两种方法本质等价，都能得到相同的主成分方向和降维结果
            </p>
          </div>

          {/* 关键要点总结 */}
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6">
            <h3 className="text-xl font-bold text-purple-800 mb-4">🎯 本节要点</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-bold text-purple-700 mb-2">核心概念</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>✓ PCA是无监督学习的降维方法</li>
                  <li>✓ 通过线性变换保留最大方差</li>
                  <li>✓ 主成分互相正交</li>
                  <li>✓ 特征值代表方差贡献</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-purple-700 mb-2">实践要点</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>✓ 数据预处理（标准化/中心化）</li>
                  <li>✓ 选择合适的主成分数量</li>
                  <li>✓ 用陡坡图辅助决策</li>
                  <li>✓ 关注累积方差解释率</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 25.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              25.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">原始数据</h2>
              <p className="text-slate-500">Original Data Matrix</p>
            </div>
          </div>

          {/* 数据矩阵的两种理解 */}
          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-4">
              《矩阵力量》介绍过，样本数据矩阵 <strong>X</strong> 可以分别通过<strong>行和列</strong>来解释。
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <h4 className="font-bold text-blue-800 mb-2">📊 按列理解</h4>
                <p className="text-sm text-slate-700 mb-2">
                  矩阵 <strong>X</strong> 每一列代表一个<strong>特征向量</strong>：
                </p>
                <div className="bg-white rounded-lg p-3 font-mono text-sm text-center">
                  X = [x₁, x₂, x₃, x₄]
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  每个特征向量包含所有样本在该特征上的取值
                </p>
              </div>

              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
                <h4 className="font-bold text-purple-800 mb-2">📋 按行理解</h4>
                <p className="text-sm text-slate-700 mb-2">
                  矩阵 <strong>X</strong> 每一行代表一个<strong>样本</strong>：
                </p>
                <div className="bg-white rounded-lg p-3 font-mono text-sm text-center">
                  x⁽¹⁾ = [x₁,₁, x₁,₂, x₁,₃, x₁,₄]
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  每个样本是一个D维向量
                </p>
              </div>
            </div>
          </div>

          {/* 数据矩阵热图 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">数据矩阵可视化</h3>
            <p className="text-slate-700 mb-4">
              下图展示原始数据矩阵 <strong>X</strong> 的热图。红色色系代表正数，蓝色色系代表负数，黄色接近0。本例中假设 <strong>X</strong> 已经中心化，即 E(<strong>X</strong>) = <strong>0</strong>ᵀ，质心位于原点。
            </p>
            
            <DataMatrixHeatmap />
          </div>

          {/* 特征分布 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">特征分布特点</h3>
            <p className="text-slate-700 mb-4">
              下图所示为矩阵 <strong>X</strong> 每一列特征数据的分布情况。可以发现原始特征之间的标准差区别不大。但是经过主成分分解之后，可以明显发现每一列新特征数据标准差大小差异显著。
            </p>
            
            <FeatureDistributionPlay />
          </div>
        </section>

        {/* Section 25.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              25.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">特征值分解协方差矩阵</h2>
              <p className="text-slate-500">Eigenvalue Decomposition of Covariance Matrix</p>
            </div>
          </div>

          {/* 协方差矩阵计算 */}
          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-4">
              本书第13章介绍过，<strong>X</strong> 的协方差矩阵 <strong>Σ</strong> 可以通过下式计算得到：
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6">
              <h4 className="font-bold text-blue-800 mb-3">📐 协方差矩阵计算公式</h4>
              <div className="bg-white rounded-lg p-4 font-mono text-center mb-3">
                <div className="text-lg mb-2">Σ = (X_c<sup>T</sup> X_c) / (n - 1)</div>
                <div className="text-sm text-slate-600">其中 X_c = X - E(X)</div>
              </div>
              <p className="text-sm text-slate-700">
                其中，E(<strong>X</strong>) 也常被称作原始数据 <strong>X</strong> 的<strong>质心</strong>；<strong>X</strong> - E(<strong>X</strong>) 相当于数据中心化。当 <em>n</em> 足够大，分母可以用 <em>n</em> 替换。本例设定 E(<strong>X</strong>) = <strong>0</strong>ᵀ，即 <strong>X</strong> = <strong>X</strong>_c。
              </p>
            </div>
          </div>

          {/* 特征值分解 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">谱分解</h3>
            <p className="text-slate-700 mb-4">
              <strong>Σ</strong> 为实数对称矩阵，它的特征值分解（谱分解）可以写作：
            </p>

            <div className="bg-purple-50 rounded-xl p-6 mb-4">
              <div className="bg-white rounded-lg p-4 font-mono text-center text-xl mb-4">
                Σ = VΛV<sup>T</sup>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-3">
                  <h4 className="font-bold text-blue-700 mb-2">矩阵 V</h4>
                  <ul className="text-sm text-slate-700 space-y-1">
                    <li>• <strong>正交矩阵</strong></li>
                    <li>• V<sup>T</sup>V = I</li>
                    <li>• 列向量为特征向量</li>
                    <li>• 也称为<strong>载荷矩阵</strong></li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-lg p-3">
                  <h4 className="font-bold text-green-700 mb-2">矩阵 Λ</h4>
                  <ul className="text-sm text-slate-700 space-y-1">
                    <li>• <strong>对角矩阵</strong></li>
                    <li>• 主对角线为特征值</li>
                    <li>• λ₁ ≥ λ₂ ≥ ... ≥ λ_D</li>
                    <li>• 从大到小排列</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 主成分和载荷 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">主成分与载荷</h3>
            
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-6 mb-4">
              <h4 className="font-bold text-orange-800 mb-3">🔑 关键概念</h4>
              <p className="text-sm text-slate-700 mb-3">
                <strong>V</strong> 为特征向量构造的 D×D 方阵：
              </p>
              
              <div className="bg-white rounded-lg p-4 mb-3">
                <div className="font-mono text-center mb-2">
                  V = [v₁, v₂, ..., v_D] = [PC1, PC2, ..., PC_D]
                </div>
                <div className="text-xs text-center text-slate-600">
                  每一列是一个主成分（特征向量）
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded p-3">
                  <div className="text-sm font-bold text-blue-800 mb-1">第一主成分 PC1</div>
                  <p className="text-xs text-slate-600">
                    <strong>v₁</strong>，对应最大特征值λ₁，解释最多方差
                  </p>
                </div>
                <div className="bg-green-50 rounded p-3">
                  <div className="text-sm font-bold text-green-800 mb-1">第二主成分 PC2</div>
                  <p className="text-xs text-slate-600">
                    <strong>v₂</strong>，对应次大特征值λ₂，与PC1正交
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
              <p className="text-sm text-slate-700">
                💡 <strong>V</strong> 的列向量也叫<strong>载荷 (loadings)</strong>。从统计学角度来讲，λ<sub>j</sub> 是第 <em>j</em> 个主成分所贡献的方差。
              </p>
            </div>
          </div>

          {/* 迹与总方差 */}
          <div className="bg-slate-50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">迹与总方差</h3>
            <p className="text-slate-700 mb-3">
              协方差矩阵 <strong>Σ</strong> 的迹 trace(<strong>Σ</strong>) 等于特征值方阵 <strong>Λ</strong> 的迹：
            </p>
            <div className="bg-white rounded-lg p-4 font-mono text-center mb-3">
              trace(Σ) = σ₁² + σ₂² + ... + σ_D² = λ₁ + λ₂ + ... + λ_D = trace(Λ)
            </div>
            <p className="text-sm text-slate-600">
              这个等式说明，原始数据的总方差等于所有特征值之和。
            </p>
          </div>

          {/* 3D协方差椭球可视化 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">协方差矩阵的几何意义</h3>
            
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-4">
              <h4 className="font-bold text-indigo-800 mb-3">🎨 3D可视化：协方差椭球</h4>
              <p className="text-sm text-slate-700 mb-3">
                协方差矩阵可以用一个<strong>椭球</strong>来表示其几何意义。椭球的三个主轴方向对应特征向量，轴的长度对应特征值的平方根。
              </p>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-white rounded-lg p-3">
                  <div className="text-xs font-bold text-red-600 mb-1">第一主轴 (PC1)</div>
                  <p className="text-xs text-slate-600">
                    最长轴，沿着<strong>v₁</strong>方向，长度 ∝ √λ₁
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-xs font-bold text-blue-600 mb-1">第二主轴 (PC2)</div>
                  <p className="text-xs text-slate-600">
                    中等长度，沿着<strong>v₂</strong>方向，与v₁正交
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-xs font-bold text-green-600 mb-1">第三主轴 (PC3)</div>
                  <p className="text-xs text-slate-600">
                    最短轴，沿着<strong>v₃</strong>方向，与v₁、v₂正交
                  </p>
                </div>
              </div>
            </div>

            <CovarianceEllipse3D />
          </div>

          {/* 特征值分解的几何解释 */}
          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 mb-4">💡 几何直观理解</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-lg p-4 border-2 border-green-300">
                <h4 className="font-bold text-green-700 mb-2">协方差椭球</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• 描述数据的<strong>分布形状</strong></li>
                  <li>• 椭球内包含约<strong>95%的数据点</strong></li>
                  <li>• 椭球拉伸方向 = 数据变化最大方向</li>
                  <li>• 椭球压缩方向 = 数据变化最小方向</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-teal-300">
                <h4 className="font-bold text-teal-700 mb-2">主成分方向</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• PC1指向<strong>最大方差</strong>方向</li>
                  <li>• PC2与PC1垂直，指向次大方差方向</li>
                  <li>• PC3与PC1、PC2都垂直</li>
                  <li>• 三个主成分构成<strong>新的坐标系</strong></li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h4 className="font-bold text-slate-800 mb-2">🔍 观察不同数据模式</h4>
              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div>
                  <strong className="text-purple-600">相关数据</strong>
                  <p className="text-xs text-slate-600 mt-1">
                    椭球倾斜，特征向量不沿坐标轴。这表示原始特征间存在相关性。
                  </p>
                </div>
                <div>
                  <strong className="text-blue-600">对角数据</strong>
                  <p className="text-xs text-slate-600 mt-1">
                    椭球沿坐标轴，但轴长不等。特征间独立，但方差不同。
                  </p>
                </div>
                <div>
                  <strong className="text-green-600">球形数据</strong>
                  <p className="text-xs text-slate-600 mt-1">
                    椭球变为球体，各方向方差相等。数据呈各向同性分布。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 25.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              25.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">投影</h2>
              <p className="text-slate-500">Projection Perspective</p>
            </div>
          </div>

          {/* 投影公式 */}
          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-4">
              本节从<strong>投影角度</strong>介绍PCA。数据矩阵 <strong>X</strong> 投影到矩阵 <strong>V</strong> 正交系 (v₁, v₂, ..., v_D) 得到新特征数据矩阵 <strong>Z</strong>，即：
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
              <h4 className="font-bold text-blue-800 mb-3">📐 核心投影公式</h4>
              <div className="bg-white rounded-lg p-4 font-mono text-center text-2xl mb-3">
                Z = XV
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-bold text-purple-700">V</span>: 载荷 (loadings)
                  <div className="text-xs text-slate-600">D×D 特征向量矩阵</div>
                </div>
                <div>
                  <span className="font-bold text-blue-700">Z</span>: 得分 (scores)
                  <div className="text-xs text-slate-600">n×D 变换后数据</div>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-600 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
              💡 《矩阵力量》第10章特别介绍过这种数据投影，建议大家回顾。
            </p>
          </div>

          {/* 3D投影可视化 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">3D投影过程演示</h3>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-4">
              <h4 className="font-bold text-blue-800 mb-3">🎬 交互式投影演示</h4>
              <p className="text-sm text-slate-700 mb-3">
                下面的3D可视化展示了数据点如何投影到主成分方向。<strong>紫色点</strong>代表原始数据，<strong>彩色点</strong>代表投影结果，<strong>虚线</strong>显示投影方向。
              </p>
              <div className="grid md:grid-cols-4 gap-2 text-xs">
                <div className="bg-white rounded p-2">
                  <strong className="text-red-600">→ PC1</strong>
                  <p className="text-slate-600">投影到第一主成分，得到z₁</p>
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-blue-600">→ PC2</strong>
                  <p className="text-slate-600">投影到第二主成分，得到z₂</p>
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-purple-600">→ PC1-PC2平面</strong>
                  <p className="text-slate-600">降维到2D，3D→2D</p>
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-gray-600">原始数据</strong>
                  <p className="text-slate-600">查看所有主成分方向</p>
                </div>
              </div>
            </div>

            <ProjectionVisualization3D />
          </div>

          {/* 线性组合视角 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">线性组合视角</h3>
            
            <p className="text-slate-700 mb-4">
              以列向量 <strong>v₁</strong> 为例，它的每个元素相当于 [x₁, x₂, …, x_D] 线性组合的对应系数。将 <strong>X</strong> 向 <strong>v₁</strong> 投影：
            </p>

            <div className="bg-purple-50 rounded-xl p-6 mb-4">
              <div className="bg-white rounded-lg p-4 font-mono mb-3">
                <div className="text-center text-lg mb-2">z₁ = Xv₁</div>
                <div className="text-center text-sm text-slate-600">展开后：</div>
                <div className="text-center mt-2">
                  z₁ = v₁,₁·x₁ + v₂,₁·x₂ + ... + v_D,₁·x_D
                </div>
              </div>
              <p className="text-sm text-slate-700 text-center">
                简单来讲，<strong>z₁</strong> 相当于 [x₁, x₂, …, x_D] 的某种<strong>特殊线性组合</strong>。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-2">单个主成分投影</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="bg-white rounded p-2 font-mono text-center">
                    z₁ = Xv₁
                  </div>
                  <p>• 结果是 <strong>n×1</strong> 向量（一维数据）</p>
                  <p>• 每个样本投影到PC1上的坐标</p>
                  <p>• 保留最大方差方向的信息</p>
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h4 className="font-bold text-purple-800 mb-2">多主成分投影</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="bg-white rounded p-2 font-mono text-center">
                    [z₁, z₂] = X[v₁, v₂]
                  </div>
                  <p>• 结果是 <strong>n×2</strong> 矩阵（二维数据）</p>
                  <p>• 实现 D维 → 2维 降维</p>
                  <p>• 保留前两个主成分的信息</p>
                </div>
              </div>
            </div>
          </div>

          {/* Z的列向量特性 */}
          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-bold text-green-800 mb-4">💡 变换后数据的特性</h3>
            <p className="text-slate-700 mb-4">
              前文讨论过，矩阵 <strong>X</strong> 每一列特征数据方差区别不大；而经过PCA分解得到的矩阵 <strong>Z</strong> 四个新特征数据分布差异显著。
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-lg p-4 border-2 border-green-300">
                <h4 className="font-bold text-green-700 mb-2">z₁ (第一列)</h4>
                <p className="text-sm text-slate-700">
                  数据分布<strong>最为分散</strong>，第一主成分解释了数据中<strong>最多方差</strong>
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border-2 border-teal-300">
                <h4 className="font-bold text-teal-700 mb-2">z₂ → z_D</h4>
                <p className="text-sm text-slate-700">
                  从第一列到第D列，数据分散情况<strong>逐渐降低</strong>，方差依次减小
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h4 className="font-bold text-slate-800 mb-2">🔢 Z的协方差矩阵</h4>
              <p className="text-sm text-slate-700 mb-3">
                前文假设 <strong>X</strong> 已经中心化，因此 z₁ 的期望值为 0。对 z₁ 求方差：
              </p>
              <div className="bg-slate-50 rounded-lg p-3 font-mono text-sm mb-2">
                <div className="text-center">var(z₁) = v₁ᵀ Σ v₁ = λ₁</div>
              </div>
              <p className="text-xs text-slate-600 mb-2">
                类似地，var(z₂) = λ₂, ..., var(z_D) = λ_D
              </p>
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-sm text-slate-700 mb-2">
                  <strong>Z</strong> 的协方差矩阵：
                </p>
                <div className="bg-white rounded p-2 font-mono text-center text-sm">
                  var(Z) = VᵀΣV = VᵀVΛVᵀV = Λ
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  💡 变换后的数据协方差矩阵是<strong>对角矩阵</strong>，特征间<strong>不相关</strong>！
                </p>
              </div>
            </div>
          </div>

          {/* 原始数据vs变换数据对比 */}
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">🔄 关键区别</h3>
            <p className="text-slate-700 mb-4">
              值得强调的一点是，把原始数据 <strong>X</strong> 或中心化数据 <strong>X_c</strong> 投影到 <strong>V</strong> 中结果不一样。从统计角度来看，差异主要体现在<strong>质心位置</strong>，而投影得到的数据<strong>协方差矩阵相同</strong>。
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                <h4 className="font-bold text-blue-700 mb-2">使用原始数据X</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• 质心位置：E(Z) = E(XV) = E(X)V ≠ 0</li>
                  <li>• 协方差矩阵：var(Z) = Λ</li>
                  <li>• 适用于需要保留均值的情况</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                <h4 className="font-bold text-green-700 mb-2">使用中心化数据X_c</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• 质心位置：E(Z) = E(X_c)V = 0</li>
                  <li>• 协方差矩阵：var(Z) = Λ</li>
                  <li>• <strong>标准做法</strong>，更便于分析</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 25.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              25.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">几何视角看PCA</h2>
              <p className="text-slate-500">Geometric Perspective of PCA</p>
            </div>
          </div>

          {/* 椭圆与主成分 */}
          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-4">
              从几何角度来看，PCA与协方差椭圆有着密切的关系。椭圆的形状和方向直观地反映了数据的分布特征。
            </p>
          </div>

          {/* 椭圆几何可视化 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">协方差椭圆与主成分的关系</h3>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-4">
              <h4 className="font-bold text-purple-800 mb-3">⭕ 椭圆的几何意义</h4>
              <p className="text-sm text-slate-700 mb-3">
                如下图所示，椭圆中心对应<strong>质心 μ</strong>，椭圆与±σ标准差构成的矩形相切，四个切点分别为A、B、C和D。
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-white rounded-lg p-3">
                  <div className="text-sm font-bold text-red-600 mb-1">EF（长轴）</div>
                  <p className="text-xs text-slate-600">
                    相当于PCA的<strong>第一主成分</strong>，指向方差最大方向
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-sm font-bold text-blue-600 mb-1">GH（短轴）</div>
                  <p className="text-xs text-slate-600">
                    相当于PCA的<strong>第二主成分</strong>，与长轴正交
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-sm font-bold text-green-600 mb-1">对角线AC</div>
                  <p className="text-xs text-slate-600">
                    在给定x₂条件下，x₁的<strong>条件概率期望值</strong>
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-sm font-bold text-green-600 mb-1">对角线BD</div>
                  <p className="text-xs text-slate-600">
                    在给定x₁条件下，x₂的<strong>条件概率期望值</strong>
                  </p>
                </div>
              </div>
            </div>

            <EllipseGeometryPlay />
          </div>

          {/* 特征值分解的几何流程 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">几何视角下的PCA流程</h3>
            
            <p className="text-slate-700 mb-4">
              假设原始数据已经标准化，计算得到协方差矩阵 <strong>Σ</strong>，找到 <strong>Σ</strong> 对应椭圆的半长轴所在方向 <strong>v₁</strong>。<strong>v₁</strong> 对应的便是第一主成分PC1。原始数据朝 <strong>v₁</strong> 投影得到的数据对应<strong>最大方差</strong>。
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-4">
              <h4 className="font-bold text-blue-800 mb-3">🔄 几何变换流程</h4>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-white rounded-lg p-3 border-2 border-blue-300">
                  <div className="text-center mb-2">
                    <div className="text-3xl mb-2">📊</div>
                    <div className="font-bold text-blue-700">1. 原始数据</div>
                  </div>
                  <p className="text-xs text-slate-600 text-center">
                    收集样本，形成数据矩阵X
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3 border-2 border-purple-300">
                  <div className="text-center mb-2">
                    <div className="text-3xl mb-2">📈</div>
                    <div className="font-bold text-purple-700">2. 计算协方差</div>
                  </div>
                  <p className="text-xs text-slate-600 text-center">
                    Σ = X<sup>T</sup>X/(n-1)，得到协方差矩阵
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3 border-2 border-green-300">
                  <div className="text-center mb-2">
                    <div className="text-3xl mb-2">🔬</div>
                    <div className="font-bold text-green-700">3. 特征分解</div>
                  </div>
                  <p className="text-xs text-slate-600 text-center">
                    Σ = VΛV<sup>T</sup>，找到特征向量[v₁, v₂]
                  </p>
                </div>
              </div>
              <div className="mt-3 grid md:grid-cols-2 gap-3">
                <div className="bg-white rounded-lg p-3 border-2 border-orange-300">
                  <div className="text-center mb-2">
                    <div className="text-3xl mb-2">🔄</div>
                    <div className="font-bold text-orange-700">4. 旋转坐标系</div>
                  </div>
                  <p className="text-xs text-slate-600 text-center">
                    将坐标系旋转到主成分方向
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3 border-2 border-red-300">
                  <div className="text-center mb-2">
                    <div className="text-3xl mb-2">🎯</div>
                    <div className="font-bold text-red-700">5. 投影降维</div>
                  </div>
                  <p className="text-xs text-slate-600 text-center">
                    Z = XV，投影到主成分空间
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
              <p className="text-sm text-slate-700">
                💡 整个过程实际上用到了《矩阵力量》中介绍的<strong>平移、缩放、正交化、投影、旋转</strong>等数学工具。
              </p>
            </div>
          </div>

          {/* 线性变换视角 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">两个角度看数据</h3>
            
            <p className="text-slate-700 mb-4">
              从线性变换角度来看，主成分分析无非就是<strong>在不同的坐标系中看同一组数据</strong>。数据朝不同方向投影会得到不同的投影结果，对应不同的分布：
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-2">📐 沿长轴方向投影</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• 得到的数据<strong>标准差最大</strong></li>
                  <li>• 保留<strong>最多信息</strong></li>
                  <li>• 对应第一主成分PC1</li>
                  <li>• 数据分布最分散</li>
                </ul>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-2">📐 沿短轴方向投影</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• 得到的数据<strong>标准差最小</strong></li>
                  <li>• 信息冗余，可以舍弃</li>
                  <li>• 对应第二主成分PC2</li>
                  <li>• 数据分布最集中</li>
                </ul>
              </div>
            </div>

            <CoordinateTransformPlay />
          </div>

          {/* 实例说明 */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-purple-800 mb-4">📖 实例解析</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-slate-800 mb-2">原始二维数据 X</h4>
                <p className="text-sm text-slate-700 mb-2">
                  数据的质心位于 [1, 2]<sup>T</sup>。两个特征上分布分散情况相似，也就是<strong>方差大小几乎相同</strong>。
                </p>
                <div className="bg-blue-50 rounded p-2 text-xs text-slate-600">
                  💡 在原始坐标系中，难以判断数据的主要变化方向
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-slate-800 mb-2">使用sklearn.decomposition.PCA()</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="flex items-start gap-2">
                    <span className="font-mono bg-slate-100 px-2 py-1 rounded text-xs">pca.components_</span>
                    <span>获得主成分向量 [v₁, v₂]</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono bg-slate-100 px-2 py-1 rounded text-xs">pca.transform(X)</span>
                    <span>获得投影后的数据Y = XV</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-slate-800 mb-2">变换后的结果</h4>
                <p className="text-sm text-slate-700">
                  在新坐标系[v₁, v₂]中，数据Y的两列分布差异显著：
                </p>
                <ul className="text-sm text-slate-700 space-y-1 mt-2">
                  <li>• 第一列（沿v₁）：分布<strong>分散</strong>，标准差大</li>
                  <li>• 第二列（沿v₂）：分布<strong>集中</strong>，标准差小</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 25.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              25.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">奇异值分解</h2>
              <p className="text-slate-500">Singular Value Decomposition (SVD)</p>
            </div>
          </div>

          {/* 四种SVD类型 */}
          <div className="prose max-w-none mb-8">
            <p className="text-slate-700 leading-relaxed mb-4">
              奇异值分解（SVD）也可以用来做主成分分析。《矩阵力量》系统讲解过奇异值分解的四种类型：
            </p>

            <div className="grid md:grid-cols-2 gap-3 mb-6">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded-r-lg">
                <h4 className="font-bold text-blue-800">📘 完全型 (Full)</h4>
                <p className="text-sm text-slate-600">U为方阵，S矩阵并非方阵</p>
              </div>
              <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded-r-lg">
                <h4 className="font-bold text-green-800">📗 经济型 (Economy-size)</h4>
                <p className="text-sm text-slate-600">去掉完全型中的零矩阵</p>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded-r-lg">
                <h4 className="font-bold text-purple-800">📕 紧凑型 (Compact)</h4>
                <p className="text-sm text-slate-600">适用于非满秩矩阵</p>
              </div>
              <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-r-lg">
                <h4 className="font-bold text-red-800">📙 截断型 (Truncated)</h4>
                <p className="text-sm text-slate-600">仅保留前p个主成分</p>
              </div>
            </div>
          </div>

          {/* SVD类型可视化 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">四种SVD类型对比</h3>
            
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-4">
              <h4 className="font-bold text-indigo-800 mb-3">🔬 交互式SVD类型演示</h4>
              <p className="text-sm text-slate-700 mb-3">
                下面的可视化展示了四种SVD分解的矩阵形状差异。调整参数观察不同类型的特点。
              </p>
              <div className="grid md:grid-cols-4 gap-2 text-xs">
                <div className="bg-white rounded p-2">
                  <strong className="text-blue-600">完全型</strong>
                  <p className="text-slate-600">U为n×n方阵</p>
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-green-600">经济型</strong>
                  <p className="text-slate-600">最常用，numpy默认</p>
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-purple-600">紧凑型</strong>
                  <p className="text-slate-600">rank(X)=r{'<'}D</p>
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-red-600">截断型</strong>
                  <p className="text-slate-600">PCA降维核心</p>
                </div>
              </div>
            </div>

            <SVDTypesVisualization />
          </div>

          {/* 矩阵秩的说明 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">矩阵的秩与机器学习</h3>
            
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
              <h4 className="font-bold text-yellow-800 mb-3">📚 矩阵秩的概念</h4>
              <div className="space-y-3 text-sm text-slate-700">
                <p>
                  在线性代数中，矩阵的秩指的是其列向量或行向量的<strong>线性无关的数量</strong>。
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-white rounded-lg p-3">
                    <div className="font-bold text-blue-700 mb-1">满秩矩阵</div>
                    <p className="text-xs">秩等于行数或列数的较小值</p>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="font-bold text-purple-700 mb-1">非满秩矩阵</div>
                    <p className="text-xs">秩小于行数或列数的较小值</p>
                  </div>
                </div>
                <p className="bg-white rounded-lg p-3">
                  💡 在机器学习中，<strong>非满秩矩阵</strong>通常表示存在<strong>冗余</strong>或<strong>线性相关</strong>的特征或样本。这些冗余可能会导致算法的过拟合，降低模型的准确性和稳定性。因此需要进行降维或正则化处理。
                </p>
              </div>
            </div>
          </div>

          {/* SVD用于PCA */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">SVD完成主成分分析</h3>
            
            <p className="text-slate-700 mb-4">
              截断型SVD是PCA的核心。注意使用<strong>约等号"≈"</strong>，因为截断型SVD仅还原X矩阵部分数据，并非还原全部信息。
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-4">
              <h4 className="font-bold text-blue-800 mb-3">🔄 SVD-PCA流程</h4>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2">步骤1：中心化数据</div>
                  <p className="text-sm text-slate-700">对数据矩阵X进行中心化（去均值）处理</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">步骤2：SVD分解</div>
                  <p className="text-sm text-slate-700 mb-2">对中心化的X进行完全型或经济型SVD分解：</p>
                  <div className="bg-slate-50 rounded p-2 font-mono text-center">
                    X = USVᵀ
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">步骤3：计算协方差矩阵</div>
                  <div className="space-y-2 text-sm">
                    <div className="bg-slate-50 rounded p-2 font-mono text-center">
                      Σ = XᵀX / (n-1)
                    </div>
                    <p className="text-slate-700">由于 V 和 U 都是正交矩阵（UᵀU = I, VᵀV = I），代入SVD分解式可得：</p>
                    <div className="bg-blue-50 rounded p-2 font-mono text-center text-sm">
                      Σ = V(S²/(n-1))Vᵀ
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <SVDPCARelation />
          </div>

          {/* Python实现 */}
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">💻 Python实现</h3>
            
            <p className="text-sm text-slate-700 mb-3">
              Python中常用的奇异值分解函数为 <code className="bg-white px-2 py-1 rounded text-blue-600">numpy.linalg.svd()</code>
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-2">使用NumPy SVD</h4>
                <pre className="bg-slate-800 text-slate-100 p-3 rounded text-xs overflow-x-auto">
{`# 中心化数据
X_centered = X - X.mean(axis=0)

# SVD分解
U, S, Vt = np.linalg.svd(X_centered, 
                         full_matrices=False)

# V是主成分方向
V = Vt.T

# 计算特征值
eigenvalues = (S**2) / (n - 1)

# 投影到主成分空间
Z = X_centered @ V`}
                </pre>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-green-800 mb-2">使用sklearn PCA</h4>
                <pre className="bg-slate-800 text-slate-100 p-3 rounded text-xs overflow-x-auto">
{`from sklearn.decomposition import PCA

# 创建PCA对象
pca = PCA(n_components=2)

# 拟合并转换
Z = pca.fit_transform(X)

# 获取主成分方向
V = pca.components_.T

# 获取特征值
eigenvalues = pca.explained_variance_

# sklearn内部使用SVD！`}
                </pre>
              </div>
            </div>

            <div className="mt-4 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
              <p className="text-sm text-slate-700">
                💡 <strong>关键洞察</strong>：sklearn的PCA内部实现使用的是<strong>SVD分解</strong>，而不是协方差矩阵的特征值分解。这是因为SVD在<strong>数值稳定性</strong>和<strong>计算效率</strong>上都更优秀。
              </p>
            </div>
          </div>
        </section>

        {/* 导航 */}
        <div className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link
            href="/book5/ch24"
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <span>←</span>
            <span>第24章 线性回归</span>
          </Link>
          
          <Link
            href="/book5"
            className="px-6 py-3 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition-colors"
          >
            返回目录
          </Link>
        </div>
      </main>
    </div>
  );
}
