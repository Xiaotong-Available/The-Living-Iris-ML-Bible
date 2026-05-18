'use client';

import Link from 'next/link';
import CartesianCoordinateDemo from '@/components/book3/CartesianCoordinateDemo';
import LinearRelationshipsDemo from '@/components/book3/LinearRelationshipsDemo';
import LinearSystemVisualizer from '@/components/book3/LinearSystemVisualizer';
import PolarCoordinateDemo from '@/components/book3/PolarCoordinateDemo';
import ParametricCurveDemo from '@/components/book3/ParametricCurveDemo';

export default function Chapter05() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-cyan-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第05章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">坐标系：从直角到极坐标</h1>
          <p className="text-2xl text-cyan-100 mb-2">Coordinate Systems</p>
          <p className="text-cyan-200">探索平面坐标系的多种表示方法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch04" 
            className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch04 集合与代数</span>
          </Link>
          <Link 
            href="/book3/ch06" 
            className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch06 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-cyan-900 mb-3">📚 本章内容</h2>
          <p className="text-cyan-800 mb-4">
            本章介绍平面坐标系的多种表示方法，包括直角坐标系、直线方程、线性方程组、
            极坐标系和参数方程。这些是解析几何的基础。
          </p>
          <div className="grid md:grid-cols-5 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">5.1</strong>
              <div className="text-sm text-slate-600">直角坐标系</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-cyan-700">5.2</strong>
              <div className="text-sm text-slate-600">直线关系</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-green-700">5.3</strong>
              <div className="text-sm text-slate-600">鸡兔同笼</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">5.4</strong>
              <div className="text-sm text-slate-600">极坐标系</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-pink-700">5.5-5.6</strong>
              <div className="text-sm text-slate-600">参数方程</div>
            </div>
          </div>
        </div>

        {/* 5.1 直角坐标系 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            5.1 平面直角坐标系
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              直角坐标系（笛卡尔坐标系）是最基本的平面坐标系。通过两条互相垂直的数轴，
              每个点由一对有序数(x, y)唯一确定。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">横坐标 x</strong>
                <div className="text-sm text-slate-600 mt-2">
                  点到y轴的有向距离
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-cyan-700">纵坐标 y</strong>
                <div className="text-sm text-slate-600 mt-2">
                  点到x轴的有向距离
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">原点 O</strong>
                <div className="text-sm text-slate-600 mt-2">
                  坐标 (0, 0)，两轴交点
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <CartesianCoordinateDemo />
          </div>
        </section>

        {/* 5.2 直线关系 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            5.2 平面直线关系
          </h2>
          
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              直线是平面几何的基本对象。两条直线的位置关系由它们的斜率决定。
            </p>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">正交（垂直）</strong>
                <div className="text-sm text-slate-600 mt-2">
                  k₁ × k₂ = -1
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">平行</strong>
                <div className="text-sm text-slate-600 mt-2">
                  k₁ = k₂
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">水平线</strong>
                <div className="text-sm text-slate-600 mt-2">
                  k = 0
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-orange-700">垂直线</strong>
                <div className="text-sm text-slate-600 mt-2">
                  k 不存在
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <LinearRelationshipsDemo />
          </div>
        </section>

        {/* 5.3 鸡兔同笼问题 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            5.3 线性方程组：鸡兔同笼问题
          </h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              线性方程组的解对应两条直线的交点。这个经典的鸡兔同笼问题展示了
              如何用几何方法直观地理解代数问题。
            </p>
            <div className="bg-white p-4 rounded">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <strong className="text-blue-700">代数方法：</strong>
                  <div className="text-sm text-slate-600 mt-1">
                    联立方程组，消元求解
                  </div>
                </div>
                <div>
                  <strong className="text-green-700">几何方法：</strong>
                  <div className="text-sm text-slate-600 mt-1">
                    绘制直线，找交点
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <LinearSystemVisualizer />
          </div>
        </section>

        {/* 5.4 极坐标系 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            5.4 平面极坐标系
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              极坐标系用(r, θ)表示点的位置，其中r是到原点的距离，θ是与基准方向的夹角。
              极坐标特别适合描述具有圆形或旋转对称性的曲线。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">圆</strong>
                <div className="text-sm text-slate-600 mt-2">
                  r = 常数
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">螺线</strong>
                <div className="text-sm text-slate-600 mt-2">
                  r = aθ
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-pink-700">玫瑰线</strong>
                <div className="text-sm text-slate-600 mt-2">
                  r = a cos(kθ)
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <PolarCoordinateDemo />
          </div>
        </section>

        {/* 5.5-5.6 参数方程 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            5.5-5.6 参数方程
          </h2>
          
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              参数方程用第三个变量（参数）来同时表示x和y，形式为x=f(t)，y=g(t)。
              这种表示法不仅便于描述曲线，还能直观展示点在曲线上的运动过程。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">单位圆</strong>
                <div className="text-sm text-slate-600 mt-2">
                  x = cos(t), y = sin(t)
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">椭圆</strong>
                <div className="text-sm text-slate-600 mt-2">
                  x = a cos(t), y = b sin(t)
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-pink-700">利萨如曲线</strong>
                <div className="text-sm text-slate-600 mt-2">
                  x = cos(at), y = sin(bt)
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-orange-700">摆线</strong>
                <div className="text-sm text-slate-600 mt-2">
                  x = r(t-sin(t)), y = r(1-cos(t))
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <ParametricCurveDemo />
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-cyan-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-5 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📍</div>
                <div className="font-semibold text-blue-900">直角坐标</div>
                <div className="text-xs text-slate-600 mt-2">(x, y)</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📏</div>
                <div className="font-semibold text-cyan-900">直线方程</div>
                <div className="text-xs text-slate-600 mt-2">y = kx + b</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">✖️</div>
                <div className="font-semibold text-green-900">方程组</div>
                <div className="text-xs text-slate-600 mt-2">交点即解</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🎯</div>
                <div className="font-semibold text-purple-900">极坐标</div>
                <div className="text-xs text-slate-600 mt-2">(r, θ)</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔄</div>
                <div className="font-semibold text-pink-900">参数方程</div>
                <div className="text-xs text-slate-600 mt-2">x(t), y(t)</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>直角坐标系建立了数与形的对应关系，是解析几何的基础</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-1">▸</span>
                  <span>直线的位置关系由斜率决定：正交、平行、水平、垂直</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>线性方程组的几何意义：两条直线的交点就是解</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>极坐标系适合描述具有圆形或旋转对称性的曲线</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>参数方程用参数t统一表示x和y，可展示运动过程</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch04" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch04 集合与代数
          </Link>
          <Link 
            href="/book3/ch06" 
            className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch06 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
