'use client';
import { useState, useMemo } from 'react';

// Generate bivariate Gaussian samples
const generateBivariateGaussian = (n: number, muX: number, muY: number, sigmaX: number, sigmaY: number, rho: number) => {
  const samples = [];
  for (let i = 0; i < n; i++) {
    // Box-Muller transform
    const u1 = Math.random();
    const u2 = Math.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
    
    // Transform to correlated
    const x = muX + sigmaX * z0;
    const y = muY + sigmaY * (rho * z0 + Math.sqrt(1 - rho * rho) * z1);
    
    samples.push({ x, y });
  }
  return samples;
};

// Generate Anscombe quartet-like data
const generateAnscombeData = (type: number) => {
  const n = 11;
  const data = [];
  
  for (let i = 0; i < n; i++) {
    const x = 4 + i;
    let y = 0;
    
    switch(type) {
      case 1: // Linear
        y = 3 + 0.5 * x + (Math.random() - 0.5) * 1.5;
        break;
      case 2: // Quadratic
        y = 3 + 0.5 * x + (Math.random() - 0.5) * 1.5;
        break;
      case 3: // Linear with outlier
        if (i === 10) {
          y = 12;
        } else {
          y = 3 + 0.5 * x + (Math.random() - 0.5) * 0.3;
        }
        break;
      case 4: // Vertical with outlier
        if (i === 10) {
          y = 7 + (Math.random() - 0.5) * 3;
        } else {
          y = 7 + (Math.random() - 0.5) * 0.3;
        }
        break;
    }
    
    data.push({ x, y });
  }
  return data;
};

type VisMode = 'scatter' | 'contour' | 'anscombe' | 'nonlinear';

export default function CorrelationVisPlay() {
  const [rho, setRho] = useState(0.75);
  const [visMode, setVisMode] = useState<VisMode>('scatter');
  const [numSamples, setNumSamples] = useState(100);

  const width = 400, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Generate data based on mode
  const data = useMemo(() => {
    if (visMode === 'scatter' || visMode === 'contour') {
      return generateBivariateGaussian(numSamples, 0, 0, 1, 1, rho);
    } else if (visMode === 'nonlinear') {
      // Y = X^2 example
      const samples = [];
      for (let i = 0; i < numSamples; i++) {
        const x = (Math.random() - 0.5) * 4;
        const y = x * x + (Math.random() - 0.5) * 0.5;
        samples.push({ x, y });
      }
      return samples;
    }
    return [];
  }, [visMode, numSamples, rho]);

  // Anscombe quartet data
  const anscombeData = useMemo(() => {
    return [
      generateAnscombeData(1),
      generateAnscombeData(2),
      generateAnscombeData(3),
      generateAnscombeData(4)
    ];
  }, []);

  // Calculate bounds
  const getBounds = (data: Array<{x: number, y: number}>) => {
    if (data.length === 0) return { xMin: -3, xMax: 3, yMin: -3, yMax: 3 };
    
    const xs = data.map(d => d.x);
    const ys = data.map(d => d.y);
    const xMin = Math.min(...xs);
    const xMax = Math.max(...xs);
    const yMin = Math.min(...ys);
    const yMax = Math.max(...ys);
    
    const xPadding = (xMax - xMin) * 0.1;
    const yPadding = (yMax - yMin) * 0.1;
    
    return {
      xMin: xMin - xPadding,
      xMax: xMax + xPadding,
      yMin: yMin - yPadding,
      yMax: yMax + yPadding
    };
  };

  const bounds = visMode === 'anscombe' 
    ? { xMin: 3, xMax: 15, yMin: 2, yMax: 13 }
    : visMode === 'nonlinear'
    ? { xMin: -2.5, xMax: 2.5, yMin: -0.5, yMax: 5 }
    : { xMin: -3, xMax: 3, yMin: -3, yMax: 3 };

  const scaleX = (x: number) => margin.left + ((x - bounds.xMin) / (bounds.xMax - bounds.xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - bounds.yMin) / (bounds.yMax - bounds.yMin)) * chartH;

  // Calculate correlation for display
  const calculateCorrelation = (data: Array<{x: number, y: number}>) => {
    if (data.length < 2) return 0;
    
    const n = data.length;
    const meanX = data.reduce((sum, d) => sum + d.x, 0) / n;
    const meanY = data.reduce((sum, d) => sum + d.y, 0) / n;
    
    let numerator = 0;
    let denomX = 0;
    let denomY = 0;
    
    for (const d of data) {
      const dx = d.x - meanX;
      const dy = d.y - meanY;
      numerator += dx * dy;
      denomX += dx * dx;
      denomY += dy * dy;
    }
    
    return numerator / Math.sqrt(denomX * denomY);
  };

  const currentCorr = visMode === 'anscombe' ? null : calculateCorrelation(data);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎨 线性相关系数可视化
        </h3>
        <p className="text-sm text-slate-500">Correlation Coefficient Visualization</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">可视化模式</h4>
            <div className="space-y-2">
              <button
                onClick={() => setVisMode('scatter')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  visMode === 'scatter' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                散点图
              </button>
              <button
                onClick={() => setVisMode('contour')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  visMode === 'contour' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                等高线 + 散点
              </button>
              <button
                onClick={() => setVisMode('anscombe')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  visMode === 'anscombe' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                安斯库姆四重奏
              </button>
              <button
                onClick={() => setVisMode('nonlinear')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  visMode === 'nonlinear' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                非线性关系 (Y=X²)
              </button>
            </div>
          </div>

          {(visMode === 'scatter' || visMode === 'contour') && (
            <>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-bold text-slate-700 mb-3">相关系数 ρ</h4>
                <div>
                  <input
                    type="range"
                    min="-0.95"
                    max="0.95"
                    step="0.05"
                    value={rho}
                    onChange={(e) => setRho(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-center font-mono mt-1">{rho.toFixed(2)}</div>
                  <div className="text-xs text-center text-slate-500 mt-1">
                    {rho > 0.7 ? '强正相关' : rho > 0.3 ? '中等正相关' : rho > -0.3 ? '弱相关' : rho > -0.7 ? '中等负相关' : '强负相关'}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-bold text-slate-700 mb-3">样本数量</h4>
                <div>
                  <input
                    type="range"
                    min="50"
                    max="300"
                    step="50"
                    value={numSamples}
                    onChange={(e) => setNumSamples(parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-center font-mono mt-1">{numSamples}</div>
                </div>
              </div>
            </>
          )}

          {currentCorr !== null && (
            <div className="bg-indigo-100 rounded-lg p-4">
              <div className="text-sm font-medium text-indigo-800 mb-2">当前相关系数</div>
              <div className="text-2xl font-mono font-bold text-indigo-700 text-center">
                {currentCorr.toFixed(3)}
              </div>
            </div>
          )}

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-1">
              <div><strong>提示：</strong></div>
              {visMode === 'scatter' && <div>散点图直观展示两变量关系</div>}
              {visMode === 'contour' && <div>等高线显示联合概率密度</div>}
              {visMode === 'anscombe' && <div>相同相关系数，完全不同分布！</div>}
              {visMode === 'nonlinear' && <div>Y=X² 有关系但相关系数≈0</div>}
            </div>
          </div>
        </div>

        {/* 右侧可视化 */}
        <div className="lg:col-span-3">
          {visMode === 'anscombe' ? (
            // Anscombe quartet - 4 plots
            <div className="grid grid-cols-2 gap-4">
              {anscombeData.map((dataset, idx) => {
                const corr = calculateCorrelation(dataset);
                return (
                  <div key={idx} className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="text-xs font-medium text-slate-700 mb-2 text-center">
                      图 {idx + 1}: ρ = {corr.toFixed(3)}
                    </div>
                    <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                      <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="#f9fafb" />
                      
                      {/* Axes */}
                      <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#374151" strokeWidth={1.5} />
                      <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={1.5} />
                      
                      {/* Data points */}
                      {dataset.map((d, i) => (
                        <circle
                          key={i}
                          cx={scaleX(d.x)}
                          cy={scaleY(d.y)}
                          r={4}
                          fill="#6366f1"
                          opacity={0.7}
                        />
                      ))}
                      
                      {/* Labels */}
                      <text x={margin.left + chartW / 2} y={height - 10} textAnchor="middle" fontSize="10" fill="#64748b">X</text>
                      <text x={10} y={margin.top + chartH / 2} textAnchor="middle" fontSize="10" fill="#64748b" transform={`rotate(-90 10 ${margin.top + chartH / 2})`}>Y</text>
                    </svg>
                  </div>
                );
              })}
            </div>
          ) : (
            // Single plot
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                {visMode === 'scatter' && '散点图'}
                {visMode === 'contour' && '等高线 + 散点图'}
                {visMode === 'nonlinear' && '非线性关系示例 (Y = X²)'}
              </div>

              <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                <defs>
                  <pattern id="grid-corr" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                  </pattern>
                </defs>

                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-corr)" />

                {/* Contour ellipses for correlated data */}
                {visMode === 'contour' && [1, 2, 3].map((level) => {
                  const points = [];
                  const numPoints = 100;
                  const scale = level;
                  
                  for (let i = 0; i <= numPoints; i++) {
                    const angle = (2 * Math.PI * i) / numPoints;
                    const det = 1 - rho * rho;
                    const a = scale / Math.sqrt(det);
                    const b = scale / Math.sqrt(det);
                    const rotAngle = Math.atan2(2 * rho, 0) / 2;
                    
                    const xLocal = a * Math.cos(angle);
                    const yLocal = b * Math.sin(angle);
                    
                    const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
                    const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
                    
                    points.push({ x: xRot, y: yRot });
                  }
                  
                  return (
                    <path
                      key={level}
                      d={points.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                      ).join(' ') + ' Z'}
                      fill="none"
                      stroke={`hsl(${250 - level * 20}, 60%, 60%)`}
                      strokeWidth={1.5}
                      opacity={0.5}
                    />
                  );
                })}

                {/* Data points */}
                {data.map((d, i) => (
                  <circle
                    key={i}
                    cx={scaleX(d.x)}
                    cy={scaleY(d.y)}
                    r={3}
                    fill="#6366f1"
                    opacity={0.6}
                  />
                ))}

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

                {/* Axis labels */}
                <text
                  x={margin.left + chartW / 2}
                  y={height - 10}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#374151"
                  fontWeight="bold"
                >
                  X
                </text>
                <text
                  x={15}
                  y={margin.top + chartH / 2}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#374151"
                  fontWeight="bold"
                  transform={`rotate(-90 15 ${margin.top + chartH / 2})`}
                >
                  Y
                </text>
              </svg>
            </div>
          )}

          {/* Explanations */}
          <div className="mt-4 grid grid-cols-1 gap-3">
            {visMode === 'anscombe' && (
              <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-300">
                <div className="text-sm font-bold text-amber-800 mb-2">⚠️ 安斯库姆四重奏的启示</div>
                <div className="text-xs text-amber-700 space-y-1">
                  <div>• 四组数据的相关系数几乎完全相同（都约为 0.816）</div>
                  <div>• 但数据的分布模式完全不同！</div>
                  <div>• 图1：标准线性关系</div>
                  <div>• 图2：非线性关系</div>
                  <div>• 图3：线性关系 + 离群值</div>
                  <div>• 图4：垂直分布 + 离群值</div>
                  <div className="mt-2 font-semibold">结论：相关系数不是万能的，需要结合可视化！</div>
                </div>
              </div>
            )}

            {visMode === 'nonlinear' && (
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-300">
                <div className="text-sm font-bold text-blue-800 mb-2">💡 非线性关系的例子</div>
                <div className="text-xs text-blue-700 space-y-1">
                  <div>• Y = X² 是明显的函数关系</div>
                  <div>• X 和 Y 显然不独立</div>
                  <div>• 但线性相关系数 ≈ 0</div>
                  <div className="mt-2 font-semibold">原因：cov(X, X²) = E[X³] - E[X]·E[X²] = 0（对称分布）</div>
                  <div className="mt-2">这说明：<strong>ρ = 0 不等于独立！</strong></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>线性相关系数的注意事项：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>只度量线性关系：</strong>ρ 反映的是两个变量之间的线性关系强度</li>
          <li><strong>ρ = 0 ≠ 独立：</strong>相关系数为0只表示无线性关系，不代表变量独立</li>
          <li><strong>易受离群值影响：</strong>少数几个异常点就能显著改变相关系数</li>
          <li><strong>需要结合可视化：</strong>安斯库姆四重奏告诉我们，相同的ρ可能对应完全不同的数据模式</li>
          <li><strong>区分概念：</strong>统计中的"线性相关系数"不同于线性代数中的"线性相关"</li>
        </ul>
      </div>
    </div>
  );
}
