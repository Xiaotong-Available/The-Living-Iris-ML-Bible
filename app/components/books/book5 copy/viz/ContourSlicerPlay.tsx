'use client';

import React, { useState, useMemo } from 'react';

export default function ContourSlicerPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(1);
  const [rho, setRho] = useState(0.7);
  const [sliceX, setSliceX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const bivariatePDF = (x: number, y: number): number => {
    const zx = (x - muX) / sigmaX;
    const zy = (y - muY) / sigmaY;
    const exponent = -0.5 / (1 - rho * rho) * (zx * zx - 2 * rho * zx * zy + zy * zy);
    return (1 / (2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho))) * Math.exp(exponent);
  };

  const conditionalMean = (x: number) => muY + rho * (sigmaY / sigmaX) * (x - muX);
  const conditionalStd = sigmaY * Math.sqrt(1 - rho * rho);

  const contourData = useMemo(() => {
    const data: number[][] = [];
    const gridSize = 50;
    const range = 3;
    
    for (let i = 0; i < gridSize; i++) {
      data[i] = [];
      for (let j = 0; j < gridSize; j++) {
        const x = -range + (i / gridSize) * 2 * range;
        const y = -range + (j / gridSize) * 2 * range;
        data[i][j] = bivariatePDF(x, y);
      }
    }
    return data;
  }, [muX, muY, sigmaX, sigmaY, rho]);

  const maxPDF = useMemo(() => Math.max(...contourData.flat()), [contourData]);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDragging) return;
    
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const xValue = ((x - 50) / 300) * 6 - 3;
    setSliceX(Math.max(-3, Math.min(3, xValue)));
  };

  const getColor = (value: number) => {
    const normalized = value / maxPDF;
    if (normalized > 0.8) return '#7c2d12';
    if (normalized > 0.6) return '#ea580c';
    if (normalized > 0.4) return '#fb923c';
    if (normalized > 0.2) return '#fed7aa';
    return '#dbeafe';
  };

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 rounded-xl p-6 shadow-lg border-2 border-indigo-200">
      <h3 className="text-xl font-bold text-indigo-800 mb-4 text-center">
        馃幆 绛夐珮绾跨儹鍔涘浘涓庡彲鎷栨嫿鍒囩墖绾?
      </h3>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Contour heatmap */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h4 className="text-sm font-bold text-slate-700 mb-3">
            骞抽潰绛夐珮绾跨儹鍔涘浘 f<sub>Y|X</sub>(y|x)
          </h4>
          <svg 
            viewBox="0 0 400 400" 
            className="w-full h-auto border border-slate-200 rounded cursor-crosshair"
            onMouseMove={handleMouseMove}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
          >
            {/* Heatmap */}
            {contourData.map((row, i) => 
              row.map((value, j) => {
                const x = 50 + (i / contourData.length) * 300;
                const y = 350 - (j / row.length) * 300;
                return (
                  <rect
                    key={`${i}-${j}`}
                    x={x}
                    y={y}
                    width={300 / contourData.length}
                    height={300 / row.length}
                    fill={getColor(value)}
                    opacity="0.8"
                  />
                );
              })
            )}

            {/* Regression line */}
            {(() => {
              const y1 = conditionalMean(-3);
              const y2 = conditionalMean(3);
              const py1 = 350 - ((y1 + 3) / 6) * 300;
              const py2 = 350 - ((y2 + 3) / 6) * 300;
              return (
                <line
                  x1="50"
                  y1={py1}
                  x2="350"
                  y2={py2}
                  stroke="#000"
                  strokeWidth="3"
                />
              );
            })()}

            {/* Parallel bounds */}
            {[-2, -1, 1, 2].map(k => {
              const y1 = conditionalMean(-3) + k * conditionalStd;
              const y2 = conditionalMean(3) + k * conditionalStd;
              const py1 = 350 - ((y1 + 3) / 6) * 300;
              const py2 = 350 - ((y2 + 3) / 6) * 300;
              return (
                <line
                  key={k}
                  x1="50"
                  y1={py1}
                  x2="350"
                  y2={py2}
                  stroke="#059669"
                  strokeWidth="1.5"
                  strokeDasharray="4,2"
                  opacity="0.7"
                />
              );
            })}

            {/* Draggable slice line */}
            {(() => {
              const px = 50 + ((sliceX + 3) / 6) * 300;
              return (
                <>
                  <line
                    x1={px}
                    y1="50"
                    x2={px}
                    y2="350"
                    stroke="#ef4444"
                    strokeWidth="3"
                    style={{ cursor: 'ew-resize' }}
                  />
                  <circle
                    cx={px}
                    cy="200"
                    r="8"
                    fill="#ef4444"
                    stroke="#fff"
                    strokeWidth="2"
                    style={{ cursor: 'grab' }}
                  />
                  <text
                    x={px}
                    y="30"
                    fontSize="12"
                    fill="#ef4444"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    X = {sliceX.toFixed(2)}
                  </text>
                </>
              );
            })()}

            {/* Center point */}
            <circle cx="200" cy="200" r="5" fill="#1e40af" stroke="#fff" strokeWidth="2" />
            <text x="210" y="195" fontSize="11" fill="#1e40af" fontWeight="bold">
              (渭<tspan fontSize="8" dy="2">X</tspan>, 渭<tspan fontSize="8">Y</tspan>)
            </text>

            {/* Axes */}
            <line x1="50" y1="350" x2="350" y2="350" stroke="#64748b" strokeWidth="2" />
            <text x="360" y="355" fontSize="12" fill="#64748b">x</text>
            <line x1="50" y1="50" x2="50" y2="350" stroke="#64748b" strokeWidth="2" />
            <text x="30" y="45" fontSize="12" fill="#64748b">y</text>

            {/* Grid labels */}
            {[-2, 0, 2].map(val => {
              const px = 50 + ((val + 3) / 6) * 300;
              return <text key={val} x={px} y="370" fontSize="10" fill="#64748b" textAnchor="middle">{val}</text>;
            })}
            {[-2, 0, 2].map(val => {
              const py = 350 - ((val + 3) / 6) * 300;
              return <text key={val} x="35" y={py + 4} fontSize="10" fill="#64748b" textAnchor="end">{val}</text>;
            })}
          </svg>

          <div className="mt-3 flex items-center gap-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-gradient-to-r from-blue-200 to-orange-800 rounded"></div>
              <span className="text-slate-600">浣?鈫?楂樻鐜囧瘑搴?/span>
            </div>
          </div>
        </div>

        {/* Annotations */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h4 className="text-sm font-bold text-slate-700 mb-3">骞宠鍥涜竟褰㈠嚑浣曟剰涔?/h4>
          
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-4">
              <div className="text-sm font-bold text-slate-800 mb-2">鏉′欢鏈熸湜绾匡紙涓棿榛戠嚎锛?/div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>y = 渭<sub>Y</sub> + 蟻<sub>X,Y</sub> 路 (蟽<sub>Y</sub>/蟽<sub>X</sub>) 路 (x - 渭<sub>X</sub>)</div>
                <div className="mt-2 bg-white rounded p-2">
                  <strong>褰撳墠鍊硷細</strong><br/>
                  E(Y|X={sliceX.toFixed(2)}) = <span className="text-blue-600 font-bold">
                    {conditionalMean(sliceX).toFixed(3)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
              <div className="text-sm font-bold text-green-800 mb-2">骞宠杈圭晫绾匡紙缁胯壊铏氱嚎锛?/div>
              <div className="text-xs text-green-700 space-y-1">
                <div>E(Y|X=x) 卤 k蟽<sub>Y|X=x</sub></div>
                <div className="mt-2 bg-white rounded p-2">
                  <strong>鏉′欢鏍囧噯宸紙瀹氬€硷級锛?/strong><br/>
                  蟽<sub>Y|X</sub> = <span className="text-green-600 font-bold">
                    {conditionalStd.toFixed(3)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-4">
              <div className="text-sm font-bold text-red-800 mb-2">鍙嫋鎷藉垏鐗囩嚎锛堢孩绾匡級</div>
              <div className="text-xs text-red-700">
                鐐瑰嚮骞舵嫋鍔ㄧ孩绾挎垨鍦嗙偣锛岃瀵熶笉鍚孹鍊煎鐨勬潯浠跺垎甯冦€?
                娉ㄦ剰锛?
                <ul className="mt-1 list-disc list-inside space-y-1">
                  <li>鏉′欢鏈熸湜鍊奸殢X绾挎€у彉鍖?/li>
                  <li>鏉′欢鏍囧噯宸缁堜笉鍙?/li>
                  <li>绛夐珮绾垮舰鎴愬钩琛屽洓杈瑰舰</li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-400">
              <div className="text-xs font-bold text-blue-800 mb-1">鍥炲綊绾挎€ц川</div>
              <div className="text-xs text-blue-700">
                鏂滅巼 = {(rho * sigmaY / sigmaX).toFixed(3)}<br/>
                杩囩偣 (0, 0) = (渭<sub>X</sub>, 渭<sub>Y</sub>)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 bg-white rounded-lg p-5 shadow-md">
        <h4 className="text-sm font-bold text-slate-700 mb-4">馃帥锔?鍙傛暟鎺у埗</h4>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              鐩稿叧绯绘暟 蟻 = {rho.toFixed(2)}
            </label>
            <input
              type="range"
              min="-0.95"
              max="0.95"
              step="0.05"
              value={rho}
              onChange={(e) => setRho(parseFloat(e.target.value))}
              className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              蟽<sub>X</sub> = {sigmaX.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={sigmaX}
              onChange={(e) => setSigmaX(parseFloat(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              蟽<sub>Y</sub> = {sigmaY.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={sigmaY}
              onChange={(e) => setSigmaY(parseFloat(e.target.value))}
              className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 border-l-4 border-amber-400">
        <div className="flex items-start gap-2">
          <span className="text-amber-600 text-lg">馃柋锔?/span>
          <div className="text-xs text-amber-800">
            <strong>浜や簰鎿嶄綔锛?/strong>
            <ul className="mt-1 space-y-1">
              <li>鈥?<strong>鎷栨嫿绾㈣壊鍒囩墖绾?/strong>锛氬湪绛夐珮绾垮浘涓婄偣鍑诲苟鎷栧姩绾㈢嚎锛岃瀵熶笉鍚孹鍊肩殑鏉′欢鍒嗗竷</li>
              <li>鈥?<strong>璋冩暣蟻</strong>锛氭敼鍙樼浉鍏崇郴鏁帮紝瑙傚療鍥炲綊绾挎枩鐜囧拰骞宠鍥涜竟褰㈠€炬枩瑙掑害鐨勫彉鍖?/li>
              <li>鈥?<strong>璋冩暣蟽</strong>锛氭敼鍙樻爣鍑嗗樊锛岃瀵熸き鍦嗙瓑楂樼嚎鐨勫舰鐘跺彉鍖?/li>
              <li>鈥?娉ㄦ剰<strong>榛戣壊涓績绾?/strong>灏辨槸OLS鍥炲綊鐩寸嚎锛?strong>缁胯壊铏氱嚎</strong>鏄?蟽鍜屄?蟽杈圭晫</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
