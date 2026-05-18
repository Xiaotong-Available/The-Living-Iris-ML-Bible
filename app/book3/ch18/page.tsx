'use client';

import Link from 'next/link';
import IndefiniteIntegralExplorer from '@/components/book3/IndefiniteIntegralExplorer';
import IntegralVisualizationDemo from '@/components/book3/IntegralVisualizationDemo';
import RiemannSumComparison from '@/components/book3/RiemannSumComparison';
import DoubleIntegralVisualizer from '@/components/book3/DoubleIntegralVisualizer';

export default function Chapter18() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-sky-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-sky-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第18章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">积分</h1>
          <p className="text-2xl text-sky-100 mb-2">Integration</p>
          <p className="text-sky-200">不定积分、定积分与多重积分</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch17" 
            className="text-sky-600 hover:text-sky-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch17 数值方法</span>
          </Link>
          <Link 
            href="/book3/ch19" 
            className="text-sky-600 hover:text-sky-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch19 优化入门</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-sky-50 to-cyan-50 border-l-4 border-sky-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-sky-900 mb-3">📚 本章内容</h2>
          <p className="text-sky-800 mb-4">
            本章介绍积分学的核心概念：不定积分（原函数）、定积分（曲线下面积）、以及多重积分。
            积分是导数的逆运算，在物理、工程、经济等领域有广泛应用。
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">18.1</strong>
              <div className="text-sm text-slate-600">不定积分</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">18.2</strong>
              <div className="text-sm text-slate-600">定积分</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">18.3</strong>
              <div className="text-sm text-slate-600">多重积分</div>
            </div>
          </div>
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            18.1 不定积分：导数的逆运算
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              在微积分中，如果我们知道函数的导数，那么反过来求原函数的过程就叫做<strong>积分</strong>。
              不定积分也称为<strong>原函数</strong>或<strong>反导数</strong>。
            </p>
            <p className="text-slate-700 mb-4">
              如果函数 F(x) 的导数等于 f(x)，即 F'(x) = f(x)，那么 F(x) 就是 f(x) 的一个原函数。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg mb-6 border-l-4 border-blue-400">
            <h3 className="text-xl font-bold text-blue-900 mb-4">不定积分的定义</h3>
            
            <p className="text-slate-700 mb-4">
              函数 f(x) 的不定积分记作：
            </p>
            
            <div className="bg-blue-50 p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-3xl text-slate-800 mb-4">
                ∫ f(x) dx = F(x) + C
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (1)</p>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-amber-900">
                <strong>说明：</strong>
              </p>
              <ul className="text-sm text-amber-900 space-y-1 ml-4 mt-2">
                <li>• ∫ 称为积分号</li>
                <li>• f(x) 称为被积函数</li>
                <li>• x 称为积分变量</li>
                <li>• dx 称为微分记号</li>
                <li>• F(x) + C 称为 f(x) 的不定积分</li>
                <li>• C 为任意常数，称为积分常数</li>
              </ul>
            </div>

            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-sm text-red-800">
                <strong>⚠️ 重要：</strong>由于常数的导数为 0，所以原函数有无穷多个，它们之间相差一个常数 C。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">不定积分与导数的关系</h3>
            
            <p className="text-slate-700 mb-4">
              积分与导数互为逆运算：
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-center text-xl text-slate-800 mb-2">
                  d/dx [∫ f(x) dx] = f(x)
                </div>
                <p className="text-center text-sm text-slate-600">先积分后求导</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-center text-xl text-slate-800 mb-2">
                  ∫ [dF(x)/dx] dx = F(x) + C
                </div>
                <p className="text-center text-sm text-slate-600">先求导后积分</p>
              </div>
            </div>

            <p className="text-center text-sm text-slate-600">公式 (2)</p>
          </div>

          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-teal-900 mb-4">基本积分公式</h3>
            
            <p className="text-slate-700 mb-4">
              以下是常用函数的不定积分公式（可通过求导验证）：
            </p>
            
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-lg text-slate-800">
                  ∫ x<sup>n</sup> dx = x<sup>n+1</sup>/(n+1) + C  (n ≠ -1)
                </div>
                <p className="text-xs text-slate-600 mt-1">幂函数积分</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-lg text-slate-800">
                  ∫ 1/x dx = ln|x| + C
                </div>
                <p className="text-xs text-slate-600 mt-1">倒数函数积分</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-lg text-slate-800">
                  ∫ e<sup>x</sup> dx = e<sup>x</sup> + C
                </div>
                <p className="text-xs text-slate-600 mt-1">指数函数积分</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-lg text-slate-800">
                  ∫ sin(x) dx = -cos(x) + C
                </div>
                <p className="text-xs text-slate-600 mt-1">正弦函数积分</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-lg text-slate-800">
                  ∫ cos(x) dx = sin(x) + C
                </div>
                <p className="text-xs text-slate-600 mt-1">余弦函数积分</p>
              </div>
            </div>
            
            <p className="text-center text-sm text-slate-600 mt-4">公式 (3)</p>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-amber-900 mb-4">举个例子</h3>
            
            <p className="text-slate-700 mb-4">
              求函数 f(x) = 3x² + 2x 的不定积分。
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-2"><strong>解：</strong></p>
              <div className="space-y-3">
                <div className="font-mono text-lg text-slate-800">
                  ∫ (3x² + 2x) dx
                </div>
                <div className="font-mono text-lg text-slate-800 ml-6">
                  = ∫ 3x² dx + ∫ 2x dx
                </div>
                <div className="font-mono text-lg text-slate-800 ml-6">
                  = 3∫ x² dx + 2∫ x dx
                </div>
                <div className="font-mono text-lg text-slate-800 ml-6">
                  = 3 · x³/3 + 2 · x²/2 + C
                </div>
                <div className="font-mono text-xl text-blue-900 ml-6 font-bold">
                  = x³ + x² + C
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-900">
                <strong>验证：</strong>对结果求导：d/dx(x³ + x² + C) = 3x² + 2x = f(x) ✓
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-purple-900 mb-4">积分的线性性质</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-center text-lg text-slate-800 mb-2">
                  ∫ [f(x) + g(x)] dx = ∫ f(x) dx + ∫ g(x) dx
                </div>
                <p className="text-center text-sm text-slate-600">和的积分</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-center text-lg text-slate-800 mb-2">
                  ∫ k·f(x) dx = k·∫ f(x) dx
                </div>
                <p className="text-center text-sm text-slate-600">常数倍的积分</p>
              </div>
            </div>
            
            <p className="text-center text-sm text-slate-600 mt-4">公式 (4)</p>
          </div>

          <div className="mb-8">
            <IndefiniteIntegralExplorer />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            18.2 定积分：曲线下的面积
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              定积分是积分学中的核心概念，它给出了曲线与 x 轴之间的<strong>有向面积</strong>。
              定积分的几何意义是求曲线 y = f(x) 在区间 [a, b] 上与 x 轴围成的面积。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg mb-6 border-l-4 border-green-400">
            <h3 className="text-xl font-bold text-green-900 mb-4">定积分的定义</h3>
            
            <p className="text-slate-700 mb-4">
              函数 f(x) 在区间 [a, b] 上的定积分记作：
            </p>
            
            <div className="bg-green-50 p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-3xl text-slate-800 mb-4">
                ∫<sub>a</sub><sup>b</sup> f(x) dx
              </div>
              <p className="text-center text-sm text-slate-600">其中 a 为下限，b 为上限</p>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (5)</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>几何意义：</strong>定积分的值等于曲线 y = f(x) 与 x 轴、直线 x = a 和 x = b 围成的有向面积。
                x 轴上方的面积为正，下方的面积为负。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-cyan-900 mb-4">定积分的几何意义</h3>
            
            <svg viewBox="0 0 700 400" className="w-full h-auto mb-4">
              <defs>
                <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{stopColor: 'rgb(134, 239, 172)', stopOpacity: 0.6}} />
                  <stop offset="100%" style={{stopColor: 'rgb(34, 197, 94)', stopOpacity: 0.3}} />
                </linearGradient>
                <marker id="arrowhead-int" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#334155" />
                </marker>
              </defs>
              
              <line x1="50" y1="300" x2="650" y2="300" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead-int)"/>
              <line x1="50" y1="350" x2="50" y2="30" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead-int)"/>
              
              <path d="M 150 280 Q 250 100, 350 150 T 550 200" fill="none" stroke="#3b82f6" strokeWidth="3"/>
              
              <path d="M 200 300 L 200 240 Q 275 120, 350 150 Q 425 180, 500 183 L 500 300 Z" 
                    fill="url(#areaGrad)" stroke="none" opacity="0.7"/>
              
              <line x1="200" y1="300" x2="200" y2="50" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
              <line x1="500" y1="300" x2="500" y2="50" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
              
              <text x="200" y="330" className="text-sm font-semibold" fill="#ef4444" textAnchor="middle">a</text>
              <text x="500" y="330" className="text-sm font-semibold" fill="#ef4444" textAnchor="middle">b</text>
              <text x="350" y="200" className="text-lg font-bold" fill="#10b981">∫ᵃᵇ f(x)dx</text>
              
              <text x="60" y="25" className="text-sm font-semibold" fill="#334155">y</text>
              <text x="660" y="315" className="text-sm font-semibold" fill="#334155">x</text>
              <text x="400" y="90" className="text-base" fill="#3b82f6">y = f(x)</text>
            </svg>
            
            <p className="text-center text-sm text-slate-600">图 1. 定积分的几何意义：曲线下的面积</p>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">牛顿-莱布尼茨公式</h3>
            
            <p className="text-slate-700 mb-4">
              这是联系定积分与不定积分的桥梁，也称为<strong>微积分基本定理</strong>：
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-3xl text-slate-800 mb-4">
                ∫<sub>a</sub><sup>b</sup> f(x) dx = F(b) - F(a)
              </div>
              <p className="text-center text-sm text-slate-600">其中 F(x) 是 f(x) 的任一原函数</p>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (6)</p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-purple-900">
                <strong>简记为：</strong>∫<sub>a</sub><sup>b</sup> f(x) dx = F(x)|<sub>a</sub><sup>b</sup> = F(b) - F(a)
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-900">
                <strong>意义：</strong>这个公式表明，计算定积分只需要找到原函数，然后用上限值减去下限值即可，
                而不需要真正计算极限。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-amber-900 mb-4">举个例子</h3>
            
            <p className="text-slate-700 mb-4">
              计算定积分 ∫<sub>0</sub><sup>2</sup> x² dx
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-2"><strong>解：</strong></p>
              <div className="space-y-3">
                <div className="text-slate-700">
                  <strong>步骤 1：</strong>找原函数：∫ x² dx = x³/3 + C
                </div>
                <div className="text-slate-700">
                  <strong>步骤 2：</strong>应用牛顿-莱布尼茨公式：
                </div>
                <div className="font-mono text-lg text-slate-800 ml-6">
                  ∫<sub>0</sub><sup>2</sup> x² dx = [x³/3]<sub>0</sub><sup>2</sup>
                </div>
                <div className="font-mono text-lg text-slate-800 ml-6">
                  = 2³/3 - 0³/3
                </div>
                <div className="font-mono text-xl text-blue-900 ml-6 font-bold">
                  = 8/3
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>几何解释：</strong>这个值 8/3 ≈ 2.667 表示曲线 y = x² 在区间 [0, 2] 上与 x 轴围成的面积。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-rose-50 to-red-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-rose-900 mb-4">定积分的性质</h3>
            
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-lg text-slate-800 mb-2">
                  ∫<sub>a</sub><sup>b</sup> [f(x) + g(x)] dx = ∫<sub>a</sub><sup>b</sup> f(x) dx + ∫<sub>a</sub><sup>b</sup> g(x) dx
                </div>
                <p className="text-xs text-slate-600">线性性质</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-lg text-slate-800 mb-2">
                  ∫<sub>a</sub><sup>b</sup> k·f(x) dx = k·∫<sub>a</sub><sup>b</sup> f(x) dx
                </div>
                <p className="text-xs text-slate-600">常数倍性质</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-lg text-slate-800 mb-2">
                  ∫<sub>a</sub><sup>b</sup> f(x) dx = ∫<sub>a</sub><sup>c</sup> f(x) dx + ∫<sub>c</sub><sup>b</sup> f(x) dx
                </div>
                <p className="text-xs text-slate-600">区间可加性</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="font-mono text-lg text-slate-800 mb-2">
                  ∫<sub>a</sub><sup>b</sup> f(x) dx = -∫<sub>b</sub><sup>a</sup> f(x) dx
                </div>
                <p className="text-xs text-slate-600">上下限交换</p>
              </div>
            </div>
            
            <p className="text-center text-sm text-slate-600 mt-4">公式 (7)</p>
          </div>

          <div className="mb-8">
            <IntegralVisualizationDemo />
          </div>

          <div className="mb-8">
            <RiemannSumComparison />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            18.3 多重积分：高维空间的体积
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              多重积分是一元定积分向多元函数的推广。二重积分计算曲面下的体积，三重积分计算空间区域的"超体积"。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg mb-6 border-l-4 border-purple-400">
            <h3 className="text-xl font-bold text-purple-900 mb-4">二重积分</h3>
            
            <p className="text-slate-700 mb-4">
              设 f(x, y) 是定义在平面区域 D 上的二元函数，则二重积分定义为：
            </p>
            
            <div className="bg-purple-50 p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-3xl text-slate-800 mb-4">
                ∬<sub>D</sub> f(x, y) dA = ∬<sub>D</sub> f(x, y) dx dy
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (8)</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-blue-900">
                <strong>几何意义：</strong>二重积分表示曲面 z = f(x, y) 与 xy 平面在区域 D 上围成的立体体积。
              </p>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg">
              <p className="text-sm text-amber-900 mb-2">
                <strong>计算方法：</strong>累次积分（Iterated Integration）
              </p>
              <p className="text-sm text-amber-900">
                如果 D = [a, b] × [c, d]（矩形区域），则：
              </p>
              <div className="font-mono text-center text-xl text-amber-900 mt-2">
                ∬<sub>D</sub> f(x, y) dx dy = ∫<sub>c</sub><sup>d</sup> [∫<sub>a</sub><sup>b</sup> f(x, y) dx] dy
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-teal-900 mb-4">二重积分的几何意义</h3>
            
            <svg viewBox="0 0 700 400" className="w-full h-auto mb-4">
              <defs>
                <linearGradient id="surfaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: 'rgb(167, 139, 250)', stopOpacity: 0.7}} />
                  <stop offset="100%" style={{stopColor: 'rgb(139, 92, 246)', stopOpacity: 0.9}} />
                </linearGradient>
              </defs>
              
              <path d="M 150 320 L 550 320 L 550 280 L 150 280 Z" fill="#cbd5e1" opacity="0.5"/>
              
              <path d="M 150 280 Q 250 150, 350 180 Q 450 210, 550 160 L 550 200 Q 450 250, 350 220 Q 250 190, 150 320 Z" 
                    fill="url(#surfaceGrad)" opacity="0.8"/>
              
              <path d="M 150 280 Q 250 150, 350 180 Q 450 210, 550 160" 
                    fill="none" stroke="#8b5cf6" strokeWidth="3"/>
              
              <line x1="150" y1="320" x2="150" y2="280" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
              <line x1="550" y1="320" x2="550" y2="280" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
              
              <text x="150" y="350" className="text-sm font-semibold" fill="#334155">a</text>
              <text x="550" y="350" className="text-sm font-semibold" fill="#334155">b</text>
              <text x="100" y="280" className="text-sm font-semibold" fill="#334155">c</text>
              <text x="100" y="320" className="text-sm font-semibold" fill="#334155">d</text>
              
              <text x="350" y="120" className="text-lg font-bold" fill="#8b5cf6">z = f(x, y)</text>
              <text x="320" y="250" className="text-base font-bold" fill="#10b981">体积 = ∬ f(x,y)dA</text>
              
              <text x="70" y="270" className="text-sm" fill="#334155">y</text>
              <text x="570" y="335" className="text-sm" fill="#334155">x</text>
            </svg>
            
            <p className="text-center text-sm text-slate-600">图 2. 二重积分的几何意义：曲面下的体积</p>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-amber-900 mb-4">举个例子</h3>
            
            <p className="text-slate-700 mb-4">
              计算二重积分 ∬<sub>D</sub> (x + y) dx dy，其中 D = [0, 1] × [0, 2]
            </p>
            
            <div className="bg-white p-6 rounded-lg">
              <p className="text-slate-700 mb-2"><strong>解：</strong></p>
              <div className="space-y-3">
                <div className="font-mono text-lg text-slate-800">
                  ∬<sub>D</sub> (x + y) dx dy = ∫<sub>0</sub><sup>2</sup> [∫<sub>0</sub><sup>1</sup> (x + y) dx] dy
                </div>
                <div className="text-slate-700 ml-6">
                  先计算内层积分（对 x）：
                </div>
                <div className="font-mono text-base text-slate-800 ml-12">
                  ∫<sub>0</sub><sup>1</sup> (x + y) dx = [x²/2 + xy]<sub>0</sub><sup>1</sup> = 1/2 + y
                </div>
                <div className="text-slate-700 ml-6">
                  再计算外层积分（对 y）：
                </div>
                <div className="font-mono text-base text-slate-800 ml-12">
                  ∫<sub>0</sub><sup>2</sup> (1/2 + y) dy = [y/2 + y²/2]<sub>0</sub><sup>2</sup>
                </div>
                <div className="font-mono text-base text-slate-800 ml-12">
                  = (2/2 + 4/2) - 0 = 1 + 2
                </div>
                <div className="font-mono text-xl text-blue-900 ml-6 font-bold">
                  = 3
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">三重积分</h3>
            
            <p className="text-slate-700 mb-4">
              三重积分是二重积分向三维空间的推广：
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-3xl text-slate-800 mb-4">
                ∭<sub>V</sub> f(x, y, z) dV = ∭<sub>V</sub> f(x, y, z) dx dy dz
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (9)</p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-900">
                <strong>应用：</strong>三重积分常用于计算空间物体的质量、重心、转动惯量等物理量。
              </p>
            </div>
          </div>

          <div className="mb-8">
            <DoubleIntegralVisualizer />
          </div>
        </section>

        <section className="mb-16" id="section-18-4">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            18.4 高斯函数积分
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              高斯函数积分有自己的名字——<strong className="text-green-700">高斯积分</strong>（Gaussian integral）。
            </p>
            
            <p className="text-slate-700 mb-4">
              前文提过，高斯函数和高斯分布（Gaussian distribution）联系紧密：因此，高斯积分在概率统计中也有扮演重要角色。
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">➡️</span>
                <p className="text-slate-700">
                  本章想从几何视角和大家聊聊有关高斯积分的一些重要性质，这部分内容和本系列丛书后续内容高斯分布有着密切联系。
                </p>
              </div>
            </div>

            <p className="text-slate-700 mb-6">
              对于一元高斯函数积分，请大家首先留意如下积分结果：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-3xl text-slate-800 mb-4">
                ∫<sub>-∞</sub><sup>∞</sup> exp(-x²) dx = √π
              </div>
              <p className="text-center text-sm text-slate-600">公式 (6)</p>
            </div>

            <p className="text-slate-700 mb-6">
              如图 8 所示，高斯函数 <span className="font-mono">f(x) = exp(-x²)</span> 和整个 x 轴围成的面积为 √π。再次强调，虽 8 中高斯函数趋向正、负无穷时，函数值无限接近 0，但是达不到 0。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <svg viewBox="0 0 800 400" className="w-full h-auto">
                <defs>
                  <linearGradient id="gaussianFill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.3 }} />
                    <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 0.1 }} />
                  </linearGradient>
                </defs>
                
                <line x1="50" y1="350" x2="750" y2="350" stroke="#94a3b8" strokeWidth="2"/>
                <line x1="50" y1="350" x2="50" y2="50" stroke="#94a3b8" strokeWidth="2"/>
                
                <text x="750" y="370" className="text-sm fill-slate-600">x</text>
                <text x="30" y="50" className="text-sm fill-slate-600">f(x)</text>
                
                {[-3, -2, -1, 0, 1, 2, 3].map(val => (
                  <g key={val}>
                    <line x1={50 + (val + 3) * 100} y1="350" x2={50 + (val + 3) * 100} y2="355" stroke="#94a3b8" strokeWidth="1"/>
                    <text x={50 + (val + 3) * 100} y="375" className="text-xs fill-slate-600" textAnchor="middle">{val}</text>
                  </g>
                ))}
                
                {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map(val => (
                  <g key={val}>
                    <line x1="45" y1={350 - val * 250} x2="50" y2={350 - val * 250} stroke="#94a3b8" strokeWidth="1"/>
                    <text x="35" y={355 - val * 250} className="text-xs fill-slate-600" textAnchor="end">{val.toFixed(1)}</text>
                  </g>
                ))}
                
                <path
                  d={(() => {
                    const points: string[] = [];
                    for (let i = 0; i <= 600; i++) {
                      const x = -3 + (i / 600) * 6;
                      const y = Math.exp(-x * x);
                      const px = 50 + (x + 3) * 100;
                      const py = 350 - y * 250;
                      points.push(`${px},${py}`);
                    }
                    return 'M ' + points.join(' L ') + ' L 650,350 L 50,350 Z';
                  })()}
                  fill="url(#gaussianFill)"
                  stroke="none"
                />
                
                <path
                  d={(() => {
                    const points: string[] = [];
                    for (let i = 0; i <= 600; i++) {
                      const x = -3 + (i / 600) * 6;
                      const y = Math.exp(-x * x);
                      const px = 50 + (x + 3) * 100;
                      const py = 350 - y * 250;
                      points.push(`${px},${py}`);
                    }
                    return 'M ' + points.join(' L ');
                  })()}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                />
                
                <text x="450" y="120" className="text-base fill-slate-700 font-mono">
                  ∫<tspan fontSize="12" dy="-5">∞</tspan><tspan fontSize="12" dy="10">-∞</tspan> exp(-x²) dx = √π
                </text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 8. 高斯函数积分无穷积分重积</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-sky-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-cyan-900 mb-4">定积分</h3>
            
            <p className="text-slate-700 mb-4">
              再举个定积分的例子。给定如下积分上下限，计算高斯函数定积分：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-2xl text-slate-800 mb-4">
                ∫<sub>-0.5</sub><sup>1</sup> exp(-x²) dx ≈ 1.208
              </div>
              <p className="text-center text-sm text-slate-600">公式 (7)</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <svg viewBox="0 0 800 400" className="w-full h-auto">
                <line x1="50" y1="350" x2="750" y2="350" stroke="#94a3b8" strokeWidth="2"/>
                <line x1="50" y1="350" x2="50" y2="50" stroke="#94a3b8" strokeWidth="2"/>
                
                <text x="750" y="370" className="text-sm fill-slate-600">x</text>
                <text x="30" y="50" className="text-sm fill-slate-600">f(x)</text>
                
                {[-3, -2, -1, 0, 1, 2, 3].map(val => (
                  <g key={val}>
                    <line x1={50 + (val + 3) * 100} y1="350" x2={50 + (val + 3) * 100} y2="355" stroke="#94a3b8" strokeWidth="1"/>
                    <text x={50 + (val + 3) * 100} y="375" className="text-xs fill-slate-600" textAnchor="middle">{val}</text>
                  </g>
                ))}
                
                <path
                  d={(() => {
                    const points: string[] = [];
                    for (let i = 0; i <= 150; i++) {
                      const x = -0.5 + (i / 150) * 1.5;
                      const y = Math.exp(-x * x);
                      const px = 50 + (x + 3) * 100;
                      const py = 350 - y * 250;
                      points.push(`${px},${py}`);
                    }
                    const x1 = 50 + (-0.5 + 3) * 100;
                    const x2 = 50 + (1 + 3) * 100;
                    return 'M ' + points.join(' L ') + ` L ${x2},350 L ${x1},350 Z`;
                  })()}
                  fill="#3b82f6"
                  fillOpacity="0.3"
                  stroke="none"
                />
                
                <path
                  d={(() => {
                    const points: string[] = [];
                    for (let i = 0; i <= 600; i++) {
                      const x = -3 + (i / 600) * 6;
                      const y = Math.exp(-x * x);
                      const px = 50 + (x + 3) * 100;
                      const py = 350 - y * 250;
                      points.push(`${px},${py}`);
                    }
                    return 'M ' + points.join(' L ');
                  })()}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                />
                
                <line x1={50 + 2.5 * 100} y1="50" x2={50 + 2.5 * 100} y2="350" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
                <line x1={50 + 4 * 100} y1="50" x2={50 + 4 * 100} y2="350" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 9. 高斯函数定积分</p>
            </div>

            <p className="text-slate-700 mb-6">
              前文提过不定积分存在的话，函数的不定积分结果是函数。比如，对高斯函数从 -∞ 积分到 x 得到：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-2xl text-slate-800 mb-4">
                F(x) = ∫<sub>-∞</sub><sup>x</sup> exp(-t²) dt
              </div>
              <p className="text-center text-sm text-slate-600">公式 (8)</p>
            </div>

            <p className="text-slate-700 mb-4">
              图 10 中蓝色曲线所示为上述高斯积分 F(x) 随 x 变化。
            </p>

            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
              <p className="text-sm text-red-900">
                <strong>⚠️ 注意：</strong>高斯函数没有解析解。
              </p>
            </div>

            <p className="text-slate-700 mb-6">
              这样 (7) 可以用 F(x) 计算如下定积分：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-xl text-slate-800 mb-4">
                ∫<sub>-0.5</sub><sup>1</sup> exp(-x²) dx = F(1) - F(-0.5) ≈ 1.633 - 0.425 = 1.208
              </div>
              <p className="text-center text-sm text-slate-600">公式 (9)</p>
            </div>

            <p className="text-slate-700 mb-6">
              图 10 所示为利用 F(x) 计算 (7) 定积分原理。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <svg viewBox="0 0 800 450" className="w-full h-auto">
                <line x1="50" y1="400" x2="750" y2="400" stroke="#94a3b8" strokeWidth="2"/>
                <line x1="50" y1="400" x2="50" y2="50" stroke="#94a3b8" strokeWidth="2"/>
                
                <text x="750" y="420" className="text-sm fill-slate-600">x</text>
                <text x="30" y="50" className="text-sm fill-slate-600">F(x)</text>
                
                {[-3, -2, -1, 0, 1, 2, 3].map(val => (
                  <g key={val}>
                    <line x1={50 + (val + 3) * 100} y1="400" x2={50 + (val + 3) * 100} y2="405" stroke="#94a3b8" strokeWidth="1"/>
                    <text x={50 + (val + 3) * 100} y="425" className="text-xs fill-slate-600" textAnchor="middle">{val}</text>
                  </g>
                ))}
                
                {[0, 0.5, 1.0, 1.5, 2.0].map(val => (
                  <g key={val}>
                    <line x1="45" y1={400 - val * 150} x2="50" y2={400 - val * 150} stroke="#94a3b8" strokeWidth="1"/>
                    <text x="35" y={405 - val * 150} className="text-xs fill-slate-600" textAnchor="end">{val.toFixed(1)}</text>
                  </g>
                ))}
                
                <path
                  d={(() => {
                    const erf = (x: number) => {
                      const sign = x >= 0 ? 1 : -1;
                      const absX = Math.abs(x);
                      const t = 1 / (1 + 0.3275911 * absX);
                      const tau = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
                      return sign * (1 - tau * Math.exp(-absX * absX));
                    };
                    const points: string[] = [];
                    for (let i = 0; i <= 600; i++) {
                      const x = -3 + (i / 600) * 6;
                      const F = (erf(x) + 1) * Math.sqrt(Math.PI) / 2;
                      const px = 50 + (x + 3) * 100;
                      const py = 400 - F * 150;
                      points.push(`${px},${py}`);
                    }
                    return 'M ' + points.join(' L ');
                  })()}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                />
                
                <line x1={50 + 2.5 * 100} y1="50" x2={50 + 2.5 * 100} y2="400" stroke="#ef4444" strokeWidth="2"/>
                <line x1={50 + 4 * 100} y1="50" x2={50 + 4 * 100} y2="400" stroke="#ef4444" strokeWidth="2"/>
                
                <line x1={50} y1={400 - 0.425 * 150} x2={50 + 2.5 * 100} y2={400 - 0.425 * 150} stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
                <line x1={50} y1={400 - 1.633 * 150} x2={50 + 4 * 100} y2={400 - 1.633 * 150} stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
                
                <text x={50 + 2.5 * 100 - 80} y={400 - 0.425 * 150 - 10} className="text-sm fill-red-600">F(-0.5)</text>
                <text x={50 + 4 * 100 + 10} y={400 - 1.633 * 150 - 10} className="text-sm fill-red-600">F(1)</text>
                
                <text x="200" y="100" className="text-base fill-slate-700 font-mono">F(x)</text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 10. 用 F(x) 计算高斯定积分</p>
            </div>

            <p className="text-slate-700 mb-6">
              另外注意下面这个积分公式：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-2xl text-slate-800 mb-4">
                ∫<sub>-∞</sub><sup>∞</sup> (1/√(2π)) exp(-x²/2) dx = 1
              </div>
              <p className="text-center text-sm text-slate-600">公式 (10)</p>
            </div>

            <p className="text-slate-700">
              看到这个公式，大家是否联想到一元标准正态分布概率密度函数 PDF。分母上为 √(2π) 作用是归一化，也就是让函数和整个横轴围成的面积为 1。这解释了为什么高斯分布概率密度函数的分母上有 √(2π) 这个缩放系数。
            </p>
          </div>
        </section>

        <section className="mb-16" id="section-18-5">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            18.5 误差函数
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              上一节提过高斯函数没有解析解，也就是说下述积分没有初等函数的解析表达式。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-2xl text-slate-800 mb-4">
                F(x) = ∫<sub>-∞</sub><sup>x</sup> exp(-t²) dt
              </div>
              <p className="text-center text-sm text-slate-600">公式 (11)</p>
            </div>

            <p className="text-slate-700 mb-4">
              既然没有解析解，只好为其取一个名字并直接拿它做特殊函数使用，这个函数就是<strong className="text-purple-700">误差函数</strong>（error function），用 erf(x) 代表。误差函数定义如下：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-2xl text-slate-800 mb-4">
                erf(x) = (2/√π) ∫<sub>0</sub><sup>x</sup> exp(-t²) dt
              </div>
              <p className="text-center text-sm text-slate-600">公式 (12)</p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <p className="text-sm text-blue-900 mb-2">
                <strong>💡 注意：</strong>上述定积分下限从 -∞ 变成 0；
              </p>
              <p className="text-sm text-blue-900">
                积分前面还多了一个系数 2/√π。
              </p>
            </div>

            <p className="text-slate-700 mb-6">
              如图 11 所示，误差函数 erf(x) 是奇函数，关于原点对称；且当 x → ∞ 时，erf(x) → 1；当 x → -∞ 时，erf(x) → -1。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <svg viewBox="0 0 800 450" className="w-full h-auto">
                <line x1="50" y1="225" x2="750" y2="225" stroke="#94a3b8" strokeWidth="2"/>
                <line x1="400" y1="400" x2="400" y2="50" stroke="#94a3b8" strokeWidth="2"/>
                
                <text x="750" y="245" className="text-sm fill-slate-600">x</text>
                <text x="410" y="50" className="text-sm fill-slate-600">erf(x)</text>
                
                {[-3, -2, -1, 0, 1, 2, 3].map(val => (
                  <g key={val}>
                    <line x1={400 + val * 100} y1="225" x2={400 + val * 100} y2="230" stroke="#94a3b8" strokeWidth="1"/>
                    <text x={400 + val * 100} y="250" className="text-xs fill-slate-600" textAnchor="middle">{val}</text>
                  </g>
                ))}
                
                {[-1, -0.5, 0, 0.5, 1].map(val => (
                  <g key={val}>
                    <line x1="395" y1={225 - val * 150} x2="400" y2={225 - val * 150} stroke="#94a3b8" strokeWidth="1"/>
                    <text x="380" y={230 - val * 150} className="text-xs fill-slate-600" textAnchor="end">{val}</text>
                  </g>
                ))}
                
                <path
                  d={(() => {
                    const erf = (x: number) => {
                      const sign = x >= 0 ? 1 : -1;
                      const absX = Math.abs(x);
                      const t = 1 / (1 + 0.3275911 * absX);
                      const tau = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
                      return sign * (1 - tau * Math.exp(-absX * absX));
                    };
                    const points: string[] = [];
                    for (let i = 0; i <= 600; i++) {
                      const x = -3 + (i / 600) * 6;
                      const y = erf(x);
                      const px = 400 + x * 100;
                      const py = 225 - y * 150;
                      points.push(`${px},${py}`);
                    }
                    return 'M ' + points.join(' L ');
                  })()}
                  fill="none"
                  stroke="#7c3aed"
                  strokeWidth="3"
                />
                
                <line x1="50" y1={225 - 150} x2="750" y2={225 - 150} stroke="#ef4444" strokeWidth="1" strokeDasharray="5,5"/>
                <line x1="50" y1={225 + 150} x2="750" y2={225 + 150} stroke="#ef4444" strokeWidth="1" strokeDasharray="5,5"/>
                
                <text x="720" y={225 - 150 - 10} className="text-sm fill-red-600">1</text>
                <text x="720" y={225 + 150 + 20} className="text-sm fill-red-600">-1</text>
                
                <text x="500" y="120" className="text-base fill-slate-700 font-mono">erf(x)</text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 11. 误差函数曲线</p>
            </div>
          </div>
        </section>

        <section className="mb-16" id="section-18-6">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            18.6 二重积分详解
          </h2>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              18.3 节简单讨论了多重积分。本节进一步说明二重积分。
            </p>

            <h3 className="text-xl font-bold text-amber-900 mb-4">直角坐标系中的二重积分</h3>
            
            <p className="text-slate-700 mb-4">
              对于二元函数 <span className="font-mono">f(x,y)</span>，二重积分计算如下：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-2xl text-slate-800 mb-4">
                ∬<sub>D</sub> f(x,y) dA = ∫<sub>y₁</sub><sup>y₂</sup> ∫<sub>x₁</sub><sup>x₂</sup> f(x,y) dx dy
              </div>
              <p className="text-center text-sm text-slate-600">公式 (13)</p>
            </div>

            <p className="text-slate-700 mb-6">
              其中 D 为积分区域，dA 代表面积微元。二重积分可以理解为先对 x 积分，然后对 y 积分，或者反过来。
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <p className="text-sm text-blue-900">
                <strong>💡 几何意义：</strong>二重积分表示曲面 z = f(x,y) 与 xy 平面之间的体积。
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <svg viewBox="0 0 800 500" className="w-full h-auto">
                <defs>
                  <linearGradient id="surfaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.6 }} />
                    <stop offset="100%" style={{ stopColor: '#8b5cf6', stopOpacity: 0.6 }} />
                  </linearGradient>
                </defs>
                
                <text x="400" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                  二重积分的几何意义
                </text>
                
                <g transform="translate(400, 300)">
                  <line x1="-200" y1="0" x2="200" y2="0" stroke="#94a3b8" strokeWidth="2"/>
                  <line x1="0" y1="50" x2="0" y2="-200" stroke="#94a3b8" strokeWidth="2"/>
                  <line x1="-100" y1="100" x2="100" y2="-100" stroke="#94a3b8" strokeWidth="2"/>
                  
                  <text x="210" y="5" className="text-sm fill-slate-600">x</text>
                  <text x="5" y="-205" className="text-sm fill-slate-600">z</text>
                  <text x="105" y="-95" className="text-sm fill-slate-600">y</text>
                  
                  <path
                    d={(() => {
                      const points: string[] = [];
                      for (let i = 0; i <= 20; i++) {
                        for (let j = 0; j <= 20; j++) {
                          const x = -1 + (i / 20) * 2;
                          const y = -1 + (j / 20) * 2;
                          const z = Math.exp(-(x*x + y*y));
                          const px = x * 100 + y * 100;
                          const py = -z * 150 + y * (-100);
                          if (j === 0) {
                            if (i === 0) points.push(`M ${px} ${py}`);
                            else points.push(`L ${px} ${py}`);
                          }
                        }
                      }
                      return points.join(' ');
                    })()}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="1"
                    opacity="0.4"
                  />
                  
                  <ellipse cx="0" cy="0" rx="100" ry="50" fill="#f59e0b" fillOpacity="0.3" stroke="#f59e0b" strokeWidth="2"/>
                  
                  <path
                    d="M -100,50 Q 0,-100 100,50 L 100,50 Q 0,100 -100,50 Z"
                    fill="url(#surfaceGrad)"
                    opacity="0.7"
                  />
                  
                  <text x="-150" y="-120" className="text-sm fill-blue-700">z = f(x,y)</text>
                  <text x="0" y="80" className="text-sm fill-orange-700" textAnchor="middle">区域 D</text>
                  
                  <path
                    d="M -100,0 L -100,50 M 100,0 L 100,50"
                    stroke="#ef4444"
                    strokeWidth="1.5"
                    strokeDasharray="3,3"
                  />
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 12. 二重积分表示曲面下的体积</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-teal-900 mb-4">极坐标系中的二重积分</h3>
            
            <p className="text-slate-700 mb-4">
              当积分区域具有圆形对称性时，使用极坐标系会更方便。极坐标变换如下：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="space-y-2">
                <div className="font-mono text-center text-xl text-slate-800">
                  x = r cos(θ)
                </div>
                <div className="font-mono text-center text-xl text-slate-800">
                  y = r sin(θ)
                </div>
                <div className="font-mono text-center text-xl text-slate-800 mt-4">
                  dA = r dr dθ
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (14)</p>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
              <p className="text-sm text-yellow-900">
                <strong>⚠️ 重要：</strong>极坐标系中，面积微元 dA = r dr dθ，多了一个 r 因子，这是<strong>雅可比行列式</strong>的结果。
              </p>
            </div>

            <p className="text-slate-700 mb-6">
              因此，极坐标系中的二重积分为：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-2xl text-slate-800 mb-4">
                ∬<sub>D</sub> f(x,y) dA = ∫<sub>θ₁</sub><sup>θ₂</sup> ∫<sub>r₁</sub><sup>r₂</sup> f(r cos θ, r sin θ) r dr dθ
              </div>
              <p className="text-center text-sm text-slate-600">公式 (15)</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <svg viewBox="0 0 800 500" className="w-full h-auto">
                <text x="400" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                  极坐标系中的积分区域
                </text>
                
                <g transform="translate(400, 280)">
                  <line x1="-250" y1="0" x2="250" y2="0" stroke="#94a3b8" strokeWidth="2"/>
                  <line x1="0" y1="200" x2="0" y2="-200" stroke="#94a3b8" strokeWidth="2"/>
                  
                  <text x="260" y="5" className="text-sm fill-slate-600">x</text>
                  <text x="5" y="-210" className="text-sm fill-slate-600">y</text>
                  
                  {[1, 2, 3].map(r => (
                    <circle key={r} cx="0" cy="0" r={r * 60} fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3"/>
                  ))}
                  
                  {[0, 30, 60, 90, 120, 150].map(angle => {
                    const rad = (angle * Math.PI) / 180;
                    const x2 = Math.cos(rad) * 180;
                    const y2 = -Math.sin(rad) * 180;
                    return (
                      <line key={angle} x1="0" y1="0" x2={x2} y2={y2} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3"/>
                    );
                  })}
                  
                  <path
                    d={(() => {
                      const r1 = 60, r2 = 120;
                      const theta1 = 30, theta2 = 120;
                      const points: string[] = [];
                      
                      for (let i = 0; i <= 20; i++) {
                        const theta = (theta1 + (theta2 - theta1) * i / 20) * Math.PI / 180;
                        const x = r1 * Math.cos(theta);
                        const y = -r1 * Math.sin(theta);
                        if (i === 0) points.push(`M ${x} ${y}`);
                        else points.push(`L ${x} ${y}`);
                      }
                      
                      for (let i = 0; i <= 20; i++) {
                        const theta = (theta2 - (theta2 - theta1) * i / 20) * Math.PI / 180;
                        const x = r2 * Math.cos(theta);
                        const y = -r2 * Math.sin(theta);
                        points.push(`L ${x} ${y}`);
                      }
                      
                      points.push('Z');
                      return points.join(' ');
                    })()}
                    fill="#3b82f6"
                    fillOpacity="0.3"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                  
                  <line x1="0" y1="0" x2={Math.cos(30 * Math.PI / 180) * 120} y2={-Math.sin(30 * Math.PI / 180) * 120} stroke="#ef4444" strokeWidth="2"/>
                  <line x1="0" y1="0" x2={Math.cos(120 * Math.PI / 180) * 120} y2={-Math.sin(120 * Math.PI / 180) * 120} stroke="#ef4444" strokeWidth="2"/>
                  
                  <text x="30" y="-15" className="text-sm fill-slate-700">r</text>
                  <text x="35" y="-60" className="text-sm fill-red-600">θ</text>
                  
                  <circle cx="0" cy="0" r="60" fill="none" stroke="#ef4444" strokeWidth="2"/>
                  <circle cx="0" cy="0" r="120" fill="none" stroke="#ef4444" strokeWidth="2"/>
                  
                  <text x={Math.cos(75 * Math.PI / 180) * 90} y={-Math.sin(75 * Math.PI / 180) * 90} className="text-sm fill-blue-700" textAnchor="middle">D</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 13. 极坐标系中的扇形积分区域</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-rose-900 mb-4">计算示例</h3>
            
            <p className="text-slate-700 mb-4">
              <strong>例题：</strong>计算圆形区域 x² + y² ≤ 1 上的二重积分：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="font-mono text-center text-2xl text-slate-800 mb-4">
                ∬<sub>D</sub> (x² + y²) dA
              </div>
            </div>

            <p className="text-slate-700 mb-4">
              <strong>解法：</strong>使用极坐标系，令 x = r cos θ，y = r sin θ，则：
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="space-y-3">
                <div className="font-mono text-lg text-slate-800">
                  ∬<sub>D</sub> (x² + y²) dA = ∫<sub>0</sub><sup>2π</sup> ∫<sub>0</sub><sup>1</sup> r² · r dr dθ
                </div>
                <div className="font-mono text-lg text-slate-800 text-center">
                  = ∫<sub>0</sub><sup>2π</sup> ∫<sub>0</sub><sup>1</sup> r³ dr dθ
                </div>
                <div className="font-mono text-lg text-slate-800 text-center">
                  = ∫<sub>0</sub><sup>2π</sup> [r⁴/4]<sub>0</sub><sup>1</sup> dθ
                </div>
                <div className="font-mono text-lg text-slate-800 text-center">
                  = ∫<sub>0</sub><sup>2π</sup> (1/4) dθ
                </div>
                <div className="font-mono text-lg text-slate-800 text-center">
                  = (1/4) · 2π = <strong className="text-blue-700">π/2</strong>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (16)</p>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-4">
              <p className="text-sm text-green-900">
                <strong>✓ 结论：</strong>通过极坐标变换，原本复杂的二重积分变得简单易算。这展示了选择合适坐标系的重要性。
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-sky-50 to-cyan-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-sky-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">∫</div>
                <div className="font-semibold text-blue-900">不定积分</div>
                <div className="text-xs text-slate-600 mt-2">原函数/反导数</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">∫ᵃᵇ</div>
                <div className="font-semibold text-green-900">定积分</div>
                <div className="text-xs text-slate-600 mt-2">曲线下面积</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">∬∭</div>
                <div className="font-semibold text-purple-900">多重积分</div>
                <div className="text-xs text-slate-600 mt-2">体积与高维</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>不定积分是导数的逆运算，结果包含任意常数 C</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>定积分给出有向面积，通过牛顿-莱布尼茨公式计算</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>二重积分计算曲面下体积，三重积分用于空间问题</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">▸</span>
                  <span>微积分基本定理联系了微分与积分</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-blue-900 mb-4">🎯 实际应用</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">物理学</strong>
                <p className="text-sm text-slate-600 mt-2">
                  位移、速度、加速度的关系；功、能量的计算；电荷分布与电场强度。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">工程学</strong>
                <p className="text-sm text-slate-600 mt-2">
                  结构受力分析、流体力学、热传导问题的求解。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">经济学</strong>
                <p className="text-sm text-slate-600 mt-2">
                  消费者剩余、生产者剩余的计算；资本积累模型。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-red-700">概率统计</strong>
                <p className="text-sm text-slate-600 mt-2">
                  连续随机变量的概率分布、期望值和方差的计算。
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch17" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch17 数值方法
          </Link>
          <Link 
            href="/book3/ch19" 
            className="px-6 py-3 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch19 优化入门 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
