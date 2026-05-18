import Link from 'next/link';
import SVD2x2Demo from '@/components/book2/SVD2x2Demo';
import SVD3x3Demo from '@/components/book2/SVD3x3Demo';
import SVDTallDemo from '@/components/book2/SVDTallDemo';
import SVDWideDemo from '@/components/book2/SVDWideDemo';

export default function Chapter28() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第28章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">奇异值分解（SVD）</h1>
          <p className="text-2xl text-purple-100 mb-2">Singular Value Decomposition</p>
          <p className="text-purple-200">A = U·Σ·V^T 任意矩阵分解为三个简单变换</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch27" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch27 三维空间几何变换</span>
          </Link>
          <Link href="/book2/ch29" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <span>Ch29 瑞利商可视化</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 border-2 border-purple-300">
            <h2 className="text-3xl font-bold text-purple-900 mb-4">28.1 什么是奇异值分解？</h2>
            <div className="text-purple-800 space-y-3">
              <p className="text-lg">
                <strong>奇异值分解（SVD）</strong>将任意矩阵A分解为：<strong>A = U·Σ·V^T</strong>
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-indigo-900 mb-2">🔄 V^T 旋转</h3>
                  <p className="text-sm text-indigo-700">正交矩阵V，在输入空间旋转坐标系，找到主方向</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-purple-900 mb-2">📏 Σ 缩放</h3>
                  <p className="text-sm text-purple-700">对角矩阵Σ，沿主轴缩放，奇异值决定拉伸程度</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-bold text-pink-900 mb-2">🔄 U 旋转</h3>
                  <p className="text-sm text-pink-700">正交矩阵U，在输出空间旋转，完成最终变换</p>
                </div>
              </div>
              <p className="text-sm mt-4 text-purple-700">
                💡 SVD适用于<strong>任意形状</strong>的矩阵：方阵、细高（升维）、矮胖（降维）
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <SVD2x2Demo />
        </section>

        <section className="mb-16">
          <SVD3x3Demo />
        </section>

        <section className="mb-16">
          <SVDTallDemo />
        </section>

        <section className="mb-16">
          <SVDWideDemo />
        </section>

        <section className="mb-12">
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 border-2 border-pink-300 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-pink-900 mb-4">🎯 核心洞察与应用</h2>
            <div className="text-pink-800 space-y-3">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-pink-900 mb-2">几何直觉</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>方阵</strong>：旋转→缩放→旋转，同维变换</li>
                    <li><strong>细高矩阵</strong>：平面旋转→升维+缩放→空间旋转</li>
                    <li><strong>矮胖矩阵</strong>：空间旋转→降维+缩放→平面旋转</li>
                    <li>奇异值σᵢ越大，该方向越重要；σᵢ=0表示零空间</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-pink-900 mb-2">实际应用</h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>PCA降维</strong>：保留最大奇异值对应的主方向</li>
                    <li><strong>推荐系统</strong>：矩阵分解挖掘潜在因子</li>
                    <li><strong>图像压缩</strong>：低秩近似减少存储空间</li>
                    <li><strong>自然语言处理</strong>：LSA潜在语义分析</li>
                    <li><strong>数值计算</strong>：求解线性方程组、最小二乘</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 p-4 bg-white rounded-lg">
                <p className="text-sm text-pink-700">
                  <strong>统一框架</strong>：无论输入输出维度如何，SVD总能将线性变换分解为"旋转-缩放-旋转"三步。
                  这种统一性使SVD成为线性代数最强大的工具之一。
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 28: 奇异值分解（SVD）</p>
        </footer>
      </main>
    </div>
  );
}
