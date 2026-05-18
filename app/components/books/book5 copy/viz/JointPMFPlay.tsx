'use client';
import { useState } from 'react';

export default function JointPMFPlay() {
  const [selectedX, setSelectedX] = useState<number | null>(null);
  const [selectedY, setSelectedY] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'heatmap' | '3d'>('heatmap');

  // Two dice: X1 + X2 example - joint PMF for sum
  const xValues = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const yValues = [0, 1, 2, 3, 4, 5, 6, 7, 8];

  // Generate joint PMF for a specific distribution (two dice with dependency)
  const getJointPMF = (x: number, y: number): number => {
    // Example: bivariate distribution where X and Y are related
    // Using a simple pattern for illustration
    if (x < 0 || x > 8 || y < 0 || y > 8) return 0;
    const center = 4;
    const dist = Math.abs(x - center) + Math.abs(y - center);
    const base = Math.max(0, 8 - dist) / 81;
    return base;
  };

  // Normalize the PMF
  const totalSum = xValues.reduce((sumX, x) => 
    sumX + yValues.reduce((sumY, y) => sumY + getJointPMF(x, y), 0), 0
  );
  
  const jointPMF = (x: number, y: number) => getJointPMF(x, y) / totalSum;

  // Calculate marginal PMFs
  const marginalX = (x: number) => yValues.reduce((sum, y) => sum + jointPMF(x, y), 0);
  const marginalY = (y: number) => xValues.reduce((sum, x) => sum + jointPMF(x, y), 0);

  // Get max probability for color scaling
  const maxProb = Math.max(...xValues.flatMap(x => yValues.map(y => jointPMF(x, y))));

  // Color scale function
  const getColor = (p: number) => {
    const intensity = Math.floor((p / maxProb) * 255);
    return `rgb(${255 - intensity}, ${255 - intensity * 0.5}, ${255})`;
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 浜屽厓鑱斿悎 PMF 鍙鍖?/h3>
        <p className="text-sm text-slate-500">鎺㈢储鑱斿悎姒傜巼璐ㄩ噺鍑芥暟 p<sub>X,Y</sub>(x, y)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">瑙嗗浘妯″紡</div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('heatmap')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  viewMode === 'heatmap'
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                馃敟 鐑浘
              </button>
              <button
                onClick={() => setViewMode('3d')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  viewMode === '3d'
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                馃搳 3D瑙嗗浘
              </button>
            </div>
          </div>

          {/* Selected point info */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              鐐瑰嚮鐑浘鏌ョ湅姒傜巼
            </div>
            {selectedX !== null && selectedY !== null ? (
              <div className="space-y-2">
                <div className="bg-purple-100 rounded-lg p-3">
                  <div className="text-xs text-purple-600">鑱斿悎姒傜巼</div>
                  <div className="text-lg font-mono font-bold text-purple-700">
                    p({selectedX}, {selectedY}) = {jointPMF(selectedX, selectedY).toFixed(4)}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-indigo-50 rounded p-2">
                    <div className="text-indigo-600">p<sub>X</sub>({selectedX})</div>
                    <div className="font-mono font-bold text-indigo-700">
                      {marginalX(selectedX).toFixed(4)}
                    </div>
                  </div>
                  <div className="bg-pink-50 rounded p-2">
                    <div className="text-pink-600">p<sub>Y</sub>({selectedY})</div>
                    <div className="font-mono font-bold text-pink-700">
                      {marginalY(selectedY).toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-slate-400 text-sm">鐐瑰嚮鐑浘閫夋嫨涓€涓偣</div>
            )}
          </div>

          {/* Normalization check */}
          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">褰掍竴寰嬮獙璇?/div>
            <div className="text-xs font-mono text-purple-700">
              危危 p<sub>X,Y</sub>(x,y) = {xValues.reduce((sx, x) => 
                sx + yValues.reduce((sy, y) => sy + jointPMF(x, y), 0), 0
              ).toFixed(4)}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          {viewMode === 'heatmap' ? (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-3 text-center">
                鑱斿悎 PMF 鐑浘: p<sub>X,Y</sub>(x, y)
              </div>
              
              <div className="overflow-x-auto">
                <div className="inline-block">
                  {/* Y-axis label */}
                  <div className="flex">
                    <div className="w-8"></div>
                    <div className="text-xs text-slate-500 text-center mb-1" style={{ width: yValues.length * 32 }}>
                      Y
                    </div>
                  </div>
                  
                  {/* Header row with Y values */}
                  <div className="flex items-center">
                    <div className="w-8 text-xs text-slate-500 text-right pr-1">X\Y</div>
                    {yValues.map(y => (
                      <div key={y} className="w-8 h-6 text-xs text-center text-slate-500">{y}</div>
                    ))}
                    <div className="w-12 text-xs text-indigo-600 text-center">p<sub>X</sub></div>
                  </div>
                  
                  {/* Grid rows */}
                  {xValues.map(x => (
                    <div key={x} className="flex items-center">
                      <div className="w-8 h-8 text-xs text-slate-500 flex items-center justify-end pr-1">{x}</div>
                      {yValues.map(y => {
                        const p = jointPMF(x, y);
                        const isSelected = selectedX === x && selectedY === y;
                        return (
                          <div
                            key={y}
                            onClick={() => { setSelectedX(x); setSelectedY(y); }}
                            className={`w-8 h-8 cursor-pointer transition-all ${
                              isSelected ? 'ring-2 ring-purple-500 z-10' : ''
                            }`}
                            style={{ backgroundColor: getColor(p) }}
                            title={`p(${x},${y})=${p.toFixed(4)}`}
                          />
                        );
                      })}
                      {/* Marginal X */}
                      <div className="w-12 h-8 text-xs bg-indigo-100 flex items-center justify-center font-mono">
                        {marginalX(x).toFixed(3)}
                      </div>
                    </div>
                  ))}
                  
                  {/* Marginal Y row */}
                  <div className="flex items-center">
                    <div className="w-8 text-xs text-pink-600 text-right pr-1">p<sub>Y</sub></div>
                    {yValues.map(y => (
                      <div key={y} className="w-8 h-8 text-xs bg-pink-100 flex items-center justify-center font-mono">
                        {marginalY(y).toFixed(2)}
                      </div>
                    ))}
                    <div className="w-12 h-8 bg-purple-200 flex items-center justify-center text-xs font-bold">
                      1.00
                    </div>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-2 mt-4 text-xs">
                <span className="text-slate-500">浣庢鐜?/span>
                <div className="flex">
                  {[0, 0.25, 0.5, 0.75, 1].map((t, i) => (
                    <div key={i} className="w-6 h-4" style={{ backgroundColor: getColor(t * maxProb) }} />
                  ))}
                </div>
                <span className="text-slate-500">楂樻鐜?/span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-3 text-center">
                鑱斿悎 PMF 3D 鐏煷姊楀浘
              </div>
              
              <svg viewBox="0 0 400 280" className="w-full">
                {/* Isometric grid */}
                {xValues.map(x => yValues.map(y => {
                  const p = jointPMF(x, y);
                  const height = p * 2000;
                  // Isometric projection
                  const isoX = 200 + (x - 4) * 20 - (y - 4) * 20;
                  const isoY = 200 + (x - 4) * 10 + (y - 4) * 10 - height;
                  const baseY = 200 + (x - 4) * 10 + (y - 4) * 10;
                  
                  return (
                    <g key={`${x}-${y}`}>
                      {/* Stem */}
                      <line
                        x1={isoX} y1={baseY}
                        x2={isoX} y2={isoY}
                        stroke="#8b5cf6"
                        strokeWidth={2}
                      />
                      {/* Ball */}
                      <circle
                        cx={isoX} cy={isoY}
                        r={Math.max(2, p * 100)}
                        fill="#8b5cf6"
                      />
                    </g>
                  );
                }))}
                
                {/* Labels */}
                <text x={350} y={220} fontSize="12" fill="#64748b">X</text>
                <text x={50} y={220} fontSize="12" fill="#64748b">Y</text>
                <text x={200} y={30} fontSize="12" fill="#64748b" textAnchor="middle">p(x,y)</text>
              </svg>
            </div>
          )}

          {/* Formula */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">杈圭紭鍖栧叕寮?/div>
            <div className="grid grid-cols-2 gap-3 text-sm font-mono">
              <div className="bg-indigo-50 rounded p-2 text-center">
                <div className="text-indigo-700">p<sub>X</sub>(x) = 危<sub>y</sub> p<sub>X,Y</sub>(x,y)</div>
              </div>
              <div className="bg-pink-50 rounded p-2 text-center">
                <div className="text-pink-700">p<sub>Y</sub>(y) = 危<sub>x</sub> p<sub>X,Y</sub>(x,y)</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鑱斿悎 PMF</strong> p<sub>X,Y</sub>(x,y) 鎻忚堪浜屽厓绂绘暎闅忔満鍙橀噺 (X,Y) 鍦ㄦ瘡涓偣 (x,y) 鐨勬鐜囥€?
        <strong>杈圭紭 PMF</strong> 閫氳繃瀵瑰彟涓€缁村害姹傚拰锛堣竟缂樺寲锛夊緱鍒般€?
        鎵€鏈夎仈鍚堟鐜囦箣鍜?= 1銆?
      </div>
    </div>
  );
}
