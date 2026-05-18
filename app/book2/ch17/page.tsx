import Link from 'next/link';
import VectorOperationsDemo from '@/components/book2/VectorOperationsDemo';
import EigenvectorVisualizer from '@/components/book2/EigenvectorVisualizer';
import GradientFieldDemo from '@/components/book2/GradientFieldDemo';
import StreamPlotDemo from '@/components/book2/StreamPlotDemo';

export default function Chapter17() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第17章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">向量场、箭头图、流线图</h1>
          <p className="text-2xl text-purple-100 mb-2">Vector Field & Quiver Plot · 可视化向量与梯度</p>
          <p className="text-purple-200">从二维到三维，掌握向量场可视化的7种技法</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch16" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch16 三维等高线</span>
          </Link>
          <Link href="/book2/ch18" className="text-purple-600 hover:text-purple-800 flex items-center gap-2 font-semibold">
            <span>Ch18 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <section className="mb-16">
          <VectorOperationsDemo />
        </section>

        <section className="mb-16">
          <EigenvectorVisualizer />
        </section>

        <section className="mb-16">
          <GradientFieldDemo />
        </section>

        <section className="mb-16">
          <StreamPlotDemo />
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 17: 向量场、箭头图、流线图</p>
        </footer>
      </main>
    </div>
  );
}
