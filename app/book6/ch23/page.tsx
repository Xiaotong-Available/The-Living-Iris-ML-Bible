'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const SpectralClusteringDemo = dynamic(() => import('@/components/book6/SpectralClusteringDemo'), { ssr: false });

export default function Chapter23() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 23: 数据聚类</h1>
          <p className="text-xl text-indigo-100">
            用谱聚类完成数据聚类
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-indigo-100">
            <span>📊 谱聚类</span>
            <span>•</span>
            <span>🔗 图论基础</span>
            <span>•</span>
            <span>🎯 非凸簇</span>
            <span>•</span>
            <span>✨ 拉普拉斯谱</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 mb-12 border border-indigo-200">
          <h2 className="text-2xl font-bold text-indigo-900 mb-4">谱聚类：图论遇见聚类算法</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              <strong>谱聚类（Spectral Clustering）</strong>是一种基于图论的聚类算法。
              它将数据点视为图中的节点，通过相似度构造边，
              然后对图的拉普拉斯矩阵进行谱分解，
              在低维谱空间中完成聚类。
            </p>
            <p className="text-slate-600 leading-relaxed">
              谱聚类的最大优势是能够发现任意形状的簇（包括非凸簇），
              这是传统K-means等基于距离的算法难以做到的。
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
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              23
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">谱聚类完整流程</h2>
              <p className="text-slate-500">从距离矩阵到拉普拉斯谱分解</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              谱聚类算法包含7个关键步骤：
              <strong>原始数据</strong> →
              <strong>距离矩阵D</strong> →
              <strong>相似度矩阵S</strong> →
              <strong>无向图G</strong> →
              <strong>拉普拉斯矩阵L</strong> →
              <strong>特征值分解</strong> →
              <strong>聚类结果</strong>。
              每一步都将数据的结构信息进一步提炼。
            </p>
          </div>

          <SpectralClusteringDemo />

          <div className="mt-8 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🔑 算法核心思想</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-orange-700 mb-2">1. 图的视角</div>
                  <div className="text-sm text-slate-700">
                    将聚类问题转化为图分割问题。
                    相似的点在图中通过高权重边连接，
                    聚类等价于切断低权重边。
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-2">2. 谱的视角</div>
                  <div className="text-sm text-slate-700">
                    拉普拉斯矩阵的特征向量编码了图的结构。
                    低频特征向量（小特征值对应）揭示了簇的边界。
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">3. 降维的视角</div>
                  <div className="text-sm text-slate-700">
                    特征向量构成新的特征空间。
                    在这个低维空间中，原本复杂的簇结构变得简单，
                    易于用传统方法（如K-means）分离。
                  </div>
                </div>
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-2">4. 连通性的视角</div>
                  <div className="text-sm text-slate-700">
                    通过图的连通性而非欧氏距离判断相似性。
                    即使两点距离较远，只要通过高相似度路径连接，
                    也可能被聚为一类。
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
          <div className="bg-gradient-to-br from-slate-50 to-indigo-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">算法细节解析</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">📏 距离 → 相似度</h3>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                    <div className="font-semibold text-blue-700 mb-2">欧氏距离</div>
                    <div className="font-mono text-xs mb-1">
                      d<sub>ij</sub> = ||x<sub>i</sub> - x<sub>j</sub>||<sub>2</sub>
                    </div>
                    <div className="text-xs text-slate-600">
                      计算所有点对之间的距离
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded border border-green-200">
                    <div className="font-semibold text-green-700 mb-2">高斯核函数</div>
                    <div className="font-mono text-xs mb-1">
                      s<sub>ij</sub> = exp(-d<sub>ij</sub>² / 2σ²)
                    </div>
                    <div className="text-xs text-slate-600">
                      距离越近，相似度越高（→1）<br/>
                      距离越远，相似度越低（→0）
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🔄 图 → 拉普拉斯矩阵</h3>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                    <div className="font-semibold text-purple-700 mb-2">度矩阵 G</div>
                    <div className="font-mono text-xs mb-1">
                      G = diag(S · <strong>1</strong>)
                    </div>
                    <div className="text-xs text-slate-600">
                      对角矩阵，G[i][i] = Σ s<sub>ij</sub>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-red-50 rounded border border-red-200">
                    <div className="font-semibold text-red-700 mb-2">归一化拉普拉斯</div>
                    <div className="font-mono text-xs mb-1">
                      L = G<sup>-1/2</sup>(G - S)G<sup>-1/2</sup>
                    </div>
                    <div className="text-xs text-slate-600">
                      = I - G<sup>-1/2</sup>SG<sup>-1/2</sup><br/>
                      归一化消除度数不平衡
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-6 border border-yellow-200">
              <h3 className="font-bold text-yellow-900 mb-4 text-center">
                ✨ 特征值分解：揭示图的谱结构 ✨
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-yellow-700 mb-2 text-sm">特征值 λ</div>
                  <div className="text-xs text-slate-700 space-y-1">
                    <div>• λ₁ = 0（最小）</div>
                    <div>• λ₂ 代数连通度</div>
                    <div>• 特征值越小，对应簇的信息越强</div>
                  </div>
                </div>
                
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-amber-700 mb-2 text-sm">特征向量 v</div>
                  <div className="text-xs text-slate-700 space-y-1">
                    <div>• v₁ 常向量 [1,1,...,1]</div>
                    <div>• v₂ Fiedler向量</div>
                    <div>• 取前k个特征向量投影</div>
                  </div>
                </div>
                
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-orange-700 mb-2 text-sm">聚类</div>
                  <div className="text-xs text-slate-700 space-y-1">
                    <div>• 在谱空间中用K-means</div>
                    <div>• 簇的边界变得线性可分</div>
                    <div>• 原空间非凸 → 谱空间凸</div>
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
          <div className="bg-gradient-to-br from-slate-50 to-purple-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">本章小结</h2>
            
            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本章介绍了<strong>谱聚类（Spectral Clustering）</strong>，
                一种基于图论的强大聚类算法。
                它将聚类问题转化为图分割问题，
                通过拉普拉斯矩阵的谱分解揭示数据的簇结构。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">🔄 算法流程回顾</h3>
                <div className="space-y-2 text-sm">
                  {[
                    { step: '1', title: '计算距离矩阵D', desc: '欧氏距离 d_ij' },
                    { step: '2', title: '构造相似度矩阵S', desc: '高斯核 s_ij = exp(-d²/2σ²)' },
                    { step: '3', title: '绘制无向图G', desc: 'S作为邻接矩阵' },
                    { step: '4', title: '计算度矩阵G', desc: 'G = diag(S·1)' },
                    { step: '5', title: '拉普拉斯矩阵L', desc: 'L = G^(-1/2)(G-S)G^(-1/2)' },
                    { step: '6', title: '特征值分解', desc: 'L = VΛV^(-1)' },
                    { step: '7', title: '聚类', desc: '在谱空间中用K-means' },
                  ].map(({ step, title, desc }) => (
                    <div key={step} className="p-3 bg-indigo-50 rounded border border-indigo-200">
                      <div className="flex items-start gap-2">
                        <div className="w-6 h-6 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {step}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-indigo-700 text-xs">{title}</div>
                          <div className="text-xs text-slate-600">{desc}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4">💡 关键洞察</h3>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                    <div className="font-semibold text-blue-700 mb-1 text-sm">图论视角</div>
                    <div className="text-xs text-slate-700">
                      聚类 = 图分割，切断低权重边
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded border border-green-200">
                    <div className="font-semibold text-green-700 mb-1 text-sm">谱分析视角</div>
                    <div className="text-xs text-slate-700">
                      特征向量编码图结构，低频特征向量揭示簇
                    </div>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                    <div className="font-semibold text-purple-700 mb-1 text-sm">降维视角</div>
                    <div className="text-xs text-slate-700">
                      谱空间中非凸簇变凸，简化聚类任务
                    </div>
                  </div>
                  
                  <div className="p-3 bg-orange-50 rounded border border-orange-200">
                    <div className="font-semibold text-orange-700 mb-1 text-sm">连通性视角</div>
                    <div className="text-xs text-slate-700">
                      基于图连接而非欧氏距离，发现任意形状簇
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <h3 className="font-bold text-indigo-900 mb-4 text-center text-xl">
                🌉 图论 + 线性代数 + 聚类 = 谱聚类 🌉
              </h3>
              <div className="text-slate-800 space-y-2 text-center">
                <p className="text-lg">将三大数学工具完美融合</p>
                <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-indigo-700 mb-1">图论</div>
                    <div className="text-xs text-slate-600">
                      节点、边、连通性
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-purple-700 mb-1">线性代数</div>
                    <div className="text-xs text-slate-600">
                      拉普拉斯矩阵、特征分解
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-bold text-blue-700 mb-1">机器学习</div>
                    <div className="text-xs text-slate-600">
                      无监督学习、聚类
                    </div>
                  </div>
                </div>
                <p className="text-base font-semibold text-indigo-700 mt-4">
                  谱聚类：能发现任意形状簇的强大算法
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/book6/ch22" 
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            ← 上一章：树
          </Link>
          <Link 
            href="/book6" 
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors"
          >
            返回目录
          </Link>
        </div>
      </main>
    </div>
  );
}
