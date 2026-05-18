'use client';

import React, { useState, useMemo } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export default function ConditionalPDF3DPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(1);
  const [rho, setRho] = useState(0.6);
  const [sliceX, setSliceX] = useState(0);
  const [viewAngle, setViewAngle] = useState(30);
  const [showProjection, setShowProjection] = useState(true);

  const bivariatePDF = (x: number, y: number): number => {
    const zx = (x - muX) / sigmaX;
    const zy = (y - muY) / sigmaY;
    const exponent = -0.5 / (1 - rho * rho) * (zx * zx - 2 * rho * zx * zy + zy * zy);
    return (1 / (2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho))) * Math.exp(exponent);
  };

  const conditionalPDF = (y: number, x: number): number => {
    const mean = muY + rho * (sigmaY / sigmaX) * (x - muX);
    const std = sigmaY * Math.sqrt(1 - rho * rho);
    const z = (y - mean) / std;
    return (1 / (std * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
  };

  const gridData = useMemo(() => {
    const points: Point3D[] = [];
    const range = 3;
    const step = 0.3;
    
    for (let x = -range; x <= range; x += step) {
      for (let y = -range; y <= range; y += step) {
        const z = conditionalPDF(y, x);
        points.push({ x, y, z });
      }
    }
    return points;
  }, [muX, muY, sigmaX, sigmaY, rho]);

  const sliceData = useMemo(() => {
    const points: { y: number; z: number }[] = [];
    const range = 3;
    const step = 0.1;
    
    for (let y = -range; y <= range; y += step) {
      const z = conditionalPDF(y, sliceX);
      points.push({ y, z });
    }
    return points;
  }, [sliceX, muX, muY, sigmaX, sigmaY, rho]);

  const project3D = (x: number, y: number, z: number) => {
    const angle = (viewAngle * Math.PI) / 180;
    const scale = 50;
    const offsetX = 200;
    const offsetY = 200;
    
    const px = offsetX + scale * (x * Math.cos(angle) - y * Math.sin(angle));
    const py = offsetY - scale * (z * 50 + x * Math.sin(angle) * 0.3 + y * Math.cos(angle) * 0.3);
    
    return { px, py };
  };

  const project2D = (y: number, z: number) => {
    const scale = 50;
    const offsetX = 200;
    const offsetY = 150;
    
    return {
      px: offsetX + scale * y,
      py: offsetY - scale * z * 50
    };
  };

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-xl p-6 shadow-lg border-2 border-blue-200">
      <h3 className="text-xl font-bold text-blue-800 mb-4 text-center">
        馃搳 鏉′欢PDF鏇查潰浜や簰寮?D鍙鍖?
      </h3>

      <div className="space-y-6">
        {/* 3D Surface - Multiple Curves */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h4 className="text-sm font-bold text-slate-700 mb-3">澶氫釜X浣嶇疆鐨勬潯浠禤DF鏇茬嚎锛?D瑙嗗浘锛?/h4>
          <svg viewBox="0 0 800 300" className="w-full h-auto border border-slate-200 rounded">
            <defs>
              <linearGradient id="surfaceGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="surfaceGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            {/* Background */}
            <rect x="40" y="20" width="740" height="250" fill="#f8fafc" />

            {/* Draw multiple conditional PDF curves at different X positions */}
            {[-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2].map((xPos, idx) => {
              const curvePoints: { y: number; z: number }[] = [];
              for (let y = -3; y <= 3; y += 0.15) {
                curvePoints.push({ y, z: conditionalPDF(y, xPos) });
              }
              
              const xOffset = 60 + idx * 80;
              const baseY = 250;
              const zScale = 1800;
              
              const isSlice = Math.abs(xPos - sliceX) < 0.3;
              
              return (
                <g key={idx}>
                  {/* Curve path */}
                  <path
                    d={curvePoints.map((p, i) => {
                      const py = baseY - p.z * zScale;
                      const px = xOffset + p.y * 18;
                      return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                    }).join(' ')}
                    fill="none"
                    stroke={isSlice ? '#ef4444' : '#3b82f6'}
                    strokeWidth={isSlice ? '3' : '1.5'}
                    opacity={isSlice ? '1' : '0.5'}
                  />
                  
                  {/* Fill area */}
                  <path
                    d={`
                      M ${xOffset + curvePoints[0].y * 18} ${baseY}
                      ${curvePoints.map(p => {
                        const py = baseY - p.z * zScale;
                        const px = xOffset + p.y * 18;
                        return `L ${px} ${py}`;
                      }).join(' ')}
                      L ${xOffset + curvePoints[curvePoints.length - 1].y * 18} ${baseY}
                      Z
                    `}
                    fill={isSlice ? 'url(#surfaceGrad3)' : 'url(#surfaceGrad1)'}
                    opacity={isSlice ? '0.8' : '0.25'}
                  />
                  
                  {/* X position label */}
                  <text 
                    x={xOffset} 
                    y="280" 
                    fontSize="10" 
                    fill={isSlice ? '#ef4444' : '#64748b'} 
                    textAnchor="middle"
                    fontWeight={isSlice ? 'bold' : 'normal'}
                  >
                    {xPos.toFixed(1)}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line x1="60" y1="250" x2="740" y2="250" stroke="#64748b" strokeWidth="2" />
            <text x="750" y="255" fontSize="12" fill="#64748b" fontWeight="bold">x</text>
            <line x1="60" y1="250" x2="60" y2="20" stroke="#64748b" strokeWidth="2" />
            <text x="30" y="20" fontSize="12" fill="#64748b" fontWeight="bold">PDF</text>

            {/* Title annotation */}
            <text x="400" y="15" fontSize="12" fill="#ef4444" textAnchor="middle" fontWeight="bold">
              鈫?绾㈣壊楂樹寒锛歑 = {sliceX.toFixed(1)} 鈫?
            </text>
          </svg>
        </div>

        {/* 2D Projection */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h4 className="text-sm font-bold text-slate-700 mb-3">
            yz骞抽潰鎶曞奖锛歑={sliceX.toFixed(1)}澶勭殑鍒囩墖
          </h4>
          <svg viewBox="0 0 400 300" className="w-full h-auto border border-slate-200 rounded">
            <defs>
              <linearGradient id="sliceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#f87171" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            {/* Conditional PDF curve */}
            <path
              d={sliceData.map((p, i) => {
                const { px, py } = project2D(p.y, p.z);
                return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
              }).join(' ')}
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
            />

            {/* Fill area */}
            <path
              d={`
                M ${project2D(sliceData[0].y, 0).px} ${project2D(sliceData[0].y, 0).py}
                ${sliceData.map(p => {
                  const { px, py } = project2D(p.y, p.z);
                  return `L ${px} ${py}`;
                }).join(' ')}
                L ${project2D(sliceData[sliceData.length - 1].y, 0).px} ${project2D(sliceData[sliceData.length - 1].y, 0).py}
                Z
              `}
              fill="url(#sliceGrad)"
            />

            {/* Mean line */}
            {(() => {
              const condMean = muY + rho * (sigmaY / sigmaX) * (sliceX - muX);
              const { px } = project2D(condMean, 0);
              return (
                <>
                  <line x1={px} y1="50" x2={px} y2="250" stroke="#059669" strokeWidth="2" strokeDasharray="4" />
                  <text x={px + 5} y="45" fontSize="11" fill="#059669" fontWeight="bold">
                    E(Y|X={sliceX.toFixed(1)})
                  </text>
                </>
              );
            })()}

            {/* Axes */}
            <line x1="50" y1="250" x2="350" y2="250" stroke="#64748b" strokeWidth="2" />
            <text x="360" y="255" fontSize="12" fill="#64748b">y</text>
            <line x1="50" y1="250" x2="50" y2="50" stroke="#64748b" strokeWidth="2" />
            <text x="30" y="45" fontSize="12" fill="#64748b">PDF</text>

            {/* Area = 1 label */}
            <text x="280" y="80" fontSize="11" fill="#ef4444" fontWeight="bold">Area = 1</text>
          </svg>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 bg-white rounded-lg p-5 shadow-md">
        <h4 className="text-sm font-bold text-slate-700 mb-4">馃帥锔?鍙傛暟鎺у埗</h4>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              鍒囩墖浣嶇疆 X = {sliceX.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.1"
              value={sliceX}
              onChange={(e) => setSliceX(parseFloat(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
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
              className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              瑙嗚 = {viewAngle}掳
            </label>
            <input
              type="range"
              min="0"
              max="60"
              step="5"
              value={viewAngle}
              onChange={(e) => setViewAngle(parseFloat(e.target.value))}
              className="w-full h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-4">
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

        {/* Key insights */}
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          <div className="bg-green-50 rounded p-3 border-l-4 border-green-400">
            <div className="text-xs font-bold text-green-800 mb-1">鏉′欢鏈熸湜</div>
            <div className="text-xs text-green-700">
              E(Y|X={sliceX.toFixed(1)}) = {(muY + rho * (sigmaY / sigmaX) * (sliceX - muX)).toFixed(2)}
            </div>
          </div>
          
          <div className="bg-purple-50 rounded p-3 border-l-4 border-purple-400">
            <div className="text-xs font-bold text-purple-800 mb-1">鏉′欢鏍囧噯宸紙瀹氬€硷級</div>
            <div className="text-xs text-purple-700">
              蟽<sub>Y|X</sub> = {(sigmaY * Math.sqrt(1 - rho * rho)).toFixed(3)}
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-l-4 border-amber-400">
        <div className="flex items-start gap-2">
          <span className="text-amber-600 text-lg">馃挕</span>
          <div className="text-xs text-amber-800">
            <strong>鎿嶄綔鎻愮ず锛?/strong>
            <ul className="mt-1 space-y-1 list-disc list-inside">
              <li>鎷栧姩<strong>鍒囩墖浣嶇疆X</strong>婊戝潡锛岃瀵熶笉鍚寈鍊煎鐨勬潯浠禤DF</li>
              <li>璋冩暣<strong>鐩稿叧绯绘暟蟻</strong>锛岀湅鏉′欢鏈熸湜濡備綍闅廥绾挎€у彉鍖?/li>
              <li>娉ㄦ剰<strong>鏉′欢鏍囧噯宸缁堜负瀹氬€?/strong>锛屼笉闅廥鏀瑰彉</li>
              <li>鍙充晶2D鎶曞奖鏄剧ず褰掍竴鍖栧悗鐨勬潯浠禤DF锛堥潰绉?1锛?/li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
