'use client';
import { useState, useMemo } from 'react';

// Bivariate Gaussian PDF
const bivariateGaussianPDF = (
  x: number, 
  y: number, 
  muX: number, 
  muY: number, 
  sigmaX: number, 
  sigmaY: number, 
  rho: number
) => {
  const z1 = Math.pow((x - muX) / sigmaX, 2);
  const z2 = Math.pow((y - muY) / sigmaY, 2);
  const z3 = 2 * rho * ((x - muX) / sigmaX) * ((y - muY) / sigmaY);
  const exponent = -(z1 + z2 - z3) / (2 * (1 - rho * rho));
  const coef = 1 / (2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho));
  return coef * Math.exp(exponent);
};

// Univariate Gaussian PDF
const univariateGaussianPDF = (x: number, mu: number, sigma: number) => {
  return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
};

type ViewMode = '3d' | 'contour' | 'both';

export default function BivariateGaussianPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(2);
  const [rho, setRho] = useState(0.75);
  const [viewMode, setViewMode] = useState<ViewMode>('contour');
  const [showMarginals, setShowMarginals] = useState(true);

  const width = 600, height = 600;
  const margin = { top: 60, right: 60, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Grid range
  const xMin = muX - 4 * sigmaX;
  const xMax = muX + 4 * sigmaX;
  const yMin = muY - 4 * sigmaY;
  const yMax = muY + 4 * sigmaY;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // Generate contour levels
  const contourLevels = useMemo(() => {
    const levels = [];
    const centerPDF = bivariateGaussianPDF(muX, muY, muX, muY, sigmaX, sigmaY, rho);
    
    for (let i = 1; i <= 5; i++) {
      levels.push(centerPDF * Math.exp(-0.5 * i * i));
    }
    return levels.reverse();
  }, [muX, muY, sigmaX, sigmaY, rho]);

  // Generate contour paths
  const contours = useMemo(() => {
    const paths = [];
    
    for (const level of contourLevels) {
      const points = [];
      const angleStep = 2 * Math.PI / 100;
      
      for (let angle = 0; angle <= 2 * Math.PI; angle += angleStep) {
        // Parametric form of ellipse
        const t = Math.sqrt(-2 * Math.log(level * 2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho)));
        
        const cosTheta = Math.cos(angle);
        const sinTheta = Math.sin(angle);
        
        // Transform to get ellipse
        const det = 1 - rho * rho;
        const a = sigmaX / Math.sqrt(det);
        const b = sigmaY / Math.sqrt(det);
        const rotAngle = Math.atan2(2 * rho * sigmaX * sigmaY, sigmaX * sigmaX - sigmaY * sigmaY) / 2;
        
        const xLocal = t * a * cosTheta;
        const yLocal = t * b * sinTheta;
        
        const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
        const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
        
        const x = muX + xRot;
        const y = muY + yRot;
        
        points.push({ x, y });
      }
      
      paths.push(points);
    }
    
    return paths;
  }, [muX, muY, sigmaX, sigmaY, rho, contourLevels]);

  // Generate marginal distributions
  const marginalX = useMemo(() => {
    const points = [];
    const step = (xMax - xMin) / 100;
    for (let x = xMin; x <= xMax; x += step) {
      points.push({ x, y: univariateGaussianPDF(x, muX, sigmaX) });
    }
    return points;
  }, [xMin, xMax, muX, sigmaX]);

  const marginalY = useMemo(() => {
    const points = [];
    const step = (yMax - yMin) / 100;
    for (let y = yMin; y <= yMax; y += step) {
      points.push({ y, x: univariateGaussianPDF(y, muY, sigmaY) });
    }
    return points;
  }, [yMin, yMax, muY, sigmaY]);

  const maxMarginalX = Math.max(...marginalX.map(p => p.y));
  const maxMarginalY = Math.max(...marginalY.map(p => p.x));

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎯 二元高斯分布交互式可视化
        </h3>
        <p className="text-sm text-slate-500">Bivariate Gaussian Distribution</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">质心 (μ_X, μ_Y)</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">μ_X</label>
                <input
                  type="range"
                  min="-3"
                  max="3"
                  step="0.5"
                  value={muX}
                  onChange={(e) => setMuX(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{muX}</div>
              </div>
              <div>
                <label className="text-xs text-slate-600">μ_Y</label>
                <input
                  type="range"
                  min="-3"
                  max="3"
                  step="0.5"
                  value={muY}
                  onChange={(e) => setMuY(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{muY}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">标准差 (σ_X, σ_Y)</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">σ_X</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.25"
                  value={sigmaX}
                  onChange={(e) => setSigmaX(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{sigmaX}</div>
              </div>
              <div>
                <label className="text-xs text-slate-600">σ_Y</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.25"
                  value={sigmaY}
                  onChange={(e) => setSigmaY(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{sigmaY}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">相关系数 ρ</h4>
            <div>
              <input
                type="range"
                min="-0.95"
                max="0.95"
                step="0.05"
                value={rho}
                onChange={(e) => setRho(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-center font-mono">{rho.toFixed(2)}</div>
              <div className="text-xs text-center text-slate-500 mt-1">
                {rho > 0.7 ? '强正相关' : rho > 0.3 ? '中等正相关' : rho > -0.3 ? '弱相关/独立' : rho > -0.7 ? '中等负相关' : '强负相关'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示选项</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMarginals}
                  onChange={(e) => setShowMarginals(e.target.checked)}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">显示边缘分布</span>
              </label>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">当前参数</div>
            <div className="text-xs text-purple-700 space-y-1 font-mono">
              <div>N([{muX}, {muY}], Σ)</div>
              <div className="text-[10px] mt-2">
                Σ = [{sigmaX.toFixed(2)}², {(rho * sigmaX * sigmaY).toFixed(2)}]<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;[{(rho * sigmaX * sigmaY).toFixed(2)}, {sigmaY.toFixed(2)}²]
              </div>
            </div>
          </div>
        </div>

        {/* 右侧可视化 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              等高线图与边缘分布
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-bivariate" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
                <linearGradient id="contour-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Main plot area */}
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-bivariate)" />

              {/* Contour ellipses */}
              {contours.map((contour, i) => (
                <path
                  key={i}
                  d={contour.map((p, j) => 
                    `${j === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ') + ' Z'}
                  fill="none"
                  stroke={`hsl(${280 - i * 20}, 70%, ${60 - i * 5}%)`}
                  strokeWidth={2}
                />
              ))}

              {/* Center point */}
              <circle
                cx={scaleX(muX)}
                cy={scaleY(muY)}
                r={5}
                fill="#dc2626"
              />
              <text
                x={scaleX(muX) + 10}
                y={scaleY(muY) - 10}
                fontSize="11"
                fill="#dc2626"
                fontWeight="bold"
              >
                (μ_X, μ_Y)
              </text>

              {/* Axes */}
              <line
                x1={margin.left}
                y1={margin.top + chartH}
                x2={margin.left + chartW}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />
              <line
                x1={margin.left}
                y1={margin.top}
                x2={margin.left}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* Axis ticks and labels */}
              {Array.from({ length: 5 }, (_, i) => {
                const xVal = xMin + (xMax - xMin) * i / 4;
                const yVal = yMin + (yMax - yMin) * i / 4;
                return (
                  <g key={i}>
                    <line
                      x1={scaleX(xVal)}
                      y1={margin.top + chartH}
                      x2={scaleX(xVal)}
                      y2={margin.top + chartH + 5}
                      stroke="#374151"
                    />
                    <text
                      x={scaleX(xVal)}
                      y={margin.top + chartH + 18}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#64748b"
                    >
                      {xVal.toFixed(1)}
                    </text>
                    <line
                      x1={margin.left - 5}
                      y1={scaleY(yVal)}
                      x2={margin.left}
                      y2={scaleY(yVal)}
                      stroke="#374151"
                    />
                    <text
                      x={margin.left - 10}
                      y={scaleY(yVal)}
                      textAnchor="end"
                      fontSize="10"
                      fill="#64748b"
                      alignmentBaseline="middle"
                    >
                      {yVal.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Axis labels */}
              <text
                x={margin.left + chartW / 2}
                y={height - 10}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
              >
                X
              </text>
              <text
                x={15}
                y={margin.top + chartH / 2}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
                transform={`rotate(-90 15 ${margin.top + chartH / 2})`}
              >
                Y
              </text>

              {/* Marginal distributions */}
              {showMarginals && (
                <>
                  {/* Marginal X on top */}
                  <path
                    d={marginalX.map((p, i) => {
                      const y = margin.top - 10 - (p.y / maxMarginalX) * 40;
                      return `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />

                  {/* Marginal Y on right */}
                  <path
                    d={marginalY.map((p, i) => {
                      const x = margin.left + chartW + 10 + (p.x / maxMarginalY) * 40;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${scaleY(p.y)}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={2}
                  />
                </>
              )}
            </svg>
          </div>

          {/* Parameter effects */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm font-medium text-blue-700 mb-2">质心 (μ)</div>
              <div className="text-xs text-blue-600">
                决定椭圆中心位置，不影响形状
              </div>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-sm font-medium text-green-700 mb-2">标准差 (σ)</div>
              <div className="text-xs text-green-600">
                决定椭圆在X和Y方向的延展程度
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-2">相关系数 (ρ)</div>
              <div className="text-xs text-purple-600">
                决定椭圆的倾斜程度和扁平程度
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>二元高斯分布特性：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>等高线形状：</strong>一系列同心旋转椭圆</li>
          <li><strong>边缘分布：</strong>X 和 Y 的边缘分布都是一元高斯分布</li>
          <li><strong>椭圆分布：</strong>二元高斯分布被称为椭圆分布 (Elliptical Distribution)</li>
          <li><strong>参数限制：</strong>ρ ∈ (-1, 1)，不能等于 ±1（否则分母为0）</li>
          <li><strong>独立性：</strong>当 ρ = 0 时，X 和 Y 独立，椭圆变为圆形（σ_X = σ_Y）或轴对齐椭圆</li>
        </ul>
      </div>
    </div>
  );
}
