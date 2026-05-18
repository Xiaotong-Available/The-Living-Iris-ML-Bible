'use client';
import { useState, useMemo } from 'react';

// Iris data frequencies (X1 x X2)
const irisFrequencies = [
  [0, 1, 8, 2, 0, 0],   // X1=4.5
  [1, 5, 8, 16, 4, 0],  // X1=5.0
  [0, 9, 9, 5, 4, 1],   // X1=5.5
  [3, 7, 13, 2, 1, 0],  // X1=6.0
  [0, 6, 20, 5, 0, 0],  // X1=6.5
  [0, 0, 11, 1, 0, 0],  // X1=7.0
  [0, 1, 5, 0, 1, 0],   // X1=7.5
  [0, 0, 0, 0, 1, 0],   // X1=8.0
];

const x1Values = [4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0];
const x2Values = [2.0, 2.5, 3.0, 3.5, 4.0, 4.5];

export default function IrisConditionalPlay() {
  const [selectedX1, setSelectedX1] = useState(1); // index for X1=5.0
  const [showIndependent, setShowIndependent] = useState(false);

  const totalSamples = useMemo(() => 
    irisFrequencies.flat().reduce((a, b) => a + b, 0), []
  );

  // Joint PMF
  const jointPMF = useMemo(() => 
    irisFrequencies.map(row => row.map(f => f / totalSamples)), 
    [totalSamples]
  );

  // Marginal PMFs
  const marginalX1 = useMemo(() => 
    jointPMF.map(row => row.reduce((a, b) => a + b, 0)), 
    [jointPMF]
  );
  
  const marginalX2 = useMemo(() => 
    x2Values.map((_, j) => jointPMF.reduce((sum, row) => sum + row[j], 0)), 
    [jointPMF]
  );

  // Independent joint PMF (p(x1) * p(x2))
  const independentJointPMF = useMemo(() => 
    marginalX1.map(px1 => marginalX2.map(px2 => px1 * px2)),
    [marginalX1, marginalX2]
  );

  // Conditional PMF p(X2|X1=x1)
  const conditionalPMF = useMemo(() => {
    const px1 = marginalX1[selectedX1];
    if (px1 === 0) return x2Values.map(() => 0);
    return jointPMF[selectedX1].map(p => p / px1);
  }, [jointPMF, marginalX1, selectedX1]);

  // Expected value E[X1]
  const expectationX1 = useMemo(() => 
    x1Values.reduce((sum, x, i) => sum + x * marginalX1[i], 0),
    [marginalX1]
  );

  // E[X1^2]
  const expectationX1Sq = useMemo(() => 
    x1Values.reduce((sum, x, i) => sum + x * x * marginalX1[i], 0),
    [marginalX1]
  );

  // Variance and Std of X1
  const varianceX1 = expectationX1Sq - expectationX1 * expectationX1;
  const stdX1 = Math.sqrt(varianceX1);

  // Expected value E[X2]
  const expectationX2 = useMemo(() => 
    x2Values.reduce((sum, x, j) => sum + x * marginalX2[j], 0),
    [marginalX2]
  );

  const displayPMF = showIndependent ? independentJointPMF : jointPMF;
  const maxProb = Math.max(...displayPMF.flat());

  const getColor = (value: number, isHighlighted: boolean) => {
    const intensity = value / maxProb;
    if (isHighlighted) {
      return `rgba(139, 92, 246, ${0.2 + intensity * 0.8})`;
    }
    return showIndependent 
      ? `rgba(249, 115, 22, ${0.1 + intensity * 0.8})`
      : `rgba(16, 185, 129, ${0.1 + intensity * 0.8})`;
  };

  // SVG for conditional PMF bar chart
  const width = 280, height = 140;
  const margin = { top: 20, right: 15, bottom: 30, left: 40 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;
  const barWidth = chartW / x2Values.length * 0.6;
  const getX = (j: number) => margin.left + (j + 0.5) * (chartW / x2Values.length);
  const getY = (p: number) => margin.top + chartH - p * chartH;

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🌸 条件概率与独立性检验</h3>
        <p className="text-sm text-slate-500">给定花萼长度，计算花萼宽度的条件分布</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择条件 X₁</div>
            <div className="flex gap-1 flex-wrap">
              {x1Values.map((x, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedX1(i)}
                  className={`px-2 py-1 rounded text-xs font-mono ${
                    selectedX1 === i
                      ? 'bg-violet-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {x}
                </button>
              ))}
            </div>
            <div className="mt-2 text-xs text-slate-500">
              样本数: {irisFrequencies[selectedX1].reduce((a,b) => a+b, 0)}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">联合分布对比</div>
            <div className="space-y-2">
              <button
                onClick={() => setShowIndependent(false)}
                className={`w-full px-3 py-2 rounded-lg text-sm text-left transition ${
                  !showIndependent
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <div className="font-medium">真实联合分布</div>
                <div className={`text-xs ${!showIndependent ? 'text-emerald-100' : 'text-slate-400'}`}>
                  p(x₁,x₂) 从数据统计
                </div>
              </button>
              <button
                onClick={() => setShowIndependent(true)}
                className={`w-full px-3 py-2 rounded-lg text-sm text-left transition ${
                  showIndependent
                    ? 'bg-orange-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <div className="font-medium">假设独立</div>
                <div className={`text-xs ${showIndependent ? 'text-orange-100' : 'text-slate-400'}`}>
                  p(x₁)·p(x₂) 张量积
                </div>
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">X₁ 统计量</div>
            <div className="text-xs text-amber-700 space-y-1 font-mono">
              <div>E[X₁] = {expectationX1.toFixed(2)} cm</div>
              <div>E[X₁²] = {expectationX1Sq.toFixed(2)} cm²</div>
              <div>var(X₁) = {varianceX1.toFixed(3)} cm²</div>
              <div>σ(X₁) = {stdX1.toFixed(3)} cm</div>
            </div>
          </div>

          <div className="bg-pink-100 rounded-lg p-4">
            <div className="text-sm font-medium text-pink-800 mb-2">X₂ 统计量</div>
            <div className="text-xs text-pink-700 font-mono">
              <div>E[X₂] = {expectationX2.toFixed(2)} cm</div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 space-y-4">
          {/* Heatmap */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showIndependent ? '独立假设: p(x₁)·p(x₂)' : '真实联合: p(x₁,x₂)'}
            </div>
            
            <div className="overflow-x-auto">
              <div className="inline-block">
                {/* Header */}
                <div className="flex items-center">
                  <div className="w-10 h-6 text-[10px] text-slate-400 flex items-center justify-center">
                    X₁\X₂
                  </div>
                  {x2Values.map((x, j) => (
                    <div key={j} className="w-10 h-6 text-[10px] flex items-center justify-center font-mono text-slate-500">
                      {x}
                    </div>
                  ))}
                </div>
                
                {/* Rows */}
                {x1Values.map((x1, i) => (
                  <div key={i} className="flex items-center">
                    <div className={`w-10 h-8 text-[10px] flex items-center justify-center font-mono ${
                      selectedX1 === i ? 'text-violet-600 font-bold' : 'text-slate-500'
                    }`}>
                      {x1}
                    </div>
                    {x2Values.map((_, j) => {
                      const isHighlighted = selectedX1 === i;
                      const value = displayPMF[i][j];
                      return (
                        <div
                          key={j}
                          className={`w-10 h-8 text-[9px] flex items-center justify-center font-mono transition-all ${
                            isHighlighted ? 'ring-2 ring-violet-400 z-10' : ''
                          }`}
                          style={{ backgroundColor: getColor(value, isHighlighted) }}
                        >
                          {value > 0.005 ? value.toFixed(2) : ''}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {showIndependent && (
              <div className="mt-2 text-xs text-center text-orange-600">
                ⚠️ 独立假设与真实分布差异较大
              </div>
            )}
          </div>

          {/* Conditional PMF bar chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              条件概率 p(X₂ | X₁ = {x1Values[selectedX1]})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[0, 0.25, 0.5, 0.75, 1].map(p => (
                <g key={p}>
                  <line x1={margin.left} y1={getY(p)} x2={width - margin.right} y2={getY(p)}
                    stroke="#e2e8f0" strokeDasharray="2,2" />
                  <text x={margin.left - 5} y={getY(p) + 3} textAnchor="end" fontSize="8" fill="#64748b">
                    {p}
                  </text>
                </g>
              ))}

              {/* Bars */}
              {conditionalPMF.map((p, j) => (
                <g key={j}>
                  <rect
                    x={getX(j) - barWidth/2}
                    y={getY(p)}
                    width={barWidth}
                    height={getY(0) - getY(p)}
                    fill="#8b5cf6"
                  />
                  <text x={getX(j)} y={getY(0) + 12} textAnchor="middle" fontSize="9" fill="#374151">
                    {x2Values[j]}
                  </text>
                  {p > 0.05 && (
                    <text x={getX(j)} y={getY(p) - 3} textAnchor="middle" fontSize="8" fill="#6b21a8">
                      {p.toFixed(2)}
                    </text>
                  )}
                </g>
              ))}

              <text x={width/2} y={height - 3} textAnchor="middle" fontSize="10" fill="#374151">
                X₂ (花萼宽度)
              </text>
            </svg>

            <div className="text-center text-xs text-slate-500 mt-1">
              Σ p(x₂|X₁={x1Values[selectedX1]}) = {conditionalPMF.reduce((a,b)=>a+b,0).toFixed(3)} ≈ 1
            </div>
          </div>

          {/* Compare marginal vs conditional */}
          <div className={`rounded-lg p-3 text-sm ${
            showIndependent ? 'bg-orange-50 text-orange-800' : 'bg-emerald-50 text-emerald-800'
          }`}>
            <strong>独立性检验：</strong>
            {showIndependent 
              ? '假设独立时，联合分布 = 边缘分布的张量积（外积），但与真实分布偏差较大'
              : '比较不同 X₁ 条件下的条件分布形状，若形状相同则独立'
            }
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>条件概率计算</strong>：p(X₂|X₁) = p(X₁,X₂) / p(X₁)，每列求和为 1。
        <strong>期望与方差</strong>：E[X] = Σx·p(x)，var(X) = E[X²] - E[X]²。
      </div>
    </div>
  );
}
