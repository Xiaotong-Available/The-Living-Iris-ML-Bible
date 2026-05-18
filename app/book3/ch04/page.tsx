'use client';

import Link from 'next/link';
import SetOperationsDemo from '@/components/book3/SetOperationsDemo';
import BinomialCoefficientsDemo from '@/components/book3/BinomialCoefficientsDemo';
import CombinationsPermutationsDemo from '@/components/book3/CombinationsPermutationsDemo';
import PolynomialRootsVisualizer from '@/components/book3/PolynomialRootsVisualizer';

export default function Chapter04() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第04章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">集合与代数</h1>
          <p className="text-2xl text-purple-100 mb-2">Sets and Algebra</p>
          <p className="text-purple-200">从集合运算到符号代数，探索数学抽象之美</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch03" 
            className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch03 几何</span>
          </Link>
          <Link 
            href="/book3/ch05" 
            className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch05 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-purple-900 mb-3">📚 本章内容</h2>
          <p className="text-purple-800 mb-4">
            本章介绍集合论和符号代数的基础知识，包括集合运算、代数式处理、二项式系数、
            组合排列和多项式求根。这些是高等数学和计算机科学的基石。
          </p>
          <div className="grid md:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-cyan-700">4.1</strong>
              <div className="text-sm text-slate-600">集合运算</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">4.2-4.4</strong>
              <div className="text-sm text-slate-600">代数式处理</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">4.5-4.8</strong>
              <div className="text-sm text-slate-600">组合与排列</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-pink-700">4.9</strong>
              <div className="text-sm text-slate-600">多项式求根</div>
            </div>
          </div>
        </div>

        {/* 4.1 集合运算 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            4.1 集合运算
          </h2>
          
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              集合是数学的基础概念，由一组不重复的元素组成。集合的基本运算包括：
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-cyan-700">并集 ∪</strong>
                <div className="text-sm text-slate-600 mt-2">
                  {'A ∪ B = {x | x ∈ A or x ∈ B}'}
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">交集 ∩</strong>
                <div className="text-sm text-slate-600 mt-2">
                  {'A ∩ B = {x | x ∈ A and x ∈ B}'}
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">差集 -</strong>
                <div className="text-sm text-slate-600 mt-2">
                  {'A - B = {x | x ∈ A and x ∉ B}'}
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <SetOperationsDemo />
          </div>
        </section>

        {/* 4.2-4.4 代数运算 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            4.2-4.4 符号代数：从表达式到函数
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              符号代数允许我们用符号表示数学对象，进行代数式的操作和变换。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">主要操作</strong>
                <ul className="text-sm text-slate-600 mt-2 space-y-1">
                  <li>• 符号替换：x → cos(y)</li>
                  <li>• 展开：(x+1)³ → x³+3x²+3x+1</li>
                  <li>• 因式分解：x³+2x²-x-2 → (x+2)(x+1)(x-1)</li>
                  <li>• 转换为函数：lambdify()</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-cyan-700">应用场景</strong>
                <ul className="text-sm text-slate-600 mt-2 space-y-1">
                  <li>• 公式推导</li>
                  <li>• 符号计算</li>
                  <li>• 解析函数构建</li>
                  <li>• 方程求解</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
            <h4 className="font-semibold text-purple-900 mb-2">🐍 Python 工具</h4>
            <p className="text-sm text-purple-800">
              <strong>SymPy库</strong>提供了强大的符号计算能力，包拯symbols()、expand()、factor()、
              collect()、lambdify()等函数，使得代数式的操作变得简单高效。
            </p>
          </div>
        </section>

        {/* 4.5 二项式系数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            4.5 二项式系数：帕斯卡三角形
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              二项式(x + 1)<sup>n</sup>展开后，各项系数遵循帕斯卡三角形规律。这些系数不仅在代数中重要，
              更与概率论中的二项分布密切相关。
            </p>
            <div className="bg-white p-4 rounded">
              <div className="font-mono text-center text-lg">
                (x + 1)<sup>n</sup> = Σ<sub>k=0</sub><sup>n</sup> C(n,k) x<sup>k</sup>
              </div>
              <div className="text-sm text-slate-600 text-center mt-2">
                C(n,k) = n! / (k!(n-k)!) —— 二项式系数
              </div>
            </div>
          </div>

          <div className="mb-8">
            <BinomialCoefficientsDemo />
          </div>
        </section>

        {/* 4.6-4.8 组合与排列 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            4.6-4.8 组合与排列：顺序的重要性
          </h2>
          
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              组合和排列是计数原理的基础。关键区别在于是否考虑元素的顺序。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">组合</strong>
                <div className="text-sm text-slate-600 mt-2">
                  不考虑顺序<br/>
                  C(n,r) = n!/(r!(n-r)!)
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">排列</strong>
                <div className="text-sm text-slate-600 mt-2">
                  考虑顺序<br/>
                  P(n,r) = n!/(n-r)!
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">全排列</strong>
                <div className="text-sm text-slate-600 mt-2">
                  所有元素<br/>
                  P(n,n) = n!
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <CombinationsPermutationsDemo />
          </div>
        </section>

        {/* 4.9 多项式求根 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-red-200">
            4.9 多项式求根
          </h2>
          
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              多项式的根是使得多项式等于零的x值。求根方法包括因式分解、公式法和数值方法。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-red-700">符号方法 (SymPy)</strong>
                <div className="text-sm text-slate-600 mt-2">
                  • solve(表达式, x)<br/>
                  • 精确解<br/>
                  • 适用于理论计算
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-orange-700">数值方法 (NumPy)</strong>
                <div className="text-sm text-slate-600 mt-2">
                  • np.roots(coeffs)<br/>
                  • 数值近似解<br/>
                  • 高效处理大型问题
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <PolynomialRootsVisualizer />
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <h4 className="font-semibold text-blue-900 mb-2">📚 代数基本定理</h4>
            <p className="text-sm text-blue-800">
              n次多项式在复数域上有且仅有n个根（计重复数）。实系数多项式的复数根总是成对出现。
            </p>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-purple-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📦</div>
                <div className="font-semibold text-cyan-900">集合论</div>
                <div className="text-xs text-slate-600 mt-2">数学的基础</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔢</div>
                <div className="font-semibold text-blue-900">符号代数</div>
                <div className="text-xs text-slate-600 mt-2">抽象与计算</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔢</div>
                <div className="font-semibold text-purple-900">计数原理</div>
                <div className="text-xs text-slate-600 mt-2">组合与排列</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🎯</div>
                <div className="font-semibold text-pink-900">多项式</div>
                <div className="text-xs text-slate-600 mt-2">根与因式分解</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-1">▸</span>
                  <span>集合运算（并、交、差）是数据处理和关系建模的基础</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>符号代数允许我们以符号形式处理数学表达式</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>二项式系数与帕斯卡三角形、二项分布有深刻联系</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>组合不考虑顺序，排列考虑顺序：C(n,r) = P(n,r) / r!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">▸</span>
                  <span>多项式的根在几何上对应函数图像与x轴的交点</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch03" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch03 几何
          </Link>
          <Link 
            href="/book3/ch05" 
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch05 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
