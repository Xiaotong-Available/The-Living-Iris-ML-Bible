'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';

const StatisticsLab = dynamic(() => import('./components/StatisticsLab'), { ssr: false });
const SamplingDistributionDemo = dynamic(() => import('./components/SamplingDistributionDemo'), { ssr: false });
const ConfidenceIntervalDemo = dynamic(() => import('./components/ConfidenceIntervalDemo'), { ssr: false });

export default function Chapter21() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第21章
            </span>
            <span className="px-3 py-1 bg-green-500/30 rounded-full text-sm">
              统计学基础
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">统计入门</h1>
          <p className="text-2xl text-emerald-100 mb-2">Statistics Intro</p>
          <p className="text-emerald-200">从数据到统计量：理解统计推断的基本原理</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch20" 
            className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link 
            href="/book3/ch22" 
            className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold"
          >
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-emerald-50 to-green-50 border-l-4 border-emerald-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-emerald-900 mb-3">🎯 学习目标</h2>
          <ul className="space-y-2 text-emerald-800">
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span>理解总体、样本、统计量等统计学基本概念</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span>掌握集中趋势统计量：均值、中位数、众数</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span>掌握离散程度统计量：方差、标准差、四分位数</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span>了解数据分布形态：偏度、峰度</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span>理解抽样分布和中心极限定理</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">•</span>
              <span>掌握点估计和区间估计的基本原理</span>
            </li>
          </ul>
        </div>

        <section className="mb-16" id="section-21-1">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            21.1 统计学基础概念
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-blue-700">统计学（Statistics）</strong>是研究如何收集、整理、分析和解释数据的学科。它是从数据中提取信息、发现规律的科学方法。
            </p>
            <p className="text-slate-700">
              统计学的核心任务是：<strong className="text-blue-700">用样本推断总体</strong>，用有限的观测数据推断未观测到的更大范围的情况。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">核心概念</h3>
            
            <div className="space-y-6">
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold text-blue-900 mb-2">总体（Population）</h4>
                <p className="text-slate-700 mb-2">
                  研究对象的<strong className="text-blue-700">全体</strong>。总体可以是有限的，也可以是无限的。
                </p>
                <div className="bg-blue-50 p-3 rounded text-sm text-slate-600">
                  <strong>示例：</strong>研究某大学学生的身高，全校所有学生构成总体
                </div>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold text-green-900 mb-2">样本（Sample）</h4>
                <p className="text-slate-700 mb-2">
                  从总体中<strong className="text-green-700">抽取的一部分个体</strong>。样本是总体的子集。
                </p>
                <div className="bg-green-50 p-3 rounded text-sm text-slate-600">
                  <strong>示例：</strong>从全校学生中随机抽取100名学生测量身高，这100名学生构成样本
                </div>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-semibold text-purple-900 mb-2">参数（Parameter）</h4>
                <p className="text-slate-700 mb-2">
                  描述<strong className="text-purple-700">总体</strong>特征的数值，通常用希腊字母表示（如μ、σ）。
                </p>
                <div className="bg-purple-50 p-3 rounded text-sm text-slate-600">
                  <strong>示例：</strong>全校学生身高的平均值μ，标准差σ
                </div>
              </div>

              <div className="border-l-4 border-rose-500 pl-4">
                <h4 className="font-semibold text-rose-900 mb-2">统计量（Statistic）</h4>
                <p className="text-slate-700 mb-2">
                  描述<strong className="text-rose-700">样本</strong>特征的数值，通常用拉丁字母表示（如x̄、s）。统计量是样本的函数。
                </p>
                <div className="bg-rose-50 p-3 rounded text-sm text-slate-600">
                  <strong>示例：</strong>样本平均身高x̄，样本标准差s
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">统计推断的逻辑</h3>
            
            <div className="flex items-center justify-center mb-6">
              <svg viewBox="0 0 800 300" className="w-full max-w-3xl">
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                  </marker>
                </defs>
                
                <ellipse cx="200" cy="150" rx="150" ry="100" fill="#dbeafe" stroke="#3b82f6" strokeWidth="3"/>
                <text x="200" y="140" textAnchor="middle" className="text-lg font-bold" fill="#1e40af">总体</text>
                <text x="200" y="165" textAnchor="middle" className="text-sm" fill="#3b82f6">参数 μ, σ</text>
                <text x="200" y="185" textAnchor="middle" className="text-xs" fill="#64748b">（未知）</text>
                
                <ellipse cx="600" cy="150" rx="100" ry="70" fill="#d1fae5" stroke="#10b981" strokeWidth="3"/>
                <text x="600" y="140" textAnchor="middle" className="text-lg font-bold" fill="#065f46">样本</text>
                <text x="600" y="165" textAnchor="middle" className="text-sm" fill="#10b981">统计量 x̄, s</text>
                <text x="600" y="185" textAnchor="middle" className="text-xs" fill="#64748b">（已知）</text>
                
                <path d="M 350 120 L 490 120" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <text x="420" y="110" textAnchor="middle" className="text-sm font-semibold" fill="#64748b">抽样</text>
                
                <path d="M 490 180 L 350 180" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arrowhead)" strokeDasharray="5,5"/>
                <text x="420" y="200" textAnchor="middle" className="text-sm font-semibold" fill="#dc2626">推断</text>
                
                <text x="400" y="270" textAnchor="middle" className="text-xs italic" fill="#64748b">用样本统计量估计总体参数</text>
              </svg>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-4 rounded-lg border border-amber-200">
              <p className="text-amber-900 font-semibold mb-2">⚠️ 关键问题</p>
              <p className="text-slate-700">
                如何保证样本能够代表总体？答案是<strong className="text-amber-700">随机抽样</strong>。只有随机抽样才能保证样本的代表性，使得统计推断具有科学性。
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16" id="section-21-2">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            21.2 集中趋势统计量
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-indigo-700">集中趋势统计量（Measures of Central Tendency）</strong>用于描述数据的中心位置，回答"数据大致在什么水平"这个问题。
            </p>
            <p className="text-slate-700">
              三个最常用的集中趋势统计量是：<strong className="text-indigo-700">均值、中位数、众数</strong>。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">均值（Mean）</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-blue-900 mb-3">样本均值</h4>
                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <div className="text-center font-mono text-xl mb-3">
                    x̄ = (1/n) Σ x<sub>i</sub>
                  </div>
                  <div className="text-center text-slate-600 text-sm">
                    所有观测值的算术平均
                  </div>
                  <p className="text-center text-sm text-slate-600 mt-3">样本均值公式</p>
                </div>
                <div className="text-sm text-slate-700 space-y-2">
                  <p><strong>特点：</strong></p>
                  <ul className="list-disc list-inside space-y-1 text-slate-600">
                    <li>使用所有数据信息</li>
                    <li>对极端值敏感</li>
                    <li>具有良好的数学性质</li>
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-purple-900 mb-3">总体均值</h4>
                <div className="bg-purple-50 p-4 rounded-lg mb-4">
                  <div className="text-center font-mono text-xl mb-3">
                    μ = (1/N) Σ x<sub>i</sub>
                  </div>
                  <div className="text-center text-slate-600 text-sm">
                    总体所有个体的算术平均
                  </div>
                  <p className="text-center text-sm text-slate-600 mt-3">总体均值公式</p>
                </div>
                <div className="bg-purple-50 p-3 rounded text-sm text-slate-700">
                  <strong>注意：</strong>样本均值x̄是总体均值μ的<strong className="text-purple-700">无偏估计</strong>，即E(x̄) = μ
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
              <h4 className="font-semibold text-indigo-900 mb-3">示例计算</h4>
              <p className="text-slate-700 mb-2">
                数据集：{`[2, 4, 6, 8, 10]`}
              </p>
              <p className="text-slate-700 font-mono">
                x̄ = (2 + 4 + 6 + 8 + 10) / 5 = 30 / 5 = 6
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">中位数（Median）</h3>
            
            <div className="mb-4">
              <p className="text-slate-700 mb-3">
                将数据<strong className="text-green-700">从小到大排序</strong>后，位于<strong className="text-green-700">中间位置</strong>的数值。中位数记作Med或M。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3">奇数个数据</h4>
                <div className="text-center font-mono text-lg mb-3">
                  Med = x<sub>((n+1)/2)</sub>
                </div>
                <div className="bg-white p-3 rounded text-sm">
                  <p className="text-slate-700 mb-2"><strong>示例：</strong>{`[1, 3, 5, 7, 9]`}</p>
                  <p className="text-slate-700">Med = 5（第3个数）</p>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3">偶数个数据</h4>
                <div className="text-center font-mono text-lg mb-3">
                  Med = (x<sub>(n/2)</sub> + x<sub>(n/2+1)</sub>) / 2
                </div>
                <div className="bg-white p-3 rounded text-sm">
                  <p className="text-slate-700 mb-2"><strong>示例：</strong>{`[2, 4, 6, 8]`}</p>
                  <p className="text-slate-700">Med = (4 + 6) / 2 = 5</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
              <h4 className="font-semibold text-emerald-900 mb-2">中位数的优势</h4>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• <strong>对极端值不敏感</strong>：适合有离群值的数据</li>
                <li>• <strong>稳健性好</strong>：个别数据的变化不会显著影响中位数</li>
                <li>• <strong>直观易懂</strong>：50%的数据小于中位数，50%大于中位数</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">众数（Mode）</h3>
            
            <p className="text-slate-700 mb-4">
              数据集中<strong className="text-rose-700">出现次数最多</strong>的数值。众数记作Mo。
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-rose-50 p-4 rounded-lg">
                <h4 className="font-semibold text-rose-900 mb-2 text-sm">单峰分布</h4>
                <p className="text-xs text-slate-600 mb-2">{`[1, 2, 2, 2, 3, 4]`}</p>
                <p className="text-sm text-slate-700">Mo = 2</p>
              </div>

              <div className="bg-rose-50 p-4 rounded-lg">
                <h4 className="font-semibold text-rose-900 mb-2 text-sm">双峰分布</h4>
                <p className="text-xs text-slate-600 mb-2">{`[1, 2, 2, 3, 4, 4]`}</p>
                <p className="text-sm text-slate-700">Mo = 2, 4</p>
              </div>

              <div className="bg-rose-50 p-4 rounded-lg">
                <h4 className="font-semibold text-rose-900 mb-2 text-sm">无众数</h4>
                <p className="text-xs text-slate-600 mb-2">{`[1, 2, 3, 4, 5]`}</p>
                <p className="text-sm text-slate-700">所有值频率相同</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-4 rounded-lg">
              <h4 className="font-semibold text-pink-900 mb-2">应用场景</h4>
              <p className="text-sm text-slate-700">
                众数特别适合<strong className="text-rose-700">类别数据</strong>和<strong className="text-rose-700">离散数据</strong>。例如：最受欢迎的产品型号、最常见的缺陷类型等。
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">三者比较</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-100 to-slate-200">
                    <th className="px-4 py-3 text-left font-semibold text-slate-800 border">统计量</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-800 border">优点</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-800 border">缺点</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-800 border">适用场景</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="px-4 py-3 font-semibold text-blue-900 border">均值</td>
                    <td className="px-4 py-3 text-sm text-slate-700 border">利用所有信息，数学性质好</td>
                    <td className="px-4 py-3 text-sm text-slate-700 border">受极端值影响大</td>
                    <td className="px-4 py-3 text-sm text-slate-700 border">对称分布，无极端值</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-green-900 border">中位数</td>
                    <td className="px-4 py-3 text-sm text-slate-700 border">不受极端值影响，稳健</td>
                    <td className="px-4 py-3 text-sm text-slate-700 border">未充分利用所有信息</td>
                    <td className="px-4 py-3 text-sm text-slate-700 border">偏态分布，有极端值</td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-4 py-3 font-semibold text-rose-900 border">众数</td>
                    <td className="px-4 py-3 text-sm text-slate-700 border">适用类别数据，直观</td>
                    <td className="px-4 py-3 text-sm text-slate-700 border">可能不唯一或不存在</td>
                    <td className="px-4 py-3 text-sm text-slate-700 border">类别数据，离散数据</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg border-l-4 border-amber-500">
            <h3 className="text-lg font-bold text-amber-900 mb-3">💡 实践建议</h3>
            <p className="text-slate-700 mb-3">
              在实际数据分析中，建议<strong className="text-amber-700">同时计算多个集中趋势统计量</strong>：
            </p>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• 如果均值、中位数、众数<strong className="text-amber-700">接近</strong>，说明数据<strong className="text-green-700">对称分布</strong></li>
              <li>• 如果均值 &gt; 中位数，说明数据<strong className="text-blue-700">右偏</strong>（正偏）</li>
              <li>• 如果均值 &lt; 中位数，说明数据<strong className="text-purple-700">左偏</strong>（负偏）</li>
            </ul>
          </div>
        </section>

        <section className="mb-16" id="section-21-3">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            21.3 离散程度统计量
          </h2>

          <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-violet-700">离散程度统计量（Measures of Dispersion）</strong>用于描述数据的分散程度，回答"数据有多分散"这个问题。
            </p>
            <p className="text-slate-700">
              常用的离散程度统计量包括：<strong className="text-violet-700">极差、方差、标准差、四分位距</strong>。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">极差（Range）</h3>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-xl mb-3">
                R = x<sub>max</sub> - x<sub>min</sub>
              </div>
              <div className="text-center text-slate-600 text-sm">
                最大值与最小值之差
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">优点</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• 计算简单直观</li>
                  <li>• 快速了解数据跨度</li>
                </ul>
              </div>
              <div className="bg-rose-50 p-4 rounded-lg">
                <h4 className="font-semibold text-rose-900 mb-2">缺点</h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• 只使用两个极端值</li>
                  <li>• 对离群值极其敏感</li>
                  <li>• 忽略中间数据分布</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">方差（Variance）</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div>
                <h4 className="font-semibold text-blue-900 mb-3">样本方差</h4>
                <div className="bg-blue-50 p-4 rounded-lg mb-3">
                  <div className="text-center font-mono text-lg mb-3">
                    s² = (1/(n-1)) Σ (x<sub>i</sub> - x̄)²
                  </div>
                  <div className="text-center text-slate-600 text-sm">
                    观测值与样本均值的平方差的平均
                  </div>
                </div>
                <div className="bg-amber-50 p-3 rounded text-sm text-slate-700">
                  <strong>注意：</strong>除以(n-1)而非n，这是<strong className="text-amber-700">自由度校正</strong>，保证s²是σ²的无偏估计
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-purple-900 mb-3">总体方差</h4>
                <div className="bg-purple-50 p-4 rounded-lg mb-3">
                  <div className="text-center font-mono text-lg mb-3">
                    σ² = (1/N) Σ (x<sub>i</sub> - μ)²
                  </div>
                  <div className="text-center text-slate-600 text-sm">
                    个体与总体均值的平方差的平均
                  </div>
                </div>
                <div className="bg-purple-50 p-3 rounded text-sm text-slate-700">
                  <strong>关系：</strong>E(s²) = σ²，样本方差是总体方差的无偏估计
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
              <h4 className="font-semibold text-indigo-900 mb-3">方差的性质</h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• <strong>非负性：</strong>Var(X) ≥ 0，当且仅当所有值相同时为0</li>
                <li>• <strong>平移不变性：</strong>Var(X + c) = Var(X)</li>
                <li>• <strong>伸缩性：</strong>Var(aX) = a² Var(X)</li>
                <li>• <strong>可加性（独立变量）：</strong>Var(X + Y) = Var(X) + Var(Y)</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">标准差（Standard Deviation）</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3">样本标准差</h4>
                <div className="text-center font-mono text-xl mb-3">
                  s = √s²
                </div>
                <div className="text-center text-slate-600 text-sm">
                  样本方差的平方根
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3">总体标准差</h4>
                <div className="text-center font-mono text-xl mb-3">
                  σ = √σ²
                </div>
                <div className="text-center text-slate-600 text-sm">
                  总体方差的平方根
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
              <h4 className="font-semibold text-emerald-900 mb-2">为什么需要标准差？</h4>
              <p className="text-sm text-slate-700 mb-2">
                标准差与原始数据<strong className="text-emerald-700">单位相同</strong>，更容易理解和解释。
              </p>
              <p className="text-sm text-slate-700">
                <strong>示例：</strong>如果身高数据单位是厘米(cm)，方差单位是cm²，而标准差单位仍是cm，更直观。
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">四分位数与四分位距</h3>
            
            <div className="mb-4">
              <p className="text-slate-700 mb-3">
                <strong className="text-blue-700">四分位数（Quartiles）</strong>将排序后的数据分为四等份的三个分割点。
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Q₁（下四分位数）</h4>
                <p className="text-sm text-slate-700">25%的数据小于Q₁</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Q₂（中位数）</h4>
                <p className="text-sm text-slate-700">50%的数据小于Q₂</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Q₃（上四分位数）</h4>
                <p className="text-sm text-slate-700">75%的数据小于Q₃</p>
              </div>
            </div>

            <div className="bg-indigo-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-indigo-900 mb-3">四分位距（IQR）</h4>
              <div className="text-center font-mono text-xl mb-3">
                IQR = Q₃ - Q₁
              </div>
              <div className="text-center text-slate-600 text-sm mb-3">
                上四分位数与下四分位数之差
              </div>
              <p className="text-sm text-slate-700 text-center">
                IQR描述了<strong className="text-indigo-700">中间50%数据</strong>的分散范围，对极端值不敏感。
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3">箱线图（Box Plot）</h4>
              <div className="flex items-center justify-center mb-3">
                <svg viewBox="0 0 600 150" className="w-full max-w-2xl">
                  <line x1="50" y1="75" x2="150" y2="75" stroke="#64748b" strokeWidth="2"/>
                  <rect x="150" y="50" width="300" height="50" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2"/>
                  <line x1="300" y1="50" x2="300" y2="100" stroke="#4f46e5" strokeWidth="3"/>
                  <line x1="450" y1="75" x2="550" y2="75" stroke="#64748b" strokeWidth="2"/>
                  
                  <line x1="50" y1="60" x2="50" y2="90" stroke="#64748b" strokeWidth="2"/>
                  <line x1="550" y1="60" x2="550" y2="90" stroke="#64748b" strokeWidth="2"/>
                  
                  <text x="50" y="130" textAnchor="middle" className="text-xs" fill="#64748b">Min</text>
                  <text x="150" y="130" textAnchor="middle" className="text-xs" fill="#4f46e5">Q₁</text>
                  <text x="300" y="130" textAnchor="middle" className="text-xs font-bold" fill="#4f46e5">Q₂</text>
                  <text x="450" y="130" textAnchor="middle" className="text-xs" fill="#4f46e5">Q₃</text>
                  <text x="550" y="130" textAnchor="middle" className="text-xs" fill="#64748b">Max</text>
                  
                  <path d="M 150 35 L 450 35" stroke="#dc2626" strokeWidth="2"/>
                  <line x1="150" y1="30" x2="150" y2="40" stroke="#dc2626" strokeWidth="2"/>
                  <line x1="450" y1="30" x2="450" y2="40" stroke="#dc2626" strokeWidth="2"/>
                  <text x="300" y="25" textAnchor="middle" className="text-xs font-semibold" fill="#dc2626">IQR</text>
                </svg>
              </div>
              <p className="text-sm text-slate-600 text-center">
                箱线图直观展示数据的五数概括和IQR
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">变异系数（Coefficient of Variation）</h3>
            
            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-xl mb-3">
                CV = (s / x̄) × 100%
              </div>
              <div className="text-center text-slate-600 text-sm">
                标准差与均值的比值（百分比形式）
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">变异系数的作用</h4>
              <p className="text-sm text-slate-700 mb-3">
                变异系数是<strong className="text-purple-700">相对离散程度</strong>的度量，可以比较<strong className="text-purple-700">不同量纲或均值差异较大</strong>的数据集的离散程度。
              </p>
              <p className="text-sm text-slate-700">
                <strong>示例：</strong>比较身高（均值170cm，标准差10cm）和体重（均值70kg，标准差15kg）的离散程度，用变异系数更合理。
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-4 border-l-4 border-indigo-500">
            <h3 className="text-lg font-bold text-indigo-900 mb-2">🔬 交互实验：统计实验室</h3>
            <p className="text-sm text-slate-700">
              拖拽数据点，观察集中趋势和离散程度统计量的实时变化。尝试添加极端值，感受均值、中位数和标准差的不同特性。
            </p>
          </div>
          <StatisticsLab />
        </section>

        <section className="mb-16" id="section-21-4">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            21.4 数据分布形态
          </h2>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              除了集中趋势和离散程度，数据分布的<strong className="text-orange-700">形状特征</strong>也很重要。
            </p>
            <p className="text-slate-700">
              <strong className="text-orange-700">偏度（Skewness）</strong>和<strong className="text-orange-700">峰度（Kurtosis）</strong>是描述分布形态的两个重要统计量。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">偏度（Skewness）</h3>
            
            <p className="text-slate-700 mb-4">
              偏度衡量数据分布的<strong className="text-blue-700">对称性</strong>，描述分布偏离对称分布的程度和方向。
            </p>

            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                Skewness = E[(X - μ)³] / σ³
              </div>
              <div className="text-center text-slate-600 text-sm">
                标准化的三阶中心矩
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
                <h4 className="font-semibold text-purple-900 mb-2 text-center">左偏（负偏）</h4>
                <p className="text-sm text-slate-700 mb-2 text-center">Skewness &lt; 0</p>
                <div className="flex justify-center mb-2">
                  <svg viewBox="0 0 200 100" className="w-32 h-16">
                    <path d="M 20 80 Q 80 20, 140 50 T 180 70" fill="none" stroke="#9333ea" strokeWidth="2"/>
                    <path d="M 20 80 L 20 85 M 180 70 L 180 75" stroke="#64748b" strokeWidth="1"/>
                  </svg>
                </div>
                <p className="text-xs text-slate-600 text-center">长尾在左侧</p>
                <p className="text-xs text-slate-600 text-center mt-1">均值 &lt; 中位数</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                <h4 className="font-semibold text-green-900 mb-2 text-center">对称分布</h4>
                <p className="text-sm text-slate-700 mb-2 text-center">Skewness ≈ 0</p>
                <div className="flex justify-center mb-2">
                  <svg viewBox="0 0 200 100" className="w-32 h-16">
                    <path d="M 40 80 Q 100 20, 160 80" fill="none" stroke="#16a34a" strokeWidth="2"/>
                    <path d="M 40 80 L 40 85 M 160 80 L 160 85" stroke="#64748b" strokeWidth="1"/>
                  </svg>
                </div>
                <p className="text-xs text-slate-600 text-center">两侧对称</p>
                <p className="text-xs text-slate-600 text-center mt-1">均值 = 中位数</p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2 text-center">右偏（正偏）</h4>
                <p className="text-sm text-slate-700 mb-2 text-center">Skewness &gt; 0</p>
                <div className="flex justify-center mb-2">
                  <svg viewBox="0 0 200 100" className="w-32 h-16">
                    <path d="M 20 70 Q 60 50, 120 20 T 180 80" fill="none" stroke="#2563eb" strokeWidth="2"/>
                    <path d="M 20 70 L 20 75 M 180 80 L 180 85" stroke="#64748b" strokeWidth="1"/>
                  </svg>
                </div>
                <p className="text-xs text-slate-600 text-center">长尾在右侧</p>
                <p className="text-xs text-slate-600 text-center mt-1">均值 &gt; 中位数</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
              <h4 className="font-semibold text-indigo-900 mb-2">偏度的实际意义</h4>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• <strong>收入分布</strong>通常右偏：少数高收入者拉高均值</li>
                <li>• <strong>考试成绩</strong>可能左偏：多数学生得分较高，少数低分</li>
                <li>• <strong>正态分布</strong>的偏度为0，完全对称</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">峰度（Kurtosis）</h3>
            
            <p className="text-slate-700 mb-4">
              峰度衡量数据分布的<strong className="text-rose-700">尖峭程度</strong>和<strong className="text-rose-700">尾部厚度</strong>。
            </p>

            <div className="bg-rose-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                Kurtosis = E[(X - μ)⁴] / σ⁴
              </div>
              <div className="text-center text-slate-600 text-sm">
                标准化的四阶中心矩
              </div>
              <p className="text-center text-xs text-slate-600 mt-2">
                通常使用超额峰度：Excess Kurtosis = Kurtosis - 3
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2 text-center">平峰分布</h4>
                <p className="text-sm text-slate-700 mb-2 text-center">Kurtosis &lt; 3</p>
                <div className="flex justify-center mb-2">
                  <svg viewBox="0 0 200 100" className="w-32 h-16">
                    <path d="M 20 80 Q 100 50, 180 80" fill="none" stroke="#2563eb" strokeWidth="2"/>
                  </svg>
                </div>
                <p className="text-xs text-slate-600 text-center">峰较平，尾部较轻</p>
                <p className="text-xs text-slate-600 text-center mt-1">如均匀分布</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                <h4 className="font-semibold text-green-900 mb-2 text-center">正态峰度</h4>
                <p className="text-sm text-slate-700 mb-2 text-center">Kurtosis = 3</p>
                <div className="flex justify-center mb-2">
                  <svg viewBox="0 0 200 100" className="w-32 h-16">
                    <path d="M 40 80 Q 100 30, 160 80" fill="none" stroke="#16a34a" strokeWidth="2"/>
                  </svg>
                </div>
                <p className="text-xs text-slate-600 text-center">标准正态分布</p>
                <p className="text-xs text-slate-600 text-center mt-1">参考基准</p>
              </div>

              <div className="bg-rose-50 p-4 rounded-lg border-2 border-rose-200">
                <h4 className="font-semibold text-rose-900 mb-2 text-center">尖峰分布</h4>
                <p className="text-sm text-slate-700 mb-2 text-center">Kurtosis &gt; 3</p>
                <div className="flex justify-center mb-2">
                  <svg viewBox="0 0 200 100" className="w-32 h-16">
                    <path d="M 60 80 Q 100 10, 140 80" fill="none" stroke="#e11d48" strokeWidth="2"/>
                  </svg>
                </div>
                <p className="text-xs text-slate-600 text-center">峰较尖，尾部较重</p>
                <p className="text-xs text-slate-600 text-center mt-1">更多极端值</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-4 rounded-lg">
              <h4 className="font-semibold text-pink-900 mb-2">峰度的实际意义</h4>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• <strong>金融数据</strong>通常尖峰厚尾：极端事件比正态分布预测的更频繁</li>
                <li>• <strong>风险管理</strong>：高峰度意味着更多极端值，风险更大</li>
                <li>• 峰度 = 3 是正态分布的基准，超额峰度 = 0</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">偏度与峰度的关系</h3>
            
            <div className="overflow-x-auto mb-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-4 py-3 text-left font-semibold border">统计量</th>
                    <th className="px-4 py-3 text-left font-semibold border">公式</th>
                    <th className="px-4 py-3 text-left font-semibold border">描述</th>
                    <th className="px-4 py-3 text-left font-semibold border">正态分布</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="px-4 py-3 border">偏度</td>
                    <td className="px-4 py-3 font-mono border text-xs">E[(X-μ)³]/σ³</td>
                    <td className="px-4 py-3 border">对称性</td>
                    <td className="px-4 py-3 border">0</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="px-4 py-3 border">峰度</td>
                    <td className="px-4 py-3 font-mono border text-xs">E[(X-μ)⁴]/σ⁴</td>
                    <td className="px-4 py-3 border">尖峭程度</td>
                    <td className="px-4 py-3 border">3</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-4 rounded-lg border-l-4 border-amber-500">
              <p className="text-amber-900 font-semibold mb-2">💡 记忆技巧</p>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• <strong>偏度</strong>看"尾巴"：尾巴在哪边，就是哪边偏</li>
                <li>• <strong>峰度</strong>看"峰顶"：峰越尖，峰度越大，尾部越厚</li>
                <li>• 正态分布是参考基准：偏度=0，峰度=3</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-16" id="section-21-5">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            21.5 抽样分布
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-cyan-700">抽样分布（Sampling Distribution）</strong>是统计推断的理论基础。
            </p>
            <p className="text-slate-700">
              理解抽样分布，才能理解为什么可以用样本统计量推断总体参数。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">抽样分布的概念</h3>
            
            <p className="text-slate-700 mb-4">
              从总体中反复抽样，每次计算样本统计量（如样本均值x̄），这些统计量的<strong className="text-blue-700">分布</strong>就是抽样分布。
            </p>

            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-blue-900 mb-3 text-center">抽样过程</h4>
              <div className="flex items-center justify-center">
                <svg viewBox="0 0 800 200" className="w-full max-w-3xl">
                  <rect x="50" y="20" width="150" height="160" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="8"/>
                  <text x="125" y="50" textAnchor="middle" className="text-sm font-bold" fill="#1e40af">总体</text>
                  <text x="125" y="75" textAnchor="middle" className="text-xs" fill="#3b82f6">μ = 100, σ = 15</text>
                  
                  <path d="M 210 100 L 270 100" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow1)"/>
                  <text x="240" y="90" textAnchor="middle" className="text-xs" fill="#64748b">抽样1</text>
                  
                  <rect x="280" y="40" width="100" height="40" fill="#d1fae5" stroke="#10b981" strokeWidth="2" rx="4"/>
                  <text x="330" y="65" textAnchor="middle" className="text-xs" fill="#065f46">x̄₁ = 98</text>
                  
                  <path d="M 210 100 L 270 120" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow1)"/>
                  <text x="240" y="125" textAnchor="middle" className="text-xs" fill="#64748b">抽样2</text>
                  
                  <rect x="280" y="90" width="100" height="40" fill="#d1fae5" stroke="#10b981" strokeWidth="2" rx="4"/>
                  <text x="330" y="115" textAnchor="middle" className="text-xs" fill="#065f46">x̄₂ = 103</text>
                  
                  <path d="M 210 100 L 270 140" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow1)"/>
                  <text x="240" y="160" textAnchor="middle" className="text-xs" fill="#64748b">抽样...</text>
                  
                  <rect x="280" y="140" width="100" height="40" fill="#d1fae5" stroke="#10b981" strokeWidth="2" rx="4"/>
                  <text x="330" y="165" textAnchor="middle" className="text-xs" fill="#065f46">x̄ₙ = 101</text>
                  
                  <path d="M 390 60 L 450 100" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow1)"/>
                  <path d="M 390 110 L 450 100" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow1)"/>
                  <path d="M 390 160 L 450 100" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow1)"/>
                  
                  <rect x="460" y="20" width="150" height="160" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="8"/>
                  <text x="535" y="50" textAnchor="middle" className="text-sm font-bold" fill="#92400e">抽样分布</text>
                  <text x="535" y="75" textAnchor="middle" className="text-xs" fill="#d97706">样本均值的分布</text>
                  <text x="535" y="100" textAnchor="middle" className="text-xs" fill="#d97706">E(x̄) = μ = 100</text>
                  <text x="535" y="120" textAnchor="middle" className="text-xs" fill="#d97706">SE = σ/√n</text>
                  
                  <defs>
                    <marker id="arrow1" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                    </marker>
                  </defs>
                </svg>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
              <h4 className="font-semibold text-indigo-900 mb-2">关键概念</h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• <strong>统计量是随机变量</strong>：不同样本得到不同的统计量值</li>
                <li>• <strong>抽样分布有自己的均值和方差</strong>：描述统计量的变异性</li>
                <li>• <strong>样本量越大，抽样分布越集中</strong>：统计量更接近参数</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">样本均值的抽样分布</h3>
            
            <p className="text-slate-700 mb-4">
              样本均值x̄是最重要的统计量，其抽样分布有以下性质：
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3">期望</h4>
                <div className="text-center font-mono text-xl mb-2">
                  E(x̄) = μ
                </div>
                <p className="text-sm text-slate-700 text-center">
                  样本均值的期望等于总体均值
                </p>
                <p className="text-xs text-slate-600 text-center mt-2">
                  （无偏性）
                </p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-3">标准误差</h4>
                <div className="text-center font-mono text-xl mb-2">
                  SE(x̄) = σ / √n
                </div>
                <p className="text-sm text-slate-700 text-center">
                  标准误差随样本量增大而减小
                </p>
                <p className="text-xs text-slate-600 text-center mt-2">
                  （样本量的平方根关系）
                </p>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
              <p className="text-amber-900 font-semibold mb-2">⚠️ 标准差 vs 标准误差</p>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• <strong>标准差（σ）</strong>：描述总体数据的离散程度</li>
                <li>• <strong>标准误差（SE）</strong>：描述样本统计量的离散程度</li>
                <li>• SE = σ/√n，样本量越大，统计量越精确</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">中心极限定理（CLT）</h3>
            
            <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-4 rounded-lg mb-4 border-2 border-rose-200">
              <h4 className="font-semibold text-rose-900 mb-3 text-center">中心极限定理</h4>
              <p className="text-slate-700 mb-3 text-center">
                <strong>无论总体分布是什么</strong>，当样本量足够大时（通常n≥30），样本均值x̄的抽样分布<strong className="text-rose-700">近似服从正态分布</strong>。
              </p>
              <div className="text-center font-mono text-lg">
                x̄ ~ N(μ, σ²/n)
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-blue-900 mb-3">CLT的威力</h4>
              <p className="text-sm text-slate-700 mb-3">
                即使总体分布未知或非正态，只要样本量足够大，我们依然可以使用正态分布理论进行统计推断。
              </p>
              <div className="grid grid-cols-3 gap-2 text-xs text-center">
                <div>
                  <p className="text-slate-600 mb-1">总体：均匀分布</p>
                  <div className="bg-white p-2 rounded">
                    <svg viewBox="0 0 100 40" className="w-full h-8">
                      <rect x="20" y="10" width="60" height="20" fill="#93c5fd"/>
                    </svg>
                  </div>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">总体：偏态分布</p>
                  <div className="bg-white p-2 rounded">
                    <svg viewBox="0 0 100 40" className="w-full h-8">
                      <path d="M 10 30 Q 30 5, 60 25 T 90 30" fill="#93c5fd"/>
                    </svg>
                  </div>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">总体：双峰分布</p>
                  <div className="bg-white p-2 rounded">
                    <svg viewBox="0 0 100 40" className="w-full h-8">
                      <path d="M 10 30 Q 25 10, 35 30 M 65 30 Q 75 10, 90 30" fill="#93c5fd"/>
                    </svg>
                  </div>
                </div>
              </div>
              <p className="text-center text-slate-700 mt-3 font-semibold">
                ↓ 当n足够大时 ↓
              </p>
              <div className="flex justify-center mt-2">
                <div className="bg-white p-2 rounded w-1/3">
                  <p className="text-slate-600 text-xs text-center mb-1">样本均值分布</p>
                  <svg viewBox="0 0 100 40" className="w-full h-8">
                    <path d="M 10 35 Q 50 5, 90 35" fill="#86efac"/>
                  </svg>
                  <p className="text-center text-xs text-green-700">都近似正态</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">实际应用</h4>
              <p className="text-sm text-slate-700">
                CLT是统计推断的基石，使我们能够：
              </p>
              <ul className="text-sm text-slate-700 space-y-1 mt-2">
                <li>• 构造置信区间</li>
                <li>• 进行假设检验</li>
                <li>• 预测和决策</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-4 border-l-4 border-blue-500">
            <h3 className="text-lg font-bold text-blue-900 mb-2">🎬 动画演示：中心极限定理</h3>
            <p className="text-sm text-slate-700">
              选择不同的总体分布（均匀、偏态、双峰），观察样本均值分布如何逐步收敛到正态分布。调整样本量，感受CLT的威力。
            </p>
          </div>
          <SamplingDistributionDemo />
        </section>

        <section className="mb-16" id="section-21-6">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            21.6 点估计与区间估计
          </h2>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              统计推断的核心任务是<strong className="text-emerald-700">参数估计</strong>：用样本统计量估计总体参数。
            </p>
            <p className="text-slate-700">
              估计方法分为两类：<strong className="text-emerald-700">点估计</strong>和<strong className="text-emerald-700">区间估计</strong>。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">点估计（Point Estimation）</h3>
            
            <p className="text-slate-700 mb-4">
              用样本统计量的<strong className="text-blue-700">单个数值</strong>作为总体参数的估计。
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3">常见点估计</h4>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• 用样本均值x̄估计总体均值μ</li>
                  <li>• 用样本方差s²估计总体方差σ²</li>
                  <li>• 用样本比例p̂估计总体比例p</li>
                </ul>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3">示例</h4>
                <div className="text-sm text-slate-700 space-y-2">
                  <p>抽取100名学生，样本平均身高170cm</p>
                  <p className="font-semibold">点估计：总体平均身高μ̂ = 170cm</p>
                </div>
              </div>
            </div>

            <div className="bg-rose-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-rose-900 mb-2">点估计的局限性</h4>
              <p className="text-sm text-slate-700 mb-2">
                点估计只给出一个数值，<strong className="text-rose-700">没有反映估计的不确定性</strong>。
              </p>
              <p className="text-sm text-slate-700">
                不同样本会得到不同的点估计值，但无法判断估计的精确程度。
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">区间估计（Interval Estimation）</h3>
            
            <p className="text-slate-700 mb-4">
              给出一个<strong className="text-purple-700">区间</strong>，并指明参数落在该区间内的<strong className="text-purple-700">置信概率</strong>。
            </p>

            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-purple-900 mb-3 text-center">置信区间</h4>
              <div className="text-center font-mono text-lg mb-3">
                [x̄ - z<sub>α/2</sub> · SE, x̄ + z<sub>α/2</sub> · SE]
              </div>
              <p className="text-sm text-slate-700 text-center">
                在1-α的置信水平下，总体均值μ落在此区间内
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-indigo-50 p-4 rounded-lg">
                <h4 className="font-semibold text-indigo-900 mb-2 text-center">90%置信区间</h4>
                <p className="text-sm text-slate-700 text-center mb-2">z = 1.645</p>
                <p className="text-xs text-slate-600 text-center">区间较窄，但可能错过真值</p>
              </div>

              <div className="bg-indigo-50 p-4 rounded-lg border-2 border-indigo-300">
                <h4 className="font-semibold text-indigo-900 mb-2 text-center">95%置信区间</h4>
                <p className="text-sm text-slate-700 text-center mb-2">z = 1.96</p>
                <p className="text-xs text-slate-600 text-center">最常用，平衡精度和可信度</p>
              </div>

              <div className="bg-indigo-50 p-4 rounded-lg">
                <h4 className="font-semibold text-indigo-900 mb-2 text-center">99%置信区间</h4>
                <p className="text-sm text-slate-700 text-center mb-2">z = 2.576</p>
                <p className="text-xs text-slate-600 text-center">区间较宽，更可靠</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-purple-900 mb-3">置信水平的正确理解</h4>
              <p className="text-sm text-slate-700 mb-2">
                <strong className="text-purple-700">95%置信水平的含义：</strong>
              </p>
              <p className="text-sm text-slate-700 mb-3">
                如果重复抽样很多次，每次构造95%置信区间，<strong className="text-purple-700">大约95%的区间</strong>会包含真实的总体参数μ。
              </p>
              <div className="bg-white p-3 rounded">
                <div className="flex items-center justify-center">
                  <svg viewBox="0 0 300 200" className="w-full max-w-md">
                    <line x1="150" y1="20" x2="150" y2="180" stroke="#dc2626" strokeWidth="2" strokeDasharray="5,5"/>
                    <text x="155" y="15" className="text-xs" fill="#dc2626">真实μ</text>
                    
                    {[40, 60, 80, 100, 120, 140, 160].map((y, i) => (
                      <>
                        <line x1="100" y1={y} x2="200" y2={y} stroke={i === 4 ? "#dc2626" : "#10b981"} strokeWidth="2"/>
                        <circle cx="150" cy={y} r="2" fill={i === 4 ? "#dc2626" : "#10b981"}/>
                      </>
                    ))}
                    
                    <text x="210" y="43" className="text-xs" fill="#10b981">✓ 包含μ</text>
                    <text x="210" y="63" className="text-xs" fill="#10b981">✓ 包含μ</text>
                    <text x="210" y="83" className="text-xs" fill="#10b981">✓ 包含μ</text>
                    <text x="210" y="103" className="text-xs" fill="#10b981">✓ 包含μ</text>
                    <text x="210" y="123" className="text-xs" fill="#dc2626">✗ 未包含μ</text>
                    <text x="210" y="143" className="text-xs" fill="#10b981">✓ 包含μ</text>
                    <text x="210" y="163" className="text-xs" fill="#10b981">✓ 包含μ</text>
                  </svg>
                </div>
                <p className="text-xs text-slate-600 text-center mt-2">
                  7个区间中，6个包含真值（约86%），接近95%
                </p>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
              <p className="text-amber-900 font-semibold mb-2">⚠️ 常见误解</p>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• <strong>错误：</strong>"95%置信区间[168, 172]意味着μ有95%概率在此区间内"</li>
                <li>• <strong>正确：</strong>"如果重复抽样，95%的区间会包含μ。对于特定区间[168, 172]，μ要么在内（100%）要么在外（0%）"</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">点估计vs区间估计</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-4 py-3 text-left font-semibold border">特性</th>
                    <th className="px-4 py-3 text-left font-semibold border">点估计</th>
                    <th className="px-4 py-3 text-left font-semibold border">区间估计</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="px-4 py-3 border">估计形式</td>
                    <td className="px-4 py-3 border">单个数值</td>
                    <td className="px-4 py-3 border">一个区间</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="px-4 py-3 border">精确性</td>
                    <td className="px-4 py-3 border">看起来精确</td>
                    <td className="px-4 py-3 border">范围较宽</td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-4 py-3 border">不确定性</td>
                    <td className="px-4 py-3 border">不体现</td>
                    <td className="px-4 py-3 border">明确体现</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="px-4 py-3 border">示例</td>
                    <td className="px-4 py-3 border">μ̂ = 170</td>
                    <td className="px-4 py-3 border">[168, 172] (95%)</td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-4 py-3 border">适用场景</td>
                    <td className="px-4 py-3 border">快速估计</td>
                    <td className="px-4 py-3 border">科学推断</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-6 rounded-lg border-l-4 border-emerald-500">
            <h3 className="text-lg font-bold text-emerald-900 mb-3">💡 实践建议</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>报告结果时</strong>：同时给出点估计和区间估计</li>
              <li>• <strong>选择置信水平</strong>：95%是惯例，特殊情况可用99%或90%</li>
              <li>• <strong>解释区间</strong>：说明"长期来看X%的区间包含真值"</li>
              <li>• <strong>区间宽度</strong>：反映估计精度，越窄越精确（但需要更大样本）</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-4 border-l-4 border-teal-500">
            <h3 className="text-lg font-bold text-teal-900 mb-2">🎯 交互演示：置信区间的正确理解</h3>
            <p className="text-sm text-slate-700">
              通过重复抽样实验，观察置信区间如何"捕获"真实总体参数。理解置信水平的真实含义：不是单个区间的概率，而是长期覆盖率。
            </p>
          </div>
          <ConfidenceIntervalDemo />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-slate-100 to-slate-200 p-8 rounded-xl">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center gap-3">
              <span className="text-4xl">📋</span>
              章节总结
            </h2>
            
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4">核心概念回顾</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">1️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">统计学基础</div>
                    <div className="text-slate-600 text-sm">
                      总体、样本、参数、统计量的概念；统计推断的逻辑：用样本推断总体
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">2️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">集中趋势统计量</div>
                    <div className="text-slate-600 text-sm">
                      均值（Mean）、中位数（Median）、众数（Mode）描述数据中心位置
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">3️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">离散程度统计量</div>
                    <div className="text-slate-600 text-sm">
                      极差、方差、标准差、四分位距描述数据分散程度；箱线图可视化数据分布
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">4️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">数据分布形态</div>
                    <div className="text-slate-600 text-sm">
                      偏度（Skewness）描述对称性；峰度（Kurtosis）描述尖峭程度和尾部厚度
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">5️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">抽样分布</div>
                    <div className="text-slate-600 text-sm">
                      统计量的分布；中心极限定理（CLT）：样本均值近似正态分布
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">6️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">点估计与区间估计</div>
                    <div className="text-slate-600 text-sm">
                      用样本统计量估计总体参数；置信区间反映估计的不确定性
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4">统计量速查表</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="px-3 py-2 text-left font-semibold border">统计量</th>
                      <th className="px-3 py-2 text-left font-semibold border">公式</th>
                      <th className="px-3 py-2 text-left font-semibold border">用途</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="px-3 py-2 border">均值</td>
                      <td className="px-3 py-2 font-mono border">x̄ = Σxᵢ/n</td>
                      <td className="px-3 py-2 border">数据中心位置</td>
                    </tr>
                    <tr className="border-t bg-slate-50">
                      <td className="px-3 py-2 border">中位数</td>
                      <td className="px-3 py-2 font-mono border">Med</td>
                      <td className="px-3 py-2 border">稳健的中心位置</td>
                    </tr>
                    <tr className="border-t">
                      <td className="px-3 py-2 border">众数</td>
                      <td className="px-3 py-2 font-mono border">Mo</td>
                      <td className="px-3 py-2 border">最常见值</td>
                    </tr>
                    <tr className="border-t bg-slate-50">
                      <td className="px-3 py-2 border">方差</td>
                      <td className="px-3 py-2 font-mono border">s² = Σ(xᵢ-x̄)²/(n-1)</td>
                      <td className="px-3 py-2 border">离散程度</td>
                    </tr>
                    <tr className="border-t">
                      <td className="px-3 py-2 border">标准差</td>
                      <td className="px-3 py-2 font-mono border">s = √s²</td>
                      <td className="px-3 py-2 border">与数据同单位的离散度</td>
                    </tr>
                    <tr className="border-t bg-slate-50">
                      <td className="px-3 py-2 border">四分位距</td>
                      <td className="px-3 py-2 font-mono border">IQR = Q₃ - Q₁</td>
                      <td className="px-3 py-2 border">稳健的离散程度</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-6 rounded-lg border-l-4 border-emerald-500">
              <h3 className="text-lg font-bold text-emerald-900 mb-3">🎯 学习建议</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• 理解每个统计量的<strong className="text-emerald-700">几何意义</strong>和<strong className="text-emerald-700">实际含义</strong></li>
                <li>• 掌握选择合适统计量的<strong className="text-emerald-700">原则</strong>：根据数据特点和分析目的</li>
                <li>• 实践中<strong className="text-emerald-700">结合多个统计量</strong>全面描述数据</li>
                <li>• 注意极端值对不同统计量的<strong className="text-emerald-700">影响程度</strong></li>
              </ul>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch20" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← 上一章
          </Link>
          <Link 
            href="/book3/ch22" 
            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-lg font-semibold transition-all"
          >
            下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
