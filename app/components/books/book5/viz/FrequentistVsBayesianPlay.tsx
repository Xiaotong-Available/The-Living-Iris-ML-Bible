'use client';
import { useState } from 'react';

export default function FrequentistVsBayesianPlay() {
  const [activeTab, setActiveTab] = useState<'frequentist' | 'bayesian'>('frequentist');

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-slate-700">
          📊 统计推断：两大学派对比
        </h3>
        <p className="text-sm text-slate-500">Frequentist vs Bayesian Inference</p>
      </div>

      {/* Tab Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setActiveTab('frequentist')}
          className={`flex-1 px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'frequentist'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          🔵 频率学派
          <div className="text-xs mt-1 opacity-90">Frequentist</div>
        </button>
        <button
          onClick={() => setActiveTab('bayesian')}
          className={`flex-1 px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'bayesian'
              ? 'bg-purple-500 text-white shadow-lg'
              : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          🟣 贝叶斯学派
          <div className="text-xs mt-1 opacity-90">Bayesian</div>
        </button>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        {activeTab === 'frequentist' && (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h4 className="text-xl font-bold text-blue-700">频率学派推断</h4>
              <p className="text-sm text-blue-600 mt-1">Frequentist Inference</p>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">核心观点</div>
              <div className="text-sm text-blue-700 space-y-1">
                • <strong>参数固定但不可知</strong> — 真实参数是确定的常数<br/>
                • <strong>概率是频率</strong> — 事件概率是大量重复试验中频率的极限值<br/>
                • <strong>"上帝视角"</strong> — 真实参数就像上帝能看到的本质
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">关键特点</div>
              <div className="text-sm text-blue-700 space-y-2">
                <div className="bg-white rounded p-2">
                  <strong>1. 可重复性</strong><br/>
                  强调事件的可重复性和独立性
                </div>
                <div className="bg-white rounded p-2">
                  <strong>2. 仅用样本数据</strong><br/>
                  不考虑先验概率，只基于观测数据
                </div>
                <div className="bg-white rounded p-2">
                  <strong>3. 减小抽样误差</strong><br/>
                  通过增加样本量提高估计精度
                </div>
              </div>
            </div>

            <div className="bg-blue-100 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">主要工具</div>
              <div className="grid md:grid-cols-2 gap-2 text-xs">
                <div className="bg-white rounded p-2">
                  <strong className="text-blue-700">点估计</strong><br/>
                  最大似然估计 MLE
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-blue-700">区间估计</strong><br/>
                  置信区间 CI
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-blue-700">假设检验</strong><br/>
                  显著性检验、p值
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-blue-700">结论类型</strong><br/>
                  "真或假"、区间覆盖
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">📐 数学表达</div>
              <div className="text-sm text-blue-700 space-y-2">
                <div className="bg-white rounded p-3 font-mono text-center">
                  θ = 固定常数（不可知）
                </div>
                <div className="bg-white rounded p-3 font-mono text-center">
                  P(事件) = lim<sub>n→∞</sub> (频数/n)
                </div>
                <div className="bg-white rounded p-3 text-center text-xs">
                  样本数据来自参数θ产生的分布
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-500">
              <div className="text-xs text-blue-700">
                <strong>比喻：</strong>真实参数就像一个<strong>隐藏的宝箱</strong>，<br/>
                我们无法直接打开看，只能通过<strong>反复试验</strong>来猜测里面是什么。
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bayesian' && (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h4 className="text-xl font-bold text-purple-700">贝叶斯学派推断</h4>
              <p className="text-sm text-purple-600 mt-1">Bayesian Inference</p>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2">核心观点</div>
              <div className="text-sm text-purple-700 space-y-1">
                • <strong>参数也是随机变量</strong> — 参数本身服从概率分布<br/>
                • <strong>概率是信念</strong> — 表达对不确定性的主观判断<br/>
                • <strong>所有参数都可能</strong> — 只是概率有大有小
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2">关键特点</div>
              <div className="text-sm text-purple-700 space-y-2">
                <div className="bg-white rounded p-2">
                  <strong>1. 结合先验知识</strong><br/>
                  整合过去的经验和当前数据
                </div>
                <div className="bg-white rounded p-2">
                  <strong>2. 参数有分布</strong><br/>
                  先验分布 → 后验分布
                </div>
                <div className="bg-white rounded p-2">
                  <strong>3. 贝叶斯定理</strong><br/>
                  P(θ|数据) ∝ P(数据|θ) × P(θ)
                </div>
              </div>
            </div>

            <div className="bg-purple-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2">主要工具</div>
              <div className="grid md:grid-cols-2 gap-2 text-xs">
                <div className="bg-white rounded p-2">
                  <strong className="text-purple-700">先验分布</strong><br/>
                  Prior Distribution
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-purple-700">后验分布</strong><br/>
                  Posterior Distribution
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-purple-700">MAP估计</strong><br/>
                  最大后验概率估计
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-purple-700">MCMC</strong><br/>
                  蒙特卡洛模拟
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2">📐 数学表达</div>
              <div className="text-sm text-purple-700 space-y-2">
                <div className="bg-white rounded p-3 font-mono text-center">
                  θ ~ 某种概率分布
                </div>
                <div className="bg-white rounded p-3 font-mono text-center text-xs">
                  后验 = (似然 × 先验) / 证据
                </div>
                <div className="bg-white rounded p-3 font-mono text-center text-xs">
                  P(θ|X) = P(X|θ)P(θ) / P(X)
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-3 border-l-4 border-purple-500">
              <div className="text-xs text-purple-700">
                <strong>比喻：</strong>真实参数就像一个<strong>概率云</strong>，<br/>
                我们根据<strong>先验知识和新证据</strong>不断更新对它的认知。
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Comparison Table */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-sm">
        <h4 className="text-lg font-bold text-slate-700 mb-4 text-center">⚖️ 两大学派对比</h4>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="px-4 py-2 text-left font-semibold text-slate-700">对比维度</th>
                <th className="px-4 py-2 text-left font-semibold text-blue-700">频率学派</th>
                <th className="px-4 py-2 text-left font-semibold text-purple-700">贝叶斯学派</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">参数性质</td>
                <td className="px-4 py-3 text-blue-700">固定但不可知的常数</td>
                <td className="px-4 py-3 text-purple-700">随机变量，有分布</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">概率含义</td>
                <td className="px-4 py-3 text-blue-700">频率的极限</td>
                <td className="px-4 py-3 text-purple-700">信念程度</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">信息来源</td>
                <td className="px-4 py-3 text-blue-700">仅样本数据</td>
                <td className="px-4 py-3 text-purple-700">先验知识+样本数据</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">主要方法</td>
                <td className="px-4 py-3 text-blue-700">MLE、置信区间、假设检验</td>
                <td className="px-4 py-3 text-purple-700">先验、后验、MAP、MCMC</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">结论形式</td>
                <td className="px-4 py-3 text-blue-700">"真或假"、区间覆盖</td>
                <td className="px-4 py-3 text-purple-700">后验概率分布</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">主观性</td>
                <td className="px-4 py-3 text-blue-700">客观，不考虑先验</td>
                <td className="px-4 py-3 text-purple-700">整合主观先验</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">样本量大时</td>
                <td className="px-4 py-3 text-green-600 font-medium" colSpan={2}>
                  殊途同归！结果趋于一致
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
          <div className="font-bold text-blue-800 mb-2 text-sm">💡 频率派优势</div>
          <div className="text-xs text-blue-700 space-y-1">
            • 客观性强，无主观先验<br/>
            • 方法成熟，应用广泛<br/>
            • 可重复性验证<br/>
            • 易于理解和实施
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-200">
          <div className="font-bold text-purple-800 mb-2 text-sm">💡 贝叶斯优势</div>
          <div className="text-xs text-purple-700 space-y-1">
            • 整合多源信息<br/>
            • 小样本也能推断<br/>
            • 不确定性量化完整<br/>
            • 机器学习应用广泛
          </div>
        </div>
      </div>

      {/* Book's Perspective */}
      <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-l-4 border-amber-400">
        <div className="flex items-start gap-3">
          <span className="text-2xl">📚</span>
          <div>
            <div className="font-bold text-amber-800 mb-2">本书观点</div>
            <div className="text-sm text-amber-700">
              和常见的概率统计教材不同，本书<strong>"厚"贝叶斯学派，"薄"频率学派</strong>。<br/>
              • 本章和下一章简要介绍频率学派工具<br/>
              • 下一个板块用<strong>五章内容</strong>专门介绍贝叶斯学派<br/>
              • 机器学习中贝叶斯统计应用越来越广泛<br/>
              • 贝叶斯能整合主观、客观信息，这是频率派做不到的
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
