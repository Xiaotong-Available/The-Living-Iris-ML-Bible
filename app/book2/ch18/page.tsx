import Link from 'next/link';
import ParametricSurface3D from '@/components/book2/ParametricSurface3D';
import TriangleMeshDemo from '@/components/book2/TriangleMeshDemo';
import VoxelVisualizer from '@/components/book2/VoxelVisualizer';
import EllipsoidTransform from '@/components/book2/EllipsoidTransform';

export default function Chapter18() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第18章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">三维几何体</h1>
          <p className="text-2xl text-blue-100 mb-2">3D Geometric Objects · 从网格曲面到体积可视化</p>
          <p className="text-blue-200">掌握参数方程、等高线、三角网格、voxels等多种三维几何体绘制方法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch17" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch17 向量场、箭头图</span>
          </Link>
          <Link href="/book2/ch19" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold">
            <span>Ch19 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <section className="mb-16">
          <ParametricSurface3D />
        </section>

        <section className="mb-16">
          <TriangleMeshDemo />
        </section>

        <section className="mb-16">
          <VoxelVisualizer />
        </section>

        <section className="mb-16">
          <EllipsoidTransform />
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 18: 三维几何体</p>
        </footer>
      </main>
    </div>
  );
}
