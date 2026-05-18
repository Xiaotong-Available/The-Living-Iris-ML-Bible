'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const MissingVisualizer = dynamic(() => import('@/components/book6/MissingVisualizer'), { ssr: false });
const ImputerPlay = dynamic(() => import('@/components/book6/ImputerPlay'), { ssr: false });
const KNNImputerVisualizer = dynamic(() => import('@/components/book6/KNNImputerVisualizer'), { ssr: false });
const PairwiseDeletionVisualizer = dynamic(() => import('@/components/book6/PairwiseDeletionVisualizer'), { ssr: false });
const IterativeImputerVisualizer = dynamic(() => import('@/components/book6/IterativeImputerVisualizer'), { ssr: false });

export default function Chapter02() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-teal-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              Chapter 02
            </span>
            <span className="bg-teal-500/50 px-3 py-1 rounded-full text-sm">
              Missing Data
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">缺失值处理</h1>
          <p className="text-xl text-teal-100 max-w-2xl">
            通过交互式可视化深度理解缺失值的模式、类型和插补策略
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">🔍 模式识别</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">🧪 插补实验</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">🎯 KNN算法</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">📊 实时对比</span>
          </div>
        </div>
      </header>

      {/* Quote */}
      <div className="max-w-4xl mx-auto px-6 -mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-teal-500">
          <p className="text-lg text-slate-600 italic">
            "数据质量是机器学习成功的基石，而缺失值处理是数据清洗的第一道关卡。"
          </p>
          <p className="text-slate-400 mt-2 text-sm">— 数据科学实践准则</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Section 2.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              2.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">缺失值是怎么产生的？</h2>
              <p className="text-slate-500">理解数据缺失的原因和类型</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-600 leading-relaxed">
              在真实世界的数据集中，缺失值几乎无法避免。由于各种原因（人为失误、设备故障、隐私保护等），数据中常常会出现空白、NaN或其他占位符。处理缺失值是数据预处理的重要环节。
            </p>
          </div>

          {/* 三大类缺失值 */}
          <div className="grid md:grid-cols-3 gap-4 my-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-2xl p-6 border border-blue-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🎲</span>
                <h3 className="font-bold text-blue-800">MCAR</h3>
              </div>
              <p className="text-blue-700 text-sm font-semibold mb-2">完全随机缺失</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Missing Completely at Random - 缺失与任何变量无关，纯粹随机现象
              </p>
              <div className="mt-3 bg-blue-100 rounded-lg p-2 text-xs text-blue-700">
                <strong>例如：</strong>调查问卷部分页面打印错误导致无法填写
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl p-6 border border-green-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">📊</span>
                <h3 className="font-bold text-green-800">MAR</h3>
              </div>
              <p className="text-green-700 text-sm font-semibold mb-2">随机缺失</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Missing at Random - 缺失与其他特征相关，但与自身值无关
              </p>
              <div className="mt-3 bg-green-100 rounded-lg p-2 text-xs text-green-700">
                <strong>例如：</strong>收入数据的缺失与性别、年龄相关，但与收入高低无关
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-2xl p-6 border border-orange-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">⚠️</span>
                <h3 className="font-bold text-orange-800">MNAR</h3>
              </div>
              <p className="text-orange-700 text-sm font-semibold mb-2">非随机缺失</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Missing Not at Random - 缺失与数据本身值存在关系
              </p>
              <div className="mt-3 bg-orange-100 rounded-lg p-2 text-xs text-orange-700">
                <strong>例如：</strong>高收入群体不愿透露收入，导致高收入数据缺失
              </div>
            </div>
          </div>

          {/* NaN说明 */}
          <div className="bg-slate-50 rounded-2xl p-6 mt-8">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-teal-500 text-white rounded-lg flex items-center justify-center text-sm">💻</span>
              NaN：缺失值的通用表示
            </h3>
            <p className="text-slate-600 mb-4">
              <strong>NaN</strong>（Not a Number）是最常用的缺失值标记。在NumPy和Pandas中，可以用<code className="bg-slate-200 px-2 py-1 rounded text-sm">np.nan</code>生成缺失值。
            </p>
            <div className="bg-white rounded-xl p-4 border border-slate-200">
              <div className="font-mono text-sm space-y-2">
                <div className="text-slate-500"># 创建含缺失值的列</div>
                <div className="text-blue-600">df['holder'] = np.nan</div>
                <div className="text-slate-500 mt-3"># 读取CSV时指定缺失值标记</div>
                <div className="text-blue-600">pd.read_csv('data.csv', na_values='?')</div>
              </div>
            </div>
          </div>

          {/* NumPy函数对比 */}
          <div className="bg-amber-50 rounded-2xl p-6 mt-6 border border-amber-200">
            <h3 className="font-bold text-amber-800 mb-4">⚡ NumPy函数处理NaN的差异</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-amber-100">
                    <th className="p-3 text-left">统计量</th>
                    <th className="p-3 text-left text-red-700">遇到NaN会报错 ❌</th>
                    <th className="p-3 text-left text-green-700">自动忽略NaN ✓</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr className="border-b border-amber-200">
                    <td className="p-3 font-semibold">均值</td>
                    <td className="p-3 font-mono text-red-600">numpy.mean()</td>
                    <td className="p-3 font-mono text-green-600">numpy.nanmean()</td>
                  </tr>
                  <tr className="border-b border-amber-200">
                    <td className="p-3 font-semibold">中位数</td>
                    <td className="p-3 font-mono text-red-600">numpy.median()</td>
                    <td className="p-3 font-mono text-green-600">numpy.nanmedian()</td>
                  </tr>
                  <tr className="border-b border-amber-200">
                    <td className="p-3 font-semibold">标准差</td>
                    <td className="p-3 font-mono text-red-600">numpy.std()</td>
                    <td className="p-3 font-mono text-green-600">numpy.nanstd()</td>
                  </tr>
                  <tr className="border-b border-amber-200">
                    <td className="p-3 font-semibold">方差</td>
                    <td className="p-3 font-mono text-red-600">numpy.var()</td>
                    <td className="p-3 font-mono text-green-600">numpy.nanvar()</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-3 text-xs text-amber-700">
              💡 <strong>技巧：</strong>使用<code>nan</code>前缀的函数可以安全地处理含缺失值的数据
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 2.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              2.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">缺失值模式可视化</h2>
              <p className="text-slate-500">交互式探索数据缺失的分布规律</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在处理缺失值之前，首先要<strong>可视化缺失模式</strong>。通过热图可以直观看出：哪些行/列缺失严重？缺失是否有规律？这对选择合适的处理策略至关重要。
            </p>
          </div>

          <MissingVisualizer />

          <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-teal-500 text-xl">💡</span>
            <p className="text-teal-800 text-sm">
              <strong>关键洞察：</strong>如果某列缺失率超过50%，考虑直接删除该列；如果缺失呈现明显的聚集模式，可能是MNAR类型，需要更谨慎的处理。
            </p>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 2.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              2.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">简单插补策略</h2>
              <p className="text-slate-500">均值、中位数、常数填补的实战对比</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              最简单的插补方法包括：用<strong>列均值</strong>、<strong>列中位数</strong>或<strong>固定常数</strong>填充缺失值。不同策略适用于不同场景：
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <div className="text-2xl mb-2">📊</div>
              <h4 className="font-bold text-blue-800 mb-2">均值填补</h4>
              <p className="text-xs text-slate-600 mb-2">用列的平均值填充</p>
              <div className="text-xs text-blue-700 space-y-1">
                <div>✓ 保持总体均值不变</div>
                <div>✗ 减小方差</div>
                <div>✗ 对异常值敏感</div>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <div className="text-2xl mb-2">📈</div>
              <h4 className="font-bold text-green-800 mb-2">中位数填补</h4>
              <p className="text-xs text-slate-600 mb-2">用列的中位数填充</p>
              <div className="text-xs text-green-700 space-y-1">
                <div>✓ 对异常值稳健</div>
                <div>✓ 适合偏态分布</div>
                <div>✗ 仍减小方差</div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
              <div className="text-2xl mb-2">🔢</div>
              <h4 className="font-bold text-purple-800 mb-2">常数填补</h4>
              <p className="text-xs text-slate-600 mb-2">用固定值填充（如0）</p>
              <div className="text-xs text-purple-700 space-y-1">
                <div>✓ 简单直接</div>
                <div>✓ 适合分类特征</div>
                <div>✗ 可能引入偏差</div>
              </div>
            </div>
          </div>

          <ImputerPlay />

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-blue-500 text-xl">🎓</span>
            <div className="text-blue-800 text-sm">
              <strong>学习要点：</strong>
              <ul className="mt-2 space-y-1 text-xs">
                <li>• 观察黄色高亮的插补值，它们是如何计算出来的</li>
                <li>• 对比均值和中位数策略，思考为什么中位数更稳健</li>
                <li>• 尝试"删除行"策略，注意样本数量的变化</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 2.3.1 - 成对删除 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              2.3.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">成对删除：智能的删除策略</h2>
              <p className="text-slate-500">针对特定任务保留最大数据量</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>成对删除（Pairwise Deletion）</strong>是一种更灵活的删除策略。与完全删除不同，成对删除在计算两个特征的关系时，只删除这两个特征中包含缺失值的样本，而保留其他特征的完整数据。这大大提高了数据利用率。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="bg-red-50 rounded-xl p-5 border border-red-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">❌</span>
                <h4 className="font-bold text-red-800">完全删除（Listwise）</h4>
              </div>
              <p className="text-sm text-slate-600 mb-3">
                删除任何包含缺失值的行，只保留完全没有缺失的样本
              </p>
              <div className="bg-white rounded-lg p-3 text-xs">
                <div className="text-red-700 space-y-1">
                  <div>✗ 数据浪费严重</div>
                  <div>✗ 可能丢失大量信息</div>
                  <div>✓ 结果一致性高</div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-5 border border-green-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">✓</span>
                <h4 className="font-bold text-green-800">成对删除（Pairwise）</h4>
              </div>
              <p className="text-sm text-slate-600 mb-3">
                针对每对特征的计算，只删除这对特征中的缺失值
              </p>
              <div className="bg-white rounded-lg p-3 text-xs">
                <div className="text-green-700 space-y-1">
                  <div>✓ 最大化数据利用</div>
                  <div>✓ 保留更多信息</div>
                  <div>✗ 不同计算样本数不同</div>
                </div>
              </div>
            </div>
          </div>

          <PairwiseDeletionVisualizer />

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-6 flex gap-3">
            <span className="text-amber-500 text-xl">⚠️</span>
            <div className="text-amber-800 text-sm">
              <strong>使用场景：</strong>
              <div className="mt-2 text-xs space-y-1">
                <div>• <strong>适合：</strong>计算相关性矩阵、协方差矩阵等成对统计量</div>
                <div>• <strong>不适合：</strong>需要一致样本集的机器学习算法（如需要固定样本数）</div>
                <div>• <strong>注意：</strong>可能导致协方差矩阵不是正定的</div>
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

        {/* Section 2.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              2.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">KNN插补：更智能的方法</h2>
              <p className="text-slate-500">利用相似样本的信息进行插补</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              K近邻（KNN）插补是一种更智能的方法：它不使用全局统计量，而是<strong>找到K个最相似的样本</strong>，用这些邻居的均值来填补缺失值。这样可以更好地保留局部数据结构。
            </p>
          </div>

          <div className="bg-purple-50 rounded-2xl p-6 mb-8 border border-purple-200">
            <h3 className="font-bold text-purple-800 mb-4">🎯 KNN插补算法步骤</h3>
            <div className="space-y-3">
              {[
                { step: '1', title: '计算距离', desc: '对于含缺失值的样本，计算它与所有其他样本的距离（只用完整特征）' },
                { step: '2', title: '找出近邻', desc: '选择距离最小的K个样本作为近邻' },
                { step: '3', title: '均值插补', desc: '用这K个近邻在缺失特征上的均值来填补缺失值' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-3 bg-white rounded-lg p-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-purple-500 text-white rounded-lg font-bold flex-shrink-0">
                    {step}
                  </div>
                  <div>
                    <div className="font-semibold text-purple-800 text-sm">{title}</div>
                    <div className="text-xs text-slate-600 mt-1">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <KNNImputerVisualizer />

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mt-6 border border-purple-200">
            <h3 className="font-bold text-purple-800 mb-3">💡 KNN插补 vs 简单插补</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-green-700 mb-2">✓ KNN的优势</div>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• 考虑样本间的相似性，插补更合理</li>
                  <li>• 能保留局部数据结构</li>
                  <li>• 对MNAR类型缺失效果更好</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-orange-700 mb-2">⚠️ 注意事项</div>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• 计算复杂度较高（需算距离）</li>
                  <li>• K值需要调优</li>
                  <li>• 对特征尺度敏感，需标准化</li>
                </ul>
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

        {/* Section 2.5 - 多变量插补 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
              2.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多变量插补：利用特征间关系</h2>
              <p className="text-slate-500">迭代式插补，逐步优化插补值</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>多变量插补（Multivariate Imputation）</strong>是最先进的插补方法之一。它不仅考虑单个特征的统计量，而是<strong>利用其他特征来预测缺失值</strong>。通过迭代过程，每个缺失特征都被建模为其他特征的函数，逐步优化插补值直到收敛。
            </p>
          </div>

          {/* 对比表格 */}
          <div className="bg-white rounded-2xl p-6 mb-8 border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4">📊 三种插补方法对比</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3 text-left font-semibold">方法</th>
                    <th className="p-3 text-left font-semibold">原理</th>
                    <th className="p-3 text-left font-semibold">优势</th>
                    <th className="p-3 text-left font-semibold">劣势</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200">
                    <td className="p-3 font-semibold text-blue-700">单变量插补</td>
                    <td className="p-3 text-xs">用单列统计量（均值/中位数）填充</td>
                    <td className="p-3 text-xs text-green-600">简单快速</td>
                    <td className="p-3 text-xs text-red-600">忽略特征关系</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="p-3 font-semibold text-purple-700">KNN插补</td>
                    <td className="p-3 text-xs">用K个相似样本的均值填充</td>
                    <td className="p-3 text-xs text-green-600">考虑局部相似性</td>
                    <td className="p-3 text-xs text-red-600">计算开销大</td>
                  </tr>
                  <tr className="bg-pink-50">
                    <td className="p-3 font-semibold text-pink-700">多变量插补</td>
                    <td className="p-3 text-xs">用回归模型预测缺失值</td>
                    <td className="p-3 text-xs text-green-600">保留特征关系</td>
                    <td className="p-3 text-xs text-red-600">复杂度最高</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <IterativeImputerVisualizer />

          {/* sklearn实现说明 */}
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-5 mt-6 border border-slate-300">
            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
              <span>💻</span>
              sklearn实现：IterativeImputer
            </h4>
            <div className="bg-white rounded-lg p-4 mb-3">
              <pre className="text-xs font-mono text-slate-700 overflow-x-auto">
{`from sklearn.experimental import enable_iterative_imputer
from sklearn.impute import IterativeImputer
from sklearn.ensemble import RandomForestRegressor

# 创建迭代插补器，使用随机森林作为估算器
imputer = IterativeImputer(
    estimator=RandomForestRegressor(random_state=0),
    max_iter=10,  # 最大迭代次数
    random_state=0
)

# 对数据进行插补
X_imputed = imputer.fit_transform(X_with_nan)`}
              </pre>
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• <strong>estimator</strong>：可选BayesianRidge（默认）、RandomForest、KNN等</div>
              <div>• <strong>max_iter</strong>：最大迭代次数，默认10</div>
              <div>• <strong>initial_strategy</strong>：初始插补策略，默认'mean'</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-xl p-4 mt-6 border-l-4 border-pink-500">
            <div className="font-bold text-pink-800 mb-2">🎯 何时使用多变量插补？</div>
            <div className="grid md:grid-cols-2 gap-3 text-xs text-pink-800">
              <div className="bg-white rounded-lg p-3">
                <div className="font-semibold text-green-700 mb-2">✓ 推荐使用</div>
                <ul className="space-y-1 text-slate-600">
                  <li>• 特征间高度相关</li>
                  <li>• 缺失率中等（10%-30%）</li>
                  <li>• 有足够计算资源</li>
                  <li>• 数据量较大（{'>'} 1000样本）</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-semibold text-orange-700 mb-2">⚠️ 谨慎使用</div>
                <ul className="space-y-1 text-slate-600">
                  <li>• 特征相互独立</li>
                  <li>• 缺失率极高（{'>'} 50%）</li>
                  <li>• 数据量很小（{'<'} 100样本）</li>
                  <li>• 需要快速处理</li>
                </ul>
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

        {/* 章节总结 */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-8 border-2 border-teal-300">
            <h2 className="text-2xl font-bold text-teal-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🎯</span>
              本章核心要点
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-teal-700 mb-3 flex items-center gap-2">
                  <span>📚</span>
                  理论知识
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-teal-500">•</span>
                    <span>缺失值三大类型：MCAR、MAR、MNAR</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-teal-500">•</span>
                    <span>NaN是通用缺失值标记</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-teal-500">•</span>
                    <span>NumPy提供nan前缀函数处理缺失值</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-emerald-700 mb-3 flex items-center gap-2">
                  <span>🛠️</span>
                  实用技能
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-emerald-500">•</span>
                    <span>用热图可视化缺失模式</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-500">•</span>
                    <span>掌握均值、中位数、常数填补</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-500">•</span>
                    <span>理解KNN插补的原理和优势</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-teal-100 to-emerald-100 rounded-lg p-4">
              <div className="font-bold text-teal-800 mb-2">🚀 下一步建议</div>
              <div className="text-sm text-teal-700 space-y-1">
                <div>• 在真实项目中，先可视化缺失模式，再选择处理策略</div>
                <div>• 对于MCAR类型，简单插补即可；对于MNAR，优先考虑KNN或模型插补</div>
                <div>• 插补后务必评估对模型性能的影响</div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-8 border-t border-slate-200">
          <Link 
            href="/book6/ch01" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 rounded-xl border border-slate-300 transition-all group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span className="font-medium">上一章</span>
          </Link>
          <Link 
            href="/book6/ch03" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-xl shadow-lg transition-all group"
          >
            <span className="font-medium">下一章：离群值</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
