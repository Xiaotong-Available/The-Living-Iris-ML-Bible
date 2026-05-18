'use client';
import React, { useState, useMemo } from 'react';

export default function MahalanobisDistanceVisualizer() {
  const [distanceLevel, setDistanceLevel] = useState(2);
  const [showConfidence, setShowConfidence] = useState(false);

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

  const { mean, covariance, ellipseData, outliers } = useMemo(() => {
    const xValues = irisData.map(d => d.x);
    const yValues = irisData.map(d => d.y);
    const n = xValues.length;

    const meanX = xValues.reduce((sum, v) => sum + v, 0) / n;
    const meanY = yValues.reduce((sum, v) => sum + v, 0) / n;

    const cov11 = xValues.reduce((sum, v) => sum + Math.pow(v - meanX, 2), 0) / (n - 1);
    const cov22 = yValues.reduce((sum, v) => sum + Math.pow(v - meanY, 2), 0) / (n - 1);
    const cov12 = xValues.reduce((sum, v, i) => sum + (v - meanX) * (yValues[i] - meanY), 0) / (n - 1);

    const cov = [[cov11, cov12], [cov12, cov22]];

    const det = cov[0][0] * cov[1][1] - cov[0][1] * cov[1][0];
    const invCov = [
      [cov[1][1] / det, -cov[0][1] / det],
      [-cov[1][0] / det, cov[0][0] / det],
    ];

    const mahalanobis = (x: number, y: number) => {
      const dx = x - meanX;
      const dy = y - meanY;
      const d = Math.sqrt(
        dx * (invCov[0][0] * dx + invCov[0][1] * dy) +
        dy * (invCov[1][0] * dx + invCov[1][1] * dy)
      );
      return d;
    };

    const outlierIndices = irisData
      .map((d, i) => ({ index: i, distance: mahalanobis(d.x, d.y) }))
      .filter(d => d.distance > distanceLevel)
      .map(d => d.index);

    const angle = Math.atan2(2 * cov12, cov11 - cov22) / 2;
    const a = Math.sqrt(0.5 * (cov11 + cov22 + Math.sqrt(Math.pow(cov11 - cov22, 2) + 4 * cov12 * cov12)));
    const b = Math.sqrt(0.5 * (cov11 + cov22 - Math.sqrt(Math.pow(cov11 - cov22, 2) + 4 * cov12 * cov12)));

    const ellipsePoints: Array<{ x: number; y: number; level: number }> = [];
    const levels = showConfidence ? [1, 2, 3, 4] : [distanceLevel];
    
    levels.forEach(level => {
      const points: Array<{ x: number; y: number }> = [];
      for (let theta = 0; theta <= 2 * Math.PI; theta += Math.PI / 50) {
        const x = level * a * Math.cos(theta);
        const y = level * b * Math.sin(theta);
        const rotX = meanX + x * Math.cos(angle) - y * Math.sin(angle);
        const rotY = meanY + x * Math.sin(angle) + y * Math.cos(angle);
        points.push({ x: rotX, y: rotY });
      }
      points.forEach(p => ellipsePoints.push({ ...p, level }));
    });

    return {
      mean: { x: meanX, y: meanY },
      covariance: cov,
      ellipseData: ellipsePoints,
      outliers: outlierIndices,
    };
  }, [irisData, distanceLevel, showConfidence]);

  const width = 500;
  const height = 400;
  const padding = { top: 40, right: 40, bottom: 50, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = 4;
  const xMax = 8;
  const yMin = 1.5;
  const yMax = 4.5;

  const xScale = (value: number) => padding.left + ((value - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (value: number) => padding.top + chartHeight - ((value - yMin) / (yMax - yMin)) * chartHeight;

  const confidenceLevels = [
    { distance: 1, confidence: '68%', color: '#dbeafe' },
    { distance: 2, confidence: '95%', color: '#bfdbfe' },
    { distance: 3, confidence: '99.7%', color: '#93c5fd' },
    { distance: 4, confidence: '99.99%', color: '#60a5fa' },
  ];

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              马氏距离（Mahalanobis Distance）
            </h3>
            <p className="text-orange-100 text-sm">
              多变量离群值检测：协方差椭圆方法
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
        <div className="mb-6 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                马氏距离阈值：d = {distanceLevel}σ
              </label>
              <div className="text-xs text-slate-500">
                {distanceLevel === 1 && '68% 置信区间'}
                {distanceLevel === 2 && '95% 置信区间'}
                {distanceLevel === 3 && '99.7% 置信区间'}
                {distanceLevel === 4 && '99.99% 置信区间'}
              </div>
            </div>
            <input
              type="range"
              min="1"
              max="4"
              step="0.5"
              value={distanceLevel}
              onChange={(e) => setDistanceLevel(parseFloat(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>1σ</span>
              <span>2σ</span>
              <span>3σ</span>
              <span>4σ</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="showConfidence"
              checked={showConfidence}
              onChange={(e) => setShowConfidence(e.target.checked)}
              className="w-4 h-4 accent-orange-500"
            />
            <label htmlFor="showConfidence" className="text-sm text-slate-700">
              显示所有置信区间（1σ ~ 4σ）
            </label>
          </div>
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-white">
            <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              协方差椭圆 - 马氏距离检测
            </text>

            <defs>
              {confidenceLevels.map(({ distance, color }) => (
                <linearGradient key={distance} id={`ellipse-gradient-${distance}`}>
                  <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={color} stopOpacity="0.1" />
                </linearGradient>
              ))}
            </defs>

            {showConfidence ? (
              confidenceLevels.map(({ distance, color }) => {
                const points = ellipseData.filter(p => p.level === distance);
                const pathD = points.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${xScale(p.x)},${yScale(p.y)}`
                ).join(' ') + ' Z';
                
                return (
                  <g key={distance}>
                    <path
                      d={pathD}
                      fill={`url(#ellipse-gradient-${distance})`}
                      stroke={color}
                      strokeWidth={distance === distanceLevel ? 3 : 1}
                      opacity={distance === distanceLevel ? 1 : 0.5}
                    />
                  </g>
                );
              })
            ) : (
              <path
                d={ellipseData
                  .filter(p => p.level === distanceLevel)
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(p.x)},${yScale(p.y)}`)
                  .join(' ') + ' Z'}
                fill="none"
                stroke="#f97316"
                strokeWidth={3}
              />
            )}

            {irisData.map((d, i) => {
              const isOutlier = outliers.includes(i);
              return (
                <circle
                  key={i}
                  cx={xScale(d.x)}
                  cy={yScale(d.y)}
                  r={isOutlier ? 5 : 3}
                  fill={isOutlier ? '#ef4444' : '#3b82f6'}
                  stroke={isOutlier ? '#dc2626' : 'none'}
                  strokeWidth={isOutlier ? 2 : 0}
                  opacity={isOutlier ? 1 : 0.6}
                />
              );
            })}

            <circle
              cx={xScale(mean.x)}
              cy={yScale(mean.y)}
              r={6}
              fill="#10b981"
              stroke="white"
              strokeWidth={2}
            />
            <text
              x={xScale(mean.x) + 10}
              y={yScale(mean.y) - 10}
              className="text-xs font-bold fill-green-700"
            >
              μ
            </text>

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
              className="text-sm fill-slate-700 font-medium"
            >
              Sepal length (X₁)
            </text>
            <text
              x={15}
              y={height / 2}
              textAnchor="middle"
              transform={`rotate(-90, 15, ${height / 2})`}
              className="text-sm fill-slate-700 font-medium"
            >
              Sepal width (X₂)
            </text>
          </svg>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-200 mb-6">
          <h4 className="font-bold text-orange-800 mb-4">📐 马氏距离公式</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-orange-700 mb-3 text-sm">定义</h5>
              <div className="bg-orange-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-sm">d(x, μ) = √[(x-μ)ᵀ Σ⁻¹ (x-μ)]</div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• x：数据点向量</div>
                <div>• μ：均值向量</div>
                <div>• Σ：协方差矩阵</div>
                <div>• Σ⁻¹：协方差矩阵的逆</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-red-700 mb-3 text-sm">椭圆方程</h5>
              <div className="bg-red-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-sm">(x-μ)ᵀ Σ⁻¹ (x-μ) = d²</div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• d = 1：68%置信椭圆（±1σ）</div>
                <div>• d = 2：95%置信椭圆（±2σ）</div>
                <div>• d = 3：99.7%置信椭圆（±3σ）</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <h5 className="font-bold text-blue-800 text-sm">正常数据</h5>
            </div>
            <p className="text-xs text-slate-600">
              马氏距离 ≤ {distanceLevel}σ，在椭圆内部，符合数据分布模式
            </p>
          </div>

          <div className="bg-red-50 rounded-xl p-4 border border-red-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-red-600"></div>
              <h5 className="font-bold text-red-800 text-sm">离群值</h5>
            </div>
            <p className="text-xs text-slate-600">
              马氏距离 {'>'} {distanceLevel}σ，在椭圆外部，可能是异常样本
            </p>
          </div>

          <div className="bg-green-50 rounded-xl p-4 border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-white"></div>
              <h5 className="font-bold text-green-800 text-sm">数据中心</h5>
            </div>
            <p className="text-xs text-slate-600">
              均值点μ，马氏距离为0，是数据分布的质心
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>✓</span>
              <span>马氏距离的优势</span>
            </h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>考虑特征间相关性（协方差）</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>尺度不变性（自动标准化）</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>适合多元高斯分布数据</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>sklearn: EllipticEnvelope</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>⚠️</span>
              <span>使用注意事项</span>
            </h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span>假设数据服从多元正态分布</span>
              </li>
              <li className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span>需要足够样本估计协方差矩阵</span>
              </li>
              <li className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span>对非正态分布可能失效</span>
              </li>
              <li className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span>参考《统计至简》第23章</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200">
          <div className="flex gap-3">
            <span className="text-orange-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-orange-800 mb-2">关键洞察</div>
              <div className="text-xs text-orange-700 space-y-1">
                <div>• <strong>椭圆形状：</strong>协方差矩阵决定椭圆的长短轴和旋转角度</div>
                <div>• <strong>置信区间：</strong>d=2的椭圆覆盖约95%的正常数据点</div>
                <div>• <strong>vs欧氏距离：</strong>马氏距离考虑了数据的协方差结构，更准确</div>
                <div>• <strong>卡方分布：</strong>d²服从自由度为p的卡方分布（p为特征数）</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
