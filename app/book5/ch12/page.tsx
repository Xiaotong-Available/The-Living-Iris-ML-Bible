'use client';
import Link from 'next/link';
import ConditionalProbabilityPlay from '@/components/books/book5/viz/ConditionalProbabilityPlay';
import ConditionalPDF3DPlay from '@/components/books/book5/viz/ConditionalPDF3DPlay';
import ContourSlicerPlay from '@/components/books/book5/viz/ContourSlicerPlay';
import IrisConditionalPlay from '@/components/books/book5/viz/IrisConditionalPlay';
import ReverseConditionalPDF3DPlay from '@/components/books/book5/viz/ReverseConditionalPDF3DPlay';
import TwoRegressionLinesPlay from '@/components/books/book5/viz/TwoRegressionLinesPlay';
import IrisReverseConditionalPlay from '@/components/books/book5/viz/IrisReverseConditionalPlay';
import MultivariateConditionalPlay from '@/components/books/book5/viz/MultivariateConditionalPlay';
import MatrixBlockPlay from '@/components/books/book5/viz/MatrixBlockPlay';
import MatrixMultiplyAnimator from '@/components/books/book5/viz/MatrixMultiplyAnimator';
import SymmetryComparator from '@/components/books/book5/viz/SymmetryComparator';
import IrisRegressionPlay from '@/components/books/book5/viz/IrisRegressionPlay';

export default function Chapter12() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">第12章 条件高斯分布</h1>
          <p className="text-xl text-blue-100">Conditional Gaussian Distributions</p>
          <p className="mt-4 text-blue-50">假设随机变量服从高斯分布，讨论条件期望、条件方差</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Chapter Introduction */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border-l-4 border-blue-500">
            <div className="flex items-start gap-4">
              <span className="text-4xl">💭</span>
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-3">本章引言</h2>
                <div className="text-slate-600 space-y-2">
                  <p>
                    本章是第8章的延续。第8章专门介绍了离散、连续随机变量的
                    <strong className="text-blue-600">条件期望（Conditional Expectation）</strong>、
                    <strong className="text-blue-600">条件方差（Conditional Variance）</strong>。
                    本章将这些数学工具应用在<strong>高斯分布</strong>上。
                  </p>
                  <p className="mt-3 italic text-slate-500 border-l-2 border-slate-300 pl-4">
                    "生命就像一个永恒的春天，穿着崭新而绚丽的衣服站在我面前。"<br/>
                    <span className="text-xs">—— 卡尔·弗里德里希·高斯 (Carl Friedrich Gauss)</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 12.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              12.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">联合概率和条件概率关系</h2>
              <p className="text-slate-500">Joint and Conditional Probability</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节首先回顾<strong className="text-blue-600">条件概率（Conditional Probability）</strong>。
              条件概率是指某事件在另外一个事件已经发生条件下的概率。
              我们将通过<strong>二元高斯分布</strong>的实例，
              直观理解<strong>联合PDF</strong>、<strong>边缘PDF</strong>和<strong>条件PDF</strong>之间的关系。
            </p>
          </div>

          {/* Interactive Component */}
          <ConditionalProbabilityPlay />

          {/* 公式(1)：条件概率基本公式 */}
          <div className="mt-10 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">📐 公式(1)：条件概率基本公式</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="grid grid-cols-7 gap-2 items-end mb-6">
                {/* Conditional PDF */}
                <div className="col-span-2 flex flex-col items-center">
                  <div className="h-5 flex items-center justify-center">
                    <div className="text-xs text-cyan-700 font-medium">Area = 1</div>
                  </div>
                  <svg viewBox="0 0 140 90" className="w-32 h-20">
                    <defs>
                      <linearGradient id="condGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>
                    <path d="M 15 80 Q 35 25, 70 20 T 125 80 Z" fill="url(#condGrad1)" stroke="#06b6d4" strokeWidth="2.5" />
                    <line x1="15" y1="80" x2="125" y2="80" stroke="#64748b" strokeWidth="2" />
                    <text x="70" y="55" fontSize="16" fill="#0891b2" fontWeight="bold" textAnchor="middle">f<tspan fontSize="11" dy="3">X|Y</tspan><tspan fontSize="11">(x|y)</tspan></text>
                  </svg>
                  <div className="text-xs font-bold text-cyan-700 mt-1">Conditional</div>
                  <div className="text-xs text-slate-500">Given Y=y</div>
                </div>

                <div className="col-span-1 flex items-center justify-center pb-8">
                  <div className="text-3xl font-bold text-slate-600">=</div>
                </div>

                {/* Joint PDF */}
                <div className="col-span-2 flex flex-col items-center">
                  <div className="h-5 flex items-center justify-center">
                    <div className="text-xs text-slate-400 italic">不标注面积</div>
                  </div>
                  <svg viewBox="0 0 140 90" className="w-32 h-20">
                    <defs>
                      <linearGradient id="jointGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>
                    <path d="M 15 80 Q 35 45, 70 40 T 125 80 Z" fill="url(#jointGrad1)" stroke="#3b82f6" strokeWidth="2.5" />
                    <line x1="15" y1="80" x2="125" y2="80" stroke="#64748b" strokeWidth="2" />
                    <text x="70" y="58" fontSize="16" fill="#2563eb" fontWeight="bold" textAnchor="middle">f<tspan fontSize="11" dy="3">X,Y</tspan><tspan fontSize="11">(x,y)</tspan></text>
                  </svg>
                  <div className="text-xs font-bold text-blue-700 mt-1">Joint</div>
                  <div className="text-xs text-slate-500">Given Y=y</div>
                </div>

                <div className="col-span-1 flex items-center justify-center pb-8">
                  <div className="text-3xl font-bold text-slate-600">/</div>
                </div>

                {/* Marginal PDF */}
                <div className="col-span-2 flex flex-col items-center">
                  <div className="h-5 flex items-center justify-center">
                    <div className="text-xs text-amber-700 font-medium">Area = f<sub>Y</sub>(y)</div>
                  </div>
                  <svg viewBox="0 0 140 90" className="w-32 h-20">
                    <defs>
                      <linearGradient id="margGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>
                    <path d="M 15 80 Q 35 50, 70 45 T 125 80 Z" fill="url(#margGrad1)" stroke="#f59e0b" strokeWidth="2.5" />
                    <line x1="15" y1="80" x2="125" y2="80" stroke="#64748b" strokeWidth="2" />
                    <text x="70" y="60" fontSize="16" fill="#d97706" fontWeight="bold" textAnchor="middle">f<tspan fontSize="11" dy="3">Y</tspan><tspan fontSize="11">(y)</tspan></text>
                  </svg>
                  <div className="text-xs font-bold text-amber-700 mt-1">Marginal</div>
                  <div className="text-xs text-slate-500 invisible">占位</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4 text-center">
                <div className="font-mono text-lg text-cyan-800">
                  f<sub>X|Y</sub>(x|y) = <span className="text-blue-700">f<sub>X,Y</sub>(x,y)</span> / <span className="text-amber-700">f<sub>Y</sub>(y)</span>
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  条件PDF = 联合PDF / 边缘PDF（归一化因子）
                </div>
              </div>
            </div>

            <div className="mt-4 bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
              <div className="flex items-start gap-2">
                <span className="text-red-600 text-xl">⚠️</span>
                <div className="text-sm text-red-700">
                  <strong>注意：</strong>此时f<sub>Y</sub>(y)代表一个<strong>具体的值</strong>，但这个值仍然是<strong>概率密度</strong>，而不是概率。
                </div>
              </div>
            </div>
          </div>

          {/* 公式(2)：边缘PDF的积分 */}
          <div className="mt-10 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">📐 公式(2)：边缘PDF的积分公式</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-amber-700 mb-4">
                分解来看，当<strong>Y=y</strong>时，联合PDF f<sub>X,Y</sub>(x,y)这条曲线和横轴围成的面积为边缘PDF f<sub>Y</sub>(y)，即：
              </div>

              <div className="grid grid-cols-5 gap-3 items-end mb-6">
                {/* Marginal */}
                <div className="col-span-2 flex flex-col items-center">
                  <div className="h-5 flex items-center justify-center">
                    <div className="text-xs text-slate-400 italic">不标注面积</div>
                  </div>
                  <svg viewBox="0 0 140 90" className="w-32 h-20">
                    <defs>
                      <linearGradient id="margGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>
                    <path d="M 15 80 Q 35 35, 70 30 T 125 80 Z" fill="url(#margGrad2)" stroke="#f59e0b" strokeWidth="2.5" />
                    <line x1="15" y1="80" x2="125" y2="80" stroke="#64748b" strokeWidth="2" />
                    <text x="70" y="58" fontSize="16" fill="#d97706" fontWeight="bold" textAnchor="middle">f<tspan fontSize="11" dy="3">Y</tspan><tspan fontSize="11">(y)</tspan></text>
                  </svg>
                  <div className="text-xs font-bold text-amber-700 mt-1">Marginal</div>
                  <div className="text-xs text-slate-500 invisible">占位</div>
                </div>

                <div className="col-span-1 flex items-center justify-center pb-8">
                  <div className="text-3xl font-bold text-slate-600">=</div>
                </div>

                {/* Integral */}
                <div className="col-span-2 flex flex-col items-center">
                  <div className="h-5 flex items-center justify-center">
                    <div className="text-xs text-blue-700 font-medium">Area = f<sub>Y</sub>(y)</div>
                  </div>
                  <svg viewBox="0 0 160 90" className="w-36 h-20">
                    <defs>
                      <linearGradient id="jointGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>
                    <path d="M 25 80 Q 45 40, 80 35 T 135 80 Z" fill="url(#jointGrad2)" stroke="#3b82f6" strokeWidth="2.5" />
                    <line x1="25" y1="80" x2="135" y2="80" stroke="#64748b" strokeWidth="2" />
                    <line x1="18" y1="15" x2="18" y2="85" stroke="#64748b" strokeWidth="1.5" />
                    <text x="80" y="58" fontSize="15" fill="#2563eb" fontWeight="bold" textAnchor="middle">f<tspan fontSize="10" dy="3">X,Y</tspan><tspan fontSize="10">(x,y)</tspan></text>
                    <text x="10" y="52" fontSize="12" fill="#64748b">x</text>
                  </svg>
                  <div className="text-xs font-bold text-blue-700 mt-1">Joint</div>
                  <div className="text-xs text-slate-500">Given Y=y</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 text-center">
                <div className="font-mono text-lg text-amber-800">
                  f<sub>Y</sub>(y) = ∫<sub>x</sub> f<sub>X,Y</sub>(x,y) dx
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  边缘PDF = 联合PDF沿x方向的积分
                </div>
              </div>
            </div>
          </div>

          {/* 公式(3)：归一化条件 */}
          <div className="mt-10 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">📐 公式(3)：条件PDF的归一化条件</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-green-700 mb-4">
                归一化后的f<sub>X|Y</sub>(x|y)曲线和横轴围成的面积为<strong>1</strong>，即：
              </div>

              <div className="flex flex-col items-center mb-6">
                <div className="h-5 flex items-center justify-center">
                  <div className="text-xs text-green-700 font-medium">Area = 1</div>
                </div>
                <svg viewBox="0 0 180 90" className="w-40 h-20">
                  <defs>
                    <linearGradient id="condGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                  <path d="M 30 80 Q 50 25, 90 20 T 150 80 Z" fill="url(#condGrad3)" stroke="#10b981" strokeWidth="2.5" />
                  <line x1="30" y1="80" x2="150" y2="80" stroke="#64748b" strokeWidth="2" />
                  <line x1="22" y1="15" x2="22" y2="85" stroke="#64748b" strokeWidth="1.5" />
                  <text x="90" y="52" fontSize="16" fill="#059669" fontWeight="bold" textAnchor="middle">f<tspan fontSize="11" dy="3">X|Y</tspan><tspan fontSize="11">(x|y)</tspan></text>
                  <text x="12" y="52" fontSize="12" fill="#64748b">x</text>
                </svg>
                <div className="text-xs font-bold text-green-700 mt-1">Conditional</div>
                <div className="text-xs text-slate-500">Given Y=y</div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 text-center">
                <div className="font-mono text-lg text-green-800">
                  ∫<sub>x</sub> f<sub>X|Y</sub>(x|y) dx = 1
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  条件PDF曲线下面积必为1（概率密度函数的性质）
                </div>
              </div>
            </div>
          </div>

          {/* 条件概率定义 */}
          <div className="mt-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📐 条件概率：从联合到条件</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">几何视角</div>
                <div className="text-sm text-blue-600 space-y-2">
                  <p>
                    以<strong>(X, Y)</strong>服从二元高斯分布为例，
                    联合概率密度函数PDF f<sub>X,Y</sub>(x, y)为一个曲面。
                  </p>
                  <div className="bg-blue-50 rounded p-3 text-xs mt-2">
                    给定<strong>Y = y</strong>条件下，相当于在曲面上<strong>沿着Y = y切一刀</strong>，
                    得到的红色曲线便是f<sub>X,Y</sub>(x, y)。
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">贝叶斯公式</div>
                <div className="text-sm text-indigo-600 space-y-2">
                  <p>给定Y = y的条件下（f<sub>Y</sub>(y) &gt; 0），利用贝叶斯定理：</p>
                  <div className="font-mono bg-indigo-50 rounded p-3 text-center text-xs">
                    f<sub>X|Y</sub>(x | y) = f<sub>X,Y</sub>(x, y) / f<sub>Y</sub>(y)
                  </div>
                  <div className="text-xs mt-2">
                    • <strong>f<sub>X|Y</sub>(x | y)</strong>: 条件PDF<br/>
                    • <strong>f<sub>X,Y</sub>(x, y)</strong>: 联合PDF<br/>
                    • <strong>f<sub>Y</sub>(y)</strong>: 边缘PDF（归一化因子）
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 面积关系 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📏</span>
              面积关系：归一化的本质
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-700 mb-2">联合PDF切片</div>
                  <div className="text-red-600 text-xs space-y-2">
                    <div>
                      当Y = y时，联合PDF f<sub>X,Y</sub>(x, y)这条曲线和横轴围成的面积为：
                    </div>
                    <div className="font-mono bg-white rounded p-2 text-center">
                      ∫ f<sub>X,Y</sub>(x, y) dx = f<sub>Y</sub>(y)
                    </div>
                    <div className="mt-2">
                      • 面积<strong>不等于1</strong><br/>
                      • 面积的大小取决于y的值<br/>
                      • 面积等于边缘PDF f<sub>Y</sub>(y)
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">条件PDF归一化</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <div>
                      归一化后的f<sub>X|Y</sub>(x | y)曲线和横轴围成的面积为：
                    </div>
                    <div className="font-mono bg-white rounded p-2 text-center">
                      ∫ f<sub>X|Y</sub>(x | y) dx = 1
                    </div>
                    <div className="mt-2">
                      • 面积<strong>等于1</strong><br/>
                      • 这是概率密度函数的必要条件<br/>
                      • 相当于在高度上放大1/f<sub>Y</sub>(y)倍
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-green-700 mb-2">归一化因子的作用</div>
                <div className="text-green-600 text-xs space-y-2">
                  <div className="font-mono bg-white rounded p-2">
                    归一化因子 = 1 / f<sub>Y</sub>(y)
                  </div>
                  <div className="mt-2">
                    • f<sub>Y</sub>(y)越小，归一化因子越大，条件PDF曲线被"拉高"得越多<br/>
                    • f<sub>Y</sub>(y)越大，归一化因子越小，条件PDF曲线被"压低"得越少<br/>
                    • 目的：保证条件PDF曲线下面积为1
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 具体案例：Y取特定值 */}
          <div className="mt-10 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border-2 border-rose-300">
            <h3 className="text-lg font-bold text-rose-800 mb-4 text-center">🎯 具体案例：Y = -2</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-rose-700 mb-3">图2示例分析</div>
                <div className="text-sm text-rose-600 space-y-3">
                  <p>
                    如图2所示，当<strong>y = -2</strong>时，对联合PDF曲面在<strong>y=-2</strong>处切一刀，
                    得到f<sub>X,Y</sub>(x, y=-2)对应图2中红色曲线。
                  </p>
                  
                  <div className="bg-rose-50 rounded-lg p-4 space-y-2">
                    <div className="font-bold text-rose-800">关键数值：</div>
                    <div className="text-xs space-y-1">
                      • f<sub>X,Y</sub>(x, y=-2)和横轴围成的面积便是<strong>边缘PDF f<sub>Y</sub>(y=-2)</strong><br/>
                      • 经过计算得知面积约为<strong className="text-rose-700">0.05</strong>，即f<sub>Y</sub>(y=-2) = 0.05
                    </div>
                  </div>

                  <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded-r-lg mt-3">
                    <div className="flex items-start gap-2">
                      <span className="text-amber-600 text-lg">⚠️</span>
                      <div className="text-xs text-amber-700">
                        <strong>再次强调：</strong>0.05不是概率值，虽然它的大小某种程度上也代表"可能性"。
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 公式(4) */}
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">公式(4)：条件PDF计算</div>
                <div className="text-sm text-indigo-600 space-y-3">
                  <p>在给定<strong>y = -2</strong>条件下，条件PDF f<sub>X|Y</sub>(x | y=-2)可以通过下式计算得到：</p>
                  
                  <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4">
                    <div className="font-mono text-center text-base text-indigo-800">
                      f<sub>X|Y</sub>(x | y=-2) = f<sub>X,Y</sub>(x, y=-2) / f<sub>Y</sub>(y=-2)
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 mt-3">
                    <div className="font-bold text-blue-700 mb-2">图2同时比较三条曲线：</div>
                    <div className="grid md:grid-cols-3 gap-3 text-xs">
                      <div className="bg-white rounded p-2">
                        <strong className="text-slate-700">联合PDF</strong><br/>
                        <span className="text-blue-600">f<sub>X,Y</sub>(x, y=-2)</span><br/>
                        面积 = 0.05
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong className="text-slate-700">边缘PDF</strong><br/>
                        <span className="text-amber-600">f<sub>Y</sub>(y=-2)</span><br/>
                        值 = 0.05
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong className="text-slate-700">条件PDF</strong><br/>
                        <span className="text-cyan-600">f<sub>X|Y</sub>(x | y=-2)</span><br/>
                        面积 = 1
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 关系对比 */}
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">高度与面积的关系</div>
                <div className="text-sm text-purple-600 space-y-3">
                  <p>从图像上可以清楚看到：</p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-purple-50 rounded-lg p-3">
                      <div className="font-bold text-purple-800 mb-2">条件PDF相对联合PDF</div>
                      <div className="text-xs text-purple-700">
                        • 条件PDF f<sub>X|Y</sub>(x | y=-2)相当于联合PDF f<sub>X,Y</sub>(x, y=-2)在高度上<strong>放大约20倍</strong><br/>
                        • 原因：归一化因子 = 1/0.05 = 20<br/>
                        • 曲线<strong>形状不变</strong>，只是高度缩放
                      </div>
                    </div>

                    <div className="bg-red-50 rounded-lg p-3">
                      <div className="font-bold text-red-800 mb-2">面积对比</div>
                      <div className="text-xs text-red-700">
                        • 联合PDF曲线面积 = <strong>0.05</strong><br/>
                        • 条件PDF曲线面积 = <strong>1</strong><br/>
                        • 比值 = 1/0.05 = 20
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded-r-lg mt-3">
                    <div className="flex items-start gap-2">
                      <span className="text-red-600 text-xl">⚠️</span>
                      <div className="text-xs text-red-700">
                        <strong>值得反复强调的是：</strong>
                        联合PDF f<sub>X,Y</sub>(x, y=-2)曲线和横轴围成的面积为<strong>0.05</strong>，
                        然而条件PDF f<sub>X|Y</sub>(x | y=-2)曲线和横轴围成的面积为<strong>1</strong>。
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Y取不同值的观察 */}
          <div className="mt-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔍</span>
              Y取不同值时的观察
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">图2到图6的系统观察</div>
                <div className="text-sm text-purple-600 space-y-2">
                  <p>
                    沿着这个思路，让我们观察一组当<strong>y取值分别为-2、-1、0、1、2</strong>时，
                    联合PDF和条件PDF的关系。图2到图6五幅图分别展示当y取值不同时，
                    <strong>高斯二元分布联合PDF和条件PDF</strong>的关系。
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">1️⃣ 曲线都是高斯形状</div>
                  <div className="text-indigo-600 text-xs space-y-1">
                    <div className="bg-indigo-50 rounded p-2">
                      几何直观注意点：五幅图像上截取的概率曲线<strong>形状都类似高斯一元分布曲线</strong>。
                    </div>
                    <div className="mt-2">
                      ⚠️ <strong>它们本身不是一元随机变量PDF的原因</strong>：<br/>
                      虽然它们本身不是一元随机变量PDF的原因很简单——<strong>面积不为1</strong>。<br/>
                      经过缩放得到面积为1的曲线就是条件PDF。
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-pink-700 mb-2 text-sm">2️⃣ 切点横坐标对应条件期望</div>
                  <div className="text-pink-600 text-xs space-y-1">
                    <div className="bg-pink-50 rounded p-2">
                      <strong>Y = y</strong>直线和联合PDF等高线某一个椭圆相切，而当y变化时，<strong>切点似乎沿着直线运动</strong>。
                    </div>
                    <div className="mt-2">
                      切点的<strong>横坐标取值</strong>对应条件PDF f<sub>X|Y</sub>(x|y)曲线的<strong>对称轴</strong>，<br/>
                      而这个<strong>对称轴</strong>的位置就是<strong className="text-pink-700">条件期望E(X|Y=y)</strong>的<strong>期望值</strong>。<br/>
                      这一点说明，y取值变化时，切点<strong>似乎沿着直线运动</strong>。
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm mt-4">
                <div className="font-bold text-green-700 mb-2 text-sm">3️⃣ 条件PDF曲线形状不变</div>
                <div className="text-green-600 text-xs space-y-2">
                  <p>
                    图2到图6五幅图条件PDF f<sub>X|Y</sub>(x|y)对应的蓝色曲线，
                    <strong>似乎在状上没有任何变化，仅仅是对称轴发生移动</strong>。
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-green-50 rounded p-3">
                      <div className="font-bold text-green-800 mb-1">条件期望观察</div>
                      <div className="text-xs">
                        Y = y直线和联合PDF等高线的一个椭圆相切，而当y变化时，<strong>切点似乎沿着直线运动</strong>。<br/>
                        切点的横坐标取值对应条件PDF f<sub>X|Y</sub>(x|y)曲线的对称轴，<br/>
                        这个<strong>期望值就是本章第8章介绍的条件期望E(X|Y=y)</strong>。
                      </div>
                    </div>

                    <div className="bg-blue-50 rounded p-3">
                      <div className="font-bold text-blue-800 mb-1">条件方差观察</div>
                      <div className="text-xs">
                        这一点说明，y取值变化时，条件PDF对应分布的<strong>方差似乎没有变化</strong>；<br/>
                        这个<strong>方差就是本章第8章介绍的条件方差var(X|Y=y)</strong>。
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 直观印象总结 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">直观印象：本章预告</h4>
                <div className="text-amber-900/80 text-sm space-y-3">
                  <p>
                    这一节先给大家一个<strong>直观印象</strong>。本章之后将会利用高斯二元分布对
                    <strong className="text-amber-700">条件概率</strong>、
                    <strong className="text-amber-700">条件期望</strong>、
                    <strong className="text-amber-700">条件方差</strong>等概念进行<strong>定量研究</strong>。
                  </p>
                  
                  <div className="bg-white rounded-lg p-4 space-y-3">
                    <div>
                      <strong className="text-amber-800">🎯 关键发现：</strong>
                      <div className="text-xs mt-2 space-y-2">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold">①</span>
                          <div>
                            <strong>条件PDF公式</strong>：f<sub>X|Y</sub>(x|y) = f<sub>X,Y</sub>(x,y) / f<sub>Y</sub>(y)<br/>
                            <span className="text-slate-600">（贝叶斯公式的核心）</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-pink-600 font-bold">②</span>
                          <div>
                            <strong>条件期望E(X|Y=y)</strong>：切点横坐标，<strong>随Y值线性变化</strong><br/>
                            <span className="text-slate-600">（切点沿直线移动，这为线性回归提供了几何直观）</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-green-600 font-bold">③</span>
                          <div>
                            <strong>条件方差var(X|Y=y)</strong>：<strong>不随Y值变化</strong><br/>
                            <span className="text-slate-600">（条件PDF曲线形状保持不变，这是高斯分布的独特性质）</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-amber-200 pt-3">
                      <strong className="text-amber-700">📖 后续章节：</strong>
                      <div className="text-xs text-slate-600 mt-1">
                        本章将对<strong>条件概率</strong>、<strong>条件期望</strong>、<strong>条件方差</strong>等概念进行定量研究，
                        并展示它们如何为<strong>线性回归</strong>、<strong>相关分析</strong>提供坚实的理论基础。
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 12.1 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">条件概率公式</div>
                <div className="text-xs text-slate-600">
                  • f<sub>X|Y</sub>(x|y) = f<sub>X,Y</sub>(x,y)/f<sub>Y</sub>(y)<br/>
                  • 贝叶斯定理<br/>
                  • 归一化因子<br/>
                  • 面积等于1
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">几何解释</div>
                <div className="text-xs text-slate-600">
                  • 联合PDF切片<br/>
                  • 切点移动轨迹<br/>
                  • 条件期望变化<br/>
                  • 条件方差不变
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">高斯特性</div>
                <div className="text-xs text-slate-600">
                  • 条件PDF仍为高斯<br/>
                  • 对称轴线性移动<br/>
                  • 形状保持不变<br/>
                  • 为回归奠基
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 12.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              12.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">给定X条件下，Y的条件概率</h2>
              <p className="text-slate-500">Conditional Probability: Given X, Find Y</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节以<strong className="text-indigo-600">二元高斯分布</strong>为例，
              给出在给定<strong>X = x</strong>条件下，<strong>Y</strong>的条件PDF解析式。
              我们将发现条件PDF仍然是<strong>高斯分布</strong>，
              且条件期望与X呈<strong>线性关系</strong>，
              条件方差为<strong>定值</strong>。
              这些性质为<strong>线性回归</strong>奠定了理论基础。
            </p>
          </div>

          {/* Interactive Component: 3D Surface */}
          <ConditionalPDF3DPlay />
          
          {/* Interactive Component: Contour with Slicer */}
          <div className="mt-6">
            <ContourSlicerPlay />
          </div>

          {/* 公式(5)：二元高斯联合PDF完整形式 */}
          <div className="mt-10 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📐 公式(5)：二元高斯分布联合PDF</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-blue-700 mb-4">
                如果<strong>(X, Y)</strong>服从二元高斯分布，联合PDF f<sub>X,Y</sub>(x,y)解析式如下：
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 overflow-x-auto">
                <div className="font-mono text-center text-sm text-blue-800">
                  <div className="mb-3">
                    f<sub>X,Y</sub>(x,y) = <span className="text-indigo-600">1 / (2πσ<sub>X</sub>σ<sub>Y</sub>√(1-ρ<sub>X,Y</sub>²))</span>
                  </div>
                  <div className="text-xs text-slate-600 mb-2">× exp</div>
                  <div className="border-2 border-blue-300 rounded-lg p-4 bg-white inline-block">
                    <div className="text-xs mb-2">-1 / [2(1-ρ<sub>X,Y</sub>²)] ×</div>
                    <div className="border-l-4 border-amber-400 pl-3">
                      <div>[<span className="text-red-600">(x-μ<sub>X</sub>)/σ<sub>X</sub></span>]²</div>
                      <div className="my-1">- 2ρ<sub>X,Y</sub> · <span className="text-red-600">(x-μ<sub>X</sub>)/σ<sub>X</sub></span> · <span className="text-green-600">(y-μ<sub>Y</sub>)/σ<sub>Y</sub></span></div>
                      <div>+ [<span className="text-green-600">(y-μ<sub>Y</sub>)/σ<sub>Y</sub></span>]²</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid md:grid-cols-2 gap-3 text-xs">
                <div className="bg-blue-50 rounded p-3">
                  <strong className="text-blue-700">归一化常数：</strong><br/>
                  <span className="text-slate-600">1/(2πσ<sub>X</sub>σ<sub>Y</sub>√(1-ρ²)) 确保总概率为1</span>
                </div>
                <div className="bg-indigo-50 rounded p-3">
                  <strong className="text-indigo-700">椭圆指数项：</strong><br/>
                  <span className="text-slate-600">Ellipse标注部分，决定等高线形状</span>
                </div>
              </div>
            </div>
          </div>

          {/* 公式(6)：条件PDF完整形式 */}
          <div className="mt-10 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">📐 公式(6)：条件PDF f<sub>Y|X</sub>(y|x)完整解析式</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-purple-700 mb-4">
                利用<strong>条件PDF、联合PDF、边缘PDF</strong>三者关系，我们可以求得在给定<strong>X=x</strong>条件下，
                条件PDF f<sub>Y|X</sub>(y|x)解析式为：
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-5 overflow-x-auto">
                <div className="font-mono text-center text-sm text-purple-800">
                  <div className="mb-3">
                    f<sub>Y|X</sub>(y|x) = <span className="text-pink-600">1 / (σ<sub>Y</sub>√(1-ρ<sub>X,Y</sub>²)√(2π))</span>
                  </div>
                  <div className="text-xs text-slate-600 mb-2">× exp</div>
                  <div className="border-2 border-purple-300 rounded-lg p-4 bg-white inline-block">
                    <div className="text-xs mb-2">-1/2 ×</div>
                    <div className="border-l-4 border-green-400 pl-3">
                      <div className="mb-1">[y - (μ<sub>Y</sub> + ρ<sub>X,Y</sub> · σ<sub>Y</sub>/σ<sub>X</sub> · (x-μ<sub>X</sub>))]²</div>
                      <div className="border-t border-slate-300 pt-1">
                        σ<sub>Y</sub>√(1-ρ<sub>X,Y</sub>²)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-r-lg p-4">
                <div className="flex items-start gap-2">
                  <span className="text-green-600 text-xl">✓</span>
                  <div className="text-sm text-green-700">
                    <strong>重要发现：</strong>可以发现当<strong>X=x</strong>取一定值时，(6)解析式对应<strong>高斯正态分布</strong>，
                    这印证了本书第10章的猜测。将f<sub>Y|X</sub>(y|x)曲面不同位置曲线投影在yz平面上，
                    容易发现这些曲线的<strong>形状完全相同</strong>（<span className="font-bold text-green-800">条件标准差不变</span>），
                    但是曲线的<strong>中心位置变化</strong>（<span className="font-bold text-green-800">条件期望值变化</span>）。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 条件PDF曲面 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              条件PDF曲面特征
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">曲面视图</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <div>
                      f<sub>Y|X</sub>(y|x)曲面网格线展示了条件PDF随X变化的规律。
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      <strong>观察：</strong><br/>
                      • 曲面由多条高斯曲线组成<br/>
                      • 每条曲线对应不同的X值<br/>
                      • 曲线的期望和方差对应条件期望E(Y|X=x)和条件方差var(Y|X=x)
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2">投影视图</div>
                  <div className="text-green-600 text-xs space-y-2">
                    <div>
                      将f<sub>Y|X</sub>(y|x)曲面不同位置曲线投影在yz平面上。
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      <strong>发现：</strong><br/>
                      • 曲线<strong>形状完全相同</strong>（条件标准差不变）<br/>
                      • 曲线<strong>中心位置变化</strong>（条件期望值变化）<br/>
                      • 这两个特性是高斯分布的独特性质
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 条件期望E(Y|X=x) */}
          <div className="mt-10 bg-gradient-to-r from-red-100 to-pink-100 rounded-2xl p-6 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📈</span>
              条件期望E(Y|X=x)：线性关系
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-red-700 mb-3">📐 公式(7)：条件期望解析式</div>
                <div className="text-sm text-red-600 space-y-3">
                  <p>
                    如果(X, Y)满足二元高斯分布，给定<strong>X=x</strong>条件下，Y的条件PDF f<sub>Y|X</sub>(y|x)如图9所示。
                    图10所示为f<sub>Y|X</sub>(y|x)平面等高线，条件<strong>期望E(Y|X=x)</strong>解析式为：
                  </p>
                  
                  <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-4">
                    <div className="font-mono text-center text-base text-red-800">
                      E(Y | X = x) = μ<sub>Y</sub> + ρ<sub>X,Y</sub> · <span className="text-pink-700">(σ<sub>Y</sub>/σ<sub>X</sub>)</span> · (x - μ<sub>X</sub>)
                    </div>
                  </div>

                  <div className="bg-blue-50 border-l-4 border-blue-400 rounded-r-lg p-3">
                    <div className="text-xs text-blue-700">
                      如图10所示，<strong>E(Y|X=x)</strong>随着<strong>X=x</strong>取值线性变化；
                      也就是说，<strong>E(Y|X=x)</strong>和<strong>x</strong>的关系是一条直线。
                      这条直线的一般式可以写成：
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">📐 公式(8)：直线的一般式</div>
                <div className="text-sm text-pink-600 space-y-3">
                  <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-4">
                    <div className="font-mono text-center text-base text-pink-800">
                      y = μ<sub>Y</sub> + ρ<sub>X,Y</sub> · <span className="text-rose-700">(σ<sub>Y</sub>/σ<sub>X</sub>)</span> · (x - μ<sub>X</sub>)
                    </div>
                  </div>

                  <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-3">
                    <div className="flex items-start gap-2">
                      <span className="text-amber-600 text-lg">💡</span>
                      <div className="text-xs text-amber-700">
                        可以发现直线的<strong>斜率为ρ<sub>X,Y</sub>·σ<sub>Y</sub>/σ<sub>X</sub></strong>，
                        且过点<strong>(μ<sub>X</sub>, μ<sub>Y</sub>)</strong>。
                        眼尖的读者一眼就会发现，这条曲线是<strong>x自变量、y因变量</strong>的
                        <strong className="text-amber-800">OLS线性回归直线解析式</strong>。
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded p-3 mt-2">
                    <div className="text-xs text-indigo-700">
                      <strong>📚 章节关联：</strong>本章最后一节将深入探讨这一话题。
                      此外本书第24章也会展开讲解线性回归问题。
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-pink-700 mb-2 text-sm">斜率</div>
                  <div className="text-pink-600 text-xs space-y-1">
                    <div className="font-mono bg-pink-50 rounded p-2">
                      slope = ρ · σ<sub>Y</sub> / σ<sub>X</sub>
                    </div>
                    <div className="mt-2">
                      • 由相关系数ρ决定<br/>
                      • 由标准差比值决定<br/>
                      • ρ&gt;0：正相关<br/>
                      • ρ&lt;0：负相关
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-purple-700 mb-2 text-sm">截距</div>
                  <div className="text-purple-600 text-xs space-y-1">
                    <div>通过点(μ<sub>X</sub>, μ<sub>Y</sub>)</div>
                    <div className="bg-purple-50 rounded p-2 mt-1">
                      当x = μ<sub>X</sub>时，<br/>
                      E(Y|X=μ<sub>X</sub>) = μ<sub>Y</sub>
                    </div>
                    <div className="mt-2">
                      直线必经过联合分布的均值点
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-blue-700 mb-2 text-sm">回归直线</div>
                  <div className="text-blue-600 text-xs space-y-1">
                    <div className="bg-blue-50 rounded p-2">
                      这就是x为自变量、y为因变量的<strong>OLS线性回归直线</strong>！
                    </div>
                    <div className="mt-2">
                      • 最小二乘法<br/>
                      • 第24章详解<br/>
                      • 统计学基础
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 条件方差var(Y|X=x) */}
          <div className="mt-10 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              条件方差var(Y|X=x)：定值
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">📐 公式(9)：条件方差解析式</div>
                <div className="text-sm text-purple-600 space-y-3">
                  <p>
                    给定<strong>X=x</strong>条件下，Y的条件<strong>方差var(Y|X=x)</strong>解析式为：
                  </p>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4">
                    <div className="font-mono text-center text-base text-purple-800">
                      var(Y | X = x) = <span className="text-indigo-700">(1 - ρ<sub>X,Y</sub>²)</span> · σ<sub>Y</sub>²
                    </div>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-400 rounded-r-lg p-3">
                    <div className="flex items-start gap-2">
                      <span className="text-green-600 text-lg">✓</span>
                      <div className="text-xs text-green-700">
                        <strong>关键发现：</strong>给定<strong>X=x</strong>条件下，Y的条件<strong>标准差σ<sub>Y|X=x</sub></strong>，
                        解析式为定值：
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">📐 公式(10)：条件标准差解析式</div>
                <div className="text-sm text-indigo-600 space-y-3">
                  <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4">
                    <div className="font-mono text-center text-base text-indigo-800">
                      σ<sub>Y|X=x</sub> = √(1 - ρ<sub>X,Y</sub>²) · σ<sub>Y</sub>
                    </div>
                  </div>

                  <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-3">
                    <div className="flex items-start gap-2">
                      <span className="text-amber-600 text-lg">💡</span>
                      <div className="text-xs text-amber-700">
                        这解释了为什么<strong>图10中的等高线为平行线</strong>。
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded p-3 mt-2">
                    <div className="text-xs text-blue-700">
                      <strong>📊 图11展示：</strong>图11展示为σ<sub>Y|X=x</sub>的几何含义。
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">不随X变化</div>
                  <div className="text-indigo-600 text-xs space-y-1">
                    <div className="bg-indigo-50 rounded p-2">
                      <strong>关键特性：</strong><br/>
                      条件方差是<strong>定值</strong>，不随X值变化！
                    </div>
                    <div className="mt-2">
                      这解释了为什么：<br/>
                      • 等高线是平行线<br/>
                      • 条件PDF曲线形状相同<br/>
                      • 只有中心位置移动
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-green-700 mb-2 text-sm">平行四边形</div>
                  <div className="text-green-600 text-xs space-y-1">
                    <div>
                      条件期望±条件标准差形成平行四边形：
                    </div>
                    <div className="bg-green-50 rounded p-2 mt-1 font-mono text-xs">
                      E(Y|X=x) ± σ<sub>Y|X</sub>
                    </div>
                    <div className="mt-2">
                      • 两条平行线<br/>
                      • 与条件期望线平行<br/>
                      • 第15章再现
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 鸢尾花数据交互式可视化 */}
          <div className="mt-10">
            <IrisConditionalPlay />
          </div>

          {/* 以鸢尾花为例 */}
          <div className="mt-10 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-300">
            <h3 className="text-lg font-bold text-emerald-800 mb-4 text-center">🌸 以鸢尾花为例：条件期望E(X₂|X₁=x₁)、条件方差var(X₂|X₁=x₁)</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-emerald-700 mb-3">数据背景</div>
                <div className="text-sm text-emerald-600 space-y-2">
                  <p>
                    以鸢尾花萼长度(X₁)、花萼宽度(X₂)数据为例，假设<strong>(X₁, X₂)</strong>服从二元高斯分布。
                    条件PDF f<sub>X₂|X₁</sub>(x₂ | x₁)三维等高线和平面等高线如<strong>图12</strong>所示。
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-3 text-xs mt-3">
                    <div className="bg-emerald-50 rounded p-3">
                      <strong className="text-emerald-800">变量定义：</strong><br/>
                      • X₁：花萼长度 (Sepal length)<br/>
                      • X₂：花萼宽度 (Sepal width)
                    </div>
                    <div className="bg-teal-50 rounded p-3">
                      <strong className="text-teal-800">分布假设：</strong><br/>
                      • (X₁, X₂) ~ 二元高斯分布<br/>
                      • 参数已从数据中估计
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">📐 公式(11)：X₁=x₁条件下的条件期望</div>
                <div className="text-sm text-blue-600 space-y-3">
                  <p>在给定<strong>X₁=x₁</strong>条件下，X₂的条件<strong>期望E(X₂|X₁=x₁)</strong>解析式为：</p>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 overflow-x-auto">
                    <div className="font-mono text-sm text-blue-800">
                      <div className="mb-2">
                        E(X₂ | X₁ = x₁) = μ₂ + ρ<sub>1,2</sub> · (σ₂/σ₁) · (x₁ - μ₁)
                      </div>
                      <div className="text-xs text-slate-600 mb-2">代入具体数值：</div>
                      <div className="bg-white rounded p-3 border-l-4 border-blue-400">
                        = 3.057 - 0.117 × <span className="text-red-600">(0.434/0.825)</span> × (x₁ - 5.843)
                      </div>
                      <div className="bg-white rounded p-3 mt-2 border-l-4 border-cyan-400">
                        = <span className="text-blue-700 font-bold">-0.615x₁ + 3.417</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">📐 公式(12)：条件方差</div>
                <div className="text-sm text-purple-600 space-y-3">
                  <p>条件<strong>方差var(X₂|X₁=x₁)</strong>为：</p>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                    <div className="font-mono text-sm text-purple-800">
                      <div className="mb-2">
                        var(X₂ | X₁ = x₁) = (1 - ρ<sub>1,2</sub>²) · σ₂²
                      </div>
                      <div className="bg-white rounded p-3 mt-2 border-l-4 border-purple-400">
                        = (1 - ρ<sub>1,2</sub>²) · σ₂² ≈ <span className="text-purple-700 font-bold">0.186</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">📐 公式(13)：条件标准差</div>
                <div className="text-sm text-indigo-600 space-y-3">
                  <p>条件<strong>标准差σ<sub>X₂|X₁=x₁</sub></strong>为：</p>
                  
                  <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4">
                    <div className="font-mono text-sm text-indigo-800">
                      <div className="mb-2">
                        σ<sub>X₂|X₁=x₁</sub> = √(1 - ρ<sub>1,2</sub>²) · σ₂
                      </div>
                      <div className="bg-white rounded p-3 mt-2 border-l-4 border-indigo-400">
                        = √(1 - ρ<sub>1,2</sub>²) · σ₂ ≈ <span className="text-indigo-700 font-bold">0.431</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-400 rounded-r-lg p-3 mt-3">
                    <div className="flex items-start gap-2">
                      <span className="text-green-600 text-lg">✓</span>
                      <div className="text-xs text-green-700">
                        <strong>关键发现：</strong>如<strong>图12</strong>所示，不管<strong>x₁怎么变</strong>，
                        这个条件<strong>标准差σ<sub>X₂|X₁=x₁</sub></strong>为<strong>定值</strong>。
                        请大家对比第8章的类似图。
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-4 mt-4">
                <div className="flex items-start gap-2">
                  <span className="text-amber-600 text-xl">💡</span>
                  <div className="text-sm text-amber-700">
                    <strong>视觉验证：</strong>
                    <div className="mt-2 space-y-1 text-xs">
                      • <strong>图12(a)</strong>：3D条件PDF曲面，显示曲线形状相同<br/>
                      • <strong>图12(b)</strong>：平面等高线热力图，显示平行四边形区域<br/>
                      • 条件期望线（中间黑线）：E(X₂|X₁=x₁) = -0.615x₁ + 3.417<br/>
                      • 上下边界（平行线）：E(X₂|X₁=x₁) ± 2σ<sub>X₂|X₁=x₁</sub>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 以鸢尾花为例，考虑标签 */}
          <div className="mt-10 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4 text-center">🌸 以鸢尾花为例，考虑标签</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-pink-700 mb-3">分类条件分析</div>
                <div className="text-sm text-pink-600 space-y-3">
                  <p>
                    换个条件来看，如<strong>图13</strong>所示，给定鸢尾花分类条件，
                    假设花萼长度服从高斯分布。请大家自行计算给定鸢尾花分类为条件，
                    花萼长度的条件<strong>期望E(X₁ | Y = C<sub>i</sub>)</strong>、
                    条件<strong>方差var(X₁ | Y = C<sub>i</sub>)</strong>。
                  </p>

                  <svg viewBox="0 0 600 200" className="w-full mt-4 bg-white rounded-lg p-4 border border-slate-200">
                    <defs>
                      <linearGradient id="c1Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.3" />
                      </linearGradient>
                      <linearGradient id="c2Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
                      </linearGradient>
                      <linearGradient id="c3Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#64748b" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#64748b" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>

                    {/* Axes */}
                    <line x1="40" y1="160" x2="580" y2="160" stroke="#64748b" strokeWidth="2" />
                    <line x1="40" y1="160" x2="40" y2="20" stroke="#64748b" strokeWidth="2" />
                    <text x="590" y="165" fontSize="14" fill="#64748b" fontWeight="bold">x₁</text>
                    <text x="25" y="15" fontSize="14" fill="#64748b" fontWeight="bold">PDF</text>

                    {/* X-axis labels */}
                    <text x="120" y="180" fontSize="11" fill="#64748b" textAnchor="middle">4.5</text>
                    <text x="200" y="180" fontSize="11" fill="#64748b" textAnchor="middle">5.0</text>
                    <text x="300" y="180" fontSize="11" fill="#64748b" textAnchor="middle">5.5</text>
                    <text x="380" y="180" fontSize="11" fill="#64748b" textAnchor="middle">6.0</text>
                    <text x="460" y="180" fontSize="11" fill="#64748b" textAnchor="middle">6.5</text>
                    <text x="540" y="180" fontSize="11" fill="#64748b" textAnchor="middle">7.0</text>

                    {/* C1: Setosa - 窄而高，中心在5.0 */}
                    <path
                      d="M 120 160 Q 140 50, 180 30 T 220 160 Z"
                      fill="url(#c1Grad)"
                      stroke="#ef4444"
                      strokeWidth="2.5"
                    />
                    <line x1="180" y1="160" x2="180" y2="25" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3,2" />
                    <text x="180" y="20" fontSize="11" fill="#b91c1c" fontWeight="bold" textAnchor="middle">
                      C₁: Setosa
                    </text>
                    <text x="150" y="120" fontSize="9" fill="#b91c1c" fontWeight="bold">σ小</text>
                    <text x="150" y="132" fontSize="9" fill="#b91c1c" fontWeight="bold">高而窄</text>

                    {/* C2: Versicolor - 中等高度和宽度，中心在5.9 */}
                    <path
                      d="M 240 160 Q 280 70, 345 55 T 450 160 Z"
                      fill="url(#c2Grad)"
                      stroke="#3b82f6"
                      strokeWidth="2.5"
                    />
                    <line x1="345" y1="160" x2="345" y2="50" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3,2" />
                    <text x="345" y="45" fontSize="11" fill="#1e40af" fontWeight="bold" textAnchor="middle">
                      C₂: Versicolor
                    </text>
                    <text x="315" y="100" fontSize="9" fill="#1e40af" fontWeight="bold">σ中</text>
                    <text x="310" y="112" fontSize="9" fill="#1e40af" fontWeight="bold">中等高度</text>

                    {/* C3: Virginica - 宽而矮，中心在6.6 */}
                    <path
                      d="M 340 160 Q 390 100, 475 85 T 580 160 Z"
                      fill="url(#c3Grad)"
                      stroke="#64748b"
                      strokeWidth="2.5"
                    />
                    <line x1="475" y1="160" x2="475" y2="80" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,2" />
                    <text x="475" y="75" fontSize="11" fill="#475569" fontWeight="bold" textAnchor="middle">
                      C₃: Virginica
                    </text>
                    <text x="510" y="120" fontSize="9" fill="#475569" fontWeight="bold">σ大</text>
                    <text x="505" y="132" fontSize="9" fill="#475569" fontWeight="bold">矮而宽</text>

                    {/* Area = 1 annotations */}
                    <text x="180" y="150" fontSize="9" fill="#b91c1c" textAnchor="middle">Area=1</text>
                    <text x="345" y="150" fontSize="9" fill="#1e40af" textAnchor="middle">Area=1</text>
                    <text x="475" y="150" fontSize="9" fill="#475569" textAnchor="middle">Area=1</text>
                  </svg>

                  <div className="bg-indigo-50 rounded-lg p-4 mt-4">
                    <div className="font-bold text-indigo-700 mb-2 text-sm">图13观察要点</div>
                    <div className="text-xs text-indigo-600 space-y-1">
                      • 给定鸢尾花标签Y，花萼长度x₁的PDF，<strong>连续随机量</strong><br/>
                      • 三条曲线的<strong>中心位置不同</strong>（条件期望不同）<br/>
                      • 三条曲线的<strong>宽度不同</strong>（条件方差/标准差不同）<br/>
                      • 每条曲线面积都为1（归一化条件）
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 几何解释 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎨</span>
              几何解释：等高线与回归线
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2">等高线特征</div>
                <div className="text-blue-600 text-xs space-y-2">
                  <p>
                    f<sub>Y|X</sub>(y|x)的平面等高线表现出独特的性质：
                  </p>
                  <div className="grid md:grid-cols-2 gap-2 mt-2">
                    <div className="bg-white rounded p-2">
                      <strong>1. 等高线是平行线</strong><br/>
                      因为条件方差不随X变化
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>2. 平行于回归线</strong><br/>
                      斜率都是ρσ<sub>Y</sub>/σ<sub>X</sub>
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>3. 间距固定</strong><br/>
                      由条件标准差σ<sub>Y|X</sub>决定
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>4. 对称分布</strong><br/>
                      围绕条件期望线对称
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 rounded-lg p-4">
                <div className="font-bold text-red-700 mb-2">回归线的意义</div>
                <div className="text-red-600 text-xs space-y-2">
                  <p>
                    条件期望E(Y|X=x)形成的红色直线就是<strong>回归线</strong>：
                  </p>
                  <div className="bg-white rounded p-3 mt-2">
                    • <strong>预测工具</strong>：给定X=x，最佳预测Y的值是E(Y|X=x)<br/>
                    • <strong>最小化误差</strong>：回归线使预测误差的平方和最小<br/>
                    • <strong>OLS方法</strong>：普通最小二乘法（Ordinary Least Squares）<br/>
                    • <strong>统计基础</strong>：线性回归、相关分析的理论依据
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 12.2 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">条件PDF</div>
                <div className="text-xs text-slate-600">
                  • 仍是高斯分布<br/>
                  • 曲面网格线<br/>
                  • 投影形状相同<br/>
                  • 中心位置移动
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">条件期望</div>
                <div className="text-xs text-slate-600">
                  • E(Y|X=x)线性变化<br/>
                  • 斜率=ρσ<sub>Y</sub>/σ<sub>X</sub><br/>
                  • 过(μ<sub>X</sub>,μ<sub>Y</sub>)<br/>
                  • OLS回归直线
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">条件方差</div>
                <div className="text-xs text-slate-600">
                  • var(Y|X=x)=σ<sub>Y</sub>²(1-ρ²)<br/>
                  • 不随X变化<br/>
                  • 等高线平行<br/>
                  • 平行四边形
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 12.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
              12.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">给定Y条件下，X的条件概率</h2>
              <p className="text-slate-500">Conditional Probability: Given Y, Find X</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节讨论<strong className="text-pink-600">反向条件概率</strong>：
              在给定<strong>Y = y</strong>条件下，求<strong>X</strong>的条件PDF。
              这与12.2节的方向<strong>相反</strong>，
              我们将看到<strong>两条回归线</strong>的对称性，
              以及<strong>回归不可逆</strong>的重要性质。
            </p>
          </div>

          {/* Interactive Component: Reverse Conditional PDF 3D */}
          <ReverseConditionalPDF3DPlay />
          
          {/* Interactive Component: Two Regression Lines */}
          <div className="mt-6">
            <TwoRegressionLinesPlay />
          </div>

          {/* 公式(14)：反向条件PDF完整形式 */}
          <div className="mt-10 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4 text-center">📐 公式(14)：反向条件PDF f<sub>X|Y</sub>(x|y)完整解析式</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-pink-700 mb-4">
                如果<strong>(X, Y)</strong>服从二元高斯分布，给定<strong>Y=y</strong>条件下，
                X的条件PDF f<sub>X|Y</sub>(x|y)解析式为：
              </div>

              <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-5 overflow-x-auto">
                <div className="font-mono text-center text-sm text-pink-800">
                  <div className="mb-3">
                    f<sub>X|Y</sub>(x|y) = <span className="text-rose-600">1 / (σ<sub>X</sub>√(1-ρ<sub>X,Y</sub>²)√(2π))</span>
                  </div>
                  <div className="text-xs text-slate-600 mb-2">× exp</div>
                  <div className="border-2 border-pink-300 rounded-lg p-4 bg-white inline-block">
                    <div className="text-xs mb-2">-1/2 ×</div>
                    <div className="border-l-4 border-rose-400 pl-3">
                      <div className="mb-1">[x - (μ<sub>X</sub> + ρ<sub>X,Y</sub> · σ<sub>X</sub>/σ<sub>Y</sub> · (y-μ<sub>Y</sub>))]²</div>
                      <div className="border-t border-slate-300 pt-1">
                        σ<sub>X</sub>√(1-ρ<sub>X,Y</sub>²)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-r-lg p-4">
                <div className="flex items-start gap-2">
                  <span className="text-green-600 text-xl">✓</span>
                  <div className="text-sm text-green-700">
                    <strong>对称结构：</strong>公式(14)与公式(6)完全对称，只是X和Y互换。
                    这体现了二元高斯分布的<strong>对称性质</strong>。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 条件期望E(X|Y=y) */}
          <div className="mt-10 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📉</span>
              条件期望E(X|Y=y)：反向回归线
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">📐 公式(15)：条件期望E(X|Y=y)</div>
                <div className="text-sm text-blue-600 space-y-3">
                  <p>
                    如果(X, Y)满足二元高斯分布，给定<strong>Y=y</strong>条件下，X的条件期望为：
                  </p>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-mono text-center text-base text-blue-800">
                      E(X | Y = y) = μ<sub>X</sub> + ρ<sub>X,Y</sub> · <span className="text-cyan-700">(σ<sub>X</sub>/σ<sub>Y</sub>)</span> · (y - μ<sub>Y</sub>)
                    </div>
                  </div>

                  <div className="bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg p-3">
                    <div className="text-xs text-indigo-700">
                      这是一条关于<strong>y</strong>的直线，可以改写为：<br/>
                      <strong>x = μ<sub>X</sub> + ρ<sub>X,Y</sub> · (σ<sub>X</sub>/σ<sub>Y</sub>) · (y - μ<sub>Y</sub>)</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">与E(Y|X=x)的对比</div>
                  <div className="text-indigo-600 text-xs space-y-2">
                    <div className="bg-indigo-50 rounded p-2">
                      <strong>E(Y|X=x)：</strong><br/>
                      斜率 = ρσ<sub>Y</sub>/σ<sub>X</sub>
                    </div>
                    <div className="bg-blue-50 rounded p-2 mt-2">
                      <strong>E(X|Y=y)：</strong><br/>
                      斜率 = ρσ<sub>X</sub>/σ<sub>Y</sub>
                    </div>
                    <div className="mt-2 text-green-700">
                      斜率之积 = ρ²
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-purple-700 mb-2 text-sm">对称性</div>
                  <div className="text-purple-600 text-xs space-y-1">
                    <div className="bg-purple-50 rounded p-2">
                      两条回归线都通过点(μ<sub>X</sub>, μ<sub>Y</sub>)
                    </div>
                    <div className="mt-2">
                      • 关于椭圆主轴对称<br/>
                      • <strong>不</strong>关于y=x对称<br/>
                      • 除非ρ=±1，两线不重合<br/>
                      • 体现回归的不可逆性
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 条件方差var(X|Y=y) */}
          <div className="mt-10 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              条件方差var(X|Y=y)：同样是定值
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">📐 公式(16)：条件方差</div>
                <div className="text-sm text-indigo-600 space-y-3">
                  <p>给定<strong>Y=y</strong>条件下，X的条件<strong>方差var(X|Y=y)</strong>为：</p>
                  
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4">
                    <div className="font-mono text-center text-base text-indigo-800">
                      var(X | Y = y) = <span className="text-purple-700">(1 - ρ<sub>X,Y</sub>²)</span> · σ<sub>X</sub>²
                    </div>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-400 rounded-r-lg p-3">
                    <div className="flex items-start gap-2">
                      <span className="text-green-600 text-lg">✓</span>
                      <div className="text-xs text-green-700">
                        <strong>关键性质：</strong>与公式(9)对称，条件方差为<strong>定值</strong>，
                        不随Y的取值变化。
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">📐 公式(17)：条件标准差</div>
                <div className="text-sm text-purple-600 space-y-3">
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                    <div className="font-mono text-center text-base text-purple-800">
                      σ<sub>X|Y=y</sub> = √(1 - ρ<sub>X,Y</sub>²) · σ<sub>X</sub>
                    </div>
                  </div>

                  <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-3">
                    <div className="flex items-start gap-2">
                      <span className="text-amber-600 text-lg">💡</span>
                      <div className="text-xs text-amber-700">
                        这解释了为什么<strong>图16中蓝色虚线平行</strong>，对应E(X|Y=y)的标准差带。
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-blue-700 mb-2 text-sm">两个条件方差</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <div className="bg-blue-50 rounded p-2 font-mono text-xs">
                      var(Y|X=x) = σ<sub>Y</sub>²(1-ρ²)
                    </div>
                    <div className="bg-indigo-50 rounded p-2 font-mono text-xs">
                      var(X|Y=y) = σ<sub>X</sub>²(1-ρ²)
                    </div>
                    <div className="mt-2">
                      • 都是定值<br/>
                      • 都含因子(1-ρ²)<br/>
                      • 分别对应两个方向
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-purple-700 mb-2 text-sm">平行四边形</div>
                  <div className="text-purple-600 text-xs space-y-1">
                    <div>
                      两个方向都形成平行四边形结构：
                    </div>
                    <div className="bg-purple-50 rounded p-2 mt-1">
                      <strong>水平方向：</strong><br/>
                      E(Y|X=x) ± σ<sub>Y|X</sub>
                    </div>
                    <div className="bg-indigo-50 rounded p-2 mt-1">
                      <strong>垂直方向：</strong><br/>
                      E(X|Y=y) ± σ<sub>X|Y</sub>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 两条回归线 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔀</span>
              两条回归线的对称与区别
            </h3>

            <div className="text-sm text-slate-600 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-700 mb-2">E(Y|X=x) - 正向回归</div>
                  <div className="text-red-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      y = μ<sub>Y</sub> + (ρσ<sub>Y</sub>/σ<sub>X</sub>)(x-μ<sub>X</sub>)
                    </div>
                    <div className="mt-2">
                      • <strong>自变量</strong>：X<br/>
                      • <strong>因变量</strong>：Y<br/>
                      • <strong>预测</strong>：用X预测Y<br/>
                      • <strong>残差</strong>：Y方向的误差<br/>
                      • <strong>应用</strong>：身高预测体重
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2">E(X|Y=y) - 反向回归</div>
                  <div className="text-blue-600 text-xs space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      x = μ<sub>X</sub> + (ρσ<sub>X</sub>/σ<sub>Y</sub>)(y-μ<sub>Y</sub>)
                    </div>
                    <div className="mt-2">
                      • <strong>自变量</strong>：Y<br/>
                      • <strong>因变量</strong>：X<br/>
                      • <strong>预测</strong>：用Y预测X<br/>
                      • <strong>残差</strong>：X方向的误差<br/>
                      • <strong>应用</strong>：体重预测身高
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mt-4">
                <div className="font-bold text-purple-700 mb-2">回归的不可逆性</div>
                <div className="text-purple-600 text-xs space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>重要结论：</strong>除非ρ=±1（完全线性相关），<br/>
                    两条回归线<strong>不重合</strong>，即<strong>回归是不可逆的</strong>！
                  </div>
                  <div className="grid md:grid-cols-3 gap-2 mt-2">
                    <div className="bg-white rounded p-2">
                      <strong>|ρ|接近1：</strong><br/>
                      两线接近重合
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>ρ=0：</strong><br/>
                      两线垂直相交
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>一般情况：</strong><br/>
                      两线在(μ<sub>X</sub>,μ<sub>Y</sub>)相交
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 鸢尾花反向案例 */}
          <div className="mt-10">
            <IrisReverseConditionalPlay />
          </div>

          {/* 以鸢尾花为例：具体数值计算 */}
          <div className="mt-10 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4 text-center">🌸 以鸢尾花为例：E(X₁|X₂=x₂)、var(X₁|X₂=x₂)</h3>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-teal-700 mb-3">数据背景（反向）</div>
                <div className="text-sm text-teal-600 space-y-2">
                  <p>
                    以鸢尾花萼长度(X₁)、花萼宽度(X₂)数据为例，假设<strong>(X₁, X₂)</strong>服从二元高斯分布。
                    现在给定<strong>X₂=x₂</strong>条件，求X₁的条件分布。
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">📐 公式(18)：X₂=x₂条件下的条件期望</div>
                <div className="text-sm text-blue-600 space-y-3">
                  <p>在给定<strong>X₂=x₂</strong>条件下，X₁的条件<strong>期望E(X₁|X₂=x₂)</strong>为：</p>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 overflow-x-auto">
                    <div className="font-mono text-sm text-blue-800">
                      <div className="mb-2">
                        E(X₁ | X₂ = x₂) = μ₁ + ρ<sub>1,2</sub> · (σ₁/σ₂) · (x₂ - μ₂)
                      </div>
                      <div className="text-xs text-slate-600 mb-2">代入具体数值：</div>
                      <div className="bg-white rounded p-3 border-l-4 border-blue-400">
                        = 5.843 - 0.117 × <span className="text-red-600">(0.825/0.434)</span> × (x₂ - 3.057)
                      </div>
                      <div className="bg-white rounded p-3 mt-2 border-l-4 border-cyan-400">
                        = <span className="text-blue-700 font-bold">-0.222x₂ + 6.523</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-purple-700 mb-3">📐 公式(19)：条件方差</div>
                <div className="text-sm text-purple-600 space-y-3">
                  <p>条件<strong>方差var(X₁|X₂=x₂)</strong>为：</p>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                    <div className="font-mono text-sm text-purple-800">
                      <div className="mb-2">
                        var(X₁ | X₂ = x₂) = (1 - ρ<sub>1,2</sub>²) · σ₁²
                      </div>
                      <div className="bg-white rounded p-3 mt-2 border-l-4 border-purple-400">
                        = (1 - ρ<sub>1,2</sub>²) · σ₁² ≈ <span className="text-purple-700 font-bold">0.671</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-indigo-700 mb-3">📐 公式(20)：条件标准差</div>
                <div className="text-sm text-indigo-600 space-y-3">
                  <p>条件<strong>标准差σ<sub>X₁|X₂=x₂</sub></strong>为：</p>
                  
                  <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4">
                    <div className="font-mono text-sm text-indigo-800">
                      <div className="mb-2">
                        σ<sub>X₁|X₂=x₂</sub> = √(1 - ρ<sub>1,2</sub>²) · σ₁
                      </div>
                      <div className="bg-white rounded p-3 mt-2 border-l-4 border-indigo-400">
                        = √(1 - ρ<sub>1,2</sub>²) · σ₁ ≈ <span className="text-indigo-700 font-bold">0.819</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-400 rounded-r-lg p-3 mt-3">
                    <div className="flex items-start gap-2">
                      <span className="text-green-600 text-lg">✓</span>
                      <div className="text-xs text-green-700">
                        <strong>关键发现：</strong>如<strong>图18</strong>所示，不管<strong>x₂怎么变</strong>，
                        这个条件<strong>标准差σ<sub>X₁|X₂=x₂</sub></strong>为<strong>定值</strong>。
                        这与公式(13)的σ<sub>X₂|X₁=x₁</sub>完全对称。
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-4 mt-4">
                <div className="flex items-start gap-2">
                  <span className="text-amber-600 text-xl">💡</span>
                  <div className="text-sm text-amber-700">
                    <strong>对比12.2节：</strong>
                    <div className="mt-2 space-y-1 text-xs">
                      • <strong>12.2节</strong>：E(X₂|X₁=x₁) = -0.615x₁ + 3.417，σ<sub>X₂|X₁</sub> ≈ 0.431<br/>
                      • <strong>12.3节</strong>：E(X₁|X₂=x₂) = -0.222x₂ + 6.523，σ<sub>X₁|X₂</sub> ≈ 0.819<br/>
                      • 斜率之积：(-0.615) × (-0.222) ≈ 0.137 ≈ ρ² = (-0.117)² ≈ 0.014<br/>
                      • 两条回归线在(μ₁, μ₂) = (5.843, 3.057)处相交
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 斜率关系 */}
          <div className="mt-10 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔢</span>
              斜率之积的奥秘
            </h3>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-green-700 mb-3">斜率乘积公式</div>
                <div className="text-sm text-green-600 space-y-2">
                  <p>两条回归线的斜率之积等于ρ²：</p>
                  <div className="font-mono bg-green-50 rounded p-3 text-center text-xs">
                    (ρσ<sub>Y</sub>/σ<sub>X</sub>) · (ρσ<sub>X</sub>/σ<sub>Y</sub>) = ρ²
                  </div>
                  <div className="text-xs mt-2">
                    这个关系式揭示了两条回归线之间的内在联系。
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-emerald-700 mb-2 text-sm">当ρ²=1</div>
                  <div className="text-emerald-600 text-xs space-y-1">
                    <div className="bg-emerald-50 rounded p-2">
                      完全线性相关
                    </div>
                    <div className="mt-2">
                      • 两条线重合<br/>
                      • 没有残差<br/>
                      • 完美预测<br/>
                      • 回归可逆
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-green-700 mb-2 text-sm">当ρ²=0</div>
                  <div className="text-green-600 text-xs space-y-1">
                    <div className="bg-green-50 rounded p-2">
                      完全不相关
                    </div>
                    <div className="mt-2">
                      • 两线垂直<br/>
                      • 最大残差<br/>
                      • 无法预测<br/>
                      • E(Y|X)=μ<sub>Y</sub>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="font-bold text-teal-700 mb-2 text-sm">0&lt;ρ²&lt;1</div>
                  <div className="text-teal-600 text-xs space-y-1">
                    <div className="bg-teal-50 rounded p-2">
                      部分相关
                    </div>
                    <div className="mt-2">
                      • 两线不重合<br/>
                      • 有残差<br/>
                      • 部分预测<br/>
                      • 回归不可逆
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键要点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 12.3 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-pink-700 mb-2">反向条件PDF</div>
                <div className="text-xs text-slate-600">
                  • f<sub>X|Y</sub>(x|y)仍是高斯<br/>
                  • 曲面结构对称<br/>
                  • 投影形状相同<br/>
                  • 中心位置变化
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">两条回归线</div>
                <div className="text-xs text-slate-600">
                  • E(Y|X)和E(X|Y)<br/>
                  • 斜率之积=ρ²<br/>
                  • 交于(μ<sub>X</sub>,μ<sub>Y</sub>)<br/>
                  • 回归不可逆
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">对称性</div>
                <div className="text-xs text-slate-600">
                  • 两个条件方差<br/>
                  • 都是定值<br/>
                  • 都含(1-ρ²)<br/>
                  • 双向平行四边形
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 12.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              12.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">多元正态条件分布：引入矩阵运算</h2>
              <p className="text-slate-500">Multivariate Conditional Distribution: Matrix Operations</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节利用<strong className="text-purple-600">矩阵运算</strong>讨论多元正态条件分布。
              从二元高斯推广到<strong>多元情况</strong>，
              我们将看到条件期望和条件方差的<strong>矩阵表达式</strong>，
              以及它们与<strong>多元线性回归</strong>的联系。
              这为理解机器学习中的回归问题提供了理论基础。
            </p>
          </div>

          {/* 矩阵分块交互器 */}
          <MatrixBlockPlay />

          {/* 公式(21)：多元高斯分布 */}
          <div className="mt-10 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">📐 公式(21)：多元高斯分布</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-purple-700 mb-4">
                如果随机变量向量<strong>χ</strong>和<strong>γ</strong>服从多维高斯分布：
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-5 overflow-x-auto">
                <div className="flex items-center justify-center gap-3 font-mono text-base">
                  <div className="text-purple-800">
                    <div className="text-center mb-1">
                      <span className="text-xl">[</span>
                      <span className="font-bold">χ</span>
                      <span className="text-xl">]</span>
                    </div>
                    <div className="text-center">
                      <span className="text-xl">[</span>
                      <span className="font-bold">γ</span>
                      <span className="text-xl">]</span>
                    </div>
                  </div>
                  
                  <div className="text-slate-600 text-xl">~</div>
                  
                  <div className="text-purple-800">N</div>
                  
                  <div className="text-slate-600 text-2xl">(</div>
                  
                  <div className="text-blue-700">
                    <div className="text-center mb-1">
                      <span className="text-xl">[</span>
                      <span className="font-bold">μ<sub>χ</sub></span>
                      <span className="text-xl">]</span>
                    </div>
                    <div className="text-center">
                      <span className="text-xl">[</span>
                      <span className="font-bold">μ<sub>γ</sub></span>
                      <span className="text-xl">]</span>
                    </div>
                  </div>
                  
                  <div className="text-slate-600">,</div>
                  
                  <div className="text-amber-700">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">[</span>
                      <span className="font-bold">Σ<sub>χχ</sub></span>
                      <span className="font-bold">Σ<sub>χγ</sub></span>
                      <span className="text-xl">]</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">[</span>
                      <span className="font-bold">Σ<sub>γχ</sub></span>
                      <span className="font-bold">Σ<sub>γγ</sub></span>
                      <span className="text-xl">]</span>
                    </div>
                  </div>
                  
                  <div className="text-slate-600 text-2xl">)</div>
                </div>
              </div>

              <div className="mt-4 bg-green-50 border-l-4 border-green-400 rounded-r-lg p-3">
                <div className="text-xs text-green-700">
                  <strong>符号说明：</strong><br/>
                  • 左侧：随机变量向量的分块<br/>
                  • 中间：均值向量的分块<br/>
                  • 右侧：协方差矩阵的分块
                </div>
              </div>
            </div>
          </div>

          {/* 公式(22)：向量的具体形式 */}
          <div className="mt-10 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📐 公式(22)：向量的具体形式</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-blue-700 mb-3">自变量向量 χ</div>
                <div className="flex items-center justify-center">
                  <div className="font-mono text-blue-800">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">χ</span>
                      <span>=</span>
                      <div className="flex flex-col items-center border-l-2 border-r-2 border-blue-400 px-2">
                        <div>X₁</div>
                        <div>X₂</div>
                        <div>⋮</div>
                        <div>X<sub>D</sub></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-600 mt-3 text-center">
                  D维列向量
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="font-bold text-cyan-700 mb-3">因变量向量 γ</div>
                <div className="flex items-center justify-center">
                  <div className="font-mono text-cyan-800">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">γ</span>
                      <span>=</span>
                      <div className="flex flex-col items-center border-l-2 border-r-2 border-cyan-400 px-2">
                        <div>Y₁</div>
                        <div>Y₂</div>
                        <div>⋮</div>
                        <div>Y<sub>M</sub></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-600 mt-3 text-center">
                  M维列向量
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-xl p-5 shadow-sm">
              <div className="font-bold text-purple-700 mb-3">图20：协方差矩阵的分块结构</div>
              <div className="grid md:grid-cols-2 gap-4">
                {/* 均值向量 */}
                <div className="flex flex-col items-center p-4 bg-gradient-to-b from-blue-50 to-green-50 rounded-lg border-2 border-slate-300">
                  <div className="text-xs font-bold text-slate-700 mb-2">均值向量</div>
                  <div className="flex gap-2">
                    <div className="flex flex-col gap-1">
                      <div className="w-16 h-8 bg-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">μ<sub>χ</sub></div>
                      <div className="w-16 h-8 bg-green-400 rounded flex items-center justify-center text-white text-xs font-bold">μ<sub>γ</sub></div>
                    </div>
                  </div>
                </div>

                {/* 协方差矩阵 */}
                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border-2 border-slate-300">
                  <div className="text-xs font-bold text-slate-700 mb-2">协方差矩阵（分块）</div>
                  <div className="flex gap-1">
                    <div className="flex flex-col gap-1">
                      <div className="flex gap-1">
                        <div className="w-16 h-16 bg-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">Σ<sub>χχ</sub></div>
                        <div className="w-16 h-16 bg-yellow-400 rounded flex items-center justify-center text-white text-xs font-bold">Σ<sub>χγ</sub></div>
                      </div>
                      <div className="flex gap-1">
                        <div className="w-16 h-16 bg-yellow-400 rounded flex items-center justify-center text-white text-xs font-bold">Σ<sub>γχ</sub></div>
                        <div className="w-16 h-16 bg-green-400 rounded flex items-center justify-center text-white text-xs font-bold">Σ<sub>γγ</sub></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid md:grid-cols-4 gap-2 text-xs">
                <div className="bg-blue-50 rounded p-2 border-l-4 border-blue-400">
                  <strong>Σ<sub>χχ</sub></strong>: D×D<br/>
                  自变量协方差
                </div>
                <div className="bg-yellow-50 rounded p-2 border-l-4 border-yellow-400">
                  <strong>Σ<sub>χγ</sub></strong>: D×M<br/>
                  互协方差
                </div>
                <div className="bg-yellow-50 rounded p-2 border-l-4 border-yellow-400">
                  <strong>Σ<sub>γχ</sub></strong>: M×D<br/>
                  转置关系
                </div>
                <div className="bg-green-50 rounded p-2 border-l-4 border-green-400">
                  <strong>Σ<sub>γγ</sub></strong>: M×M<br/>
                  因变量协方差
                </div>
              </div>
            </div>
          </div>

          {/* 公式(23)：互协方差矩阵的转置 */}
          <div className="mt-10 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">📐 公式(23)：互协方差矩阵转置</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="text-sm text-amber-700 mb-4">
                注意，<strong>Σ<sub>γχ</sub></strong>的转置为<strong>Σ<sub>χγ</sub></strong>：
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 text-center">
                <div className="font-mono text-lg text-amber-800">
                  (<strong>Σ<sub>γχ</sub></strong>)<sup>T</sup> = <strong>Σ<sub>χγ</sub></strong>
                </div>
              </div>

              <div className="mt-4 bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg p-3">
                <div className="text-xs text-indigo-700">
                  <strong>Σ<sub>γχ</sub></strong>也叫<strong>互协方差矩阵</strong>（cross-covariance matrix），
                  这是下一章要讨论的内容之一。
                </div>
              </div>
            </div>
          </div>

          {/* 公式(24)：给定χ=x条件下γ的分布 */}
          <div className="mt-10 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📐 公式(24)：给定χ=x条件下γ的条件分布</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-blue-700 mb-4">
                给定<strong>χ=x</strong>条件下，<strong>γ</strong>服从如下多元高斯分布：
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-5">
                <div className="flex items-center justify-center gap-3 font-mono text-base">
                  <div className="text-blue-800">
                    {'{'}γ | χ = x{'}'}
                  </div>
                  <div className="text-slate-600">~</div>
                  <div className="text-blue-800">N</div>
                  <div className="text-slate-600 text-xl">(</div>
                  <div className="flex flex-col items-center">
                    <div className="text-green-700 font-bold">μ<sub>γ|χ=x</sub></div>
                    <div className="text-xs text-slate-500 mt-1">Expectation</div>
                  </div>
                  <div className="text-slate-600">,</div>
                  <div className="flex flex-col items-center">
                    <div className="text-purple-700 font-bold">Σ<sub>γ|χ=x</sub></div>
                    <div className="text-xs text-slate-500 mt-1">Covariance matrix</div>
                  </div>
                  <div className="text-slate-600 text-xl">)</div>
                </div>
              </div>

              <div className="mt-4 bg-green-50 border-l-4 border-green-400 rounded-r-lg p-3">
                <div className="text-xs text-green-700">
                  这是一个<strong>M维多元高斯分布</strong>，其参数由条件期望和条件协方差矩阵确定。
                </div>
              </div>
            </div>
          </div>

          {/* 公式(25)：条件期望 */}
          <div className="mt-10 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">📐 公式(25)：条件期望μ<sub>γ|χ=x</sub></h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-green-700 mb-4">
                也就是说，如<strong>图21</strong>所示，给定<strong>χ=x</strong>条件下<strong>γ</strong>的条件<strong>期望</strong>为：
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-5">
                <div className="font-mono text-center text-base text-green-800">
                  <strong>μ<sub>γ|χ=x</sub></strong> = <strong>Σ<sub>γχ</sub> Σ<sub>χχ</sub><sup>-1</sup></strong> (<strong>x</strong> - <strong>μ<sub>χ</sub></strong>) + <strong>μ<sub>γ</sub></strong>
                </div>
              </div>

              <div className="mt-4 bg-white rounded-xl p-4">
                <div className="font-bold text-purple-700 mb-3">图21：矩阵运算展开（条件期望）</div>
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                  <div className="flex flex-col items-center p-2 bg-green-100 rounded border border-green-400">
                    <div className="font-bold">μ<sub>γ|χ=x</sub></div>
                    <div className="text-slate-500 text-xs">M×1</div>
                  </div>
                  <div className="text-xl">=</div>
                  <div className="flex flex-col items-center p-2 bg-yellow-100 rounded border border-yellow-400">
                    <div className="font-bold">Σ<sub>γχ</sub></div>
                    <div className="text-slate-500 text-xs">M×D</div>
                  </div>
                  <div className="text-xl">@</div>
                  <div className="flex flex-col items-center p-2 bg-blue-100 rounded border border-blue-400">
                    <div className="font-bold">Σ<sub>χχ</sub><sup>-1</sup></div>
                    <div className="text-slate-500 text-xs">D×D</div>
                  </div>
                  <div className="text-xl">@</div>
                  <div className="flex flex-col items-center p-2 bg-blue-100 rounded border border-blue-400">
                    <div className="font-bold">(x - μ<sub>χ</sub>)</div>
                    <div className="text-slate-500 text-xs">D×1</div>
                  </div>
                  <div className="text-xl">+</div>
                  <div className="flex flex-col items-center p-2 bg-green-100 rounded border border-green-400">
                    <div className="font-bold">μ<sub>γ</sub></div>
                    <div className="text-slate-500 text-xs">M×1</div>
                  </div>
                </div>
                <div className="text-xs text-slate-600 mt-3 text-center">
                  @ 表示矩阵乘法
                </div>
              </div>

              <div className="mt-4 bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg p-3">
                <div className="text-xs text-indigo-700 space-y-1">
                  <strong>关键性质：</strong><br/>
                  • 条件期望是<strong>x</strong>的<strong>线性函数</strong><br/>
                  • 回归系数矩阵：<strong>Σ<sub>γχ</sub>Σ<sub>χχ</sub><sup>-1</sup></strong><br/>
                  • 这就是多元线性回归的理论基础！
                </div>
              </div>
            </div>
          </div>

          {/* 公式(26)：条件方差 */}
          <div className="mt-10 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4 text-center">📐 公式(26)：条件方差Σ<sub>γ|χ=x</sub></h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-purple-700 mb-4">
                如<strong>图22</strong>所示，给定<strong>χ=x</strong>条件下<strong>γ</strong>的<strong>方差</strong>为：
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-5">
                <div className="font-mono text-center text-base text-purple-800">
                  <strong>Σ<sub>γ|χ=x</sub></strong> = <strong>Σ<sub>γγ</sub></strong> - <strong>Σ<sub>γχ</sub> Σ<sub>χχ</sub><sup>-1</sup> Σ<sub>χγ</sub></strong>
                </div>
              </div>

              <div className="mt-4 bg-white rounded-xl p-4">
                <div className="font-bold text-blue-700 mb-3">图22：矩阵运算展开（条件方差）</div>
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                  <div className="flex flex-col items-center p-2 bg-green-100 rounded border border-green-400">
                    <div className="font-bold">Σ<sub>γ|χ=x</sub></div>
                    <div className="text-slate-500 text-xs">M×M</div>
                  </div>
                  <div className="text-xl">=</div>
                  <div className="flex flex-col items-center p-2 bg-green-100 rounded border border-green-400">
                    <div className="font-bold">Σ<sub>γγ</sub></div>
                    <div className="text-slate-500 text-xs">M×M</div>
                  </div>
                  <div className="text-xl">-</div>
                  <div className="flex flex-col items-center p-2 bg-yellow-100 rounded border border-yellow-400">
                    <div className="font-bold">Σ<sub>γχ</sub></div>
                    <div className="text-slate-500 text-xs">M×D</div>
                  </div>
                  <div className="text-xl">@</div>
                  <div className="flex flex-col items-center p-2 bg-blue-100 rounded border border-blue-400">
                    <div className="font-bold">Σ<sub>χχ</sub><sup>-1</sup></div>
                    <div className="text-slate-500 text-xs">D×D</div>
                  </div>
                  <div className="text-xl">@</div>
                  <div className="flex flex-col items-center p-2 bg-yellow-100 rounded border border-yellow-400">
                    <div className="font-bold">Σ<sub>χγ</sub></div>
                    <div className="text-slate-500 text-xs">D×M</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-green-50 border-l-4 border-green-400 rounded-r-lg p-3">
                <div className="text-xs text-green-700">
                  <strong>关键性质：</strong>条件方差<strong>不依赖于x</strong>，是<strong>定值矩阵</strong>。
                  这与二元高斯的条件方差是定值完全一致！
                </div>
              </div>
            </div>
          </div>

          {/* 矩阵运算动画：格子级别 */}
          <MatrixMultiplyAnimator />

          {/* 对称性可视化器：公式(24)-(26) ↔ 公式(27)-(29) */}
          <SymmetryComparator />

          {/* 单一因变量 */}
          <div className="mt-10 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4 text-center">📈 单一因变量：多元线性回归</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-teal-700 mb-4">
                特别地，<strong>γ</strong>只有一个随机变量<strong>Y</strong>时，
                这对应线性回归中有<strong>多个自变量</strong>，只有<strong>一个因变量</strong>。
                如<strong>图23</strong>所示。
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col items-center p-4 bg-gradient-to-b from-blue-50 to-green-50 rounded-lg border-2 border-slate-300">
                  <div className="text-xs font-bold text-slate-700 mb-2">图23：均值向量（单Y）</div>
                  <div className="flex gap-2">
                    <div className="flex flex-col gap-1">
                      <div className="w-16 h-6 bg-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">μ<sub>χ</sub></div>
                      <div className="w-16 h-6 bg-green-400 rounded flex items-center justify-center text-white text-xs font-bold">μ<sub>Y</sub></div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border-2 border-slate-300">
                  <div className="text-xs font-bold text-slate-700 mb-2">协方差矩阵（单Y）</div>
                  <div className="flex gap-1">
                    <div className="flex flex-col gap-1">
                      <div className="flex gap-1">
                        <div className="w-16 h-16 bg-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">Σ<sub>χχ</sub></div>
                        <div className="w-4 h-16 bg-yellow-400 rounded flex items-center justify-center text-white text-xs font-bold writing-vertical">Σ<sub>χY</sub></div>
                      </div>
                      <div className="flex gap-1">
                        <div className="w-16 h-4 bg-yellow-400 rounded flex items-center justify-center text-white text-xs font-bold">Σ<sub>Yχ</sub></div>
                        <div className="w-4 h-4 bg-green-400 rounded flex items-center justify-center text-white text-xs font-bold">Σ<sub>YY</sub></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-3">
                <div className="text-xs text-amber-700">
                  <strong>注意：</strong>当γ只有一个随机变量Y时，
                  <strong>Σ<sub>Yχ</sub></strong>退化为<strong>行向量</strong>（1×D），
                  <strong>Σ<sub>YY</sub></strong>退化为<strong>标量</strong>。
                </div>
              </div>
            </div>
          </div>

          {/* 公式(30)：单一因变量的条件期望 */}
          <div className="mt-10 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4 text-center">📐 公式(30)：单Y的条件期望</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-blue-700 mb-4">
                这种情况下，给定<strong>χ=x</strong>条件下<strong>Y</strong>的条件期望为：
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 mb-4">
                <div className="font-mono text-center text-base text-blue-800">
                  μ<sub>Y|χ=x</sub> = <strong>Σ<sub>Yχ</sub> Σ<sub>χχ</sub><sup>-1</sup></strong> (<strong>x</strong> - <strong>μ<sub>χ</sub></strong>) + μ<sub>Y</sub>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4">
                <div className="font-bold text-purple-700 mb-3">图24：矩阵运算（单Y条件期望）</div>
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                  <div className="flex flex-col items-center p-2 bg-green-100 rounded border border-green-400">
                    <div className="font-bold">μ<sub>Y|χ=x</sub></div>
                    <div className="text-slate-500 text-xs">标量</div>
                  </div>
                  <div className="text-xl">=</div>
                  <div className="flex flex-col items-center p-2 bg-yellow-100 rounded border border-yellow-400">
                    <div className="font-bold">Σ<sub>Yχ</sub></div>
                    <div className="text-slate-500 text-xs">1×D</div>
                  </div>
                  <div className="text-xl">@</div>
                  <div className="flex flex-col items-center p-2 bg-blue-100 rounded border border-blue-400">
                    <div className="font-bold">Σ<sub>χχ</sub><sup>-1</sup></div>
                    <div className="text-slate-500 text-xs">D×D</div>
                  </div>
                  <div className="text-xl">@</div>
                  <div className="flex flex-col items-center p-2 bg-blue-100 rounded border border-blue-400">
                    <div className="font-bold">(x - μ<sub>χ</sub>)</div>
                    <div className="text-slate-500 text-xs">D×1</div>
                  </div>
                  <div className="text-xl">+</div>
                  <div className="flex flex-col items-center p-2 bg-green-100 rounded border border-green-400">
                    <div className="font-bold">μ<sub>Y</sub></div>
                    <div className="text-slate-500 text-xs">标量</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-xs text-slate-600">
                (30)对应<strong>多元线性回归</strong>。<strong>图24</strong>对应矩阵运算示意图。
              </div>
            </div>
          </div>

          {/* 公式(31)：回归系数向量 */}
          <div className="mt-10 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">📐 公式(31)：多元线性回归系数</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-green-700 mb-4">
                不考虑常数项系数，如果是行向量表述的话，<strong>多元线性回归的系数<strong>b</strong></strong>为：
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-5 mb-4">
                <div className="font-mono text-center text-base text-green-800">
                  <strong>b</strong> = [b₁ &nbsp; b₂ &nbsp; ... &nbsp; b<sub>D</sub>] = <strong>Σ<sub>Yχ</sub> Σ<sub>χχ</sub><sup>-1</sup></strong>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4">
                <div className="font-bold text-blue-700 mb-3">图25：计算多元回归系数<strong>b</strong></div>
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                  <div className="flex flex-col items-center p-2 bg-cyan-100 rounded border border-cyan-400">
                    <div className="font-bold">b</div>
                    <div className="text-slate-500 text-xs">1×D</div>
                  </div>
                  <div className="text-xl">=</div>
                  <div className="flex flex-col items-center p-2 bg-yellow-100 rounded border border-yellow-400">
                    <div className="font-bold">Σ<sub>Yχ</sub></div>
                    <div className="text-slate-500 text-xs">1×D</div>
                  </div>
                  <div className="text-xl">@</div>
                  <div className="flex flex-col items-center p-2 bg-blue-100 rounded border border-blue-400">
                    <div className="font-bold">Σ<sub>χχ</sub><sup>-1</sup></div>
                    <div className="text-slate-500 text-xs">D×D</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg p-3">
                <div className="text-xs text-indigo-700">
                  <strong>图25</strong>所示为<strong>b</strong>的矩阵运算。
                  这是一个<strong>行向量</strong>，包含D个回归系数。
                </div>
              </div>
            </div>
          </div>

          {/* 公式(32)：常数项 */}
          <div className="mt-10 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">📐 公式(32)：常数项b₀</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-amber-700 mb-4">
                常数项<strong>b₀</strong>为：
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-5">
                <div className="font-mono text-center text-base text-amber-800">
                  b₀ = μ<sub>Y</sub> - <strong>b</strong> · <strong>μ<sub>χ</sub></strong>
                </div>
              </div>

              <div className="mt-4 grid md:grid-cols-2 gap-3 text-xs">
                <div className="bg-blue-50 rounded p-3 border-l-4 border-blue-400">
                  <strong>作用：</strong>截距项，保证回归线通过均值点(μ<sub>χ</sub>, μ<sub>Y</sub>)
                </div>
                <div className="bg-green-50 rounded p-3 border-l-4 border-green-400">
                  <strong>类型：</strong>标量值（单个数字）
                </div>
              </div>
            </div>
          </div>

          {/* 公式(33)：简单线性回归 */}
          <div className="mt-10 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-300">
            <h3 className="text-lg font-bold text-pink-800 mb-4 text-center">📐 公式(33)：简单线性回归</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-pink-700 mb-4">
                更特殊地，当<strong>χ</strong>和<strong>γ</strong>都只有一个随机变量时，即<strong>单一自变量X，单一因变量Y</strong>：
              </div>

              <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-5">
                <div className="font-mono text-center text-sm text-pink-800">
                  μ<sub>Y|X=x</sub> = cov(X,Y)(<strong>σ<sub>X</sub>²</strong>)<sup>-1</sup>(x - μ<sub>X</sub>) + μ<sub>Y</sub> = ρ<sub>X,Y</sub> · (σ<sub>Y</sub>/σ<sub>X</sub>) · (x - μ<sub>X</sub>) + μ<sub>Y</sub>
                </div>
              </div>

              <div className="mt-4 bg-green-50 border-l-4 border-green-400 rounded-r-lg p-3">
                <div className="text-xs text-green-700">
                  这和本章之前的<strong>(8)完全一致</strong>。本书第24章将继续讨论这一话题。
                </div>
              </div>
            </div>
          </div>

          {/* 鸢尾花回归交互计算器 */}
          <IrisRegressionPlay />

          {/* 公式(34)-(36)：以鸢尾花为例 */}
          <div className="mt-10 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4 text-center">🌸 以鸢尾花为例：公式(34)-(36)</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm mb-4">
              <div className="font-bold text-teal-700 mb-3">图26：数据背景</div>
              <div className="text-sm text-teal-600 space-y-3">
                <p>
                  <strong>图26</strong>所示为鸢尾花数据的质心向量、协方差矩阵热力图。
                  我们用花萼长度、花萼宽度、花瓣长度为多元线性回归的多变量，
                  用花瓣宽度为因变量。<strong>图26</strong>同均值和协方差矩阵也提此分块。
                </p>

                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-blue-50 rounded p-3 border-l-4 border-blue-400">
                    <div className="font-bold text-xs mb-2">自变量χ（3维）</div>
                    <div className="text-xs">
                      • X₁: 花萼长度 = 5.843<br/>
                      • X₂: 花萼宽度 = 3.057<br/>
                      • X₃: 花瓣长度 = 3.758
                    </div>
                  </div>
                  <div className="bg-green-50 rounded p-3 border-l-4 border-green-400">
                    <div className="font-bold text-xs mb-2">因变量Y（1维）</div>
                    <div className="text-xs">
                      • Y: 花瓣宽度 = 1.199
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="font-bold text-blue-700 mb-3">📐 公式(34)：回归系数计算</div>
              <div className="text-sm text-blue-600 space-y-3">
                <p>利用<strong>(31)</strong>，我们可以计算得到回归系数：</p>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 overflow-x-auto">
                  <div className="font-mono text-xs text-blue-800">
                    <div className="mb-2">
                      <strong>b</strong> = [b₁ &nbsp; b₂ &nbsp; b₃] = <strong>Σ<sub>Yχ</sub> Σ<sub>χχ</sub><sup>-1</sup></strong>
                    </div>
                    <div className="bg-white rounded p-3 border-l-4 border-blue-400 mt-2">
                      = [0.516 &nbsp; -0.122 &nbsp; 1.296] @ Σ<sub>χχ</sub><sup>-1</sup>
                    </div>
                    <div className="bg-white rounded p-3 border-l-4 border-cyan-400 mt-2">
                      = <strong className="text-cyan-700">[-0.207 &nbsp; 0.223 &nbsp; 0.524]</strong>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3 mt-3">
                  <div className="font-bold text-purple-700 mb-2 text-xs">图27：矩阵运算示意</div>
                  <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                    <div className="flex flex-col items-center p-2 bg-cyan-100 rounded border border-cyan-400">
                      <div className="font-bold text-xs">b</div>
                      <div className="text-slate-500 text-xs">1×3</div>
                    </div>
                    <div>=</div>
                    <div className="flex flex-col items-center p-2 bg-yellow-100 rounded border border-yellow-400">
                      <div className="font-bold text-xs">Σ<sub>Yχ</sub></div>
                      <div className="text-slate-500 text-xs">1×3</div>
                    </div>
                    <div>@</div>
                    <div className="flex flex-col items-center p-2 bg-blue-100 rounded border border-blue-400">
                      <div className="font-bold text-xs">Σ<sub>χχ</sub><sup>-1</sup></div>
                      <div className="text-slate-500 text-xs">3×3</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 公式(35)：常数项计算 */}
          <div className="mt-10 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">📐 公式(35)：常数项计算</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-amber-700 mb-4">
                利用<strong>(32)</strong>，计算得到多元线性回归的常数项：
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 overflow-x-auto">
                <div className="font-mono text-sm text-amber-800 text-center">
                  <div className="mb-3">
                    b₀ = μ<sub>Y</sub> - <strong>b</strong> @ <strong>μ<sub>χ</sub></strong>
                  </div>
                  <div className="bg-white rounded p-3 border-l-4 border-amber-400">
                    = 1.199 - [-0.207 &nbsp; 0.223 &nbsp; 0.524] @ [5.843 &nbsp; 3.057 &nbsp; 3.758]<sup>T</sup>
                  </div>
                  <div className="bg-white rounded p-3 border-l-4 border-orange-400 mt-2">
                    = <strong className="text-orange-700">-0.240</strong>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded p-3 mt-4">
                <div className="font-bold text-blue-700 mb-2 text-xs">图28：常数项计算示意</div>
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                  <div className="flex flex-col items-center p-2 bg-blue-100 rounded border border-blue-400">
                    <div className="font-bold">b₀</div>
                    <div className="text-slate-500 text-xs">标量</div>
                  </div>
                  <div>=</div>
                  <div className="flex flex-col items-center p-2 bg-cyan-100 rounded border border-cyan-400">
                    <div className="font-bold">μ<sub>Y</sub></div>
                    <div className="text-slate-500 text-xs">1.199</div>
                  </div>
                  <div>-</div>
                  <div className="flex flex-col items-center p-2 bg-blue-100 rounded border border-blue-400">
                    <div className="font-bold">b</div>
                    <div className="text-slate-500 text-xs">1×3</div>
                  </div>
                  <div>@</div>
                  <div className="flex flex-col items-center p-2 bg-red-100 rounded border border-red-400">
                    <div className="font-bold">μ<sub>χ</sub></div>
                    <div className="text-slate-500 text-xs">3×1</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 公式(36)：最终回归方程 */}
          <div className="mt-10 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 text-center">📐 公式(36)：多元线性回归解析式</h3>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-green-700 mb-4">
                从而得到多元线性回归的解析式：
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-5 mb-4">
                <div className="font-mono text-center text-sm text-green-800">
                  <div className="mb-3">
                    y = <strong>b</strong> @ <strong>x</strong> + b₀
                  </div>
                  <div className="bg-white rounded p-4 border-2 border-green-400">
                    = [-0.207 &nbsp; 0.223 &nbsp; 0.524] @ [x₁ &nbsp; x₂ &nbsp; x₃]<sup>T</sup> - 0.240
                  </div>
                  <div className="bg-white rounded p-4 border-2 border-emerald-400 mt-3">
                    = <strong className="text-emerald-700">-0.207x₁ + 0.223x₂ + 0.524x₃ - 0.240</strong>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg p-4">
                <div className="text-xs text-indigo-700">
                  这个式子相当于用花萼长度、花萼宽度、花瓣长度作为变量<strong>估算</strong>花瓣宽度。
                </div>
              </div>

              <div className="mt-4 bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-4">
                <div className="text-xs text-amber-700 space-y-2">
                  <div><strong>有必要强调一下：</strong></div>
                  <div>
                    线性回归并不一定表示因果关系。尽管线性回归可以用来探索变量之间的关系，
                    但它并不会告诉我们一个变量是否是另一个变量的<strong>原因</strong>。
                    因为在统计学中，<strong>相关性并不等于因果关系</strong>。
                  </div>
                  <div className="mt-2">
                    要确定两个变量之间的因果关系，需要进行实验研究，例如随机对照实验。
                    在这种类型的实验中，研究人员可以控制潜在的影响因素，
                    然后观察自变量对因变量的影响。因此，<strong>线性回归可以用于探索变量之间的关系</strong>，
                    但要确定因果关系需要进行更深入的研究和分析。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 12.4关键要点总结 */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">📝 12.4 关键要点总结</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">矩阵分块</div>
                <div className="text-xs text-slate-600">
                  • χ和γ向量分块<br/>
                  • 协方差矩阵分块<br/>
                  • 互协方差矩阵<br/>
                  • 转置关系
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">条件分布</div>
                <div className="text-xs text-slate-600">
                  • 仍是多元高斯<br/>
                  • 条件期望线性<br/>
                  • 条件方差定值<br/>
                  • 对称性质
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">线性回归</div>
                <div className="text-xs text-slate-600">
                  • 回归系数公式<br/>
                  • 常数项计算<br/>
                  • 鸢尾花实例<br/>
                  • 相关≠因果
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Chapter Summary */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-slate-100 text-slate-700 rounded-xl font-bold text-lg">
              📚
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">本章总结</h2>
              <p className="text-slate-500">Chapter 12 Summary</p>
            </div>
          </div>

          {/* 本节小结 */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-400 rounded-r-xl p-5 mb-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎓</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">核心思想</h4>
                <div className="text-indigo-900/80 text-sm space-y-2">
                  <p>
                    条件高斯分布是指在已知某些变量的取值情况下，
                    对另外一些变量的概率分布进行建模的一种方法。
                    条件高斯分布在<strong>模式识别</strong>、<strong>机器学习</strong>、
                    <strong>贝叶斯推断</strong>等领域都有广泛的应用。
                  </p>
                  <div className="bg-white rounded p-3 mt-2">
                    <strong>关键洞察：</strong><br/>
                    条件高斯分布给<strong>线性回归提供了一种全新的解读视角</strong>。<br/>
                    回归不再只是"拟合直线"，而是对<strong>条件期望的估计</strong>。
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 因果关系警告 */}
          <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 border-2 border-amber-400">
            <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              相关性 ≠ 因果关系
            </h3>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="text-sm text-amber-700 space-y-3">
                <p className="font-bold">
                  有必要强调一下：<strong>线性回归并不一定表示因果关系</strong>。
                </p>
                <div className="bg-amber-50 rounded p-3 text-xs">
                  <strong>为什么？</strong>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>线性回归可以探索变量之间的<strong>关系</strong></li>
                    <li>但它<strong>不会告诉我们</strong>一个变量是否是另一个变量的原因</li>
                    <li>在统计学中，<strong>相关性并不等于因果关系</strong></li>
                  </ul>
                </div>
                <div className="bg-orange-50 rounded p-3 text-xs mt-2">
                  <strong>如何确定因果关系？</strong>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>需要进行<strong>实验研究</strong>，例如随机对照实验（RCT）</li>
                    <li>研究人员需要<strong>控制潜在的影响因素</strong></li>
                    <li>然后观察<strong>自变量对因变量的影响</strong></li>
                  </ul>
                </div>
                <p className="text-xs text-amber-600 italic mt-2">
                  因此，线性回归可以用于探索变量之间的关系，
                  但要确定因果关系需要进行更深入的研究和分析。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch11" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第11章 多元高斯分布
          </Link>
          <Link href="/book5/ch13" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            第13章 →
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
