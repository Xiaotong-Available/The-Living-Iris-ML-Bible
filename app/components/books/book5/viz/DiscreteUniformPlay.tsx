'use client';
import { useState, useMemo } from 'react';

export default function DiscreteUniformPlay() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(6);
  const [showPiDigits, setShowPiDigits] = useState(false);

  // Discrete uniform PMF
  const xValues = useMemo(() => 
    Array.from({ length: b - a + 1 }, (_, i) => a + i),
    [a, b]
  );
  
  const prob = 1 / (b - a + 1);
  const pmfValues = xValues.map(() => prob);

  // Expected value and variance
  const expectation = (a + b) / 2;
  const variance = ((b - a + 1) ** 2 - 1) / 12;
  const std = Math.sqrt(variance);

  // Pi digits simulation (first 100 digits)
  const piDigits = "1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679";
  const digitCounts = useMemo(() => {
    const counts = Array(10).fill(0);
    for (const d of piDigits) {
      counts[parseInt(d)]++;
    }
    return counts;
  }, []);
  const totalDigits = piDigits.length;

  // SVG dimensions
  const width = 360, height = 180;
  const margin = { top: 25, right: 20, bottom: 35, left: 45 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const displayValues = showPiDigits ? Array.from({ length: 10 }, (_, i) => i) : xValues;
  const displayPmf = showPiDigits ? digitCounts.map(c => c / totalDigits) : pmfValues;
  const maxP = Math.max(...displayPmf);

  const barWidth = chartW / displayValues.length * 0.6;
  const getX = (i: number) => margin.left + (i + 0.5) * (chartW / displayValues.length);
  const getY = (p: number) => margin.top + chartH - (p / maxP) * chartH * 0.9;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎲 离散均匀分布可视化</h3>
        <p className="text-sm text-slate-500">所有结果等概率，不分厚薄</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">模式选择</div>
            <div className="space-y-2">
              <button
                onClick={() => setShowPiDigits(false)}
                className={`w-full px-3 py-2 rounded-lg text-sm text-left transition ${
                  !showPiDigits
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <div className="font-medium">🎲 自定义区间</div>
                <div className={`text-xs ${!showPiDigits ? 'text-blue-100' : 'text-slate-400'}`}>
                  调整 a, b 参数
                </div>
              </button>
              <button
                onClick={() => setShowPiDigits(true)}
                className={`w-full px-3 py-2 rounded-lg text-sm text-left transition ${
                  showPiDigits
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <div className="font-medium">π 圆周率</div>
                <div className={`text-xs ${showPiDigits ? 'text-amber-100' : 'text-slate-400'}`}>
                  小数点后100位数字分布
                </div>
              </button>
            </div>
          </div>

          {!showPiDigits && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-3">参数设置</div>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-500">a (最小值): {a}</label>
                  <input
                    type="range"
                    min={1}
                    max={b - 1}
                    value={a}
                    onChange={(e) => setA(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500">b (最大值): {b}</label>
                  <input
                    type="range"
                    min={a + 1}
                    max={12}
                    value={b}
                    onChange={(e) => setB(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Statistics */}
          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-sm font-medium text-blue-800 mb-2">
              {showPiDigits ? 'π 统计量' : '统计量'}
            </div>
            <div className="text-xs text-blue-700 space-y-1 font-mono">
              {!showPiDigits ? (
                <>
                  <div>n = b - a + 1 = {b - a + 1}</div>
                  <div>p(x) = 1/n = {prob.toFixed(4)}</div>
                  <div>E[X] = (a+b)/2 = {expectation.toFixed(2)}</div>
                  <div>var(X) = {variance.toFixed(3)}</div>
                  <div>σ(X) = {std.toFixed(3)}</div>
                </>
              ) : (
                <>
                  <div>总位数: {totalDigits}</div>
                  <div>理论概率: 1/10 = 0.1</div>
                  <div>实际近似均匀分布</div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showPiDigits ? 'π 小数点后100位数字分布' : `离散均匀分布 PMF: X ~ U{${a}, ${b}}`}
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
                    fontSize="9" 
                    fill="#64748b"
                  >
                    {(t * maxP).toFixed(2)}
                  </text>
                </g>
              ))}

              {/* Reference line for uniform */}
              {!showPiDigits && (
                <line
                  x1={margin.left}
                  y1={getY(prob)}
                  x2={width - margin.right}
                  y2={getY(prob)}
                  stroke="#3b82f6"
                  strokeWidth={1}
                  strokeDasharray="4,2"
                  opacity={0.5}
                />
              )}

              {/* Bars */}
              {displayPmf.map((p, i) => (
                <g key={i}>
                  <line
                    x1={getX(i)}
                    y1={getY(0)}
                    x2={getX(i)}
                    y2={getY(p)}
                    stroke={showPiDigits ? '#f59e0b' : '#3b82f6'}
                    strokeWidth={2}
                  />
                  <circle
                    cx={getX(i)}
                    cy={getY(p)}
                    r={5}
                    fill={showPiDigits ? '#f59e0b' : '#3b82f6'}
                  />
                  <text 
                    x={getX(i)} 
                    y={getY(0) + 14} 
                    textAnchor="middle" 
                    fontSize="10" 
                    fill="#374151"
                  >
                    {displayValues[i]}
                  </text>
                </g>
              ))}

              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">
                x
              </text>
            </svg>

            <div className="text-center text-xs text-slate-500 mt-2">
              {showPiDigits 
                ? '随着位数增加，0~9 分布趋于均匀（正规数猜想）'
                : `Σ p(x) = ${pmfValues.reduce((a, b) => a + b, 0).toFixed(4)} = 1 ✓`
              }
            </div>
          </div>

          {/* Pi digits heatmap preview */}
          {showPiDigits && (
            <div className="mt-4 bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">π 小数点后100位热图</div>
              <div className="flex flex-wrap gap-0.5 font-mono text-xs">
                {piDigits.split('').map((d, i) => (
                  <div
                    key={i}
                    className="w-5 h-5 flex items-center justify-center rounded"
                    style={{
                      backgroundColor: `hsl(${parseInt(d) * 36}, 70%, ${60 + parseInt(d) * 3}%)`,
                      color: parseInt(d) > 5 ? 'white' : 'black'
                    }}
                  >
                    {d}
                  </div>
                ))}
              </div>
              <div className="text-xs text-slate-400 mt-2 text-center">
                3.{piDigits.slice(0, 50)}...
              </div>
            </div>
          )}

          {/* Formula */}
          {!showPiDigits && (
            <div className="mt-4 bg-blue-50 rounded-lg p-4">
              <div className="text-sm font-medium text-blue-800 mb-2">PMF 公式</div>
              <div className="font-mono text-blue-700 text-center">
                p(x) = 1/(b - a + 1), x ∈ {'{'}a, a+1, ..., b{'}'}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>离散均匀分布</strong>是最简单的离散分布：所有结果<strong>等概率</strong>。
        抛硬币、抛骰子都是典型例子。圆周率的数字分布也近似均匀（正规数猜想）。
      </div>
    </div>
  );
}
