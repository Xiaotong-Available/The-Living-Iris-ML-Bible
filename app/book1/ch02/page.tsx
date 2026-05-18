'use client';

import Link from 'next/link';
import LibraryVersionChecker from './LibraryVersionChecker';
import VersionCompatibilityMatrix from './VersionCompatibilityMatrix';
import PackageDependencyGraph from './PackageDependencyGraph';

export default function Book1Ch02Page() {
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
              <h1 className="text-3xl font-bold text-slate-900">Chapter 02</h1>
              <p className="text-cyan-600 mt-1">安装使用Anaconda</p>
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
              在Python数据科学生态系统中，Anaconda是最流行的发行版之一。它预装了NumPy、Pandas、Matplotlib、SciPy等核心库，
              极大地简化了环境配置。本章将介绍如何检查这些库的版本号，这是确保代码正常运行的重要步骤。
            </p>
          </div>
        </section>

        {/* Section 1: 检查常用Python库版本号 */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-900">检查常用Python库版本号</h2>
          </div>

          <div className="mb-8 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">为什么需要检查版本号？</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <div className="text-2xl mb-2">🔍</div>
                <div className="text-slate-900 font-semibold mb-1">兼容性验证</div>
                <div className="text-sm text-slate-600">
                  确保不同库之间版本兼容，避免运行时错误
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <div className="text-2xl mb-2">📦</div>
                <div className="text-slate-900 font-semibold mb-1">环境管理</div>
                <div className="text-sm text-slate-600">
                  记录和复现开发环境，便于团队协作
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <div className="text-2xl mb-2">🐛</div>
                <div className="text-slate-900 font-semibold mb-1">问题排查</div>
                <div className="text-sm text-slate-600">
                  定位版本相关的bug，便于寻求帮助
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component 1: Version Checker */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">交互式版本检查器</h3>
            <p className="text-slate-700 mb-6">
              通过<code className="px-2 py-1 bg-slate-100 rounded text-cyan-600 border border-slate-200">__version__</code>
              属性可以查看库的版本信息。下方组件模拟了版本检查的过程。
            </p>
            <LibraryVersionChecker />
          </div>

          {/* Code Examples */}
          <div className="mb-12 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">代码示例</h3>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-slate-600 mb-2">检查SciPy版本：</div>
                <pre className="bg-slate-50 border border-slate-200 rounded-lg p-4 overflow-x-auto">
                  <code className="text-sm text-slate-800">{`import scipy
print('scipy: %s' % scipy.__version__)
# 输出: scipy: 1.10.0`}</code>
                </pre>
              </div>
              <div>
                <div className="text-sm text-slate-600 mb-2">检查NumPy版本：</div>
                <pre className="bg-slate-50 border border-slate-200 rounded-lg p-4 overflow-x-auto">
                  <code className="text-sm text-slate-800">{`import numpy
print('numpy: %s' % numpy.__version__)
# 输出: numpy: 1.23.5`}</code>
                </pre>
              </div>
              <div>
                <div className="text-sm text-slate-600 mb-2">检查其他常用库：</div>
                <pre className="bg-slate-50 border border-slate-200 rounded-lg p-4 overflow-x-auto">
                  <code className="text-sm text-slate-800">{`import matplotlib
import pandas
import statsmodels
import sklearn

print('matplotlib:', matplotlib.__version__)  # 3.4.3
print('pandas:', pandas.__version__)          # 1.5.3
print('statsmodels:', statsmodels.__version__)# 0.13.5
print('sklearn:', sklearn.__version__)        # 1.2.1`}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* Interactive Component 2: Version Compatibility */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">版本兼容性矩阵</h3>
            <p className="text-slate-700 mb-6">
              不同库之间存在版本依赖关系。例如，Pandas依赖NumPy，Scikit-Learn也依赖NumPy和SciPy。
              了解这些依赖关系有助于避免版本冲突。
            </p>
            <VersionCompatibilityMatrix />
          </div>

          {/* Interactive Component 3: Dependency Graph */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">包依赖关系图</h3>
            <p className="text-slate-700 mb-6">
              数据科学库之间形成了一个依赖网络。理解这个网络结构有助于：
            </p>
            <ul className="list-disc list-inside text-slate-700 mb-6 space-y-2">
              <li>了解更新某个库时可能影响哪些其他库</li>
              <li>理解为什么有些库必须先安装</li>
              <li>诊断版本冲突的根源</li>
            </ul>
            <PackageDependencyGraph />
          </div>

          {/* Best Practices */}
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <span>💡</span>
              <span>最佳实践</span>
            </h3>
            <div className="space-y-3 text-slate-700">
              <div className="flex items-start gap-3">
                <span className="text-cyan-600 font-mono text-sm mt-1">1.</span>
                <div>
                  <strong className="text-slate-900">使用虚拟环境：</strong>
                  为不同项目创建独立的虚拟环境，避免版本冲突
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-cyan-600 font-mono text-sm mt-1">2.</span>
                <div>
                  <strong className="text-slate-900">记录依赖：</strong>
                  使用<code className="px-2 py-1 bg-slate-100 rounded text-cyan-600 border border-slate-200">requirements.txt</code>
                  或<code className="px-2 py-1 bg-slate-100 rounded text-cyan-600 border border-slate-200">environment.yml</code>
                  记录项目依赖
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-cyan-600 font-mono text-sm mt-1">3.</span>
                <div>
                  <strong className="text-slate-900">定期更新：</strong>
                  关注库的更新日志，及时更新以获取新特性和安全修复
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-cyan-600 font-mono text-sm mt-1">4.</span>
                <div>
                  <strong className="text-slate-900">版本固定：</strong>
                  生产环境应固定版本号，避免意外更新导致的问题
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link
            href="/book1"
            className="flex items-center gap-2 text-slate-600 hover:text-cyan-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>返回目录</span>
          </Link>
          <Link
            href="/book1/ch03"
            className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 transition-colors"
          >
            <span>下一章：JupyterLab，用起来</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
