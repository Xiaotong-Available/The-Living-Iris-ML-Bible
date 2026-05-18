'use client';
import { useState } from 'react';

export default function ConditionalGaussian2DPlay() {
  const [muX] = useState(0);
  const [muY] = useState(0);
  const [sigmaX] = useState(1);
  const [sigmaY] = useState(1.5);
  const [rho, setRho] = useState(0.7);
  const [xValue, setXValue] = useState(0);
  const [viewMode, setViewMode] = useState<'contour' | 'projection'>('contour');

  const width = 450, height = 450;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Conditional expectation E(Y|X=x)
  const conditionalExpectation = (x: number) => {
    return muY + (rho * sigmaY / sigmaX) * (x - muX);
  };

  // Conditional variance var(Y|X=x) - constant!
  const conditionalVariance = sigmaY * sigmaY * (1 - rho * rho);
  const conditionalStd = Math.sqrt(conditionalVariance);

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

  // Generate contour lines for joint PDF
  const generateContours = () => {
    const contours = [];
    const levels = [0.02, 0.05, 0.1, 0.15];
    
    for (const level of levels) {
      const points = [];
      for (let angle = 0; angle <= 2 * Math.PI; angle += 0.1) {
        // Approximate contour using parametric form
        const t = Math.sqrt(-2 * (1 - rho * rho) * Math.log(level * 2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho)));
        const x = muX + t * sigmaX * Math.cos(angle);
        const y = muY + t * sigmaY * (rho * Math.cos(angle) + Math.sqrt(1 - rho * rho) * Math.sin(angle));
        points.push({ x, y });
      }
      contours.push(points);
    }
    return contours;
  };

  // Generate conditional PDF curves at different x values
  const generateConditionalCurves = () => {
    const xValues = [-2, -1, 0, 1, 2];
    const curves = [];
    
    for (const x of xValues) {
      const points = [];
      const condMean = conditionalExpectation(x);
      const yMin = condMean - 3 * conditionalStd;
      const yMax = condMean + 3 * conditionalStd;
      
      for (let i = 0; i <= 50; i++) {
        const y = yMin + (yMax - yMin) * i / 50;
        // Conditional PDF is N(condMean, conditionalStd)
        const pdf = Math.exp(-((y - condMean) ** 2) / (2 * conditionalVariance)) / 
                    (Math.sqrt(2 * Math.PI) * conditionalStd);
        points.push({ y, pdf });
      }
      curves.push({ x, points, condMean });
    }
    return curves;
  };

  const scale2D = (val: number, range: number = 4) => {
    return margin.left + chartW / 2 + (val / range) * (chartW / 2);
  };

  const contours = generateContours();
  const conditionalCurves = generateConditionalCurves();
  const currentCondMean = conditionalExpectation(xValue);

  // Regression line points
  const regressionLine = [];
  for (let x = -4; x <= 4; x += 0.5) {
    regressionLine.push({ x, y: conditionalExpectation(x) });
  }

  // Slope of regression line
  const slope = (rho * sigmaY) / sigmaX;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📈 条件期望与条件方差：线性关系
        </h3>
        <p className="text-sm text-slate-500">Conditional Expectation & Variance</p>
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
                <label className="text-xs text-slate-600">给定 X = {xValue.toFixed(1)}</label>
                <input
                  type="range"
                  min="-2"
                  max="2"
                  step="0.5"
                  value={xValue}
                  onChange={(e) => setXValue(parseFloat(e.target.value))}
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
                  checked={viewMode === 'contour'}
                  onChange={() => setViewMode('contour')}
                />
                等高线视图
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={viewMode === 'projection'}
                  onChange={() => setViewMode('projection')}
                />
                投影视图
              </label>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-xs text-indigo-700 space-y-2">
              <div><strong>条件期望（公式7）：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-xs">
                E(Y|X={xValue.toFixed(1)}) = {currentCondMean.toFixed(3)}
              </div>
              <div className="mt-2">
                <strong>线性关系：</strong><br/>
                斜率 = ρσ<sub>Y</sub>/σ<sub>X</sub> = {slope.toFixed(3)}<br/>
                截距 = μ<sub>Y</sub> - 斜率·μ<sub>X</sub> = {muY.toFixed(3)}
              </div>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>条件方差（公式9）：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-xs">
                var(Y|X=x) = {conditionalVariance.toFixed(3)}
              </div>
              <div className="mt-2">
                <strong>条件标准差：</strong><br/>
                σ<sub>Y|X</sub> = {conditionalStd.toFixed(3)}<br/>
                <span className="text-green-600">✓ 是定值，不随X变化！</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-2">
          {viewMode === 'contour' ? (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                联合PDF等高线 + 条件期望线性关系
              </div>

              <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                <defs>
                  <pattern id="grid-cond2d" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                  </pattern>
                </defs>

                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-cond2d)" />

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

                {/* Regression line (conditional expectation) */}
                <path
                  d={regressionLine.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(-p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth={3}
                />

                {/* Vertical line at X = xValue */}
                <line
                  x1={scale2D(xValue)}
                  y1={margin.top}
                  x2={scale2D(xValue)}
                  y2={margin.top + chartH}
                  stroke="#3b82f6"
                  strokeWidth={2}
                  strokeDasharray="5,5"
                />

                {/* Point at conditional expectation */}
                <circle
                  cx={scale2D(xValue)}
                  cy={scale2D(-currentCondMean)}
                  r={6}
                  fill="#ef4444"
                  stroke="white"
                  strokeWidth={2}
                />

                {/* Parallel lines showing constant variance */}
                <line
                  x1={scale2D(-4)}
                  y1={scale2D(-(conditionalExpectation(-4) + conditionalStd))}
                  x2={scale2D(4)}
                  y2={scale2D(-(conditionalExpectation(4) + conditionalStd))}
                  stroke="#10b981"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                  opacity={0.7}
                />
                <line
                  x1={scale2D(-4)}
                  y1={scale2D(-(conditionalExpectation(-4) - conditionalStd))}
                  x2={scale2D(4)}
                  y2={scale2D(-(conditionalExpectation(4) - conditionalStd))}
                  stroke="#10b981"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                  opacity={0.7}
                />

                {/* Axes */}
                <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
                <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />

                <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="14" fill="#374151" fontWeight="bold">x</text>
                <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="14" fill="#374151" fontWeight="bold" transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>y</text>

                {/* Legend */}
                <line x1={margin.left + 10} y1={margin.top + 10} x2={margin.left + 40} y2={margin.top + 10} stroke="#ef4444" strokeWidth={3} />
                <text x={margin.left + 45} y={margin.top + 14} fontSize="11" fill="#ef4444">E(Y|X=x)</text>
                
                <line x1={margin.left + 10} y1={margin.top + 28} x2={margin.left + 40} y2={margin.top + 28} stroke="#10b981" strokeWidth={1} strokeDasharray="3,3" />
                <text x={margin.left + 45} y={margin.top + 32} fontSize="11" fill="#10b981">±σ<tspan fontSize="9" dy="2">Y|X</tspan></text>
              </svg>
            </div>
          ) : (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                不同X值下的条件PDF f<sub>Y|X</sub>(y|x)
              </div>

              <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-cond2d)" />

                {/* Draw conditional PDF curves at different x values */}
                {conditionalCurves.map((curve, i) => {
                  const color = curve.x === xValue ? '#ef4444' : '#94a3b8';
                  const strokeWidth = curve.x === xValue ? 3 : 1.5;
                  const maxPdf = Math.max(...curve.points.map(p => p.pdf));
                  
                  return (
                    <g key={i}>
                      <path
                        d={curve.points.map((p, j) => {
                          const yPos = scale2D(-p.y);
                          const xPos = margin.left + (p.pdf / maxPdf) * (chartW / 5);
                          return `${j === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
                        }).join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        opacity={curve.x === xValue ? 1 : 0.5}
                      />
                      {/* Label */}
                      <text
                        x={margin.left + chartW - 30}
                        y={scale2D(-curve.condMean)}
                        fontSize="10"
                        fill={color}
                        opacity={curve.x === xValue ? 1 : 0.6}
                      >
                        x={curve.x.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                {/* Y axis */}
                <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
                <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="14" fill="#374151" fontWeight="bold" transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>y</text>
                <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="12" fill="#374151">PDF</text>
              </svg>
            </div>
          )}

          {/* Formula cards */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-4 border-2 border-red-200">
              <div className="text-sm font-medium text-red-800 mb-2">条件期望（线性）</div>
              <div className="text-xs text-red-700 font-mono bg-white rounded p-2">
                E(Y|X=x) = μ<sub>Y</sub> + ρ(σ<sub>Y</sub>/σ<sub>X</sub>)(x-μ<sub>X</sub>)
              </div>
              <div className="text-xs text-red-600 mt-2">
                • 随X<strong>线性变化</strong><br/>
                • 斜率=ρσ<sub>Y</sub>/σ<sub>X</sub><br/>
                • 过点(μ<sub>X</sub>, μ<sub>Y</sub>)<br/>
                • <strong>这是回归线！</strong>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border-2 border-purple-200">
              <div className="text-sm font-medium text-purple-800 mb-2">条件方差（定值）</div>
              <div className="text-xs text-purple-700 font-mono bg-white rounded p-2">
                var(Y|X=x) = σ<sub>Y</sub>²(1-ρ²)
              </div>
              <div className="text-xs text-purple-600 mt-2">
                • <strong>不随X变化</strong><br/>
                • 条件标准差是定值<br/>
                • 等高线平行<br/>
                • 曲线形状相同
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>条件期望E(Y|X=x)</strong> — 红色直线，随X线性变化，斜率为ρσ<sub>Y</sub>/σ<sub>X</sub>，这就是OLS回归直线</li>
          <li><strong>条件方差var(Y|X=x)</strong> — 是定值σ<sub>Y</sub>²(1-ρ²)，不随X变化，这解释了为什么等高线是平行线</li>
          <li><strong>条件PDF曲线</strong> — 形状完全相同（标准差不变），只是中心位置移动（期望变化）</li>
          <li><strong>线性回归基础</strong> — 条件期望的线性关系为最小二乘法（OLS）提供了理论依据</li>
          <li><strong>平行四边形</strong> — 绿色虚线表示±σ<sub>Y|X</sub>，形成平行四边形，将在第15章再次出现</li>
        </ul>
      </div>
    </div>
  );
}
