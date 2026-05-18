'use client';
import { useState, useMemo } from 'react';

export default function BivariateEvidence3DPlay() {
  const [viewMode, setViewMode] = useState<'stacking' | '3d' | 'contour'>('stacking');
  const [rotationX, setRotationX] = useState(30);
  const [rotationZ, setRotationZ] = useState(45);
  const [bandwidth, setBandwidth] = useState(0.3);
  const [showJoint1, setShowJoint1] = useState(true);
  const [showJoint2, setShowJoint2] = useState(true);
  const [showJoint3, setShowJoint3] = useState(true);
  const [showEvidence, setShowEvidence] = useState(true);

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

  // Calculate joint and evidence
  const surfaceData = useMemo(() => {
    const data: { x1: number; x2: number; j1: number; j2: number; j3: number; evidence: number }[] = [];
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
        data.push({ x1, x2, j1, j2, j3, evidence });
      }
    }
    return data;
  }, [bandwidth, gridSize]);

  const maxJoint = Math.max(...surfaceData.flatMap(d => [d.j1, d.j2, d.j3]));
  const maxEvidence = Math.max(...surfaceData.map(d => d.evidence));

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

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃攳 璇佹嵁鍥犲瓙锛氬拰鍒嗙被鏃犲叧
        </h3>
        <p className="text-sm text-slate-500">Evidence Factor: Independent of Classification</p>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">瑙嗗浘妯″紡</h4>
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as any)}
            className="w-full px-2 py-1 border rounded text-xs"
          >
            <option value="stacking">鍙犲姞杩囩▼锛堝浘8锛?/option>
            <option value="3d">璇佹嵁鍥犲瓙3D锛堝浘9锛?/option>
            <option value="contour">绛夐珮绾?/option>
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

        {(viewMode === 'stacking' || viewMode === '3d') && (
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

        {viewMode === 'stacking' && (
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3 text-sm">鏄剧ず鎺у埗</h4>
            <div className="space-y-1 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showJoint1} onChange={(e) => setShowJoint1(e.target.checked)} className="w-3 h-3" />
                <span>Joint C鈧?/span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showJoint2} onChange={(e) => setShowJoint2(e.target.checked)} className="w-3 h-3" />
                <span>Joint C鈧?/span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showJoint3} onChange={(e) => setShowJoint3(e.target.checked)} className="w-3 h-3" />
                <span>Joint C鈧?/span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showEvidence} onChange={(e) => setShowEvidence(e.target.checked)} className="w-3 h-3" />
                <span>Evidence</span>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Formula */}
      <div className="mb-6 bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg p-4 border-2 border-orange-300">
        <h4 className="font-bold text-orange-800 mb-3 text-sm">馃搻 鍏紡2-3锛氳瘉鎹洜瀛愯绠楋紙鍏ㄦ鐜囧畾鐞嗭級</h4>
        <div className="bg-white rounded-lg p-4 space-y-3">
          <div className="font-mono text-center text-sm">
            f<sub>X鈧?X鈧?/sub>(x鈧?x鈧? = 危<sub>k=1</sub><sup>3</sup> f<sub>X鈧?X鈧?Y</sub>(x鈧?x鈧?C<sub>k</sub>)
          </div>
          <div className="font-mono text-center text-xs">
            = f<sub>X鈧?X鈧?Y</sub>(x鈧?x鈧?C鈧? + f<sub>X鈧?X鈧?Y</sub>(x鈧?x鈧?C鈧? + f<sub>X鈧?X鈧?Y</sub>(x鈧?x鈧?C鈧?
          </div>
          <div className="text-xs text-center text-orange-700 mt-2">
            璇佹嵁鍥犲瓙 = 涓変釜鑱斿悎姒傜巼涔嬪拰
          </div>
          <div className="bg-orange-50 rounded p-3 text-xs text-orange-700">
            鈥?C鈧併€丆鈧傘€丆鈧冧负涓嶇浉瀹瑰垎绫伙紝瀵规牱鏈┖闂次╁舰鎴愬垎鍓?br/>
            鈥?鏍规嵁鍏ㄦ鐜囧畾鐞嗭紝璇佹嵁鍥犲瓙绛変簬鎵€鏈夎仈鍚堟鐜囦箣鍜?br/>
            鈥?浣撶Н楠岃瘉锛?/3 + 1/3 + 1/3 = 1<br/>
            鈥?璇佹嵁鍥犲瓙涓庡垎绫绘棤鍏筹紝鎻忚堪鏍锋湰鏁版嵁鐨勬暣浣撳垎甯?
          </div>
        </div>
      </div>

      {/* Main Visualization */}
      {viewMode === 'stacking' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥?锛氬彔鍔犺仈鍚堟鐜囨洸闈紝浼扮畻璇佹嵁鍥犲瓙
          </h4>
          
          <div className="grid grid-cols-2 gap-6">
            {/* Left: Three joint surfaces */}
            <div>
              <h5 className="text-center text-sm font-bold mb-2 text-slate-600">
                涓変釜鑱斿悎姒傜巼鏇查潰
              </h5>
              <svg width="100%" height="500" viewBox="0 0 350 500" preserveAspectRatio="xMidYMid meet">
                <rect width="350" height="500" fill="#fafafa" />
                
                {/* Joint 1 */}
                {showJoint1 && (
                  <g>
                    {Array.from({ length: gridSize - 1 }).map((_, i) => 
                      Array.from({ length: gridSize - 1 }).map((_, j) => {
                        const idx1 = i * gridSize + j;
                        const idx2 = i * gridSize + j + 1;
                        const idx3 = (i + 1) * gridSize + j + 1;
                        const idx4 = (i + 1) * gridSize + j;
                        
                        const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].j1, maxJoint);
                        const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].j1, maxJoint);
                        const p3 = project3D(surfaceData[idx3].x1, surfaceData[idx3].x2, surfaceData[idx3].j1, maxJoint);
                        const p4 = project3D(surfaceData[idx4].x1, surfaceData[idx4].x2, surfaceData[idx4].j1, maxJoint);
                        
                        const scale = 0.3;
                        const offsetY = 80;
                        
                        const sp1 = { x: (p1.x - 350) * scale + 175, y: (p1.y - 300) * scale + offsetY };
                        const sp2 = { x: (p2.x - 350) * scale + 175, y: (p2.y - 300) * scale + offsetY };
                        const sp3 = { x: (p3.x - 350) * scale + 175, y: (p3.y - 300) * scale + offsetY };
                        const sp4 = { x: (p4.x - 350) * scale + 175, y: (p4.y - 300) * scale + offsetY };
                        
                        return (
                          <path
                            key={`j1-${i}-${j}`}
                            d={`M ${sp1.x} ${sp1.y} L ${sp2.x} ${sp2.y} L ${sp3.x} ${sp3.y} L ${sp4.x} ${sp4.y} Z`}
                            fill="#ef4444"
                            opacity="0.4"
                            stroke="#ef4444"
                            strokeWidth="0.3"
                          />
                        );
                      })
                    )}
                    <text x="175" y="65" fontSize="10" fill="#ef4444" textAnchor="middle" fontWeight="bold">
                      C鈧? Volume = 1/3
                    </text>
                  </g>
                )}
                
                {/* Joint 2 */}
                {showJoint2 && (
                  <g>
                    {Array.from({ length: gridSize - 1 }).map((_, i) => 
                      Array.from({ length: gridSize - 1 }).map((_, j) => {
                        const idx1 = i * gridSize + j;
                        const idx2 = i * gridSize + j + 1;
                        const idx3 = (i + 1) * gridSize + j + 1;
                        const idx4 = (i + 1) * gridSize + j;
                        
                        const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].j2, maxJoint);
                        const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].j2, maxJoint);
                        const p3 = project3D(surfaceData[idx3].x1, surfaceData[idx3].x2, surfaceData[idx3].j2, maxJoint);
                        const p4 = project3D(surfaceData[idx4].x1, surfaceData[idx4].x2, surfaceData[idx4].j2, maxJoint);
                        
                        const scale = 0.3;
                        const offsetY = 230;
                        
                        const sp1 = { x: (p1.x - 350) * scale + 175, y: (p1.y - 300) * scale + offsetY };
                        const sp2 = { x: (p2.x - 350) * scale + 175, y: (p2.y - 300) * scale + offsetY };
                        const sp3 = { x: (p3.x - 350) * scale + 175, y: (p3.y - 300) * scale + offsetY };
                        const sp4 = { x: (p4.x - 350) * scale + 175, y: (p4.y - 300) * scale + offsetY };
                        
                        return (
                          <path
                            key={`j2-${i}-${j}`}
                            d={`M ${sp1.x} ${sp1.y} L ${sp2.x} ${sp2.y} L ${sp3.x} ${sp3.y} L ${sp4.x} ${sp4.y} Z`}
                            fill="#10b981"
                            opacity="0.4"
                            stroke="#10b981"
                            strokeWidth="0.3"
                          />
                        );
                      })
                    )}
                    <text x="175" y="215" fontSize="10" fill="#10b981" textAnchor="middle" fontWeight="bold">
                      C鈧? Volume = 1/3
                    </text>
                  </g>
                )}
                
                {/* Joint 3 */}
                {showJoint3 && (
                  <g>
                    {Array.from({ length: gridSize - 1 }).map((_, i) => 
                      Array.from({ length: gridSize - 1 }).map((_, j) => {
                        const idx1 = i * gridSize + j;
                        const idx2 = i * gridSize + j + 1;
                        const idx3 = (i + 1) * gridSize + j + 1;
                        const idx4 = (i + 1) * gridSize + j;
                        
                        const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].j3, maxJoint);
                        const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].j3, maxJoint);
                        const p3 = project3D(surfaceData[idx3].x1, surfaceData[idx3].x2, surfaceData[idx3].j3, maxJoint);
                        const p4 = project3D(surfaceData[idx4].x1, surfaceData[idx4].x2, surfaceData[idx4].j3, maxJoint);
                        
                        const scale = 0.3;
                        const offsetY = 380;
                        
                        const sp1 = { x: (p1.x - 350) * scale + 175, y: (p1.y - 300) * scale + offsetY };
                        const sp2 = { x: (p2.x - 350) * scale + 175, y: (p2.y - 300) * scale + offsetY };
                        const sp3 = { x: (p3.x - 350) * scale + 175, y: (p3.y - 300) * scale + offsetY };
                        const sp4 = { x: (p4.x - 350) * scale + 175, y: (p4.y - 300) * scale + offsetY };
                        
                        return (
                          <path
                            key={`j3-${i}-${j}`}
                            d={`M ${sp1.x} ${sp1.y} L ${sp2.x} ${sp2.y} L ${sp3.x} ${sp3.y} L ${sp4.x} ${sp4.y} Z`}
                            fill="#8b5cf6"
                            opacity="0.4"
                            stroke="#8b5cf6"
                            strokeWidth="0.3"
                          />
                        );
                      })
                    )}
                    <text x="175" y="365" fontSize="10" fill="#8b5cf6" textAnchor="middle" fontWeight="bold">
                      C鈧? Volume = 1/3
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Right: Evidence surface */}
            <div>
              <h5 className="text-center text-sm font-bold mb-2 text-slate-600">
                璇佹嵁鍥犲瓙锛堝彔鍔犵粨鏋滐級
              </h5>
              <svg width="100%" height="500" viewBox="0 0 350 500" preserveAspectRatio="xMidYMid meet">
                <rect width="350" height="500" fill="#fafafa" />
                
                {showEvidence && (
                  <g>
                    {Array.from({ length: gridSize - 1 }).map((_, i) => 
                      Array.from({ length: gridSize - 1 }).map((_, j) => {
                        const idx1 = i * gridSize + j;
                        const idx2 = i * gridSize + j + 1;
                        const idx3 = (i + 1) * gridSize + j + 1;
                        const idx4 = (i + 1) * gridSize + j;
                        
                        const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].evidence, maxEvidence);
                        const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].evidence, maxEvidence);
                        const p3 = project3D(surfaceData[idx3].x1, surfaceData[idx3].x2, surfaceData[idx3].evidence, maxEvidence);
                        const p4 = project3D(surfaceData[idx4].x1, surfaceData[idx4].x2, surfaceData[idx4].evidence, maxEvidence);
                        
                        const scale = 0.5;
                        const offsetY = 250;
                        
                        const sp1 = { x: (p1.x - 350) * scale + 175, y: (p1.y - 300) * scale + offsetY };
                        const sp2 = { x: (p2.x - 350) * scale + 175, y: (p2.y - 300) * scale + offsetY };
                        const sp3 = { x: (p3.x - 350) * scale + 175, y: (p3.y - 300) * scale + offsetY };
                        const sp4 = { x: (p4.x - 350) * scale + 175, y: (p4.y - 300) * scale + offsetY };
                        
                        const avgZ = surfaceData[idx1].evidence;
                        const opacity = 0.4 + (avgZ / maxEvidence) * 0.4;
                        
                        return (
                          <path
                            key={`e-${i}-${j}`}
                            d={`M ${sp1.x} ${sp1.y} L ${sp2.x} ${sp2.y} L ${sp3.x} ${sp3.y} L ${sp4.x} ${sp4.y} Z`}
                            fill="#f59e0b"
                            opacity={opacity}
                            stroke="#f59e0b"
                            strokeWidth="0.4"
                          />
                        );
                      })
                    )}
                    <text x="175" y="140" fontSize="11" fill="#f59e0b" textAnchor="middle" fontWeight="bold">
                      f<tspan fontSize="8" baselineShift="sub">X鈧?X鈧?/tspan>(x鈧?x鈧?
                    </text>
                    <text x="175" y="470" fontSize="10" fill="#f59e0b" textAnchor="middle" fontWeight="bold">
                      Volume = 1
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>
          
          <div className="text-center mt-4 text-xs text-slate-600">
            宸︿晶锛氫笁涓仈鍚堟鐜囨洸闈紙浣撶Н鍚勪负1/3锛夆啋 鍙充晶锛氳瘉鎹洜瀛愶紙浣撶Н涓?锛?
          </div>
        </div>
      )}

      {viewMode === '3d' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥?锛氳瘉鎹洜瀛?f<sub>X鈧?X鈧?/sub>(x鈧?x鈧? 3D鏇查潰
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
                const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].evidence, maxEvidence);
                const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].evidence, maxEvidence);
                
                pathH.push(`${j === 0 ? 'M' : 'L'} ${p1.x} ${p1.y}`);
                pathV.push(`${j === 0 ? 'M' : 'L'} ${p2.x} ${p2.y}`);
              }
              
              return (
                <g key={i}>
                  <path d={pathH.join(' ')} stroke="#f59e0b" strokeWidth="0.5" fill="none" opacity="0.4"/>
                  <path d={pathV.join(' ')} stroke="#f59e0b" strokeWidth="0.5" fill="none" opacity="0.4"/>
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
                
                const p1 = project3D(surfaceData[idx1].x1, surfaceData[idx1].x2, surfaceData[idx1].evidence, maxEvidence);
                const p2 = project3D(surfaceData[idx2].x1, surfaceData[idx2].x2, surfaceData[idx2].evidence, maxEvidence);
                const p3 = project3D(surfaceData[idx3].x1, surfaceData[idx3].x2, surfaceData[idx3].evidence, maxEvidence);
                const p4 = project3D(surfaceData[idx4].x1, surfaceData[idx4].x2, surfaceData[idx4].evidence, maxEvidence);
                
                const avgZ = surfaceData[idx1].evidence;
                const opacity = 0.3 + (avgZ / maxEvidence) * 0.5;
                
                return (
                  <path
                    key={`${i}-${j}`}
                    d={`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} L ${p4.x} ${p4.y} Z`}
                    fill="#f59e0b"
                    opacity={opacity}
                    stroke="#f59e0b"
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
            
            <text x="350" y="40" fontSize="14" fill="#f59e0b" textAnchor="middle" fontWeight="bold">
              Evidence - Volume = 1
            </text>
          </svg>
        </div>
      )}

      {viewMode === 'contour' && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥?锛氳瘉鎹洜瀛愬钩闈㈢瓑楂樼嚎
          </h4>
          
          <svg width="100%" height="500" viewBox="0 0 600 500" preserveAspectRatio="xMidYMid meet">
            <rect width="600" height="500" fill="#fafafa" />
            
            {/* Axes */}
            <line x1="80" y1="420" x2="560" y2="420" stroke="#475569" strokeWidth="2" />
            <line x1="80" y1="40" x2="80" y2="420" stroke="#475569" strokeWidth="2" />
            
            {/* Contour levels */}
            {[0.2, 0.4, 0.6, 0.8].map((level, idx) => {
              const threshold = maxEvidence * level;
              const contourPoints: { x: number; y: number }[] = [];
              
              for (let i = 0; i < gridSize - 1; i++) {
                for (let j = 0; j < gridSize - 1; j++) {
                  const idx1 = i * gridSize + j;
                  const z = surfaceData[idx1].evidence;
                  
                  if (Math.abs(z - threshold) < maxEvidence * 0.1) {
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
                  fill="#f59e0b"
                  opacity={0.7 - idx * 0.1}
                />
              ));
            })}
            
            {/* All data points */}
            {[...irisData.c1, ...irisData.c2, ...irisData.c3].map((point, i) => {
              const x = 80 + ((point[0] - x1Range.min) / (x1Range.max - x1Range.min)) * 480;
              const y = 420 - ((point[1] - x2Range.min) / (x2Range.max - x2Range.min)) * 380;
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="2"
                  fill="#64748b"
                  opacity="0.4"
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

      {/* Key Insights */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-orange-50 rounded-lg p-4 border-2 border-orange-200">
          <div className="font-bold text-orange-800 mb-2 text-sm">馃攳 璇佹嵁鍥犲瓙鐗规€?/div>
          <div className="text-xs text-orange-700">
            鈥?鎻忚堪鏍锋湰鏁版嵁鏁翠綋鍒嗗竷<br/>
            鈥?涓庡垎绫绘棤鍏筹紙鎵€鏈夌被鍒叡浜級<br/>
            鈥?鍏ㄦ鐜囧畾鐞嗭細危鑱斿悎姒傜巼<br/>
            鈥?浣撶Н = 1<br/>
            鈥?璧峰綊涓€鍖栦綔鐢?
          </div>
        </div>

        <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
          <div className="font-bold text-amber-800 mb-2 text-sm">馃搳 鍙犲姞杩囩▼</div>
          <div className="text-xs text-amber-700">
            鈥?涓変釜鑱斿悎姒傜巼鏇查潰<br/>
            鈥?鍨傜洿鍙犲姞姹傚拰<br/>
            鈥?1/3 + 1/3 + 1/3 = 1<br/>
            鈥?褰㈡垚璇佹嵁鍥犲瓙鏇查潰<br/>
            鈥?鑹ソ鎻忚堪鏁版嵁鍒嗗竷
          </div>
        </div>
      </div>
    </div>
  );
}
