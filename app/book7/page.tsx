'use client';
import Link from 'next/link';
import BackToHome from '@/components/layout/BackToHome';

const chapters = [
  { id: '00', title: '正文前', subtitle: 'Preface', color: 'from-slate-500 to-gray-500', icon: '📖' },
  { id: '01', title: '机器学习', subtitle: 'Machine Learning', color: 'from-blue-500 to-cyan-500', icon: '🤖' },
  { id: '02', title: '回归分析', subtitle: 'Regression Analysis', color: 'from-cyan-500 to-teal-500', icon: '📉' },
  { id: '03', title: '多元线性回归', subtitle: 'Multiple Linear Regression', color: 'from-teal-500 to-green-500', icon: '📊' },
  { id: '04', title: '非线性回归', subtitle: 'Nonlinear Regression', color: 'from-green-500 to-emerald-500', icon: '〰️' },
  { id: '05', title: '正则化', subtitle: 'Regularization', color: 'from-emerald-500 to-lime-500', icon: '⚖️' },
  { id: '06', title: '贝叶斯回归', subtitle: 'Bayesian Regression', color: 'from-lime-500 to-yellow-500', icon: '🎲' },
  { id: '07', title: '高斯过程', subtitle: 'Gaussian Process', color: 'from-yellow-500 to-amber-500', icon: '📈' },
  { id: '08', title: '最近邻分类', subtitle: 'KNN Classification', color: 'from-amber-500 to-orange-500', icon: '🎯' },
  { id: '09', title: '朴素贝叶斯分类', subtitle: 'Naive Bayes', color: 'from-orange-500 to-red-500', icon: '🔮' },
  { id: '10', title: '高斯判别分析', subtitle: 'Gaussian Discriminant', color: 'from-red-500 to-rose-500', icon: '🔍' },
  { id: '11', title: '支持向量机', subtitle: 'Support Vector Machine', color: 'from-rose-500 to-pink-500', icon: '✂️' },
  { id: '12', title: '核技巧', subtitle: 'Kernel Trick', color: 'from-pink-500 to-fuchsia-500', icon: '🧬' },
  { id: '13', title: '决策树', subtitle: 'Decision Tree', color: 'from-fuchsia-500 to-purple-500', icon: '🌳' },
  { id: '14', title: '主成分分析', subtitle: 'PCA', color: 'from-purple-500 to-violet-500', icon: '🔄' },
  { id: '15', title: '截断型奇异值分解', subtitle: 'Truncated SVD', color: 'from-violet-500 to-indigo-500', icon: '✂️' },
  { id: '16', title: '主成分分析进阶', subtitle: 'Advanced PCA', color: 'from-indigo-500 to-blue-500', icon: '🎓' },
  { id: '17', title: '主成分分析与回归', subtitle: 'PCA & Regression', color: 'from-blue-500 to-sky-500', icon: '🔗' },
  { id: '18', title: '核主成分分析', subtitle: 'Kernel PCA', color: 'from-sky-500 to-cyan-500', icon: '🌀' },
  { id: '19', title: '典型相关分析', subtitle: 'CCA', color: 'from-cyan-500 to-teal-500', icon: '🔄' },
  { id: '20', title: 'k均值聚类', subtitle: 'K-Means Clustering', color: 'from-teal-500 to-emerald-500', icon: '🎯' },
  { id: '21', title: '高斯混合模型', subtitle: 'Gaussian Mixture', color: 'from-emerald-500 to-green-500', icon: '🎨' },
  { id: '22', title: '层次聚类', subtitle: 'Hierarchical Clustering', color: 'from-green-500 to-lime-500', icon: '🌲' },
  { id: '23', title: '谱聚类', subtitle: 'Spectral Clustering', color: 'from-lime-500 to-yellow-500', icon: '🌈' },
];

export default function Book7IndexPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <BackToHome />
      {/* Hero Section */}
      <header className="py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-4">
            🤖 机器学习
          </h1>
          <p className="text-xl text-slate-300 mb-2">
            Machine Learning · 从算法到实践
          </p>
          <p className="text-slate-400">
            24 章交互式学习内容 · 鸢尾花书系列 Book 7
          </p>
          <div className="mt-4 space-x-4">
            <Link href="/book6" className="text-cyan-400 hover:text-cyan-300 text-sm">
              ← 返回 Book6 数据有道
            </Link>
            <span className="text-slate-600">|</span>
            <Link href="/" className="text-cyan-400 hover:text-cyan-300 text-sm">
              返回首页
            </Link>
          </div>
        </div>
      </header>

      {/* Chapter Grid */}
      <main className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {chapters.map((ch) => (
            <Link
              key={ch.id}
              href={`/book7/ch${ch.id}`}
              className="group relative overflow-hidden rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
            >
              {/* Gradient bar */}
              <div className={`h-1.5 bg-gradient-to-r ${ch.color}`} />
              
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <span className={`text-xs font-bold px-2 py-1 rounded bg-gradient-to-r ${ch.color} text-white`}>
                    Ch{ch.id}
                  </span>
                  <span className="text-2xl">{ch.icon}</span>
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

        {/* Summary Section */}
        <div className="mt-12 bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">
            📚 Book7 知识体系
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-slate-300">
            <div>
              <h3 className="font-bold text-cyan-400 mb-3">回归模型（Ch01-07）</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-0.5">•</span>
                  <span>线性回归、多元回归</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-0.5">•</span>
                  <span>非线性回归、正则化</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-0.5">•</span>
                  <span>贝叶斯回归、高斯过程</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-purple-400 mb-3">分类算法（Ch08-13）</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-0.5">•</span>
                  <span>KNN、朴素贝叶斯</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-0.5">•</span>
                  <span>高斯判别、SVM</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-0.5">•</span>
                  <span>核技巧、决策树</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-orange-400 mb-3">降维聚类（Ch14-23）</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">•</span>
                  <span>PCA、SVD、核PCA</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">•</span>
                  <span>典型相关分析</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">•</span>
                  <span>K-Means、GMM、层次聚类、谱聚类</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-lg font-semibold text-white">
              💡 核心思想：从数据中学习模式，揭示规律
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>基于《机器学习》· 交互式可视化学习平台</p>
          <p className="mt-1 text-slate-600 italic">&quot;Machine learning is the science of getting computers to learn without being explicitly programmed.&quot; — Andrew Ng</p>
        </footer>
      </main>
    </div>
  );
}
