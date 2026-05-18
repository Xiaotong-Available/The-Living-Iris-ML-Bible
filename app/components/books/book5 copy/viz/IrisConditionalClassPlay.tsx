'use client';
import { useState, useMemo } from 'react';

// Iris data with labels: [sepal_length, sepal_width, class]
// class: 0=Setosa, 1=Versicolor, 2=Virginica
const irisDataLabeled = [
  // Setosa (0)
  [5.1, 3.5, 0], [4.9, 3.0, 0], [4.7, 3.2, 0], [4.6, 3.1, 0], [5.0, 3.6, 0],
  [5.4, 3.9, 0], [4.6, 3.4, 0], [5.0, 3.4, 0], [4.4, 2.9, 0], [4.9, 3.1, 0],
  [5.4, 3.7, 0], [4.8, 3.4, 0], [4.8, 3.0, 0], [4.3, 3.0, 0], [5.8, 4.0, 0],
  [5.7, 4.4, 0], [5.4, 3.9, 0], [5.1, 3.5, 0], [5.7, 3.8, 0], [5.1, 3.8, 0],
  [5.4, 3.4, 0], [5.1, 3.7, 0], [4.6, 3.6, 0], [5.1, 3.3, 0], [4.8, 3.4, 0],
  [5.0, 3.0, 0], [5.0, 3.4, 0], [5.2, 3.5, 0], [5.2, 3.4, 0], [4.7, 3.2, 0],
  [4.8, 3.1, 0], [5.4, 3.4, 0], [5.2, 4.1, 0], [5.5, 4.2, 0], [4.9, 3.1, 0],
  [5.0, 3.2, 0], [5.5, 3.5, 0], [4.9, 3.6, 0], [4.4, 3.0, 0], [5.1, 3.4, 0],
  [5.0, 3.5, 0], [4.5, 2.3, 0], [4.4, 3.2, 0], [5.0, 3.5, 0], [5.1, 3.8, 0],
  [4.8, 3.0, 0], [5.1, 3.8, 0], [4.6, 3.2, 0], [5.3, 3.7, 0], [5.0, 3.3, 0],
  // Versicolor (1)
  [7.0, 3.2, 1], [6.4, 3.2, 1], [6.9, 3.1, 1], [5.5, 2.3, 1], [6.5, 2.8, 1],
  [5.7, 2.8, 1], [6.3, 3.3, 1], [4.9, 2.4, 1], [6.6, 2.9, 1], [5.2, 2.7, 1],
  [5.0, 2.0, 1], [5.9, 3.0, 1], [6.0, 2.2, 1], [6.1, 2.9, 1], [5.6, 2.9, 1],
  [6.7, 3.1, 1], [5.6, 3.0, 1], [5.8, 2.7, 1], [6.2, 2.2, 1], [5.6, 2.5, 1],
  [5.9, 3.2, 1], [6.1, 2.8, 1], [6.3, 2.5, 1], [6.1, 2.8, 1], [6.4, 2.9, 1],
  [6.6, 3.0, 1], [6.8, 2.8, 1], [6.7, 3.0, 1], [6.0, 2.9, 1], [5.7, 2.6, 1],
  [5.5, 2.4, 1], [5.5, 2.4, 1], [5.8, 2.7, 1], [6.0, 2.7, 1], [5.4, 3.0, 1],
  [6.0, 3.4, 1], [6.7, 3.1, 1], [6.3, 2.3, 1], [5.6, 3.0, 1], [5.5, 2.5, 1],
  [5.5, 2.6, 1], [6.1, 3.0, 1], [5.8, 2.6, 1], [5.0, 2.3, 1], [5.6, 2.7, 1],
  [5.7, 3.0, 1], [5.7, 2.9, 1], [6.2, 2.9, 1], [5.1, 2.5, 1], [5.7, 2.8, 1],
  // Virginica (2)
  [6.3, 3.3, 2], [5.8, 2.7, 2], [7.1, 3.0, 2], [6.3, 2.9, 2], [6.5, 3.0, 2],
  [7.6, 3.0, 2], [4.9, 2.5, 2], [7.3, 2.9, 2], [6.7, 2.5, 2], [7.2, 3.6, 2],
  [6.5, 3.2, 2], [6.4, 2.7, 2], [6.8, 3.0, 2], [5.7, 2.5, 2], [5.8, 2.8, 2],
  [6.4, 3.2, 2], [6.5, 3.0, 2], [7.7, 3.8, 2], [7.7, 2.6, 2], [6.0, 2.2, 2],
  [6.9, 3.2, 2], [5.6, 2.8, 2], [7.7, 2.8, 2], [6.3, 2.7, 2], [6.7, 3.3, 2],
  [7.2, 3.2, 2], [6.2, 2.8, 2], [6.1, 3.0, 2], [6.4, 2.8, 2], [7.2, 3.0, 2],
  [7.4, 2.8, 2], [7.9, 3.8, 2], [6.4, 2.8, 2], [6.3, 2.8, 2], [6.1, 2.6, 2],
  [7.7, 3.0, 2], [6.3, 3.4, 2], [6.4, 3.1, 2], [6.0, 3.0, 2], [6.9, 3.1, 2],
  [6.7, 3.1, 2], [6.9, 3.1, 2], [5.8, 2.7, 2], [6.8, 3.2, 2], [6.7, 3.3, 2],
  [6.7, 3.0, 2], [6.3, 2.5, 2], [6.5, 3.0, 2], [6.2, 3.4, 2], [5.9, 3.0, 2],
];

const classNames = ['Setosa (C鈧?', 'Versicolor (C鈧?', 'Virginica (C鈧?'];
const classColors = ['#3b82f6', '#22c55e', '#f97316'];

// Gaussian kernel
const gaussianKernel = (x: number, bandwidth: number): number => {
  return Math.exp(-0.5 * (x / bandwidth) ** 2) / (bandwidth * Math.sqrt(2 * Math.PI));
};

// 2D KDE for specific class
const kde2DClass = (x1: number, x2: number, classIdx: number, bandwidth: number): number => {
  const classData = irisDataLabeled.filter(d => d[2] === classIdx);
  let sum = 0;
  for (const d of classData) {
    sum += gaussianKernel(x1 - d[0], bandwidth) * gaussianKernel(x2 - d[1], bandwidth);
  }
  return sum / classData.length;
};

// 1D KDE for specific class
const kde1DClass = (x: number, dim: number, classIdx: number, bandwidth: number): number => {
  const classData = irisDataLabeled.filter(d => d[2] === classIdx);
  let sum = 0;
  for (const d of classData) {
    sum += gaussianKernel(x - d[dim], bandwidth);
  }
  return sum / classData.length;
};

export default function IrisConditionalClassPlay() {
  const [selectedClass, setSelectedClass] = useState(0);
  const [showAllClasses, setShowAllClasses] = useState(false);
  const [bandwidth, setBandwidth] = useState(0.3);

  // Data ranges
  const x1Range = [4, 8];
  const x2Range = [1.5, 4.5];
  const resolution = 25;

  // SVG dimensions
  const width = 340, height = 280;
  const margin = { top: 45, right: 55, bottom: 45, left: 55 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;
  const marginalH = 35;

  const scaleX = (x: number) => margin.left + ((x - x1Range[0]) / (x1Range[1] - x1Range[0])) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - x2Range[0]) / (x2Range[1] - x2Range[0])) * chartH;

  // Generate heatmap data for selected class
  const heatmapData = useMemo(() => {
    const data: { x1: number; x2: number; z: number }[] = [];
    const stepX1 = (x1Range[1] - x1Range[0]) / resolution;
    const stepX2 = (x2Range[1] - x2Range[0]) / resolution;
    let maxZ = 0;
    
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x1 = x1Range[0] + (i + 0.5) * stepX1;
        const x2 = x2Range[0] + (j + 0.5) * stepX2;
        const z = kde2DClass(x1, x2, selectedClass, bandwidth);
        data.push({ x1, x2, z });
        if (z > maxZ) maxZ = z;
      }
    }
    return { data, maxZ };
  }, [selectedClass, bandwidth]);

  // Marginal PDFs for selected class
  const marginalX1 = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let x = x1Range[0]; x <= x1Range[1]; x += 0.1) {
      const y = kde1DClass(x, 0, selectedClass, bandwidth);
      points.push({ x, y });
      if (y > maxY) maxY = y;
    }
    return { points, maxY };
  }, [selectedClass, bandwidth]);

  const marginalX2 = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let x = x2Range[0]; x <= x2Range[1]; x += 0.1) {
      const y = kde1DClass(x, 1, selectedClass, bandwidth);
      points.push({ x, y });
      if (y > maxY) maxY = y;
    }
    return { points, maxY };
  }, [selectedClass, bandwidth]);

  // All class marginals for comparison
  const allMarginalX1 = useMemo(() => {
    return [0, 1, 2].map(classIdx => {
      const points: { x: number; y: number }[] = [];
      let maxY = 0;
      for (let x = x1Range[0]; x <= x1Range[1]; x += 0.1) {
        const y = kde1DClass(x, 0, classIdx, bandwidth);
        points.push({ x, y });
        if (y > maxY) maxY = y;
      }
      return { points, maxY };
    });
  }, [bandwidth]);

  const cellW = chartW / resolution;
  const cellH = chartH / resolution;

  const classData = irisDataLabeled.filter(d => d[2] === selectedClass);

  return (
    <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃彿锔?楦㈠熬鑺辨暟鎹潯浠?PDF锛堣€冭檻鍒嗙被鏍囩锛?/h3>
        <p className="text-sm text-slate-500">缁欏畾鍒嗙被鏍囩 Y = C<sub>i</sub> 鐨勬潯浠舵鐜囧瘑搴?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨鍒嗙被鏍囩</div>
            <div className="space-y-2">
              {[0, 1, 2].map(idx => (
                <button
                  key={idx}
                  onClick={() => setSelectedClass(idx)}
                  className={`w-full px-3 py-2 rounded-lg text-sm transition flex items-center gap-2 ${
                    selectedClass === idx
                      ? 'text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  style={{ backgroundColor: selectedClass === idx ? classColors[idx] : undefined }}
                >
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: classColors[idx] }}></span>
                  {classNames[idx]}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">KDE 甯﹀</div>
            <input
              type="range" min={0.2} max={0.5} step={0.05} value={bandwidth}
              onChange={(e) => setBandwidth(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center text-xs text-slate-500">h = {bandwidth.toFixed(2)}</div>
          </div>

          <button
            onClick={() => setShowAllClasses(!showAllClasses)}
            className={`w-full px-3 py-2 rounded-lg text-sm transition ${
              showAllClasses ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {showAllClasses ? '馃搳 鏄剧ず鎵€鏈夌被鍒竟缂? : '馃搱 浠呮樉绀哄綋鍓嶇被鍒?}
          </button>

          {/* Class info */}
          <div className="rounded-lg p-4" style={{ backgroundColor: `${classColors[selectedClass]}20` }}>
            <div className="text-sm font-medium mb-2" style={{ color: classColors[selectedClass] }}>
              {classNames[selectedClass]}
            </div>
            <div className="text-xs text-slate-700 space-y-1">
              <div>鏍锋湰鏁? {classData.length}</div>
              <div>鍏堥獙姒傜巼: P(Y=C<sub>{selectedClass+1}</sub>) = {(classData.length / 150).toFixed(2)}</div>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">鏉′欢 PDF</div>
            <div className="text-xs text-amber-700 font-mono text-center">
              f<sub>X鈧?X鈧倈Y</sub>(x鈧?x鈧倈Y=C<sub>i</sub>)
            </div>
            <div className="text-xs text-amber-600 mt-2 text-center">
              浠呬娇鐢ㄨ绫诲埆鐨勬暟鎹繘琛?KDE
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              f<sub>X鈧?X鈧倈Y</sub>(x鈧?x鈧?| Y = {classNames[selectedClass]})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Marginal X1 (top) */}
              <g transform={`translate(0, ${margin.top - marginalH - 5})`}>
                <rect x={margin.left} y={0} width={chartW} height={marginalH} fill="#fefce8" rx={4} />
                {showAllClasses ? (
                  allMarginalX1.map((m, idx) => (
                    <path
                      key={idx}
                      d={m.points.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${marginalH - (p.y / Math.max(...allMarginalX1.map(a => a.maxY))) * (marginalH - 5)}`
                      ).join(' ')}
                      fill="none"
                      stroke={classColors[idx]}
                      strokeWidth={idx === selectedClass ? 2.5 : 1.5}
                      opacity={idx === selectedClass ? 1 : 0.5}
                    />
                  ))
                ) : (
                  <path
                    d={marginalX1.points.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${marginalH - (p.y / marginalX1.maxY) * (marginalH - 5)}`
                    ).join(' ')}
                    fill="none"
                    stroke={classColors[selectedClass]}
                    strokeWidth={2}
                  />
                )}
                <text x={margin.left + chartW / 2} y={10} textAnchor="middle" fontSize="8" fill="#854d0e">
                  f<tspan baselineShift="sub" fontSize="6">X鈧亅Y</tspan>(x鈧亅Y=C<tspan baselineShift="sub" fontSize="6">{selectedClass+1}</tspan>)
                </text>
              </g>

              {/* Marginal X2 (right) */}
              <g transform={`translate(${margin.left + chartW + 5}, 0)`}>
                <rect x={0} y={margin.top} width={marginalH} height={chartH} fill="#fefce8" rx={4} />
                <path
                  d={marginalX2.points.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${(p.y / marginalX2.maxY) * (marginalH - 5)} ${scaleY(p.x)}`
                  ).join(' ')}
                  fill="none"
                  stroke={classColors[selectedClass]}
                  strokeWidth={2}
                />
              </g>

              {/* Heatmap */}
              {heatmapData.data.map((d, i) => {
                const intensity = d.z / heatmapData.maxZ;
                const color = classColors[selectedClass];
                return (
                  <rect
                    key={i}
                    x={scaleX(d.x1) - cellW / 2}
                    y={scaleY(d.x2) - cellH / 2}
                    width={cellW}
                    height={cellH}
                    fill={color}
                    opacity={intensity * 0.7}
                  />
                );
              })}

              {/* Scatter points for selected class */}
              {classData.map((d, i) => (
                <circle
                  key={i}
                  cx={scaleX(d[0])}
                  cy={scaleY(d[1])}
                  r={2.5}
                  fill={classColors[selectedClass]}
                  stroke="white"
                  strokeWidth={0.5}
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
              
              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="10" fill="#374151">
                鑺辫惣闀垮害 x鈧?(cm)
              </text>
              <text x={12} y={margin.top + chartH / 2} textAnchor="middle" fontSize="10" fill="#374151" 
                transform={`rotate(-90, 12, ${margin.top + chartH / 2})`}>
                鑺辫惣瀹藉害 x鈧?
              </text>
            </svg>
          </div>

          {/* Key points */}
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map(idx => (
              <div 
                key={idx}
                className={`rounded-lg p-3 cursor-pointer transition ${
                  selectedClass === idx ? 'ring-2 ring-offset-1' : 'opacity-70'
                }`}
                style={{ 
                  backgroundColor: `${classColors[idx]}15`,
                  boxShadow: selectedClass === idx ? `0 0 0 2px ${classColors[idx]}` : undefined
                }}
                onClick={() => setSelectedClass(idx)}
              >
                <div className="text-xs font-medium" style={{ color: classColors[idx] }}>
                  {classNames[idx].split(' ')[0]}
                </div>
                <div className="text-xs text-slate-600">
                  浣撶Н = 1
                </div>
              </div>
            ))}
          </div>

          {/* Total probability */}
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm font-medium text-slate-800 mb-2">馃敆 鍏ㄦ鐜囧畾鐞?/div>
            <div className="text-xs text-slate-700 font-mono text-center">
              f<sub>X鈧?X鈧?/sub>(x鈧?x鈧? = 危<sub>i</sub> f<sub>X鈧?X鈧倈Y</sub>(x鈧?x鈧倈C<sub>i</sub>) 路 P(Y=C<sub>i</sub>)
            </div>
            <div className="text-xs text-slate-500 mt-2 text-center">
              鏉′欢姒傜巼鍔犳潈姹傚拰 = 鑱斿悎姒傜巼
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>缁欏畾鍒嗙被鏍囩</strong>鍚庯紝姣忎釜绫诲埆鏈夌嫭绔嬬殑鏉′欢鑱斿悎 PDF銆?
        涓変釜绫诲埆鐨勬潯浠?PDF 鍒嗗竷褰㈢姸涓嶅悓锛屽弽鏄犱簡涓嶅悓鍝佺楦㈠熬鑺辩殑鐗瑰緛宸紓銆?
      </div>
    </div>
  );
}
