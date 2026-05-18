'use client';

import Link from 'next/link';
import ArithmeticSequenceExplorer from '@/components/book3/ArithmeticSequenceExplorer';
import GeometricSequenceExplorer from '@/components/book3/GeometricSequenceExplorer';
import SequenceConvergenceDemo from '@/components/book3/SequenceConvergenceDemo';
import PiApproximationDemo from '@/components/book3/PiApproximationDemo';

export default function Chapter14() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第14章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">数列与级数</h1>
          <p className="text-2xl text-indigo-100 mb-2">Sequences & Series</p>
          <p className="text-indigo-200">等差、等比数列与收敛性</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch13" 
            className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch13 二元函数</span>
          </Link>
          <Link 
            href="/book3/ch15" 
            className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch15 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-indigo-900 mb-3">📚 本章内容</h2>
          <p className="text-indigo-800 mb-4">
            本章介绍数列与级数的基本概念，从芝诺悖论引入数列思想，讨论数列的分类方法，
            详细讲解等差数列的性质和应用，介绍求和符号Σ的使用，以及数列极限在估算圆周率和微积分中的重要应用。
          </p>
          <div className="grid md:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">14.1</strong>
              <div className="text-sm text-slate-600">芝诺悖论：阿基里斯追不上乌龟</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">14.2</strong>
              <div className="text-sm text-slate-600">数列分类</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">14.3</strong>
              <div className="text-sm text-slate-600">等差数列：相邻两项差相等</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-red-700">14.4</strong>
              <div className="text-sm text-slate-600">用正多边形估算π</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-amber-700">14.6</strong>
              <div className="text-sm text-slate-600">累加：大写西格玛</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-emerald-700">14.7</strong>
              <div className="text-sm text-slate-600">数列极限：微积分的基石</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-pink-700">14.8</strong>
              <div className="text-sm text-slate-600">数列极限估算圆周率</div>
            </div>
          </div>
        </div>

        {/* 14.1 芝诺悖论：阿基里斯追不上乌龟 */}
        <section className="mb-16" id="section-14-1">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            14.1 芝诺悖论：阿基里斯追不上乌龟
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-blue-700">芝诺悖论</strong>（Zeno's paradoxes）中最有名的例子莫过于"阿基里斯追乌龟"。
            </p>
            <p className="text-slate-700 mb-4">
              <strong className="text-cyan-700">阿基里斯</strong>（Achilles）是古希腊神话中的勇士，可谓飞毛腿。而乌龟的奔跑速度仅仅是阿基里斯的 1/10。赛跑比赛时，阿基里斯让乌龟在自己前面 100 米处起跑，他自己在后面追。
            </p>
            <p className="text-slate-700 mb-4">
              根据芝诺悖论，阿基里斯不可能追上乌龟。
            </p>
            <p className="text-slate-700 mb-4">
              芝诺的逻辑是这样的，赛跑过程中，阿基里斯必须先追到 100 米处，而此时乌龟已经向前爬行了 10 米。此时，相当于乌龟还是领先阿基里斯 10 米。这算是一个新的起跑点。
            </p>
            <p className="text-slate-700 mb-4">
              阿基里斯继续追乌龟，当他跑了 10 米之后，乌龟则又向前爬了 1 米。
            </p>
            <p className="text-slate-700 mb-4">
              于是，阿基里斯还需要再追上 1 米，于此同时乌龟又向前爬了 1/10 米。
            </p>
            <p className="text-slate-700 mb-4">
              如此往复，结论是阿基里斯永远也追不上乌龟。
            </p>
            <p className="text-slate-700">
              为了方便可视化，假设乌龟爬行速度是阿基里斯奔跑速度的 1/2。设定，阿基里斯奔跑速度 10 m/s，神龟爬（飞）行速度 5 m/s。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-600">图 1. 阿基里斯追乌龟</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm text-slate-600 w-16">t₀</span>
                <div className="flex-1 relative h-12 bg-gradient-to-r from-amber-50 to-amber-100 rounded">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 text-2xl">🏃</div>
                  <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 text-xs text-slate-600">100</div>
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 text-2xl">🐢</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm text-slate-600 w-16">t₁</span>
                <div className="flex-1 relative h-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded">
                  <div className="absolute left-1/3 top-1/2 -translate-y-1/2 text-xs text-slate-600">100</div>
                  <div className="absolute left-1/2 top-1/2 -translate-y-1/2 text-2xl">🏃</div>
                  <div className="absolute right-1/4 top-1/2 -translate-y-1/2 text-xs text-slate-600">50</div>
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 text-2xl">🐢</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm text-slate-600 w-16">t₂</span>
                <div className="flex-1 relative h-12 bg-gradient-to-r from-green-50 to-green-100 rounded">
                  <div className="absolute left-1/3 top-1/2 -translate-y-1/2 text-xs text-slate-600">100</div>
                  <div className="absolute right-1/3 top-1/2 -translate-y-1/2 text-2xl">🏃</div>
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 text-2xl">🐢</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-cyan-700">t₁ = 10 s</strong>，阿基里斯跑了 10 s，追到 100 m，而这段时间，乌龟向前跑了 50 m。因此，此刻乌龟领先优势为 50 m。
            </p>
            <p className="text-slate-700 mb-3">
              <strong className="text-blue-700">t₂ = 10 + 5 s</strong>，阿基里斯又跑了 5 s，又追了 50 m。5 s 时间，乌龟跑了 25 m，而此时乌龟领先优势为 25 m。
            </p>
            <p className="text-slate-700 mb-3">
              <strong className="text-indigo-700">t₃ = 10 + 5 + 2.5 s</strong>，阿基里斯又跑了 2.5 s，再追了 25 m。此刻乌龟领先优势为 12.5 m。
            </p>
            <p className="text-slate-700 mb-4">
              <strong className="text-purple-700">t₄ = 10 + 5 + 2.5 + 1.25 s</strong>，阿基里斯再追了 12.5 m，此刻乌龟领先优势为 6.25 m。
            </p>
            <p className="text-slate-700">
              时间无限可分，距离无限可分，上述过程无穷尽也。似乎阿基里斯永远也追不上乌龟。
            </p>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">同向追赶问题</h3>
            <p className="text-slate-700 mb-4">
              看到这里，大家一定会有不同意见。
            </p>
            <p className="text-slate-700 mb-4">
              这介绍就是一道小学算数的"同向追赶问题"。距离之差 (100 m) 除以速度之差 (5 m/s) 就等于阿基里斯追上乌龟所需要的时间 20 s。而 20 s时间，阿基里斯一共跑了 200 m。
            </p>
            <p className="text-slate-700 mb-4">
              这种解题思路自然正确。但是，解题过程的前提条件是，<strong className="text-orange-700">假设阿基里斯恰好追上了乌龟！</strong>
            </p>
            <p className="text-slate-700">
              其实技巧当然算要。实际上，看似无比正确的阿基里斯追乌龟问题，其中蕴含的数学思想才是内核。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-600">图 2. 小学数学同向追赶问题</p>
            </div>
            <div className="flex items-center justify-center gap-8 p-6">
              <div className="text-center">
                <div className="text-4xl mb-2">🏃</div>
                <div className="text-sm text-slate-600">10 m/s</div>
              </div>
              <div className="flex-1 max-w-md">
                <div className="relative h-16 bg-gradient-to-r from-blue-100 to-green-100 rounded-lg">
                  <div className="absolute left-0 top-0 text-xs text-slate-600 -mt-5">Δx = 100 m</div>
                  <div className="absolute left-0 bottom-0 text-xs text-slate-600 -mb-5">Δv = 5 m/s</div>
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 64">
                    <path d="M 40 32 Q 200 -20 360 32" fill="none" stroke="#3b82f6" strokeWidth="2" />
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🐢</div>
                <div className="text-sm text-slate-600">5 m/s</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">一尺之棰，日取其半，万世不竭</h3>
            <p className="text-slate-700 mb-4">
              下面用数列这个数学工具来分析上述问题。<strong className="text-purple-700">数列</strong>（sequence）是按接照一定规则排列的一列数。
            </p>
            <p className="text-slate-700 mb-4">
              将图 1 中每段时间隔写成一个数列：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-center text-slate-800">
                10, 5, 2.5, 1.25, 0.625, 0.3125, 0.15625, 0.078125,...
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(1)</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
            <p className="text-slate-700 mb-4">
              图 3 (a) 用火柴棍图可视化 (1) 数列。
            </p>
            <p className="text-slate-700 mb-4">
              追赶时间的逐项和也写成一个数列累加：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-emerald-400">
              <div className="font-mono text-center text-slate-800">
                10, 15, 17.5, 18.75, 19.375, 19.6875, 19.84375, 19.921875,...
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(2)</div>
            </div>
            <p className="text-slate-700 mb-4">
              图 3 (b) 所示火柴棍图如 (2) 数列。可以发现上述数列似乎逐渐趋向于 20，即阿基里斯追上乌龟所需要的时间。
            </p>
            <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
              <div className="text-center mb-4">
                <p className="text-sm text-slate-600">图 3. 时间间隔序列和时间逐项和数列</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="text-center">
                  <p className="text-xs text-slate-600 mb-2">(a) 时间间隔</p>
                  <div className="h-32 bg-slate-50 rounded flex items-end justify-center gap-1 p-4">
                    {[10, 5, 2.5, 1.25, 0.625].map((val, i) => (
                      <div key={i} style={{height: `${val * 8}%`}} className="w-8 bg-blue-400 rounded-t"></div>
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-600 mb-2">(b) 累积时间</p>
                  <div className="h-32 bg-slate-50 rounded flex items-end justify-center gap-1 p-4">
                    {[10, 15, 17.5, 18.75, 19.375].map((val, i) => (
                      <div key={i} style={{height: `${val * 4}%`}} className="w-8 bg-green-400 rounded-t"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              将阿基里斯在不同时刻之间奔跑的距离写成一列数：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-green-400">
              <div className="font-mono text-center text-slate-800">
                100, 50, 25, 12.5, 6.25, 3.125, 1.5625, 0.78125,...
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(3)</div>
            </div>
            <p className="text-slate-700 mb-4">
              容易发现，这个数列就是大家熟悉的等比数列。上述数列的逐项和构成了一个新数列：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-cyan-400">
              <div className="font-mono text-center text-slate-800">
                100, 150, 175, 187.5, 193.75, 196.875, 198.4375, 199.21875,...
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(4)</div>
            </div>
            <p className="text-slate-700 mb-4">
              可以发现上述数列似乎逐渐趋向于 200，即阿基里斯追上乌龟总共奔跑的距离。
            </p>
            <p className="text-slate-700">
              这体现的正是庄子的哲学观点——"<strong className="text-emerald-700">一尺之棰，日取其半，万世不竭</strong>"。如图 4 所示，面积为 1 的正方形，每次取一半。如此往复，没有尽头。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mt-6">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-600">图 4. 日取其半，万世不竭</p>
            </div>
            <div className="flex justify-center">
              <svg width="300" height="300" viewBox="0 0 300 300" className="border border-slate-200 rounded">
                <rect x="0" y="0" width="300" height="300" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                <rect x="150" y="0" width="150" height="150" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
                <rect x="150" y="150" width="75" height="75" fill="#bbf7d0" stroke="#10b981" strokeWidth="2" />
                <rect x="225" y="150" width="37.5" height="37.5" fill="#fecaca" stroke="#ef4444" strokeWidth="2" />
                <rect x="225" y="187.5" width="18.75" height="18.75" fill="#e9d5ff" stroke="#a855f7" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </section>

        {/* 14.2 数列分类 */}
        <section className="mb-16" id="section-14-2">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            14.2 数列分类
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              几种常见的数列：
            </p>
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
                <p className="text-slate-700">
                  ◂ <strong className="text-blue-700">等差数列</strong>（arithmetic sequence 或 arithmetic progression），图 5 (a) 为递增等差数列，图 5 (b) 为递减等差数列；
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
                <p className="text-slate-700">
                  ◂ <strong className="text-green-700">等比数列</strong>（geometric sequence 或 geometric progression），图 5 (c) 为递增等比数列，图 5 (d) 为递减等比数列；
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400">
                <p className="text-slate-700">
                  ◂ <strong className="text-purple-700">正负相间数列</strong>（sign sequence 或 bipolar sequence），如图 5 (e) 和 (f) 所示；
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                <p className="text-slate-700">
                  ◂ <strong className="text-orange-700">斐波那契数列</strong>（Fibonacci sequence），如图 5 (g) 所示；
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-pink-400">
                <p className="text-slate-700">
                  ◂ <strong className="text-pink-700">随机数列</strong>（random sequence），如图 5 (h) 所示。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              此外，根据数列项的数量，数列可以分为<strong className="text-cyan-700">有限项数列</strong>（finite sequence）和<strong className="text-blue-700">无限项数列</strong>（infinite sequence）。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-center mb-6">
              <p className="text-sm text-slate-600">图 5. 几种数列</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(a) 递增等差</p>
                <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center relative">
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    {[20, 35, 50, 65, 80].map((y, i) => (
                      <circle key={i} cx={10 + i * 20} cy={100 - y} r="3" fill="#3b82f6" />
                    ))}
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(b) 递减等差</p>
                <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center relative">
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    {[80, 65, 50, 35, 20].map((y, i) => (
                      <circle key={i} cx={10 + i * 20} cy={100 - y} r="3" fill="#3b82f6" />
                    ))}
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(c) 递增等比</p>
                <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center relative">
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    {[10, 20, 35, 60, 85].map((y, i) => (
                      <circle key={i} cx={10 + i * 20} cy={100 - y} r="3" fill="#10b981" />
                    ))}
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(d) 递减等比</p>
                <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center relative">
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    {[85, 60, 40, 25, 15].map((y, i) => (
                      <circle key={i} cx={10 + i * 20} cy={100 - y} r="3" fill="#10b981" />
                    ))}
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(e) 正负相间1</p>
                <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center relative">
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    <line x1="0" y1="50" x2="100" y2="50" stroke="#cbd5e1" strokeWidth="1" />
                    {[65, 35, 65, 35, 65].map((y, i) => (
                      <circle key={i} cx={10 + i * 20} cy={y} r="3" fill="#a855f7" />
                    ))}
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(f) 正负相间2</p>
                <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center relative">
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    <line x1="0" y1="50" x2="100" y2="50" stroke="#cbd5e1" strokeWidth="1" />
                    {[30, 70, 35, 65, 40].map((y, i) => (
                      <circle key={i} cx={10 + i * 20} cy={y} r="3" fill="#a855f7" />
                    ))}
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(g) 斐波那契</p>
                <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center relative">
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    {[90, 85, 75, 55, 20].map((y, i) => (
                      <circle key={i} cx={10 + i * 20} cy={100 - y} r="3" fill="#f97316" />
                    ))}
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(h) 随机数列</p>
                <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center relative">
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    {[45, 75, 30, 60, 20].map((y, i) => (
                      <circle key={i} cx={10 + i * 20} cy={100 - y} r="3" fill="#ec4899" />
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <GeometricSequenceExplorer />
          </div>
        </section>

        {/* 14.3 等差数列：相邻两项差相等 */}
        <section className="mb-16" id="section-14-3">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            14.3 等差数列：相邻两项差相等
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">等差数列定义</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-purple-700">等差数列</strong>（arithmetic progression，也称 arithmetic sequence）指相邻两项差值相等的数列。
            </p>
            <p className="text-slate-700 mb-4">
              等差数列定义如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-center text-slate-800 mb-2">
                a₁, a₂, a₃, ..., aₙ
              </div>
              <div className="font-mono text-center text-slate-800">
                aₖ₊₁ - aₖ = d，k = 1, 2, 3, ..., n-1
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              其中，<strong className="text-pink-700">d</strong> 为<strong className="text-pink-700">公差</strong>（common difference）。
            </p>
            <p className="text-slate-700">
              公差可正可负。公差为正，等差数列递增；公差为负，等差数列递减；公差为零，等差数列为常数列。
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">通项公式</h3>
            <p className="text-slate-700 mb-4">
              等差数列的<strong className="text-blue-700">通项公式</strong>（general term）如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-blue-400">
              <div className="font-mono text-center text-slate-800 text-lg">
                aₖ = a₁ + (k - 1)d
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              其中，a₁ 为首项，d 为公差，k 为项数（k = 1, 2, 3, ...）。
            </p>
            <p className="text-slate-700">
              例如，等差数列 2, 5, 8, 11, 14, ... 的首项 a₁ = 2，公差 d = 3，通项公式为 aₖ = 2 + (k - 1)×3 = 3k - 1。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-600">图 6. 等差数列可视化</p>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-xs text-slate-600 mb-2 text-center">递增等差数列 (d {'>'} 0)</p>
                <div className="flex items-end justify-center gap-2 h-40 bg-gradient-to-t from-blue-50 to-white rounded-lg p-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((h, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div className="w-8 bg-blue-400 rounded-t" style={{height: `${h * 15}px`}}></div>
                      <div className="text-xs text-slate-600 mt-1">{i + 1}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-600 mb-2 text-center">递减等差数列 (d {'<'} 0)</p>
                <div className="flex items-end justify-center gap-2 h-40 bg-gradient-to-t from-red-50 to-white rounded-lg p-4">
                  {[8, 7, 6, 5, 4, 3, 2, 1].map((h, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div className="w-8 bg-red-400 rounded-t" style={{height: `${h * 15}px`}}></div>
                      <div className="text-xs text-slate-600 mt-1">{i + 1}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-600 mb-2 text-center">常数列 (d = 0)</p>
                <div className="flex items-end justify-center gap-2 h-40 bg-gradient-to-t from-green-50 to-white rounded-lg p-4">
                  {[5, 5, 5, 5, 5, 5, 5, 5].map((h, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div className="w-8 bg-green-400 rounded-t" style={{height: `${h * 15}px`}}></div>
                      <div className="text-xs text-slate-600 mt-1">{i + 1}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">前 n 项和公式</h3>
            <p className="text-slate-700 mb-4">
              等差数列前 n 项和记作 Sₙ，计算公式有两种形式：
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg border-l-4 border-amber-400">
                <p className="text-xs text-slate-600 mb-2">形式一：首项 + 末项</p>
                <div className="font-mono text-center text-slate-800">
                  Sₙ = n(a₁ + aₙ) / 2
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                <p className="text-xs text-slate-600 mb-2">形式二：首项 + 公差</p>
                <div className="font-mono text-center text-slate-800">
                  Sₙ = na₁ + n(n-1)d / 2
                </div>
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              这两个公式本质相同，因为 aₙ = a₁ + (n - 1)d。
            </p>
            <p className="text-slate-700">
              例如，求等差数列 2, 5, 8, 11, 14 的前 5 项和：S₅ = 5×(2 + 14) / 2 = 40。
            </p>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">等差中项</h3>
            <p className="text-slate-700 mb-4">
              如果三个数 a, b, c 成等差数列，那么 b 叫做 a 和 c 的<strong className="text-indigo-700">等差中项</strong>（arithmetic mean）。
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-indigo-400">
              <div className="font-mono text-center text-slate-800">
                b = (a + c) / 2
              </div>
            </div>
            <p className="text-slate-700">
              等差中项实际上就是两个数的<strong className="text-purple-700">算术平均值</strong>。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-600">图 7. 等差数列性质图示</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-3">线性增长</p>
                <svg width="200" height="150" viewBox="0 0 200 150" className="mx-auto">
                  <line x1="20" y1="130" x2="180" y2="130" stroke="#cbd5e1" strokeWidth="2" />
                  <line x1="20" y1="130" x2="20" y2="20" stroke="#cbd5e1" strokeWidth="2" />
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                    const x = 30 + i * 25;
                    const y = 130 - i * 18;
                    return (
                      <g key={i}>
                        <circle cx={x} cy={y} r="4" fill="#3b82f6" />
                        <text x={x} y="145" fontSize="10" textAnchor="middle" fill="#64748b">{i + 1}</text>
                      </g>
                    );
                  })}
                  <line x1="30" y1="130" x2="180" y2="22" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="4,4" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-3">前 n 项和（二次增长）</p>
                <svg width="200" height="150" viewBox="0 0 200 150" className="mx-auto">
                  <line x1="20" y1="130" x2="180" y2="130" stroke="#cbd5e1" strokeWidth="2" />
                  <line x1="20" y1="130" x2="20" y2="20" stroke="#cbd5e1" strokeWidth="2" />
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                    const x = 30 + i * 25;
                    const sum = ((i + 1) * (2 + i * 2)) / 2;
                    const y = 130 - sum * 2;
                    return (
                      <g key={i}>
                        <circle cx={x} cy={y} r="4" fill="#8b5cf6" />
                        <text x={x} y="145" fontSize="10" textAnchor="middle" fill="#64748b">{i + 1}</text>
                      </g>
                    );
                  })}
                  <path 
                    d="M 30 130 Q 100 90, 180 20" 
                    fill="none" 
                    stroke="#c4b5fd" 
                    strokeWidth="1.5" 
                    strokeDasharray="4,4"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">等差数列的应用</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📊</span>
                  <div>
                    <strong className="text-green-700">时间序列</strong>
                    <p className="text-sm text-slate-600 mt-1">
                      等差数列常用于描述均匀变化的时间序列，如匀速运动的位移。
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💰</span>
                  <div>
                    <strong className="text-emerald-700">财务计算</strong>
                    <p className="text-sm text-slate-600 mt-1">
                      等额本金还款方式中，每期还款额构成等差数列。
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <strong className="text-teal-700">算法分析</strong>
                    <p className="text-sm text-slate-600 mt-1">
                      循环嵌套的时间复杂度分析中，经常用到等差数列求和。
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📐</span>
                  <div>
                    <strong className="text-cyan-700">几何问题</strong>
                    <p className="text-sm text-slate-600 mt-1">
                      高斯小时候巧算 1+2+...+100，利用的就是等差数列求和公式。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <ArithmeticSequenceExplorer />
          </div>
        </section>

        {/* 14.4 估算圆周率 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-red-200">
            14.4 用正多边形估算π
          </h2>
          
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              古希腊数学家阿基米德的方法：用圆内接和外接正多边形的周长从上下两侧逼近圆周长。
              随着边数n增加，上界和下界都趋向π。
            </p>
            <div className="bg-white p-4 rounded mb-4">
              <div className="grid md:grid-cols-2 gap-3 text-xs">
                <div>
                  <strong className="text-blue-700">下界（内接）：</strong> n·sin(π/n)
                </div>
                <div>
                  <strong className="text-green-700">上界（外接）：</strong> n·tan(π/n)
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <PiApproximationDemo />
          </div>
        </section>

        {/* 14.6 累加：大写西格玛 */}
        <section className="mb-16" id="section-14-6">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-amber-200">
            14.6 累加：大写西格玛
          </h2>
          
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">求和符号</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-amber-700">求和符号</strong>（summation symbol）——大写西格玛 Σ (capital sigma)——是表达求和的便捷记法。
            </p>
            <p className="text-slate-700 mb-4">
              以下式为例，aᵢ 指这求和中的每一项。下角标 i 代表<strong className="text-yellow-700">索引</strong>（index variable 或 index），也叫序号：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-amber-400">
              <div className="font-mono text-center text-slate-800 text-lg mb-2">
                ∑ aᵢ = a₁ + a₂ + ⋯ + aₙ₋₁ + aₙ
              </div>
              <div className="text-sm text-center text-slate-600">(19)</div>
            </div>
            <p className="text-slate-700">
              Σ 下侧和上侧的数字分别代表了<strong className="text-amber-700">求和索引下限</strong>（lower bound of summation）和<strong className="text-yellow-700">求和索引上限</strong>（upper bound of summation）。如图 11 所示。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-600">图 11. 大写西格玛求和记号</p>
            </div>
            <svg width="400" height="200" viewBox="0 0 400 200" className="mx-auto">
              <text x="200" y="100" fontSize="60" textAnchor="middle" fill="#f59e0b" fontWeight="bold">∑</text>
              <text x="220" y="80" fontSize="24" textAnchor="start" fill="#0ea5e9">aᵢ</text>
              <text x="200" y="130" fontSize="18" textAnchor="middle" fill="#64748b">i=1</text>
              <text x="200" y="50" fontSize="18" textAnchor="middle" fill="#64748b">n</text>
              
              <line x1="260" y1="40" x2="300" y2="20" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowblue1)"/>
              <text x="305" y="15" fontSize="14" fill="#3b82f6">Upper limit (sum ends</text>
              <text x="305" y="30" fontSize="14" fill="#3b82f6">with this number)</text>
              
              <line x1="120" y1="100" x2="80" y2="100" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arroworange)"/>
              <text x="10" y="105" fontSize="14" fill="#f59e0b">Summation symbol</text>
              
              <line x1="260" y1="75" x2="300" y2="90" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#arrowcyan)"/>
              <text x="305" y="95" fontSize="14" fill="#0ea5e9">Term</text>
              
              <line x1="260" y1="130" x2="300" y2="150" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowgray)"/>
              <text x="305" y="155" fontSize="14" fill="#64748b">Lower limit (sum starts</text>
              <text x="305" y="170" fontSize="14" fill="#64748b">with this number)</text>
              <text x="305" y="185" fontSize="14" fill="#64748b">Index of summation</text>
              
              <defs>
                <marker id="arrowblue1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
                </marker>
                <marker id="arroworange" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L0,6 L9,3 z" fill="#f59e0b" />
                </marker>
                <marker id="arrowcyan" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L0,6 L9,3 z" fill="#0ea5e9" />
                </marker>
                <marker id="arrowgray" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L0,6 L9,3 z" fill="#64748b" />
                </marker>
              </defs>
            </svg>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              常用表达索引的字母有 i、j、k、m、n 等。采用什么索引字母并不影响求和结果。比如：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-blue-400">
              <div className="font-mono text-center text-slate-800">
                ∑ aᵢ = ∑ aⱼ = ∑ aₖ
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(20)</div>
            </div>
            <p className="text-slate-700">
              Σ 中索引上下限可以都是具体正整数。比如：
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg mb-6 border-l-4 border-cyan-400">
            <div className="font-mono text-center text-slate-800">
              ∑ aᵢ = a₁ + a₂ + a₃ + a₄ + a₅
            </div>
            <div className="text-sm text-center text-slate-600 mt-2">(21)</div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              Σ 中索引上下限也可以都是代数符号。比如：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-green-400">
              <div className="font-mono text-center text-slate-800">
                ∑ aᵢ = aₘ + aₘ₊₁ + ⋯ + aₙ₋₁ + aₙ
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(22)</div>
            </div>
            <p className="text-slate-700">
              Σ 的索引也可以是满足集合运算的标签：
            </p>
            <div className="bg-white p-4 rounded-lg border-l-4 border-emerald-400">
              <div className="font-mono text-center text-slate-800">
                ∑ aᵢ
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(23)</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">降维</h3>
            <p className="text-slate-700 mb-4">
              如图 12 所示，当索引 i 在一定范围变化时，比如 1 ~ n，数列 <span className="font-mono">{'{'}</span>aᵢ<span className="font-mono">{'}'}</span> (i = 1 ~ n) 本身相当于一个数组，而索引 i 像是为向。
            </p>
            <p className="text-slate-700 mb-4">
              对 <span className="font-mono">{'{'}</span>aᵢ<span className="font-mono">{'}'}</span> (i = 1 ~ n) 求和，相当于在 i 方向上将数组"压扁"，得到一个标量 ∑ aᵢ。∑ aᵢ 除以 n（也就是数列元素个数），便得到平均数。
            </p>
            <p className="text-slate-700 mb-4">
              从空间角度来看，数列 <span className="font-mono">{'{'}</span>aᵢ<span className="font-mono">{'}'}</span> 是一维数组，索引 i 就是它的维度，而求和运算 ∑ aᵢ 相当于千降维，得到的"和"只是一个数值，没有维度。
            </p>
            <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
              <div className="text-center mb-4">
                <p className="text-sm text-slate-600">图 12. 从数组角度看求和</p>
              </div>
              <div className="flex items-center justify-center gap-8">
                <div className="text-center">
                  <div className="flex flex-col gap-2 mb-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-16 h-12 bg-blue-400 rounded flex items-center justify-center text-white font-mono text-sm">
                        a{i}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-slate-600">↓ i</div>
                </div>
                <div className="text-4xl text-amber-600">Σ</div>
                <div className="text-center">
                  <div className="w-24 h-16 bg-green-400 rounded flex items-center justify-center text-white font-mono">
                    ∑ aᵢ
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">线性代数运算</h3>
            <p className="text-slate-700 mb-4">
              看到这里，大家是否想得到，此处第 12 数列 <span className="font-mono">{'{'}</span>aᵢ<span className="font-mono">{'}'}</span> 相当于一个列向量 <strong className="text-orange-700">a</strong>，即：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-orange-400">
              <div className="font-mono text-center text-slate-800">
                <strong>a</strong> = [a₁, a₂, ⋮, aₙ]ᵀ
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(24)</div>
            </div>
            <p className="text-slate-700">
              本书第 2 章曾讲向量和矩阵时提到过，对列向量 <strong className="text-orange-700">a</strong> 所有元素求和可以利用如下向量内积或矩阵运算得到。
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg mb-6 border-l-4 border-indigo-400">
            <div className="font-mono text-center text-slate-800">
              ∑ aᵢ = <strong>I</strong> · <strong>a</strong> = <strong>a</strong> · <strong>I</strong> = [a₁, a₂, ⋮, aₙ]ᵀ [1, 1, ⋯, 1]ᵀ = <strong>a</strong>ᵀ <strong>I</strong> = <strong>a</strong>ᵀ <strong>I</strong> = [1, 1, ⋯, 1] [a₁, a₂, ⋮, aₙ]ᵀ
            </div>
            <div className="text-sm text-center text-slate-600 mt-2">(25)</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-600">图 13. 从向量内积和矩阵乘法角度看求和</p>
            </div>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="flex gap-2">
                <div className="flex flex-col gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-8 border-2 border-blue-400 rounded flex items-center justify-center text-xs">
                      1
                    </div>
                  ))}
                </div>
                <div className="text-2xl self-center">·</div>
                <div className="flex flex-col gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-8 bg-blue-400 rounded flex items-center justify-center text-white text-xs">
                      aᵢ
                    </div>
                  ))}
                </div>
                <div className="text-2xl self-center">=</div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-8 border-2 border-blue-400 rounded"></div>
                  ))}
                </div>
              </div>
              <div className="text-2xl">@</div>
              <div className="flex gap-2">
                <div className="flex flex-col gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-8 bg-blue-400 rounded flex items-center justify-center text-white text-xs">
                      aᵢ
                    </div>
                  ))}
                </div>
                <div className="text-2xl self-center">·</div>
                <div className="flex flex-col gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-8 bg-blue-400 rounded flex items-center justify-center text-white text-xs">
                      1
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-2xl">@</div>
              <div className="flex gap-2">
                <div className="flex flex-col gap-1">
                  {[1].map((i) => (
                    <div key={i} className="w-12 h-8 border-2 border-blue-400 rounded flex items-center justify-center text-xs">
                      1
                    </div>
                  ))}
                </div>
                <div className="text-2xl self-center">=</div>
                <div className="w-16 h-16 bg-green-400 rounded flex items-center justify-center text-white font-mono">
                  ∑ aᵢ
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700">
              下面介绍几个有关求和和符号的重要法则。
            </p>
          </div>
        </section>

        {/* 14.7 数列极限：微积分的一块基石 */}
        <section className="mb-16" id="section-14-7">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            14.7 数列极限：微积分的一块基石
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">数列极限</h3>
            <p className="text-slate-700 mb-4">
              数列 <span className="font-mono">{'{'}</span>aₙ<span className="font-mono">{'}'}</span> 极限存在必满足定义如下。
            </p>
            <p className="text-slate-700 mb-4">
              设 <span className="font-mono">{'{'}</span>aₙ<span className="font-mono">{'}'}</span> 为一数列。如果存在常数 <strong className="text-green-700">C</strong>。对于任意给定的正数 <strong className="text-emerald-700">ε</strong>，不管 ε 有多小，总存在正整数 <strong className="text-teal-700">N</strong>，使得 n {'>'} N 时，如下不等式均成立。
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-green-400">
              <div className="font-mono text-center text-slate-800 text-lg">
                |aₙ - C| {'<'} ε
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(30)</div>
            </div>
            <p className="text-slate-700">
              那么我称数 C 是数列 <span className="font-mono">{'{'}</span>aₙ<span className="font-mono">{'}'}</span> 的极限。也可以说，数列 <span className="font-mono">{'{'}</span>aₙ<span className="font-mono">{'}'}</span> 收敛于 C:
            </p>
            <div className="bg-white p-4 rounded-lg border-l-4 border-emerald-400">
              <div className="font-mono text-center text-slate-800 text-lg">
                lim aₙ = C
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(31)</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              其中，<strong className="text-blue-700">lim</strong> 意为"<strong className="text-cyan-700">limit</strong>"的缩写。<strong className="text-blue-700">n → ∞</strong> 表达"n 趋向无穷"。
            </p>
            <p className="text-slate-700">
              如果，极限 C 不存在，则称数列 <span className="font-mono">{'{'}</span>aₙ<span className="font-mono">{'}'}</span> 极限不存在。
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">几个例子</h3>
            <p className="text-slate-700 mb-4">
              给定如下等比数列：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-center text-slate-800">
                aₙ = 1/2ⁿ
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(32)</div>
            </div>
            <p className="text-slate-700 mb-4">
              当 n 趋向于无穷，数列值趋向于零：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-pink-400">
              <div className="font-mono text-center text-slate-800">
                lim aₙ = lim 1/2ⁿ = 0
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(33)</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-600">图 28. 收敛数列</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(a)</p>
                <svg width="200" height="150" viewBox="0 0 200 150" className="mx-auto border border-slate-200 rounded">
                  <line x1="20" y1="130" x2="180" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="20" y1="10" x2="20" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
                    const x = 20 + i * 20;
                    const y = 130 - (100 / Math.pow(2, i - 1));
                    return <line key={i} x1={x} y1="130" x2={x} y2={y} stroke="#3b82f6" strokeWidth="2" />;
                  })}
                  <line x1="20" y1="130" x2="180" y2="130" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,4" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(b)</p>
                <svg width="200" height="150" viewBox="0 0 200 150" className="mx-auto border border-slate-200 rounded">
                  <line x1="20" y1="70" x2="180" y2="70" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="20" y1="10" x2="20" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
                    const x = 20 + i * 20;
                    const y = 70 + (Math.pow(-1, i) * 30 / i);
                    return <line key={i} x1={x} y1="70" x2={x} y2={y} stroke="#a855f7" strokeWidth="2" />;
                  })}
                  <line x1="20" y1="70" x2="180" y2="70" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,4" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(c)</p>
                <svg width="200" height="150" viewBox="0 0 200 150" className="mx-auto border border-slate-200 rounded">
                  <line x1="20" y1="130" x2="180" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="20" y1="10" x2="20" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
                    const x = 20 + i * 20;
                    const y = 40 + (1 - Math.exp(-i/2)) * 80;
                    return <line key={i} x1={x} y1="130" x2={x} y2={y} stroke="#f59e0b" strokeWidth="2" />;
                  })}
                  <line x1="20" y1="40" x2="180" y2="40" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,4" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              对于如下数列，当 n 趋向于无穷时，数列值恒为 0，不定性极限值：因此，不存在极限：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-amber-400">
              <div className="font-mono text-center text-slate-800">
                aₙ = (-1)ⁿ
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(34)</div>
            </div>
            <p className="text-slate-700 mb-4">
              对于如下数列，当 n 趋向于无穷时，数列值急速增加至无穷，即发散：因此，也不存在极限：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-orange-400">
              <div className="font-mono text-center text-slate-800">
                aₙ = 2ⁿ
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(35)</div>
            </div>
            <p className="text-slate-700">
              收敛的数列，可以由下而上收敛、且上而下收敛、振荡收敛。
            </p>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              图 28 给出了三个收敛数列的例子。图 28 (c) 对应的数列如下：
            </p>
            <div className="bg-white p-4 rounded-lg border-l-4 border-indigo-400">
              <div className="font-mono text-center text-slate-800">
                lim (1 + 1/n)ⁿ = e
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(36)</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">数列和的极限</h3>
            <p className="text-slate-700 mb-4">
              此外，数列之和也可以收敛，下面就是一个收敛的数列之和。数列之和随 n 变化趋势如图 29 (a) 所示。
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-cyan-400">
              <div className="font-mono text-center text-slate-800">
                1 + 1/2 + 1/3 + 1/4 + 1/5 + ⋯ + ∑ 1/n = 2
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(37)</div>
            </div>
            <p className="text-slate-700 mb-4">
              如图 29 (b) 所示，以下数列之和也是收敛数于 1:
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-blue-400">
              <div className="font-mono text-center text-slate-800">
                1/(1×2) + 1/(2×3) + 1/(3×4) + 1/(4×5) + 1/(5×6) + ⋯ + ∑ 1/(n(n+1)) = 1
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(38)</div>
            </div>
            <p className="text-slate-700 mb-4">
              如图 29 (c) 所示，目对于数反数 e 也可以用数列和的极限来求出:
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-indigo-400">
              <div className="font-mono text-center text-slate-800">
                ∑ 1/n! = 1 + 1/(1×2) + 1/(1×2×3) + 1/(1×2×3×4) + ⋯ = e
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(39)</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              但是 1/n 这个数列之和并非一顶级而元素之和:
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-pink-400">
              <div className="font-mono text-center text-slate-800">
                1 + 1/2 + 1/3 + 1/4 + 1/5 + ⋯ + ∑ 1/n
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(60)</div>
            </div>
            <p className="text-slate-700 mb-4">
              如果在以上数列中每一项都加元素 0 之类，这个数列之和收敛:
            </p>
            <div className="bg-white p-4 rounded-lg border-l-4 border-rose-400">
              <div className="font-mono text-center text-slate-800">
                1 - 1/2 + 1/3 - 1/4 + 1/5 - ⋯ + ∑ (-1)ⁿ⁺¹/n = ln(2)
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(61)</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-600">图 29. 数列和的收敛</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(a)</p>
                <svg width="200" height="150" viewBox="0 0 200 150" className="mx-auto border border-slate-200 rounded">
                  <line x1="20" y1="130" x2="180" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="20" y1="10" x2="20" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  {Array.from({length: 50}, (_, i) => i + 1).map((i) => {
                    const x = 20 + (i / 50) * 160;
                    const sum = Array.from({length: i}, (_, k) => 1 / Math.pow(2, k)).reduce((a, b) => a + b, 0);
                    const y = 130 - sum * 50;
                    return <line key={i} x1={x} y1="130" x2={x} y2={y} stroke="#3b82f6" strokeWidth="1" />;
                  })}
                  <line x1="20" y1="30" x2="180" y2="30" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,4" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(b)</p>
                <svg width="200" height="150" viewBox="0 0 200 150" className="mx-auto border border-slate-200 rounded">
                  <line x1="20" y1="130" x2="180" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="20" y1="10" x2="20" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  {Array.from({length: 50}, (_, i) => i + 1).map((i) => {
                    const x = 20 + (i / 50) * 160;
                    const sum = Array.from({length: i}, (_, k) => 1 / ((k + 1) * (k + 2))).reduce((a, b) => a + b, 0);
                    const y = 130 - sum * 100;
                    return <line key={i} x1={x} y1="130" x2={x} y2={y} stroke="#a855f7" strokeWidth="1" />;
                  })}
                  <line x1="20" y1="30" x2="180" y2="30" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,4" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-600 mb-2">(c)</p>
                <svg width="200" height="150" viewBox="0 0 200 150" className="mx-auto border border-slate-200 rounded">
                  <line x1="20" y1="130" x2="180" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="20" y1="10" x2="20" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                  {Array.from({length: 50}, (_, i) => i + 1).map((i) => {
                    const x = 20 + (i / 50) * 160;
                    let sum = 0;
                    let factorial = 1;
                    for (let k = 0; k <= i; k++) {
                      if (k > 0) factorial *= k;
                      sum += 1 / factorial;
                    }
                    const y = 130 - (sum / 2.718) * 100;
                    return <line key={i} x1={x} y1="130" x2={x} y2={y} stroke="#f59e0b" strokeWidth="1" />;
                  })}
                  <line x1="20" y1="30" x2="180" y2="30" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,4" />
                </svg>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <SequenceConvergenceDemo />
          </div>
        </section>

        {/* 14.8 数列极限估算圆周率 */}
        <section className="mb-16" id="section-14-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            14.8 数列极限估算圆周率
          </h2>
          
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              本书第 3 章介绍，古代数学家通过割圆法不断增加圆周率的估算精度。随着数学方法的发展，很多数学家发现可以用数列和来逼近圆周率。这是圆周率估算的一次颠覆性进步。
            </p>
            <p className="text-slate-700 mb-4">
              比如莱布尼茨发现，如下数列之和逼近 π/4：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-pink-400">
              <div className="font-mono text-center text-slate-800 text-lg">
                π/4 ≈ 1 - 1/3 + 1/5 - 1/7 + ⋯ + (-1)ⁿ⁻¹/(2n-1)
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(62)</div>
            </div>
            <p className="text-slate-700">
              即
            </p>
            <div className="bg-white p-4 rounded-lg border-l-4 border-rose-400">
              <div className="font-mono text-center text-slate-800 text-lg">
                π = 4∑ (-1)ᵏ⁻¹/(2k-1)
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(63)</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-600">图 30. 数列之和逼近圆周率</p>
            </div>
            <svg width="600" height="300" viewBox="0 0 600 300" className="mx-auto">
              <line x1="50" y1="250" x2="550" y2="250" stroke="#cbd5e1" strokeWidth="2" />
              <line x1="50" y1="250" x2="50" y2="50" stroke="#cbd5e1" strokeWidth="2" />
              
              <line x1="50" y1="150" x2="550" y2="150" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
              <text x="555" y="155" fontSize="14" fill="#ef4444">π</text>
              
              {Array.from({length: 100}, (_, i) => i + 1).map((k) => {
                const x = 50 + (k / 100) * 500;
                let sum = 0;
                for (let j = 1; j <= k; j++) {
                  sum += Math.pow(-1, j - 1) / (2 * j - 1);
                }
                const approx = 4 * sum;
                const y = 250 - ((approx / Math.PI) * 100);
                return <line key={k} x1={x} y1="250" x2={x} y2={y} stroke="#3b82f6" strokeWidth="2" />;
              })}
              
              <text x="300" y="280" fontSize="14" textAnchor="middle" fill="#64748b">Index, k</text>
              <text x="20" y="150" fontSize="14" textAnchor="middle" fill="#64748b" transform="rotate(-90, 20, 150)">Approximation of π</text>
              
              {[2.4, 2.8, 3.2, 3.6, 4.0].map((val) => {
                const y = 250 - ((val / 4) * 100);
                return (
                  <g key={val}>
                    <line x1="45" y1={y} x2="50" y2={y} stroke="#cbd5e1" strokeWidth="1" />
                    <text x="35" y={y + 5} fontSize="12" textAnchor="end" fill="#64748b">{val.toFixed(1)}</text>
                  </g>
                );
              })}
              
              {[1, 20, 40, 60, 80, 100].map((val) => {
                const x = 50 + (val / 100) * 500;
                return (
                  <g key={val}>
                    <line x1={x} y1="250" x2={x} y2="255" stroke="#cbd5e1" strokeWidth="1" />
                    <text x={x} y="270" fontSize="12" textAnchor="middle" fill="#64748b">{val}</text>
                  </g>
                );
              })}
            </svg>
            <div className="text-center mt-4">
              <p className="text-xs text-slate-500">Bk3_Ch14_06.py 绘制图 30。</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              图 30 所示为上式随着 k 不断增加逼近圆周率的值，随着这两个数学工具是微积分的基础。
            </p>
            <p className="text-slate-700 mb-4">
              大家在学习大百格玛求和时，请务必从几何、数据、维度、矩阵这四个视角去分析和运算；不然，复杂层层叠叠和运算会让大家垂头转向。
            </p>
            <p className="text-slate-700">
              此外，有了数列和极限这两个数学概念，我们在圆周率估算方法上又进一步。
            </p>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-indigo-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📈</div>
                <div className="font-semibold text-blue-900">芝诺悖论</div>
                <div className="text-xs text-slate-600 mt-2">无限分割</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📊</div>
                <div className="font-semibold text-green-900">数列分类</div>
                <div className="text-xs text-slate-600 mt-2">等差与等比</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">∑</div>
                <div className="font-semibold text-amber-900">求和符号</div>
                <div className="text-xs text-slate-600 mt-2">大写西格玛Σ</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🎯</div>
                <div className="font-semibold text-emerald-900">数列极限</div>
                <div className="text-xs text-slate-600 mt-2">微积分基石</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">π</div>
                <div className="font-semibold text-pink-900">估算圆周率</div>
                <div className="text-xs text-slate-600 mt-2">极限逼近</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span><strong>芝诺悖论</strong>：通过无限分割时间和空间，引出数列和极限的思想，阿基里斯追乌龟问题</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span><strong>等差数列</strong>：aₖ = a + (k-1)d，前 n 项和 Sₙ = n(2a+(n-1)d)/2，线性增长特性</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span><strong>等比数列</strong>：aₖ = a·qᵏ⁻¹，q的绝对值决定增长或衰减，符号决定是否振荡</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">▸</span>
                  <span><strong>求和符号Σ</strong>：∑ᵢ₌₁ⁿ aᵢ = a₁ + a₂ + ⋯ + aₙ，降维操作，可用向量内积和矩阵运算表示</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">▸</span>
                  <span><strong>数列极限</strong>：lim(n→∞) aₙ = C，当 |aₙ - C| {'<'} ε 对任意 ε {'>'} 0 成立时，数列收敛于C</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-1">▸</span>
                  <span><strong>级数收敛</strong>：几何级数 ∑(1/2ᵏ) = 2，阶乘倒数级数 ∑(1/k!) = e ≈ 2.718</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span><strong>莱布尼茨公式</strong>：π = 4∑ (-1)ᵏ⁻¹/(2k-1)，用交替级数估算圆周率</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">▸</span>
                  <span><strong>正多边形估算π</strong>：n·sin(π/n) {'<'} π {'<'} n·tan(π/n)，n→∞ 时两边都趋向π</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-blue-900 mb-4">🎯 实际应用</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">微积分基础</strong>
                <p className="text-sm text-slate-600 mt-2">
                  数列极限是微积分的核心概念，连续性、导数和积分都建立在极限基础上。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">算法分析</strong>
                <p className="text-sm text-slate-600 mt-2">
                  求和符号Σ用于分析算法时间复杂度，如等差数列和为O(n²)，循环嵌套分析。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-amber-700">线性代数</strong>
                <p className="text-sm text-slate-600 mt-2">
                  求和可用向量内积和矩阵乘法表示，连接离散数学和线性代数。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">物理常数</strong>
                <p className="text-sm text-slate-600 mt-2">
                  自然底数e由阶乘倒数级数定义，圆周率π用莱布尼茨级数估算。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-pink-700">数值计算</strong>
                <p className="text-sm text-slate-600 mt-2">
                  用级数展开计算特殊函数值，如sin、cos、exp等，是数值分析的基本方法。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-red-700">机器学习</strong>
                <p className="text-sm text-slate-600 mt-2">
                  梯度下降、批量处理、损失函数都大量使用求和符号和极限概念。
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch13" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch13 二元函数
          </Link>
          <Link 
            href="/book3/ch15" 
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch15 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
