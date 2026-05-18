'use client';

import Link from 'next/link';
import LogarithmicScaleDemo from '@/components/book3/LogarithmicScaleDemo';
import FunctionTransformExplorer from '@/components/book3/FunctionTransformExplorer';

export default function Chapter12() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第12章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">指数函数和对数函数</h1>
          <p className="text-2xl text-emerald-100 mb-2">Exponential and Logarithmic Functions</p>
          <p className="text-emerald-200">指数增长、对数变换与对数刻度</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch11" 
            className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch11 多项式函数</span>
          </Link>
          <Link 
            href="/book3/ch13" 
            className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch13 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-emerald-900 mb-3">📚 本章内容</h2>
          <p className="text-emerald-800 mb-4">
            本章介绍函数的高级主题，包括对数坐标系在数据可视化中的应用、
            函数的平移缩放变换、高斯函数及其在统计学中的应用、
            逻辑函数在分类和增长模型中的重要作用、三角函数的周期性特征，
            以及函数的几何变换原理。
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">12.1</strong>
              <div className="text-sm text-slate-600">对数坐标系</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">12.2</strong>
              <div className="text-sm text-slate-600">函数变换</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">12.3</strong>
              <div className="text-sm text-slate-600">高斯函数：高斯分布之基础</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-pink-700">12.4</strong>
              <div className="text-sm text-slate-600">逻辑函数：在0和1之间取值</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-orange-700">12.5</strong>
              <div className="text-sm text-slate-600">三角函数：周期函数的代表</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-teal-700">12.6</strong>
              <div className="text-sm text-slate-600">函数变换：平移、缩放、对称</div>
            </div>
          </div>
        </div>

        {/* 12.1 对数坐标 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            12.1 对数坐标系
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              对数坐标系通过将坐标轴设置为对数刻度，可以更好地展示指数增长或幂次关系。
              特别适用于观察数据的相对变化和倍数关系。
            </p>
            <div className="grid md:grid-cols-4 gap-3 text-sm">
              <div className="bg-white p-3 rounded">
                <strong className="text-blue-700">线性坐标：</strong>
                <div className="text-xs text-slate-600 mt-1">观察绝对值</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-green-700">x轴对数：</strong>
                <div className="text-xs text-slate-600 mt-1">适合幂函数</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">y轴对数：</strong>
                <div className="text-xs text-slate-600 mt-1">适合指数函数</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-pink-700">双对数：</strong>
                <div className="text-xs text-slate-600 mt-1">幂次关系</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <LogarithmicScaleDemo />
          </div>
        </section>

        {/* 12.2 函数变换 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            12.2 函数变换
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              函数变换包括平移、缩放和对称等操作，是理解函数行为的基础工具。
              这些变换在信号处理、图像处理和数据分析中有广泛应用。
            </p>
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-semibold text-green-700 mb-2">基本变换类型：</div>
              <div className="grid md:grid-cols-3 gap-2 text-xs">
                <div>
                  <strong className="text-blue-700">平移：</strong> f(x) + c, f(x + c)
                </div>
                <div>
                  <strong className="text-green-700">缩放：</strong> c·f(x), f(c·x)
                </div>
                <div>
                  <strong className="text-purple-700">对称：</strong> -f(x), f(-x)
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <FunctionTransformExplorer />
          </div>
        </section>

        {/* 12.3 高斯函数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            12.3 高斯函数：高斯分布之基础
          </h2>

          {/* 复合函数 */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-purple-900 mb-4">复合函数</h3>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-4">
                <strong className="text-purple-700">复合函数</strong>（function composition）通俗地说就是函数套函数。
                是把一个函数的输出数当做另一个函数的输入量为自变量。
              </p>
            </div>
          </div>

          {/* 高斯函数 */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-purple-900 mb-4">高斯函数</h3>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-4">
                自然指数函数套函数等和其他函数构造复合函数。比如，自然指数函数复合一次函数，得到<strong className="text-blue-700">高斯函数</strong>（Gaussian function）：
              </p>
              <div className="bg-white p-4 rounded border-l-4 border-blue-500 mb-4">
                <div className="text-center text-lg">
                  <em>f</em>(<em>x</em>) = exp(−<em>γx</em><sup>2</sup>) 
                  <span className="ml-8 text-slate-500">(10)</span>
                </div>
              </div>
              <p className="text-slate-700 mb-2">
                其中，<em>γ</em>为参数，<em>γ</em> {'>'} 0。高斯函数的定义域是(−∞, ∞)，而值域是 (0, 1]。(10) 
                变出的高斯函数关于 <em>x</em> = 0 对称。
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <p className="text-yellow-900">
                  <strong>⚠ 注意，</strong>各种资源无穷远处是 0，却不到 0。
                </p>
              </div>
              <p className="text-slate-700">
                图 6 (a) 所示为 <em>γ</em> 决定高斯函数的形状。
              </p>
            </div>

            {/* 图 6: 高斯函数和拉普拉斯核函数 */}
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* (a) 高斯函数 */}
                <div>
                  <div className="text-sm font-semibold text-slate-600 mb-3">(a)</div>
                  <svg viewBox="0 0 280 200" className="w-full border border-slate-200 rounded">
                    <defs>
                      <linearGradient id="gaussGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{stopColor: '#ef4444', stopOpacity: 0.3}} />
                        <stop offset="100%" style={{stopColor: '#ef4444', stopOpacity: 0}} />
                      </linearGradient>
                      <linearGradient id="gaussGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{stopColor: '#f97316', stopOpacity: 0.3}} />
                        <stop offset="100%" style={{stopColor: '#f97316', stopOpacity: 0}} />
                      </linearGradient>
                    </defs>
                    
                    {/* Grid */}
                    {[-2, -1, 0, 1, 2].map(x => (
                      <line key={`vg${x}`} x1={140 + x * 50} y1={20} x2={140 + x * 50} y2={180} 
                        stroke="#e2e8f0" strokeWidth="1" />
                    ))}
                    {[0, 0.5, 1, 1.5, 2].map(y => (
                      <line key={`hg${y}`} x1={40} y1={180 - y * 70} x2={240} y2={180 - y * 70} 
                        stroke="#e2e8f0" strokeWidth="1" />
                    ))}
                    
                    {/* Axes */}
                    <line x1={40} y1={180} x2={240} y2={180} stroke="#1e293b" strokeWidth="2" />
                    <line x1={140} y1={20} x2={140} y2={180} stroke="#1e293b" strokeWidth="2" />
                    
                    {/* Axis labels */}
                    <text x="240" y="195" fontSize="12" fill="#64748b" textAnchor="end">x</text>
                    <text x="30" y="25" fontSize="12" fill="#64748b">f(x)</text>
                    
                    {/* Tick labels */}
                    <text x="40" y="195" fontSize="10" fill="#64748b" textAnchor="middle">-2</text>
                    <text x="90" y="195" fontSize="10" fill="#64748b" textAnchor="middle">-1</text>
                    <text x="140" y="195" fontSize="10" fill="#64748b" textAnchor="middle">0</text>
                    <text x="190" y="195" fontSize="10" fill="#64748b" textAnchor="middle">1</text>
                    <text x="240" y="195" fontSize="10" fill="#64748b" textAnchor="middle">2</text>
                    
                    <text x="125" y="183" fontSize="10" fill="#64748b" textAnchor="end">0</text>
                    <text x="125" y="148" fontSize="10" fill="#64748b" textAnchor="end">1</text>
                    <text x="125" y="113" fontSize="10" fill="#64748b" textAnchor="end">2</text>
                    
                    {/* Gaussian curves γ=1 (wider, orange) */}
                    <path d={(() => {
                      const points = [];
                      for (let x = -2; x <= 2; x += 0.05) {
                        const y = Math.exp(-1 * x * x);
                        points.push(`${140 + x * 50},${180 - y * 70}`);
                      }
                      return 'M' + points.join(' L');
                    })()} fill="none" stroke="#f97316" strokeWidth="2.5" />
                    
                    {/* Gaussian curves γ=2 (narrower, red) */}
                    <path d={(() => {
                      const points = [];
                      for (let x = -2; x <= 2; x += 0.05) {
                        const y = Math.exp(-2 * x * x);
                        points.push(`${140 + x * 50},${180 - y * 70}`);
                      }
                      return 'M' + points.join(' L');
                    })()} fill="none" stroke="#ef4444" strokeWidth="2.5" />
                    
                    {/* Legend */}
                    <text x="160" y="40" fontSize="11" fill="#f97316" fontWeight="600">γ = 1</text>
                    <text x="160" y="55" fontSize="11" fill="#ef4444" fontWeight="600">γ = 2</text>
                  </svg>
                </div>

                {/* (b) 拉普拉斯核函数 */}
                <div>
                  <div className="text-sm font-semibold text-slate-600 mb-3">(b)</div>
                  <svg viewBox="0 0 280 200" className="w-full border border-slate-200 rounded">
                    {/* Grid */}
                    {[-2, -1, 0, 1, 2].map(x => (
                      <line key={`vlap${x}`} x1={140 + x * 50} y1={20} x2={140 + x * 50} y2={180} 
                        stroke="#e2e8f0" strokeWidth="1" />
                    ))}
                    {[0, 0.5, 1, 1.5, 2].map(y => (
                      <line key={`hlap${y}`} x1={40} y1={180 - y * 70} x2={240} y2={180 - y * 70} 
                        stroke="#e2e8f0" strokeWidth="1" />
                    ))}
                    
                    {/* Axes */}
                    <line x1={40} y1={180} x2={240} y2={180} stroke="#1e293b" strokeWidth="2" />
                    <line x1={140} y1={20} x2={140} y2={180} stroke="#1e293b" strokeWidth="2" />
                    
                    {/* Axis labels */}
                    <text x="240" y="195" fontSize="12" fill="#64748b" textAnchor="end">x</text>
                    <text x="30" y="25" fontSize="12" fill="#64748b">f(x)</text>
                    
                    {/* Tick labels */}
                    <text x="40" y="195" fontSize="10" fill="#64748b" textAnchor="middle">-2</text>
                    <text x="90" y="195" fontSize="10" fill="#64748b" textAnchor="middle">-1</text>
                    <text x="140" y="195" fontSize="10" fill="#64748b" textAnchor="middle">0</text>
                    <text x="190" y="195" fontSize="10" fill="#64748b" textAnchor="middle">1</text>
                    <text x="240" y="195" fontSize="10" fill="#64748b" textAnchor="middle">2</text>
                    
                    <text x="125" y="183" fontSize="10" fill="#64748b" textAnchor="end">0</text>
                    <text x="125" y="148" fontSize="10" fill="#64748b" textAnchor="end">1</text>
                    <text x="125" y="113" fontSize="10" fill="#64748b" textAnchor="end">2</text>
                    
                    {/* Laplacian kernel curves */}
                    <path d={(() => {
                      const points = [];
                      for (let x = -2; x <= 2; x += 0.05) {
                        const y = Math.exp(-Math.abs(x));
                        points.push(`${140 + x * 50},${180 - y * 70}`);
                      }
                      return 'M' + points.join(' L');
                    })()} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
                    
                    {/* Peak point */}
                    <circle cx="140" cy="110" r="4" fill="#3b82f6" />
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 6. 各种函数和拉普拉斯核函数
              </p>
            </div>

            {/* 最基本的高斯函数 */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
              <h4 className="text-lg font-semibold text-purple-900 mb-3">最基本的高斯函数为：</h4>
              <div className="bg-white p-4 rounded border-l-4 border-purple-500">
                <div className="text-center text-lg">
                  <em>f</em>(<em>x</em>) = exp(−<em>x</em><sup>2</sup>)
                  <span className="ml-8 text-slate-500">(11)</span>
                </div>
              </div>
              <p className="text-slate-700 mt-3">
                如下也是常用的高斯函数的一般形式：
              </p>
            </div>
          </div>

          {/* 拉普拉斯核函数 */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-purple-900 mb-4">拉普拉斯核函数</h3>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-4">
                此外，绝对值函数 |<em>x</em>| 和指数函数的复合，得到的是另一个<strong className="text-blue-700">拉普拉斯核函数</strong>（Laplacian kernel function）：
              </p>
              <div className="bg-white p-4 rounded border-l-4 border-blue-500">
                <div className="text-center text-lg">
                  <em>f</em>(<em>x</em>) = exp(−<em>γ</em>|<em>x</em>|)
                  <span className="ml-8 text-slate-500">(13)</span>
                </div>
              </div>
              <p className="text-slate-700 mt-4">
                图 6 (b) 所示为 <em>γ</em> 决定拉普拉斯核函数的形状。
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
                <p className="text-yellow-900">
                  <strong>⚠ 注意，</strong>图 6 (b) 中拉普拉斯核函数在 <em>x</em> = 0 处有"尖点"，
                  它破坏了函数的平滑。拉普拉斯核函数也经常出现在机器学习一些法宝当中。
                </p>
              </div>
            </div>
          </div>

          {/* 高斯生平 */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg">
              <p className="text-slate-700 mb-6">
                被称作数学王子的高斯，出身贫寒，母亲做过女佣近乎文盲，父亲多半生靠体力讨生活。据说，
                高斯自幼喜欢读书，特别是和数学相关的书籍，渴望学习，热爱知识是他的驱动力，而不是颜如玉、黄金屋。
              </p>
              
              {/* Timeline */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-red-400"></div>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-green-400 rounded-full"></div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <div className="font-bold text-slate-800 mb-2">
                    卡尔·弗里德里希·高斯（Carl Friedrich Gauss）
                  </div>
                  <div className="text-sm text-slate-600 mb-3">
                    德国数学家、物理学家、天文学家 | 1777 - 1855
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                    <div className="bg-white p-2 rounded">● 常被称作"数学王子"</div>
                    <div className="bg-white p-2 rounded">● 在数学的每个领域都上，从关键词</div>
                    <div className="bg-white p-2 rounded">● 等差数列</div>
                    <div className="bg-white p-2 rounded">● 高斯分布</div>
                    <div className="bg-white p-2 rounded">● 最小二乘法</div>
                    <div className="bg-white p-2 rounded">● 高斯消去法</div>
                    <div className="bg-white p-2 rounded">● 高斯过程</div>
                    <div className="bg-white p-2 rounded">● 高斯混合模型</div>
                    <div className="bg-white p-2 rounded">● 高斯判别分析</div>
                    <div className="bg-white p-2 rounded">● 高斯核函数</div>
                  </div>
                </div>

                {/* Timeline events */}
                <div className="relative">
                  <div className="absolute left-0 right-0 top-8 h-0.5 bg-green-300"></div>
                  <div className="grid grid-cols-8 gap-2 relative">
                    {[
                      {decade: '1770s', year: '', event: ''},
                      {decade: '1780s', year: '1785年，法国大革命', event: ''},
                      {decade: '1790s', year: '', event: ''},
                      {decade: '1800s', year: '1804年，拿破仑称帝', event: ''},
                      {decade: '1810s', year: '', event: ''},
                      {decade: '1820s', year: '', event: ''},
                      {decade: '1830s', year: '', event: ''},
                      {decade: '1840s', year: '1856年，第二次鸦片战争', event: ''}
                    ].map((item, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-xs text-slate-500 mb-2">{item.decade}</div>
                        {item.year && (
                          <div className="bg-blue-100 p-2 rounded text-xs mb-2">{item.year}</div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  {/* Key events */}
                  <div className="mt-6 space-y-2 text-xs">
                    <div className="bg-blue-50 p-2 rounded">1776年，《美国独立宣言》签署</div>
                    <div className="bg-blue-50 p-2 rounded">1776年，瓦特改良蒸汽机</div>
                    <div className="bg-blue-50 p-2 rounded">1799年，拿破仑夺权</div>
                    <div className="bg-blue-50 p-2 rounded">1842年，中英签订《南京条约》，英占香港岛</div>
                    <div className="bg-blue-50 p-2 rounded">1840年，中英第一次鸦片战争爆发</div>
                  </div>
                  
                  <div className="mt-4 text-center">
                    <div className="inline-block bg-green-100 px-6 py-2 rounded-full">
                      <span className="font-semibold text-green-800">高斯</span>
                    </div>
                  </div>
                </div>

                <p className="text-center text-sm text-slate-600 mt-6">
                  图 7. 高斯所处时代大事记
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 12.4 逻辑函数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            12.4 逻辑函数：在0和1之间取值
          </h2>

          {/* 逻辑函数定义 */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-4">
                <strong className="text-pink-700">逻辑函数</strong>（logistic function）也可以说作是自然指数函数的复合函数。
                下式为最简单的一元逻辑函数：
              </p>
              <div className="bg-white p-4 rounded border-l-4 border-pink-500">
                <div className="text-center text-lg">
                  <em>f</em>(<em>x</em>) = <span className="inline-block">
                    <span className="block text-center border-b border-slate-400 pb-1">1</span>
                    <span className="block text-center pt-1">1 + exp(−<em>x</em>)</span>
                  </span> = <span className="inline-block">
                    <span className="block text-center border-b border-slate-400 pb-1">exp(<em>x</em>)</span>
                    <span className="block text-center pt-1">1 + exp(<em>x</em>)</span>
                  </span>
                  <span className="ml-8 text-slate-500">(14)</span>
                </div>
              </div>
              <p className="text-slate-700 mt-4">
                更一般的一元逻辑函数形式为：
              </p>
              <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-400 mt-4">
                <div className="text-center text-lg">
                  <em>f</em>(<em>x</em>) = <span className="inline-block">
                    <span className="block text-center border-b border-slate-400 pb-1">1</span>
                    <span className="block text-center pt-1">1 + exp(−(<em>b</em><sub>1</sub> + <em>b</em><sub>2</sub><em>x</em>))</span>
                  </span>
                  <span className="ml-8 text-slate-500">(15)</span>
                </div>
              </div>
              <p className="text-slate-700 mt-4">
                可以明显发现逻辑函数的取值范围在 0 和 1 之间。函数无限接近 0 和 1，却不能达到。如图 8 所示，
                <em>b</em><sub>1</sub> 影响函数的陡峭程度。注意图中 <em>b</em><sub>0</sub> = 0。
              </p>
            </div>

            {/* 图 8: b1影响逻辑函数的陡峭程度 */}
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Left: b1 positive values */}
                <div>
                  <svg viewBox="0 0 300 220" className="w-full border border-slate-200 rounded">
                    {/* Grid */}
                    {[-3, -2, -1, 0, 1, 2, 3].map(x => (
                      <line key={`vl1${x}`} x1={150 + x * 40} y1={20} x2={150 + x * 40} y2={200} 
                        stroke="#e2e8f0" strokeWidth="1" />
                    ))}
                    {[0, 0.2, 0.4, 0.6, 0.8, 1].map(y => (
                      <line key={`hl1${y}`} x1={30} y1={200 - y * 160} x2={270} y2={200 - y * 160} 
                        stroke="#e2e8f0" strokeWidth="1" />
                    ))}
                    
                    {/* Axes */}
                    <line x1={30} y1={200} x2={270} y2={200} stroke="#1e293b" strokeWidth="2" />
                    <line x1={150} y1={20} x2={150} y2={200} stroke="#1e293b" strokeWidth="2" />
                    
                    {/* Logistic curves for different b1 values (positive) */}
                    {[1, 2, 3, 4, 5].map((b1, idx) => {
                      const colors = ['#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'];
                      return (
                        <path key={`log1${b1}`} d={(() => {
                          const points = [];
                          for (let x = -3; x <= 3; x += 0.05) {
                            const y = 1 / (1 + Math.exp(-b1 * x));
                            points.push(`${150 + x * 40},${200 - y * 160}`);
                          }
                          return 'M' + points.join(' L');
                        })()} fill="none" stroke={colors[idx]} strokeWidth="2" />
                      );
                    })}
                    
                    {/* Legend */}
                    <text x="180" y="35" fontSize="10" fill="#3b82f6" fontWeight="600">b₁ = 1</text>
                    <text x="180" y="50" fontSize="10" fill="#60a5fa" fontWeight="600">b₁ = 2</text>
                    <text x="180" y="65" fontSize="10" fill="#93c5fd" fontWeight="600">b₁ = 3</text>
                    <text x="180" y="80" fontSize="10" fill="#bfdbfe" fontWeight="600">b₁ = 4</text>
                    <text x="180" y="95" fontSize="10" fill="#dbeafe" fontWeight="600">b₁ = 5</text>
                    
                    {/* Axis labels */}
                    <text x="270" y="215" fontSize="11" fill="#64748b">x</text>
                    <text x="20" y="25" fontSize="11" fill="#64748b">f(x)</text>
                    <text x="135" y="215" fontSize="9" fill="#64748b">0</text>
                    <text x="20" y="203" fontSize="9" fill="#64748b">0</text>
                    <text x="20" y="43" fontSize="9" fill="#64748b">1.0</text>
                  </svg>
                </div>

                {/* Right: b1 negative values */}
                <div>
                  <svg viewBox="0 0 300 220" className="w-full border border-slate-200 rounded">
                    {/* Grid */}
                    {[-3, -2, -1, 0, 1, 2, 3].map(x => (
                      <line key={`vl2${x}`} x1={150 + x * 40} y1={20} x2={150 + x * 40} y2={200} 
                        stroke="#e2e8f0" strokeWidth="1" />
                    ))}
                    {[0, 0.2, 0.4, 0.6, 0.8, 1].map(y => (
                      <line key={`hl2${y}`} x1={30} y1={200 - y * 160} x2={270} y2={200 - y * 160} 
                        stroke="#e2e8f0" strokeWidth="1" />
                    ))}
                    
                    {/* Axes */}
                    <line x1={30} y1={200} x2={270} y2={200} stroke="#1e293b" strokeWidth="2" />
                    <line x1={150} y1={20} x2={150} y2={200} stroke="#1e293b" strokeWidth="2" />
                    
                    {/* Logistic curves for different b1 values (negative) */}
                    {[-5, -4, -3, -2, -1].map((b1, idx) => {
                      const colors = ['#ef4444', '#f87171', '#fca5a5', '#fecaca', '#fee2e2'];
                      return (
                        <path key={`log2${b1}`} d={(() => {
                          const points = [];
                          for (let x = -3; x <= 3; x += 0.05) {
                            const y = 1 / (1 + Math.exp(-b1 * x));
                            points.push(`${150 + x * 40},${200 - y * 160}`);
                          }
                          return 'M' + points.join(' L');
                        })()} fill="none" stroke={colors[idx]} strokeWidth="2" />
                      );
                    })}
                    
                    {/* Legend */}
                    <text x="35" y="35" fontSize="10" fill="#ef4444" fontWeight="600">b₁ = -5</text>
                    <text x="35" y="50" fontSize="10" fill="#f87171" fontWeight="600">b₁ = -4</text>
                    <text x="35" y="65" fontSize="10" fill="#fca5a5" fontWeight="600">b₁ = -3</text>
                    <text x="35" y="80" fontSize="10" fill="#fecaca" fontWeight="600">b₁ = -2</text>
                    <text x="35" y="95" fontSize="10" fill="#fee2e2" fontWeight="600">b₁ = -1</text>
                    
                    {/* Axis labels */}
                    <text x="270" y="215" fontSize="11" fill="#64748b">x</text>
                    <text x="20" y="25" fontSize="11" fill="#64748b">f(x)</text>
                    <text x="135" y="215" fontSize="9" fill="#64748b">0</text>
                    <text x="20" y="203" fontSize="9" fill="#64748b">0</text>
                    <text x="20" y="43" fontSize="9" fill="#64748b">1.0</text>
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 8. <em>b</em><sub>1</sub> 影响逻辑函数的陡峭程度
              </p>
            </div>
          </div>

          {/* 中心点位置 */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-pink-900 mb-4">中心点位置</h3>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-4">
                下面确定 <em>f</em>(<em>x</em>) = 1/2 位置。令，
              </p>
              <div className="bg-white p-4 rounded border-l-4 border-blue-500 mb-4">
                <div className="text-center text-lg">
                  <em>f</em>(<em>x</em>) = <span className="inline-block">
                    <span className="block text-center border-b border-slate-400 pb-1">1</span>
                    <span className="block text-center pt-1">1 + exp(−(<em>b</em><sub>1</sub> + <em>b</em><sub>2</sub><em>x</em>))</span>
                  </span> = <span className="inline-block">
                    <span className="block text-center border-b border-slate-400 pb-1">1</span>
                    <span className="block text-center pt-1">2</span>
                  </span>
                  <span className="ml-8 text-slate-500">(16)</span>
                </div>
              </div>
              <p className="text-slate-700 mb-4">
                整理得到：
              </p>
              <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-400">
                <div className="text-center text-lg">
                  <em>x</em> = −<span className="inline-block">
                    <span className="block text-center border-b border-slate-400 pb-1"><em>b</em><sub>0</sub></span>
                    <span className="block text-center pt-1"><em>b</em><sub>1</sub></span>
                  </span>
                  <span className="ml-8 text-slate-500">(17)</span>
                </div>
              </div>
              <p className="text-slate-700 mt-4">
                这个点被称作逻辑函数中心所在位置。图 9 中 <em>b</em><sub>1</sub> = 1，
                <em>b</em><sub>0</sub> 决定逻辑函数中心所在位置。
              </p>
            </div>

            {/* 图 9: b0决定逻辑函数中心所在位置 */}
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <svg viewBox="0 0 320 240" className="w-full border border-slate-200 rounded">
                {/* Grid */}
                {[-3, -2, -1, 0, 1, 2, 3].map(x => (
                  <line key={`vb0${x}`} x1={160 + x * 45} y1={20} x2={160 + x * 45} y2={210} 
                    stroke="#e2e8f0" strokeWidth="1" />
                ))}
                {[0, 0.2, 0.4, 0.6, 0.8, 1].map(y => (
                  <line key={`hb0${y}`} x1={25} y1={210 - y * 170} x2={295} y2={210 - y * 170} 
                    stroke="#e2e8f0" strokeWidth="1" />
                ))}
                
                {/* Axes */}
                <line x1={25} y1={210} x2={295} y2={210} stroke="#1e293b" strokeWidth="2" />
                <line x1={160} y1={20} x2={160} y2={210} stroke="#1e293b" strokeWidth="2" />
                
                {/* Horizontal line at y=0.5 */}
                <line x1={25} y1={125} x2={295} y2={125} stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,4" />
                
                {/* Logistic curves for different b0 values */}
                {[{b0: -2, color: '#ef4444'}, {b0: -1, color: '#f97316'}, {b0: 0, color: '#eab308'}, 
                  {b0: 1, color: '#84cc16'}, {b0: 2, color: '#3b82f6'}].map(({b0, color}) => (
                  <path key={`logb0${b0}`} d={(() => {
                    const points = [];
                    for (let x = -3; x <= 3; x += 0.05) {
                      const y = 1 / (1 + Math.exp(-(1 * x + b0)));
                      points.push(`${160 + x * 45},${210 - y * 170}`);
                    }
                    return 'M' + points.join(' L');
                  })()} fill="none" stroke={color} strokeWidth="2.5" />
                ))}
                
                {/* Legend */}
                <text x="220" y="40" fontSize="10" fill="#3b82f6" fontWeight="600">b₀ = 2</text>
                <text x="220" y="55" fontSize="10" fill="#84cc16" fontWeight="600">b₀ = 1</text>
                <text x="220" y="70" fontSize="10" fill="#eab308" fontWeight="600">b₀ = 0</text>
                <text x="220" y="85" fontSize="10" fill="#f97316" fontWeight="600">b₀ = -1</text>
                <text x="220" y="100" fontSize="10" fill="#ef4444" fontWeight="600">b₀ = -2</text>
                
                {/* Axis labels */}
                <text x="295" y="225" fontSize="11" fill="#64748b">x</text>
                <text x="15" y="25" fontSize="11" fill="#64748b">y</text>
                <text x="145" y="225" fontSize="9" fill="#64748b">0</text>
                <text x="15" y="213" fontSize="9" fill="#64748b">0.0</text>
                <text x="15" y="128" fontSize="9" fill="#64748b">0.5</text>
                <text x="15" y="43" fontSize="9" fill="#64748b">1.0</text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 9. <em>b</em><sub>1</sub> = 1时，<em>b</em><sub>0</sub> 决定逻辑函数中心所在位置
              </p>
            </div>
          </div>

          {/* 逻辑回归 */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-pink-900 mb-4">逻辑回归</h3>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-4">
                <strong className="text-green-700">逻辑回归</strong>（logistic regression）建模基于逻辑函数，
                逻辑回归虽然被称作回归模型，但很奇怪。将来第二分类。
              </p>
              <p className="text-slate-700 mb-4">
                上一章我们看到线性回归中输出 y 是连续性，如表10所示，逻辑回归中 y 可以为离散值，
                比如 <strong>0、1</strong>。因此，我们也可以把逻辑函数模型看成一个分类。
                此外，逻辑回归可以看成是线性回归基础上增加了一个非线性连接点。
              </p>

              {/* 图 10: 逻辑回归可以看作二分类 */}
              <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
                <svg viewBox="0 0 320 240" className="w-full border border-slate-200 rounded">
                  {/* Axes */}
                  <line x1={40} y1={120} x2={280} y2={120} stroke="#1e293b" strokeWidth="2" />
                  <line x1={160} y1={20} x2={160} y2={220} stroke="#1e293b" strokeWidth="2" />
                  
                  {/* Horizontal lines at y=0 and y=1 */}
                  <line x1={40} y1={200} x2={280} y2={200} stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,4" />
                  <line x1={40} y1={40} x2={280} y2={40} stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,4" />
                  
                  {/* Logistic curve */}
                  <path d={(() => {
                    const points = [];
                    for (let x = -3; x <= 3; x += 0.05) {
                      const y = 1 / (1 + Math.exp(-2*x));
                      points.push(`${160 + x * 35},${200 - y * 160}`);
                    }
                    return 'M' + points.join(' L');
                  })()} fill="none" stroke="#3b82f6" strokeWidth="3" />
                  
                  {/* Data points at y=0 (red) */}
                  {[-2.5, -2, -1.8, -1.5, -1.2, -1, -0.8].map((x, idx) => (
                    <circle key={`p0${idx}`} cx={160 + x * 35} cy={200} r="5" fill="#ef4444" />
                  ))}
                  
                  {/* Data points at y=1 (blue) */}
                  {[0.8, 1, 1.2, 1.5, 1.8, 2, 2.2, 2.5].map((x, idx) => (
                    <circle key={`p1${idx}`} cx={160 + x * 35} cy={40} r="5" fill="#3b82f6" />
                  ))}
                  
                  {/* Labels */}
                  <text x="280" y="135" fontSize="11" fill="#64748b">x</text>
                  <text x="145" y="25" fontSize="11" fill="#64748b">y</text>
                  <text x="25" y="203" fontSize="10" fill="#ef4444" fontWeight="600">0</text>
                  <text x="25" y="43" fontSize="10" fill="#3b82f6" fontWeight="600">1</text>
                  <text x="145" y="135" fontSize="9" fill="#64748b">0</text>
                </svg>
                <p className="text-center text-sm text-slate-600 mt-4">
                  图 10. 逻辑回归可以看作二分类
                </p>
              </div>
            </div>
          </div>

          {/* 逻辑斯蒂增长 */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-pink-900 mb-4">逻辑斯蒂增长</h3>
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-4">
                自然界和人类社会中，指数增长 <strong className="text-amber-700">J 型增长</strong>（J-shaped growth）
                一般只在一段时间内存在。各种条件会限制增长幅度，比如人口增长不可能一直指数增长保持下去，
                伴随地球的<strong className="text-orange-700">承载能力</strong>（carrying capability）有限。
              </p>
              <p className="text-slate-700 mb-4">
                而逻辑曲线可以用来模拟人口增长的 <strong className="text-green-700">S 型增长曲线</strong>（S-shaped growth curve），
                如图 11 所示。S 型增长曲线中，开始阶段类似指数增长。
              </p>
              <p className="text-slate-700">
                然后，随着种群密度不断增多，受限于有限资源，个体之间对食物、生存空间等资源竞争等越激烈，
                守越越缓。增长逐渐停止，趋向于瓶颈。最后，增长逐渐停止，趋向于瓶颈。
              </p>

              {/* 图 11: 逻辑函数模拟人口增长 */}
              <div className="bg-white p-6 rounded-lg shadow-sm mt-6">
                <svg viewBox="0 0 400 280" className="w-full border border-slate-200 rounded">
                  {/* Grid */}
                  <line x1={40} y1={240} x2={360} y2={240} stroke="#1e293b" strokeWidth="2" />
                  <line x1={40} y1={40} x2={40} y2={240} stroke="#1e293b" strokeWidth="2" />
                  
                  {/* Carrying capacity line */}
                  <line x1={40} y1={60} x2={360} y2={60} stroke="#64748b" strokeWidth="2" strokeDasharray="6,6" />
                  <text x="50" y="55" fontSize="11" fill="#64748b">Carrying capacity</text>
                  
                  {/* S-curve (blue) */}
                  <path d={(() => {
                    const points = [];
                    for (let t = 0; t <= 5; t += 0.05) {
                      const K = 180; // carrying capacity
                      const y = K / (1 + 19 * Math.exp(-1.5 * t));
                      points.push(`${40 + t * 60},${240 - y}`);
                    }
                    return 'M' + points.join(' L');
                  })()} fill="none" stroke="#3b82f6" strokeWidth="3" />
                  
                  {/* Tangent line at inflection point (red) */}
                  <line x1={140} y1={180} x2={260} y2={60} stroke="#ef4444" strokeWidth="2" />
                  
                  {/* Vertical dashed lines */}
                  <line x1={200} y1={60} x2={200} y2={240} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
                  <line x1={260} y1={60} x2={260} y2={240} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
                  <line x1={320} y1={60} x2={320} y2={240} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
                  
                  {/* Labels */}
                  <text x="360" y="255" fontSize="12" fill="#64748b">Time, t</text>
                  <text x="15" y="140" fontSize="11" fill="#64748b" transform="rotate(-90 15 140)">Population</text>
                </svg>
                <p className="text-center text-sm text-slate-600 mt-4">
                  图 11. 逻辑函数模拟人口增长
                </p>
              </div>
            </div>
          </div>

          {/* S型函数 */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-pink-900 mb-4">S型函数</h3>
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-4">
                逻辑函数虽是 <strong className="text-purple-700">S 型函数</strong>（sigmoid function 或 S-shaped function）的一种。
                S 型函数因其函数图像形状类似字母 S 而得名。机器学习和深度学习中，S 型函数经常出现。
              </p>
              <p className="text-slate-700 mb-4">
                常见的 S 型函数还有双曲正切函数 <em>f</em>(<em>x</em>) = tanh(<em>x</em>)、
                反正切函数 <em>f</em>(<em>x</em>) = arctan(<em>x</em>)、误差函数 <em>f</em>(<em>x</em>) = erf(<em>x</em>) 等。
              </p>
              <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-400 mb-4">
                <p className="text-blue-900 text-sm">
                  💡 本书会在第 18 章专门讲多个 S 型函数。
                </p>
              </div>
              <p className="text-slate-700">
                一些代数函数也可以归类为 S 型函数，比如：
              </p>
              <div className="bg-white p-4 rounded border-l-4 border-purple-500 mt-4">
                <div className="text-center text-lg">
                  <em>f</em>(<em>x</em>) = <span className="inline-block">
                    <span className="block text-center border-b border-slate-400 pb-1"><em>x</em></span>
                    <span className="block text-center pt-1">1 + |<em>x</em>|</span>
                  </span>, &nbsp;&nbsp;
                  <em>f</em>(<em>x</em>) = <span className="inline-block">
                    <span className="block text-center border-b border-slate-400 pb-1"><em>x</em></span>
                    <span className="block text-center pt-1">√(1 + <em>x</em><sup>2</sup>)</span>
                  </span>
                  <span className="ml-8 text-slate-500">(18)</span>
                </div>
              </div>

              {/* 图 12: 比较几种常用的 S 型函数曲线 */}
              <div className="bg-white p-6 rounded-lg shadow-sm mt-6">
                <svg viewBox="0 0 600 320" className="w-full border border-slate-200 rounded">
                  {/* Grid */}
                  {[-3, -2, -1, 0, 1, 2, 3].map(x => (
                    <line key={`sg${x}`} x1={300 + x * 80} y1={20} x2={300 + x * 80} y2={280} 
                      stroke="#e2e8f0" strokeWidth="1" />
                  ))}
                  {[-1, -0.5, 0, 0.5, 1].map(y => (
                    <line key={`sgh${y}`} x1={60} y1={150 - y * 120} x2={540} y2={150 - y * 120} 
                      stroke="#e2e8f0" strokeWidth="1" />
                  ))}
                  
                  {/* Axes */}
                  <line x1={60} y1={150} x2={540} y2={150} stroke="#1e293b" strokeWidth="2" />
                  <line x1={300} y1={20} x2={300} y2={280} stroke="#1e293b" strokeWidth="2" />
                  
                  {/* Logistic function: 1/(1+exp(-x)) - shifted to [-1,1] range */}
                  <path d={(() => {
                    const points = [];
                    for (let x = -3; x <= 3; x += 0.05) {
                      const y = 2 / (1 + Math.exp(-x)) - 1;
                      points.push(`${300 + x * 80},${150 - y * 120}`);
                    }
                    return 'M' + points.join(' L');
                  })()} fill="none" stroke="#ec4899" strokeWidth="2.5" />
                  
                  {/* tanh function */}
                  <path d={(() => {
                    const points = [];
                    for (let x = -3; x <= 3; x += 0.05) {
                      const y = Math.tanh(x);
                      points.push(`${300 + x * 80},${150 - y * 120}`);
                    }
                    return 'M' + points.join(' L');
                  })()} fill="none" stroke="#8b5cf6" strokeWidth="2.5" />
                  
                  {/* x/(1+|x|) */}
                  <path d={(() => {
                    const points = [];
                    for (let x = -3; x <= 3; x += 0.05) {
                      const y = x / (1 + Math.abs(x));
                      points.push(`${300 + x * 80},${150 - y * 120}`);
                    }
                    return 'M' + points.join(' L');
                  })()} fill="none" stroke="#10b981" strokeWidth="2.5" />
                  
                  {/* x/sqrt(1+x^2) */}
                  <path d={(() => {
                    const points = [];
                    for (let x = -3; x <= 3; x += 0.05) {
                      const y = x / Math.sqrt(1 + x * x);
                      points.push(`${300 + x * 80},${150 - y * 120}`);
                    }
                    return 'M' + points.join(' L');
                  })()} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                  
                  {/* 2/π * arctan(π/2 * x) */}
                  <path d={(() => {
                    const points = [];
                    for (let x = -3; x <= 3; x += 0.05) {
                      const y = (2 / Math.PI) * Math.atan((Math.PI / 2) * x);
                      points.push(`${300 + x * 80},${150 - y * 120}`);
                    }
                    return 'M' + points.join(' L');
                  })()} fill="none" stroke="#06b6d4" strokeWidth="2.5" />
                  
                  {/* Function labels */}
                  <text x="80" y="80" fontSize="10" fill="#ec4899" fontWeight="500">
                    f(x) = 1/(1+exp(−x)) = exp(x)/(1+exp(x))
                  </text>
                  <text x="80" y="60" fontSize="10" fill="#8b5cf6" fontWeight="500">
                    f(x) = tanh(x) = (exp(x)−exp(−x))/(exp(x)+exp(−x))
                  </text>
                  <text x="350" y="60" fontSize="10" fill="#10b981" fontWeight="500">
                    f(x) = x/(1+|x|)
                  </text>
                  <text x="130" y="220" fontSize="10" fill="#f59e0b" fontWeight="500">
                    f(x) = x/√(1+x²)
                  </text>
                  <text x="100" y="240" fontSize="10" fill="#06b6d4" fontWeight="500">
                    f(x) = (2/π)arctan((π/2)x)
                  </text>
                  
                  {/* Axis labels */}
                  <text x="535" y="165" fontSize="12" fill="#64748b">x</text>
                  <text x="45" y="25" fontSize="12" fill="#64748b">f(x)</text>
                  <text x="285" y="165" fontSize="10" fill="#64748b">0</text>
                  <text x="45" y="33" fontSize="10" fill="#64748b">1</text>
                  <text x="45" y="153" fontSize="10" fill="#64748b">0</text>
                  <text x="40" y="273" fontSize="10" fill="#64748b">-1</text>
                </svg>
                <p className="text-center text-sm text-slate-600 mt-4">
                  图 12. 比较几种常用的 S 型函数曲线形状
                </p>
              </div>
            </div>
          </div>

          {/* tanh()函数 */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-pink-900 mb-4">tanh() 函数</h3>
            <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-6 rounded-lg mb-4">
              <p className="text-slate-700 mb-4">
                在很多机器学习算法中，sigmoid 函数特指 <strong className="text-violet-700">tanh()</strong> 函数。
                给定如下 <strong>tanh()</strong> 函数一般式：
              </p>
              <div className="bg-white p-4 rounded border-l-4 border-violet-500">
                <div className="text-center text-lg">
                  <em>f</em>(<em>x</em>) = tanh(<em>γx</em>)
                  <span className="ml-8 text-slate-500">(20)</span>
                </div>
              </div>
              <p className="text-slate-700 mt-4">
                图 13 所示为 <em>γ</em> 如何影响曲线形状。
              </p>

              {/* 图 13: γ影响双曲正切函数形状 */}
              <div className="bg-white p-6 rounded-lg shadow-sm mt-6">
                <svg viewBox="0 0 400 280" className="w-full border border-slate-200 rounded">
                  {/* Grid */}
                  {[-3, -2, -1, 0, 1, 2, 3].map(x => (
                    <line key={`tanh${x}`} x1={200 + x * 55} y1={20} x2={200 + x * 55} y2={260} 
                      stroke="#e2e8f0" strokeWidth="1" />
                  ))}
                  {[-1, -0.5, 0, 0.5, 1].map(y => (
                    <line key={`tanhy${y}`} x1={35} y1={140 - y * 110} x2={365} y2={140 - y * 110} 
                      stroke="#e2e8f0" strokeWidth="1" />
                  ))}
                  
                  {/* Axes */}
                  <line x1={35} y1={140} x2={365} y2={140} stroke="#1e293b" strokeWidth="2" />
                  <line x1={200} y1={20} x2={200} y2={260} stroke="#1e293b" strokeWidth="2" />
                  
                  {/* tanh curves for different γ values */}
                  {[
                    {gamma: 2, color: '#ef4444'},
                    {gamma: 1.75, color: '#f97316'},
                    {gamma: 1.5, color: '#f59e0b'},
                    {gamma: 1.25, color: '#eab308'},
                    {gamma: 1, color: '#84cc16'},
                    {gamma: 0.75, color: '#22c55e'},
                    {gamma: 0.5, color: '#10b981'},
                    {gamma: 0.25, color: '#14b8a6'}
                  ].map(({gamma, color}) => (
                    <path key={`tanhg${gamma}`} d={(() => {
                      const points = [];
                      for (let x = -3; x <= 3; x += 0.05) {
                        const y = Math.tanh(gamma * x);
                        points.push(`${200 + x * 55},${140 - y * 110}`);
                      }
                      return 'M' + points.join(' L');
                    })()} fill="none" stroke={color} strokeWidth="2.5" />
                  ))}
                  
                  {/* Legend */}
                  <g transform="translate(280, 30)">
                    <text y="0" fontSize="10" fill="#ef4444" fontWeight="600">γ = 2</text>
                    <text y="15" fontSize="10" fill="#f97316" fontWeight="600">γ = 1.75</text>
                    <text y="30" fontSize="10" fill="#f59e0b" fontWeight="600">γ = 1.5</text>
                    <text y="45" fontSize="10" fill="#eab308" fontWeight="600">γ = 1.25</text>
                    <text y="60" fontSize="10" fill="#84cc16" fontWeight="600">γ = 1</text>
                    <text y="75" fontSize="10" fill="#22c55e" fontWeight="600">γ = 0.75</text>
                    <text y="90" fontSize="10" fill="#10b981" fontWeight="600">γ = 0.5</text>
                    <text y="105" fontSize="10" fill="#14b8a6" fontWeight="600">γ = 0.25</text>
                  </g>
                  
                  {/* Axis labels */}
                  <text x="365" y="155" fontSize="12" fill="#64748b">x</text>
                  <text x="185" y="155" fontSize="10" fill="#64748b">0</text>
                  <text x="20" y="33" fontSize="10" fill="#64748b">1.0</text>
                  <text x="20" y="143" fontSize="10" fill="#64748b">0.0</text>
                  <text x="15" y="253" fontSize="10" fill="#64748b">-1.0</text>
                </svg>
                <p className="text-center text-sm text-slate-600 mt-4">
                  图 13. <em>γ</em> 影响双曲正切函数形状
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 12.5 三角函数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-orange-200">
            12.5 三角函数：周期函数的代表
          </h2>
          
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg mb-8">
            <p className="text-slate-700 leading-relaxed">
              本节介绍常用的三角函数。<strong className="text-orange-700">三角函数</strong>（trigonometric function 或 circular function）是一类<strong className="text-orange-700">周期函数</strong>（periodic function）。
            </p>
          </div>

          {/* 正弦函数 */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6">正弦函数</h3>
            
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700 mb-4">
                <strong className="text-blue-700">正弦函数</strong>（sine wave 或 sinusoid）是一种常见的波形。图 14 (a) 所示为如下正弦函数：
              </p>
              <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                <div className="text-center text-lg">
                  <em>y</em> = <em>f</em>(<em>x</em>) = sin(<em>x</em>)
                  <span className="text-slate-500 ml-4">(21)</span>
                </div>
              </div>
              <p className="text-slate-700">
                图 14 (a) 所示正弦函数是关义域为全体实数域。<em>f</em>(<em>x</em>) = sin(<em>x</em>) 函数是<strong className="text-blue-700">奇函数</strong>（odd function），关于原点对称。这个函数的<strong className="text-blue-700">周期</strong>（period）是 <em>T</em> = 2π，函数值域是 [−1, 1]。准确来说，这个周期 <em>T</em> 是最小正周期。
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
              <p className="text-slate-700 mb-4">
                图 14 (a) 所示正弦函数取得最大值 1，对应的 <em>x</em> 为：
              </p>
              <div className="bg-blue-50 p-4 rounded-lg shadow-sm mb-4">
                <div className="text-center text-lg">
                  <em>x</em> = π/2 + 2π<em>n</em>
                  <span className="text-slate-500 ml-4">(22)</span>
                </div>
              </div>
              <p className="text-slate-700 mb-4">
                其中，<em>n</em> 为整数。
              </p>
              <p className="text-slate-700 mb-4">
                正弦函数的极小值为 −1 对应 <em>x</em> 为：
              </p>
              <div className="bg-blue-50 p-4 rounded-lg shadow-sm mb-4">
                <div className="text-center text-lg">
                  <em>x</em> = −π/2 + 2π<em>n</em>
                  <span className="text-slate-500 ml-4">(23)</span>
                </div>
              </div>
              <p className="text-slate-700">
                <code className="bg-slate-100 px-2 py-1 rounded">numpy.sin()</code> 函数可以用来完成正弦计算。
              </p>
            </div>

            {/* Sine wave graph */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
              <svg viewBox="0 0 700 200" className="w-full h-auto">
                {/* Grid */}
                <defs>
                  <pattern id="grid-sine" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="700" height="200" fill="url(#grid-sine)"/>
                
                {/* Axes */}
                <line x1="50" y1="100" x2="650" y2="100" stroke="#94a3b8" strokeWidth="1.5"/>
                <line x1="350" y1="20" x2="350" y2="180" stroke="#94a3b8" strokeWidth="1.5"/>
                
                {/* Period indicator */}
                <line x1="350" y1="30" x2="530" y2="30" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <line x1="530" y1="30" x2="350" y2="30" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <text x="420" y="25" fontSize="14" fill="#64748b" textAnchor="middle">T = 2π</text>
                
                {/* Sine curve */}
                <path d="M 50,100 Q 100,40 150,40 T 250,100 Q 300,160 350,160 T 450,100 Q 500,40 550,40 T 650,100" 
                      fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                
                {/* Shaded period region */}
                <rect x="350" y="20" width="180" height="160" fill="#3b82f6" fillOpacity="0.1"/>
                
                {/* X-axis labels */}
                <text x="200" y="120" fontSize="12" fill="#64748b">−π</text>
                <text x="350" y="120" fontSize="12" fill="#64748b">0</text>
                <text x="495" y="120" fontSize="12" fill="#64748b">π</text>
                <text x="640" y="120" fontSize="12" fill="#64748b">2π</text>
                
                {/* Y-axis labels */}
                <text x="330" y="45" fontSize="12" fill="#64748b">1</text>
                <text x="330" y="105" fontSize="12" fill="#64748b">0</text>
                <text x="325" y="165" fontSize="12" fill="#64748b">−1</text>
                
                {/* Axis labels */}
                <text x="660" y="105" fontSize="14" fill="#64748b">x</text>
                <text x="355" y="15" fontSize="14" fill="#64748b">y</text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 14 (a). 正弦函数 <em>y</em> = sin(<em>x</em>)
              </p>
            </div>
          </div>

          {/* 余弦函数 */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6">余弦函数</h3>
            
            <div className="bg-green-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700 mb-4">
                图 14 (b) 所示为如下<strong className="text-green-700">余弦函数</strong>（cosine function）：
              </p>
              <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                <div className="text-center text-lg">
                  <em>y</em> = <em>f</em>(<em>x</em>) = cos(<em>x</em>)
                  <span className="text-slate-500 ml-4">(24)</span>
                </div>
              </div>
              <p className="text-slate-700">
                图 14 (b) 所示余弦函数是偶函数，关于纵轴对称。<em>y</em> = cos(<em>x</em>) 相当于图 14 (a) 正弦函数水平向左平移 π/2。余弦函数也是周期为 2π 的周期函数。<code className="bg-slate-100 px-2 py-1 rounded">numpy.cos()</code> 函数可以用来完成余弦计算。
              </p>
            </div>

            {/* Cosine wave graph */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
              <svg viewBox="0 0 700 200" className="w-full h-auto">
                {/* Grid */}
                <rect width="700" height="200" fill="url(#grid-sine)"/>
                
                {/* Axes */}
                <line x1="50" y1="100" x2="650" y2="100" stroke="#94a3b8" strokeWidth="1.5"/>
                <line x1="350" y1="20" x2="350" y2="180" stroke="#94a3b8" strokeWidth="1.5"/>
                
                {/* Period indicator */}
                <line x1="350" y1="30" x2="530" y2="30" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <line x1="530" y1="30" x2="350" y2="30" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <text x="420" y="25" fontSize="14" fill="#64748b" textAnchor="middle">T = 2π</text>
                
                {/* Cosine curve - starts at maximum */}
                <path d="M 50,40 Q 100,40 150,100 T 250,160 Q 300,160 350,100 T 450,40 Q 500,40 550,100 T 650,160" 
                      fill="none" stroke="#10b981" strokeWidth="2.5"/>
                
                {/* Shaded period region */}
                <rect x="350" y="20" width="180" height="160" fill="#10b981" fillOpacity="0.1"/>
                
                {/* X-axis labels */}
                <text x="200" y="120" fontSize="12" fill="#64748b">−π</text>
                <text x="350" y="120" fontSize="12" fill="#64748b">0</text>
                <text x="495" y="120" fontSize="12" fill="#64748b">π</text>
                <text x="640" y="120" fontSize="12" fill="#64748b">2π</text>
                
                {/* Y-axis labels */}
                <text x="330" y="45" fontSize="12" fill="#64748b">1</text>
                <text x="330" y="105" fontSize="12" fill="#64748b">0</text>
                <text x="325" y="165" fontSize="12" fill="#64748b">−1</text>
                
                {/* Axis labels */}
                <text x="660" y="105" fontSize="14" fill="#64748b">x</text>
                <text x="355" y="15" fontSize="14" fill="#64748b">y</text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 14 (b). 余弦函数 <em>y</em> = cos(<em>x</em>)
              </p>
            </div>
          </div>

          {/* 六个三角函数总结表 */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6">六个三角函数总结</h3>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700">
                表 3 总结了六个常用三角函数图像及性质。
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white shadow-md rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                    <th className="border border-slate-300 px-4 py-3 text-left">函数</th>
                    <th className="border border-slate-300 px-4 py-3 text-left">性质</th>
                    <th className="border border-slate-300 px-4 py-3 text-center">图像特征</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-blue-50">
                    <td className="border border-slate-300 px-4 py-3">
                      <div className="font-semibold text-blue-700">正弦 (sine)</div>
                      <div className="text-sm"><em>y</em> = sin(<em>x</em>)</div>
                      <div className="text-xs text-slate-600 mt-1">numpy.sin()</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">
                      <div>定义域：整个实数集</div>
                      <div>值域：[−1, 1]</div>
                      <div>最小正周期：2π</div>
                      <div>奇函数，图像关于原点对称</div>
                      <div>极大值为 1，极小值为 −1</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-center">
                      <div className="text-sm text-slate-600">周期波动，过原点</div>
                    </td>
                  </tr>
                  <tr className="hover:bg-green-50">
                    <td className="border border-slate-300 px-4 py-3">
                      <div className="font-semibold text-green-700">余弦 (cosine)</div>
                      <div className="text-sm"><em>y</em> = cos(<em>x</em>)</div>
                      <div className="text-xs text-slate-600 mt-1">numpy.cos()</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">
                      <div>定义域：整个实数集</div>
                      <div>值域：[−1, 1]</div>
                      <div>最小正周期：2π</div>
                      <div>偶函数，图像关于 <em>y</em> 轴对称</div>
                      <div>极大值为 1，极小值为 −1</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-center">
                      <div className="text-sm text-slate-600">周期波动，从最大值开始</div>
                    </td>
                  </tr>
                  <tr className="hover:bg-purple-50">
                    <td className="border border-slate-300 px-4 py-3">
                      <div className="font-semibold text-purple-700">正切 (tangent)</div>
                      <div className="text-sm"><em>y</em> = tan(<em>x</em>)</div>
                      <div className="text-xs text-slate-600 mt-1">numpy.tan()</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">
                      <div>定义域：{'{x | x ≠ kπ + π/2, k ∈ ℤ}'}</div>
                      <div>值域：整个实数集</div>
                      <div>最小正周期：π</div>
                      <div>奇函数，图像关于原点对称</div>
                      <div>不存在极值</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-center">
                      <div className="text-sm text-slate-600">有垂直渐近线</div>
                    </td>
                  </tr>
                  <tr className="hover:bg-pink-50">
                    <td className="border border-slate-300 px-4 py-3">
                      <div className="font-semibold text-pink-700">余切 (cotangent)</div>
                      <div className="text-sm"><em>y</em> = cot(<em>x</em>)</div>
                      <div className="text-xs text-slate-600 mt-1">1/numpy.tan()</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">
                      <div>定义域：{'{x | x ≠ kπ, k ∈ ℤ}'}</div>
                      <div>值域：整个实数集</div>
                      <div>最小正周期：π</div>
                      <div>奇函数，图像关于原点对称</div>
                      <div>不存在极值</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-center">
                      <div className="text-sm text-slate-600">有垂直渐近线</div>
                    </td>
                  </tr>
                  <tr className="hover:bg-orange-50">
                    <td className="border border-slate-300 px-4 py-3">
                      <div className="font-semibold text-orange-700">正割 (secant)</div>
                      <div className="text-sm"><em>y</em> = sec(<em>x</em>)</div>
                      <div className="text-xs text-slate-600 mt-1">1/numpy.cos()</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">
                      <div>定义域：{'{x | x ≠ kπ + π/2, k ∈ ℤ}'}</div>
                      <div>值域：| sec(x) | ≥ 1</div>
                      <div>最小正周期：2π</div>
                      <div>偶函数，图像关于 <em>y</em> 轴对称</div>
                      <div>不存在极值</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-center">
                      <div className="text-sm text-slate-600">U型曲线，有渐近线</div>
                    </td>
                  </tr>
                  <tr className="hover:bg-indigo-50">
                    <td className="border border-slate-300 px-4 py-3">
                      <div className="font-semibold text-indigo-700">余割 (cosecant)</div>
                      <div className="text-sm"><em>y</em> = csc(<em>x</em>)</div>
                      <div className="text-xs text-slate-600 mt-1">1/numpy.sin()</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">
                      <div>定义域：{'{x | x ≠ kπ, k ∈ ℤ}'}</div>
                      <div>值域：| csc(x) | ≥ 1</div>
                      <div>最小正周期：2π</div>
                      <div>奇函数，图像关于原点对称</div>
                      <div>不存在极值</div>
                    </td>
                    <td className="border border-slate-300 px-4 py-3 text-center">
                      <div className="text-sm text-slate-600">U型曲线，有渐近线</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 用英文读三角函数 */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6">用英文读三角函数</h3>
            
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700">
                表 4 给出了用英文读三角函数的方法。
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white shadow-md rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                    <th className="border border-slate-300 px-4 py-3 text-left">数学表达</th>
                    <th className="border border-slate-300 px-4 py-3 text-left">英文表达</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-cyan-50">
                    <td className="border border-slate-300 px-4 py-3">sin <em>θ</em> + <em>x</em></td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">Sine of theta, that quantity plus x.</td>
                  </tr>
                  <tr className="hover:bg-blue-50">
                    <td className="border border-slate-300 px-4 py-3">sin (<em>θ</em> + <em>ω</em>)</td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">
                      <div>Sine of sum theta plus omega.</div>
                      <div className="text-slate-600">Sine of the quantity theta plus omega.</div>
                    </td>
                  </tr>
                  <tr className="hover:bg-cyan-50">
                    <td className="border border-slate-300 px-4 py-3">sin (<em>θ</em>) · <em>x</em></td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">Sine theta times x.</td>
                  </tr>
                  <tr className="hover:bg-blue-50">
                    <td className="border border-slate-300 px-4 py-3">sin (<em>θω</em>)</td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">Sine of the product theta time omega.</td>
                  </tr>
                  <tr className="hover:bg-cyan-50">
                    <td className="border border-slate-300 px-4 py-3">(sin <em>θ</em>²) · <em>x</em></td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">Sine of theta squared, that quantity times x.</td>
                  </tr>
                  <tr className="hover:bg-blue-50">
                    <td className="border border-slate-300 px-4 py-3">(sin² <em>θ</em>) · <em>x</em></td>
                    <td className="border border-slate-300 px-4 py-3 text-sm">Sine squared of theta, that quantity times x.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 12.6 函数变换 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            12.6 函数变换：平移、缩放、对称
          </h2>
          
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-8">
            <p className="text-slate-700 leading-relaxed">
              本章最后利用高斯函数和大家探讨函数变换。常见的函数变换有三种：平移、缩放和对称。
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <p className="text-slate-700 mb-4">
              给定某个函数 <em>y</em> = <em>f</em>(<em>x</em>) 解析式为：
            </p>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-center text-lg">
                <em>f</em>(<em>x</em>) = 2 exp(−(<em>x</em> − 1)²)
                <span className="text-slate-500 ml-4">(25)</span>
              </div>
            </div>
          </div>

          {/* 平移 */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6">平移</h3>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700 mb-4">
                如图 15 所示，相对 <em>y</em> = <em>f</em>(<em>x</em>)，<em>f</em>(<em>x</em>) + <em>c</em> <strong className="text-blue-700">竖直向上平移</strong> <em>c</em> 单位（vertical shift up by <em>c</em> units）；<em>f</em>(<em>x</em>) − <em>c</em> 将原函数<strong className="text-blue-700">竖直向下平移</strong> <em>c</em> 单位（vertical shift down by <em>c</em> units）。
              </p>
            </div>

            {/* 垂直平移图 */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                {/* f(x) + 2 向上平移 */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    {/* Grid */}
                    <defs>
                      <pattern id="grid-vshift" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve centered at x=1 */}
                    <path d="M 30,150 Q 80,145 130,120 Q 155,90 175,70 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* Shifted function f(x) + 2 - red curve */}
                    <path d="M 30,110 Q 80,105 130,80 Q 155,50 175,30 Q 195,10 220,20 Q 250,35 280,60 Q 305,80 320,100" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Arrow showing shift */}
                    <defs>
                      <marker id="arrowhead-up" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                        <polygon points="0 0, 10 5, 0 10" fill="#64748b"/>
                      </marker>
                    </defs>
                    <line x1="260" y1="90" x2="260" y1="50" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead-up)"/>
                    
                    {/* Labels */}
                    <text x="265" y="75" fontSize="14" fill="#64748b">+2</text>
                    <text x="230" y="90" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="220" y="40" fontSize="14" fill="#ef4444">f(x) + 2</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                    <text x="155" y="165" fontSize="11" fill="#64748b">−2</text>
                    <text x="173" y="165" fontSize="11" fill="#64748b">0</text>
                    <text x="235" y="165" fontSize="11" fill="#64748b">4</text>
                    <text x="160" y="155" fontSize="11" fill="#64748b">−2</text>
                    <text x="160" y="90" fontSize="11" fill="#64748b">2</text>
                    <text x="160" y="30" fontSize="11" fill="#64748b">4</text>
                  </svg>
                </div>
                
                {/* f(x) - 2 向下平移 */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve */}
                    <path d="M 30,150 Q 80,145 130,120 Q 155,90 175,70 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* Shifted function f(x) - 2 - red curve */}
                    <path d="M 30,190 Q 80,185 130,160 Q 155,130 175,110 Q 195,90 220,100 Q 250,115 280,140 Q 305,160 320,180" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Arrow showing shift */}
                    <line x1="260" y1="90" x2="260" y2="130" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead-up)"/>
                    
                    {/* Labels */}
                    <text x="265" y="115" fontSize="14" fill="#64748b">−2</text>
                    <text x="230" y="90" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="220" y="130" fontSize="14" fill="#ef4444">f(x) − 2</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 15. 原函数 <em>y</em> = <em>f</em>(<em>x</em>) 上下平移
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700 mb-4">
                如图 16 所示，相对 <em>y</em> = <em>f</em>(<em>x</em>)，<em>f</em>(<em>x</em> + <em>c</em>) <strong className="text-purple-700">相当于函数向左平移</strong> <em>c</em> 单位（horizontal shift left by <em>c</em> units），<em>c</em> &gt; 0；<em>f</em>(<em>x</em> − <em>c</em>) <strong className="text-purple-700">相对原函数向右平移</strong> <em>c</em> 单位（horizontal shift right by <em>c</em> units）。
              </p>
              <div className="bg-red-100 border-l-4 border-red-500 p-4 rounded">
                <p className="text-red-800 font-semibold flex items-start gap-2">
                  <span className="text-xl">⚠</span>
                  <span>注意，水平平移不影响函数图像和横轴色调的面积。</span>
                </p>
              </div>
            </div>

            {/* 水平平移图 */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                {/* f(x + 3) 向左平移 */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve centered at x≈175 */}
                    <path d="M 30,150 Q 80,145 130,120 Q 155,90 175,70 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* Shifted function f(x + 3) - red curve, shifted left */}
                    <path d="M 30,130 Q 60,100 90,70 Q 110,50 125,60 Q 145,75 170,100 Q 200,130 230,145 Q 270,150 320,150" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Arrow showing shift */}
                    <line x1="175" y1="70" x2="125" y2="60" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead-up)"/>
                    
                    {/* Labels */}
                    <text x="135" y="50" fontSize="14" fill="#64748b">←</text>
                    <text x="230" y="90" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="100" y="90" fontSize="14" fill="#ef4444">f(x + 3)</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                  </svg>
                </div>
                
                {/* f(x - 1) 向右平移 */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve */}
                    <path d="M 30,150 Q 80,145 130,120 Q 155,90 175,70 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* Shifted function f(x - 1) - red curve, shifted right */}
                    <path d="M 60,150 Q 110,145 160,120 Q 185,90 205,70 Q 225,50 250,60 Q 280,75 305,95 Q 320,108 320,108" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Arrow showing shift */}
                    <line x1="175" y1="70" x2="205" y2="70" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead-up)"/>
                    
                    {/* Labels */}
                    <text x="195" y="60" fontSize="14" fill="#64748b">→</text>
                    <text x="135" y="90" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="230" y="90" fontSize="14" fill="#ef4444">f(x − 1)</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 16. 原函数 <em>y</em> = <em>f</em>(<em>x</em>) 左右平移
              </p>
            </div>
          </div>

          {/* 缩放 */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6">缩放</h3>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700 mb-4">
                如图 17 所示，相对 <em>y</em> = <em>f</em>(<em>x</em>)，<em>c</em>·<em>f</em>(<em>x</em>) 相当于函数<strong className="text-green-700">竖直方向缩放</strong>（vertical scaling）。<em>c</em> &gt; 1 时，<em>c</em>·<em>f</em>(<em>x</em>) <strong className="text-green-700">竖直方向拉伸</strong>（vertical stretch）；0 &lt; <em>c</em> &lt; 1 时，<em>c</em>·<em>f</em>(<em>x</em>) <strong className="text-green-700">竖直方向压缩</strong>（vertical compression）。
              </p>
              <div className="bg-amber-100 border-l-4 border-amber-500 p-4 rounded">
                <p className="text-amber-800 font-semibold flex items-start gap-2">
                  <span className="text-xl">⚠</span>
                  <span>注意，这种几何变换会比例缩放面积。</span>
                </p>
              </div>
            </div>

            {/* 垂直缩放图 */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                {/* 2f(x) 拉伸 */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve */}
                    <path d="M 30,150 Q 80,145 130,120 Q 155,90 175,70 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* Stretched function 2f(x) - red curve */}
                    <path d="M 30,150 Q 80,140 130,90 Q 155,30 175,10 Q 195,0 220,20 Q 250,50 280,80 Q 305,110 320,130" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Arrow showing stretch */}
                    <line x1="175" y1="70" x2="175" y2="30" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead-up)"/>
                    
                    {/* Labels */}
                    <text x="180" y="55" fontSize="14" fill="#64748b">×2</text>
                    <text x="230" y="90" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="215" y="30" fontSize="14" fill="#ef4444">2f(x)</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                  </svg>
                </div>
                
                {/* 0.5f(x) 压缩 */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve */}
                    <path d="M 30,150 Q 80,145 130,120 Q 155,90 175,70 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* Compressed function 0.5f(x) - red curve */}
                    <path d="M 30,150 Q 80,147 130,135 Q 155,120 175,110 Q 195,100 220,105 Q 250,112 280,125 Q 305,135 320,145" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Arrow showing compression */}
                    <line x1="175" y1="70" x2="175" y2="100" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead-up)"/>
                    
                    {/* Labels */}
                    <text x="180" y="90" fontSize="14" fill="#64748b">×0.5</text>
                    <text x="195" y="65" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="185" y="125" fontSize="14" fill="#ef4444">0.5f(x)</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 17. 原函数 <em>y</em> = <em>f</em>(<em>x</em>) 竖直方向伸缩
              </p>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700 mb-4">
                如图 18 所示，相对 <em>y</em> = <em>f</em>(<em>x</em>)，<em>f</em>(<em>cx</em>) 相当于函数<strong className="text-indigo-700">水平方向伸缩</strong>（horizontal scaling）。<em>c</em> &gt; 1 时，<strong className="text-indigo-700">水平方向压缩</strong>（horizontal compression）；0 &lt; <em>c</em> &lt; 1 时，<strong className="text-indigo-700">水平方向拉伸</strong>（horizontal stretch）。面积比例缩放比例为 1/<em>c</em>。
              </p>
              <p className="text-slate-700">
                如图 19 所示，相对于 <em>f</em>(<em>x</em>)，<em>c</em>·<em>f</em>(<em>cx</em>) 面积不变。
              </p>
            </div>

            {/* 水平缩放图 */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* f(2x) 压缩 */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve */}
                    <path d="M 30,150 Q 80,145 130,120 Q 155,90 175,70 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* Compressed function f(2x) - red curve */}
                    <path d="M 80,150 Q 105,145 130,120 Q 145,90 155,70 Q 165,50 180,60 Q 200,75 220,100 Q 240,120 260,140 Q 280,148 300,150" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Labels */}
                    <text x="230" y="90" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="170" y="90" fontSize="14" fill="#ef4444">f(2x)</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                  </svg>
                </div>
                
                {/* f(0.5x) 拉伸 */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve */}
                    <path d="M 30,150 Q 80,145 130,120 Q 155,90 175,70 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* Stretched function f(0.5x) - red curve */}
                    <path d="M 30,148 Q 50,145 80,120 Q 120,90 155,70 Q 190,50 240,60 Q 280,75 310,95 Q 320,103 320,103" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Labels */}
                    <text x="195" y="65" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="240" y="85" fontSize="14" fill="#ef4444">f(0.5x)</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mb-8">
                图 18. 原函数 <em>y</em> = <em>f</em>(<em>x</em>) 水平方向伸缩
              </p>

              {/* 面积不变的水平竖直同时缩放 */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* 2f(2x) */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve */}
                    <path d="M 30,150 Q 80,145 130,120 Q 155,90 175,70 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* 2f(2x) - red curve: narrower and taller */}
                    <path d="M 80,150 Q 105,140 130,90 Q 145,30 155,10 Q 165,0 180,20 Q 200,50 220,80 Q 240,110 260,130 Q 280,143 300,150" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Labels */}
                    <text x="230" y="90" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="165" y="30" fontSize="14" fill="#ef4444">2f(2x)</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                  </svg>
                </div>
                
                {/* 0.5f(0.5x) */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve */}
                    <path d="M 30,150 Q 80,145 130,120 Q 155,90 175,70 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* 0.5f(0.5x) - red curve: wider and shorter */}
                    <path d="M 30,150 Q 50,147 80,135 Q 120,120 155,110 Q 190,100 240,105 Q 280,112 310,122 Q 320,127 320,127" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Labels */}
                    <text x="195" y="65" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="240" y="125" fontSize="14" fill="#ef4444">0.5f(0.5x)</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 19. 原函数 <em>y</em> = <em>f</em>(<em>x</em>) 水平方向、竖直方向同时伸缩
              </p>
            </div>
          </div>

          {/* 对称 */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6">对称</h3>
            
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700">
                如图 20 所示，相对 <em>y</em> = <em>f</em>(<em>x</em>)，−<em>f</em>(<em>x</em>) 相当于函数<strong className="text-pink-700">关于 <em>y</em> 轴对称</strong>（reflection about <em>y</em> axis）。−<em>f</em>(<em>x</em>) 相当于函数<strong className="text-pink-700">关于 <em>x</em> 轴对称</strong>（reflection about <em>x</em> axis）。而 <em>f</em>(<em>x</em>) 和−<em>f</em>(−<em>x</em>) <strong className="text-pink-700">关于原点对称</strong>。
              </p>
            </div>

            {/* 对称变换图 */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                {/* 关于y轴和x轴对称 */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve */}
                    <path d="M 130,150 Q 155,130 175,90 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* -f(x) - red curve: reflection about x-axis */}
                    <path d="M 130,150 Q 155,170 175,210 Q 195,250 220,240 Q 250,225 280,200 Q 305,180 320,160" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* f(-x) - green curve: reflection about y-axis */}
                    <path d="M 30,140 Q 60,120 90,100 Q 115,75 140,60 Q 160,50 175,90 Q 195,130 220,150" 
                          fill="none" stroke="#10b981" strokeWidth="2.5"/>
                    
                    {/* -f(-x) - purple curve */}
                    <path d="M 30,160 Q 60,180 90,200 Q 115,225 140,240 Q 160,250 175,210 Q 195,170 220,150" 
                          fill="none" stroke="#8b5cf6" strokeWidth="2.5"/>
                    
                    {/* Labels */}
                    <text x="265" y="95" fontSize="13" fill="#3b82f6">f(x)</text>
                    <text x="265" y="205" fontSize="13" fill="#ef4444">−f(x)</text>
                    <text x="80" y="95" fontSize="13" fill="#10b981">f(−x)</text>
                    <text x="70" y="205" fontSize="13" fill="#8b5cf6">−f(−x)</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                    <text x="173" y="165" fontSize="11" fill="#64748b">0</text>
                  </svg>
                </div>
                
                {/* 对称关系说明 */}
                <div>
                  <svg viewBox="0 0 350 300" className="w-full h-auto">
                    <rect width="350" height="300" fill="url(#grid-vshift)"/>
                    
                    {/* Axes */}
                    <line x1="30" y1="150" x2="320" y2="150" stroke="#1e293b" strokeWidth="2"/>
                    <line x1="175" y1="20" x2="175" y2="280" stroke="#1e293b" strokeWidth="2"/>
                    
                    {/* Original function f(x) - blue curve on right */}
                    <path d="M 175,90 Q 195,50 220,60 Q 250,75 280,100 Q 305,120 320,140" 
                          fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    
                    {/* -f(x) - red curve below */}
                    <path d="M 175,210 Q 195,250 220,240 Q 250,225 280,200 Q 305,180 320,160" 
                          fill="none" stroke="#ef4444" strokeWidth="2.5"/>
                    
                    {/* Labels */}
                    <text x="285" y="95" fontSize="14" fill="#3b82f6">f(x)</text>
                    <text x="285" y="205" fontSize="14" fill="#ef4444">−f(x)</text>
                    
                    {/* Axis labels */}
                    <text x="325" y="155" fontSize="12" fill="#64748b">x</text>
                    <text x="180" y="15" fontSize="12" fill="#64748b">y</text>
                    <text x="173" y="165" fontSize="11" fill="#64748b">0</text>
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 20. 原函数 <em>y</em> = <em>f</em>(<em>x</em>) 关于横轴、纵轴对称
              </p>
            </div>
          </div>

          {/* 高斯分布的变换 */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6">从高斯函数到高斯分布</h3>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700 mb-4">
                一元高斯分布的概率密度函数表达式如下：
              </p>
              <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                <div className="text-center text-lg">
                  <em>p</em>(<em>x</em>) = (1 / (<em>σ</em>√(2π))) exp(−(1/2)(((<em>x</em> − <em>μ</em>) / <em>σ</em>)²))
                  <span className="text-slate-500 ml-4">(26)</span>
                </div>
              </div>
              <p className="text-slate-700">
                其中，<em>μ</em> 为均值，<em>σ</em> 为标准差。
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
              <p className="text-slate-700 mb-4">
                高斯分布的概率密度函数数学形式可以通过这些几何变换理解。
              </p>
              <p className="text-slate-700 mb-4">
                观察式 (26) 中括号部分存在两个函数变换——横轴缩放 (<em>σ</em>)、横轴平移 (<em>μ</em>)。令：
              </p>
              <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                <div className="text-center text-lg">
                  <em>z</em> = (<em>x</em> − <em>μ</em>) / <em>σ</em>
                  <span className="text-slate-500 ml-4">(27)</span>
                </div>
              </div>
              <p className="text-slate-700 mb-4">
                将 (27) 代入 (26)，变型得到：
              </p>
              <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                <div className="text-center text-lg">
                  <em>f</em>(<em>x</em>) = (1 / (<em>σ</em>√(2π))) exp(−<em>z</em>² / 2)
                  <span className="text-slate-500 ml-4">(28)</span>
                </div>
              </div>
              <p className="text-slate-700">
                (28) 中分母 <em>σ</em>√(2π)，还到竖直方向缩放作用，保证曲线下方面积为 1。理解这步需要换变量积分知识，图 21 所示为以上三步几何变换。
              </p>
            </div>

            {/* 高斯变换示意图 */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <svg viewBox="0 0 700 400" className="w-full h-auto">
                {/* Gaussian function (top left) */}
                <g>
                  <text x="100" y="30" fontSize="14" fill="#64748b" textAnchor="middle">Gaussian function</text>
                  <line x1="30" y1="120" x2="170" y2="120" stroke="#1e293b" strokeWidth="1.5"/>
                  <line x1="100" y1="50" x2="100" y2="150" stroke="#1e293b" strokeWidth="1.5"/>
                  <path d="M 40,118 Q 60,100 80,75 Q 90,60 100,50 Q 110,60 120,75 Q 140,100 160,118" 
                        fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                </g>
                
                {/* Arrow down: Horizontal scaling */}
                <g>
                  <path d="M 100,160 L 100,190" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead-up)"/>
                  <text x="120" y="180" fontSize="12" fill="#64748b">Horizontal scaling</text>
                </g>
                
                {/* After horizontal scaling (bottom left) */}
                <g>
                  <line x1="30" y1="280" x2="170" y2="280" stroke="#1e293b" strokeWidth="1.5"/>
                  <line x1="100" y1="210" x2="100" y2="310" stroke="#1e293b" strokeWidth="1.5"/>
                  <path d="M 50,278 Q 70,250 85,220 Q 92,205 100,200 Q 108,205 115,220 Q 130,250 150,278" 
                        fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                </g>
                
                {/* Arrow right: Horizontal shift */}
                <g>
                  <path d="M 180,245 L 230,245" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead-up)"/>
                  <text x="190" y="235" fontSize="12" fill="#64748b">Horizontal shift</text>
                </g>
                
                {/* After horizontal shift (bottom middle) */}
                <g>
                  <line x1="240" y1="280" x2="380" y2="280" stroke="#1e293b" strokeWidth="1.5"/>
                  <line x1="310" y1="210" x2="310" y2="310" stroke="#1e293b" strokeWidth="1.5"/>
                  <path d="M 260,278 Q 280,250 295,220 Q 302,205 310,200 Q 318,205 325,220 Q 340,250 360,278" 
                        fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                  <line x1="310" y1="200" x2="310" y2="280" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3,3"/>
                </g>
                
                {/* Arrow right: Vertical scaling */}
                <g>
                  <path d="M 390,245 L 440,120" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead-up)"/>
                  <text x="400" y="180" fontSize="12" fill="#10b981">Vertical scaling</text>
                </g>
                
                {/* Gaussian PDF (top right) */}
                <g>
                  <text x="560" y="30" fontSize="14" fill="#64748b" textAnchor="middle">Gaussian PDF</text>
                  <text x="620" y="55" fontSize="11" fill="#ef4444">Area = 1</text>
                  <line x1="490" y1="120" x2="630" y2="120" stroke="#1e293b" strokeWidth="1.5"/>
                  <line x1="560" y1="50" x2="560" y2="150" stroke="#1e293b" strokeWidth="1.5"/>
                  <path d="M 500,118 Q 520,105 540,85 Q 550,70 560,60 Q 570,70 580,85 Q 600,105 620,118" 
                        fill="#3b82f6" fillOpacity="0.2" stroke="#3b82f6" strokeWidth="2.5"/>
                  <line x1="560" y1="60" x2="560" y2="120" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3,3"/>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">
                图 21. 高斯函数三步几何变换
              </p>
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-emerald-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📉</div>
                <div className="font-semibold text-blue-900">对数坐标</div>
                <div className="text-xs text-slate-600 mt-2">相对变化与倍数关系</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔄</div>
                <div className="font-semibold text-green-900">函数变换</div>
                <div className="text-xs text-slate-600 mt-2">平移、缩放、对称</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📊</div>
                <div className="font-semibold text-purple-900">高斯函数</div>
                <div className="text-xs text-slate-600 mt-2">钟形曲线与正态分布</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📈</div>
                <div className="font-semibold text-pink-900">逻辑函数</div>
                <div className="text-xs text-slate-600 mt-2">S型曲线与分类模型</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">〰️</div>
                <div className="font-semibold text-orange-900">三角函数</div>
                <div className="text-xs text-slate-600 mt-2">周期函数与波动</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔀</div>
                <div className="font-semibold text-teal-900">几何变换</div>
                <div className="text-xs text-slate-600 mt-2">平移缩放与对称</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>对数坐标系中，指数函数在y轴对数下呈直线，幂函数在双对数下呈直线</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>垂直平移 f(x) + c 使函数沿 y 轴移动 c 个单位</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>水平平移 f(x + c) 使函数沿 x 轴移动 -c 个单位（注意方向相反）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>垂直缩放 c·f(x) 在 y 方向拉伸或压缩 c 倍</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">▸</span>
                  <span>水平缩放 f(c·x) 在 x 方向拉伸或压缩 1/c 倍（注意是倒数）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">▸</span>
                  <span>对称变换：-f(x) 关于 x 轴对称，f(-x) 关于 y 轴对称</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-violet-600 mt-1">▸</span>
                  <span>高斯函数 f(x) = exp(−γx²) 是关于原点对称的钟形曲线，是正态分布的基础</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-1">▸</span>
                  <span>拉普拉斯核函数 f(x) = exp(−γ|x|) 在 x = 0 处有尖点，但仍是对称函数</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-fuchsia-600 mt-1">▸</span>
                  <span>逻辑函数取值范围在 (0, 1) 之间，形成 S 型曲线，广泛用于分类和增长建模</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-1">▸</span>
                  <span>S 型函数（sigmoid）包括逻辑函数、tanh、arctan等，在机器学习中作为激活函数</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">▸</span>
                  <span>正弦函数 sin(x) 和余弦函数 cos(x) 是周期为 2π 的周期函数，值域为 [−1, 1]</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 mt-1">▸</span>
                  <span>六个三角函数包括 sin、cos、tan、cot、sec、csc，分为奇函数和偶函数</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">▸</span>
                  <span>函数的几何变换：垂直平移 f(x) ± c、水平平移 f(x ± c)、垂直缩放 c·f(x)、水平缩放 f(c·x)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-600 mt-1">▸</span>
                  <span>对称变换：−f(x) 关于 x 轴对称，f(−x) 关于 y 轴对称，−f(−x) 关于原点对称</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lime-600 mt-1">▸</span>
                  <span>高斯分布可通过水平缩放、水平平移、垂直缩放三步几何变换从高斯函数得到</span>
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
                <strong className="text-blue-700">科学计数</strong>
                <p className="text-sm text-slate-600 mt-2">
                  对数坐标适合展示跨多个数量级的数据，如地震强度、星球亮度等。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">信号处理</strong>
                <p className="text-sm text-slate-600 mt-2">
                  函数变换用于信号的时移、缩放和调制，是数字信号处理的基础。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">数据分析</strong>
                <p className="text-sm text-slate-600 mt-2">
                  通过对数变换将指数增长的数据线性化，便于回归分析和模式识别。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-pink-700">图像处理</strong>
                <p className="text-sm text-slate-600 mt-2">
                  函数变换应用于图像的平移、缩放、翻转等几何变换操作。
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch11" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch11 多项式函数
          </Link>
          <Link 
            href="/book3/ch13" 
            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch13 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
