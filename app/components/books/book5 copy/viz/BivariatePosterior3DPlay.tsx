'use client';
import { useState, useMemo } from 'react';

export default function BivariatePosterior3DPlay() {
  const [selectedClass, setSelectedClass] = useState<1 | 2 | 3>(1);
  const [viewMode, setViewMode] = useState<'3d' | 'comparison' | 'decision'>('3d');
  const [rotationX, setRotationX] = useState(30);
  const [rotationZ, setRotationZ] = useState(45);
  const [bandwidth, setBandwidth] = useState(0.3);
  const [selectedPoint, setSelectedPoint] = useState<[number, number]>([5.5, 3.0]);

  // Simulate iris data
  const irisData = useMemo(() => {
    const c1: [number, number][] = [];
    const c2: [number, number][] = [];
    const c3: [number, number][] = [];
    
    for (let i = 0; i < 50; i++) {
      c1.push([4.5 + Math.random() * 1.0, 3.0 + Math.random() * 0.8]);
      c2.push([5.5 + Math.random() * 1.0, 2.5 + Math.random() * 0.6]);
      c3.push([6.2 + Math.random() * 1.2, 2.7 + Math.random() * 0.7]);
    }
    
    return { c1, c2, c3 };
  }, []);

  // Bivariate kernel
  const bivariateKernel = (x1: number, x2: number, xi1: number, xi2: number, h: number) => {
    const z1 = (x1 - xi1) / h;
    const z2 = (x2 - xi2) / h;
    return (1 / (2 * Math.PI * h * h)) * Math.exp(-0.5 * (z1 * z1 + z2 * z2));
  };

  // KDE
  const bivariateKDE = (x1: number, x2: number, data: [number, number][], h: number) => {
    let sum = 0;
    for (const [xi1, xi2] of data) {
      sum += bivariateKernel(x1, x2, xi1, xi2, h);
    }
    return sum / data.length;
  };

  const prior = 1 / 3;

  const gridSize = 20;
  const x1Range = { min: 4, max: 8 };
  const x2Range = { min: 1.5, max: 5 };

  // Calculate posteriors
  const surfaceData = useMemo(() => {
    const data: { x1: number; x2: number; p1: number; p2: number; p3: number; classification: number }[] = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = x1Range.min + (i / (gridSize - 1)) * (x1Range.max - x1Range.min);
        const x2 = x2Range.min + (j / (gridSize - 1)) * (x2Range.max - x2Range.min);
        
        const l1 = bivariateKDE(x1, x2, irisData.c1, bandwidth);
        const l2 = bivariateKDE(x1, x2, irisData.c2, bandwidth);
        const l3 = bivariateKDE(x1, x2, irisData.c3, bandwidth);
        
        const j1 = l1 * prior;
        const j2 = l2 * prior;
        const j3 = l3 * prior;
        
        const evidence = j1 + j2 + j3;
        
        const p1 = evidence > 0 ? j1 / evidence : 0;
        const p2 = evidence > 0 ? j2 / evidence : 0;
        const p3 = evidence > 0 ? j3 / evidence : 0;
        
        const classification = p1 > p2 && p1 > p3 ? 1 : (p2 > p3 ? 2 : 3);
        
        data.push({ x1, x2, p1, p2, p3, classification });
      }
    }
    return data;
  }, [bandwidth, gridSize]);

  const currentData = selectedClass === 1 ? irisData.c1 : selectedClass === 2 ? irisData.c2 : irisData.c3;

  // Calculate at selected point
  const pointPosterior = useMemo(() => {
    const l1 = bivariateKDE(selectedPoint[0], selectedPoint[1], irisData.c1, bandwidth);
    const l2 = bivariateKDE(selectedPoint[0], selectedPoint[1], irisData.c2, bandwidth);
    const l3 = bivariateKDE(selectedPoint[0], selectedPoint[1], irisData.c3, bandwidth);
    
    const j1 = l1 * prior;
    const j2 = l2 * prior;
    const j3 = l3 * prior;
    
    const evidence = j1 + j2 + j3;
    
    return {
      p1: evidence > 0 ? j1 / evidence : 0,
      p2: evidence > 0 ? j2 / evidence : 0,
      p3: evidence > 0 ? j3 / evidence : 0,
      classification: l1 > l2 && l1 > l3 ? 1 : (l2 > l3 ? 2 : 3)
    };
  }, [selectedPoint, bandwidth]);

  // Project 3D
  const project3D = (x: number, y: number, z: number) => {
    const radX = (rotationX * Math.PI) / 180;
    const radZ = (rotationZ * Math.PI) / 180;
    
    const cx = (x - 6) / 4 * 300;
    const cy = (y - 3.25) / 3.5 * 300;
    const cz = z * 200;
    
    let y1 = cy * Math.cos(radX) - cz * Math.sin(radX);
    let z1 = cy * Math.sin(radX) + cz * Math.cos(radX);
    
    let x2 = cx * Math.cos(radZ) - y1 * Math.sin(radZ);
    let y2 = cx * Math.sin(radZ) + y1 * Math.cos(radZ);
    
    return { x: 350 + x2, y: 300 - y2 - z1 * 0.5 };
  };

  const classColor = selectedClass === 1 ? '#ef4444' : selectedClass === 2 ? '#10b981' : '#8b5cf6';
  const className = selectedClass === 1 ? 'Setosa' : selectedClass === 2 ? 'Versicolor' : 'Virginica';

  return (
    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幆 鍚庨獙姒傜巼锛氬垎绫荤殑渚濇嵁
        </h3>
        <p className="text-sm text-slate-500">Posterior Probability: Classification Criterion</p>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">閫夋嫨绫诲埆</h4>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedClass(1)}
              className={`flex-1 px-3 py-2 rounded text-xs font-bold ${selectedClass === 1 ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}
            >
              C鈧?
            </button>
            <button
              onClick={() => setSelectedClass(2)}
              className={`flex-1 px-3 py-2 rounded text-xs font-bold ${selectedClass === 2 ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}
            >
              C鈧?
            </button>
            <button
              onClick={() => setSelectedClass(3)}
              className={`flex-1 px-3 py-2 rounded text-xs font-bold ${selectedClass === 3 ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}
            >
              C鈧?
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">瑙嗗浘妯″紡</h4>
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as any)}
            className="w-full px-2 py-1 border rounded text-xs"
          >
            <option value="3d">鍚庨獙姒傜巼3D锛堝浘10-12锛?/option>
            <option value="comparison">涓夌被瀵规瘮锛堝浘13锛?/option>
            <option value="decision">鍐崇瓥杈圭晫锛堝浘14锛?/option>
          </select>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">甯﹀ h</h4>
          <div>
            <label className="text-xs text-slate-600 block mb-1">
              h = {bandwidth.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.15"
              max="0.5"
              step="0.05"
              value={bandwidth}
              onChange={(e) => setBandwidth(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        {viewMode === '3d' && (
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3 text-sm">瑙嗚</h4>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-600 block">X杞? {rotationX}掳</label>
                <input
                  type="range"
                  min="0"
                  max="60"
                  value={rotationX}
                  onChange={(e) => setRotationX(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 block">Z杞? {rotationZ}掳</label>
                <input
                  type="range"
                  min="0"
                  max="90"
                  value={rotationZ}
                  onChange={(e) => setRotationZ(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Formulas */}
      <div className="mb-6 bg-gradient-to-r from-pink-100 to-rose-100 rounded-lg p-4 border-2 border-pink-300">
        <h4 className="font-bold text-pink-800 mb-3 text-sm">馃搻 鍏紡4-5锛氬悗楠屾鐜?/h4>
        <div className="bg-white rounded-lg p-4 space-y-3">
          <div className="font-mono text-center text-sm">
            f<sub>Y|X鈧?X鈧?/sub>(C<sub>k</sub>|x鈧?x鈧? = f<sub>X鈧?X鈧?Y</sub>(x鈧?x鈧?C<sub>k</sub>) / f<sub>X鈧?X鈧?/sub>(x鈧?x鈧?
          </div>
          <div className="text-xs text-center text-pink-700 mb-2">
            鍏紡4锛氳礉鍙舵柉瀹氱悊
          </div>
          <div className="font-mono text-center text-sm">
            危<sub>k=1</sub><sup>3</sup> f<sub>Y|X鈧?X鈧?/sub>(C<sub>k</sub>|x鈧?x鈧? = 1
          </div>
          <div className="text-xs text-center text-pink-700">
            鍏紡5锛氬悗楠屾鐜囦箣鍜屼负1
          </div>
          <div className="bg-pink-50 rounded p-3 text-xs text-pink-700">
            鈥?鍚庨獙姒傜巼鏄?strong>鏉′欢姒傜巼</strong>锛屽彇鍊艰寖鍥?[0, 1]<br/>
            鈥?涔熷彨<strong>鎴愬憳鍊?(membership score)</strong><br/>
            鈥?涓変釜鍚庨獙姒傜巼涔嬪拰鎭掔瓑浜?<br/>
            鈥?鍚庨獙 = 鑱斿悎 / 璇佹嵁 = (浼肩劧 脳 鍏堥獙) / 璇佹嵁
          </div>
        </div>
      </div>

      {/* Current Point Info */}
      {viewMode === 'decision' && (
        <div className="mb-6 bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm text-center">
            閫夊畾鐐?(x鈧?{selectedPoint[0].toFixed(1)}, x鈧?{selectedPoint[1].toFixed(1)}) 鐨勫悗楠屾鐜?
          </h4>
          <div className="grid grid-cols-3 gap-3 mb-3">
            <div className="bg-red-50 rounded p-3 text-center">
              <div className="text-xs text-red-700">C鈧?(Setosa)</div>
              <div className="text-lg font-bold text-red-600">{pointPosterior.p1.toFixed(3)}</div>
            </div>
            <div className="bg-green-50 rounded p-3 text-center">
              <div className="text-xs text-green-700">C鈧?(Versicolor)</div>
              <div className="text-lg font-bold text-green-600">{pointPosterior.p2.toFixed(3)}</div>
            </div>
            <div className="bg-purple-50 rounded p-3 text-center">
              <div className="text-xs text-purple-700">C鈧?(Virginica)</div>
              <div className="text-lg font-bold text-purple-600">{pointPosterior.p3.toFixed(3)}</div>
            </div>
          </div>
          <div className="text-center text-sm">
            <span className="font-bold">棰勬祴绫诲埆锛?/span>
            <span className={`font-bold ${pointPosterior.classification === 1 ? 'text-red-600' : pointPosterior.classification === 2 ? 'text-green-600' : 'text-purple-600'}`}>
              C{pointPosterior.classification}
            </span>
          </div>
        </div>
      )}

      {/* Main Visualization */}
      {viewMode === '3d' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥緖selectedClass + 9}锛氬悗楠屾鐜?f<sub>Y|X鈧?X鈧?/sub>(C<sub>{selectedClass}</sub>|x鈧?x鈧? 鏇查潰
          </h4>
          
          <svg width="100%" height="600" viewBox="0 0 700 600" preserveAspectRatio="xMidYMid meet">
            <rect width="700" height="600" fill="#fafafa" />
            
            {/* Wireframe */}
            {Array.from({ length: gridSize }).map((_, i) => {
              const pathH: string[] = [];
              const pathV: string[] = [];
              
              for (let j = 0; j < gridSize; j++) {
                const idx1 = i * gridSize + j;
                const idx2 = j * gridSize + i;
                const z1 = selectedClass === 1 ? surfaceData[idx1].p1 : selectedClass === 2 ? surfaceData[idx1].p2 : surfaceData[idx1].p3;
                const z2 = selectedClass === 1 ? surfaceData[idx2].p1 : selectedClass === 2 ? surfaceData[idx2].p2 : surfaceData[idx2].p3;
                const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, z1);
                const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, z2);
                
                pathH.push(`${j === 0 ? 'M' : 'L'} ${p1.x} ${p1.y}`);
                pathV.push(`${j === 0 ? 'M' : 'L'} ${p2.x} ${p2.y}`);
              }
              
              return (
                <g key={i}>
                  <path d={pathH.join(' ')} stroke={classColor} strokeWidth="0.5" fill="none" opacity="0.4"/>
                  <path d={pathV.join(' ')} stroke={classColor} strokeWidth="0.5" fill="none" opacity="0.4"/>
                </g>
              );
            })}
            
            {/* Surface patches */}
            {Array.from({ length: gridSize - 1 }).map((_, i) => 
              Array.from({ length: gridSize - 1 }).map((_, j) => {
                const idx1 = i * gridSize + j;
                const idx2 = i * gridSize + j + 1;
                const idx3 = (i + 1) * gridSize + j + 1;
                const idx4 = (i + 1) * gridSize + j;
                
                const z1 = selectedClass === 1 ? surfaceData[idx1].p1 : selectedClass === 2 ? surfaceData[idx1].p2 : surfaceData[idx1].p3;
                const z2 = selectedClass === 1 ? surfaceData[idx2].p1 : selectedClass === 2 ? surfaceData[idx2].p2 : surfaceData[idx2].p3;
                const z3 = selectedClass === 1 ? surfaceData[idx3].p1 : selectedClass === 2 ? surfaceData[idx3].p2 : surfaceData[idx3].p3;
                const z4 = selectedClass === 1 ? surfaceData[idx4].p1 : selectedClass === 2 ? surfaceData[idx4].p2 : surfaceData[idx4].p3;
                
                const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, z1);
                const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, z2);
                const p3 = project3D(surfaceData[idx3].x1, surfaceData[idx3].x2, z3);
                const p4 = project3D(surfaceData[idx4].x1, surfaceData[idx4].x2, z4);
                
                const avgZ = (z1 + z2 + z3 + z4) / 4;
                const opacity = 0.3 + avgZ * 0.5;
                
                return (
                  <path
                    key={`${i}-${j}`}
                    d={`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} L ${p4.x} ${p4.y} Z`}
                    fill={classColor}
                    opacity={opacity}
                    stroke={classColor}
                    strokeWidth="0.3"
                  />
                );
              })
            )}
            
            <text x="350" y="580" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
              Sepal length, x鈧?(cm)
            </text>
            <text x="100" y="300" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 100 300)">
              Sepal width, x鈧?(cm)
            </text>
            
            <text x="350" y="40" fontSize="14" fill={classColor} textAnchor="middle" fontWeight="bold">
              C<tspan fontSize="10" baselineShift="sub">{selectedClass}</tspan> ({className}) - Posterior [0,1]
            </text>
          </svg>
        </div>
      )}

      {viewMode === 'comparison' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥?3锛氫笁涓悗楠屾鐜囧钩闈㈠～鍏呯瓑楂樼嚎瀵规瘮
          </h4>
          
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((cls) => {
              const color = cls === 1 ? '#ef4444' : cls === 2 ? '#10b981' : '#8b5cf6';
              const name = cls === 1 ? 'C鈧? : cls === 2 ? 'C鈧? : 'C鈧?;
              
              return (
                <div key={cls}>
                  <h5 className="text-center text-sm font-bold mb-2" style={{ color }}>
                    {name}
                  </h5>
                  <svg width="100%" height="300" viewBox="0 0 250 300" preserveAspectRatio="xMidYMid meet">
                    <rect width="250" height="300" fill="#fafafa" />
                    
                    {/* Axes */}
                    <line x1="30" y1="270" x2="230" y2="270" stroke="#475569" strokeWidth="1" />
                    <line x1="30" y1="20" x2="30" y2="270" stroke="#475569" strokeWidth="1" />
                    
                    {/* Filled contours */}
                    {[0.2, 0.4, 0.6, 0.8].map((level, idx) => {
                      const points: string[] = [];
                      
                      for (let i = 0; i < gridSize - 1; i++) {
                        for (let j = 0; j < gridSize - 1; j++) {
                          const idx1 = i * gridSize + j;
                          const z = cls === 1 ? surfaceData[idx1].p1 : cls === 2 ? surfaceData[idx1].p2 : surfaceData[idx1].p3;
                          
                          if (z >= level) {
                            const x = 30 + ((surfaceData[idx1].x1 - x1Range.min) / (x1Range.max - x1Range.min)) * 200;
                            const y = 270 - ((surfaceData[idx1].x2 - x2Range.min) / (x2Range.max - x2Range.min)) * 250;
                            points.push(`${x},${y}`);
                          }
                        }
                      }
                      
                      return points.map((p, i) => (
                        <circle
                          key={`${idx}-${i}`}
                          cx={p.split(',')[0]}
                          cy={p.split(',')[1]}
                          r="1"
                          fill={color}
                          opacity={0.7 - idx * 0.1}
                        />
                      ));
                    })}
                    
                    <text x="125" y="295" fontSize="9" fill="#64748b" textAnchor="middle">
                      x鈧?
                    </text>
                  </svg>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {viewMode === 'decision' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥?4锛氬喅绛栬竟鐣?(Decision Boundary)
          </h4>
          
          <svg width="100%" height="500" viewBox="0 0 600 500" preserveAspectRatio="xMidYMid meet">
            <rect width="600" height="500" fill="#fafafa" />
            
            {/* Classification regions */}
            {surfaceData.map((d, i) => {
              const x = 80 + ((d.x1 - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
              const y = 420 - ((d.x2 - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
              const color = d.classification === 1 ? '#ef4444' : d.classification === 2 ? '#10b981' : '#8b5cf6';
              
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={color}
                  opacity="0.15"
                />
              );
            })}
            
            {/* Decision boundaries */}
            {Array.from({ length: gridSize - 1 }).map((_, i) => 
              Array.from({ length: gridSize - 1 }).map((_, j) => {
                const idx1 = i * gridSize + j;
                const idx2 = i * gridSize + j + 1;
                const idx3 = (i + 1) * gridSize + j;
                
                if (surfaceData[idx1].classification !== surfaceData[idx2].classification) {
                  const x1 = 80 + ((surfaceData[idx1].x1 - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
                  const y1 = 420 - ((surfaceData[idx1].x2 - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
                  const x2 = 80 + ((surfaceData[idx2].x1 - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
                  const y2 = 420 - ((surfaceData[idx2].x2 - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
                  
                  return (
                    <line
                      key={`h-${i}-${j}`}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#1e293b"
                      strokeWidth="2"
                    />
                  );
                }
                
                if (surfaceData[idx1].classification !== surfaceData[idx3].classification) {
                  const x1 = 80 + ((surfaceData[idx1].x1 - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
                  const y1 = 420 - ((surfaceData[idx1].x2 - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
                  const x3 = 80 + ((surfaceData[idx3].x1 - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
                  const y3 = 420 - ((surfaceData[idx3].x2 - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
                  
                  return (
                    <line
                      key={`v-${i}-${j}`}
                      x1={x1}
                      y1={y1}
                      x2={x3}
                      y2={y3}
                      stroke="#1e293b"
                      strokeWidth="2"
                    />
                  );
                }
                
                return null;
              })
            )}
            
            {/* Data points */}
            {[...irisData.c1.map(p => ({ p, c: 1 })), ...irisData.c2.map(p => ({ p, c: 2 })), ...irisData.c3.map(p => ({ p, c: 3 }))].map((item, i) => {
              const x = 80 + ((item.p[0] - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
              const y = 420 - ((item.p[1] - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
              const color = item.c === 1 ? '#ef4444' : item.c === 2 ? '#10b981' : '#8b5cf6';
              
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={color}
                  opacity="0.6"
                  onClick={() => setSelectedPoint(item.p)}
                  style={{ cursor: 'pointer' }}
                />
              );
            })}
            
            {/* Selected point */}
            {selectedPoint && (
              <circle
                cx={80 + ((selectedPoint[0] - x1Range.min) / (x1Range.max - x1Range.min)) * 480}
                cy={420 - ((selectedPoint[1] - x2Range.min) / (x2Range.max - x2Range.min)) * 380}
                r="8"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="3"
              />
            )}
            
            {/* Axes */}
            <line x1="80" y1="420" x2="560" y2="420" stroke="#475569" strokeWidth="2" />
            <line x1="80" y1="40" x2="80" y2="420" stroke="#475569" strokeWidth="2" />
            
            {/* Labels */}
            <text x="320" y="465" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
              Sepal length, x鈧?(cm)
            </text>
            <text x="35" y="230" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 35 230)">
              Sepal width, x鈧?(cm)
            </text>
            
            {/* Legend */}
            <g transform="translate(480, 60)">
              <circle cx="5" cy="0" r="4" fill="#ef4444" opacity="0.6"/>
              <text x="15" y="4" fontSize="10" fill="#64748b">C鈧?(Setosa)</text>
              <circle cx="5" cy="20" r="4" fill="#10b981" opacity="0.6"/>
              <text x="15" y="24" fontSize="10" fill="#64748b">C鈧?(Versicolor)</text>
              <circle cx="5" cy="40" r="4" fill="#8b5cf6" opacity="0.6"/>
              <text x="15" y="44" fontSize="10" fill="#64748b">C鈧?(Virginica)</text>
              <line x1="0" y1="60" x2="25" y2="60" stroke="#1e293b" strokeWidth="2"/>
              <text x="30" y="64" fontSize="10" fill="#64748b">鍐崇瓥杈圭晫</text>
            </g>
            
            {/* Axis ticks */}
            {[4, 5, 6, 7, 8].map(val => {
              const x = 80 + ((val - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
              return (
                <g key={val}>
                  <line x1={x} y1="420" x2={x} y2="428" stroke="#475569" strokeWidth="1" />
                  <text x={x} y="443" fontSize="11" fill="#64748b" textAnchor="middle">{val}</text>
                </g>
              );
            })}
            
            {[2, 3, 4, 5].map(val => {
              const y = 420 - ((val - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
              return (
                <g key={val}>
                  <line x1="75" y1={y} x2="80" y2={y} stroke="#475569" strokeWidth="1" />
                  <text x="68" y={y + 4} fontSize="11" fill="#64748b" textAnchor="end">{val}</text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* Key Insights */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-pink-50 rounded-lg p-4 border-2 border-pink-200">
          <div className="font-bold text-pink-800 mb-2 text-sm">馃幆 鍚庨獙姒傜巼鐗规€?/div>
          <div className="text-xs text-pink-700">
            鈥?鏉′欢姒傜巼锛屽彇鍊糩0,1]<br/>
            鈥?鎴愬憳鍊?(membership score)<br/>
            鈥?Posterior = Joint / Evidence<br/>
            鈥?涓変釜鍚庨獙涔嬪拰 = 1<br/>
            鈥?鍒嗙被鐨勭洿鎺ヤ緷鎹?
          </div>
        </div>

        <div className="bg-rose-50 rounded-lg p-4 border-2 border-rose-200">
          <div className="font-bold text-rose-800 mb-2 text-sm">馃搳 鍐崇瓥杈圭晫</div>
          <div className="text-xs text-rose-700">
            鈥?涓ょ被鍚庨獙姒傜巼鐩哥瓑鐨勪綅缃?br/>
            鈥?鍒嗙被鍒囨崲鐨勪复鐣岀嚎<br/>
            鈥?灏嗗钩闈㈠垎涓轰笁涓尯鍩?br/>
            鈥?姣忎釜鍖哄煙瀵瑰簲涓€涓被鍒?br/>
            鈥?argmax Posterior
          </div>
        </div>
      </div>
    </div>
  );
}
