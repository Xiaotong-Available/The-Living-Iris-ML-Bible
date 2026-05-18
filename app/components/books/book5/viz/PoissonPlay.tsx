'use client';
import { useState, useMemo } from 'react';

// Poisson PMF: P(X=k) = (λ^k * e^(-λ)) / k!
const poissonPMF = (k: number, lambda: number): number => {
  if (k < 0 || !Number.isInteger(k)) return 0;
  let factorial = 1;
  for (let i = 2; i <= k; i++) factorial *= i;
  return Math.pow(lambda, k) * Math.exp(-lambda) / factorial;
};

// Poisson CDF
const poissonCDF = (k: number, lambda: number): number => {
  let sum = 0;
  for (let i = 0; i <= k; i++) {
    sum += poissonPMF(i, lambda);
  }
  return sum;
};

export default function PoissonPlay() {
  const [lambda, setLambda] = useState(4);
  const [showCDF, setShowCDF] = useState(false);

  const maxX = Math.max(20, Math.ceil(lambda * 3));
  const xValues = useMemo(() => Array.from({ length: maxX + 1 }, (_, i) => i), [maxX]);
  const pmfValues = useMemo(() => xValues.map(x => poissonPMF(x, lambda)), [xValues, lambda]);
  const cdfValues = useMemo(() => xValues.map(x => poissonCDF(x, lambda)), [xValues, lambda]);
  const maxPmf = Math.max(...pmfValues);

  // Expected value and variance (both equal to λ)
  const expectation = lambda;
  const variance = lambda;
  const std = Math.sqrt(variance);

  // SVG dimensions
  const width = 420, height = 200;
  const margin = { top: 30, right: 25, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const displayX = xValues.filter(x => x <= Math.ceil(lambda * 2.5 + 5));
  const barWidth = Math.min(chartW / displayX.length * 0.7, 20);
  const getX = (i: number) => margin.left + (i + 0.5) * (chartW / displayX.length);
  const getY = (p: number) => margin.top + chartH - (p / (showCDF ? 1 : maxPmf)) * chartH * 0.9;

  // Application examples
  const examples = [
    { name: '商店客流', icon: '🏪', desc: '每小时进店人数', lambda: 5 },
    { name: '网站访问', icon: '💻', desc: '每分钟请求数', lambda: 10 },
    { name: '设备故障', icon: '⚙️', desc: '每月故障次数', lambda: 2 },
    { name: '交通事故', icon: '🚗', desc: '每天事故数', lambda: 3 },
  ];

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">⏱️ 泊松分布可视化</h3>
        <p className="text-sm text-slate-500">在一定时间/空间内随机事件发生的次数</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">参数 λ (平均发生率)</div>
            <input
              type="range"
              min={0.5}
              max={15}
              step={0.5}
              value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center font-mono text-lg text-amber-600 font-bold">
              λ = {lambda}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">显示模式</div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowCDF(false)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  !showCDF ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                PMF
              </button>
              <button
                onClick={() => setShowCDF(true)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  showCDF ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                CDF
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">统计量</div>
            <div className="text-xs text-amber-700 space-y-1 font-mono">
              <div>X ~ Poisson({lambda})</div>
              <div>E[X] = λ = {expectation}</div>
              <div>var(X) = λ = {variance}</div>
              <div>σ(X) = √λ = {std.toFixed(3)}</div>
            </div>
            <div className="mt-2 text-xs text-amber-600">
              ⭐ 均值 = 方差 = λ
            </div>
          </div>

          {/* Quick examples */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">应用场景</div>
            <div className="space-y-1">
              {examples.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => setLambda(ex.lambda)}
                  className={`w-full text-left px-2 py-1.5 text-xs rounded flex items-center gap-2 ${
                    lambda === ex.lambda ? 'bg-amber-100' : 'bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <span>{ex.icon}</span>
                  <span className="flex-1">{ex.name}</span>
                  <span className="text-amber-600">λ={ex.lambda}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              泊松分布 {showCDF ? 'CDF' : 'PMF'}: X ~ Poisson({lambda})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[0, 0.25, 0.5, 0.75, 1].map(t => (
                <g key={t}>
                  <line 
                    x1={margin.left} 
                    y1={margin.top + chartH * (1 - t * 0.9)} 
                    x2={width - margin.right} 
                    y2={margin.top + chartH * (1 - t * 0.9)}
                    stroke="#e2e8f0" 
                    strokeDasharray="2,2" 
                  />
                  <text 
                    x={margin.left - 5} 
                    y={margin.top + chartH * (1 - t * 0.9) + 4} 
                    textAnchor="end" 
                    fontSize="8" 
                    fill="#64748b"
                  >
                    {showCDF ? t.toFixed(1) : (t * maxPmf).toFixed(2)}
                  </text>
                </g>
              ))}

              {/* Expected value line */}
              {!showCDF && (
                <>
                  <line
                    x1={getX(expectation)}
                    y1={margin.top}
                    x2={getX(expectation)}
                    y2={margin.top + chartH}
                    stroke="#f59e0b"
                    strokeWidth={2}
                    strokeDasharray="4,2"
                  />
                  <text x={getX(expectation)} y={margin.top - 5} textAnchor="middle" fontSize="9" fill="#f59e0b">
                    E[X]=λ={lambda}
                  </text>
                </>
              )}

              {/* Bars/Lines */}
              {displayX.map((x, i) => {
                const value = showCDF ? cdfValues[x] : pmfValues[x];
                return (
                  <g key={x}>
                    {showCDF ? (
                      <>
                        {i > 0 && (
                          <line
                            x1={getX(i - 1)}
                            y1={getY(cdfValues[displayX[i - 1]])}
                            x2={getX(i)}
                            y2={getY(cdfValues[displayX[i - 1]])}
                            stroke="#f97316"
                            strokeWidth={2}
                          />
                        )}
                        <circle
                          cx={getX(i)}
                          cy={getY(value)}
                          r={4}
                          fill="#f97316"
                        />
                      </>
                    ) : (
                      <>
                        <line
                          x1={getX(i)}
                          y1={getY(0)}
                          x2={getX(i)}
                          y2={getY(value)}
                          stroke="#f59e0b"
                          strokeWidth={2}
                        />
                        <circle
                          cx={getX(i)}
                          cy={getY(value)}
                          r={4}
                          fill="#f59e0b"
                        />
                      </>
                    )}
                    {displayX.length <= 25 && (
                      <text x={getX(i)} y={getY(0) + 12} textAnchor="middle" fontSize="8" fill="#374151">
                        {x}
                      </text>
                    )}
                  </g>
                );
              })}

              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="10" fill="#374151">
                x (事件发生次数)
              </text>
            </svg>

            <div className="text-center text-xs text-slate-500 mt-1">
              {showCDF 
                ? `P(X ≤ ${Math.floor(lambda)}) = ${poissonCDF(Math.floor(lambda), lambda).toFixed(4)}`
                : `Σ p(x) ≈ ${pmfValues.slice(0, maxX).reduce((a, b) => a + b, 0).toFixed(4)} → 1`
              }
            </div>
          </div>

          {/* Key insight */}
          <div className="bg-orange-50 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-800 mb-2">🔗 与二项分布的关系</div>
            <div className="text-xs text-orange-700">
              当二项分布 B(n, p) 中 <strong>n → ∞</strong>，<strong>p → 0</strong>，
              但 <strong>np = λ 保持有限</strong>时，二项分布趋近于泊松分布 Poisson(λ)。
            </div>
          </div>

          {/* Formula */}
          <div className="bg-amber-50 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">PMF 公式</div>
            <div className="font-mono text-amber-700 text-center">
              p(x) = (λ<sup>x</sup> · e<sup>-λ</sup>) / x!
            </div>
            <div className="text-xs text-amber-600 mt-2 text-center">
              x = 0, 1, 2, 3, ...（可取任意非负整数）
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>泊松分布</strong>描述单位时间/空间内<strong>随机事件发生次数</strong>的概率。
        最重要的特点是<strong>均值 = 方差 = λ</strong>，只由一个参数确定全部形态。
      </div>
    </div>
  );
}
