'use client';
import { useState, useMemo } from 'react';

export default function BivariateLikelihood3DPlay() {
  const [selectedClass, setSelectedClass] = useState<1 | 2 | 3>(1);
  const [viewMode, setViewMode] = useState<'3d' | 'contour' | 'compare'>('3d');
  const [rotationX, setRotationX] = useState(30);
  const [rotationZ, setRotationZ] = useState(45);
  const [bandwidth, setBandwidth] = useState(0.3);

  // Simulate iris data (sepal length and width)
  const irisData = useMemo(() => {
    const c1: [number, number][] = [];
    const c2: [number, number][] = [];
    const c3: [number, number][] = [];
    
    for (let i = 0; i < 50; i++) {
      // C1: Setosa (shorter length, wider width)
      c1.push([4.5 + Math.random() * 1.0, 3.0 + Math.random() * 0.8]);
      // C2: Versicolor (medium)
      c2.push([5.5 + Math.random() * 1.0, 2.5 + Math.random() * 0.6]);
      // C3: Virginica (longer length, medium width)
      c3.push([6.2 + Math.random() * 1.2, 2.7 + Math.random() * 0.7]);
    }
    
    return { c1, c2, c3 };
  }, []);

  // Bivariate Gaussian kernel for KDE
  const bivariateKernel = (x1: number, x2: number, xi1: number, xi2: number, h: number) => {
    const z1 = (x1 - xi1) / h;
    const z2 = (x2 - xi2) / h;
    return (1 / (2 * Math.PI * h * h)) * Math.exp(-0.5 * (z1 * z1 + z2 * z2));
  };

  // Bivariate KDE estimate
  const bivariateKDE = (x1: number, x2: number, data: [number, number][], h: number) => {
    let sum = 0;
    for (const [xi1, xi2] of data) {
      sum += bivariateKernel(x1, x2, xi1, xi2, h);
    }
    return sum / data.length;
  };

  const currentData = selectedClass === 1 ? irisData.c1 : selectedClass === 2 ? irisData.c2 : irisData.c3;

  // Generate grid for surface
  const gridSize = 20;
  const x1Range = { min: 4, max: 8 };
  const x2Range = { min: 1.5, max: 5 };

  const surfaceData = useMemo(() => {
    const data: { x1: number; x2: number; z: number }[] = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = x1Range.min + (i / (gridSize - 1)) * (x1Range.max - x1Range.min);
        const x2 = x2Range.min + (j / (gridSize - 1)) * (x2Range.max - x2Range.min);
        const z = bivariateKDE(x1, x2, currentData, bandwidth);
        data.push({ x1, x2, z });
      }
    }
    return data;
  }, [currentData, bandwidth, gridSize]);

  const maxZ = Math.max(...surfaceData.map(d => d.z));

  // Project 3D point to 2D
  const project3D = (x: number, y: number, z: number) => {
    const radX = (rotationX * Math.PI) / 180;
    const radZ = (rotationZ * Math.PI) / 180;
    
    // Center coordinates
    const cx = (x - 6) / 4 * 300;
    const cy = (y - 3.25) / 3.5 * 300;
    const cz = (z / maxZ) * 200;
    
    // Rotate around X axis
    let y1 = cy * Math.cos(radX) - cz * Math.sin(radX);
    let z1 = cy * Math.sin(radX) + cz * Math.cos(radX);
    
    // Rotate around Z axis
    let x2 = cx * Math.cos(radZ) - y1 * Math.sin(radZ);
    let y2 = cx * Math.sin(radZ) + y1 * Math.cos(radZ);
    
    return {
      x: 350 + x2,
      y: 300 - y2 - z1 * 0.5,
    };
  };

  const classColor = selectedClass === 1 ? '#ef4444' : selectedClass === 2 ? '#10b981' : '#8b5cf6';
  const className = selectedClass === 1 ? 'Setosa' : selectedClass === 2 ? 'Versicolor' : 'Virginica';

  // Generate all three class surfaces for comparison
  const allSurfaces = useMemo(() => {
    const classes = [
      { data: irisData.c1, color: '#ef4444', name: 'C鈧? },
      { data: irisData.c2, color: '#10b981', name: 'C鈧? },
      { data: irisData.c3, color: '#8b5cf6', name: 'C鈧? },
    ];
    
    return classes.map(cls => {
      const data: { x1: number; x2: number; z: number }[] = [];
      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          const x1 = x1Range.min + (i / (gridSize - 1)) * (x1Range.max - x1Range.min);
          const x2 = x2Range.min + (j / (gridSize - 1)) * (x2Range.max - x2Range.min);
          const z = bivariateKDE(x1, x2, cls.data, bandwidth);
          data.push({ x1, x2, z });
        }
      }
      return { ...cls, data };
    });
  }, [bandwidth, gridSize]);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幉 浼肩劧姒傜巼锛氫簩缁寸壒寰佺殑姒傜巼瀵嗗害
        </h3>
        <p className="text-sm text-slate-500">Likelihood: Bivariate PDF (Sepal Length & Width)</p>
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
            <option value="3d">3D鏇查潰</option>
            <option value="contour">绛夐珮绾?/option>
            <option value="compare">涓夌被瀵规瘮</option>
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

      {/* Main Visualization */}
      {viewMode === '3d' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥緖selectedClass}锛氫技鐒舵鐜?PDF 鏇查潰 f<sub>X鈧?X鈧倈Y</sub>(x鈧?x鈧倈C<sub>{selectedClass}</sub>)
          </h4>
          
          <svg width="100%" height="600" viewBox="0 0 700 600" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id={`surfaceGradient${selectedClass}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={classColor} stopOpacity="0.8"/>
                <stop offset="100%" stopColor={classColor} stopOpacity="0.3"/>
              </linearGradient>
            </defs>
            
            <rect width="700" height="600" fill="#fafafa" />
            
            {/* Draw wireframe mesh */}
            {Array.from({ length: gridSize }).map((_, i) => {
              const pathH: string[] = [];
              const pathV: string[] = [];
              
              for (let j = 0; j < gridSize; j++) {
                const idx1 = i * gridSize + j;
                const idx2 = j * gridSize + i;
                const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].z);
                const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].z);
                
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
            
            {/* Draw surface patches */}
            {Array.from({ length: gridSize - 1 }).map((_, i) => 
              Array.from({ length: gridSize - 1 }).map((_, j) => {
                const idx1 = i * gridSize + j;
                const idx2 = i * gridSize + j + 1;
                const idx3 = (i + 1) * gridSize + j + 1;
                const idx4 = (i + 1) * gridSize + j;
                
                const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].z);
                const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].z);
                const p3 = project3D(surfaceData[idx3].x1, surfaceData[idx3].x2, surfaceData[idx3].z);
                const p4 = project3D(surfaceData[idx4].x1, surfaceData[idx4].x2, surfaceData[idx4].z);
                
                const avgZ = (surfaceData[idx1].z + surfaceData[idx2].z + surfaceData[idx3].z + surfaceData[idx4].z) / 4;
                const opacity = 0.3 + (avgZ / maxZ) * 0.5;
                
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
            
            {/* Labels */}
            <text x="350" y="580" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
              Sepal length, x鈧?(cm)
            </text>
            <text x="100" y="300" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 100 300)">
              Sepal width, x鈧?(cm)
            </text>
            
            <text x="350" y="40" fontSize="14" fill={classColor} textAnchor="middle" fontWeight="bold">
              C<tspan fontSize="10" baselineShift="sub">{selectedClass}</tspan> ({className}) - Volume = 1
            </text>
          </svg>
        </div>
      )}

      {viewMode === 'contour' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            绛夐珮绾垮浘锛欳<sub>{selectedClass}</sub> ({className})
          </h4>
          
          <svg width="100%" height="500" viewBox="0 0 600 500" preserveAspectRatio="xMidYMid meet">
            <rect width="600" height="500" fill="#fafafa" />
            
            {/* Axes */}
            <line x1="80" y1="420" x2="560" y2="420" stroke="#475569" strokeWidth="2" />
            <line x1="80" y1="40" x2="80" y2="420" stroke="#475569" strokeWidth="2" />
            
            {/* Contour levels */}
            {[0.2, 0.4, 0.6, 0.8].map((level, idx) => {
              const threshold = maxZ * level;
              const contourPoints: { x: number; y: number }[] = [];
              
              for (let i = 0; i < gridSize - 1; i++) {
                for (let j = 0; j < gridSize - 1; j++) {
                  const idx1 = i * gridSize + j;
                  const z = surfaceData[idx1].z;
                  
                  if (Math.abs(z - threshold) < maxZ * 0.1) {
                    const x = 80 + ((surfaceData[idx1].x1 - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
                    const y = 420 - ((surfaceData[idx1].x2 - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
                    contourPoints.push({ x, y });
                  }
                }
              }
              
              return contourPoints.map((p, i) => (
                <circle
                  key={`${idx}-${i}`}
                  cx={p.x}
                  cy={p.y}
                  r="1.5"
                  fill={classColor}
                  opacity={0.6 - idx * 0.1}
                />
              ));
            })}
            
            {/* Data points */}
            {currentData.map((point, i) => {
              const x = 80 + ((point[0] - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
              const y = 420 - ((point[1] - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={classColor}
                  opacity="0.6"
                />
              );
            })}
            
            {/* Labels */}
            <text x="320" y="465" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
              Sepal length, x鈧?(cm)
            </text>
            <text x="35" y="230" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 35 230)">
              Sepal width, x鈧?(cm)
            </text>
            
            {/* X-axis ticks */}
            {[4, 5, 6, 7, 8].map(val => {
              const x = 80 + ((val - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
              return (
                <g key={val}>
                  <line x1={x} y1="420" x2={x} y2="428" stroke="#475569" strokeWidth="1" />
                  <text x={x} y="443" fontSize="11" fill="#64748b" textAnchor="middle">{val}</text>
                </g>
              );
            })}
            
            {/* Y-axis ticks */}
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

      {viewMode === 'compare' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥?锛氭瘮杈冧笁涓技鐒舵鐜囨洸闈紙骞抽潰绛夐珮绾匡級
          </h4>
          
          <svg width="100%" height="500" viewBox="0 0 600 500" preserveAspectRatio="xMidYMid meet">
            <rect width="600" height="500" fill="#fafafa" />
            
            {/* Axes */}
            <line x1="80" y1="420" x2="560" y2="420" stroke="#475569" strokeWidth="2" />
            <line x1="80" y1="40" x2="80" y2="420" stroke="#475569" strokeWidth="2" />
            
            {/* Three class contours */}
            {allSurfaces.map((surface, clsIdx) => {
              const maxZ = Math.max(...surface.data.map(d => d.z));
              return [0.4, 0.6, 0.8].map((level, idx) => {
                const threshold = maxZ * level;
                const contourPoints: { x: number; y: number }[] = [];
                
                for (let i = 0; i < gridSize - 1; i++) {
                  for (let j = 0; j < gridSize - 1; j++) {
                    const idx1 = i * gridSize + j;
                    const z = surface.data[idx1].z;
                    
                    if (Math.abs(z - threshold) < maxZ * 0.15) {
                      const x = 80 + ((surface.data[idx1].x1 - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
                      const y = 420 - ((surface.data[idx1].x2 - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
                      contourPoints.push({ x, y });
                    }
                  }
                }
                
                return contourPoints.map((p, i) => (
                  <circle
                    key={`${clsIdx}-${idx}-${i}`}
                    cx={p.x}
                    cy={p.y}
                    r="1.5"
                    fill={surface.color}
                    opacity={0.6 - idx * 0.1}
                  />
                ));
              });
            })}
            
            {/* Labels */}
            <text x="320" y="465" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
              Sepal length, x鈧?(cm)
            </text>
            <text x="35" y="230" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 35 230)">
              Sepal width, x鈧?(cm)
            </text>
            
            {/* Legend */}
            <g transform="translate(480, 60)">
              <text x="0" y="0" fontSize="11" fill="#64748b" fontWeight="bold">浼肩劧姒傜巼:</text>
              <circle cx="5" cy="18" r="4" fill="#ef4444"/>
              <text x="15" y="22" fontSize="10" fill="#64748b">C鈧?/text>
              <circle cx="5" cy="38" r="4" fill="#10b981"/>
              <text x="15" y="42" fontSize="10" fill="#64748b">C鈧?/text>
              <circle cx="5" cy="58" r="4" fill="#8b5cf6"/>
              <text x="15" y="62" fontSize="10" fill="#64748b">C鈧?/text>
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
        <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
          <div className="font-bold text-blue-800 mb-2 text-sm">馃搳 浜岀淮KDE</div>
          <div className="text-xs text-blue-700">
            鈥?浣跨敤鑺辫惣闀垮害鍜屽搴?br/>
            鈥?浜岀淮楂樻柉鏍稿瘑搴︿及璁?br/>
            鈥?f<sub>X鈧?X鈧倈Y</sub>(x鈧?x鈧倈C<sub>k</sub>)<br/>
            鈥?鏇查潰涓嬩綋绉?= 1<br/>
            鈥?鍋忕Н鍒嗗緱杈圭紭鍒嗗竷
          </div>
        </div>

        <div className="bg-indigo-50 rounded-lg p-4 border-2 border-indigo-200">
          <div className="font-bold text-indigo-800 mb-2 text-sm">馃幉 3D鍙鍖?/div>
          <div className="text-xs text-indigo-700">
            鈥?3D鏇查潰锛氬睍绀烘鐜囧瘑搴?br/>
            鈥?绛夐珮绾匡細骞抽潰鎶曞奖<br/>
            鈥?涓夌被瀵规瘮锛氬尯鍩熼噸鍙?br/>
            鈥?浜や簰鏃嬭浆锛氬瑙掑害瑙傚療<br/>
            鈥?甯﹀璋冭妭锛氬钩婊戝害鎺у埗
          </div>
        </div>
      </div>
    </div>
  );
}
