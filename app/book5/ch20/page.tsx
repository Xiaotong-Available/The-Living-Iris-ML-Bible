'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import BayesianBrainPlay from '@/components/books/book5/viz/BayesianBrainPlay';
import BayesianFormulaPlay from '@/components/books/book5/viz/BayesianFormulaPlay';
import ChickenRabbitBayesPlay from '@/components/books/book5/viz/ChickenRabbitBayesPlay';
import BetaPriorConfidencePlay from '@/components/books/book5/viz/BetaPriorConfidencePlay';
import GeneralBetaPriorPlay from '@/components/books/book5/viz/GeneralBetaPriorPlay';

// 动态导入新的革命性组件
const BayesianUpdateLab = dynamic(
  () => import('@/components/books/book5/viz/BayesianUpdateLab'),
  { ssr: false }
);

const BayesianBlendVisualizer = dynamic(
  () => import('@/components/books/book5/viz/BayesianBlendVisualizer'),
  { ssr: false }
);

export default function Chapter20() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book5" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            第20章 贝叶斯推断入门
          </h1>
          <p className="text-xl text-purple-100">
            Bayesian Inference 101
          </p>
          <p className="text-lg text-purple-200 mt-2">
            参数不确定，参数对应概率分布
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Quote */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 mb-12 border-l-4 border-purple-500">
          <blockquote className="text-lg text-slate-700 italic mb-4">
            "没有事实，只有解释。"
          </blockquote>
          <blockquote className="text-base text-slate-600 italic mb-4">
            "There are no facts, only interpretations."
          </blockquote>
          <div className="text-sm text-slate-500">
            —— 弗里德里希·尼采 (Friedrich Nietzsche) | 德国哲学家 | 1844 ~ 1900
          </div>
        </div>

        {/* Python Toolbox */}
        <section className="mb-12 bg-slate-50 rounded-xl p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">🐍</span>
            Python工具箱
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">matplotlib.pyplot.axvline()</code>
              <p className="text-slate-600 text-xs mt-1">绘制竖直线</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">matplotlib.pyplot.fill_between()</code>
              <p className="text-slate-600 text-xs mt-1">区域填充颜色</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">numpy.cumsum()</code>
              <p className="text-slate-600 text-xs mt-1">累加</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">scipy.stats.bernoulli.rvs()</code>
              <p className="text-slate-600 text-xs mt-1">伯努利分布随机数</p>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm">
              <code className="text-blue-600">scipy.stats.beta()</code>
              <p className="text-slate-600 text-xs mt-1">Beta分布</p>
            </div>
          </div>
        </section>

        {/* Chapter Overview */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4">本章概览</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-purple-800 mb-2">🎯 核心内容</h3>
                <ul className="space-y-1 text-slate-700">
                  <li>• 贝叶斯推断基本思想</li>
                  <li>• 先验、似然、后验、证据</li>
                  <li>• 走地鸡兔问题实例</li>
                  <li>• 迭代式贝叶斯学习</li>
                  <li>• MAP vs MLE 对比</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-indigo-800 mb-2">📐 关键公式</h3>
                <ul className="space-y-1 text-slate-700 text-xs font-mono">
                  <li>• 后验 = 联合 / 证据</li>
                  <li>• 后验 ∝ 似然 × 先验</li>
                  <li>• 联合 = 似然 × 先验</li>
                  <li>• 证据 = ∫ 联合 dθ</li>
                  <li>• MAP = argmax 后验</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
          <span className="text-purple-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
        </div>

        {/* Section 20.1 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              20.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">贝叶斯推断：更贴合人脑思维</h2>
              <p className="text-slate-500">Bayesian Inference: More Aligned with Human Brain</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本章和下一章的关键就是如何理解、应用贝叶斯推断公式。
              在正式介绍这个公式之前，本节先用<strong>白话</strong>聊聊什么是贝叶斯推断 (Bayesian inference)。
            </p>
          </div>

          {/* The Challenging Formula */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6 mb-8 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">⚠️ 一个让人"头大"的公式</h3>
            
            <div className="bg-white rounded-xl p-6 mb-4">
              <div className="text-center space-y-4">
                <div className="text-sm text-slate-700 mb-2">贝叶斯推断核心公式：</div>
                
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-mono text-sm mb-2">
                    f<sub>Θ|X</sub>(θ|x) = f<sub>X,Θ</sub>(x,θ) / f<sub>X</sub>(x)
                  </div>
                  <div className="text-xs text-center text-purple-700 border-t border-purple-200 pt-2 mt-2">
                    后验分布 = 联合分布 / 证据因子
                  </div>
                </div>

                <div className="text-2xl text-slate-400">=</div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-mono text-sm mb-2">
                    f<sub>Θ|X</sub>(θ|x) = [f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ)] / ∫ f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ) dθ
                  </div>
                  <div className="text-xs text-center text-blue-700 border-t border-blue-200 pt-2 mt-2">
                    后验 = (似然 × 先验) / 证据
                  </div>
                </div>

                <div className="text-2xl text-slate-400">∝</div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-mono text-sm mb-2">
                    f<sub>Θ|X</sub>(θ|x) ∝ f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ)
                  </div>
                  <div className="text-xs text-center text-green-700 border-t border-green-200 pt-2 mt-2">
                    后验 ∝ 似然 × 先验
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-100 rounded p-3 text-xs text-red-800">
              <strong>📌 重要说明：</strong>这个公式还有很多其他常见写法，有些书用 <em>y</em> 代替 <em>x</em>，
              也有用 <em>π()</em> 代表概率密度/质量分布函数。
              本章试图用<strong>最简单的例子</strong>帮大家敲碎这块"巨石"。
            </div>
          </div>

          {/* What is Bayesian Inference */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 mb-8 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">🧠 什么是贝叶斯推断？</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-indigo-700">
                本书第16章介绍过，在<strong>贝叶斯学派</strong>眼里，
                模型参数本身也是<strong>随机变量</strong>，也服从某种分布。
              </div>

              <div className="bg-indigo-50 rounded p-4">
                <div className="font-bold text-indigo-900 mb-2 text-sm">核心思想</div>
                <div className="text-sm text-indigo-800">
                  在以往的经验（<strong>先验概率</strong>）基础上，
                  结合新的数据，得到新的概率（<strong>后验概率</strong>）。
                  而模型参数分布随着外部样本数据不断输入而<strong>迭代更新</strong>。
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">🎯 贝叶斯学派</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • 考虑先验概率<br/>
                    • 参数是随机变量<br/>
                    • 结合经验和数据<br/>
                    • 得到后验分布<br/>
                    • 可以迭代更新
                  </div>
                </div>

                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">📊 频率学派</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • 不考虑先验概率<br/>
                    • 参数是固定值<br/>
                    • 只考虑样本数据<br/>
                    • 得到点估计<br/>
                    • 需要大量样本
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-3 text-xs text-indigo-800">
                <strong>💡 关键观点：</strong>
                依我看来，<strong>人脑的运作方式更贴近贝叶斯推断</strong>。
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <BayesianBrainPlay />

          {/* Finding Phone Example Explained */}
          <div className="mt-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-300">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">📱 找手机：贝叶斯推断的日常应用</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-cyan-700">
                试想你一早刚出门的时候发现忘带手机，大脑第一反应是——<strong>手机最可能在哪？</strong>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">🧠 贝叶斯推断因素</div>
                  <div className="text-xs text-cyan-700 space-y-2">
                    <div>
                      <strong>1. 先验经验：</strong><br/>
                      日复一日"找手机"的经验
                    </div>
                    <div>
                      <strong>2. 最新数据：</strong><br/>
                      "今早、昨晚在哪用过手机"
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">🔄 迭代更新过程</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • 昨晚睡前刷手机 → 床上可能性最高<br/>
                    • 床上没找到 → 马桶附近可能性上升<br/>
                    • 马桶也没有 → 沙发茶几可能性增加<br/>
                    • 持续更新，直到找到！
                  </div>
                </div>
              </div>

              <div className="bg-cyan-100 rounded p-3 text-xs text-cyan-800">
                <strong>⚠️ 对比思考：</strong>
                如果大脑没有"经验 + 最新数据"，我们会怎么找手机？
                很可能会像<strong>扫地机器人</strong>一样，"逐点扫描"，
                把整个屋子从里到外歇斯底里地翻一遍。
                这种地毯式"采样"就类似<strong>频率派的做法</strong>。
              </div>
            </div>
          </div>

          {/* Iterative Learning */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🔄 迭代学习：贝叶斯推断的核心机制</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700">
                这个找手机的过程告诉我们，贝叶斯推断常常<strong>迭代使用</strong>。
                在引入新的样本数据后，先验概率产生后验概率。
                而这个<strong>后验概率也可以作为新的先验概率</strong>，
                再根据最新出现的数据，更新后验概率，如此往复。
              </div>

              <div className="flex items-center justify-center gap-4 py-4">
                <div className="bg-blue-100 rounded-lg px-4 py-2 text-sm font-medium text-blue-800">
                  先验
                </div>
                <div className="text-2xl text-slate-400">+</div>
                <div className="bg-green-100 rounded-lg px-4 py-2 text-sm font-medium text-green-800">
                  数据
                </div>
                <div className="text-2xl text-slate-400">→</div>
                <div className="bg-purple-100 rounded-lg px-4 py-2 text-sm font-medium text-purple-800">
                  后验
                </div>
                <div className="text-2xl text-slate-400">→</div>
                <div className="bg-blue-100 rounded-lg px-4 py-2 text-sm font-medium text-blue-800">
                  新先验
                </div>
                <div className="text-2xl text-slate-400">...</div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">👶 个人学习</div>
                  <div className="text-xs text-green-700">
                    人生来就是一个"学习机器"，
                    "前事不忘后事之师"。
                    通过不断学习（数据输入），
                    我们不断更新自己对世界的认知（更新模型参数）。
                  </div>
                </div>

                <div className="bg-emerald-50 rounded p-4">
                  <div className="font-bold text-emerald-800 mb-2 text-sm">🌍 人类认知</div>
                  <div className="text-xs text-emerald-700">
                    人类认识世界的机制也是贝叶斯推断。
                    在新的数据影响下，人类一次次创造、推翻、重构知识体系。
                    这个过程循环往复，不断推动人类认知进步。
                  </div>
                </div>

                <div className="bg-teal-50 rounded p-4">
                  <div className="font-bold text-teal-800 mb-2 text-sm">🔬 科学发展</div>
                  <div className="text-xs text-teal-700">
                    地心说被推翻后，日心说成为主流。
                    牛顿力学体系横空出世。
                    当人们以为物理学大功告成，
                    蓝天之上又飘来了两朵乌云...
                  </div>
                </div>
              </div>

              <div className="bg-green-100 rounded p-3 text-xs text-green-800">
                <strong>💡 深层含义：</strong>
                这个过程从出生一直持续到离开这个世界为止。
                往大了说，人类认识世界的机制又何尝不是贝叶斯推断。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 20.1 关键要点</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">贝叶斯推断定义</div>
                <div className="text-xs text-slate-600">
                  • 后验 = (似然 × 先验) / 证据<br/>
                  • 后验 ∝ 似然 × 先验<br/>
                  • 参数是随机变量<br/>
                  • 融合经验和数据
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-indigo-700 mb-2">更贴合人脑</div>
                <div className="text-xs text-slate-600">
                  • 人脑运作方式<br/>
                  • 找手机的例子<br/>
                  • 迭代式学习<br/>
                  • 持续更新认知
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-purple-700">
                • <strong>图1</strong>：人脑是贝叶斯推断机器<br/>
                • <strong>图2</strong>：找手机示例图<br/>
                • <strong>图3</strong>：通过贝叶斯定理迭代学习<br/>
                • <strong>关键公式</strong>：后验 ∝ 似然 × 先验<br/>
                • <strong>核心思想</strong>：经验 + 数据 → 智慧决策<br/>
                • <strong>实际应用</strong>：从个人学习到人类文明进步
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
          <span className="text-purple-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
        </div>

        {/* Section 20.2 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              20.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">从一元贝叶斯公式说起</h2>
              <p className="text-slate-500">Univariate Bayesian Formula</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节将详细讲解贝叶斯推断的五个核心要素：
              <strong>先验</strong>、<strong>似然</strong>、<strong>联合</strong>、<strong>证据</strong>、<strong>后验</strong>。
            </p>
          </div>

          {/* Interactive Component */}
          <BayesianFormulaPlay />

          {/* Prior Distribution */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🔵 先验分布 (Prior Distribution)</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                在<strong>引入任何观测数据之前</strong>，未知参数 Θ 本身是随机变量，
                自身对应概率分布为 f<sub>Θ</sub>(θ)，这个分布叫做<strong>先验分布</strong>。
              </div>

              <div className="bg-blue-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>Θ</sub>(θ)
                </div>
                <div className="text-xs text-center text-blue-700">
                  先验分布函数
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">符号说明</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • Θ：随机变量（大写希腊字母）<br/>
                    • θ：变量（小写希腊字母）<br/>
                    • Θ = θ：随机变量取值为θ<br/>
                    • f<sub>Θ</sub>(θ)：参数的概率分布
                  </div>
                </div>

                <div className="bg-indigo-50 rounded p-4">
                  <div className="font-bold text-indigo-800 mb-2 text-sm">关键特征</div>
                  <div className="text-xs text-indigo-700 space-y-1">
                    • 独立于观测数据<br/>
                    • 代表主观经验或信念<br/>
                    • 可以是历史数据<br/>
                    • 可以是领域知识
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Likelihood Distribution */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🟢 似然分布 (Likelihood Distribution)</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700">
                在 Θ = θ 条件下，观察到的数据 X 的分布为<strong>似然分布</strong> f<sub>X|Θ</sub>(x|θ)。
                似然分布是一个<strong>条件概率</strong>。
                当 Θ = θ 取不同值时，似然分布 f<sub>X|Θ</sub>(x|θ) 也有相应变化。
              </div>

              <div className="bg-green-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>X|Θ</sub>(x|θ)
                </div>
                <div className="text-xs text-center text-green-700">
                  给定参数θ，数据X的条件概率分布
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">与MLE的联系</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 第17章介绍的最大似然估计<br/>
                    • 目标函数是似然函数的连乘<br/>
                    • 第17章用 f<sub>X</sub>(x;θ)<br/>
                    • 本章用 f<sub>X|Θ</sub>(x|θ)<br/>
                    • 对数似然：连乘变连加
                  </div>
                </div>

                <div className="bg-emerald-50 rounded p-4">
                  <div className="font-bold text-emerald-800 mb-2 text-sm">关键理解</div>
                  <div className="text-xs text-emerald-700 space-y-1">
                    • 条件概率分布<br/>
                    • θ 不同，分布不同<br/>
                    • 描述数据生成过程<br/>
                    • 给定参数看数据
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Joint Distribution */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🟣 联合分布 (Joint Distribution)</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700">
                根据贝叶斯定理，X 和 Θ 的<strong>联合分布</strong>为：
              </div>

              <div className="bg-purple-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>X,Θ</sub>(x,θ) = f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ)
                </div>
                <div className="text-xs text-center text-purple-700">
                  公式(3)：联合 = 似然 × 先验
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">联合分布</div>
                  <div className="text-xs text-purple-700">
                    f<sub>X,Θ</sub>(x,θ)<br/>
                    包含X和Θ的完整信息
                  </div>
                </div>

                <div className="bg-pink-50 rounded p-4">
                  <div className="font-bold text-pink-800 mb-2 text-sm">似然</div>
                  <div className="text-xs text-pink-700">
                    f<sub>X|Θ</sub>(x|θ)<br/>
                    给定θ看数据
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">先验</div>
                  <div className="text-xs text-purple-700">
                    f<sub>Θ</sub>(θ)<br/>
                    参数的初始分布
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                <strong>📌 重要说明：</strong>
                为了方便，在贝叶斯推断中，我们<strong>不再区分概率密度函数PDF、概率质量函数PMF</strong>，
                所有概率分布均用 f() 记号。
              </div>
            </div>
          </div>

          {/* Evidence */}
          <div className="mt-10 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">🟠 证据因子 (Evidence)</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-orange-700">
                如果 X 为连续随机变量，X 的<strong>边缘概率分布</strong>为：
              </div>

              <div className="bg-orange-50 rounded p-4">
                <div className="font-mono text-xs mb-2">
                  f<sub>X</sub>(x) = ∫ f<sub>X,Θ</sub>(x,θ) dθ
                </div>
                <div className="font-mono text-xs mb-2">
                  = ∫ f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ) dθ
                </div>
                <div className="text-xs text-center text-orange-700 border-t border-orange-200 pt-2 mt-2">
                  公式(4)：证据 = ∫ 联合 dθ = ∫ 似然 × 先验 dθ
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">偏积分</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • 联合分布对 θ "偏积分"<br/>
                    • 消去了参数 θ<br/>
                    • 积分结果与 θ 无关<br/>
                    • 只和观测数据 x 有关
                  </div>
                </div>

                <div className="bg-amber-50 rounded p-4">
                  <div className="font-bold text-amber-800 mb-2 text-sm">关键性质</div>
                  <div className="text-xs text-amber-700 space-y-1">
                    • 也叫边缘分布<br/>
                    • 与 θ 无关<br/>
                    • 归一化常数<br/>
                    • 观测数据不影响先验<br/>
                    • 与前两章叫法一致
                  </div>
                </div>
              </div>

              <div className="bg-orange-100 rounded p-3 text-xs text-orange-800">
                <strong>💡 关键理解：</strong>
                f<sub>X</sub>(x) 和 θ 无关，这意味着<strong>观测到的数据对先验的选择没有影响</strong>。
              </div>
            </div>
          </div>

          {/* Posterior Distribution */}
          <div className="mt-10 bg-gradient-to-r from-red-50 to-rose-50 rounded-xl p-6 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">🔴 后验分布 (Posterior Distribution)</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700">
                给定 X = x 条件下，Θ 的<strong>条件概率</strong>为：
              </div>

              <div className="bg-red-50 rounded p-4 space-y-3">
                <div>
                  <div className="font-mono text-xs mb-1">
                    f<sub>Θ|X</sub>(θ|x) = f<sub>X,Θ</sub>(x,θ) / f<sub>X</sub>(x)
                  </div>
                  <div className="text-xs text-center text-red-700">
                    后验 = 联合 / 证据
                  </div>
                </div>

                <div className="text-center text-red-400">=</div>

                <div>
                  <div className="font-mono text-xs mb-1">
                    f<sub>Θ|X</sub>(θ|x) = [f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ)] / ∫ f<sub>X|Θ</sub>(x|θ̃) · f<sub>Θ</sub>(θ̃) dθ̃
                  </div>
                  <div className="text-xs text-center text-red-700">
                    公式(5)：后验 = (似然 × 先验) / 证据
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded p-4">
                  <div className="font-bold text-red-800 mb-2 text-sm">定义与含义</div>
                  <div className="text-xs text-red-700 space-y-1">
                    • 给定数据X=x的条件概率<br/>
                    • 整合"先验 + 样本数据"<br/>
                    • 对参数Θ的新"认识"<br/>
                    • 贝叶斯推断的最终结果
                  </div>
                </div>

                <div className="bg-rose-50 rounded p-4">
                  <div className="font-bold text-rose-800 mb-2 text-sm">迭代学习</div>
                  <div className="text-xs text-rose-700 space-y-1">
                    • 可作为下次迭代的先验<br/>
                    • 持续更新认知<br/>
                    • 循环往复学习<br/>
                    • 知识不断积累
                  </div>
                </div>
              </div>

              <div className="bg-red-100 rounded p-3 text-xs text-red-800">
                <strong>📌 注意：</strong>
                为了避免混淆，分母中的积分变量用了花写 θ̃ 。
                后验分布是下一个迭代的先验概率分布。
              </div>
            </div>
          </div>

          {/* Proportional Relationship */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">⚖️ 正比关系</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-700">
                通过前两章的学习，我们知道<strong>后验与先验和似然乘积成正比</strong>：
              </div>

              <div className="bg-teal-50 rounded p-4">
                <div className="font-mono text-center text-base mb-2">
                  f<sub>Θ|X</sub>(θ|x) ∝ f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ)
                </div>
                <div className="text-xs text-center text-teal-700">
                  公式(6)：后验 ∝ 似然 × 先验
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded p-4">
                  <div className="font-bold text-teal-800 mb-2 text-sm">✓ 优势</div>
                  <div className="text-xs text-teal-700 space-y-1">
                    • 避免复杂积分计算<br/>
                    • 证据因子仅归一化<br/>
                    • 比较相对大小即可<br/>
                    • 找MAP不需要证据
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">⚠️ 限制</div>
                  <div className="text-xs text-cyan-700 space-y-1">
                    • 无法得到真正概率密度<br/>
                    • 蒙特卡洛需完整公式<br/>
                    • 积分可能无解析解<br/>
                    • 第22章讲数值方法
                  </div>
                </div>
              </div>

              <div className="bg-teal-100 rounded p-3 text-xs text-teal-800">
                <strong>💡 重要说明：</strong>
                但是为了得出真正的后验概率密度，本章的例子中我们还是要完成 ∫ f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ) dθ 积分。
                此外，这个积分很可能<strong>没有解析解（闭式解）</strong>，
                可能需要用到<strong>数值积分或蒙特卡洛模拟</strong>。
                这是本书第22章要讲解的内容之一。
              </div>
            </div>
          </div>

          {/* Important Note */}
          <div className="mt-10 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-6 border-2 border-slate-300">
            <h3 className="text-lg font-bold text-slate-800 mb-4">📝 重要说明</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-slate-700">
                <strong>注意：</strong>先验分布、后验分布是关于<strong>模型参数</strong>的分布。
                此外，通过一定的转化，我们可以把似然函数也变成有关模型参数的"分布"。
              </div>

              <div className="bg-slate-50 rounded p-4">
                <div className="font-bold text-slate-800 mb-2 text-sm">下面，我们便结合实例讲解贝叶斯推断。</div>
                <div className="text-xs text-slate-600">
                  → 第20.3节将通过"走地鸡兔"问题具体演示贝叶斯推断的完整过程
                </div>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 20.2 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">五个要素</div>
                <div className="text-xs text-slate-600">
                  • 先验 f<sub>Θ</sub>(θ)<br/>
                  • 似然 f<sub>X|Θ</sub>(x|θ)<br/>
                  • 联合 = 似然 × 先验<br/>
                  • 证据 = ∫ 联合 dθ<br/>
                  • 后验 = 联合 / 证据
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">核心公式</div>
                <div className="text-xs text-slate-600">
                  • 公式(3)：联合分布<br/>
                  • 公式(4)：证据因子<br/>
                  • 公式(5)：后验分布<br/>
                  • 公式(6)：正比关系<br/>
                  • 后验 ∝ 似然 × 先验
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">关键理解</div>
                <div className="text-xs text-slate-600">
                  • 参数是随机变量<br/>
                  • 统一用f()表示<br/>
                  • 积分可能无解析解<br/>
                  • 正比关系很实用<br/>
                  • 为实例做准备
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4">
              <div className="font-bold text-indigo-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-indigo-700">
                • <strong>先验</strong>：独立于数据，代表经验<br/>
                • <strong>似然</strong>：给定参数看数据，条件概率<br/>
                • <strong>联合</strong>：似然 × 先验，包含完整信息<br/>
                • <strong>证据</strong>：对θ积分，归一化常数<br/>
                • <strong>后验</strong>：给定数据看参数，整合结果<br/>
                • <strong>正比</strong>：后验 ∝ 似然 × 先验，实用简化
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
          <span className="text-purple-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
        </div>

        {/* Section 20.3 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              20.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">走地鸡兔：比例完全不确定</h2>
              <p className="text-slate-500">Free-range Chickens and Rabbits: Completely Uncertain Ratio</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              回到本书第16章"鸡兔同笼"的例子。一个巨大无比农场散养大量"走地"鸡、兔。
              但是，农夫自己也说不清楚鸡兔的比例。
            </p>
          </div>

          {/* Problem Setup */}
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-6 mb-8 border-2 border-slate-300">
            <h3 className="text-lg font-bold text-slate-800 mb-4">🐰 问题设定</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">参数定义</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • <strong>Θ</strong>：兔子比例随机变量<br/>
                    • 取值范围：[0, 1]<br/>
                    • Θ = 0.5：50%兔、50%鸡<br/>
                    • Θ = 0.3：30%兔、70%鸡
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">抽样过程</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • 随机抓取n只动物<br/>
                    • X₁, X₂, ..., X<sub>n</sub>：抽样结果<br/>
                    • X<sub>i</sub> = 0：鸡<br/>
                    • X<sub>i</sub> = 1：兔<br/>
                    • 忽略对总体影响
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Component */}
          <ChickenRabbitBayesPlay />

          {/* Prior: Uniform Distribution */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🔵 先验：完全不确定</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                由于农夫<strong>完全不确定</strong>鸡兔的比例，我们选择<strong>连续均匀分布 Uniform(0, 1)</strong> 为先验分布。
              </div>

              <div className="bg-blue-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>Θ</sub>(θ) = 1, θ ∈ [0,1]
                </div>
                <div className="text-xs text-center text-blue-700">
                  公式(7)：均匀先验分布
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">图4：均匀分布</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • [0, 1] 区间上的均匀分布<br/>
                    • 兔子比例可以是任意值<br/>
                    • 所有可能性相同<br/>
                    • 平坦的直线
                  </div>
                </div>

                <div className="bg-indigo-50 rounded p-4">
                  <div className="font-bold text-indigo-800 mb-2 text-sm">无信息先验</div>
                  <div className="text-xs text-indigo-700 space-y-1">
                    • 没有先验信息也不要紧<br/>
                    • 可以用常数或均匀分布<br/>
                    • Uninformative prior<br/>
                    • 完全依赖样本数据
                  </div>
                </div>
              </div>

              <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                <strong>📌 关键强调：</strong>
                先验分布代表我们对模型参数的"主观经验"，
                先验分布的选择<strong>独立于"客观"样本数据</strong>。
              </div>
            </div>
          </div>

          {/* Likelihood: Bernoulli */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🟢 似然：伯努利分布</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700">
                给定 Θ = θ 条件下，X₁, X₂, ..., X<sub>n</sub> 服从 <strong>IID 的伯努利分布 Bernoulli(θ)</strong>。
              </div>

              <div className="bg-green-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>X<sub>i</sub>|Θ</sub>(x<sub>i</sub>|θ) = θ<sup>x<sub>i</sub></sup>(1-θ)<sup>1-x<sub>i</sub></sup>
                </div>
                <div className="text-xs text-center text-green-700">
                  公式(8)：伯努利分布
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">符号含义</div>
                  <div className="text-xs text-green-700">
                    • θ：兔子比例 [0,1]<br/>
                    • 1-θ：鸡的比例<br/>
                    • x<sub>i</sub> = 0：鸡<br/>
                    • x<sub>i</sub> = 1：兔
                  </div>
                </div>

                <div className="bg-emerald-50 rounded p-4">
                  <div className="font-bold text-emerald-800 mb-2 text-sm">IID假设</div>
                  <div className="text-xs text-emerald-700">
                    • Independent<br/>
                    • Identically<br/>
                    • Distribution<br/>
                    • 独立同分布
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">图5：似然</div>
                  <div className="text-xs text-green-700">
                    • θ是未知量<br/>
                    • 概率质量函数<br/>
                    • 离散分布<br/>
                    • 两个可能值
                  </div>
                </div>
              </div>

              <div className="bg-green-100 rounded p-3 text-xs text-green-800">
                <strong>💡 IID含义：</strong>
                在随机过程中，任何时刻的取值都为随机变量，
                如果这些随机变量<strong>服从同一分布，并且互相独立</strong>，
                那么这些随机变量是独立同分布。
              </div>
            </div>
          </div>

          {/* Joint Distribution */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🟣 联合分布</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700">
                因此，X₁, X₂, ..., X<sub>n</sub>, Θ 的联合分布为：
              </div>

              <div className="bg-purple-50 rounded p-4 space-y-2">
                <div className="font-mono text-xs">
                  f(x₁,x₂,...,x<sub>n</sub>,θ) = f(x₁|θ)·f(x₂|θ)·...·f(x<sub>n</sub>|θ)·f(θ)
                </div>
                <div className="text-center text-purple-400">=</div>
                <div className="font-mono text-xs">
                  = ∏<sub>i=1</sub><sup>n</sup> θ<sup>x<sub>i</sub></sup>(1-θ)<sup>1-x<sub>i</sub></sup>
                </div>
                <div className="text-center text-purple-400">=</div>
                <div className="font-mono text-xs">
                  = θ<sup>s</sup>(1-θ)<sup>n-s</sup>
                </div>
                <div className="text-xs text-center text-purple-700 border-t border-purple-200 pt-2 mt-2">
                  公式(9-11)：联合分布，其中 s = Σx<sub>i</sub>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">简化过程</div>
                  <div className="text-xs text-purple-700 space-y-1">
                    • 连乘变成指数相加<br/>
                    • 令 s = Σx<sub>i</sub><br/>
                    • s：n次中兔子总数<br/>
                    • n-s：n次中鸡的总数
                  </div>
                </div>

                <div className="bg-pink-50 rounded p-4">
                  <div className="font-bold text-pink-800 mb-2 text-sm">公式(11)</div>
                  <div className="text-xs text-pink-700 space-y-1">
                    • 简洁的形式<br/>
                    • θ<sup>s</sup>(1-θ)<sup>n-s</sup><br/>
                    • 只依赖s和n<br/>
                    • 充分统计量
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Evidence: Beta Function */}
          <div className="mt-10 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-300">
            <h3 className="text-lg font-bold text-orange-800 mb-4">🟠 证据：Beta函数</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-orange-700">
                证据因子可以通过联合分布对 θ "偏积分"得到：
              </div>

              <div className="bg-orange-50 rounded p-4 space-y-2">
                <div className="font-mono text-xs">
                  f(x₁,...,x<sub>n</sub>) = ∫₀¹ θ<sup>s</sup>(1-θ)<sup>n-s</sup> dθ
                </div>
                <div className="text-center text-orange-400">=</div>
                <div className="font-mono text-xs">
                  = B(s+1, n-s+1)
                </div>
                <div className="text-center text-orange-400">=</div>
                <div className="font-mono text-xs">
                  = s!·(n-s)! / (n+1)!
                </div>
                <div className="text-xs text-center text-orange-700 border-t border-orange-200 pt-2 mt-2">
                  公式(12-13)：证据因子 = Beta函数
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 rounded p-4">
                  <div className="font-bold text-orange-800 mb-2 text-sm">Beta函数</div>
                  <div className="text-xs text-orange-700 space-y-1">
                    • 第7章介绍过<br/>
                    • B(s+1, n-s+1)<br/>
                    • 利用Beta函数性质<br/>
                    • "逃过"积分运算
                  </div>
                </div>

                <div className="bg-amber-50 rounded p-4">
                  <div className="font-bold text-amber-800 mb-2 text-sm">图6：等高线</div>
                  <div className="text-xs text-amber-700 space-y-1">
                    • B(s+1, n-s+1) 函数<br/>
                    • 随s、n变化<br/>
                    • 平面等高线图<br/>
                    • 积分结果与θ无关
                  </div>
                </div>
              </div>

              <div className="bg-orange-100 rounded p-3 text-xs text-orange-800">
                <strong>⚠️ 再次强调：</strong>
                在贝叶斯推断中，上述积分很可能<strong>没有解析解</strong>。
                本例中幸运地用Beta函数性质得到了解析解。
              </div>
            </div>
          </div>

          {/* Posterior: Beta Distribution */}
          <div className="mt-10 bg-gradient-to-r from-red-50 to-rose-50 rounded-xl p-6 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">🔴 后验：Beta分布</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700">
                在 X₁ = x₁, X₂ = x₂, ..., X<sub>n</sub> = x<sub>n</sub> 条件下，Θ 的后验分布为：
              </div>

              <div className="bg-red-50 rounded p-4 space-y-2">
                <div className="font-mono text-xs">
                  f<sub>Θ|X</sub>(θ|x) = f(x,θ) / f(x)
                </div>
                <div className="text-center text-red-400">=</div>
                <div className="font-mono text-xs">
                  = [θ<sup>s</sup>(1-θ)<sup>n-s</sup>] / B(s+1, n-s+1)
                </div>
                <div className="text-center text-red-400">=</div>
                <div className="font-mono text-xs">
                  = θ<sup>s+1-1</sup>(1-θ)<sup>(n-s+1)-1</sup> / B(s+1, n-s+1)
                </div>
                <div className="text-xs text-center text-red-700 border-t border-red-200 pt-2 mt-2">
                  公式(14)：后验分布 = Beta(s+1, n-s+1)
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-red-50 rounded p-4">
                  <div className="font-bold text-red-800 mb-2 text-sm">惊奇发现</div>
                  <div className="text-xs text-red-700">
                    上式对应<br/>
                    <strong>Beta(s+1, n-s+1)</strong><br/>
                    分布！
                  </div>
                </div>

                <div className="bg-rose-50 rounded p-4">
                  <div className="font-bold text-rose-800 mb-2 text-sm">总结</div>
                  <div className="text-xs text-rose-700">
                    先验 U(0,1)<br/>
                    + 样本 (s, n-s)<br/>
                    → 后验 Beta(s+1, n-s+1)
                  </div>
                </div>

                <div className="bg-red-50 rounded p-4">
                  <div className="font-bold text-red-800 mb-2 text-sm">图7</div>
                  <div className="text-xs text-red-700">
                    不同(s, n-s)<br/>
                    对应不同<br/>
                    后验分布形状
                  </div>
                </div>
              </div>

              <div className="bg-red-100 rounded p-3 text-xs text-red-800">
                <strong>💡 重要注意：</strong>
                实际上 Uniform(0, 1) 就是 Beta(1, 1)。
                马上，我们把蒙特卡洛模拟结果代入后验概率 Beta(s+1, n-s+1)，
                这样就可以看到后验分布的形状。
              </div>
            </div>
          </div>

          {/* Proportional Relationship */}
          <div className="mt-10 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
            <h3 className="text-lg font-bold text-teal-800 mb-4">⚖️ 正比关系应用</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-teal-700">
                公式(14)中分母 B(s+1, n-s+1) 的作用是<strong>条件概率归一化</strong>。
                实际上，根据公式(6)，我们只需要知道：
              </div>

              <div className="bg-teal-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>Θ|X</sub>(θ|x) ∝ f(x|θ)·f(θ) = θ<sup>s</sup>(1-θ)<sup>n-s</sup>
                </div>
                <div className="text-xs text-center text-teal-700">
                  公式(15)：后验 ∝ 似然 × 先验
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded p-4">
                  <div className="font-bold text-teal-800 mb-2 text-sm">前两章应用</div>
                  <div className="text-xs text-teal-700">
                    • 在贝叶斯分类中看到<br/>
                    • 正比关系很实用<br/>
                    • 避免复杂积分<br/>
                    • 比较相对大小即可
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">本节处理</div>
                  <div className="text-xs text-cyan-700">
                    • 为方便蒙特卡洛模拟<br/>
                    • 使用完整解析式<br/>
                    • Beta(s+1, n-s+1)<br/>
                    • 可以直接采样
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Monte Carlo Simulation */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">🎲 蒙特卡洛模拟</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-indigo-700">
                下面，我们编写代码来进行上述贝叶斯推断的蒙特卡洛模拟。
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-indigo-50 rounded p-4">
                  <div className="font-bold text-indigo-800 mb-2 text-sm">图8(a)：样本数据</div>
                  <div className="text-xs text-indigo-700">
                    • 伯努利随机数生成器<br/>
                    • 真实比例假设 0.45<br/>
                    • 红点=鸡(0)<br/>
                    • 蓝点=兔(1)<br/>
                    • 频率派只看数据
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">图8(b)：比例变化</div>
                  <div className="text-xs text-purple-700">
                    • 从下到上显示<br/>
                    • 鸡兔比例变化<br/>
                    • n不断增大<br/>
                    • 比例趋于稳定<br/>
                    • 逼近真实值0.45
                  </div>
                </div>

                <div className="bg-indigo-50 rounded p-4">
                  <div className="font-bold text-indigo-800 mb-2 text-sm">图8(c)：后验演化</div>
                  <div className="text-xs text-indigo-700">
                    • 后验分布曲线渐变<br/>
                    • 随样本不断导入<br/>
                    • 观察有趣规律<br/>
                    • 分布变细高<br/>
                    • 峰值逼近真值
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-3 text-xs text-indigo-800">
                <strong>🔬 观察要点：</strong>
                通过图8(a)样本数据做推断便是<strong>频率学派</strong>的思路。
                频率学派依靠样本数据，而不引入先验概率（已有知识或主观经验）。
                当样本数量较大时，频率学派可以做出合理判断；
                但是，当<strong>样本数量很小时</strong>，频率学派做出的推断往往<strong>不可信</strong>。
              </div>
            </div>
          </div>

          {/* 革命性交互组件：贝叶斯更新实验室 */}
          <BayesianUpdateLab />

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 20.3 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">完整流程</div>
                <div className="text-xs text-slate-600">
                  • 先验：Uniform(0,1)<br/>
                  • 似然：Bernoulli(θ)<br/>
                  • 联合：θ<sup>s</sup>(1-θ)<sup>n-s</sup><br/>
                  • 证据：Beta函数<br/>
                  • 后验：Beta(s+1, n-s+1)
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">核心公式</div>
                <div className="text-xs text-slate-600">
                  • 公式(7)：均匀先验<br/>
                  • 公式(8)：伯努利似然<br/>
                  • 公式(11)：联合分布<br/>
                  • 公式(13)：Beta函数<br/>
                  • 公式(14)：Beta后验
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-green-700 mb-2">关键观察</div>
                <div className="text-xs text-slate-600">
                  • 图4：均匀先验<br/>
                  • 图5：似然分布<br/>
                  • 图6：Beta函数等高线<br/>
                  • 图7：不同后验形状<br/>
                  • 图8：蒙特卡洛模拟
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4">
              <div className="font-bold text-indigo-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-indigo-700">
                • <strong>无信息先验</strong>：完全不确定，用均匀分布<br/>
                • <strong>伯努利过程</strong>：IID假设，抽样独立同分布<br/>
                • <strong>Beta函数</strong>：利用性质避免复杂积分<br/>
                • <strong>Beta后验</strong>：惊奇发现后验是Beta分布<br/>
                • <strong>共轭先验</strong>：先验和后验同族（都是Beta）<br/>
                • <strong>蒙特卡洛</strong>：动态观察后验演化过程<br/>
                • <strong>两个细节</strong>：分布变细高、峰值逼近真值
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
          <span className="text-purple-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
        </div>

        {/* Section 20.4 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
              20.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">走地鸡兔：很可能一半一半</h2>
              <p className="text-slate-500">Likely 50-50 Ratio with Different Confidence Levels</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              本节我们更换场景，假设农夫认为鸡兔的比例<strong>接近 1:1</strong>，
              也就是说，兔子的比例为 <strong>50%</strong>。
              但是，农夫对这个比例的<strong>确信程度不同</strong>。
            </p>
          </div>

          {/* Interactive Component */}
          <BetaPriorConfidencePlay />

          {/* Prior: Beta(α, α) */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🔵 先验：Beta(α, α)</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700">
                由于农夫认为鸡兔的比例为 1:1，我们选用 <strong>Beta(α, α)</strong> 作为先验分布。
              </div>

              <div className="bg-purple-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>Θ</sub>(θ) = θ<sup>α-1</sup>(1-θ)<sup>α-1</sup> / B(α,α)
                </div>
                <div className="text-xs text-center text-purple-700">
                  公式(22)：Beta(α, α) 概率密度函数
                </div>
              </div>

              <div className="bg-purple-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  B(α,α) = Γ(α)·Γ(α) / Γ(2α)
                </div>
                <div className="text-xs text-center text-purple-700">
                  公式(23)：Beta函数
                </div>
              </div>

              <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                <strong>📌 再次强调：</strong>
                选取 Beta(α, α) 和样本无关，Beta(α, α) 代表<strong>事前主观经验</strong>。
              </div>
            </div>
          </div>

          {/* Different Confidence Levels */}
          <div className="mt-10 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 border-2 border-indigo-300">
            <h3 className="text-lg font-bold text-indigo-800 mb-4">📊 不同确信程度</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-indigo-700">
                <strong>图15</strong> 所示为 α 取不同值时 Beta(α, α) 分布 PDF 图像。
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-indigo-50 rounded p-4">
                  <div className="font-bold text-indigo-800 mb-2 text-sm">图15(a-b): α &le; 1</div>
                  <div className="text-xs text-indigo-700">
                    • Beta(0.5, 0.5)：U形<br/>
                    • Beta(1, 1)：平坦<br/>
                    • 特殊分布形状<br/>
                    • 无信息或极端
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">图15(c-d): 1 &lt; α &le; 4</div>
                  <div className="text-xs text-blue-700">
                    • Beta(2, 2)<br/>
                    • Beta(4, 4)<br/>
                    • 开始凸起<br/>
                    • 确信度较低
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">图15(e-f): α &gt; 4</div>
                  <div className="text-xs text-purple-700">
                    • Beta(8, 8)<br/>
                    • Beta(16, 16)<br/>
                    • 分布细高<br/>
                    • 确信度高
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded p-4">
                <div className="font-bold text-indigo-800 mb-3 text-sm">Beta(α, α) 的性质</div>
                <div className="text-xs text-indigo-700 space-y-2">
                  <div className="grid md:grid-cols-3 gap-2">
                    <div className="bg-white rounded p-2">
                      <strong>对称性：</strong>图像对称
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>均值：</strong>1/2
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>众数：</strong>1/2
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>方差：</strong>1/(8α+4)
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>峰值：</strong>θ = 0.5
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>标准差：</strong>√[1/(8α+4)]
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-red-50 rounded p-4">
                  <div className="font-bold text-red-800 mb-2 text-sm">α &lt; 1</div>
                  <div className="text-xs text-red-700">
                    特别"清奇"观点<br/>
                    农场要么都是鸡<br/>
                    要么都是兔<br/>
                    两端概率高
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">α = 1</div>
                  <div className="text-xs text-green-700">
                    Uniform(0,1)<br/>
                    不持立场<br/>
                    无信息先验<br/>
                    Beta(1,1)
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">α &gt; 1</div>
                  <div className="text-xs text-purple-700">
                    确信比例1:1<br/>
                    α越大越确信<br/>
                    分布越细高<br/>
                    方差越小
                  </div>
                </div>
              </div>

              <div className="bg-indigo-100 rounded p-3 text-xs text-indigo-800">
                <strong>💡 图16观察：</strong>
                α 越大 Beta(α, α) 的<strong>方差越小</strong>，
                这意味着先验分布的图像<strong>越窄、越细高</strong>，
                这代表农夫对兔子比例为 50% 这个观点的<strong>确信度越高</strong>。
                本章后文会用 Beta 分布的<strong>标准差</strong>作为"确信程度"的度量，
                原因是标准差和众数、均值量纲一致。
              </div>

              <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                <strong>📌 本节模拟：</strong>
                参数 α 的取值分为 <strong>2</strong>、<strong>16</strong> 两种情况。
                α = 2 代表农夫认为兔子的比例大致 50%，但是确信度不高。
                α = 16 则对应农夫认为兔子的比例很可能 50%，但是绝不排除其他比例的可能性，确信度相对高很多。
              </div>
            </div>
          </div>

          {/* Likelihood and Normalization */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">🟢 似然与归一化</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700">
                和前文一致，给定 Θ = θ 条件下，X₁, X₂, ..., X<sub>n</sub> 服从 <strong>IID 的伯努利分布 Bernoulli(θ)</strong>。
              </div>

              <div className="bg-green-50 rounded p-4 space-y-2">
                <div className="font-mono text-xs">
                  f<sub>X<sub>i</sub>|Θ</sub>(x<sub>i</sub>|θ) = θ<sup>x<sub>i</sub></sup>(1-θ)<sup>1-x<sub>i</sub></sup>
                </div>
                <div className="text-xs text-center text-green-700">
                  公式(24)：伯努利分布
                </div>
              </div>

              <div className="bg-green-50 rounded p-4 space-y-2">
                <div className="font-mono text-xs">
                  f(x₁,...,x<sub>n</sub>|θ) = θ<sup>s</sup>(1-θ)<sup>n-s</sup>
                </div>
                <div className="text-xs text-center text-green-700">
                  公式(25)：似然函数
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">二项分布</div>
                  <div className="text-xs text-green-700">
                    • 公式(25)本质是二项分布<br/>
                    • 若干独立伯努利分布<br/>
                    • C<sub>ns</sub> 与 θ 无关<br/>
                    • 提供缩放作用
                  </div>
                </div>

                <div className="bg-emerald-50 rounded p-4">
                  <div className="font-bold text-emerald-800 mb-2 text-sm">两种视角</div>
                  <div className="text-xs text-emerald-700">
                    • 第5章：给定θ，计算n次中s次成功概率<br/>
                    • 本章：给定n次中s次成功，θ连续变化
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded p-4">
                <div className="font-bold text-green-800 mb-2 text-sm">归一化似然（公式27-29）</div>
                <div className="text-xs text-green-700 space-y-2">
                  <div>为了和先验分布、后验分布直接比较，需要归一化：</div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    f<sub>X|Θ</sub>(x|θ) = C<sub>ns</sub>·θ<sup>s</sup>(1-θ)<sup>n-s</sup> / ∫ C<sub>ns</sub>·θ<sup>s</sup>(1-θ)<sup>n-s</sup> dθ
                  </div>
                  <div>= (n+1) · C<sub>ns</sub> · θ<sup>s</sup>(1-θ)<sup>n-s</sup></div>
                  <div>这样似然函数曲线和横轴围成的面积也是 1。</div>
                </div>
              </div>

              <div className="bg-emerald-100 rounded p-3 text-xs text-emerald-800">
                <strong>💡 图17观察：</strong>
                图17(a) 所示为一组似然分布，其中 n = 20，曲线 s 的取值为 1~19 整数。
                θ 是在 (0,1) 区间上连续变化。
                图17(b) 所示为归一化后的似然分布。
              </div>
            </div>
          </div>

          {/* Likelihood as Beta Distribution */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">🔄 似然函数的Beta视角</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                换个视角，看到公式(25)这种形式，大家是否立刻想到，这不正是一个<strong>Beta分布</strong>！
                缺的就是归一化系数！
              </div>

              <div className="bg-blue-50 rounded p-4">
                <div className="font-bold text-blue-800 mb-2 text-sm">补齐归一化系数</div>
                <div className="font-mono text-xs bg-white rounded p-2 mb-2">
                  θ<sup>s</sup>(1-θ)<sup>n-s</sup> → θ<sup>(s+1)-1</sup>(1-θ)<sup>(n-s+1)-1</sup>
                </div>
                <div className="text-xs text-blue-700">
                  = Beta(s+1, n-s+1) 分布！（公式30）
                </div>
              </div>

              <div className="bg-cyan-50 rounded p-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">图18：MLE位置</div>
                <div className="text-xs text-cyan-700 space-y-1">
                  • 似然函数最大值位置：s/n<br/>
                  • 这就是MLE的解<br/>
                  • Beta(s+1, n-s+1) 的众数<br/>
                  • 众数 = (s+1-1)/(s+1+n-s+1-2) = s/n
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">似然 = 后验？</div>
                  <div className="text-xs text-blue-700">
                    • 回看公式(14)<br/>
                    • 20.3节后验：Beta(s+1, n-s+1)<br/>
                    • 相当于"不持立场"<br/>
                    • 一切以客观样本为准
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">包含关系</div>
                  <div className="text-xs text-cyan-700">
                    • 贝叶斯推断"包含了"频率推断<br/>
                    • MLE 是 MAP 的特例<br/>
                    • 特例：无信息先验<br/>
                    • 统一框架
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Prior vs Likelihood vs Posterior */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">⚖️ 先验 vs 似然 vs 后验</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-amber-700">
                <strong>图19/20</strong> 对比先验分布 Beta(α, α)、似然分布 Beta(s+1, n-s+1)、后验分布 Beta(s+α, n-s+α)。
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-pink-50 rounded p-4">
                  <div className="font-bold text-pink-800 mb-2 text-sm">先验 Beta(α,α)</div>
                  <div className="text-xs text-pink-700">
                    • 粉色曲线<br/>
                    • 峰值：θ = 1/2<br/>
                    • α越大越细高<br/>
                    • 主观经验
                  </div>
                </div>

                <div className="bg-gray-50 rounded p-4">
                  <div className="font-bold text-gray-800 mb-2 text-sm">似然 Beta(s+1,n-s+1)</div>
                  <div className="text-xs text-gray-700">
                    • 灰色曲线<br/>
                    • 峰值：MLE = s/n<br/>
                    • 只看数据<br/>
                    • 频率派
                  </div>
                </div>

                <div className="bg-indigo-50 rounded p-4">
                  <div className="font-bold text-indigo-800 mb-2 text-sm">后验 Beta(s+α,n-s+α)</div>
                  <div className="text-xs text-indigo-700">
                    • 蓝/紫色曲线<br/>
                    • 峰值：MAP<br/>
                    • 融合先验和数据<br/>
                    • 贝叶斯派
                  </div>
                </div>
              </div>

              <div className="bg-amber-100 rounded p-3 text-xs text-amber-800">
                <strong>🎯 直觉启示：</strong>
                比较这三个分布，直觉告诉我们后验分布 Beta(s+α, n-s+α) 好像是
                先验分布 Beta(α, α)、似然分布 Beta(s+1, n-s+1) 的某种<strong>"糅合"</strong>！
                本章最后会继续这个思路探讨贝叶斯推断。
              </div>
            </div>
          </div>

          {/* 革命性交互组件：贝叶斯混合可视化器 */}
          <BayesianBlendVisualizer />

          {/* Posterior Derivation */}
          <div className="mt-10 bg-gradient-to-r from-red-50 to-rose-50 rounded-xl p-6 border-2 border-red-300">
            <h3 className="text-lg font-bold text-red-800 mb-4">🔴 后验推导</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-red-700">
                完整推导后验分布 Beta(s+α, n-s+α)。
              </div>

              <div className="bg-red-50 rounded p-4 space-y-3">
                <div>
                  <div className="font-bold text-red-800 text-sm mb-2">联合分布（公式32）</div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    f(x₁,...,x<sub>n</sub>,θ) = θ<sup>s</sup>(1-θ)<sup>n-s</sup> · θ<sup>α-1</sup>(1-θ)<sup>α-1</sup> / B(α,α)
                  </div>
                  <div className="font-mono text-xs bg-white rounded p-2 mt-1">
                    = θ<sup>s+α-1</sup>(1-θ)<sup>n-s+α-1</sup> / B(α,α)
                  </div>
                </div>

                <div>
                  <div className="font-bold text-red-800 text-sm mb-2">证据因子（公式33）</div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    f(x₁,...,x<sub>n</sub>) = ∫ θ<sup>s+α-1</sup>(1-θ)<sup>n-s+α-1</sup> dθ / B(α,α)
                  </div>
                  <div className="text-xs text-red-700 mt-1">
                    这个积分非常复杂！幸运的是，我们实际上"避开"了这个复杂积分。
                  </div>
                </div>

                <div>
                  <div className="font-bold text-red-800 text-sm mb-2">后验分布（公式34）</div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    f<sub>Θ|X</sub>(θ|x) = 联合 / 证据 = Beta(s+α, n-s+α)
                  </div>
                </div>
              </div>

              <div className="bg-red-100 rounded p-3 text-xs text-red-800">
                <strong>⚠️ 重要说明：</strong>
                并不是所有情况都存在积分的<strong>闭式解 (closed form solution)</strong>，
                也叫<strong>解析解 (analytical solution)</strong>。
                本书第22章将介绍<strong>蒙特卡洛模拟方式</strong>近似获得后验分布。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 20.4 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">Beta先验</div>
                <div className="text-xs text-slate-600">
                  • Beta(α, α) 对称<br/>
                  • 均值、众数：0.5<br/>
                  • 方差：1/(8α+4)<br/>
                  • α↑ → 确信度↑<br/>
                  • 图15、图16
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">似然归一化</div>
                <div className="text-xs text-slate-600">
                  • 公式(24-29)<br/>
                  • 归一化为Beta分布<br/>
                  • Beta(s+1, n-s+1)<br/>
                  • MLE = s/n<br/>
                  • 图17、图18
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-red-700 mb-2">后验糅合</div>
                <div className="text-xs text-slate-600">
                  • Beta(s+α, n-s+α)<br/>
                  • 先验+似然→后验<br/>
                  • 公式(32-34)<br/>
                  • 避开复杂积分<br/>
                  • 图19、图20
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-purple-700">
                • <strong>确信程度</strong>：α 控制先验的确信度，α越大方差越小越确信<br/>
                • <strong>Beta族</strong>：先验、似然、后验都是Beta分布，共轭先验<br/>
                • <strong>归一化</strong>：似然函数归一化后也是Beta分布<br/>
                • <strong>MLE特例</strong>：似然=后验(无信息先验)，MLE是MAP特例<br/>
                • <strong>分布糅合</strong>：后验是先验和似然的"糅合"<br/>
                • <strong>权重平衡</strong>：α控制先验权重，n控制数据权重<br/>
                • <strong>解析解</strong>：利用Beta函数性质避开复杂积分
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
          <span className="text-purple-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
        </div>

        {/* Section 20.5 */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl font-bold text-lg">
              20.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">走地鸡兔：更一般的情况</h2>
              <p className="text-slate-500">General Case with Beta(α, β) Prior</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              有了前文的两个例子，下面我们看一下<strong>更为一般的情况</strong>。
            </p>
          </div>

          {/* Interactive Component */}
          <GeneralBetaPriorPlay />

          {/* Prior: Beta(α, β) */}
          <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
            <h3 className="text-lg font-bold text-amber-800 mb-4">🔵 先验：Beta(α, β)</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-amber-700">
                选用 <strong>Beta(α, β)</strong> 作为先验分布，其中 α 和 β <strong>不一定相等</strong>。
              </div>

              <div className="bg-amber-50 rounded p-4">
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>Θ</sub>(θ) = θ<sup>α-1</sup>(1-θ)<sup>β-1</sup> / B(α,β)
                </div>
                <div className="text-xs text-center text-amber-700">
                  公式(38)：Beta(α, β) 概率密度函数
                </div>
              </div>

              <div className="bg-orange-50 rounded p-4">
                <div className="font-bold text-orange-800 mb-2 text-sm">先验分布的众数（公式39）</div>
                <div className="font-mono text-center text-sm mb-2">
                  众数 = (α-1) / (α+β-2), 当 α, β &gt; 1
                </div>
                <div className="text-xs text-orange-700 text-center">
                  通过调节α和β的关系，可以让众数位于任意期望位置
                </div>
              </div>
            </div>
          </div>

          {/* Ratio 1/3 Case */}
          <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
            <h3 className="text-lg font-bold text-blue-800 mb-4">📊 其他比例：兔子比例 = 1/3</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-blue-700">
                举个例子，假设农夫认为兔子比例为 <strong>1/3</strong>。
              </div>

              <div className="bg-blue-50 rounded p-4 space-y-2">
                <div className="font-mono text-xs bg-white rounded p-2">
                  (α-1) / (α+β-2) = 1/3
                </div>
                <div className="text-center text-blue-400">⇓</div>
                <div className="font-mono text-xs bg-white rounded p-2">
                  β = 2α - 1
                </div>
                <div className="text-xs text-center text-blue-700 border-t border-blue-200 pt-2 mt-2">
                  公式(40-41)：α 和 β 的关系
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">图28：不同参数</div>
                  <div className="text-xs text-blue-700 space-y-1">
                    • Beta(2, 3)<br/>
                    • Beta(3, 5)<br/>
                    • Beta(4, 7)<br/>
                    • Beta(8, 15)<br/>
                    • Beta(12, 23)<br/>
                    • Beta(16, 31)
                  </div>
                </div>

                <div className="bg-cyan-50 rounded p-4">
                  <div className="font-bold text-cyan-800 mb-2 text-sm">共同特点</div>
                  <div className="text-xs text-cyan-700 space-y-1">
                    • 众数都是 1/3<br/>
                    • 满足 β = 2α - 1<br/>
                    • α越大，分布越细高<br/>
                    • 确信度逐渐提高<br/>
                    • 标准差越来越小
                  </div>
                </div>
              </div>

              <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                <strong>💡 图28观察：</strong>
                这些图像有一个共同特点，<strong>众数都是 1/3</strong>。
                通过调节α的大小（同时保持β = 2α - 1），可以控制对1/3这个比例的确信程度。
              </div>
            </div>
          </div>

          {/* Ratio 1/4 Case */}
          <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
            <h3 className="text-lg font-bold text-green-800 mb-4">📊 其他比例：兔子比例 = 1/4</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-green-700">
                如果农夫认为兔子比例为 <strong>1/4</strong>。
              </div>

              <div className="bg-green-50 rounded p-4 space-y-2">
                <div className="font-mono text-xs bg-white rounded p-2">
                  (α-1) / (α+β-2) = 1/4
                </div>
                <div className="text-center text-green-400">⇓</div>
                <div className="font-mono text-xs bg-white rounded p-2">
                  β = 3α - 2
                </div>
                <div className="text-xs text-center text-green-700 border-t border-green-200 pt-2 mt-2">
                  公式(42-43)：α 和 β 的关系
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">图29：不同参数</div>
                  <div className="text-xs text-green-700 space-y-1">
                    • Beta(2, 4)<br/>
                    • Beta(3, 7)<br/>
                    • Beta(4, 10)<br/>
                    • Beta(8, 22)<br/>
                    • Beta(12, 34)<br/>
                    • Beta(16, 46)
                  </div>
                </div>

                <div className="bg-emerald-50 rounded p-4">
                  <div className="font-bold text-emerald-800 mb-2 text-sm">共同特点</div>
                  <div className="text-xs text-emerald-700 space-y-1">
                    • 众数都是 1/4<br/>
                    • 满足 β = 3α - 2<br/>
                    • α越大，分布越细高<br/>
                    • 确信度逐渐提高<br/>
                    • "信念"增强
                  </div>
                </div>
              </div>

              <div className="bg-green-100 rounded p-3 text-xs text-green-800">
                <strong>💡 图29观察：</strong>
                满足上式条件下，当 α 不断增大，兔子的比例虽然还是 1/4，
                但是如图29所示，先验分布变得<strong>越发细高</strong>，
                这代表着<strong>确信程度提高，"信念"增强</strong>。
              </div>
            </div>
          </div>

          {/* General Pattern */}
          <div className="mt-10 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300">
            <h3 className="text-lg font-bold text-purple-800 mb-4">🎯 一般规律</h3>
            
            <div className="bg-white rounded-xl p-5 space-y-4">
              <div className="text-sm text-purple-700">
                通过 Beta(α, β) 的灵活性，我们可以表达各种先验信念。
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">对称情况</div>
                  <div className="text-xs text-purple-700">
                    • α = β<br/>
                    • 众数 = 0.5<br/>
                    • 关于 θ=0.5 对称<br/>
                    • 认为鸡兔各半
                  </div>
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-bold text-blue-800 mb-2 text-sm">众数 = 1/3</div>
                  <div className="text-xs text-blue-700">
                    • β = 2α - 1<br/>
                    • 认为兔子占1/3<br/>
                    • 偏左分布<br/>
                    • α控制确信度
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">众数 = 1/4</div>
                  <div className="text-xs text-green-700">
                    • β = 3α - 2<br/>
                    • 认为兔子占1/4<br/>
                    • 更偏左分布<br/>
                    • α控制确信度
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">任意比例 r</div>
                <div className="text-xs text-purple-700 space-y-2">
                  <div>假设农夫认为兔子比例为 r（0 &lt; r &lt; 1）：</div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    (α-1) / (α+β-2) = r
                  </div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    ⇒ β = [(1-r)·(α-1) / r] + 1
                  </div>
                  <div>通过这个关系，可以构造任意众数位置的先验分布！</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-pink-50 rounded p-4">
                  <div className="font-bold text-pink-800 mb-2 text-sm">众数位置</div>
                  <div className="text-xs text-pink-700">
                    • 由 α 和 β 的比例决定<br/>
                    • α &gt; β：众数偏右<br/>
                    • α &lt; β：众数偏左<br/>
                    • α = β：众数居中
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-bold text-purple-800 mb-2 text-sm">确信程度</div>
                  <div className="text-xs text-purple-700">
                    • 由 α+β 的大小决定<br/>
                    • α+β 越大越确信<br/>
                    • 分布越细高<br/>
                    • 方差越小
                  </div>
                </div>
              </div>

              <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                <strong>🎯 核心洞察：</strong>
                Beta(α, β) 提供了极大的灵活性：
                通过调节<strong>α和β的比例</strong>控制众数位置（先验信念的中心），
                通过调节<strong>α+β的大小</strong>控制确信程度（先验信念的强度）。
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">🎯 20.5 关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-amber-700 mb-2">一般形式</div>
                <div className="text-xs text-slate-600">
                  • Beta(α, β) α≠β<br/>
                  • 公式(38)<br/>
                  • 众数公式(39)<br/>
                  • 灵活表达先验<br/>
                  • 两个自由度
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-blue-700 mb-2">特定比例</div>
                <div className="text-xs text-slate-600">
                  • 众数=1/3: β=2α-1<br/>
                  • 众数=1/4: β=3α-2<br/>
                  • 图28、图29<br/>
                  • 公式(40-43)<br/>
                  • α控制确信度
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-medium text-purple-700 mb-2">两个维度</div>
                <div className="text-xs text-slate-600">
                  • α/β：众数位置<br/>
                  • α+β：确信程度<br/>
                  • 位置+强度<br/>
                  • 完全可控<br/>
                  • 灵活先验
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg p-4">
              <div className="font-bold text-amber-800 mb-2 text-sm">💡 核心洞察</div>
              <div className="text-xs text-amber-700">
                • <strong>一般形式</strong>：Beta(α,β)不要求α=β，提供更大灵活性<br/>
                • <strong>众数控制</strong>：通过α和β的关系控制先验信念的中心位置<br/>
                • <strong>确信控制</strong>：通过α+β的大小控制先验信念的强度<br/>
                • <strong>任意比例</strong>：可以构造任意众数位置的先验分布<br/>
                • <strong>图28-29</strong>：具体展示了众数=1/3和1/4的多组参数<br/>
                • <strong>两个维度</strong>：位置（α/β）+ 强度（α+β）完全可控<br/>
                • <strong>实用性</strong>：可以精确表达领域专家的先验知识
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-slate-200">
          <Link href="/book5/ch19" className="flex items-center gap-2 text-purple-600 hover:text-purple-500 transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            第19章 深入贝叶斯分类
          </Link>
          <Link href="/book5/ch21" className="flex items-center gap-2 text-purple-600 hover:text-purple-500 transition">
            第21章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
