'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const DegreeAnalysisDemo = dynamic(() => import('@/components/book6/DegreeAnalysisDemo'), { ssr: false });
const GraphDistanceExplorer = dynamic(() => import('@/components/book6/GraphDistanceExplorer'), { ssr: false });
const GraphDistanceMatrixDemo = dynamic(() => import('@/components/book6/GraphDistanceMatrixDemo'), { ssr: false });
const CentralityExamplesDemo = dynamic(() => import('@/components/book6/CentralityExamplesDemo'), { ssr: false });
const CentralityComparison = dynamic(() => import('@/components/book6/CentralityComparison'), { ssr: false });
const CommunityDetection = dynamic(() => import('@/components/book6/CommunityDetection'), { ssr: false });

export default function Chapter17() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 17: 图的结构</h1>
          <p className="text-xl text-purple-100">
            度分析、图距离、中心性、社区
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-purple-100">
            <span>📊 度分析</span>
            <span>•</span>
            <span>📏 图距离</span>
            <span>•</span>
            <span>⭐ 中心性</span>
            <span>•</span>
            <span>👥 社区</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-12 border border-purple-200">
          <h2 className="text-2xl font-bold text-purple-900 mb-4">关于图的结构分析</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              图的结构分析通过多个维度揭示网络的特性。
              <strong>度分析</strong>关注节点度数来识别最活跃的节点；
              <strong>图距离</strong>度量节点间的最短路径长度；
              <strong>中心性</strong>衡量节点在网络中的重要性；
              <strong>社区</strong>发现紧密连接的节点群体。
            </p>
            <p className="text-slate-600 leading-relaxed">
              这些方法为理解和分析复杂网络提供了强有力的工具，
              广泛应用于社交网络分析、生物信息学、交通规划等领域。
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
              17.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">度分析</h2>
              <p className="text-slate-500">节点度数分布与重要性</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>度分析</strong>（Degree Analysis）通过节点的度数（连接边的数量）
              来分析图的连通性和节点的重要性。
              度数高的节点通常在网络中扮演着关键角色，
              它们可能是信息传播的枢纽或社交网络中的意见领袖。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 基本概念</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>度数：</strong>节点连接的边数</div>
                <div>• <strong>度序列：</strong>按度数排序的节点</div>
                <div>• <strong>度分布：</strong>不同度数的节点数量</div>
                <div>• <strong>平均度：</strong>图中所有度数的平均值</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🎯 应用场景</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>社交网络：</strong>识别KOL</div>
                <div>• <strong>交通网络：</strong>找出枢纽站</div>
                <div>• <strong>生物网络：</strong>关键蛋白质</div>
                <div>• <strong>互联网：</strong>核心路由器</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">💻 NetworkX</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="bg-white rounded p-2">G.degree()</div>
                <div className="bg-white rounded p-2">dict(G.degree())</div>
                <div className="bg-white rounded p-2">sorted(..., key=lambda x: x[1])</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">可视化方法</h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-700">
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-1">柱状图</div>
                <div className="text-xs">展示每个节点的度数</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-1">直方图</div>
                <div className="text-xs">展示度数分布情况</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-purple-700 mb-1">颜色渲染</div>
                <div className="text-xs">用颜色表示度数大小</div>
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
              17.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">距离度量</h2>
              <p className="text-slate-500">图距离、离心率、中心点</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>图距离</strong>是两节点间最短路径的长度。
              <strong>离心率</strong>是节点到所有其他节点的最大距离。
              <strong>图直径</strong>是所有离心率的最大值，
              <strong>图半径</strong>是所有离心率的最小值。
              离心率等于图半径的节点称为<strong>中心点</strong>，
              离心率等于图直径的节点称为<strong>边缘点</strong>。
            </p>
          </div>

          <GraphDistanceExplorer />

          <div className="my-8">
            <GraphDistanceMatrixDemo />
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📐 核心概念</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-1">图距离 d(u,v)</div>
                  <div className="text-xs">节点u到节点v的最短路径长度</div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-1">离心率 e(v)</div>
                  <div className="text-xs">节点v到所有其他节点的最大距离</div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-1">图距离矩阵</div>
                  <div className="text-xs">记录所有节点对间的最短距离</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">💻 NetworkX函数</h4>
              <div className="text-xs text-slate-700 space-y-2 font-mono">
                <div className="p-2 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-1">距离计算</div>
                  <div>nx.shortest_path_length(G, u, v)</div>
                  <div>nx.shortest_path(G, u, v)</div>
                </div>
                <div className="p-2 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-1">离心率与直径</div>
                  <div>nx.eccentricity(G)</div>
                  <div>nx.diameter(G)</div>
                  <div>nx.radius(G)</div>
                </div>
                <div className="p-2 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-1">中心与边缘</div>
                  <div>nx.center(G)</div>
                  <div>nx.periphery(G)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🎯 实际意义</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
              <div>
                <div className="font-semibold text-green-700 mb-2">中心点</div>
                <ul className="text-xs space-y-1">
                  <li>• 到所有节点距离最近</li>
                  <li>• 信息传播最快</li>
                  <li>• 网络核心位置</li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-red-700 mb-2">边缘点</div>
                <ul className="text-xs space-y-1">
                  <li>• 到某些节点距离最远</li>
                  <li>• 位于网络外围</li>
                  <li>• 相对孤立</li>
                </ul>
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
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              17.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">中心性</h2>
              <p className="text-slate-500">衡量节点重要性的多维度指标</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>中心性</strong>（Centrality）用来描述节点在图中有多"中心"或"重要"。
              不同的中心性度量从不同角度评估节点的重要性：
              度中心性看连接数量，介数中心性看桥梁作用，紧密中心性看平均距离。
            </p>
          </div>

          <CentralityComparison />

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">🎯 度中心性</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">定义</div>
                  <div className="text-xs">节点度数 / (n-1)</div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">含义</div>
                  <div className="text-xs">直接连接的节点数量</div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">适用</div>
                  <div className="text-xs">社交影响力、枢纽识别</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-bold text-green-800 mb-4">🌉 介数中心性</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">定义</div>
                  <div className="text-xs">节点在最短路径上的出现频率</div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">含义</div>
                  <div className="text-xs">充当"桥梁"的程度</div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">适用</div>
                  <div className="text-xs">信息控制、瓶颈识别</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-orange-800 mb-4">📍 紧密中心性</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">定义</div>
                  <div className="text-xs">平均最短距离的倒数</div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">含义</div>
                  <div className="text-xs">到所有节点的平均接近度</div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold mb-1">适用</div>
                  <div className="text-xs">信息传播、配送中心</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
            <h4 className="font-bold text-indigo-800 mb-4">⭐ 特征向量中心性</h4>
            <div className="text-sm text-slate-700">
              <p className="mb-3">
                除了上述三种中心性，还有<strong>特征向量中心性</strong>（Eigenvector Centrality），
                它不仅考虑节点的连接数量，还考虑连接节点的重要性。
                一个节点如果连接到多个重要节点，其特征向量中心性就会很高。
              </p>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-indigo-700 mb-2">PageRank算法</div>
                <div className="text-xs space-y-1">
                  <div>• Google的核心排名算法基于特征向量中心性</div>
                  <div>• 不仅看链接数量，更看链接质量</div>
                  <div>• 本书后续章节将详细介绍</div>
                  <div className="mt-2 font-mono">nx.eigenvector_centrality(G)</div>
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
              17.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">图的社区</h2>
              <p className="text-slate-500">发现紧密连接的节点群体</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              图中的<strong>社区</strong>（Community）是紧密连接的节点集合，
              这些节点间有较多的内部连接，而相对较少的外部连接。
              社区检测算法可以自动发现网络中的模块结构，
              揭示系统的组织方式和功能划分。
            </p>
          </div>

          <CommunityDetection />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 border border-pink-200">
              <h4 className="font-bold text-pink-800 mb-4">🔍 常用算法</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-pink-700 mb-2">Girvan-Newman</div>
                  <div className="text-xs space-y-1">
                    <div>• 基于边介数的层次聚类</div>
                    <div>• 迭代移除介数最高的边</div>
                    <div>• 自底向上构建社区层次</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">Louvain</div>
                  <div className="text-xs space-y-1">
                    <div>• 优化模块度的贪心算法</div>
                    <div>• 计算效率高，适合大图</div>
                    <div>• 产生层次化社区结构</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">Label Propagation</div>
                  <div className="text-xs space-y-1">
                    <div>• 标签传播算法</div>
                    <div>• 近线性时间复杂度</div>
                    <div>• 适合超大规模网络</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">📊 评估指标</h4>
              <div className="text-sm text-slate-700 space-y-3">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">模块度 (Modularity)</div>
                  <div className="text-xs space-y-1">
                    <div>• 衡量社区划分质量</div>
                    <div>• Q ∈ [-1, 1]，越大越好</div>
                    <div>• Q {">"} 0.3 通常表示明显的社区结构</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">覆盖率 (Coverage)</div>
                  <div className="text-xs space-y-1">
                    <div>• 社区内部边占总边的比例</div>
                    <div>• 越高表示社区越完整</div>
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">性能 (Performance)</div>
                  <div className="text-xs space-y-1">
                    <div>• 正确分类的节点对比例</div>
                    <div>• 需要已知真实社区结构</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-2xl">🎯</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">实际应用</div>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-800">
                  <div>
                    <div className="font-semibold mb-2">社交网络</div>
                    <ul className="text-xs space-y-1">
                      <li>• 兴趣小组识别</li>
                      <li>• 好友推荐</li>
                      <li>• 社群运营</li>
                    </ul>
                  </div>
                  <div>
                    <div className="font-semibold mb-2">生物网络</div>
                    <ul className="text-xs space-y-1">
                      <li>• 蛋白质功能模块</li>
                      <li>• 基因调控网络</li>
                      <li>• 代谢通路分析</li>
                    </ul>
                  </div>
                  <div>
                    <div className="font-semibold mb-2">推荐系统</div>
                    <ul className="text-xs space-y-1">
                      <li>• 用户分群</li>
                      <li>• 商品聚类</li>
                      <li>• 协同过滤</li>
                    </ul>
                  </div>
                  <div>
                    <div className="font-semibold mb-2">网络安全</div>
                    <ul className="text-xs space-y-1">
                      <li>• 僵尸网络检测</li>
                      <li>• 异常行为识别</li>
                      <li>• 攻击源追踪</li>
                    </ul>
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
          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                图的结构分析通过多个维度揭示网络的特性和节点的角色。
                这些分析方法相互补充，共同构成了理解复杂网络的完整工具箱。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">📊 四大分析维度</h3>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">1.</span>
                    <div>
                      <div className="font-semibold">度分析</div>
                      <div className="text-xs text-slate-500">节点连接数量，识别活跃节点</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">2.</span>
                    <div>
                      <div className="font-semibold">距离度量</div>
                      <div className="text-xs text-slate-500">最短路径、离心率、中心与边缘</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-600 font-bold">3.</span>
                    <div>
                      <div className="font-semibold">中心性</div>
                      <div className="text-xs text-slate-500">度/介数/紧密/特征向量中心性</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-pink-600 font-bold">4.</span>
                    <div>
                      <div className="font-semibold">社区</div>
                      <div className="text-xs text-slate-500">发现紧密连接的节点群体</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🎯 选择指南</h3>
                <div className="text-sm text-slate-700 space-y-3">
                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                    <div className="font-semibold text-blue-800 mb-1">识别关键节点</div>
                    <div className="text-xs">→ 度中心性、介数中心性</div>
                  </div>
                  <div className="p-3 bg-green-50 rounded border border-green-200">
                    <div className="font-semibold text-green-800 mb-1">优化传播路径</div>
                    <div className="text-xs">→ 紧密中心性、图距离</div>
                  </div>
                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                    <div className="font-semibold text-purple-800 mb-1">发现组织结构</div>
                    <div className="text-xs">→ 社区检测算法</div>
                  </div>
                  <div className="p-3 bg-pink-50 rounded border border-pink-200">
                    <div className="font-semibold text-pink-800 mb-1">识别瓶颈</div>
                    <div className="text-xs">→ 桥、介数中心性</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-4">💡 实践建议</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
                <div>
                  <div className="font-semibold mb-2">多维度分析</div>
                  <ul className="text-xs space-y-1">
                    <li>• 单一指标可能有偏差</li>
                    <li>• 结合多种中心性度量</li>
                    <li>• 交叉验证结果</li>
                  </ul>
                </div>
                <div>
                  <div className="font-semibold mb-2">可视化辅助</div>
                  <ul className="text-xs space-y-1">
                    <li>• 用颜色/大小编码度量值</li>
                    <li>• 观察空间分布模式</li>
                    <li>• 识别异常节点</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch16" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：连通性
          </Link>
          <Link 
            href="/book6/ch18" 
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors"
          >
            下一章：从图到矩阵 →
          </Link>
        </div>
      </main>
    </div>
  );
}
