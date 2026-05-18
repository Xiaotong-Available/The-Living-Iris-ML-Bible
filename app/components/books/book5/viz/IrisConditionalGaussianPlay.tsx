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

  // Generate independent ellipse (ρ=0)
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
    setosa: 'Setosa (C₁)',
    versicolor: 'Versicolor (C₂)',
    virginica: 'Virginica (C₃)'
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🌸 条件概率密度函数：考虑分类标签
        </h3>
        <p className="text-sm text-slate-500">Conditional PDF - With Species Labels</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">选择物种</h4>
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
                全部物种（全概率）
              </button>
            </div>
          </div>

          {selectedSpecies !== 'all' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">参数（Y={speciesNames[selectedSpecies as Species]}）</h4>
              <div className="text-xs text-slate-600 space-y-2 font-mono">
                <div className="bg-blue-50 rounded p-2">
                  <div className="font-bold mb-1">质心</div>
                  <div>μ_X = {speciesStats[selectedSpecies as Species].meanX.toFixed(3)}</div>
                  <div>μ_Y = {speciesStats[selectedSpecies as Species].meanY.toFixed(3)}</div>
                </div>
                <div className="bg-green-50 rounded p-2">
                  <div className="font-bold mb-1">标准差</div>
                  <div>σ_X = {speciesStats[selectedSpecies as Species].sigmaX.toFixed(3)}</div>
                  <div>σ_Y = {speciesStats[selectedSpecies as Species].sigmaY.toFixed(3)}</div>
                </div>
                <div className="bg-purple-50 rounded p-2">
                  <div className="font-bold mb-1">相关系数</div>
                  <div>ρ = {speciesStats[selectedSpecies as Species].rho.toFixed(3)}</div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示选项</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMarginals}
                  onChange={(e) => setShowMarginals(e.target.checked)}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">边缘分布</span>
              </label>
              {selectedSpecies !== 'all' && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showIndependent}
                    onChange={(e) => setShowIndependent(e.target.checked)}
                    className="w-4 h-4 accent-amber-500"
                  />
                  <span className="text-sm">条件独立椭圆</span>
                </label>
              )}
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-1">
              <div><strong>说明：</strong></div>
              {selectedSpecies !== 'all' ? (
                <>
                  <div>每个物种单独拟合二元高斯分布</div>
                  <div>p(Y) = 1/3（三个物种等概率）</div>
                </>
              ) : (
                <>
                  <div>全概率 = 三个条件概率的加权和</div>
                  <div>体现了三簇分布结构</div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 右侧可视化 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {selectedSpecies === 'all' 
                ? '全概率密度函数 f(x₁, x₂)'
                : `条件概率密度 f(x₁, x₂ | Y=${speciesNames[selectedSpecies as Species]})`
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
                Sepal length, x₁ (cm)
              </text>
              <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="13" fill="#374151" fontWeight="bold"
                transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>
                Sepal width, x₂ (cm)
              </text>
            </svg>
          </div>

          {/* Additional info */}
          {selectedSpecies === 'all' && (
            <div className="mt-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="text-sm font-medium text-purple-800 mb-2">全概率公式</div>
              <div className="text-xs text-purple-700 font-mono bg-white rounded p-3">
                f(x₁, x₂) = Σ f(x₁, x₂ | Y=Cᵢ) · p(Y=Cᵢ)
                <div className="mt-2 text-purple-600">
                  = f(x₁,x₂|C₁)·(1/3) + f(x₁,x₂|C₂)·(1/3) + f(x₁,x₂|C₃)·(1/3)
                </div>
              </div>
            </div>
          )}

          {showIndependent && selectedSpecies !== 'all' && (
            <div className="mt-4 bg-amber-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="text-sm font-medium text-amber-800 mb-2">条件独立假设</div>
              <div className="text-xs text-amber-700">
                <div className="font-mono bg-white rounded p-2 mb-2">
                  f(x₁, x₂ | Y=C) = f(x₁ | Y=C) · f(x₂ | Y=C)
                </div>
                <div>虚线椭圆：假设给定Y时，X₁和X₂独立（ρ=0）</div>
                <div>实线椭圆：实际拟合（ρ≠0）</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>分类拟合：</strong>每个物种（C₁, C₂, C₃）单独拟合二元高斯分布</li>
          <li><strong>三簇结构：</strong>三个物种的椭圆中心不同，体现了分类信息</li>
          <li><strong>全概率定理：</strong>总体分布 = 三个条件分布的加权和</li>
          <li><strong>条件独立：</strong>假设给定物种时X₁和X₂独立（朴素贝叶斯思想）</li>
          <li><strong>应用：</strong>这是高斯判别分析（GDA）和朴素贝叶斯分类器的基础</li>
        </ul>
      </div>
    </div>
  );
}
