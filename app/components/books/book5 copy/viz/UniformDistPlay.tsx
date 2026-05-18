'use client';
import { useState, useMemo } from 'react';

export default function UniformDistPlay() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(8);
  const [sampleSize, setSampleSize] = useState(200);
  const [showECDF, setShowECDF] = useState(false);

  // Ensure a < b
  const minA = Math.min(a, b - 0.5);
  const maxB = Math.max(b, a + 0.5);

  // PDF value
  const pdfHeight = 1 / (maxB - minA);

  // Statistics
  const expectation = (minA + maxB) / 2;
  const variance = Math.pow(maxB - minA, 2) / 12;
  const stdDev = Math.sqrt(variance);

  // Generate random samples
  const samples = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < sampleSize; i++) {
      arr.push(minA + Math.random() * (maxB - minA));
    }
    return arr.sort((x, y) => x - y);
  }, [minA, maxB, sampleSize]);

  // Histogram bins
  const histogramData = useMemo(() => {
    const numBins = 20;
    const binWidth = (maxB - minA) / numBins;
    const bins: number[] = new Array(numBins).fill(0);
    
    for (const s of samples) {
      const binIdx = Math.min(Math.floor((s - minA) / binWidth), numBins - 1);
      if (binIdx >= 0 && binIdx < numBins) {
        bins[binIdx]++;
      }
    }
    
    const maxCount = Math.max(...bins);
    return { bins, binWidth, maxCount };
  }, [samples, minA, maxB]);

  // SVG dimensions
  const width = 400, height = 250;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Scale functions
  const xMin = Math.min(0, minA - 1);
  const xMax = Math.max(10, maxB + 1);
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const yMax = showECDF ? 1.1 : Math.max(pdfHeight * 1.3, 0.5);
  const scaleY = (y: number) => margin.top + chartH - (y / yMax) * chartH;

  // PDF path
  const pdfPath = `
    M ${scaleX(xMin)} ${scaleY(0)}
    L ${scaleX(minA)} ${scaleY(0)}
    L ${scaleX(minA)} ${scaleY(pdfHeight)}
    L ${scaleX(maxB)} ${scaleY(pdfHeight)}
    L ${scaleX(maxB)} ${scaleY(0)}
    L ${scaleX(xMax)} ${scaleY(0)}
  `;

  // CDF path (for uniform: linear from a to b)
  const cdfPath = `
    M ${scaleX(xMin)} ${scaleY(0)}
    L ${scaleX(minA)} ${scaleY(0)}
    L ${scaleX(maxB)} ${scaleY(1)}
    L ${scaleX(xMax)} ${scaleY(1)}
  `;

  // ECDF path
  const ecdfPath = useMemo(() => {
    if (!showECDF) return '';
    let path = `M ${scaleX(samples[0])} ${scaleY(0)}`;
    samples.forEach((s, i) => {
      const y = (i + 1) / samples.length;
      path += ` L ${scaleX(s)} ${scaleY(y)}`;
    });
    return path;
  }, [samples, showECDF, scaleX, scaleY]);

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 杩炵画鍧囧寑鍒嗗竷 Uniform(a, b)</h3>
        <p className="text-sm text-slate-500">鍖洪棿 [a, b] 涓婄瓑姒傜巼鍒嗗竷</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍙傛暟璁剧疆</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>涓嬬晫 a</span>
                  <span>{a.toFixed(1)}</span>
                </div>
                <input
                  type="range" min={0} max={5} step={0.5} value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>涓婄晫 b</span>
                  <span>{b.toFixed(1)}</span>
                </div>
                <input
                  type="range" min={3} max={10} step={0.5} value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="w-full accent-sky-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鏍锋湰鏁伴噺</div>
            <div className="flex gap-2">
              {[50, 200, 500, 1000].map(n => (
                <button
                  key={n}
                  onClick={() => setSampleSize(n)}
                  className={`flex-1 px-2 py-1 rounded text-xs transition ${
                    sampleSize === n ? 'bg-cyan-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowECDF(!showECDF)}
            className={`w-full px-3 py-2 rounded-lg text-sm transition ${
              showECDF ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {showECDF ? '馃搱 鏄剧ず ECDF' : '馃搳 鏄剧ず鐩存柟鍥?}
          </button>

          {/* Statistics */}
          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-sm font-medium text-cyan-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-cyan-700 space-y-1 font-mono">
              <div>E(X) = (a+b)/2 = {expectation.toFixed(2)}</div>
              <div>Var(X) = (b-a)虏/12 = {variance.toFixed(2)}</div>
              <div>蟽 = {stdDev.toFixed(2)}</div>
            </div>
          </div>

          {/* PDF formula */}
          <div className="bg-sky-100 rounded-lg p-4">
            <div className="text-sm font-medium text-sky-800 mb-2">PDF 鍏紡</div>
            <div className="text-xs text-sky-700 text-center font-mono">
              f(x) = 1/(b-a) = {pdfHeight.toFixed(3)}
            </div>
            <div className="text-xs text-sky-600 text-center mt-1">
              褰?a 鈮?x 鈮?b
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showECDF ? 'CDF 涓庣粡楠岀疮绉垎甯冨嚱鏁?(ECDF)' : 'PDF 涓庨殢鏈烘牱鏈洿鏂瑰浘'}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-uniform" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-uniform)" />

              {showECDF ? (
                <>
                  {/* CDF (theoretical) */}
                  <path d={cdfPath} fill="none" stroke="#0ea5e9" strokeWidth={3} />
                  
                  {/* ECDF */}
                  <path d={ecdfPath} fill="none" stroke="#f97316" strokeWidth={1.5} strokeDasharray="3,2" />
                  
                  {/* Legend */}
                  <line x1={margin.left + 10} y1={margin.top + 15} x2={margin.left + 30} y2={margin.top + 15} stroke="#0ea5e9" strokeWidth={3} />
                  <text x={margin.left + 35} y={margin.top + 18} fontSize="10" fill="#0ea5e9">CDF (鐞嗚)</text>
                  <line x1={margin.left + 100} y1={margin.top + 15} x2={margin.left + 120} y2={margin.top + 15} stroke="#f97316" strokeWidth={1.5} strokeDasharray="3,2" />
                  <text x={margin.left + 125} y={margin.top + 18} fontSize="10" fill="#f97316">ECDF (缁忛獙)</text>
                </>
              ) : (
                <>
                  {/* Histogram */}
                  {histogramData.bins.map((count, i) => {
                    const x = minA + i * histogramData.binWidth;
                    const barHeight = (count / sampleSize) / histogramData.binWidth;
                    return (
                      <rect
                        key={i}
                        x={scaleX(x)}
                        y={scaleY(barHeight)}
                        width={Math.max(0, scaleX(x + histogramData.binWidth) - scaleX(x) - 1)}
                        height={Math.max(0, scaleY(0) - scaleY(barHeight))}
                        fill="rgba(6, 182, 212, 0.4)"
                        stroke="#06b6d4"
                        strokeWidth={0.5}
                      />
                    );
                  })}
                  
                  {/* PDF */}
                  <path d={pdfPath} fill="rgba(14, 165, 233, 0.2)" stroke="#0ea5e9" strokeWidth={2.5} />
                  
                  {/* Expectation line */}
                  <line
                    x1={scaleX(expectation)}
                    y1={margin.top}
                    x2={scaleX(expectation)}
                    y2={margin.top + chartH}
                    stroke="#ef4444"
                    strokeWidth={1.5}
                    strokeDasharray="4,2"
                  />
                  <text x={scaleX(expectation)} y={margin.top - 5} textAnchor="middle" fontSize="10" fill="#ef4444">
                    E(X)={expectation.toFixed(1)}
                  </text>
                </>
              )}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              {/* X axis labels */}
              {[0, 2, 4, 6, 8, 10].filter(v => v >= xMin && v <= xMax).map(v => (
                <g key={v}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5} stroke="#64748b" />
                  <text x={scaleX(v)} y={margin.top + chartH + 18} textAnchor="middle" fontSize="10" fill="#64748b">{v}</text>
                </g>
              ))}

              {/* Y axis labels */}
              {(showECDF ? [0, 0.5, 1] : [0, 0.1, 0.2, 0.3, 0.4]).filter(v => v <= yMax).map(v => (
                <g key={v}>
                  <line x1={margin.left - 5} y1={scaleY(v)} x2={margin.left} y2={scaleY(v)} stroke="#64748b" />
                  <text x={margin.left - 10} y={scaleY(v) + 3} textAnchor="end" fontSize="9" fill="#64748b">{v}</text>
                </g>
              ))}

              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="11" fill="#374151" 
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                {showECDF ? 'F(x)' : 'f(x)'}
              </text>

              {/* Bounds markers */}
              <circle cx={scaleX(minA)} cy={scaleY(0)} r={4} fill="#0ea5e9" />
              <circle cx={scaleX(maxB)} cy={scaleY(0)} r={4} fill="#0ea5e9" />
              <text x={scaleX(minA)} y={scaleY(0) + 15} textAnchor="middle" fontSize="10" fill="#0ea5e9">a</text>
              <text x={scaleX(maxB)} y={scaleY(0) + 15} textAnchor="middle" fontSize="10" fill="#0ea5e9">b</text>
            </svg>
          </div>

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-cyan-50 rounded-lg p-3">
              <div className="text-sm font-medium text-cyan-700 mb-1">闈㈢Н = 1</div>
              <div className="text-xs text-cyan-600">
                (b-a) 脳 1/(b-a) = 1
              </div>
            </div>
            <div className="bg-sky-50 rounded-lg p-3">
              <div className="text-sm font-medium text-sky-700 mb-1">绛夋鐜?/div>
              <div className="text-xs text-sky-600">
                鍖洪棿鍐呬换鎰忕偣姒傜巼瀵嗗害鐩哥瓑
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>杩炵画鍧囧寑鍒嗗竷</strong>鏄渶绠€鍗曠殑杩炵画鍒嗗竷銆?
        <strong>ECDF锛堢粡楠岀疮绉垎甯冨嚱鏁帮級</strong>鏄牱鏈殑闃惰穬鍑芥暟锛岄殢鐫€鏍锋湰閲忓鍔犱細閫艰繎鐞嗚 CDF銆?
      </div>
    </div>
  );
}
