'use client';

import Link from 'next/link';
import EllipseExplorer from '@/components/book3/EllipseExplorer';

export default function Chapter08() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第08章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">椭圆</h1>
          <p className="text-2xl text-purple-100 mb-2">Ellipse</p>
          <p className="text-purple-200">椭圆的标准形式、偏移和旋转</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch07" 
            className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch07 距离</span>
          </Link>
          <Link 
            href="/book3/ch09" 
            className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch09 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-purple-900 mb-3">📚 本章内容</h2>
          <p className="text-purple-800 mb-4">
            本章介绍椭圆的数学定义和几何特性，包括标准椭圆、中心偏移的椭圆和旋转椭圆。
            椭圆是圆锥曲线族的重要成员，在天文学、物理学和工程学中有广泛应用。
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">标准椭圆</strong>
              <div className="text-sm text-slate-600">主轴平行于坐标轴</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">偏移椭圆</strong>
              <div className="text-sm text-slate-600">中心不在原点</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-pink-700">旋转椭圆</strong>
              <div className="text-sm text-slate-600">主轴旋转角度</div>
            </div>
          </div>
        </div>

        {/* 8.2 圆锥曲线 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            8.2 圆锥曲线
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              圆锥曲线是用一个平面切割圆锥面所得到的曲线。根据切平面与圆锥轴的相对位置关系，可以得到四种不同的圆锥曲线：
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-4xl mb-2">⭕</div>
                  <div className="font-semibold text-blue-700">圆 Circle</div>
                  <div className="text-xs text-slate-600 mt-1">垂直于轴</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">⬭</div>
                  <div className="font-semibold text-green-700">椭圆 Ellipse</div>
                  <div className="text-xs text-slate-600 mt-1">倾斜切割</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">⌒</div>
                  <div className="font-semibold text-orange-700">抛物线 Parabola</div>
                  <div className="text-xs text-slate-600 mt-1">平行于母线</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">⋈</div>
                  <div className="font-semibold text-red-700">双曲线 Hyperbola</div>
                  <div className="text-xs text-slate-600 mt-1">切穿两支</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">图2. 圆锥和对顶圆锥</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p><strong className="text-blue-700">Axis（轴）：</strong>圆锥的对称轴，贯穿顶点</p>
                <p><strong className="text-green-700">Apex/Vertex（顶点）：</strong>圆锥的尖端</p>
                <p><strong className="text-purple-700">Generatrix（母线）：</strong>圆锥侧面的直线</p>
                <p><strong className="text-orange-700">Lateral surface（侧面）：</strong>圆锥的曲面</p>
                <p><strong className="text-pink-700">Base（底面）：</strong>圆锥的圆形底部</p>
                <p><strong className="text-red-700">Directrix（准线）：</strong>底面圆周</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-2">切平面方程</h4>
              <p className="text-sm text-slate-600">
                通过调整切平面相对于圆锥轴的角度，可以得到不同的圆锥曲线。这四种曲线在数学和物理中都有重要应用。
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-2">统一方程</h4>
              <p className="text-sm text-slate-600">
                所有圆锥曲线都可以用二次方程Ax²+Bxy+Cy²+Dx+Ey+F=0表示，通过判别式B²-4AC判断曲线类型。
              </p>
            </div>
          </div>
        </section>

        {/* 8.3 正圆：特殊的椭圆 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            8.3 正圆：特殊的椭圆
          </h2>
          
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              当椭圆的两个半轴相等时（a = b），椭圆退化为圆。圆是椭圆的特殊情况，也是最对称的圆锥曲线。
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded">
                <h4 className="font-semibold text-blue-700 mb-3">(a) 圆心在原点</h4>
                <div className="space-y-2 text-sm">
                  <div className="bg-blue-50 p-2 rounded font-mono">
                    x₁² + x₂² = r²  <span className="text-slate-600">(1)</span>
                  </div>
                  <p className="text-slate-600">
                    其中，r为半径（radius）。圆周的所有点到圆心的距离为r。
                  </p>
                  <div className="text-xs text-slate-500">
                    <strong>关键点：</strong>Diameter（直径）、Center（圆心）、Radius（半径）、Circle（圆周）
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded">
                <h4 className="font-semibold text-green-700 mb-3">(b) 圆心在(c₁, c₂)</h4>
                <div className="space-y-2 text-sm">
                  <div className="bg-green-50 p-2 rounded font-mono">
                    (x₁-c₁)² + (x₂-c₂)² = r²  <span className="text-slate-600">(2)</span>
                  </div>
                  <p className="text-slate-600">
                    圆心Center在(c₁, c₂)，半径为r。
                  </p>
                  <div className="text-xs text-slate-500">
                    通过平移变换，任意圆都可以转换为标准形式。
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded">
              <h4 className="font-semibold text-purple-700 mb-3">参数方程表示</h4>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div className="bg-purple-50 p-3 rounded">
                  <div className="font-mono mb-2">
                    x = [x₁, x₂]ᵀ  <span className="text-slate-600">(3)</span>
                  </div>
                  <p className="text-slate-600">向量形式的点坐标</p>
                </div>
                <div className="bg-purple-50 p-3 rounded">
                  <div className="font-mono mb-2 text-xs">
                    x₁ = r·cos(t)<br/>
                    x₂ = r·sin(t)  <span className="text-slate-600">(4)</span>
                  </div>
                  <p className="text-slate-600">参数方程，t∈[0, 2π]</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg">
            <h4 className="font-semibold text-amber-800 mb-3">圆的其他表示</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white p-3 rounded">
                <div className="font-mono mb-2">
                  x = [(1-t²)/(1+t²), 2t/(1+t²)]ᵀ  <span className="text-slate-600">(5)</span>
                </div>
                <p className="text-slate-600">有理参数化表示</p>
              </div>
              <div className="bg-white p-3 rounded">
                <p className="text-slate-600">
                  所有圆的参数方程都可以写成cos(t)和sin(t)的组合形式。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8.4 椭圆：机器学习的多面手 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            8.4 椭圆：机器学习的多面手
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              中心位于原点、长轴位于坐标轴上的标准椭圆，其方程为：
            </p>
            
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-lg text-center text-green-700 mb-3">
                x₁²/a² + x₂²/b² = 1  <span className="text-slate-600">(12)</span>
              </div>
              <p className="text-sm text-slate-600 text-center mb-3">
                其中，a {'>'} b {'>'} 0
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong className="text-blue-700">长轴（Major axis）：</strong>
                  <p className="text-slate-600">是指通过两焦点的轴，对应的半轴长度为2a。</p>
                </div>
                <div>
                  <strong className="text-green-700">短轴（Minor axis）：</strong>
                  <p className="text-slate-600">垂直于长轴，对应的半轴长度为2b。</p>
                </div>
                <div>
                  <strong className="text-purple-700">半长轴（Semi-major axis）：</strong>
                  <p className="text-slate-600">长度为a</p>
                </div>
                <div>
                  <strong className="text-orange-700">半短轴（Semi-minor axis）：</strong>
                  <p className="text-slate-600">长度为b</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">图7. 中心位于原点的椭圆</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-3 rounded">
                  <strong className="text-blue-700">(a) 标准椭圆</strong>
                  <p className="text-slate-600 mt-2">
                    Vertex（顶点）、Focus（焦点）、Center（中心）、Major axis（长轴）、Minor axis（短轴）、Co-vertex（副顶点）
                  </p>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-green-700">(b) 椭圆参数</strong>
                  <p className="text-slate-600 mt-2">
                    Semi-major axis（半长轴）、Semi-minor axis（半短轴）、Vertex（顶点）
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3">矩阵形式</h4>
            <div className="font-mono text-sm mb-2 bg-slate-50 p-3 rounded">
              xᵀ [1/a²  0  ] x = 1  <span className="text-slate-600">(13)</span><br/>
              &nbsp;&nbsp;&nbsp;[0  1/b²]
            </div>
            <p className="text-sm text-slate-600">
              如图8所示，椭圆可以看作正圆被拉伸（缩放）后的结果，这一几何变换在机器学习中对应特征空间的缩放变换。
            </p>
          </div>
        </section>

        {/* 8.5 旋转椭圆：几何变换的结果 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            8.5 旋转椭圆：几何变换的结果
          </h2>
          
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              椭圆旋转θ后，其方程仍为：
            </p>
            
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-sm mb-3 bg-slate-50 p-3 rounded">
                [x₁cos(θ) + x₂sin(θ)]²/a² + [x₁sin(θ) - x₂cos(θ)]²/b² = 1  <span className="text-slate-600">(22)</span>
              </div>
              <p className="text-slate-600 text-sm mb-3">顺时针旋转θ后，得到方程：</p>
              <div className="font-mono text-sm bg-slate-50 p-3 rounded">
                [x₁cos(θ) - x₂sin(θ)]²/a² + [x₁sin(θ) + x₂cos(θ)]²/b² = 1  <span className="text-slate-600">(23)</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-200 mb-4">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">图11. 旋转椭圆</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-3 rounded">
                  <strong className="text-blue-700">(a) θ = 45° = π/4</strong>
                  <p className="text-slate-600 mt-2">
                    Major axis（长轴）和Minor axis（短轴）旋转45度
                  </p>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-green-700">(b) θ = 135° = 3π/4</strong>
                  <p className="text-slate-600 mt-2">
                    继续旋转，展示不同角度的椭圆形状
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded mb-4">
              <h4 className="font-semibold text-slate-800 mb-3">举个例子</h4>
              <p className="text-slate-700 mb-2">
                中心位于原点、长轴位于坐标轴上的正椭圆在旋转之前解析式为：
              </p>
              <div className="font-mono text-sm bg-slate-50 p-3 rounded">
                x₁²/4 + x₂² = 1  <span className="text-slate-600">(24)</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold text-indigo-800 mb-3">图13. 不同相关性系数ρ下的二元高斯分布PDF曲面和等高线</h4>
              <div className="grid md:grid-cols-5 gap-2 text-xs text-center">
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold text-purple-700">(a) ρ = -0.8</div>
                  <p className="text-slate-600 mt-1">强负相关</p>
                </div>
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold text-blue-700">(b) ρ = -0.4</div>
                  <p className="text-slate-600 mt-1">弱负相关</p>
                </div>
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold text-green-700">(c) ρ = 0</div>
                  <p className="text-slate-600 mt-1">无相关</p>
                </div>
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold text-orange-700">(d) ρ = 0.4</div>
                  <p className="text-slate-600 mt-1">弱正相关</p>
                </div>
                <div className="bg-white p-2 rounded">
                  <div className="font-semibold text-red-700">(e) ρ = 0.8</div>
                  <p className="text-slate-600 mt-1">强正相关</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 mt-3">
                不同相关性系数下，等高线呈现不同倾斜角度的椭圆形状。
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-4 rounded-lg">
              <h4 className="font-semibold text-amber-800 mb-3">图14. 相关系数ρ不同时，数据点散点图关系</h4>
              <p className="text-sm text-slate-700 mb-3">
                上一章简单提到马氏距离这个距离度量。如图15所示，马氏距离计算过程就是椭圆几何变换过程。
              </p>
              <div className="grid md:grid-cols-5 gap-2 text-xs">
                <div className="bg-white p-2 rounded text-center">
                  <div className="font-semibold">(a) ρ = -0.8</div>
                </div>
                <div className="bg-white p-2 rounded text-center">
                  <div className="font-semibold">(b) ρ = -0.4</div>
                </div>
                <div className="bg-white p-2 rounded text-center">
                  <div className="font-semibold">(c) ρ = 0</div>
                </div>
                <div className="bg-white p-2 rounded text-center">
                  <div className="font-semibold">(d) ρ = 0.4</div>
                </div>
                <div className="bg-white p-2 rounded text-center">
                  <div className="font-semibold">(e) ρ = 0.8</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-teal-50 p-4 rounded-lg">
              <h4 className="font-semibold text-cyan-800 mb-3">图15. 马氏距离计算过程</h4>
              <div className="grid md:grid-cols-4 gap-3 text-sm">
                <div className="bg-white p-3 rounded">
                  <strong className="text-blue-700">步骤1：原始数据</strong>
                  <p className="text-slate-600 mt-1">相关的椭圆形散点</p>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-green-700">步骤2：Centralize</strong>
                  <p className="text-slate-600 mt-1">中心化到原点</p>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-purple-700">步骤3：Rotate</strong>
                  <p className="text-slate-600 mt-1">旋转主轴对齐</p>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-orange-700">步骤4：Scale</strong>
                  <p className="text-slate-600 mt-1">缩放成正圆</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-3">图16. 条件概率密度等高线</h4>
              <p className="text-sm text-slate-700 mb-3">
                本书前文提到过一元线性回归，回归曲线由面图等高密度线的"中心线"决定，黑色斜线代表面图等高密度椭圆的长轴。
              </p>
              <div className="bg-white p-3 rounded text-sm text-slate-600">
                二元正态分布的条件概率密度等高线呈现椭圆形状，椭圆的长轴方向反映了两个变量之间的相关性。
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-3">图17. 主成分分析</h4>
              <p className="text-sm text-slate-700 mb-3">
                <strong>主成分分析（Principal Component Analysis, PCA）</strong>是机器学习中重要的降维算法。从几何角度来看，如图17所示，主成分分析实际上就是寻找椭圆的长轴。
              </p>
              <div className="bg-white p-3 rounded text-sm">
                <p className="text-slate-700">
                  在一些统计和数据类算法定的决策边界中，我们也可以看到椭圆及其他椭圆的故事。图18所示为高斯朴素贝叶斯类算法决定的决策边界。
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-red-50 p-4 rounded-lg">
              <h4 className="font-semibold text-rose-800 mb-3">图18. 高斯朴素贝叶斯类算法决定的决策边界</h4>
              <p className="text-sm text-slate-700 mb-3">
                Setosa, C₁（红色）、Versicolor, C₂（蓝色）、Virginica, C₃（灰色）
              </p>
              <div className="bg-white p-3 rounded text-sm text-slate-600">
                不同类别的数据点分布呈现不同的椭圆形状，决策边界由这些椭圆的相交确定。
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-3">图19. 高斯混合模型决定的决策边界</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-3 rounded">
                  <strong className="text-purple-700">(a) 聚类结果</strong>
                  <p className="text-slate-600 mt-2">
                    数据点根据椭圆形分布被聚类，每个簇呈现不同的椭圆形状。
                  </p>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-pink-700">(b) 决策边界</strong>
                  <p className="text-slate-600 mt-2">
                    多个椭圆高斯分布叠加，形成复杂的决策边界。
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-600 mt-3 italic">
                总而言之，椭圆在数据科学和机器学习这两个话题中有很多"戏份"，本系列丛书将为大家一一讲述这些有关椭圆的故事。因此，也请大家耐心学习本章和下一章内容。
              </p>
            </div>
          </div>
        </section>

        {/* 8.6 抛物线：不止是函数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-orange-200">
            8.6 抛物线：不止是函数
          </h2>
          
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              如图20 (a) 所示，顶点在原点，对称轴位于x₁轴，并且向上开口的抛物线解析式如下：
            </p>
            
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-lg text-center text-orange-700 mb-3">
                4px₂ = x₁²,  p {'>'} 0  <span className="text-slate-600">(29)</span>
              </div>
              <p className="text-sm text-slate-700 mb-3">
                这条抛物线顶点在原点 (0, 0)，<strong className="text-blue-700">焦点（focus）</strong>位于 (0, p)，<strong className="text-green-700">准线（directrix）</strong>位于 y = -p。当 p 小于 0 时，形如 (29) 抛物线开口朝下。
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-200 mb-4">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">图20. 抛物线</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-3 rounded">
                  <strong className="text-blue-700">(a) 向上开口</strong>
                  <p className="text-slate-600 mt-2">
                    Vertex（顶点）在原点，Focus（焦点）在 (0, p)，Directrix（准线）为 x₂ = -p
                  </p>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-green-700">(b) 向右开口</strong>
                  <p className="text-slate-600 mt-2">
                    Vertex（顶点）在原点，Focus（焦点）在 (p, 0)，Directrix（准线）为 x₁ = -p
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded mb-4">
              <h4 className="font-semibold text-slate-800 mb-3">抛物线定义</h4>
              <p className="text-sm text-slate-700 mb-3">
                平面上，抛物线上每一点与焦点之间距离等于点和准线之间距离。这一距离关系可以用来推导抛物线解析式。这种物线任意一点 (x₁, x₂)，该点与准线之间距离，如下式：
              </p>
              <div className="bg-slate-50 p-3 rounded font-mono text-sm">
                x₂ - (-p) = √[(x₁-0)² + (x₂-p)²],  p {'>'} 0<br/>
                ⇒ (x₂ + p)² = x₁² + (x₂-p)²  <span className="text-slate-600">(30)</span><br/>
                ⇒ 4px₂ = x₁²
              </div>
            </div>

            <div className="bg-white p-4 rounded">
              <p className="text-sm text-slate-700 mb-3">
                <strong>图29 (b) 所示</strong>，顶点在原点，对称轴位于 x₁ 横轴，并且向右开口的抛物线解析式如下：
              </p>
              <div className="bg-slate-50 p-3 rounded font-mono text-center text-orange-700">
                4px₁ = x₂²,  p {'>'} 0  <span className="text-slate-600">(31)</span>
              </div>
              <p className="text-sm text-slate-600 mt-3">
                当 p 小于 0 时，形如 (31) 抛物线开口朝左。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3 text-center">图21. 四种抛物线</h4>
            <div className="grid md:grid-cols-4 gap-3 text-xs">
              <div className="bg-white p-3 rounded text-center">
                <div className="font-semibold text-blue-700 mb-2">(a) 向上开口</div>
                <div className="font-mono text-xs mb-1">4px₂ = x₁²</div>
                <p className="text-slate-600">p {'>'} 0，开口向上</p>
              </div>
              <div className="bg-white p-3 rounded text-center">
                <div className="font-semibold text-green-700 mb-2">(b) 向下开口</div>
                <div className="font-mono text-xs mb-1">-4px₂ = x₁²</div>
                <p className="text-slate-600">p {'>'} 0，开口向下</p>
              </div>
              <div className="bg-white p-3 rounded text-center">
                <div className="font-semibold text-purple-700 mb-2">(c) 向右开口</div>
                <div className="font-mono text-xs mb-1">4px₁ = x₂²</div>
                <p className="text-slate-600">p {'>'} 0，开口向右</p>
              </div>
              <div className="bg-white p-3 rounded text-center">
                <div className="font-semibold text-orange-700 mb-2">(d) 向左开口</div>
                <div className="font-mono text-xs mb-1">-4px₁ = x₂²</div>
                <p className="text-slate-600">p {'>'} 0，开口向左</p>
              </div>
            </div>
          </div>
        </section>

        {/* 8.7 双曲线：引力弹弓的轨迹 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-red-200">
            8.7 双曲线：引力弹弓的轨迹
          </h2>
          
          <div className="bg-gradient-to-r from-red-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong>图22 (a)</strong> 所示为，焦点位于横轴，顶点位于原点双曲线，对应解析式为：
            </p>
            
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-lg text-center text-red-700 mb-3">
                x₁²/a² - x₂²/b² = 1    a,b {'>'} 0  <span className="text-slate-600">(34)</span>
              </div>
              <p className="text-sm text-slate-700 mb-3">
                如图22 (a) 所示，双曲线顶点位于原点，焦点位于 F₁ (-c, 0) 和 F₂ (c, 0)，c 可以通过下式计算得到：
              </p>
              <div className="bg-slate-50 p-3 rounded font-mono text-center mb-3">
                c² = a² + b²,  c {'>'} 0  <span className="text-slate-600">(35)</span>
              </div>
              <p className="text-sm text-slate-700">
                双曲线上任意一点 P 到两个焦点 F₁ 和 F₂ 距离差值为 2a：
              </p>
              <div className="bg-slate-50 p-3 rounded font-mono text-center">
                |PF₁| - |PF₂| = ±2a  <span className="text-slate-600">(36)</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded mb-4">
              <p className="text-sm text-slate-700 mb-3">
                <strong>图22 (b)</strong> 所示为焦点位于纵轴双曲线，上下开口。这种双曲线标准方程如下：
              </p>
              <div className="bg-slate-50 p-3 rounded font-mono text-center text-red-700">
                x₂²/b² - x₁²/a² = 1    a,b {'>'} 0  <span className="text-slate-600">(37)</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 text-center">图22. 两种标准双曲线形式</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-3 rounded">
                  <strong className="text-blue-700">(a) 左右开口</strong>
                  <p className="text-slate-600 mt-2">
                    Focus F₁, F₂（焦点）在横轴，Asymptote（渐近线）
                  </p>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-green-700">(b) 上下开口</strong>
                  <p className="text-slate-600 mt-2">
                    Focus F₁, F₂（焦点）在纵轴，Asymptote（渐近线）
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-3">渐近线、切线斜率</h4>
              <p className="text-sm text-slate-700 mb-3">
                图22 (a) 所示双曲线的两条<strong className="text-blue-700">渐近线（asymptote）</strong>表达式如下：
              </p>
              <div className="bg-white p-3 rounded mb-3">
                <div className="font-mono text-center text-purple-700 mb-2">
                  x₂ = ±(b/a)x₁  <span className="text-slate-600">(38)</span>
                </div>
              </div>
              <p className="text-sm text-slate-700 mb-3">
                <strong>图23</strong> 所示为左右开口双曲线左右各渐近线条分离线。变易发现，图23 切线斜率，要么大于 b/a，要么小于 -b/a。也就是说，切线在 (-∞, -b/a) 和 (b/a, ∞) 两个区间之内。
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-cyan-800 mb-3 text-center">图23. 双曲线右侧线切线</h4>
              <p className="text-sm text-slate-700 text-center">
                Asymptote（渐近线）标注，展示双曲线的两条渐近线和切线方向
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-lg">
              <h4 className="font-semibold text-amber-800 mb-3">平移</h4>
              <p className="text-sm text-slate-700 mb-3">
                双曲线中心也可以平移。比如将 (34) 所示双曲线中心平移至 (h, k)。得到的双曲线解析式如下：
              </p>
              <div className="bg-white p-3 rounded mb-3">
                <div className="font-mono text-center text-amber-700 mb-2">
                  (x₁-h)²/a² - (x₂-k)²/b² = 1    a,b {'>'} 0  <span className="text-slate-600">(39)</span>
                </div>
              </div>
              <p className="text-sm text-slate-700">
                (39) 对应双曲线的两条渐近线解析式如下：
              </p>
              <div className="bg-white p-3 rounded">
                <div className="font-mono text-center text-amber-700">
                  x₂ = k ± (b/a)(x₁-h)  <span className="text-slate-600">(40)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 圆锥曲线参数方程 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            圆锥曲线参数方程
          </h2>
          
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              <strong>表3</strong> 总结常见圆锥曲线参数方程。
            </p>

            <div className="bg-white p-6 rounded-lg overflow-x-auto">
              <h4 className="font-semibold text-slate-800 mb-4 text-center">表3. 常见圆锥曲线参数方程</h4>
              
              {/* 圆 */}
              <div className="border-b border-slate-200 pb-4 mb-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-blue-700 mb-2">形状</div>
                    <div className="text-xs">⭕ 圆</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-700 mb-2">一般式</div>
                    <div className="font-mono text-xs">
                      圆心在原点，半径为 r 圆形<br/>
                      x₁² + x₂² = r²
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-purple-700 mb-2">参数方程</div>
                    <div className="font-mono text-xs">
                      x₁ = r·cos(t)<br/>
                      x₂ = r·sin(t)
                    </div>
                    <div className="text-xs text-slate-600 mt-1">或</div>
                    <div className="font-mono text-xs">
                      x₁ = (1-t²)/(1+t²)<br/>
                      x₂ = 2t/(1+t²)
                    </div>
                  </div>
                </div>
              </div>

              {/* 圆（平移） */}
              <div className="border-b border-slate-200 pb-4 mb-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-blue-700 mb-2">形状</div>
                    <div className="text-xs">⭕ 圆（平移）</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-700 mb-2">一般式</div>
                    <div className="font-mono text-xs">
                      圆心在 (h, k)，半径为 r 圆形<br/>
                      (x₁-h)² + (x₂-k)² = r²
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-purple-700 mb-2">参数方程</div>
                    <div className="font-mono text-xs">
                      x₁ = h + r·cos(t)<br/>
                      x₂ = k + r·sin(t)
                    </div>
                  </div>
                </div>
              </div>

              {/* 椭圆 */}
              <div className="border-b border-slate-200 pb-4 mb-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-blue-700 mb-2">形状</div>
                    <div className="text-xs">⬭ 椭圆</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-700 mb-2">一般式</div>
                    <div className="font-mono text-xs">
                      椭圆中心在原点，长轴和焦点位于横轴，半长轴为 a，半短轴为 b<br/>
                      x₁²/a² + x₂²/b² = 1
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-purple-700 mb-2">参数方程</div>
                    <div className="font-mono text-xs">
                      x₁ = a·cos(t)<br/>
                      x₂ = b·sin(t)
                    </div>
                    <div className="text-xs text-slate-600 mt-1">或</div>
                    <div className="font-mono text-xs">
                      x₁ = a·(1-t²)/(1+t²)<br/>
                      x₂ = b·2t/(1+t²)
                    </div>
                  </div>
                </div>
              </div>

              {/* 椭圆（平移） */}
              <div className="border-b border-slate-200 pb-4 mb-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-blue-700 mb-2">形状</div>
                    <div className="text-xs">⬭ 椭圆（平移）</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-700 mb-2">一般式</div>
                    <div className="font-mono text-xs">
                      椭圆，中心在 (h, k)，半长轴为 a，半短轴为 b<br/>
                      (x₁-h)²/a² + (x₂-k)²/b² = 1
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-purple-700 mb-2">参数方程</div>
                    <div className="font-mono text-xs">
                      x₁ = h + a·cos(t)<br/>
                      x₂ = k + b·sin(t)
                    </div>
                  </div>
                </div>
              </div>

              {/* 抛物线（纵轴） */}
              <div className="border-b border-slate-200 pb-4 mb-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-blue-700 mb-2">形状</div>
                    <div className="text-xs">⌒ 抛物线</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-700 mb-2">一般式</div>
                    <div className="font-mono text-xs">
                      抛物线，焦点位于纵轴<br/>
                      4px₂ = x₁², p {'>'} 0
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-purple-700 mb-2">参数方程</div>
                    <div className="font-mono text-xs">
                      x₁ = t<br/>
                      x₂ = t²/(4p)
                    </div>
                  </div>
                </div>
              </div>

              {/* 抛物线（横轴） */}
              <div className="border-b border-slate-200 pb-4 mb-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-blue-700 mb-2">形状</div>
                    <div className="text-xs">⌒ 抛物线</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-700 mb-2">一般式</div>
                    <div className="font-mono text-xs">
                      抛物线，焦点位于横轴<br/>
                      4px₁ = x₂², p {'>'} 0
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-purple-700 mb-2">参数方程</div>
                    <div className="font-mono text-xs">
                      x₁ = t²/(4p)<br/>
                      x₂ = t
                    </div>
                  </div>
                </div>
              </div>

              {/* 双曲线（横轴） */}
              <div className="border-b border-slate-200 pb-4 mb-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-blue-700 mb-2">形状</div>
                    <div className="text-xs">⋈ 双曲线</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-700 mb-2">一般式</div>
                    <div className="font-mono text-xs">
                      双曲线，焦点位于横轴<br/>
                      x₁²/a² - x₂²/b² = 1
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-purple-700 mb-2">参数方程</div>
                    <div className="font-mono text-xs">
                      x₁ = a·sec(t)<br/>
                      x₂ = b·tan(t)
                    </div>
                    <div className="text-xs text-slate-600 mt-1">或</div>
                    <div className="font-mono text-xs">
                      x₁ = a·(1+t²)/(1-t²)<br/>
                      x₂ = b·2t/(1-t²)
                    </div>
                  </div>
                </div>
              </div>

              {/* 双曲线（纵轴） */}
              <div className="pb-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-blue-700 mb-2">形状</div>
                    <div className="text-xs">⋈ 双曲线</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-700 mb-2">一般式</div>
                    <div className="font-mono text-xs">
                      双曲线，焦点位于纵轴<br/>
                      x₂²/b² - x₁²/a² = 1
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-purple-700 mb-2">参数方程</div>
                    <div className="font-mono text-xs">
                      x₁ = a·tan(t)<br/>
                      x₂ = b·sec(t)
                    </div>
                    <div className="text-xs text-slate-600 mt-1">或</div>
                    <div className="font-mono text-xs">
                      x₁ = a·2t/(1-t²)<br/>
                      x₂ = b·(1+t²)/(1-t²)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-100 to-slate-200 p-6 rounded-lg italic">
            <p className="text-slate-700 mb-3">
              科技进步发展从来不是正道坦途、一帆风顺。这条道路颠簸曲折、荆棘密布，很多人甚至为之付出生命。
            </p>
            <p className="text-slate-700 mb-3">
              即便如此，科学思想一旦被提出，就像是一颗种子种在了人类思想的土壤中。这些种子们早晚会生根发芽，开花结果。圆锥曲线就是个很好的例子。
            </p>
            <p className="text-slate-700">
              圆锥曲线提出千年以后，人们利用这个数学工具解密了天体运行规律。此后几百年，圆锥曲线就会助力人类飞出地球摇篮，探索无边的深空。
            </p>
          </div>
        </section>

        {/* 8.1 椭圆的标准方程 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            8.1 椭圆的标准方程
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              椭圆是平面上到两个定点（焦点）距离之和为常数的点的轨迹。
              标准椭圆方程为：
            </p>
            <div className="bg-white p-4 rounded mb-4">
              <div className="font-mono text-lg text-center text-purple-700 mb-3">
                (x₁-h)²/a² + (x₂-k)²/b² = 1
              </div>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div>
                  <strong className="text-blue-700">(h, k):</strong> 椭圆中心
                </div>
                <div>
                  <strong className="text-green-700">a:</strong> 半长轴长度
                </div>
                <div>
                  <strong className="text-orange-700">b:</strong> 半短轴长度
                </div>
                <div>
                  <strong className="text-purple-700">a {'>'} b:</strong> 水平拉伸
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">水平椭圆</strong>
                <div className="font-mono text-sm text-slate-700 mt-2">
                  x₁²/4 + x₂² = 1
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  长轴平行于x₁轴，a=2, b=1
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">垂直椭圆</strong>
                <div className="font-mono text-sm text-slate-700 mt-2">
                  x₁² + x₂²/4 = 1
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  长轴平行于x₂轴，a=1, b=2
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <EllipseExplorer />
          </div>
        </section>

        {/* 椭圆的变换 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            椭圆的变换
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-orange-900 mb-4">📍 中心偏移</h3>
              <p className="text-slate-700 mb-3">
                通过改变(h, k)值，可以将椭圆中心移动到任意位置。
              </p>
              <div className="bg-white p-4 rounded">
                <div className="font-mono text-sm mb-2">
                  (x₁-0.5)²/4 + (x₂-0.5)² = 1
                </div>
                <div className="text-xs text-slate-600">
                  中心在(0.5, 0.5)，水平椭圆
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-pink-900 mb-4">🔄 旋转变换</h3>
              <p className="text-slate-700 mb-3">
                旋转椭圆会在方程中引入x₁x₂交叉项。
              </p>
              <div className="bg-white p-4 rounded">
                <div className="font-mono text-sm mb-2">
                  5x₁²/8 - 3x₁x₂/4 + 5x₂²/8 = 1
                </div>
                <div className="text-xs text-slate-600">
                  旋转角度π/4，交叉项系数为负
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-purple-900 mb-4">🧮 参数方程</h3>
            <p className="text-slate-700 mb-4">
              椭圆也可以用参数方程表示，这在绘制和计算时更加方便：
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">基本形式：</strong>
                <div className="font-mono text-sm text-slate-700 mt-2">
                  x₁ = h + a·cos(t)
                </div>
                <div className="font-mono text-sm text-slate-700">
                  x₂ = k + b·sin(t)
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">旋转形式：</strong>
                <div className="text-xs text-slate-700 mt-2">
                  需要应用旋转矩阵
                </div>
                <div className="text-xs text-slate-600">
                  t ∈ [0, 2π]
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-purple-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">⬭</div>
                <div className="font-semibold text-blue-900">标准椭圆</div>
                <div className="text-xs text-slate-600 mt-2">主轴平行坐标轴</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📍</div>
                <div className="font-semibold text-green-900">偏移椭圆</div>
                <div className="text-xs text-slate-600 mt-2">中心(h, k)移动</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔄</div>
                <div className="font-semibold text-pink-900">旋转椭圆</div>
                <div className="text-xs text-slate-600 mt-2">交叉项x₁x₂</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>椭圆是到两个焦点距离之和为常数的点的集合</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>半长轴a和半短轴b决定椭圆的形状，a {'>'} b时水平拉伸</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>中心(h, k)控制椭圆在平面上的位置</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>旋转椭圆的方程包含交叉项x₁x₂</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">▸</span>
                  <span>参数方程是绘制椭圆的便捷方法</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-cyan-900 mb-4">🌌 应用场景</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">天文学</strong>
                <p className="text-sm text-slate-600 mt-2">
                  行星和卫星的轨道通常是椭圆形，遵循开普勒定律。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">光学</strong>
                <p className="text-sm text-slate-600 mt-2">
                  椭圆镜面可以聚焦光线，应用于望远镜和放大镜。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">工程学</strong>
                <p className="text-sm text-slate-600 mt-2">
                  椭圆齿轮、椭圆弹簧等机械部件广泛使用椭圆形状。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-pink-700">建筑学</strong>
                <p className="text-sm text-slate-600 mt-2">
                  椭圆形空间具有美观和结构优势，常用于大型建筑。
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch07" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch07 距离
          </Link>
          <Link 
            href="/book3/ch09" 
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch09 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
