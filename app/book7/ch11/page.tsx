'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const SVMPrincipleDemo = dynamic(() => import('@/components/book7/SVMPrincipleDemo'), { ssr: false });
const HardMarginVisualizer = dynamic(() => import('@/components/book7/HardMarginVisualizer'), { ssr: false });
const OptimizationVisualizer = dynamic(() => import('@/components/book7/OptimizationVisualizerV2'), { ssr: false });
const BinaryClassificationDemo = dynamic(() => import('@/components/book7/BinaryClassificationDemo'), { ssr: false });
const SoftMarginEnhanced = dynamic(() => import('@/components/book7/SoftMarginEnhanced'), { ssr: false });
const KernelTrickVisualization = dynamic(() => import('@/components/book7/KernelTrickVisualization'), { ssr: false });

export default function Chapter11() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 11: 支持向量机</h1>
          <p className="text-xl text-blue-100">Support Vector Machine</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="/book7/ch10" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="/book7/ch12" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="max-w-4xl">
          {/* 本章概要 */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
            <p className="text-blue-900 font-semibold mb-3 text-lg">📖 本章概要</p>
            <p className="text-blue-800 text-base leading-relaxed">
              支持向量机（SVM）是一种强大的监督学习算法，用于分类和回归问题。
              SVM的核心思想是找到一个<strong>最优超平面</strong>，该超平面具有<strong>最大间隔</strong>，
              即离最近的数据点（支持向量）的距离最大。本章介绍硬间隔、软间隔、核技巧等核心概念。
            </p>
          </div>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 11.1 支持向量机原理 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
                11.1
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">支持向量机原理</h2>
                <p className="text-slate-500">皮划艇比喻、支持向量、间隔最大化</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                想象一片湖面左右散布着红色和蓝色礁石，游戏规则是：皮划艇以直线路径穿越水道，
                保证船身恰好紧贴礁石。寻找一条路径，让该路径通过的皮划艇<strong>宽度最大</strong>。
                这就是SVM的核心思想——<strong>间隔最大化</strong>。
              </p>
            </div>

            <SVMPrincipleDemo />

            <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-l-4 border-blue-500">
              <p className="text-blue-900 font-semibold mb-2">💡 核心概念</p>
              <div className="text-sm text-blue-800 space-y-1">
                <div>• <strong>支持向量：</strong>离决策边界最近的数据点，用黑圈标注</div>
                <div>• <strong>决策边界：</strong>分离两类数据的超平面，wᵀx + b = 0</div>
                <div>• <strong>间隔：</strong>两条虚线之间的宽度，间隔越大泛化能力越强</div>
                <div>• <strong>优化目标：</strong>最大化间隔宽度，同时正确分类所有数据</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 11.2 硬间隔 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-700 rounded-xl font-bold text-lg">
                11.2
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">硬间隔：处理线性可分</h2>
                <p className="text-slate-500">决策边界、支持向量、间隔宽度公式</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                硬间隔SVM用于处理<strong>线性可分</strong>数据。决策边界定义为 f(x) = wᵀx + b = 0，
                其中w为法向量（梯度向量），b为截距。间隔宽度为 2/||w||。
                硬间隔要求<strong>所有数据点</strong>都在间隔外，即 y(wᵀx + b) ≥ 1。
              </p>
            </div>

            <HardMarginVisualizer />

            <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-l-4 border-green-500">
              <p className="text-green-900 font-semibold mb-2">📐 关键公式</p>
              <div className="text-sm text-green-800 space-y-2">
                <div>• <strong>决策边界：</strong>wᵀx + b = 0</div>
                <div>• <strong>间隔边界：</strong>wᵀx + b = ±1</div>
                <div>• <strong>间隔宽度：</strong>2/||w||，其中||w|| = √(w₁² + w₂² + ... + wₐ²)</div>
                <div>• <strong>点到超平面距离：</strong>d = |wᵀx + b| / ||w||</div>
                <div>• <strong>支持向量条件：</strong>y(wᵀx + b) = 1</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 11.3 优化问题 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
                11.3
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">构造优化问题</h2>
                <p className="text-slate-500">拉格朗日函数、对偶问题</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                SVM的优化目标是<strong>最大化间隔宽度</strong>，等价于<strong>最小化||w||²</strong>。
                本节利用<strong>拉格朗日乘子法</strong>（method of Lagrange multipliers）构造并求解支持向量机优化问题。
                完整推导涉及13个步骤（公式22-35），包括<strong>原始问题→拉格朗日函数→偏导→对偶问题→格拉姆矩阵→决策边界</strong>。
              </p>
            </div>

            <OptimizationVisualizer />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 11.4 硬间隔二分类实例 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
                11.4
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">支持向量机处理二分类问题</h2>
                <p className="text-slate-500">实例：20样本数据、决策边界推导、支持向量影响</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                本节利用<strong>具体实例</strong>介绍如何实现硬间隔支持向量机进行预测分类。
                图10展示为20个样本数据，容易发现，它们可以被一条直线完美分开。
                下面利用支持向量机<strong>进行预测分类</strong>。
              </p>
            </div>

            <BinaryClassificationDemo />
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 11.5 软间隔 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
                11.5
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">软间隔</h2>
                <p className="text-slate-500">松弛变量、惩罚因子、处理线性不可分</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                实践中，数据往往<strong>线性不可分</strong>。软间隔允许部分数据点侵入间隔，
                甚至被误分类。引入<strong>松弛变量ξ<sub>i</sub></strong>和<strong>惩罚因子C</strong>，
                平衡间隔最大化和误分类惩罚。
              </p>
            </div>

            <SoftMarginEnhanced />

            <div className="mt-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4 border-l-4 border-orange-500">
              <p className="text-orange-900 font-semibold mb-2">📊 软间隔公式</p>
              <div className="text-sm text-orange-800 space-y-2">
                <div>• <strong>优化目标：</strong>min<sub>w,b,ξ</sub> ½||w||² + C·Σξ<sub>i</sub></div>
                <div>• <strong>约束条件：</strong>y<sub>i</sub>(wᵀx<sub>i</sub> + b) ≥ 1 - ξ<sub>i</sub>, ξ<sub>i</sub> ≥ 0</div>
                <div>• <strong>松弛变量：</strong>ξ<sub>i</sub> = 0（正确分类），0 {`<`} ξ<sub>i</sub> {`<`} 1（在间隔内），ξ<sub>i</sub> ≥ 1（误分类）</div>
                <div>• <strong>惩罚因子：</strong>C大→接近硬间隔，C小→更宽松</div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-slate-400">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>

          {/* 核技巧 */}
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
                11.6
              </span>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">核技巧</h2>
                <p className="text-slate-500">升维映射、核函数、处理非线性问题</p>
              </div>
            </div>

            <div className="prose prose-slate max-w-none mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                核技巧将数据映射到<strong>高维特征空间</strong>，使原本线性不可分的数据变得线性可分。
                关键是：无需显式计算高维映射φ(x)，只需计算<strong>核函数K(x, x') = ⟨φ(x), φ(x')⟩</strong>。
              </p>
            </div>

            <KernelTrickVisualization />

            <div className="mt-6 bg-white rounded-xl p-6 border-2 border-pink-200">
              <h5 className="text-lg font-bold text-pink-900 mb-4">常用核函数</h5>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-pink-50 rounded-lg p-4">
                  <div className="font-semibold text-pink-900 mb-2">线性核（Linear Kernel）</div>
                  <div className="font-mono text-slate-800 bg-white p-2 rounded text-xs mb-2">
                    K(x, x') = x · x'
                  </div>
                  <div className="text-slate-700 text-xs">
                    • 相当于原始空间<br/>
                    • 适用于线性可分问题<br/>
                    • 计算效率最高
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-semibold text-purple-900 mb-2">多项式核（Polynomial Kernel）</div>
                  <div className="font-mono text-slate-800 bg-white p-2 rounded text-xs mb-2">
                    K(x, x') = (x · x' + c)ᵈ
                  </div>
                  <div className="text-slate-700 text-xs">
                    • d为多项式阶数<br/>
                    • c为常数项<br/>
                    • 适用于曲线边界
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-semibold text-blue-900 mb-2">RBF核（Radial Basis Function）</div>
                  <div className="font-mono text-slate-800 bg-white p-2 rounded text-xs mb-2">
                    K(x, x') = exp(-γ||x - x'||²)
                  </div>
                  <div className="text-slate-700 text-xs">
                    • 也称高斯核<br/>
                    • γ控制核宽度<br/>
                    • 最常用的核函数
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-semibold text-green-900 mb-2">Sigmoid核</div>
                  <div className="font-mono text-slate-800 bg-white p-2 rounded text-xs mb-2">
                    K(x, x') = tanh(αx·x' + c)
                  </div>
                  <div className="text-slate-700 text-xs">
                    • 类似神经网络激活函数<br/>
                    • α和c为参数<br/>
                    • 较少使用
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-4 border-l-4 border-pink-500">
              <p className="text-pink-900 font-semibold mb-2">🚀 核技巧优势</p>
              <div className="text-sm text-pink-800 space-y-1">
                <div>• <strong>无需显式映射：</strong>只计算内积，避免高维计算</div>
                <div>• <strong>处理非线性：</strong>在高维空间中线性可分</div>
                <div>• <strong>灵活选择：</strong>根据问题选择合适的核函数</div>
                <div>• <strong>理论保证：</strong>Mercer定理保证核函数的有效性</div>
              </div>
            </div>
          </section>

          {/* sklearn实现 */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl p-6 border-2 border-slate-200">
              <h5 className="text-lg font-bold text-slate-900 mb-4">🛠️ sklearn实现</h5>
              
              <div className="bg-slate-800 rounded-lg p-4 font-mono text-sm text-green-400">
                <div className="text-slate-400"># 导入SVM分类器</div>
                <div>from sklearn.svm import SVC</div>
                <div className="mt-2 text-slate-400"># 创建SVM模型</div>
                <div>svm_linear = SVC(kernel='linear', C=1.0)</div>
                <div>svm_rbf = SVC(kernel='rbf', C=1.0, gamma='scale')</div>
                <div>svm_poly = SVC(kernel='poly', degree=3, C=1.0)</div>
                <div className="mt-2 text-slate-400"># 训练模型</div>
                <div>svm_linear.fit(X_train, y_train)</div>
                <div className="mt-2 text-slate-400"># 预测</div>
                <div>y_pred = svm_linear.predict(X_test)</div>
                <div className="mt-2 text-slate-400"># 获取支持向量</div>
                <div>support_vectors = svm_linear.support_vectors_</div>
              </div>

              <div className="mt-4 grid md:grid-cols-3 gap-3 text-xs">
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="font-semibold text-blue-900 mb-1">参数C</div>
                  <div className="text-slate-700">
                    惩罚因子<br/>
                    C大→低容错（硬间隔）<br/>
                    C小→高容错（软间隔）
                  </div>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <div className="font-semibold text-purple-900 mb-1">参数gamma</div>
                  <div className="text-slate-700">
                    RBF核参数<br/>
                    gamma大→窄核<br/>
                    gamma小→宽核
                  </div>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <div className="font-semibold text-green-900 mb-1">参数degree</div>
                  <div className="text-slate-700">
                    多项式核阶数<br/>
                    degree越大越复杂<br/>
                    通常取2-4
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 章节总结 */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-200 mb-12">
            <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              <span>支持向量机核心要点</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-blue-900 mb-2">🎯 核心思想</div>
                <div className="text-slate-700 space-y-1 text-xs">
                  <div>• 找到最优超平面分离数据</div>
                  <div>• 最大化间隔宽度（2/||w||）</div>
                  <div>• 支持向量决定决策边界</div>
                  <div>• 泛化能力强，避免过拟合</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-blue-900 mb-2">📐 三种形式</div>
                <div className="text-slate-700 space-y-1 text-xs">
                  <div>• 硬间隔：线性可分数据</div>
                  <div>• 软间隔：线性不可分，引入松弛变量</div>
                  <div>• 核技巧：非线性问题，升维映射</div>
                  <div>• 灵活处理各种分类问题</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-blue-900 mb-2">🔢 优化问题</div>
                <div className="text-slate-700 space-y-1 text-xs">
                  <div>• 原始问题：min ½||w||²</div>
                  <div>• 对偶问题：涉及内积，便于核函数</div>
                  <div>• KKT条件：最优性条件</div>
                  <div>• 凸优化问题，全局最优解</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-blue-900 mb-2">🚀 优势与应用</div>
                <div className="text-slate-700 space-y-1 text-xs">
                  <div>• 高维空间有效</div>
                  <div>• 内存效率高（只需存储支持向量）</div>
                  <div>• 适用于文本分类、图像识别</div>
                  <div>• 理论基础扎实</div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="/book7/ch10" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="/book7/ch12" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}
