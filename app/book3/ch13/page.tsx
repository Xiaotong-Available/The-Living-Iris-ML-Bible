'use client';

import Link from 'next/link';
import BivariatLinearFunctionExplorer from '@/components/book3/BivariatLinearFunctionExplorer';
import ConicSurfaceDemo from '@/components/book3/ConicSurfaceDemo';

export default function Chapter13() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-orange-600 to-amber-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-orange-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第13章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">二元函数</h1>
          <p className="text-2xl text-orange-100 mb-2">Bivariate Functions</p>
          <p className="text-orange-200">线性平面与圆锥曲面</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch12" 
            className="text-orange-600 hover:text-orange-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch12 函数进阶</span>
          </Link>
          <Link 
            href="/book3/ch14" 
            className="text-orange-600 hover:text-orange-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch14 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-orange-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-orange-900 mb-3">📚 本章内容</h2>
          <p className="text-orange-800 mb-4">
            本章介绍二元函数的可视化方法，包括线性平面函数、正圆抛物面、椭圆抛物面、双曲抛物面（马鞍面）、山谷面和山脊面、锥面以及绝对值函数。
            通过3D曲面和等高线图两种视角，理解二元函数如何将平面上的点映射到三维空间，
            以及这些函数的几何特征和它们在机器学习、优化问题中的应用。
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">13.1</strong>
              <div className="text-sm text-slate-600">二元一次函数：平面</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-orange-700">13.2</strong>
              <div className="text-sm text-slate-600">正圆抛物面：等高线为正圆</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">13.3</strong>
              <div className="text-sm text-slate-600">椭圆抛物面：等高线为椭圆</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">13.4</strong>
              <div className="text-sm text-slate-600">双曲抛物面：马鞍面</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-pink-700">13.5</strong>
              <div className="text-sm text-slate-600">山谷和山脊：无数极值点</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-cyan-700">13.6</strong>
              <div className="text-sm text-slate-600">锥面：正圆锥物面开方</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-amber-700">13.7</strong>
              <div className="text-sm text-slate-600">绝对值函数：和超椭圆有关</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-indigo-700">13.8</strong>
              <div className="text-sm text-slate-600">逻辑函数：从一元到二元</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-teal-700">13.9</strong>
              <div className="text-sm text-slate-600">高斯函数：机器学习的多面手</div>
            </div>
          </div>
        </div>

        {/* 13.1 二元一次函数：平面 */}
        <section className="mb-16" id="section-13-1">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            13.1 二元一次函数：平面
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">二元一次函数定义</h3>
            <p className="text-slate-700 mb-4">
              二元一次函数是二元一次函数的扩展。一般式如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-blue-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = w₁x₁ + w₂x₂ + b
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(1)</div>
            </div>
            <p className="text-slate-700 mb-4">
              当 w₁ 和 w₂ 均为 0 时，f(x₁, x₂) = b 为二元常数函数，平行于 x₁x₂ 水平面。
            </p>
            <p className="text-slate-700 mb-4">
              用矩阵乘法，(1) 可以写成：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-green-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = w<sup>T</sup>x + b
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(2)</div>
            </div>
            <p className="text-slate-700 mb-4">其中，</p>
            <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400">
              <div className="font-mono text-center text-slate-800">
                <div className="mb-2">w = [w₁, w₂]<sup>T</sup>,  x = [x₁, x₂]<sup>T</sup></div>
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(3)</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">平面方程</h3>
            <p className="text-slate-700 mb-4">
              当 y 取一定值时，比如 y = c，平面退化为一条等高线。
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-green-400">
              <div className="font-mono text-lg text-center text-slate-800">
                w₁x₁ + w₂x₂ + b = c
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(4)</div>
            </div>
            <p className="text-slate-700">
              从另外一个角度，c 相当于 f(x₁, x₂) 平面的某一条等高线，即 f(x₁, x₂) 等高线为直线。
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">举个例子</h3>
            <p className="text-slate-700 mb-4">
              图1所示图像对应如下解析式：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = x₁ + x₂ = [1, 1]<sup>T</sup>[x₁, x₂]<sup>T</sup>
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(5)</div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-3">图1 (a) 3D视角</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <linearGradient id="planeGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#ef4444', stopOpacity: 0.3}} />
                      <stop offset="50%" style={{stopColor: '#f3f4f6', stopOpacity: 0.5}} />
                      <stop offset="100%" style={{stopColor: '#3b82f6', stopOpacity: 0.3}} />
                    </linearGradient>
                  </defs>
                  
                  <g transform="translate(150, 200)">
                    <line x1="-100" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="0" y1="20" x2="0" y2="-120" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="-70" y1="60" x2="70" y2="-60" stroke="#94a3b8" strokeWidth="1.5" />
                    
                    <polygon points="-80,-100 80,-20 80,60 -80,-20" fill="url(#planeGrad1)" stroke="#475569" strokeWidth="1.5" />
                    
                    <line x1="-80" y1="-100" x2="-80" y2="-20" stroke="#1e293b" strokeWidth="1.5" />
                    
                    <text x="-110" y="10" fill="#64748b" fontSize="12">x₁</text>
                    <text x="5" y="-125" fill="#64748b" fontSize="12">y</text>
                    <text x="80" y="-50" fill="#64748b" fontSize="12">x₂</text>
                    <text x="-20" y="-50" fill="#1e40af" fontSize="13" fontWeight="bold">f(x₁, x₂)</text>
                  </g>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图1 (a) 所示为 (5) 对应平面
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-3">图1 (b) 等高线</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <linearGradient id="heatmap1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 0.8}} />
                      <stop offset="50%" style={{stopColor: '#f3f4f6', stopOpacity: 0.8}} />
                      <stop offset="100%" style={{stopColor: '#ef4444', stopOpacity: 0.8}} />
                    </linearGradient>
                  </defs>
                  
                  <rect x="30" y="30" width="240" height="240" fill="url(#heatmap1)" />
                  
                  <line x1="30" y1="150" x2="270" y2="150" stroke="#64748b" strokeWidth="1" />
                  <line x1="150" y1="30" x2="150" y2="270" stroke="#64748b" strokeWidth="1" />
                  
                  <line x1="50" y1="250" x2="250" y2="50" stroke="#1e293b" strokeWidth="2.5" />
                  
                  <line x1="70" y1="230" x2="230" y2="70" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,2" />
                  <line x1="90" y1="210" x2="210" y2="90" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,2" />
                  
                  <text x="145" y="25" fill="#64748b" fontSize="11">x₂</text>
                  <text x="275" y="155" fill="#64748b" fontSize="11">x₁</text>
                  <text x="260" y="60" fill="#1e293b" fontSize="11" fontWeight="bold">x₁ + x₂ = 0</text>
                  <text x="200" y="80" fill="#374151" fontSize="10">45°</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图1 (b) 黑色直线对应 x₁ + x₂ = 0，即 x₂ = -x₁
                </p>
              </div>
            </div>

            <p className="text-slate-700 text-sm bg-white p-3 rounded">
              图1 (b) 中黄色箭头为函数 f(x₁, x₂) 增大方向，箭头和 x₁ 轴正方向夹角为 45°，
              有心的读者可能发现其色彩对应的方向方法，即梯度下降方向。
            </p>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">梯度向量</h3>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-amber-400">
              <div className="font-mono text-lg text-center text-slate-800">
                w = [1, 1]<sup>T</sup>
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(6)</div>
            </div>
            <p className="text-slate-700 mb-3">
              图1 (b) 中，w 是垂直于等高线方向向量 f(x₁, x₂) 增大方向，这并非巧合。实际上 w 向量垂直
              <span className="font-semibold text-emerald-700"> 梯度向量 (gradient vector)</span>，
              本书在前文章节中不会详尽介绍这个概念。大概梯度的反方向就是梯度下降方向，梯度下降方向。
            </p>
            <p className="text-slate-700 text-sm bg-blue-50 p-3 rounded border-l-4 border-blue-400">
              本系列丛书的含义不赘入，大致会在第二章节讲解  w 的几何含义以及发散度是一垂要概念。
              这笔先理解下，大家留下一个印象。
            </p>
            <p className="text-slate-700 mt-3">
              此外，相信大家已经说识到向量是个多面手，向量不仅仅代表一列或一行数。
              还是有方向的线段。大家会在本系列丛书《线性力学》经常到这句话题—有位量的地力，
              或有方位！希望大家在看到向量出现时，多从几何直观角度看待的几何的内涵。
            </p>
          </div>

          <div className="mb-8">
            <BivariatLinearFunctionExplorer />
          </div>
        </section>

        {/* 13.2 正圆抛物面：等高线为正圆 */}
        <section className="mb-16" id="section-13-2">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-orange-200">
            13.2 正圆抛物面：等高线为正圆
          </h2>
          
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">二元二次函数定义</h3>
            <p className="text-slate-700 mb-4">
              二元二次函数的一般形式如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-orange-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = w₁x₁² + w₂x₂² + b
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(7)</div>
            </div>
            <p className="text-slate-700 mb-4">
              其中，w₁ 和 w₂ 为系数，b 为常数项。
            </p>
            <p className="text-slate-700 mb-4">
              当 w₁ = w₂ 时，(7) 为<span className="font-semibold text-orange-700">正圆抛物面 (circular paraboloid)</span>。
              正圆抛物面，顾名思义，等高线为正圆。
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-green-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = w(x₁² + x₂²) + b
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(8)</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">矩阵形式</h3>
            <p className="text-slate-700 mb-4">
              利用矩阵乘法，(8) 可以写成矩阵形式：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-blue-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x) = w x<sup>T</sup>x + b
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(9)</div>
            </div>
            <p className="text-slate-700">
              其中，x = [x₁, x₂]<sup>T</sup>。
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">开口朝上、朝下</h3>
            <p className="text-slate-700 mb-4">
              正圆抛物面的开口方向由系数 w 的正负决定：
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
                <h4 className="font-semibold text-green-700 mb-2">开口朝上 (w &gt; 0)</h4>
                <div className="font-mono text-center text-slate-800 mb-2">
                  f(x₁, x₂) = x₁² + x₂²
                </div>
                <p className="text-sm text-slate-600">
                  当 w &gt; 0 时，抛物面开口朝上，在原点处取得最小值。
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-red-400">
                <h4 className="font-semibold text-red-700 mb-2">开口朝下 (w &lt; 0)</h4>
                <div className="font-mono text-center text-slate-800 mb-2">
                  f(x₁, x₂) = -(x₁² + x₂²)
                </div>
                <p className="text-sm text-slate-600">
                  当 w &lt; 0 时，抛物面开口朝下，在原点处取得最大值。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">平移</h3>
            <p className="text-slate-700 mb-4">
              正圆抛物面可以通过平移改变顶点位置。一般形式为：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = w[(x₁ - a)² + (x₂ - c)²] + b
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(10)</div>
            </div>
            <p className="text-slate-700 mb-4">
              其中，(a, c) 为抛物面顶点在 x₁x₂ 平面的投影坐标，b 为顶点的函数值。
            </p>
            <div className="grid md:grid-cols-3 gap-3 text-sm">
              <div className="bg-white p-3 rounded">
                <strong className="text-blue-700">参数 a：</strong>
                <div className="text-xs text-slate-600 mt-1">沿 x₁ 轴平移</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-green-700">参数 c：</strong>
                <div className="text-xs text-slate-600 mt-1">沿 x₂ 轴平移</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">参数 b：</strong>
                <div className="text-xs text-slate-600 mt-1">沿 y 轴平移</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">可视化示例</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-3">开口朝上 (w = 1)</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <radialGradient id="paraboloidUp">
                      <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 0.8}} />
                      <stop offset="50%" style={{stopColor: '#8b5cf6', stopOpacity: 0.6}} />
                      <stop offset="100%" style={{stopColor: '#ef4444', stopOpacity: 0.4}} />
                    </radialGradient>
                  </defs>
                  
                  <g transform="translate(150, 200)">
                    <line x1="-100" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="0" y1="20" x2="0" y2="-120" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="-70" y1="60" x2="70" y2="-60" stroke="#94a3b8" strokeWidth="1.5" />
                    
                    <ellipse cx="0" cy="-100" rx="80" ry="25" fill="url(#paraboloidUp)" stroke="#475569" strokeWidth="1.5" />
                    <ellipse cx="0" cy="-60" rx="55" ry="18" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3,2" />
                    <ellipse cx="0" cy="-20" rx="30" ry="10" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3,2" />
                    
                    <path d="M -80,-100 Q 0,0 80,-100" fill="none" stroke="#1e293b" strokeWidth="2" />
                    
                    <text x="-110" y="10" fill="#64748b" fontSize="12">x₁</text>
                    <text x="5" y="-125" fill="#64748b" fontSize="12">y</text>
                    <text x="80" y="-50" fill="#64748b" fontSize="12">x₂</text>
                    <circle cx="0" cy="0" r="3" fill="#ef4444" />
                    <text x="10" y="5" fill="#ef4444" fontSize="11">最小值</text>
                  </g>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  f(x₁, x₂) = x₁² + x₂²
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-3">等高线图</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <radialGradient id="contourCircle">
                      <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 0.9}} />
                      <stop offset="100%" style={{stopColor: '#ef4444', stopOpacity: 0.9}} />
                    </radialGradient>
                  </defs>
                  
                  <rect x="30" y="30" width="240" height="240" fill="url(#contourCircle)" />
                  
                  <line x1="30" y1="150" x2="270" y2="150" stroke="#64748b" strokeWidth="1" />
                  <line x1="150" y1="30" x2="150" y2="270" stroke="#64748b" strokeWidth="1" />
                  
                  <circle cx="150" cy="150" r="90" fill="none" stroke="#1e293b" strokeWidth="2" />
                  <circle cx="150" cy="150" r="60" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,2" />
                  <circle cx="150" cy="150" r="30" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,2" />
                  
                  <circle cx="150" cy="150" r="4" fill="#ef4444" />
                  
                  <text x="145" y="25" fill="#64748b" fontSize="11">x₂</text>
                  <text x="275" y="155" fill="#64748b" fontSize="11">x₁</text>
                  <text x="245" y="155" fill="#1e293b" fontSize="10">c = 9</text>
                  <text x="215" y="155" fill="#475569" fontSize="9">c = 4</text>
                  <text x="185" y="155" fill="#475569" fontSize="9">c = 1</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  等高线为同心圆
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <ConicSurfaceDemo />
          </div>
        </section>

        {/* 13.3 椭圆抛物面：等高线为椭圆 */}
        <section className="mb-16" id="section-13-3">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            13.3 椭圆抛物面：等高线为椭圆
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">椭圆抛物面定义</h3>
            <p className="text-slate-700 mb-4">
              当 w₁ ≠ w₂ 时，二元二次函数形成<span className="font-semibold text-purple-700">椭圆抛物面 (elliptic paraboloid)</span>。
              椭圆抛物面的等高线为椭圆。
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = w₁x₁² + w₂x₂² + b
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(11)</div>
            </div>
            <p className="text-slate-700 mb-4">
              其中，w₁ ≠ w₂。椭圆的长短轴由 w₁ 和 w₂ 的比值决定。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-3 rounded border-l-4 border-blue-400">
                <strong className="text-blue-700">w₁ &lt; w₂：</strong>
                <div className="text-sm text-slate-600 mt-1">椭圆长轴沿 x₁ 方向</div>
              </div>
              <div className="bg-white p-3 rounded border-l-4 border-green-400">
                <strong className="text-green-700">w₁ &gt; w₂：</strong>
                <div className="text-sm text-slate-600 mt-1">椭圆长轴沿 x₂ 方向</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">举个例子</h3>
            <p className="text-slate-700 mb-4">
              考虑如下椭圆抛物面：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-green-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = 2x₁² + x₂²
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(12)</div>
            </div>
            <p className="text-slate-700 mb-4">
              此时 w₁ = 2 &gt; w₂ = 1，所以椭圆长轴沿 x₂ 方向。
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-3">3D视角</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <radialGradient id="ellipticParaboloid">
                      <stop offset="0%" style={{stopColor: '#8b5cf6', stopOpacity: 0.8}} />
                      <stop offset="50%" style={{stopColor: '#ec4899', stopOpacity: 0.6}} />
                      <stop offset="100%" style={{stopColor: '#ef4444', stopOpacity: 0.4}} />
                    </radialGradient>
                  </defs>
                  
                  <g transform="translate(150, 200)">
                    <line x1="-100" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="0" y1="20" x2="0" y2="-120" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="-70" y1="60" x2="70" y2="-60" stroke="#94a3b8" strokeWidth="1.5" />
                    
                    <ellipse cx="0" cy="-100" rx="60" ry="35" fill="url(#ellipticParaboloid)" stroke="#475569" strokeWidth="1.5" />
                    <ellipse cx="0" cy="-60" rx="42" ry="24" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3,2" />
                    <ellipse cx="0" cy="-20" rx="24" ry="14" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3,2" />
                    
                    <path d="M -60,-100 Q 0,0 60,-100" fill="none" stroke="#1e293b" strokeWidth="2" />
                    
                    <text x="-110" y="10" fill="#64748b" fontSize="12">x₁</text>
                    <text x="5" y="-125" fill="#64748b" fontSize="12">y</text>
                    <text x="80" y="-50" fill="#64748b" fontSize="12">x₂</text>
                    <circle cx="0" cy="0" r="3" fill="#8b5cf6" />
                    <text x="10" y="5" fill="#8b5cf6" fontSize="11">最小值</text>
                  </g>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  f(x₁, x₂) = 2x₁² + x₂²
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-3">等高线图</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <radialGradient id="ellipticContour" cx="50%" cy="50%">
                      <stop offset="0%" style={{stopColor: '#8b5cf6', stopOpacity: 0.9}} />
                      <stop offset="100%" style={{stopColor: '#ef4444', stopOpacity: 0.9}} />
                    </radialGradient>
                  </defs>
                  
                  <rect x="30" y="30" width="240" height="240" fill="url(#ellipticContour)" />
                  
                  <line x1="30" y1="150" x2="270" y2="150" stroke="#64748b" strokeWidth="1" />
                  <line x1="150" y1="30" x2="150" y2="270" stroke="#64748b" strokeWidth="1" />
                  
                  <ellipse cx="150" cy="150" rx="63" ry="90" fill="none" stroke="#1e293b" strokeWidth="2" />
                  <ellipse cx="150" cy="150" rx="42" ry="60" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,2" />
                  <ellipse cx="150" cy="150" rx="21" ry="30" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,2" />
                  
                  <circle cx="150" cy="150" r="4" fill="#8b5cf6" />
                  
                  <text x="145" y="25" fill="#64748b" fontSize="11">x₂</text>
                  <text x="275" y="155" fill="#64748b" fontSize="11">x₁</text>
                  <text x="160" y="245" fill="#1e293b" fontSize="10">c = 9</text>
                  <text x="160" y="215" fill="#475569" fontSize="9">c = 4</text>
                  <text x="160" y="185" fill="#475569" fontSize="9">c = 1</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  等高线为椭圆，长轴沿 x₂ 方向
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">旋转椭圆抛物面</h3>
            <p className="text-slate-700 mb-4">
              更一般的椭圆抛物面可以包含旋转项 x₁x₂：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-amber-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = w₁x₁² + w₂x₂² + w₁₂x₁x₂ + b
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(13)</div>
            </div>
            <p className="text-slate-700 mb-4">
              当 w₁₂ ≠ 0 时，椭圆等高线相对于坐标轴有旋转。这种形式在机器学习中非常常见。
            </p>
            <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-400">
              <p className="text-sm text-slate-700">
                <strong className="text-blue-700">提示：</strong>
                交叉项 x₁x₂ 使椭圆主轴不再平行于坐标轴，这在优化问题中会增加计算复杂度。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">矩阵形式与 L2 正则化</h3>
            <p className="text-slate-700 mb-4">
              椭圆抛物面可以用矩阵形式表示：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x) = x<sup>T</sup>Wx + b
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(14)</div>
            </div>
            <p className="text-slate-700 mb-4">
              其中，W 是一个对称矩阵：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4">
              <div className="font-mono text-center text-slate-800">
                W = [w₁  w₁₂/2]
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;[w₁₂/2  w₂]
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              <strong className="text-amber-700">在机器学习中的应用：</strong>
            </p>
            <div className="bg-white p-4 rounded">
              <p className="text-sm text-slate-700 mb-3">
                椭圆抛物面是 L2 正则化损失函数的典型形式。在岭回归 (Ridge Regression) 中，
                损失函数为：
              </p>
              <div className="font-mono text-center text-slate-800 bg-slate-50 p-3 rounded mb-3">
                L(w) = ||Xw - y||² + λ||w||²
              </div>
              <p className="text-sm text-slate-700">
                第二项 λ||w||² 正是一个正圆抛物面，使得损失函数的等高线从椭圆变为更接近圆形，
                这有助于优化算法更快收敛。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">正圆 vs 椭圆抛物面对比</h3>
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-lg overflow-hidden">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-slate-700">特征</th>
                    <th className="px-4 py-3 text-left text-slate-700">正圆抛物面</th>
                    <th className="px-4 py-3 text-left text-slate-700">椭圆抛物面</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-700">系数关系</td>
                    <td className="px-4 py-3 text-sm">w₁ = w₂</td>
                    <td className="px-4 py-3 text-sm">w₁ ≠ w₂</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-700">等高线形状</td>
                    <td className="px-4 py-3 text-sm">同心圆</td>
                    <td className="px-4 py-3 text-sm">同心椭圆</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-700">对称性</td>
                    <td className="px-4 py-3 text-sm">各向同性</td>
                    <td className="px-4 py-3 text-sm">各向异性</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-700">典型应用</td>
                    <td className="px-4 py-3 text-sm">L2 正则化</td>
                    <td className="px-4 py-3 text-sm">二次优化问题</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-700">优化难度</td>
                    <td className="px-4 py-3 text-sm">较简单</td>
                    <td className="px-4 py-3 text-sm">较复杂</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 13.4 双曲抛物面：马鞍面 */}
        <section className="mb-16" id="section-13-4">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            13.4 双曲抛物面：马鞍面
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 leading-relaxed">
              <strong className="text-green-700">双曲抛物面</strong>（hyperbolic paraboloid），也叫<strong className="text-green-700">马鞍面</strong>（saddle surface），
              因其形状似马鞍而得名。双曲抛物面的一般形式为：
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg mb-6 border-l-4 border-green-500">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">📐</span>
              <h3 className="text-lg font-bold text-slate-800">双曲抛物面的一般形式</h3>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <div className="text-center">
                <code className="text-lg">
                  y = f(x₁, x₂) = x₁²/a² - x₂²/b² = [x₁ x₂]ᵀ [1/a² 0; 0 -1/b²] [x₁; x₂]
                </code>
                <p className="text-sm text-slate-600 mt-2">(26)</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-slate-800 mt-8 mb-4">举个例子</h3>
          
          <div className="bg-white p-6 rounded-lg border-2 border-green-200 mb-6">
            <p className="text-slate-700 mb-4">
              图 16 所示双曲抛物面解析式为：
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center">
                <code className="text-lg">
                  y = f(x₁, x₂) = x₁² - x₂² = [x₁ x₂]ᵀ [1 0; 0 -1] [x₁; x₂]
                </code>
                <p className="text-sm text-slate-600 mt-2">(27)</p>
              </div>
            </div>
            <p className="text-slate-700">
              观察图 16 (b)，可以发现三维等高线为一系列双曲线。而曲面中心点，也称作<strong className="text-green-700">鞍点</strong>（saddle point），
              鞍点既不是曲面的最大值点也不是最小值点。有关鞍点的性质，本系列丛书会逐步介绍。
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              本章前文看到正圆抛物面和椭圆抛物面的等高线为闭合线，而面 16 (b) 中等高线不闭合。此外请大家自行在图 16 (b) 中四象限色块不同点处，
              画出前文介绍的染色箭头（即梯度向量）。要求是，箭头垂直该点处等高线，并指向函数值大方向（朝向暖色系）。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-xl">📊</span>
                (a) 双曲抛物面 3D 视图
              </h4>
              <div className="bg-slate-100 rounded p-4 flex items-center justify-center" style={{minHeight: "250px"}}>
                <svg viewBox="-3 -3 6 6" className="w-full h-full">
                  <defs>
                    <linearGradient id="saddleGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: "#ef4444", stopOpacity: 0.6}} />
                      <stop offset="50%" style={{stopColor: "#cbd5e1", stopOpacity: 0.8}} />
                      <stop offset="100%" style={{stopColor: "#3b82f6", stopOpacity: 0.6}} />
                    </linearGradient>
                  </defs>
                  <text x="0" y="0" fontSize="0.4" fill="#64748b" textAnchor="middle">
                    f(x₁, x₂) = x₁² - x₂²
                  </text>
                  <text x="0" y="0.6" fontSize="0.35" fill="#64748b" textAnchor="middle">
                    Saddle point at origin
                  </text>
                  <circle cx="0" cy="0" r="0.15" fill="#22c55e" opacity="0.8" />
                  <text x="0" y="1.2" fontSize="0.3" fill="#22c55e" textAnchor="middle" fontWeight="bold">
                    鞍点
                  </text>
                </svg>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-xl">🗺️</span>
                (b) 等高线图（双曲线）
              </h4>
              <div className="bg-slate-100 rounded p-4">
                <svg viewBox="-2.5 -2.5 5 5" className="w-full" style={{height: "250px"}}>
                  <defs>
                    <linearGradient id="contourBg1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: "#3b82f6", stopOpacity: 0.3}} />
                      <stop offset="50%" style={{stopColor: "#f1f5f9", stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: "#ef4444", stopOpacity: 0.3}} />
                    </linearGradient>
                  </defs>
                  <rect x="-2.5" y="-2.5" width="5" height="5" fill="url(#contourBg1)" />
                  
                  <path d="M -2 2 Q 0 0 2 -2" stroke="#1e40af" strokeWidth="0.04" fill="none" />
                  <path d="M -2 -2 Q 0 0 2 2" stroke="#1e40af" strokeWidth="0.04" fill="none" />
                  <path d="M -1.5 1.5 Q 0 0 1.5 -1.5" stroke="#3b82f6" strokeWidth="0.04" fill="none" />
                  <path d="M -1.5 -1.5 Q 0 0 1.5 1.5" stroke="#3b82f6" strokeWidth="0.04" fill="none" />
                  <path d="M -1 1 Q 0 0 1 -1" stroke="#60a5fa" strokeWidth="0.04" fill="none" />
                  <path d="M -1 -1 Q 0 0 1 1" stroke="#60a5fa" strokeWidth="0.04" fill="none" />
                  
                  <circle cx="0" cy="0" r="0.12" fill="#22c55e" />
                  <text x="0" y="-0.3" fontSize="0.25" fill="#22c55e" textAnchor="middle" fontWeight="bold">
                    Saddle point
                  </text>
                  
                  <line x1="-2.5" y1="0" x2="2.5" y2="0" stroke="#94a3b8" strokeWidth="0.02" />
                  <line x1="0" y1="-2.5" x2="0" y2="2.5" stroke="#94a3b8" strokeWidth="0.02" />
                  <text x="2.3" y="0.3" fontSize="0.25" fill="#64748b">x₁</text>
                  <text x="0.3" y="-2.2" fontSize="0.25" fill="#64748b">x₂</text>
                </svg>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-slate-800 mt-8 mb-4">旋转</h3>
          
          <div className="bg-white p-6 rounded-lg border-2 border-green-200 mb-6">
            <p className="text-slate-700 mb-4">
              图 17 所示为旋转双曲线抛物面，解析式如下：
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center">
                <code className="text-lg">
                  y = f(x₁, x₂) = x₁x₂ = [x₁ x₂]ᵀ [0 1/2; 1/2 0] [x₁; x₂]
                </code>
                <p className="text-sm text-slate-600 mt-2">(28)</p>
              </div>
            </div>
            <p className="text-slate-700">
              (28) 图 17 (b) 所示等高线坐标上是一系列反比例函数曲线。
            </p>
            <p className="text-slate-700 mt-3">
              比较图 16 (b)，可以发现图 17 (b) 中双曲线旋转了 45 度。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-xl">📊</span>
                (a) 旋转双曲抛物面 3D 视图
              </h4>
              <div className="bg-slate-100 rounded p-4 flex items-center justify-center" style={{minHeight: "250px"}}>
                <svg viewBox="-3 -3 6 6" className="w-full h-full">
                  <text x="0" y="0" fontSize="0.4" fill="#64748b" textAnchor="middle">
                    f(x₁, x₂) = x₁x₂
                  </text>
                  <text x="0" y="0.6" fontSize="0.35" fill="#64748b" textAnchor="middle">
                    Rotated 45°
                  </text>
                  <circle cx="0" cy="0" r="0.15" fill="#22c55e" opacity="0.8" />
                  <text x="0" y="1.2" fontSize="0.3" fill="#22c55e" textAnchor="middle" fontWeight="bold">
                    鞍点
                  </text>
                </svg>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-xl">🗺️</span>
                (b) 等高线图（旋转 45°）
              </h4>
              <div className="bg-slate-100 rounded p-4">
                <svg viewBox="-2.5 -2.5 5 5" className="w-full" style={{height: "250px"}}>
                  <defs>
                    <linearGradient id="contourBg2" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" style={{stopColor: "#3b82f6", stopOpacity: 0.3}} />
                      <stop offset="50%" style={{stopColor: "#f1f5f9", stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: "#ef4444", stopOpacity: 0.3}} />
                    </linearGradient>
                  </defs>
                  <rect x="-2.5" y="-2.5" width="5" height="5" fill="url(#contourBg2)" />
                  
                  <path d="M 0.5 -2.5 Q 0 0 2.5 0.5" stroke="#1e40af" strokeWidth="0.04" fill="none" />
                  <path d="M -0.5 2.5 Q 0 0 -2.5 -0.5" stroke="#1e40af" strokeWidth="0.04" fill="none" />
                  <path d="M 1 -2.5 Q 0 0 2.5 1" stroke="#3b82f6" strokeWidth="0.04" fill="none" />
                  <path d="M -1 2.5 Q 0 0 -2.5 -1" stroke="#3b82f6" strokeWidth="0.04" fill="none" />
                  <path d="M -0.5 -2.5 Q 0 0 -2.5 0.5" stroke="#dc2626" strokeWidth="0.04" fill="none" />
                  <path d="M 0.5 2.5 Q 0 0 2.5 -0.5" stroke="#dc2626" strokeWidth="0.04" fill="none" />
                  
                  <line x1="-2" y1="-2" x2="2" y2="2" stroke="#94a3b8" strokeWidth="0.03" strokeDasharray="0.1,0.1" />
                  <line x1="-2" y1="2" x2="2" y2="-2" stroke="#94a3b8" strokeWidth="0.03" strokeDasharray="0.1,0.1" />
                  
                  <circle cx="0" cy="0" r="0.12" fill="#22c55e" />
                  <text x="0" y="-0.3" fontSize="0.25" fill="#22c55e" textAnchor="middle" fontWeight="bold">
                    Saddle point
                  </text>
                  
                  <line x1="-2.5" y1="0" x2="2.5" y2="0" stroke="#94a3b8" strokeWidth="0.02" />
                  <line x1="0" y1="-2.5" x2="0" y2="2.5" stroke="#94a3b8" strokeWidth="0.02" />
                  <text x="2.3" y="0.3" fontSize="0.25" fill="#64748b">x₁</text>
                  <text x="0.3" y="-2.2" fontSize="0.25" fill="#64748b">x₂</text>
                  
                  <text x="1.8" y="1.8" fontSize="0.2" fill="#64748b">45°</text>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* 13.5 山谷和山脊：无数极值点 */}
        <section className="mb-16" id="section-13-5">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            13.5 山谷和山脊：无数极值点
          </h2>
          
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 leading-relaxed">
              本节介绍山谷面和山脊面，和它们几何特征。
            </p>
          </div>

          <h3 className="text-2xl font-bold text-slate-800 mt-8 mb-4">山谷面</h3>
          
          <div className="bg-white p-6 rounded-lg border-2 border-pink-200 mb-6">
            <p className="text-slate-700 mb-4">
              图 18 所示为<strong className="text-pink-700">山谷面</strong>（valley surface），对应解析式如下：
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center">
                <code className="text-lg">
                  y = f(x₁, x₂) = x₁² = [x₁ x₂]ᵀ [1 0; 0 0] [x₁; x₂]
                </code>
                <p className="text-sm text-slate-600 mt-2">(29)</p>
              </div>
            </div>
            <p className="text-slate-700">
              观察图 18 (b) 可以发现，山谷面存在无数极小值点，并且这些极小值点均在一条直线上。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-xl">📊</span>
                (a) 山谷面 3D 视图
              </h4>
              <div className="bg-slate-100 rounded p-4 flex items-center justify-center" style={{minHeight: "250px"}}>
                <svg viewBox="-3 -3 6 6" className="w-full h-full">
                  <defs>
                    <linearGradient id="valleyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" style={{stopColor: "#3b82f6", stopOpacity: 0.7}} />
                      <stop offset="50%" style={{stopColor: "#f1f5f9", stopOpacity: 0.9}} />
                      <stop offset="100%" style={{stopColor: "#ef4444", stopOpacity: 0.7}} />
                    </linearGradient>
                  </defs>
                  <text x="0" y="0" fontSize="0.4" fill="#64748b" textAnchor="middle">
                    f(x₁, x₂) = x₁²
                  </text>
                  <text x="0" y="0.6" fontSize="0.35" fill="#64748b" textAnchor="middle">
                    Valley Surface
                  </text>
                  <line x1="0" y1="-2" x2="0" y2="2" stroke="#ec4899" strokeWidth="0.08" opacity="0.8" />
                  <text x="0" y="1.4" fontSize="0.3" fill="#ec4899" textAnchor="middle" fontWeight="bold">
                    Local minima
                  </text>
                </svg>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-xl">🗺️</span>
                (b) 等高线图和等高线图
              </h4>
              <div className="bg-slate-100 rounded p-4">
                <svg viewBox="-2.5 -2.5 5 5" className="w-full" style={{height: "250px"}}>
                  <defs>
                    <linearGradient id="valleyContour" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" style={{stopColor: "#3b82f6", stopOpacity: 0.4}} />
                      <stop offset="48%" style={{stopColor: "#f1f5f9", stopOpacity: 1}} />
                      <stop offset="52%" style={{stopColor: "#f1f5f9", stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: "#ef4444", stopOpacity: 0.4}} />
                    </linearGradient>
                  </defs>
                  <rect x="-2.5" y="-2.5" width="5" height="5" fill="url(#valleyContour)" />
                  
                  <line x1="-0.3" y1="-2.5" x2="-0.3" y2="2.5" stroke="#1e40af" strokeWidth="0.03" />
                  <line x1="0.3" y1="-2.5" x2="0.3" y2="2.5" stroke="#1e40af" strokeWidth="0.03" />
                  <line x1="-0.6" y1="-2.5" x2="-0.6" y2="2.5" stroke="#3b82f6" strokeWidth="0.03" />
                  <line x1="0.6" y1="-2.5" x2="0.6" y2="2.5" stroke="#3b82f6" strokeWidth="0.03" />
                  <line x1="-1" y1="-2.5" x2="-1" y2="2.5" stroke="#60a5fa" strokeWidth="0.03" />
                  <line x1="1" y1="-2.5" x2="1" y2="2.5" stroke="#60a5fa" strokeWidth="0.03" />
                  <line x1="-1.5" y1="-2.5" x2="-1.5" y2="2.5" stroke="#93c5fd" strokeWidth="0.03" />
                  <line x1="1.5" y1="-2.5" x2="1.5" y2="2.5" stroke="#93c5fd" strokeWidth="0.03" />
                  
                  <line x1="0" y1="-2.5" x2="0" y2="2.5" stroke="#ec4899" strokeWidth="0.06" />
                  <text x="0.4" y="2.2" fontSize="0.3" fill="#ec4899" fontWeight="bold">Local minima</text>
                  
                  <line x1="-2.5" y1="0" x2="2.5" y2="0" stroke="#94a3b8" strokeWidth="0.02" />
                  <line x1="0" y1="-2.5" x2="0" y2="2.5" stroke="#94a3b8" strokeWidth="0.02" />
                  <text x="2.3" y="0.3" fontSize="0.25" fill="#64748b">x₁</text>
                  <text x="0.3" y="-2.2" fontSize="0.25" fill="#64748b">x₂</text>
                </svg>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-slate-800 mt-8 mb-4">叠加</h3>
          
          <div className="bg-white p-6 rounded-lg border-2 border-pink-200 mb-6">
            <p className="text-slate-700 mb-4">
              如图 19 所示，如下正圆抛物面可以看做由两个山谷面叠加得到：
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center">
                <code className="text-lg">
                  y = f(x₁, x₂) = x₁² + x₂²
                </code>
                <p className="text-sm text-slate-600 mt-2">(30)</p>
              </div>
            </div>
            <p className="text-slate-700">
              很多曲面都可以看做是若干不同类型曲面<strong className="text-pink-700">叠加</strong>而成。这个几何视角对于理解一些机器学习和数据科学算法非常重要。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border-2 border-slate-200 mb-6">
            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
              <span className="text-xl">➕</span>
              图 19. 两个山谷面合成得到正圆面
            </h4>
            <div className="bg-slate-100 rounded p-4 flex items-center justify-center" style={{minHeight: "200px"}}>
              <svg viewBox="-6 -2 12 4" className="w-full h-full">
                <text x="-4.5" y="-0.8" fontSize="0.35" fill="#64748b" textAnchor="middle">
                  f₁(x₁, x₂) = x₁²
                </text>
                <rect x="-5.2" y="-0.5" width="1.4" height="1" fill="#e0f2fe" stroke="#3b82f6" strokeWidth="0.03" rx="0.1" />
                
                <text x="-2.5" y="0" fontSize="0.5" fill="#22c55e" textAnchor="middle" fontWeight="bold">+</text>
                
                <text x="-0.5" y="-0.8" fontSize="0.35" fill="#64748b" textAnchor="middle">
                  f₂(x₁, x₂) = x₂²
                </text>
                <rect x="-1.2" y="-0.5" width="1.4" height="1" fill="#fef3c7" stroke="#f59e0b" strokeWidth="0.03" rx="0.1" />
                
                <text x="1.5" y="0" fontSize="0.5" fill="#3b82f6" textAnchor="middle" fontWeight="bold">→</text>
                
                <text x="4" y="-0.8" fontSize="0.35" fill="#64748b" textAnchor="middle">
                  f(x₁, x₂) = x₁² + x₂²
                </text>
                <circle cx="4" cy="0" r="0.6" fill="#fce7f3" stroke="#ec4899" strokeWidth="0.05" />
              </svg>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-slate-800 mt-8 mb-4">山脊面</h3>
          
          <div className="bg-white p-6 rounded-lg border-2 border-pink-200 mb-6">
            <p className="text-slate-700 mb-4">
              图 20 所示为<strong className="text-pink-700">旋转山脊面</strong>（ridge surface），解析式如下：
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center">
                <code className="text-lg">
                  y = f(x₁, x₂) = -x₁²/2 + x₁x₂ - x₂²/2 = [x₁ x₂]ᵀ [-1/2 1/2; 1/2 -1/2] [x₁; x₂]
                </code>
                <p className="text-sm text-slate-600 mt-2">(31)</p>
              </div>
            </div>
            <p className="text-slate-700 mb-3">
              图 20 (b) 告诉我们，山脊面有一系列极大值点，它们在同一条斜线上。
            </p>
            <p className="text-slate-700">
              也请大家在图 20 (b) 中黑色等高线不同点处绘制梯度方向箭头。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-xl">📊</span>
                (a) 旋转山脊面 3D 视图
              </h4>
              <div className="bg-slate-100 rounded p-4 flex items-center justify-center" style={{minHeight: "250px"}}>
                <svg viewBox="-3 -3 6 6" className="w-full h-full">
                  <defs>
                    <linearGradient id="ridgeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" style={{stopColor: "#3b82f6", stopOpacity: 0.7}} />
                      <stop offset="50%" style={{stopColor: "#fef3c7", stopOpacity: 0.9}} />
                      <stop offset="100%" style={{stopColor: "#ef4444", stopOpacity: 0.7}} />
                    </linearGradient>
                  </defs>
                  <text x="0" y="0" fontSize="0.35" fill="#64748b" textAnchor="middle">
                    f(x₁, x₂) = -x₁²/2 + x₁x₂ - x₂²/2
                  </text>
                  <text x="0" y="0.6" fontSize="0.35" fill="#64748b" textAnchor="middle">
                    Ridge Surface
                  </text>
                  <line x1="-2" y1="-2" x2="2" y2="2" stroke="#f59e0b" strokeWidth="0.08" opacity="0.8" />
                  <text x="0" y="1.4" fontSize="0.3" fill="#f59e0b" textAnchor="middle" fontWeight="bold">
                    Local maxima
                  </text>
                </svg>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-xl">🗺️</span>
                (b) 网格图和等高线图
              </h4>
              <div className="bg-slate-100 rounded p-4">
                <svg viewBox="-2.5 -2.5 5 5" className="w-full" style={{height: "250px"}}>
                  <defs>
                    <linearGradient id="ridgeContour" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" style={{stopColor: "#3b82f6", stopOpacity: 0.5}} />
                      <stop offset="48%" style={{stopColor: "#fef3c7", stopOpacity: 1}} />
                      <stop offset="52%" style={{stopColor: "#fef3c7", stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: "#ef4444", stopOpacity: 0.5}} />
                    </linearGradient>
                  </defs>
                  <rect x="-2.5" y="-2.5" width="5" height="5" fill="url(#ridgeContour)" />
                  
                  <line x1="-2.5" y1="-2.2" x2="2.2" y2="2.5" stroke="#1e40af" strokeWidth="0.03" />
                  <line x1="-2.5" y1="-1.8" x2="1.8" y2="2.5" stroke="#1e40af" strokeWidth="0.03" />
                  <line x1="-2.5" y1="-1.3" x2="1.3" y2="2.5" stroke="#3b82f6" strokeWidth="0.03" />
                  <line x1="-2.5" y1="-0.9" x2="0.9" y2="2.5" stroke="#3b82f6" strokeWidth="0.03" />
                  <line x1="-2.5" y1="-0.5" x2="0.5" y2="2.5" stroke="#60a5fa" strokeWidth="0.03" />
                  <line x1="-2.5" y1="0" x2="0" y2="2.5" stroke="#60a5fa" strokeWidth="0.03" />
                  <line x1="-2" y1="-2.5" x2="2.5" y2="0" stroke="#93c5fd" strokeWidth="0.03" />
                  <line x1="-1.5" y1="-2.5" x2="2.5" y2="0.5" stroke="#93c5fd" strokeWidth="0.03" />
                  
                  <line x1="-2" y1="-2" x2="2" y2="2" stroke="#f59e0b" strokeWidth="0.06" />
                  <text x="1.5" y="1.8" fontSize="0.3" fill="#f59e0b" fontWeight="bold">Local maxima</text>
                  
                  <line x1="-2.5" y1="0" x2="2.5" y2="0" stroke="#94a3b8" strokeWidth="0.02" />
                  <line x1="0" y1="-2.5" x2="0" y2="2.5" stroke="#94a3b8" strokeWidth="0.02" />
                  <text x="2.3" y="0.3" fontSize="0.25" fill="#64748b">x₁</text>
                  <text x="0.3" y="-2.2" fontSize="0.25" fill="#64748b">x₂</text>
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg border-l-4 border-amber-500">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📝</span>
              <div>
                <p className="text-slate-700 leading-relaxed">
                  大家可能已经发现本章前文介绍的平面或二次曲面都可以写成如下一般式：
                </p>
                <div className="bg-white p-4 rounded-lg mt-3">
                  <div className="text-center">
                    <code className="text-lg">
                      f(x₁, x₂) = ax₁² + bx₁x₂ + cx₂² + dx₁ + ex₂ + f
                    </code>
                    <p className="text-sm text-slate-600 mt-2">(32)</p>
                  </div>
                </div>
                <p className="text-slate-700 mt-3 text-sm">
                  在 Bk3_Ch13_01.py 基础上，我们做了一个 App 用来交互呈现不同参数对上述函数对应的曲面影响。
                  并采用 Plotly 呈现交互 3D 曲面。请参考 Streamlit_Bk3_Ch13_01.py。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 13.6 锥面：正圆锥物面开方 */}
        <section className="mb-16" id="section-13-6">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            13.6 锥面：正圆锥物面开方
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">开口朝上</h3>
            <p className="text-slate-700 mb-4">
              开口朝上正圆锥物面解析式开方平方取正，使得对称轴上，<strong className="text-cyan-700">圆 21 所示锥面（cone surface）</strong>开口朝上，对应解析式如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-cyan-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = √(x₁² + x₂²) = √(x² + x²) = |<strong>x</strong>|
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(33)</div>
            </div>
            <p className="text-slate-700 mb-4">
              <strong className="text-blue-700">观察</strong>：图 21 (b) 可以发现，锥面的等高线为一系列同心圆。
            </p>
            <p className="text-slate-700 mb-4">
              <strong className="text-blue-700">提示</strong>：图 21 所示曲面在 (0, 0) 处取得最小值，但是 (0, 0) 并不光滑，这点尤为关键。
            </p>
            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-lg">
              <div className="flex items-start gap-2">
                <span className="text-amber-600 text-xl">⚠️</span>
                <p className="text-slate-700 text-sm">
                  <strong>注意</strong>：在这个关键点，它在到达极点的边缘或切面。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">开口朝下</h3>
            <p className="text-slate-700 mb-4">
              (33) 解析式加个负号便得到如图 22 所示开口向下锥面，解析式如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-indigo-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = -√(x₁² + x₂²)
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(34)</div>
            </div>
            <p className="text-slate-700 mb-4">
              图 22 (b) 锥面等高线同样为一系列均匀渐变同心圆，<strong className="text-indigo-700">锥面在 (0, 0) 取得最大值</strong>。最大值点尖也是尖点。
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">对顶圆锥</h3>
            <p className="text-slate-700 mb-4">
              中轴保持在一条直线上，将图 21 和图 22 两个圆锥面在顶点处拼接在一起便获得如图 23 所示<strong className="text-purple-700">对顶圆锥（double cone 或 vertically opposite circular cone）</strong>。大家在前文已经看到对顶圆锥和圆锥曲线之间的关系。
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-lg">
              <div className="flex items-start gap-2">
                <span className="text-blue-600 text-xl">🐍</span>
                <p className="text-slate-700 text-sm">
                  Bk3_Ch13_02.py 绘制图 23 中开口朝上的圆锥面。<strong>注意</strong>：图 23 中网格面在极坐标系中生成。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 13.7 绝对值函数：和超椭圆有关 */}
        <section className="mb-16" id="section-13-7">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-amber-200">
            13.7 绝对值函数：和超椭圆有关
          </h2>

          <p className="text-slate-700 mb-6">
            本节将绝对值函数扩展到二元。本节将构造三个不同绝对值函数。
          </p>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">平面对折</h3>
            <p className="text-slate-700 mb-4">
              第一个例子，x₁ + x₂ 取绝对值，具体解析式如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-amber-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = |x₁ + x₂|
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(35)</div>
            </div>
            <p className="text-slate-700 mb-4">
              如图 24 所示，(35) 相当于 f(x₁, x₂) = x₁ + x₂ 平面对折。
            </p>
            <p className="text-slate-700 mb-4">
              此外，(35) 相当于旋转山谷面解析式开方平方取正：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-yellow-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = √((x₁ + x₂)²)
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(36)</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">旋转正方形</h3>
            <p className="text-slate-700 mb-4">
              第二个绝对值函数，x₁ 和 x₂ 分别取绝对值再求和，解析式如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-orange-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = |x₁| + |x₂|
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(37)</div>
            </div>
            <p className="text-slate-700 mb-4">
              图 25 所示 f(x₁, x₂) = |x₁| + |x₂| 等高线图像为一系列旋转正方形。
            </p>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">正方形</h3>
            <p className="text-slate-700 mb-4">
              第三个绝对值函数为，x₁ 和 x₂ 分别取绝对值对值。比大小后，取两者中最大值，如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-red-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = max(|x₁|, |x₂|)
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(38)</div>
            </div>
            <p className="text-slate-700 mb-4">
              如图 26 所示，max(|x₁|, |x₂|) 对应三维等高线为正方形。
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <div className="flex items-start gap-3 mb-4">
              <span className="text-2xl">💡</span>
              <p className="text-slate-700">
                本节介绍的三个绝对值函数和本节第 9 章介绍的超椭圆有着密切联系。此外，本章列举后续还是介绍它和 L2 范数、距离度量之间的联系。
              </p>
            </div>
            <p className="text-slate-700 mb-4">
              实际上，上一节介绍锥面也可看做一种绝对值函数：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-cyan-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = √(|x₁|² + |x₂|²) = |<strong>x</strong>|
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(39)</div>
            </div>
            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-lg mb-4">
              <div className="flex items-start gap-2">
                <span className="text-amber-600 text-xl">⚠️</span>
                <p className="text-slate-700 text-sm">
                  请大家注意对它是对值和向量这个概念。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg">
            <div className="flex items-start gap-3 mb-4">
              <span className="text-2xl">🧠</span>
              <div>
                <p className="text-slate-700 mb-3">
                  本章前文介绍过，引入正则项可以优化多条线链回归。
                </p>
                <p className="text-slate-700 mb-3">
                  除了 L2 正则项，L1 正则项也常使用。如图 27 所示，引入 L1 正则项，相当于在线性物面上叠加一个解析式为 f(b₁, b₂) = a(|b₁| + |b₂|) 绝对值函数曲面，<strong className="text-purple-700">观察图 27 右图，发现曲面也呈现"折痕"，这些"折痕"来自于 L1 正则项曲面，它们就在了曲面的尖端。</strong>
                </p>
                <p className="text-slate-700 mb-3">
                  <strong>引入 L1 正则项，参数 b₁ 和 b₂ 位置更易趋向原点</strong>。尤其地，当 L1 正则项不会有大到一定程度，b₁ 或 b₂ 优化有可以 0。也就是说，<strong className="text-indigo-700">正义义又又位置更进一步或等于上述，这种特性使其 L2 正则项不具备的</strong>。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 13.8 逻辑函数：从一元到二元 */}
        <section className="mb-16" id="section-13-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            13.8 逻辑函数：从一元到二元
          </h2>

          <p className="text-slate-700 mb-6">
            本节将一元逻辑函数推广到二元。二元逻辑函数对应的一般解析式如下：
          </p>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">二元逻辑函数定义</h3>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-indigo-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = 1 / (1 + exp(-(w₁x₁ + w₂x₂ + b)))
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(40)</div>
            </div>

            <p className="text-slate-700 mb-4">
              写成矩阵形式：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-blue-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(<strong>x</strong>) = 1 / (1 + exp(-(<strong>w</strong><sup>T</sup><strong>x</strong> + b)))
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(41)</div>
            </div>

            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
              <div className="flex items-start gap-2">
                <span className="text-red-600 text-xl">⚠️</span>
                <p className="text-slate-700 text-sm">
                  注意，(41) 可以看成一个复合函数。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">举个例子</h3>
            <p className="text-slate-700 mb-4">
              当 w₁ = 1, w₂ = 1, b = 0 时，(40) 可以写成：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-cyan-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = 1 / (1 + exp(-(x₁ + x₂)))
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(42)</div>
            </div>

            <p className="text-slate-700 mb-4">
              观察图 28 可以发现，当 x₁ → +∞ 趋近正无穷时，(42) 趋近 1，而当法达到 1。当 x₁ → -∞ 趋向于负无穷时，(42) 趋近 0，却也法达到 0。
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-4 rounded-lg shadow">
                <h4 className="font-semibold text-slate-800 mb-3">图 28 (a) 3D视角</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <linearGradient id="sigmoidGrad3D" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 0.7}} />
                      <stop offset="50%" style={{stopColor: '#f3f4f6', stopOpacity: 0.6}} />
                      <stop offset="100%" style={{stopColor: '#ef4444', stopOpacity: 0.7}} />
                    </linearGradient>
                  </defs>
                  
                  <g transform="translate(150, 220)">
                    {/* 坐标轴 */}
                    <line x1="-100" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="0" y1="30" x2="0" y2="-140" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="-70" y1="70" x2="70" y2="-70" stroke="#94a3b8" strokeWidth="1.5" />
                    
                    {/* Sigmoid曲面 - 使用网格效果 */}
                    <path d="M -80,-120 Q -60,-100 -40,-85 T 0,-65 T 40,-50 T 80,-40" 
                          fill="none" stroke="#3b82f6" strokeWidth="1" opacity="0.4"/>
                    <path d="M -80,-100 Q -60,-80 -40,-68 T 0,-52 T 40,-42 T 80,-35" 
                          fill="none" stroke="#3b82f6" strokeWidth="1" opacity="0.4"/>
                    <path d="M -80,-70 Q -60,-55 -40,-45 T 0,-32 T 40,-25 T 80,-20" 
                          fill="none" stroke="#6366f1" strokeWidth="1" opacity="0.5"/>
                    <path d="M -80,-40 Q -60,-30 -40,-22 T 0,-12 T 40,-8 T 80,-5" 
                          fill="none" stroke="#ef4444" strokeWidth="1" opacity="0.5"/>
                    
                    <polygon points="-80,-120 80,-40 80,20 -80,-60" 
                             fill="url(#sigmoidGrad3D)" opacity="0.6" />
                    
                    <text x="-110" y="10" fill="#64748b" fontSize="12">x₁</text>
                    <text x="5" y="-145" fill="#64748b" fontSize="12">y</text>
                    <text x="80" y="-60" fill="#64748b" fontSize="12">x₂</text>
                    <text x="0" y="-100" fill="#4f46e5" fontSize="12" fontWeight="bold">f(x₁, x₂)</text>
                  </g>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 28 (a) f(x₁, x₂) = 1/(1 + exp(-(x₁ + x₂))) 空间曲面
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow">
                <h4 className="font-semibold text-slate-800 mb-3">图 28 (b) 等高线</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <linearGradient id="sigmoidHeat" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#1e3a8a', stopOpacity: 0.9}} />
                      <stop offset="30%" style={{stopColor: '#3b82f6', stopOpacity: 0.7}} />
                      <stop offset="50%" style={{stopColor: '#f3f4f6', stopOpacity: 0.6}} />
                      <stop offset="70%" style={{stopColor: '#f87171', stopOpacity: 0.7}} />
                      <stop offset="100%" style={{stopColor: '#7f1d1d', stopOpacity: 0.9}} />
                    </linearGradient>
                  </defs>
                  
                  <rect x="30" y="30" width="240" height="240" fill="url(#sigmoidHeat)" />
                  
                  {/* 坐标轴 */}
                  <line x1="30" y1="150" x2="270" y2="150" stroke="#64748b" strokeWidth="1" />
                  <line x1="150" y1="30" x2="150" y2="270" stroke="#64748b" strokeWidth="1" />
                  
                  {/* 等高线 - 平行直线 */}
                  <line x1="50" y1="250" x2="250" y2="50" stroke="#1e293b" strokeWidth="2.5" />
                  <line x1="70" y1="230" x2="230" y2="70" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,2" />
                  <line x1="90" y1="210" x2="210" y2="90" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,2" />
                  <line x1="110" y1="190" x2="190" y2="110" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,2" />
                  
                  <text x="145" y="25" fill="#64748b" fontSize="11">x₂</text>
                  <text x="275" y="155" fill="#64748b" fontSize="11">x₁</text>
                  <text x="255" y="60" fill="#1e293b" fontSize="10" fontWeight="bold">x₁ + x₂ = 0</text>
                  
                  {/* 色标 */}
                  <rect x="280" y="80" width="15" height="140" fill="url(#sigmoidHeat)" />
                  <text x="297" y="85" fill="#64748b" fontSize="9">0.96</text>
                  <text x="297" y="155" fill="#64748b" fontSize="9">0.64</text>
                  <text x="297" y="195" fill="#64748b" fontSize="9">0.32</text>
                  <text x="297" y="225" fill="#64748b" fontSize="9">0.00</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 28 (b) f(x₁, x₂) = 1/(1 + exp(-(x₁ + x₂))) 等高线图
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">二元 tanh 函数</h3>
            <p className="text-slate-700 mb-4">
              上一章提到，逻辑函数 S 型函数的一种，而机器学习中，sigmoid 函数很多时候指 tanh() 函数。二元 tanh() 函数形式如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = tanh(γ(w₁x₁ + w₂x₂) + r)
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(44)</div>
            </div>

            <p className="text-slate-700 mb-4">
              写成矩阵运算形式：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-pink-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(<strong>x</strong>) = tanh(γ<strong>w</strong><sup>T</sup><strong>x</strong> + r)
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(45)</div>
            </div>

            <p className="text-slate-700 mb-4">
              <strong className="text-purple-700">举个例子</strong>
            </p>
            <p className="text-slate-700 mb-4">
              γ = 1, w₁ = 1, w₂ = 1, r = 0 时，
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-indigo-400">
              <div className="font-mono text-lg text-center text-slate-800">
                y = f(x₁, x₂) = tanh(x₁ + x₂)
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(46)</div>
            </div>

            <p className="text-slate-700 mb-4">
              图 30 所示为 (46) 对应的曲面以及平面等高线。当 γ 增大时，曲面也变得陡峭。比如，图 31 对应 γ = 4, w₁ = 1, w₂ = 1, r = 0 函数曲面。
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-4 rounded-lg shadow">
                <h4 className="font-semibold text-slate-800 mb-3">图 30 (a) γ = 1</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <linearGradient id="tanhGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 0.8}} />
                      <stop offset="50%" style={{stopColor: '#f3f4f6', stopOpacity: 0.5}} />
                      <stop offset="100%" style={{stopColor: '#dc2626', stopOpacity: 0.8}} />
                    </linearGradient>
                  </defs>
                  
                  <g transform="translate(150, 220)">
                    <line x1="-100" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="0" y1="30" x2="0" y2="-140" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="-70" y1="70" x2="70" y2="-70" stroke="#94a3b8" strokeWidth="1.5" />
                    
                    <polygon points="-80,-110 80,-30 80,30 -80,-50" 
                             fill="url(#tanhGrad1)" opacity="0.7" />
                    
                    <text x="-110" y="10" fill="#64748b" fontSize="12">x₁</text>
                    <text x="5" y="-145" fill="#64748b" fontSize="12">y</text>
                    <text x="80" y="-60" fill="#64748b" fontSize="12">x₂</text>
                    <text x="0" y="-90" fill="#7c3aed" fontSize="12" fontWeight="bold">f(x₁, x₂)</text>
                  </g>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 30 (a) 二元 Sigmoid 核函数, γ = 1, w₁ = 1, w₂ = 1, r = 0
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow">
                <h4 className="font-semibold text-slate-800 mb-3">图 30 (b) 等高线</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <linearGradient id="tanhHeat1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#1e3a8a', stopOpacity: 0.9}} />
                      <stop offset="40%" style={{stopColor: '#3b82f6', stopOpacity: 0.7}} />
                      <stop offset="50%" style={{stopColor: '#f3f4f6', stopOpacity: 0.5}} />
                      <stop offset="60%" style={{stopColor: '#f87171', stopOpacity: 0.7}} />
                      <stop offset="100%" style={{stopColor: '#7f1d1d', stopOpacity: 0.9}} />
                    </linearGradient>
                  </defs>
                  
                  <rect x="30" y="30" width="240" height="240" fill="url(#tanhHeat1)" />
                  
                  <line x1="30" y1="150" x2="270" y2="150" stroke="#64748b" strokeWidth="1" />
                  <line x1="150" y1="30" x2="150" y2="270" stroke="#64748b" strokeWidth="1" />
                  
                  <line x1="50" y1="250" x2="250" y2="50" stroke="#1e293b" strokeWidth="2.5" />
                  <line x1="70" y1="230" x2="230" y2="70" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,2" />
                  <line x1="90" y1="210" x2="210" y2="90" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,2" />
                  
                  <text x="145" y="25" fill="#64748b" fontSize="11">x₂</text>
                  <text x="275" y="155" fill="#64748b" fontSize="11">x₁</text>
                  
                  <rect x="280" y="80" width="15" height="140" fill="url(#tanhHeat1)" />
                  <text x="297" y="85" fill="#64748b" fontSize="9">0.9</text>
                  <text x="297" y="125" fill="#64748b" fontSize="9">0.6</text>
                  <text x="297" y="155" fill="#64748b" fontSize="9">0.3</text>
                  <text x="297" y="185" fill="#64748b" fontSize="9">0.0</text>
                  <text x="297" y="215" fill="#64748b" fontSize="9">-0.3</text>
                  <text x="297" y="225" fill="#64748b" fontSize="9">-0.9</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 30 (b) 等高线图
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-lg shadow">
                <h4 className="font-semibold text-slate-800 mb-3">图 31 (a) γ = 4</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <linearGradient id="tanhGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 0.9}} />
                      <stop offset="48%" style={{stopColor: '#f3f4f6', stopOpacity: 0.4}} />
                      <stop offset="52%" style={{stopColor: '#f3f4f6', stopOpacity: 0.4}} />
                      <stop offset="100%" style={{stopColor: '#dc2626', stopOpacity: 0.9}} />
                    </linearGradient>
                  </defs>
                  
                  <g transform="translate(150, 220)">
                    <line x1="-100" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="0" y1="30" x2="0" y2="-140" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="-70" y1="70" x2="70" y2="-70" stroke="#94a3b8" strokeWidth="1.5" />
                    
                    <polygon points="-80,-110 -10,-75 20,-55 80,-25 80,30 20,5 -10,-15 -80,-50" 
                             fill="url(#tanhGrad4)" opacity="0.8" />
                    
                    <text x="-110" y="10" fill="#64748b" fontSize="12">x₁</text>
                    <text x="5" y="-145" fill="#64748b" fontSize="12">y</text>
                    <text x="80" y="-60" fill="#64748b" fontSize="12">x₂</text>
                    <text x="0" y="-90" fill="#7c3aed" fontSize="12" fontWeight="bold">f(x₁, x₂)</text>
                  </g>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 31 (a) 二元 Sigmoid 核函数, γ = 4, w₁ = 1, w₂ = 1, r = 0
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow">
                <h4 className="font-semibold text-slate-800 mb-3">图 31 (b) 等高线</h4>
                <svg viewBox="0 0 300 300" className="w-full">
                  <defs>
                    <linearGradient id="tanhHeat4" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#1e3a8a', stopOpacity: 0.95}} />
                      <stop offset="48%" style={{stopColor: '#3b82f6', stopOpacity: 0.8}} />
                      <stop offset="50%" style={{stopColor: '#f3f4f6', stopOpacity: 0.3}} />
                      <stop offset="52%" style={{stopColor: '#f87171', stopOpacity: 0.8}} />
                      <stop offset="100%" style={{stopColor: '#7f1d1d', stopOpacity: 0.95}} />
                    </linearGradient>
                  </defs>
                  
                  <rect x="30" y="30" width="240" height="240" fill="url(#tanhHeat4)" />
                  
                  <line x1="30" y1="150" x2="270" y2="150" stroke="#64748b" strokeWidth="1" />
                  <line x1="150" y1="30" x2="150" y2="270" stroke="#64748b" strokeWidth="1" />
                  
                  <line x1="50" y1="250" x2="250" y2="50" stroke="#1e293b" strokeWidth="3" />
                  
                  <text x="145" y="25" fill="#64748b" fontSize="11">x₂</text>
                  <text x="275" y="155" fill="#64748b" fontSize="11">x₁</text>
                  
                  <rect x="280" y="80" width="15" height="140" fill="url(#tanhHeat4)" />
                  <text x="297" y="85" fill="#64748b" fontSize="9">0.9</text>
                  <text x="297" y="155" fill="#64748b" fontSize="9">0.0</text>
                  <text x="297" y="225" fill="#64748b" fontSize="9">-0.9</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 31 (b) 等高线图
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 13.9 高斯函数：机器学习的多面手 */}
        <section className="mb-16" id="section-13-9">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            13.9 高斯函数：机器学习的多面手
          </h2>
          
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">从一元到二元高斯函数</h3>
            <p className="text-slate-700 mb-4">
              高斯函数（Gaussian function）是机器学习中应用最广泛的函数之一。一元高斯函数在第12章已经介绍，其形式为：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-teal-400">
              <div className="font-mono text-lg text-slate-800">
                f(x) = a · exp(-(x - μ)² / (2σ²))　　(42)
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              二元高斯函数将其扩展到二维空间，形成一个钟形曲面。最简单的标准形式为：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-teal-400">
              <div className="font-mono text-lg text-slate-800">
                f(x₁, x₂) = exp(-(x₁² + x₂²) / 2)　　(43)
              </div>
            </div>
            <p className="text-slate-700">
              这个函数在原点处达到最大值1，随着距离增加呈指数衰减，形成对称的钟形曲面。
            </p>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">各向同性高斯函数</h3>
            <p className="text-slate-700 mb-4">
              当在两个方向上的标准差相同时，我们得到各向同性（isotropic）高斯函数：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-cyan-400">
              <div className="font-mono text-lg text-slate-800">
                f(x₁, x₂) = A · exp(-((x₁ - μ₁)² + (x₂ - μ₂)²) / (2σ²))　　(44)
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              其中，(μ₁, μ₂) 是均值点（钟形曲面的中心），σ 是标准差（控制曲面的宽度），A 是振幅（控制峰值高度）。
            </p>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
              <p className="text-sm text-slate-700">
                <strong className="text-blue-900">💡 几何直观：</strong>各向同性高斯函数的等高线是正圆，曲面在所有方向上衰减速度相同。
                这类似于在平静水面投入石子产生的同心圆波纹。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">各向异性高斯函数</h3>
            <p className="text-slate-700 mb-4">
              当在两个方向上的标准差不同时，我们得到各向异性（anisotropic）高斯函数：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-indigo-400">
              <div className="font-mono text-lg text-slate-800">
                f(x₁, x₂) = A · exp(-((x₁ - μ₁)² / (2σ₁²) + (x₂ - μ₂)² / (2σ₂²)))　　(45)
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              σ₁ 和 σ₂ 分别控制在 x₁ 和 x₂ 方向上的扩散程度。等高线为同轴椭圆，主轴与坐标轴平行。
            </p>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">一般形式：带旋转的高斯函数</h3>
            <p className="text-slate-700 mb-4">
              更一般的二元高斯函数可以表示为矩阵形式，允许椭圆等高线旋转任意角度：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-lg text-slate-800">
                f(x₁, x₂) = A · exp(-½ · (x - μ)ᵀ · Σ⁻¹ · (x - μ))　　(46)
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              其中，x = [x₁, x₂]ᵀ 是位置向量，μ = [μ₁, μ₂]ᵀ 是均值向量，Σ 是协方差矩阵：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-lg text-slate-800">
                Σ = [σ₁²    ρσ₁σ₂]<br/>
                    [ρσ₁σ₂  σ₂²  ]　　(47)
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              参数 ρ 称为相关系数（correlation coefficient），取值范围为 [-1, 1]：
            </p>
            <ul className="space-y-2 text-slate-700 ml-6">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">•</span>
                <span>ρ = 0：两个变量独立，等高线主轴与坐标轴平行</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">•</span>
                <span>ρ &gt; 0：正相关，等高线椭圆从左下到右上倾斜</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">•</span>
                <span>ρ &lt; 0：负相关，等高线椭圆从左上到右下倾斜</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">高斯函数的性质</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">归一化性质</h4>
                <p className="text-sm text-slate-700">
                  二元高斯函数在整个平面上的积分等于 2πσ₁σ₂√(1-ρ²)。
                  在概率论中，通过适当的归一化常数可以使其成为概率密度函数。
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-pink-900 mb-2">可分离性</h4>
                <p className="text-sm text-slate-700">
                  当 ρ = 0 时，二元高斯函数可分离为两个一元高斯函数的乘积：
                  f(x₁, x₂) = f₁(x₁) · f₂(x₂)
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">平滑性</h4>
                <p className="text-sm text-slate-700">
                  高斯函数在整个定义域上无限次可微，这使其成为数学分析中理想的平滑函数。
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-pink-900 mb-2">局部性</h4>
                <p className="text-sm text-slate-700">
                  高斯函数随着距离中心点的增加快速衰减，大部分"能量"集中在中心附近，
                  具有良好的局部支撑特性。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">机器学习中的应用</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg border-l-4 border-pink-400">
                <h4 className="font-semibold text-pink-900 mb-2">1. 高斯分布（正态分布）</h4>
                <p className="text-sm text-slate-700">
                  二元高斯函数是二维正态分布的概率密度函数。许多自然现象和测量误差都服从正态分布，
                  这使得高斯分布成为统计推断和机器学习的基础。
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-rose-400">
                <h4 className="font-semibold text-rose-900 mb-2">2. 径向基函数（RBF）网络</h4>
                <p className="text-sm text-slate-700">
                  RBF网络使用高斯函数作为激活函数。每个隐藏单元对应一个高斯核，
                  网络输出是多个高斯函数的加权和，可以逼近任意连续函数。
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-pink-400">
                <h4 className="font-semibold text-pink-900 mb-2">3. 高斯核（RBF核）</h4>
                <p className="text-sm text-slate-700">
                  支持向量机（SVM）和高斯过程中常用的核函数。高斯核定义为 k(x, x') = exp(-||x - x'||² / (2σ²))，
                  可以将数据映射到无限维特征空间。
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-rose-400">
                <h4 className="font-semibold text-rose-900 mb-2">4. 高斯混合模型（GMM）</h4>
                <p className="text-sm text-slate-700">
                  用多个高斯分布的加权和来拟合复杂的数据分布。每个高斯分量对应数据的一个簇，
                  广泛应用于聚类分析和密度估计。
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-pink-400">
                <h4 className="font-semibold text-pink-900 mb-2">5. 图像处理中的高斯滤波</h4>
                <p className="text-sm text-slate-700">
                  高斯函数用于图像平滑和去噪。二维高斯核作为卷积核，可以在保留边缘的同时减少噪声。
                  高斯金字塔和拉普拉斯金字塔是多尺度图像分析的重要工具。
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border-l-4 border-rose-400">
                <h4 className="font-semibold text-rose-900 mb-2">6. 贝叶斯推断</h4>
                <p className="text-sm text-slate-700">
                  高斯分布是共轭先验的典型例子。在贝叶斯线性回归中，假设先验和似然都是高斯分布，
                  后验分布也保持高斯形式，便于计算。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border-2 border-teal-200 mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">可视化示例</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-teal-900 mb-3">各向同性高斯函数 (σ₁ = σ₂ = 1, ρ = 0)</h4>
                <svg viewBox="0 0 320 260" className="w-full border border-slate-200 rounded">
                  <defs>
                    <linearGradient id="gaussIso1" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#0ea5e9" />
                      <stop offset="50%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#14b8a6" />
                    </linearGradient>
                  </defs>
                  <rect width="320" height="260" fill="#f8fafc"/>
                  <line x1="40" y1="220" x2="280" y2="220" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="160" y1="240" x2="160" y2="20" stroke="#94a3b8" strokeWidth="1"/>
                  <text x="275" y="235" fill="#64748b" fontSize="11">x₁</text>
                  <text x="165" y="30" fill="#64748b" fontSize="11">x₂</text>
                  <ellipse cx="160" cy="120" rx="80" ry="80" fill="none" stroke="#0ea5e9" strokeWidth="2" opacity="0.3"/>
                  <ellipse cx="160" cy="120" rx="60" ry="60" fill="none" stroke="#06b6d4" strokeWidth="2" opacity="0.5"/>
                  <ellipse cx="160" cy="120" rx="40" ry="40" fill="none" stroke="#14b8a6" strokeWidth="2" opacity="0.7"/>
                  <ellipse cx="160" cy="120" rx="20" ry="20" fill="none" stroke="#0d9488" strokeWidth="2"/>
                  <circle cx="160" cy="120" r="4" fill="#0f766e"/>
                  <text x="10" y="15" fill="#0f766e" fontSize="12" fontWeight="bold">f(x₁,x₂) = exp(-(x₁²+x₂²)/2)</text>
                  <text x="10" y="250" fill="#64748b" fontSize="10">等高线为正圆</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 32 (a) 各向同性
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-purple-900 mb-3">各向异性高斯函数 (σ₁ = 2, σ₂ = 1, ρ = 0)</h4>
                <svg viewBox="0 0 320 260" className="w-full border border-slate-200 rounded">
                  <rect width="320" height="260" fill="#f8fafc"/>
                  <line x1="40" y1="220" x2="280" y2="220" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="160" y1="240" x2="160" y2="20" stroke="#94a3b8" strokeWidth="1"/>
                  <text x="275" y="235" fill="#64748b" fontSize="11">x₁</text>
                  <text x="165" y="30" fill="#64748b" fontSize="11">x₂</text>
                  <ellipse cx="160" cy="120" rx="100" ry="50" fill="none" stroke="#a855f7" strokeWidth="2" opacity="0.3"/>
                  <ellipse cx="160" cy="120" rx="75" ry="37.5" fill="none" stroke="#9333ea" strokeWidth="2" opacity="0.5"/>
                  <ellipse cx="160" cy="120" rx="50" ry="25" fill="none" stroke="#7c3aed" strokeWidth="2" opacity="0.7"/>
                  <ellipse cx="160" cy="120" rx="25" ry="12.5" fill="none" stroke="#6d28d9" strokeWidth="2"/>
                  <circle cx="160" cy="120" r="4" fill="#5b21b6"/>
                  <text x="10" y="15" fill="#5b21b6" fontSize="11" fontWeight="bold">f(x₁,x₂) = exp(-(x₁²/8+x₂²/2))</text>
                  <text x="10" y="250" fill="#64748b" fontSize="10">等高线为椭圆（轴对齐）</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 32 (b) 各向异性
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border-2 border-purple-200 mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">带旋转的高斯函数</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-semibold text-indigo-900 mb-3 text-center">ρ = 0.5（正相关）</h4>
                <svg viewBox="0 0 220 220" className="w-full border border-slate-200 rounded">
                  <rect width="220" height="220" fill="#f8fafc"/>
                  <line x1="30" y1="190" x2="190" y2="190" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="110" y1="210" x2="110" y2="30" stroke="#94a3b8" strokeWidth="1"/>
                  <ellipse cx="110" cy="110" rx="70" ry="40" transform="rotate(30 110 110)" fill="none" stroke="#6366f1" strokeWidth="2" opacity="0.3"/>
                  <ellipse cx="110" cy="110" rx="52.5" ry="30" transform="rotate(30 110 110)" fill="none" stroke="#4f46e5" strokeWidth="2" opacity="0.5"/>
                  <ellipse cx="110" cy="110" rx="35" ry="20" transform="rotate(30 110 110)" fill="none" stroke="#4338ca" strokeWidth="2" opacity="0.7"/>
                  <circle cx="110" cy="110" r="3" fill="#3730a3"/>
                  <text x="10" y="215" fill="#64748b" fontSize="9">左下→右上倾斜</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 33 (a) 正相关
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-purple-900 mb-3 text-center">ρ = 0（独立）</h4>
                <svg viewBox="0 0 220 220" className="w-full border border-slate-200 rounded">
                  <rect width="220" height="220" fill="#f8fafc"/>
                  <line x1="30" y1="190" x2="190" y2="190" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="110" y1="210" x2="110" y2="30" stroke="#94a3b8" strokeWidth="1"/>
                  <ellipse cx="110" cy="110" rx="70" ry="40" fill="none" stroke="#a855f7" strokeWidth="2" opacity="0.3"/>
                  <ellipse cx="110" cy="110" rx="52.5" ry="30" fill="none" stroke="#9333ea" strokeWidth="2" opacity="0.5"/>
                  <ellipse cx="110" cy="110" rx="35" ry="20" fill="none" stroke="#7c3aed" strokeWidth="2" opacity="0.7"/>
                  <circle cx="110" cy="110" r="3" fill="#6d28d9"/>
                  <text x="10" y="215" fill="#64748b" fontSize="9">主轴平行坐标轴</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 33 (b) 独立
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-pink-900 mb-3 text-center">ρ = -0.5（负相关）</h4>
                <svg viewBox="0 0 220 220" className="w-full border border-slate-200 rounded">
                  <rect width="220" height="220" fill="#f8fafc"/>
                  <line x1="30" y1="190" x2="190" y2="190" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="110" y1="210" x2="110" y2="30" stroke="#94a3b8" strokeWidth="1"/>
                  <ellipse cx="110" cy="110" rx="70" ry="40" transform="rotate(-30 110 110)" fill="none" stroke="#ec4899" strokeWidth="2" opacity="0.3"/>
                  <ellipse cx="110" cy="110" rx="52.5" ry="30" transform="rotate(-30 110 110)" fill="none" stroke="#db2777" strokeWidth="2" opacity="0.5"/>
                  <ellipse cx="110" cy="110" rx="35" ry="20" transform="rotate(-30 110 110)" fill="none" stroke="#be185d" strokeWidth="2" opacity="0.7"/>
                  <circle cx="110" cy="110" r="3" fill="#9f1239"/>
                  <text x="10" y="215" fill="#64748b" fontSize="9">左上→右下倾斜</text>
                </svg>
                <p className="text-sm text-slate-600 mt-2 text-center">
                  图 33 (c) 负相关
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-rose-50 to-orange-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-slate-800 mb-4">小结</h3>
            <p className="text-slate-700 mb-4">
              高斯函数是机器学习中最重要的函数之一，具有优美的数学性质和广泛的应用。
              从概率分布到核方法，从图像处理到贝叶斯推断，高斯函数无处不在。
            </p>
            <div className="bg-white p-4 rounded-lg">
              <p className="text-sm text-slate-700">
                <strong className="text-orange-900">🎯 关键要点：</strong>
                理解高斯函数的几何形状（钟形曲面）、等高线（椭圆）、参数含义（均值、标准差、相关系数）
                以及它在机器学习中的多样化应用，是深入学习概率论、统计学和机器学习算法的基础。
              </p>
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-orange-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📐</div>
                <div className="font-semibold text-blue-900">线性平面</div>
                <div className="text-xs text-slate-600 mt-2">f = w₁x₁ + w₂x₂ + b</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">⭕</div>
                <div className="font-semibold text-orange-900">正圆抛物面</div>
                <div className="text-xs text-slate-600 mt-2">f = w(x₁² + x₂²) + b</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">⬭</div>
                <div className="font-semibold text-purple-900">椭圆抛物面</div>
                <div className="text-xs text-slate-600 mt-2">f = w₁x₁² + w₂x₂² + b</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🐎</div>
                <div className="font-semibold text-green-900">双曲抛物面</div>
                <div className="text-xs text-slate-600 mt-2">f = x₁²/a² - x₂²/b²</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">⛰️</div>
                <div className="font-semibold text-pink-900">山谷/山脊面</div>
                <div className="text-xs text-slate-600 mt-2">无数极值点</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔺</div>
                <div className="font-semibold text-cyan-900">锥面</div>
                <div className="text-xs text-slate-600 mt-2">f = ±√(x₁² + x₂²)</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📊</div>
                <div className="font-semibold text-amber-900">绝对值函数</div>
                <div className="text-xs text-slate-600 mt-2">f = |x₁|ᵖ + |x₂|ᵖ</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📈</div>
                <div className="font-semibold text-indigo-900">逻辑函数</div>
                <div className="text-xs text-slate-600 mt-2">f = 1/(1 + e⁻ᶻ)</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔔</div>
                <div className="font-semibold text-teal-900">高斯函数</div>
                <div className="text-xs text-slate-600 mt-2">f = e⁻⁽ˣ²⁺ʸ²⁾</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>二元一次函数在三维空间中表示为平面，等高线为平行直线</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>平面的倾斜方向由系数 w₁ 和 w₂ 决定，梯度向量垂直于等高线</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">▸</span>
                  <span>正圆抛物面的等高线为同心圆，当 w₁ = w₂ 时形成，各向同性</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>椭圆抛物面的等高线为同心椭圆，当 w₁ ≠ w₂ 时形成，各向异性</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>抛物面的开口方向由系数正负决定，正值开口朝上，负值开口朝下</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">▸</span>
                  <span>双曲抛物面（马鞍面）的等高线为双曲线，鞍点既不是最大值也不是最小值</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 mt-1">▸</span>
                  <span>山谷面和山脊面有无数极值点，分别位于一条直线或斜线上</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-1">▸</span>
                  <span>锥面是正圆抛物面开方得到的曲面，等高线为同心圆，可以向上、向下或双向</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">▸</span>
                  <span>绝对值函数与超椭圆相关，参数 p 控制等高线形状，L1和L2正则化都是绝对值函数的应用</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-1">▸</span>
                  <span>逻辑函数将线性函数映射到(0,1)区间，广泛应用于分类问题和概率建模</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 mt-1">▸</span>
                  <span>高斯函数是机器学习中最重要的函数之一，从概率分布到核方法都有广泛应用</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-600 mt-1">▸</span>
                  <span>复杂曲面可由多个简单曲面叠加而成，这是理解机器学习算法的重要几何视角</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-600 mt-1">▸</span>
                  <span>3D曲面和等高线图是理解二元函数的两种互补视角</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-600 mt-1">▸</span>
                  <span>所有平面和二次曲面都可表示为一般形式：f(x₁, x₂) = ax₁² + bx₁x₂ + cx₂² + dx₁ + ex₂ + f</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-blue-900 mb-4">🎯 实际应用</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">线性回归</strong>
                <p className="text-sm text-slate-600 mt-2">
                  多元线性回归模型用平面拟合数据点，预测因变量。二元一次函数是最简单的预测模型。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">地形可视化</strong>
                <p className="text-sm text-slate-600 mt-2">
                  等高线图是地图的基础，表示海拔高度相等的点。二元函数等高线直观展示地形起伏。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">物理场</strong>
                <p className="text-sm text-slate-600 mt-2">
                  温度场、电场等物理量的空间分布用二元函数表示，抛物面描述能量分布。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-orange-700">最小二乘法</strong>
                <p className="text-sm text-slate-600 mt-2">
                  误差平方和形成抛物面，最优解在顶点处。正圆抛物面使优化更加简单高效。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-pink-700">L2 正则化</strong>
                <p className="text-sm text-slate-600 mt-2">
                  岭回归通过添加正圆抛物面项，使损失函数等高线更圆，改善优化性能。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-amber-700">二次优化问题</strong>
                <p className="text-sm text-slate-600 mt-2">
                  二次规划问题的目标函数为椭圆抛物面，广泛应用于机器学习和运筹学。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">鞍点问题</strong>
                <p className="text-sm text-slate-600 mt-2">
                  深度学习优化中常遇到鞍点，双曲抛物面帮助理解鞍点附近的梯度行为和逃逸策略。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-rose-700">主成分分析</strong>
                <p className="text-sm text-slate-600 mt-2">
                  山谷面和山脊面体现数据的主要方向和次要方向，是理解PCA降维的几何基础。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-teal-700">建筑曲面设计</strong>
                <p className="text-sm text-slate-600 mt-2">
                  双曲抛物面具有优美的几何性质，广泛应用于建筑设计，如马鞍形屋顶结构。
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch12" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch12 函数进阶
          </Link>
          <Link 
            href="/book3/ch14" 
            className="px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch14 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
