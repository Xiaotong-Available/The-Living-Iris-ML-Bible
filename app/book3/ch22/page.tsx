'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';

const VectorDecompositionDemo = dynamic(
  () => import('./components/VectorDecompositionDemo'),
  { ssr: false }
);

const VectorOperationsDemo = dynamic(
  () => import('./components/VectorOperationsDemo'),
  { ssr: false }
);

const DotProductExplorer = dynamic(
  () => import('./components/DotProductExplorer'),
  { ssr: false }
);

const Vector3DVisualizer = dynamic(
  () => import('./components/Vector3DVisualizer'),
  { ssr: false }
);

export default function Chapter22() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第22章
            </span>
            <span className="px-3 py-1 bg-cyan-500/30 rounded-full text-sm">
              线性代数基础
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">向量</h1>
          <p className="text-2xl text-blue-100 mb-2">Vectors</p>
          <p className="text-blue-200">从几何直观到代数运算：理解向量的本质</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold text-blue-900 mb-3">📚 本章导览</h2>
          <p className="text-slate-700 mb-3">
            向量是线性代数的基本对象，也是机器学习中最重要的数学工具之一。本章从几何直观出发，介绍向量的概念、运算及其在二维和三维空间中的应用。
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-blue-700">22.1 平面向量</div>
              <div className="text-sm text-slate-600">向量的几何表示、分解与合成</div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-cyan-700">22.2 向量运算</div>
              <div className="text-sm text-slate-600">加法、减法、标量乘法</div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-blue-700">22.3 向量点积与夹角</div>
              <div className="text-sm text-slate-600">点积定义、夹角计算</div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-cyan-700">22.4 三维向量</div>
              <div className="text-sm text-slate-600">三维空间向量表示与可视化</div>
            </div>
          </div>
        </div>

        <section className="mb-16" id="section-22-1">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            22.1 平面向量
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              向量是既有<strong className="text-blue-700">大小</strong>又有<strong className="text-blue-700">方向</strong>的量。在二维平面上，向量可以用箭头表示，也可以用坐标形式表示。
            </p>
            <p className="text-slate-700">
              理解向量的关键是：向量描述的是<strong className="text-blue-700">位移</strong>，而不是位置。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">向量的表示方法</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3">几何表示</h4>
                <p className="text-sm text-slate-700 mb-3">
                  向量用<strong>带箭头的有向线段</strong>表示：
                </p>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• <strong>箭头方向</strong>：向量的方向</li>
                  <li>• <strong>线段长度</strong>：向量的大小（模）</li>
                  <li>• <strong>起点位置</strong>：可以任意平移</li>
                </ul>
              </div>

              <div className="bg-cyan-50 p-4 rounded-lg">
                <h4 className="font-semibold text-cyan-900 mb-3">代数表示</h4>
                <p className="text-sm text-slate-700 mb-3">
                  向量用<strong>坐标</strong>表示：
                </p>
                <div className="text-center font-mono text-lg mb-2">
                  <span className="text-blue-700">⃗a</span> = [a₁, a₂] 或 
                  <span className="ml-2">⎡a₁⎤</span>
                  <br />
                  <span className="ml-16">⎣a₂⎦</span>
                </div>
                <p className="text-xs text-slate-600 text-center">
                  a₁为x分量，a₂为y分量
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-900 mb-3">向量的可视化</h4>
              <svg viewBox="0 0 500 300" className="w-full" style={{maxWidth: '500px'}}>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" 
                    refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
                  </marker>
                  <marker id="arrowhead-red" markerWidth="10" markerHeight="10" 
                    refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
                  </marker>
                  <marker id="arrowhead-green" markerWidth="10" markerHeight="10" 
                    refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#16a34a" />
                  </marker>
                </defs>
                
                <line x1="50" y1="250" x2="450" y2="250" stroke="#94a3b8" strokeWidth="1" />
                <line x1="50" y1="250" x2="50" y2="50" stroke="#94a3b8" strokeWidth="1" />
                
                <text x="460" y="255" className="text-sm" fill="#64748b">x</text>
                <text x="40" y="40" className="text-sm" fill="#64748b">y</text>
                
                {[0, 1, 2, 3, 4].map(i => (
                  <g key={i}>
                    <line x1={50 + i * 80} y1="245" x2={50 + i * 80} y2="255" 
                      stroke="#94a3b8" strokeWidth="1" />
                    <text x={50 + i * 80} y="270" className="text-xs" 
                      fill="#64748b" textAnchor="middle">{i}</text>
                  </g>
                ))}
                
                {[0, 1, 2, 3].map(i => (
                  <g key={i}>
                    <line x1="45" y1={250 - i * 60} x2="55" y2={250 - i * 60} 
                      stroke="#94a3b8" strokeWidth="1" />
                    <text x="35" y={255 - i * 60} className="text-xs" 
                      fill="#64748b" textAnchor="end">{i}</text>
                  </g>
                ))}
                
                <line x1="50" y1="250" x2="370" y2="70" 
                  stroke="#2563eb" strokeWidth="3" markerEnd="url(#arrowhead)" />
                <text x="210" y="150" className="text-sm font-bold" fill="#2563eb">⃗a = [4, 3]</text>
                
                <circle cx="50" cy="250" r="4" fill="#1e293b" />
                <text x="40" y="270" className="text-xs" fill="#1e293b">O</text>
              </svg>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">向量的分解与合成</h3>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-blue-900 mb-3">基向量</h4>
              <p className="text-sm text-slate-700 mb-3">
                在二维平面上，常用两个<strong className="text-blue-700">单位向量</strong>作为基向量：
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-center mb-2">
                    <span className="text-blue-700 font-bold">⃗i</span> = [1, 0]
                  </div>
                  <p className="text-xs text-slate-600 text-center">
                    x轴方向的单位向量
                  </p>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-center mb-2">
                    <span className="text-red-700 font-bold">⃗j</span> = [0, 1]
                  </div>
                  <p className="text-xs text-slate-600 text-center">
                    y轴方向的单位向量
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg mb-4 border-2 border-green-200">
              <h4 className="font-semibold text-green-900 mb-3 text-center">向量分解定理</h4>
              <p className="text-slate-700 mb-3 text-center">
                任意向量 <strong className="text-green-700">⃗a</strong> 都可以表示为基向量的<strong className="text-green-700">线性组合</strong>：
              </p>
              <div className="text-center font-mono text-xl mb-3">
                ⃗a = a₁·⃗i + a₂·⃗j
              </div>
              <div className="text-center text-sm text-slate-600">
                其中 a₁ 和 a₂ 分别是 ⃗a 在 x 和 y 方向的分量
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-900 mb-3">示例：向量分解</h4>
              <svg viewBox="0 0 500 300" className="w-full" style={{maxWidth: '500px'}}>
                <defs>
                  <marker id="arrow-blue" markerWidth="10" markerHeight="10" 
                    refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
                  </marker>
                  <marker id="arrow-red" markerWidth="10" markerHeight="10" 
                    refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
                  </marker>
                  <marker id="arrow-green" markerWidth="10" markerHeight="10" 
                    refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#16a34a" />
                  </marker>
                </defs>
                
                <line x1="50" y1="250" x2="450" y2="250" stroke="#cbd5e1" strokeWidth="1" />
                <line x1="50" y1="250" x2="50" y2="50" stroke="#cbd5e1" strokeWidth="1" />
                
                <line x1="50" y1="250" x2="370" y2="250" 
                  stroke="#2563eb" strokeWidth="2.5" strokeDasharray="5,5" opacity="0.6" />
                <text x="210" y="270" className="text-xs" fill="#2563eb">4·⃗i</text>
                
                <line x1="370" y1="250" x2="370" y2="70" 
                  stroke="#dc2626" strokeWidth="2.5" strokeDasharray="5,5" opacity="0.6" />
                <text x="385" y="160" className="text-xs" fill="#dc2626">3·⃗j</text>
                
                <line x1="50" y1="250" x2="90" y2="250" 
                  stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
                <text x="70" y="240" className="text-xs font-bold" fill="#2563eb">⃗i</text>
                
                <line x1="50" y1="250" x2="50" y2="190" 
                  stroke="#dc2626" strokeWidth="2" markerEnd="url(#arrow-red)" />
                <text x="30" y="220" className="text-xs font-bold" fill="#dc2626">⃗j</text>
                
                <line x1="50" y1="250" x2="365" y2="75" 
                  stroke="#16a34a" strokeWidth="3.5" markerEnd="url(#arrow-green)" />
                <text x="200" y="140" className="text-sm font-bold" fill="#16a34a">⃗a = 4⃗i + 3⃗j</text>
                
                <circle cx="50" cy="250" r="4" fill="#1e293b" />
              </svg>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg border-l-4 border-blue-500">
            <h3 className="text-lg font-bold text-blue-900 mb-3">💡 关键要点</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>向量是自由的</strong>：只要大小和方向相同，起点在哪里都一样</li>
              <li>• <strong>坐标依赖基</strong>：同一个向量在不同基下坐标不同</li>
              <li>• <strong>分解唯一</strong>：给定一组基，向量的分解方式唯一</li>
              <li>• <strong>几何与代数</strong>：向量既有几何直观，又有代数表示</li>
            </ul>
          </div>

          <div className="mt-8">
            <VectorDecompositionDemo />
          </div>
        </section>

        <section className="mb-16" id="section-22-2">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            22.2 向量运算
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              向量运算包括<strong className="text-cyan-700">加法、减法、标量乘法</strong>三种基本运算。这些运算既有几何意义，又有代数定义。
            </p>
            <p className="text-slate-700">
              掌握向量运算是理解线性代数和机器学习的基础。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">向量加法</h3>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-xl mb-3">
                <span className="text-blue-700">⃗a</span> + <span className="text-red-700">⃗b</span> = [a₁ + b₁, a₂ + b₂]
              </div>
              <div className="text-center text-slate-600 text-sm">
                向量加法：对应分量相加
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">几何意义：平行四边形法则</h4>
                <svg viewBox="0 0 400 300" className="w-full border border-slate-200 rounded-lg bg-slate-50">
                  <defs>
                    <marker id="arrow-b" markerWidth="10" markerHeight="10" 
                      refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
                    </marker>
                    <marker id="arrow-r" markerWidth="10" markerHeight="10" 
                      refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
                    </marker>
                    <marker id="arrow-g" markerWidth="10" markerHeight="10" 
                      refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#16a34a" />
                    </marker>
                  </defs>
                  
                  <line x1="40" y1="250" x2="380" y2="250" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="40" y1="250" x2="40" y2="50" stroke="#cbd5e1" strokeWidth="1" />
                  
                  <line x1="40" y1="250" x2="280" y2="210" 
                    stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#arrow-b)" />
                  <text x="160" y="240" className="text-sm font-bold" fill="#2563eb">⃗a</text>
                  
                  <line x1="40" y1="250" x2="100" y2="100" 
                    stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrow-r)" />
                  <text x="50" y="170" className="text-sm font-bold" fill="#dc2626">⃗b</text>
                  
                  <line x1="280" y1="210" x2="340" y2="60" 
                    stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4,4" opacity="0.5" />
                  
                  <line x1="100" y1="100" x2="340" y2="60" 
                    stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4,4" opacity="0.5" />
                  
                  <line x1="40" y1="250" x2="335" y2="65" 
                    stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrow-g)" />
                  <text x="190" y="140" className="text-sm font-bold" fill="#16a34a">⃗a + ⃗b</text>
                </svg>
              </div>

              <div>
                <h4 className="font-semibold text-slate-800 mb-3">计算示例</h4>
                <div className="bg-slate-50 p-4 rounded-lg space-y-3">
                  <div>
                    <div className="text-sm text-slate-600 mb-1">给定：</div>
                    <div className="font-mono text-sm">
                      ⃗a = [4, 1]<br />
                      ⃗b = [1, 3]
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 mb-1">计算：</div>
                    <div className="font-mono text-sm">
                      ⃗a + ⃗b = [4+1, 1+3]<br />
                      <span className="text-green-700 font-bold">= [5, 4]</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">向量加法的性质</h4>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• <strong>交换律</strong>：⃗a + ⃗b = ⃗b + ⃗a</li>
                <li>• <strong>结合律</strong>：(⃗a + ⃗b) + ⃗c = ⃗a + (⃗b + ⃗c)</li>
                <li>• <strong>零向量</strong>：⃗a + ⃗0 = ⃗a</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">向量减法</h3>
            
            <div className="bg-red-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-xl mb-3">
                <span className="text-blue-700">⃗a</span> - <span className="text-red-700">⃗b</span> = [a₁ - b₁, a₂ - b₂]
              </div>
              <div className="text-center text-slate-600 text-sm">
                向量减法：对应分量相减
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">几何意义：从⃗b指向⃗a</h4>
                <svg viewBox="0 0 400 300" className="w-full border border-slate-200 rounded-lg bg-slate-50">
                  <defs>
                    <marker id="arrow-blue2" markerWidth="10" markerHeight="10" 
                      refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
                    </marker>
                    <marker id="arrow-red2" markerWidth="10" markerHeight="10" 
                      refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
                    </marker>
                    <marker id="arrow-green2" markerWidth="10" markerHeight="10" 
                      refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#16a34a" />
                    </marker>
                  </defs>
                  
                  <line x1="40" y1="250" x2="380" y2="250" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="40" y1="250" x2="40" y2="50" stroke="#cbd5e1" strokeWidth="1" />
                  
                  <line x1="40" y1="250" x2="280" y2="210" 
                    stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#arrow-blue2)" />
                  <text x="160" y="240" className="text-sm font-bold" fill="#2563eb">⃗a</text>
                  
                  <line x1="40" y1="250" x2="100" y2="100" 
                    stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrow-red2)" />
                  <text x="50" y="170" className="text-sm font-bold" fill="#dc2626">⃗b</text>
                  
                  <line x1="100" y1="100" x2="275" y2="215" 
                    stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrow-green2)" />
                  <text x="190" y="150" className="text-sm font-bold" fill="#16a34a">⃗a - ⃗b</text>
                </svg>
              </div>

              <div>
                <h4 className="font-semibold text-slate-800 mb-3">计算示例</h4>
                <div className="bg-slate-50 p-4 rounded-lg space-y-3">
                  <div>
                    <div className="text-sm text-slate-600 mb-1">给定：</div>
                    <div className="font-mono text-sm">
                      ⃗a = [4, 1]<br />
                      ⃗b = [1, 3]
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 mb-1">计算：</div>
                    <div className="font-mono text-sm">
                      ⃗a - ⃗b = [4-1, 1-3]<br />
                      <span className="text-green-700 font-bold">= [3, -2]</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
              <p className="text-amber-900 font-semibold mb-2">⚠️ 理解向量减法</p>
              <p className="text-sm text-slate-700">
                ⃗a - ⃗b 可以理解为 ⃗a + (-⃗b)，即加上⃗b的相反向量。几何上，⃗a - ⃗b 表示从⃗b的终点指向⃗a的终点的向量。
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">标量乘法</h3>
            
            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-xl mb-3">
                k · <span className="text-blue-700">⃗a</span> = [k·a₁, k·a₂]
              </div>
              <div className="text-center text-slate-600 text-sm">
                标量乘法：每个分量乘以标量
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">几何意义：缩放向量</h4>
                <svg viewBox="0 0 400 300" className="w-full border border-slate-200 rounded-lg bg-slate-50">
                  <defs>
                    <marker id="arrow-2a" markerWidth="10" markerHeight="10" 
                      refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#16a34a" />
                    </marker>
                    <marker id="arrow-a" markerWidth="10" markerHeight="10" 
                      refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
                    </marker>
                    <marker id="arrow-05a" markerWidth="10" markerHeight="10" 
                      refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
                    </marker>
                  </defs>
                  
                  <line x1="40" y1="250" x2="380" y2="250" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="40" y1="250" x2="40" y2="50" stroke="#cbd5e1" strokeWidth="1" />
                  
                  <line x1="40" y1="250" x2="355" y2="75" 
                    stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrow-2a)" />
                  <text x="200" y="140" className="text-sm font-bold" fill="#16a34a">2⃗a</text>
                  
                  <line x1="40" y1="250" x2="200" y2="160" 
                    stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#arrow-a)" />
                  <text x="120" y="195" className="text-sm font-bold" fill="#2563eb">⃗a</text>
                  
                  <line x1="40" y1="250" x2="115" y2="205" 
                    stroke="#dc2626" strokeWidth="2" markerEnd="url(#arrow-05a)" />
                  <text x="70" y="235" className="text-sm font-bold" fill="#dc2626">0.5⃗a</text>
                </svg>
              </div>

              <div>
                <h4 className="font-semibold text-slate-800 mb-3">计算示例</h4>
                <div className="bg-slate-50 p-4 rounded-lg space-y-3">
                  <div>
                    <div className="text-sm text-slate-600 mb-1">给定：</div>
                    <div className="font-mono text-sm">
                      ⃗a = [2, 2]
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 mb-1">计算：</div>
                    <div className="font-mono text-sm">
                      2·⃗a = [2×2, 2×2] = <span className="text-green-700 font-bold">[4, 4]</span><br />
                      0.5·⃗a = [0.5×2, 0.5×2] = <span className="text-red-700 font-bold">[1, 1]</span><br />
                      -⃗a = [-2, -2] <span className="text-slate-600">(方向相反)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">标量乘法的性质</h4>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• <strong>k {'>'} 1</strong>：向量被拉长，方向不变</li>
                <li>• <strong>0 {'<'} k {'<'} 1</strong>：向量被缩短，方向不变</li>
                <li>• <strong>k {'<'} 0</strong>：向量被缩放，方向相反</li>
                <li>• <strong>k = 0</strong>：结果为零向量</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">向量的模（长度）</h3>
            
            <div className="bg-indigo-50 p-4 rounded-lg mb-4 border-2 border-indigo-200">
              <h4 className="font-semibold text-indigo-900 mb-3 text-center">向量的模</h4>
              <div className="text-center font-mono text-xl mb-3">
                ||⃗a|| = √(a₁² + a₂²)
              </div>
              <div className="text-center text-slate-600 text-sm">
                使用勾股定理计算向量的长度
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-3">示例计算</h4>
                <div className="font-mono text-sm space-y-2">
                  <div>⃗a = [3, 4]</div>
                  <div>||⃗a|| = √(3² + 4²)</div>
                  <div className="ml-12">= √(9 + 16)</div>
                  <div className="ml-12">= √25</div>
                  <div className="ml-12 text-green-700 font-bold">= 5</div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-3">单位向量</h4>
                <p className="text-sm text-slate-700 mb-2">
                  模为1的向量称为<strong>单位向量</strong>。任意非零向量⃗a可以标准化为单位向量：
                </p>
                <div className="font-mono text-center text-lg">
                  ⃗u = ⃗a / ||⃗a||
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg border-l-4 border-cyan-500">
            <h3 className="text-lg font-bold text-cyan-900 mb-3">💡 运算总结</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-3 rounded">
                <div className="font-bold text-blue-700 mb-1">向量加法</div>
                <div className="text-xs text-slate-600">分量相加，几何上是平行四边形法则</div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="font-bold text-red-700 mb-1">向量减法</div>
                <div className="text-xs text-slate-600">分量相减，几何上是从⃗b指向⃗a</div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="font-bold text-purple-700 mb-1">标量乘法</div>
                <div className="text-xs text-slate-600">分量缩放，几何上是向量的伸缩</div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <VectorOperationsDemo />
          </div>
        </section>

        <section className="mb-16" id="section-22-3">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            22.3 向量点积与夹角
          </h2>

          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-rose-700">点积</strong>（内积、数量积）是向量运算中最重要的概念之一，它将两个向量映射为一个标量。
            </p>
            <p className="text-slate-700">
              点积不仅用于计算向量夹角，还是机器学习中相似度度量、投影等概念的基础。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">点积的定义</h3>
            
            <div className="bg-rose-50 p-4 rounded-lg mb-4 border-2 border-rose-200">
              <h4 className="font-semibold text-rose-900 mb-3 text-center">代数定义</h4>
              <div className="text-center font-mono text-xl mb-3">
                ⃗a · ⃗b = a₁b₁ + a₂b₂
              </div>
              <div className="text-center text-slate-600 text-sm">
                对应分量相乘后求和
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-4 border-2 border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-3 text-center">几何定义</h4>
              <div className="text-center font-mono text-xl mb-3">
                ⃗a · ⃗b = ||⃗a|| · ||⃗b|| · cos(θ)
              </div>
              <div className="text-center text-slate-600 text-sm">
                θ 是两向量之间的夹角
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-3">计算示例</h4>
              <div className="font-mono text-sm space-y-2">
                <div>给定：⃗a = [4, 1]，⃗b = [1, 3]</div>
                <div>⃗a · ⃗b = 4×1 + 1×3</div>
                <div className="ml-12">= 4 + 3</div>
                <div className="ml-12 text-green-700 font-bold">= 7</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">向量夹角的计算</h3>
            
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg mb-4 border-2 border-indigo-200">
              <h4 className="font-semibold text-indigo-900 mb-3 text-center">夹角公式</h4>
              <div className="text-center font-mono text-xl mb-3">
                cos(θ) = (⃗a · ⃗b) / (||⃗a|| · ||⃗b||)
              </div>
              <div className="text-center font-mono text-lg mb-2">
                θ = arccos((⃗a · ⃗b) / (||⃗a|| · ||⃗b||))
              </div>
              <div className="text-center text-slate-600 text-sm">
                通过点积和模的比值求夹角
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-slate-800 mb-3">完整计算步骤</h4>
              <div className="font-mono text-sm space-y-2">
                <div className="font-bold text-slate-700">给定：⃗a = [4, 1]，⃗b = [1, 3]</div>
                <div className="mt-3">
                  <div className="text-slate-600">步骤1：计算点积</div>
                  <div className="ml-4">⃗a · ⃗b = 4×1 + 1×3 = 7</div>
                </div>
                <div>
                  <div className="text-slate-600">步骤2：计算模</div>
                  <div className="ml-4">||⃗a|| = √(4² + 1²) = √17 ≈ 4.123</div>
                  <div className="ml-4">||⃗b|| = √(1² + 3²) = √10 ≈ 3.162</div>
                </div>
                <div>
                  <div className="text-slate-600">步骤3：计算余弦值</div>
                  <div className="ml-4">cos(θ) = 7 / (√17 × √10) ≈ 0.537</div>
                </div>
                <div>
                  <div className="text-slate-600">步骤4：计算角度</div>
                  <div className="ml-4 text-green-700 font-bold">θ = arccos(0.537) ≈ 57.5°</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                <div className="font-semibold text-green-900 mb-1">θ = 0°</div>
                <div className="text-xs text-slate-700">⃗a · ⃗b {'>'} 0，同向</div>
              </div>
              <div className="bg-amber-50 p-3 rounded border-l-4 border-amber-500">
                <div className="font-semibold text-amber-900 mb-1">θ = 90°</div>
                <div className="text-xs text-slate-700">⃗a · ⃗b = 0，垂直</div>
              </div>
              <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                <div className="font-semibold text-red-900 mb-1">θ = 180°</div>
                <div className="text-xs text-slate-700">⃗a · ⃗b {'<'} 0，反向</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">点积的性质</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3">代数性质</h4>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>交换律</strong>：⃗a · ⃗b = ⃗b · ⃗a</li>
                  <li>• <strong>分配律</strong>：⃗a · (⃗b + ⃗c) = ⃗a · ⃗b + ⃗a · ⃗c</li>
                  <li>• <strong>标量结合</strong>：(k⃗a) · ⃗b = k(⃗a · ⃗b)</li>
                  <li>• <strong>自身点积</strong>：⃗a · ⃗a = ||⃗a||²</li>
                </ul>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-3">几何应用</h4>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>判断垂直</strong>：⃗a ⊥ ⃗b ⟺ ⃗a · ⃗b = 0</li>
                  <li>• <strong>计算夹角</strong>：通过点积和模计算</li>
                  <li>• <strong>投影长度</strong>：⃗a在⃗b上的投影 = ⃗a · ⃗b / ||⃗b||</li>
                  <li>• <strong>相似度度量</strong>：机器学习中的核心工具</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg border-l-4 border-rose-500">
            <h3 className="text-lg font-bold text-rose-900 mb-3">🎯 点积的重要性</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>机器学习</strong>：相似度计算、神经网络权重更新</li>
              <li>• <strong>几何计算</strong>：投影、距离、夹角</li>
              <li>• <strong>物理应用</strong>：功的计算、力的分解</li>
              <li>• <strong>数据分析</strong>：协方差、相关系数的基础</li>
            </ul>
          </div>

          <div className="mt-8">
            <DotProductExplorer />
          </div>
        </section>

        <section className="mb-16" id="section-22-4">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            22.4 三维向量
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              三维向量是向量概念从平面到空间的自然扩展。在三维空间中，向量可以用三个分量表示，所有的运算法则依然适用。
            </p>
            <p className="text-slate-700">
              三维向量在物理学、计算机图形学、机器学习等领域有广泛应用。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">三维向量的表示</h3>
            
            <div className="bg-indigo-50 p-4 rounded-lg mb-4 border-2 border-indigo-200">
              <h4 className="font-semibold text-indigo-900 mb-3 text-center">三维向量的代数形式</h4>
              <div className="text-center font-mono text-xl mb-3">
                ⃗v = [x, y, z] = x⃗i + y⃗j + z⃗k
              </div>
              <div className="text-center text-slate-600 text-sm">
                其中 ⃗i, ⃗j, ⃗k 是三个标准基向量
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <h4 className="font-semibold text-red-900 mb-2">x轴基向量</h4>
                <div className="font-mono text-sm">⃗i = [1, 0, 0]</div>
                <div className="text-xs text-slate-600 mt-1">沿x轴正方向</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                <h4 className="font-semibold text-green-900 mb-2">y轴基向量</h4>
                <div className="font-mono text-sm">⃗j = [0, 1, 0]</div>
                <div className="text-xs text-slate-600 mt-1">沿y轴正方向</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-900 mb-2">z轴基向量</h4>
                <div className="font-mono text-sm">⃗k = [0, 0, 1]</div>
                <div className="text-xs text-slate-600 mt-1">沿z轴正方向</div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-3">示例</h4>
              <div className="font-mono text-sm space-y-2">
                <div>⃗v = [4, 3, 5]</div>
                <div>⃗v = 4⃗i + 3⃗j + 5⃗k</div>
                <div className="text-slate-600">表示：x方向4个单位，y方向3个单位，z方向5个单位</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">三维向量的运算</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3">向量加法</h4>
                <div className="font-mono text-sm space-y-1">
                  <div>⃗a = [a₁, a₂, a₃]</div>
                  <div>⃗b = [b₁, b₂, b₃]</div>
                  <div className="text-green-700 font-bold">⃗a + ⃗b = [a₁+b₁, a₂+b₂, a₃+b₃]</div>
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-3">点积</h4>
                <div className="font-mono text-sm space-y-1">
                  <div>⃗a · ⃗b = a₁b₁ + a₂b₂ + a₃b₃</div>
                  <div className="text-slate-600 text-xs mt-2">所有二维运算法则在三维中同样适用</div>
                </div>
              </div>

              <div className="bg-rose-50 p-4 rounded-lg">
                <h4 className="font-semibold text-rose-900 mb-3">向量的模</h4>
                <div className="font-mono text-sm space-y-1">
                  <div>||⃗v|| = √(x² + y² + z²)</div>
                  <div className="text-slate-600 text-xs mt-2">三维空间中的距离公式</div>
                </div>
              </div>

              <div className="bg-amber-50 p-4 rounded-lg">
                <h4 className="font-semibold text-amber-900 mb-3">夹角</h4>
                <div className="font-mono text-sm space-y-1">
                  <div>cos(θ) = (⃗a · ⃗b) / (||⃗a|| · ||⃗b||)</div>
                  <div className="text-slate-600 text-xs mt-2">与二维情况完全相同</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border-l-4 border-indigo-500">
            <h3 className="text-lg font-bold text-indigo-900 mb-3">🌟 从三维到高维</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>维度扩展</strong>：所有运算法则在任意维度都成立</li>
              <li>• <strong>机器学习</strong>：通常处理成百上千维的向量</li>
              <li>• <strong>几何直观</strong>：三维是我们能可视化的最高维度</li>
              <li>• <strong>代数表示</strong>：高维向量只能通过代数方法处理</li>
            </ul>
          </div>

          <div className="mt-8">
            <Vector3DVisualizer />
          </div>
        </section>

        <section className="mb-16" id="summary">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-blue-50 via-cyan-50 to-indigo-50 p-8 rounded-xl shadow-sm">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-blue-700 mb-4">🎯 核心概念</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>向量定义</strong>：既有大小又有方向的量</li>
                  <li>• <strong>代数表示</strong>：[x, y] 或 x⃗i + y⃗j</li>
                  <li>• <strong>基向量</strong>：任意向量可以表示为基的线性组合</li>
                  <li>• <strong>向量运算</strong>：加法、减法、标量乘法</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-rose-700 mb-4">🔑 重要公式</h3>
                <ul className="text-sm font-mono text-slate-700 space-y-2">
                  <li>• 向量加法：⃗a + ⃗b = [a₁+b₁, a₂+b₂]</li>
                  <li>• 点积：⃗a · ⃗b = a₁b₁ + a₂b₂</li>
                  <li>• 模：||⃗a|| = √(a₁² + a₂²)</li>
                  <li>• 夹角：cos(θ) = (⃗a·⃗b)/(||⃗a||·||⃗b||)</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-purple-700 mb-4">💡 几何直观</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• 向量是空间中的箭头</li>
                  <li>• 加法遵循平行四边形法则</li>
                  <li>• 点积反映向量的相似程度</li>
                  <li>• 垂直向量的点积为0</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-green-700 mb-4">🚀 应用领域</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>机器学习</strong>：特征向量、梯度下降</li>
                  <li>• <strong>计算机图形学</strong>：3D变换、光照</li>
                  <li>• <strong>物理模拟</strong>：力、速度、加速度</li>
                  <li>• <strong>数据分析</strong>：相似度、距离度量</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch21" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← 上一章
          </Link>
          <Link 
            href="/book3/ch23" 
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all"
          >
            下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
