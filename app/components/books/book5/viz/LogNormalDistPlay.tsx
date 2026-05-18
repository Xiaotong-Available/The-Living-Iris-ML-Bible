'use client';
import { useState, useMemo } from 'react';

// Log-normal PDF: f(x) = (1/(x*σ*√2π)) * exp(-(ln(x)-μ)²/(2σ²))
const logNormalPDF = (x: number, mu: number, sigma: number): number => {
  if (x <= 0) return 0;
  const coef = 1 / (x * sigma * Math.sqrt(2 * Math.PI));
  const exp = Math.exp(-Math.pow(Math.log(x) - mu, 2) / (2 * sigma * sigma));
  return coef * exp;
};

// Log-normal CDF (approximation)
const erf = (x: number): number => {
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x);
  const t = 1 / (1 + p * x);
  const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return sign * y;
};

const logNormalCDF = (x: number, mu: number, sigma: number): number => {
  if (x <= 0) return 0;
  return 0.5 * (1 + erf((Math.log(x) - mu) / (sigma * Math.sqrt(2))));
};

// Normal PDF for comparison
const normalPDF = (x: number, mu: number, sigma: number): number => {
  const coef = 1 / (sigma * Math.sqrt(2 * Math.PI));
  return coef * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
};

export default function LogNormalDistPlay() {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(0.5);
  const [showCDF, setShowCDF] = useState(false);
  const [showNormalComparison, setShowNormalComparison] = useState(false);

  // SVG dimensions
  const width = 400, height = 260;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = 0, xMax = 8;
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;

  // Statistics
  const mean = Math.exp(mu + sigma * sigma / 2);
  const variance = (Math.exp(sigma * sigma) - 1) * Math.exp(2 * mu + sigma * sigma);
  const mode = Math.exp(mu - sigma * sigma);
  const median = Math.exp(mu);

  // Generate points
  const { pdfPoints, cdfPoints, maxPDF, normalPoints } = useMemo(() => {
    const pdf: { x: number; y: number }[] = [];
    const cdf: { x: number; y: number }[] = [];
    const normal: { x: number; y: number }[] = [];
    let maxY = 0;
    
    for (let x = 0.01; x <= xMax; x += 0.05) {
      const pdfY = logNormalPDF(x, mu, sigma);
      const cdfY = logNormalCDF(x, mu, sigma);
      pdf.push({ x, y: pdfY });
      cdf.push({ x, y: cdfY });
      if (pdfY > maxY) maxY = pdfY;
    }

    // Normal distribution for comparison (using same mu, sigma in log space)
    for (let x = -3; x <= 3; x += 0.1) {
      normal.push({ x, y: normalPDF(x, mu, sigma) });
    }
    
    return { pdfPoints: pdf, cdfPoints: cdf, maxPDF: maxY, normalPoints: normal };
  }, [mu, sigma]);

  const yMax = showCDF ? 1.1 : Math.min(Math.max(maxPDF * 1.1, 0.5), 2);
  const scaleY = (y: number) => margin.top + chartH - (y / yMax) * chartH;

  // Sigma presets
  const sigmaPresets = [0.25, 0.5, 1, 1.5];

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">📊 对数正态分布 (Log-Normal)</h3>
        <p className="text-sm text-slate-500">ln(X) 服从正态分布，X 只能取正值</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">参数设置</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>μ (ln X 的均值)</span>
                  <span>{mu.toFixed(1)}</span>
                </div>
                <input
                  type="range" min={-1} max={2} step={0.25} value={mu}
                  onChange={(e) => setMu(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>σ (ln X 的标准差)</span>
                  <span>{sigma.toFixed(2)}</span>
                </div>
                <input
                  type="range" min={0.1} max={1.5} step={0.05} value={sigma}
                  onChange={(e) => setSigma(parseFloat(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>
              <div className="flex gap-1">
                {sigmaPresets.map(s => (
                  <button
                    key={s}
                    onClick={() => setSigma(s)}
                    className={`flex-1 px-2 py-1 rounded text-xs transition ${
                      Math.abs(sigma - s) < 0.01 ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    σ={s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowCDF(!showCDF)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                showCDF ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {showCDF ? 'CDF' : 'PDF'}
            </button>
            <button
              onClick={() => setShowNormalComparison(!showNormalComparison)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                showNormalComparison ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              对比
            </button>
          </div>

          {/* Statistics */}
          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">统计量</div>
            <div className="text-xs text-amber-700 space-y-1 font-mono">
              <div>E(X) = e<sup>μ+σ²/2</sup> = {mean.toFixed(3)}</div>
              <div>Var(X) = {variance.toFixed(3)}</div>
              <div>众数 = e<sup>μ-σ²</sup> = {mode.toFixed(3)}</div>
              <div>中位数 = e<sup>μ</sup> = {median.toFixed(3)}</div>
            </div>
          </div>

          {/* Key insight */}
          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-800 mb-2">右偏特性</div>
            <div className="text-xs text-orange-700">
              平均值 {'>'} 中位数 {'>'} 众数<br/>
              <span className="font-mono">{mean.toFixed(2)} {'>'} {median.toFixed(2)} {'>'} {mode.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showCDF ? 'CDF' : 'PDF'}: LogNormal(μ={mu}, σ={sigma.toFixed(2)})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-lognorm" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-lognorm)" />

              {showCDF ? (
                <path
                  d={cdfPoints.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                />
              ) : (
                <>
                  {/* PDF curve */}
                  <path
                    d={`M ${scaleX(pdfPoints[0].x)} ${scaleY(0)} ` +
                      pdfPoints.map(p => `L ${scaleX(p.x)} ${scaleY(p.y)}`).join(' ') +
                      ` L ${scaleX(pdfPoints[pdfPoints.length - 1].x)} ${scaleY(0)} Z`}
                    fill="rgba(245, 158, 11, 0.2)"
                    stroke="#f59e0b"
                    strokeWidth={2.5}
                  />

                  {/* Mode, Median, Mean markers */}
                  {mode > 0 && mode < xMax && (
                    <line x1={scaleX(mode)} y1={margin.top} x2={scaleX(mode)} y2={margin.top + chartH}
                      stroke="#22c55e" strokeWidth={1.5} strokeDasharray="4,2" />
                  )}
                  {median > 0 && median < xMax && (
                    <line x1={scaleX(median)} y1={margin.top} x2={scaleX(median)} y2={margin.top + chartH}
                      stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="4,2" />
                  )}
                  {mean > 0 && mean < xMax && (
                    <line x1={scaleX(mean)} y1={margin.top} x2={scaleX(mean)} y2={margin.top + chartH}
                      stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4,2" />
                  )}

                  {/* Legend for markers */}
                  <g transform={`translate(${margin.left + 10}, ${margin.top + 10})`}>
                    <line x1={0} y1={0} x2={15} y2={0} stroke="#22c55e" strokeWidth={1.5} strokeDasharray="4,2" />
                    <text x={20} y={3} fontSize="8" fill="#22c55e">众数</text>
                    <line x1={45} y1={0} x2={60} y2={0} stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="4,2" />
                    <text x={65} y={3} fontSize="8" fill="#3b82f6">中位数</text>
                    <line x1={100} y1={0} x2={115} y2={0} stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4,2" />
                    <text x={120} y={3} fontSize="8" fill="#ef4444">均值</text>
                  </g>
                </>
              )}

              {/* x = 0 boundary */}
              <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={margin.top + chartH}
                stroke="#64748b" strokeWidth={2} />

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              {[0, 2, 4, 6, 8].map(v => (
                <g key={v}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5} stroke="#64748b" />
                  <text x={scaleX(v)} y={margin.top + chartH + 16} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
                </g>
              ))}

              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="11" fill="#374151" 
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                {showCDF ? 'F(x)' : 'f(x)'}
              </text>

              {/* X > 0 annotation */}
              <text x={scaleX(0.3)} y={margin.top + 25} fontSize="10" fill="#dc2626">X {'>'} 0</text>
            </svg>
          </div>

          {/* Normal to Log-normal transformation */}
          {showNormalComparison && (
            <div className="mt-4 bg-slate-50 rounded-lg p-4">
              <div className="text-sm font-medium text-slate-700 mb-2">正态 → 对数正态变换</div>
              <div className="flex items-center justify-center gap-4 text-sm">
                <div className="bg-blue-100 rounded-lg px-4 py-2 text-blue-700">
                  Z ~ N(μ, σ²)
                </div>
                <div className="text-slate-400">→ exp(Z) →</div>
                <div className="bg-amber-100 rounded-lg px-4 py-2 text-amber-700">
                  X = e<sup>Z</sup> ~ LogNormal
                </div>
              </div>
            </div>
          )}

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="text-sm font-medium text-amber-700 mb-1">只取正值</div>
              <div className="text-xs text-amber-600">
                X {'>'} 0，适合建模非负量
              </div>
            </div>
            <div className="bg-orange-50 rounded-lg p-3">
              <div className="text-sm font-medium text-orange-700 mb-1">右偏 (正偏)</div>
              <div className="text-xs text-orange-600">
                长尾在右侧，均值 {'>'} 众数
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>对数正态分布</strong>：若 ln(X) ~ N(μ, σ²)，则 X 服从对数正态分布。
        常用于建模<strong>股票价格、收入分布、粒径分布</strong>等只能取正值且右偏的数据。
      </div>
    </div>
  );
}
