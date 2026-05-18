import Link from 'next/link';
import Transform3DExplorer from '@/components/book2/Transform3DExplorer';
import Transform3DFourViews from '@/components/book2/Transform3DFourViews';
import SphereTransformDemo from '@/components/book2/SphereTransformDemo';

export default function Chapter27() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第27章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">三维空间几何变换</h1>
          <p className="text-2xl text-indigo-100 mb-2">3D Geometric Transformations</p>
          <p className="text-indigo-200">立方体、球体在三维空间的平移、旋转、缩放、镜像、投影、剪切</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch26" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch26 上一章</span>
          </Link>
          <Link href="/book2/ch28" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <span>Ch28 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <section className="mb-16">
          <Transform3DExplorer />
        </section>

        <section className="mb-16">
          <Transform3DFourViews />
        </section>

        <section className="mb-16">
          <SphereTransformDemo />
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 27: 三维空间几何变换</p>
        </footer>
      </main>
    </div>
  );
}
