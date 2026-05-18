'use client';

import Link from 'next/link';
import TaylorApproximationDemo from '@/components/book3/TaylorApproximationDemo';
import BivariateApproximationDemo from '@/components/book3/BivariateApproximationDemo';
import NumericalDifferentiationDemo from '@/components/book3/NumericalDifferentiationDemo';
import RootFindingComparison from '@/components/book3/RootFindingComparison';

export default function Chapter17() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-amber-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第17章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">数值方法</h1>
          <p className="text-2xl text-amber-100 mb-2">Numerical Methods</p>
          <p className="text-amber-200">泰勒展开、数值微分与数值求根</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch16" 
            className="text-amber-600 hover:text-amber-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch16 偏导数</span>
          </Link>
          <Link 
            href="/book3/ch18" 
            className="text-amber-600 hover:text-amber-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch18 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-amber-900 mb-3">📚 本章内容</h2>
          <p className="text-amber-800 mb-4">
            本章介绍数值分析中的核心方法：泰勒展开用于函数近似，数值微分用于导数计算，
            数值求根方法（二分法、牛顿法、割线法）用于方程求解。
          </p>
          <div className="grid md:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">17.1-17.2</strong>
              <div className="text-sm text-slate-600">泰勒展开</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">17.3</strong>
              <div className="text-sm text-slate-600">二元近似</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">17.4</strong>
              <div className="text-sm text-slate-600">数值微分</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-red-700">17.5-17.7</strong>
              <div className="text-sm text-slate-600">数值求根</div>
            </div>
          </div>
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            17.1-17.2 泰勒展开近似
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              泰勒展开将复杂函数在某点附近用多项式近似，阶数越高近似越精确。
              对于eˣ，在x₀处的n阶泰勒展开为：Σ(k=0 to n) eˣ⁰/k! · (x-x₀)ᵏ
            </p>
            <div className="bg-white p-3 rounded text-sm text-slate-600">
              <strong>关键点：</strong>展开点附近近似最好，远离展开点误差增大
            </div>
          </div>

          <div className="mb-8">
            <TaylorApproximationDemo />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            17.4 二元泰勒展开：用多项式曲面近似
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              上一节介绍的二元泰勒展开也可以扩展到多元函数。本节以二元函数为例介绍多元函数泰勒展开。
            </p>
            <p className="text-slate-700 mb-4">
              给定二元函数 f(x₁, x₂)，它的泰勒展开可以写成：
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg mb-6 border-l-4 border-purple-400">
            <div className="font-mono text-center mb-6">
              <div className="text-xl text-slate-800 mb-4">
                f(x₁, x₂) = f(a, b) + f<sub>x₁</sub>(a, b)(x₁ - a) + f<sub>x₂</sub>(a, b)(x₂ - b)
              </div>
              <div className="text-xl text-slate-800 mb-4">
                + <span className="text-purple-600">1/2!</span>[f<sub>x₁x₁</sub>(a, b)(x₁ - a)² + 2f<sub>x₁x₂</sub>(a, b)(x₁ - a)(x₂ - b) + f<sub>x₂x₂</sub>(a, b)(x₂ - b)²] + ...
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (20)</p>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-red-800">
                <strong>⚠️ 注意：</strong>式中假定两个混合偏导相等，即 f<sub>x₁x₂</sub>(a, b) = f<sub>x₂x₁</sub>(a, b)。
              </p>
            </div>

            <p className="text-slate-700 mb-4">将 (20) 写成矩阵运算形式：</p>
            
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="font-mono text-center text-lg text-slate-800 mb-4">
                f(x₁, x₂) = f(a, b) + [f<sub>x₁</sub>(a, b), f<sub>x₂</sub>(a, b)] · [x₁ - a, x₂ - b]<sup>T</sup>
              </div>
              <div className="font-mono text-center text-lg text-slate-800 mb-4">
                + <span className="text-blue-600">1/2!</span>[x₁ - a, x₂ - b] · 
                <span className="inline-block mx-2">
                  [f<sub>x₁x₁</sub>(a, b)  f<sub>x₁x₂</sub>(a, b)]<br/>
                  [f<sub>x₁x₂</sub>(a, b)  f<sub>x₂x₂</sub>(a, b)]
                </span> · [x₁ - a, x₂ - b]<sup>T</sup> + ...
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (21)</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              如图 16 所示，从几何角度，二元函数泰勒展开相当于，水平面、斜面、二次曲面、三次曲面等多项式曲面叠加。
            </p>
            
            <svg viewBox="0 0 800 200" className="w-full h-auto mb-4">
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{stopColor: 'rgb(239, 246, 255)', stopOpacity: 1}} />
                  <stop offset="100%" style={{stopColor: 'rgb(219, 234, 254)', stopOpacity: 1}} />
                </linearGradient>
              </defs>
              
              <text x="50" y="30" className="text-sm font-semibold" fill="#334155">f(x)</text>
              <rect x="20" y="60" width="100" height="100" fill="url(#grad1)" stroke="#94a3b8" strokeWidth="2" rx="4"/>
              <text x="40" y="180" className="text-xs" fill="#64748b">Constant</text>
              
              <text x="180" y="100" className="text-2xl font-bold" fill="#f59e0b">≈</text>
              
              <rect x="220" y="60" width="100" height="100" fill="url(#grad1)" stroke="#94a3b8" strokeWidth="2" rx="4"/>
              <text x="240" y="180" className="text-xs" fill="#64748b">Constant</text>
              
              <text x="340" y="100" className="text-2xl font-bold" fill="#3b82f6">+</text>
              
              <rect x="380" y="60" width="100" height="100" fill="url(#grad1)" stroke="#94a3b8" strokeWidth="2" rx="4"/>
              <line x1="390" y1="150" x2="470" y2="70" stroke="#3b82f6" strokeWidth="3"/>
              <text x="410" y="180" className="text-xs" fill="#64748b">Linear</text>
              
              <text x="500" y="100" className="text-2xl font-bold" fill="#8b5cf6">+</text>
              
              <rect x="540" y="60" width="100" height="100" fill="url(#grad1)" stroke="#94a3b8" strokeWidth="2" rx="4"/>
              <path d="M 550 130 Q 590 70, 630 130" fill="none" stroke="#8b5cf6" strokeWidth="3"/>
              <text x="560" y="180" className="text-xs" fill="#64748b">Quadratic</text>
              
              <text x="660" y="100" className="text-2xl font-bold" fill="#ec4899">+</text>
              
              <rect x="700" y="60" width="100" height="100" fill="url(#grad1)" stroke="#94a3b8" strokeWidth="2" rx="4"/>
              <text x="730" y="180" className="text-xs" fill="#64748b">...</text>
            </svg>
            
            <p className="text-center text-sm text-slate-600 mt-4">图 16. 二元函数泰勒展开示意图</p>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-amber-900 mb-4">举个例子</h3>
            
            <p className="text-slate-700 mb-4">给定如下二元高斯函数：</p>
            
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-slate-800">
                y = f(x₁, x₂) = exp(-(x₁² + x₂²))
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (22)</p>
            </div>

            <p className="text-slate-700 mb-4">二元函数 f(x₁, x₂) 一阶偏导为：</p>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-lg text-slate-800 mb-2">
                f<sub>x₁</sub>(x₁, x₂) = ∂f/∂x₁(x₁, x₂) = -2x₁ exp(-(x₁² + x₂²))
              </div>
              <div className="font-mono text-center text-lg text-slate-800">
                f<sub>x₂</sub>(x₁, x₂) = ∂f/∂x₂(x₁, x₂) = -2x₂ exp(-(x₁² + x₂²))
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (23)</p>
            </div>

            <p className="text-slate-700 mb-4">
              图 17 所示为两个一阶偏导导数的平面等高线图。图中，x 为展开点位置，水平等高线表示 (-0.1, -0.2)。
            </p>

            <p className="text-slate-700 mb-4">(22) 中二元函数 f(x₁, x₂) 二阶偏导为：</p>
            
            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <div className="font-mono text-sm text-slate-800 mb-2">
                f<sub>x₁x₁</sub>(x₁, x₂) = ∂²f/∂x₁²(x₁, x₂) = (-2 + 4x₁²) exp(-(x₁² + x₂²))
              </div>
              <div className="font-mono text-sm text-slate-800 mb-2">
                f<sub>x₂x₂</sub>(x₁, x₂) = ∂²f/∂x₂²(x₁, x₂) = (-2 + 4x₂²) exp(-(x₁² + x₂²))
              </div>
              <div className="font-mono text-sm text-slate-800 mb-2">
                f<sub>x₁x₂</sub>(x₁, x₂) = ∂²f/∂x₁∂x₂(x₁, x₂) = 4x₁x₂ exp(-(x₁² + x₂²))
              </div>
              <div className="font-mono text-sm text-slate-800">
                f<sub>x₂x₁</sub>(x₁, x₂) = ∂²f/∂x₂∂x₁(x₁, x₂) = 4x₁x₂ exp(-(x₁² + x₂²))
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (24)</p>
            </div>

            <p className="text-slate-700 mb-4">显然，两个混合偏导相等，即：</p>
            
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-slate-800">
                f<sub>x₁x₂</sub>(x₁, x₂) = f<sub>x₂x₁</sub>(x₁, x₂)
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (25)</p>
            </div>

            <p className="text-slate-700 mb-4">图 18 所示为两个二阶偏导函数的平面等高线图。</p>

            <p className="text-slate-700 mb-4">展开点 x (−0.1, −0.2) 处函数值、一阶、二阶偏导数具体值为：</p>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="font-mono text-sm text-slate-800 mb-2">
                f(−0.1, −0.2) = 0.951
              </div>
              <div className="font-mono text-sm text-slate-800 mb-2">
                f<sub>x₁</sub>(−0.1, −0.2) = 0.190, f<sub>x₂</sub>(−0.1, −0.2) = 0.380
              </div>
              <div className="font-mono text-sm text-slate-800 mb-2">
                f<sub>x₁x₁</sub>(−0.1, −0.2) = −1.864
              </div>
              <div className="font-mono text-sm text-slate-800 mb-2">
                f<sub>x₂x₂</sub>(−0.1, −0.2) = −1.750
              </div>
              <div className="font-mono text-sm text-slate-800">
                f<sub>x₁x₂</sub>(−0.1, −0.2) = f<sub>x₂x₁</sub>(−0.1, −0.2) = 0.076
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (26)</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-900 mb-4">常数项</h3>
            
            <p className="text-slate-700 mb-4">
              类似前文，我们在本节也采用逐步分析。首先用二元常函数来估计 f(x₁, x₂)：
            </p>
            
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-slate-800">
                f(x₁, x₂) ≈ <span className="underline decoration-red-500 decoration-2">f(a, b)</span>
              </div>
              <p className="text-center text-sm text-slate-600 mt-2">Constant</p>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (27)</p>
            </div>

            <p className="text-slate-700 mb-4">
              这相当于用一个平行于 x₁x₂ 平面的水平面来近似 f(x₁, x₂)。
            </p>

            <p className="text-slate-700 mb-4">
              图 19 所示为用常函数来估计二元高斯函数，常数函数对应解析式为：
            </p>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="font-mono text-center text-lg text-slate-800">
                f(x₁, x₂) ≈ f(−0.1, −0.2) = 0.951
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (28)</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-teal-900 mb-4">一阶函数</h3>
            
            <p className="text-slate-700 mb-4">用一阶泰勒展开估计 f(x₁, x₂)：</p>
            
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-lg text-slate-800">
                f(x₁, x₂) ≈ <span className="underline decoration-red-500 decoration-2">f(a, b)</span> + 
                <span className="underline decoration-blue-500 decoration-2">f<sub>x₁</sub>(a, b)(x₁ - a) + f<sub>x₂</sub>(a, b)(x₂ - b)</span>
              </div>
              <p className="text-center text-sm text-slate-600 mt-2">
                <span className="text-red-600">Constant</span> + <span className="text-blue-600">Plane</span>
              </p>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (29)</p>
            </div>

            <p className="text-slate-700 mb-4">相当于水平面 + 斜面 叠加来近似 f(x₁, x₂)。</p>

            <p className="text-slate-700 mb-4">
              图 20 所示为一阶泰勒展开估计原函数。二元一次函数对应解析式为：
            </p>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="font-mono text-sm text-slate-800 mb-2">
                f(x₁, x₂) ≈ f(−0.1, −0.2) + f<sub>x₁</sub>(−0.1, −0.2)(x₁ − (−0.1)) + f<sub>x₂</sub>(−0.1, −0.2)(x₂ − (−0.2))
              </div>
              <div className="font-mono text-center text-lg text-slate-800">
                = 0.951 + 0.190(x₁ + 0.1) + 0.380(x₂ + 0.2)
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (30)</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-violet-900 mb-4">二阶函数</h3>
            
            <p className="text-slate-700 mb-4">用二阶泰勒展开估计 f(x₁, x₂)：</p>
            
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-sm text-slate-800 mb-2">
                f(x₁, x₂) ≈ <span className="underline decoration-red-500 decoration-2">f(a, b)</span> + 
                <span className="underline decoration-blue-500 decoration-2">f<sub>x₁</sub>(a, b)(x₁ - a) + f<sub>x₂</sub>(a, b)(x₂ - b)</span>
              </div>
              <div className="font-mono text-sm text-slate-800">
                + <span className="underline decoration-purple-500 decoration-2">1/2![f<sub>x₁x₁</sub>(a, b)(x₁ - a)² + 2f<sub>x₁x₂</sub>(a, b)(x₁ - a)(x₂ - b) + f<sub>x₂x₂</sub>(a, b)(x₂ - b)²]</span>
              </div>
              <p className="text-center text-sm text-slate-600 mt-2">
                <span className="text-red-600">Constant</span> + <span className="text-blue-600">Plane</span> + <span className="text-purple-600">Quadratic</span>
              </p>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (31)</p>
            </div>

            <p className="text-slate-700 mb-4">相当于水平面 + 斜面 + 二次曲面 叠加来近似 f(x₁, x₂)。</p>

            <p className="text-slate-700 mb-4">
              图 21 所示为二阶泰勒展开估计原函数。二元二次函数对应解析式为：
            </p>
            
            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <div className="font-mono text-sm text-slate-800 mb-2">
                f₂(x₁, x₂) = 0.951 + 0.190(x₁ + 0.1) + 0.380(x₂ + 0.2)
              </div>
              <div className="font-mono text-sm text-slate-800">
                + 1/2[−1.864(x₁ + 0.1)² + 0.152(x₁ + 0.1)(x₂ + 0.2) − 1.750(x₂ + 0.2)²]
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (32)</p>
            </div>

            <p className="text-slate-700 italic">请大家用本书代码自行展开整理上式。</p>
          </div>

          <div className="mb-8">
            <BivariateApproximationDemo />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            17.5 数值微分：用有限差分近似导数
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              前文介绍的解析法推导出的解析解，能从正面推导出导数的闭式表达式。
              本节介绍的数值微分，并不直接推导解析解，而是从导数的定义出发，利用数值方法近似计算导数。
            </p>
            <p className="text-slate-700 mb-4">
              数值微分是通过有限差分近似导数的方法，它在许多实际应用中非常重要，特别是当解析求导困难或不可能时。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg mb-6 border-l-4 border-blue-400">
            <h3 className="text-xl font-bold text-blue-900 mb-4">导数的定义</h3>
            
            <p className="text-slate-700 mb-4">
              从导数的定义出发，函数 f(x) 在点 x 处的导数定义为：
            </p>
            
            <div className="bg-blue-50 p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-2xl text-slate-800 mb-4">
                f'(x) = lim<sub>h→0</sub> [f(x + h) - f(x)] / h
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (33)</p>
            </div>

            <p className="text-slate-700 mb-4">
              当 h 取有限值（而非趋近于 0）时，我们就得到了数值微分的基本思想。
            </p>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-cyan-900 mb-4">前向差分（Forward Difference）</h3>
            
            <p className="text-slate-700 mb-4">
              前向差分使用当前点和前方一点来近似导数：
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-2xl text-blue-900 mb-4">
                f'(x) ≈ [f(x + h) - f(x)] / h
              </div>
              <p className="text-center text-sm text-slate-600">Forward Difference</p>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (34)</p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-yellow-900">
                <strong>精度：</strong>前向差分的误差为 O(h)，即误差与步长 h 成正比。
              </p>
            </div>

            <p className="text-slate-700 mb-4">几何意义：前向差分计算的是通过点 (x, f(x)) 和点 (x+h, f(x+h)) 的割线斜率。</p>

            <svg viewBox="0 0 600 300" className="w-full h-auto mb-4">
              <defs>
                <marker id="arrowhead-fwd" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                </marker>
              </defs>
              
              <line x1="50" y1="250" x2="550" y2="250" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead-fwd)"/>
              <line x1="50" y1="250" x2="50" y2="30" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead-fwd)"/>
              
              <path d="M 100 200 Q 250 50, 450 150" fill="none" stroke="#8b5cf6" strokeWidth="3"/>
              
              <circle cx="200" cy="120" r="6" fill="#ef4444"/>
              <circle cx="350" cy="80" r="6" fill="#ef4444"/>
              
              <line x1="200" y1="120" x2="350" y2="80" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5"/>
              
              <line x1="200" y1="250" x2="200" y2="120" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
              <line x1="350" y1="250" x2="350" y2="80" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
              
              <text x="200" y="270" className="text-sm" fill="#334155" textAnchor="middle">x</text>
              <text x="350" y="270" className="text-sm" fill="#334155" textAnchor="middle">x+h</text>
              <text x="180" y="120" className="text-sm" fill="#ef4444">f(x)</text>
              <text x="360" y="75" className="text-sm" fill="#ef4444">f(x+h)</text>
              <text x="280" y="90" className="text-sm" fill="#3b82f6">割线</text>
              
              <text x="60" y="25" className="text-sm font-semibold" fill="#334155">y</text>
              <text x="560" y="265" className="text-sm font-semibold" fill="#334155">x</text>
            </svg>
            
            <p className="text-center text-sm text-slate-600 mt-4">图 22. 前向差分的几何意义</p>
          </div>

          <div className="bg-gradient-to-r from-rose-50 to-red-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-rose-900 mb-4">后向差分（Backward Difference）</h3>
            
            <p className="text-slate-700 mb-4">
              后向差分使用当前点和后方一点来近似导数：
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-2xl text-red-900 mb-4">
                f'(x) ≈ [f(x) - f(x - h)] / h
              </div>
              <p className="text-center text-sm text-slate-600">Backward Difference</p>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (35)</p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-yellow-900">
                <strong>精度：</strong>后向差分的误差也为 O(h)，与前向差分精度相同。
              </p>
            </div>

            <p className="text-slate-700 mb-4">几何意义：后向差分计算的是通过点 (x-h, f(x-h)) 和点 (x, f(x)) 的割线斜率。</p>

            <svg viewBox="0 0 600 300" className="w-full h-auto mb-4">
              <defs>
                <marker id="arrowhead-bwd" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#ef4444" />
                </marker>
              </defs>
              
              <line x1="50" y1="250" x2="550" y2="250" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead-bwd)"/>
              <line x1="50" y1="250" x2="50" y2="30" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead-bwd)"/>
              
              <path d="M 100 200 Q 250 50, 450 150" fill="none" stroke="#8b5cf6" strokeWidth="3"/>
              
              <circle cx="200" cy="120" r="6" fill="#ef4444"/>
              <circle cx="350" cy="80" r="6" fill="#ef4444"/>
              
              <line x1="200" y1="120" x2="350" y2="80" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
              
              <line x1="200" y1="250" x2="200" y2="120" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
              <line x1="350" y1="250" x2="350" y2="80" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
              
              <text x="200" y="270" className="text-sm" fill="#334155" textAnchor="middle">x-h</text>
              <text x="350" y="270" className="text-sm" fill="#334155" textAnchor="middle">x</text>
              <text x="180" y="120" className="text-sm" fill="#ef4444">f(x-h)</text>
              <text x="360" y="75" className="text-sm" fill="#ef4444">f(x)</text>
              <text x="280" y="90" className="text-sm" fill="#ef4444">割线</text>
              
              <text x="60" y="25" className="text-sm font-semibold" fill="#334155">y</text>
              <text x="560" y="265" className="text-sm font-semibold" fill="#334155">x</text>
            </svg>
            
            <p className="text-center text-sm text-slate-600 mt-4">图 23. 后向差分的几何意义</p>
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-emerald-900 mb-4">中心差分（Central Difference）</h3>
            
            <p className="text-slate-700 mb-4">
              中心差分使用当前点前后两点来近似导数，精度更高：
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-2xl text-green-900 mb-4">
                f'(x) ≈ [f(x + h) - f(x - h)] / (2h)
              </div>
              <p className="text-center text-sm text-slate-600">Central Difference</p>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (36)</p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-green-900">
                <strong>精度：</strong>中心差分的误差为 O(h²)，比前向和后向差分精度高一个数量级！
              </p>
            </div>

            <p className="text-slate-700 mb-4">几何意义：中心差分计算的是通过点 (x-h, f(x-h)) 和点 (x+h, f(x+h)) 的割线斜率，这条割线更接近 x 处的切线。</p>

            <svg viewBox="0 0 600 300" className="w-full h-auto mb-4">
              <defs>
                <marker id="arrowhead-cen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                </marker>
              </defs>
              
              <line x1="50" y1="250" x2="550" y2="250" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead-cen)"/>
              <line x1="50" y1="250" x2="50" y2="30" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead-cen)"/>
              
              <path d="M 100 200 Q 250 50, 450 150" fill="none" stroke="#8b5cf6" strokeWidth="3"/>
              
              <circle cx="175" cy="140" r="6" fill="#ef4444"/>
              <circle cx="275" cy="70" r="6" fill="#10b981"/>
              <circle cx="375" cy="90" r="6" fill="#ef4444"/>
              
              <line x1="175" y1="140" x2="375" y2="90" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5"/>
              
              <line x1="175" y1="250" x2="175" y2="140" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
              <line x1="275" y1="250" x2="275" y2="70" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
              <line x1="375" y1="250" x2="375" y2="90" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
              
              <text x="175" y="270" className="text-sm" fill="#334155" textAnchor="middle">x-h</text>
              <text x="275" y="270" className="text-sm" fill="#334155" textAnchor="middle">x</text>
              <text x="375" y="270" className="text-sm" fill="#334155" textAnchor="middle">x+h</text>
              <text x="155" y="140" className="text-sm" fill="#ef4444">f(x-h)</text>
              <text x="285" y="65" className="text-sm" fill="#10b981">f(x)</text>
              <text x="385" y="85" className="text-sm" fill="#ef4444">f(x+h)</text>
              <text x="280" y="105" className="text-sm" fill="#10b981">割线</text>
              
              <text x="60" y="25" className="text-sm font-semibold" fill="#334155">y</text>
              <text x="560" y="265" className="text-sm font-semibold" fill="#334155">x</text>
            </svg>
            
            <p className="text-center text-sm text-slate-600 mt-4">图 24. 中心差分的几何意义</p>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">三种方法比较</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg border-2 border-blue-200">
                <h4 className="font-bold text-blue-900 mb-3 text-center">前向差分</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>计算简单</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>只需未来一点</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-red-600">✗</span>
                    <span>精度较低 O(h)</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border-2 border-red-200">
                <h4 className="font-bold text-red-900 mb-3 text-center">后向差分</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>计算简单</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>只需过去一点</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-red-600">✗</span>
                    <span>精度较低 O(h)</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border-2 border-green-200">
                <h4 className="font-bold text-green-900 mb-3 text-center">中心差分</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>精度高 O(h²)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>最常用方法</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-red-600">✗</span>
                    <span>需要两侧点</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-amber-900 mb-4">举个例子</h3>
            
            <p className="text-slate-700 mb-4">考虑函数 f(x) = sin(x)，我们知道其导数为 f'(x) = cos(x)。</p>
            
            <p className="text-slate-700 mb-4">在 x = π/4 处，真实导数值为：</p>
            
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-slate-800">
                f'(π/4) = cos(π/4) = √2/2 ≈ 0.7071
              </div>
            </div>

            <p className="text-slate-700 mb-4">使用步长 h = 0.1，用三种数值方法计算：</p>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-2">
              <p className="font-mono text-sm text-slate-800">
                <strong className="text-blue-900">前向差分：</strong>[sin(π/4 + 0.1) - sin(π/4)] / 0.1 ≈ 0.6967
              </p>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg mb-2">
              <p className="font-mono text-sm text-slate-800">
                <strong className="text-red-900">后向差分：</strong>[sin(π/4) - sin(π/4 - 0.1)] / 0.1 ≈ 0.7175
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg mb-4">
              <p className="font-mono text-sm text-slate-800">
                <strong className="text-green-900">中心差分：</strong>[sin(π/4 + 0.1) - sin(π/4 - 0.1)] / 0.2 ≈ 0.7071
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg">
              <p className="text-sm text-slate-700 mb-2">
                <strong>误差比较：</strong>
              </p>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>• 前向差分误差：|0.6967 - 0.7071| ≈ 0.0104</li>
                <li>• 后向差分误差：|0.7175 - 0.7071| ≈ 0.0104</li>
                <li>• 中心差分误差：|0.7071 - 0.7071| ≈ 0.0000</li>
              </ul>
              <p className="text-sm text-green-700 mt-3 italic">
                可以看到，中心差分的精度明显优于前向和后向差分！
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-purple-900 mb-4">步长选择的权衡</h3>
            
            <p className="text-slate-700 mb-4">
              步长 h 的选择需要权衡两种误差：
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-bold text-red-900 mb-2">截断误差</h4>
                <p className="text-sm text-slate-700">
                  h 太大时，泰勒展开高阶项被忽略，导致截断误差增大。
                </p>
                <p className="text-sm text-red-700 mt-2 italic">h ↑ → 截断误差 ↑</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-bold text-blue-900 mb-2">舍入误差</h4>
                <p className="text-sm text-slate-700">
                  h 太小时，相近数值相减会损失有效数字，导致舍入误差增大。
                </p>
                <p className="text-sm text-blue-700 mt-2 italic">h ↓ → 舍入误差 ↑</p>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg">
              <p className="text-sm text-amber-900">
                <strong>⚖️ 实践建议：</strong>通常选择 h ≈ 10⁻⁵ 到 10⁻⁸ 之间的值可以在两种误差之间取得较好的平衡。
              </p>
            </div>
          </div>

          <div className="mb-8">
            <NumericalDifferentiationDemo />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-red-200">
            17.5-17.7 数值求根方法
          </h2>
          
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              求解f(x)=0的三种经典方法，各有特点：
            </p>
            <div className="grid md:grid-cols-3 gap-3 text-sm">
              <div className="bg-white p-3 rounded">
                <strong className="text-green-700">二分法：</strong><br/>
                稳定但慢，线性收敛
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-red-700">牛顿法：</strong><br/>
                最快，二次收敛，需导数
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">割线法：</strong><br/>
                介于两者，超线性收敛
              </div>
            </div>
          </div>

          <div className="mb-8">
            <RootFindingComparison />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-amber-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">Σ</div>
                <div className="font-semibold text-blue-900">泰勒展开</div>
                <div className="text-xs text-slate-600 mt-2">多项式近似</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">∂²</div>
                <div className="font-semibold text-purple-900">二元近似</div>
                <div className="text-xs text-slate-600 mt-2">曲面逼近</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">Δ</div>
                <div className="font-semibold text-green-900">数值微分</div>
                <div className="text-xs text-slate-600 mt-2">差分近似</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">x*</div>
                <div className="font-semibold text-red-900">数值求根</div>
                <div className="text-xs text-slate-600 mt-2">迭代逼近</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>泰勒展开：f(x)≈Σf⁽ⁿ⁾(x₀)/n!·(x-x₀)ⁿ，在展开点附近用多项式近似函数</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>二元泰勒：包含零阶、一阶、二阶项，逐级提高近似精度</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>数值微分：中心差分O(Δx²)最精确，前向后向差分O(Δx)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">▸</span>
                  <span>二分法：线性收敛，稳定但慢，需f(a)·f(b){'<'}0</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">▸</span>
                  <span>牛顿法：xₙ₊₁=xₙ-f(xₙ)/f'(xₙ)，二次收敛最快，需导数</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>割线法：用差分近似导数，超线性收敛，介于二分和牛顿之间</span>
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
                <strong className="text-blue-700">机器学习</strong>
                <p className="text-sm text-slate-600 mt-2">
                  泰勒展开用于损失函数近似，数值微分用于梯度计算，牛顿法加速优化。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">工程计算</strong>
                <p className="text-sm text-slate-600 mt-2">
                  数值方法求解复杂方程，有限差分法解偏微分方程。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">科学计算</strong>
                <p className="text-sm text-slate-600 mt-2">
                  实验数据处理、曲线拟合、插值外推等都依赖数值方法。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-red-700">优化问题</strong>
                <p className="text-sm text-slate-600 mt-2">
                  求解最优化问题的根本是找到梯度为零的点，需要数值求根。
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch16" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch16 偏导数
          </Link>
          <Link 
            href="/book3/ch18" 
            className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch18 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
