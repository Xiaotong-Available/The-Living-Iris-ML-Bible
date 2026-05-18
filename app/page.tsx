'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const books = [
  {
    id: 1,
    title: '编程不难',
    subtitle: 'Python For Beginners',
    description: '从加减乘除到机器学习，零基础Python入门',
    color: 'from-cyan-500 to-blue-500',
    icon: '💻',
    chapters: '5章基础内容',
    status: 'developing',
    href: '/book1',
  },
  {
    id: 2,
    title: '可视之美',
    subtitle: 'Beauty of Data Visualization',
    description: '数据可视化的数学与艺术，36章完整内容',
    color: 'from-purple-500 to-pink-500',
    icon: '🎨',
    chapters: '36章交互式学习',
    status: 'available',
    href: '/book2',
  },
  {
    id: 3,
    title: '数学要素',
    subtitle: 'Elements of Mathematics',
    description: '从加减乘除到机器学习的完整数学旅程',
    color: 'from-blue-500 to-cyan-500',
    icon: '📐',
    chapters: '30章系统学习',
    status: 'available',
    href: '/book3',
  },
  {
    id: 4,
    title: '矩阵力量',
    subtitle: 'Power of Matrix',
    description: '线性代数的几何意义与机器学习应用',
    color: 'from-green-500 to-emerald-500',
    icon: '🔢',
    chapters: '30章线性代数',
    status: 'available',
    href: '/book4',
  },
  {
    id: 5,
    title: '统计至简',
    subtitle: 'Statistics Simplified',
    description: '可视化概率统计，从基础到贝叶斯推断',
    color: 'from-amber-500 to-orange-500',
    icon: '📊',
    chapters: '25章概率统计',
    status: 'available',
    href: '/book5',
  },
  {
    id: 6,
    title: '降维之美',
    subtitle: 'Beauty of Dimensionality Reduction',
    description: '高维数据降维方法的可视化探索',
    color: 'from-rose-500 to-red-500',
    icon: '🌌',
    chapters: '27章降维技术',
    status: 'available',
    href: '/book6',
  },
  {
    id: 7,
    title: '神经网络',
    subtitle: 'Neural Networks',
    description: '从感知机到深度学习的神经网络之旅',
    color: 'from-violet-500 to-purple-500',
    icon: '🧠',
    chapters: '26章神经网络',
    status: 'available',
    href: '/book7',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <header className="py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-6 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
          >
            <span className="text-white font-bold text-lg">🌸 鸢尾花书系列</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-bold text-white mb-6"
          >
            Visualize-ML
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-slate-300 mb-4"
          >
            从加减乘除到机器学习
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-slate-400 text-lg max-w-3xl mx-auto"
          >
            系统化、可视化、交互式学习数学、编程与机器学习
          </motion.p>

          {/* 致敬原作者 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-6 px-6 py-4 bg-slate-800/60 rounded-xl border border-cyan-500/30 max-w-2xl mx-auto"
          >
            <p className="text-lg text-slate-200 leading-relaxed">
              📚 版权属于原作者，谨以此作品向原作者<span className="text-cyan-400 font-bold">姜伟生</span>先生致敬，
              感谢他生动的系列教材为机器学习教育做出的贡献
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex items-center justify-center gap-8 text-sm text-slate-400"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              <span>7本系列图书</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              <span>200+交互式章节</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🚀</span>
              <span>从零到机器学习</span>
            </div>
          </motion.div>

          {/* EduFlow AI教案生成器入口 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <Link href="/eduflow/generate">
              <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 rounded-xl shadow-lg hover:shadow-xl transition-all group">
                <span className="text-2xl">🤖</span>
                <div className="text-left">
                  <div className="text-white font-bold text-lg">AI教案生成器</div>
                  <div className="text-violet-100 text-xs">EduFlow技术驱动 · 智能教学设计助手</div>
                </div>
                <svg className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          </motion.div>
        </div>
      </header>

      {/* Books Grid */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">图书系列</h2>
          <p className="text-slate-600 text-lg">选择一本书开始你的学习之旅</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {books.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              {book.status === 'developing' ? (
                <div className="relative h-full bg-white border-2 border-slate-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all cursor-not-allowed overflow-hidden">
                  {/* Developing Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-amber-100 border border-amber-300 rounded-full">
                    <span className="text-xs font-semibold text-amber-700">🚧 开发中</span>
                  </div>

                  {/* Book Icon */}
                  <div className={`mb-6 text-6xl opacity-50`}>
                    {book.icon}
                  </div>

                  {/* Book Info */}
                  <div className="mb-4">
                    <div className="text-sm text-slate-400 mb-1">Book {book.id}</div>
                    <h3 className="text-2xl font-bold text-slate-400 mb-2">
                      {book.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-3">{book.subtitle}</p>
                  </div>

                  <p className="text-slate-400 text-sm mb-6">
                    {book.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>{book.chapters}</span>
                    <span className="text-amber-600 font-semibold">即将推出</span>
                  </div>
                </div>
              ) : (
                <Link href={book.href} className="block h-full">
                  <div className={`relative h-full bg-gradient-to-br ${book.color} rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 transition-all overflow-hidden`}>
                    {/* Decorative Background */}
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      {/* Available Badge */}
                      <div className="absolute top-0 right-0 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                        <span className="text-xs font-semibold text-white">✓ 已上线</span>
                      </div>

                      {/* Book Icon */}
                      <div className="mb-6 text-6xl">
                        {book.icon}
                      </div>

                      {/* Book Info */}
                      <div className="mb-4">
                        <div className="text-sm text-white/80 mb-1">Book {book.id}</div>
                        <h3 className="text-3xl font-bold text-white mb-2 group-hover:scale-105 transition-transform">
                          {book.title}
                        </h3>
                        <p className="text-sm text-white/90 mb-3">{book.subtitle}</p>
                      </div>

                      <p className="text-white/90 text-sm mb-6 line-clamp-2">
                        {book.description}
                      </p>

                      <div className="flex items-center justify-between text-sm text-white/90">
                        <span>{book.chapters}</span>
                        <span className="flex items-center gap-1 font-semibold">
                          开始学习
                          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        {/* Learning Path */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-20 bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
            📖 推荐学习路径
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl mb-3">🌱</div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">入门路径</h4>
              <p className="text-sm text-slate-600 mb-3">
                从零基础开始，系统学习编程、数学与可视化
              </p>
              <div className="text-xs text-slate-500 space-y-1">
                <div>1️⃣ Book1 编程不难（Python基础）</div>
                <div>2️⃣ Book3 数学要素（基础数学）</div>
                <div>3️⃣ Book2 可视之美（数据可视化）</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl mb-3">🚀</div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">进阶路径</h4>
              <p className="text-sm text-slate-600 mb-3">
                深入学习线性代数、概率统计与数据分析
              </p>
              <div className="text-xs text-slate-500 space-y-1">
                <div>4️⃣ Book4 矩阵力量（线性代数）</div>
                <div>5️⃣ Book5 统计至简（概率统计）</div>
                <div>6️⃣ Book6 降维之美（降维技术）</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl mb-3">🎯</div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">机器学习</h4>
              <p className="text-sm text-slate-600 mb-3">
                掌握深度学习与神经网络的核心原理
              </p>
              <div className="text-xs text-slate-500 space-y-1">
                <div>7️⃣ Book7 神经网络（深度学习）</div>
                <div>💡 结合前序知识理解算法原理</div>
                <div>🔬 通过可视化探索模型行为</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-16 grid md:grid-cols-4 gap-6"
        >
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="text-3xl mb-3">🎨</div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">交互可视化</h4>
            <p className="text-sm text-slate-600">
              通过交互式组件深入理解抽象概念
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="text-3xl mb-3">📐</div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">几何直观</h4>
            <p className="text-sm text-slate-600">
              用几何图形揭示数学与算法的本质
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="text-3xl mb-3">🔬</div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">动手实验</h4>
            <p className="text-sm text-slate-600">
              调整参数观察结果，在实践中学习
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="text-3xl mb-3">🎯</div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">系统完整</h4>
            <p className="text-sm text-slate-600">
              从基础到进阶，构建完整知识体系
            </p>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-4">
            <span className="text-2xl">🌸</span>
            <span className="ml-2 text-lg font-semibold text-white">鸢尾花书系列</span>
          </div>
          <p className="text-sm mb-4">
            Visualize-ML · 从加减乘除到机器学习
          </p>
          

          <div className="flex items-center justify-center gap-6 text-xs">
            <a href="https://github.com/Visualize-ML" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              GitHub
            </a>
            <span>•</span>
            <span>© 2024 鸢尾花书</span>
            <span>•</span>
            <span>交互式机器学习教材</span>
          </div>
        </div>
      </footer>
    </div>
  );
}


