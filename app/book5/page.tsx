'use client';
import Link from 'next/link';
import BackToHome from '@/components/layout/BackToHome';

const chapters = [
  { id: '01', title: '概率统计全景', subtitle: 'Overview of Probability & Statistics', color: 'from-blue-500 to-cyan-500' },
  { id: '02', title: '统计描述', subtitle: 'Descriptive Statistics', color: 'from-cyan-500 to-teal-500' },
  { id: '03', title: '古典概型', subtitle: 'Classical Probability', color: 'from-teal-500 to-green-500' },
  { id: '04', title: '离散随机变量', subtitle: 'Discrete Random Variables', color: 'from-green-500 to-emerald-500' },
  { id: '05', title: '离散分布', subtitle: 'Discrete Distributions', color: 'from-emerald-500 to-lime-500' },
  { id: '06', title: '连续随机变量', subtitle: 'Continuous Random Variables', color: 'from-lime-500 to-yellow-500' },
  { id: '07', title: '连续分布', subtitle: 'Continuous Distributions', color: 'from-yellow-500 to-amber-500' },
  { id: '08', title: '条件概率', subtitle: 'Conditional Probability', color: 'from-amber-500 to-orange-500' },
  { id: '09', title: '一元高斯分布', subtitle: 'Univariate Gaussian', color: 'from-orange-500 to-red-500' },
  { id: '10', title: '二元高斯分布', subtitle: 'Bivariate Gaussian', color: 'from-red-500 to-rose-500' },
  { id: '11', title: '多元高斯分布', subtitle: 'Multivariate Gaussian', color: 'from-rose-500 to-pink-500' },
  { id: '12', title: '条件高斯分布', subtitle: 'Conditional Gaussian', color: 'from-pink-500 to-fuchsia-500' },
  { id: '13', title: '协方差矩阵', subtitle: 'Covariance Matrix', color: 'from-fuchsia-500 to-purple-500' },
  { id: '14', title: '再谈随机变量', subtitle: 'More on Random Variables', color: 'from-purple-500 to-violet-500' },
  { id: '15', title: '蒙特卡洛模拟', subtitle: 'Monte Carlo Simulation', color: 'from-violet-500 to-indigo-500' },
  { id: '16', title: '频率派统计推断', subtitle: 'Frequentist Inference', color: 'from-indigo-500 to-blue-500' },
  { id: '17', title: '概率密度估计', subtitle: 'Density Estimation', color: 'from-blue-500 to-sky-500' },
  { id: '18', title: '贝叶斯分类', subtitle: 'Bayesian Classification', color: 'from-sky-500 to-cyan-500' },
  { id: '19', title: '深入贝叶斯分类', subtitle: 'Advanced Bayesian Classification', color: 'from-cyan-500 to-teal-500' },
  { id: '20', title: '贝叶斯推断入门', subtitle: 'Intro to Bayesian Inference', color: 'from-teal-500 to-emerald-500' },
  { id: '21', title: '深入贝叶斯推断', subtitle: 'Advanced Bayesian Inference', color: 'from-emerald-500 to-green-500' },
  { id: '22', title: 'MCMC模拟', subtitle: 'Markov Chain Monte Carlo', color: 'from-green-500 to-lime-500' },
  { id: '23', title: '马氏距离', subtitle: 'Mahalanobis Distance', color: 'from-lime-500 to-yellow-500' },
  { id: '24', title: '线性回归', subtitle: 'Linear Regression', color: 'from-yellow-500 to-orange-500' },
  { id: '25', title: '主成分分析', subtitle: 'PCA', color: 'from-orange-500 to-red-500' },
];

export default function StatsIndexPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <BackToHome />
      {/* Hero Section */}
      <header className="py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-4">
            📊 统计至简
          </h1>
          <p className="text-xl text-slate-300 mb-2">
            Statistics Simplified · 可视化概率统计
          </p>
          <p className="text-slate-400">
            25 章交互式学习内容 · 鸢尾花书系列 Book 5
          </p>
          <div className="mt-4">
            <Link href="/ml" className="text-cyan-400 hover:text-cyan-300 text-sm">
              ← 返回 Book4 线性代数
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
              href={`/book5/ch${ch.id}`}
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
          <p>基于《统计至简》· 交互式可视化学习平台</p>
          <p className="mt-1 text-slate-600 italic">"Statistics is the grammar of science." — Karl Pearson</p>
        </footer>
      </main>
    </div>
  );
}
