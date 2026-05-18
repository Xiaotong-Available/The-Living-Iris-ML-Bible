'use client';
import Link from 'next/link';
import BackToHome from '@/components/layout/BackToHome';

const chapters = [
  { id: '01', title: '万物皆数', subtitle: 'Numbers', color: 'from-blue-500 to-cyan-500', topics: '无理数、有理数、整数、自然数、素数、复数' },
  { id: '02', title: '乘除', subtitle: 'Multiplication & Division', color: 'from-cyan-500 to-teal-500', topics: '幂运算、阶乘、排列组合、对数' },
  { id: '03', title: '几何', subtitle: 'Geometry', color: 'from-teal-500 to-green-500', topics: '三角形、圆、立体几何' },
  { id: '04', title: '代数', subtitle: 'Algebra', color: 'from-green-500 to-emerald-500', topics: '方程、不等式、韦达定理' },
  { id: '05', title: '笛卡尔坐标系', subtitle: 'Cartesian Coordinates', color: 'from-emerald-500 to-lime-500', topics: '直线方程、点斜式、截距式' },
  { id: '06', title: '三维坐标系', subtitle: '3D Coordinates', color: 'from-lime-500 to-yellow-500', topics: '三维点、曲线、平面、曲面' },
  { id: '07', title: '距离', subtitle: 'Distance Metrics', color: 'from-yellow-500 to-amber-500', topics: '欧氏距离、曼哈顿距离、马氏距离' },
  { id: '08', title: '圆锥曲线', subtitle: 'Conic Sections', color: 'from-amber-500 to-orange-500', topics: '椭圆、双曲线、抛物线' },
  { id: '09', title: '深入圆锥曲线', subtitle: 'Advanced Conics', color: 'from-orange-500 to-red-500', topics: '极坐标、参数方程' },
  { id: '10', title: '函数', subtitle: 'Functions', color: 'from-red-500 to-rose-500', topics: '函数基础、函数性质' },
  { id: '11', title: '代数函数', subtitle: 'Algebraic Functions', color: 'from-rose-500 to-pink-500', topics: '多项式、有理函数、幂函数' },
  { id: '12', title: '超越函数', subtitle: 'Transcendental Functions', color: 'from-pink-500 to-fuchsia-500', topics: '三角函数、指数对数函数' },
  { id: '13', title: '二元函数', subtitle: 'Bivariate Functions', color: 'from-fuchsia-500 to-purple-500', topics: '二元函数可视化' },
  { id: '14', title: '数列', subtitle: 'Sequences & Series', color: 'from-purple-500 to-violet-500', topics: '等差数列、等比数列、级数' },
  { id: '15', title: '导数', subtitle: 'Derivatives', color: 'from-violet-500 to-indigo-500', topics: '导数定义、几何意义、求导法则' },
  { id: '16', title: '偏导数', subtitle: 'Partial Derivatives', color: 'from-indigo-500 to-blue-500', topics: '偏导数基础' },
  { id: '17', title: '微分', subtitle: 'Differentials', color: 'from-blue-500 to-sky-500', topics: '全微分、梯度、Jacobian矩阵' },
  { id: '18', title: '积分', subtitle: 'Integration', color: 'from-sky-500 to-cyan-500', topics: '不定积分、定积分、重积分' },
  { id: '19', title: '优化入门', subtitle: 'Optimization Intro', color: 'from-cyan-500 to-teal-500', topics: '极值、Hessian矩阵、梯度下降' },
  { id: '20', title: '概率入门', subtitle: 'Probability Intro', color: 'from-teal-500 to-emerald-500', topics: '概率基础、概率分布' },
  { id: '21', title: '统计入门', subtitle: 'Statistics Intro', color: 'from-emerald-500 to-green-500', topics: '统计量' },
  { id: '22', title: '向量', subtitle: 'Vectors', color: 'from-green-500 to-lime-500', topics: '向量运算、点积、叉积' },
  { id: '23', title: '鸡兔同笼1', subtitle: 'Linear Systems I', color: 'from-lime-500 to-yellow-500', topics: '问题引入、代数几何解法' },
  { id: '24', title: '鸡兔同笼2', subtitle: 'Linear Systems II', color: 'from-yellow-500 to-orange-500', topics: '线性方程组、矩阵、高斯消元' },
  { id: '25', title: '鸡兔同笼3', subtitle: 'Linear Systems III', color: 'from-orange-500 to-red-500', topics: '欠定超定系统、最小二乘法' },
];

export default function Book3IndexPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <BackToHome />
      {/* Hero Section */}
      <header className="py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full">
            <span className="text-white font-bold text-sm">鸢尾花书系列 · Book 3</span>
          </div>
          <h1 className="text-6xl font-bold text-white mb-4">
            📐 数学要素
          </h1>
          <p className="text-2xl text-slate-300 mb-2">
            Elements of Mathematics · 从加减乘除到机器学习
          </p>
          <p className="text-slate-400 mb-6">
            25 章系统学习内容 · 基础数学到高等数学的完整旅程
          </p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <Link href="/" className="text-cyan-400 hover:text-cyan-300">
              ← 返回首页
            </Link>
            <span className="text-slate-600">|</span>
            <Link href="/book4" className="text-cyan-400 hover:text-cyan-300">
              Book 4 线性代数 →
            </Link>
          </div>
        </div>
      </header>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">🔢</div>
            <div className="text-white font-semibold">基础数学</div>
            <div className="text-xs text-slate-400 mt-1">数、代数、几何</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-white font-semibold">解析几何</div>
            <div className="text-xs text-slate-400 mt-1">坐标系、圆锥曲线</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">📈</div>
            <div className="text-white font-semibold">微积分</div>
            <div className="text-xs text-slate-400 mt-1">导数、微分、积分</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">🎯</div>
            <div className="text-white font-semibold">优化基础</div>
            <div className="text-xs text-slate-400 mt-1">极值、梯度下降</div>
          </div>
        </div>
      </div>

      {/* Chapter Grid */}
      <main className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {chapters.map((ch) => (
            <Link
              key={ch.id}
              href={`/book3/ch${ch.id}`}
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
                <p className="text-sm text-slate-400 mb-2">
                  {ch.subtitle}
                </p>
                <p className="text-xs text-slate-500 line-clamp-2">
                  {ch.topics}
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

        {/* Learning Path */}
        <div className="mt-16 bg-gradient-to-r from-slate-800/50 to-slate-700/50 border border-slate-600 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">📚 学习路径</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">🏁</div>
              <div className="text-white font-semibold mb-2">基础阶段（Ch01-09）</div>
              <div className="text-sm text-slate-400">
                数的概念、代数、几何、坐标系统、圆锥曲线
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📈</div>
              <div className="text-white font-semibold mb-2">进阶阶段（Ch10-19）</div>
              <div className="text-sm text-slate-400">
                函数、数列、微积分、优化方法
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🎓</div>
              <div className="text-white font-semibold mb-2">应用阶段（Ch20-25）</div>
              <div className="text-sm text-slate-400">
                概率统计、向量、线性方程组
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>基于《数学要素：从加减乘除到机器学习》</p>
          <p className="mt-1 text-slate-600 italic">"Mathematics is the language in which God has written the universe." — Galileo Galilei</p>
          <div className="mt-4">
            <Link href="https://github.com/Visualize-ML/Book3_Elements-of-Mathematics" 
                  className="text-cyan-500 hover:text-cyan-400 text-xs"
                  target="_blank">
              📖 GitHub 仓库
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
