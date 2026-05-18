'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import ArithmeticProgressionVisualizer from './ArithmeticProgressionVisualizer';
import IrisDataExplorer from './IrisDataExplorer';
import MarkdownLivePreview from './MarkdownLivePreview';
import LaTeXFormulaGallery from './LaTeXFormulaGallery';

// 动态导入 Plotly 组件，禁用 SSR
const BivariateFunction3D = dynamic(() => import('./BivariateFunction3D'), {
  ssr: false,
  loading: () => <div className="text-center py-12">加载 3D 可视化...</div>
});

export default function Book1Ch03Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <Link 
                href="/book1" 
                className="text-slate-600 hover:text-cyan-600 text-sm mb-2 inline-block"
              >
                ← 返回目录
              </Link>
              <h1 className="text-3xl font-bold text-slate-900">Chapter 03</h1>
              <p className="text-cyan-600 mt-1">JupyterLab，用起来</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-600">Book 1 · 编程不难</div>
              <div className="text-xs text-slate-500 mt-1">Python For Beginners</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Introduction */}
        <section className="mb-16">
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed">
              JupyterLab是一个强大的交互式开发环境，它将代码、文本、公式和可视化完美融合在一起。
              本章将通过三个经典案例（等差数列、二元函数、鸢尾花数据）展示JupyterLab的核心功能，
              并介绍Markdown和LaTeX在科学写作中的应用。
            </p>
          </div>
        </section>

        {/* Part 1: JupyterLab Core Features */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-900">第一部分：JupyterLab核心功能</h2>
          </div>

          {/* Section 1: Arithmetic Progression */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">等差数列可视化</h3>
            <div className="mb-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 mb-4">
                等差数列是指一个数列中每一项与它前面的项之差都相等的数列。
                等差数列的通项公式为：<code className="px-2 py-1 bg-slate-100 rounded text-cyan-600 border border-slate-200">aₙ = a₁ + (n-1)d</code>，
                其中a₁是首项，d是公差，n是项数。
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-900 mb-2">💡 数学公式</div>
                <div className="text-slate-700 text-sm">
                  通项公式：aₙ = a₁ + (n-1)d
                  <br />
                  前n项和：Sₙ = n(a₁ + aₙ)/2 = na₁ + n(n-1)d/2
                </div>
              </div>
            </div>
            <ArithmeticProgressionVisualizer />
          </div>

          {/* Section 2: Bivariate Function */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">二元函数3D可视化</h3>
            <div className="mb-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 mb-4">
                二元函数f(x₁, x₂)将两个自变量映射到一个因变量。
                本例展示函数：<code className="px-2 py-1 bg-slate-100 rounded text-cyan-600 border border-slate-200">f(x₁, x₂) = x₁ · exp(-x₁² - x₂²)</code>
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="text-sm font-semibold text-slate-900 mb-2">🔍 技术要点</div>
                  <ul className="text-xs text-slate-700 space-y-1">
                    <li>• 使用np.meshgrid()生成网格点</li>
                    <li>• 支持3D曲面、线框、等高线</li>
                    <li>• 交互式旋转和缩放</li>
                  </ul>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="text-sm font-semibold text-slate-900 mb-2">📊 应用场景</div>
                  <ul className="text-xs text-slate-700 space-y-1">
                    <li>• 多元函数优化可视化</li>
                    <li>• 机器学习损失函数</li>
                    <li>• 物理场分布</li>
                  </ul>
                </div>
              </div>
            </div>
            <BivariateFunction3D />
          </div>

          {/* Section 3: Iris Dataset */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">鸢尾花数据集探索</h3>
            <div className="mb-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 mb-4">
                鸢尾花数据集（Iris Dataset）是机器学习中最经典的数据集之一，由英国统计学家Ronald Fisher于1936年提出。
                数据集包含3种鸢尾花（Setosa、Versicolour、Virginica），每种50个样本，共150个样本。
                每个样本有4个特征：花萼长度、花萼宽度、花瓣长度、花瓣宽度。
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-900 mb-2">🌸 数据结构</div>
                <div className="text-xs text-slate-700">
                  矩阵X (150×4) = [花萼长度, 花萼宽度, 花瓣长度, 花瓣宽度]
                  <br />
                  向量y (150×1) = [类别标签: Setosa=0, Versicolour=1, Virginica=2]
                </div>
              </div>
            </div>
            <IrisDataExplorer />
          </div>
        </section>

        {/* Part 2: Markdown Elements */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-green-400 to-teal-500 rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-900">第二部分：Markdown实时预览</h2>
          </div>

          <div className="mb-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <p className="text-slate-700 mb-4">
              Markdown是一种轻量级标记语言，使用简单的语法就能创建格式丰富的文档。
              在JupyterLab中，Markdown单元格可以包含标题、列表、表格、链接、图片等元素。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="text-2xl mb-2">📝</div>
                <div className="text-slate-900 font-semibold mb-1">文本格式</div>
                <div className="text-xs text-slate-600">
                  粗体、斜体、删除线、代码
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="text-2xl mb-2">📋</div>
                <div className="text-slate-900 font-semibold mb-1">结构元素</div>
                <div className="text-xs text-slate-600">
                  标题、列表、表格、引用
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="text-2xl mb-2">🔗</div>
                <div className="text-slate-900 font-semibold mb-1">链接媒体</div>
                <div className="text-xs text-slate-600">
                  超链接、图片、代码块
                </div>
              </div>
            </div>
          </div>

          <MarkdownLivePreview />
        </section>

        {/* Part 3: LaTeX Formulas */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-purple-400 to-pink-500 rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-900">第三部分：LaTeX公式画廊</h2>
          </div>

          <div className="mb-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <p className="text-slate-700 mb-4">
              LaTeX是科学论文写作的标准工具，特别适合排版复杂的数学公式。
              在JupyterLab中，可以使用<code className="px-2 py-1 bg-slate-100 rounded text-cyan-600 border border-slate-200">$公式$</code>
              插入行内公式，使用<code className="px-2 py-1 bg-slate-100 rounded text-cyan-600 border border-slate-200">$$公式$$</code>
              插入独立公式块。
            </p>
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
              <div className="text-sm font-semibold text-slate-900 mb-2">🎓 涵盖领域</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-slate-700">
                <div>• 代数与算术</div>
                <div>• 微积分</div>
                <div>• 线性代数</div>
                <div>• 概率统计</div>
                <div>• 三角函数</div>
                <div>• 指数对数</div>
                <div>• 级数极限</div>
                <div>• 矩阵运算</div>
              </div>
            </div>
          </div>

          <LaTeXFormulaGallery />
        </section>

        {/* Best Practices */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <span>💡</span>
              <span>JupyterLab最佳实践</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm font-semibold text-slate-900 mb-3">📝 文档组织</div>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>使用Markdown单元格添加说明文字，让笔记本自解释</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>代码单元格保持简洁，每个单元格完成一个明确任务</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>重要输出使用可视化展示，而非纯文本</span>
                  </li>
                </ul>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 mb-3">🔬 科学计算</div>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>导入常用库时使用标准别名（np, pd, plt）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>使用LaTeX公式清晰表达数学关系</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>结合静态图（Matplotlib）和交互图（Plotly）</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Recommended Resources */}
        <section className="mb-16">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">📚 推荐资源</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm font-semibold text-slate-900 mb-2">JupyterLab文档</div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• <a href="https://jupyter-notebook.readthedocs.io/" target="_blank" className="text-cyan-600 hover:underline">Jupyter Notebook官方文档</a></li>
                  <li>• <a href="https://www.datacamp.com/tutorial/markdown-in-jupyter-notebook" target="_blank" className="text-cyan-600 hover:underline">Markdown in Jupyter教程</a></li>
                </ul>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 mb-2">LaTeX与数学</div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• <a href="https://en.wikibooks.org/wiki/LaTeX/Mathematics" target="_blank" className="text-cyan-600 hover:underline">LaTeX数学公式Wikibook</a></li>
                  <li>• <a href="https://katex.org/docs/supported.html" target="_blank" className="text-cyan-600 hover:underline">KaTeX支持的函数列表</a></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link
            href="/book1/ch02"
            className="flex items-center gap-2 text-slate-600 hover:text-cyan-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章：安装使用Anaconda</span>
          </Link>
          <Link
            href="/book1/ch04"
            className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 transition-colors"
          >
            <span>下一章：Python语法，边学边用</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
