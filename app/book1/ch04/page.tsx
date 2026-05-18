'use client';

import Link from 'next/link';
import CommentAnnotator from './CommentAnnotator';
import ConditionalFlowVisualizer from './ConditionalFlowVisualizer';
import ForLoopAnimator from './ForLoopAnimator';

export default function Book1Ch04Page() {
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
              <h1 className="text-3xl font-bold text-slate-900">Chapter 04</h1>
              <p className="text-cyan-600 mt-1">Python语法，边学边用</p>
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
              掌握Python的基本语法是编程入门的关键一步。本章将学习三个核心概念：
              代码注释（帮助理解代码）、条件语句（让程序做出判断）、for循环（批量处理数据）。
              通过交互式组件，你将直观地看到这些语法结构如何工作。
            </p>
          </div>
        </section>

        {/* Section 1: Comments */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-900">代码注释</h2>
          </div>

          <div className="mb-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <p className="text-slate-700 mb-4">
              代码注释是程序员与代码之间的"对话"。良好的注释能帮助他人（包括未来的自己）快速理解代码逻辑，
              是团队协作和代码维护的重要工具。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-900 mb-2">💬 单行注释</div>
                <div className="text-xs text-slate-700">
                  使用<code className="px-1 py-0.5 bg-slate-100 rounded text-cyan-600 border border-slate-200">#</code>
                  符号，适合简短说明
                </div>
                <pre className="mt-2 text-xs bg-white rounded p-2 border border-blue-200">
                  <code>x = 10  # 初始化变量x</code>
                </pre>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-900 mb-2">📝 多行注释</div>
                <div className="text-xs text-slate-700">
                  使用<code className="px-1 py-0.5 bg-slate-100 rounded text-cyan-600 border border-slate-200">"""</code>
                  三引号，适合函数文档
                </div>
                <pre className="mt-2 text-xs bg-white rounded p-2 border border-purple-200">
                  <code>"""函数功能说明"""</code>
                </pre>
              </div>
            </div>
          </div>

          <CommentAnnotator />
        </section>

        {/* Section 2: Conditional Statements */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-green-400 to-teal-500 rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-900">条件语句</h2>
          </div>

          <div className="mb-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <p className="text-slate-700 mb-4">
              条件语句让程序能够"思考"和"决策"。根据不同的条件，程序会执行不同的代码分支。
              这是构建智能程序的基础。
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="text-sm font-semibold text-slate-900 mb-2">🔀 语法结构</div>
              <pre className="text-xs text-slate-700 overflow-x-auto">
                <code>{`if 条件1:
    # 条件1为真时执行
elif 条件2:
    # 条件1为假，条件2为真时执行
else:
    # 所有条件都为假时执行`}</code>
              </pre>
            </div>
          </div>

          <ConditionalFlowVisualizer />

          <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="text-sm font-semibold text-slate-900 mb-2">💡 关键要点</div>
            <ul className="text-xs text-slate-700 space-y-1">
              <li>• <strong>比较运算符：</strong>使用 &gt;, &lt;, ==, !=, &gt;=, &lt;= 进行比较</li>
              <li>• <strong>缩进规则：</strong>Python用缩进（4个空格）定义代码块</li>
              <li>• <strong>逻辑运算：</strong>可用 and, or, not 组合多个条件</li>
              <li>• <strong>elif可选：</strong>可以有0个、1个或多个elif</li>
              <li>• <strong>else可选：</strong>else不是必需的</li>
            </ul>
          </div>
        </section>

        {/* Section 3: For Loop */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-purple-400 to-pink-500 rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-900">for循环</h2>
          </div>

          <div className="mb-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <p className="text-slate-700 mb-4">
              for循环是处理重复任务的利器。它能遍历序列（字符串、列表、数组等）中的每个元素，
              对每个元素执行相同的操作，大大提高编程效率。
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-900 mb-2">🔁 基本语法</div>
                <pre className="text-xs text-slate-700">
                  <code>{`for item in sequence:
    # 处理item`}</code>
                </pre>
              </div>
              <div className="bg-violet-50 border border-violet-200 rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-900 mb-2">📋 常见序列</div>
                <div className="text-xs text-slate-700 space-y-1">
                  <div>• 字符串: 'abc'</div>
                  <div>• 列表: [1, 2, 3]</div>
                  <div>• 范围: range(5)</div>
                </div>
              </div>
              <div className="bg-fuchsia-50 border border-fuchsia-200 rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-900 mb-2">⚡ 应用场景</div>
                <div className="text-xs text-slate-700 space-y-1">
                  <div>• 批量处理数据</div>
                  <div>• 统计计算</div>
                  <div>• 字符串操作</div>
                </div>
              </div>
            </div>
          </div>

          <ForLoopAnimator />

          <div className="mt-6 bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="text-sm font-semibold text-slate-900 mb-2">🎯 循环技巧</div>
            <div className="grid md:grid-cols-2 gap-4 text-xs text-slate-700">
              <div>
                <strong>enumerate()：</strong>同时获取索引和值
                <pre className="mt-1 bg-white rounded p-2 border border-purple-200">
                  <code>{`for i, val in enumerate(lst):
    print(f"索引{i}: {val}")`}</code>
                </pre>
              </div>
              <div>
                <strong>range()：</strong>生成数字序列
                <pre className="mt-1 bg-white rounded p-2 border border-purple-200">
                  <code>{`for i in range(5):  # 0到4
    print(i)`}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Best Practices */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <span>💡</span>
              <span>编程最佳实践</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm font-semibold text-slate-900 mb-3">📝 代码可读性</div>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>使用有意义的变量名，如<code className="px-1 bg-slate-100 rounded">student_score</code>而非<code className="px-1 bg-slate-100 rounded">x</code></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>适当添加注释，解释复杂逻辑的"为什么"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>保持代码缩进一致，通常使用4个空格</span>
                  </li>
                </ul>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 mb-3">🐛 调试技巧</div>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>在循环中添加print()语句，观察变量值变化</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>测试边界情况，如空列表、负数、零等</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600 mt-1">•</span>
                    <span>逐步运行代码，先测试小部分再组合</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link
            href="/book1/ch03"
            className="flex items-center gap-2 text-slate-600 hover:text-cyan-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章：JupyterLab，用起来</span>
          </Link>
          <Link
            href="/book1/ch05"
            className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 transition-colors"
          >
            <span>下一章：继续学习Python</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
