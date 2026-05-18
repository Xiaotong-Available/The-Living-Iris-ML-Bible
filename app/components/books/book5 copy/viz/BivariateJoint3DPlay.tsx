'use client';
import { useState, useMemo } from 'react';

export default function BivariateJoint3DPlay() {
  const [selectedClass, setSelectedClass] = useState<1 | 2 | 3>(1);
  const [viewMode, setViewMode] = useState<'3d' | 'comparison' | 'scaling'>('3d');
  const [rotationX, setRotationX] = useState(30);
  const [rotationZ, setRotationZ] = useState(45);
  const [bandwidth, setBandwidth] = useState(0.3);
  const [showLikelihood, setShowLikelihood] = useState(true);
  const [showJoint, setShowJoint] = useState(true);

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

  // Prior probabilities
  const prior = 1 / 3;

  const currentData = selectedClass === 1 ? irisData.c1 : selectedClass === 2 ? irisData.c2 : irisData.c3;

  const gridSize = 20;
  const x1Range = { min: 4, max: 8 };
  const x2Range = { min: 1.5, max: 5 };

  // Calculate likelihood and joint
  const surfaceData = useMemo(() => {
    const data: { x1: number; x2: number; likelihood: number; joint: number }[] = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = x1Range.min + (i / (gridSize - 1)) * (x1Range.max - x1Range.min);
        const x2 = x2Range.min + (j / (gridSize - 1)) * (x2Range.max - x2Range.min);
        const likelihood = bivariateKDE(x1, x2, currentData, bandwidth);
        const joint = likelihood * prior;
        data.push({ x1, x2, likelihood, joint });
      }
    }
    return data;
  }, [currentData, bandwidth, gridSize]);

  const maxLikelihood = Math.max(...surfaceData.map(d => d.likelihood));
  const maxJoint = Math.max(...surfaceData.map(d => d.joint));

  // Project 3D
  const project3D = (x: number, y: number, z: number, scale: number) => {
    const radX = (rotationX * Math.PI) / 180;
    const radZ = (rotationZ * Math.PI) / 180;
    
    const cx = (x - 6) / 4 * 300;
    const cy = (y - 3.25) / 3.5 * 300;
    const cz = (z / scale) * 200;
    
    let y1 = cy * Math.cos(radX) - cz * Math.sin(radX);
    let z1 = cy * Math.sin(radX) + cz * Math.cos(radX);
    
    let x2 = cx * Math.cos(radZ) - y1 * Math.sin(radZ);
    let y2 = cx * Math.sin(radZ) + y1 * Math.cos(radZ);
    
    return { x: 350 + x2, y: 300 - y2 - z1 * 0.5 };
  };

  const classColor = selectedClass === 1 ? '#ef4444' : selectedClass === 2 ? '#10b981' : '#8b5cf6';
  const className = selectedClass === 1 ? 'Setosa' : selectedClass === 2 ? 'Versicolor' : 'Virginica';

  // All three classes data
  const allClassesData = useMemo(() => {
    const classes = [
      { data: irisData.c1, color: '#ef4444', name: 'C鈧? },
      { data: irisData.c2, color: '#10b981', name: 'C鈧? },
      { data: irisData.c3, color: '#8b5cf6', name: 'C鈧? },
    ];
    
    return classes.map(cls => {
      const data: { x1: number; x2: number; joint: number }[] = [];
      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          const x1 = x1Range.min + (i / (gridSize - 1)) * (x1Range.max - x1Range.min);
          const x2 = x2Range.min + (j / (gridSize - 1)) * (x2Range.max - x2Range.min);
          const likelihood = bivariateKDE(x1, x2, cls.data, bandwidth);
          const joint = likelihood * prior;
          data.push({ x1, x2, joint });
        }
      }
      return { ...cls, data };
    });
  }, [bandwidth, gridSize]);

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幆 鑱斿悎姒傜巼锛氬彲浠ヤ綔涓哄垎绫绘爣鍑?
        </h3>
        <p className="text-sm text-slate-500">Joint Probability: Classification Criterion</p>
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
            <option value="3d">鑱斿悎姒傜巼3D</option>
            <option value="comparison">涓夌被瀵规瘮</option>
            <option value="scaling">缂╂斁杩囩▼</option>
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

        {(viewMode === '3d' || viewMode === 'scaling') && (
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

      {/* Formula 1 */}
      <div className="mb-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4 border-2 border-purple-300">
        <h4 className="font-bold text-purple-800 mb-3 text-sm">馃搻 鍏紡1锛氳仈鍚堟鐜囪绠?/h4>
        <div className="bg-white rounded-lg p-4">
          <div className="font-mono text-center text-sm mb-3">
            f<sub>X鈧?X鈧?Y</sub>(x鈧?x鈧?C<sub>k</sub>) = f<sub>X鈧?X鈧倈Y</sub>(x鈧?x鈧倈C<sub>k</sub>) 路 p<sub>Y</sub>(C<sub>k</sub>)
          </div>
          <div className="text-xs text-center text-purple-700 mb-2">
            Joint = Likelihood 脳 Prior
          </div>
          <div className="bg-purple-50 rounded p-3 text-xs text-purple-700">
            鍏堥獙姒傜巼 p<sub>Y</sub>(C<sub>k</sub>) = 1/3锛屽湪鍏紡涓粎浠呰捣鍒?strong>缂╂斁浣滅敤</strong>銆?br/>
            鑱斿悎姒傜巼鏇查潰鐨勪綋绉?= p<sub>Y</sub>(C<sub>k</sub>) = 1/3
          </div>
        </div>
      </div>

      {/* Main Visualization */}
      {viewMode === '3d' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥緖selectedClass + 4}锛氳仈鍚堟鐜?PDF 鏇查潰 f<sub>X鈧?X鈧?Y</sub>(x鈧?x鈧?C<sub>{selectedClass}</sub>)
          </h4>
          
          <svg width="100%" height="600" viewBox="0 0 700 600" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id={`jointGradient${selectedClass}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={classColor} stopOpacity="0.8"/>
                <stop offset="100%" stopColor={classColor} stopOpacity="0.3"/>
              </linearGradient>
            </defs>
            
            <rect width="700" height="600" fill="#fafafa" />
            
            {/* Wireframe */}
            {Array.from({ length: gridSize }).map((_, i) => {
              const pathH: string[] = [];
              const pathV: string[] = [];
              
              for (let j = 0; j < gridSize; j++) {
                const idx1 = i * gridSize + j;
                const idx2 = j * gridSize + i;
                const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].joint, maxJoint);
                const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].joint, maxJoint);
                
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
                
                const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].joint, maxJoint);
                const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].joint, maxJoint);
                const p3 = project3D(surfaceData[idx3].x1, surfaceData[idx3].x2, surfaceData[idx3].joint, maxJoint);
                const p4 = project3D(surfaceData[idx4].x1, surfaceData[idx4].x2, surfaceData[idx4].joint, maxJoint);
                
                const avgZ = (surfaceData[idx1].joint + surfaceData[idx2].joint + surfaceData[idx3].joint + surfaceData[idx4].joint) / 4;
                const opacity = 0.3 + (avgZ / maxJoint) * 0.5;
                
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
              C<tspan fontSize="10" baselineShift="sub">{selectedClass}</tspan> - Volume = p<tspan fontSize="10" baselineShift="sub">Y</tspan>(C<tspan fontSize="10" baselineShift="sub">{selectedClass}</tspan>) = 1/3
            </text>
          </svg>
        </div>
      )}

      {viewMode === 'comparison' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            涓変釜鑱斿悎姒傜巼鏇查潰瀵规瘮
          </h4>
          
          <div className="grid grid-cols-3 gap-4">
            {allClassesData.map((cls, idx) => {
              const clsMaxJoint = Math.max(...cls.data.map(d => d.joint));
              return (
                <div key={idx}>
                  <h5 className="text-center text-sm font-bold mb-2" style={{ color: cls.color }}>
                    鍥緖idx + 5}: {cls.name}
                  </h5>
                  <svg width="100%" height="300" viewBox="0 0 250 300" preserveAspectRatio="xMidYMid meet">
                    <rect width="250" height="300" fill="#fafafa" />
                    
                    {/* Simple 3D representation */}
                    {Array.from({ length: gridSize - 1 }).map((_, i) => 
                      Array.from({ length: gridSize - 1 }).map((_, j) => {
                        const idx1 = i * gridSize + j;
                        const idx2 = i * gridSize + j + 1;
                        const idx3 = (i + 1) * gridSize + j + 1;
                        const idx4 = (i + 1) * gridSize + j;
                        
                        const p1 = project3D(cls.data[idx1].x1, cls.data[idx1].x2, cls.data[idx1].joint, clsMaxJoint);
                        const p2 = project3D(cls.data[idx2].x1, cls.data[idx2].x2, cls.data[idx2].joint, clsMaxJoint);
                        const p3 = project3D(cls.data[idx3].x1, cls.data[idx3].x2, cls.data[idx3].joint, clsMaxJoint);
                        const p4 = project3D(cls.data[idx4].x1, cls.data[idx4].x2, cls.data[idx4].joint, clsMaxJoint);
                        
                        // Scale to fit smaller viewport
                        const scale = 0.35;
                        const offsetX = 125;
                        const offsetY = 150;
                        
                        const sp1 = { x: (p1.x - 350) * scale + offsetX, y: (p1.y - 300) * scale + offsetY };
                        const sp2 = { x: (p2.x - 350) * scale + offsetX, y: (p2.y - 300) * scale + offsetY };
                        const sp3 = { x: (p3.x - 350) * scale + offsetX, y: (p3.y - 300) * scale + offsetY };
                        const sp4 = { x: (p4.x - 350) * scale + offsetX, y: (p4.y - 300) * scale + offsetY };
                        
                        const avgZ = (cls.data[idx1].joint + cls.data[idx2].joint + cls.data[idx3].joint + cls.data[idx4].joint) / 4;
                        const opacity = 0.3 + (avgZ / clsMaxJoint) * 0.4;
                        
                        return (
                          <path
                            key={`${i}-${j}`}
                            d={`M ${sp1.x} ${sp1.y} L ${sp2.x} ${sp2.y} L ${sp3.x} ${sp3.y} L ${sp4.x} ${sp4.y} Z`}
                            fill={cls.color}
                            opacity={opacity}
                            stroke={cls.color}
                            strokeWidth="0.2"
                          />
                        );
                      })
                    )}
                    
                    <text x="125" y="290" fontSize="10" fill={cls.color} textAnchor="middle" fontWeight="bold">
                      Volume = 1/3
                    </text>
                  </svg>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {viewMode === 'scaling' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            浼肩劧姒傜巼 鈫?鑱斿悎姒傜巼锛堢缉鏀捐繃绋嬶級
          </h4>
          
          <div className="grid grid-cols-2 gap-6">
            {/* Likelihood */}
            {showLikelihood && (
              <div>
                <h5 className="text-center text-sm font-bold mb-2 text-blue-700">
                  浼肩劧姒傜巼 (Volume = 1)
                </h5>
                <svg width="100%" height="400" viewBox="0 0 350 400" preserveAspectRatio="xMidYMid meet">
                  <rect width="350" height="400" fill="#fafafa" />
                  
                  {Array.from({ length: gridSize - 1 }).map((_, i) => 
                    Array.from({ length: gridSize - 1 }).map((_, j) => {
                      const idx1 = i * gridSize + j;
                      const idx2 = i * gridSize + j + 1;
                      const idx3 = (i + 1) * gridSize + j + 1;
                      const idx4 = (i + 1) * gridSize + j;
                      
                      const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].likelihood, maxLikelihood);
                      const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].likelihood, maxLikelihood);
                      const p3 = project3D(surfaceData[idx3].x1, surfaceData[idx3].x2, surfaceData[idx3].likelihood, maxLikelihood);
                      const p4 = project3D(surfaceData[idx4].x1, surfaceData[idx4].x2, surfaceData[idx4].likelihood, maxLikelihood);
                      
                      const scale = 0.5;
                      const offsetX = 175;
                      const offsetY = 200;
                      
                      const sp1 = { x: (p1.x - 350) * scale + offsetX, y: (p1.y - 300) * scale + offsetY };
                      const sp2 = { x: (p2.x - 350) * scale + offsetX, y: (p2.y - 300) * scale + offsetY };
                      const sp3 = { x: (p3.x - 350) * scale + offsetX, y: (p3.y - 300) * scale + offsetY };
                      const sp4 = { x: (p4.x - 350) * scale + offsetX, y: (p4.y - 300) * scale + offsetY };
                      
                      return (
                        <path
                          key={`${i}-${j}`}
                          d={`M ${sp1.x} ${sp1.y} L ${sp2.x} ${sp2.y} L ${sp3.x} ${sp3.y} L ${sp4.x} ${sp4.y} Z`}
                          fill="#3b82f6"
                          opacity="0.4"
                          stroke="#3b82f6"
                          strokeWidth="0.3"
                        />
                      );
                    })
                  )}
                  
                  <text x="175" y="380" fontSize="11" fill="#3b82f6" textAnchor="middle" fontWeight="bold">
                    f<tspan fontSize="8" baselineShift="sub">X鈧?X鈧倈Y</tspan>(x鈧?x鈧倈C<tspan fontSize="8" baselineShift="sub">{selectedClass}</tspan>)
                  </text>
                </svg>
              </div>
            )}
            
            {/* Joint */}
            {showJoint && (
              <div>
                <h5 className="text-center text-sm font-bold mb-2" style={{ color: classColor }}>
                  鑱斿悎姒傜巼 (Volume = 1/3)
                </h5>
                <svg width="100%" height="400" viewBox="0 0 350 400" preserveAspectRatio="xMidYMid meet">
                  <rect width="350" height="400" fill="#fafafa" />
                  
                  {Array.from({ length: gridSize - 1 }).map((_, i) => 
                    Array.from({ length: gridSize - 1 }).map((_, j) => {
                      const idx1 = i * gridSize + j;
                      const idx2 = i * gridSize + j + 1;
                      const idx3 = (i + 1) * gridSize + j + 1;
                      const idx4 = (i + 1) * gridSize + j;
                      
                      const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].joint, maxJoint);
                      const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].joint, maxJoint);
                      const p3 = project3D(surfaceData[idx3].x1, surfaceData[idx3].x2, surfaceData[idx3].joint, maxJoint);
                      const p4 = project3D(surfaceData[idx4].x1, surfaceData[idx4].x2, surfaceData[idx4].joint, maxJoint);
                      
                      const scale = 0.5;
                      const offsetX = 175;
                      const offsetY = 200;
                      
                      const sp1 = { x: (p1.x - 350) * scale + offsetX, y: (p1.y - 300) * scale + offsetY };
                      const sp2 = { x: (p2.x - 350) * scale + offsetX, y: (p2.y - 300) * scale + offsetY };
                      const sp3 = { x: (p3.x - 350) * scale + offsetX, y: (p3.y - 300) * scale + offsetY };
                      const sp4 = { x: (p4.x - 350) * scale + offsetX, y: (p4.y - 300) * scale + offsetY };
                      
                      return (
                        <path
                          key={`${i}-${j}`}
                          d={`M ${sp1.x} ${sp1.y} L ${sp2.x} ${sp2.y} L ${sp3.x} ${sp3.y} L ${sp4.x} ${sp4.y} Z`}
                          fill={classColor}
                          opacity="0.5"
                          stroke={classColor}
                          strokeWidth="0.3"
                        />
                      );
                    })
                  )}
                  
                  <text x="175" y="380" fontSize="11" fill={classColor} textAnchor="middle" fontWeight="bold">
                    f<tspan fontSize="8" baselineShift="sub">X鈧?X鈧?Y</tspan>(x鈧?x鈧?C<tspan fontSize="8" baselineShift="sub">{selectedClass}</tspan>)
                  </text>
                </svg>
              </div>
            )}
          </div>
          
          <div className="text-center mt-4">
            <div className="inline-block bg-purple-50 rounded-lg p-3 text-sm">
              <strong className="text-purple-800">缂╂斁鍏紡锛?/strong>
              <span className="ml-2">Joint = Likelihood 脳 Prior = Likelihood 脳 (1/3)</span>
            </div>
          </div>
        </div>
      )}

      {/* Toggle controls for scaling view */}
      {viewMode === 'scaling' && (
        <div className="flex justify-center gap-4 mb-6">
          <label className="flex items-center gap-2 cursor-pointer bg-white rounded-lg px-4 py-2 shadow-sm">
            <input
              type="checkbox"
              checked={showLikelihood}
              onChange={(e) => setShowLikelihood(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm">鏄剧ず浼肩劧姒傜巼</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer bg-white rounded-lg px-4 py-2 shadow-sm">
            <input
              type="checkbox"
              checked={showJoint}
              onChange={(e) => setShowJoint(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm">鏄剧ず鑱斿悎姒傜巼</span>
          </label>
        </div>
      )}

      {/* Key Insights */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
          <div className="font-bold text-purple-800 mb-2 text-sm">馃幆 鑱斿悎姒傜巼鐗规€?/div>
          <div className="text-xs text-purple-700">
            鈥?涓変釜浜嬩欢鍚屾椂鍙戠敓鐨勫彲鑳芥€?br/>
            鈥?Joint = Likelihood 脳 Prior<br/>
            鈥?浣撶Н = p<sub>Y</sub>(C<sub>k</sub>) = 1/3<br/>
            鈥?鍏堥獙浠呰捣缂╂斁浣滅敤<br/>
            鈥?鍙綔涓哄垎绫绘爣鍑?
          </div>
        </div>

        <div className="bg-pink-50 rounded-lg p-4 border-2 border-pink-200">
          <div className="font-bold text-pink-800 mb-2 text-sm">馃搳 鍒嗙被渚濇嵁</div>
          <div className="text-xs text-pink-700">
            鈥?姣旇緝涓変釜鑱斿悎姒傜巼鏇查潰楂樺害<br/>
            鈥?楂樺害鏈€澶х殑绫诲埆涓洪娴嬬粨鏋?br/>
            鈥?绛変环浜庢瘮杈冨悗楠屾鐜?br/>
            鈥?鏃犻渶璁＄畻璇佹嵁鍥犲瓙<br/>
            鈥?绠€鍖栧垎绫昏繃绋?
          </div>
        </div>
      </div>
    </div>
  );
}
