'use client';
import { useState, useMemo } from 'react';

type RelationType = 'positive' | 'negative' | 'zero' | 'custom';

export default function CovCorrelationPlay() {
  const [relationType, setRelationType] = useState<RelationType>('positive');
  const [customCorr, setCustomCorr] = useState(0.5);

  // Generate data points based on correlation
  const generateData = (corr: number, n: number = 50) => {
    const data: { x: number; y: number }[] = [];
    for (let i = 0; i < n; i++) {
      const x = (Math.random() - 0.5) * 4;
      const noise = (Math.random() - 0.5) * 2 * Math.sqrt(1 - corr * corr);
      const y = corr * x + noise;
      data.push({ x, y });
    }
    return data;
  };

  const getCorrelation = () => {
    switch (relationType) {
      case 'positive': return 0.8;
      case 'negative': return -0.8;
      case 'zero': return 0;
      case 'custom': return customCorr;
    }
  };

  const correlation = getCorrelation();
  const data = useMemo(() => generateData(correlation), [correlation]);

  // Calculate statistics
  const n = data.length;
  const meanX = data.reduce((s, d) => s + d.x, 0) / n;
  const meanY = data.reduce((s, d) => s + d.y, 0) / n;
  
  const varX = data.reduce((s, d) => s + Math.pow(d.x - meanX, 2), 0) / n;
  const varY = data.reduce((s, d) => s + Math.pow(d.y - meanY, 2), 0) / n;
  const stdX = Math.sqrt(varX);
  const stdY = Math.sqrt(varY);
  
  const cov = data.reduce((s, d) => s + (d.x - meanX) * (d.y - meanY), 0) / n;
  const corrCoef = cov / (stdX * stdY);

  // SVG dimensions
  const width = 350, height = 280;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = -3, xMax = 3, yMin = -3, yMax = 3;
  const getX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const getY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  return (
    <div className="bg-gradient-to-br from-rose-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 鍗忔柟宸笌鐩稿叧鎬у彲瑙嗗寲</h3>
        <p className="text-sm text-slate-500">鐞嗚В鍙橀噺闂寸殑绾挎€у叧绯?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨鐩稿叧绫诲瀷</div>
            <div className="space-y-2">
              {[
                { key: 'positive', label: '馃搱 姝ｇ浉鍏?, desc: '蟻 鈮?0.8', color: 'rose' },
                { key: 'negative', label: '馃搲 璐熺浉鍏?, desc: '蟻 鈮?-0.8', color: 'blue' },
                { key: 'zero', label: '鈿?鏃犵浉鍏?, desc: '蟻 鈮?0', color: 'slate' },
                { key: 'custom', label: '馃帤锔?鑷畾涔?, desc: `蟻 = ${customCorr.toFixed(2)}`, color: 'purple' },
              ].map(r => (
                <button
                  key={r.key}
                  onClick={() => setRelationType(r.key as RelationType)}
                  className={`w-full px-3 py-2 rounded-lg text-left text-sm transition ${
                    relationType === r.key
                      ? `bg-${r.color}-500 text-white`
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  style={relationType === r.key ? { 
                    backgroundColor: r.color === 'rose' ? '#f43f5e' : 
                                    r.color === 'blue' ? '#3b82f6' : 
                                    r.color === 'slate' ? '#64748b' : '#8b5cf6'
                  } : {}}
                >
                  <div className="font-medium">{r.label}</div>
                  <div className={`text-xs ${relationType === r.key ? 'opacity-80' : 'text-slate-400'}`}>
                    {r.desc}
                  </div>
                </button>
              ))}
            </div>
            
            {relationType === 'custom' && (
              <div className="mt-3">
                <input
                  type="range" min={-1} max={1} step={0.1}
                  value={customCorr}
                  onChange={(e) => setCustomCorr(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
                <div className="text-center text-sm font-mono text-purple-600">
                  蟻 = {customCorr.toFixed(2)}
                </div>
              </div>
            )}
          </div>

          {/* Statistics */}
          <div className="bg-rose-100 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-800 mb-2">鍗忔柟宸?/div>
            <div className="text-2xl font-mono font-bold text-rose-700">
              cov = {cov.toFixed(3)}
            </div>
            <div className="text-xs text-rose-600 mt-1">
              = E[(X-渭<sub>X</sub>)(Y-渭<sub>Y</sub>)]
            </div>
          </div>

          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-800 mb-2">鐩稿叧绯绘暟</div>
            <div className="text-2xl font-mono font-bold text-orange-700">
              蟻 = {corrCoef.toFixed(3)}
            </div>
            <div className="text-xs text-orange-600 mt-1">
              = cov / (蟽<sub>X</sub>路蟽<sub>Y</sub>)
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>渭<sub>X</sub> = {meanX.toFixed(2)}</div>
              <div>渭<sub>Y</sub> = {meanY.toFixed(2)}</div>
              <div>蟽<sub>X</sub> = {stdX.toFixed(2)}</div>
              <div>蟽<sub>Y</sub> = {stdY.toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* Scatter plot */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              鏁ｇ偣鍥撅細X 涓?Y 鐨勫叧绯?
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[-2, -1, 0, 1, 2].map(v => (
                <g key={v}>
                  <line x1={getX(v)} y1={margin.top} x2={getX(v)} y2={height - margin.bottom}
                    stroke="#e2e8f0" strokeDasharray="2,2" />
                  <line x1={margin.left} y1={getY(v)} x2={width - margin.right} y2={getY(v)}
                    stroke="#e2e8f0" strokeDasharray="2,2" />
                </g>
              ))}

              {/* Axes */}
              <line x1={getX(0)} y1={margin.top} x2={getX(0)} y2={height - margin.bottom}
                stroke="#94a3b8" strokeWidth={1} />
              <line x1={margin.left} y1={getY(0)} x2={width - margin.right} y2={getY(0)}
                stroke="#94a3b8" strokeWidth={1} />

              {/* Mean lines */}
              <line x1={getX(meanX)} y1={margin.top} x2={getX(meanX)} y2={height - margin.bottom}
                stroke="#f43f5e" strokeWidth={1} strokeDasharray="4,4" />
              <line x1={margin.left} y1={getY(meanY)} x2={width - margin.right} y2={getY(meanY)}
                stroke="#f43f5e" strokeWidth={1} strokeDasharray="4,4" />

              {/* Data points with quadrant coloring */}
              {data.map((d, i) => {
                const inQ1 = d.x > meanX && d.y > meanY;
                const inQ3 = d.x < meanX && d.y < meanY;
                const positive = inQ1 || inQ3;
                return (
                  <circle
                    key={i}
                    cx={getX(d.x)}
                    cy={getY(d.y)}
                    r={4}
                    fill={positive ? '#f43f5e' : '#3b82f6'}
                    fillOpacity={0.6}
                  />
                );
              })}

              {/* Centroid */}
              <circle cx={getX(meanX)} cy={getY(meanY)} r={6} fill="#f43f5e" stroke="white" strokeWidth={2} />

              {/* Labels */}
              <text x={width - 20} y={getY(0) - 5} fontSize="12" fill="#374151">X</text>
              <text x={getX(0) + 5} y={margin.top + 10} fontSize="12" fill="#374151">Y</text>
              <text x={getX(meanX)} y={height - 10} textAnchor="middle" fontSize="10" fill="#f43f5e">渭<tspan baselineShift="sub" fontSize="8">X</tspan></text>
              <text x={margin.left - 5} y={getY(meanY) + 4} textAnchor="end" fontSize="10" fill="#f43f5e">渭<tspan baselineShift="sub" fontSize="8">Y</tspan></text>
            </svg>

            {/* Quadrant legend */}
            <div className="flex justify-center gap-4 mt-2 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <span>姝ｈ础鐚?(鍚屽悜)</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span>璐熻础鐚?(寮傚悜)</span>
              </div>
            </div>
          </div>

          {/* Formula cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500 mb-1">鍗忔柟宸叕寮?/div>
              <div className="font-mono text-sm text-rose-700">
                cov(X,Y) = E(XY) - E(X)E(Y)
              </div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500 mb-1">鐩稿叧绯绘暟鍏紡</div>
              <div className="font-mono text-sm text-orange-700">
                蟻 = cov(X,Y) / (蟽<sub>X</sub>蟽<sub>Y</sub>)
              </div>
            </div>
          </div>

          {/* Interpretation */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鐩稿叧绯绘暟瑙ｈ</div>
            <div className="flex items-center justify-between text-xs">
              <div className="text-center">
                <div className="text-blue-600 font-bold">-1</div>
                <div className="text-slate-500">瀹屽叏璐熺浉鍏?/div>
              </div>
              <div className="flex-1 h-2 mx-2 rounded-full bg-gradient-to-r from-blue-500 via-slate-300 to-rose-500"></div>
              <div className="text-center">
                <div className="text-slate-600 font-bold">0</div>
                <div className="text-slate-500">鏃犵浉鍏?/div>
              </div>
              <div className="flex-1 h-2 mx-2 rounded-full bg-gradient-to-r from-slate-300 to-rose-500"></div>
              <div className="text-center">
                <div className="text-rose-600 font-bold">+1</div>
                <div className="text-slate-500">瀹屽叏姝ｇ浉鍏?/div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍗忔柟宸?/strong> cov(X,Y) 搴﹂噺 X 鍜?Y 鐨?strong>绾挎€х浉鍏崇▼搴?/strong>锛屼絾鍙楅噺绾插奖鍝嶃€?
        <strong>鐩稿叧绯绘暟</strong> 蟻 鈭?[-1, 1] 鏄爣鍑嗗寲鐨勫崗鏂瑰樊锛屼究浜庢í鍚戞瘮杈冦€?
        鏁ｇ偣鍦?strong>绗竴銆佷笁璞￠檺</strong>璐＄尞姝ｅ€硷紝<strong>绗簩銆佸洓璞￠檺</strong>璐＄尞璐熷€笺€?
      </div>
    </div>
  );
}
