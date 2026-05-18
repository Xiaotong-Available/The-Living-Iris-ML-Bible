'use client';
import { useState, useMemo } from 'react';

// Geometric PMF: P(X=k) = (1-p)^(k-1) * p (棣栨鎴愬姛鍦ㄧk娆?
const geometricPMF = (k: number, p: number): number => {
  if (k < 1 || !Number.isInteger(k)) return 0;
  return Math.pow(1 - p, k - 1) * p;
};

// Geometric CDF: P(X<=k) = 1 - (1-p)^k
const geometricCDF = (k: number, p: number): number => {
  if (k < 1) return 0;
  return 1 - Math.pow(1 - p, k);
};

export default function GeometricPlay() {
  const [p, setP] = useState(0.3);
  const [showCDF, setShowCDF] = useState(false);

  const maxX = Math.min(Math.ceil(5 / p), 30);
  const xValues = useMemo(() => Array.from({ length: maxX }, (_, i) => i + 1), [maxX]);
  const pmfValues = useMemo(() => xValues.map(x => geometricPMF(x, p)), [xValues, p]);
  const cdfValues = useMemo(() => xValues.map(x => geometricCDF(x, p)), [xValues, p]);
  const maxPmf = Math.max(...pmfValues);

  // Expected value and variance
  const expectation = 1 / p;
  const variance = (1 - p) / (p * p);
  const std = Math.sqrt(variance);

  // SVG dimensions
  const width = 400, height = 200;
  const margin = { top: 30, right: 25, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const displayX = xValues.slice(0, Math.min(20, xValues.length));
  const barWidth = Math.min(chartW / displayX.length * 0.7, 20);
  const getX = (i: number) => margin.left + (i + 0.5) * (chartW / displayX.length);
  const getY = (val: number) => margin.top + chartH - (val / (showCDF ? 1 : maxPmf)) * chartH * 0.9;

  // Simulation state
  const [trials, setTrials] = useState<number[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  const runSimulation = async () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setTrials([]);
    
    for (let sim = 0; sim < 20; sim++) {
      let count = 0;
      while (Math.random() >= p && count < 50) {
        count++;
      }
      count++; // 棣栨鎴愬姛
      await new Promise(r => setTimeout(r, 100));
      setTrials(prev => [...prev, count]);
    }
    setIsSimulating(false);
  };

  const avgTrials = trials.length > 0 ? trials.reduce((a, b) => a + b, 0) / trials.length : 0;

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃挧 鍑犱綍鍒嗗竷鍙鍖?/h3>
        <p className="text-sm text-slate-500">婊存按绌跨煶锛氶娆℃垚鍔熸墍闇€鐨勮瘯楠屾鏁?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鎴愬姛姒傜巼 p</div>
            <input
              type="range"
              min={0.1}
              max={0.8}
              step={0.05}
              value={p}
              onChange={(e) => setP(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center font-mono text-lg text-rose-600 font-bold">
              p = {p.toFixed(2)}
            </div>
            <div className="text-xs text-slate-500 text-center mt-1">
              澶辫触姒傜巼: 1-p = {(1-p).toFixed(2)}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鏄剧ず妯″紡</div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowCDF(false)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  !showCDF ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                PMF
              </button>
              <button
                onClick={() => setShowCDF(true)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  showCDF ? 'bg-pink-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                CDF
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-rose-100 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-rose-700 space-y-1 font-mono">
              <div>X ~ Geom({p.toFixed(2)})</div>
              <div>E[X] = 1/p = {expectation.toFixed(2)}</div>
              <div>var(X) = (1-p)/p虏 = {variance.toFixed(2)}</div>
              <div>蟽(X) = {std.toFixed(2)}</div>
            </div>
          </div>

          {/* Simulation */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">馃幉 妯℃嫙瀹為獙</div>
            <button
              onClick={runSimulation}
              disabled={isSimulating}
              className="w-full px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 disabled:opacity-50 transition text-sm"
            >
              {isSimulating ? '妯℃嫙涓?..' : '杩愯20娆℃ā鎷?}
            </button>
            {trials.length > 0 && (
              <div className="mt-2 text-xs text-slate-600">
                <div>瀹為獙娆℃暟: {trials.length}</div>
                <div>骞冲潎棣栨鎴愬姛: {avgTrials.toFixed(2)}</div>
                <div>鐞嗚鍊? {expectation.toFixed(2)}</div>
              </div>
            )}
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              鍑犱綍鍒嗗竷 {showCDF ? 'CDF' : 'PMF'}: X ~ Geom({p.toFixed(2)})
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
              {!showCDF && expectation <= displayX.length && (
                <>
                  <line
                    x1={getX(expectation - 1)}
                    y1={margin.top}
                    x2={getX(expectation - 1)}
                    y2={margin.top + chartH}
                    stroke="#e11d48"
                    strokeWidth={2}
                    strokeDasharray="4,2"
                  />
                  <text x={getX(expectation - 1)} y={margin.top - 5} textAnchor="middle" fontSize="9" fill="#e11d48">
                    E[X]={expectation.toFixed(1)}
                  </text>
                </>
              )}

              {/* Bars */}
              {displayX.map((x, i) => {
                const value = showCDF ? cdfValues[i] : pmfValues[i];
                return (
                  <g key={x}>
                    {showCDF ? (
                      <>
                        {i > 0 && (
                          <line
                            x1={getX(i - 1)}
                            y1={getY(cdfValues[i - 1])}
                            x2={getX(i)}
                            y2={getY(cdfValues[i - 1])}
                            stroke="#ec4899"
                            strokeWidth={2}
                          />
                        )}
                        <circle cx={getX(i)} cy={getY(value)} r={4} fill="#ec4899" />
                      </>
                    ) : (
                      <>
                        <line
                          x1={getX(i)}
                          y1={getY(0)}
                          x2={getX(i)}
                          y2={getY(value)}
                          stroke="#f43f5e"
                          strokeWidth={2}
                        />
                        <circle cx={getX(i)} cy={getY(value)} r={4} fill="#f43f5e" />
                      </>
                    )}
                    {displayX.length <= 20 && (
                      <text x={getX(i)} y={getY(0) + 12} textAnchor="middle" fontSize="8" fill="#374151">
                        {x}
                      </text>
                    )}
                  </g>
                );
              })}

              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="10" fill="#374151">
                x (棣栨鎴愬姛鎵€闇€璇曢獙娆℃暟)
              </text>
            </svg>

            <div className="text-center text-xs text-slate-500 mt-1">
              {showCDF 
                ? `P(X 鈮?${Math.ceil(expectation)}) = ${geometricCDF(Math.ceil(expectation), p).toFixed(4)}`
                : 'PMF 鍛堟寚鏁伴€掑噺锛屾渶鍙兘鍦ㄧ1娆″氨鎴愬姛'
              }
            </div>
          </div>

          {/* Trial history */}
          {trials.length > 0 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">妯℃嫙缁撴灉</div>
              <div className="flex flex-wrap gap-1">
                {trials.map((t, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded flex items-center justify-center text-xs font-mono"
                    style={{
                      backgroundColor: `rgba(244, 63, 94, ${Math.min(t / 10, 1)})`,
                      color: t > 5 ? 'white' : '#374151'
                    }}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Formula */}
          <div className="bg-rose-50 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-800 mb-2">PMF 鍏紡</div>
            <div className="font-mono text-rose-700 text-center">
              p(x) = (1-p)<sup>x-1</sup> 路 p
            </div>
            <div className="text-xs text-rose-600 mt-2 text-center">
              x = 1, 2, 3, ...锛堥娆℃垚鍔熷湪绗?x 娆¤瘯楠岋級
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍑犱綍鍒嗗竷</strong>鎻忚堪涓€绯诲垪鐙珛浼姫鍒╄瘯楠屼腑<strong>棣栨鎴愬姛鎵€闇€鐨勮瘯楠屾鏁?/strong>銆?
        姒傜巼璐ㄩ噺鍑芥暟鍛堟寚鏁伴€掑噺锛屾湡鏈涘€?E[X] = 1/p銆?
      </div>
    </div>
  );
}
