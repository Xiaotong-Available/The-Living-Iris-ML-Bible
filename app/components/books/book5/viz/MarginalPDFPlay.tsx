'use client';
import { useState, useMemo } from 'react';

// 2D Gaussian PDF
const bivariateGaussianPDF = (
  x: number, y: number,
  muX: number, muY: number,
  sigmaX: number, sigmaY: number,
  rho: number
): number => {
  const z1 = (x - muX) / sigmaX;
  const z2 = (y - muY) / sigmaY;
  const factor = 1 / (2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho));
  const exponent = -1 / (2 * (1 - rho * rho)) * (z1 * z1 - 2 * rho * z1 * z2 + z2 * z2);
  return factor * Math.exp(exponent);
};

// Marginal PDF for X (integrate over y)
const marginalPDFX = (x: number, muX: number, sigmaX: number): number => {
  const z = (x - muX) / sigmaX;
  return Math.exp(-0.5 * z * z) / (sigmaX * Math.sqrt(2 * Math.PI));
};

// Marginal PDF for Y (integrate over x)
const marginalPDFY = (y: number, muY: number, sigmaY: number): number => {
  const z = (y - muY) / sigmaY;
  return Math.exp(-0.5 * z * z) / (sigmaY * Math.sqrt(2 * Math.PI));
};

export default function MarginalPDFPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(1.5);
  const [rho, setRho] = useState(0.5);
  const [highlightX, setHighlightX] = useState<number | null>(null);
  const [highlightY, setHighlightY] = useState<number | null>(null);

  // SVG dimensions
  const width = 360, height = 360;
  const margin = { top: 60, right: 60, bottom: 50, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;
  const marginalH = 40;

  const xRange = [-4, 4];
  const yRange = [-4, 4];
  const resolution = 25;

  const scaleX = (x: number) => margin.left + ((x - xRange[0]) / (xRange[1] - xRange[0])) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yRange[0]) / (yRange[1] - yRange[0])) * chartH;

  // Generate heatmap data
  const heatmapData = useMemo(() => {
    const data: { x: number; y: number; z: number }[] = [];
    const step = (xRange[1] - xRange[0]) / resolution;
    let maxZ = 0;
    
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = xRange[0] + (i + 0.5) * step;
        const y = yRange[0] + (j + 0.5) * step;
        const z = bivariateGaussianPDF(x, y, muX, muY, sigmaX, sigmaY, rho);
        data.push({ x, y, z });
        if (z > maxZ) maxZ = z;
      }
    }
    
    return { data, maxZ };
  }, [muX, muY, sigmaX, sigmaY, rho]);

  // Marginal PDF curves
  const marginalXCurve = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let x = xRange[0]; x <= xRange[1]; x += 0.1) {
      const y = marginalPDFX(x, muX, sigmaX);
      points.push({ x, y });
      if (y > maxY) maxY = y;
    }
    return { points, maxY };
  }, [muX, sigmaX]);

  const marginalYCurve = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let y = yRange[0]; y <= yRange[1]; y += 0.1) {
      const pdfY = marginalPDFY(y, muY, sigmaY);
      points.push({ x: y, y: pdfY });
      if (pdfY > maxY) maxY = pdfY;
    }
    return { points, maxY };
  }, [muY, sigmaY]);

  const cellSize = chartW / resolution;

  return (
    <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">📊 边缘概率密度函数</h3>
        <p className="text-sm text-slate-500">从联合 PDF 到边缘 PDF：偏积分消去变量</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">二元高斯参数</div>
            <div className="space-y-2 text-xs">
              <div>
                <label className="text-slate-500">σ_X: {sigmaX}</label>
                <input
                  type="range" min={0.5} max={2} step={0.25} value={sigmaX}
                  onChange={(e) => setSigmaX(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-slate-500">σ_Y: {sigmaY}</label>
                <input
                  type="range" min={0.5} max={2} step={0.25} value={sigmaY}
                  onChange={(e) => setSigmaY(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-slate-500">ρ (相关系数): {rho}</label>
                <input
                  type="range" min={-0.8} max={0.8} step={0.1} value={rho}
                  onChange={(e) => setRho(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Marginal formulas */}
          <div className="bg-violet-100 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-800 mb-2">边缘 PDF 公式</div>
            <div className="text-xs text-violet-700 space-y-2 font-mono">
              <div className="bg-white rounded p-2">
                f<sub>X</sub>(x) = ∫<sub>-∞</sub><sup>∞</sup> f<sub>X,Y</sub>(x,y) dy
              </div>
              <div className="bg-white rounded p-2">
                f<sub>Y</sub>(y) = ∫<sub>-∞</sub><sup>∞</sup> f<sub>X,Y</sub>(x,y) dx
              </div>
            </div>
          </div>

          {/* Interpretation */}
          <div className="bg-fuchsia-100 rounded-lg p-4">
            <div className="text-sm font-medium text-fuchsia-800 mb-2">几何理解</div>
            <div className="text-xs text-fuchsia-700">
              <strong>消去 Y</strong>：沿 y 方向"压扁"曲面<br/>
              <strong>消去 X</strong>：沿 x 方向"压扁"曲面<br/>
              得到各自的一元 PDF
            </div>
          </div>

          {/* Area = 1 */}
          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">归一化</div>
            <div className="text-xs text-purple-700">
              ∫ f<sub>X</sub>(x) dx = 1<br/>
              ∫ f<sub>Y</sub>(y) dy = 1<br/>
              边缘 PDF 面积均为 1
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              联合 PDF 与边缘 PDF
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-md mx-auto">
              {/* Marginal X (top) */}
              <g transform={`translate(0, ${margin.top - marginalH - 5})`}>
                <rect x={margin.left} y={0} width={chartW} height={marginalH} fill="#f5f3ff" rx={4} />
                <path
                  d={marginalXCurve.points.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${marginalH - (p.y / marginalXCurve.maxY) * (marginalH - 5)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                />
                <text x={margin.left + chartW / 2} y={12} textAnchor="middle" fontSize="9" fill="#7c3aed" fontWeight="bold">
                  f_X(x) — 边缘 PDF
                </text>
              </g>

              {/* Marginal Y (right) */}
              <g transform={`translate(${margin.left + chartW + 5}, 0)`}>
                <rect x={0} y={margin.top} width={marginalH} height={chartH} fill="#fdf4ff" rx={4} />
                <path
                  d={marginalYCurve.points.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${(p.y / marginalYCurve.maxY) * (marginalH - 5)} ${scaleY(p.x)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#d946ef"
                  strokeWidth={2}
                />
                <text 
                  x={marginalH / 2} 
                  y={margin.top + chartH / 2} 
                  textAnchor="middle" 
                  fontSize="9" 
                  fill="#c026d3" 
                  fontWeight="bold"
                  transform={`rotate(90, ${marginalH / 2}, ${margin.top + chartH / 2})`}
                >
                  f_Y(y) — 边缘 PDF
                </text>
              </g>

              {/* Joint PDF heatmap */}
              {heatmapData.data.map((d, i) => {
                const intensity = d.z / heatmapData.maxZ;
                return (
                  <rect
                    key={i}
                    x={scaleX(d.x) - cellSize / 2}
                    y={scaleY(d.y) - cellSize / 2}
                    width={cellSize}
                    height={cellSize}
                    fill={`rgba(139, 92, 246, ${intensity * 0.8})`}
                  />
                );
              })}

              {/* Highlight slice for X */}
              {highlightX !== null && (
                <>
                  <line
                    x1={scaleX(highlightX)}
                    y1={margin.top}
                    x2={scaleX(highlightX)}
                    y2={margin.top + chartH}
                    stroke="#f59e0b"
                    strokeWidth={2}
                    strokeDasharray="4,2"
                  />
                  <text x={scaleX(highlightX)} y={margin.top - marginalH - 10} textAnchor="middle" fontSize="8" fill="#f59e0b">
                    x={highlightX}
                  </text>
                </>
              )}

              {/* Axes */}
              <line x1={margin.left} y1={scaleY(0)} x2={margin.left + chartW} y2={scaleY(0)} stroke="#94a3b8" strokeWidth={1} />
              <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={margin.top + chartH} stroke="#94a3b8" strokeWidth={1} />
              
              {/* Labels */}
              {[-3, -2, -1, 0, 1, 2, 3].map(v => (
                <g key={v}>
                  <text x={scaleX(v)} y={margin.top + chartH + 15} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
                  <text x={margin.left - 10} y={scaleY(v) + 3} textAnchor="end" fontSize="9" fill="#64748b">{v}</text>
                </g>
              ))}
              
              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="11" fill="#374151" transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>y</text>

              {/* Arrows indicating marginalization */}
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#7c3aed" />
                </marker>
              </defs>
              <path 
                d={`M ${margin.left + chartW / 2} ${margin.top + 20} L ${margin.left + chartW / 2} ${margin.top - 10}`}
                stroke="#7c3aed" 
                strokeWidth={1.5}
                markerEnd="url(#arrowhead)"
                opacity={0.6}
              />
              <path 
                d={`M ${margin.left + chartW - 20} ${margin.top + chartH / 2} L ${margin.left + chartW + 10} ${margin.top + chartH / 2}`}
                stroke="#c026d3" 
                strokeWidth={1.5}
                markerEnd="url(#arrowhead)"
                opacity={0.6}
              />
            </svg>

            <div className="flex justify-center gap-4 mt-2 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-violet-500 rounded"></span>
                联合 PDF
              </span>
              <span className="flex items-center gap-1">
                <span className="w-6 h-0.5 bg-violet-500"></span>
                f_X(x)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-6 h-0.5 bg-fuchsia-500"></span>
                f_Y(y)
              </span>
            </div>
          </div>

          {/* Process illustration */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-violet-50 rounded-lg p-4">
              <div className="text-sm font-medium text-violet-800 mb-2">消去 Y → f_X(x)</div>
              <div className="text-xs text-violet-700">
                固定 x，沿 y 方向积分<br/>
                相当于把曲面"压扁"到 x 轴
              </div>
            </div>
            <div className="bg-fuchsia-50 rounded-lg p-4">
              <div className="text-sm font-medium text-fuchsia-800 mb-2">消去 X → f_Y(y)</div>
              <div className="text-xs text-fuchsia-700">
                固定 y，沿 x 方向积分<br/>
                相当于把曲面"压扁"到 y 轴
              </div>
            </div>
          </div>

          {/* Connection to discrete */}
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm font-medium text-slate-800 mb-2">🔗 与离散情况的对应</div>
            <div className="text-xs text-slate-700 font-mono">
              <div>离散：p_X(x) = Σ_y p_{'{X,Y}'}(x, y) — 偏求和</div>
              <div>连续：f_X(x) = ∫ f_{'{X,Y}'}(x, y) dy — 偏积分</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>边缘 PDF</strong> 通过对联合 PDF 进行<strong>偏积分</strong>得到，相当于"消去"一个变量。
        这与离散情况的"偏求和"完全对应。
      </div>
    </div>
  );
}
