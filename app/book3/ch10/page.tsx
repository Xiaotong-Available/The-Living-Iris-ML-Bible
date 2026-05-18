'use client';

import Link from 'next/link';
import MonotonicityDemo from '@/components/book3/MonotonicityDemo';
import BivariateFunction3DExplorer from '@/components/book3/BivariateFunction3DExplorer';

export default function Chapter10() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-cyan-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第10章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">函数</h1>
          <p className="text-2xl text-cyan-100 mb-2">Functions</p>
          <p className="text-cyan-200">单调性、二元函数与多维可视化</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch09" 
            className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch09 圆锥曲线</span>
          </Link>
          <Link 
            href="/book3/ch11" 
            className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch11 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-cyan-900 mb-3">📚 本章内容</h2>
          <p className="text-cyan-800 mb-4">
            本章介绍函数的基本性质和可视化方法，包括一元函数的单调性分析和二元函数的多视角3D可视化。
            通过交互式探索，理解函数的增减性、切片视图、等高线和投影等概念。
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">10.1</strong>
              <div className="text-sm text-slate-600">函数单调性</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">10.2</strong>
              <div className="text-sm text-slate-600">二元函数可视化</div>
            </div>
          </div>
        </div>

        {/* 10.1 函数单调性 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            10.1 函数单调性
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              函数的单调性描述了函数值随自变量增大而增大或减小的性质。
              单调递增区间满足 f'(x) {'>'} 0，单调递减区间满足 f'(x) {'<'} 0。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">单调递增：</strong>
                <div className="text-sm text-slate-700 mt-2">
                  对于区间I内任意x₁ {'<'} x₂，都有f(x₁) {'<'} f(x₂)
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-red-700">单调递减：</strong>
                <div className="text-sm text-slate-700 mt-2">
                  对于区间I内任意x₁ {'<'} x₂，都有f(x₁) {'>'} f(x₂)
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <MonotonicityDemo />
          </div>
        </section>

        {/* 10.2 一元函数：一个自变量 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            10.2 一元函数：一个自变量
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              如果函数 f(x) 作为唯一一输入值，输出值写作 y = f(x)，函数就是一元函数，也就是说，有一个
              自变量的函数叫做<strong>一元函数</strong> (univariate function)。
            </p>
            <div className="bg-white/80 border-l-4 border-green-500 p-4 rounded mb-4">
              <p className="text-slate-700 text-sm">
                ⚠️ <strong>注意：</strong>定义域中任一 x 在值域中有唯一一对应的 y。当然，不同 x 可以对应一样的函数值 f(x)。
              </p>
            </div>
            <p className="text-slate-700 mb-4">
              平面直角坐标系中，一般用线图 (line plot 或 line chart) 作为函数的可视化方案。
            </p>
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-semibold text-green-700 mb-2">Peaks函数：</div>
              <div className="font-mono text-xs text-slate-700">
                f(x,y) = 3(1-x)²e^(-x²-(y+1)²) - 10(x/5-x³-y⁵)e^(-x²-y²) - (1/3)e^(-(x+1)²-y²)
              </div>
            </div>
            <div className="grid md:grid-cols-4 gap-3 text-xs">
              <div className="bg-white p-2 rounded">
                <strong className="text-blue-700">3D曲面：</strong>
                <div className="text-slate-600">完整空间视图</div>
              </div>
              <div className="bg-white p-2 rounded">
                <strong className="text-green-700">切片视图：</strong>
                <div className="text-slate-600">固定x或y</div>
              </div>
              <div className="bg-white p-2 rounded">
                <strong className="text-purple-700">等高线：</strong>
                <div className="text-slate-600">俯视高度</div>
              </div>
              <div className="bg-white p-2 rounded">
                <strong className="text-pink-700">投影：</strong>
                <div className="text-slate-600">不同方向</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <BivariateFunction3DExplorer />
          </div>
        </section>

        {/* 10.4 二元函数：两个自变量 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            10.4 二元函数：两个自变量
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-8">
            <p className="text-slate-700 mb-4">
              有两个自变量函数叫做<strong>二元函数</strong> (bivariate function)，比如 y = f(x₁, x₂)。
              本书常常借助三维直角坐标系可视化二元函数。图 18 所示为二元函数映射关系以及几个示例。
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-5 rounded-lg border border-blue-200">
                <h3 className="font-bold text-blue-800 mb-4 text-center">二元函数映射关系</h3>
                <div className="flex items-center justify-center gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="text-xs text-slate-600 text-center mb-1">x₁, x₂</div>
                    {Array.from({length: 6}).map((_, i) => (
                      <div key={i} className="flex gap-1">
                        <div className="w-10 h-6 bg-blue-400 rounded flex items-center justify-center text-white text-xs">
                          x₁
                        </div>
                        <div className="w-10 h-6 bg-blue-400 rounded flex items-center justify-center text-white text-xs">
                          x₂
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="text-xs text-slate-600 mb-1">y = f(x₁, x₂)</div>
                    <svg className="w-12 h-32" viewBox="0 0 40 120">
                      {Array.from({length: 6}).map((_, i) => (
                        <line key={i} x1="0" y1={i*20 + 10} x2="35" y2={i*20 + 10} 
                              stroke="#94a3b8" strokeWidth="1.5"/>
                      ))}
                      <polygon points="32,58 40,62 32,66" fill="#94a3b8"/>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-xs text-slate-600 text-center mb-1">y</div>
                    {Array.from({length: 6}).map((_, i) => (
                      <div key={i} className="w-14 h-6 bg-green-400 rounded flex items-center justify-center text-white text-xs">
                        y{i+1}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-lg border border-blue-200">
                <h3 className="font-bold text-blue-800 mb-4 text-center">二元函数示例</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-slate-200 p-2 rounded">
                    <div className="w-full h-20 bg-gradient-to-br from-yellow-200 via-green-300 to-blue-400 rounded mb-2 relative overflow-hidden">
                      <div className="absolute inset-0" style={{
                        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.1) 10px, rgba(255,255,255,.1) 20px)'
                      }}/>
                    </div>
                    <div className="text-xs text-center text-slate-600">平面</div>
                  </div>
                  <div className="border border-slate-200 p-2 rounded">
                    <div className="w-full h-20 bg-gradient-to-br from-blue-400 via-purple-300 to-yellow-300 rounded mb-2 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-red-400 opacity-80"/>
                      </div>
                    </div>
                    <div className="text-xs text-center text-slate-600">碗型</div>
                  </div>
                  <div className="border border-slate-200 p-2 rounded">
                    <div className="w-full h-20 bg-gradient-to-br from-blue-300 via-green-400 to-yellow-300 rounded mb-2 relative overflow-hidden">
                      <div className="absolute inset-0" style={{
                        background: 'radial-gradient(circle at 30% 30%, #3b82f6 0%, #10b981 50%, #fbbf24 100%)'
                      }}/>
                    </div>
                    <div className="text-xs text-center text-slate-600">锥型</div>
                  </div>
                  <div className="border border-slate-200 p-2 rounded">
                    <div className="w-full h-20 bg-gradient-to-br from-yellow-300 via-green-300 to-blue-400 rounded mb-2 relative overflow-hidden">
                      <div className="absolute inset-0" style={{
                        background: 'linear-gradient(to right, #fbbf24 0%, #10b981 25%, #3b82f6 50%, #10b981 75%, #fbbf24 100%)'
                      }}/>
                    </div>
                    <div className="text-xs text-center text-slate-600">马鞍型</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/80 border-l-4 border-blue-500 p-4 rounded">
              <p className="text-slate-700 text-sm mb-2">
                📝 <strong>示例：</strong>二元一次函数 y = f(x₁, x₂) = x₁ + x₂ 有 x₁ 和 x₂ 两个自变量。
                当 x₁ 和 x₂ 取值分别为 x₁ = 2, x₂ = 4，函数值 f(x₁ = 2, x₂ = 4) = 2 + 4 = 6。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200 mb-8">
            <p className="text-slate-700 text-sm">
              💡 此外，有多个自变量函数叫做<strong>多元函数</strong> (multivariate function)，
              比如 y = f(x₁, x₂, ..., xD) 有 D 个自变量。
            </p>
          </div>

          {/* 网格化数据 */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-cyan-800 mb-4 flex items-center gap-2">
              <span className="bg-cyan-100 px-3 py-1 rounded">网格化数据</span>
            </h3>
            
            <div className="bg-white border border-cyan-200 rounded-lg p-6 mb-6">
              <p className="text-slate-700 mb-4">
                为了获得 f(x₁, x₂) 在三维空间的图形，需要提供一系列整齐的网格化坐标值 (x₁, x₂)，如下：
              </p>
              
              <div className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded mb-4">
                <div className="font-mono text-sm text-center mb-3">
                  (x₁, x₂) = [(-4,-4) (-2,-4) (0,-4) (2,-4) (4,-4)]
                </div>
                <div className="font-mono text-sm text-center mb-3">
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[(-4,-2) (-2,-2) (0,-2) (2,-2) (4,-2)]
                </div>
                <div className="font-mono text-sm text-center mb-3">
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[(-4,0) (-2,0) (0,0) (2,0) (4,0)]
                </div>
                <div className="font-mono text-sm text-center mb-3">
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[(-4,2) (-2,2) (0,2) (2,2) (4,2)]
                </div>
                <div className="font-mono text-sm text-center">
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[(-4,4) (-2,4) (0,4) (2,4) (4,4)]
                </div>
                <p className="text-center text-xs text-slate-600 mt-3">(10)</p>
              </div>

              <p className="text-slate-700 mb-4">
                将上述坐标点 x₁ 和 x₂ 分离并写成两个矩阵形式：
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 p-4 rounded-lg">
                  <h4 className="font-bold text-green-800 mb-3 text-center">x₁ 矩阵（列相同）</h4>
                  <div className="bg-white p-3 rounded">
                    <div className="font-mono text-xs text-center">
                      <div>[-4  -2   0   2   4]</div>
                      <div>[-4  -2   0   2   4]</div>
                      <div>[-4  -2   0   2   4]</div>
                      <div>[-4  -2   0   2   4]</div>
                      <div>[-4  -2   0   2   4]</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 text-center">
                    x₁ 的每个值代表点的横坐标值
                  </p>
                </div>

                <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200 p-4 rounded-lg">
                  <h4 className="font-bold text-amber-800 mb-3 text-center">x₂ 矩阵（行相同）</h4>
                  <div className="bg-white p-3 rounded">
                    <div className="font-mono text-xs text-center">
                      <div>[-4  -4  -4  -4  -4]</div>
                      <div>[-2  -2  -2  -2  -2]</div>
                      <div>[ 0   0   0   0   0]</div>
                      <div>[ 2   2   2   2   2]</div>
                      <div>[ 4   4   4   4   4]</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 text-center">
                    x₂ 的每个值代表点的纵坐标值
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 p-4 rounded mb-4">
                <p className="text-sm text-slate-700">
                  <strong className="text-blue-800">公式 (11)：</strong>
                  式中，x₁ 的每个值代表点的横坐标值，x₂ 的每个值代表点的纵坐标值。
                  🐍 <code className="bg-white px-2 py-1 rounded text-xs">numpy.meshgrid()</code> 可以用来获得网格化数据。
                </p>
              </div>

              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded mb-4">
                <p className="text-sm text-slate-700">
                  ⚠️ <strong>注意：</strong>上式中 x₁ 和 x₂ 仅仅是示意，本书矩阵一般记号都是大写字母，
                  如 A、V、X 等。
                </p>
              </div>

              <p className="text-slate-700 mb-4">
                y = f(x₁, x₂) = x₁ + x₂ 这个二元函数便是将 (11) 相同位置的数值相加得到函数值 f(x₁, x₂) 的矩阵：
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 p-5 rounded-lg">
                <div className="flex items-center justify-center gap-4 flex-wrap text-xs font-mono">
                  <div className="text-center">
                    <div className="mb-2">f(x₁, x₂) = x₁ + x₂ =</div>
                  </div>
                  <div className="bg-white p-3 rounded border border-blue-300">
                    <div>[-4  -2   0   2   4]</div>
                    <div>[-4  -2   0   2   4]</div>
                    <div>[-4  -2   0   2   4]</div>
                    <div>[-4  -2   0   2   4]</div>
                    <div>[-4  -2   0   2   4]</div>
                  </div>
                  <div className="text-2xl">+</div>
                  <div className="bg-white p-3 rounded border border-amber-300">
                    <div>[-4  -4  -4  -4  -4]</div>
                    <div>[-2  -2  -2  -2  -2]</div>
                    <div>[ 0   0   0   0   0]</div>
                    <div>[ 2   2   2   2   2]</div>
                    <div>[ 4   4   4   4   4]</div>
                  </div>
                  <div className="text-2xl">=</div>
                  <div className="bg-white p-3 rounded border border-green-300">
                    <div>[-8  -6  -4  -2   0]</div>
                    <div>[-6  -4  -2   0   2]</div>
                    <div>[-4  -2   0   2   4]</div>
                    <div>[-2   0   2   4   6]</div>
                    <div>[ 0   2   4   6   8]</div>
                  </div>
                </div>
                <p className="text-center text-xs text-slate-600 mt-3">(12)</p>
              </div>
            </div>

            <div className="bg-white border border-cyan-200 rounded-lg p-6">
              <p className="text-slate-700 mb-4">
                <strong>图 19</strong> 所示为 f(x₁, x₂) = x₁ + x₂ 对应的三维空间平面。函数 f() 则代表某种规则，
                将网格化数据从 x₁x₂ 平面映射到三维空间。
              </p>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-lg">
                <div className="relative">
                  <svg className="w-full h-64" viewBox="0 0 400 250">
                    <defs>
                      <linearGradient id="planeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 0.3}} />
                        <stop offset="50%" style={{stopColor: '#10b981', stopOpacity: 0.4}} />
                        <stop offset="100%" style={{stopColor: '#fbbf24', stopOpacity: 0.3}} />
                      </linearGradient>
                    </defs>
                    
                    {/* 坐标轴 */}
                    <line x1="50" y1="200" x2="350" y2="200" stroke="#64748b" strokeWidth="2"/>
                    <line x1="50" y1="200" x2="20" y2="150" stroke="#64748b" strokeWidth="2"/>
                    <line x1="50" y1="200" x2="50" y2="50" stroke="#64748b" strokeWidth="2"/>
                    
                    {/* 网格平面 */}
                    {Array.from({length: 5}).map((_, i) => (
                      <g key={`row-${i}`}>
                        {Array.from({length: 5}).map((_, j) => {
                          const x = 100 + j * 50 - i * 6;
                          const y = 180 - i * 25;
                          const nextX = x + 50;
                          const nextY = y;
                          const nextI_X = x - 6;
                          const nextI_Y = y - 25;
                          return (
                            <g key={`cell-${i}-${j}`}>
                              {j < 4 && <line x1={x} y1={y} x2={nextX} y2={nextY} stroke="#3b82f6" strokeWidth="1.5" opacity="0.6"/>}
                              {i < 4 && <line x1={x} y1={y} x2={nextI_X} y2={nextI_Y} stroke="#3b82f6" strokeWidth="1.5" opacity="0.6"/>}
                              <circle cx={x} cy={y} r="3" fill="#3b82f6"/>
                            </g>
                          );
                        })}
                      </g>
                    ))}
                    
                    {/* 标签 */}
                    <text x="355" y="205" fill="#64748b" fontSize="14">x₁</text>
                    <text x="10" y="145" fill="#64748b" fontSize="14">x₂</text>
                    <text x="55" y="45" fill="#64748b" fontSize="14">f(x₁, x₂)</text>
                    
                    {/* 平面示意 */}
                    <path d="M 100 180 L 300 180 L 270 80 L 70 80 Z" fill="url(#planeGrad)" stroke="#3b82f6" strokeWidth="2" opacity="0.7"/>
                  </svg>
                  
                  <div className="text-center mt-4">
                    <p className="text-sm text-slate-600">图 19. f(x₁, x₂) = x₁ + x₂ 对应的三维空间平面</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                <p className="text-sm text-slate-700">
                  💡 这就是前文提到的，在绘制函数图像时，比如二元函数曲面，实际上输入的函数值都是离散的、
                  网格化的。当然，网格越密，函数曲面越精细。
                </p>
                <p className="text-sm text-slate-700 mt-2">
                  实际应用中，网格的疏密可以根据函数的复杂度调整。比如图 19 这种平面图像很简单，因此
                  可以用比较稀疏的网格来呈现图像；但是，对于比较复杂的函数，网格则需要设置的密一些，也
                  就是步长小一些。
                </p>
              </div>
            </div>
          </div>

          {/* 一个复杂曲面 */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-indigo-800 mb-4 flex items-center gap-2">
              <span className="bg-indigo-100 px-3 py-1 rounded">一个复杂曲面</span>
            </h3>
            
            <div className="bg-white border border-indigo-200 rounded-lg p-6">
              <p className="text-slate-700 mb-4">
                下面看一个复杂二元函数 f(x₁, x₂) 对应的曲面。
              </p>
              
              <p className="text-slate-700 mb-4">
                <strong>图 20</strong> 对应的函数解析式为：
              </p>

              <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded mb-6 overflow-x-auto">
                <div className="font-mono text-sm text-center whitespace-nowrap">
                  f(x₁, x₂) = 3(1-x₁)² exp(-x₁² - (x₂+1)²) - 10(x₁/5 - x₁³ - x₂⁵) exp(-x₁² - x₂²) - (1/3) exp(-(x₁+1)² - x₂²)
                </div>
                <p className="text-center text-xs text-slate-600 mt-3">(13)</p>
              </div>

              <p className="text-slate-700 mb-6">
                相对图 19，图 20 的网格更为密集，这是为了更准确地观察分析这个比较复杂曲面的各种特征。
                本章后续有关二元函数的可视化方案，都会以上述二元函数作为例子。
              </p>

              <div className="bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 p-6 rounded-lg border border-indigo-200">
                <h4 className="font-bold text-indigo-900 mb-4 text-center">图 20. 网格化数据与二元函数映射</h4>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <h5 className="font-bold text-slate-700 mb-3 text-center">输入：网格化坐标 (x₁, x₂)</h5>
                    <div className="relative h-40">
                      <svg className="w-full h-full" viewBox="0 0 200 150">
                        <line x1="20" y1="130" x2="180" y2="130" stroke="#64748b" strokeWidth="1.5"/>
                        <line x1="30" y1="20" x2="30" y2="140" stroke="#64748b" strokeWidth="1.5"/>
                        
                        {/* 网格点 */}
                        {Array.from({length: 7}).map((_, i) => (
                          Array.from({length: 7}).map((_, j) => {
                            const x = 50 + j * 18;
                            const y = 40 + i * 14;
                            return (
                              <circle key={`point-${i}-${j}`} cx={x} cy={y} r="1.5" fill="#64748b"/>
                            );
                          })
                        ))}
                        
                        {/* 特殊点标记 */}
                        <circle cx="104" cy="82" r="4" fill="none" stroke="#ef4444" strokeWidth="2"/>
                        <line x1="80" y1="130" x2="80" y2="82" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2,2"/>
                        <line x1="30" y1="82" x2="104" y2="82" stroke="#ef4444" strokeWidth="1" strokeDasharray="2,2"/>
                        
                        <text x="75" y="145" fill="#3b82f6" fontSize="10">x₁ = -1</text>
                        <text x="10" y="85" fill="#ef4444" fontSize="10">x₂ = 1</text>
                        <text x="110" y="75" fill="#64748b" fontSize="9">(-1, 1)</text>
                      </svg>
                    </div>
                    <p className="text-xs text-slate-600 text-center mt-2">
                      x₁x₂ 平面上的网格坐标点
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <h5 className="font-bold text-slate-700 mb-3 text-center">输出：f(x₁, x₂) 三维曲面</h5>
                    <div className="relative h-40">
                      <div className="w-full h-full rounded bg-gradient-to-br from-blue-200 via-green-300 to-yellow-200 relative overflow-hidden">
                        <svg className="w-full h-full absolute" viewBox="0 0 200 150">
                          {/* 3D网格线 */}
                          {Array.from({length: 7}).map((_, i) => (
                            <path
                              key={`line-${i}`}
                              d={`M ${30 + i * 24} 120 Q ${50 + i * 20} ${80 - Math.sin(i * 0.5) * 30} ${150 + i * 5} ${40 + Math.cos(i * 0.8) * 20}`}
                              fill="none"
                              stroke="#3b82f6"
                              strokeWidth="1"
                              opacity="0.4"
                            />
                          ))}
                          {Array.from({length: 7}).map((_, j) => (
                            <path
                              key={`vline-${j}`}
                              d={`M ${40 + j * 20} ${110 - j * 10} Q ${50 + j * 18} ${70 + Math.sin(j * 0.7) * 25} ${60 + j * 16} ${30 + Math.cos(j * 0.6) * 15}`}
                              fill="none"
                              stroke="#10b981"
                              strokeWidth="1"
                              opacity="0.4"
                            />
                          ))}
                          
                          {/* 特殊点标记 */}
                          <circle cx="100" cy="65" r="4" fill="#ef4444"/>
                          <text x="105" y="60" fill="#ef4444" fontSize="10">f(-1,1)</text>
                        </svg>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 text-center mt-2">
                      网格点映射到三维空间形成曲面
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex justify-center">
                  <div className="bg-green-100 px-4 py-2 rounded-full">
                    <span className="text-green-800 font-bold">Mapping: f(x₁, x₂)</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-blue-50 border border-blue-200 p-4 rounded">
                <p className="text-sm text-slate-700">
                  📝 代码文件 <code className="bg-white px-2 py-1 rounded text-xs">Bk3_Ch10_02.py</code> 中 
                  <code className="bg-white px-2 py-1 rounded text-xs ml-1">Bk3_Ch10_02_A</code> 部分绘制 20 二元函数 f(x₁, x₂) 对应的网格曲面。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-cyan-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📈</div>
                <div className="font-semibold text-blue-900">函数单调性</div>
                <div className="text-xs text-slate-600 mt-2">增减性分析</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🎨</div>
                <div className="font-semibold text-green-900">多维可视化</div>
                <div className="text-xs text-slate-600 mt-2">3D、切片、等高线</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>单调性通过导数f'(x)的符号判定：正号递增，负号递减</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>二元函数需要从多个视角观察才能全面理解其空间特征</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>切片视图固定一个变量，观察函数在另一个方向的变化</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>等高线图是从上方俯视的高度分布，类似地形图</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">▸</span>
                  <span>投影将3D信息压缩到2D平面，便于分析特定方向的特征</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-purple-900 mb-4">🔬 实际应用</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">优化问题</strong>
                <p className="text-sm text-slate-600 mt-2">
                  通过分析函数单调性寻找最优解，在工程设计和经济决策中广泛应用。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">数据可视化</strong>
                <p className="text-sm text-slate-600 mt-2">
                  多维数据通过3D曲面和等高线展示，帮助发现数据中的模式和趋势。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">地形分析</strong>
                <p className="text-sm text-slate-600 mt-2">
                  地理高程数据用二元函数表示，等高线图是地图的基础表达形式。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-pink-700">机器学习</strong>
                <p className="text-sm text-slate-600 mt-2">
                  损失函数通常是多元函数，通过可视化理解优化过程和梯度下降。
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch09" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch09 圆锥曲线
          </Link>
          <Link 
            href="/book3/ch11" 
            className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch11 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
