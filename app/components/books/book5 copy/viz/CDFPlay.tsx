'use client';
import { useState } from 'react';

export default function CDFPlay() {
  const [selectedX, setSelectedX] = useState(3);
  const [rangeA, setRangeA] = useState(2);
  const [rangeB, setRangeB] = useState(5);

  // Single dice PMF and CDF
  const values = [1, 2, 3, 4, 5, 6];
  const pmf = values.map(x => ({ x, p: 1/6 }));
  
  // Calculate CDF
  const cdf = values.map(x => ({
    x,
    F: values.filter(v => v <= x).length / 6
  }));

  // Get CDF value at x
  const getCDF = (x: number) => {
    if (x < 1) return 0;
    if (x >= 6) return 1;
    return Math.floor(x) / 6;
  };

  // Calculate range probability
  const rangeProb = getCDF(rangeB) - getCDF(rangeA - 1);

  // SVG dimensions
  const width = 360, height = 200;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const getX = (x: number) => margin.left + ((x - 0.5) / 6.5) * chartW;
  const getY = (p: number) => margin.top + chartH - p * chartH;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 绱Н鍒嗗竷鍑芥暟 CDF</h3>
        <p className="text-sm text-slate-500">鐞嗚В PMF 鍒?CDF 鐨勭疮鍔犺繃绋?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨 x 鍊兼煡鐪?F(x)</div>
            <div className="flex gap-1 flex-wrap">
              {values.map(x => (
                <button
                  key={x}
                  onClick={() => setSelectedX(x)}
                  className={`w-10 h-10 rounded-lg font-mono font-bold transition ${
                    selectedX === x
                      ? 'bg-cyan-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {x}
                </button>
              ))}
            </div>
            
            <div className="mt-3 bg-cyan-100 rounded-lg p-3">
              <div className="text-sm text-cyan-800">
                F<sub>X</sub>({selectedX}) = Pr(X 鈮?{selectedX})
              </div>
              <div className="text-2xl font-mono font-bold text-cyan-700">
                = {selectedX}/6 = {(selectedX/6).toFixed(3)}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">璁＄畻鍖洪棿姒傜巼</div>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">涓嬬晫 a</label>
                <div className="flex gap-1">
                  {values.map(x => (
                    <button
                      key={x}
                      onClick={() => setRangeA(Math.min(x, rangeB))}
                      className={`flex-1 h-8 rounded text-xs font-mono ${
                        rangeA === x ? 'bg-blue-500 text-white' : 'bg-slate-100'
                      }`}
                    >
                      {x}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-500">涓婄晫 b</label>
                <div className="flex gap-1">
                  {values.map(x => (
                    <button
                      key={x}
                      onClick={() => setRangeB(Math.max(x, rangeA))}
                      className={`flex-1 h-8 rounded text-xs font-mono ${
                        rangeB === x ? 'bg-blue-500 text-white' : 'bg-slate-100'
                      }`}
                    >
                      {x}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3 bg-blue-100 rounded-lg p-3">
              <div className="text-sm text-blue-800">
                Pr({rangeA} 鈮?X 鈮?{rangeB}) = F({rangeB}) - F({rangeA - 1})
              </div>
              <div className="text-xl font-mono font-bold text-blue-700">
                = {getCDF(rangeB).toFixed(3)} - {getCDF(rangeA - 1).toFixed(3)} = {rangeProb.toFixed(3)}
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 space-y-4">
          {/* PMF Chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              PMF: p<sub>X</sub>(x) 鈥?姒傜巼璐ㄩ噺鍑芥暟
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[0, 1/6, 2/6, 3/6, 4/6, 5/6, 1].map((p, i) => (
                <g key={i}>
                  <line x1={margin.left} y1={getY(p)} x2={width - margin.right} y2={getY(p)} 
                    stroke="#e2e8f0" strokeDasharray="2,2" />
                  {i % 2 === 0 && (
                    <text x={margin.left - 5} y={getY(p) + 4} textAnchor="end" fontSize="9" fill="#64748b">
                      {p.toFixed(2)}
                    </text>
                  )}
                </g>
              ))}

              {/* PMF bars */}
              {pmf.map((d, i) => (
                <g key={i}>
                  <line x1={getX(d.x)} y1={getY(0)} x2={getX(d.x)} y2={getY(d.p)} 
                    stroke={d.x <= selectedX ? '#06b6d4' : '#94a3b8'} strokeWidth={3} />
                  <circle cx={getX(d.x)} cy={getY(d.p)} r={5} 
                    fill={d.x <= selectedX ? '#06b6d4' : '#94a3b8'} />
                  <text x={getX(d.x)} y={getY(0) + 15} textAnchor="middle" fontSize="11" fill="#374151">
                    {d.x}
                  </text>
                </g>
              ))}

              {/* Highlight accumulated */}
              <text x={width / 2} y={margin.top - 10} textAnchor="middle" fontSize="11" fill="#06b6d4">
                绱姞鍒?x={selectedX}锛歿selectedX} 涓€?
              </text>
            </svg>
          </div>

          {/* CDF Chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              CDF: F<sub>X</sub>(x) = Pr(X 鈮?x) 鈥?绱Н鍒嗗竷鍑芥暟
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[0, 1/6, 2/6, 3/6, 4/6, 5/6, 1].map((p, i) => (
                <g key={i}>
                  <line x1={margin.left} y1={getY(p)} x2={width - margin.right} y2={getY(p)} 
                    stroke="#e2e8f0" strokeDasharray="2,2" />
                  {i % 2 === 0 && (
                    <text x={margin.left - 5} y={getY(p) + 4} textAnchor="end" fontSize="9" fill="#64748b">
                      {p.toFixed(2)}
                    </text>
                  )}
                </g>
              ))}

              {/* CDF step function */}
              {/* Left tail */}
              <line x1={margin.left} y1={getY(0)} x2={getX(1)} y2={getY(0)} stroke="#3b82f6" strokeWidth={2} />
              
              {/* Steps */}
              {cdf.map((d, i) => (
                <g key={i}>
                  {/* Horizontal line */}
                  <line 
                    x1={getX(d.x)} y1={getY(d.F)} 
                    x2={i < cdf.length - 1 ? getX(cdf[i + 1].x) : width - margin.right} 
                    y2={getY(d.F)} 
                    stroke="#3b82f6" strokeWidth={2} 
                  />
                  {/* Vertical jump */}
                  {i > 0 && (
                    <line x1={getX(d.x)} y1={getY(cdf[i-1].F)} x2={getX(d.x)} y2={getY(d.F)} 
                      stroke="#3b82f6" strokeWidth={2} strokeDasharray="3,3" />
                  )}
                  {/* Point */}
                  <circle cx={getX(d.x)} cy={getY(d.F)} r={4} fill="#3b82f6" />
                  <text x={getX(d.x)} y={getY(0) + 15} textAnchor="middle" fontSize="11" fill="#374151">
                    {d.x}
                  </text>
                </g>
              ))}

              {/* Selected x indicator */}
              <line x1={getX(selectedX)} y1={margin.top} x2={getX(selectedX)} y2={getY(0)} 
                stroke="#06b6d4" strokeWidth={2} strokeDasharray="4,4" />
              <circle cx={getX(selectedX)} cy={getY(selectedX / 6)} r={6} fill="#06b6d4" stroke="white" strokeWidth={2} />
            </svg>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>CDF</strong> 鏄?PMF 鐨?strong>绱姞</strong>锛欶<sub>X</sub>(x) = 危<sub>t鈮</sub> p<sub>X</sub>(t)銆?
        瀵逛簬绂绘暎闅忔満鍙橀噺锛孋DF 鏄?strong>闃舵鍑芥暟</strong>锛屾瘡涓彇鍊煎鏈変竴涓烦璺冦€?
        鍖洪棿姒傜巼锛歅r(a 鈮?X 鈮?b) = F(b) - F(a-1)銆?
      </div>
    </div>
  );
}
