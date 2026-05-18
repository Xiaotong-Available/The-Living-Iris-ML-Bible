'use client';
import Link from 'next/link';
import BackToHome from '@/components/layout/BackToHome';

const chapters = [
  { id: '01', title: '不止向量', subtitle: 'Vector and More', color: 'from-blue-500 to-cyan-500' },
  { id: '02', title: '向量运算', subtitle: 'Vector Calculations', color: 'from-cyan-500 to-teal-500' },
  { id: '03', title: '向量范数', subtitle: 'Vector Norm', color: 'from-teal-500 to-green-500' },
  { id: '04', title: '矩阵基础', subtitle: 'Matrix Basics', color: 'from-green-500 to-emerald-500' },
  { id: '05', title: '特殊矩阵', subtitle: 'Special Matrices', color: 'from-emerald-500 to-lime-500' },
  { id: '06', title: '矩阵运算', subtitle: 'Matrix Operations', color: 'from-lime-500 to-yellow-500' },
  { id: '07', title: '矩阵范数', subtitle: 'Matrix Norm', color: 'from-yellow-500 to-amber-500' },
  { id: '08', title: '矩阵乘法', subtitle: 'Matrix Multiplication', color: 'from-amber-500 to-orange-500' },
  { id: '09', title: '逆矩阵', subtitle: 'Matrix Inverse', color: 'from-orange-500 to-red-500' },
  { id: '10', title: '行列式', subtitle: 'Determinant', color: 'from-red-500 to-rose-500' },
  { id: '11', title: '线性方程组', subtitle: 'Linear Systems', color: 'from-rose-500 to-pink-500' },
  { id: '12', title: '向量空间', subtitle: 'Vector Space', color: 'from-pink-500 to-fuchsia-500' },
  { id: '13', title: '线性变换', subtitle: 'Linear Transform', color: 'from-fuchsia-500 to-purple-500' },
  { id: '14', title: '特征值分解', subtitle: 'Eigendecomposition', color: 'from-purple-500 to-violet-500' },
  { id: '15', title: '正交矩阵', subtitle: 'Orthogonal Matrix', color: 'from-violet-500 to-indigo-500' },
  { id: '16', title: '对称矩阵', subtitle: 'Symmetric Matrix', color: 'from-indigo-500 to-blue-500' },
  { id: '17', title: '二次型', subtitle: 'Quadratic Form', color: 'from-blue-500 to-sky-500' },
  { id: '18', title: '矩阵分解', subtitle: 'Matrix Factorization', color: 'from-sky-500 to-cyan-500' },
  { id: '19', title: '奇异值分解', subtitle: 'SVD', color: 'from-cyan-500 to-teal-500' },
  { id: '20', title: '向量微积分', subtitle: 'Vector Calculus', color: 'from-teal-500 to-emerald-500' },
  { id: '21', title: '矩阵微积分', subtitle: 'Matrix Calculus', color: 'from-emerald-500 to-green-500' },
  { id: '22', title: '距离与相似', subtitle: 'Distance & Similarity', color: 'from-green-500 to-lime-500' },
  { id: '23', title: '数据空间', subtitle: 'Data Space', color: 'from-lime-500 to-yellow-500' },
  { id: '24', title: '数据分解', subtitle: 'Data Decomposition', color: 'from-yellow-500 to-orange-500' },
  { id: '25', title: '数据应用', subtitle: 'Data Applications', color: 'from-orange-500 to-red-500' },
];

export default function MLIndexPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <BackToHome />
      {/* Hero Section */}
      <header className="py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-4">
            📐 可视化线性代数
          </h1>
          <p className="text-xl text-slate-300 mb-2">
            Visualize Linear Algebra for Machine Learning
          </p>
          <p className="text-slate-400">
            25 章交互式学习内容 · 130+ 可视化组件
          </p>
        </div>
      </header>

      {/* Chapter Grid */}
      <main className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {chapters.map((ch) => (
            <Link
              key={ch.id}
              href={`/book4/ch${ch.id}`}
              className="group relative overflow-hidden rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
            >
              {/* Gradient bar */}
              <div className={`h-1.5 bg-gradient-to-r ${ch.color}`} />
              
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <span className={`text-xs font-bold px-2 py-1 rounded bg-gradient-to-r ${ch.color} text-white`}>
                    Ch{ch.id}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                  {ch.title}
                </h3>
                <p className="text-sm text-slate-400">
                  {ch.subtitle}
                </p>
              </div>

              {/* Hover arrow */}
              <div className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>基于《机器学习线性代数》· 交互式可视化学习平台</p>
        </footer>
      </main>
    </div>
  );
}
