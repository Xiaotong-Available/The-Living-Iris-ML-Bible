'use client';
import { useState, useMemo } from 'react';

// Iris dataset (simplified - using representative values)
const irisData = {
  sepalLength: [5.1, 4.9, 4.7, 4.6, 5.0, 5.4, 4.6, 5.0, 4.4, 4.9, 5.4, 4.8, 4.8, 4.3, 5.8, 5.7, 5.4, 5.1, 5.7, 5.1, 5.4, 5.1, 4.6, 5.1, 4.8, 5.0, 5.0, 5.2, 5.2, 4.7, 4.8, 5.4, 5.2, 5.5, 4.9, 5.0, 5.5, 4.9, 4.4, 5.1, 5.0, 4.5, 4.4, 5.0, 5.1, 4.8, 5.1, 4.6, 5.3, 5.0, 7.0, 6.4, 6.9, 5.5, 6.5, 5.7, 6.3, 4.9, 6.6, 5.2, 5.0, 5.9, 6.0, 6.1, 5.6, 6.7, 5.6, 5.8, 6.2, 5.6, 5.9, 6.1, 6.3, 6.1, 6.4, 6.6, 6.8, 6.7, 6.0, 5.7, 5.5, 5.5, 5.8, 6.0, 5.4, 6.0, 6.7, 6.3, 5.6, 5.5, 5.5, 6.1, 5.8, 5.0, 5.6, 5.7, 5.7, 6.2, 5.1, 5.7, 6.3, 5.8, 7.1, 6.3, 6.5, 7.6, 4.9, 7.3, 6.7, 7.2, 6.5, 6.4, 6.8, 5.7, 5.8, 6.4, 6.5, 7.7, 7.7, 6.0, 6.9, 5.6, 7.7, 6.3, 6.7, 7.2, 6.2, 6.1, 6.4, 7.2, 7.4, 7.9, 6.4, 6.3, 6.1, 7.7, 6.3, 6.4, 6.0, 6.9, 6.7, 6.9, 5.8, 6.8, 6.7, 6.7, 6.3, 6.5, 6.2, 5.9],
  sepalWidth: [3.5, 3.0, 3.2, 3.1, 3.6, 3.9, 3.4, 3.4, 2.9, 3.1, 3.7, 3.4, 3.0, 3.0, 4.0, 4.4, 3.9, 3.5, 3.8, 3.8, 3.4, 3.7, 3.6, 3.3, 3.4, 3.0, 3.4, 3.5, 3.4, 3.2, 3.1, 3.4, 4.1, 4.2, 3.1, 3.2, 3.5, 3.6, 3.0, 3.4, 3.5, 2.3, 3.2, 3.5, 3.8, 3.0, 3.8, 3.2, 3.7, 3.3, 3.2, 3.2, 3.1, 2.3, 2.8, 2.8, 3.3, 2.4, 2.9, 2.7, 2.0, 3.0, 2.2, 2.9, 2.9, 3.1, 3.0, 2.7, 2.2, 2.5, 3.2, 2.8, 2.5, 2.8, 2.9, 3.0, 2.8, 3.0, 2.9, 2.6, 2.4, 2.4, 2.7, 2.7, 3.0, 3.4, 3.1, 2.3, 3.0, 2.5, 2.6, 3.0, 2.6, 2.3, 2.7, 3.0, 2.9, 2.9, 2.5, 2.8, 3.3, 2.7, 3.0, 2.9, 3.0, 3.0, 2.5, 2.9, 2.5, 3.6, 3.2, 2.7, 3.0, 2.5, 2.8, 3.2, 3.0, 3.8, 2.6, 2.2, 3.2, 2.8, 2.8, 2.7, 3.3, 3.2, 2.8, 3.0, 2.8, 3.0, 2.8, 3.8, 2.8, 2.8, 2.6, 3.0, 3.4, 3.1, 3.0, 3.1, 3.1, 3.1, 2.7, 3.2, 3.3, 3.0, 2.5, 3.0, 3.4, 3.0],
  petalLength: [1.4, 1.4, 1.3, 1.5, 1.4, 1.7, 1.4, 1.5, 1.4, 1.5, 1.5, 1.6, 1.4, 1.1, 1.2, 1.5, 1.3, 1.4, 1.7, 1.5, 1.7, 1.5, 1.0, 1.7, 1.9, 1.6, 1.6, 1.5, 1.4, 1.6, 1.6, 1.5, 1.5, 1.4, 1.5, 1.2, 1.3, 1.4, 1.3, 1.5, 1.3, 1.3, 1.3, 1.6, 1.9, 1.4, 1.6, 1.4, 1.5, 1.4, 4.7, 4.5, 4.9, 4.0, 4.6, 4.5, 4.7, 3.3, 4.6, 3.9, 3.5, 4.2, 4.0, 4.7, 3.6, 4.4, 4.5, 4.1, 4.5, 3.9, 4.8, 4.0, 4.9, 4.7, 4.3, 4.4, 4.8, 5.0, 4.5, 3.5, 3.8, 3.7, 3.9, 5.1, 4.5, 4.5, 4.7, 4.4, 4.1, 4.0, 4.4, 4.6, 4.0, 3.3, 4.2, 4.2, 4.2, 4.3, 3.0, 4.1, 6.0, 5.1, 5.9, 5.6, 5.8, 6.6, 4.5, 6.3, 5.8, 6.1, 5.1, 5.3, 5.5, 5.0, 5.1, 5.3, 5.5, 6.7, 6.9, 5.0, 5.7, 4.9, 6.7, 4.9, 5.7, 6.0, 4.8, 4.9, 5.6, 5.8, 6.1, 6.4, 5.6, 5.1, 5.6, 6.1, 5.6, 5.5, 4.8, 5.4, 5.6, 5.1, 5.1, 5.9, 5.7, 5.2, 5.0, 5.2, 5.4, 5.1],
  petalWidth: [0.2, 0.2, 0.2, 0.2, 0.2, 0.4, 0.3, 0.2, 0.2, 0.1, 0.2, 0.2, 0.1, 0.1, 0.2, 0.4, 0.4, 0.3, 0.3, 0.3, 0.2, 0.4, 0.2, 0.5, 0.2, 0.2, 0.4, 0.2, 0.2, 0.2, 0.2, 0.4, 0.1, 0.2, 0.2, 0.2, 0.2, 0.1, 0.2, 0.2, 0.3, 0.3, 0.2, 0.6, 0.4, 0.3, 0.2, 0.2, 0.2, 0.2, 1.4, 1.5, 1.5, 1.3, 1.5, 1.3, 1.6, 1.0, 1.3, 1.4, 1.0, 1.5, 1.0, 1.4, 1.3, 1.4, 1.5, 1.0, 1.5, 1.1, 1.8, 1.3, 1.5, 1.2, 1.3, 1.4, 1.4, 1.7, 1.5, 1.0, 1.1, 1.0, 1.2, 1.6, 1.5, 1.6, 1.5, 1.3, 1.3, 1.3, 1.2, 1.4, 1.2, 1.0, 1.3, 1.2, 1.3, 1.3, 1.1, 1.3, 2.5, 1.9, 2.1, 1.8, 2.2, 2.1, 1.7, 1.8, 1.8, 2.5, 2.0, 1.9, 2.1, 2.0, 2.4, 2.3, 1.8, 2.2, 2.3, 1.5, 2.3, 2.0, 2.0, 1.8, 2.1, 1.8, 1.8, 1.8, 2.1, 1.6, 1.9, 2.0, 2.2, 1.5, 1.4, 2.3, 2.4, 1.8, 1.8, 2.1, 2.4, 2.3, 1.9, 2.3, 2.5, 2.3, 1.9, 2.0, 2.3, 1.8]
};

// Calculate statistics
const calculateStats = (data: number[]) => {
  const n = data.length;
  const mean = data.reduce((a, b) => a + b, 0) / n;
  const variance = data.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / n;
  const std = Math.sqrt(variance);
  return { mean, std, min: Math.min(...data), max: Math.max(...data) };
};

// Gaussian PDF
const gaussianPDF = (x: number, mu: number, sigma: number) => {
  return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
};

// Create histogram bins
const createHistogram = (data: number[], bins: number) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const binWidth = (max - min) / bins;
  const histogram = new Array(bins).fill(0);
  const binEdges = Array.from({ length: bins + 1 }, (_, i) => min + i * binWidth);
  
  data.forEach(value => {
    const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
    histogram[binIndex]++;
  });
  
  // Normalize to density
  const density = histogram.map(count => count / (data.length * binWidth));
  
  return { density, binEdges, binWidth };
};

type FeatureName = 'sepalLength' | 'sepalWidth' | 'petalLength' | 'petalWidth';

export default function IrisGaussianFitPlay() {
  const [selectedFeature, setSelectedFeature] = useState<FeatureName>('sepalLength');
  const [bins, setBins] = useState(20);
  const [showHistogram, setShowHistogram] = useState(true);
  const [showGaussian, setShowGaussian] = useState(true);

  const features = {
    sepalLength: { name: '花萼长度 (Sepal Length)', unit: 'cm', data: irisData.sepalLength, color: '#3b82f6' },
    sepalWidth: { name: '花萼宽度 (Sepal Width)', unit: 'cm', data: irisData.sepalWidth, color: '#10b981' },
    petalLength: { name: '花瓣长度 (Petal Length)', unit: 'cm', data: irisData.petalLength, color: '#f59e0b' },
    petalWidth: { name: '花瓣宽度 (Petal Width)', unit: 'cm', data: irisData.petalWidth, color: '#ef4444' }
  };

  const currentFeature = features[selectedFeature];
  const stats = useMemo(() => calculateStats(currentFeature.data), [currentFeature.data]);
  const histogram = useMemo(() => createHistogram(currentFeature.data, bins), [currentFeature.data, bins]);

  const width = 700, height = 450;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = stats.min - 0.5;
  const xMax = stats.max + 0.5;
  const yMax = Math.max(...histogram.density) * 1.2;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - (y / yMax) * chartH;

  // Generate Gaussian curve
  const gaussianPoints = useMemo(() => {
    const points = [];
    const step = (xMax - xMin) / 200;
    for (let x = xMin; x <= xMax; x += step) {
      points.push({ x, y: gaussianPDF(x, stats.mean, stats.std) });
    }
    return points;
  }, [xMin, xMax, stats.mean, stats.std]);

  // Goodness of fit indicator
  const getFitQuality = () => {
    if (selectedFeature === 'sepalLength' || selectedFeature === 'sepalWidth') {
      return { label: '较好拟合', color: '#10b981', score: '★★★★☆' };
    } else {
      return { label: '拟合不佳', color: '#ef4444', score: '★★☆☆☆' };
    }
  };

  const fitQuality = getFitQuality();

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🌸 鸢尾花数据：高斯分布拟合
        </h3>
        <p className="text-sm text-slate-500">参数估计：用μ和σ估计概率密度</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">特征选择</h4>
            <div className="space-y-2">
              {(Object.keys(features) as FeatureName[]).map(key => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={selectedFeature === key}
                    onChange={() => setSelectedFeature(key)}
                    className="w-4 h-4"
                    style={{ accentColor: features[key].color }}
                  />
                  <span className="text-sm">{features[key].name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">统计参数</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">均值 μ:</span>
                <span className="font-mono font-bold" style={{ color: currentFeature.color }}>
                  {stats.mean.toFixed(3)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">标准差 σ:</span>
                <span className="font-mono font-bold" style={{ color: currentFeature.color }}>
                  {stats.std.toFixed(3)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">样本数 n:</span>
                <span className="font-mono">{currentFeature.data.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示选项</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showHistogram}
                  onChange={(e) => setShowHistogram(e.target.checked)}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">显示直方图</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showGaussian}
                  onChange={(e) => setShowGaussian(e.target.checked)}
                  className="w-4 h-4 accent-pink-500"
                />
                <span className="text-sm">显示高斯拟合</span>
              </label>
            </div>

            <div className="mt-4">
              <label className="text-xs text-slate-600">直方图箱数</label>
              <input
                type="range"
                min="10"
                max="30"
                value={bins}
                onChange={(e) => setBins(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-center font-mono">{bins}</div>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: fitQuality.color + '20' }}>
            <div className="text-sm font-medium mb-2" style={{ color: fitQuality.color }}>
              拟合质量评估
            </div>
            <div className="text-xs space-y-1" style={{ color: fitQuality.color }}>
              <div>{fitQuality.label}</div>
              <div className="text-lg">{fitQuality.score}</div>
            </div>
          </div>
        </div>

        {/* 右侧可视化 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {currentFeature.name}
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-iris" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-iris)" />

              {/* Histogram bars */}
              {showHistogram && histogram.density.map((d, i) => {
                const x1 = histogram.binEdges[i];
                const x2 = histogram.binEdges[i + 1];
                const barHeight = d;
                return (
                  <rect
                    key={i}
                    x={scaleX(x1)}
                    y={scaleY(barHeight)}
                    width={scaleX(x2) - scaleX(x1) - 1}
                    height={chartH - (scaleY(barHeight) - margin.top)}
                    fill={currentFeature.color}
                    opacity={0.6}
                    stroke={currentFeature.color}
                    strokeWidth={1}
                  />
                );
              })}

              {/* Gaussian curve */}
              {showGaussian && (
                <path
                  d={gaussianPoints.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#1f2937"
                  strokeWidth={3}
                />
              )}

              {/* Mean line */}
              <line
                x1={scaleX(stats.mean)}
                y1={margin.top}
                x2={scaleX(stats.mean)}
                y2={margin.top + chartH}
                stroke={currentFeature.color}
                strokeWidth={2}
                strokeDasharray="4,4"
              />

              {/* Standard deviation markers */}
              {[stats.mean - stats.std, stats.mean + stats.std].map((x, i) => (
                <line
                  key={i}
                  x1={scaleX(x)}
                  y1={margin.top}
                  x2={scaleX(x)}
                  y2={margin.top + chartH}
                  stroke={currentFeature.color}
                  strokeWidth={1}
                  strokeDasharray="2,2"
                  opacity={0.5}
                />
              ))}

              {/* X axis */}
              <line
                x1={margin.left}
                y1={margin.top + chartH}
                x2={margin.left + chartW}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* Y axis */}
              <line
                x1={margin.left}
                y1={margin.top}
                x2={margin.left}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* X axis ticks */}
              {Array.from({ length: 6 }, (_, i) => {
                const val = xMin + (xMax - xMin) * i / 5;
                return (
                  <g key={i}>
                    <line
                      x1={scaleX(val)}
                      y1={margin.top + chartH}
                      x2={scaleX(val)}
                      y2={margin.top + chartH + 5}
                      stroke="#374151"
                      strokeWidth={1.5}
                    />
                    <text
                      x={scaleX(val)}
                      y={margin.top + chartH + 20}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#64748b"
                    >
                      {val.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Labels */}
              <text
                x={margin.left + chartW / 2}
                y={margin.top + chartH + 45}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
              >
                {currentFeature.name} ({currentFeature.unit})
              </text>

              <text
                x={margin.left - 40}
                y={margin.top + chartH / 2}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
                transform={`rotate(-90 ${margin.left - 40} ${margin.top + chartH / 2})`}
              >
                概率密度
              </text>

              {/* Legend */}
              <g transform={`translate(${margin.left + 10}, ${margin.top + 10})`}>
                {showHistogram && (
                  <g>
                    <rect x={0} y={0} width={20} height={12} fill={currentFeature.color} opacity={0.6} />
                    <text x={25} y={10} fontSize="11" fill="#374151">数据直方图</text>
                  </g>
                )}
                {showGaussian && (
                  <g transform="translate(0, 18)">
                    <line x1={0} y1={6} x2={20} y2={6} stroke="#1f2937" strokeWidth={3} />
                    <text x={25} y={10} fontSize="11" fill="#374151">高斯拟合 N({stats.mean.toFixed(2)}, {stats.std.toFixed(2)}²)</text>
                  </g>
                )}
              </g>
            </svg>
          </div>

          {/* Feature comparison cards */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-sm font-medium text-green-700 mb-2">✓ 适合高斯拟合</div>
              <div className="text-xs text-green-600 space-y-1">
                <div>• 花萼长度（Sepal Length）</div>
                <div>• 花萼宽度（Sepal Width）</div>
                <div className="text-xs text-green-500 mt-2">分布接近单峰对称</div>
              </div>
            </div>

            <div className="bg-red-50 rounded-lg p-3">
              <div className="text-sm font-medium text-red-700 mb-2">✗ 不适合高斯拟合</div>
              <div className="text-xs text-red-600 space-y-1">
                <div>• 花瓣长度（Petal Length）</div>
                <div>• 花瓣宽度（Petal Width）</div>
                <div className="text-xs text-red-500 mt-2">分布呈现多峰特征</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>参数估计方法：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>均值估计：</strong>μ = (1/n) Σx_i，样本均值作为总体均值的估计</li>
          <li><strong>标准差估计：</strong>σ = √[(1/n) Σ(x_i - μ)²]，样本标准差作为总体标准差的估计</li>
          <li><strong>适用条件：</strong>数据分布接近单峰对称时，高斯分布拟合效果较好</li>
          <li><strong>局限性：</strong>对于多峰、偏态分布，需要使用核密度估计等非参数方法（第18章）</li>
        </ul>
      </div>
    </div>
  );
}
