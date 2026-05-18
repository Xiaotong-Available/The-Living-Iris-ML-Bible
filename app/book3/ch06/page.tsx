'use client';

import Link from 'next/link';
import Plane3DVisualizer from '@/components/book3/Plane3DVisualizer';
import IntersectingPlanesDemo from '@/components/book3/IntersectingPlanesDemo';
import InequalityRegionVisualizer from '@/components/book3/InequalityRegionVisualizer';
import SphereSurfaceDemo from '@/components/book3/SphereSurfaceDemo';
import HelixCurveDemo from '@/components/book3/HelixCurveDemo';

export default function Chapter06() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第06章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">三维空间几何</h1>
          <p className="text-2xl text-indigo-100 mb-2">3D Geometry</p>
          <p className="text-indigo-200">从平面到空间：探索三维世界</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch05" 
            className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch05 坐标系</span>
          </Link>
          <Link 
            href="/book3/ch07" 
            className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch07 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-indigo-900 mb-3">📚 本章内容</h2>
          <p className="text-indigo-800 mb-4">
            本章介绍三维空间的基本几何对象，包括平面、交线、不等式区域、球面和螺旋线。
            这些是空间解析几何的基础。
          </p>
          <div className="grid md:grid-cols-5 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">6.1</strong>
              <div className="text-sm text-slate-600">三维平面</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">6.2</strong>
              <div className="text-sm text-slate-600">相交平面</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">6.3</strong>
              <div className="text-sm text-slate-600">不等式区域</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-cyan-700">6.4</strong>
              <div className="text-sm text-slate-600">单位球面</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-pink-700">6.5-6.6</strong>
              <div className="text-sm text-slate-600">螺旋线</div>
            </div>
          </div>
        </div>

        {/* 6.1 三维空间平面 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            6.1 三维空间平面
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              平面是三维空间中最基本的几何对象之一。一般平面方程为 Ax + By + Cz + D = 0，
              通过不同的系数可以得到水平、垂直或倾斜的平面。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">水平平面</strong>
                <div className="text-sm text-slate-600 mt-2">
                  z = 常数
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">垂直平面</strong>
                <div className="text-sm text-slate-600 mt-2">
                  x = 常数 或 y = 常数
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">倾斜平面</strong>
                <div className="text-sm text-slate-600 mt-2">
                  z = ax + by + c
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <Plane3DVisualizer />
          </div>
        </section>

        {/* 6.2 两个相交平面 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            6.2 两个平面的相交
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              两个不平行的平面必然相交于一条直线。交线上的点同时满足两个平面的方程。
            </p>
            <div className="bg-white p-4 rounded">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <strong className="text-blue-700">平面1：</strong>
                  <div className="font-mono text-sm text-slate-700 mt-1">
                    z₁ = x + y
                  </div>
                </div>
                <div>
                  <strong className="text-orange-700">平面2：</strong>
                  <div className="font-mono text-sm text-slate-700 mt-1">
                    z₂ = 2x - y
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t">
                <strong className="text-green-700">交线：</strong>
                <div className="font-mono text-sm text-slate-700 mt-1">
                  z₁ - z₂ = 0 ⇒ -x + 2y = 0 ⇒ y = x/2
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <IntersectingPlanesDemo />
          </div>
        </section>

        {/* 6.3 不等式 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            6.3 不等式区域
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              不等式定义了平面上的区域。线性不等式对应半平面，绝对值不等式对应菱形区域，
              二次不等式对应圆形区域。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">线性不等式</strong>
                <div className="text-sm text-slate-600 mt-2">
                  x₁ + 1 {'>'} 0
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-pink-700">绝对值</strong>
                <div className="text-sm text-slate-600 mt-2">
                  {'|x₁ + x₂| < 1'}
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">圆形</strong>
                <div className="text-sm text-slate-600 mt-2">
                  {'x₁² + x₂² < 4'}
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <InequalityRegionVisualizer />
          </div>
        </section>

        {/* 6.4 单位球体 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            6.4 单位球面
          </h2>
          
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              单位球面是三维空间中到原点距离为1的所有点的集合。球面可以用笛卡尔坐标或球坐标表示。
            </p>
            <div className="bg-white p-4 rounded">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <strong className="text-blue-700">笛卡尔形式：</strong>
                  <div className="font-mono text-sm text-slate-700 mt-1">
                    x₁² + x₂² + x₃² = 1
                  </div>
                </div>
                <div>
                  <strong className="text-green-700">球坐标形式：</strong>
                  <div className="font-mono text-xs text-slate-700 mt-1 space-y-1">
                    <div>x₁ = sin(θ)cos(φ)</div>
                    <div>x₂ = sin(θ)sin(φ)</div>
                    <div>x₃ = cos(θ)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <SphereSurfaceDemo />
          </div>
        </section>

        {/* 6.5-6.6 三维参数方程 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            6.5-6.6 三维参数方程：螺旋线
          </h2>
          
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              螺旋线是三维空间中的经典曲线，在xy平面投影为圆，沿 z 轴方向均匀上升。
              它是参数方程表示空间曲线的典型例子。
            </p>
            <div className="bg-white p-4 rounded">
              <strong className="text-pink-700">螺旋线参数方程：</strong>
              <div className="font-mono text-sm text-slate-700 mt-2 space-y-1">
                <div>x₁(t) = cos(t)</div>
                <div>x₂(t) = sin(t)</div>
                <div>x₃(t) = t</div>
                <div className="text-xs text-slate-600 mt-2">t ∈ [0, 8π]</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <HelixCurveDemo />
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-indigo-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-5 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📏</div>
                <div className="font-semibold text-blue-900">平面</div>
                <div className="text-xs text-slate-600 mt-2">Ax+By+Cz+D=0</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">✖️</div>
                <div className="font-semibold text-green-900">交线</div>
                <div className="text-xs text-slate-600 mt-2">两平面相交</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔺</div>
                <div className="font-semibold text-purple-900">不等式</div>
                <div className="text-xs text-slate-600 mt-2">平面区域</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🎯</div>
                <div className="font-semibold text-cyan-900">球面</div>
                <div className="text-xs text-slate-600 mt-2">x²+y²+z²=1</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🌀</div>
                <div className="font-semibold text-pink-900">螺旋线</div>
                <div className="text-xs text-slate-600 mt-2">参数曲线</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>平面是三维空间中的二维子空间，由线性方程定义</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>两个不平行平面的交线是一条直线，可用参数方程表示</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>不等式在平面上定义区域，边界由等式决定</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-1">▸</span>
                  <span>球面是到中心距离固定的点集，具有完全对称性</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>螺旋线结合了圆周运动和线性上升，是空间曲线的典型例子</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch05" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch05 坐标系
          </Link>
          <Link 
            href="/book3/ch07" 
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch07 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
