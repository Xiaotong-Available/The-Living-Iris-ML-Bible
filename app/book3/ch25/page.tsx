import Link from 'next/link';
import StateVectorTransition from './components/StateVectorTransition';
import MatrixMultiplicationAnimation from './components/MatrixMultiplicationAnimation';
import MarkovChainWalker from './components/MarkovChainWalker';
import SteadyStateConvergenceEnhanced from './components/SteadyStateConvergenceEnhanced';
import VectorTrajectoryEnhanced from './components/VectorTrajectoryEnhanced';

export default function Chapter25() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第25章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">马尔可夫链</h1>
          <p className="text-2xl text-purple-100 mb-2">Markov Chain</p>
          <p className="text-purple-200">状态转移、稳态向量与概率演化。</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch24" 
            className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link 
            href="/book3/ch26" 
            className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold"
          >
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-purple-900 mb-3">📚 章节导读</h2>
          <p className="text-purple-800 leading-relaxed">
            马尔可夫链是研究随机过程的重要工具，广泛应用于物理、生物、经济等领域。
            本章通过矩阵运算揭示状态转移的数学本质，探索系统如何从任意初始状态收敛到稳态分布。
          </p>
        </div>

        <section className="mb-16" id="section-25-1">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            25.1 状态向量转换
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">转移矩阵与状态演化</h3>
            
            <div className="prose max-w-none">
              <p className="text-slate-700 leading-relaxed mb-4">
                马尔可夫链的核心是<strong>转移矩阵 T</strong>，它描述了系统在不同状态之间的转移概率。
                对于二维系统，转移矩阵的形式为：
              </p>

              <div className="bg-slate-50 p-6 rounded-lg mb-4">
                <div className="text-center font-mono text-lg">
                  T = [[0.7, 0.2], [0.3, 0.8]]
                </div>
                <p className="text-sm text-slate-600 mt-3">
                  其中 T<sub>ij</sub> 表示从状态 i 转移到状态 j 的概率
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 my-6">
                <div className="bg-blue-50 p-5 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-3">📊 矩阵元素含义</h4>
                  <ul className="text-sm text-slate-700 space-y-2">
                    <li>• <strong>T₁₁ = 0.7</strong>：状态1保持不变的概率</li>
                    <li>• <strong>T₁₂ = 0.2</strong>：从状态1转移到状态2的概率</li>
                    <li>• <strong>T₂₁ = 0.3</strong>：从状态2转移到状态1的概率</li>
                    <li>• <strong>T₂₂ = 0.8</strong>：状态2保持不变的概率</li>
                  </ul>
                </div>

                <div className="bg-green-50 p-5 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-3">✓ 概率守恒</h4>
                  <p className="text-sm text-slate-700 mb-2">
                    每列的概率和必须为1：
                  </p>
                  <ul className="text-sm text-slate-700 space-y-1">
                    <li>• 第1列：0.7 + 0.3 = 1.0</li>
                    <li>• 第2列：0.2 + 0.8 = 1.0</li>
                  </ul>
                  <p className="text-xs text-slate-600 mt-3 italic">
                    这确保了概率分布的完备性
                  </p>
                </div>
              </div>

              <h4 className="text-lg font-semibold text-slate-800 mt-6 mb-3">状态向量更新公式</h4>
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-5 rounded-lg">
                <div className="text-center font-mono text-lg mb-2">
                  π<sub>i+1</sub> = T · π<sub>i</sub>
                </div>
                <p className="text-sm text-slate-600 text-center">
                  下一时刻的状态分布 = 转移矩阵 × 当前状态分布
                </p>
              </div>

              <div className="bg-amber-50 p-5 rounded-lg mt-6">
                <h4 className="font-semibold text-amber-900 mb-2">📐 计算示例</h4>
                <p className="text-sm text-slate-700 mb-3">
                  给定初始状态向量 π<sub>i</sub> = [0.6, 0.4]<sup>T</sup>，计算下一时刻的状态：
                </p>
                <div className="bg-white p-4 rounded font-mono text-sm">
                  π<sub>i+1</sub> = [[0.7, 0.2], [0.3, 0.8]] × [0.6, 0.4]<sup>T</sup><br/>
                  <span className="ml-12">= [0.7×0.6 + 0.2×0.4, 0.3×0.6 + 0.8×0.4]<sup>T</sup></span><br/>
                  <span className="ml-12">= [0.50, 0.50]<sup>T</sup></span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg border-l-4 border-blue-500">
            <h3 className="text-lg font-bold text-blue-900 mb-3">💡 关键性质</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>迭代计算</strong>：通过反复应用转移矩阵，可以预测未来任意时刻的状态</li>
              <li>• <strong>矩阵幂</strong>：π<sub>i+2</sub> = T² · π<sub>i</sub> = T · T · π<sub>i</sub></li>
              <li>• <strong>概率保持</strong>：状态向量的元素和始终为1</li>
              <li>• <strong>线性变换</strong>：转移过程本质上是线性空间中的变换</li>
            </ul>
          </div>

          <div className="mt-8 space-y-8">
            <StateVectorTransition />
            
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border-l-4 border-indigo-500">
              <h3 className="text-lg font-bold text-indigo-900 mb-3">🎬 矩阵乘法过程动画</h3>
              <p className="text-sm text-slate-700 mb-4">
                深入理解转移矩阵与状态向量相乘的逐步计算过程
              </p>
            </div>
            <MatrixMultiplicationAnimation />
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-lg font-bold text-green-900 mb-3">🚶 离散状态跳转动画</h3>
              <p className="text-sm text-slate-700 mb-4">
                观察粒子在状态之间的随机跳转，体验马尔可夫链的离散演化过程
              </p>
            </div>
            <MarkovChainWalker />
          </div>
        </section>

        <section className="mb-16" id="section-25-2">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            25.2 稳态向量
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">收敛到稳态分布</h3>
            
            <div className="prose max-w-none">
              <p className="text-slate-700 leading-relaxed mb-4">
                无论初始状态如何，经过足够多次转移后，马尔可夫链通常会收敛到一个<strong>稳态向量</strong>（steady-state vector），
                此时系统的概率分布不再随时间变化。
              </p>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
                <h4 className="font-semibold text-purple-900 mb-3">🎯 稳态向量定义</h4>
                <div className="bg-white p-4 rounded-lg mb-3">
                  <div className="text-center font-mono text-lg">
                    T · π<sub>∞</sub> = π<sub>∞</sub>
                  </div>
                </div>
                <p className="text-sm text-slate-700">
                  稳态向量 π<sub>∞</sub> 是转移矩阵 T 的<strong>特征值为1的特征向量</strong>
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 my-6">
                <div className="bg-green-50 p-5 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-3">✅ 收敛条件</h4>
                  <ul className="text-sm text-slate-700 space-y-2">
                    <li>• <strong>不可约</strong>：任意两个状态之间可以相互到达</li>
                    <li>• <strong>非周期</strong>：系统不会陷入周期性循环</li>
                    <li>• <strong>正则</strong>：转移矩阵的某个幂次所有元素都大于0</li>
                  </ul>
                </div>

                <div className="bg-amber-50 p-5 rounded-lg">
                  <h4 className="font-semibold text-amber-900 mb-3">⏱️ 收敛速度</h4>
                  <p className="text-sm text-slate-700 mb-3">
                    收敛速度取决于转移矩阵的第二大特征值：
                  </p>
                  <ul className="text-sm text-slate-700 space-y-1">
                    <li>• λ₂越接近0，收敛越快</li>
                    <li>• λ₂越接近1，收敛越慢</li>
                  </ul>
                </div>
              </div>

              <h4 className="text-lg font-semibold text-slate-800 mt-6 mb-3">多种初始状态的演化</h4>
              <div className="bg-slate-50 p-5 rounded-lg">
                <p className="text-sm text-slate-700 mb-3">
                  通过观察从不同初始状态（如[1,0]、[0.8,0.2]、[0.5,0.5]、[0.2,0.8]、[0,1]）出发的演化轨迹，
                  可以验证它们最终都收敛到相同的稳态分布。
                </p>
                <div className="bg-white p-4 rounded font-mono text-sm text-center">
                  π<sub>∞</sub> ≈ [0.4, 0.6]<sup>T</sup>
                </div>
                <p className="text-xs text-slate-600 mt-3 text-center italic">
                  对于本章的转移矩阵 T = [[0.7, 0.2], [0.3, 0.8]]
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-l-4 border-green-500">
            <h3 className="text-lg font-bold text-green-900 mb-3">🔍 实际应用</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>PageRank算法</strong>：Google搜索引擎的网页排名</li>
              <li>• <strong>天气预测</strong>：晴天/雨天的长期概率分布</li>
              <li>• <strong>基因演化</strong>：种群基因频率的稳定状态</li>
              <li>• <strong>经济模型</strong>：市场份额的长期分布</li>
            </ul>
          </div>

          <div className="mt-8">
            <SteadyStateConvergenceEnhanced />
          </div>
        </section>

        <section className="mb-16" id="section-25-3">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            25.3 状态向量连续变化
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">二维空间中的轨迹可视化</h3>
            
            <div className="prose max-w-none">
              <p className="text-slate-700 leading-relaxed mb-4">
                将状态向量视为二维平面上的点，可以直观地观察转移过程如何改变概率分布。
                通过绘制向量的演化轨迹，我们能够理解系统的几何特性。
              </p>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
                <h4 className="font-semibold text-indigo-900 mb-3">🎨 可视化要素</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded">
                    <h5 className="font-semibold text-slate-800 mb-2 text-sm">向量表示</h5>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• 从原点出发的箭头</li>
                      <li>• 长度代表概率幅度</li>
                      <li>• 方向代表状态组合</li>
                    </ul>
                  </div>
                  <div className="bg-white p-4 rounded">
                    <h5 className="font-semibold text-slate-800 mb-2 text-sm">参考线</h5>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• 对角线 y = 1 - x（等概率线）</li>
                      <li>• 单位圆（归一化向量）</li>
                      <li>• 坐标轴（基向量方向）</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 my-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2 text-sm">初始向量</h4>
                  <p className="text-xs text-slate-700">
                    不同颜色表示不同初始状态，从11个等间隔分布开始
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2 text-sm">演化轨迹</h4>
                  <p className="text-xs text-slate-700">
                    彩虹色渐变表示时间进程，从初始状态到稳态
                  </p>
                </div>
                <div className="bg-pink-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-pink-900 mb-2 text-sm">收敛点</h4>
                  <p className="text-xs text-slate-700">
                    所有轨迹最终指向同一个稳态向量位置
                  </p>
                </div>
              </div>

              <div className="bg-amber-50 p-5 rounded-lg mt-6">
                <h4 className="font-semibold text-amber-900 mb-3">📊 几何解释</h4>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>向量归一化</strong>：除以模长后落在单位圆上</li>
                  <li>• <strong>线性变换</strong>：转移矩阵对向量进行旋转和缩放</li>
                  <li>• <strong>不动点</strong>：稳态向量是变换的不动点</li>
                  <li>• <strong>吸引子</strong>：所有轨迹都被稳态向量吸引</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg border-l-4 border-rose-500">
            <h3 className="text-lg font-bold text-rose-900 mb-3">⚡ 动力学特性</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>等距收缩</strong>：远离稳态的向量以几何级数接近</li>
              <li>• <strong>方向保持</strong>：特征向量方向的向量保持不变</li>
              <li>• <strong>混合时间</strong>：达到接近稳态所需的步数</li>
              <li>• <strong>可逆性</strong>：满足详细平衡条件的特殊情况</li>
            </ul>
          </div>

          <div className="mt-8">
            <VectorTrajectoryEnhanced />
          </div>
        </section>

        <section className="mb-16" id="summary">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 p-8 rounded-xl shadow-sm">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-lg font-bold text-purple-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🎯</span>
                  核心概念
                </h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>转移矩阵</strong>：描述状态间转移概率的随机矩阵</li>
                  <li>• <strong>状态向量</strong>：系统在各状态的概率分布</li>
                  <li>• <strong>稳态向量</strong>：特征值为1的特征向量</li>
                  <li>• <strong>马尔可夫性质</strong>：未来只依赖于现在，与过去无关</li>
                  <li>• <strong>遍历性</strong>：任意状态可相互到达</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-lg font-bold text-indigo-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">📐</span>
                  关键公式
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-slate-50 p-3 rounded">
                    <div className="font-semibold text-slate-800 mb-1">状态更新</div>
                    <div className="font-mono text-xs">π<sub>i+1</sub> = T · π<sub>i</sub></div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded">
                    <div className="font-semibold text-slate-800 mb-1">多步转移</div>
                    <div className="font-mono text-xs">π<sub>i+n</sub> = T<sup>n</sup> · π<sub>i</sub></div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded">
                    <div className="font-semibold text-slate-800 mb-1">稳态条件</div>
                    <div className="font-mono text-xs">T · π<sub>∞</sub> = π<sub>∞</sub></div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded">
                    <div className="font-semibold text-slate-800 mb-1">概率守恒</div>
                    <div className="font-mono text-xs">Σ π<sub>i</sub> = 1</div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🔬</span>
                  几何直观
                </h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>向量空间</strong>：状态向量位于概率单纯形中</li>
                  <li>• <strong>线性变换</strong>：转移矩阵作用是线性映射</li>
                  <li>• <strong>特征向量</strong>：稳态向量对应特征值1</li>
                  <li>• <strong>收敛轨迹</strong>：所有路径指向同一不动点</li>
                  <li>• <strong>吸引盆</strong>：整个状态空间都收敛到稳态</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-lg font-bold text-cyan-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">💼</span>
                  实际应用
                </h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>搜索引擎</strong>：PageRank网页排名算法</li>
                  <li>• <strong>推荐系统</strong>：用户行为预测</li>
                  <li>• <strong>生物学</strong>：种群遗传模型</li>
                  <li>• <strong>物理学</strong>：统计力学中的状态演化</li>
                  <li>• <strong>金融</strong>：信用评级转移矩阵</li>
                  <li>• <strong>自然语言</strong>：文本生成和语音识别</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-purple-100 to-indigo-100 p-5 rounded-lg">
              <h3 className="font-bold text-purple-900 mb-3 flex items-center gap-2">
                <span className="text-xl">🔗</span>
                与前章联系
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong>第23章</strong>介绍了线性方程组和矩阵逆，为理解转移矩阵提供了基础；
                <strong>第24章</strong>讲解了最小二乘法和回归分析，这些都是线性变换的应用。
                本章的马尔可夫链将这些概念推广到<strong>随机过程</strong>，展示了概率论与线性代数的深刻结合。
                转移矩阵的迭代过程本质上是<strong>矩阵幂运算</strong>，而稳态向量的求解归结为<strong>特征值问题</strong>。
              </p>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch24" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← 上一章：线性回归
          </Link>
          <Link 
            href="/book3/ch26" 
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg font-semibold transition-all"
          >
            下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
