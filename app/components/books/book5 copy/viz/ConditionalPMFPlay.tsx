'use client';
import { useState } from 'react';

export default function ConditionalPMFPlay() {
  const [conditionType, setConditionType] = useState<'Y' | 'X'>('Y');
  const [conditionValue, setConditionValue] = useState(4);

  // Joint PMF (9x9 grid)
  const size = 9;
  const jointPMF: number[][] = [];
  
  // Generate a correlated distribution
  for (let i = 0; i < size; i++) {
    jointPMF[i] = [];
    for (let j = 0; j < size; j++) {
      const cx = 4, cy = 4;
      const dist = Math.sqrt(Math.pow(i - cx, 2) + Math.pow(j - cy, 2));
      jointPMF[i][j] = Math.exp(-dist * 0.5);
    }
  }
  
  // Normalize
  const total = jointPMF.flat().reduce((a, b) => a + b, 0);
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      jointPMF[i][j] /= total;
    }
  }

  // Calculate marginals
  const marginalX = jointPMF.map(row => row.reduce((a, b) => a + b, 0));
  const marginalY = Array(size).fill(0).map((_, j) => 
    jointPMF.reduce((sum, row) => sum + row[j], 0)
  );

  // Calculate conditional PMF
  const getConditionalPMF = () => {
    if (conditionType === 'Y') {
      // p(X|Y=y): for each x, p(x,y) / p_Y(y)
      const y = conditionValue;
      const pY = marginalY[y];
      return jointPMF.map(row => row[y] / pY);
    } else {
      // p(Y|X=x): for each y, p(x,y) / p_X(x)
      const x = conditionValue;
      const pX = marginalX[x];
      return jointPMF[x].map(p => p / pX);
    }
  };

  const conditionalPMF = getConditionalPMF();
  const sumConditional = conditionalPMF.reduce((a, b) => a + b, 0);

  // SVG dimensions
  const width = 320, height = 180;
  const margin = { top: 25, right: 20, bottom: 35, left: 45 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const barWidth = chartW / size * 0.7;
  const getX = (i: number) => margin.left + (i + 0.5) * (chartW / size);
  const getY = (p: number) => margin.top + chartH - p * chartH * 3;

  const maxP = Math.max(...conditionalPMF);

  return (
    <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 鏉′欢姒傜巼 PMF 鍙鍖?/h3>
        <p className="text-sm text-slate-500">鐞嗚В鏉′欢姒傜巼涓庤仈鍚堛€佽竟缂樻鐜囩殑鍏崇郴</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨鏉′欢绫诲瀷</div>
            <div className="flex gap-2">
              <button
                onClick={() => setConditionType('Y')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  conditionType === 'Y'
                    ? 'bg-violet-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                p(X | Y=y)
              </button>
              <button
                onClick={() => setConditionType('X')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  conditionType === 'X'
                    ? 'bg-fuchsia-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                p(Y | X=x)
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              閫夋嫨 {conditionType} 鐨勫€?
            </div>
            <div className="flex gap-1 flex-wrap">
              {Array(size).fill(0).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setConditionValue(i)}
                  className={`w-8 h-8 rounded text-sm font-mono ${
                    conditionValue === i
                      ? conditionType === 'Y' ? 'bg-violet-500 text-white' : 'bg-fuchsia-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          {/* Formula */}
          <div className={`${conditionType === 'Y' ? 'bg-violet-100' : 'bg-fuchsia-100'} rounded-lg p-4`}>
            <div className="text-sm font-medium text-slate-700 mb-2">璐濆彾鏂叕寮?/div>
            <div className={`font-mono text-sm ${conditionType === 'Y' ? 'text-violet-700' : 'text-fuchsia-700'}`}>
              {conditionType === 'Y' ? (
                <>p<sub>X|Y</sub>(x|{conditionValue}) = p<sub>X,Y</sub>(x,{conditionValue}) / p<sub>Y</sub>({conditionValue})</>
              ) : (
                <>p<sub>Y|X</sub>(y|{conditionValue}) = p<sub>X,Y</sub>({conditionValue},y) / p<sub>X</sub>({conditionValue})</>
              )}
            </div>
          </div>

          {/* Verification */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">褰掍竴鍖栭獙璇?/div>
            <div className="text-xs font-mono">
              <div>
                {conditionType === 'Y' ? '危鈧? : '危岬?} p({conditionType === 'Y' ? 'x' : 'y'}|{conditionType}={conditionValue}) = {sumConditional.toFixed(4)}
              </div>
              <div className="text-green-600 mt-1">
                鉁?鏉′欢姒傜巼姹傚拰 = 1
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 space-y-4">
          {/* Joint slice */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              鑱斿悎姒傜巼鍒囩墖: p<sub>X,Y</sub>({conditionType === 'Y' ? `x, ${conditionValue}` : `${conditionValue}, y`})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[0, 0.1, 0.2, 0.3].map(p => (
                <g key={p}>
                  <line x1={margin.left} y1={getY(p)} x2={width - margin.right} y2={getY(p)}
                    stroke="#e2e8f0" strokeDasharray="2,2" />
                  <text x={margin.left - 5} y={getY(p) + 4} textAnchor="end" fontSize="9" fill="#64748b">
                    {p.toFixed(2)}
                  </text>
                </g>
              ))}

              {/* Bars */}
              {(conditionType === 'Y' 
                ? jointPMF.map(row => row[conditionValue])
                : jointPMF[conditionValue]
              ).map((p, i) => (
                <g key={i}>
                  <rect
                    x={getX(i) - barWidth/2}
                    y={getY(p)}
                    width={barWidth}
                    height={getY(0) - getY(p)}
                    fill={conditionType === 'Y' ? '#8b5cf6' : '#d946ef'}
                    fillOpacity={0.6}
                  />
                  <text x={getX(i)} y={getY(0) + 12} textAnchor="middle" fontSize="10" fill="#374151">
                    {i}
                  </text>
                </g>
              ))}

              {/* Axis labels */}
              <text x={width/2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">
                {conditionType === 'Y' ? 'X' : 'Y'}
              </text>
            </svg>

            <div className="text-center text-xs text-slate-500 mt-1">
              杈圭紭姒傜巼 p<sub>{conditionType}</sub>({conditionValue}) = {
                conditionType === 'Y' ? marginalY[conditionValue].toFixed(4) : marginalX[conditionValue].toFixed(4)
              } (褰掍竴鍖栫郴鏁?
            </div>
          </div>

          {/* Conditional PMF */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              鏉′欢姒傜巼: p<sub>{conditionType === 'Y' ? 'X|Y' : 'Y|X'}</sub>({conditionType === 'Y' ? `x|${conditionValue}` : `y|${conditionValue}`})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[0, 0.1, 0.2, 0.3].map(p => (
                <g key={p}>
                  <line x1={margin.left} y1={getY(p)} x2={width - margin.right} y2={getY(p)}
                    stroke="#e2e8f0" strokeDasharray="2,2" />
                  <text x={margin.left - 5} y={getY(p) + 4} textAnchor="end" fontSize="9" fill="#64748b">
                    {p.toFixed(2)}
                  </text>
                </g>
              ))}

              {/* Bars */}
              {conditionalPMF.map((p, i) => (
                <g key={i}>
                  <rect
                    x={getX(i) - barWidth/2}
                    y={getY(p)}
                    width={barWidth}
                    height={getY(0) - getY(p)}
                    fill={conditionType === 'Y' ? '#7c3aed' : '#c026d3'}
                  />
                  <text x={getX(i)} y={getY(0) + 12} textAnchor="middle" fontSize="10" fill="#374151">
                    {i}
                  </text>
                </g>
              ))}

              {/* Axis labels */}
              <text x={width/2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">
                {conditionType === 'Y' ? 'X' : 'Y'}
              </text>
            </svg>

            <div className="text-center text-xs text-slate-500 mt-1">
              鑱斿悎鍒囩墖 梅 杈圭紭姒傜巼 = 鏉′欢姒傜巼锛堝綊涓€鍖栬繃绋嬶級
            </div>
          </div>

          {/* Comparison with marginal */}
          <div className="bg-slate-50 rounded-lg p-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">
                瀵规瘮锛氳竟缂?p<sub>{conditionType === 'Y' ? 'X' : 'Y'}</sub> vs 鏉′欢 p<sub>{conditionType === 'Y' ? 'X|Y' : 'Y|X'}</sub>
              </span>
              <span className="text-slate-500 text-xs">
                褰㈢姸{conditionType === 'Y' ? (Math.abs(marginalX[conditionValue] - conditionalPMF[conditionValue]) < 0.01 ? '鐩稿悓' : '涓嶅悓') : '涓嶅悓'} 鈫?
                {conditionType === 'Y' ? (Math.abs(marginalX[conditionValue] - conditionalPMF[conditionValue]) < 0.01 ? ' 鍙兘鐙珛' : ' 涓嶇嫭绔?) : ' 闇€楠岃瘉'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏉′欢姒傜巼</strong> p(X|Y=y) = p(X,Y) / p(Y) 鏄竴涓?strong>褰掍竴鍖?/strong>杩囩▼锛?
        鑱斿悎姒傜巼鍒囩墖闄や互杈圭紭姒傜巼锛屼娇鏉′欢姒傜巼姹傚拰涓?1銆?
        鏉′欢 Y=y 鎴愪负<strong>鏂扮殑鏍锋湰绌洪棿</strong>銆?
      </div>
    </div>
  );
}
