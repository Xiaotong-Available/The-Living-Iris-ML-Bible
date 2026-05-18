'use client';
import { useState, useMemo } from 'react';

export default function BernoulliPlay() {
  const [p, setP] = useState(0.6);
  const [trials, setTrials] = useState<number[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  // Bernoulli PMF
  const pmf = [1 - p, p]; // [P(X=0), P(X=1)]

  // Expected value and variance
  const expectation = p;
  const variance = p * (1 - p);

  // Simulate trials
  const simulateTrial = () => {
    const result = Math.random() < p ? 1 : 0;
    setTrials(prev => [...prev.slice(-29), result]);
  };

  const runMultipleTrials = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTrials([]);
    for (let i = 0; i < 30; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
      const result = Math.random() < p ? 1 : 0;
      setTrials(prev => [...prev, result]);
    }
    setIsAnimating(false);
  };

  // Trial statistics
  const successCount = trials.filter(t => t === 1).length;
  const failCount = trials.filter(t => t === 0).length;
  const empiricalP = trials.length > 0 ? successCount / trials.length : 0;

  // SVG dimensions
  const width = 200, height = 150;
  const margin = { top: 25, right: 20, bottom: 35, left: 45 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const barWidth = chartW / 4;
  const getX = (i: number) => margin.left + chartW / 4 + i * chartW / 2;
  const getY = (prob: number) => margin.top + chartH - prob * chartH;

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🪙 伯努利分布可视化</h3>
        <p className="text-sm text-slate-500">非黑即白：只有成功/失败两种结果</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">成功概率 p</div>
            <input
              type="range"
              min={0.1}
              max={0.9}
              step={0.1}
              value={p}
              onChange={(e) => setP(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>失败: {(1-p).toFixed(1)}</span>
              <span className="font-mono text-green-600 font-bold">p = {p.toFixed(1)}</span>
              <span>成功: {p.toFixed(1)}</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">模拟抛硬币</div>
            <div className="space-y-2">
              <button
                onClick={simulateTrial}
                disabled={isAnimating}
                className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 transition"
              >
                🪙 抛一次
              </button>
              <button
                onClick={runMultipleTrials}
                disabled={isAnimating}
                className="w-full px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 disabled:opacity-50 transition"
              >
                {isAnimating ? '模拟中...' : '🎲 连续抛30次'}
              </button>
              <button
                onClick={() => setTrials([])}
                disabled={isAnimating}
                className="w-full px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 disabled:opacity-50 transition"
              >
                🔄 重置
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-sm font-medium text-green-800 mb-2">理论值</div>
            <div className="text-xs text-green-700 space-y-1 font-mono">
              <div>E[X] = p = {expectation.toFixed(2)}</div>
              <div>var(X) = p(1-p) = {variance.toFixed(3)}</div>
            </div>
          </div>

          {trials.length > 0 && (
            <div className="bg-amber-100 rounded-lg p-4">
              <div className="text-sm font-medium text-amber-800 mb-2">实验结果</div>
              <div className="text-xs text-amber-700 space-y-1">
                <div>总次数: {trials.length}</div>
                <div>成功(1): {successCount} ({(successCount/trials.length*100).toFixed(0)}%)</div>
                <div>失败(0): {failCount} ({(failCount/trials.length*100).toFixed(0)}%)</div>
                <div className="font-mono">经验概率: {empiricalP.toFixed(3)}</div>
              </div>
            </div>
          )}
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 space-y-4">
          {/* PMF Chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              伯努利分布 PMF: X ~ Bernoulli({p})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-xs mx-auto">
              {/* Grid */}
              {[0, 0.25, 0.5, 0.75, 1].map(t => (
                <g key={t}>
                  <line 
                    x1={margin.left} 
                    y1={getY(t)} 
                    x2={width - margin.right} 
                    y2={getY(t)}
                    stroke="#e2e8f0" 
                    strokeDasharray="2,2" 
                  />
                  <text x={margin.left - 5} y={getY(t) + 4} textAnchor="end" fontSize="9" fill="#64748b">
                    {t.toFixed(1)}
                  </text>
                </g>
              ))}

              {/* Bars */}
              {pmf.map((prob, i) => (
                <g key={i}>
                  <line
                    x1={getX(i)}
                    y1={getY(0)}
                    x2={getX(i)}
                    y2={getY(prob)}
                    stroke={i === 1 ? '#10b981' : '#ef4444'}
                    strokeWidth={3}
                  />
                  <circle
                    cx={getX(i)}
                    cy={getY(prob)}
                    r={6}
                    fill={i === 1 ? '#10b981' : '#ef4444'}
                  />
                  <text x={getX(i)} y={getY(0) + 15} textAnchor="middle" fontSize="11" fill="#374151">
                    {i}
                  </text>
                  <text x={getX(i)} y={getY(prob) - 10} textAnchor="middle" fontSize="10" fill={i === 1 ? '#059669' : '#dc2626'}>
                    {prob.toFixed(2)}
                  </text>
                </g>
              ))}

              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">
                x
              </text>
            </svg>
          </div>

          {/* Trial visualization */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">实验记录</div>
            <div className="flex flex-wrap gap-1">
              {trials.length === 0 ? (
                <span className="text-xs text-slate-400">点击按钮开始模拟...</span>
              ) : (
                trials.map((t, i) => (
                  <div
                    key={i}
                    className={`w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold ${
                      t === 1 ? 'bg-green-500' : 'bg-red-400'
                    }`}
                  >
                    {t}
                  </div>
                ))
              )}
            </div>
            {trials.length > 0 && (
              <div className="mt-2 text-xs text-slate-500">
                🟢 成功(1) = {successCount} | 🔴 失败(0) = {failCount}
              </div>
            )}
          </div>

          {/* Sampling explanation */}
          <div className="bg-emerald-50 rounded-lg p-4">
            <div className="text-sm font-medium text-emerald-800 mb-2">🐰 抽样视角</div>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex gap-1 flex-wrap">
                  {Array(6).fill(0).map((_, i) => (
                    <span key={i} className="text-lg">🐰</span>
                  ))}
                  {Array(4).fill(0).map((_, i) => (
                    <span key={i} className="text-lg">🐔</span>
                  ))}
                </div>
                <div className="text-xs text-emerald-700 mt-1">
                  10只动物：6兔子、4只鸡
                </div>
              </div>
              <div className="text-xs text-emerald-600">
                <div>P(🐰) = 0.6</div>
                <div>P(🐔) = 0.4</div>
                <div className="mt-1 text-emerald-500">放回抽样</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>伯努利分布</strong>描述单次试验只有两种对立结果（成功/失败）的情况。
        参数只有 <strong>p</strong>（成功概率），是二项分布的基础。
      </div>
    </div>
  );
}
