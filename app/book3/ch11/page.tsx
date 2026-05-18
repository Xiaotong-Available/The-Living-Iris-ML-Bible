'use client';

import Link from 'next/link';
import LinearFunctionExplorer from '@/components/book3/LinearFunctionExplorer';
import QuadraticFunctionExplorer from '@/components/book3/QuadraticFunctionExplorer';
import PolynomialFunctionGallery from '@/components/book3/PolynomialFunctionGallery';

export default function Chapter11() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-violet-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-violet-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第11章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">多项式函数</h1>
          <p className="text-2xl text-violet-100 mb-2">Polynomial Functions</p>
          <p className="text-violet-200">一次、二次、三次函数及其参数</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch10" 
            className="text-violet-600 hover:text-violet-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch10 函数</span>
          </Link>
          <Link 
            href="/book3/ch12" 
            className="text-violet-600 hover:text-violet-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch12 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-violet-50 to-purple-50 border-l-4 border-violet-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-violet-900 mb-3">📚 本章内容</h2>
          <p className="text-violet-800 mb-4">
            本章系统地介绍多项式函数的性质和图形特征，包括一元线性函数的斜率和截距、
            二次函数的开口和平移、以及一至三次函数的典型形状。
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">11.1</strong>
              <div className="text-sm text-slate-600">一元线性函数</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">11.2</strong>
              <div className="text-sm text-slate-600">二次函数</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">11.3</strong>
              <div className="text-sm text-slate-600">多项式函数图库</div>
            </div>
          </div>
        </div>

        {/* 11.1 一元线性函数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            11.1 一元线性函数：斜率与截距
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              一元线性函数的一般形式为 y = w₁·x + b，其中 w₁ 是斜率，b 是截距。
              斜率决定直线的倾斜程度，截距决定直线与y轴的交点。
            </p>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white p-3 rounded">
                <strong className="text-blue-700">正斜率:</strong>
                <div className="text-xs text-slate-600 mt-1">y = w₁·x (w₁ {'>'} 0)</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-red-700">负斜率:</strong>
                <div className="text-xs text-slate-600 mt-1">y = w₁·x (w₁ {'<'} 0)</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-green-700">正截距:</strong>
                <div className="text-xs text-slate-600 mt-1">y = x + b</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">负截距:</strong>
                <div className="text-xs text-slate-600 mt-1">y = -x + b</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <LinearFunctionExplorer />
          </div>
        </section>

        {/* 11.2 二次函数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            11.2 二次函数：开口与平移
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              二次函数的标准形式为 f(x) = a(x-h)² + k，其图像为抛物线。
              参数a控制开口方向和宽窄，(h,k)是抛物线的顶点坐标。
            </p>
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-center text-green-700 mb-3">
                f(x) = a(x - h)² + k
              </div>
              <div className="grid md:grid-cols-4 gap-2 text-xs">
                <div>
                  <strong className="text-blue-700">a {'>'} 0:</strong> 开口向上
                </div>
                <div>
                  <strong className="text-red-700">a {'<'} 0:</strong> 开口向下
                </div>
                <div>
                  <strong className="text-green-700">h:</strong> 水平平移
                </div>
                <div>
                  <strong className="text-purple-700">k:</strong> 垂直平移
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <QuadraticFunctionExplorer />
          </div>
        </section>

        {/* 11.3 多项式函数图库 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            11.3 多项式函数图库
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              从一次到三次函数，随着次数的增加，函数图像的复杂度逐渐提高。
              一次函数是直线，二次函数是抛物线，三次函数呈S形曲线。
            </p>
            <div className="grid md:grid-cols-3 gap-3 text-sm">
              <div className="bg-white p-3 rounded">
                <strong className="text-blue-700">一次函数：</strong>
                <div className="text-xs text-slate-600 mt-1">直线，有固定斜率</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-green-700">二次函数：</strong>
                <div className="text-xs text-slate-600 mt-1">抛物线，有顶点</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">三次函数：</strong>
                <div className="text-xs text-slate-600 mt-1">S形曲线，有拐点</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <PolynomialFunctionGallery />
          </div>
        </section>

        {/* 11.4 多项式函数：从叠加角度来看 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-orange-200">
            11.4 多项式函数：从叠加角度来看
          </h2>
          
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-orange-700">多项式函数</strong> (polynomial function) 相当于一次和二次函数的推广，具体形式如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-lg">
                y = f(x) = a<sub>K</sub>x<sup>K</sup> + a<sub>K-1</sub>x<sup>K-1</sup> + ... + a<sub>2</sub>x<sup>2</sup> + a<sub>1</sub>x + a<sub>0</sub> = Σ<sub>i=0</sub><sup>K</sup> a<sub>i</sub>x<sup>i</sup> <span className="ml-4 text-slate-500">(8)</span>
              </div>
            </div>
            <p className="text-slate-700">
              其中，最高次项系数 a<sub>K</sub> 不为 0，K 为最高次项次数。
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              图 15 几幅分图分别展示常数函数、一次到五次函数图像。可以这样理解，任何五次多项式函数都是通过这些基函数叠加而成。
            </p>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { func: 'f(x) = 1', type: 'constant' },
                { func: 'f(x) = x', type: 'linear' },
                { func: 'f(x) = x²', type: 'quadratic' },
                { func: 'f(x) = x³', type: 'cubic' },
                { func: 'f(x) = x⁴', type: 'quartic' },
                { func: 'f(x) = x⁵', type: 'quintic' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg">
                  <div className="text-center mb-2 font-mono text-sm">{item.func}</div>
                  <svg viewBox="-120 -120 240 240" className="w-full h-32">
                    <line x1="-120" y1="0" x2="120" y2="0" stroke="#ddd" strokeWidth="1"/>
                    <line x1="0" y1="-120" x2="0" y2="120" stroke="#ddd" strokeWidth="1"/>
                    {idx === 0 && <line x1="-120" y1="-50" x2="120" y2="-50" stroke="#3b82f6" strokeWidth="2" fill="none"/>}
                    {idx === 1 && <line x1="-100" y1="100" x2="100" y2="-100" stroke="#3b82f6" strokeWidth="2" fill="none"/>}
                    {idx === 2 && <path d="M -100,100 Q 0,-100 100,100" stroke="#3b82f6" strokeWidth="2" fill="none"/>}
                    {idx === 3 && <path d="M -100,-80 C -50,80 50,-80 100,80" stroke="#3b82f6" strokeWidth="2" fill="none"/>}
                    {idx === 4 && <path d="M -100,100 C -50,-100 -10,10 0,-100 C 10,10 50,-100 100,100" stroke="#3b82f6" strokeWidth="2" fill="none"/>}
                    {idx === 5 && <path d="M -100,-100 C -60,60 -40,-40 0,0 C 40,40 60,-60 100,100" stroke="#3b82f6" strokeWidth="2" fill="none"/>}
                  </svg>
                </div>
              ))}
            </div>
            <div className="text-center text-sm text-slate-600">图 15. 常数函数到五次函数</div>
          </div>

          <div className="bg-green-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-green-900 mb-4">三次函数示例</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-green-700">三次函数</strong> (cubic function) 的形式为：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-lg">
                y = f(x) = a<sub>3</sub>x<sup>3</sup> + a<sub>2</sub>x<sup>2</sup> + a<sub>1</sub>x + a<sub>0</sub>
              </div>
            </div>
            
            <p className="text-slate-700 mb-4">举两个三次函数的例子：</p>
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center">
                <div>y = f(x) = x³ - x</div>
                <div className="mt-2">y = f(x) = -x³ + x</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-center mb-2 text-sm font-semibold">(a) y = x³ - x</div>
                <svg viewBox="-2.5 -2.5 5 5" className="w-full h-48 border">
                  <defs>
                    <pattern id="grid1" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
                      <path d="M 0.5 0 L 0 0 0 0.5" fill="none" stroke="#e0e0e0" strokeWidth="0.01"/>
                    </pattern>
                  </defs>
                  <rect x="-2.5" y="-2.5" width="5" height="5" fill="url(#grid1)"/>
                  <line x1="-2.5" y1="0" x2="2.5" y2="0" stroke="#666" strokeWidth="0.02"/>
                  <line x1="0" y1="-2.5" x2="0" y2="2.5" stroke="#666" strokeWidth="0.02"/>
                  <path d="M -2,-6 Q -1.5,0.4 -1,0.2 T -0.5,0.5 T 0,0 T 0.5,-0.5 T 1,-0.2 Q 1.5,-0.4 2,6" 
                        stroke="#3b82f6" strokeWidth="0.08" fill="none" transform="scale(1, -1)"/>
                </svg>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-center mb-2 text-sm font-semibold">(b) y = -x³ + x</div>
                <svg viewBox="-2.5 -2.5 5 5" className="w-full h-48 border">
                  <defs>
                    <pattern id="grid2" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
                      <path d="M 0.5 0 L 0 0 0 0.5" fill="none" stroke="#e0e0e0" strokeWidth="0.01"/>
                    </pattern>
                  </defs>
                  <rect x="-2.5" y="-2.5" width="5" height="5" fill="url(#grid2)"/>
                  <line x1="-2.5" y1="0" x2="2.5" y2="0" stroke="#666" strokeWidth="0.02"/>
                  <line x1="0" y1="-2.5" x2="0" y2="2.5" stroke="#666" strokeWidth="0.02"/>
                  <path d="M -2,6 Q -1.5,-0.4 -1,-0.2 T -0.5,-0.5 T 0,0 T 0.5,0.5 T 1,0.2 Q 1.5,0.4 2,-6" 
                        stroke="#3b82f6" strokeWidth="0.08" fill="none" transform="scale(1, -1)"/>
                </svg>
              </div>
            </div>
            <div className="text-center text-sm text-slate-600 mb-4">图 16. 两个三次函数</div>

            <p className="text-slate-700 mb-4">
              这两个三次函数可以看做是 x³ 和 x 经过加减运算合成，如图 17 所示。
            </p>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="grid grid-cols-5 gap-2 items-center mb-6">
                <div className="text-center">
                  <div className="font-mono text-xs mb-2">f(x) = x³ - x</div>
                  <svg viewBox="-1.5 -1.5 3 3" className="w-full h-20">
                    <rect x="-1.5" y="-1.5" width="3" height="3" fill="#f9f9f9"/>
                    <line x1="-1.5" y1="0" x2="1.5" y2="0" stroke="#ddd" strokeWidth="0.02"/>
                    <line x1="0" y1="-1.5" x2="0" y2="1.5" stroke="#ddd" strokeWidth="0.02"/>
                    <path d="M -1.2,-1.2 Q -0.5,0.3 0,0 Q 0.5,-0.3 1.2,1.2" stroke="#3b82f6" strokeWidth="0.06" fill="none" transform="scale(1,-1)"/>
                  </svg>
                </div>
                <div className="flex justify-center items-center">
                  <div className="w-6 h-6 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold">=</div>
                </div>
                <div className="text-center">
                  <div className="font-mono text-xs mb-2">f(x) = x³</div>
                  <svg viewBox="-1.5 -1.5 3 3" className="w-full h-20">
                    <rect x="-1.5" y="-1.5" width="3" height="3" fill="#f9f9f9"/>
                    <line x1="-1.5" y1="0" x2="1.5" y2="0" stroke="#ddd" strokeWidth="0.02"/>
                    <line x1="0" y1="-1.5" x2="0" y2="1.5" stroke="#ddd" strokeWidth="0.02"/>
                    <path d="M -1.2,-1.2 C -0.5,0.5 0.5,-0.5 1.2,1.2" stroke="#3b82f6" strokeWidth="0.06" fill="none" transform="scale(1,-1)"/>
                  </svg>
                </div>
                <div className="flex justify-center items-center">
                  <div className="w-6 h-6 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold">+</div>
                </div>
                <div className="text-center">
                  <div className="font-mono text-xs mb-2">f(x) = -x</div>
                  <svg viewBox="-1.5 -1.5 3 3" className="w-full h-20">
                    <rect x="-1.5" y="-1.5" width="3" height="3" fill="#f9f9f9"/>
                    <line x1="-1.5" y1="0" x2="1.5" y2="0" stroke="#ddd" strokeWidth="0.02"/>
                    <line x1="0" y1="-1.5" x2="0" y2="1.5" stroke="#ddd" strokeWidth="0.02"/>
                    <line x1="-1.2" y1="-1.2" x2="1.2" y2="1.2" stroke="#3b82f6" strokeWidth="0.06" transform="scale(1,-1)"/>
                  </svg>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2 items-center">
                <div className="text-center">
                  <div className="font-mono text-xs mb-2">f(x) = -x³ + x</div>
                  <svg viewBox="-1.5 -1.5 3 3" className="w-full h-20">
                    <rect x="-1.5" y="-1.5" width="3" height="3" fill="#f9f9f9"/>
                    <line x1="-1.5" y1="0" x2="1.5" y2="0" stroke="#ddd" strokeWidth="0.02"/>
                    <line x1="0" y1="-1.5" x2="0" y2="1.5" stroke="#ddd" strokeWidth="0.02"/>
                    <path d="M -1.2,1.2 Q -0.5,-0.3 0,0 Q 0.5,0.3 1.2,-1.2" stroke="#3b82f6" strokeWidth="0.06" fill="none" transform="scale(1,-1)"/>
                  </svg>
                </div>
                <div className="flex justify-center items-center">
                  <div className="w-6 h-6 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold">=</div>
                </div>
                <div className="text-center">
                  <div className="font-mono text-xs mb-2">f(x) = -x³</div>
                  <svg viewBox="-1.5 -1.5 3 3" className="w-full h-20">
                    <rect x="-1.5" y="-1.5" width="3" height="3" fill="#f9f9f9"/>
                    <line x1="-1.5" y1="0" x2="1.5" y2="0" stroke="#ddd" strokeWidth="0.02"/>
                    <line x1="0" y1="-1.5" x2="0" y2="1.5" stroke="#ddd" strokeWidth="0.02"/>
                    <path d="M -1.2,1.2 C -0.5,-0.5 0.5,0.5 1.2,-1.2" stroke="#3b82f6" strokeWidth="0.06" fill="none" transform="scale(1,-1)"/>
                  </svg>
                </div>
                <div className="flex justify-center items-center">
                  <div className="w-6 h-6 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold">+</div>
                </div>
                <div className="text-center">
                  <div className="font-mono text-xs mb-2">f(x) = x</div>
                  <svg viewBox="-1.5 -1.5 3 3" className="w-full h-20">
                    <rect x="-1.5" y="-1.5" width="3" height="3" fill="#f9f9f9"/>
                    <line x1="-1.5" y1="0" x2="1.5" y2="0" stroke="#ddd" strokeWidth="0.02"/>
                    <line x1="0" y1="-1.5" x2="0" y2="1.5" stroke="#ddd" strokeWidth="0.02"/>
                    <line x1="-1.2" y1="1.2" x2="1.2" y2="-1.2" stroke="#3b82f6" strokeWidth="0.06" transform="scale(1,-1)"/>
                  </svg>
                </div>
              </div>
              <div className="text-center text-sm text-slate-600 mt-4">图 17. 函数叠加得到三次函数</div>
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded-lg mb-6 border-l-4 border-red-500">
            <div className="flex items-start gap-3">
              <div className="text-2xl">⚠️</div>
              <div>
                <h3 className="text-xl font-bold text-red-900 mb-3">过拟合问题</h3>
                <p className="text-slate-700 mb-4">
                  多项式回归中，提高拟合阶数可以达到对数据更精确的拟合；但是，当阶数过高时，容易产生<strong className="text-red-700">过度拟合 (overfitting)</strong> 问题。
                </p>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-center mb-2 text-sm font-semibold">合理拟合</div>
                    <svg viewBox="0 0 300 200" className="w-full border">
                      <line x1="30" y1="170" x2="270" y2="170" stroke="#999" strokeWidth="1"/>
                      <line x1="30" y1="170" x2="30" y2="30" stroke="#999" strokeWidth="1"/>
                      {[
                        [60,120], [80,100], [100,95], [120,85], [140,80], [160,85], [180,95], [200,110], [220,130], [240,150]
                      ].map(([x, y], i) => (
                        <circle key={i} cx={x} cy={y} r="3" fill="#3b82f6" opacity="0.7"/>
                      ))}
                      <path d="M 50,130 C 90,110 120,70 150,75 S 210,100 250,135" stroke="#10b981" strokeWidth="2" fill="none"/>
                    </svg>
                  </div>

                  <div className="bg-white p-4 rounded-lg border-2 border-red-300">
                    <div className="text-center mb-2 text-sm font-semibold text-red-700">过拟合现象</div>
                    <svg viewBox="0 0 300 200" className="w-full border">
                      <line x1="30" y1="170" x2="270" y2="170" stroke="#999" strokeWidth="1"/>
                      <line x1="30" y1="170" x2="30" y2="30" stroke="#999" strokeWidth="1"/>
                      {[
                        [60,120], [80,100], [100,95], [120,85], [140,80], [160,85], [180,95], [200,110], [220,130], [240,150]
                      ].map(([x, y], i) => (
                        <circle key={i} cx={x} cy={y} r="3" fill="#3b82f6" opacity="0.7"/>
                      ))}
                      <path d="M 50,122 L 60,120 L 80,100 L 100,95 L 120,85 L 140,80 L 160,85 L 180,95 L 200,110 L 220,130 L 240,150 L 250,165" 
                            stroke="#ef4444" strokeWidth="2" fill="none"/>
                    </svg>
                  </div>
                </div>
                <div className="text-center text-sm text-slate-600 mt-4">图 18. 多项式回归的拟合效果对比</div>

                <div className="mt-4 p-4 bg-yellow-50 rounded border-l-4 border-yellow-500">
                  <p className="text-slate-700 text-sm">
                    💡 使用过于复杂的模型会导致过拟合现象。过拟合的模型在训练数据上表现很好，但在预测新样本数据时，往往结果较差。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11.5 幂函数：底数为自变量 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            11.5 幂函数：底数为自变量
          </h2>
          
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-pink-700">幂函数</strong> (power function) 是形如下式的函数：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-lg">
                f(x) = k · x<sup>p</sup>
              </div>
            </div>
            <p className="text-slate-700">
              其中，自变量 x 为<strong className="text-pink-700">底数 (base)</strong>，p 为<strong className="text-pink-700">指数 (exponent 或 power)</strong>。
              幂就是一个数和它自己相乘的积，比如 x² 是二次幂，x³ 是三次幂。
            </p>
          </div>

          {/* 常用幂函数表格 */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
            <div className="bg-gradient-to-r from-pink-100 to-rose-100 p-4">
              <h3 className="text-lg font-bold text-slate-800">表 1. 常用幂函数</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">函数类型</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">表达式</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">图像</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: '常数函数', formula: 'f(x) = 1 = x⁰', type: 'horizontal' },
                    { name: '恒等函数', formula: 'f(x) = x = x¹', type: 'linear' },
                    { name: '平方函数', formula: 'f(x) = x²', type: 'quadratic' },
                    { name: '立方函数', formula: 'f(x) = x³', type: 'cubic' },
                    { name: '反比例函数', formula: 'f(x) = 1/x = x⁻¹, x≠0', type: 'reciprocal' },
                    { name: '反比例平方函数', formula: 'f(x) = 1/x² = x⁻², x≠0', type: 'reciprocal2' }
                  ].map((item, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                      <td className="px-4 py-3 text-sm text-slate-700">{item.name}</td>
                      <td className="px-4 py-3 font-mono text-sm">{item.formula}</td>
                      <td className="px-4 py-3">
                        <svg viewBox="-60 -60 120 120" className="w-32 h-20 mx-auto">
                          <line x1="-60" y1="0" x2="60" y2="0" stroke="#ddd" strokeWidth="1"/>
                          <line x1="0" y1="-60" x2="0" y2="60" stroke="#ddd" strokeWidth="1"/>
                          {item.type === 'horizontal' && <line x1="-60" y1="-20" x2="60" y2="-20" stroke="#ec4899" strokeWidth="2"/>}
                          {item.type === 'linear' && <line x1="-50" y1="50" x2="50" y2="-50" stroke="#ec4899" strokeWidth="2"/>}
                          {item.type === 'quadratic' && <path d="M -50,50 Q 0,-50 50,50" stroke="#ec4899" strokeWidth="2" fill="none"/>}
                          {item.type === 'cubic' && <path d="M -50,-40 C -25,30 25,-30 50,40" stroke="#ec4899" strokeWidth="2" fill="none"/>}
                          {item.type === 'reciprocal' && (
                            <>
                              <path d="M -50,-10 Q -20,-25 -5,-50" stroke="#ec4899" strokeWidth="2" fill="none"/>
                              <path d="M 5,50 Q 20,25 50,10" stroke="#ec4899" strokeWidth="2" fill="none"/>
                            </>
                          )}
                          {item.type === 'reciprocal2' && (
                            <>
                              <path d="M -50,-3 Q -15,-20 -3,-50" stroke="#ec4899" strokeWidth="2" fill="none"/>
                              <path d="M 3,50 Q 15,20 50,3" stroke="#ec4899" strokeWidth="2" fill="none"/>
                            </>
                          )}
                        </svg>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 平方根和立方根函数 */}
          <div className="bg-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-purple-900 mb-4">平方根函数和立方根函数</h3>
            
            <div className="mb-6">
              <p className="text-slate-700 mb-3">
                <strong className="text-purple-700">平方根函数</strong> (square root function)：
              </p>
              <div className="bg-white p-4 rounded-lg mb-3">
                <div className="font-mono text-center text-lg">
                  y = f(x) = √x = x<sup>1/2</sup>, x ≥ 0
                </div>
              </div>
              <p className="text-slate-700 text-sm mb-2">
                ⚠️ 注意：函数定义域 x ≥ 0（非负实数），函数值域也是非负实数。
              </p>
            </div>

            <div className="mb-6">
              <p className="text-slate-700 mb-3">
                <strong className="text-indigo-700">立方根函数</strong> (cubic root function)：
              </p>
              <div className="bg-white p-4 rounded-lg mb-3">
                <div className="font-mono text-center text-lg">
                  y = f(x) = ∛x = x<sup>1/3</sup>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-center mb-2 font-semibold">(a) 平方根与平方函数</div>
                <svg viewBox="-0.5 -0.5 4 4" className="w-full h-64 border">
                  <defs>
                    <pattern id="grid-sqrt" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
                      <path d="M 0.5 0 L 0 0 0 0.5" fill="none" stroke="#f0f0f0" strokeWidth="0.01"/>
                    </pattern>
                  </defs>
                  <rect x="-0.5" y="-0.5" width="4" height="4" fill="url(#grid-sqrt)"/>
                  <line x1="-0.5" y1="0" x2="3.5" y2="0" stroke="#999" strokeWidth="0.02"/>
                  <line x1="0" y1="-0.5" x2="0" y2="3.5" stroke="#999" strokeWidth="0.02"/>
                  
                  {/* 平方根函数 (红色) */}
                  <path d="M 0,0 Q 0.5,0.7 1,1 Q 1.5,1.22 2,1.41 Q 2.5,1.58 3,1.73" 
                        stroke="#ef4444" strokeWidth="0.08" fill="none" transform="scale(1,-1) translate(0,-3.5)"/>
                  <text x="2.5" y="2.2" fontSize="0.2" fill="#ef4444" transform="scale(1,-1) translate(0,-3.5)">√x</text>
                  
                  {/* 二次函数 (蓝色) */}
                  <path d="M 0,0 Q 0.7,0.5 1,1 Q 1.22,1.5 1.41,2 Q 1.58,2.5 1.73,3" 
                        stroke="#3b82f6" strokeWidth="0.08" fill="none" transform="scale(1,-1) translate(0,-3.5)"/>
                  <text x="1.2" y="3.2" fontSize="0.2" fill="#3b82f6" transform="scale(1,-1) translate(0,-3.5)">x²</text>
                  
                  <text x="3.2" y="-0.15" fontSize="0.15" fill="#666" transform="scale(1,-1) translate(0,-3.5)">x</text>
                  <text x="0.1" y="3.3" fontSize="0.15" fill="#666" transform="scale(1,-1) translate(0,-3.5)">y</text>
                </svg>
              </div>

              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-center mb-2 font-semibold">(b) 立方根与立方函数</div>
                <svg viewBox="-2.2 -2.2 4.4 4.4" className="w-full h-64 border">
                  <defs>
                    <pattern id="grid-cbrt" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
                      <path d="M 0.5 0 L 0 0 0 0.5" fill="none" stroke="#f0f0f0" strokeWidth="0.01"/>
                    </pattern>
                  </defs>
                  <rect x="-2.2" y="-2.2" width="4.4" height="4.4" fill="url(#grid-cbrt)"/>
                  <line x1="-2.2" y1="0" x2="2.2" y2="0" stroke="#999" strokeWidth="0.02"/>
                  <line x1="0" y1="-2.2" x2="0" y2="2.2" stroke="#999" strokeWidth="0.02"/>
                  
                  {/* 立方函数 (蓝色) */}
                  <path d="M -2,-1.6 C -1,-0.6 -0.5,-0.25 0,0 C 0.5,0.25 1,0.6 2,1.6" 
                        stroke="#3b82f6" strokeWidth="0.08" fill="none" transform="scale(1,-1)"/>
                  <text x="1.2" y="-1.5" fontSize="0.2" fill="#3b82f6" transform="scale(1,-1)">x³</text>
                  
                  {/* 立方根函数 (红色) */}
                  <path d="M -2,-1.6 C -1,-0.6 -0.5,-0.25 0,0 C 0.25,0.5 0.6,1 1.6,2" 
                        stroke="#ef4444" strokeWidth="0.08" fill="none" transform="scale(1,-1) rotate(90) scale(-1,1)"/>
                  <text x="-1.8" y="1.3" fontSize="0.2" fill="#ef4444" transform="scale(1,-1)">∛x</text>
                  
                  <text x="2" y="-0.15" fontSize="0.15" fill="#666" transform="scale(1,-1)">x</text>
                  <text x="0.1" y="2" fontSize="0.15" fill="#666" transform="scale(1,-1)">y</text>
                </svg>
              </div>
            </div>
            <div className="text-center text-sm text-slate-600 mb-6">图 19. 平方根和立方根函数</div>
          </div>

          {/* 幂函数的奇偶性 */}
          <div className="bg-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-blue-900 mb-4">幂函数的奇偶性</h3>
            
            <p className="text-slate-700 mb-4">
              当 p 为偶数时，幂函数为偶函数，图像关于 y 轴对称；
              当 p 为奇数时，幂函数为奇函数，图像关于原点对称。
            </p>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-center mb-2 text-sm font-semibold">(a) p 为偶数 - 偶函数</div>
                <svg viewBox="-2.2 -0.5 4.4 2.5" className="w-full h-48 border">
                  <line x1="-2.2" y1="0" x2="2.2" y2="0" stroke="#999" strokeWidth="0.02"/>
                  <line x1="0" y1="-0.5" x2="0" y2="2" stroke="#999" strokeWidth="0.02"/>
                  {[2, 4, 6].map((p, idx) => {
                    const colors = ['#3b82f6', '#10b981', '#f59e0b'];
                    const points = [];
                    for (let x = -1.5; x <= 1.5; x += 0.1) {
                      const y = Math.pow(Math.abs(x), p);
                      if (y <= 2) points.push(`${x},${y}`);
                    }
                    return (
                      <polyline key={p} 
                            points={points.join(' ')}
                            stroke={colors[idx]} 
                            strokeWidth="0.06" 
                            fill="none"
                            transform="scale(1,-1) translate(0,-2)"/>
                    );
                  })}
                  <text x="1.5" y="0.5" fontSize="0.15" fill="#3b82f6" transform="scale(1,-1) translate(0,-2)">x²</text>
                  <text x="1.2" y="1.2" fontSize="0.15" fill="#10b981" transform="scale(1,-1) translate(0,-2)">x⁴</text>
                  <text x="0.9" y="1.7" fontSize="0.15" fill="#f59e0b" transform="scale(1,-1) translate(0,-2)">x⁶</text>
                </svg>
              </div>

              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-center mb-2 text-sm font-semibold">(b) p 为奇数 - 奇函数</div>
                <svg viewBox="-2.2 -2.2 4.4 4.4" className="w-full h-48 border">
                  <line x1="-2.2" y1="0" x2="2.2" y2="0" stroke="#999" strokeWidth="0.02"/>
                  <line x1="0" y1="-2.2" x2="0" y2="2.2" stroke="#999" strokeWidth="0.02"/>
                  {[1, 3, 5].map((p, idx) => {
                    const colors = ['#3b82f6', '#10b981', '#f59e0b'];
                    const points = [];
                    for (let x = -1.5; x <= 1.5; x += 0.1) {
                      const y = Math.pow(x, p);
                      if (Math.abs(y) <= 2.2) points.push(`${x},${y}`);
                    }
                    return (
                      <polyline key={p}
                            points={points.join(' ')}
                            stroke={colors[idx]}
                            strokeWidth="0.06"
                            fill="none"
                            transform="scale(1,-1)"/>
                    );
                  })}
                  <text x="1.2" y="-1.3" fontSize="0.15" fill="#3b82f6" transform="scale(1,-1)">x</text>
                  <text x="1.0" y="-1.7" fontSize="0.15" fill="#10b981" transform="scale(1,-1)">x³</text>
                  <text x="0.8" y="-2.0" fontSize="0.15" fill="#f59e0b" transform="scale(1,-1)">x⁵</text>
                </svg>
              </div>
            </div>
            <div className="text-center text-sm text-slate-600 mt-4">图 20. 幂函数 p 为偶数和奇数时的图像特征</div>
          </div>

          {/* 反比例函数 */}
          <div className="bg-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-cyan-900 mb-4">反比例函数</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-cyan-700">反比例函数</strong> (inversely proportional function) 的一般式：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-lg">
                y = f(x) = k/x, x ≠ 0
              </div>
            </div>

            <p className="text-slate-700 mb-4">
              反比例函数的图像是双曲线，具有两条渐近线：水平渐近线 y = 0 和竖直渐近线 x = 0。
            </p>

            <div className="bg-white p-4 rounded-lg mb-4 shadow">
              <div className="text-center mb-2 font-semibold">图 21. 不同 k 值的反比例函数 f(x) = k/x</div>
              <svg viewBox="-4 -4 8 8" className="w-full h-64 border">
                <line x1="-4" y1="0" x2="4" y2="0" stroke="#999" strokeWidth="0.03"/>
                <line x1="0" y1="-4" x2="0" y2="4" stroke="#999" strokeWidth="0.03"/>
                
                {[
                  { k: 3, color: '#8b5cf6', label: 'k=3' },
                  { k: 2, color: '#3b82f6', label: 'k=2' },
                  { k: 1, color: '#000000', label: 'k=1' },
                  { k: 0.5, color: '#f59e0b', label: 'k=0.5' },
                  { k: 0.33, color: '#ef4444', label: 'k=1/3' }
                ].map((item, idx) => {
                  const points1 = [];
                  const points2 = [];
                  for (let x = 0.2; x <= 3.5; x += 0.1) {
                    const y = item.k / x;
                    if (Math.abs(y) <= 4) {
                      points1.push(`${x},${y}`);
                      points2.push(`${-x},${-y}`);
                    }
                  }
                  return (
                    <g key={idx}>
                      <polyline points={points1.join(' ')} 
                            stroke={item.color} 
                            strokeWidth="0.06" 
                            fill="none"
                            transform="scale(1,-1)"/>
                      <polyline points={points2.join(' ')} 
                            stroke={item.color} 
                            strokeWidth="0.06" 
                            fill="none"
                            transform="scale(1,-1)"/>
                      <text x="2.5" y={-(item.k/2.5) - 0.3} fontSize="0.2" fill={item.color} transform="scale(1,-1)">
                        {item.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
              <h4 className="font-bold text-blue-900 mb-3">渐近线</h4>
              <p className="text-slate-700 text-sm mb-2">
                <strong className="text-blue-700">渐近线</strong> (asymptote) 是指与曲线极限相关的一条直线。
                当曲线上某动点沿该曲线无穷远离原点时，动点到该直线的距离趋近于零。
              </p>
              <ul className="text-slate-700 text-sm space-y-1 ml-4">
                <li>• <strong>水平渐近线</strong> (horizontal asymptote): y = 0</li>
                <li>• <strong>竖直渐近线</strong> (vertical asymptote): x = 0</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 11.6 分段函数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            11.6 分段函数
          </h2>
          
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-teal-700">分段函数</strong> (piecewise function) 是指在定义域的不同部分，
              用不同的表达式来表示的函数。分段函数在不同区间可能有不同的函数规则。
            </p>
          </div>

          {/* 绝对值函数 */}
          <div className="bg-amber-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-amber-900 mb-4">绝对值函数</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-amber-700">绝对值函数</strong> (absolute value function) 是最常见的分段函数：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center">
                <div className="text-lg mb-2">y = |x|</div>
                <div className="text-sm text-slate-600">
                  = {'{'}
                  <div className="ml-8 mt-1">
                    <div>x,  当 x ≥ 0</div>
                    <div>-x, 当 x {'<'} 0</div>
                  </div>
                  {'}'}
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow mb-4">
              <div className="text-center mb-2 font-semibold">图 22. 绝对值函数 y = |x|</div>
              <svg viewBox="-3 -0.5 6 4" className="w-full h-64 border">
                <defs>
                  <pattern id="grid-abs" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
                    <path d="M 0.5 0 L 0 0 0 0.5" fill="none" stroke="#f0f0f0" strokeWidth="0.01"/>
                  </pattern>
                </defs>
                <rect x="-3" y="-0.5" width="6" height="4" fill="url(#grid-abs)"/>
                <line x1="-3" y1="0" x2="3" y2="0" stroke="#999" strokeWidth="0.02"/>
                <line x1="0" y1="-0.5" x2="0" y2="3.5" stroke="#999" strokeWidth="0.02"/>
                
                {/* V形曲线 */}
                <polyline points="-2.5,2.5 0,0 2.5,2.5" 
                          stroke="#3b82f6" 
                          strokeWidth="0.08" 
                          fill="none"
                          transform="scale(1,-1) translate(0,-3.5)"/>
                
                <circle cx="0" cy="0" r="0.08" fill="#3b82f6" transform="scale(1,-1) translate(0,-3.5)"/>
                
                <text x="2.5" y="-0.15" fontSize="0.2" fill="#666" transform="scale(1,-1) translate(0,-3.5)">x</text>
                <text x="0.1" y="3.2" fontSize="0.2" fill="#666" transform="scale(1,-1) translate(0,-3.5)">y</text>
              </svg>
            </div>

            <p className="text-slate-700 text-sm">
              绝对值函数的图像呈 V 形，在 x = 0 处连续但不可导（存在尖点）。
            </p>
          </div>

          {/* 符号函数 */}
          <div className="bg-indigo-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">符号函数</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-indigo-700">符号函数</strong> (sign function) 返回数值的符号：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center">
                <div className="text-lg mb-2">y = sgn(x)</div>
                <div className="text-sm text-slate-600">
                  = {'{'}
                  <div className="ml-8 mt-1">
                    <div>1,  当 x {'>'} 0</div>
                    <div>0,  当 x = 0</div>
                    <div>-1, 当 x {'<'} 0</div>
                  </div>
                  {'}'}
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow mb-4">
              <div className="text-center mb-2 font-semibold">图 23. 符号函数 y = sgn(x)</div>
              <svg viewBox="-3 -2 6 4" className="w-full h-48 border">
                <defs>
                  <pattern id="grid-sgn" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
                    <path d="M 0.5 0 L 0 0 0 0.5" fill="none" stroke="#f0f0f0" strokeWidth="0.01"/>
                  </pattern>
                </defs>
                <rect x="-3" y="-2" width="6" height="4" fill="url(#grid-sgn)"/>
                <line x1="-3" y1="0" x2="3" y2="0" stroke="#999" strokeWidth="0.02"/>
                <line x1="0" y1="-2" x2="0" y2="2" stroke="#999" strokeWidth="0.02"/>
                
                {/* 三段水平线 */}
                <line x1="-2.5" y1="1" x2="0" y2="1" stroke="#3b82f6" strokeWidth="0.08" transform="scale(1,-1)"/>
                <line x1="0" y1="-1" x2="2.5" y2="-1" stroke="#3b82f6" strokeWidth="0.08" transform="scale(1,-1)"/>
                
                {/* 断点标记 */}
                <circle cx="0" cy="1" r="0.06" fill="white" stroke="#3b82f6" strokeWidth="0.04" transform="scale(1,-1)"/>
                <circle cx="0" cy="0" r="0.06" fill="#3b82f6" transform="scale(1,-1)"/>
                <circle cx="0" cy="-1" r="0.06" fill="white" stroke="#3b82f6" strokeWidth="0.04" transform="scale(1,-1)"/>
                
                <text x="2.5" y="-0.15" fontSize="0.2" fill="#666" transform="scale(1,-1)">x</text>
                <text x="0.1" y="1.8" fontSize="0.2" fill="#666" transform="scale(1,-1)">y</text>
                <text x="0.2" y="-0.9" fontSize="0.18" fill="#666" transform="scale(1,-1)">1</text>
                <text x="0.2" y="1.1" fontSize="0.18" fill="#666" transform="scale(1,-1)">-1</text>
              </svg>
            </div>

            <p className="text-slate-700 text-sm">
              符号函数在 x = 0 处不连续，存在跳跃间断点。
            </p>
          </div>

          {/* 分段线性函数 */}
          <div className="bg-green-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-green-900 mb-4">分段线性函数</h3>
            <p className="text-slate-700 mb-4">
              分段线性函数在不同区间由不同的线性函数组成，例如：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center">
                <div className="text-lg mb-2">f(x)</div>
                <div className="text-sm text-slate-600">
                  = {'{'}
                  <div className="ml-8 mt-1">
                    <div>-x - 2, 当 x {'<'} -1</div>
                    <div>x,     当 -1 ≤ x ≤ 1</div>
                    <div>-x + 2, 当 x {'>'} 1</div>
                  </div>
                  {'}'}
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-center mb-2 font-semibold">图 24. 分段线性函数示例</div>
              <svg viewBox="-3 -2 6 4" className="w-full h-48 border">
                <defs>
                  <pattern id="grid-piece" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
                    <path d="M 0.5 0 L 0 0 0 0.5" fill="none" stroke="#f0f0f0" strokeWidth="0.01"/>
                  </pattern>
                </defs>
                <rect x="-3" y="-2" width="6" height="4" fill="url(#grid-piece)"/>
                <line x1="-3" y1="0" x2="3" y2="0" stroke="#999" strokeWidth="0.02"/>
                <line x1="0" y1="-2" x2="0" y2="2" stroke="#999" strokeWidth="0.02"/>
                
                {/* 三段直线 */}
                <line x1="-2.5" y1="-0.5" x2="-1" y2="-1" stroke="#10b981" strokeWidth="0.08" transform="scale(1,-1)"/>
                <line x1="-1" y1="-1" x2="1" y2="1" stroke="#10b981" strokeWidth="0.08" transform="scale(1,-1)"/>
                <line x1="1" y1="1" x2="2.5" y2="-0.5" stroke="#10b981" strokeWidth="0.08" transform="scale(1,-1)"/>
                
                {/* 连接点 */}
                <circle cx="-1" cy="-1" r="0.06" fill="#10b981" transform="scale(1,-1)"/>
                <circle cx="1" cy="1" r="0.06" fill="#10b981" transform="scale(1,-1)"/>
                
                <text x="2.5" y="-0.15" fontSize="0.2" fill="#666" transform="scale(1,-1)">x</text>
                <text x="0.1" y="1.8" fontSize="0.2" fill="#666" transform="scale(1,-1)">y</text>
              </svg>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <p className="text-slate-700 text-sm">
              💡 <strong>重要性质：</strong>分段函数在分段点处可能连续也可能不连续，
              即使连续也可能不可导。这些性质在微积分中非常重要。
            </p>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-violet-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📊</div>
                <div className="font-semibold text-blue-900">线性函数</div>
                <div className="text-xs text-slate-600 mt-2">斜率和截距</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">⫝̸</div>
                <div className="font-semibold text-green-900">二次函数</div>
                <div className="text-xs text-slate-600 mt-2">抛物线形状</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">∿</div>
                <div className="font-semibold text-purple-900">三次函数</div>
                <div className="text-xs text-slate-600 mt-2">S形曲线</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>线性函数 y = w₁x + b 的斜率w₁决定倾斜程度，截跛b决定与y轴的交点</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>二次函数 f(x) = a(x-h)² + k 的参数a控制开口，(h,k)是顶点</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>抛物线对称轴为 x = h，在顶点处达到极值</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>三次函数有拐点，函数凹凸性在拐点处发生变化</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">▸</span>
                  <span>多项式次数越高，函数图像越复杂，拐点和极值点越多</span>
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
                <strong className="text-blue-700">线性回归</strong>
                <p className="text-sm text-slate-600 mt-2">
                  机器学习中最简单的模型，通过拟合直线预测数据趋势。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">物理运动</strong>
                <p className="text-sm text-slate-600 mt-2">
                  抛物线描述抛体运动轨迹，二次函数在力学中广泛应用。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">经济分析</strong>
                <p className="text-sm text-slate-600 mt-2">
                  成本函数、收益函数等经济模型通常用多项式表示。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-pink-700">曲线拟合</strong>
                <p className="text-sm text-slate-600 mt-2">
                  高次多项式可以拟合复杂曲线，是数值分析的基础工具。
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch10" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch10 函数
          </Link>
          <Link 
            href="/book3/ch12" 
            className="px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch12 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
