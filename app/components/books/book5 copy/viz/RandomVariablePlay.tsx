'use client';
import { useState } from 'react';

type ExperimentType = 'coin' | 'dice' | 'twoDice';

export default function RandomVariablePlay() {
  const [experiment, setExperiment] = useState<ExperimentType>('dice');
  const [operation, setOperation] = useState<'sum' | 'diff' | 'prod' | 'max' | 'min'>('sum');

  // Single dice PMF
  const dicePMF = [1, 2, 3, 4, 5, 6].map(x => ({ x, p: 1/6 }));
  
  // Coin PMF
  const coinPMF = [0, 1].map(x => ({ x, p: 0.5 }));

  // Two dice operations
  const getTwoDicePMF = () => {
    const counts: Record<number, number> = {};
    for (let x1 = 1; x1 <= 6; x1++) {
      for (let x2 = 1; x2 <= 6; x2++) {
        let y: number;
        switch (operation) {
          case 'sum': y = x1 + x2; break;
          case 'diff': y = x1 - x2; break;
          case 'prod': y = x1 * x2; break;
          case 'max': y = Math.max(x1, x2); break;
          case 'min': y = Math.min(x1, x2); break;
        }
        counts[y] = (counts[y] || 0) + 1;
      }
    }
    return Object.entries(counts)
      .map(([x, c]) => ({ x: Number(x), p: c / 36 }))
      .sort((a, b) => a.x - b.x);
  };

  const getCurrentPMF = () => {
    if (experiment === 'coin') return coinPMF;
    if (experiment === 'dice') return dicePMF;
    return getTwoDicePMF();
  };

  const pmf = getCurrentPMF();
  const maxP = Math.max(...pmf.map(d => d.p));
  const expectation = pmf.reduce((sum, d) => sum + d.x * d.p, 0);

  // SVG dimensions
  const width = 400, height = 200;
  const margin = { top: 30, right: 20, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = Math.min(...pmf.map(d => d.x));
  const xMax = Math.max(...pmf.map(d => d.x));
  const xRange = xMax - xMin || 1;

  const getX = (x: number) => margin.left + ((x - xMin) / xRange) * chartW * 0.9 + chartW * 0.05;
  const getY = (p: number) => margin.top + chartH - (p / maxP) * chartH * 0.9;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 闅忔満鍙橀噺涓?PMF</h3>
        <p className="text-sm text-slate-500">鎺㈢储涓嶅悓闅忔満璇曢獙鐨勬鐜囪川閲忓嚱鏁?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨闅忔満璇曢獙</div>
            <div className="space-y-2">
              {[
                { key: 'coin', label: '馃獧 鎶涚‖甯?, desc: 'X 鈭?{0, 1}' },
                { key: 'dice', label: '馃幉 鎶涗竴涓瀛?, desc: 'X 鈭?{1,...,6}' },
                { key: 'twoDice', label: '馃幉馃幉 鎶涗袱涓瀛?, desc: 'Y = f(X鈧? X鈧?' },
              ].map(e => (
                <button
                  key={e.key}
                  onClick={() => setExperiment(e.key as ExperimentType)}
                  className={`w-full px-3 py-2 rounded-lg text-left text-sm transition ${
                    experiment === e.key
                      ? 'bg-indigo-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <div className="font-medium">{e.label}</div>
                  <div className={`text-xs ${experiment === e.key ? 'text-indigo-100' : 'text-slate-400'}`}>
                    {e.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {experiment === 'twoDice' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-3">杩愮畻鏂瑰紡</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'sum', label: 'X鈧?X鈧? },
                  { key: 'diff', label: 'X鈧佲垝X鈧? },
                  { key: 'prod', label: 'X鈧伱梄鈧? },
                  { key: 'max', label: 'max' },
                  { key: 'min', label: 'min' },
                ].map(o => (
                  <button
                    key={o.key}
                    onClick={() => setOperation(o.key as any)}
                    className={`px-2 py-1 rounded text-xs font-mono transition ${
                      operation === o.key
                        ? 'bg-violet-500 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Statistics */}
          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">鏈熸湜鍊?E(X)</div>
            <div className="text-2xl font-mono font-bold text-indigo-700">
              {expectation.toFixed(2)}
            </div>
          </div>

          <div className="bg-violet-100 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-800 mb-2">鏍锋湰绌洪棿澶у皬</div>
            <div className="text-xl font-mono font-bold text-violet-700">
              |惟| = {pmf.length}
            </div>
          </div>
        </div>

        {/* PMF Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              姒傜巼璐ㄩ噺鍑芥暟 PMF: p<sub>X</sub>(x)
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[0, 0.25, 0.5, 0.75, 1].map(t => (
                <g key={t}>
                  <line
                    x1={margin.left}
                    y1={margin.top + chartH - t * chartH * 0.9}
                    x2={width - margin.right}
                    y2={margin.top + chartH - t * chartH * 0.9}
                    stroke="#e2e8f0"
                    strokeDasharray="2,2"
                  />
                  <text
                    x={margin.left - 5}
                    y={margin.top + chartH - t * chartH * 0.9 + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748b"
                  >
                    {(t * maxP).toFixed(2)}
                  </text>
                </g>
              ))}

              {/* Bars (lollipop style) */}
              {pmf.map((d, i) => (
                <g key={i}>
                  <line
                    x1={getX(d.x)}
                    y1={getY(0)}
                    x2={getX(d.x)}
                    y2={getY(d.p)}
                    stroke="#6366f1"
                    strokeWidth={2}
                  />
                  <circle
                    cx={getX(d.x)}
                    cy={getY(d.p)}
                    r={5}
                    fill="#6366f1"
                  />
                  <text
                    x={getX(d.x)}
                    y={getY(0) + 15}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#374151"
                  >
                    {d.x}
                  </text>
                </g>
              ))}

              {/* Expectation line */}
              <line
                x1={getX(expectation)}
                y1={margin.top}
                x2={getX(expectation)}
                y2={margin.top + chartH}
                stroke="#f59e0b"
                strokeWidth={2}
                strokeDasharray="4,4"
              />
              <text
                x={getX(expectation)}
                y={margin.top - 5}
                textAnchor="middle"
                fontSize="10"
                fill="#f59e0b"
                fontWeight="bold"
              >
                E(X)={expectation.toFixed(2)}
              </text>

              {/* Axes labels */}
              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="12" fill="#374151">x</text>
              <text x={15} y={height / 2} textAnchor="middle" fontSize="12" fill="#374151" transform={`rotate(-90, 15, ${height/2})`}>
                p(x)
              </text>
            </svg>
          </div>

          {/* PMF Table */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">姒傜巼鍒嗗竷琛?/div>
            <div className="overflow-x-auto">
              <div className="flex gap-1 text-xs">
                {pmf.slice(0, 12).map((d, i) => (
                  <div key={i} className="text-center min-w-[40px]">
                    <div className="bg-indigo-100 rounded-t px-2 py-1 font-mono">{d.x}</div>
                    <div className="bg-indigo-50 rounded-b px-2 py-1 font-mono">{d.p.toFixed(3)}</div>
                  </div>
                ))}
                {pmf.length > 12 && <div className="flex items-center text-slate-400">...</div>}
              </div>
            </div>
            <div className="mt-2 text-xs text-slate-500 text-center">
              危 p(x) = {pmf.reduce((s, d) => s + d.p, 0).toFixed(3)} = 1 (褰掍竴寰?
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>PMF</strong> (姒傜巼璐ㄩ噺鍑芥暟) 鎻忚堪绂绘暎闅忔満鍙橀噺鍦ㄦ瘡涓彇鍊间笂鐨勬鐜囥€?
        鎵€鏈夋鐜囦箣鍜屼负 1锛堝綊涓€寰嬶級銆傜敤 危 姹傚拰璁＄畻鏈熸湜绛夌粺璁￠噺銆?
      </div>
    </div>
  );
}
