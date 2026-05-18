'use client';
import Link from 'next/link';
import BackToHome from '@/components/layout/BackToHome';

const chapters = [
  { id: '01', title: '数学 + 艺术', subtitle: 'Math & Art', color: 'from-blue-500 to-cyan-500', topics: '数据可视化的数学与艺术基础' },
  { id: '02', title: '说图', subtitle: 'Visual Storytelling', color: 'from-cyan-500 to-teal-500', topics: '图表设计原则与叙事方法' },
  { id: '03', title: '布局', subtitle: 'Layout Design', color: 'from-teal-500 to-green-500', topics: '图表布局、子图、网格系统' },
  { id: '04', title: '装饰', subtitle: 'Visual Decoration', color: 'from-green-500 to-emerald-500', topics: '标题、标签、图例、注释' },
  { id: '05', title: '色彩空间', subtitle: 'Color Space', color: 'from-emerald-500 to-lime-500', topics: 'RGB、HSV、Lab色彩空间' },
  { id: '06', title: '颜色映射', subtitle: 'Color Mapping', color: 'from-lime-500 to-yellow-500', topics: 'Colormap、渐变色、离散色' },
  { id: '07', title: '平面点图', subtitle: '2D Scatter Plots', color: 'from-yellow-500 to-amber-500', topics: '散点图、气泡图、分类点图' },
  { id: '08', title: '平面线图', subtitle: '2D Line Plots', color: 'from-amber-500 to-orange-500', topics: '折线图、曲线图、填充图' },
  { id: '09', title: '极坐标', subtitle: 'Polar Coordinates', color: 'from-orange-500 to-red-500', topics: '极坐标系、雷达图、玫瑰图' },
  { id: '10', title: '平面等高线', subtitle: '2D Contour', color: 'from-red-500 to-rose-500', topics: '等高线图、填充等高线' },
  { id: '11', title: '热图', subtitle: 'Heatmap', color: 'from-rose-500 to-pink-500', topics: '热力图、矩阵可视化' },
  { id: '12', title: '平面几何', subtitle: '2D Geometry', color: 'from-pink-500 to-fuchsia-500', topics: '多边形、圆、矩形、路径' },
  { id: '13', title: '三维点图', subtitle: '3D Scatter', color: 'from-fuchsia-500 to-purple-500', topics: '三维散点图、三维气泡图' },
  { id: '14', title: '三维线图', subtitle: '3D Line Plots', color: 'from-purple-500 to-violet-500', topics: '三维曲线、轨迹图' },
  { id: '15', title: '网格曲面', subtitle: '3D Surface', color: 'from-violet-500 to-indigo-500', topics: '三维曲面、网格图' },
  { id: '16', title: '三维等高线', subtitle: '3D Contour', color: 'from-indigo-500 to-blue-500', topics: '三维等高线、投影' },
  { id: '17', title: '箭头图', subtitle: 'Vector Fields', color: 'from-blue-500 to-sky-500', topics: '向量场、箭头图、流线图' },
  { id: '18', title: '立体几何', subtitle: '3D Geometry', color: 'from-sky-500 to-cyan-500', topics: '三维几何体、多面体' },
  { id: '19', title: '数列', subtitle: 'Sequences', color: 'from-cyan-500 to-teal-500', topics: '数列可视化、递推关系' },
  { id: '20', title: '函数', subtitle: 'Functions', color: 'from-teal-500 to-emerald-500', topics: '一元函数、二元函数可视化' },
  { id: '21', title: '二次型', subtitle: 'Quadratic Forms', color: 'from-emerald-500 to-green-500', topics: '二次型曲面、椭球体' },
  { id: '22', title: '隐函数', subtitle: 'Implicit Functions', color: 'from-green-500 to-lime-500', topics: '隐函数作图、等值面' },
  { id: '23', title: '参数方程', subtitle: 'Parametric Equations', color: 'from-lime-500 to-yellow-500', topics: '参数曲线、曲面' },
  { id: '24', title: '复数', subtitle: 'Complex Numbers', color: 'from-yellow-500 to-amber-500', topics: '复平面、复函数可视化' },
  { id: '25', title: '距离', subtitle: 'Distance Metrics', color: 'from-amber-500 to-orange-500', topics: '各种距离度量可视化' },
  { id: '26', title: '平面几何变换', subtitle: '2D Transformations', color: 'from-orange-500 to-red-500', topics: '平移、旋转、缩放、镜像' },
  { id: '27', title: '立体几何变换', subtitle: '3D Transformations', color: 'from-red-500 to-rose-500', topics: '三维变换、投影变换' },
  { id: '28', title: '奇异值分解', subtitle: 'SVD', color: 'from-rose-500 to-pink-500', topics: 'SVD几何意义可视化' },
  { id: '29', title: '瑞利商', subtitle: 'Rayleigh Quotient', color: 'from-pink-500 to-fuchsia-500', topics: '瑞利商、特征值问题' },
  { id: '30', title: '心形线', subtitle: 'Cardioid', color: 'from-fuchsia-500 to-purple-500', topics: '心形线、包络线' },
  { id: '31', title: '模式 + 随机', subtitle: 'Pattern & Random', color: 'from-purple-500 to-violet-500', topics: '随机过程、模式生成' },
  { id: '32', title: 'Dirichlet分布', subtitle: 'Dirichlet Distribution', color: 'from-violet-500 to-indigo-500', topics: 'Dirichlet分布可视化' },
  { id: '33', title: '贝塞尔曲线', subtitle: 'Bézier Curves', color: 'from-indigo-500 to-blue-500', topics: 'Bézier曲线、曲面' },
  { id: '34', title: '繁花曲线', subtitle: 'Spirograph', color: 'from-blue-500 to-sky-500', topics: '外摆线、内摆线' },
  { id: '35', title: '分形', subtitle: 'Fractals', color: 'from-sky-500 to-cyan-500', topics: '分形几何、迭代系统' },
  { id: '36', title: '网络图', subtitle: 'Network Graphs', color: 'from-cyan-500 to-teal-500', topics: '图论可视化、网络布局' },
];

export default function Book2IndexPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <BackToHome />
      {/* Hero Section */}
      <header className="py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full">
            <span className="text-white font-bold text-sm">鸢尾花书系列 · Book 2</span>
          </div>
          <h1 className="text-6xl font-bold text-white mb-4">
            🎨 可视之美
          </h1>
          <p className="text-2xl text-slate-300 mb-2">
            Beauty of Data Visualization · 从加减乘除到机器学习
          </p>
          <p className="text-slate-400 mb-6">
            36 章系统学习内容 · 数据可视化的艺术与技术
          </p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <Link href="/" className="text-cyan-400 hover:text-cyan-300">
              ← 返回首页
            </Link>
            <span className="text-slate-600">|</span>
            <Link href="/book3" className="text-cyan-400 hover:text-cyan-300">
              Book 3 数学要素 →
            </Link>
          </div>
        </div>
      </header>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">🎨</div>
            <div className="text-white font-semibold">设计原则</div>
            <div className="text-xs text-slate-400 mt-1">布局、装饰、色彩</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-white font-semibold">图表类型</div>
            <div className="text-xs text-slate-400 mt-1">点图、线图、面图</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">🔮</div>
            <div className="text-white font-semibold">三维可视化</div>
            <div className="text-xs text-slate-400 mt-1">曲面、等高线、几何</div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">✨</div>
            <div className="text-white font-semibold">高级主题</div>
            <div className="text-xs text-slate-400 mt-1">分形、曲线、网络</div>
          </div>
        </div>
      </div>

      {/* Chapter Grid */}
      <main className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {chapters.map((ch) => (
            <Link
              key={ch.id}
              href={`/book2/ch${ch.id}`}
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
              <div className="text-4xl mb-3">🎯</div>
              <div className="text-white font-semibold mb-2">基础阶段（Ch01-06）</div>
              <div className="text-sm text-slate-400">
                设计原则、布局装饰、色彩理论
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📈</div>
              <div className="text-white font-semibold mb-2">平面图表（Ch07-12）</div>
              <div className="text-sm text-slate-400">
                点图、线图、极坐标、热图
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🔮</div>
              <div className="text-white font-semibold mb-2">三维可视化（Ch13-18）</div>
              <div className="text-sm text-slate-400">
                三维图表、曲面、几何体
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">✨</div>
              <div className="text-white font-semibold mb-2">高级主题（Ch19-36）</div>
              <div className="text-sm text-slate-400">
                数学函数、变换、分形艺术
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>基于《可视之美：从加减乘除到机器学习》</p>
          <p className="mt-1 text-slate-600 italic">"The purpose of visualization is insight, not pictures." — Ben Shneiderman</p>
          <div className="mt-4">
            <Link href="https://github.com/Visualize-ML/Book2_Beauty-of-Data-Visualization" 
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
