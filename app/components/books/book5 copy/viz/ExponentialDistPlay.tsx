'use client';
import { useState, useMemo } from 'react';

// Exponential PDF: f(x) = 位 * exp(-位x), x >= 0
const exponentialPDF = (x: number, lambda: number): number => {
  if (x < 0) return 0;
  return lambda * Math.exp(-lambda * x);
};

// Exponential CDF: F(x) = 1 - exp(-位x), x >= 0
const exponentialCDF = (x: number, lambda: number): number => {
  if (x < 0) return 0;
  return 1 - Math.exp(-lambda * x);
};

export default function ExponentialDistPlay() {
  const [lambda, setLambda] = useState(0.5);
  const [showCDF, setShowCDF] = useState(false);
  const [showMemoryless, setShowMemoryless] = useState(false);

  // SVG dimensions
  const width = 400, height = 260;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = 0, xMax = 10;
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;

  // Statistics
  const mean = 1 / lambda;
  const variance = 1 / (lambda * lambda);
  const stdDev = Math.sqrt(variance);

  // Generate points
  const { pdfPoints, cdfPoints, maxPDF } = useMemo(() => {
    const pdf: { x: number; y: number }[] = [];
    const cdf: { x: number; y: number }[] = [];
    let maxY = 0;
    
    for (let x = 0; x <= xMax; x += 0.05) {
      const pdfY = exponentialPDF(x, lambda);
      const cdfY = exponentialCDF(x, lambda);
      pdf.push({ x, y: pdfY });
      cdf.push({ x, y: cdfY });
      if (pdfY > maxY) maxY = pdfY;
    }
    
    return { pdfPoints: pdf, cdfPoints: cdf, maxPDF: maxY };
  }, [lambda]);

  // Multiple lambda comparison
  const multiLambdaPoints = useMemo(() => {
    const lambdas = [0.25, 0.5, 1, 2];
    return lambdas.map(l => {
      const points: { x: number; y: number }[] = [];
      for (let x = 0; x <= xMax; x += 0.1) {
        points.push({ x, y: exponentialPDF(x, l) });
      }
      return { lambda: l, points };
    });
  }, []);

  const yMax = showCDF ? 1.1 : Math.max(maxPDF * 1.1, lambda + 0.1);
  const scaleY = (y: number) => margin.top + chartH - (y / yMax) * chartH;

  // Lambda presets
  const lambdaPresets = [0.25, 0.5, 1, 2];

  return (
    <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 鎸囨暟鍒嗗竷 (Exponential Distribution)</h3>
        <p className="text-sm text-slate-500">娉婃澗杩囩▼涓簨浠堕棿闅旀椂闂寸殑鍒嗗竷</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍙傛暟 位 (鐜囧弬鏁?</div>
            <input
              type="range" min={0.1} max={2} step={0.05} value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className="w-full accent-teal-500"
            />
            <div className="text-center text-lg font-bold text-teal-600 mt-2">
              位 = {lambda.toFixed(2)}
            </div>
            
            <div className="flex gap-1 mt-3">
              {lambdaPresets.map(l => (
                <button
                  key={l}
                  onClick={() => setLambda(l)}
                  className={`flex-1 px-2 py-1 rounded text-xs transition ${
                    Math.abs(lambda - l) < 0.01 ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowCDF(!showCDF)}
            className={`w-full px-3 py-2 rounded-lg text-sm transition ${
              showCDF ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {showCDF ? '馃搱 CDF' : '馃搳 PDF'}
          </button>

          <button
            onClick={() => setShowMemoryless(!showMemoryless)}
            className={`w-full px-3 py-2 rounded-lg text-sm transition ${
              showMemoryless ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            馃 鏃犺蹇嗘€?
          </button>

          {/* Statistics */}
          <div className="bg-teal-100 rounded-lg p-4">
            <div className="text-sm font-medium text-teal-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-teal-700 space-y-1 font-mono">
              <div>E(X) = 1/位 = {mean.toFixed(3)}</div>
              <div>Var(X) = 1/位虏 = {variance.toFixed(3)}</div>
              <div>蟽 = 1/位 = {stdDev.toFixed(3)}</div>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-emerald-100 rounded-lg p-4">
            <div className="text-sm font-medium text-emerald-800 mb-2">PDF 鍏紡</div>
            <div className="text-xs text-emerald-700 font-mono text-center">
              f(x) = 位e<sup>-位x</sup>, x 鈮?0
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showCDF ? 'CDF' : 'PDF'}: Exp(位={lambda.toFixed(2)})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-exp" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-exp)" />

              {showCDF ? (
                <path
                  d={cdfPoints.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#14b8a6"
                  strokeWidth={2.5}
                />
              ) : (
                <>
                  {/* PDF curve */}
                  <path
                    d={`M ${scaleX(0)} ${scaleY(0)} ` +
                      pdfPoints.map(p => `L ${scaleX(p.x)} ${scaleY(p.y)}`).join(' ') +
                      ` L ${scaleX(pdfPoints[pdfPoints.length - 1].x)} ${scaleY(0)} Z`}
                    fill="rgba(20, 184, 166, 0.2)"
                    stroke="#14b8a6"
                    strokeWidth={2.5}
                  />

                  {/* Mean marker */}
                  <line x1={scaleX(mean)} y1={margin.top} x2={scaleX(mean)} y2={margin.top + chartH}
                    stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4,2" />
                  <text x={scaleX(mean)} y={margin.top - 5} textAnchor="middle" fontSize="9" fill="#ef4444">
                    E(X)={mean.toFixed(1)}
                  </text>
                </>
              )}

              {/* Memoryless property illustration */}
              {showMemoryless && !showCDF && (
                <>
                  <rect x={scaleX(2)} y={margin.top} width={scaleX(4) - scaleX(2)} height={chartH}
                    fill="rgba(16, 185, 129, 0.15)" />
                  <text x={scaleX(3)} y={margin.top + 20} textAnchor="middle" fontSize="9" fill="#10b981">
                    P(X{'>'}2+t | X{'>'}2) = P(X{'>'}t)
                  </text>
                </>
              )}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              {[0, 2, 4, 6, 8, 10].map(v => (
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
            </svg>
          </div>

          {/* Multiple lambda comparison */}
          <div className="mt-4 bg-slate-50 rounded-lg p-4">
            <div className="text-sm font-medium text-slate-700 mb-2">涓嶅悓 位 鍊煎姣?/div>
            <div className="flex items-center gap-4 text-xs">
              {multiLambdaPoints.map((d, i) => (
                <div key={d.lambda} className="flex items-center gap-1">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: `hsl(${160 + i * 20}, 70%, 40%)` }}
                  />
                  <span>位={d.lambda}</span>
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-500 mt-2">
              位 瓒婂ぇ 鈫?琛板噺瓒婂揩 鈫?鏈熸湜鍊艰秺灏?
            </div>
          </div>

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-teal-50 rounded-lg p-3">
              <div className="text-sm font-medium text-teal-700 mb-1">鏃犺蹇嗘€?/div>
              <div className="text-xs text-teal-600">
                P(X{'>'}s+t | X{'>'}s) = P(X{'>'}t)
              </div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-sm font-medium text-emerald-700 mb-1">涓庢硦鏉惧垎甯?/div>
              <div className="text-xs text-emerald-600">
                娉婃澗杩囩▼浜嬩欢闂撮殧鏈嶄粠鎸囨暟鍒嗗竷
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鎸囨暟鍒嗗竷</strong>鏄敮涓€鍏锋湁<strong>鏃犺蹇嗘€?/strong>鐨勮繛缁垎甯冦€?
        甯哥敤浜庡缓妯?strong>绛夊緟鏃堕棿銆佸鍛姐€佹晠闅滈棿闅?/strong>绛夐殢鏈虹幇璞°€?
      </div>
    </div>
  );
}
