'use client';
import React, { useState, useMemo } from 'react';

export default function KDEOutlierDetector() {
  const [bandwidth, setBandwidth] = useState(0.3);
  const [threshold, setThreshold] = useState(10);

  const irisData = useMemo(() => {
    const data: Array<{ x: number; y: number; species: number }> = [];
    
    for (let i = 0; i < 150; i++) {
      const species = i < 50 ? 0 : i < 100 ? 1 : 2;
      const noise = () => (Math.random() - 0.5) * 0.3;
      
      if (species === 0) {
        data.push({ x: 5.0 + noise(), y: 3.4 + noise(), species: 0 });
      } else if (species === 1) {
        data.push({ x: 5.9 + noise(), y: 2.8 + noise(), species: 1 });
      } else {
        data.push({ x: 6.5 + noise(), y: 3.0 + noise(), species: 2 });
      }
    }
    return data;
  }, []);

  const { densityGrid, pointDensities, outliers } = useMemo(() => {
    const xValues = irisData.map(d => d.x);
    const yValues = irisData.map(d => d.y);
    
    const gridSize = 30;
    const xMin = Math.min(...xValues) - 0.5;
    const xMax = Math.max(...xValues) + 0.5;
    const yMin = Math.min(...yValues) - 0.5;
    const yMax = Math.max(...yValues) + 0.5;

    const calculateDensity = (x: number, y: number) => {
      let density = 0;
      for (let i = 0; i < xValues.length; i++) {
        const dx = (x - xValues[i]) / bandwidth;
        const dy = (y - yValues[i]) / bandwidth;
        density += Math.exp(-0.5 * (dx * dx + dy * dy));
      }
      return density / (xValues.length * bandwidth * bandwidth * 2 * Math.PI);
    };

    const grid: Array<{ x: number; y: number; density: number }> = [];
    for (let i = 0; i <= gridSize; i++) {
      const y = yMin + (i / gridSize) * (yMax - yMin);
      for (let j = 0; j <= gridSize; j++) {
        const x = xMin + (j / gridSize) * (xMax - xMin);
        const density = calculateDensity(x, y);
        grid.push({ x, y, density });
      }
    }

    const pointDens = irisData.map(d => ({
      x: d.x,
      y: d.y,
      species: d.species,
      density: calculateDensity(d.x, d.y),
    }));

    const densities = pointDens.map(p => p.density);
    const percentileValue = densities.sort((a, b) => a - b)[Math.floor(densities.length * (threshold / 100))];

    const outlierIndices = pointDens
      .map((p, i) => ({ index: i, density: p.density }))
      .filter(d => d.density < percentileValue)
      .map(d => d.index);

    return {
      densityGrid: grid,
      pointDensities: pointDens,
      outliers: outlierIndices,
    };
  }, [irisData, bandwidth, threshold]);

  const width = 450;
  const height = 350;
  const padding = { top: 40, right: 40, bottom: 50, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = 4;
  const xMax = 8;
  const yMin = 1.5;
  const yMax = 4.5;

  const xScale = (value: number) => padding.left + ((value - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (value: number) => padding.top + chartHeight - ((value - yMin) / (yMax - yMin)) * chartHeight;

  const maxDensity = Math.max(...densityGrid.map(d => d.density));
  const minDensity = Math.min(...pointDensities.map(d => d.density));
  const maxPointDensity = Math.max(...pointDensities.map(d => d.density));

  const getDensityColor = (density: number) => {
    const normalized = density / maxDensity;
    if (normalized < 0.2) return '#fee2e2';
    if (normalized < 0.4) return '#fecaca';
    if (normalized < 0.6) return '#fca5a5';
    if (normalized < 0.8) return '#f87171';
    return '#ef4444';
  };

  const getPointColor = (density: number) => {
    const normalized = (density - minDensity) / (maxPointDensity - minDensity);
    const r = Math.round(239 - normalized * 175);
    const g = Math.round(68 + normalized * 183);
    const b = Math.round(68 + normalized * 183);
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-teal-200 overflow-hidden">
      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              KDE概率密度估计检测离群值
            </h3>
            <p className="text-teal-100 text-sm">
              非参数方法，无需假设数据分布
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">检出: {outliers.length}/150</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                带宽（Bandwidth）: {bandwidth.toFixed(2)}
              </label>
              <span className="text-xs text-slate-500">控制平滑度</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="0.6"
              step="0.05"
              value={bandwidth}
              onChange={(e) => setBandwidth(parseFloat(e.target.value))}
              className="w-full h-2 bg-teal-200 rounded-lg appearance-none cursor-pointer accent-teal-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.1 (细)</span>
              <span>0.6 (粗)</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                离群值阈值: {threshold}%分位
              </label>
              <span className="text-xs text-slate-500">密度低于此值</span>
            </div>
            <input
              type="range"
              min="5"
              max="20"
              step="1"
              value={threshold}
              onChange={(e) => setThreshold(parseInt(e.target.value))}
              className="w-full h-2 bg-teal-200 rounded-lg appearance-none cursor-pointer accent-teal-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>5% (严格)</span>
              <span>20% (宽松)</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="flex flex-col items-center">
            <h4 className="text-sm font-bold text-teal-800 mb-3">散点颜色映射密度值</h4>
            <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
              <text x={width / 2} y={20} textAnchor="middle" className="text-xs font-bold fill-slate-700">
                KDE密度估计散点图
              </text>

              {pointDensities.map((d, i) => {
                const isOutlier = outliers.includes(i);
                return (
                  <circle
                    key={i}
                    cx={xScale(d.x)}
                    cy={yScale(d.y)}
                    r={isOutlier ? 5 : 4}
                    fill={getPointColor(d.density)}
                    stroke={isOutlier ? '#dc2626' : 'white'}
                    strokeWidth={isOutlier ? 2 : 1}
                    opacity={0.9}
                  />
                );
              })}

              <line
                x1={padding.left}
                y1={padding.top + chartHeight}
                x2={padding.left + chartWidth}
                y2={padding.top + chartHeight}
                stroke="#94a3b8"
                strokeWidth={2}
              />
              <line
                x1={padding.left}
                y1={padding.top}
                x2={padding.left}
                y2={padding.top + chartHeight}
                stroke="#94a3b8"
                strokeWidth={2}
              />

              {[4, 5, 6, 7, 8].map(tick => (
                <g key={tick}>
                  <line
                    x1={xScale(tick)}
                    y1={padding.top + chartHeight}
                    x2={xScale(tick)}
                    y2={padding.top + chartHeight + 5}
                    stroke="#94a3b8"
                    strokeWidth={1}
                  />
                  <text
                    x={xScale(tick)}
                    y={padding.top + chartHeight + 20}
                    textAnchor="middle"
                    className="text-xs fill-slate-600"
                  >
                    {tick}
                  </text>
                </g>
              ))}

              {[2, 2.5, 3, 3.5, 4, 4.5].map(tick => (
                <g key={tick}>
                  <line
                    x1={padding.left - 5}
                    y1={yScale(tick)}
                    x2={padding.left}
                    y2={yScale(tick)}
                    stroke="#94a3b8"
                    strokeWidth={1}
                  />
                  <text
                    x={padding.left - 10}
                    y={yScale(tick) + 4}
                    textAnchor="end"
                    className="text-xs fill-slate-600"
                  >
                    {tick}
                  </text>
                </g>
              ))}

              <text
                x={width / 2}
                y={height - 10}
                textAnchor="middle"
                className="text-xs fill-slate-700 font-medium"
              >
                Sepal length
              </text>
              <text
                x={15}
                y={height / 2}
                textAnchor="middle"
                transform={`rotate(-90, 15, ${height / 2})`}
                className="text-xs fill-slate-700 font-medium"
              >
                Sepal width
              </text>
            </svg>
            
            <div className="mt-3 flex items-center gap-2 text-xs">
              <div className="w-16 h-3 bg-gradient-to-r from-red-300 to-green-400 rounded"></div>
              <span className="text-slate-600">低密度 → 高密度</span>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <h4 className="text-sm font-bold text-cyan-800 mb-3">密度等高线 + 离群值标记</h4>
            <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
              <text x={width / 2} y={20} textAnchor="middle" className="text-xs font-bold fill-slate-700">
                KDE等高线图
              </text>

              {densityGrid.map((d, i) => {
                const size = (width - padding.left - padding.right) / 30;
                return (
                  <rect
                    key={i}
                    x={xScale(d.x) - size / 2}
                    y={yScale(d.y) - size / 2}
                    width={size}
                    height={size}
                    fill={getDensityColor(d.density)}
                    opacity={0.5}
                  />
                );
              })}

              {pointDensities.map((d, i) => {
                const isOutlier = outliers.includes(i);
                return (
                  <circle
                    key={i}
                    cx={xScale(d.x)}
                    cy={yScale(d.y)}
                    r={isOutlier ? 5 : 3}
                    fill={isOutlier ? '#ef4444' : '#3b82f6'}
                    stroke={isOutlier ? '#dc2626' : 'white'}
                    strokeWidth={isOutlier ? 2 : 1}
                    opacity={0.9}
                  />
                );
              })}

              <line
                x1={padding.left}
                y1={padding.top + chartHeight}
                x2={padding.left + chartWidth}
                y2={padding.top + chartHeight}
                stroke="#94a3b8"
                strokeWidth={2}
              />
              <line
                x1={padding.left}
                y1={padding.top}
                x2={padding.left}
                y2={padding.top + chartHeight}
                stroke="#94a3b8"
                strokeWidth={2}
              />

              {[4, 5, 6, 7, 8].map(tick => (
                <g key={tick}>
                  <line
                    x1={xScale(tick)}
                    y1={padding.top + chartHeight}
                    x2={xScale(tick)}
                    y2={padding.top + chartHeight + 5}
                    stroke="#94a3b8"
                    strokeWidth={1}
                  />
                  <text
                    x={xScale(tick)}
                    y={padding.top + chartHeight + 20}
                    textAnchor="middle"
                    className="text-xs fill-slate-600"
                  >
                    {tick}
                  </text>
                </g>
              ))}

              {[2, 2.5, 3, 3.5, 4, 4.5].map(tick => (
                <g key={tick}>
                  <line
                    x1={padding.left - 5}
                    y1={yScale(tick)}
                    x2={padding.left}
                    y2={yScale(tick)}
                    stroke="#94a3b8"
                    strokeWidth={1}
                  />
                  <text
                    x={padding.left - 10}
                    y={yScale(tick) + 4}
                    textAnchor="end"
                    className="text-xs fill-slate-600"
                  >
                    {tick}
                  </text>
                </g>
              ))}

              <text
                x={width / 2}
                y={height - 10}
                textAnchor="middle"
                className="text-xs fill-slate-700 font-medium"
              >
                Sepal length
              </text>
              <text
                x={15}
                y={height / 2}
                textAnchor="middle"
                transform={`rotate(-90, 15, ${height / 2})`}
                className="text-xs fill-slate-700 font-medium"
              >
                Sepal width
              </text>
            </svg>

            <div className="mt-3 flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span>正常</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-red-600"></div>
                <span>离群值</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-200 mb-6">
          <h4 className="font-bold text-teal-800 mb-4">📐 KDE密度估计原理</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-teal-700 mb-3 text-sm">核密度估计公式</h5>
              <div className="bg-teal-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-xs">f̂(x) = (1/nh²) Σ K((x-xᵢ)/h)</div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• n：样本数量</div>
                <div>• h：带宽（bandwidth）</div>
                <div>• K：核函数（高斯核）</div>
                <div>• xᵢ：第i个数据点</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-cyan-700 mb-3 text-sm">离群值检测策略</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>1. 计算每个点的密度值 f̂(x)</div>
                <div>2. 设定密度阈值（如10%分位）</div>
                <div>3. 密度低于阈值标记为离群值</div>
                <div>4. 原理：<strong>离群点位于低密度区域</strong></div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>✓</span>
              <span>KDE方法的优势</span>
            </h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>非参数方法，无需假设分布</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>适用于任意形状的分布</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>可视化数据密度，直观易懂</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>sklearn: KernelDensity</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>⚙️</span>
              <span>带宽的影响</span>
            </h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>h太小：</strong>过拟合，密度曲线过于尖锐</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>h太大：</strong>欠拟合，密度曲线过于平滑</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>最优h：</strong>通过交叉验证选择</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span>《统计至简》第17章详细讲解</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-4 border border-teal-200">
          <div className="flex gap-3">
            <span className="text-teal-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-teal-800 mb-2">关键洞察</div>
              <div className="text-xs text-teal-700 space-y-1">
                <div>• <strong>左图：</strong>颜色编码密度，红色区域密度低，可能有离群值</div>
                <div>• <strong>右图：</strong>密度等高线叠加散点，直观展示数据分布和异常点</div>
                <div>• <strong>vs马氏距离：</strong>KDE不假设正态分布，适应性更强</div>
                <div>• <strong>应用：</strong>异常检测、聚类分析、数据可视化</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
