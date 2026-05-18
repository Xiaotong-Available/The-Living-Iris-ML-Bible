'use client';
import Link from 'next/link';
import BackToHome from '@/components/layout/BackToHome';

const chapters = [
  { id: '02', title: '安装使用Anaconda', subtitle: 'Anaconda Setup', color: 'from-blue-500 to-cyan-500', topics: 'Python环境搭建、包管理' },
  { id: '03', title: 'JupyterLab，用起来', subtitle: 'JupyterLab', color: 'from-cyan-500 to-teal-500', topics: 'Notebook交互式编程' },
  { id: '04', title: 'Python语法，边学边用', subtitle: 'Python Syntax', color: 'from-teal-500 to-green-500', topics: '基础语法、变量、注释' },
  { id: '05', title: 'Python数据类型', subtitle: 'Data Types', color: 'from-green-500 to-emerald-500', topics: '数值、字符串、列表、字典' },
  { id: '06', title: 'Python运算', subtitle: 'Operations', color: 'from-emerald-500 to-lime-500', topics: '算术、比较、逻辑运算' },
  { id: '07', title: 'Python控制结构', subtitle: 'Control Flow', color: 'from-lime-500 to-yellow-500', topics: 'if-else、循环、推导式' },
  { id: '08', title: 'Python函数', subtitle: 'Functions', color: 'from-yellow-500 to-amber-500', topics: '函数定义、参数、装饰器' },
  { id: '09', title: 'Python面向对象编程', subtitle: 'OOP', color: 'from-amber-500 to-orange-500', topics: '类、对象、继承' },
  { id: '10', title: '聊聊可视化', subtitle: 'Visualization Intro', color: 'from-orange-500 to-red-500', topics: 'Matplotlib基础' },
  { id: '11', title: '二维和三维可视化', subtitle: '2D & 3D Plots', color: 'from-red-500 to-rose-500', topics: '二维、三维图表' },
  { id: '12', title: 'Seaborn可视化数据', subtitle: 'Seaborn', color: 'from-rose-500 to-pink-500', topics: '统计图表、美化' },
  { id: '13', title: '聊聊NumPy', subtitle: 'NumPy Intro', color: 'from-pink-500 to-fuchsia-500', topics: '数组创建、属性' },
  { id: '14', title: 'NumPy索引和切片', subtitle: 'NumPy Indexing', color: 'from-fuchsia-500 to-purple-500', topics: '数组索引、切片、视图' },
  { id: '15', title: 'NumPy常见运算', subtitle: 'NumPy Operations', color: 'from-purple-500 to-violet-500', topics: '数学运算、广播' },
  { id: '16', title: 'NumPy数组规整', subtitle: 'NumPy Reshape', color: 'from-violet-500 to-indigo-500', topics: '形状变换、拼接' },
  { id: '17', title: 'NumPy线性代数', subtitle: 'NumPy Linear Algebra', color: 'from-indigo-500 to-blue-500', topics: '矩阵运算、特征值' },
  { id: '18', title: 'NumPy爱因斯坦求和约定', subtitle: 'Einstein Summation', color: 'from-blue-500 to-sky-500', topics: 'einsum张量运算' },
  { id: '19', title: '聊聊Pandas', subtitle: 'Pandas Intro', color: 'from-sky-500 to-cyan-500', topics: 'Series、DataFrame' },
  { id: '20', title: 'Pandas可视化', subtitle: 'Pandas Visualization', color: 'from-cyan-500 to-teal-500', topics: 'Pandas绘图方法' },
  { id: '21', title: 'Pandas索引切片', subtitle: 'Pandas Indexing', color: 'from-teal-500 to-green-500', topics: 'loc、iloc、条件筛选' },
  { id: '22', title: 'Pandas规整', subtitle: 'Pandas Reshape', color: 'from-green-500 to-emerald-500', topics: '合并、拼接、透视' },
  { id: '23', title: 'Plotly统计可视化', subtitle: 'Plotly', color: 'from-emerald-500 to-lime-500', topics: '交互式可视化' },
  { id: '24', title: 'Pandas时间序列', subtitle: 'Time Series', color: 'from-lime-500 to-yellow-500', topics: '日期时间、重采样' },
  { id: '25', title: 'SymPy符号数学', subtitle: 'SymPy', color: 'from-yellow-500 to-amber-500', topics: '符号计算、微积分' },
  { id: '26', title: 'SciPy数学运算', subtitle: 'SciPy', color: 'from-amber-500 to-orange-500', topics: '科学计算、优化' },
  { id: '27', title: 'Statsmodels统计模型', subtitle: 'Statsmodels', color: 'from-orange-500 to-red-500', topics: '统计建模、回归' },
  { id: '29', title: 'Scikit-Learn数据', subtitle: 'Sklearn Datasets', color: 'from-red-500 to-rose-500', topics: '数据集、预处理' },
  { id: '30', title: 'Scikit-Learn回归', subtitle: 'Sklearn Regression', color: 'from-rose-500 to-pink-500', topics: '线性回归、评估' },
  { id: '31', title: 'Scikit-Learn降维', subtitle: 'Sklearn Dimensionality', color: 'from-pink-500 to-fuchsia-500', topics: 'PCA、t-SNE' },
  { id: '32', title: 'Scikit-Learn分类', subtitle: 'Sklearn Classification', color: 'from-fuchsia-500 to-purple-500', topics: '分类器、评估' },
  { id: '33', title: 'Scikit-Learn聚类', subtitle: 'Sklearn Clustering', color: 'from-purple-500 to-violet-500', topics: 'K-Means、层次聚类' },
  { id: '34', title: '使用Spyder', subtitle: 'Spyder IDE', color: 'from-violet-500 to-indigo-500', topics: 'IDE开发环境' },
  { id: '35', title: 'Streamlit搭建Apps', subtitle: 'Streamlit Basics', color: 'from-indigo-500 to-blue-500', topics: 'Web应用开发' },
  { id: '36', title: 'Streamlit搭建机器学习Apps', subtitle: 'Streamlit ML Apps', color: 'from-blue-500 to-sky-500', topics: 'ML应用部署' },
];

export default function Book1IndexPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <BackToHome />
      {/* Hero Section */}
      <header className="py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full">
            <span className="text-white font-bold text-sm">鸢尾花书系列 · Book 1</span>
          </div>
          <h1 className="text-6xl font-bold text-white mb-4">
            🐍 编程不难
          </h1>
          <p className="text-2xl text-slate-300 mb-2">
            Python For Beginners · 从加减乘除到机器学习
          </p>
          <p className="text-slate-400 mb-6">
            34 章系统学习内容 · Python编程入门到机器学习实践
          </p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <Link href="/" className="text-cyan-400 hover:text-cyan-300">
              ← 返回首页
            </Link>
            <span className="text-slate-600">|</span>
            <Link href="/book2" className="text-cyan-400 hover:text-cyan-300">
              Book 2 可视之美 →
            </Link>
          </div>
        </div>
      </header>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">🐍</div>
            <div className="text-white font-semibold">Python基础</div>
            <div className="text-xs text-slate-400 mt-1">语法、数据类型、控制流</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-white font-semibold">数据可视化</div>
            <div className="text-xs text-slate-400 mt-1">Matplotlib、Seaborn、Plotly</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">🔢</div>
            <div className="text-white font-semibold">数据科学</div>
            <div className="text-xs text-slate-400 mt-1">NumPy、Pandas、SciPy</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">🤖</div>
            <div className="text-white font-semibold">机器学习</div>
            <div className="text-xs text-slate-400 mt-1">Scikit-Learn、Streamlit</div>
          </div>
        </div>
      </div>

      {/* Chapter Grid */}
      <main className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {chapters.map((ch) => (
            <Link
              key={ch.id}
              href={`/book1/ch${ch.id}`}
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
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">🏁</div>
              <div className="text-white font-semibold mb-2">Python入门（Ch02-09）</div>
              <div className="text-sm text-slate-400">
                环境搭建、基础语法、函数、面向对象
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📊</div>
              <div className="text-white font-semibold mb-2">可视化（Ch10-12）</div>
              <div className="text-sm text-slate-400">
                Matplotlib、Seaborn、Plotly
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🔢</div>
              <div className="text-white font-semibold mb-2">数据科学（Ch13-27）</div>
              <div className="text-sm text-slate-400">
                NumPy、Pandas、SymPy、SciPy
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🤖</div>
              <div className="text-white font-semibold mb-2">机器学习（Ch29-36）</div>
              <div className="text-sm text-slate-400">
                Scikit-Learn、应用部署
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>基于《编程不难：从加减乘除到机器学习》</p>
          <p className="mt-1 text-slate-600 italic">"Programming is the art of telling another human what one wants the computer to do." — Donald Knuth</p>
          <div className="mt-4">
            <Link href="https://github.com/Visualize-ML/Book1_Python-For-Beginners" 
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
