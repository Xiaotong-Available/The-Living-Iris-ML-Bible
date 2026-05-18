'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';

const LinearSystemSolver = dynamic(() => import('./components/LinearSystemSolver'), { ssr: false });
const CoordinateSystemTransformer = dynamic(() => import('./components/CoordinateSystemTransformer'), { ssr: false });
const NonOrthogonalBasisVisualizer = dynamic(() => import('./components/NonOrthogonalBasisVisualizer'), { ssr: false });
const LeastSquaresVisualizer = dynamic(() => import('./components/LeastSquaresVisualizer'), { ssr: false });

export default function Chapter23() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第23章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">鸡兔同笼1</h1>
          <p className="text-2xl text-blue-100 mb-2">Linear Systems I</p>
          <p className="text-blue-200">线性方程组入门：从古典问题到现代解法。</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch22" 
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link 
            href="/book3/ch24" 
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold"
          >
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold text-blue-900 mb-3">📚 本章导览</h2>
          <p className="text-slate-700 mb-3">
            线性方程组是线性代数的核心内容，也是机器学习中最基础的数学工具。本章从经典的"鸡兔同笼"问题入手，介绍线性方程组的求解方法、几何意义以及在不同坐标系下的表示。
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-blue-700">23.1 求解线性方程</div>
              <div className="text-sm text-slate-600">矩阵方法、逆矩阵、数值求解</div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-green-700">23.2 不同坐标系</div>
              <div className="text-sm text-slate-600">标准基与非标准基的转换</div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-rose-700">23.3 非正交坐标系</div>
              <div className="text-sm text-slate-600">线性变换与坐标系变换</div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-purple-700">23.4 矩阵伪逆</div>
              <div className="text-sm text-slate-600">最小二乘法与过定方程组</div>
            </div>
          </div>
        </div>

        <section className="mb-16" id="section-23-1">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            23.1 求解线性方程
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-blue-700">线性方程组</strong>是形如 Ax = b 的方程，其中 A 是系数矩阵，x 是未知向量，b 是常数向量。
            </p>
            <p className="text-slate-700">
              求解线性方程组有多种方法：矩阵求逆、高斯消元、数值求解等。理解这些方法对学习机器学习至关重要。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">鸡兔同笼问题</h3>
            
            <div className="bg-amber-50 p-4 rounded-lg mb-4 border-l-4 border-amber-500">
              <h4 className="font-semibold text-amber-900 mb-3">📖 经典问题</h4>
              <p className="text-slate-700 mb-2">
                今有鸡兔同笼，上有三十五头，下有九十四足，问鸡兔各几何？
              </p>
              <p className="text-slate-600 text-sm">
                设鸡有 x₁ 只，兔有 x₂ 只，则：
              </p>
              <div className="mt-3 space-y-1 font-mono text-slate-700">
                <div>• 鸡兔总数：x₁ + x₂ = 35</div>
                <div>• 总脚数：2x₁ + 4x₂ = 94</div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-4 border-2 border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-3 text-center">矩阵形式</h4>
              <div className="text-center font-mono text-lg mb-3">
                Ax = b
              </div>
              <div className="grid md:grid-cols-3 gap-4 items-center">
                <div className="text-center">
                  <div className="text-sm text-slate-600 mb-1">系数矩阵 A</div>
                  <div className="font-mono">
                    [1  1]
                    <br />
                    [2  4]
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-slate-600 mb-1">未知向量 x</div>
                  <div className="font-mono">
                    [x₁]
                    <br />
                    [x₂]
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-slate-600 mb-1">常数向量 b</div>
                  <div className="font-mono">
                    [35]
                    <br />
                    [94]
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">求解方法</h3>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3">方法一：矩阵求逆</h4>
                <p className="text-sm text-slate-700 mb-2">
                  如果矩阵 A 可逆，则方程组的解为：
                </p>
                <div className="bg-white p-3 rounded font-mono text-center text-lg mb-2">
                  x = A⁻¹b
                </div>
                <div className="text-sm text-slate-600">
                  这种方法简单直观，但计算逆矩阵的代价较高
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3">方法二：数值求解</h4>
                <p className="text-sm text-slate-700 mb-2">
                  使用 NumPy 的 solve 函数直接求解：
                </p>
                <div className="bg-white p-3 rounded font-mono text-sm mb-2">
                  x = np.linalg.solve(A, b)
                </div>
                <div className="text-sm text-slate-600">
                  这种方法更高效，使用了优化的数值算法（如 LU 分解）
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-3">方法三：符号求解</h4>
                <p className="text-sm text-slate-700 mb-2">
                  使用 SymPy 进行符号计算：
                </p>
                <div className="bg-white p-3 rounded font-mono text-sm mb-2">
                  sol = solve([x1 + x2 - 35, 2*x1 + 4*x2 - 94], [x1, x2])
                </div>
                <div className="text-sm text-slate-600">
                  适用于需要精确解或推导公式的情况
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">求解结果</h3>
            
            <div className="bg-green-50 p-6 rounded-lg border-2 border-green-300">
              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-green-900 mb-2">解：x = [23, 12]</div>
                <div className="text-lg text-slate-700">
                  鸡有 <span className="font-bold text-blue-700">23</span> 只，
                  兔有 <span className="font-bold text-red-700">12</span> 只
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-green-200">
                <h4 className="font-semibold text-green-900 mb-2">验证：</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="bg-white p-3 rounded">
                    <div className="font-mono">23 + 12 = 35 ✓</div>
                    <div className="text-slate-600">总头数正确</div>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <div className="font-mono">2×23 + 4×12 = 94 ✓</div>
                    <div className="text-slate-600">总脚数正确</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <LinearSystemSolver />
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg border-l-4 border-blue-500">
            <h3 className="text-lg font-bold text-blue-900 mb-3">💡 关键要点</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>矩阵形式</strong>：线性方程组可以写成 Ax = b 的形式</li>
              <li>• <strong>唯一解条件</strong>：当 A 可逆时，方程组有唯一解</li>
              <li>• <strong>多种方法</strong>：求逆、数值求解、符号求解各有优劣</li>
              <li>• <strong>实际应用</strong>：从古代算术到现代机器学习</li>
            </ul>
          </div>
        </section>

        <section className="mb-16" id="section-23-2">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            23.2 不同坐标系
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              同一个向量在不同的<strong className="text-green-700">坐标系</strong>（或称为基）下有不同的坐标表示。理解坐标系变换是理解线性代数的关键。
            </p>
            <p className="text-slate-700">
              标准正交基 (e₁, e₂) 和非标准基 (a₁, a₂) 可以表示同一个向量，但坐标值不同。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">标准正交基</h3>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-blue-900 mb-3">标准基向量</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-lg mb-1">e₁ = [1, 0]</div>
                  <div className="text-sm text-slate-600">x 轴单位向量</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-lg mb-1">e₂ = [0, 1]</div>
                  <div className="text-sm text-slate-600">y 轴单位向量</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="text-sm text-slate-700 mb-2">
                在标准基下，向量 <span className="font-mono">v = [3, 8]</span> 表示：
              </p>
              <div className="font-mono text-center text-lg">
                v = 3e₁ + 8e₂
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">非标准基</h3>
            
            <div className="bg-rose-50 p-4 rounded-lg mb-4 border-2 border-rose-200">
              <h4 className="font-semibold text-rose-900 mb-3">新基向量</h4>
              <p className="text-sm text-slate-700 mb-3">
                定义新的基向量（以标准基表示）：
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-lg mb-1">a₁ = [1, 2]</div>
                  <div className="text-sm text-slate-600">第一个基向量</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-lg mb-1">a₂ = [1, 4]</div>
                  <div className="text-sm text-slate-600">第二个基向量</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-slate-800 mb-3">坐标变换</h4>
              <p className="text-sm text-slate-700 mb-2">
                同一向量 <span className="font-mono">v = [3, 8]</span> 在新基下的坐标为 <span className="font-mono">[x₁, x₂]</span>，满足：
              </p>
              <div className="font-mono text-center text-lg bg-white p-3 rounded">
                v = x₁a₁ + x₂a₂
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-3">求解新坐标</h4>
              <p className="text-sm text-slate-700 mb-2">
                这等价于求解线性方程组：
              </p>
              <div className="font-mono text-sm space-y-1 mb-3">
                <div>x₁ × [1, 2] + x₂ × [1, 4] = [3, 8]</div>
                <div>⇒ x₁ + x₂ = 3</div>
                <div>⇒ 2x₁ + 4x₂ = 8</div>
              </div>
              <div className="text-center font-bold text-green-900">
                解：[x₁, x₂] = [2, 1]
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">矩阵形式的坐标变换</h3>
            
            <div className="bg-indigo-50 p-4 rounded-lg border-2 border-indigo-200">
              <h4 className="font-semibold text-indigo-900 mb-3 text-center">变换矩阵</h4>
              <p className="text-sm text-slate-700 mb-3 text-center">
                将基向量排列成矩阵 A：
              </p>
              <div className="font-mono text-lg text-center mb-3">
                A = [a₁ | a₂] = [1  1]
                <br />
                <span className="ml-24">[2  4]</span>
              </div>
              <p className="text-sm text-slate-700 text-center">
                则坐标变换关系为：<span className="font-mono font-bold">v = Ax</span>
              </p>
            </div>
          </div>

          <div className="mb-6">
            <CoordinateSystemTransformer />
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-l-4 border-green-500">
            <h3 className="text-lg font-bold text-green-900 mb-3">🎯 几何理解</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>向量不变</strong>：向量本身是几何对象，不依赖坐标系</li>
              <li>• <strong>坐标改变</strong>：选择不同的基，同一向量有不同坐标</li>
              <li>• <strong>线性变换</strong>：坐标变换可用矩阵乘法表示</li>
              <li>• <strong>可逆性</strong>：如果基向量线性无关，变换可逆</li>
            </ul>
          </div>
        </section>

        <section className="mb-16" id="section-23-3">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            23.3 非正交坐标系
          </h2>

          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-rose-700">非正交坐标系</strong>的基向量之间不垂直。这种坐标系在某些问题中更自然，例如晶体学、应力分析等。
            </p>
            <p className="text-slate-700">
              理解非正交坐标系有助于理解更一般的线性变换和坐标系变换。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">定义非正交基</h3>
            
            <div className="bg-purple-50 p-4 rounded-lg mb-4 border-2 border-purple-200">
              <h4 className="font-semibold text-purple-900 mb-3">基向量</h4>
              <p className="text-sm text-slate-700 mb-3">
                定义两个不垂直的基向量：
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-lg mb-1">r₁ = [1, 2]</div>
                  <div className="text-sm text-slate-600">第一个基向量</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="font-mono text-lg mb-1">r₂ = [3, 1]</div>
                  <div className="text-sm text-slate-600">第二个基向量</div>
                </div>
              </div>
              <div className="mt-3 p-3 bg-amber-50 rounded text-sm">
                <strong>注意：</strong>这两个向量的点积 r₁ · r₂ = 1×3 + 2×1 = 5 ≠ 0，
                说明它们不垂直
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-3">变换矩阵</h4>
              <div className="font-mono text-lg text-center mb-3">
                R = [1  3]
                <br />
                <span className="ml-4">[2  1]</span>
              </div>
              <p className="text-sm text-slate-600 text-center">
                任意向量 v 在非正交基下的表示：v = Rz
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">坐标变换示例</h3>
            
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-blue-900 mb-3">鸡兔同笼的非正交视角</h4>
              <p className="text-sm text-slate-700 mb-3">
                原问题中：
              </p>
              <ul className="text-sm text-slate-700 space-y-2 mb-3">
                <li>• <strong>标准基</strong>：(鸡的数量, 兔的数量) = (x₁, x₂)</li>
                <li>• <strong>新基</strong>：组合A = 1只鸡+2只兔，组合B = 3只鸡+1只兔</li>
              </ul>
              <div className="bg-white p-3 rounded">
                <p className="text-sm mb-2">如果有 10 组A 和 10 组B，实际的鸡兔数量为：</p>
                <div className="font-mono text-sm">
                  [鸡数] = 10×1 + 10×3 = 40
                  <br />
                  [兔数] = 10×2 + 10×1 = 30
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-3">网格变换</h4>
              <p className="text-sm text-slate-700 mb-2">
                标准正交网格经过非正交变换后，变成倾斜的平行四边形网格：
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-3 rounded">
                  <div className="font-semibold text-blue-700 mb-1">原始网格</div>
                  <div className="text-slate-600">正方形，坐标轴垂直</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="font-semibold text-rose-700 mb-1">变换后网格</div>
                  <div className="text-slate-600">平行四边形，坐标轴倾斜</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <NonOrthogonalBasisVisualizer />
          </div>

          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg border-l-4 border-rose-500">
            <h3 className="text-lg font-bold text-rose-900 mb-3">💡 非正交坐标系的特点</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>基不垂直</strong>：基向量之间有夹角</li>
              <li>• <strong>计算复杂</strong>：距离和角度的计算不如正交基简单</li>
              <li>• <strong>实际应用</strong>：晶体结构、应力张量等</li>
              <li>• <strong>可视化</strong>：网格变成平行四边形</li>
            </ul>
          </div>
        </section>

        <section className="mb-16" id="section-23-4">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            23.4 矩阵伪逆
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              当线性方程组 Ax = b 的方程数<strong className="text-purple-700">多于</strong>未知数个数时（过定系统），通常无精确解。此时使用<strong className="text-purple-700">最小二乘法</strong>求近似解。
            </p>
            <p className="text-slate-700">
              矩阵伪逆（Moore-Penrose 伪逆）是求解过定系统的关键工具。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">过定方程组</h3>
            
            <div className="bg-amber-50 p-4 rounded-lg mb-4 border-l-4 border-amber-500">
              <h4 className="font-semibold text-amber-900 mb-3">📊 问题场景</h4>
              <p className="text-sm text-slate-700 mb-3">
                假设我们有多次鸡兔同笼的观测数据，但存在测量误差：
              </p>
              <div className="bg-white p-3 rounded font-mono text-sm space-y-1">
                <div>观测1：x₁ + x₂ = 30,  2x₁ + 4x₂ = 90</div>
                <div>观测2：x₁ + x₂ = 35,  2x₁ + 4x₂ = 110</div>
              </div>
              <p className="text-sm text-slate-600 mt-2">
                4个方程，2个未知数，方程组可能无精确解
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-3">矩阵形式</h4>
              <div className="font-mono text-sm text-center mb-3">
                A = [1  1]    b = [30]
                <br />
                <span className="ml-4">[1  1]        [35]</span>
                <br />
                <span className="ml-4">[2  4]        [90]</span>
                <br />
                <span className="ml-4">[2  4]        [110]</span>
              </div>
              <p className="text-sm text-slate-600 text-center">
                A 是 4×2 矩阵（4个方程，2个未知数）
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">最小二乘解</h3>
            
            <div className="bg-purple-50 p-4 rounded-lg mb-4 border-2 border-purple-200">
              <h4 className="font-semibold text-purple-900 mb-3 text-center">优化目标</h4>
              <p className="text-sm text-slate-700 mb-3 text-center">
                最小化残差的平方和：
              </p>
              <div className="font-mono text-lg text-center mb-3">
                minimize ||Ax - b||²
              </div>
              <p className="text-sm text-slate-600 text-center">
                找到最接近所有方程的解
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-blue-900 mb-3">最小二乘公式</h4>
              <p className="text-sm text-slate-700 mb-2">
                最小二乘解由以下公式给出：
              </p>
              <div className="font-mono text-lg text-center bg-white p-3 rounded mb-2">
                x = (AᵀA)⁻¹Aᵀb
              </div>
              <p className="text-sm text-slate-600">
                其中 (AᵀA)⁻¹Aᵀ 称为 A 的伪逆，记作 A⁺
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-3">求解步骤</h4>
              <ol className="text-sm text-slate-700 space-y-2">
                <li><strong>1. 计算 AᵀA</strong>：2×4 矩阵乘以 4×2 矩阵，得到 2×2 矩阵</li>
                <li><strong>2. 求逆 (AᵀA)⁻¹</strong>：计算 2×2 矩阵的逆</li>
                <li><strong>3. 计算 Aᵀb</strong>：2×4 矩阵乘以 4×1 向量</li>
                <li><strong>4. 最终结果</strong>：x = (AᵀA)⁻¹Aᵀb</li>
              </ol>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">示例结果</h3>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-2 border-green-300">
              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-green-900 mb-2">最小二乘解：x = [15, 17.5]</div>
                <div className="text-lg text-slate-700">
                  鸡约 <span className="font-bold text-blue-700">15</span> 只，
                  兔约 <span className="font-bold text-red-700">17.5</span> 只
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-green-200">
                <h4 className="font-semibold text-green-900 mb-2">残差分析：</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="bg-white p-3 rounded">
                    <div className="font-mono mb-1">观测1预测：15 + 17.5 = 32.5</div>
                    <div className="text-slate-600">实际：30，误差：2.5</div>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <div className="font-mono mb-1">观测2预测：15 + 17.5 = 32.5</div>
                    <div className="text-slate-600">实际：35，误差：-2.5</div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  最小二乘解使总体误差最小，而非完全满足每个方程
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <LeastSquaresVisualizer />
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg border-l-4 border-purple-500">
            <h3 className="text-lg font-bold text-purple-900 mb-3">🎯 最小二乘法的应用</h3>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• <strong>数据拟合</strong>：线性回归、曲线拟合</li>
              <li>• <strong>信号处理</strong>：噪声滤波、参数估计</li>
              <li>• <strong>机器学习</strong>：线性回归模型的核心方法</li>
              <li>• <strong>统计分析</strong>：最大似然估计的基础</li>
            </ul>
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
                  <li>• <strong>线性方程组</strong>：Ax = b 的求解</li>
                  <li>• <strong>矩阵方法</strong>：逆矩阵、数值求解、符号求解</li>
                  <li>• <strong>坐标系变换</strong>：同一向量在不同基下的表示</li>
                  <li>• <strong>最小二乘</strong>：过定系统的近似解</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-rose-700 mb-4">🔑 重要公式</h3>
                <ul className="text-sm font-mono text-slate-700 space-y-2">
                  <li>• 逆矩阵法：x = A⁻¹b</li>
                  <li>• 坐标变换：v = Ax</li>
                  <li>• 最小二乘：x = (AᵀA)⁻¹Aᵀb</li>
                  <li>• 残差：r = Ax - b</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-purple-700 mb-4">💡 几何直观</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• 方程组的解是超平面的交点</li>
                  <li>• 坐标变换改变网格形状</li>
                  <li>• 非正交基导致倾斜坐标系</li>
                  <li>• 最小二乘找最近点</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-green-700 mb-4">🚀 应用场景</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>工程计算</strong>：结构分析、电路设计</li>
                  <li>• <strong>数据分析</strong>：线性回归、参数估计</li>
                  <li>• <strong>计算机图形</strong>：坐标变换、投影</li>
                  <li>• <strong>机器学习</strong>：特征变换、模型拟合</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border-l-4 border-amber-500">
              <h3 className="text-lg font-bold text-amber-900 mb-3">📖 从鸡兔同笼到机器学习</h3>
              <p className="text-sm text-slate-700">
                古代的"鸡兔同笼"问题本质上是求解线性方程组。现代机器学习中的线性回归、最小二乘法、
                坐标变换等核心技术，都建立在本章介绍的数学基础之上。理解线性方程组及其几何意义，
                是深入学习机器学习算法的必经之路。
              </p>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch22" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← 上一章
          </Link>
          <Link 
            href="/book3/ch24" 
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all"
          >
            下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
