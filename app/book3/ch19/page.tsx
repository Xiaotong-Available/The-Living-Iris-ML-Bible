import Link from 'next/link';
import GradientDescentVisualizer from './components/GradientDescentVisualizer';
import HessianExplorer from './components/HessianExplorer';
import OptimizationComparison from './components/OptimizationComparison';

export default function Chapter19() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-cyan-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-cyan-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第19章
            </span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
              Optimization
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">优化入门</h1>
          <p className="text-2xl text-cyan-100 mb-2">Introduction to Optimization</p>
          <p className="text-cyan-200">极值理论、Hessian矩阵、梯度下降法</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch18" 
            className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch18 积分</span>
          </Link>
          <Link 
            href="/book3/ch20" 
            className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch20 概率入门</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 border-l-4 border-cyan-500 p-6 rounded-r-lg mb-8">
            <h2 className="text-2xl font-bold text-cyan-900 mb-3">🎯 本章导读</h2>
            <p className="text-cyan-800 leading-relaxed mb-3">
              优化是数学、工程和机器学习中的核心问题。本章介绍优化的基础理论，包括如何寻找函数的极值点、判断极值类型，以及梯度下降这一重要的数值优化方法。
            </p>
            <div className="grid md:grid-cols-3 gap-3 mt-4">
              <div className="bg-white p-3 rounded">
                <div className="text-cyan-600 font-semibold text-sm mb-1">📐 极值理论</div>
                <div className="text-xs text-slate-600">一阶、二阶导数判别法</div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="text-teal-600 font-semibold text-sm mb-1">🔢 Hessian矩阵</div>
                <div className="text-xs text-slate-600">多元函数极值判定</div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="text-emerald-600 font-semibold text-sm mb-1">⚡ 梯度下降</div>
                <div className="text-xs text-slate-600">数值优化算法</div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16" id="section-19-1">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            19.1 极值问题引入
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-blue-700">优化问题</strong>（Optimization Problem）是指在给定约束条件下，寻找使目标函数达到最大值或最小值的参数取值。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h3 className="text-lg font-bold text-slate-800 mb-4">标准形式</h3>
              <div className="font-mono text-center text-xl text-slate-800 mb-2">
                min f(x)
              </div>
              <div className="font-mono text-center text-lg text-slate-700 mb-2">
                subject to: g<sub>i</sub>(x) ≤ 0, i = 1, 2, ..., m
              </div>
              <div className="font-mono text-center text-lg text-slate-700">
                h<sub>j</sub>(x) = 0, j = 1, 2, ..., n
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (1)</p>
            </div>

            <p className="text-slate-700 mb-6">
              其中 f(x) 是目标函数，g<sub>i</sub>(x) 是不等式约束，h<sub>j</sub>(x) 是等式约束。
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-900 mb-2">📌 无约束优化</h4>
                <p className="text-sm text-slate-700">
                  没有约束条件的优化问题。主要通过求导数为零的点来寻找极值。
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-purple-500">
                <h4 className="font-semibold text-purple-900 mb-2">🔗 约束优化</h4>
                <p className="text-sm text-slate-700">
                  有约束条件的优化问题。需要使用拉格朗日乘数法等方法求解。
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4">常见应用场景</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🏭</span>
                  <div>
                    <div className="font-semibold text-slate-800">工程设计</div>
                    <div className="text-sm text-slate-600">在材料、成本等约束下，最大化性能或最小化重量</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💰</span>
                  <div>
                    <div className="font-semibold text-slate-800">经济管理</div>
                    <div className="text-sm text-slate-600">在预算约束下，最大化利润或最小化成本</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🤖</span>
                  <div>
                    <div className="font-semibold text-slate-800">机器学习</div>
                    <div className="text-sm text-slate-600">通过最小化损失函数来训练模型参数</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16" id="section-19-2">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            19.2 一元函数极值
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-green-900 mb-4">极值的定义</h3>
            
            <p className="text-slate-700 mb-4">
              对于一元函数 f(x)，如果存在点 x₀，使得在其邻域内：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="space-y-3">
                <div>
                  <div className="font-semibold text-green-900 mb-2">局部最大值（Local Maximum）</div>
                  <div className="font-mono text-center text-lg text-slate-800">
                    f(x) ≤ f(x₀) 对所有 x ∈ (x₀ - δ, x₀ + δ)
                  </div>
                </div>
                <div className="border-t pt-3">
                  <div className="font-semibold text-blue-900 mb-2">局部最小值（Local Minimum）</div>
                  <div className="font-mono text-center text-lg text-slate-800">
                    f(x) ≥ f(x₀) 对所有 x ∈ (x₀ - δ, x₀ + δ)
                  </div>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (2)</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <svg viewBox="0 0 800 400" className="w-full h-auto">
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#64748b" />
                  </marker>
                </defs>
                
                <line x1="50" y1="350" x2="750" y2="350" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <line x1="50" y1="350" x2="50" y2="50" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                
                <text x="750" y="375" className="text-sm fill-slate-600">x</text>
                <text x="30" y="50" className="text-sm fill-slate-600">f(x)</text>
                
                <path
                  d={(() => {
                    const points: string[] = [];
                    for (let i = 0; i <= 600; i++) {
                      const x = (i / 600) * 6;
                      const y = Math.sin(x * 1.5) * 80 + Math.cos(x * 0.5) * 40;
                      const px = 50 + i;
                      const py = 200 - y;
                      points.push(`${px},${py}`);
                    }
                    return 'M ' + points.join(' L ');
                  })()}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                />
                
                <circle cx="180" cy="130" r="6" fill="#ef4444"/>
                <text x="180" y="110" className="text-sm fill-red-600 font-semibold" textAnchor="middle">局部最大值</text>
                
                <circle cx="330" cy="240" r="6" fill="#10b981"/>
                <text x="330" y="270" className="text-sm fill-green-600 font-semibold" textAnchor="middle">局部最小值</text>
                
                <circle cx="520" cy="150" r="6" fill="#ef4444"/>
                <text x="520" y="130" className="text-sm fill-red-600 font-semibold" textAnchor="middle">局部最大值</text>
                
                <circle cx="630" cy="40" r="8" fill="#f59e0b" stroke="#fff" strokeWidth="2"/>
                <text x="630" y="25" className="text-sm fill-orange-600 font-bold" textAnchor="middle">全局最大值</text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 1. 函数的极值点示意图</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-purple-900 mb-4">一阶导数判别法</h3>
            
            <p className="text-slate-700 mb-4">
              函数 f(x) 在点 x₀ 处取得极值的<strong>必要条件</strong>是：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-2xl text-slate-800 mb-2">
                f&apos;(x₀) = 0
              </div>
              <p className="text-center text-slate-600">（驻点或临界点）</p>
              <p className="text-center text-sm text-slate-600 mt-2">公式 (3)</p>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
              <p className="text-sm text-yellow-900">
                <strong>⚠️ 注意：</strong>导数为零是必要条件但不是充分条件。导数为零的点不一定是极值点（如拐点）。
              </p>
            </div>

            <h3 className="text-xl font-bold text-purple-900 mb-4 mt-6">二阶导数判别法</h3>
            
            <p className="text-slate-700 mb-4">
              如果 f&apos;(x₀) = 0，则可以用二阶导数判断极值类型：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-48 font-semibold text-red-900">若 f&apos;&apos;(x₀) &lt; 0</div>
                  <div className="flex-1 text-slate-700">→ x₀ 是<strong className="text-red-600">局部最大值点</strong></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-48 font-semibold text-green-900">若 f&apos;&apos;(x₀) &gt; 0</div>
                  <div className="flex-1 text-slate-700">→ x₀ 是<strong className="text-green-600">局部最小值点</strong></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-48 font-semibold text-slate-600">若 f&apos;&apos;(x₀) = 0</div>
                  <div className="flex-1 text-slate-700">→ 需要更高阶导数判断</div>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (4)</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold text-slate-800 mb-3">📝 例题：求 f(x) = x³ - 3x² - 9x + 5 的极值</h4>
              <div className="space-y-3 text-slate-700">
                <div>
                  <strong>步骤 1：</strong>求一阶导数
                  <div className="font-mono bg-slate-50 p-2 rounded mt-1">f&apos;(x) = 3x² - 6x - 9 = 3(x² - 2x - 3) = 3(x - 3)(x + 1)</div>
                </div>
                <div>
                  <strong>步骤 2：</strong>令 f&apos;(x) = 0，得驻点
                  <div className="font-mono bg-slate-50 p-2 rounded mt-1">x₁ = -1, x₂ = 3</div>
                </div>
                <div>
                  <strong>步骤 3：</strong>求二阶导数
                  <div className="font-mono bg-slate-50 p-2 rounded mt-1">f&apos;&apos;(x) = 6x - 6</div>
                </div>
                <div>
                  <strong>步骤 4：</strong>判断极值类型
                  <div className="bg-slate-50 p-2 rounded mt-1">
                    <div>f&apos;&apos;(-1) = -12 &lt; 0 → x = -1 处为<span className="text-red-600 font-semibold">局部最大值</span>，f(-1) = 10</div>
                    <div className="mt-1">f&apos;&apos;(3) = 12 &gt; 0 → x = 3 处为<span className="text-green-600 font-semibold">局部最小值</span>，f(3) = -22</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16" id="section-19-3">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            19.3 多元函数极值
          </h2>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              对于多元函数 f(x₁, x₂, ..., xₙ)，极值判定需要使用<strong className="text-orange-700">梯度</strong>和<strong className="text-orange-700">Hessian矩阵</strong>。
            </p>

            <h3 className="text-xl font-bold text-orange-900 mb-4">梯度为零的必要条件</h3>
            
            <p className="text-slate-700 mb-4">
              函数在点 x₀ 处取得极值的必要条件是梯度为零向量：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-2xl text-slate-800 mb-3">
                ∇f(x₀) = 0
              </div>
              <div className="font-mono text-center text-lg text-slate-700">
                即：∂f/∂x₁ = 0, ∂f/∂x₂ = 0, ..., ∂f/∂xₙ = 0
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (5)</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <svg viewBox="0 0 800 500" className="w-full h-auto">
                <text x="400" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                  二元函数的极值点
                </text>
                
                <g transform="translate(400, 300)">
                  <line x1="-200" y1="0" x2="200" y2="0" stroke="#94a3b8" strokeWidth="2"/>
                  <line x1="0" y1="100" x2="0" y2="-150" stroke="#94a3b8" strokeWidth="2"/>
                  <line x1="-100" y1="100" x2="100" y2="-100" stroke="#94a3b8" strokeWidth="2"/>
                  
                  <text x="210" y="5" className="text-sm fill-slate-600">x</text>
                  <text x="5" y="-155" className="text-sm fill-slate-600">z</text>
                  <text x="105" y="-95" className="text-sm fill-slate-600">y</text>
                  
                  {[...Array(15)].map((_, i) => {
                    const r = 30 + i * 8;
                    return (
                      <ellipse
                        key={i}
                        cx="0"
                        cy="0"
                        rx={r}
                        ry={r * 0.5}
                        fill="none"
                        stroke={i % 3 === 0 ? "#3b82f6" : "#93c5fd"}
                        strokeWidth={i % 3 === 0 ? "2" : "1"}
                        opacity={0.6}
                      />
                    );
                  })}
                  
                  <circle cx="0" cy="0" r="8" fill="#ef4444" stroke="#fff" strokeWidth="2"/>
                  <text x="0" y="-20" className="text-sm fill-red-600 font-bold" textAnchor="middle">
                    极小值点
                  </text>
                  <text x="0" y="-35" className="text-xs fill-slate-600" textAnchor="middle">
                    ∇f = 0
                  </text>
                  
                  <defs>
                    <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
                    </marker>
                  </defs>
                  
                  <path
                    d="M -60,20 L -20,10"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    markerEnd="url(#arrow)"
                  />
                  <text x="-70" y="25" className="text-xs fill-orange-600">梯度方向</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 2. 二元函数极值点的等高线图</p>
            </div>

            <h3 className="text-xl font-bold text-orange-900 mb-4 mt-8">二元函数示例</h3>
            
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h4 className="font-semibold text-slate-800 mb-3">📝 例题：求 f(x, y) = x² + y² - 4x - 6y + 13 的极值</h4>
              <div className="space-y-3 text-slate-700">
                <div>
                  <strong>步骤 1：</strong>求偏导数
                  <div className="bg-slate-50 p-2 rounded mt-1 space-y-1">
                    <div className="font-mono">∂f/∂x = 2x - 4</div>
                    <div className="font-mono">∂f/∂y = 2y - 6</div>
                  </div>
                </div>
                <div>
                  <strong>步骤 2：</strong>令偏导数为零
                  <div className="bg-slate-50 p-2 rounded mt-1 space-y-1">
                    <div className="font-mono">2x - 4 = 0 → x = 2</div>
                    <div className="font-mono">2y - 6 = 0 → y = 3</div>
                  </div>
                </div>
                <div>
                  <strong>步骤 3：</strong>得到驻点 (2, 3)
                </div>
                <div>
                  <strong>步骤 4：</strong>计算函数值
                  <div className="font-mono bg-slate-50 p-2 rounded mt-1">
                    f(2, 3) = 4 + 9 - 8 - 18 + 13 = 0
                  </div>
                </div>
                <div className="bg-green-50 border-l-4 border-green-500 p-3">
                  <strong>✓ 结论：</strong>点 (2, 3) 是驻点，需要用Hessian矩阵进一步判断是否为极值点。
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16" id="section-19-4">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            19.4 Hessian矩阵
          </h2>

          <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-violet-700">Hessian矩阵</strong>（Hessian Matrix）是由函数的二阶偏导数组成的方阵，用于判定多元函数的极值类型。
            </p>

            <h3 className="text-xl font-bold text-violet-900 mb-4">Hessian矩阵定义</h3>
            
            <p className="text-slate-700 mb-4">
              对于二元函数 f(x, y)，Hessian矩阵定义为：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-xl text-slate-800 mb-4">
                <div className="mb-2">H(x, y) = </div>
                <div className="inline-block border-l-2 border-r-2 border-slate-400 px-4 py-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div>∂²f/∂x²</div>
                    <div>∂²f/∂x∂y</div>
                    <div>∂²f/∂y∂x</div>
                    <div>∂²f/∂y²</div>
                  </div>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (6)</p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <p className="text-sm text-blue-900 mb-2">
                <strong>💡 注意：</strong>对于光滑函数，混合偏导数相等：
              </p>
              <p className="font-mono text-center text-blue-900">∂²f/∂x∂y = ∂²f/∂y∂x</p>
              <p className="text-xs text-center text-blue-800 mt-1">（Schwarz定理）</p>
            </div>

            <h3 className="text-xl font-bold text-violet-900 mb-4 mt-8">极值判别法</h3>
            
            <p className="text-slate-700 mb-4">
              设 (x₀, y₀) 是驻点（即 ∇f = 0），令：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="space-y-2 font-mono text-slate-800">
                <div className="text-center">A = ∂²f/∂x² (x₀, y₀)</div>
                <div className="text-center">B = ∂²f/∂x∂y (x₀, y₀)</div>
                <div className="text-center">C = ∂²f/∂y² (x₀, y₀)</div>
                <div className="text-center mt-4 text-xl">Δ = AC - B²</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (7)</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h4 className="font-semibold text-slate-800 mb-4 text-center">判别准则</h4>
              <div className="space-y-4">
                <div className="bg-green-50 border-l-4 border-green-500 p-4">
                  <div className="font-semibold text-green-900 mb-1">情况 1：Δ &gt; 0 且 A &gt; 0</div>
                  <div className="text-slate-700">→ <strong className="text-green-600">(x₀, y₀) 是局部最小值点</strong></div>
                  <div className="text-xs text-slate-600 mt-1">（Hessian矩阵正定）</div>
                </div>
                
                <div className="bg-red-50 border-l-4 border-red-500 p-4">
                  <div className="font-semibold text-red-900 mb-1">情况 2：Δ &gt; 0 且 A &lt; 0</div>
                  <div className="text-slate-700">→ <strong className="text-red-600">(x₀, y₀) 是局部最大值点</strong></div>
                  <div className="text-xs text-slate-600 mt-1">（Hessian矩阵负定）</div>
                </div>
                
                <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
                  <div className="font-semibold text-yellow-900 mb-1">情况 3：Δ &lt; 0</div>
                  <div className="text-slate-700">→ <strong className="text-yellow-600">(x₀, y₀) 是鞍点</strong>（Saddle Point）</div>
                  <div className="text-xs text-slate-600 mt-1">（Hessian矩阵不定）</div>
                </div>
                
                <div className="bg-slate-50 border-l-4 border-slate-500 p-4">
                  <div className="font-semibold text-slate-900 mb-1">情况 4：Δ = 0</div>
                  <div className="text-slate-700">→ 无法判定，需要更高阶分析</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <svg viewBox="0 0 1200 400" className="w-full h-auto">
                <text x="600" y="25" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                  三种驻点类型的曲面示意图
                </text>
                
                <g transform="translate(200, 250)">
                  <text x="0" y="-120" className="text-base fill-green-700 font-bold" textAnchor="middle">局部最小值</text>
                  {[...Array(8)].map((_, i) => {
                    const r = 20 + i * 10;
                    return (
                      <ellipse
                        key={i}
                        cx="0"
                        cy="0"
                        rx={r}
                        ry={r * 0.6}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="1.5"
                        opacity={0.7 - i * 0.07}
                      />
                    );
                  })}
                  <circle cx="0" cy="0" r="6" fill="#10b981"/>
                  <text x="0" y="120" className="text-sm fill-slate-600 font-mono" textAnchor="middle">Δ &gt; 0, A &gt; 0</text>
                </g>
                
                <g transform="translate(600, 250)">
                  <text x="0" y="-120" className="text-base fill-red-700 font-bold" textAnchor="middle">局部最大值</text>
                  {[...Array(8)].map((_, i) => {
                    const r = 20 + i * 10;
                    return (
                      <ellipse
                        key={i}
                        cx="0"
                        cy="0"
                        rx={r}
                        ry={r * 0.6}
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="1.5"
                        opacity={0.7 - i * 0.07}
                      />
                    );
                  })}
                  <circle cx="0" cy="0" r="6" fill="#ef4444"/>
                  <text x="0" y="120" className="text-sm fill-slate-600 font-mono" textAnchor="middle">Δ &gt; 0, A &lt; 0</text>
                </g>
                
                <g transform="translate(1000, 250)">
                  <text x="0" y="-120" className="text-base fill-yellow-700 font-bold" textAnchor="middle">鞍点</text>
                  <path
                    d="M -80,-60 Q 0,-80 80,-60 M -80,60 Q 0,80 80,60"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                  />
                  {[-60, -40, -20, 0, 20, 40, 60].map((y) => (
                    <line key={y} x1="-80" y1={y} x2="80" y2={y} stroke="#f59e0b" strokeWidth="1" opacity="0.4"/>
                  ))}
                  {[-60, -40, -20, 0, 20, 40, 60].map((x) => (
                    <line key={x} x1={x} y1="-60" x2={x} y2="60" stroke="#f59e0b" strokeWidth="1" opacity="0.4"/>
                  ))}
                  <circle cx="0" cy="0" r="6" fill="#f59e0b"/>
                  <text x="0" y="120" className="text-sm fill-slate-600 font-mono" textAnchor="middle">Δ &lt; 0</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 3. 三种驻点类型的等高线对比</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold text-slate-800 mb-3">📝 例题：判断 f(x, y) = x² + y² - 4x - 6y + 13 的极值</h4>
              <div className="space-y-3 text-slate-700">
                <div>
                  <strong>已知驻点：</strong>(2, 3)
                </div>
                <div>
                  <strong>步骤 1：</strong>计算二阶偏导数
                  <div className="bg-slate-50 p-2 rounded mt-1 space-y-1">
                    <div className="font-mono">∂²f/∂x² = 2 → A = 2</div>
                    <div className="font-mono">∂²f/∂x∂y = 0 → B = 0</div>
                    <div className="font-mono">∂²f/∂y² = 2 → C = 2</div>
                  </div>
                </div>
                <div>
                  <strong>步骤 2：</strong>计算判别式
                  <div className="font-mono bg-slate-50 p-2 rounded mt-1">
                    Δ = AC - B² = 2 × 2 - 0² = 4 &gt; 0
                  </div>
                </div>
                <div>
                  <strong>步骤 3：</strong>判断极值类型
                  <div className="bg-slate-50 p-2 rounded mt-1">
                    Δ &gt; 0 且 A = 2 &gt; 0
                  </div>
                </div>
                <div className="bg-green-50 border-l-4 border-green-500 p-3">
                  <strong>✓ 结论：</strong>点 (2, 3) 是<strong className="text-green-600">局部最小值点</strong>，最小值为 f(2, 3) = 0
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <HessianExplorer />
          </div>
        </section>

        <section className="mb-16" id="section-19-5">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            19.5 梯度下降法
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-cyan-700">梯度下降法</strong>（Gradient Descent）是一种迭代优化算法，通过沿着梯度的反方向更新参数，逐步逼近函数的极小值点。
            </p>

            <h3 className="text-xl font-bold text-cyan-900 mb-4">基本思想</h3>
            
            <p className="text-slate-700 mb-6">
              梯度 ∇f(x) 指向函数值增长最快的方向，因此<strong>负梯度方向</strong>就是函数值下降最快的方向。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">梯度下降迭代公式</h4>
              <div className="font-mono text-center text-2xl text-slate-800 mb-3">
                x<sub>k+1</sub> = x<sub>k</sub> - α ∇f(x<sub>k</sub>)
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>x<sub>k</sub>：第 k 次迭代的参数值</div>
                <div>α：学习率（步长），α &gt; 0</div>
                <div>∇f(x<sub>k</sub>)：在 x<sub>k</sub> 处的梯度</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (8)</p>
            </div>

            <GradientDescentVisualizer />

            <h3 className="text-xl font-bold text-cyan-900 mb-4 mt-8">学习率的影响</h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg border-l-4 border-green-500">
                <h4 className="font-semibold text-green-900 mb-2">α 太小</h4>
                <p className="text-sm text-slate-700 mb-2">收敛速度慢，需要很多次迭代</p>
                <div className="text-xs text-slate-600">优点：稳定；缺点：效率低</div>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-900 mb-2">α 合适</h4>
                <p className="text-sm text-slate-700 mb-2">快速收敛到最优解</p>
                <div className="text-xs text-slate-600">理想情况</div>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-red-500">
                <h4 className="font-semibold text-red-900 mb-2">α 太大</h4>
                <p className="text-sm text-slate-700 mb-2">可能振荡或发散，无法收敛</p>
                <div className="text-xs text-slate-600">优点：快；缺点：不稳定</div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-cyan-900 mb-4 mt-8">梯度下降变体</h3>
            
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-blue-900 mb-1">批量梯度下降（Batch GD）</h4>
                  <p className="text-sm text-slate-700">每次迭代使用全部训练数据计算梯度</p>
                  <p className="text-xs text-slate-600 mt-1">准确但计算量大</p>
                </div>
                
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-purple-900 mb-1">随机梯度下降（Stochastic GD）</h4>
                  <p className="text-sm text-slate-700">每次迭代随机选择一个样本计算梯度</p>
                  <p className="text-xs text-slate-600 mt-1">快速但有噪声</p>
                </div>
                
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-green-900 mb-1">小批量梯度下降（Mini-batch GD）</h4>
                  <p className="text-sm text-slate-700">每次迭代使用一小批样本计算梯度</p>
                  <p className="text-xs text-slate-600 mt-1">平衡速度和稳定性，最常用</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold text-slate-800 mb-3">📝 例题：用梯度下降求 f(x) = x² 的最小值</h4>
              <div className="space-y-3 text-slate-700">
                <div>
                  <strong>初始化：</strong>
                  <div className="bg-slate-50 p-2 rounded mt-1">
                    起点 x₀ = 10，学习率 α = 0.1
                  </div>
                </div>
                <div>
                  <strong>梯度：</strong>
                  <div className="font-mono bg-slate-50 p-2 rounded mt-1">
                    f&apos;(x) = 2x
                  </div>
                </div>
                <div>
                  <strong>迭代过程：</strong>
                  <div className="bg-slate-50 p-2 rounded mt-1 space-y-1 font-mono text-sm">
                    <div>x₁ = 10 - 0.1 × (2 × 10) = 10 - 2 = 8</div>
                    <div>x₂ = 8 - 0.1 × (2 × 8) = 8 - 1.6 = 6.4</div>
                    <div>x₃ = 6.4 - 0.1 × (2 × 6.4) = 6.4 - 1.28 = 5.12</div>
                    <div>x₄ = 5.12 - 0.1 × (2 × 5.12) = 5.12 - 1.024 = 4.096</div>
                    <div>...</div>
                    <div>x → 0（逐渐收敛到最小值点）</div>
                  </div>
                </div>
                <div className="bg-green-50 border-l-4 border-green-500 p-3">
                  <strong>✓ 结论：</strong>通过梯度下降，从 x = 10 逐步收敛到最小值点 x = 0，最小值 f(0) = 0
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">优化算法的改进</h3>
            
            <p className="text-slate-700 mb-4">
              为了提高梯度下降的性能，研究者提出了许多改进算法：
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-indigo-900 mb-2">🚀 动量法（Momentum）</h4>
                <p className="text-sm text-slate-700">利用历史梯度信息，加速收敛并减少振荡</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">📊 AdaGrad</h4>
                <p className="text-sm text-slate-700">为每个参数自适应调整学习率</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-pink-900 mb-2">🎯 Adam</h4>
                <p className="text-sm text-slate-700">结合动量和自适应学习率，深度学习最常用</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">⚡ RMSprop</h4>
                <p className="text-sm text-slate-700">自适应调整学习率，适合非平稳目标</p>
              </div>
            </div>

            <OptimizationComparison />
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-slate-100 to-slate-200 p-8 rounded-xl">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center gap-3">
              <span className="text-4xl">📋</span>
              章节总结
            </h2>
            
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4">核心内容回顾</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">1️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">极值理论</div>
                    <div className="text-slate-600 text-sm">
                      一元函数：f&apos;(x) = 0（必要条件），f&apos;&apos;(x) 判断极值类型<br/>
                      多元函数：∇f = 0（必要条件），Hessian矩阵判断极值类型
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">2️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">Hessian矩阵</div>
                    <div className="text-slate-600 text-sm">
                      二阶偏导数矩阵，通过判别式 Δ = AC - B² 确定驻点类型<br/>
                      Δ &gt; 0：极值点；Δ &lt; 0：鞍点；Δ = 0：不确定
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">3️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">梯度下降法</div>
                    <div className="text-slate-600 text-sm">
                      迭代公式：x<sub>k+1</sub> = x<sub>k</sub> - α∇f(x<sub>k</sub>)<br/>
                      沿负梯度方向更新参数，逐步逼近最小值点
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4">关键公式速查</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded">
                  <div className="font-semibold text-blue-900 mb-2">一元函数极值</div>
                  <div className="font-mono text-sm space-y-1">
                    <div>f&apos;(x₀) = 0</div>
                    <div>f&apos;&apos;(x₀) &gt; 0 → 最小值</div>
                    <div>f&apos;&apos;(x₀) &lt; 0 → 最大值</div>
                  </div>
                </div>
                
                <div className="bg-slate-50 p-4 rounded">
                  <div className="font-semibold text-purple-900 mb-2">多元函数极值</div>
                  <div className="font-mono text-sm space-y-1">
                    <div>∇f(x₀) = 0</div>
                    <div>Δ = AC - B²</div>
                    <div>Δ &gt; 0, A &gt; 0 → 最小值</div>
                  </div>
                </div>
                
                <div className="bg-slate-50 p-4 rounded">
                  <div className="font-semibold text-cyan-900 mb-2">梯度下降</div>
                  <div className="font-mono text-sm">
                    x<sub>k+1</sub> = x<sub>k</sub> - α∇f(x<sub>k</sub>)
                  </div>
                </div>
                
                <div className="bg-slate-50 p-4 rounded">
                  <div className="font-semibold text-green-900 mb-2">梯度</div>
                  <div className="font-mono text-sm">
                    ∇f = (∂f/∂x₁, ∂f/∂x₂, ..., ∂f/∂xₙ)
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-4">实际应用</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="border-l-4 border-blue-500 pl-3">
                  <div className="font-semibold text-blue-900 mb-1">机器学习</div>
                  <div className="text-xs text-slate-600">训练神经网络，最小化损失函数</div>
                </div>
                <div className="border-l-4 border-green-500 pl-3">
                  <div className="font-semibold text-green-900 mb-1">工程优化</div>
                  <div className="text-xs text-slate-600">设计参数优化，成本最小化</div>
                </div>
                <div className="border-l-4 border-purple-500 pl-3">
                  <div className="font-semibold text-purple-900 mb-1">金融分析</div>
                  <div className="text-xs text-slate-600">投资组合优化，风险控制</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch18" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch18 积分
          </Link>
          <Link 
            href="/book3/ch20" 
            className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch20 概率入门 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
