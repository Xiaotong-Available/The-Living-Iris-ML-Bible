'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const SocialNetworkAnalysisDemo = dynamic(() => import('@/components/book6/SocialNetworkAnalysisDemo'), { ssr: false });

export default function Chapter25() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 25: 社交网络分析</h1>
          <p className="text-xl text-blue-100">
            度分析、图距离、中心性、社区结构
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-blue-100">
            <span>📊 度分析</span>
            <span>•</span>
            <span>📏 图距离</span>
            <span>•</span>
            <span>⭐ 中心性</span>
            <span>•</span>
            <span>🏘️ 社区结构</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 mb-12 border border-blue-200">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">社交网络分析：图论的实践应用</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              <strong>社交网络分析（Social Network Analysis, SNA）</strong>
              是研究社交关系和网络结构的方法。
              它将个体（人、组织或概念）建模为节点，
              关系建模为边，通过图论工具揭示社会结构、信息流动和影响力模式。
            </p>
            <p className="text-slate-600 leading-relaxed">
              本章是Book6图论部分的综合应用案例，
              展示如何用度分析、图距离、中心性和社区检测等方法
              分析真实社交网络的结构特征。
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              25
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">社交网络分析全景</h2>
              <p className="text-slate-500">四大分析维度的交互式探索</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              社交网络分析包含四个主要维度：
              <strong>度分析</strong>识别高连接节点，
              <strong>图距离</strong>量化节点间的远近，
              <strong>中心性</strong>多角度评估节点重要性，
              <strong>社区结构</strong>揭示群体组织。
            </p>
          </div>

          <SocialNetworkAnalysisDemo />

          <div className="mt-8 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">📊 数据来源</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="p-3 bg-white rounded border text-xs">
                <strong>Stanford SNAP数据集</strong>：Facebook社交网络
                <div className="mt-1 text-slate-600">
                  • 4,039个节点（用户）<br/>
                  • 88,234条边（好友关系）<br/>
                  • 数据来源：<a href="https://snap.stanford.edu/data/ego-Facebook.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">snap.stanford.edu</a>
                </div>
              </div>
              <div className="p-3 bg-white rounded border text-xs">
                <strong>NetworkX示例</strong>：官方探索性笔记本
                <div className="mt-1 text-slate-600">
                  参考：<a href="https://networkx.org/nx-guides/content/exploratory_notebooks/facebook_notebook.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">networkx.org</a>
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
              25.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">度分析</h2>
              <p className="text-slate-500">节点连接数量的统计</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>度（Degree）</strong>是社交网络分析中最基本的指标。
              节点的度越高，表示其在网络中的连接越多，
              通常在信息传播和影响力方面更为重要。
              度分布图可以快速了解网络的整体结构特征。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 度的意义</h4>
              <div className="space-y-3 text-sm text-slate-700">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-1 text-sm">高度节点</div>
                  <div className="text-xs">
                    连接数多，信息传播能力强，可能是意见领袖或枢纽
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-cyan-700 mb-1 text-sm">度分布</div>
                  <div className="text-xs">
                    度的统计分布揭示网络是否为幂律分布（无标度网络）
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-1 text-sm">异常检测</div>
                  <div className="text-xs">
                    异常高或低的度数可能是网络中的异常点或重要事件
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🔍 度分析应用</h4>
              <div className="space-y-3 text-sm text-slate-700">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-1 text-sm">识别关键人物</div>
                  <div className="text-xs">
                    在社交媒体中找出影响力最大的用户
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-pink-700 mb-1 text-sm">优化信息流</div>
                  <div className="text-xs">
                    通过高度节点快速传播信息
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-orange-700 mb-1 text-sm">社区发现</div>
                  <div className="text-xs">
                    相似连接模式的节点可能属于同一社区
                  </div>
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
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              25.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">图距离</h2>
              <p className="text-slate-500">量化节点间的远近关系</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>图距离</strong>是两个节点之间的最短路径长度。
              通过平均图距离、离心率、直径、半径等指标，
              可以理解网络的连通性和紧密程度，
              并验证"六度分隔理论"等小世界网络特征。
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
            <h4 className="font-bold text-indigo-800 mb-4">📏 图距离关键概念</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-indigo-700 mb-2 text-sm">离心率（Eccentricity）</div>
                <div className="text-xs text-slate-700">
                  节点到所有其他节点的最短路径中的<strong>最大值</strong>。
                  衡量节点的边缘程度。
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-purple-700 mb-2 text-sm">直径（Diameter）</div>
                <div className="text-xs text-slate-700">
                  所有节点离心率的<strong>最大值</strong>。
                  显示网络中最远两个节点间的距离。
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-2 text-sm">半径（Radius）</div>
                <div className="text-xs text-slate-700">
                  所有节点离心率的<strong>最小值</strong>。
                  到达网络中心所需的最短距离。
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-yellow-50 rounded border border-yellow-200">
              <div className="font-semibold text-yellow-800 mb-2 text-sm">🌍 小世界理论</div>
              <div className="text-xs text-slate-700">
                即使在庞大的网络中，任意两个节点之间的平均最短路径长度也相对较短。
                这意味着信息可以快速传播，形成高效的传播通道。
                社交网络通常展现出小世界特征。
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
              25.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">中心性分析</h2>
              <p className="text-slate-500">多角度评估节点重要性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>中心性（Centrality）</strong>是一组用于度量节点在网络中重要性的指标。
              不同的中心性度量从不同角度理解节点的位置和影响力：
              度中心性关注直接连接，介数中心性关注桥接作用，
              紧密中心性关注距离，特征向量中心性关注邻居质量。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 度中心性</h4>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-blue-50 rounded border border-blue-200 text-xs">
                  <div className="font-semibold text-blue-700 mb-1">定义</div>
                  <div>节点与其他节点<strong>直接连接</strong>的数量</div>
                </div>
                <div className="p-3 bg-cyan-50 rounded border border-cyan-200 text-xs">
                  <div className="font-semibold text-cyan-700 mb-1">意义</div>
                  <div>度越高，影响力越大，信息传播能力越强</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🌉 介数中心性</h4>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-purple-50 rounded border border-purple-200 text-xs">
                  <div className="font-semibold text-purple-700 mb-1">定义</div>
                  <div>节点在<strong>最短路径</strong>上出现的频率</div>
                </div>
                <div className="p-3 bg-pink-50 rounded border border-pink-200 text-xs">
                  <div className="font-semibold text-pink-700 mb-1">意义</div>
                  <div>介数越高，越可能是桥接者和信息流动的关键节点</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🎯 紧密中心性</h4>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-green-50 rounded border border-green-200 text-xs">
                  <div className="font-semibold text-green-700 mb-1">定义</div>
                  <div>节点到其他节点的<strong>平均距离</strong>的倒数</div>
                </div>
                <div className="p-3 bg-emerald-50 rounded border border-emerald-200 text-xs">
                  <div className="font-semibold text-emerald-700 mb-1">意义</div>
                  <div>紧密度越高，越接近网络中心，快速传播信息的能力越强</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">✨ 特征向量中心性</h4>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-orange-50 rounded border border-orange-200 text-xs">
                  <div className="font-semibold text-orange-700 mb-1">定义</div>
                  <div>考虑节点及其<strong>邻居的影响力</strong></div>
                </div>
                <div className="p-3 bg-yellow-50 rounded border border-yellow-200 text-xs">
                  <div className="font-semibold text-yellow-700 mb-1">意义</div>
                  <div>连接高中心性节点的节点得分高，PageRank的基础</div>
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
            <span className="flex items-center justify-center w-12 h-12 bg-red-100 text-red-700 rounded-xl font-bold text-lg">
              25.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">社区结构</h2>
              <p className="text-slate-500">识别密切连接的子群</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>社区结构分析</strong>通过识别网络中密切连接的节点群，
              揭示网络的功能集群和群体组织。
              桥和局部桥是连接不同社区的关键边，
              标签传播等算法可以自动检测社区边界。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-200">
              <h4 className="font-bold text-red-800 mb-4">🌉 桥（Bridge）</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="p-3 bg-white rounded border text-xs">
                  <div className="font-semibold text-red-700 mb-1">定义</div>
                  <div>连接两个不同连通分量的边</div>
                </div>
                <div className="p-3 bg-white rounded border text-xs">
                  <div className="font-semibold text-orange-700 mb-1">重要性</div>
                  <div>移除桥会使图不再连通，代表关键连接</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🔗 局部桥</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="p-3 bg-white rounded border text-xs">
                  <div className="font-semibold text-blue-700 mb-1">定义</div>
                  <div>连接相似但非直接相连节点的边</div>
                </div>
                <div className="p-3 bg-white rounded border text-xs">
                  <div className="font-semibold text-cyan-700 mb-1">特点</div>
                  <div>所有桥都是局部桥，但不是所有局部桥都是桥</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🏘️ 标签传播</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="p-3 bg-white rounded border text-xs">
                  <div className="font-semibold text-green-700 mb-1">算法</div>
                  <div>节点选择邻居中最多的标签更新自己</div>
                </div>
                <div className="p-3 bg-white rounded border text-xs">
                  <div className="font-semibold text-emerald-700 mb-1">优点</div>
                  <div>无需预知社区数量，扩展性好</div>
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
          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结与全书总结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本章通过<strong>社交网络分析</strong>案例，
                综合应用了图论的核心概念和工具。
                从度分析到图距离，从中心性到社区结构，
                展示了图论在实践中的强大威力。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">📊 四大分析维度</h3>
                <div className="space-y-2 text-sm">
                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                    <div className="font-semibold text-blue-700 mb-1 text-xs">1. 度分析</div>
                    <div className="text-xs text-slate-600">节点连接数，识别高影响力节点</div>
                  </div>
                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                    <div className="font-semibold text-purple-700 mb-1 text-xs">2. 图距离</div>
                    <div className="text-xs text-slate-600">离心率、直径、半径、小世界理论</div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded border border-orange-200">
                    <div className="font-semibold text-orange-700 mb-1 text-xs">3. 中心性</div>
                    <div className="text-xs text-slate-600">度、介数、紧密、特征向量四种度量</div>
                  </div>
                  <div className="p-3 bg-green-50 rounded border border-green-200">
                    <div className="font-semibold text-green-700 mb-1 text-xs">4. 社区结构</div>
                    <div className="text-xs text-slate-600">桥、局部桥、标签传播算法</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🎓 Book6知识回顾</h3>
                <div className="space-y-2 text-sm">
                  {[
                    { ch: 'Ch18-19', topic: '图的基础', content: '定义、类型、度量' },
                    { ch: 'Ch20-21', topic: '图与矩阵', content: '邻接、度、拉普拉斯矩阵' },
                    { ch: 'Ch22', topic: '树', content: 'MST、决策树、层次聚类' },
                    { ch: 'Ch23', topic: '谱聚类', content: '图论+线性代数+聚类' },
                    { ch: 'Ch24', topic: 'PageRank', content: '幂迭代、特征向量、排名' },
                    { ch: 'Ch25', topic: 'SNA', content: '度、距离、中心性、社区' },
                  ].map(({ ch, topic, content }) => (
                    <div key={ch} className="p-2 bg-slate-50 rounded border text-xs">
                      <div className="flex items-center justify-between">
                        <div className="font-semibold text-blue-700">{ch}: {topic}</div>
                      </div>
                      <div className="text-slate-600">{content}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-4 text-center text-xl">
                ✨ 图就是矩阵，矩阵就是图 ✨
              </h3>
              <div className="text-slate-800 space-y-3 text-center">
                <p className="text-lg">
                  《数据有道》以数据为视角，强调实践应用中的数据工具
                </p>
                <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-blue-700 mb-1">图论基础</div>
                    <div className="text-xs text-slate-600">
                      节点、边、路径、树
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-purple-700 mb-1">矩阵工具</div>
                    <div className="text-xs text-slate-600">
                      邻接、度、拉普拉斯
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-green-700 mb-1">实践应用</div>
                    <div className="text-xs text-slate-600">
                      聚类、排名、社区检测
                    </div>
                  </div>
                </div>
                <p className="text-base font-semibold text-blue-700 mt-4">
                  让我们在《机器学习》再见！
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch24" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：PageRank算法
          </Link>
          <Link 
            href="/book6" 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            返回目录
          </Link>
        </div>
      </main>
    </div>
  );
}
