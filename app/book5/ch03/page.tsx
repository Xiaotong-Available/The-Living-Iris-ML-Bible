'use client';
import Link from 'next/link';
import ClassicalProbPlay from '@/components/books/book5/viz/ClassicalProbPlay';
import PascalTrianglePlay from '@/components/books/book5/viz/PascalTrianglePlay';
import SetOperationsPlay from '@/components/books/book5/viz/SetOperationsPlay';
import ConditionalProbPlay from '@/components/books/book5/viz/ConditionalProbPlay';
import BayesTheoremPlay from '@/components/books/book5/viz/BayesTheoremPlay';
import TotalProbabilityPlay from '@/components/books/book5/viz/TotalProbabilityPlay';
import IndependencePlay from '@/components/books/book5/viz/IndependencePlay';

export default function Chapter03() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">🎲</span>
            <div>
              <div className="text-purple-200 text-sm">Book5 · 统计至简</div>
              <h1 className="text-4xl font-bold">第3章 古典概率模型</h1>
            </div>
          </div>
          <p className="text-purple-100 text-lg italic">
            &ldquo;归根结底，概率就是量化的生活常识&rdquo;
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Quote */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-6 mb-12 border-l-4 border-purple-400">
          <p className="text-purple-800 italic mb-3">
            &ldquo;真是耐人寻味，一门以赌博为起点的学科本应该是人类知识体系中最重要研究对象。&rdquo;
          </p>
          <p className="text-purple-600 text-sm">
            —— 皮埃尔-西蒙-拉普拉斯 (Pierre-Simon Laplace) | 法国著名天文学家和数学家 | 1749~1827
          </p>
        </div>

        {/* Section 3.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              3.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">无处不在的概率</h2>
              <p className="text-slate-500">从孟德尔豌豆到道尔顿色盲</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              自然界的<strong className="text-slate-800">随机</strong>无处不在——没有两朵完全一样的鸢尾，
              没有两片完全一样的雪花，也没有两个完全一样的人生轨迹。
              而<strong className="text-slate-800">概率</strong>则试图量化随机事件发生的可能性。
            </p>
          </div>

          {/* 孟德尔豌豆实验 */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-8 border border-green-200">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🌱</span>
              孟德尔的豌豆实验
            </h3>
            
            <p className="text-green-900/80 mb-4">
              孟德尔 (Gregor Mendel, 1822~1884) 在修道院蔬菜园里进行了大量豌豆杂交实验。
            </p>

            <div className="bg-white/60 rounded-lg p-4 mb-4">
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-medium text-green-700 mb-2">第一代杂交 (F1)</div>
                  <p className="text-slate-600">
                    纯种圆粒 (RR) × 纯种皱粒 (rr) → 全部圆粒 (Rr)
                  </p>
                </div>
                <div>
                  <div className="font-medium text-green-700 mb-2">第二代自交 (F2)</div>
                  <p className="text-slate-600">
                    Rr × Rr → <strong>3:1</strong> 比例 (3圆粒 : 1皱粒)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center mb-4">
              <div className="grid grid-cols-2 gap-2 text-center text-sm">
                <div className="bg-green-100 rounded-lg p-3 border border-green-300">
                  <div className="text-2xl mb-1">🟢</div>
                  <div className="font-bold text-green-700">RR</div>
                  <div className="text-green-600 text-xs">25%</div>
                </div>
                <div className="bg-green-100 rounded-lg p-3 border border-green-300">
                  <div className="text-2xl mb-1">🟢</div>
                  <div className="font-bold text-green-700">Rr</div>
                  <div className="text-green-600 text-xs">50%</div>
                </div>
                <div className="bg-green-100 rounded-lg p-3 border border-green-300">
                  <div className="text-2xl mb-1">🟢</div>
                  <div className="font-bold text-green-700">Rr</div>
                  <div className="text-green-600 text-xs">(杂合)</div>
                </div>
                <div className="bg-amber-100 rounded-lg p-3 border border-amber-300">
                  <div className="text-2xl mb-1">🟤</div>
                  <div className="font-bold text-amber-700">rr</div>
                  <div className="text-amber-600 text-xs">25%</div>
                </div>
              </div>
            </div>

            <p className="text-green-700 text-sm">
              💡 这个精确的 <strong>3:1</strong> 比例揭示了基因遗传的离散性——这正是古典概率模型的应用！
            </p>
          </div>

          {/* 道尔顿色盲 */}
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 mb-8 border border-rose-200">
            <h3 className="text-lg font-bold text-rose-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">👁️</span>
              道尔顿发现红绿色盲
            </h3>
            
            <p className="text-rose-900/80 mb-4">
              道尔顿 (John Dalton, 1766~1844) 给母亲买了一双他认为是"棕灰色"的袜子，
              母亲却说是"樱桃红"。这让他发现了红绿色盲的遗传规律。
            </p>

            <div className="space-y-4">
              <div className="bg-white/60 rounded-lg p-4">
                <div className="font-medium text-rose-700 mb-2">情况 A：色盲女性 × 正常男性</div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl mb-1">👦</div>
                    <div className="text-slate-600">儿子：<span className="text-rose-600 font-bold">100% 色盲</span></div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">👧</div>
                    <div className="text-slate-600">女儿：<span className="text-emerald-600 font-bold">100% 携带者</span></div>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 rounded-lg p-4">
                <div className="font-medium text-rose-700 mb-2">情况 B：携带者女性 × 正常男性</div>
                <div className="grid grid-cols-4 gap-2 text-xs text-center">
                  <div className="bg-emerald-100 rounded p-2">
                    <div>正常儿子</div>
                    <div className="font-bold">25%</div>
                  </div>
                  <div className="bg-rose-100 rounded p-2">
                    <div>色盲儿子</div>
                    <div className="font-bold">25%</div>
                  </div>
                  <div className="bg-emerald-100 rounded p-2">
                    <div>正常女儿</div>
                    <div className="font-bold">25%</div>
                  </div>
                  <div className="bg-amber-100 rounded p-2">
                    <div>携带者女儿</div>
                    <div className="font-bold">25%</div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-rose-700 text-sm mt-4">
              💡 这就是<strong>条件概率</strong>的应用——给定性别条件，发病概率不同！
            </p>
          </div>

          {/* 关键概念 */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="bg-white rounded-xl p-5 border border-purple-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center font-bold">P</span>
                <h4 className="font-bold text-slate-700">概率 (Probability)</h4>
              </div>
              <p className="text-slate-600 text-sm">
                量化随机事件发生的可能性，取值范围 [0, 1]。
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-indigo-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold">|</span>
                <h4 className="font-bold text-slate-700">条件概率</h4>
              </div>
              <p className="text-slate-600 text-sm">
                在已知某些信息条件下，对事件发生概率的更精确估计。
              </p>
            </div>
          </div>

          {/* 微观 vs 宏观 */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🔬</span>
              从微观到宏观的视角转换
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-400 font-bold mb-2">微观/少量/短期</div>
                <ul className="text-slate-300 text-sm space-y-1">
                  <li>• 不确定</li>
                  <li>• 不可预测</li>
                  <li>• 随机</li>
                </ul>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-emerald-400 font-bold mb-2">宏观/大量/长期</div>
                <ul className="text-slate-300 text-sm space-y-1">
                  <li>• 确定性</li>
                  <li>• 可识别模式</li>
                  <li>• 统计规律</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-purple-800 mb-2">概率的实际应用</h4>
                <ul className="text-purple-900/80 text-sm space-y-1">
                  <li>• <strong>医学诊断</strong>：根据症状计算患病概率</li>
                  <li>• <strong>遗传咨询</strong>：预测后代遗传病风险</li>
                  <li>• <strong>天气预报</strong>：降雨概率预测</li>
                  <li>• <strong>金融决策</strong>：投资风险评估</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 3.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              3.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">古典概率</h2>
              <p className="text-slate-500">离散均匀概率律</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">古典概型</strong>（等概率模型）是最经典的概率模型：
              基本事件数量有限，且每个基本事件发生的可能性相等。
            </p>
          </div>

          {/* 样本空间 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">Ω</span>
              样本空间 (Sample Space)
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-purple-400 font-bold mb-2">定义</div>
                <div className="text-slate-300 text-sm">
                  给定随机试验，所有可能结果构成的集合为<strong>样本空间 Ω</strong>
                </div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-purple-400 font-bold mb-2">概率公理</div>
                <div className="text-slate-300 text-sm font-mono">
                  Pr(Ω) = 1，Pr(∅) = 0
                </div>
              </div>
            </div>

            <div className="bg-slate-700/50 rounded-xl p-4">
              <div className="text-center">
                <div className="text-xl font-mono mb-2">
                  0 ≤ Pr(A) ≤ 1
                </div>
                <div className="text-slate-400 text-sm">
                  任何事件 A 的概率在 0 到 1 之间
                </div>
              </div>
            </div>
          </div>

          {/* 等可能事件公式 */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-10 border border-indigo-200">
            <h3 className="text-lg font-bold text-indigo-800 mb-3 flex items-center gap-2">
              <span className="w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center">P</span>
              等可能事件概率公式
            </h3>
            <p className="text-indigo-900/80 mb-4">
              设样本空间 Ω 由 n 个<strong>等可能事件</strong>构成：
            </p>
            <div className="bg-white/60 rounded-lg p-4 font-mono text-center text-xl text-indigo-800 mb-4">
              Pr(A) = |A| / |Ω| = nₐ / n
            </div>
            <p className="text-indigo-700 text-sm">
              其中 nₐ 为事件 A 包含的结果数量，n 为样本空间总结果数
            </p>
          </div>

          {/* 经典例子 */}
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🪙</span>
                <h4 className="font-bold text-slate-700">抛一枚硬币</h4>
              </div>
              <div className="text-sm text-slate-600 mb-2">
                Ω = {'{0, 1}'}，|Ω| = 2
              </div>
              <div className="bg-slate-50 rounded-lg p-3 font-mono text-center">
                Pr(正面) = Pr(反面) = <span className="text-purple-600 font-bold">1/2</span>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🎲</span>
                <h4 className="font-bold text-slate-700">掷一枚骰子</h4>
              </div>
              <div className="text-sm text-slate-600 mb-2">
                Ω = {'{1,2,3,4,5,6}'}，|Ω| = 6
              </div>
              <div className="bg-slate-50 rounded-lg p-3 font-mono text-center">
                Pr(1) = Pr(2) = ... = Pr(6) = <span className="text-purple-600 font-bold">1/6</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🪙🪙</span>
                <h4 className="font-bold text-slate-700">抛两枚硬币</h4>
              </div>
              <div className="text-sm text-slate-600 mb-2">
                Ω = {'{(0,0),(0,1),(1,0),(1,1)}'}，|Ω| = 4
              </div>
              <div className="bg-slate-50 rounded-lg p-3 font-mono text-center">
                每种结果概率 = <span className="text-purple-600 font-bold">1/4</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🎲🎲</span>
                <h4 className="font-bold text-slate-700">掷两枚骰子</h4>
              </div>
              <div className="text-sm text-slate-600 mb-2">
                Ω = 6×6 = 36 种结果
              </div>
              <div className="bg-slate-50 rounded-lg p-3 font-mono text-center">
                每种结果概率 = <span className="text-purple-600 font-bold">1/36</span>
              </div>
            </div>
          </div>

          {/* 鸢尾花例子 */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-10 border border-green-200">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🌸</span>
              以鸢尾花数据为例
            </h3>
            
            <p className="text-green-900/80 mb-4">
              从 150 个鸢尾花样本中随机取一个，样本分为三类（各 50 个）：
            </p>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-white/60 rounded-lg p-3 text-center">
                <div className="text-green-700 font-bold">C₁ Setosa</div>
                <div className="text-2xl font-mono text-green-600">50/150</div>
                <div className="text-green-500 text-sm">= 1/3</div>
              </div>
              <div className="bg-white/60 rounded-lg p-3 text-center">
                <div className="text-green-700 font-bold">C₂ Versicolor</div>
                <div className="text-2xl font-mono text-green-600">50/150</div>
                <div className="text-green-500 text-sm">= 1/3</div>
              </div>
              <div className="bg-white/60 rounded-lg p-3 text-center">
                <div className="text-green-700 font-bold">C₃ Virginica</div>
                <div className="text-2xl font-mono text-green-600">50/150</div>
                <div className="text-green-500 text-sm">= 1/3</div>
              </div>
            </div>

            <p className="text-green-700 text-sm">
              Pr(C₁) = Pr(C₂) = Pr(C₃) = 1/3，三类等概率
            </p>
          </div>

          {/* Interactive Component */}
          <ClassicalProbPlay />

          {/* 理论概率 vs 试验概率 */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-purple-50 rounded-xl p-5 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
                <span>📐</span> 理论概率
              </h4>
              <ul className="text-purple-900/80 text-sm space-y-1">
                <li>• 基于数学推导</li>
                <li>• 假设所有结果等可能</li>
                <li>• 使用公式 P(A) = |A|/|Ω|</li>
                <li>• 精确值</li>
              </ul>
            </div>
            
            <div className="bg-indigo-50 rounded-xl p-5 border border-indigo-200">
              <h4 className="font-bold text-indigo-800 mb-3 flex items-center gap-2">
                <span>🧪</span> 试验概率
              </h4>
              <ul className="text-indigo-900/80 text-sm space-y-1">
                <li>• 基于重复试验</li>
                <li>• 统计频率作为估计</li>
                <li>• 验证理论预测</li>
                <li>• 随试验次数趋近真值</li>
              </ul>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-indigo-800 mb-2">大数定律预告</h4>
                <p className="text-indigo-900/80 text-sm">
                  随着试验次数 n → ∞，试验频率会收敛到理论概率。
                  这就是<strong>大数定律</strong>的核心思想，将在后续章节详细介绍。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 3.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              3.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">杨辉三角与概率</h2>
              <p className="text-slate-500">二项式展开、组合数</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">杨辉三角</strong>（帕斯卡三角）与古典概率模型有着深刻联系。
              二项式系数正是抛硬币各种结果的组合数。
            </p>
          </div>

          {/* 杨辉三角 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🔺</span>
              杨辉三角 (Pascal&apos;s Triangle)
            </h3>
            
            <div className="flex flex-col items-center gap-1 mb-4 font-mono text-sm">
              <div className="flex gap-2"><span className="w-8 text-center bg-amber-500/30 rounded">1</span></div>
              <div className="flex gap-2"><span className="w-8 text-center bg-amber-500/30 rounded">1</span><span className="w-8 text-center bg-amber-500/30 rounded">1</span></div>
              <div className="flex gap-2"><span className="w-8 text-center bg-amber-500/30 rounded">1</span><span className="w-8 text-center bg-amber-500/30 rounded">2</span><span className="w-8 text-center bg-amber-500/30 rounded">1</span></div>
              <div className="flex gap-2"><span className="w-8 text-center bg-amber-500/30 rounded">1</span><span className="w-8 text-center bg-amber-500/30 rounded">3</span><span className="w-8 text-center bg-amber-500/30 rounded">3</span><span className="w-8 text-center bg-amber-500/30 rounded">1</span></div>
              <div className="flex gap-2"><span className="w-8 text-center bg-amber-500/30 rounded">1</span><span className="w-8 text-center bg-amber-500/30 rounded">4</span><span className="w-8 text-center bg-amber-500/30 rounded">6</span><span className="w-8 text-center bg-amber-500/30 rounded">4</span><span className="w-8 text-center bg-amber-500/30 rounded">1</span></div>
              <div className="flex gap-2"><span className="w-8 text-center bg-amber-500/30 rounded">1</span><span className="w-8 text-center bg-amber-500/30 rounded">5</span><span className="w-8 text-center bg-amber-500/20 rounded">10</span><span className="w-8 text-center bg-amber-500/20 rounded">10</span><span className="w-8 text-center bg-amber-500/30 rounded">5</span><span className="w-8 text-center bg-amber-500/30 rounded">1</span></div>
            </div>

            <div className="bg-slate-700/50 rounded-xl p-4 text-center">
              <div className="text-lg font-mono mb-2">
                (a + b)ⁿ = Σ C(n,k) · aᵏ · bⁿ⁻ᵏ
              </div>
              <div className="text-slate-400 text-sm">
                第 n 行的数字就是二项式系数 C(n,0), C(n,1), ..., C(n,n)
              </div>
            </div>
          </div>

          {/* 抛硬币与杨辉三角 */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 mb-10 border border-amber-200">
            <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🪙</span>
              抛硬币与杨辉三角
            </h3>
            
            <p className="text-amber-900/80 mb-4">
              抛 n 枚硬币，正好出现 k 次正面的概率：
            </p>

            <div className="bg-white/60 rounded-lg p-4 font-mono text-center text-xl text-amber-800 mb-4">
              Pr(正面=k) = C(n,k) / 2ⁿ
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/50 rounded-lg p-4">
                <div className="font-medium text-amber-700 mb-2">例：抛 10 枚硬币</div>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>Pr(正好6次正面) = C(10,6)/2¹⁰</div>
                  <div className="font-mono">= 210/1024 ≈ <span className="text-amber-600 font-bold">0.205</span></div>
                </div>
              </div>
              <div className="bg-white/50 rounded-lg p-4">
                <div className="font-medium text-amber-700 mb-2">至少6次正面</div>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>Pr(≥6正面) = Σₖ₌₆¹⁰ C(10,k)/2¹⁰</div>
                  <div className="font-mono">= 386/1024 ≈ <span className="text-amber-600 font-bold">0.377</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* 二叉树视角 */}
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🌳</span>
                <h4 className="font-bold text-slate-700">二叉树视角</h4>
              </div>
              <p className="text-slate-600 text-sm mb-2">
                杨辉三角逆时针旋转90°可视为二叉树。每个节点向上/向下走对应正面/反面。
              </p>
              <div className="text-xs text-slate-500">
                终点节点的路径数 = 该结果的组合数
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📊</span>
                <h4 className="font-bold text-slate-700">二项分布预告</h4>
              </div>
              <p className="text-slate-600 text-sm mb-2">
                当正面概率 p ≠ 0.5 时，概率公式变为：
              </p>
              <div className="bg-slate-50 rounded-lg p-2 font-mono text-xs text-center">
                Pr(k) = C(n,k) · pᵏ · (1-p)ⁿ⁻ᵏ
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <PascalTrianglePlay />

          {/* 组合数性质 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📐</span>
              组合数 C(n,k) 的性质
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="font-mono text-slate-700 mb-1">C(n,k) = C(n, n-k)</div>
                <div className="text-slate-500 text-xs">对称性</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="font-mono text-slate-700 mb-1">C(n,0) = C(n,n) = 1</div>
                <div className="text-slate-500 text-xs">边界值</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="font-mono text-slate-700 mb-1">Σ C(n,k) = 2ⁿ</div>
                <div className="text-slate-500 text-xs">每行之和</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="font-mono text-slate-700 mb-1">C(n,k) = C(n-1,k-1) + C(n-1,k)</div>
                <div className="text-slate-500 text-xs">递推关系</div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-amber-800 mb-2">从杨辉三角到二项分布</h4>
                <p className="text-amber-900/80 text-sm">
                  杨辉三角是理解<strong>二项分布</strong>的关键。当试验次数 n 很大时，
                  二项分布会逼近<strong>正态分布</strong>——这就是中心极限定理的一个体现！
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 3.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-rose-100 text-rose-700 rounded-xl font-bold text-lg">
              3.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">事件之间的关系</h2>
              <p className="text-slate-500">集合运算与概率</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              事件可以看作样本空间的<strong className="text-slate-800">子集</strong>，
              因此事件之间的关系可以用<strong className="text-slate-800">集合运算</strong>来描述。
            </p>
          </div>

          {/* 集合运算表 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">⚙️</span>
              事件运算一览
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl font-mono text-indigo-400">∩</span>
                  <span className="text-indigo-300 font-bold">积事件 (Intersection)</span>
                </div>
                <div className="text-slate-300 text-sm">A ∩ B：A 和 B 同时发生</div>
                <div className="text-slate-400 text-xs mt-1">也称联合概率 Pr(A,B)</div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl font-mono text-amber-400">∪</span>
                  <span className="text-amber-300 font-bold">和事件 (Union)</span>
                </div>
                <div className="text-slate-300 text-sm">A ∪ B：A 或 B 至少一个发生</div>
                <div className="text-slate-400 text-xs mt-1">Pr(A∪B) = Pr(A) + Pr(B) − Pr(A∩B)</div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl font-mono text-emerald-400">−</span>
                  <span className="text-emerald-300 font-bold">差事件 (Difference)</span>
                </div>
                <div className="text-slate-300 text-sm">A − B：A 发生但 B 不发生</div>
                <div className="text-slate-400 text-xs mt-1">Pr(A−B) = Pr(A) − Pr(A∩B)</div>
              </div>
              
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl font-mono text-rose-400">Ā</span>
                  <span className="text-rose-300 font-bold">对立事件 (Complement)</span>
                </div>
                <div className="text-slate-300 text-sm">Ā = Ω − A：A 不发生</div>
                <div className="text-slate-400 text-xs mt-1">Pr(Ā) = 1 − Pr(A)</div>
              </div>
            </div>
          </div>

          {/* 互斥事件 */}
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 mb-10 border border-rose-200">
            <h3 className="text-lg font-bold text-rose-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">⊘</span>
              互斥事件 (Mutually Exclusive)
            </h3>
            
            <p className="text-rose-900/80 mb-4">
              如果 A ∩ B = ∅，则称 A 和 B <strong>互斥</strong>（不相容），即两个事件不能同时发生。
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/60 rounded-lg p-4">
                <div className="font-medium text-rose-700 mb-2">互斥时的特殊公式</div>
                <div className="bg-white rounded p-2 font-mono text-sm text-center">
                  Pr(A ∪ B) = Pr(A) + Pr(B)
                </div>
              </div>
              <div className="bg-white/60 rounded-lg p-4">
                <div className="font-medium text-rose-700 mb-2">对立事件是特殊的互斥</div>
                <div className="text-rose-600 text-sm">
                  A ∩ Ā = ∅ 且 A ∪ Ā = Ω
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <SetOperationsPlay />

          {/* 常用公式 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📐</span>
              概率运算公式汇总
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-slate-50 rounded-lg p-3 flex justify-between items-center">
                <span className="text-slate-600">样本空间概率</span>
                <span className="font-mono text-slate-800">Pr(Ω) = 1</span>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 flex justify-between items-center">
                <span className="text-slate-600">空集概率</span>
                <span className="font-mono text-slate-800">Pr(∅) = 0</span>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 flex justify-between items-center">
                <span className="text-slate-600">对立事件</span>
                <span className="font-mono text-slate-800">Pr(Ā) = 1 − Pr(A)</span>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 flex justify-between items-center">
                <span className="text-slate-600">加法公式</span>
                <span className="font-mono text-slate-800">Pr(A∪B) = Pr(A) + Pr(B) − Pr(A∩B)</span>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 flex justify-between items-center">
                <span className="text-slate-600">互斥加法</span>
                <span className="font-mono text-slate-800">Pr(A∪B) = Pr(A) + Pr(B) (若A∩B=∅)</span>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-rose-50 to-pink-50 border-l-4 border-rose-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-rose-800 mb-2">集合运算与逻辑运算</h4>
                <ul className="text-rose-900/80 text-sm space-y-1">
                  <li>• <strong>∩ (交)</strong> 对应逻辑 <strong>与 (AND)</strong></li>
                  <li>• <strong>∪ (并)</strong> 对应逻辑 <strong>或 (OR)</strong></li>
                  <li>• <strong>Ā (补)</strong> 对应逻辑 <strong>非 (NOT)</strong></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 3.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              3.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">条件概率</h2>
              <p className="text-slate-500">给定部分信息做推断</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">条件概率</strong>是在给定部分信息基础上对试验结果的推断。
              它是机器学习和数据科学中<strong className="text-slate-800">至关重要</strong>的概念！
            </p>
          </div>

          {/* 条件概率公式 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              条件概率公式
            </h3>
            
            <div className="bg-slate-700/50 rounded-xl p-5 mb-4">
              <div className="text-center">
                <div className="text-2xl font-mono mb-2">
                  Pr(A | B) = Pr(A ∩ B) / Pr(B)
                </div>
                <div className="text-slate-400 text-sm">
                  在 B 发生的条件下，A 发生的概率
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-700/50 rounded-lg p-3">
                <div className="text-cyan-400 font-medium">Pr(A ∩ B)</div>
                <div className="text-slate-300 text-xs">A 和 B 的联合概率</div>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-3">
                <div className="text-cyan-400 font-medium">Pr(B)</div>
                <div className="text-slate-300 text-xs">B 的边缘概率 (Pr(B) &gt; 0)</div>
              </div>
            </div>
          </div>

          {/* 关键理解 */}
          <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl p-6 mb-10 border border-cyan-200">
            <h3 className="text-lg font-bold text-cyan-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💡</span>
              关键理解：B 是新的样本空间
            </h3>
            
            <p className="text-cyan-900/80 mb-4">
              Pr(A|B) 可以理解为：<strong>B 成为了"新的样本空间" Ω_B</strong>！
              我们在 Ω_B 中计算 A∩B 的比例。
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/60 rounded-lg p-4">
                <div className="font-medium text-cyan-700 mb-2">原始视角</div>
                <div className="text-sm text-slate-600">
                  在整个 Ω 中，Pr(A∩B) 和 Pr(B) 都是相对于 Ω 计算
                </div>
              </div>
              <div className="bg-white/60 rounded-lg p-4">
                <div className="font-medium text-cyan-700 mb-2">条件视角</div>
                <div className="text-sm text-slate-600">
                  缩小到 B，在 B 中看 A∩B 占多少比例
                </div>
              </div>
            </div>
          </div>

          {/* 反向条件概率 */}
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="font-mono text-lg text-center mb-3 text-cyan-600">
                Pr(A | B) = Pr(A∩B) / Pr(B)
              </div>
              <p className="text-slate-600 text-sm text-center">
                给定 B 发生，A 的概率
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="font-mono text-lg text-center mb-3 text-teal-600">
                Pr(B | A) = Pr(A∩B) / Pr(A)
              </div>
              <p className="text-slate-600 text-sm text-center">
                给定 A 发生，B 的概率
              </p>
            </div>
          </div>

          {/* Interactive Component */}
          <ConditionalProbPlay />

          {/* 联合概率分解 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔗</span>
              联合概率的分解（乘法公式）
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-cyan-50 rounded-lg p-3 flex justify-between items-center">
                <span className="text-slate-600">从 A|B 分解</span>
                <span className="font-mono text-cyan-800">Pr(A∩B) = Pr(A|B) × Pr(B)</span>
              </div>
              <div className="bg-teal-50 rounded-lg p-3 flex justify-between items-center">
                <span className="text-slate-600">从 B|A 分解</span>
                <span className="font-mono text-teal-800">Pr(A∩B) = Pr(B|A) × Pr(A)</span>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="text-slate-700 font-medium mb-1">推广到 n 个事件</div>
                <div className="font-mono text-xs text-slate-600">
                  Pr(A₁∩A₂∩...∩Aₙ) = Pr(A₁) × Pr(A₂|A₁) × Pr(A₃|A₁A₂) × ... × Pr(Aₙ|A₁...Aₙ₋₁)
                </div>
              </div>
            </div>
          </div>

          {/* 实际应用 */}
          <div className="mt-10 bg-gradient-to-r from-cyan-50 to-teal-50 border-l-4 border-cyan-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-cyan-800 mb-2">条件概率的应用</h4>
                <ul className="text-cyan-900/80 text-sm space-y-1">
                  <li>• <strong>医学诊断</strong>：给定症状，患某病的概率</li>
                  <li>• <strong>垃圾邮件检测</strong>：给定某些词，是垃圾邮件的概率</li>
                  <li>• <strong>鸢尾花分类</strong>：给定花瓣尺寸，是某类的概率</li>
                  <li>• <strong>贝叶斯推断</strong>：基于条件概率的核心框架</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 3.6 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-violet-100 text-violet-700 rounded-xl font-bold text-lg">
              3.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">贝叶斯定理</h2>
              <p className="text-slate-500">条件概率、边缘概率、联合概率的关系</p>
            </div>
          </div>

          {/* 贝叶斯人物介绍 */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-24 h-24 bg-slate-700 rounded-full flex items-center justify-center text-4xl">
                👨‍🔬
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-1">托马斯·贝叶斯 (Thomas Bayes)</h3>
                <p className="text-slate-400 text-sm mb-2">英国数学家 | 1702 ~ 1761</p>
                <p className="text-slate-300 text-sm mb-3">
                  贝叶斯统计的开山鼻祖，以贝叶斯定理闻名于世。
                </p>
                <div className="flex flex-wrap gap-2">
                  {['贝叶斯定理', '贝叶斯派', '贝叶斯推断', '朴素贝叶斯', '贝叶斯回归'].map(tag => (
                    <span key={tag} className="px-2 py-1 bg-violet-500/30 rounded text-xs text-violet-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">贝叶斯定理</strong>撑起机器学习、深度学习算法的<strong className="text-violet-600">半边天</strong>！
              它的基本思想是根据<strong>先验概率</strong>和新的<strong>证据</strong>来计算<strong>后验概率</strong>。
            </p>
          </div>

          {/* 贝叶斯公式 */}
          <div className="bg-gradient-to-br from-violet-100 to-purple-100 rounded-2xl p-6 mb-10 border-2 border-violet-300">
            <h3 className="text-lg font-bold text-violet-800 mb-4 text-center">⭐ 贝叶斯定理核心公式</h3>
            
            <div className="bg-white rounded-xl p-6 mb-4 shadow-sm">
              <div className="text-center">
                <div className="text-3xl font-mono text-violet-700 mb-4">
                  Pr(A|B) = <span className="text-amber-600">Pr(B|A)</span> × <span className="text-indigo-600">Pr(A)</span> / <span className="text-emerald-600">Pr(B)</span>
                </div>
                <div className="flex justify-center gap-8 text-sm flex-wrap">
                  <span><strong className="text-violet-600">后验</strong> Posterior</span>
                  <span><strong className="text-amber-600">似然</strong> Likelihood</span>
                  <span><strong className="text-indigo-600">先验</strong> Prior</span>
                  <span><strong className="text-emerald-600">证据</strong> Evidence</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white/70 rounded-lg p-3">
                <div className="font-bold text-indigo-700 mb-1">Pr(A) 先验概率</div>
                <div className="text-slate-600 text-xs">在观测到 B 之前，对 A 的信念</div>
              </div>
              <div className="bg-white/70 rounded-lg p-3">
                <div className="font-bold text-amber-700 mb-1">Pr(B|A) 似然</div>
                <div className="text-slate-600 text-xs">假设 A 为真时，观测到 B 的可能性</div>
              </div>
              <div className="bg-white/70 rounded-lg p-3">
                <div className="font-bold text-emerald-700 mb-1">Pr(B) 边缘概率/证据</div>
                <div className="text-slate-600 text-xs">观测到 B 的总概率（归一化因子）</div>
              </div>
              <div className="bg-white/70 rounded-lg p-3">
                <div className="font-bold text-violet-700 mb-1">Pr(A|B) 后验概率</div>
                <div className="text-slate-600 text-xs">观测到 B 之后，对 A 的更新信念</div>
              </div>
            </div>
          </div>

          {/* 图解 */}
          <div className="grid md:grid-cols-3 gap-4 mb-10">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm text-center">
              <div className="text-3xl mb-2">📊</div>
              <div className="font-mono text-sm text-slate-700 mb-2">Pr(B|A) × Pr(A)</div>
              <div className="text-xs text-slate-500">= Pr(A∩B)</div>
              <div className="text-xs text-slate-400 mt-1">从 A 的角度看联合概率</div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm text-center">
              <div className="text-3xl mb-2">🔄</div>
              <div className="font-mono text-sm text-slate-700 mb-2">Pr(A|B) × Pr(B)</div>
              <div className="text-xs text-slate-500">= Pr(A∩B)</div>
              <div className="text-xs text-slate-400 mt-1">从 B 的角度看联合概率</div>
            </div>
            
            <div className="bg-violet-100 rounded-xl p-5 border border-violet-200 shadow-sm text-center">
              <div className="text-3xl mb-2">✨</div>
              <div className="font-mono text-sm text-violet-700 mb-2">两者相等！</div>
              <div className="text-xs text-violet-600">这就是贝叶斯定理的来源</div>
            </div>
          </div>

          {/* Interactive Component */}
          <BayesTheoremPlay />

          {/* 掷骰子例子 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🎲</span>
              掷骰子示例
            </h3>
            
            <div className="grid md:grid-cols-3 gap-3 mb-4 text-sm">
              <div className="bg-indigo-50 rounded-lg p-3">
                <div className="font-bold text-indigo-700">事件 A：偶数</div>
                <div className="text-indigo-600 text-xs">{'{2,4,6}'}，Pr(A)=1/2</div>
              </div>
              <div className="bg-amber-50 rounded-lg p-3">
                <div className="font-bold text-amber-700">事件 B：奇数</div>
                <div className="text-amber-600 text-xs">{'{1,3,5}'}，Pr(B)=1/2</div>
              </div>
              <div className="bg-emerald-50 rounded-lg p-3">
                <div className="font-bold text-emerald-700">事件 C：小于4</div>
                <div className="text-emerald-600 text-xs">{'{1,2,3}'}，Pr(C)=1/2</div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="bg-slate-50 rounded p-2 flex justify-between">
                <span>Pr(A∩C) = |{'{2}'}|/6</span>
                <span className="font-mono">= 1/6</span>
              </div>
              <div className="bg-slate-50 rounded p-2 flex justify-between">
                <span>Pr(C|A) = Pr(A∩C)/Pr(A)</span>
                <span className="font-mono">= (1/6)/(1/2) = <strong className="text-violet-600">1/3</strong></span>
              </div>
              <div className="bg-slate-50 rounded p-2 flex justify-between">
                <span>Pr(A|C) = Pr(A∩C)/Pr(C)</span>
                <span className="font-mono">= (1/6)/(1/2) = <strong className="text-violet-600">1/3</strong></span>
              </div>
            </div>
          </div>

          {/* 频率派 vs 贝叶斯派 */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📈</span>
                <h4 className="font-bold text-blue-800">频率学派</h4>
              </div>
              <ul className="text-blue-900/80 text-sm space-y-1">
                <li>• 概率 = 事件发生的<strong>频率</strong></li>
                <li>• 强调大量数据和随机抽样</li>
                <li>• 使用假设检验和置信区间</li>
                <li>• 适合大样本场景</li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-5 border border-violet-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🧠</span>
                <h4 className="font-bold text-violet-800">贝叶斯学派</h4>
              </div>
              <ul className="text-violet-900/80 text-sm space-y-1">
                <li>• 概率 = 主观<strong>信念</strong>的度量</li>
                <li>• 结合先验知识和新证据</li>
                <li>• 计算参数的后验分布</li>
                <li>• 适合小样本/缺数据场景</li>
              </ul>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-violet-50 to-purple-50 border-l-4 border-violet-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-violet-800 mb-2">贝叶斯定理的核心思想</h4>
                <p className="text-violet-900/80 text-sm">
                  <strong>先验 + 证据 → 后验</strong>：我们对世界有初始信念（先验），
                  当观测到新证据时，用贝叶斯定理更新信念（后验）。
                  这正是<strong>机器学习</strong>从数据中学习的本质！
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 3.7 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-lg">
              3.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">全概率定理</h2>
              <p className="text-slate-500">穷举法</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-slate-800">全概率定理</strong>本质上就是<strong className="text-emerald-600">穷举法</strong>（枚举法）。
              将样本空间分割成互不相容的部分，然后累加各部分的贡献。
            </p>
          </div>

          {/* 分割概念 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 mb-10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🧩</span>
              样本空间的分割 (Partition)
            </h3>
            
            <p className="text-slate-300 mb-4 text-sm">
              假设 A₁, A₂, ..., Aₙ <strong className="text-emerald-400">互不相容</strong>，
              形成对样本空间 Ω 的分割，即每次试验 A₁, A₂, ..., Aₙ 中<strong className="text-amber-400">有且仅有一个</strong>发生。
            </p>

            <div className="bg-slate-700/50 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <div className="text-center">
                  <div className="w-16 h-12 bg-indigo-500/50 rounded flex items-center justify-center text-sm font-bold">A₁</div>
                </div>
                <span className="text-slate-400">+</span>
                <div className="text-center">
                  <div className="w-16 h-12 bg-amber-500/50 rounded flex items-center justify-center text-sm font-bold">A₂</div>
                </div>
                <span className="text-slate-400">+ ... +</span>
                <div className="text-center">
                  <div className="w-16 h-12 bg-emerald-500/50 rounded flex items-center justify-center text-sm font-bold">Aₙ</div>
                </div>
                <span className="text-slate-400">=</span>
                <div className="text-center">
                  <div className="w-16 h-12 bg-white/20 rounded flex items-center justify-center text-sm font-bold">Ω</div>
                </div>
              </div>
            </div>

            <div className="text-center text-slate-400 text-sm">
              Aᵢ ∩ Aⱼ = ∅ (i ≠ j) 且 A₁ ∪ A₂ ∪ ... ∪ Aₙ = Ω
            </div>
          </div>

          {/* 全概率公式 */}
          <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-6 mb-10 border-2 border-emerald-300">
            <h3 className="text-lg font-bold text-emerald-800 mb-4 text-center">⭐ 全概率定理</h3>
            
            <div className="bg-white rounded-xl p-6 mb-4 shadow-sm">
              <div className="text-center">
                <div className="text-2xl font-mono text-emerald-700 mb-2">
                  Pr(B) = Σᵢ Pr(B | Aᵢ) × Pr(Aᵢ)
                </div>
                <div className="text-sm text-slate-500">
                  = Pr(B,A₁) + Pr(B,A₂) + ... + Pr(B,Aₙ)
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-3 text-sm">
              <div className="bg-white/70 rounded-lg p-3 text-center">
                <div className="font-bold text-emerald-700">Pr(B)</div>
                <div className="text-slate-600 text-xs">边缘概率 (Marginal)</div>
              </div>
              <div className="bg-white/70 rounded-lg p-3 text-center">
                <div className="font-bold text-amber-700">Pr(B|Aᵢ)</div>
                <div className="text-slate-600 text-xs">条件概率 (Conditional)</div>
              </div>
              <div className="bg-white/70 rounded-lg p-3 text-center">
                <div className="font-bold text-indigo-700">Pr(B,Aᵢ)</div>
                <div className="text-slate-600 text-xs">联合概率 (Joint)</div>
              </div>
            </div>
          </div>

          {/* 图解 */}
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📤</span>
                <h4 className="font-bold text-slate-700">正向：求 Pr(B)</h4>
              </div>
              <p className="text-slate-600 text-sm mb-2">
                已知各 Pr(Aᵢ) 和 Pr(B|Aᵢ)，求边缘概率 Pr(B)
              </p>
              <div className="bg-slate-50 rounded p-2 font-mono text-xs text-center">
                Pr(B) = Σᵢ Pr(B|Aᵢ) × Pr(Aᵢ)
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📥</span>
                <h4 className="font-bold text-slate-700">反向：求 Pr(Aᵢ|B)</h4>
              </div>
              <p className="text-slate-600 text-sm mb-2">
                结合贝叶斯定理，已知 B 发生，反推各 Aᵢ 的概率
              </p>
              <div className="bg-slate-50 rounded p-2 font-mono text-xs text-center">
                Pr(Aᵢ|B) = Pr(B|Aᵢ)×Pr(Aᵢ) / Pr(B)
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <TotalProbabilityPlay />

          {/* 三分割例子 */}
          <div className="mt-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">🔢</span>
              三分割示例 (n=3)
            </h3>
            
            <div className="bg-slate-50 rounded-lg p-4 mb-4">
              <div className="font-mono text-sm text-center space-y-2">
                <div>Pr(B) = Pr(B,A₁) + Pr(B,A₂) + Pr(B,A₃)</div>
                <div className="text-slate-500">= Pr(B|A₁)×Pr(A₁) + Pr(B|A₂)×Pr(A₂) + Pr(B|A₃)×Pr(A₃)</div>
              </div>
            </div>

            <p className="text-slate-600 text-sm">
              如图所示，A₁、A₂、A₃ 三个互不相容事件对 Ω 形成分割。
              事件 B 与每个 Aᵢ 都有交集，全概率定理将 B 的概率表示为这些交集概率的累加。
            </p>
          </div>

          {/* 贝叶斯定理结合 */}
          <div className="mt-10 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 border border-violet-200">
            <h3 className="text-lg font-bold text-violet-800 mb-4 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              全概率 + 贝叶斯 = 完整推断
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="bg-white/70 rounded-lg p-3">
                <div className="font-medium text-emerald-700 mb-1">① 全概率定理（正向）</div>
                <div className="font-mono text-slate-600">Pr(B) = Σᵢ Pr(B|Aᵢ) × Pr(Aᵢ)</div>
              </div>
              <div className="bg-white/70 rounded-lg p-3">
                <div className="font-medium text-violet-700 mb-1">② 贝叶斯定理（反向）</div>
                <div className="font-mono text-slate-600">Pr(Aᵢ|B) = Pr(B|Aᵢ)×Pr(Aᵢ) / Pr(B)</div>
              </div>
              <div className="bg-violet-100 rounded-lg p-3 border border-violet-300">
                <div className="font-medium text-violet-800 mb-1">③ 代入合并</div>
                <div className="font-mono text-xs text-violet-700">
                  Pr(Aᵢ|B) = Pr(B|Aᵢ)×Pr(Aᵢ) / [Σⱼ Pr(B|Aⱼ)×Pr(Aⱼ)]
                </div>
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-emerald-800 mb-2">全概率定理的直觉</h4>
                <p className="text-emerald-900/80 text-sm">
                  想象你要计算"明天下雨"的概率。可以<strong>分情况讨论</strong>：
                  晴天转阴的概率 × 晴天概率 + 阴天继续阴的概率 × 阴天概率 + ...
                  这就是穷举！
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        {/* Section 3.8 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              3.8
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">独立、互斥、条件独立</h2>
              <p className="text-slate-500">三种重要的事件关系</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              <strong className="text-red-600">互斥 ≠ 独立</strong>！这是概率论中最容易混淆的概念之一。
              理解它们的区别对于正确建模至关重要。
            </p>
          </div>

          {/* 独立的定义 */}
          <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 mb-10 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔗</span>
              独立 (Independent)
            </h3>
            
            <p className="text-green-900/80 mb-4 text-sm">
              事件 B 发生与否，<strong>不会影响</strong>事件 A 发生的概率：
            </p>

            <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
              <div className="text-center font-mono text-lg text-green-700">
                Pr(A | B) = Pr(A) &nbsp;&nbsp;&amp;&amp;&nbsp;&nbsp; Pr(B | A) = Pr(B)
              </div>
            </div>

            <div className="bg-white/70 rounded-lg p-3">
              <div className="font-medium text-green-700 mb-1">等价条件</div>
              <div className="font-mono text-sm text-green-600">
                Pr(A ∩ B) = Pr(A) × Pr(B)
              </div>
              <div className="text-xs text-slate-500 mt-1">联合概率 = 边缘概率的乘积</div>
            </div>
          </div>

          {/* 互斥的定义 */}
          <div className="bg-gradient-to-br from-red-100 to-rose-100 rounded-2xl p-6 mb-10 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">⊘</span>
              互斥 (Mutually Exclusive / Disjoint)
            </h3>
            
            <p className="text-red-900/80 mb-4 text-sm">
              事件 A 和事件 B <strong>不能同时发生</strong>：
            </p>

            <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
              <div className="text-center font-mono text-lg text-red-700">
                A ∩ B = ∅ &nbsp;&nbsp;→&nbsp;&nbsp; Pr(A ∩ B) = 0
              </div>
            </div>

            <div className="bg-white/70 rounded-lg p-3">
              <div className="font-medium text-red-700 mb-1">⚠️ 互斥事件实际上高度相关！</div>
              <div className="text-sm text-red-600">
                Pr(A | B) = 0 ≠ Pr(A)（除非 Pr(A)=0）
              </div>
              <div className="text-xs text-slate-500 mt-1">知道 B 发生，A 必定不发生——这是强相关！</div>
            </div>
          </div>

          {/* 对比表格 */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-10 overflow-x-auto">
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              一般情况、互斥、独立 对比
            </h3>
            
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-100">
                  <th className="px-3 py-2 text-left">A 和 B</th>
                  <th className="px-3 py-2 text-center">Pr(A∩B)</th>
                  <th className="px-3 py-2 text-center">Pr(A∪B)</th>
                  <th className="px-3 py-2 text-center">Pr(A|B)</th>
                  <th className="px-3 py-2 text-center">Pr(B|A)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="px-3 py-2 font-medium text-slate-700">一般情况</td>
                  <td className="px-3 py-2 text-center font-mono text-xs">Pr(B|A)×Pr(A)</td>
                  <td className="px-3 py-2 text-center font-mono text-xs">Pr(A)+Pr(B)-Pr(A∩B)</td>
                  <td className="px-3 py-2 text-center font-mono text-xs">Pr(A∩B)/Pr(B)</td>
                  <td className="px-3 py-2 text-center font-mono text-xs">Pr(A∩B)/Pr(A)</td>
                </tr>
                <tr className="border-b bg-red-50">
                  <td className="px-3 py-2 font-medium text-red-700">互斥</td>
                  <td className="px-3 py-2 text-center font-mono text-red-600">0</td>
                  <td className="px-3 py-2 text-center font-mono text-red-600">Pr(A)+Pr(B)</td>
                  <td className="px-3 py-2 text-center font-mono text-red-600">0</td>
                  <td className="px-3 py-2 text-center font-mono text-red-600">0</td>
                </tr>
                <tr className="bg-green-50">
                  <td className="px-3 py-2 font-medium text-green-700">独立</td>
                  <td className="px-3 py-2 text-center font-mono text-green-600">Pr(A)×Pr(B)</td>
                  <td className="px-3 py-2 text-center font-mono text-green-600 text-xs">Pr(A)+Pr(B)-Pr(A)Pr(B)</td>
                  <td className="px-3 py-2 text-center font-mono text-green-600">Pr(A)</td>
                  <td className="px-3 py-2 text-center font-mono text-green-600">Pr(B)</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Interactive Component */}
          <IndependencePlay />

          {/* 抛三枚骰子例子 */}
          <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎲🎲🎲</span>
              抛三枚骰子：独立的经典例子
            </h3>
            
            <p className="text-slate-300 mb-4 text-sm">
              一次性抛三枚骰子，这三枚骰子点数<strong className="text-green-400">互不影响</strong>，也就是"独立"。
            </p>

            <div className="bg-slate-700/50 rounded-xl p-4 mb-4">
              <div className="text-center">
                <div className="font-mono text-lg mb-2">
                  Pr(X₁=3, X₂=3, X₃=3) = ?
                </div>
                <div className="text-slate-400 text-sm">
                  = Pr(X₁=3) × Pr(X₂=3) × Pr(X₃=3)
                </div>
                <div className="text-green-400 font-bold">
                  = 1/6 × 1/6 × 1/6 = 1/216
                </div>
              </div>
            </div>

            <div className="text-slate-400 text-sm">
              因为独立，联合概率 = 各边缘概率的<strong className="text-amber-400">乘积</strong>。
              这也是乘法分配律的体现！
            </div>
          </div>

          {/* 条件独立 */}
          <div className="mt-10 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 border border-violet-200">
            <h3 className="text-lg font-bold text-violet-800 mb-4 flex items-center gap-2">
              <span className="text-xl">🔀</span>
              条件独立 (Conditionally Independent)
            </h3>
            
            <p className="text-violet-900/80 mb-4 text-sm">
              在给定事件 C 发生条件下，如果 A 和 B 独立，则称 A 和 B 在 C 条件下<strong>条件独立</strong>：
            </p>

            <div className="bg-white rounded-lg p-4 font-mono text-sm text-center text-violet-700 mb-4">
              Pr(A ∩ B | C) = Pr(A | C) × Pr(B | C)
            </div>

            <div className="bg-white/70 rounded-lg p-3 text-sm">
              <div className="font-medium text-violet-700 mb-1">注意</div>
              <div className="text-violet-600">
                • 独立 ⇏ 条件独立<br />
                • 条件独立 ⇏ 独立
              </div>
            </div>
          </div>

          {/* 提示 */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-400 rounded-r-xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">独立性在机器学习中的重要性</h4>
                <ul className="text-blue-900/80 text-sm space-y-1">
                  <li>• <strong>朴素贝叶斯</strong>假设特征条件独立</li>
                  <li>• <strong>独立同分布 (i.i.d.)</strong> 是很多算法的基础假设</li>
                  <li>• 判断独立性可以<strong>大大简化</strong>概率计算</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-gradient-to-br from-purple-50 via-indigo-50 to-violet-50 rounded-3xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            📝 本节小结
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <h4 className="font-semibold text-purple-700 mb-3">3.1 无处不在</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                  孟德尔/道尔顿
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-indigo-700 mb-3">3.2 古典概率</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  样本空间/等可能
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-amber-700 mb-3">3.3 杨辉三角</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  二项式/组合数
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-rose-700 mb-3">3.4 事件关系</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                  集合运算/互斥
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-cyan-700 mb-3">3.5 条件概率</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                  Pr(A|B)/乘法
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-violet-700 mb-3">3.6 贝叶斯定理</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
                  先验/后验/似然
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-emerald-700 mb-3">3.7 全概率定理</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  分割/穷举
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-700 mb-3">3.8 独立与互斥</h4>
              <ul className="space-y-1 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  独立≠互斥
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch02" className="flex items-center gap-2 text-purple-600 hover:text-purple-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第2章 统计描述
          </Link>
          <Link href="/book5/ch04" className="flex items-center gap-2 text-purple-600 hover:text-purple-500 transition">
            第4章 随机变量 →
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </main>
    </div>
  );
}
