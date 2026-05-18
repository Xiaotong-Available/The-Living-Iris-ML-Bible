'use client';
import { useState, useMemo } from 'react';

// Iris data (sepal length, sepal width) - sample
const irisData = [
  [5.1, 3.5], [4.9, 3.0], [4.7, 3.2], [4.6, 3.1], [5.0, 3.6], [5.4, 3.9], [4.6, 3.4], [5.0, 3.4],
  [4.4, 2.9], [4.9, 3.1], [5.4, 3.7], [4.8, 3.4], [4.8, 3.0], [4.3, 3.0], [5.8, 4.0], [5.7, 4.4],
  [5.4, 3.9], [5.1, 3.5], [5.7, 3.8], [5.1, 3.8], [5.4, 3.4], [5.1, 3.7], [4.6, 3.6], [5.1, 3.3],
  [4.8, 3.4], [5.0, 3.0], [5.0, 3.4], [5.2, 3.5], [5.2, 3.4], [4.7, 3.2], [4.8, 3.1], [5.4, 3.4],
  [7.0, 3.2], [6.4, 3.2], [6.9, 3.1], [5.5, 2.3], [6.5, 2.8], [5.7, 2.8], [6.3, 3.3], [4.9, 2.4],
  [6.6, 2.9], [5.2, 2.7], [5.0, 2.0], [5.9, 3.0], [6.0, 2.2], [6.1, 2.9], [5.6, 2.9], [6.7, 3.1],
  [5.6, 3.0], [5.8, 2.7], [6.2, 2.2], [5.6, 2.5], [5.9, 3.2], [6.1, 2.8], [6.3, 2.5], [6.1, 2.8],
  [6.4, 2.9], [6.6, 3.0], [6.8, 2.8], [6.7, 3.0], [6.0, 2.9], [5.7, 2.6], [5.5, 2.4], [5.5, 2.4],
  [6.3, 3.3], [5.8, 2.7], [7.1, 3.0], [6.3, 2.9], [6.5, 3.0], [7.6, 3.0], [4.9, 2.5], [7.3, 2.9],
  [6.7, 2.5], [7.2, 3.6], [6.5, 3.2], [6.4, 2.7], [6.8, 3.0], [5.7, 2.5], [5.8, 2.8], [6.4, 3.2],
  [6.5, 3.0], [7.7, 3.8], [7.7, 2.6], [6.0, 2.2], [6.9, 3.2], [5.6, 2.8], [7.7, 2.8], [6.3, 2.7],
  [6.7, 3.3], [7.2, 3.2], [6.2, 2.8], [6.1, 3.0], [6.4, 2.8], [7.2, 3.0], [7.4, 2.8], [7.9, 3.8],
  [6.4, 2.8], [6.3, 2.8], [6.1, 2.6], [7.7, 3.0], [6.3, 3.4], [6.4, 3.1], [6.0, 3.0], [6.9, 3.1],
  [6.7, 3.1], [6.9, 3.1], [5.8, 2.7], [6.8, 3.2], [6.7, 3.3], [6.7, 3.0], [6.3, 2.5], [6.5, 3.0],
  [6.2, 3.4], [5.9, 3.0]
];

// Gaussian kernel
const gaussianKernel = (x: number, bandwidth: number): number => {
  return Math.exp(-0.5 * (x / bandwidth) ** 2) / (bandwidth * Math.sqrt(2 * Math.PI));
};

// 2D KDE
const kde2D = (x1: number, x2: number, data: number[][], bandwidth: number): number => {
  let sum = 0;
  for (const [d1, d2] of data) {
    sum += gaussianKernel(x1 - d1, bandwidth) * gaussianKernel(x2 - d2, bandwidth);
  }
  return sum / data.length;
};

// 1D KDE for marginal
const kde1D = (x: number, data: number[], bandwidth: number): number => {
  let sum = 0;
  for (const d of data) {
    sum += gaussianKernel(x - d, bandwidth);
  }
  return sum / data.length;
};

export default function IrisJointPDFPlay() {
  const [bandwidth, setBandwidth] = useState(0.4);
  const [fixedX1, setFixedX1] = useState<number | null>(null);
  const [fixedX2, setFixedX2] = useState<number | null>(null);
  const [showScatter, setShowScatter] = useState(true);

  // Data ranges
  const x1Range = [4, 8];
  const x2Range = [1.5, 4.5];
  const resolution = 30;

  // SVG dimensions
  const width = 350, height = 300;
  const margin = { top: 40, right: 50, bottom: 50, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const scaleX = (x: number) => margin.left + ((x - x1Range[0]) / (x1Range[1] - x1Range[0])) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - x2Range[0]) / (x2Range[1] - x2Range[0])) * chartH;

  // Generate heatmap data
  const heatmapData = useMemo(() => {
    const data: { x1: number; x2: number; z: number }[] = [];
    const stepX1 = (x1Range[1] - x1Range[0]) / resolution;
    const stepX2 = (x2Range[1] - x2Range[0]) / resolution;
    let maxZ = 0;
    
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x1 = x1Range[0] + (i + 0.5) * stepX1;
        const x2 = x2Range[0] + (j + 0.5) * stepX2;
        const z = kde2D(x1, x2, irisData, bandwidth);
        data.push({ x1, x2, z });
        if (z > maxZ) maxZ = z;
      }
    }
    return { data, maxZ };
  }, [bandwidth]);

  // Marginal PDFs
  const marginalX1 = useMemo(() => {
    const x1Data = irisData.map(d => d[0]);
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let x = x1Range[0]; x <= x1Range[1]; x += 0.1) {
      const y = kde1D(x, x1Data, bandwidth);
      points.push({ x, y });
      if (y > maxY) maxY = y;
    }
    return { points, maxY };
  }, [bandwidth]);

  const marginalX2 = useMemo(() => {
    const x2Data = irisData.map(d => d[1]);
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let x = x2Range[0]; x <= x2Range[1]; x += 0.1) {
      const y = kde1D(x, x2Data, bandwidth);
      points.push({ x, y });
      if (y > maxY) maxY = y;
    }
    return { points, maxY };
  }, [bandwidth]);

  // Cross-section when x1 is fixed
  const crossSectionX1 = useMemo(() => {
    if (fixedX1 === null) return null;
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let x2 = x2Range[0]; x2 <= x2Range[1]; x2 += 0.05) {
      const y = kde2D(fixedX1, x2, irisData, bandwidth);
      points.push({ x: x2, y });
      if (y > maxY) maxY = y;
    }
    return { points, maxY };
  }, [fixedX1, bandwidth]);

  const cellW = chartW / resolution;
  const cellH = chartH / resolution;
  const marginalH = 35;

  return (
    <div className="bg-gradient-to-br from-lime-50 to-green-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃尭 楦㈠熬鑺辨暟鎹仈鍚?PDF锛堜笉鑰冭檻鍒嗙被锛?/h3>
        <p className="text-sm text-slate-500">鏍稿瘑搴︿及璁?(KDE) 鑱斿悎姒傜巼瀵嗗害鍑芥暟</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">KDE 甯﹀</div>
            <input
              type="range" min={0.2} max={0.8} step={0.05} value={bandwidth}
              onChange={(e) => setBandwidth(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center text-sm text-slate-600">h = {bandwidth.toFixed(2)}</div>
            <div className="text-xs text-slate-500 mt-1">
              甯﹀瓒婂皬瓒婄簿缁嗭紝瓒婂ぇ瓒婂钩婊?
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鏄剧ず閫夐」</div>
            <button
              onClick={() => setShowScatter(!showScatter)}
              className={`w-full px-3 py-2 rounded-lg text-sm transition ${
                showScatter ? 'bg-lime-500 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {showScatter ? '馃搷 鏄剧ず鏁ｇ偣' : '馃椇锔?浠呮樉绀虹儹鍥?}
            </button>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鍥哄畾 X鈧?鏌ョ湅鍓栭潰</div>
            <div className="flex gap-2 flex-wrap">
              {[null, 5.0, 5.5, 6.0, 6.5, 7.0].map(v => (
                <button
                  key={v ?? 'none'}
                  onClick={() => setFixedX1(v)}
                  className={`px-2 py-1 rounded text-xs transition ${
                    fixedX1 === v ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {v === null ? '鏃? : v}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-lime-100 rounded-lg p-4">
            <div className="text-sm font-medium text-lime-800 mb-2">鏁版嵁淇℃伅</div>
            <div className="text-xs text-lime-700 space-y-1">
              <div>鏍锋湰鏁? {irisData.length}</div>
              <div>X鈧?(鑺辫惣闀垮害): {x1Range[0]} ~ {x1Range[1]} cm</div>
              <div>X鈧?(鑺辫惣瀹藉害): {x2Range[0]} ~ {x2Range[1]} cm</div>
            </div>
          </div>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-sm font-medium text-green-800 mb-2">鏍稿瘑搴︿及璁?/div>
            <div className="text-xs text-green-700">
              KDE 閫氳繃鍦ㄦ瘡涓暟鎹偣鏀剧疆楂樻柉鏍稿嚱鏁版潵浼拌杩炵画鐨勬鐜囧瘑搴︽洸闈€?
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              鑱斿悎 PDF f<sub>X鈧?X鈧?/sub>(x鈧? x鈧? {fixedX1 !== null && `| 鍥哄畾 x鈧?${fixedX1}`}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Marginal X1 (top) */}
              <g transform={`translate(0, ${margin.top - marginalH - 5})`}>
                <rect x={margin.left} y={0} width={chartW} height={marginalH} fill="#f0fdf4" rx={4} />
                <path
                  d={marginalX1.points.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${marginalH - (p.y / marginalX1.maxY) * (marginalH - 5)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth={2}
                />
                <text x={margin.left + chartW / 2} y={10} textAnchor="middle" fontSize="8" fill="#166534">
                  f_X鈧?x鈧? 杈圭紭 PDF
                </text>
              </g>

              {/* Marginal X2 (right) */}
              <g transform={`translate(${margin.left + chartW + 5}, 0)`}>
                <rect x={0} y={margin.top} width={marginalH} height={chartH} fill="#f0fdf4" rx={4} />
                <path
                  d={marginalX2.points.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${(p.y / marginalX2.maxY) * (marginalH - 5)} ${scaleY(p.x)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth={2}
                />
              </g>

              {/* Heatmap */}
              {heatmapData.data.map((d, i) => {
                const intensity = d.z / heatmapData.maxZ;
                return (
                  <rect
                    key={i}
                    x={scaleX(d.x1) - cellW / 2}
                    y={scaleY(d.x2) - cellH / 2}
                    width={cellW}
                    height={cellH}
                    fill={`rgba(34, 197, 94, ${intensity * 0.8})`}
                  />
                );
              })}

              {/* Fixed x1 line */}
              {fixedX1 !== null && (
                <line
                  x1={scaleX(fixedX1)}
                  y1={margin.top}
                  x2={scaleX(fixedX1)}
                  y2={margin.top + chartH}
                  stroke="#f97316"
                  strokeWidth={2}
                  strokeDasharray="4,2"
                />
              )}

              {/* Scatter points */}
              {showScatter && irisData.map((d, i) => (
                <circle
                  key={i}
                  cx={scaleX(d[0])}
                  cy={scaleY(d[1])}
                  r={2}
                  fill="rgba(0, 0, 0, 0.4)"
                />
              ))}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" />
              
              {/* Labels */}
              {[4, 5, 6, 7, 8].map(v => (
                <text key={v} x={scaleX(v)} y={margin.top + chartH + 15} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
              ))}
              {[2, 3, 4].map(v => (
                <text key={v} x={margin.left - 10} y={scaleY(v) + 3} textAnchor="end" fontSize="9" fill="#64748b">{v}</text>
              ))}
              
              <text x={margin.left + chartW / 2} y={height - 10} textAnchor="middle" fontSize="10" fill="#374151">
                鑺辫惣闀垮害 x鈧?(cm)
              </text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="10" fill="#374151" 
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                鑺辫惣瀹藉害 x鈧?(cm)
              </text>
            </svg>
          </div>

          {/* Cross section display */}
          {crossSectionX1 && (
            <div className="bg-orange-50 rounded-lg p-4">
              <div className="text-sm font-medium text-orange-800 mb-2">
                鍓栭潰绾匡細f<sub>X鈧?X鈧?/sub>(x鈧?{fixedX1}, x鈧? 鈥?闈㈢Н = f<sub>X鈧?/sub>({fixedX1})
              </div>
              <svg viewBox="0 0 300 80" className="w-full">
                <path
                  d={`M 30 70 ` + crossSectionX1.points.map((p, i) => 
                    `L ${30 + ((p.x - x2Range[0]) / (x2Range[1] - x2Range[0])) * 250} ${70 - (p.y / crossSectionX1.maxY) * 55}`
                  ).join(' ') + ` L 280 70 Z`}
                  fill="rgba(249, 115, 22, 0.3)"
                  stroke="#f97316"
                  strokeWidth={2}
                />
                <line x1={30} y1={70} x2={280} y2={70} stroke="#64748b" />
                <text x={155} y={78} textAnchor="middle" fontSize="9" fill="#374151">x鈧?/text>
              </svg>
            </div>
          )}

          {/* Key points */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-lime-50 rounded-lg p-3">
              <div className="text-sm font-medium text-lime-800 mb-1">浣撶Н = 1</div>
              <div className="text-xs text-lime-700">
                鈭?f(x鈧?x鈧? dx鈧乨x鈧?= 1
              </div>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-sm font-medium text-green-800 mb-1">鍋忕Н鍒?鈫?杈圭紭</div>
              <div className="text-xs text-green-700">
                f_X鈧?x鈧? = 鈭?f(x鈧?x鈧? dx鈧?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿瘑搴︿及璁?(KDE)</strong> 灏嗙鏁ｆ暟鎹偣杞寲涓鸿繛缁殑姒傜巼瀵嗗害鏇查潰銆?
        鏆栬壊鍖哄煙琛ㄧず鏍锋湰瀵嗛泦锛屾鐜囧瘑搴﹁緝楂樸€?
      </div>
    </div>
  );
}
