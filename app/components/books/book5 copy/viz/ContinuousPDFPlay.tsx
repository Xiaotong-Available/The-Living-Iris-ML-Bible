'use client';
import { useState, useMemo } from 'react';

// PDF functions
const uniformPDF = (x: number, a: number, b: number): number => {
  if (x < a || x > b) return 0;
  return 1 / (b - a);
};

const uniformCDF = (x: number, a: number, b: number): number => {
  if (x < a) return 0;
  if (x > b) return 1;
  return (x - a) / (b - a);
};

export default function ContinuousPDFPlay() {
  const [a, setA] = useState(-1);
  const [b, setB] = useState(2);
  const [rangeStart, setRangeStart] = useState(0);
  const [rangeEnd, setRangeEnd] = useState(1);
  const [showCDF, setShowCDF] = useState(false);

  const pdfHeight = 1 / (b - a);
  
  // Calculate probability for the selected range
  const probability = Math.max(0, Math.min(rangeEnd, b) - Math.max(rangeStart, a)) / (b - a);
  const clampedStart = Math.max(rangeStart, a);
  const clampedEnd = Math.min(rangeEnd, b);

  // SVG dimensions
  const width = 400, height = 220;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = Math.min(a, -2) - 0.5;
  const xMax = Math.max(b, 3) + 0.5;
  const yMax = Math.max(pdfHeight * 1.2, 1.2);

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - (y / (showCDF ? 1.1 : yMax)) * chartH;

  // Generate curve points for CDF
  const cdfPoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    for (let x = xMin; x <= xMax; x += 0.05) {
      points.push({ x, y: uniformCDF(x, a, b) });
    }
    return points;
  }, [a, b, xMin, xMax]);

  return (
    <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搱 杩炵画闅忔満鍙橀噺 PDF 涓?CDF</h3>
        <p className="text-sm text-slate-500">姒傜巼瀵嗗害鍑芥暟涓庣疮绉垎甯冨嚱鏁?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍧囧寑鍒嗗竷鍙傛暟</div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">涓嬬晫 a: {a}</label>
                <input
                  type="range"
                  min={-3}
                  max={0}
                  step={0.5}
                  value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">涓婄晫 b: {b}</label>
                <input
                  type="range"
                  min={1}
                  max={4}
                  step={0.5}
                  value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">璁＄畻鍖洪棿姒傜巼</div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">鍖洪棿璧风偣: {rangeStart}</label>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={0.25}
                  value={rangeStart}
                  onChange={(e) => setRangeStart(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">鍖洪棿缁堢偣: {rangeEnd}</label>
                <input
                  type="range"
                  min={-2}
                  max={4}
                  step={0.25}
                  value={rangeEnd}
                  onChange={(e) => setRangeEnd(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
            <div className="mt-3 bg-sky-100 rounded-lg p-3 text-center">
              <div className="text-xs text-sky-600">P({rangeStart} 鈮?X 鈮?{rangeEnd})</div>
              <div className="font-mono text-lg text-sky-700 font-bold">
                {probability.toFixed(4)}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鏄剧ず妯″紡</div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowCDF(false)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  !showCDF ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                PDF
              </button>
              <button
                onClick={() => setShowCDF(true)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  showCDF ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                CDF
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-sky-100 rounded-lg p-4">
            <div className="text-sm font-medium text-sky-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-sky-700 space-y-1 font-mono">
              <div>X ~ U({a}, {b})</div>
              <div>PDF楂樺害 = 1/(b-a) = {pdfHeight.toFixed(3)}</div>
              <div>E[X] = (a+b)/2 = {((a+b)/2).toFixed(2)}</div>
              <div>var(X) = (b-a)虏/12 = {(Math.pow(b-a, 2)/12).toFixed(3)}</div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showCDF ? 'CDF: F_X(x) = P(X 鈮?x)' : 'PDF: f_X(x)'}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#94a3b8" strokeWidth={1} />
              <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={margin.top + chartH} stroke="#94a3b8" strokeWidth={1} />
              
              {/* X axis ticks */}
              {Array.from({ length: Math.ceil(xMax - xMin) + 1 }, (_, i) => Math.floor(xMin) + i).map(x => (
                <g key={x}>
                  <line x1={scaleX(x)} y1={scaleY(0) - 3} x2={scaleX(x)} y2={scaleY(0) + 3} stroke="#64748b" />
                  <text x={scaleX(x)} y={scaleY(0) + 15} textAnchor="middle" fontSize="9" fill="#64748b">{x}</text>
                </g>
              ))}

              {showCDF ? (
                <>
                  {/* CDF curve */}
                  <path
                    d={cdfPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                  />
                  {/* Reference lines */}
                  <line x1={margin.left} y1={scaleY(1)} x2={width - margin.right} y2={scaleY(1)} stroke="#e2e8f0" strokeDasharray="3,3" />
                  <text x={margin.left - 5} y={scaleY(1) + 4} textAnchor="end" fontSize="9" fill="#64748b">1</text>
                  <text x={margin.left - 5} y={scaleY(0.5) + 4} textAnchor="end" fontSize="9" fill="#64748b">0.5</text>
                  <text x={margin.left - 5} y={scaleY(0) + 4} textAnchor="end" fontSize="9" fill="#64748b">0</text>
                </>
              ) : (
                <>
                  {/* Shaded area for probability */}
                  {probability > 0 && (
                    <rect
                      x={scaleX(clampedStart)}
                      y={scaleY(pdfHeight)}
                      width={scaleX(clampedEnd) - scaleX(clampedStart)}
                      height={scaleY(0) - scaleY(pdfHeight)}
                      fill="rgba(14, 165, 233, 0.3)"
                      stroke="#0ea5e9"
                      strokeWidth={1}
                    />
                  )}
                  
                  {/* PDF rectangle */}
                  <rect
                    x={scaleX(a)}
                    y={scaleY(pdfHeight)}
                    width={scaleX(b) - scaleX(a)}
                    height={scaleY(0) - scaleY(pdfHeight)}
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth={2.5}
                  />
                  
                  {/* Zero lines outside */}
                  <line x1={margin.left} y1={scaleY(0)} x2={scaleX(a)} y2={scaleY(0)} stroke="#0ea5e9" strokeWidth={2.5} />
                  <line x1={scaleX(b)} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#0ea5e9" strokeWidth={2.5} />
                  
                  {/* PDF height label */}
                  <text x={scaleX(a) - 5} y={scaleY(pdfHeight) + 4} textAnchor="end" fontSize="9" fill="#0ea5e9">
                    {pdfHeight.toFixed(2)}
                  </text>
                  
                  {/* Probability label */}
                  {probability > 0 && (
                    <text 
                      x={scaleX((clampedStart + clampedEnd) / 2)} 
                      y={scaleY(pdfHeight / 2)} 
                      textAnchor="middle" 
                      fontSize="11" 
                      fill="#0369a1"
                      fontWeight="bold"
                    >
                      P = {probability.toFixed(3)}
                    </text>
                  )}
                </>
              )}

              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
              <text x={margin.left - 5} y={margin.top - 5} textAnchor="end" fontSize="10" fill="#374151">
                {showCDF ? 'F_X(x)' : 'f_X(x)'}
              </text>
            </svg>
          </div>

          {/* Key concepts */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-sky-50 rounded-lg p-3">
              <div className="text-sm font-medium text-sky-800 mb-1">PDF 鐗规€?/div>
              <ul className="text-xs text-sky-700 space-y-1">
                <li>鈥?f(x) 鈮?0 锛堥潪璐燂級</li>
                <li>鈥?鈭玣(x)dx = 1 锛堥潰绉负1锛?/li>
                <li>鈥?f(x) 鍙互 {'>'} 1</li>
              </ul>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm font-medium text-blue-800 mb-1">CDF 鐗规€?/div>
              <ul className="text-xs text-blue-700 space-y-1">
                <li>鈥?F(x) = P(X 鈮?x)</li>
                <li>鈥?0 鈮?F(x) 鈮?1</li>
                <li>鈥?鍗曡皟閫掑</li>
              </ul>
            </div>
          </div>

          {/* Single point probability */}
          <div className="bg-amber-50 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">鈿狅笍 鍗曠偣姒傜巼涓洪浂</div>
            <div className="text-xs text-amber-700">
              瀵逛簬杩炵画闅忔満鍙橀噺锛?strong>P(X = a) = 0</strong>銆?
              鍗充娇 f(a) {'>'} 0锛屽崟鐐圭殑"闈㈢Н"浠嶄负0銆?
              鍥犳 P(a 鈮?X 鈮?b) = P(a {'<'} X {'<'} b)銆?
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>姒傜巼瀵嗗害鍑芥暟 (PDF)</strong> 鎻忚堪杩炵画闅忔満鍙橀噺鍦ㄥ悇鐐圭殑"姒傜巼瀵嗗害"銆?
        姒傜巼 = PDF 鏇茬嚎涓嬬殑<strong>闈㈢Н</strong>锛堢Н鍒嗭級锛岃€岄潪楂樺害銆?
      </div>
    </div>
  );
}
