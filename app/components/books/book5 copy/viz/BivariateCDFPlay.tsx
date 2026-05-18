'use client';
import { useState, useMemo } from 'react';

// Standard normal CDF approximation
const stdNormalCDF = (x: number): number => {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989423 * Math.exp(-x * x / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return x > 0 ? 1 - p : p;
};

// Bivariate Gaussian CDF (approximation using numerical integration)
const bivariateCDF = (
  x: number,
  y: number,
  muX: number,
  muY: number,
  sigmaX: number,
  sigmaY: number,
  rho: number
): number => {
  // Transform to standard form
  const zx = (x - muX) / sigmaX;
  const zy = (y - muY) / sigmaY;
  
  // Use Owen's T function approximation for bivariate normal CDF
  // Simplified version - exact computation is complex
  const phi_zx = stdNormalCDF(zx);
  const phi_zy = stdNormalCDF(zy);
  
  if (Math.abs(rho) < 0.001) {
    return phi_zx * phi_zy;
  }
  
  // Approximate using correlation
  const adjustment = rho * Math.exp(-0.5 * (zx * zx + zy * zy - 2 * rho * zx * zy) / (1 - rho * rho)) / (2 * Math.PI * Math.sqrt(1 - rho * rho));
  
  return Math.max(0, Math.min(1, phi_zx * phi_zy + adjustment));
};

// Univariate Gaussian CDF
const univariateCDF = (x: number, mu: number, sigma: number) => {
  return stdNormalCDF((x - mu) / sigma);
};

export default function BivariateCDFPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(2);
  const [rho, setRho] = useState(0.75);
  const [showContours, setShowContours] = useState(true);
  const [showMarginals, setShowMarginals] = useState(true);
  const [selectedPoint, setSelectedPoint] = useState<{x: number, y: number} | null>(null);

  const width = 600, height = 600;
  const margin = { top: 80, right: 80, bottom: 80, left: 80 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Grid range
  const xMin = muX - 4 * sigmaX;
  const xMax = muX + 4 * sigmaX;
  const yMin = muY - 4 * sigmaY;
  const yMax = muY + 4 * sigmaY;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // Generate contour levels for CDF
  const contourLevels = [0.1, 0.3, 0.5, 0.7, 0.9];

  // Generate heatmap for CDF
  const heatmapData = useMemo(() => {
    const resolution = 40;
    const data = [];
    
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution; j++) {
        const x = xMin + (xMax - xMin) * i / resolution;
        const y = yMin + (yMax - yMin) * j / resolution;
        const cdf = bivariateCDF(x, y, muX, muY, sigmaX, sigmaY, rho);
        data.push({ x, y, value: cdf });
      }
    }
    
    return data;
  }, [muX, muY, sigmaX, sigmaY, rho, xMin, xMax, yMin, yMax]);

  // Generate marginal CDFs
  const marginalCDF_X = useMemo(() => {
    const points = [];
    const step = (xMax - xMin) / 100;
    for (let x = xMin; x <= xMax; x += step) {
      points.push({ x, y: univariateCDF(x, muX, sigmaX) });
    }
    return points;
  }, [xMin, xMax, muX, sigmaX]);

  const marginalCDF_Y = useMemo(() => {
    const points = [];
    const step = (yMax - yMin) / 100;
    for (let y = yMin; y <= yMax; y += step) {
      points.push({ y, x: univariateCDF(y, muY, sigmaY) });
    }
    return points;
  }, [yMin, yMax, muY, sigmaY]);

  const marginalHeight = 60;
  const marginalWidth = 60;

  // Calculate CDF at selected point
  const selectedCDF = selectedPoint 
    ? bivariateCDF(selectedPoint.x, selectedPoint.y, muX, muY, sigmaX, sigmaY, rho)
    : null;

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Convert to data coordinates
    const dataX = xMin + (x - margin.left) / chartW * (xMax - xMin);
    const dataY = yMax - (y - margin.top) / chartH * (yMax - yMin);
    
    if (x >= margin.left && x <= margin.left + chartW && 
        y >= margin.top && y <= margin.top + chartH) {
      setSelectedPoint({ x: dataX, y: dataY });
    }
  };

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搱 浜屽厓楂樻柉鍒嗗竷 CDF 浜や簰寮忓彲瑙嗗寲
        </h3>
        <p className="text-sm text-slate-500">Cumulative Distribution Function</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 宸︿晶鎺у埗 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">璐ㄥ績 (渭_X, 渭_Y)</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">渭_X</label>
                <input
                  type="range"
                  min="-2"
                  max="2"
                  step="0.5"
                  value={muX}
                  onChange={(e) => setMuX(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{muX}</div>
              </div>
              <div>
                <label className="text-xs text-slate-600">渭_Y</label>
                <input
                  type="range"
                  min="-2"
                  max="2"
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
            <h4 className="font-bold text-slate-700 mb-3">鏍囧噯宸?(蟽_X, 蟽_Y)</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">蟽_X</label>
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
                <label className="text-xs text-slate-600">蟽_Y</label>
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
            <h4 className="font-bold text-slate-700 mb-3">鐩稿叧绯绘暟 蟻</h4>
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
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showContours}
                  onChange={(e) => setShowContours(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500"
                />
                <span className="text-sm">CDF 绛夐珮绾?/span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMarginals}
                  onChange={(e) => setShowMarginals(e.target.checked)}
                  className="w-4 h-4 accent-teal-500"
                />
                <span className="text-sm">杈圭紭 CDF</span>
              </label>
            </div>
          </div>

          {selectedCDF !== null && (
            <div className="bg-emerald-100 rounded-lg p-4">
              <div className="text-sm font-medium text-emerald-800 mb-2">閫変腑鐐?CDF 鍊?/div>
              <div className="text-xs text-emerald-700 space-y-1">
                <div>x = {selectedPoint?.x.toFixed(2)}</div>
                <div>y = {selectedPoint?.y.toFixed(2)}</div>
                <div className="font-mono text-lg mt-2">
                  F(x,y) = {selectedCDF.toFixed(4)}
                </div>
              </div>
            </div>
          )}

          <div className="bg-teal-100 rounded-lg p-4">
            <div className="text-sm font-medium text-teal-800 mb-2">馃挕 鎻愮ず</div>
            <div className="text-xs text-teal-700">
              鐐瑰嚮鍥句笂浠绘剰浣嶇疆鏌ョ湅璇ョ偣鐨?CDF 鍊?
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              浜屽厓楂樻柉鍒嗗竷绱Н鍒嗗竷鍑芥暟 (CDF)
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full cursor-crosshair" onClick={handleClick}>
              <defs>
                <pattern id="grid-cdf" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              {/* Heatmap */}
              {heatmapData.map((d, i) => {
                const color = `rgba(16, 185, 129, ${d.value})`;
                const size = (xMax - xMin) / 40;
                return (
                  <rect
                    key={i}
                    x={scaleX(d.x - size/2)}
                    y={scaleY(d.y + size/2)}
                    width={chartW / 40}
                    height={chartH / 40}
                    fill={color}
                    stroke="none"
                  />
                );
              })}

              {/* Contour lines */}
              {showContours && contourLevels.map((level, idx) => {
                const points = [];
                const resolution = 50;
                
                for (let i = 0; i <= resolution; i++) {
                  const angle = (2 * Math.PI * i) / resolution;
                  // Approximate contour as ellipse
                  const r = Math.sqrt(-2 * Math.log(1 - level));
                  const x = muX + r * sigmaX * Math.cos(angle);
                  const y = muY + r * sigmaY * Math.sin(angle);
                  points.push({ x, y });
                }
                
                return (
                  <path
                    key={idx}
                    d={points.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                    ).join(' ') + ' Z'}
                    fill="none"
                    stroke="#047857"
                    strokeWidth={1.5}
                    opacity={0.6}
                  />
                );
              })}

              {/* Center point */}
              <circle
                cx={scaleX(muX)}
                cy={scaleY(muY)}
                r={4}
                fill="#dc2626"
              />

              {/* Selected point */}
              {selectedPoint && (
                <>
                  <circle
                    cx={scaleX(selectedPoint.x)}
                    cy={scaleY(selectedPoint.y)}
                    r={6}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth={2}
                  />
                  <line
                    x1={scaleX(selectedPoint.x)}
                    y1={margin.top}
                    x2={scaleX(selectedPoint.x)}
                    y2={margin.top + chartH}
                    stroke="#dc2626"
                    strokeWidth={1}
                    strokeDasharray="3,3"
                    opacity={0.5}
                  />
                  <line
                    x1={margin.left}
                    y1={scaleY(selectedPoint.y)}
                    x2={margin.left + chartW}
                    y2={scaleY(selectedPoint.y)}
                    stroke="#dc2626"
                    strokeWidth={1}
                    strokeDasharray="3,3"
                    opacity={0.5}
                  />
                </>
              )}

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

              {/* Marginal CDF X on top */}
              {showMarginals && (
                <>
                  <path
                    d={marginalCDF_X.map((p, i) => {
                      const y = margin.top - 10 - p.y * marginalHeight;
                      return `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                  />
                  <text
                    x={margin.left + chartW / 2}
                    y={margin.top - marginalHeight - 20}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#3b82f6"
                    fontWeight="bold"
                  >
                    F<tspan fontSize="9" dy="2">X</tspan><tspan dy="-2">(x)</tspan>
                  </text>
                </>
              )}

              {/* Marginal CDF Y on right */}
              {showMarginals && (
                <>
                  <path
                    d={marginalCDF_Y.map((p, i) => {
                      const x = margin.left + chartW + 10 + p.x * marginalWidth;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${scaleY(p.y)}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={2.5}
                  />
                  <text
                    x={margin.left + chartW + marginalWidth + 25}
                    y={margin.top + chartH / 2}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#10b981"
                    fontWeight="bold"
                    transform={`rotate(90 ${margin.left + chartW + marginalWidth + 25} ${margin.top + chartH / 2})`}
                  >
                    F<tspan fontSize="9" dy="2">Y</tspan><tspan dy="-2">(y)</tspan>
                  </text>
                </>
              )}

              {/* Axis ticks */}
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
            </svg>
          </div>

          {/* Color scale */}
          <div className="mt-4 flex items-center gap-3 bg-white rounded-lg p-3">
            <span className="text-xs text-slate-600 font-medium">CDF 鍊硷細</span>
            <div className="flex-1 h-6 rounded" style={{
              background: 'linear-gradient(to right, rgba(16, 185, 129, 0), rgba(16, 185, 129, 0.5), rgba(16, 185, 129, 1))'
            }}></div>
            <div className="flex gap-4 text-xs text-slate-600">
              <span>0</span>
              <span>0.5</span>
              <span>1.0</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>浜屽厓楂樻柉 CDF 鐨勬€ц川锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>瀹氫箟锛?/strong>F<sub>X,Y</sub>(x,y) = 鈭?sub>-鈭?/sub><sup>x</sup> 鈭?sub>-鈭?/sub><sup>y</sup> f<sub>X,Y</sub>(s,t) ds dt锛堜簩閲嶇Н鍒嗭級</li>
          <li><strong>姒傜巼鎰忎箟锛?/strong>琛ㄧず P(X 鈮?x, Y 鈮?y)锛屽嵆鐐?(x,y) 宸︿笅鏂瑰尯鍩熺殑姒傜巼</li>
          <li><strong>鍙栧€艰寖鍥达細</strong>0 鈮?F<sub>X,Y</sub>(x,y) 鈮?1</li>
          <li><strong>鍗曡皟鎬э細</strong>鍏充簬 x 鍜?y 閮藉崟璋冮€掑</li>
          <li><strong>杈圭晫鏉′欢锛?/strong>F<sub>X,Y</sub>(-鈭? y) = 0, F<sub>X,Y</sub>(x, -鈭? = 0, F<sub>X,Y</sub>(+鈭? +鈭? = 1</li>
        </ul>
      </div>
    </div>
  );
}
