'use client';

import Link from 'next/link';
import FunctionLimitDemo from '@/components/book3/FunctionLimitDemo';
import SecantLineDemo from '@/components/book3/SecantLineDemo';
import DerivativeVisualization from '@/components/book3/DerivativeVisualization';

export default function Chapter15() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-violet-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第15章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">极限与导数</h1>
          <p className="text-2xl text-violet-100 mb-2">Limits & Derivatives</p>
          <p className="text-violet-200">微积分入门</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch14" 
            className="text-violet-600 hover:text-violet-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch14 数列与级数</span>
          </Link>
          <Link 
            href="/book3/ch16" 
            className="text-violet-600 hover:text-violet-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch16 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-violet-50 to-fuchsia-50 border-l-4 border-violet-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-violet-900 mb-3">📚 本章内容</h2>
          <p className="text-violet-800 mb-4">
            本章从牛顿的生平开始，介绍微积分的基础概念：极限是研究微积分的重要数学工具，导数描述函数的瞬时变化率。
            通过割线逼近切线的过程，理解导数的几何意义和物理意义。
          </p>
          <div className="grid md:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-red-700">15.1</strong>
              <div className="text-sm text-slate-600">牛顿小传</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">15.2</strong>
              <div className="text-sm text-slate-600">极限：研究微积分的重要数学工具</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">15.3</strong>
              <div className="text-sm text-slate-600">导数：瞬时变化率</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">15.4</strong>
              <div className="text-sm text-slate-600">一、二阶导数</div>
            </div>
          </div>
        </div>

        {/* 15.1 牛顿小传 */}
        <section className="mb-16" id="section-15-1">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-red-200">
            15.1 牛顿小传
          </h2>
          
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg mb-6">
            <div className="text-center mb-6">
              <p className="text-lg italic text-slate-700 mb-2">
                "如果说我比别人看得更远，那是因为我站在巨人的肩上。"
              </p>
            </div>
            
            <p className="text-slate-700 mb-4">
              <strong className="text-red-700">1642 年年底</strong>，<strong className="text-amber-700">艾萨克·牛顿</strong> (Sir Isaac Newton) 呱呱坠地，同年年初伽利略驾鹤西去。
              牛顿从伽利略手中接过了智慧火炬。这可能告诉全世界，但又何尝不是其神秘中注定。在物理跨科学等科学领域的沃土上，即便没有培育出牛顿、半顿、米顿……
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex gap-4">
                <div className="w-32 h-40 bg-gradient-to-br from-amber-100 to-orange-200 rounded-lg flex items-center justify-center">
                  <svg width="100" height="120" viewBox="0 0 100 120">
                    <ellipse cx="50" cy="40" rx="25" ry="30" fill="#8B4513"/>
                    <circle cx="50" cy="50" r="20" fill="#D2B48C"/>
                    <circle cx="45" cy="48" r="2" fill="#000"/>
                    <circle cx="55" cy="48" r="2" fill="#000"/>
                    <path d="M 45 55 Q 50 58 55 55" stroke="#000" fill="none" strokeWidth="1"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-2">艾萨克·牛顿 (Sir Isaac Newton)</h3>
                  <p className="text-sm text-slate-600 mb-1">英国物理学家、数学家 | 1643年 ~ 1727年</p>
                  <p className="text-xs text-slate-500">提出万有引力定律、牛顿运动定律、与莱布尼茨共同发明微积分</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
              <div className="relative">
                <div className="absolute top-0 right-0 w-12 h-12 bg-green-400 rounded-full flex items-center justify-center text-white text-xl">
                  🍎
                </div>
                <svg width="100%" height="200" viewBox="0 0 400 200">
                  <line x1="50" y1="100" x2="350" y2="100" stroke="#94a3b8" strokeWidth="2"/>
                  <line x1="200" y1="20" x2="200" y2="180" stroke="#94a3b8" strokeWidth="2"/>
                  
                  <circle cx="200" cy="100" r="60" fill="#3b82f6" opacity="0.3"/>
                  <text x="200" y="105" fontSize="12" textAnchor="middle" fill="#1e40af">地球</text>
                  
                  <circle cx="280" cy="40" r="8" fill="#ef4444"/>
                  <line x1="280" y1="40" x2="220" y2="80" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow-red)"/>
                  
                  <circle cx="320" cy="100" r="8" fill="#6366f1"/>
                  <line x1="320" y1="100" x2="260" y2="100" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-blue)"/>
                  
                  <defs>
                    <marker id="arrow-red" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                      <path d="M0,0 L0,6 L9,3 z" fill="#ef4444" />
                    </marker>
                    <marker id="arrow-blue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                      <path d="M0,0 L0,6 L9,3 z" fill="#6366f1" />
                    </marker>
                  </defs>
                </svg>
                <p className="text-xs text-center text-slate-600 mt-2">图 1. 地球引力使用于月球和苹果</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-purple-700">牛顿的牛顿坐标在高中里</strong>，思考物理学，苹果从树上掉下，萌发了万有引力的<strong className="text-pink-700">脑门</strong>。牛顿发出了一个侦世疑问，苹果为什么会下落？
            </p>
            <p className="text-slate-700 mb-4">
              其实，<strong className="text-purple-700">苹果为什么会下落</strong>，而不是飞向更远的天际？对这些问题的系统思考让牛顿提出了万有引力定律。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="text-center mb-4">
              <p className="text-sm italic text-slate-600 mb-2">自然和自然规律隐藏在黑夜中，</p>
              <p className="text-sm italic text-slate-600 mb-2">上帝说：让牛顿吧，</p>
              <p className="text-sm italic text-slate-600 mb-4">于是一切都被点亮。</p>
              <p className="text-xs italic text-slate-500">
                Nature and Nature's laws lay hid in night:<br/>
                God said, Let Newton be! and all was light.
              </p>
              <p className="text-xs text-slate-400 mt-2">—— 亚历山大·蒲柏 (Alexander Pope) | 英国诗人 | 1688 ~ 1744</p>
            </div>

            <div className="bg-gradient-to-r from-slate-50 to-gray-50 p-4 rounded">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs text-slate-500">1630s</span>
                <span className="text-xs text-slate-500">1640s</span>
                <span className="text-xs text-slate-500">1650s</span>
                <span className="text-xs text-slate-500">1660s</span>
                <span className="text-xs text-slate-500">1670s</span>
                <span className="text-xs text-slate-500">1680s</span>
                <span className="text-xs text-slate-500">1690s</span>
                <span className="text-xs text-slate-500">1700s</span>
                <span className="text-xs text-slate-500">1710s</span>
                <span className="text-xs text-slate-500">1720s</span>
                <span className="text-xs text-slate-500">1730s</span>
              </div>
              
              <div className="relative">
                <div className="absolute left-0 right-0 h-1 bg-slate-300 top-1/2 transform -translate-y-1/2"></div>
                
                <div className="relative flex justify-between">
                  <div className="absolute left-[8%] top-0">
                    <div className="bg-blue-500 text-white px-2 py-1 rounded text-xs mb-1">1643年，清圣祖入关，定都北京</div>
                    <div className="w-1 h-8 bg-blue-500 mx-auto"></div>
                  </div>
                  
                  <div className="absolute left-[25%] top-0">
                    <div className="bg-amber-500 text-white px-2 py-1 rounded text-xs mb-1">1672年，牛顿发表第一篇引力定律</div>
                    <div className="w-1 h-8 bg-amber-500 mx-auto"></div>
                  </div>
                  
                  <div className="absolute left-[28%] top-20">
                    <div className="w-1 h-8 bg-gray-400 mx-auto mb-1"></div>
                    <div className="bg-gray-400 text-white px-2 py-1 rounded text-xs">1661年，章熙诞生</div>
                  </div>
                  
                  <div className="absolute left-[48%] top-0">
                    <div className="bg-green-600 text-white px-2 py-1 rounded text-xs mb-1">1687年，牛顿发表《自然哲学的数学原理》</div>
                    <div className="w-1 h-8 bg-green-600 mx-auto"></div>
                  </div>
                  
                  <div className="absolute left-[70%] top-0">
                    <div className="bg-purple-500 text-white px-2 py-1 rounded text-xs mb-1">1713年，清正诞生</div>
                    <div className="w-1 h-8 bg-purple-500 mx-auto"></div>
                  </div>
                  
                  <div className="absolute left-[82%] top-20">
                    <div className="w-1 h-8 bg-red-400 mx-auto mb-1"></div>
                    <div className="bg-red-400 text-white px-2 py-1 rounded text-xs">1722年，雍正诞生</div>
                  </div>
                </div>
                
                <div className="mt-32 flex justify-between text-xs">
                  <div className="bg-amber-100 px-3 py-1 rounded">牛顿</div>
                  <div className="bg-blue-100 px-3 py-1 rounded">莱布尼茨</div>
                  <div className="bg-gray-100 px-3 py-1 rounded">伽利略</div>
                  <div className="bg-green-100 px-3 py-1 rounded ml-auto">欧拉</div>
                </div>
              </div>
            </div>
            <p className="text-xs text-center text-slate-500 mt-4">图 2. 牛顿的时间轴线</p>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg">
            <p className="text-slate-700">
              <strong className="text-amber-700">牛顿的成就不止于此</strong>。他提出三大运动定律，并出版《<strong className="text-yellow-700">自然哲学的数学原理</strong>》(Mathematical Principles of Natural Philosophy)。
              他和用三棱镜做分光实验，发现白光的微粒说。他和莱布尼茨分别独立发明微积分等等。任何人有其中任意一个贡献，就可以名各青史；然而，牛顿一个人完成以上这科学这些。
            </p>
          </div>
        </section>

        {/* 15.2 极限：研究微积分的重要数学工具 */}
        <section className="mb-16" id="section-15-2">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            15.2 极限：研究微积分的重要数学工具
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-blue-700">微积分</strong> (calculus) 是研究实数域上函数的微分与积分性质的学科，而<strong className="text-cyan-700">极限</strong>是<strong className="text-blue-700">微积分最重要数学工具</strong>。
              <strong className="text-cyan-700">连续</strong> (continuity)、<strong className="text-sky-700">导数</strong> (derivative) 和<strong className="text-teal-700">积分</strong> (integral) 这些概念都是通过<strong className="text-blue-700">极限</strong>来定义。
            </p>
            <p className="text-slate-700">
              上一章简单介绍了数列极限、数列和极限。本节主要介绍函数极限。
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">函数极限</h3>
            <p className="text-slate-700 mb-4">
              首先看一下函数极限的定义。
            </p>
            <p className="text-slate-700 mb-4">
              设函数 <span className="font-mono">f(x)</span> 在点 <span className="font-mono">a</span> 的某一个去心邻域内有定义，如果存在常数 <span className="font-mono">C</span>，
              对于任意给定正数 <span className="font-mono">ε</span>（不管它多么小），总存在正数 <span className="font-mono">δ</span>，使得当 <span className="font-mono">x</span> 满足不等式：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-center text-slate-800 text-lg mb-2">
                0 &lt; |x - a| &lt; δ
              </div>
              <div className="text-sm text-center text-slate-600">(1)</div>
            </div>
            <p className="text-slate-700 mb-4">
              对应函数值 <span className="font-mono">f(x)</span> 都满足：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-pink-400">
              <div className="font-mono text-center text-slate-800 text-lg mb-2">
                |f(x) - C| &lt; ε
              </div>
              <div className="text-sm text-center text-slate-600">(2)</div>
            </div>
            <p className="text-slate-700 mb-4">
              常数 <span className="font-mono">C</span> 就是函数 <span className="font-mono">f(x)</span> 当 <span className="font-mono">x → a</span> 时的<strong className="text-purple-700">极限</strong>。记做：
            </p>
            <div className="bg-white p-4 rounded-lg border-l-4 border-indigo-400">
              <div className="font-mono text-center text-slate-800 text-xl mb-2">
                lim f(x) = C
              </div>
              <div className="text-center text-slate-600 text-sm mb-1">x→a</div>
              <div className="text-sm text-center text-slate-600">(3)</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">举个例子</h3>
            <p className="text-slate-700 mb-4">
              给定如下函数：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-green-400">
              <div className="font-mono text-center text-slate-800 text-lg mb-2">
                f(x) = (1 + 1/x)<sup>x</sup>
              </div>
              <div className="text-sm text-center text-slate-600">(4)</div>
            </div>
            <p className="text-slate-700 mb-4">
              如图 3 所示，当 x 趋向正无穷，函数极限为 e：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-emerald-400">
              <div className="font-mono text-center text-slate-800 text-lg mb-2">
                lim f(x) = e
              </div>
              <div className="text-center text-slate-600 text-sm mb-1">x→∞</div>
              <div className="text-sm text-center text-slate-600">(5)</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
              <div className="text-center mb-4">
                <p className="text-sm text-slate-600">图 3. 当 x 趋向正无穷，函数 f(x) 极限值</p>
              </div>
              <svg width="100%" height="300" viewBox="0 0 600 300" className="mx-auto">
                <line x1="50" y1="250" x2="550" y2="250" stroke="#94a3b8" strokeWidth="2"/>
                <line x1="50" y1="250" x2="50" y2="30" stroke="#94a3b8" strokeWidth="2"/>
                
                <text x="560" y="255" fontSize="14" fill="#64748b">x</text>
                <text x="45" y="20" fontSize="14" fill="#64748b" textAnchor="end">f(x)</text>
                
                {[1.2, 1.4, 1.6, 1.8, 2.0, 2.2, 2.4, 2.6].map((val, i) => (
                  <g key={i}>
                    <line x1="45" y1={250 - (val - 1.2) * 150} x2="50" y2={250 - (val - 1.2) * 150} stroke="#94a3b8" strokeWidth="1"/>
                    <text x="40" y={255 - (val - 1.2) * 150} fontSize="12" fill="#64748b" textAnchor="end">{val.toFixed(1)}</text>
                  </g>
                ))}
                
                {['10⁰', '10¹', '10²', '10³', '10⁴'].map((label, i) => (
                  <g key={i}>
                    <line x1={50 + i * 120} y1="250" x2={50 + i * 120} y2="255" stroke="#94a3b8" strokeWidth="1"/>
                    <text x={50 + i * 120} y="270" fontSize="12" fill="#64748b" textAnchor="middle">{label}</text>
                  </g>
                ))}
                
                <path d="M 50 180 Q 100 120, 170 90 Q 240 70, 310 62 Q 380 58, 450 56 L 530 55" 
                      stroke="#3b82f6" strokeWidth="3" fill="none"/>
                
                <line x1="50" y1="55" x2="530" y2="55" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
                <text x="540" y="60" fontSize="14" fill="#ef4444">e ≈ 2.718</text>
                
                <g>
                  {[...Array(30)].map((_, i) => (
                    <line key={i} x1={450 + i * 3} y1="52" x2={450 + i * 3} y2="58" 
                          stroke="#ef4444" strokeWidth="1"/>
                  ))}
                </g>
              </svg>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">邻域</h3>
            <p className="text-slate-700 mb-4">
              解释一下<strong className="text-orange-700">邻域</strong>这个概念。<strong className="text-amber-700">邻域</strong> (neighbourhood) 实际上就是一个特殊的开区间。如图 4 所示，
              点 <span className="font-mono">a</span> 的 <span className="font-mono">h (h {'>'} 0)</span> 邻域满足 <span className="font-mono">a - h &lt; x &lt; a + h</span>。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
              <div className="text-center mb-4">
                <p className="text-sm text-slate-600">图 4. 邻域</p>
              </div>
              <svg width="100%" height="120" viewBox="0 0 600 120" className="mx-auto">
                <line x1="100" y1="60" x2="500" y2="60" stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrow-blue-end)"/>
                
                <line x1="250" y1="40" x2="250" y2="80" stroke="#64748b" strokeWidth="2"/>
                <line x1="350" y1="40" x2="350" y2="80" stroke="#64748b" strokeWidth="2"/>
                
                <circle cx="300" cy="60" r="6" fill="#ef4444"/>
                
                <line x1="250" y1="30" x2="300" y2="30" stroke="#f59e0b" strokeWidth="2"/>
                <line x1="300" y1="30" x2="350" y2="30" stroke="#f59e0b" strokeWidth="2"/>
                
                <text x="275" y="20" fontSize="14" fill="#f59e0b" textAnchor="middle">h</text>
                <text x="325" y="20" fontSize="14" fill="#f59e0b" textAnchor="middle">h</text>
                
                <text x="250" y="100" fontSize="14" fill="#64748b" textAnchor="middle">x = a - h</text>
                <text x="300" y="100" fontSize="14" fill="#ef4444" textAnchor="middle">x = a</text>
                <text x="350" y="100" fontSize="14" fill="#64748b" textAnchor="middle">x = a + h</text>
                
                <defs>
                  <marker id="arrow-blue-end" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
                  </marker>
                </defs>
              </svg>
            </div>

            <p className="text-slate-700 mb-4">
              <span className="font-mono">a</span> 为邻域的中心，<span className="font-mono">h</span> 为邻域的半径，而<strong className="text-orange-700">去心邻域</strong> (deleted neighbourhood 或 punctured neighbourhood) 指的是，
              在 <span className="font-mono">a</span> 的邻域中去掉 <span className="font-mono">a</span> 的集合。
            </p>

            <div className="bg-white p-4 rounded-lg border-l-4 border-amber-400">
              <p className="text-sm text-slate-700 text-center italic">
                Bk3_Ch15_01.py 计算极限并绘制图 3。
              </p>
            </div>
          </div>

          <div className="mb-8">
            <FunctionLimitDemo />
          </div>
        </section>

        {/* 15.3 导数：瞬时变化率 */}
        <section className="mb-16" id="section-15-3">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            15.3 导数：瞬时变化率
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-green-700">导数</strong> (derivative) 给出了函数在某一点的<strong className="text-emerald-700">瞬时变化率</strong> (instantaneous rate of change)。
              <strong className="text-green-700">导数</strong>是微积分学的核心概念之一。
            </p>
            <p className="text-slate-700 mb-4">
              <strong className="text-emerald-700">微分</strong> (differential)、<strong className="text-teal-700">变分</strong> (variation)、<strong className="text-cyan-700">导数</strong> (derivative) 这几个相近概念相互关联。
            </p>
            <p className="text-slate-700">
              本节主要介绍<strong className="text-green-700">导数</strong>。
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">平均变化率</h3>
            <p className="text-slate-700 mb-4">
              如图 5 所示，对于函数 <span className="font-mono">f(x)</span>，<span className="font-mono">x</span> 从 <span className="font-mono">a</span> 变到 <span className="font-mono">b</span> 时，
              函数 <span className="font-mono">f(x)</span> 的<strong className="text-blue-700">平均变化率</strong> (average rate of change) 为：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-blue-400">
              <div className="font-mono text-center text-slate-800 text-lg mb-2">
                平均变化率 = [f(b) - f(a)] / (b - a)
              </div>
              <div className="text-sm text-center text-slate-600">(6)</div>
            </div>
            <p className="text-slate-700 mb-4">
              这个平均变化率实际上就是<strong className="text-cyan-700">割线</strong> (secant line) 的<strong className="text-sky-700">斜率</strong> (slope)，其中割线通过点 <span className="font-mono">(a, f(a))</span> 和 <span className="font-mono">(b, f(b))</span>。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
              <div className="text-center mb-4">
                <p className="text-sm text-slate-600">图 5. 平均变化率和割线</p>
              </div>
              <svg width="100%" height="300" viewBox="0 0 500 300" className="mx-auto">
                <defs>
                  <marker id="arrowhead-green" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L9,3 z" fill="#10b981" />
                  </marker>
                </defs>
                
                <line x1="40" y1="260" x2="460" y2="260" stroke="#94a3b8" strokeWidth="2"/>
                <line x1="40" y1="260" x2="40" y2="20" stroke="#94a3b8" strokeWidth="2"/>
                
                <text x="470" y="265" fontSize="14" fill="#64748b">x</text>
                <text x="35" y="15" fontSize="14" fill="#64748b" textAnchor="end">f(x)</text>
                
                <path d="M 80 220 Q 150 150, 220 100 T 380 80" stroke="#3b82f6" strokeWidth="3" fill="none"/>
                
                <line x1="120" y1="180" x2="340" y2="100" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
                
                <circle cx="150" cy="160" r="5" fill="#10b981"/>
                <circle cx="310" cy="110" r="5" fill="#10b981"/>
                
                <line x1="150" y1="260" x2="150" y2="160" stroke="#64748b" strokeWidth="1" strokeDasharray="3,3"/>
                <line x1="310" y1="260" x2="310" y2="110" stroke="#64748b" strokeWidth="1" strokeDasharray="3,3"/>
                
                <line x1="150" y1="160" x2="310" y2="160" stroke="#f59e0b" strokeWidth="2"/>
                <line x1="310" y1="160" x2="310" y2="110" stroke="#f59e0b" strokeWidth="2"/>
                
                <text x="150" y="280" fontSize="14" fill="#64748b" textAnchor="middle">a</text>
                <text x="310" y="280" fontSize="14" fill="#64748b" textAnchor="middle">b</text>
                
                <text x="230" y="150" fontSize="12" fill="#f59e0b">b - a</text>
                <text x="320" y="135" fontSize="12" fill="#f59e0b">f(b) - f(a)</text>
                
                <text x="140" y="150" fontSize="12" fill="#10b981" textAnchor="end">(a, f(a))</text>
                <text x="320" y="100" fontSize="12" fill="#10b981">(b, f(b))</text>
                
                <text x="200" y="120" fontSize="14" fill="#ef4444">割线</text>
              </svg>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">瞬时变化率</h3>
            <p className="text-slate-700 mb-4">
              如图 6 所示，<strong className="text-purple-700">瞬时变化率</strong> (instantaneous rate of change) 就是点 <span className="font-mono">(a, f(a))</span> 处的<strong className="text-pink-700">切线斜率</strong> (slope of tangent line)。
            </p>
            <p className="text-slate-700 mb-4">
              当 <span className="font-mono">b</span> 无限趋近于 <span className="font-mono">a</span> 时，平均变化率趋于瞬时变化率：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="font-mono text-center text-slate-800 text-lg mb-2">
                瞬时变化率 = lim [f(b) - f(a)] / (b - a)
              </div>
              <div className="text-center text-slate-600 text-sm mb-1">b→a</div>
              <div className="text-sm text-center text-slate-600">(7)</div>
            </div>
            <p className="text-slate-700 mb-4">
              这个极限就是函数 <span className="font-mono">f(x)</span> 在 <span className="font-mono">x = a</span> 处的<strong className="text-purple-700">导数</strong> (derivative)，记为 <span className="font-mono">f'(a)</span>。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
              <div className="text-center mb-4">
                <p className="text-sm text-slate-600">图 6. 瞬时变化率和切线</p>
              </div>
              <svg width="100%" height="300" viewBox="0 0 500 300" className="mx-auto">
                <line x1="40" y1="260" x2="460" y2="260" stroke="#94a3b8" strokeWidth="2"/>
                <line x1="40" y1="260" x2="40" y2="20" stroke="#94a3b8" strokeWidth="2"/>
                
                <text x="470" y="265" fontSize="14" fill="#64748b">x</text>
                <text x="35" y="15" fontSize="14" fill="#64748b" textAnchor="end">f(x)</text>
                
                <path d="M 80 220 Q 150 150, 220 100 T 380 80" stroke="#3b82f6" strokeWidth="3" fill="none"/>
                
                <line x1="100" y1="190" x2="350" y2="80" stroke="#10b981" strokeWidth="2"/>
                
                <circle cx="220" cy="120" r="6" fill="#ef4444"/>
                
                <line x1="220" y1="260" x2="220" y2="120" stroke="#64748b" strokeWidth="1" strokeDasharray="3,3"/>
                
                <text x="220" y="280" fontSize="14" fill="#64748b" textAnchor="middle">a</text>
                <text x="210" y="110" fontSize="12" fill="#ef4444" textAnchor="end">(a, f(a))</text>
                
                <text x="280" y="90" fontSize="14" fill="#10b981">切线</text>
                
                <g opacity="0.4">
                  <line x1="160" y1="170" x2="280" y2="100" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3"/>
                  <circle cx="250" cy="110" r="3" fill="#f59e0b"/>
                  <text x="265" y="110" fontSize="10" fill="#f59e0b">b₃</text>
                </g>
                
                <g opacity="0.5">
                  <line x1="180" y1="155" x2="260" y2="105" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3"/>
                  <circle cx="240" cy="113" r="3" fill="#f59e0b"/>
                  <text x="245" y="108" fontSize="10" fill="#f59e0b">b₂</text>
                </g>
                
                <g opacity="0.6">
                  <line x1="200" y1="140" x2="240" y2="115" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3"/>
                  <circle cx="230" cy="118" r="3" fill="#f59e0b"/>
                  <text x="235" y="113" fontSize="10" fill="#f59e0b">b₁</text>
                </g>
              </svg>
              <p className="text-xs text-center text-slate-500 mt-2">当 b 趋向 a 时，割线趋向切线</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">导数定义</h3>
            <p className="text-slate-700 mb-4">
              更常见的导数定义形式如下。令 <span className="font-mono">Δx = b - a</span>，当 <span className="font-mono">b → a</span> 时，<span className="font-mono">Δx → 0</span>。
            </p>
            <p className="text-slate-700 mb-4">
              函数 <span className="font-mono">f(x)</span> 在 <span className="font-mono">x = a</span> 处的导数为：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-orange-400">
              <div className="font-mono text-center text-slate-800 text-xl mb-2">
                f'(a) = lim [f(a + Δx) - f(a)] / Δx
              </div>
              <div className="text-center text-slate-600 text-sm mb-1">Δx→0</div>
              <div className="text-sm text-center text-slate-600">(8)</div>
            </div>
            <p className="text-slate-700 mb-4">
              如图 7 所示，<span className="font-mono">Δx</span> 代表自变量的<strong className="text-orange-700">增量</strong> (increment)，<span className="font-mono">Δf = f(a + Δx) - f(a)</span> 代表因变量的增量。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
              <div className="text-center mb-4">
                <p className="text-sm text-slate-600">图 7. 导数定义示意图</p>
              </div>
              <svg width="100%" height="320" viewBox="0 0 550 320" className="mx-auto">
                <defs>
                  <marker id="arrow-dx" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L9,3 z" fill="#f59e0b" />
                  </marker>
                  <marker id="arrow-df" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L9,3 z" fill="#ec4899" />
                  </marker>
                </defs>
                
                <line x1="50" y1="280" x2="500" y2="280" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrow-dx)"/>
                <line x1="50" y1="280" x2="50" y2="30" stroke="#94a3b8" strokeWidth="2"/>
                
                <text x="510" y="285" fontSize="14" fill="#64748b">x</text>
                <text x="45" y="25" fontSize="14" fill="#64748b" textAnchor="end">f(x)</text>
                
                <path d="M 100 240 Q 180 180, 260 120 T 420 80" stroke="#3b82f6" strokeWidth="3" fill="none"/>
                
                <line x1="150" y1="160" x2="380" y2="70" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5"/>
                
                <circle cx="220" cy="140" r="6" fill="#ef4444"/>
                <circle cx="300" cy="110" r="6" fill="#6366f1"/>
                
                <line x1="220" y1="280" x2="220" y2="140" stroke="#64748b" strokeWidth="1" strokeDasharray="2,2"/>
                <line x1="300" y1="280" x2="300" y2="110" stroke="#64748b" strokeWidth="1" strokeDasharray="2,2"/>
                
                <line x1="220" y1="270" x2="300" y2="270" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrow-dx)"/>
                <text x="260" y="265" fontSize="16" fill="#f59e0b" fontWeight="bold" textAnchor="middle">Δx</text>
                
                <line x1="300" y1="140" x2="300" y2="110" stroke="#ec4899" strokeWidth="3" markerEnd="url(#arrow-df)"/>
                <text x="315" y="125" fontSize="16" fill="#ec4899" fontWeight="bold">Δf</text>
                
                <text x="220" y="300" fontSize="14" fill="#64748b" textAnchor="middle">a</text>
                <text x="300" y="300" fontSize="14" fill="#64748b" textAnchor="middle">a + Δx</text>
                
                <text x="210" y="130" fontSize="12" fill="#ef4444" textAnchor="end">f(a)</text>
                <text x="310" y="100" fontSize="12" fill="#6366f1">f(a + Δx)</text>
                
                <line x1="220" y1="140" x2="300" y2="140" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2,2"/>
                
                <text x="250" y="50" fontSize="14" fill="#10b981">切线斜率 = f'(a)</text>
              </svg>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">导数的几何意义</h3>
            <p className="text-slate-700 mb-4">
              导数 <span className="font-mono">f'(a)</span> 的<strong className="text-cyan-700">几何意义</strong>是函数 <span className="font-mono">f(x)</span> 在点 <span className="font-mono">(a, f(a))</span> 处<strong className="text-blue-700">切线的斜率</strong>。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <div className="text-center mb-2">
                  <div className="text-3xl mb-2">📈</div>
                  <div className="font-semibold text-green-700">f'(a) {'>'} 0</div>
                </div>
                <p className="text-xs text-slate-600 text-center">函数在点 a 处递增</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-center mb-2">
                  <div className="text-3xl mb-2">➡️</div>
                  <div className="font-semibold text-slate-700">f'(a) = 0</div>
                </div>
                <p className="text-xs text-slate-600 text-center">函数在点 a 处可能有极值</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-center mb-2">
                  <div className="text-3xl mb-2">📉</div>
                  <div className="font-semibold text-red-700">f'(a) {'<'} 0</div>
                </div>
                <p className="text-xs text-slate-600 text-center">函数在点 a 处递减</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border-l-4 border-teal-400 mb-6">
            <p className="text-sm text-slate-700 text-center italic">
              Bk3_Ch15_02.py 绘制图 5、6 和 7。
            </p>
          </div>

          <div className="mb-8">
            <SecantLineDemo />
          </div>
        </section>

        {/* 15.4 几何视角看导数：切线斜率 */}
        <section className="mb-16" id="section-15-4">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            15.4 几何视角看导数：切线斜率
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong className="text-purple-700">导数</strong> (derivative) 描述函数在某一点处的<strong className="text-pink-700">变化率</strong>。几何角度看，导数可以视作函数在某一点处的<strong className="text-purple-700">切线斜率</strong>。
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">切线斜率</h3>
            <p className="text-slate-700 mb-4">
              举个中学物理中的例子。加速度 <span className="font-mono">a</span> 是速度 <span className="font-mono">v</span> 的变化率，速度 <span className="font-mono">v</span> 是距离 <span className="font-mono">s</span> 的变化率。
            </p>
            <p className="text-slate-700 mb-4">
              如图 8 所示，勾速直线运动中，距离函数 <span className="font-mono">s(t)</span> 对于时间 <span className="font-mono">t</span> 是一个一次函数。从图像角度来看，<span className="font-mono">s(t)</span> 图像的切线斜率不随时间变化，也就是说勾速直线运动的速度函数 <span className="font-mono">v(t)</span> 的图像为常数函数。
            </p>
            <p className="text-slate-700 mb-4">
              而 <span className="font-mono">v(t)</span> 的切线斜率为 0，说明加速度 <span className="font-mono">a(t)</span> 图像为常数函数，即加速度为定值。
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
              <p className="text-sm text-center text-slate-600 mb-4">图 8. 勾速直线运动：加速度、速度、距离函数图像</p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <svg width="100%" height="180" viewBox="0 0 200 180">
                    <line x1="20" y1="140" x2="180" y2="140" stroke="#94a3b8" strokeWidth="1"/>
                    <line x1="20" y1="140" x2="20" y2="20" stroke="#94a3b8" strokeWidth="1"/>
                    <rect x="20" y="70" width="160" height="2" fill="#3b82f6"/>
                    <text x="100" y="90" fontSize="12" fill="#3b82f6" textAnchor="middle">a = 0 m/s²</text>
                    <text x="190" y="145" fontSize="10" fill="#64748b">t</text>
                    <text x="10" y="15" fontSize="10" fill="#64748b" textAnchor="end">a (m/s²)</text>
                    <circle cx="100" cy="71" r="3" fill="#ef4444"/>
                    <text x="100" y="110" fontSize="10" fill="#64748b" textAnchor="middle">常函数</text>
                  </svg>
                  <p className="text-xs text-slate-600 mt-2">Constant function</p>
                </div>
                <div className="text-center">
                  <svg width="100%" height="180" viewBox="0 0 200 180">
                    <line x1="20" y1="140" x2="180" y2="140" stroke="#94a3b8" strokeWidth="1"/>
                    <line x1="20" y1="140" x2="20" y2="20" stroke="#94a3b8" strokeWidth="1"/>
                    <rect x="20" y="70" width="160" height="2" fill="#3b82f6"/>
                    <path d="M 30 130 Q 60 100 100 70 Q 140 40 170 20" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    <text x="100" y="160" fontSize="10" fill="#64748b" textAnchor="middle">Linear function</text>
                    <text x="190" y="145" fontSize="10" fill="#64748b">t</text>
                    <text x="10" y="15" fontSize="10" fill="#64748b" textAnchor="end">v (m/s)</text>
                  </svg>
                  <p className="text-xs text-slate-600 mt-2">线性函数</p>
                </div>
                <div className="text-center">
                  <svg width="100%" height="180" viewBox="0 0 200 180">
                    <line x1="20" y1="140" x2="180" y2="140" stroke="#94a3b8" strokeWidth="1"/>
                    <line x1="20" y1="140" x2="20" y2="20" stroke="#94a3b8" strokeWidth="1"/>
                    <path d="M 30 130 Q 80 80 130 50 Q 155 35 170 25" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    <line x1="120" y1="160" x2="170" y2="40" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3"/>
                    <text x="155" y="90" fontSize="10" fill="#10b981">Linear function</text>
                    <text x="190" y="145" fontSize="10" fill="#64748b">t</text>
                    <text x="10" y="15" fontSize="10" fill="#64748b" textAnchor="end">s (m)</text>
                  </svg>
                  <p className="text-xs text-slate-600 mt-2">二次函数</p>
                </div>
              </div>
            </div>

            <p className="text-slate-700 mb-4">
              再看另一例子。如图 9 所示，对于勾加速直线运动，距离函数 <span className="font-mono">s(t)</span> 对于时间 <span className="font-mono">t</span> 是一个二次函数。从图像上看，<span className="font-mono">s(t)</span> 在不同时间 <span className="font-mono">t</span> 位置，切线斜率不同。随着 <span className="font-mono">t</span> 增大，切线斜率不断增大。说明速度随时间递增。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <p className="text-sm text-center text-slate-600 mb-4">图 9. 勾加速直线运动：加速度、速度、距离</p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <svg width="100%" height="180" viewBox="0 0 200 180">
                  <line x1="20" y1="140" x2="180" y2="140" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="20" y1="140" x2="20" y2="20" stroke="#94a3b8" strokeWidth="1"/>
                  <rect x="20" y="90" width="160" height="2" fill="#3b82f6"/>
                  <text x="50" y="80" fontSize="12" fill="#3b82f6">a = 1 m/s²</text>
                  <circle cx="60" cy="91" r="3" fill="#ef4444"/>
                  <path d="M 40 95 L 50 85" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow)"/>
                  <text x="100" y="110" fontSize="10" fill="#64748b" textAnchor="middle">Constant function</text>
                  <text x="190" y="145" fontSize="10" fill="#64748b">t</text>
                  <text x="10" y="15" fontSize="10" fill="#64748b" textAnchor="end">a (m/s²)</text>
                </svg>
              </div>
              <div className="text-center">
                <svg width="100%" height="180" viewBox="0 0 200 180">
                  <line x1="20" y1="140" x2="180" y2="140" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="20" y1="140" x2="20" y2="20" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M 30 130 L 170 30" stroke="#3b82f6" strokeWidth="2"/>
                  <text x="100" y="160" fontSize="10" fill="#64748b" textAnchor="middle">Linear function</text>
                  <text x="190" y="145" fontSize="10" fill="#64748b">t</text>
                  <text x="10" y="15" fontSize="10" fill="#64748b" textAnchor="end">v (m/s)</text>
                </svg>
              </div>
              <div className="text-center">
                <svg width="100%" height="180" viewBox="0 0 200 180">
                  <line x1="20" y1="140" x2="180" y2="140" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="20" y1="140" x2="20" y2="20" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M 30 130 Q 80 90 130 50 T 170 20" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                  <line x1="80" y1="150" x2="140" y2="30" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3"/>
                  <text x="120" y="80" fontSize="10" fill="#ef4444">Quadratic function</text>
                  <text x="190" y="145" fontSize="10" fill="#64748b">t</text>
                  <text x="10" y="15" fontSize="10" fill="#64748b" textAnchor="end">s (m)</text>
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              换句话说，对于勾加速直线运动，距离函数 <span className="font-mono">s(t)</span> 和速度在一定时间范围，比如 [<span className="font-mono">t₁</span>, <span className="font-mono">t₂</span>] 围成或包围的面积就是速度变化 <span className="font-mono">s₂ - s₁</span>。完成这个运算的数学工具就是第 18 章等介绍的定积分。简单来说，<strong className="text-amber-700">积分就是求面积</strong>、<strong className="text-orange-700">体积</strong>。
            </p>
            <p className="text-slate-700 mb-4">
              直从信息单位变化角度，如图 9 三幅图所示。加速度的单位为 m/s²，速度的单位为 m/s，距离的单位位 m。距离 (m) 随时间 (s) 的变化，单位上就是 m/s；速度 (m/s) 随时间 (s) 的变化，单位上就是 m/s/s，即 m/s²。同理，速度纵轴的单位为 m/s，横轴单位为 s，<strong className="text-amber-700">因此结果的单位为 m/s × s，即 m</strong>。
            </p>
            <p className="text-slate-700">
              反向来看，<strong className="text-orange-700">加速度 (m/s²) 到速度 (m/s) 就是求面积的过程</strong>，加速度纵轴的单位为 m/s²，而横轴单位为 s，因此结果的单位为 m/s² × s，即 m/s。同理，速度纵轴的单位为 m/s，横轴单位为 s，<strong className="text-orange-700">因此结果的单位为 m/s × s，即 m</strong>。
            </p>
          </div>

          <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
            <div className="flex items-start">
              <div className="text-2xl mr-3">⚠️</div>
              <p className="text-sm text-slate-700">
                <strong className="text-red-700">有次提醒大家</strong>，不管是加速度、还是微积分积分，<strong className="text-red-700">注意数值单位</strong>。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">函数导数定义</h3>
            <p className="text-slate-700 mb-4">
              下面看一下函数导数的微切定义。
            </p>
            <p className="text-slate-700 mb-4">
              对于函数 <span className="font-mono">y = f(x)</span> 自变量 <span className="font-mono">x</span> 在 <span className="font-mono">a</span> 点处一个微小增量 <span className="font-mono">Δx</span>，会导致函数值增量 <span className="font-mono">Δy = f(a + Δx) - f(a)</span>。
            </p>
            <p className="text-slate-700 mb-4">
              当 <span className="font-mono">Δx</span> 趋向于 0 时，函数值增量 <span className="font-mono">Δy</span> 和自变量增量 <span className="font-mono">Δx</span> 比值的极限存在，则称 <span className="font-mono">y = f(x)</span> 在 <span className="font-mono">a</span> 点处可<strong className="text-indigo-700">导</strong> (<strong className="text-purple-700">function</strong> <span className="font-mono">f</span> <strong className="text-purple-700">of</strong> <span className="font-mono">x</span> <strong className="text-purple-700">is differentiable at</strong> <span className="font-mono">a</span>)，这个极限值便是函数 <span className="font-mono">f(x)</span> 在 <span className="font-mono">a</span> 点处一阶导数值：
            </p>
            <div className="bg-white p-6 rounded-lg mb-4 border-l-4 border-indigo-400">
              <div className="text-center mb-2">
                <div className="font-mono text-lg text-slate-800 mb-2">
                  f'(a) = f'(x)|<sub>x=a</sub> = df(x)/dx|<sub>x=a</sub> = lim [f(a + Δx) - f(a)] / Δx
                </div>
                <div className="text-sm text-slate-600">Δx→0</div>
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(12)</div>
            </div>
            <p className="text-slate-700">
              如图 10 所示，从几何角度看，随着 <span className="font-mono">Δx</span> 不断减小，割线逐渐接近切线。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <p className="text-sm text-center text-slate-600 mb-4">图 10. 导数就是极限值</p>
            <svg width="100%" height="350" viewBox="0 0 600 350" className="mx-auto">
              <line x1="50" y1="300" x2="550" y2="300" stroke="#94a3b8" strokeWidth="2"/>
              <line x1="50" y1="300" x2="50" y2="30" stroke="#94a3b8" strokeWidth="2"/>
              
              <path d="M 100 280 Q 200 180 300 140 Q 400 100 500 90" stroke="#3b82f6" strokeWidth="3" fill="none"/>
              
              <circle cx="280" cy="150" r="6" fill="#ef4444"/>
              <text x="270" y="170" fontSize="12" fill="#ef4444" textAnchor="end">f(a)</text>
              
              <g opacity="0.3">
                <line x1="200" y1="200" x2="450" y2="100" stroke="#f59e0b" strokeWidth="1.5"/>
                <circle cx="420" cy="110" r="4" fill="#f59e0b"/>
                <text x="430" y="110" fontSize="10" fill="#f59e0b">f(a + Δx)</text>
              </g>
              
              <g opacity="0.5">
                <line x1="220" y1="185" x2="400" y2="115" stroke="#f59e0b" strokeWidth="1.5"/>
                <circle cx="370" cy="125" r="4" fill="#f59e0b"/>
              </g>
              
              <g opacity="0.7">
                <line x1="240" y1="170" x2="350" y2="130" stroke="#f59e0b" strokeWidth="1.5"/>
                <circle cx="330" cy="138" r="4" fill="#f59e0b"/>
              </g>
              
              <line x1="180" y1="210" x2="420" y2="100" stroke="#10b981" strokeWidth="2.5"/>
              <text x="350" y="120" fontSize="14" fill="#10b981" fontWeight="bold">切线 (tangent line)</text>
              
              <line x1="280" y1="300" x2="280" y2="150" stroke="#64748b" strokeWidth="1" strokeDasharray="3,3"/>
              <text x="280" y="320" fontSize="12" fill="#64748b" textAnchor="middle">x = a</text>
              
              <g>
                <line x1="280" y1="145" x2="330" y2="145" stroke="#ec4899" strokeWidth="2"/>
                <line x1="330" y1="145" x2="330" y2="138" stroke="#ec4899" strokeWidth="2"/>
                <text x="305" y="135" fontSize="11" fill="#ec4899">Δx</text>
                <text x="340" y="142" fontSize="11" fill="#ec4899">Δy = f(a + Δx) - f(a)</text>
              </g>
              
              <path d="M 380 60 L 360 70 L 380 80" stroke="#64748b" strokeWidth="1.5" fill="none"/>
              <text x="390" y="70" fontSize="12" fill="#64748b">Δx decreases</text>
              
              <text x="280" y="250" fontSize="14" fill="#10b981" textAnchor="middle">切线斜率 = f'(a)</text>
              
              <text x="560" y="305" fontSize="12" fill="#64748b">x</text>
              <text x="45" y="25" fontSize="12" fill="#64748b" textAnchor="end">f(x)</text>
              
              <line x1="100" y1="200" x2="150" y2="185" stroke="#f59e0b" strokeWidth="1" opacity="0.4"/>
              <text x="100" y="195" fontSize="10" fill="#f59e0b" opacity="0.6">Secant line</text>
            </svg>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              Δ 和 d 都是<strong className="text-cyan-700">差</strong> (difference) 的含义。但是，<strong className="text-teal-700">Δ 代表离散值</strong>，比如 <span className="font-mono">Δx → 0</span>；而 <strong className="text-cyan-700">d 是精确值</strong>，比如 <span className="font-mono">dx</span>。白话说，<span className="font-mono">dx</span> 是 <span className="font-mono">Δx</span> 趋向于 0 的精确值。
            </p>
            <p className="text-slate-700">
              如果函数 <span className="font-mono">y = f(x)</span> 在 <span className="font-mono">x = a</span> <strong className="text-teal-700">可导</strong> (differentiable) 则该函数在该点处<strong className="text-cyan-700">连续</strong> (continuous)；但是，函数在某一点处连续并不意味着函数可导，如图 11 所示两种情况。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <p className="text-sm text-center text-slate-600 mb-4">图 11. 函数在 x = a 不存在导数的两种情况</p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <svg width="100%" height="200" viewBox="0 0 250 200">
                  <line x1="30" y1="170" x2="220" y2="170" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="125" y1="170" x2="125" y2="20" stroke="#94a3b8" strokeWidth="1"/>
                  
                  <path d="M 40 160 Q 80 100 120 50" stroke="#3b82f6" strokeWidth="2.5" fill="none"/>
                  <circle cx="125" cy="45" r="4" fill="#3b82f6"/>
                  <path d="M 130 165 Q 160 120 210 60" stroke="#3b82f6" strokeWidth="2.5" fill="none"/>
                  
                  <line x1="125" y1="170" x2="125" y2="45" stroke="#64748b" strokeWidth="1" strokeDasharray="2,2"/>
                  <text x="125" y="190" fontSize="11" fill="#64748b" textAnchor="middle">a</text>
                  
                  <text x="230" y="175" fontSize="10" fill="#64748b">x</text>
                  <text x="120" y="15" fontSize="10" fill="#64748b" textAnchor="end">f(x)</text>
                </svg>
              </div>
              <div className="text-center">
                <svg width="100%" height="200" viewBox="0 0 250 200">
                  <line x1="30" y1="170" x2="220" y2="170" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="125" y1="170" x2="125" y2="20" stroke="#94a3b8" strokeWidth="1"/>
                  
                  <path d="M 40 160 Q 80 120 120 90" stroke="#3b82f6" strokeWidth="2.5" fill="none"/>
                  <path d="M 130 75 Q 160 60 210 40" stroke="#3b82f6" strokeWidth="2.5" fill="none"/>
                  <circle cx="125" cy="85" r="3" fill="#fff" stroke="#3b82f6" strokeWidth="2"/>
                  <circle cx="125" cy="80" r="4" fill="#3b82f6"/>
                  
                  <line x1="125" y1="170" x2="125" y2="80" stroke="#64748b" strokeWidth="1" strokeDasharray="2,2"/>
                  <text x="125" y="190" fontSize="11" fill="#64748b" textAnchor="middle">a</text>
                  
                  <text x="230" y="175" fontSize="10" fill="#64748b">x</text>
                  <text x="120" y="15" fontSize="10" fill="#64748b" textAnchor="end">f(x)</text>
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
            <div className="flex items-start">
              <div className="text-2xl mr-3">⚠️</div>
              <div className="text-sm text-slate-700">
                <p className="mb-2">
                  <strong className="text-red-700">有次注意</strong>，本书用 <span className="font-mono">x₁</span>、<span className="font-mono">x₂</span>、<span className="font-mono">x₃</span> 等等表述变量，而不是 <span className="font-mono">x</span>、<span className="font-mono">x̂</span>、<span className="font-mono">x̃</span> 等等。
                  如果某个函数 <span className="font-mono">y = f(x)</span> 在 x = 0 处求得大值，对应的一阶导数为 0，二阶导数为负。这一点对于理解函数的极值非常重要，本书第 19 章将深入介绍。
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <SecantLineDemo />
          </div>
        </section>

        {/* 15.5 导数也是函数 */}
        <section className="mb-16" id="section-15-5">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            15.5 导数也是函数
          </h2>
          
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              导数也常被称作导函数或导数函数，因为导数也是函数。
            </p>
            <p className="text-slate-700">
              图 12 所示函数曲线在不同点处切线斜率随着 x 变化。再次强调，函数 <span className="font-mono">f(x)</span> 对自变量 <span className="font-mono">x</span> 的一阶导数 <span className="font-mono">f'(x)</span> 也是一个函数，它的自变量也是 <span className="font-mono">x</span>。<span className="font-mono">f'(x)</span> 可以记作 <span className="font-mono">f' prime of x</span>。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <p className="text-sm text-center text-slate-600 mb-4">图 12. 函数不同点处切线斜率随自变量 x 变化</p>
            <svg width="100%" height="250" viewBox="0 0 500 250" className="mx-auto">
              <line x1="40" y1="220" x2="460" y2="220" stroke="#94a3b8" strokeWidth="2"/>
              <line x1="250" y1="220" x2="250" y2="20" stroke="#94a3b8" strokeWidth="2"/>
              
              <path d="M 80 200 Q 150 120 250 80 Q 350 40 420 60" stroke="#3b82f6" strokeWidth="3" fill="none"/>
              
              <g opacity="0.6">
                <line x1="100" y1="195" x2="160" y2="155" stroke="#10b981" strokeWidth="1.5"/>
                <circle cx="130" cy="175" r="3" fill="#10b981"/>
              </g>
              
              <g opacity="0.6">
                <line x1="170" y1="150" x2="230" y2="95" stroke="#22c55e" strokeWidth="1.5"/>
                <circle cx="200" cy="123" r="3" fill="#22c55e"/>
              </g>
              
              <g opacity="0.6">
                <line x1="220" y1="100" x2="280" y2="70" stroke="#84cc16" strokeWidth="1.5"/>
                <circle cx="250" cy="85" r="3" fill="#84cc16"/>
              </g>
              
              <g opacity="0.6">
                <line x1="270" y1="65" x2="330" y2="45" stroke="#eab308" strokeWidth="1.5"/>
                <circle cx="300" cy="55" r="3" fill="#eab308"/>
              </g>
              
              <g opacity="0.6">
                <line x1="340" y1="45" x2="400" y2="60" stroke="#f59e0b" strokeWidth="1.5"/>
                <circle cx="370" cy="53" r="3" fill="#f59e0b"/>
              </g>
              
              <g opacity="0.6">
                <line x1="390" y1="58" x2="450" y2="95" stroke="#ef4444" strokeWidth="1.5"/>
                <circle cx="420" cy="77" r="3" fill="#ef4444"/>
              </g>
              
              <text x="470" y="225" fontSize="12" fill="#64748b">x</text>
              <text x="245" y="15" fontSize="12" fill="#64748b" textAnchor="end">f(x)</text>
              
              <text x="250" y="180" fontSize="11" fill="#64748b" textAnchor="middle">切线斜率随 x 变化</text>
            </svg>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">一阶导数</h3>
            <p className="text-slate-700 mb-4">
              给定二次函数，<span className="font-mono">f(x) = x²</span>。下面利用 (12) 推导它的一阶导数：
            </p>
            <div className="bg-white p-6 rounded-lg mb-4 border-l-4 border-blue-400">
              <div className="text-center mb-4">
                <div className="font-mono text-slate-800 mb-2">
                  f'(x) = lim [f(x + Δx) - f(x)] / Δx = lim [(x + Δx)² - x²] / Δx
                </div>
                <div className="text-sm text-slate-600 mb-3">Δx→0</div>
                <div className="font-mono text-slate-800 mb-2">
                  = lim [2xΔx + Δx²] / Δx
                </div>
                <div className="text-sm text-slate-600 mb-3">Δx→0</div>
                <div className="font-mono text-slate-800">
                  = lim (2x + Δx) = 2x
                </div>
                <div className="text-sm text-slate-600 mt-2">Δx→0</div>
              </div>
              <div className="text-sm text-center text-slate-600">(13)</div>
            </div>
            <p className="text-slate-700">
              几何角度看，<span className="font-mono">f(x) = x²</span> 相当于边长为 <span className="font-mono">x</span> 的正方形面积。如图 13 所示为当 <span className="font-mono">x</span> 增加 <span className="font-mono">Δx</span> 时，函数值变化对应正方形面积变化。<span className="font-mono">x</span> 到 <span className="font-mono">x + Δx</span>，正方形面积增加 <span className="font-mono">2xΔx + Δx²</span>。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <p className="text-sm text-center text-slate-600 mb-4">图 13. 几何角度理解 f(x) = x² 的一阶导数</p>
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <svg width="160" height="180" viewBox="0 0 160 180">
                  <rect x="30" y="30" width="100" height="100" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2"/>
                  <text x="80" y="85" fontSize="14" fill="#1e40af" textAnchor="middle" fontWeight="bold">y = x²</text>
                  
                  <line x1="30" y1="140" x2="30" y2="150" stroke="#64748b" strokeWidth="1"/>
                  <line x1="130" y1="140" x2="130" y2="150" stroke="#64748b" strokeWidth="1"/>
                  <line x1="30" y1="145" x2="130" y2="145" stroke="#64748b" strokeWidth="1"/>
                  <text x="80" y="165" fontSize="12" fill="#64748b" textAnchor="middle">x</text>
                  
                  <line x1="20" y1="30" x2="10" y2="30" stroke="#64748b" strokeWidth="1"/>
                  <line x1="20" y1="130" x2="10" y2="130" stroke="#64748b" strokeWidth="1"/>
                  <line x1="15" y1="30" x2="15" y2="130" stroke="#64748b" strokeWidth="1"/>
                  <text x="5" y="85" fontSize="12" fill="#64748b" textAnchor="middle" transform="rotate(-90, 5, 85)">x</text>
                </svg>
              </div>
              
              <div className="text-3xl text-green-600 font-bold">⇒</div>
              
              <div className="text-center">
                <svg width="180" height="180" viewBox="0 0 180 180">
                  <rect x="30" y="30" width="100" height="100" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2"/>
                  
                  <rect x="130" y="30" width="20" height="100" fill="#a7f3d0" stroke="#10b981" strokeWidth="2"/>
                  <text x="140" y="75" fontSize="10" fill="#047857" textAnchor="middle" fontWeight="bold" transform="rotate(-90, 140, 75)">xΔx</text>
                  
                  <rect x="30" y="10" width="100" height="20" fill="#a7f3d0" stroke="#10b981" strokeWidth="2"/>
                  <text x="80" y="23" fontSize="10" fill="#047857" textAnchor="middle" fontWeight="bold">xΔx</text>
                  
                  <rect x="130" y="10" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="2"/>
                  <text x="140" y="23" fontSize="9" fill="#a16207" textAnchor="middle" fontWeight="bold">Δx²</text>
                  
                  <line x1="30" y1="140" x2="30" y2="150" stroke="#64748b" strokeWidth="1"/>
                  <line x1="130" y1="140" x2="130" y2="150" stroke="#64748b" strokeWidth="1"/>
                  <line x1="30" y1="145" x2="130" y2="145" stroke="#64748b" strokeWidth="1"/>
                  <text x="80" y="165" fontSize="12" fill="#64748b" textAnchor="middle">x</text>
                  
                  <line x1="130" y1="140" x2="130" y2="150" stroke="#64748b" strokeWidth="1"/>
                  <line x1="150" y1="140" x2="150" y2="150" stroke="#64748b" strokeWidth="1"/>
                  <line x1="130" y1="145" x2="150" y2="145" stroke="#64748b" strokeWidth="1"/>
                  <text x="140" y="165" fontSize="11" fill="#64748b" textAnchor="middle">Δx</text>
                  
                  <text x="80" y="85" fontSize="14" fill="#1e40af" textAnchor="middle" fontWeight="bold">x²</text>
                </svg>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-4 bg-gradient-to-r from-slate-50 to-gray-50 p-4 rounded-lg">
                <div className="text-lg font-mono text-slate-800">Δy</div>
                <div className="text-2xl text-amber-600">=</div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-8 bg-green-200 border-2 border-green-500 rounded"></div>
                  <div className="w-24 h-8 bg-green-200 border-2 border-green-500 rounded"></div>
                </div>
                <div className="text-2xl text-amber-600">+</div>
                <div className="w-12 h-8 bg-yellow-200 border-2 border-yellow-500 rounded"></div>
              </div>
              <div className="mt-3 text-center">
                <span className="font-mono text-slate-700">2xΔx</span>
                <span className="mx-2 text-slate-400">+</span>
                <span className="font-mono text-slate-700">Δx²</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              根据导数定义，函数导数为比值 <span className="font-mono">(2xΔx + Δx²)/Δx = 2x + Δx</span>；当 <span className="font-mono">Δx → 0</span> 时，可以消去 <span className="font-mono">Δx → 0</span> 项。
            </p>
            <p className="text-slate-700 mb-4">
              类似地，推导 <span className="font-mono">f(x) = x^n</span> 的导数，<span className="font-mono">n</span> 为大于 1 的正整数：
            </p>
            <div className="bg-white p-6 rounded-lg mb-4 border-l-4 border-purple-400">
              <div className="text-center mb-4">
                <div className="font-mono text-slate-800 mb-2">
                  f'(x) = lim [f(x + Δx) - f(x)] / Δx = lim [(x + Δx)^n - x^n] / Δx
                </div>
                <div className="text-sm text-slate-600 mb-3">Δx→0</div>
                <div className="font-mono text-slate-800 mb-2">
                  = lim [x^n + nx^(n-1)Δx + ... + Δx^n - x^n] / Δx
                </div>
                <div className="text-sm text-slate-600 mb-3">Δx→0</div>
                <div className="font-mono text-slate-800">
                  = lim [nx^(n-1) + n(n-1)/2 · x^(n-2)Δx + ... + Δx^(n-1)] = nx^(n-1)
                </div>
                <div className="text-sm text-slate-600 mt-2">Δx→0</div>
              </div>
              <div className="text-sm text-center text-slate-600">(14)</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">举个例子</h3>
            <p className="text-slate-700 mb-4">
              图 14 (a) 所示函数如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-amber-400">
              <div className="font-mono text-center text-slate-800 text-lg">
                f(x) = x² + 2
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(15)</div>
            </div>
            <p className="text-slate-700 mb-4">
              根据前文推导，它的一阶导数解析式如下：
            </p>
            <div className="bg-white p-4 rounded-lg mb-4 border-l-4 border-amber-400">
              <div className="font-mono text-center text-slate-800 text-lg">
                f'(x) = 2x
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(16)</div>
            </div>
            <p className="text-slate-700 mb-4">
              如图 14 (b) 所示，(15) 这个二次函数的一阶导数是像为一条斜线。
            </p>
            <p className="text-slate-700">
              <span className="font-mono">x {'<'} 0</span> 时，<span className="font-mono">x</span> 增大 <span className="font-mono">f(x)</span> 减小，此时函数导数为负。<span className="font-mono">x {'>'} 0</span>，<span className="font-mono">x</span> 增大 <span className="font-mono">f(x)</span> 增大，函数导数为正。值得注意的是 <span className="font-mono">x = 0</span>，<span className="font-mono">f(x)</span> 取得<strong className="text-amber-700">最小值</strong> (minimum)，此处函数 <span className="font-mono">f(x)</span> 导数值为 0。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <p className="text-sm text-center text-slate-600 mb-4">图 14. 二次函数、一阶导数、二阶导数</p>
            <div className="space-y-4">
              <div className="border-2 border-slate-200 rounded-lg p-4">
                <div className="text-center mb-2 font-semibold text-slate-700">(a) 原函数 | f(x) = x² + 2</div>
                <svg width="100%" height="150" viewBox="0 0 400 150">
                  <line x1="30" y1="120" x2="370" y2="120" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="200" y1="130" x2="200" y2="10" stroke="#94a3b8" strokeWidth="1"/>
                  
                  <path d="M 80 110 Q 140 60 200 40 Q 260 60 320 110" stroke="#3b82f6" strokeWidth="2.5" fill="none"/>
                  
                  <line x1="30" y1="70" x2="370" y2="70" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3"/>
                  <circle cx="200" cy="40" r="4" fill="#ef4444"/>
                  
                  <text x="380" y="125" fontSize="10" fill="#64748b">x</text>
                  <text x="195" y="10" fontSize="10" fill="#64748b" textAnchor="end">f(x)</text>
                </svg>
              </div>
              
              <div className="border-2 border-slate-200 rounded-lg p-4">
                <div className="text-center mb-2 font-semibold text-slate-700">(b) 一阶导数 | f'(x) = 2x</div>
                <svg width="100%" height="150" viewBox="0 0 400 150">
                  <line x1="30" y1="75" x2="370" y2="75" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="200" y1="130" x2="200" y2="10" stroke="#94a3b8" strokeWidth="1"/>
                  
                  <line x1="80" y1="110" x2="320" y2="40" stroke="#3b82f6" strokeWidth="2.5"/>
                  
                  <line x1="30" y1="75" x2="370" y2="75" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3"/>
                  <circle cx="200" cy="75" r="4" fill="#ef4444"/>
                  
                  <text x="380" y="80" fontSize="10" fill="#64748b">x</text>
                  <text x="195" y="10" fontSize="10" fill="#64748b" textAnchor="end">f'(x)</text>
                </svg>
              </div>
              
              <div className="border-2 border-slate-200 rounded-lg p-4">
                <div className="text-center mb-2 font-semibold text-slate-700">(c) 二阶导数 | f''(x) = 2</div>
                <svg width="100%" height="150" viewBox="0 0 400 150">
                  <line x1="30" y1="120" x2="370" y2="120" stroke="#94a3b8" strokeWidth="1"/>
                  <line x1="200" y1="130" x2="200" y2="10" stroke="#94a3b8" strokeWidth="1"/>
                  
                  <line x1="80" y1="60" x2="320" y2="60" stroke="#3b82f6" strokeWidth="2.5"/>
                  
                  <text x="380" y="125" fontSize="10" fill="#64748b">x</text>
                  <text x="195" y="10" fontSize="10" fill="#64748b" textAnchor="end">f''(x)</text>
                  <text x="200" y="50" fontSize="12" fill="#3b82f6" textAnchor="middle">2</text>
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700">
              表 2 总结了常用函数导数及图像，请大家自行绘制这些图像。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6 overflow-x-auto">
            <p className="text-sm text-center text-slate-600 mb-4 font-semibold">表 2. 常用函数导数及图像</p>
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-300 p-3 text-left">函数</th>
                  <th className="border border-slate-300 p-3 text-left">函数图像举例</th>
                  <th className="border border-slate-300 p-3 text-left">一阶导数</th>
                  <th className="border border-slate-300 p-3 text-left">一阶导数图像举例</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">常数函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = C</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = 1</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="10" y1="30" x2="70" y2="30" stroke="#3b82f6" strokeWidth="2"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = 0</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = 0</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="30" x2="75" y2="30" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="10" y1="30" x2="70" y2="30" stroke="#3b82f6" strokeWidth="2"/>
                    </svg>
                  </td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">一次函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = ax</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = x + 1</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="15" y1="45" x2="65" y2="15" stroke="#3b82f6" strokeWidth="2"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = a</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = 1</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="10" y1="25" x2="70" y2="25" stroke="#3b82f6" strokeWidth="2"/>
                    </svg>
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">二次函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = ax² + bx + c</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = x²</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 15 50 Q 40 20 65 50" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = 2ax + b</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = 2x</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="30" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="15" y1="45" x2="65" y2="15" stroke="#3b82f6" strokeWidth="2"/>
                    </svg>
                  </td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">幂函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = x^n</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = x³</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="30" x2="75" y2="30" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 15 35 Q 30 32 40 30 Q 50 28 65 15" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = nx^(n-1)</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = 3x²</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 15 50 Q 40 30 65 10" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">正弦函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = sin x</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = sin(x)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="30" x2="75" y2="30" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 10 30 Q 25 15 40 30 Q 55 45 70 30" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = cos x</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = cos(x)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="30" x2="75" y2="30" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 10 15 Q 25 30 40 45 Q 55 30 70 15" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">余弦函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = cos x</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = cos(x)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="30" x2="75" y2="30" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 10 15 Q 25 30 40 45 Q 55 30 70 15" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = -sin x</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = -sin(x)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="30" x2="75" y2="30" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 10 30 Q 25 45 40 30 Q 55 15 70 30" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">指数函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = b^x</div>
                    <div className="text-xs text-slate-500 mt-1">(b {'>'} 0, b ≠ 1)</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = 2^x</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 10 48 Q 30 40 50 20 Q 60 10 70 5" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = ln b · b^x</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = ln(2)·2^x</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 10 48 Q 30 40 50 20 Q 60 10 70 5" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">自然指数函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = e^x = exp(x)</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = exp(x)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 10 48 Q 30 38 50 15 Q 60 8 70 5" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = e^x = exp(x)</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = exp(x)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 10 48 Q 30 38 50 15 Q 60 8 70 5" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">对数函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = log_b x</div>
                    <div className="text-xs text-slate-500 mt-1">(x {'>'} 0, b {'>'} 0, b ≠ 1)</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = log₂(x)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="15" y1="55" x2="15" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 18 50 Q 30 35 45 25 Q 60 18 75 15" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = 1/(ln b · x)</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = 1/(ln(10)x)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="15" y1="55" x2="15" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 18 10 Q 30 20 45 35 Q 60 45 75 52" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">自然对数函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = ln x</div>
                    <div className="text-xs text-slate-500 mt-1">(x {'>'} 0)</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = ln(x)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="15" y1="55" x2="15" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 18 50 Q 30 35 45 23 Q 60 15 75 12" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = 1/x</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = 1/x</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="15" y1="55" x2="15" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 18 8 Q 30 18 45 32 Q 60 43 75 50" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-300 p-3">
                    <div className="font-semibold text-slate-800">高斯函数</div>
                    <div className="font-mono text-slate-600 mt-1">f(x) = exp(-x²)</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f(x) = exp(-x²)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="50" x2="75" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 10 48 Q 25 20 40 10 Q 55 20 70 48" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="font-mono text-slate-700">f'(x) = -2x·exp(-x²)</div>
                  </td>
                  <td className="border border-slate-300 p-3">
                    <div className="text-xs text-slate-500 mb-1">f'(x) = -2x·exp(-x²)</div>
                    <svg width="80" height="60" viewBox="0 0 80 60">
                      <line x1="5" y1="30" x2="75" y2="30" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <line x1="40" y1="55" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="0.5"/>
                      <path d="M 10 40 Q 25 15 40 30 Q 55 45 70 35" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                    </svg>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">二阶导数</h3>
            <p className="text-slate-700 mb-4">
              (15) 这个二次函数的二阶导数是其一阶导数的一阶导数。
            </p>
            <div className="bg-white p-4 rounded-lg border-l-4 border-pink-400">
              <div className="font-mono text-center text-slate-800 text-lg">
                f''(x) = 2
              </div>
              <div className="text-sm text-center text-slate-600 mt-2">(17)</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <p className="text-slate-700 mb-4">
              如图 14 (c) 所示，(15) 这个二次函数的二阶导数图像为一条水平线，即常数函数。
            </p>
            <p className="text-slate-700">
              图 15 所示为另一高斯函数以及其一阶导数和二阶导数函数图像。
            </p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
            <div className="flex items-start">
              <div className="text-2xl mr-3">💡</div>
              <p className="text-sm text-slate-700">
                令易发现，<strong className="text-blue-700">函数 f(x) 在 x = 0 处取得最大值，对应的一阶导数为 0，二阶导数为负</strong>。这一点对于理解函数的极值非常重要，本书第 19 章将深入介绍。
              </p>
            </div>
          </div>

          <div className="mb-8">
            <DerivativeVisualization />
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-violet-50 to-fuchsia-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-violet-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🍎</div>
                <div className="font-semibold text-red-900">牛顿</div>
                <div className="text-xs text-slate-600 mt-2">微积分创始人</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">∞</div>
                <div className="font-semibold text-blue-900">极限</div>
                <div className="text-xs text-slate-600 mt-2">ε-δ定义</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📈</div>
                <div className="font-semibold text-green-900">导数</div>
                <div className="text-xs text-slate-600 mt-2">瞬时变化率</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">f''</div>
                <div className="font-semibold text-purple-900">高阶导数</div>
                <div className="text-xs text-slate-600 mt-2">曲率与拐点</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">▸</span>
                  <span>牛顿：提出万有引力定律、牛顿运动定律，与莱布尼茨共同发明微积分</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>极限：ε-δ定义确保了微积分的严谨性，邻域和去心邻域是理解极限的关键</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>导数：f'(a) = lim(Δx→0) [f(a+Δx)-f(a)]/Δx 表示切线斜率和瞬时变化率</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>一阶导数：f'{'>'} 0递增，f'{'<'} 0递减，f'=0可能有极值</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>二阶导数：f''{'>'} 0凹向上，f''{'<'} 0凹向下，f''=0可能有拐点</span>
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
                <strong className="text-red-700">物理学</strong>
                <p className="text-sm text-slate-600 mt-2">
                  速度是位置对时间的导数，加速度是速度对时间的导数。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">经济学</strong>
                <p className="text-sm text-slate-600 mt-2">
                  边际成本、边际收益都是经济函数的导数，用于优化决策。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">机器学习</strong>
                <p className="text-sm text-slate-600 mt-2">
                  梯度下降算法使用损失函数的导数来更新模型参数。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">优化问题</strong>
                <p className="text-sm text-slate-600 mt-2">
                  通过导数为零的条件，找到函数的极大值和极小值。
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch14" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch14 数列与级数
          </Link>
          <Link 
            href="/book3/ch16" 
            className="px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch16 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
