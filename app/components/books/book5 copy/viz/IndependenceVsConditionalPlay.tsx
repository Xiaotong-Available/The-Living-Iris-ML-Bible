'use client';
import { useState, useMemo } from 'react';

export default function IndependenceVsConditionalPlay() {
  const [viewMode, setViewMode] = useState<'independence' | 'conditional'>('independence');
  const [selectedClass, setSelectedClass] = useState<1 | 2 | 3>(1);
  const [rotationX, setRotationX] = useState(30);
  const [rotationZ, setRotationZ] = useState(45);
  const [bandwidth, setBandwidth] = useState(0.3);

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

  // Univariate kernel
  const univariateKernel = (x: number, xi: number, h: number) => {
    const z = (x - xi) / h;
    return (1 / (Math.sqrt(2 * Math.PI) * h)) * Math.exp(-0.5 * z * z);
  };

  // 1D KDE
  const univariateKDE = (x: number, data: number[], h: number) => {
    let sum = 0;
    for (const xi of data) {
      sum += univariateKernel(x, xi, h);
    }
    return sum / data.length;
  };

  const gridSize = 20;
  const x1Range = { min: 4, max: 8 };
  const x2Range = { min: 1.5, max: 5 };

  const currentData = selectedClass === 1 ? irisData.c1 : selectedClass === 2 ? irisData.c2 : irisData.c3;

  // Calculate independence assumption
  const independenceSurface = useMemo(() => {
    const allData = [...irisData.c1, ...irisData.c2, ...irisData.c3];
    const x1Data = allData.map(p => p[0]);
    const x2Data = allData.map(p => p[1]);
    
    const data: { x1: number; x2: number; z: number }[] = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = x1Range.min + (i / (gridSize - 1)) * (x1Range.max - x1Range.min);
        const x2 = x2Range.min + (j / (gridSize - 1)) * (x2Range.max - x2Range.min);
        const pdf1 = univariateKDE(x1, x1Data, bandwidth);
        const pdf2 = univariateKDE(x2, x2Data, bandwidth);
        const z = pdf1 * pdf2;
        data.push({ x1, x2, z });
      }
    }
    return data;
  }, [bandwidth, gridSize]);

  // Calculate conditional independence assumption
  const conditionalSurface = useMemo(() => {
    const x1Data = currentData.map(p => p[0]);
    const x2Data = currentData.map(p => p[1]);
    
    const data: { x1: number; x2: number; z: number }[] = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = x1Range.min + (i / (gridSize - 1)) * (x1Range.max - x1Range.min);
        const x2 = x2Range.min + (j / (gridSize - 1)) * (x2Range.max - x2Range.min);
        const pdf1 = univariateKDE(x1, x1Data, bandwidth);
        const pdf2 = univariateKDE(x2, x2Data, bandwidth);
        const z = pdf1 * pdf2;
        data.push({ x1, x2, z });
      }
    }
    return data;
  }, [currentData, bandwidth, gridSize]);

  const currentSurface = viewMode === 'independence' ? independenceSurface : conditionalSurface;
  const maxZ = Math.max(...currentSurface.map(d => d.z));

  // Project 3D
  const project3D = (x: number, y: number, z: number) => {
    const radX = (rotationX * Math.PI) / 180;
    const radZ = (rotationZ * Math.PI) / 180;
    
    const cx = (x - 6) / 4 * 300;
    const cy = (y - 3.25) / 3.5 * 300;
    const cz = (z / maxZ) * 200;
    
    let y1 = cy * Math.cos(radX) - cz * Math.sin(radX);
    let z1 = cy * Math.sin(radX) + cz * Math.cos(radX);
    
    let x2 = cx * Math.cos(radZ) - y1 * Math.sin(radZ);
    let y2 = cx * Math.sin(radZ) + y1 * Math.cos(radZ);
    
    return { x: 350 + x2, y: 300 - y2 - z1 * 0.5 };
  };

  const classColor = selectedClass === 1 ? '#ef4444' : selectedClass === 2 ? '#10b981' : '#8b5cf6';

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃攧 鐙珛 vs 鏉′欢鐙珛
        </h3>
        <p className="text-sm text-slate-500">Independence vs Conditional Independence</p>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">鍋囪绫诲瀷</h4>
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as any)}
            className="w-full px-2 py-1 border rounded text-xs"
          >
            <option value="independence">鐙珛锛堝浘15锛?/option>
            <option value="conditional">鏉′欢鐙珛锛堝浘17-19锛?/option>
          </select>
        </div>

        {viewMode === 'conditional' && (
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3 text-sm">鏉′欢绫诲埆</h4>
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
        )}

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
      </div>

      {/* Formula */}
      {viewMode === 'independence' ? (
        <div className="mb-6 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg p-4 border-2 border-blue-300">
          <h4 className="font-bold text-blue-800 mb-3 text-sm">馃搻 鍏紡7锛氱嫭绔嬪亣璁?/h4>
          <div className="bg-white rounded-lg p-4">
            <div className="font-mono text-center text-sm mb-2">
              f<sub>X鈧?X鈧?/sub>(x鈧?x鈧? = f<sub>X鈧?/sub>(x鈧? 路 f<sub>X鈧?/sub>(x鈧?
            </div>
            <div className="text-xs text-center text-blue-700 mb-2">
              Joint = Marginal鈧?脳 Marginal鈧?
            </div>
            <div className="bg-blue-50 rounded p-3 text-xs text-blue-700">
              鍋囪 X鈧?鍜?X鈧?鐙珛锛岃仈鍚堟鐜囧彲鍒嗚В涓轰袱涓竟缂樻鐜囩殑涔樼Н
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4 border-2 border-purple-300">
          <h4 className="font-bold text-purple-800 mb-3 text-sm">馃搻 鍏紡8-11锛氭潯浠剁嫭绔嬪亣璁?/h4>
          <div className="bg-white rounded-lg p-4">
            <div className="font-mono text-center text-sm mb-2">
              f<sub>X鈧?X鈧倈Y</sub>(x鈧?x鈧倈C<sub>k</sub>) = f<sub>X鈧亅Y</sub>(x鈧亅C<sub>k</sub>) 路 f<sub>X鈧倈Y</sub>(x鈧倈C<sub>k</sub>)
            </div>
            <div className="text-xs text-center text-purple-700 mb-2">
              缁欏畾绫诲埆鏉′欢涓嬶紝X鈧?鍜?X鈧?鏉′欢鐙珛
            </div>
            <div className="bg-purple-50 rounded p-3 text-xs text-purple-700">
              鍦ㄧ被鍒?C<sub>{selectedClass}</sub> 鏉′欢涓嬶紝X鈧?鍜?X鈧?鐙珛銆?br/>
              浼肩劧姒傜巼鍙垎瑙ｄ负涓や釜鏉′欢杈圭紭姒傜巼鐨勪箻绉紙寮犻噺绉級銆?
            </div>
          </div>
        </div>
      )}

      {/* Main Visualization */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <h4 className="font-bold text-slate-700 mb-4 text-center">
          {viewMode === 'independence' 
            ? '鍥?5锛氱嫭绔嬪亣璁句笅鐨勮仈鍚堟鐜?f_{X鈧?X鈧倉(x鈧?x鈧?'
            : `鍥?{selectedClass + 16}锛氭潯浠剁嫭绔嬪亣璁句笅鐨勪技鐒舵鐜?f_{X鈧?X鈧倈Y}(x鈧?x鈧倈C${selectedClass})`
          }
        </h4>
        
        <svg width="100%" height="600" viewBox="0 0 700 600" preserveAspectRatio="xMidYMid meet">
          <rect width="700" height="600" fill="#fafafa" />
          
          {/* Surface patches */}
          {Array.from({ length: gridSize - 1 }).map((_, i) => 
            Array.from({ length: gridSize - 1 }).map((_, j) => {
              const idx1 = i * gridSize + j;
              const idx2 = i * gridSize + j + 1;
              const idx3 = (i + 1) * gridSize + j + 1;
              const idx4 = (i + 1) * gridSize + j;
              
              const p1 = project3D(currentSurface[idx1].x1, currentSurface[idx1].x2, currentSurface[idx1].z);
              const p2 = project3D(currentSurface[idx2].x1, currentSurface[idx2].x2, currentSurface[idx2].z);
              const p3 = project3D(currentSurface[idx3].x1, currentSurface[idx3].x2, currentSurface[idx3].z);
              const p4 = project3D(currentSurface[idx4].x1, currentSurface[idx4].x2, currentSurface[idx4].z);
              
              const avgZ = (currentSurface[idx1].z + currentSurface[idx2].z + currentSurface[idx3].z + currentSurface[idx4].z) / 4;
              const opacity = 0.3 + (avgZ / maxZ) * 0.5;
              const color = viewMode === 'independence' ? '#3b82f6' : classColor;
              
              return (
                <path
                  key={`${i}-${j}`}
                  d={`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} L ${p4.x} ${p4.y} Z`}
                  fill={color}
                  opacity={opacity}
                  stroke={color}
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
          
          <text x="350" y="40" fontSize="14" fill={viewMode === 'independence' ? '#3b82f6' : classColor} textAnchor="middle" fontWeight="bold">
            {viewMode === 'independence' ? '鐙珛鍋囪' : `鏉′欢鐙珛 (Y=C${selectedClass})`}
          </text>
        </svg>
      </div>

      {/* Key Insights */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
          <div className="font-bold text-blue-800 mb-2 text-sm">馃數 鐙珛鍋囪</div>
          <div className="text-xs text-blue-700">
            鈥?f(x鈧?x鈧? = f(x鈧? 脳 f(x鈧?<br/>
            鈥?杈圭紭姒傜巼鐨勪箻绉?br/>
            鈥?涓嶈€冭檻绫诲埆淇℃伅<br/>
            鈥?瀵归涪灏捐姳鏁版嵁璐村悎搴﹀樊<br/>
            鈥?鍥?5鍛堢幇瑙勫垯褰㈢姸
          </div>
        </div>

        <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
          <div className="font-bold text-purple-800 mb-2 text-sm">馃煟 鏉′欢鐙珛鍋囪</div>
          <div className="text-xs text-purple-700">
            鈥?f(x鈧?x鈧倈Ck) = f(x鈧亅Ck) 脳 f(x鈧倈Ck)<br/>
            鈥?鏉′欢杈圭紭姒傜巼鐨勪箻绉?br/>
            鈥?涓€涓被鍒竴涓被鍒垎鏋?br/>
            鈥?瀵规暟鎹创鍚堝害鏇村ソ<br/>
            鈥?鏈寸礌璐濆彾鏂殑鍩虹
          </div>
        </div>
      </div>
    </div>
  );
}
