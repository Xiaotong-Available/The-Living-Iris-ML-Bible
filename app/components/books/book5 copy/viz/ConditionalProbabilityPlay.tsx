'use client';
import { useState } from 'react';

export default function ConditionalProbabilityPlay() {
  const [muX] = useState(0);
  const [muY] = useState(0);
  const [sigmaX] = useState(1);
  const [sigmaY] = useState(1);
  const [rho, setRho] = useState(0.7);
  const [yValue, setYValue] = useState(0);
  const [showJoint, setShowJoint] = useState(true);
  const [showMarginal, setShowMarginal] = useState(true);
  const [showConditional, setShowConditional] = useState(true);

  const width = 500, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Bivariate Gaussian PDF
  const bivariateGaussian = (x: number, y: number) => {
    const dx = x - muX;
    const dy = y - muY;
    const z = (dx * dx) / (sigmaX * sigmaX) 
            - (2 * rho * dx * dy) / (sigmaX * sigmaY)
            + (dy * dy) / (sigmaY * sigmaY);
    const denom = 2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho);
    return Math.exp(-z / (2 * (1 - rho * rho))) / denom;
  };

  // Marginal PDF for Y
  const marginalY = (y: number) => {
    const dy = y - muY;
    return Math.exp(-(dy * dy) / (2 * sigmaY * sigmaY)) / (Math.sqrt(2 * Math.PI) * sigmaY);
  };

  // Marginal PDF for X
  const marginalX = (x: number) => {
    const dx = x - muX;
    return Math.exp(-(dx * dx) / (2 * sigmaX * sigmaX)) / (Math.sqrt(2 * Math.PI) * sigmaX);
  };

  // Joint PDF at y = yValue
  const jointAtY = (x: number) => {
    return bivariateGaussian(x, yValue);
  };

  // Conditional PDF: f(x|y)
  const conditionalPDF = (x: number) => {
    const joint = bivariateGaussian(x, yValue);
    const marginal = marginalY(yValue);
    return joint / marginal;
  };

  // Generate curve points
  const generateCurve = (fn: (x: number) => number, xMin: number, xMax: number) => {
    const points = [];
    const numPoints = 100;
    for (let i = 0; i <= numPoints; i++) {
      const x = xMin + (xMax - xMin) * i / numPoints;
      const y = fn(x);
      points.push({ x, y });
    }
    return points;
  };

  const xMin = -4, xMax = 4;
  const marginalCurve = generateCurve(marginalX, xMin, xMax);
  const jointCurve = generateCurve(jointAtY, xMin, xMax);
  const conditionalCurve = generateCurve(conditionalPDF, xMin, xMax);

  // Find max values for scaling
  const maxMarginal = Math.max(...marginalCurve.map(p => p.y));
  const maxJoint = Math.max(...jointCurve.map(p => p.y));
  const maxConditional = Math.max(...conditionalCurve.map(p => p.y));
  const maxY = Math.max(maxMarginal, maxJoint, maxConditional) * 1.1;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - (y / maxY) * chartH;

  const marginalYValue = marginalY(yValue);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 鑱斿悎姒傜巼涓庢潯浠舵鐜囩殑鍏崇郴
        </h3>
        <p className="text-sm text-slate-500">Joint vs Conditional Probability</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍙傛暟璁剧疆</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">鐩稿叧绯绘暟 蟻 = {rho.toFixed(2)}</label>
                <input
                  type="range"
                  min="-0.9"
                  max="0.9"
                  step="0.1"
                  value={rho}
                  onChange={(e) => setRho(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600">缁欏畾 Y = {yValue.toFixed(1)}</label>
                <input
                  type="range"
                  min="-2"
                  max="2"
                  step="0.5"
                  value={yValue}
                  onChange={(e) => setYValue(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showMarginal}
                  onChange={(e) => setShowMarginal(e.target.checked)}
                />
                杈圭紭PDF f<sub>X</sub>(x)
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showJoint}
                  onChange={(e) => setShowJoint(e.target.checked)}
                />
                鑱斿悎PDF f<sub>X,Y</sub>(x, y={yValue.toFixed(1)})
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showConditional}
                  onChange={(e) => setShowConditional(e.target.checked)}
                />
                鏉′欢PDF f<sub>X|Y</sub>(x | y={yValue.toFixed(1)})
              </label>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>鍏抽敭鍏崇郴锛?/strong></div>
              <div className="bg-white rounded p-2 font-mono text-xs">
                f<sub>X|Y</sub>(x|y) = f<sub>X,Y</sub>(x,y) / f<sub>Y</sub>(y)
              </div>
              <div className="mt-2">
                <strong>褰撳墠鍊硷細</strong><br/>
                f<sub>Y</sub>(y={yValue.toFixed(1)}) 鈮?{marginalYValue.toFixed(3)}
              </div>
              <div className="text-green-600 mt-2">
                褰掍竴鍖栧洜瀛?鈮?{(1/marginalYValue).toFixed(2)}脳
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              缁欏畾 Y = {yValue.toFixed(1)} 鏃剁殑姒傜巼瀵嗗害鍑芥暟
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-cond" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-cond)" />

              {/* Marginal PDF f_X(x) - gray */}
              {showMarginal && (
                <path
                  d={marginalCurve.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth={2}
                  strokeDasharray="5,5"
                />
              )}

              {/* Joint PDF f_{X,Y}(x, y) - red */}
              {showJoint && (
                <path
                  d={jointCurve.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth={3}
                />
              )}

              {/* Conditional PDF f_{X|Y}(x|y) - blue */}
              {showConditional && (
                <path
                  d={conditionalCurve.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth={3}
                />
              )}

              {/* X axis */}
              <line 
                x1={margin.left} 
                y1={margin.top + chartH} 
                x2={margin.left + chartW} 
                y2={margin.top + chartH} 
                stroke="#374151" 
                strokeWidth={2} 
              />
              
              {/* Y axis */}
              <line 
                x1={margin.left} 
                y1={margin.top} 
                x2={margin.left} 
                y2={margin.top + chartH} 
                stroke="#374151" 
                strokeWidth={2} 
              />

              {/* Axis labels */}
              <text 
                x={margin.left + chartW / 2} 
                y={height - 20} 
                textAnchor="middle" 
                fontSize="14" 
                fill="#374151" 
                fontWeight="bold"
              >
                x
              </text>
              <text 
                x={20} 
                y={margin.top + chartH / 2} 
                textAnchor="middle" 
                fontSize="14" 
                fill="#374151" 
                fontWeight="bold" 
                transform={`rotate(-90 20 ${margin.top + chartH / 2})`}
              >
                PDF
              </text>

              {/* Legend */}
              {showMarginal && (
                <g>
                  <line x1={margin.left + 10} y1={margin.top + 10} x2={margin.left + 40} y2={margin.top + 10} stroke="#94a3b8" strokeWidth={2} strokeDasharray="5,5" />
                  <text x={margin.left + 45} y={margin.top + 14} fontSize="11" fill="#64748b">f<tspan fontSize="9" dy="2">X</tspan><tspan dy="-2">(x)</tspan></text>
                </g>
              )}
              {showJoint && (
                <g>
                  <line x1={margin.left + 10} y1={margin.top + 30} x2={margin.left + 40} y2={margin.top + 30} stroke="#ef4444" strokeWidth={3} />
                  <text x={margin.left + 45} y={margin.top + 34} fontSize="11" fill="#ef4444">f<tspan fontSize="9" dy="2">X,Y</tspan><tspan dy="-2">(x,y)</tspan></text>
                </g>
              )}
              {showConditional && (
                <g>
                  <line x1={margin.left + 10} y1={margin.top + 50} x2={margin.left + 40} y2={margin.top + 50} stroke="#3b82f6" strokeWidth={3} />
                  <text x={margin.left + 45} y={margin.top + 54} fontSize="11" fill="#3b82f6">f<tspan fontSize="9" dy="2">X|Y</tspan><tspan dy="-2">(x|y)</tspan></text>
                </g>
              )}
            </svg>
          </div>

          {/* Explanation cards */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="bg-slate-100 rounded p-3 text-xs">
              <div className="font-bold text-slate-700 mb-1">杈圭紭PDF</div>
              <div className="text-slate-600">
                f<sub>X</sub>(x)锛歑鐨勫垎甯?br/>
                涓嶄緷璧朰鐨勫彇鍊?br/>
                鏇茬嚎涓嬮潰绉?1
              </div>
            </div>
            <div className="bg-red-50 rounded p-3 text-xs">
              <div className="font-bold text-red-700 mb-1">鑱斿悎PDF鍒囩墖</div>
              <div className="text-red-600">
                f<sub>X,Y</sub>(x,y)锛氬垏鐗?br/>
                Y鍥哄畾鏃剁殑鏇茬嚎<br/>
                闈㈢Н=f<sub>Y</sub>(y)
              </div>
            </div>
            <div className="bg-blue-50 rounded p-3 text-xs">
              <div className="font-bold text-blue-700 mb-1">鏉′欢PDF</div>
              <div className="text-blue-600">
                褰掍竴鍖栧悗鐨凱DF<br/>
                闄や互f<sub>Y</sub>(y)<br/>
                鏇茬嚎涓嬮潰绉?1
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鑱斿悎PDF f<sub>X,Y</sub>(x,y)</strong> 鈥?鍦╕=y澶勫垏涓€鍒€寰楀埌鐨勭孩鑹叉洸绾匡紝闈㈢Н绛変簬杈圭紭PDF f<sub>Y</sub>(y)</li>
          <li><strong>鏉′欢PDF f<sub>X|Y</sub>(x|y)</strong> 鈥?鐢╢<sub>Y</sub>(y)褰掍竴鍖栧悗鐨勮摑鑹叉洸绾匡紝闈㈢Н绛変簬1</li>
          <li><strong>褰掍竴鍖栧洜瀛?/strong> 鈥?鏉′欢PDF = 鑱斿悎PDF / f<sub>Y</sub>(y)锛岀浉褰撲簬鍦ㄩ珮搴︿笂鏀惧ぇ绾?/f<sub>Y</sub>(y)鍊?/li>
          <li><strong>鏉′欢鏈熸湜</strong> 鈥?钃濊壊鏇茬嚎鐨勫绉拌酱瀵瑰簲E(X|Y=y)锛岄殢Y鍙樺寲鑰岀Щ鍔?/li>
          <li><strong>鏉′欢鏂瑰樊</strong> 鈥?钃濊壊鏇茬嚎鐨勫舰鐘讹紙鏍囧噯宸級鍦ㄤ笉鍚孻鍊间笅淇濇寔涓嶅彉锛堥珮鏂垎甯冪壒鎬э級</li>
        </ul>
      </div>
    </div>
  );
}
