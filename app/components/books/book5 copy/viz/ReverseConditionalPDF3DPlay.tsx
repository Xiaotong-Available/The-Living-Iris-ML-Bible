'use client';

import React, { useState, useMemo } from 'react';

export default function ReverseConditionalPDF3DPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(1);
  const [rho, setRho] = useState(0.6);
  const [sliceY, setSliceY] = useState(0);

  const conditionalPDF = (x: number, y: number): number => {
    const mean = muX + rho * (sigmaX / sigmaY) * (y - muY);
    const std = sigmaX * Math.sqrt(1 - rho * rho);
    const z = (x - mean) / std;
    return (1 / (std * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
  };

  const sliceData = useMemo(() => {
    const points: { x: number; z: number }[] = [];
    const range = 3;
    const step = 0.1;
    
    for (let x = -range; x <= range; x += step) {
      const z = conditionalPDF(x, sliceY);
      points.push({ x, z });
    }
    return points;
  }, [sliceY, muX, muY, sigmaX, sigmaY, rho]);

  const project2D = (x: number, z: number) => {
    const scale = 50;
    const offsetX = 200;
    const offsetY = 150;
    
    return {
      px: offsetX + scale * x,
      py: offsetY - scale * z * 50
    };
  };

  return (
    <div className="w-full bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 rounded-xl p-6 shadow-lg border-2 border-pink-200">
      <h3 className="text-xl font-bold text-pink-800 mb-4 text-center">
        馃搳 鍙嶅悜鏉′欢PDF鏇查潰浜や簰寮?D鍙鍖栵紙缁欏畾Y锛屾眰X锛?
      </h3>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Multiple Curves at different Y */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h4 className="text-sm font-bold text-slate-700 mb-3">3D鏉′欢PDF鏇查潰 f<sub>X|Y</sub>(x|y)</h4>
          <svg viewBox="0 0 400 350" className="w-full h-auto border border-slate-200 rounded">
            <defs>
              <linearGradient id="revSurfaceGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#ec4899" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="revSurfaceGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Background */}
            <rect x="40" y="30" width="320" height="280" fill="#fef2f2" />

            {/* Draw multiple conditional PDF curves at different Y positions */}
            {[-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2].map((yPos, idx) => {
              const curvePoints: { x: number; z: number }[] = [];
              for (let x = -3; x <= 3; x += 0.15) {
                curvePoints.push({ x, z: conditionalPDF(x, yPos) });
              }
              
              const yOffset = 50 + (yPos + 3) * 50;
              const baseY = 280;
              const zScale = 2000;
              
              const isSlice = Math.abs(yPos - sliceY) < 0.3;
              
              return (
                <g key={idx}>
                  {/* Curve path */}
                  <path
                    d={curvePoints.map((p, i) => {
                      const py = baseY - p.z * zScale;
                      const px = yOffset + p.x * 15;
                      return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                    }).join(' ')}
                    fill="none"
                    stroke={isSlice ? '#f43f5e' : '#ec4899'}
                    strokeWidth={isSlice ? '2.5' : '1.5'}
                    opacity={isSlice ? '1' : '0.4'}
                  />
                  
                  {/* Fill area */}
                  <path
                    d={`
                      M ${yOffset + curvePoints[0].x * 15} ${baseY}
                      ${curvePoints.map(p => {
                        const py = baseY - p.z * zScale;
                        const px = yOffset + p.x * 15;
                        return `L ${px} ${py}`;
                      }).join(' ')}
                      L ${yOffset + curvePoints[curvePoints.length - 1].x * 15} ${baseY}
                      Z
                    `}
                    fill={isSlice ? 'url(#revSurfaceGrad2)' : 'url(#revSurfaceGrad1)'}
                    opacity={isSlice ? '0.7' : '0.3'}
                  />
                </g>
              );
            })}

            {/* Axes */}
            <line x1="50" y1="280" x2="350" y2="280" stroke="#64748b" strokeWidth="2" />
            <text x="360" y="285" fontSize="12" fill="#64748b" fontWeight="bold">y</text>
            <line x1="50" y1="280" x2="50" y2="30" stroke="#64748b" strokeWidth="2" />
            <text x="30" y="25" fontSize="12" fill="#64748b" fontWeight="bold">PDF</text>
            
            {/* Y labels */}
            <text x="100" y="300" fontSize="10" fill="#64748b" textAnchor="middle">-2</text>
            <text x="200" y="300" fontSize="10" fill="#64748b" textAnchor="middle">0</text>
            <text x="300" y="300" fontSize="10" fill="#64748b" textAnchor="middle">+2</text>

            {/* Annotation */}
            <text x="200" y="330" fontSize="11" fill="#f43f5e" textAnchor="middle" fontWeight="bold">
              绾㈣壊鏇茬嚎锛歒 = {sliceY.toFixed(1)}
            </text>
          </svg>
        </div>

        {/* 2D Projection */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h4 className="text-sm font-bold text-slate-700 mb-3">
            xz骞抽潰鎶曞奖锛歒={sliceY.toFixed(1)}澶勭殑鍒囩墖
          </h4>
          <svg viewBox="0 0 400 300" className="w-full h-auto border border-slate-200 rounded">
            <defs>
              <linearGradient id="revSliceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#fb7185" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            {/* Conditional PDF curve */}
            <path
              d={sliceData.map((p, i) => {
                const { px, py } = project2D(p.x, p.z);
                return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
              }).join(' ')}
              fill="none"
              stroke="#f43f5e"
              strokeWidth="3"
            />

            {/* Fill area */}
            <path
              d={`
                M ${project2D(sliceData[0].x, 0).px} ${project2D(sliceData[0].x, 0).py}
                ${sliceData.map(p => {
                  const { px, py } = project2D(p.x, p.z);
                  return `L ${px} ${py}`;
                }).join(' ')}
                L ${project2D(sliceData[sliceData.length - 1].x, 0).px} ${project2D(sliceData[sliceData.length - 1].x, 0).py}
                Z
              `}
              fill="url(#revSliceGrad)"
            />

            {/* Mean line */}
            {(() => {
              const condMean = muX + rho * (sigmaX / sigmaY) * (sliceY - muY);
              const { px } = project2D(condMean, 0);
              return (
                <>
                  <line x1={px} y1="50" x2={px} y2="250" stroke="#059669" strokeWidth="2" strokeDasharray="4" />
                  <text x={px + 5} y="45" fontSize="11" fill="#059669" fontWeight="bold">
                    E(X|Y={sliceY.toFixed(1)})
                  </text>
                </>
              );
            })()}

            {/* Axes */}
            <line x1="50" y1="250" x2="350" y2="250" stroke="#64748b" strokeWidth="2" />
            <text x="360" y="255" fontSize="12" fill="#64748b">x</text>
            <line x1="50" y1="250" x2="50" y2="50" stroke="#64748b" strokeWidth="2" />
            <text x="30" y="45" fontSize="12" fill="#64748b">PDF</text>

            {/* Area = 1 label */}
            <text x="280" y="80" fontSize="11" fill="#f43f5e" fontWeight="bold">Area = 1</text>
          </svg>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 bg-white rounded-lg p-5 shadow-md">
        <h4 className="text-sm font-bold text-slate-700 mb-4">馃帥锔?鍙傛暟鎺у埗</h4>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              鍒囩墖浣嶇疆 Y = {sliceY.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.1"
              value={sliceY}
              onChange={(e) => setSliceY(parseFloat(e.target.value))}
              className="w-full h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              鐩稿叧绯绘暟 蟻 = {rho.toFixed(2)}
            </label>
            <input
              type="range"
              min="-0.9"
              max="0.9"
              step="0.1"
              value={rho}
              onChange={(e) => setRho(parseFloat(e.target.value))}
              className="w-full h-2 bg-rose-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              蟽<sub>X</sub> = {sigmaX.toFixed(1)}, 蟽<sub>Y</sub> = {sigmaY.toFixed(1)}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={sigmaX}
                onChange={(e) => setSigmaX(parseFloat(e.target.value))}
                className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
              />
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

        {/* Key insights */}
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          <div className="bg-green-50 rounded p-3 border-l-4 border-green-400">
            <div className="text-xs font-bold text-green-800 mb-1">鏉′欢鏈熸湜锛堝弽鍚戯級</div>
            <div className="text-xs text-green-700">
              E(X|Y={sliceY.toFixed(1)}) = {(muX + rho * (sigmaX / sigmaY) * (sliceY - muY)).toFixed(2)}
            </div>
          </div>
          
          <div className="bg-purple-50 rounded p-3 border-l-4 border-purple-400">
            <div className="text-xs font-bold text-purple-800 mb-1">鏉′欢鏍囧噯宸紙瀹氬€硷級</div>
            <div className="text-xs text-purple-700">
              蟽<sub>X|Y</sub> = {(sigmaX * Math.sqrt(1 - rho * rho)).toFixed(3)}
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-l-4 border-amber-400">
        <div className="flex items-start gap-2">
          <span className="text-amber-600 text-lg">馃挕</span>
          <div className="text-xs text-amber-800">
            <strong>瀵规瘮12.2鑺傦細</strong>
            <ul className="mt-1 space-y-1 list-disc list-inside">
              <li>12.2鑺傦細缁欏畾X锛屾眰Y鐨勬潯浠禤DF锛堝瀭鐩村垏鐗囷級</li>
              <li>12.3鑺傦細缁欏畾Y锛屾眰X鐨勬潯浠禤DF锛堟按骞冲垏鐗囷級</li>
              <li>涓よ€呯粨鏋勫畬鍏ㄥ绉帮紝閮芥槸楂樻柉鍒嗗竷</li>
              <li>鏉′欢鏈熸湜閮芥槸绾挎€х殑锛屾潯浠舵爣鍑嗗樊閮芥槸瀹氬€?/li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
