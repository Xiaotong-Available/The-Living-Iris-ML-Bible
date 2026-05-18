'use client';
import { useState, useMemo } from 'react';

const irisData = {
  sepalLength: [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9],
  sepalWidth: [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0],
  petalLength: [1.4,1.4,1.3,1.5,1.4,1.7,1.4,1.5,1.4,1.5,1.5,1.6,1.4,1.1,1.2,1.5,1.3,1.4,1.7,1.5,1.7,1.5,1.0,1.7,1.9,1.6,1.6,1.5,1.4,1.6,1.6,1.5,1.5,1.4,1.5,1.2,1.3,1.4,1.3,1.5,1.3,1.3,1.3,1.6,1.9,1.4,1.6,1.4,1.5,1.4,4.7,4.5,4.9,4.0,4.6,4.5,4.7,3.3,4.6,3.9,3.5,4.2,4.0,4.7,3.6,4.4,4.5,4.1,4.5,3.9,4.8,4.0,4.9,4.7,4.3,4.4,4.8,5.0,4.5,3.5,3.8,3.7,3.9,5.1,4.5,4.5,4.7,4.4,4.1,4.0,4.4,4.6,4.0,3.3,4.2,4.2,4.2,4.3,3.0,4.1,6.0,5.1,5.9,5.6,5.8,6.6,4.5,6.3,5.8,6.1,5.1,5.3,5.5,5.0,5.1,5.3,5.5,6.7,6.9,5.0,5.7,4.9,6.7,4.9,5.7,6.0,4.8,4.9,5.6,5.8,6.1,6.4,5.6,5.1,5.6,6.1,5.6,5.5,4.8,5.4,5.6,5.1,5.1,5.9,5.7,5.2,5.0,5.2,5.4,5.1],
  petalWidth: [0.2,0.2,0.2,0.2,0.2,0.4,0.3,0.2,0.2,0.1,0.2,0.2,0.1,0.1,0.2,0.4,0.4,0.3,0.3,0.3,0.2,0.4,0.2,0.5,0.2,0.2,0.4,0.2,0.2,0.2,0.2,0.4,0.1,0.2,0.2,0.2,0.2,0.1,0.2,0.2,0.3,0.3,0.2,0.6,0.4,0.3,0.2,0.2,0.2,0.2,1.4,1.5,1.5,1.3,1.5,1.3,1.6,1.0,1.3,1.4,1.0,1.5,1.0,1.4,1.3,1.4,1.5,1.0,1.5,1.1,1.8,1.3,1.5,1.2,1.3,1.4,1.4,1.7,1.5,1.0,1.1,1.0,1.2,1.6,1.5,1.6,1.5,1.3,1.3,1.3,1.2,1.4,1.2,1.0,1.3,1.2,1.3,1.3,1.1,1.3,2.5,1.9,2.1,1.8,2.2,2.1,1.7,1.8,1.8,2.5,2.0,1.9,2.1,2.0,2.4,2.3,1.8,2.2,2.3,1.5,2.3,2.0,2.0,1.8,2.1,1.8,1.8,1.8,2.1,1.6,1.9,2.0,2.2,1.5,1.4,2.3,2.4,1.8,1.8,2.1,2.4,2.3,1.9,2.3,2.5,2.3,1.9,2.0,2.3,1.8]
};

const features = ['X鈧?, 'X鈧?, 'X鈧?, 'X鈧?];

export default function CovariancePlay() {
  const [matrixType, setMatrixType] = useState<'covariance' | 'correlation'>('correlation');
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);

  const { covMatrix, corrMatrix } = useMemo(() => {
    const data = [irisData.sepalLength, irisData.sepalWidth, irisData.petalLength, irisData.petalWidth];
    const n = data[0].length;
    
    const means = data.map(d => d.reduce((a, b) => a + b, 0) / n);
    const stdDevs = data.map((d, i) => {
      const variance = d.reduce((sum, val) => sum + Math.pow(val - means[i], 2), 0) / n;
      return Math.sqrt(variance);
    });

    const covMatrix = data.map((d1, i) =>
      data.map((d2, j) => {
        const cov = d1.reduce((sum, val, k) => sum + (val - means[i]) * (d2[k] - means[j]), 0) / n;
        return cov;
      })
    );

    const corrMatrix = covMatrix.map((row, i) =>
      row.map((val, j) => val / (stdDevs[i] * stdDevs[j]))
    );

    return { covMatrix, corrMatrix };
  }, []);

  const matrix = matrixType === 'covariance' ? covMatrix : corrMatrix;
  const maxVal = Math.max(...matrix.flat());
  const minVal = Math.min(...matrix.flat().filter((v, i) => i % 5 !== 0));

  const getColor = (val: number) => {
    if (matrixType === 'correlation') {
      if (val > 0.7) return '#ef4444';
      if (val > 0.3) return '#fca5a5';
      if (val > -0.3) return '#e2e8f0';
      if (val > -0.7) return '#93c5fd';
      return '#3b82f6';
    } else {
      const normalized = (val - minVal) / (maxVal - minVal);
      const r = Math.round(239 + (59 - 239) * normalized);
      const g = Math.round(68 + (130 - 68) * normalized);
      const b = Math.round(68 + (246 - 68) * normalized);
      return `rgb(${r},${g},${b})`;
    }
  };

  const width = 360;
  const height = 420;
  const padding = 80;
  const cellSize = 60;

  return (
    <div className="bg-gradient-to-br from-lime-50 to-green-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 鍗忔柟宸笌鐩稿叧鎬х煩闃?/h3>
        <p className="text-sm text-slate-500">鎺㈢储鍙橀噺闂寸殑绾挎€у叧绯?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鐭╅樀绫诲瀷</div>
            <div className="space-y-2">
              {[
                { type: 'correlation' as const, label: '鐩稿叧鎬х煩闃?蟻', desc: '鏍囧噯鍖?[-1,1]' },
                { type: 'covariance' as const, label: '鍗忔柟宸煩闃?危', desc: '鏈夐噺绾? },
              ].map(item => (
                <button
                  key={item.type}
                  onClick={() => setMatrixType(item.type)}
                  className={`w-full px-3 py-2 rounded-lg text-left text-sm font-medium transition ${
                    matrixType === item.type
                      ? 'bg-lime-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <div>{item.label}</div>
                  <div className={`text-xs ${matrixType === item.type ? 'text-lime-100' : 'text-slate-400'}`}>{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {selectedCell && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">
                {features[selectedCell[0]]} vs {features[selectedCell[1]]}
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">鍗忔柟宸?/span>
                  <span className="font-mono font-medium">{covMatrix[selectedCell[0]][selectedCell[1]].toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">鐩稿叧绯绘暟</span>
                  <span className="font-mono font-medium text-lime-600">{corrMatrix[selectedCell[0]][selectedCell[1]].toFixed(3)}</span>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鐩稿叧鎬цВ璇?/div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: '#ef4444' }}></div>
                <span className="text-slate-600">寮烘鐩稿叧 (鎺ヨ繎 +1)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-slate-200"></div>
                <span className="text-slate-600">寮?鏃犵浉鍏?(鎺ヨ繎 0)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: '#3b82f6' }}></div>
                <span className="text-slate-600">寮鸿礋鐩稿叧 (鎺ヨ繎 -1)</span>
              </div>
            </div>
          </div>

          <div className="bg-lime-100 rounded-lg p-4">
            <div className="text-sm font-medium text-lime-800 mb-2">鍏紡</div>
            <div className="text-xs text-lime-700 font-mono space-y-1">
              <div>Cov(X,Y) = E[(X-渭鈧?(Y-渭岬?]</div>
              <div>蟻 = Cov(X,Y) / (蟽鈧撓冡掸)</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-md mx-auto">
            <text x={width / 2} y={25} textAnchor="middle" fontSize="13" fill="#334155" fontWeight="500">
              {matrixType === 'covariance' ? '鍗忔柟宸煩闃?危' : '鐩稿叧鎬х煩闃?蟻'}
            </text>

            {features.map((f, i) => (
              <text key={`row-${i}`} x={padding - 10} y={padding + i * cellSize + cellSize / 2 + 5} textAnchor="end" fontSize="12" fill="#64748b" fontWeight="500">
                {f}
              </text>
            ))}

            {features.map((f, i) => (
              <text key={`col-${i}`} x={padding + i * cellSize + cellSize / 2} y={padding - 15} textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="500">
                {f}
              </text>
            ))}

            {matrix.map((row, i) =>
              row.map((val, j) => (
                <g key={`${i}-${j}`}>
                  <rect
                    x={padding + j * cellSize}
                    y={padding + i * cellSize}
                    width={cellSize}
                    height={cellSize}
                    fill={getColor(val)}
                    stroke={selectedCell && selectedCell[0] === i && selectedCell[1] === j ? '#000' : '#e2e8f0'}
                    strokeWidth={selectedCell && selectedCell[0] === i && selectedCell[1] === j ? 2 : 1}
                    className="cursor-pointer transition-all hover:opacity-80"
                    onClick={() => setSelectedCell([i, j])}
                  />
                  <text
                    x={padding + j * cellSize + cellSize / 2}
                    y={padding + i * cellSize + cellSize / 2 + 5}
                    textAnchor="middle"
                    fontSize="11"
                    fill={Math.abs(val) > (matrixType === 'correlation' ? 0.5 : 1) ? 'white' : '#334155'}
                    fontWeight="500"
                  >
                    {val.toFixed(2)}
                  </text>
                </g>
              ))
            )}

            <defs>
              <linearGradient id="colorScale" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
            </defs>
            <rect x={padding} y={height - 25} width={cellSize * 4} height={10} fill="url(#colorScale)" rx={2} />
            <text x={padding} y={height - 30} fontSize="9" fill="#64748b">{minVal.toFixed(1)}</text>
            <text x={padding + cellSize * 4} y={height - 30} fontSize="9" fill="#64748b" textAnchor="end">{maxVal.toFixed(1)}</text>
          </svg>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="bg-red-50 rounded-lg p-3">
              <div className="text-red-700 font-medium mb-1">寮烘鐩稿叧</div>
              <div className="text-red-600">X鈧兠梄鈧? 蟻 = 0.96</div>
              <div className="text-slate-500">鑺辩摚闀垮害涓庡搴?/div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-blue-700 font-medium mb-1">寮辫礋鐩稿叧</div>
              <div className="text-blue-600">X鈧伱梄鈧? 蟻 = -0.12</div>
              <div className="text-slate-500">鑺辫惣闀垮害涓庡搴?/div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍗忔柟宸?/strong>琛￠噺涓ゅ彉閲忕殑鍏卞彉绋嬪害锛堟湁閲忕翰锛夛紱<strong>鐩稿叧绯绘暟</strong>鏄爣鍑嗗寲鐨勫崗鏂瑰樊锛堟棤閲忕翰锛岃寖鍥碵-1,1]锛夈€?
        鐐瑰嚮鐭╅樀鍗曞厓鏍兼煡鐪嬭鎯呫€?
      </div>
    </div>
  );
}
