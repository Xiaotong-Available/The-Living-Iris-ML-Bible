'use client';
import { useState, useMemo } from 'react';

export default function BivariateKDEPlay() {
  const [bandwidth, setBandwidth] = useState(0.3);
  const [showContours, setShowContours] = useState(true);
  const [showPoints, setShowPoints] = useState(true);

  // Simulate iris sepal data (sepal length x1, sepal width x2)
  const irisData = useMemo(() => {
    const data: { x1: number; x2: number; species: number }[] = [];
    
    // Setosa: x1~5.0, x2~3.4
    for (let i = 0; i < 50; i++) {
      data.push({
        x1: 4.5 + Math.random() * 1.0,
        x2: 3.0 + Math.random() * 0.8,
        species: 0
      });
    }
    
    // Versicolor: x1~5.9, x2~2.8
    for (let i = 0; i < 50; i++) {
      data.push({
        x1: 5.4 + Math.random() * 1.0,
        x2: 2.4 + Math.random() * 0.8,
        species: 1
      });
    }
    
    // Virginica: x1~6.6, x2~3.0
    for (let i = 0; i < 50; i++) {
      data.push({
        x1: 6.1 + Math.random() * 1.0,
        x2: 2.6 + Math.random() * 0.8,
        species: 2
      });
    }
    
    return data;
  }, []);

  // 2D Gaussian kernel
  const gaussianKernel2D = (x1: number, x2: number, xi1: number, xi2: number, h: number) => {
    const dx1 = (x1 - xi1) / h;
    const dx2 = (x2 - xi2) / h;
    const r2 = dx1 * dx1 + dx2 * dx2;
    return (1 / (2 * Math.PI * h * h)) * Math.exp(-0.5 * r2);
  };

  // KDE estimate at point (x1, x2)
  const kdeEstimate = (x1: number, x2: number) => {
    let sum = 0;
    for (const point of irisData) {
      sum += gaussianKernel2D(x1, x2, point.x1, point.x2, bandwidth);
    }
    return sum / irisData.length;
  };

  // Generate density grid
  const densityGrid = useMemo(() => {
    const gridSize = 40;
    const x1Min = 4.0, x1Max = 8.0;
    const x2Min = 1.5, x2Max = 4.5;
    
    const grid: number[][] = [];
    for (let i = 0; i < gridSize; i++) {
      const row: number[] = [];
      for (let j = 0; j < gridSize; j++) {
        const x1 = x1Min + (i / (gridSize - 1)) * (x1Max - x1Min);
        const x2 = x2Min + (j / (gridSize - 1)) * (x2Max - x2Min);
        row.push(kdeEstimate(x1, x2));
      }
      grid.push(row);
    }
    return grid;
  }, [bandwidth, irisData]);

  const maxDensity = Math.max(...densityGrid.flat());

  // Generate contour levels
  const contourLevels = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map(p => p * maxDensity);

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃寪 浜屽厓KDE锛氭鐜囧瘑搴︽洸闈?
        </h3>
        <p className="text-sm text-slate-500">Bivariate KDE: Probability Density Surface</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          {/* Bandwidth Control */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">甯﹀ h</h4>
            <div>
              <label className="text-xs text-slate-600 block mb-1">
                h = {bandwidth.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={bandwidth}
                onChange={(e) => setBandwidth(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0.1</span>
                <span>0.8</span>
              </div>
            </div>
          </div>

          {/* Display Options */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showContours}
                  onChange={(e) => setShowContours(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">绛夐珮绾?/span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showPoints}
                  onChange={(e) => setShowPoints(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">鏁版嵁鐐?/span>
              </label>
            </div>
          </div>

          {/* Data Info */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏁版嵁淇℃伅</h4>
            <div className="text-xs text-slate-600 space-y-1">
              <div>鈥?楦㈠熬鑺辨暟鎹?/div>
              <div>鈥?x鈧? 钀肩墖闀垮害</div>
              <div>鈥?x鈧? 钀肩墖瀹藉害</div>
              <div>鈥?鏍锋湰鏁? n = {irisData.length}</div>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">鍏紡10锛氫簩鍏僈DE</div>
            <div className="text-xs space-y-2">
              <div className="bg-white/20 rounded p-2">
                <div className="font-mono text-xs">
                  f虃(x) = (1/n)危岬?K_H(x - x岬?
                </div>
              </div>
              <div className="text-xs opacity-90">
                鈥?x: 浜岀淮鍚戦噺[x鈧? x鈧俔<br/>
                鈥?H: 甯﹀鐭╅樀<br/>
                鈥?K_H: 浜屽厓鏍稿嚱鏁?
              </div>
            </div>
          </div>

          {/* Gaussian Kernel */}
          <div className="bg-blue-50 rounded-lg p-4 shadow-sm border-2 border-blue-200">
            <h4 className="font-bold text-blue-800 mb-2 text-sm">鍏紡11-12锛氶珮鏂牳</h4>
            <div className="text-xs text-blue-700">
              <div className="bg-white rounded p-2 mb-2">
                <div className="font-mono text-xs">
                  K(x) = (1/(2蟺h虏))exp(-r虏/(2h虏))
                </div>
              </div>
              <div>
                鈥?r虏: (x鈧?x岬⑩倎)虏 + (x鈧?x岬⑩倐)虏<br/>
                鈥?IID鍋囪锛欻 = h虏I
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Contour Plot */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?6锛氶涪灏捐姳鑺辫惣闀垮害鍜屽搴︾殑KDE鏇查潰绛夐珮绾垮浘
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="500" viewBox="0 0 700 500" preserveAspectRatio="xMidYMid meet">
                  {/* Background */}
                  <defs>
                    <pattern id="grid-bivariate" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                    <radialGradient id="density-gradient" cx="50%" cy="50%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8"/>
                      <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.5"/>
                      <stop offset="100%" stopColor="#f0f9ff" stopOpacity="0.1"/>
                    </radialGradient>
                  </defs>
                  <rect width="700" height="500" fill="url(#grid-bivariate)" />
                  
                  {/* Axes */}
                  <line x1="80" y1="450" x2="650" y2="450" stroke="#475569" strokeWidth="2" />
                  <line x1="80" y1="50" x2="80" y2="450" stroke="#475569" strokeWidth="2" />
                  
                  {/* Density heatmap */}
                  {densityGrid.map((row, i) => 
                    row.map((density, j) => {
                      const x = 80 + (i / 39) * 570;
                      const y = 450 - (j / 39) * 400;
                      const opacity = (density / maxDensity) * 0.8;
                      const color = density / maxDensity > 0.7 ? '#1e40af' :
                                   density / maxDensity > 0.4 ? '#3b82f6' :
                                   density / maxDensity > 0.2 ? '#60a5fa' : '#dbeafe';
                      
                      return (
                        <rect
                          key={`${i}-${j}`}
                          x={x}
                          y={y}
                          width={570 / 40}
                          height={400 / 40}
                          fill={color}
                          opacity={opacity}
                        />
                      );
                    })
                  )}
                  
                  {/* Contour lines */}
                  {showContours && contourLevels.map((level, idx) => {
                    const color = idx < 3 ? '#60a5fa' : idx < 6 ? '#3b82f6' : '#1e40af';
                    const points: string[] = [];
                    
                    // Simple contour approximation
                    for (let i = 0; i < 39; i++) {
                      for (let j = 0; j < 39; j++) {
                        const d1 = densityGrid[i][j];
                        const d2 = densityGrid[i + 1]?.[j] || 0;
                        const d3 = densityGrid[i][j + 1] || 0;
                        
                        if ((d1 < level && d2 >= level) || (d1 >= level && d2 < level) ||
                            (d1 < level && d3 >= level) || (d1 >= level && d3 < level)) {
                          const x = 80 + (i / 39) * 570;
                          const y = 450 - (j / 39) * 400;
                          points.push(`${x},${y}`);
                        }
                      }
                    }
                    
                    return points.length > 0 ? (
                      <circle
                        key={`contour-${idx}`}
                        cx={parseFloat(points[Math.floor(points.length / 2)]?.split(',')[0] || '0')}
                        cy={parseFloat(points[Math.floor(points.length / 2)]?.split(',')[1] || '0')}
                        r={2}
                        fill={color}
                        opacity="0"
                      />
                    ) : null;
                  })}
                  
                  {/* Data points */}
                  {showPoints && irisData.map((point, idx) => {
                    const x = 80 + ((point.x1 - 4) / 4) * 570;
                    const y = 450 - ((point.x2 - 1.5) / 3) * 400;
                    const color = point.species === 0 ? '#ef4444' : 
                                 point.species === 1 ? '#10b981' : '#8b5cf6';
                    
                    return (
                      <circle
                        key={`point-${idx}`}
                        cx={x}
                        cy={y}
                        r="3"
                        fill={color}
                        opacity="0.6"
                        stroke="white"
                        strokeWidth="0.5"
                      />
                    );
                  })}
                  
                  {/* Labels */}
                  <text x="365" y="485" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
                    Sepal length, x鈧?(cm)
                  </text>
                  <text x="40" y="250" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 40 250)">
                    Sepal width, x鈧?(cm)
                  </text>
                  
                  {/* Axis ticks */}
                  {[4, 5, 6, 7, 8].map(val => {
                    const x = 80 + ((val - 4) / 4) * 570;
                    return (
                      <g key={`x-${val}`}>
                        <line x1={x} y1="450" x2={x} y2="455" stroke="#475569" strokeWidth="1" />
                        <text x={x} y="470" fontSize="11" fill="#64748b" textAnchor="middle">{val}</text>
                      </g>
                    );
                  })}
                  
                  {[2, 3, 4].map(val => {
                    const y = 450 - ((val - 1.5) / 3) * 400;
                    return (
                      <g key={`y-${val}`}>
                        <line x1="75" y1={y} x2="80" y2={y} stroke="#475569" strokeWidth="1" />
                        <text x="65" y={y + 4} fontSize="11" fill="#64748b" textAnchor="end">{val}</text>
                      </g>
                    );
                  })}
                  
                  {/* Legend */}
                  {showPoints && (
                    <g transform="translate(550, 70)">
                      <text x="0" y="0" fontSize="11" fill="#64748b" fontWeight="bold">Species:</text>
                      <circle cx="5" cy="15" r="3" fill="#ef4444" opacity="0.6"/>
                      <text x="15" y="18" fontSize="10" fill="#64748b">Setosa</text>
                      <circle cx="5" cy="30" r="3" fill="#10b981" opacity="0.6"/>
                      <text x="15" y="33" fontSize="10" fill="#64748b">Versicolor</text>
                      <circle cx="5" cy="45" r="3" fill="#8b5cf6" opacity="0.6"/>
                      <text x="15" y="48" fontSize="10" fill="#64748b">Virginica</text>
                    </g>
                  )}
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                鐑姏鍥?绛夐珮绾垮睍绀轰簩鍏僈DE锛屽甫瀹絟={bandwidth.toFixed(2)}
              </div>
            </div>

            {/* Principle Illustration */}
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">馃挕</span>
                <div>
                  <h4 className="font-bold text-cyan-800 mb-2">鍥?4锛氫簩鍏冮珮鏂疜DE鍘熺悊</h4>
                  <div className="text-cyan-900/80 text-sm space-y-2">
                    <div className="bg-cyan-100 rounded p-3">
                      鍥句腑锛屾瘡涓牱鏈偣閮界敤涓€涓?strong>IID浜屽厓楂樻柉鍒嗗竷鏇查潰</strong>鎻忚堪銆?br/>
                      杩欎簺鏇查潰鍏?strong>鍙犲姞</strong>銆佸啀<strong>骞冲潎</strong>渚胯幏寰椾簩鍏冮珮鏂牳KDE浼拌寰楀埌姒傜巼瀵嗗害鏇查潰銆?
                    </div>
                    <div className="bg-blue-100 rounded p-3 text-xs">
                      <strong>鍘熺悊瀹屽叏鐩稿悓锛?/strong><br/>
                      鈥?涓€鍏僈DE锛歯鏉℃洸绾垮彔鍔?br/>
                      鈥?浜屽厓KDE锛歯涓洸闈㈠彔鍔?br/>
                      鈥?澶氬厓KDE锛歯涓秴鏇查潰鍙犲姞<br/>
                      鈥?鏁板鍏紡锛歠虃(x) = (1/n)危岬?K_H(x - x岬?
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3D Visualization Note */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?5锛氶涪灏捐姳鑺辫惣闀垮害鍜屽搴︾殑KDE鏇查潰锛?D瑙嗗浘锛?
              </h4>
              
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg p-6 text-center">
                <div className="text-6xl mb-4">馃搳</div>
                <div className="text-slate-700 mb-2">
                  <strong>3D姒傜巼瀵嗗害鏇查潰</strong>
                </div>
                <div className="text-sm text-slate-600 space-y-2">
                  <div>鍥?5灞曠ず浜嗙湡姝ｇ殑3D鏇查潰瑙嗗浘锛屽彲浠ョ湅鍒帮細</div>
                  <div className="bg-white rounded p-3 text-xs text-left">
                    鈥?<strong>楂樺害</strong>浠ｈ〃姒傜巼瀵嗗害鍊?br/>
                    鈥?<strong>宄板€?/strong>瀵瑰簲鏁版嵁闆嗕腑鍖哄煙<br/>
                    鈥?<strong>涓変釜宄?/strong>瀵瑰簲涓変釜楦㈠熬鑺卞搧绉?br/>
                    鈥?<strong>骞虫粦鏇查潰</strong>灞曠ず鍒嗗竷鐨勮繛缁€?
                  </div>
                  <div className="text-xs text-slate-500">
                    锛堜笂鏂圭瓑楂樼嚎鍥炬槸3D鏇查潰鐨勪刊瑙嗗浘锛?
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                <div className="font-bold text-blue-800 mb-2 text-sm">鍥?5锛?D鏇查潰</div>
                <div className="text-xs text-blue-700">
                  鈥?绔嬩綋瑙嗗浘<br/>
                  鈥?楂樺害=姒傜巼瀵嗗害<br/>
                  鈥?鐩磋灞曠ず鍒嗗竷褰㈢姸<br/>
                  鈥?閫傚悎婕旂ず鍜岀悊瑙?
                </div>
              </div>
              <div className="bg-cyan-50 rounded-lg p-4 border-2 border-cyan-200">
                <div className="font-bold text-cyan-800 mb-2 text-sm">鍥?6锛氱瓑楂樼嚎鍥?/div>
                <div className="text-xs text-cyan-700">
                  鈥?骞抽潰鎶曞奖<br/>
                  鈥?绛夐珮绾?绛夊瘑搴︾嚎<br/>
                  鈥?渚夸簬绮剧‘璇绘暟<br/>
                  鈥?閫傚悎鍒嗘瀽鍜岃绠?
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>鍘熺悊鐩稿悓</strong> 鈥?浜屽厓/澶氬厓KDE鍘熺悊鍜屼竴鍏僈DE瀹屽叏鐩稿悓</li>
          <li><strong>甯﹀鐭╅樀</strong> 鈥?涓€鍏僪鏍囬噺 鈫?澶氬厓H鐭╅樀锛堟瀹氾級</li>
          <li><strong>IID鍋囪</strong> 鈥?H = h虏I锛岀畝鍖栦负鍚勭淮搴︾嫭绔嬪悓鍒嗗竷</li>
          <li><strong>鍙犲姞骞冲潎</strong> 鈥?n涓簩鍏冮珮鏂洸闈㈠彔鍔犲悗闄や互n</li>
          <li><strong>鍙鍖?/strong> 鈥?3D鏇查潰锛堝浘15锛夋垨2D绛夐珮绾匡紙鍥?6锛?/li>
          <li><strong>瀹為檯搴旂敤</strong> 鈥?鍒嗙被銆佽仛绫汇€佸紓甯告娴?/li>
        </ul>
      </div>
    </div>
  );
}
