'use client';
import { useState, useMemo } from 'react';

// Combination C(n, k)
const comb = (n: number, k: number): number => {
  if (k > n || k < 0) return 0;
  if (k === 0 || k === n) return 1;
  let result = 1;
  for (let i = 0; i < k; i++) {
    result = result * (n - i) / (i + 1);
  }
  return result;
};

// Binomial PMF
const binomialPMF = (x: number, n: number, p: number): number => {
  if (x < 0 || x > n || !Number.isInteger(x)) return 0;
  return comb(n, x) * Math.pow(p, x) * Math.pow(1 - p, n - x);
};

export default function BinomialPlay() {
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.5);
  const [showPascal, setShowPascal] = useState(false);

  // PMF values
  const xValues = useMemo(() => Array.from({ length: n + 1 }, (_, i) => i), [n]);
  const pmfValues = useMemo(() => xValues.map(x => binomialPMF(x, n, p)), [xValues, n, p]);
  const maxPmf = Math.max(...pmfValues);

  // Expected value and variance
  const expectation = n * p;
  const variance = n * p * (1 - p);
  const std = Math.sqrt(variance);

  // Pascal's triangle (first 8 rows)
  const pascalRows = useMemo(() => {
    const rows: number[][] = [[1]];
    for (let i = 1; i <= 7; i++) {
      const prev = rows[i - 1];
      const row = [1];
      for (let j = 1; j < i; j++) {
        row.push(prev[j - 1] + prev[j]);
      }
      row.push(1);
      rows.push(row);
    }
    return rows;
  }, []);

  // SVG dimensions
  const width = 400, height = 180;
  const margin = { top: 25, right: 20, bottom: 35, left: 45 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const barWidth = Math.min(chartW / (n + 1) * 0.7, 25);
  const getX = (i: number) => margin.left + (i + 0.5) * (chartW / (n + 1));
  const getY = (prob: number) => margin.top + chartH - (prob / maxPmf) * chartH * 0.9;

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幆 浜岄」鍒嗗竷鍙鍖?/h3>
        <p className="text-sm text-slate-500">n娆＄嫭绔嬩集鍔埄璇曢獙涓垚鍔熺殑娆℃暟</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍙傛暟璁剧疆</div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">n (璇曢獙娆℃暟): {n}</label>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={n}
                  onChange={(e) => setN(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">p (鎴愬姛姒傜巼): {p.toFixed(2)}</label>
                <input
                  type="range"
                  min={0.1}
                  max={0.9}
                  step={0.05}
                  value={p}
                  onChange={(e) => setP(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鏄剧ず妯″紡</div>
            <button
              onClick={() => setShowPascal(!showPascal)}
              className={`w-full px-3 py-2 rounded-lg text-sm transition ${
                showPascal
                  ? 'bg-violet-500 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {showPascal ? '馃搻 鏉ㄨ緣涓夎 (鏄剧ず涓?' : '馃搻 鏄剧ず鏉ㄨ緣涓夎'}
            </button>
          </div>

          {/* Statistics */}
          <div className="bg-violet-100 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-violet-700 space-y-1 font-mono">
              <div>X ~ B({n}, {p.toFixed(2)})</div>
              <div>E[X] = np = {expectation.toFixed(2)}</div>
              <div>var(X) = np(1-p) = {variance.toFixed(3)}</div>
              <div>蟽(X) = {std.toFixed(3)}</div>
            </div>
          </div>

          {/* Quick examples */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">蹇€熺ず渚?/div>
            <div className="space-y-1">
              <button
                onClick={() => { setN(1); setP(0.5); }}
                className="w-full text-left px-2 py-1 text-xs bg-slate-50 hover:bg-slate-100 rounded"
              >
                n=1: 浼姫鍒╁垎甯?
              </button>
              <button
                onClick={() => { setN(10); setP(0.5); }}
                className="w-full text-left px-2 py-1 text-xs bg-slate-50 hover:bg-slate-100 rounded"
              >
                n=10, p=0.5: 瀵圭О鍒嗗竷
              </button>
              <button
                onClick={() => { setN(10); setP(0.3); }}
                className="w-full text-left px-2 py-1 text-xs bg-slate-50 hover:bg-slate-100 rounded"
              >
                n=10, p=0.3: 宸﹀亸鍒嗗竷
              </button>
              <button
                onClick={() => { setN(10); setP(0.7); }}
                className="w-full text-left px-2 py-1 text-xs bg-slate-50 hover:bg-slate-100 rounded"
              >
                n=10, p=0.7: 鍙冲亸鍒嗗竷
              </button>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 space-y-4">
          {/* PMF Chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              浜岄」鍒嗗竷 PMF: X ~ B({n}, {p.toFixed(2)})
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
                    {(t * maxPmf).toFixed(2)}
                  </text>
                </g>
              ))}

              {/* Expected value line */}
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
                E[X]={expectation.toFixed(1)}
              </text>

              {/* Bars */}
              {pmfValues.map((prob, i) => (
                <g key={i}>
                  <line
                    x1={getX(i)}
                    y1={getY(0)}
                    x2={getX(i)}
                    y2={getY(prob)}
                    stroke="#8b5cf6"
                    strokeWidth={2}
                  />
                  <circle
                    cx={getX(i)}
                    cy={getY(prob)}
                    r={4}
                    fill="#8b5cf6"
                  />
                  {n <= 12 && (
                    <text x={getX(i)} y={getY(0) + 12} textAnchor="middle" fontSize="9" fill="#374151">
                      {i}
                    </text>
                  )}
                </g>
              ))}

              <text x={width / 2} y={height - 3} textAnchor="middle" fontSize="10" fill="#374151">
                x (鎴愬姛娆℃暟)
              </text>
            </svg>

            <div className="text-center text-xs text-slate-500 mt-1">
              危 p(x) = {pmfValues.reduce((a, b) => a + b, 0).toFixed(4)} 鈮?1 鉁?
            </div>
          </div>

          {/* Pascal's Triangle */}
          {showPascal && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                馃搻 鏉ㄨ緣涓夎 (Pascal's Triangle)
              </div>
              <div className="flex flex-col items-center space-y-1">
                {pascalRows.map((row, i) => (
                  <div key={i} className="flex gap-1">
                    {row.map((val, j) => (
                      <div
                        key={j}
                        className={`w-8 h-7 flex items-center justify-center text-xs font-mono rounded ${
                          i === n && n <= 7
                            ? 'bg-violet-500 text-white'
                            : 'bg-violet-100 text-violet-700'
                        }`}
                      >
                        {val}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="text-xs text-slate-500 text-center mt-2">
                绗?n 琛岀殑鏁板瓧灏辨槸 C(n,0), C(n,1), ..., C(n,n)
              </div>
            </div>
          )}

          {/* Coin flip visualization */}
          <div className="bg-violet-50 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-800 mb-2">馃獧 鎶?{n} 鏋氱‖甯?/div>
            <div className="flex flex-wrap gap-1 mb-2">
              {Array(Math.min(n, 20)).fill(0).map((_, i) => (
                <span key={i} className="text-lg">馃獧</span>
              ))}
              {n > 20 && <span className="text-sm text-violet-500">...鍏眥n}鏋?/span>}
            </div>
            <div className="text-xs text-violet-600">
              姣忔灇姝ｉ潰姒傜巼 p={p.toFixed(2)}锛屾眰姝ｉ潰鏈濅笂鐨勬鏁?X 鐨勫垎甯?
            </div>
          </div>

          {/* Formula */}
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">PMF 鍏紡</div>
            <div className="font-mono text-purple-700 text-center text-sm">
              p(x) = C(n,x) 路 p<sup>x</sup> 路 (1-p)<sup>n-x</sup>
            </div>
            <div className="text-xs text-purple-600 mt-2 text-center">
              C(n,x) = n! / (x!(n-x)!) 涓虹粍鍚堟暟
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>浜岄」鍒嗗竷</strong>寤虹珛鍦ㄤ集鍔埄鍒嗗竷涔嬩笂锛歯娆＄嫭绔嬩集鍔埄璇曢獙涓?strong>鎴愬姛鐨勬鏁?/strong>鏈嶄粠浜岄」鍒嗗竷銆?
        褰?n=1 鏃堕€€鍖栦负浼姫鍒╁垎甯冿紝褰?n鈫掆垶 涓?np 鍥哄畾鏃惰秼杩戜簬娉婃澗鍒嗗竷銆?
      </div>
    </div>
  );
}
