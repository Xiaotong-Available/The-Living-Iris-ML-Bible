'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const PageRankDemo = dynamic(() => import('@/components/book6/PageRankDemo'), { ssr: false });

export default function Chapter24() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 24: PageRank算法</h1>
          <p className="text-xl text-purple-100">
            用网络图中页面之间链接关系衡量其重要性和排名
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-purple-100">
            <span>🔗 有向图</span>
            <span>•</span>
            <span>📊 转移矩阵</span>
            <span>•</span>
            <span>🔄 幂迭代</span>
            <span>•</span>
            <span>⭐ 网页排名</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-12 border border-purple-200">
          <h2 className="text-2xl font-bold text-purple-900 mb-4">PageRank：互联网的民主</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              <strong>PageRank算法</strong>由Google创始人Larry Page和Sergey Brin于1996年提出，
              革命性地改变了搜索引擎的工作方式。
              它将互联网视为一个巨大的有向图，每个网页是节点，链接是有向边。
            </p>
            <p className="text-slate-600 leading-relaxed">
              PageRank的核心思想：一个网页的重要性不仅取决于有多少网页链接到它（数量假设），
              更取决于链接它的网页本身有多重要（质量假设）。
              这种"民主投票"机制通过幂迭代找到稳态分布，量化每个网页的重要性。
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
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              24.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">从有向图到转移矩阵</h2>
              <p className="text-slate-500">邻接矩阵与转移矩阵的构造</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              将互联网建模为有向图：节点代表网页，有向边代表超链接。
              <strong>邻接矩阵A</strong>描述连接关系，
              <strong>转移矩阵T</strong>则将其转化为概率转移，
              每列元素之和为1，表示从某节点跳转到其他节点的概率分布。
            </p>
          </div>

          <PageRankDemo />

          <div className="mt-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📐 从邻接矩阵到转移矩阵</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-2 text-sm">步骤1：行求和</div>
                <div className="text-xs text-slate-700">
                  计算每个节点的出度（从该节点出发的边数）
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-cyan-700 mb-2 text-sm">步骤2：归一化</div>
                <div className="text-xs text-slate-700">
                  邻接矩阵每行除以对应出度
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-2 text-sm">步骤3：转置</div>
                <div className="text-xs text-slate-700">
                  转置得到转移矩阵T，每列和为1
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
              24.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">PageRank的两个基本假设</h2>
              <p className="text-slate-500">数量假设与质量假设</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              PageRank算法基于两个核心假设：
              <strong>数量假设</strong>认为被更多网页链接的页面更重要；
              <strong>质量假设</strong>认为高质量页面的链接传递更多权重。
              这两个假设结合，形成了一个自洽的排名系统。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">🔢 数量假设</h4>
              <div className="space-y-3 text-sm text-slate-700">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-1 text-sm">入度越高越重要</div>
                  <div className="text-xs">
                    如果一个页面被很多其他页面链接，说明它可能包含有价值的信息
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-pink-700 mb-1 text-sm">示例</div>
                  <div className="text-xs">
                    维基百科首页被数百万页面链接，自然很重要
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-4">⭐ 质量假设</h4>
              <div className="space-y-3 text-sm text-slate-700">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-1 text-sm">权威传递</div>
                  <div className="text-xs">
                    被高排名页面链接比被低排名页面链接更有价值
                  </div>
                </div>
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-cyan-700 mb-1 text-sm">示例</div>
                  <div className="text-xs">
                    被《纽约时报》链接比被个人博客链接更能提升排名
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-6 border border-yellow-200">
            <h4 className="font-bold text-yellow-800 mb-4">🔄 数学表达：Tr = r</h4>
            <div className="text-center mb-4">
              <div className="font-mono text-xl p-4 bg-white rounded border inline-block">
                r<sub>i</sub> = Σ<sub>j</sub> T<sub>ij</sub> r<sub>j</sub>
              </div>
            </div>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="p-3 bg-white rounded border text-xs">
                <strong>意义</strong>：节点i的PageRank值等于所有指向它的节点j传递来的权重之和
              </div>
              <div className="p-3 bg-white rounded border text-xs">
                <strong>稳态</strong>：这是一个特征值问题，r是特征值λ=1对应的特征向量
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
              24.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">幂迭代与修正</h2>
              <p className="text-slate-500">迭代求解与阻尼系数</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong>幂迭代（Power Iteration）</strong>是求解PageRank的常用方法。
              从均匀分布开始，反复应用转移矩阵，直到收敛到稳态分布。
              为了解决陷阱节点、排他性循环等问题，引入<strong>阻尼系数d=0.85</strong>，
              表示有85%概率按链接跳转，15%概率随机跳到任意页面。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="font-bold text-slate-800 mb-4">🔄 标准幂迭代</h4>
              <div className="text-center mb-4">
                <div className="font-mono text-lg p-3 bg-slate-50 rounded border">
                  r<sup>(t+1)</sup> = T · r<sup>(t)</sup>
                </div>
              </div>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="p-3 bg-blue-50 rounded border border-blue-200 text-xs">
                  <strong>步骤</strong>：
                  <div>1. 初始化：r<sup>(0)</sup> = [1/n, ..., 1/n]</div>
                  <div>2. 迭代：r<sup>(t+1)</sup> = T · r<sup>(t)</sup></div>
                  <div>3. 归一化：使||r||<sub>1</sub> = 1</div>
                  <div>4. 收敛检测：||r<sup>(t+1)</sup> - r<sup>(t)</sup>|| &lt; ε</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
              <h4 className="font-bold text-purple-800 mb-4">✨ 修正幂迭代</h4>
              <div className="text-center mb-4">
                <div className="font-mono text-sm p-3 bg-purple-50 rounded border">
                  r<sup>(t+1)</sup> = d · T · r<sup>(t)</sup> + (1-d)/n · <strong>1</strong>
                </div>
              </div>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="p-3 bg-purple-50 rounded border border-purple-200 text-xs">
                  <strong>解决的问题</strong>：
                  <div>• 陷阱节点（悬挂节点）：无出边</div>
                  <div>• 排他性循环：封闭循环困住权重</div>
                  <div>• 分隔子图：不连通的子图</div>
                </div>
                <div className="p-3 bg-orange-50 rounded border border-orange-200 text-xs">
                  <strong>阻尼系数d</strong>：通常取0.85，表示85%按链接走，15%随机跳
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-200">
            <h4 className="font-bold text-red-800 mb-4">⚠️ 标准幂迭代的失效情况</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-red-700 mb-2 text-sm">陷阱节点</div>
                <div className="text-xs text-slate-700">
                  没有出链接的节点（如被删除边e→a后的节点e），
                  导致PageRank值流失，无法收敛
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-orange-700 mb-2 text-sm">排他性循环</div>
                <div className="text-xs text-slate-700">
                  完全封闭的循环，PageRank值在循环内部传递，
                  无法分配给循环外的节点
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-yellow-700 mb-2 text-sm">分隔子图</div>
                <div className="text-xs text-slate-700">
                  图不连通，各子图独立收敛，
                  无法在全局达到一致的PageRank分配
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
          <div className="bg-gradient-to-br from-slate-50 to-purple-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本章介绍了<strong>PageRank算法</strong>，
                Google搜索引擎的核心技术之一。
                它将互联网视为有向图，通过分析链接结构量化网页重要性。
                PageRank的核心是数量假设和质量假设，
                数学上表现为转移矩阵的特征向量问题。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🔄 算法流程</h3>
                <div className="space-y-2 text-sm">
                  {[
                    { step: '1', title: '建模有向图', desc: '节点=网页，边=链接' },
                    { step: '2', title: '邻接矩阵A', desc: 'A[i][j]=1表示i→j' },
                    { step: '3', title: '转移矩阵T', desc: '归一化+转置' },
                    { step: '4', title: '幂迭代', desc: 'r = T·r' },
                    { step: '5', title: '修正（可选）', desc: 'r = d·T·r + (1-d)/n' },
                    { step: '6', title: '排名', desc: '按PageRank值排序' },
                  ].map(({ step, title, desc }) => (
                    <div key={step} className="p-3 bg-purple-50 rounded border border-purple-200">
                      <div className="flex items-start gap-2">
                        <div className="w-6 h-6 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {step}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-purple-700 text-xs">{title}</div>
                          <div className="text-xs text-slate-600">{desc}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">💡 关键概念</h3>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                    <div className="font-semibold text-blue-700 mb-1 text-sm">转移矩阵</div>
                    <div className="text-xs text-slate-700">
                      每列元素之和为1，表示概率转移
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded border border-green-200">
                    <div className="font-semibold text-green-700 mb-1 text-sm">稳态分布</div>
                    <div className="text-xs text-slate-700">
                      Tr = r，马尔可夫链的平稳分布
                    </div>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                    <div className="font-semibold text-purple-700 mb-1 text-sm">特征值问题</div>
                    <div className="text-xs text-slate-700">
                      r是λ=1对应的特征向量
                    </div>
                  </div>
                  
                  <div className="p-3 bg-orange-50 rounded border border-orange-200">
                    <div className="font-semibold text-orange-700 mb-1 text-sm">阻尼系数</div>
                    <div className="text-xs text-slate-700">
                      d=0.85，解决陷阱节点等问题
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <h3 className="font-bold text-purple-900 mb-4 text-center text-xl">
                🌐 PageRank：图论 + 线性代数 + 马尔可夫链 🌐
              </h3>
              <div className="text-slate-800 space-y-2 text-center">
                <p className="text-lg">一个算法改变互联网</p>
                <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-purple-700 mb-1">图论</div>
                    <div className="text-xs text-slate-600">
                      有向图、邻接矩阵
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-pink-700 mb-1">线性代数</div>
                    <div className="text-xs text-slate-600">
                      特征值、幂迭代
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-blue-700 mb-1">概率论</div>
                    <div className="text-xs text-slate-600">
                      马尔可夫链、稳态分布
                    </div>
                  </div>
                </div>
                <p className="text-base font-semibold text-purple-700 mt-4">
                  从6个网页到数十亿网页，PageRank让搜索引擎成为可能
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch23" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：数据聚类
          </Link>
          <Link 
            href="/book6" 
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors"
          >
            返回目录
          </Link>
        </div>
      </main>
    </div>
  );
}
