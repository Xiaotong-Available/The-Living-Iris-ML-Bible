'use client';
import { useState, useMemo } from 'react';

export default function IndependencePMFPlay() {
  const [isIndependent, setIsIndependent] = useState(true);
  const [selectedY, setSelectedY] = useState(4);

  const size = 9;

  // Generate joint PMF based on independence
  const { jointPMF, marginalX, marginalY } = useMemo(() => {
    const joint: number[][] = [];
    
    if (isIndependent) {
      // Independent: p(x,y) = p(x) * p(y)
      // Use bell-shaped marginals
      const margX = Array(size).fill(0).map((_, i) => Math.exp(-Math.pow(i - 4, 2) / 4));
      const margY = Array(size).fill(0).map((_, i) => Math.exp(-Math.pow(i - 4, 2) / 4));
      const sumX = margX.reduce((a, b) => a + b, 0);
      const sumY = margY.reduce((a, b) => a + b, 0);
      const normX = margX.map(p => p / sumX);
      const normY = margY.map(p => p / sumY);
      
      for (let i = 0; i < size; i++) {
        joint[i] = [];
        for (let j = 0; j < size; j++) {
          joint[i][j] = normX[i] * normY[j];
        }
      }
      
      return { jointPMF: joint, marginalX: normX, marginalY: normY };
    } else {
      // Dependent: correlated distribution
      for (let i = 0; i < size; i++) {
        joint[i] = [];
        for (let j = 0; j < size; j++) {
          // Create correlation along diagonal
          const dist = Math.sqrt(Math.pow(i - 4, 2) + Math.pow(j - 4, 2) + Math.pow(i - j, 2) * 0.5);
          joint[i][j] = Math.exp(-dist * 0.4);
        }
      }
      
      // Normalize
      const total = joint.flat().reduce((a, b) => a + b, 0);
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          joint[i][j] /= total;
        }
      }
      
      const margX = joint.map(row => row.reduce((a, b) => a + b, 0));
      const margY = Array(size).fill(0).map((_, j) => joint.reduce((sum, row) => sum + row[j], 0));
      
      return { jointPMF: joint, marginalX: margX, marginalY: margY };
    }
  }, [isIndependent]);

  // Calculate conditional PMF p(X|Y=y)
  const conditionalPMF = jointPMF.map(row => row[selectedY] / marginalY[selectedY]);

  // Check if marginal equals conditional (for independence)
  const maxDiff = Math.max(...marginalX.map((p, i) => Math.abs(p - conditionalPMF[i])));
  const isActuallyIndependent = maxDiff < 0.001;

  // SVG dimensions
  const width = 300, height = 150;
  const margin = { top: 20, right: 15, bottom: 30, left: 40 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const barWidth = chartW / size * 0.35;
  const getX = (i: number) => margin.left + (i + 0.5) * (chartW / size);
  const getY = (p: number) => margin.top + chartH - p * chartH * 3;

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 独立性可视化</h3>
        <p className="text-sm text-slate-500">条件概率 vs 边缘概率</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择分布类型</div>
            <div className="space-y-2">
              <button
                onClick={() => setIsIndependent(true)}
                className={`w-full px-4 py-3 rounded-lg text-left transition ${
                  isIndependent
                    ? 'bg-green-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <div className="font-medium">✓ 独立</div>
                <div className={`text-xs ${isIndependent ? 'text-green-100' : 'text-slate-400'}`}>
                  p(x,y) = p(x) · p(y)
                </div>
              </button>
              <button
                onClick={() => setIsIndependent(false)}
                className={`w-full px-4 py-3 rounded-lg text-left transition ${
                  !isIndependent
                    ? 'bg-red-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <div className="font-medium">✗ 不独立</div>
                <div className={`text-xs ${!isIndependent ? 'text-red-100' : 'text-slate-400'}`}>
                  p(x,y) ≠ p(x) · p(y)
                </div>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              选择条件 Y = y
            </div>
            <div className="flex gap-1 flex-wrap">
              {Array(size).fill(0).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedY(i)}
                  className={`w-8 h-8 rounded text-sm font-mono ${
                    selectedY === i
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          {/* Independence check */}
          <div className={`rounded-lg p-4 ${isActuallyIndependent ? 'bg-green-100' : 'bg-red-100'}`}>
            <div className={`text-sm font-medium ${isActuallyIndependent ? 'text-green-800' : 'text-red-800'}`}>
              独立性检验
            </div>
            <div className={`text-xs mt-1 ${isActuallyIndependent ? 'text-green-700' : 'text-red-700'}`}>
              {isActuallyIndependent ? (
                <>p(X|Y=y) ≈ p(X) ✓<br/>条件概率 = 边缘概率</>
              ) : (
                <>p(X|Y=y) ≠ p(X) ✗<br/>条件概率 ≠ 边缘概率</>
              )}
            </div>
            <div className="text-xs mt-2 font-mono">
              max|差异| = {maxDiff.toFixed(4)}
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 space-y-4">
          {/* Comparison chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              对比：p<sub>X</sub>(x) vs p<sub>X|Y</sub>(x|Y={selectedY})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[0, 0.1, 0.2, 0.3].map(p => (
                <g key={p}>
                  <line x1={margin.left} y1={getY(p)} x2={width - margin.right} y2={getY(p)}
                    stroke="#e2e8f0" strokeDasharray="2,2" />
                  <text x={margin.left - 5} y={getY(p) + 4} textAnchor="end" fontSize="8" fill="#64748b">
                    {p.toFixed(1)}
                  </text>
                </g>
              ))}

              {/* Marginal bars */}
              {marginalX.map((p, i) => (
                <rect
                  key={`m-${i}`}
                  x={getX(i) - barWidth - 1}
                  y={getY(p)}
                  width={barWidth}
                  height={getY(0) - getY(p)}
                  fill="#10b981"
                  fillOpacity={0.6}
                />
              ))}

              {/* Conditional bars */}
              {conditionalPMF.map((p, i) => (
                <rect
                  key={`c-${i}`}
                  x={getX(i) + 1}
                  y={getY(p)}
                  width={barWidth}
                  height={getY(0) - getY(p)}
                  fill="#8b5cf6"
                  fillOpacity={0.8}
                />
              ))}

              {/* X labels */}
              {Array(size).fill(0).map((_, i) => (
                <text key={i} x={getX(i)} y={getY(0) + 12} textAnchor="middle" fontSize="9" fill="#374151">
                  {i}
                </text>
              ))}
              
              <text x={width/2} y={height - 3} textAnchor="middle" fontSize="10" fill="#374151">X</text>
            </svg>

            {/* Legend */}
            <div className="flex justify-center gap-6 mt-2 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-emerald-500 opacity-60"></div>
                <span>p<sub>X</sub>(x) 边缘</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-violet-500 opacity-80"></div>
                <span>p<sub>X|Y</sub>(x|{selectedY}) 条件</span>
              </div>
            </div>
          </div>

          {/* Joint PMF heatmap */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              联合 PMF 热图
            </div>
            
            <div className="flex justify-center">
              <div className="inline-block">
                {jointPMF.map((row, i) => (
                  <div key={i} className="flex">
                    {row.map((p, j) => {
                      const maxP = Math.max(...jointPMF.flat());
                      const intensity = p / maxP;
                      const isHighlighted = j === selectedY;
                      return (
                        <div
                          key={j}
                          className={`w-6 h-6 ${isHighlighted ? 'ring-2 ring-violet-400' : ''}`}
                          style={{ 
                            backgroundColor: isIndependent 
                              ? `rgba(16, 185, 129, ${0.1 + intensity * 0.8})`
                              : `rgba(239, 68, 68, ${0.1 + intensity * 0.8})`
                          }}
                          title={`p(${i},${j})=${p.toFixed(4)}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center text-xs text-slate-500 mt-2">
              {isIndependent ? '独立：概率沿行列均匀分布' : '不独立：概率沿对角线集中'}
            </div>
          </div>

          {/* Key insight */}
          <div className={`rounded-lg p-3 text-sm ${isIndependent ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
            <strong>关键判断：</strong>
            {isIndependent ? (
              <>不管 Y 取什么值，条件分布 p(X|Y) 的<strong>形状都相同</strong>，都等于边缘分布 p(X)</>
            ) : (
              <>Y 取不同值时，条件分布 p(X|Y) 的<strong>形状会变化</strong>，说明 X 和 Y 不独立</>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>独立性判断</strong>：若 X 和 Y 独立，则 p(X|Y=y) = p(X)，条件概率等于边缘概率。
        等价地，p(X,Y) = p(X)·p(Y)，联合概率等于边缘概率的<strong>乘积（张量积）</strong>。
      </div>
    </div>
  );
}
