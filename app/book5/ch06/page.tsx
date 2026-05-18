'use client';
import Link from 'next/link';
import ContinuousPDFPlay from '@/components/books/book5/viz/ContinuousPDFPlay';
import ContinuousExpVarPlay from '@/components/books/book5/viz/ContinuousExpVarPlay';
import BivariateJointPDFPlay from '@/components/books/book5/viz/BivariateJointPDFPlay';
import MarginalPDFPlay from '@/components/books/book5/viz/MarginalPDFPlay';
import ConditionalPDFContinuousPlay from '@/components/books/book5/viz/ConditionalPDFContinuousPlay';
import IndependenceContinuousPlay from '@/components/books/book5/viz/IndependenceContinuousPlay';
import IrisJointPDFPlay from '@/components/books/book5/viz/IrisJointPDFPlay';
import IrisConditionalClassPlay from '@/components/books/book5/viz/IrisConditionalClassPlay';

export default function Chapter06() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-sky-600 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-sky-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm">第6章</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">连续随机变量</h1>
          <p className="text-xl text-sky-100">Continuous Random Variables</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Quote */}
        <blockquote className="border-l-4 border-sky-400 pl-6 my-8 italic text-slate-600">
          <p className="text-lg mb-2">
            "上帝不仅玩骰子，他还有时把骰子扔到人类看不见的地方。"
          </p>
          <footer className="text-sm text-slate-500">
            —— 史蒂芬·霍金 (Stephen Hawking) | 英国理论物理学家、宇宙学家 | 1942 ~ 2018
          </footer>
        </blockquote>

        {/* Chapter overview */}
        <section className="mb-12 bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">📚 本章概览</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-sky-600 font-medium mb-2">离散 vs 连续</div>
              <div className="text-sm text-slate-600">
                <div className="flex justify-between mb-1">
                  <span>离散随机变量</span>
                  <span className="text-sky-600">PMF + Σ</span>
                </div>
                <div className="flex justify-between">
                  <span>连续随机变量</span>
                  <span className="text-blue-600">PDF + ∫</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-blue-600 font-medium mb-2">核心概念</div>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• 概率密度函数 PDF</li>
                <li>• 累积分布函数 CDF</li>
                <li>• 期望、方差、标准差</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 6.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-sky-100 text-sky-700 rounded-xl font-bold text-lg">
              6.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">一元连续随机变量</h2>
              <p className="text-slate-500">Univariate Continuous Random Variables</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              如果随机变量 X 的所有可能取值<strong className="text-sky-600">不可逐个列举</strong>，
              而是<strong className="text-sky-600">数轴上某区间内的任一点</strong>，
              我们称 X 为连续随机变量。
            </p>
          </div>

          {/* PDF 定义 */}
          <div className="bg-gradient-to-br from-sky-100 to-blue-100 rounded-2xl p-6 mb-10 border-2 border-sky-300">
            <h3 className="text-lg font-bold text-sky-800 mb-4 text-center">⭐ 概率密度函数 (PDF)</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center">
                <div className="text-lg font-mono text-sky-700 mb-3">
                  P(a ≤ X ≤ b) = ∫<sub>a</sub><sup>b</sup> f<sub>X</sub>(x) dx
                </div>
                <div className="text-sm text-sky-600">
                  概率 = PDF 曲线下的<strong>面积</strong>（定积分）
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">非负性</div>
                  <div className="font-mono text-sky-700">f<sub>X</sub>(x) ≥ 0</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">归一化</div>
                  <div className="font-mono text-sky-700">∫<sub>-∞</sub><sup>∞</sup> f(x)dx = 1</div>
                </div>
              </div>
            </div>
          </div>

          {/* 关键概念 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎯</span>
              关键概念
            </h3>
            
            <div className="space-y-4">
              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-medium text-amber-700 mb-2">⚠️ 单点概率为零</div>
                <div className="text-sm text-amber-600">
                  P(X = a) = ∫<sub>a</sub><sup>a</sup> f(x)dx = <strong>0</strong>
                  <br/>
                  即使 f(a) {'>'} 0，单点的"面积"仍为0。"单丝不成线、独木不成林"
                </div>
              </div>
              
              <div className="bg-sky-50 rounded-lg p-4">
                <div className="font-medium text-sky-700 mb-2">📐 区间端点无影响</div>
                <div className="text-sm text-sky-600">
                  P(a ≤ X ≤ b) = P(a {'<'} X {'<'} b) = P(a ≤ X {'<'} b) = P(a {'<'} X ≤ b)
                </div>
              </div>

              <div className="bg-rose-50 rounded-lg p-4">
                <div className="font-medium text-rose-700 mb-2">📊 PDF 可大于 1</div>
                <div className="text-sm text-rose-600">
                  f(x) 是<strong>概率密度</strong>，不是概率！只要总面积为1即可。
                  <br/>
                  例：U[0, 0.5] 的 PDF 高度为 2，但面积 = 0.5 × 2 = 1
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ContinuousPDFPlay />

          {/* CDF */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📈</span>
              累积分布函数 (CDF)
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-sky-300 font-medium mb-2">定义</div>
                <div className="font-mono text-white text-center mb-2">
                  F<sub>X</sub>(x) = P(X ≤ x) = ∫<sub>-∞</sub><sup>x</sup> f<sub>X</sub>(t) dt
                </div>
                <p className="text-slate-300 text-sm text-center">
                  CDF 的<strong className="text-white">高度</strong>直接表示概率值
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">区间概率</div>
                <div className="font-mono text-white text-center">
                  P(a ≤ X ≤ b) = F<sub>X</sub>(b) - F<sub>X</sub>(a)
                </div>
              </div>
            </div>
          </div>

          {/* PDF vs CDF */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              PDF 与 CDF 的关系
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-sky-50 rounded-lg p-4 text-center">
                <div className="font-medium text-sky-700 mb-2">PDF → CDF</div>
                <div className="font-mono text-sky-600 text-sm">
                  F(x) = ∫<sub>-∞</sub><sup>x</sup> f(t) dt
                </div>
                <div className="text-xs text-sky-500 mt-1">积分</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="font-medium text-blue-700 mb-2">CDF → PDF</div>
                <div className="font-mono text-blue-600 text-sm">
                  f(x) = dF(x)/dx = F'(x)
                </div>
                <div className="text-xs text-blue-500 mt-1">求导</div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-sky-50 to-blue-50 border-l-4 border-sky-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-sky-800 mb-2">连续 vs 离散的对应关系</h4>
                <div className="text-sky-900/80 text-sm">
                  <table className="w-full text-center">
                    <thead>
                      <tr className="border-b border-sky-200">
                        <th className="py-1">概念</th>
                        <th className="py-1">离散</th>
                        <th className="py-1">连续</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono text-xs">
                      <tr><td>分布函数</td><td>PMF p(x)</td><td>PDF f(x)</td></tr>
                      <tr><td>运算</td><td>求和 Σ</td><td>积分 ∫</td></tr>
                      <tr><td>单点概率</td><td>{'>'} 0</td><td>= 0</td></tr>
                    </tbody>
                  </table>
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

        {/* Section 6.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              6.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">期望、方差和标准差</h2>
              <p className="text-slate-500">Expectation, Variance, and Standard Deviation</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              连续随机变量的期望值是<strong className="text-teal-600">加权积分</strong>，
              概率密度 f(x) 作为"权重"。这与离散情况的加权求和类似，
              积分可以看做是"<strong className="text-teal-600">极尽细腻</strong>"的求和。
            </p>
          </div>

          {/* 期望公式 */}
          <div className="bg-gradient-to-br from-teal-100 to-cyan-100 rounded-2xl p-6 mb-10 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4 text-center">⭐ 期望值公式</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center">
                <div className="text-lg font-mono text-teal-700 mb-2">
                  E[X] = ∫<sub>-∞</sub><sup>∞</sup> x · f<sub>X</sub>(x) dx
                </div>
                <div className="text-sm text-teal-600">
                  加权平均：x 乘以"权重" f(x)，然后积分
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-center text-sm">
                <span className="text-slate-500">权重满足归一化：</span>
                <span className="font-mono text-teal-700 ml-2">∫ f(x) dx = 1</span>
              </div>
            </div>
          </div>

          {/* 方差公式 */}
          <div className="bg-gradient-to-br from-cyan-100 to-sky-100 rounded-2xl p-6 mb-10 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 text-center">⭐ 方差公式</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center space-y-3">
                <div>
                  <div className="text-sm text-slate-500 mb-1">定义式</div>
                  <div className="font-mono text-cyan-700">
                    var(X) = E[(X - E[X])²]
                  </div>
                </div>
                <div className="text-slate-400">=</div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">计算式</div>
                  <div className="font-mono text-cyan-700">
                    var(X) = E[X²] - (E[X])²
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">X² 的期望</div>
                  <div className="font-mono text-cyan-700 text-sm">E[X²] = ∫ x² · f(x) dx</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">标准差</div>
                  <div className="font-mono text-cyan-700 text-sm">σ(X) = √var(X)</div>
                </div>
              </div>
            </div>
          </div>

          {/* 均匀分布例子 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📐</span>
              连续均匀分布 U[a, b]
            </h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-teal-50 rounded-lg p-4 text-center">
                <div className="text-xs text-teal-600 mb-1">PDF</div>
                <div className="font-mono text-teal-700">f(x) = 1/(b-a)</div>
              </div>
              <div className="bg-cyan-50 rounded-lg p-4 text-center">
                <div className="text-xs text-cyan-600 mb-1">期望</div>
                <div className="font-mono text-cyan-700">E[X] = (a+b)/2</div>
              </div>
              <div className="bg-sky-50 rounded-lg p-4 text-center">
                <div className="text-xs text-sky-600 mb-1">方差</div>
                <div className="font-mono text-sky-700">var(X) = (b-a)²/12</div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ContinuousExpVarPlay />

          {/* 几何解释 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              几何解释：质心
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-teal-300 font-medium mb-2">期望值 = 质心位置</div>
                <p className="text-slate-300 text-sm">
                  计算 E[X] 相当于找到一块<strong className="text-white">均质木板</strong>
                  （形状由 PDF 决定）的<strong className="text-white">质心</strong>在 x 轴上的位置。
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">降维与归纳</div>
                <p className="text-slate-300 text-sm">
                  X 的取值在整个区间变化，但期望值 E[X] 是一个<strong className="text-white">标量</strong>。
                  这是一种<strong className="text-white">总结归纳</strong>，也是降维。
                </p>
              </div>
            </div>
          </div>

          {/* 数值积分 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔢</span>
              数值积分
            </h3>
            
            <div className="bg-amber-50 rounded-lg p-4">
              <p className="text-amber-700 text-sm">
                并非所有 PDF 都有解析式，即使有也不一定能求出积分的解析解（如高斯函数）。
                此时需要<strong>数值积分</strong>或<strong>蒙特卡洛模拟</strong>来估算。
              </p>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 border-l-4 border-teal-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-teal-800 mb-2">期望与方差的意义</h4>
                <p className="text-teal-900/80 text-sm">
                  <strong>期望值</strong>描述分布的"中心位置"，<strong>方差</strong>描述分布的"离散程度"。
                  方差越大，数据越分散；方差越小，数据越集中在期望值附近。
                </p>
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

        {/* Section 6.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              6.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">二元连续随机变量</h2>
              <p className="text-slate-500">Bivariate Continuous Random Variables</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              同一试验中有两个连续随机变量 X 和 Y 时，它们的<strong className="text-indigo-600">联合概率密度函数</strong>
              f<sub>X,Y</sub>(x, y) 是一个<strong className="text-indigo-600">曲面</strong>。
              概率对应<strong className="text-indigo-600">体积</strong>（二重积分）。
            </p>
          </div>

          {/* Joint PDF 公式 */}
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 mb-10 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 text-center">⭐ 联合概率密度函数 (Joint PDF)</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center">
                <div className="text-lg font-mono text-indigo-700 mb-2">
                  P((X,Y) ∈ A) = ∬<sub>A</sub> f<sub>X,Y</sub>(x, y) dx dy
                </div>
                <div className="text-sm text-indigo-600">
                  概率 = 曲面在区域 A 上的<strong>二重积分</strong>（体积）
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">非负性</div>
                  <div className="font-mono text-indigo-700">f<sub>X,Y</sub>(x, y) ≥ 0</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-slate-500 mb-1">归一化（体积为1）</div>
                  <div className="font-mono text-indigo-700">∬ f(x,y) dxdy = 1</div>
                </div>
              </div>
            </div>
          </div>

          {/* 概率 vs 积分维度 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📐</span>
              概率与积分的对应
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-sky-50 rounded-lg p-4">
                <div className="font-medium text-sky-700 mb-2">一元连续</div>
                <div className="text-sm text-sky-600">
                  <div>积分：∫ f(x) dx</div>
                  <div>概率 = <strong>面积</strong></div>
                </div>
              </div>
              <div className="bg-indigo-50 rounded-lg p-4">
                <div className="font-medium text-indigo-700 mb-2">二元连续</div>
                <div className="text-sm text-indigo-600">
                  <div>积分：∬ f(x,y) dxdy</div>
                  <div>概率 = <strong>体积</strong></div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BivariateJointPDFPlay />

          {/* CDF */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📈</span>
              二元累积分布函数 (CDF)
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-indigo-300 font-medium mb-2">定义</div>
                <div className="font-mono text-white text-center mb-2">
                  F<sub>X,Y</sub>(x, y) = P(X ≤ x, Y ≤ y) = ∫<sub>-∞</sub><sup>y</sup>∫<sub>-∞</sub><sup>x</sup> f(s,t) ds dt
                </div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">矩形区域概率</div>
                <p className="text-slate-300 text-sm">
                  P(a {'<'} X {'<'} b, c {'<'} Y {'<'} d) = F(b,d) - F(a,d) - F(b,c) + F(a,c)
                </p>
              </div>
            </div>
          </div>

          {/* 等高线可视化 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🗺️</span>
              等高线可视化
            </h3>
            
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-purple-700 text-sm">
                二元 PDF 是三维曲面，常用<strong>等高线图</strong>或<strong>热图</strong>在二维平面上可视化。
                等高线连接相同概率密度值的点，类似地图上的等高线。
              </p>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">从一元到多元</h4>
                <p className="text-indigo-900/80 text-sm">
                  一元：PDF 是<strong>曲线</strong>，积分（面积）= 概率<br/>
                  二元：PDF 是<strong>曲面</strong>，二重积分（体积）= 概率<br/>
                  n 元：PDF 是<strong>超曲面</strong>，n 重积分（超体积）= 概率
                </p>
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

        {/* Section 6.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-violet-100 text-violet-700 rounded-xl font-bold text-lg">
              6.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">边缘概率：二元PDF偏积分</h2>
              <p className="text-slate-500">Marginal Probability Density Function</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              从联合 PDF f<sub>X,Y</sub>(x, y) 得到边缘 PDF，需要进行<strong className="text-violet-600">偏积分</strong>——
              对一个变量积分，<strong className="text-violet-600">消去</strong>（降维、压扁）该变量。
            </p>
          </div>

          {/* 边缘 PDF 公式 */}
          <div className="bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-2xl p-6 mb-10 border-2 border-violet-300">
            <h3 className="text-lg font-bold text-violet-800 mb-4 text-center">⭐ 边缘概率密度函数</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-sm text-violet-600 mb-2">消去 Y → 得到 f<sub>X</sub>(x)</div>
                  <div className="font-mono text-violet-700">
                    f<sub>X</sub>(x) = ∫<sub>-∞</sub><sup>∞</sup> f<sub>X,Y</sub>(x, y) dy
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-sm text-fuchsia-600 mb-2">消去 X → 得到 f<sub>Y</sub>(y)</div>
                  <div className="font-mono text-fuchsia-700">
                    f<sub>Y</sub>(y) = ∫<sub>-∞</sub><sup>∞</sup> f<sub>X,Y</sub>(x, y) dx
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-center text-sm text-slate-600">
                边缘 PDF 满足归一化：∫ f<sub>X</sub>(x) dx = 1，∫ f<sub>Y</sub>(y) dy = 1
              </div>
            </div>
          </div>

          {/* 几何理解 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎯</span>
              几何理解：压扁曲面
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-violet-50 rounded-lg p-4">
                <div className="font-medium text-violet-700 mb-2">沿 y 方向积分</div>
                <div className="text-sm text-violet-600">
                  固定 x 值，沿 y 方向"切片"<br/>
                  把切片面积累加 → f<sub>X</sub>(x)<br/>
                  相当于把曲面<strong>压扁到 x 轴</strong>
                </div>
              </div>
              <div className="bg-fuchsia-50 rounded-lg p-4">
                <div className="font-medium text-fuchsia-700 mb-2">沿 x 方向积分</div>
                <div className="text-sm text-fuchsia-600">
                  固定 y 值，沿 x 方向"切片"<br/>
                  把切片面积累加 → f<sub>Y</sub>(y)<br/>
                  相当于把曲面<strong>压扁到 y 轴</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <MarginalPDFPlay />

          {/* 与离散的对应 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🔗</span>
              连续与离散的对应
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-violet-300 font-medium mb-2">离散：偏求和</div>
                <div className="font-mono text-white text-sm">
                  p<sub>X</sub>(x) = Σ<sub>y</sub> p<sub>X,Y</sub>(x, y)
                </div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-fuchsia-300 font-medium mb-2">连续：偏积分</div>
                <div className="font-mono text-white text-sm">
                  f<sub>X</sub>(x) = ∫ f<sub>X,Y</sub>(x, y) dy
                </div>
              </div>

              <div className="text-slate-300 text-sm text-center">
                两者本质相同：<strong className="text-white">消去一个变量，得到另一个变量的分布</strong>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-violet-50 to-fuchsia-50 border-l-4 border-violet-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-violet-800 mb-2">边缘化 = 降维</h4>
                <p className="text-violet-900/80 text-sm">
                  "边缘化"(marginalization) 就是通过积分消去变量，实现<strong>降维</strong>。
                  从二元分布得到一元分布，从 n 元分布得到更低维的分布。
                  这在贝叶斯推断中非常重要。
                </p>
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

        {/* Section 6.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              6.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">条件概率：引入贝叶斯定理</h2>
              <p className="text-slate-500">Conditional Probability Density Function</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              在给定 Y = y 的条件下，X 的条件概率密度函数通过<strong className="text-orange-600">贝叶斯定理</strong>得到：
              联合 PDF 除以边缘 PDF，实现<strong className="text-orange-600">归一化</strong>。
            </p>
          </div>

          {/* 贝叶斯定理公式 */}
          <div className="bg-gradient-to-br from-orange-100 to-rose-100 rounded-2xl p-6 mb-10 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4 text-center">⭐ 条件概率密度函数</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-sm text-orange-600 mb-2">f<sub>X|Y</sub>(x|y) — 给定 Y=y</div>
                  <div className="font-mono text-orange-700">
                    f<sub>X|Y</sub>(x|y) = f<sub>X,Y</sub>(x,y) / f<sub>Y</sub>(y)
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="text-center">
                  <div className="text-sm text-rose-600 mb-2">f<sub>Y|X</sub>(y|x) — 给定 X=x</div>
                  <div className="font-mono text-rose-700">
                    f<sub>Y|X</sub>(y|x) = f<sub>X,Y</sub>(x,y) / f<sub>X</sub>(x)
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-center text-sm">
                <span className="text-slate-600">条件 = 联合 / 边缘</span>
                <span className="mx-3 text-slate-400">|</span>
                <span className="text-orange-600">归一化后面积 = 1</span>
              </div>
            </div>
          </div>

          {/* 归一化过程 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              归一化过程
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <span className="flex items-center justify-center w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full font-bold">1</span>
                <div className="flex-1 bg-indigo-50 rounded-lg p-3">
                  <strong>联合 PDF 切片：</strong>f<sub>X,Y</sub>(x, y=c) — 固定 y 得到关于 x 的曲线
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="flex items-center justify-center w-8 h-8 bg-amber-100 text-amber-700 rounded-full font-bold">2</span>
                <div className="flex-1 bg-amber-50 rounded-lg p-3">
                  <strong>计算面积：</strong>∫ f<sub>X,Y</sub>(x, y=c) dx = f<sub>Y</sub>(c) — 面积等于边缘 PDF 值
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="flex items-center justify-center w-8 h-8 bg-orange-100 text-orange-700 rounded-full font-bold">3</span>
                <div className="flex-1 bg-orange-50 rounded-lg p-3">
                  <strong>归一化：</strong>除以 f<sub>Y</sub>(c)，得到 f<sub>X|Y</sub>(x|y=c)，面积变为 1
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ConditionalPDFContinuousPlay />

          {/* 条件分布的特点 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              条件分布的特点（二元高斯）
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-orange-300 font-medium mb-2">条件均值随条件变化</div>
                <div className="font-mono text-white text-sm">
                  E[X|Y=y] = μ<sub>X</sub> + ρ(σ<sub>X</sub>/σ<sub>Y</sub>)(y - μ<sub>Y</sub>)
                </div>
                <p className="text-slate-300 text-xs mt-2">
                  ρ {'>'} 0 时，Y 越大，X 的条件均值越大
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-rose-300 font-medium mb-2">条件方差缩小</div>
                <div className="font-mono text-white text-sm">
                  var(X|Y=y) = σ²<sub>X</sub>(1 - ρ²)
                </div>
                <p className="text-slate-300 text-xs mt-2">
                  |ρ| 越大，知道 Y 后 X 的不确定性越小
                </p>
              </div>
            </div>
          </div>

          {/* 三者关系 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔗</span>
              联合、边缘、条件三者关系
            </h3>
            
            <div className="bg-orange-50 rounded-lg p-4 font-mono text-sm text-center text-orange-700">
              f<sub>X,Y</sub>(x, y) = f<sub>X|Y</sub>(x|y) · f<sub>Y</sub>(y) = f<sub>Y|X</sub>(y|x) · f<sub>X</sub>(x)
            </div>
            <p className="text-slate-600 text-sm mt-3 text-center">
              联合 = 条件 × 边缘（乘法法则）
            </p>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-orange-50 to-rose-50 border-l-4 border-orange-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-orange-800 mb-2">贝叶斯定理的核心作用</h4>
                <p className="text-orange-900/80 text-sm">
                  贝叶斯定理将<strong>联合分布</strong>转化为<strong>条件分布</strong>，
                  同时完成归一化。这是贝叶斯推断的数学基础，在机器学习中无处不在。
                </p>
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

        {/* Section 6.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
              6.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">独立性：比较条件概率和边缘概率</h2>
              <p className="text-slate-500">Independence of Continuous Random Variables</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              如果 X 和 Y <strong className="text-emerald-600">独立</strong>，
              则条件 PDF <strong className="text-emerald-600">等于</strong>边缘 PDF：
              知道 Y 的值不会改变对 X 的认识。
            </p>
          </div>

          {/* 独立性条件 */}
          <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-6 mb-10 border-2 border-emerald-300">
            <h3 className="text-lg font-bold text-emerald-800 mb-4 text-center">⭐ 独立性的等价条件</h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-emerald-600 mb-2">条件 = 边缘 (1)</div>
                  <div className="font-mono text-emerald-700 text-sm">
                    f<sub>X|Y</sub>(x|y) = f<sub>X</sub>(x)
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-teal-600 mb-2">条件 = 边缘 (2)</div>
                  <div className="font-mono text-teal-700 text-sm">
                    f<sub>Y|X</sub>(y|x) = f<sub>Y</sub>(y)
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-cyan-600 mb-2">联合 = 乘积</div>
                  <div className="font-mono text-cyan-700 text-sm">
                    f<sub>X,Y</sub> = f<sub>X</sub>·f<sub>Y</sub>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-center text-sm text-slate-600">
                以上三个条件<strong className="text-emerald-700">相互等价</strong>，任一成立则 X 与 Y 独立
              </div>
            </div>
          </div>

          {/* 直观理解 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🧠</span>
              直观理解
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-emerald-50 rounded-lg p-4">
                <div className="font-medium text-emerald-700 mb-2">✅ 独立</div>
                <div className="text-sm text-emerald-600">
                  知道 Y = y 后，对 X 的预测<strong>不变</strong><br/>
                  条件 PDF 曲线与 Y 的取值<strong>无关</strong><br/>
                  所有条件 PDF 曲线<strong>完全重合</strong>
                </div>
              </div>
              <div className="bg-rose-50 rounded-lg p-4">
                <div className="font-medium text-rose-700 mb-2">❌ 不独立</div>
                <div className="text-sm text-rose-600">
                  知道 Y = y 后，对 X 的预测<strong>改变</strong><br/>
                  条件 PDF 曲线<strong>随 Y 变化</strong><br/>
                  不同 Y 值的条件 PDF <strong>形状不同</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <IndependenceContinuousPlay />

          {/* 几何特征 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📐</span>
              二元高斯分布的独立性
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-emerald-300 font-medium mb-2">ρ = 0 时独立</div>
                <p className="text-slate-300 text-sm">
                  对于二元高斯分布，<strong className="text-white">ρ = 0</strong> 是 X 与 Y 独立的充要条件。
                  此时等高线椭圆的轴与坐标轴<strong className="text-white">平行</strong>。
                </p>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-rose-300 font-medium mb-2">ρ ≠ 0 时不独立</div>
                <p className="text-slate-300 text-sm">
                  当 ρ ≠ 0 时，等高线椭圆<strong className="text-white">倾斜</strong>，
                  条件分布的均值随条件变化，X 与 Y 不独立。
                </p>
              </div>
            </div>
          </div>

          {/* 与离散对比 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔗</span>
              连续与离散的对应
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-medium text-slate-700 mb-2">离散随机变量</div>
                <div className="font-mono text-slate-600">
                  p<sub>X,Y</sub>(x,y) = p<sub>X</sub>(x) · p<sub>Y</sub>(y)
                </div>
              </div>
              <div className="bg-emerald-50 rounded-lg p-4">
                <div className="font-medium text-emerald-700 mb-2">连续随机变量</div>
                <div className="font-mono text-emerald-600">
                  f<sub>X,Y</sub>(x,y) = f<sub>X</sub>(x) · f<sub>Y</sub>(y)
                </div>
              </div>
            </div>
            <p className="text-slate-600 text-sm mt-3 text-center">
              独立性的定义形式完全一致，只是符号从 p 变为 f
            </p>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-emerald-800 mb-2">独立性的重要意义</h4>
                <p className="text-emerald-900/80 text-sm">
                  独立性大大<strong>简化计算</strong>：联合分布 = 边缘分布的乘积。
                  在机器学习中，<strong>朴素贝叶斯</strong>假设特征独立，
                  <strong>独立同分布 (i.i.d.)</strong> 是许多算法的基础假设。
                </p>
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

        {/* Section 6.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-lime-100 text-lime-700 rounded-xl font-bold text-lg">
              6.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">以鸢尾花数据为例：不考虑分类标签</h2>
              <p className="text-slate-500">Iris Data Example: Without Classification</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              以鸢尾花数据集的<strong className="text-lime-600">花萼长度 (X₁)</strong> 和
              <strong className="text-lime-600">花萼宽度 (X₂)</strong> 为例，
              通过<strong className="text-lime-600">核密度估计 (KDE)</strong> 
              得到联合概率密度函数，并展示边缘 PDF 和剖面线。
            </p>
          </div>

          {/* KDE 简介 */}
          <div className="bg-gradient-to-br from-lime-100 to-green-100 rounded-2xl p-6 mb-10 border-2 border-lime-300">
            <h3 className="text-lg font-bold text-lime-800 mb-4 text-center">⭐ 核密度估计 (KDE)</h3>
            
            <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <div className="text-center">
                <p className="text-lime-700 text-sm">
                  在每个数据点处放置一个<strong>核函数</strong>（如高斯核），
                  叠加后得到连续的概率密度曲线/曲面。
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-lime-600 mb-1">带宽 h 小</div>
                  <div className="text-sm text-lime-700">更精细，可能过拟合</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-center">
                  <div className="text-xs text-green-600 mb-1">带宽 h 大</div>
                  <div className="text-sm text-green-700">更平滑，可能欠拟合</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <IrisJointPDFPlay />

          {/* 剖面线 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📐</span>
              剖面线分析
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-lime-50 rounded-lg p-4">
                <div className="font-medium text-lime-700 mb-2">固定 x₁ = c</div>
                <div className="text-sm text-lime-600">
                  f<sub>X₁,X₂</sub>(x₁=c, x₂) 是关于 x₂ 的曲线<br/>
                  曲线下面积 = 边缘 PDF 值 f<sub>X₁</sub>(c)
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-medium text-green-700 mb-2">固定 x₂ = c</div>
                <div className="text-sm text-green-600">
                  f<sub>X₁,X₂</sub>(x₁, x₂=c) 是关于 x₁ 的曲线<br/>
                  曲线下面积 = 边缘 PDF 值 f<sub>X₂</sub>(c)
                </div>
              </div>
            </div>
          </div>

          {/* 关键公式 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              关键公式回顾
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-lime-300 font-medium mb-2">归一化：体积 = 1</div>
                <div className="font-mono text-white text-sm text-center">
                  ∬ f<sub>X₁,X₂</sub>(x₁, x₂) dx₁ dx₂ = 1
                </div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-green-300 font-medium mb-2">边缘 PDF：偏积分</div>
                <div className="font-mono text-white text-sm text-center">
                  f<sub>X₁</sub>(x₁) = ∫ f<sub>X₁,X₂</sub>(x₁, x₂) dx₂
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-lime-50 to-green-50 border-l-4 border-lime-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-lime-800 mb-2">PDF 值 vs 概率</h4>
                <p className="text-lime-900/80 text-sm">
                  f<sub>X₁,X₂</sub>(6.5, 2.0) ≈ 0.02 是<strong>概率密度</strong>，不是概率！
                  要计算概率，必须进行<strong>二重积分</strong>。
                  单点的概率为 0，但概率密度值反映了该处样本的"密集程度"。
                </p>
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

        {/* Section 6.8 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              6.8
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">以鸢尾花数据为例：考虑分类标签</h2>
              <p className="text-slate-500">Iris Data Example: With Classification Labels</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              以鸢尾花分类标签 Y ∈ &#123;C₁, C₂, C₃&#125; 为条件，
              分析<strong className="text-amber-600">条件联合 PDF</strong>
              f<sub>X₁,X₂|Y</sub>(x₁, x₂ | Y = C<sub>i</sub>)。
              每个类别有独立的概率密度曲面。
            </p>
          </div>

          {/* 三个类别 */}
          <div className="bg-gradient-to-br from-amber-100 to-yellow-100 rounded-2xl p-6 mb-10 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4 text-center">⭐ 三个分类标签</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-xl p-4 shadow-sm border-2 border-blue-200">
                <div className="text-center">
                  <div className="text-blue-600 font-bold mb-1">🌸 Setosa (C₁)</div>
                  <div className="text-xs text-blue-500">山鸢尾</div>
                  <div className="text-sm text-slate-600 mt-2">花萼较小、宽</div>
                </div>
              </div>
              <div className="bg-green-50 rounded-xl p-4 shadow-sm border-2 border-green-200">
                <div className="text-center">
                  <div className="text-green-600 font-bold mb-1">🌺 Versicolor (C₂)</div>
                  <div className="text-xs text-green-500">变色鸢尾</div>
                  <div className="text-sm text-slate-600 mt-2">中等大小</div>
                </div>
              </div>
              <div className="bg-orange-50 rounded-xl p-4 shadow-sm border-2 border-orange-200">
                <div className="text-center">
                  <div className="text-orange-600 font-bold mb-1">🌷 Virginica (C₃)</div>
                  <div className="text-xs text-orange-500">维吉尼亚鸢尾</div>
                  <div className="text-sm text-slate-600 mt-2">花萼较大</div>
                </div>
              </div>
            </div>
          </div>

          {/* 条件 PDF 解释 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎯</span>
              条件联合 PDF
            </h3>
            
            <div className="space-y-3">
              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-mono text-amber-700 text-center">
                  f<sub>X₁,X₂|Y</sub>(x₁, x₂ | Y = C<sub>i</sub>)
                </div>
              </div>
              <div className="text-sm text-slate-600">
                <strong>含义：</strong>给定分类标签 Y = C<sub>i</sub>，花萼长度和宽度的联合分布
              </div>
              <div className="text-sm text-slate-600">
                <strong>估计方法：</strong>仅使用该类别的数据进行 KDE
              </div>
              <div className="text-sm text-slate-600">
                <strong>归一化：</strong>每个条件 PDF 曲面与水平面围成的体积 = 1
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <IrisConditionalClassPlay />

          {/* 全概率定理 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🔗</span>
              全概率定理：条件 → 联合
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-medium mb-2">加权求和</div>
                <div className="font-mono text-white text-sm text-center">
                  f<sub>X₁,X₂</sub>(x₁,x₂) = Σ<sub>i</sub> f<sub>X₁,X₂|Y</sub>(x₁,x₂|C<sub>i</sub>) · P(Y=C<sub>i</sub>)
                </div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-yellow-300 font-medium mb-2">先验概率</div>
                <div className="text-sm text-slate-300">
                  P(Y=C₁) = P(Y=C₂) = P(Y=C₃) = 1/3（鸢尾花数据各 50 个样本）
                </div>
              </div>
            </div>
          </div>

          {/* 条件边缘 PDF */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              条件边缘 PDF
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-medium text-amber-700 mb-2">f<sub>X₁|Y</sub>(x₁|Y=C<sub>i</sub>)</div>
                <div className="text-amber-600">
                  给定分类，花萼<strong>长度</strong>的边缘分布<br/>
                  由条件联合 PDF 对 x₂ 偏积分得到
                </div>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="font-medium text-yellow-700 mb-2">f<sub>X₂|Y</sub>(x₂|Y=C<sub>i</sub>)</div>
                <div className="text-yellow-600">
                  给定分类，花萼<strong>宽度</strong>的边缘分布<br/>
                  由条件联合 PDF 对 x₁ 偏积分得到
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">分类与贝叶斯推断</h4>
                <p className="text-amber-900/80 text-sm">
                  已知条件 PDF f(X|Y=C<sub>i</sub>) 和先验 P(Y=C<sub>i</sub>)，
                  可通过<strong>贝叶斯定理</strong>计算后验 P(Y=C<sub>i</sub>|X)，
                  这正是<strong>贝叶斯分类器</strong>的核心思想！
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 rounded-3xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            📝 本章小结
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <h4 className="font-semibold text-sky-700 mb-3">6.1 一元连续</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-sky-500 rounded-full"></span>
                  PDF/CDF
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-teal-700 mb-3">6.2 期望方差</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                  加权积分
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-indigo-700 mb-3">6.3 二元连续</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  体积=概率
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-violet-700 mb-3">6.4 边缘概率</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
                  偏积分
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-orange-700 mb-3">6.5 条件概率</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                  贝叶斯
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-emerald-700 mb-3">6.6 独立性</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  条件=边缘
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lime-700 mb-3">6.7 鸢尾花例</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-lime-500 rounded-full"></span>
                  KDE估计
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-amber-700 mb-3">6.8 分类条件</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  全概率
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch05" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第5章 离散分布
          </Link>
          <Link href="/book5/ch07" className="flex items-center gap-2 text-blue-600 hover:text-blue-500 transition">
            第7章 连续分布
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
