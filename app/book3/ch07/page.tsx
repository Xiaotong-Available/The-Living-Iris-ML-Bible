'use client';

import Link from 'next/link';
import TwoPointsDistanceDemo from '@/components/book3/TwoPointsDistanceDemo';
import PairwiseDistanceVisualizer from '@/components/book3/PairwiseDistanceVisualizer';
import PointToLineDistanceDemo from '@/components/book3/PointToLineDistanceDemo';
import IsodistanceContoursDemo from '@/components/book3/IsodistanceContoursDemo';
import DistanceRelationshipsDemo from '@/components/book3/DistanceRelationshipsDemo';

export default function Chapter07() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第07章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">距离</h1>
          <p className="text-2xl text-emerald-100 mb-2">Distance</p>
          <p className="text-emerald-200">欧几里得距离：测量空间中的远近</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch06" 
            className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch06 三维空间</span>
          </Link>
          <Link 
            href="/book3/ch08" 
            className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch08 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-emerald-900 mb-3">📚 本章内容</h2>
          <p className="text-emerald-800 mb-4">
            本章介绍距离的基本概念，包括两点距离、成对距离、点到直线距离、等距线和距离关系。
            这些是空间分析和机器学习的基础。
          </p>
          <div className="grid md:grid-cols-5 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">7.1-7.2</strong>
              <div className="text-sm text-slate-600">两点距离</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">7.3</strong>
              <div className="text-sm text-slate-600">成对距离</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">7.4</strong>
              <div className="text-sm text-slate-600">点到线距离</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-cyan-700">7.5</strong>
              <div className="text-sm text-slate-600">等距线</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-pink-700">7.6</strong>
              <div className="text-sm text-slate-600">距离关系</div>
            </div>
          </div>
        </div>

        {/* 7.1-7.2 两点之间距离 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            7.1-7.2 两点之间的距离
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              两点之间的距离是几何学中最基本的概念。在二维平面和三维空间中，
              欧几里得距离公式给出了两点间的直线距离。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">2D 平面</strong>
                <div className="font-mono text-sm text-slate-700 mt-2">
                  d = √[(x₂-x₁)² + (y₂-y₁)²]
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">3D 空间</strong>
                <div className="font-mono text-sm text-slate-700 mt-2">
                  d = √[(x₂-x₁)² + (y₂-y₁)² + (z₂-z₁)²]
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <TwoPointsDistanceDemo />
          </div>
        </section>

        {/* 7.3 成对距离 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            7.3 成对距离
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              成对距离是指计算多个点之间所有两两组合的距离。对于n个点，有n(n-1)/2对距离。
              这在聚类分析、相似度计算和数据分析中非常重要。
            </p>
            <div className="bg-white p-4 rounded">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <strong className="text-blue-700">距离矩阵D:</strong>
                  <div className="text-sm text-slate-700 mt-1">
                    D[i,j] = √[(xᵢ-xⱼ)² + (yᵢ-yⱼ)²]
                  </div>
                </div>
                <div>
                  <strong className="text-green-700">对称性:</strong>
                  <div className="text-sm text-slate-700 mt-1">
                    D[i,j] = D[j,i], D[i,i] = 0
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <PairwiseDistanceVisualizer />
          </div>
        </section>

        {/* 7.4 点到直线距离 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            7.4 点到直线的距离
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              点到直线的距离是指从点到直线的最短距离，即垂直距离。
              对于直线 ax + by + c = 0 和点 (x₀, y₀)，距离公式为：
            </p>
            <div className="bg-white p-4 rounded">
              <div className="font-mono text-lg text-purple-700 text-center">
                d = |ax₀ + by₀ + c| / √(a² + b²)
              </div>
              <div className="text-sm text-slate-600 text-center mt-2">
                垂足坐标可通过投影公式计算得到
              </div>
            </div>
          </div>

          <div className="mb-8">
            <PointToLineDistanceDemo />
          </div>
        </section>

        {/* 7.5 等距线 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            7.5 等距线
          </h2>
          
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              等距线是到某个点距离相等的所有点的集合。对于平面上的原点，
              等距线形成一系列同心圆。在三维空间中，距离函数形成圆锥曲面。
            </p>
            <div className="bg-white p-4 rounded">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <strong className="text-blue-700">距离函数:</strong>
                  <div className="font-mono text-sm text-slate-700 mt-1">
                    f(x, y) = √(x² + y²)
                  </div>
                </div>
                <div>
                  <strong className="text-green-700">等距线:</strong>
                  <div className="font-mono text-sm text-slate-700 mt-1">
                    f(x, y) = r (常数)
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <IsodistanceContoursDemo />
          </div>
        </section>

        {/* 7.6 距离量化关系 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            7.6 距离量化关系
          </h2>
          
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              距离量化关系研究满足特定距离条件的点集。不同的距离关系产生不同的几何曲线：
              双曲线、椭圆、圆等。
            </p>
            <div className="grid md:grid-cols-3 gap-3">
              <div className="bg-white p-3 rounded">
                <strong className="text-blue-700">双曲线</strong>
                <div className="text-xs text-slate-600 mt-1">dₐ - dₑ = 常数</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">阿波罗尼斯圆</strong>
                <div className="text-xs text-slate-600 mt-1">dₐ/dₑ = 常数</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-pink-700">椭圆</strong>
                <div className="text-xs text-slate-600 mt-1">dₐ + dₑ = 常数</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <DistanceRelationshipsDemo />
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-emerald-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-5 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📏</div>
                <div className="font-semibold text-blue-900">两点距离</div>
                <div className="text-xs text-slate-600 mt-2">欧几里得公式</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🕸️</div>
                <div className="font-semibold text-green-900">成对距离</div>
                <div className="text-xs text-slate-600 mt-2">距离矩阵</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">⟂</div>
                <div className="font-semibold text-purple-900">点线距离</div>
                <div className="text-xs text-slate-600 mt-2">垂直距离</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🎯</div>
                <div className="font-semibold text-cyan-900">等距线</div>
                <div className="text-xs text-slate-600 mt-2">同心圆</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">∾</div>
                <div className="font-semibold text-pink-900">距离关系</div>
                <div className="text-xs text-slate-600 mt-2">几何曲线</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>距离是度量空间中两点间远近的基本方法</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>成对距离矩阵是对称的，对角线为0</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>点到直线的最短距离是垂直距离</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-1">▸</span>
                  <span>等距线在平面上形成同心圆，在空间中形成同心球</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>不同的距离关系对应不同的几何曲线：双曲线、椭圆、圆</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch06" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch06 三维空间
          </Link>
          <Link 
            href="/book3/ch08" 
            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch08 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
