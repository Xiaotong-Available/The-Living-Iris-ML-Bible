'use client';
import { useState } from 'react';

export default function ReverseConditionalPlay() {
  const [muX] = useState(0);
  const [muY] = useState(0);
  const [sigmaX] = useState(1.5);
  const [sigmaY] = useState(1);
  const [rho, setRho] = useState(0.7);
  const [yValue, setYValue] = useState(0);
  const [viewMode, setViewMode] = useState<'both' | 'x-given-y' | 'y-given-x'>('both');

  const width = 500, height = 450;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Conditional expectation E(X|Y=y) - reverse direction
  const conditionalExpectationXgivenY = (y: number) => {
    return muX + (rho * sigmaX / sigmaY) * (y - muY);
  };

  // Conditional expectation E(Y|X=x) - forward direction
  const conditionalExpectationYgivenX = (x: number) => {
    return muY + (rho * sigmaY / sigmaX) * (x - muX);
  };

  // Conditional variance var(X|Y=y) - constant!
  const conditionalVarianceXgivenY = sigmaX * sigmaX * (1 - rho * rho);
  const conditionalStdXgivenY = Math.sqrt(conditionalVarianceXgivenY);

  // Conditional variance var(Y|X=x) - constant!
  const conditionalVarianceYgivenX = sigmaY * sigmaY * (1 - rho * rho);
  const conditionalStdYgivenX = Math.sqrt(conditionalVarianceYgivenX);

  // Generate contour lines for joint PDF
  const generateContours = () => {
    const contours = [];
    const levels = [0.02, 0.05, 0.1, 0.15];
    
    for (const level of levels) {
      const points = [];
      for (let angle = 0; angle <= 2 * Math.PI; angle += 0.1) {
        const t = Math.sqrt(-2 * (1 - rho * rho) * Math.log(level * 2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho)));
        const x = muX + t * sigmaX * Math.cos(angle);
        const y = muY + t * sigmaY * (rho * Math.cos(angle) + Math.sqrt(1 - rho * rho) * Math.sin(angle));
        points.push({ x, y });
      }
      contours.push(points);
    }
    return contours;
  };

  const scale2D = (val: number, range: number = 4) => {
    return margin.left + chartW / 2 + (val / range) * (chartW / 2);
  };

  const contours = generateContours();
  const currentCondMeanXgivenY = conditionalExpectationXgivenY(yValue);

  // Regression lines
  const regressionLineXgivenY = [];
  for (let y = -4; y <= 4; y += 0.5) {
    regressionLineXgivenY.push({ x: conditionalExpectationXgivenY(y), y });
  }

  const regressionLineYgivenX = [];
  for (let x = -4; x <= 4; x += 0.5) {
    regressionLineYgivenX.push({ x, y: conditionalExpectationYgivenX(x) });
  }

  // Slopes
  const slopeXgivenY = (rho * sigmaX) / sigmaY;
  const slopeYgivenX = (rho * sigmaY) / sigmaX;

  return (
    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔄 条件期望的对称性：X|Y vs Y|X
        </h3>
        <p className="text-sm text-slate-500">Symmetry of Conditional Expectations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">参数设置</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">相关系数 ρ = {rho.toFixed(2)}</label>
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
                <label className="text-xs text-slate-600">给定 Y = {yValue.toFixed(1)}</label>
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
            <h4 className="font-bold text-slate-700 mb-3">显示模式</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={viewMode === 'both'}
                  onChange={() => setViewMode('both')}
                />
                两个回归线
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={viewMode === 'x-given-y'}
                  onChange={() => setViewMode('x-given-y')}
                />
                仅E(X|Y)
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={viewMode === 'y-given-x'}
                  onChange={() => setViewMode('y-given-x')}
                />
                仅E(Y|X)
              </label>
            </div>
          </div>

          <div className="bg-pink-100 rounded-lg p-4">
            <div className="text-xs text-pink-700 space-y-2">
              <div><strong>E(X|Y=y) - 反向：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-xs">
                E(X|Y={yValue.toFixed(1)}) = {currentCondMeanXgivenY.toFixed(3)}
              </div>
              <div className="mt-2">
                <strong>斜率：</strong><br/>
                dy/dx = ρσ<sub>X</sub>/σ<sub>Y</sub> = {slopeXgivenY.toFixed(3)}
              </div>
            </div>
          </div>

          <div className="bg-rose-100 rounded-lg p-4">
            <div className="text-xs text-rose-700 space-y-2">
              <div><strong>条件方差比较：</strong></div>
              <div className="space-y-1">
                <div className="bg-white rounded p-2 text-xs">
                  var(X|Y=y) = {conditionalVarianceXgivenY.toFixed(3)}
                </div>
                <div className="bg-white rounded p-2 text-xs">
                  var(Y|X=x) = {conditionalVarianceYgivenX.toFixed(3)}
                </div>
              </div>
              <div className="text-green-600 mt-2">
                ✓ 两者都是定值！
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              两条回归线的对称关系
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-reverse" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-reverse)" />

              {/* Contour lines */}
              {contours.map((contour, i) => (
                <path
                  key={i}
                  d={contour.map((p, j) => 
                    `${j === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(-p.y)}`
                  ).join(' ') + ' Z'}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth={1}
                  opacity={0.5}
                />
              ))}

              {/* Regression line Y|X (red) */}
              {(viewMode === 'both' || viewMode === 'y-given-x') && (
                <>
                  <path
                    d={regressionLineYgivenX.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(-p.y)}`
                    ).join(' ')}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth={3}
                    opacity={0.7}
                  />
                  {/* Parallel lines for Y|X */}
                  <line
                    x1={scale2D(-4)}
                    y1={scale2D(-(conditionalExpectationYgivenX(-4) + conditionalStdYgivenX))}
                    x2={scale2D(4)}
                    y2={scale2D(-(conditionalExpectationYgivenX(4) + conditionalStdYgivenX))}
                    stroke="#ef4444"
                    strokeWidth={1}
                    strokeDasharray="3,3"
                    opacity={0.4}
                  />
                  <line
                    x1={scale2D(-4)}
                    y1={scale2D(-(conditionalExpectationYgivenX(-4) - conditionalStdYgivenX))}
                    x2={scale2D(4)}
                    y2={scale2D(-(conditionalExpectationYgivenX(4) - conditionalStdYgivenX))}
                    stroke="#ef4444"
                    strokeWidth={1}
                    strokeDasharray="3,3"
                    opacity={0.4}
                  />
                </>
              )}

              {/* Regression line X|Y (blue) */}
              {(viewMode === 'both' || viewMode === 'x-given-y') && (
                <>
                  <path
                    d={regressionLineXgivenY.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(-p.y)}`
                    ).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    opacity={0.7}
                  />
                  {/* Parallel lines for X|Y */}
                  <line
                    x1={scale2D(conditionalExpectationXgivenY(-4) + conditionalStdXgivenY)}
                    y1={scale2D(-(-4))}
                    x2={scale2D(conditionalExpectationXgivenY(4) + conditionalStdXgivenY)}
                    y2={scale2D(-(4))}
                    stroke="#3b82f6"
                    strokeWidth={1}
                    strokeDasharray="3,3"
                    opacity={0.4}
                  />
                  <line
                    x1={scale2D(conditionalExpectationXgivenY(-4) - conditionalStdXgivenY)}
                    y1={scale2D(-(-4))}
                    x2={scale2D(conditionalExpectationXgivenY(4) - conditionalStdXgivenY)}
                    y2={scale2D(-(4))}
                    stroke="#3b82f6"
                    strokeWidth={1}
                    strokeDasharray="3,3"
                    opacity={0.4}
                  />
                </>
              )}

              {/* Horizontal line at Y = yValue */}
              <line
                x1={margin.left}
                y1={scale2D(-yValue)}
                x2={margin.left + chartW}
                y2={scale2D(-yValue)}
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5,5"
              />

              {/* Point at conditional expectation */}
              <circle
                cx={scale2D(currentCondMeanXgivenY)}
                cy={scale2D(-yValue)}
                r={6}
                fill="#3b82f6"
                stroke="white"
                strokeWidth={2}
              />

              {/* Center point */}
              <circle
                cx={scale2D(muX)}
                cy={scale2D(-muY)}
                r={5}
                fill="#9333ea"
                stroke="white"
                strokeWidth={2}
              />

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />

              <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="14" fill="#374151" fontWeight="bold">x</text>
              <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="14" fill="#374151" fontWeight="bold" transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>y</text>

              {/* Legend */}
              {(viewMode === 'both' || viewMode === 'y-given-x') && (
                <>
                  <line x1={margin.left + 10} y1={margin.top + 10} x2={margin.left + 40} y2={margin.top + 10} stroke="#ef4444" strokeWidth={3} opacity={0.7} />
                  <text x={margin.left + 45} y={margin.top + 14} fontSize="11" fill="#ef4444">E(Y|X=x)</text>
                </>
              )}
              {(viewMode === 'both' || viewMode === 'x-given-y') && (
                <>
                  <line x1={margin.left + 10} y1={margin.top + 28} x2={margin.left + 40} y2={margin.top + 28} stroke="#3b82f6" strokeWidth={3} opacity={0.7} />
                  <text x={margin.left + 45} y={margin.top + 32} fontSize="11" fill="#3b82f6">E(X|Y=y)</text>
                </>
              )}
            </svg>
          </div>

          {/* Comparison cards */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-4 border-2 border-red-200">
              <div className="text-sm font-medium text-red-800 mb-2">E(Y|X=x) - 正向</div>
              <div className="text-xs text-red-700 space-y-1">
                <div className="font-mono bg-white rounded p-2 text-xs">
                  μ<sub>Y</sub> + ρ(σ<sub>Y</sub>/σ<sub>X</sub>)(x-μ<sub>X</sub>)
                </div>
                <div className="mt-2">
                  • 斜率: {slopeYgivenX.toFixed(3)}<br/>
                  • var(Y|X): {conditionalVarianceYgivenX.toFixed(3)}<br/>
                  • 用X预测Y
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border-2 border-blue-200">
              <div className="text-sm font-medium text-blue-800 mb-2">E(X|Y=y) - 反向</div>
              <div className="text-xs text-blue-700 space-y-1">
                <div className="font-mono bg-white rounded p-2 text-xs">
                  μ<sub>X</sub> + ρ(σ<sub>X</sub>/σ<sub>Y</sub>)(y-μ<sub>Y</sub>)
                </div>
                <div className="mt-2">
                  • 斜率: {slopeXgivenY.toFixed(3)}<br/>
                  • var(X|Y): {conditionalVarianceXgivenY.toFixed(3)}<br/>
                  • 用Y预测X
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>两条回归线</strong> — 红色E(Y|X=x)和蓝色E(X|Y=y)，除非ρ=±1，否则两条线不重合</li>
          <li><strong>斜率关系</strong> — 斜率之积 = ρ²，即(ρσ<sub>Y</sub>/σ<sub>X</sub>) · (ρσ<sub>X</sub>/σ<sub>Y</sub>) = ρ²</li>
          <li><strong>交点</strong> — 两条回归线在(μ<sub>X</sub>, μ<sub>Y</sub>)处相交（紫色点）</li>
          <li><strong>对称性</strong> — 两条线关于椭圆主轴对称，但不关于y=x对称</li>
          <li><strong>条件方差</strong> — 两个条件方差都是定值，分别对应两个方向的不确定性</li>
          <li><strong>回归不可逆</strong> — E(Y|X)和E(X|Y)的逆不是彼此，这是回归的重要特性</li>
        </ul>
      </div>
    </div>
  );
}
