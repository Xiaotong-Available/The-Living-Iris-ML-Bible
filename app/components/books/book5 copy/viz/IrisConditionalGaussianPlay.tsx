'use client';
import { useState, useMemo } from 'react';

// Iris dataset by species
const irisDataBySpecies = {
  setosa: [
    { x: 5.1, y: 3.5 }, { x: 4.9, y: 3.0 }, { x: 4.7, y: 3.2 }, { x: 4.6, y: 3.1 },
    { x: 5.0, y: 3.6 }, { x: 5.4, y: 3.9 }, { x: 4.6, y: 3.4 }, { x: 5.0, y: 3.4 },
    { x: 4.4, y: 2.9 }, { x: 4.9, y: 3.1 }, { x: 5.4, y: 3.7 }, { x: 4.8, y: 3.4 },
    { x: 4.8, y: 3.0 }, { x: 4.3, y: 3.0 }, { x: 5.8, y: 4.0 }, { x: 5.7, y: 4.4 },
    { x: 5.4, y: 3.9 }, { x: 5.1, y: 3.5 }, { x: 5.7, y: 3.8 }, { x: 5.1, y: 3.8 },
    { x: 5.4, y: 3.4 }, { x: 5.1, y: 3.7 }, { x: 4.6, y: 3.6 }, { x: 5.1, y: 3.3 },
    { x: 4.8, y: 3.4 }, { x: 5.0, y: 3.0 }, { x: 5.0, y: 3.4 }, { x: 5.2, y: 3.5 },
    { x: 5.2, y: 3.4 }, { x: 4.7, y: 3.2 }, { x: 4.8, y: 3.1 }, { x: 5.4, y: 3.4 },
    { x: 5.2, y: 4.1 }, { x: 5.5, y: 4.2 }, { x: 4.9, y: 3.1 }, { x: 5.0, y: 3.2 },
    { x: 5.5, y: 3.5 }, { x: 4.9, y: 3.6 }, { x: 4.4, y: 3.0 }, { x: 5.1, y: 3.4 },
    { x: 5.0, y: 3.5 }, { x: 4.5, y: 2.3 }, { x: 4.4, y: 3.2 }, { x: 5.0, y: 3.5 },
    { x: 5.1, y: 3.8 }, { x: 4.8, y: 3.0 }, { x: 5.1, y: 3.8 }, { x: 4.6, y: 3.2 },
    { x: 5.3, y: 3.7 }, { x: 5.0, y: 3.3 }
  ],
  versicolor: [
    { x: 7.0, y: 3.2 }, { x: 6.4, y: 3.2 }, { x: 6.9, y: 3.1 }, { x: 5.5, y: 2.3 },
    { x: 6.5, y: 2.8 }, { x: 5.7, y: 2.8 }, { x: 6.3, y: 3.3 }, { x: 4.9, y: 2.4 },
    { x: 6.6, y: 2.9 }, { x: 5.2, y: 2.7 }, { x: 5.0, y: 2.0 }, { x: 5.9, y: 3.0 },
    { x: 6.0, y: 2.2 }, { x: 6.1, y: 2.9 }, { x: 5.6, y: 2.9 }, { x: 6.7, y: 3.1 },
    { x: 5.6, y: 3.0 }, { x: 5.8, y: 2.7 }, { x: 6.2, y: 2.2 }, { x: 5.6, y: 2.5 },
    { x: 5.9, y: 3.2 }, { x: 6.1, y: 2.8 }, { x: 6.3, y: 2.5 }, { x: 6.1, y: 2.8 },
    { x: 6.4, y: 2.9 }, { x: 6.6, y: 3.0 }, { x: 6.8, y: 2.8 }, { x: 6.7, y: 3.0 },
    { x: 6.0, y: 2.9 }, { x: 5.7, y: 2.6 }, { x: 5.5, y: 2.4 }, { x: 5.5, y: 2.4 },
    { x: 5.8, y: 2.7 }, { x: 6.0, y: 2.7 }, { x: 5.4, y: 3.0 }, { x: 6.0, y: 3.4 },
    { x: 6.7, y: 3.1 }, { x: 6.3, y: 2.3 }, { x: 5.6, y: 3.0 }, { x: 5.5, y: 2.5 },
    { x: 5.5, y: 2.6 }, { x: 6.1, y: 3.0 }, { x: 5.8, y: 2.6 }, { x: 5.0, y: 2.3 },
    { x: 5.6, y: 2.7 }, { x: 5.7, y: 3.0 }, { x: 5.7, y: 2.9 }, { x: 6.2, y: 2.9 },
    { x: 5.1, y: 2.5 }, { x: 5.7, y: 2.8 }
  ],
  virginica: [
    { x: 6.3, y: 3.3 }, { x: 5.8, y: 2.7 }, { x: 7.1, y: 3.0 }, { x: 6.3, y: 2.9 },
    { x: 6.5, y: 3.0 }, { x: 7.6, y: 3.0 }, { x: 4.9, y: 2.5 }, { x: 7.3, y: 2.9 },
    { x: 6.7, y: 2.5 }, { x: 7.2, y: 3.6 }, { x: 6.5, y: 3.2 }, { x: 6.4, y: 2.7 },
    { x: 6.8, y: 3.0 }, { x: 5.7, y: 2.5 }, { x: 5.8, y: 2.8 }, { x: 6.4, y: 3.2 },
    { x: 6.5, y: 3.0 }, { x: 7.7, y: 3.8 }, { x: 7.7, y: 2.6 }, { x: 6.0, y: 2.2 },
    { x: 6.9, y: 3.2 }, { x: 5.6, y: 2.8 }, { x: 7.7, y: 2.8 }, { x: 6.3, y: 2.7 },
    { x: 6.7, y: 3.3 }, { x: 7.2, y: 3.2 }, { x: 6.2, y: 2.8 }, { x: 6.1, y: 3.0 },
    { x: 6.4, y: 2.8 }, { x: 7.2, y: 3.0 }, { x: 7.4, y: 2.8 }, { x: 7.9, y: 3.8 },
    { x: 6.4, y: 2.8 }, { x: 6.3, y: 2.8 }, { x: 6.1, y: 2.6 }, { x: 7.7, y: 3.0 },
    { x: 6.3, y: 3.4 }, { x: 6.4, y: 3.1 }, { x: 6.0, y: 3.0 }, { x: 6.9, y: 3.1 },
    { x: 6.7, y: 3.1 }, { x: 6.9, y: 3.1 }, { x: 5.8, y: 2.7 }, { x: 6.8, y: 3.2 },
    { x: 6.7, y: 3.3 }, { x: 6.7, y: 3.0 }, { x: 6.3, y: 2.5 }, { x: 6.5, y: 3.0 },
    { x: 6.2, y: 3.4 }, { x: 5.9, y: 3.0 }
  ]
};

type Species = 'setosa' | 'versicolor' | 'virginica';

export default function IrisConditionalGaussianPlay() {
  const [selectedSpecies, setSelectedSpecies] = useState<Species | 'all'>('setosa');
  const [showMarginals, setShowMarginals] = useState(true);
  const [showIndependent, setShowIndependent] = useState(false);

  const width = 500, height = 500;
  const margin = { top: 60, right: 80, bottom: 80, left: 80 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Calculate statistics for each species
  const speciesStats = useMemo(() => {
    const stats: Record<Species, any> = {} as any;
    
    (['setosa', 'versicolor', 'virginica'] as Species[]).forEach(species => {
      const data = irisDataBySpecies[species];
      const n = data.length;
      const meanX = data.reduce((sum, d) => sum + d.x, 0) / n;
      const meanY = data.reduce((sum, d) => sum + d.y, 0) / n;
      
      let varX = 0, varY = 0, covXY = 0;
      data.forEach(d => {
        const dx = d.x - meanX;
        const dy = d.y - meanY;
        varX += dx * dx;
        varY += dy * dy;
        covXY += dx * dy;
      });
      varX /= (n - 1);
      varY /= (n - 1);
      covXY /= (n - 1);
      
      const sigmaX = Math.sqrt(varX);
      const sigmaY = Math.sqrt(varY);
      const rho = covXY / (sigmaX * sigmaY);
      
      stats[species] = { meanX, meanY, sigmaX, sigmaY, rho, varX, varY, covXY };
    });
    
    return stats;
  }, []);

  const xMin = 4, xMax = 8;
  const yMin = 1.5, yMax = 4.5;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // Generate ellipses for a species
  const generateEllipse = (species: Species, level: number = 2) => {
    const stats = speciesStats[species];
    const points = [];
    const numPoints = 100;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      
      const det = 1 - stats.rho * stats.rho;
      const a = level * stats.sigmaX / Math.sqrt(det);
      const b = level * stats.sigmaY / Math.sqrt(det);
      
      const rotAngle = Math.atan2(2 * stats.rho * stats.sigmaX * stats.sigmaY, 
                                    stats.varX - stats.varY) / 2;
      
      const xLocal = a * Math.cos(angle);
      const yLocal = b * Math.sin(angle);
      
      const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
      const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
      
      points.push({ 
        x: stats.meanX + xRot, 
        y: stats.meanY + yRot 
      });
    }
    
    return points;
  };

  // Generate independent ellipse (蟻=0)
  const generateIndependentEllipse = (species: Species, level: number = 2) => {
    const stats = speciesStats[species];
    const points = [];
    const numPoints = 100;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      const x = stats.meanX + level * stats.sigmaX * Math.cos(angle);
      const y = stats.meanY + level * stats.sigmaY * Math.sin(angle);
      points.push({ x, y });
    }
    
    return points;
  };

  const speciesColors = {
    setosa: '#ef4444',
    versicolor: '#10b981',
    virginica: '#3b82f6'
  };

  const speciesNames = {
    setosa: 'Setosa (C鈧?',
    versicolor: 'Versicolor (C鈧?',
    virginica: 'Virginica (C鈧?'
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃尭 鏉′欢姒傜巼瀵嗗害鍑芥暟锛氳€冭檻鍒嗙被鏍囩
        </h3>
        <p className="text-sm text-slate-500">Conditional PDF - With Species Labels</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 宸︿晶鎺у埗 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">閫夋嫨鐗╃</h4>
            <div className="space-y-2">
              {(['setosa', 'versicolor', 'virginica'] as Species[]).map(species => (
                <button
                  key={species}
                  onClick={() => setSelectedSpecies(species)}
                  className={`w-full px-3 py-2 rounded text-sm flex items-center gap-2 ${
                    selectedSpecies === species 
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: speciesColors[species] }}></div>
                  {speciesNames[species]}
                </button>
              ))}
              <button
                onClick={() => setSelectedSpecies('all')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  selectedSpecies === 'all' 
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鍏ㄩ儴鐗╃锛堝叏姒傜巼锛?
              </button>
            </div>
          </div>

          {selectedSpecies !== 'all' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">鍙傛暟锛圷={speciesNames[selectedSpecies as Species]}锛?/h4>
              <div className="text-xs text-slate-600 space-y-2 font-mono">
                <div className="bg-blue-50 rounded p-2">
                  <div className="font-bold mb-1">璐ㄥ績</div>
                  <div>渭_X = {speciesStats[selectedSpecies as Species].meanX.toFixed(3)}</div>
                  <div>渭_Y = {speciesStats[selectedSpecies as Species].meanY.toFixed(3)}</div>
                </div>
                <div className="bg-green-50 rounded p-2">
                  <div className="font-bold mb-1">鏍囧噯宸?/div>
                  <div>蟽_X = {speciesStats[selectedSpecies as Species].sigmaX.toFixed(3)}</div>
                  <div>蟽_Y = {speciesStats[selectedSpecies as Species].sigmaY.toFixed(3)}</div>
                </div>
                <div className="bg-purple-50 rounded p-2">
                  <div className="font-bold mb-1">鐩稿叧绯绘暟</div>
                  <div>蟻 = {speciesStats[selectedSpecies as Species].rho.toFixed(3)}</div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMarginals}
                  onChange={(e) => setShowMarginals(e.target.checked)}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">杈圭紭鍒嗗竷</span>
              </label>
              {selectedSpecies !== 'all' && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showIndependent}
                    onChange={(e) => setShowIndependent(e.target.checked)}
                    className="w-4 h-4 accent-amber-500"
                  />
                  <span className="text-sm">鏉′欢鐙珛妞渾</span>
                </label>
              )}
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-1">
              <div><strong>璇存槑锛?/strong></div>
              {selectedSpecies !== 'all' ? (
                <>
                  <div>姣忎釜鐗╃鍗曠嫭鎷熷悎浜屽厓楂樻柉鍒嗗竷</div>
                  <div>p(Y) = 1/3锛堜笁涓墿绉嶇瓑姒傜巼锛?/div>
                </>
              ) : (
                <>
                  <div>鍏ㄦ鐜?= 涓変釜鏉′欢姒傜巼鐨勫姞鏉冨拰</div>
                  <div>浣撶幇浜嗕笁绨囧垎甯冪粨鏋?/div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {selectedSpecies === 'all' 
                ? '鍏ㄦ鐜囧瘑搴﹀嚱鏁?f(x鈧? x鈧?'
                : `鏉′欢姒傜巼瀵嗗害 f(x鈧? x鈧?| Y=${speciesNames[selectedSpecies as Species]})`
              }
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-cond" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              {/* Grid */}
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-cond)" />

              {/* Draw ellipses */}
              {selectedSpecies === 'all' ? (
                // Show all three species
                (['setosa', 'versicolor', 'virginica'] as Species[]).map(species => {
                  const ellipse = generateEllipse(species, 2);
                  return (
                    <g key={species}>
                      <path
                        d={ellipse.map((p, i) => 
                          `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                        ).join(' ') + ' Z'}
                        fill="none"
                        stroke={speciesColors[species]}
                        strokeWidth={2}
                        opacity={0.7}
                      />
                      {/* Center point */}
                      <circle
                        cx={scaleX(speciesStats[species].meanX)}
                        cy={scaleY(speciesStats[species].meanY)}
                        r={4}
                        fill={speciesColors[species]}
                        stroke="white"
                        strokeWidth={1.5}
                      />
                    </g>
                  );
                })
              ) : (
                // Show selected species
                <g>
                  <path
                    d={generateEllipse(selectedSpecies as Species, 2).map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                    ).join(' ') + ' Z'}
                    fill="none"
                    stroke={speciesColors[selectedSpecies as Species]}
                    strokeWidth={3}
                    opacity={0.8}
                  />
                  {showIndependent && (
                    <path
                      d={generateIndependentEllipse(selectedSpecies as Species, 2).map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                      ).join(' ') + ' Z'}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      strokeDasharray="5,5"
                      opacity={0.6}
                    />
                  )}
                  {/* Data points */}
                  {irisDataBySpecies[selectedSpecies as Species].map((d, i) => (
                    <circle
                      key={i}
                      cx={scaleX(d.x)}
                      cy={scaleY(d.y)}
                      r={2.5}
                      fill={speciesColors[selectedSpecies as Species]}
                      opacity={0.5}
                    />
                  ))}
                  {/* Center */}
                  <circle
                    cx={scaleX(speciesStats[selectedSpecies as Species].meanX)}
                    cy={scaleY(speciesStats[selectedSpecies as Species].meanY)}
                    r={5}
                    fill={speciesColors[selectedSpecies as Species]}
                    stroke="white"
                    strokeWidth={2}
                  />
                </g>
              )}

              {/* Marginal distributions */}
              {showMarginals && selectedSpecies !== 'all' && (
                <g>
                  {/* X marginal */}
                  <line
                    x1={scaleX(speciesStats[selectedSpecies as Species].meanX)}
                    y1={margin.top}
                    x2={scaleX(speciesStats[selectedSpecies as Species].meanX)}
                    y2={margin.top + chartH}
                    stroke={speciesColors[selectedSpecies as Species]}
                    strokeWidth={1}
                    strokeDasharray="3,3"
                    opacity={0.4}
                  />
                  {/* Y marginal */}
                  <line
                    x1={margin.left}
                    y1={scaleY(speciesStats[selectedSpecies as Species].meanY)}
                    x2={margin.left + chartW}
                    y2={scaleY(speciesStats[selectedSpecies as Species].meanY)}
                    stroke={speciesColors[selectedSpecies as Species]}
                    strokeWidth={1}
                    strokeDasharray="3,3"
                    opacity={0.4}
                  />
                </g>
              )}

              {/* Axes */}
              <line
                x1={margin.left}
                y1={margin.top + chartH}
                x2={margin.left + chartW}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />
              <line
                x1={margin.left}
                y1={margin.top}
                x2={margin.left}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* Axis ticks */}
              {Array.from({ length: 5 }, (_, i) => {
                const xVal = xMin + (xMax - xMin) * i / 4;
                const yVal = yMin + (yMax - yMin) * i / 4;
                return (
                  <g key={i}>
                    <line x1={scaleX(xVal)} y1={margin.top + chartH} x2={scaleX(xVal)} y2={margin.top + chartH + 5} stroke="#374151" />
                    <text x={scaleX(xVal)} y={margin.top + chartH + 20} textAnchor="middle" fontSize="10" fill="#64748b">
                      {xVal.toFixed(1)}
                    </text>
                    <line x1={margin.left - 5} y1={scaleY(yVal)} x2={margin.left} y2={scaleY(yVal)} stroke="#374151" />
                    <text x={margin.left - 10} y={scaleY(yVal)} textAnchor="end" fontSize="10" fill="#64748b" alignmentBaseline="middle">
                      {yVal.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Labels */}
              <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="13" fill="#374151" fontWeight="bold">
                Sepal length, x鈧?(cm)
              </text>
              <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="13" fill="#374151" fontWeight="bold"
                transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>
                Sepal width, x鈧?(cm)
              </text>
            </svg>
          </div>

          {/* Additional info */}
          {selectedSpecies === 'all' && (
            <div className="mt-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="text-sm font-medium text-purple-800 mb-2">鍏ㄦ鐜囧叕寮?/div>
              <div className="text-xs text-purple-700 font-mono bg-white rounded p-3">
                f(x鈧? x鈧? = 危 f(x鈧? x鈧?| Y=C岬? 路 p(Y=C岬?
                <div className="mt-2 text-purple-600">
                  = f(x鈧?x鈧倈C鈧?路(1/3) + f(x鈧?x鈧倈C鈧?路(1/3) + f(x鈧?x鈧倈C鈧?路(1/3)
                </div>
              </div>
            </div>
          )}

          {showIndependent && selectedSpecies !== 'all' && (
            <div className="mt-4 bg-amber-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="text-sm font-medium text-amber-800 mb-2">鏉′欢鐙珛鍋囪</div>
              <div className="text-xs text-amber-700">
                <div className="font-mono bg-white rounded p-2 mb-2">
                  f(x鈧? x鈧?| Y=C) = f(x鈧?| Y=C) 路 f(x鈧?| Y=C)
                </div>
                <div>铏氱嚎妞渾锛氬亣璁剧粰瀹歒鏃讹紝X鈧佸拰X鈧傜嫭绔嬶紙蟻=0锛?/div>
                <div>瀹炵嚎妞渾锛氬疄闄呮嫙鍚堬紙蟻鈮?锛?/div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鍒嗙被鎷熷悎锛?/strong>姣忎釜鐗╃锛圕鈧? C鈧? C鈧冿級鍗曠嫭鎷熷悎浜屽厓楂樻柉鍒嗗竷</li>
          <li><strong>涓夌皣缁撴瀯锛?/strong>涓変釜鐗╃鐨勬き鍦嗕腑蹇冧笉鍚岋紝浣撶幇浜嗗垎绫讳俊鎭?/li>
          <li><strong>鍏ㄦ鐜囧畾鐞嗭細</strong>鎬讳綋鍒嗗竷 = 涓変釜鏉′欢鍒嗗竷鐨勫姞鏉冨拰</li>
          <li><strong>鏉′欢鐙珛锛?/strong>鍋囪缁欏畾鐗╃鏃禭鈧佸拰X鈧傜嫭绔嬶紙鏈寸礌璐濆彾鏂€濇兂锛?/li>
          <li><strong>搴旂敤锛?/strong>杩欐槸楂樻柉鍒ゅ埆鍒嗘瀽锛圙DA锛夊拰鏈寸礌璐濆彾鏂垎绫诲櫒鐨勫熀纭€</li>
        </ul>
      </div>
    </div>
  );
}
