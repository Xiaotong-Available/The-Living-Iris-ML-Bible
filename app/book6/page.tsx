'use client';
import Link from 'next/link';
import BackToHome from '@/components/layout/BackToHome';

const chapters = [
  { id: '00', title: '正文前', subtitle: 'Preface', color: 'from-slate-500 to-gray-500', icon: '📖' },
  { id: '01', title: '万物皆数', subtitle: 'Data Fundamentals', color: 'from-blue-500 to-cyan-500', icon: '🔢' },
  { id: '02', title: '缺失值', subtitle: 'Missing Values', color: 'from-cyan-500 to-teal-500', icon: '❓' },
  { id: '03', title: '离群值', subtitle: 'Outliers', color: 'from-teal-500 to-green-500', icon: '📍' },
  { id: '04', title: '数据转换', subtitle: 'Data Transformation', color: 'from-green-500 to-emerald-500', icon: '🔄' },
  { id: '05', title: '数据距离', subtitle: 'Data Distance', color: 'from-emerald-500 to-lime-500', icon: '📏' },
  { id: '06', title: '时间数据', subtitle: 'Time Series', color: 'from-lime-500 to-yellow-500', icon: '⏰' },
  { id: '07', title: '移动窗口', subtitle: 'Moving Window', color: 'from-yellow-500 to-amber-500', icon: '🪟' },
  { id: '08', title: '随机过程入门', subtitle: 'Stochastic Process', color: 'from-amber-500 to-orange-500', icon: '🎲' },
  { id: '09', title: '高斯过程', subtitle: 'Gaussian Process', color: 'from-orange-500 to-red-500', icon: '📈' },
  { id: '10', title: '图论入门', subtitle: 'Graph Theory Intro', color: 'from-red-500 to-rose-500', icon: '🔵' },
  { id: '11', title: '无向图', subtitle: 'Undirected Graphs', color: 'from-rose-500 to-pink-500', icon: '🔗' },
  { id: '12', title: '有向图', subtitle: 'Directed Graphs', color: 'from-pink-500 to-fuchsia-500', icon: '➡️' },
  { id: '13', title: '图的可视化', subtitle: 'Graph Visualization', color: 'from-fuchsia-500 to-purple-500', icon: '🎨' },
  { id: '14', title: '常见图', subtitle: 'Common Graphs', color: 'from-purple-500 to-violet-500', icon: '📊' },
  { id: '15', title: '从路径说起', subtitle: 'Paths', color: 'from-violet-500 to-indigo-500', icon: '🛤️' },
  { id: '16', title: '连通性', subtitle: 'Connectivity', color: 'from-indigo-500 to-blue-500', icon: '🔗' },
  { id: '17', title: '图的结构', subtitle: 'Graph Structure', color: 'from-blue-500 to-sky-500', icon: '🏗️' },
  { id: '18', title: '从图到矩阵', subtitle: 'Graph to Matrix', color: 'from-sky-500 to-cyan-500', icon: '🔄' },
  { id: '19', title: '成对度量矩阵', subtitle: 'Pairwise Metric Matrix', color: 'from-cyan-500 to-teal-500', icon: '📐' },
  { id: '20', title: '转移矩阵', subtitle: 'Transition Matrix', color: 'from-teal-500 to-green-500', icon: '🔀' },
  { id: '21', title: '其他矩阵', subtitle: 'Other Matrices', color: 'from-green-500 to-emerald-500', icon: '🔢' },
  { id: '22', title: '树', subtitle: 'Trees', color: 'from-emerald-500 to-lime-500', icon: '🌳' },
  { id: '23', title: '数据聚类', subtitle: 'Spectral Clustering', color: 'from-lime-500 to-yellow-500', icon: '🎯' },
  { id: '24', title: 'PageRank算法', subtitle: 'PageRank Algorithm', color: 'from-yellow-500 to-orange-500', icon: '⭐' },
  { id: '25', title: '社交网络分析', subtitle: 'Social Network Analysis', color: 'from-orange-500 to-red-500', icon: '🌐' },
];

export default function Book6IndexPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <BackToHome />
      {/* Hero Section */}
      <header className="py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-4">
            📈 数据有道
          </h1>
          <p className="text-xl text-slate-300 mb-2">
            Data with Tao · 图论与数据分析
          </p>
          <p className="text-slate-400">
            26 章交互式学习内容 · 鸢尾花书系列 Book 6
          </p>
          <div className="mt-4">
            <Link href="/book5" className="text-cyan-400 hover:text-cyan-300 text-sm">
              ← 返回 Book5 统计至简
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
              href={`/book6/ch${ch.id}`}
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
            📚 Book6 知识体系
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-slate-300">
            <div>
              <h3 className="font-bold text-cyan-400 mb-3">数据基础（Ch01-09）</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-0.5">•</span>
                  <span>数据类型、缺失值、离群值</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-0.5">•</span>
                  <span>数据转换、距离度量</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-0.5">•</span>
                  <span>时间序列、随机过程</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-purple-400 mb-3">图论基础（Ch10-21）</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-0.5">•</span>
                  <span>图论入门、无向图、有向图</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-0.5">•</span>
                  <span>路径、连通性、图结构</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-0.5">•</span>
                  <span>邻接矩阵、转移矩阵、拉普拉斯矩阵</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-orange-400 mb-3">图论应用（Ch22-25）</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">•</span>
                  <span>树、MST、决策树、层次聚类</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">•</span>
                  <span>谱聚类：图论+线性代数</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">•</span>
                  <span>PageRank、社交网络分析</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-lg font-semibold text-white">
              💡 核心思想：图就是矩阵，矩阵就是图
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>基于《数据有道》· 交互式可视化学习平台</p>
          <p className="mt-1 text-slate-600 italic">"A graph is worth a thousand words." — Network Science</p>
        </footer>
      </main>
    </div>
  );
}


