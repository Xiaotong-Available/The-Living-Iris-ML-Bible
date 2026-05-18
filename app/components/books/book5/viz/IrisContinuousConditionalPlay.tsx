'use client';
import { useState, useMemo } from 'react';

// 简化的鸢尾花数据（连续）
const irisData = [
  // Setosa samples
  { x1: 5.1, x2: 3.5, species: 0 }, { x1: 4.9, x2: 3.0, species: 0 },
  { x1: 4.7, x2: 3.2, species: 0 }, { x1: 4.6, x2: 3.1, species: 0 },
  { x1: 5.0, x2: 3.6, species: 0 }, { x1: 5.4, x2: 3.9, species: 0 },
  { x1: 4.6, x2: 3.4, species: 0 }, { x1: 5.0, x2: 3.4, species: 0 },
  { x1: 4.4, x2: 2.9, species: 0 }, { x1: 4.9, x2: 3.1, species: 0 },
  { x1: 5.4, x2: 3.7, species: 0 }, { x1: 4.8, x2: 3.4, species: 0 },
  { x1: 4.8, x2: 3.0, species: 0 }, { x1: 4.3, x2: 3.0, species: 0 },
  { x1: 5.8, x2: 4.0, species: 0 }, { x1: 5.7, x2: 4.4, species: 0 },
  // Versicolor samples
  { x1: 7.0, x2: 3.2, species: 1 }, { x1: 6.4, x2: 3.2, species: 1 },
  { x1: 6.9, x2: 3.1, species: 1 }, { x1: 5.5, x2: 2.3, species: 1 },
  { x1: 6.5, x2: 2.8, species: 1 }, { x1: 5.7, x2: 2.8, species: 1 },
  { x1: 6.3, x2: 3.3, species: 1 }, { x1: 4.9, x2: 2.4, species: 1 },
  { x1: 6.6, x2: 2.9, species: 1 }, { x1: 5.2, x2: 2.7, species: 1 },
  { x1: 5.0, x2: 2.0, species: 1 }, { x1: 5.9, x2: 3.0, species: 1 },
  { x1: 6.0, x2: 2.2, species: 1 }, { x1: 6.1, x2: 2.9, species: 1 },
  { x1: 5.6, x2: 2.9, species: 1 }, { x1: 6.7, x2: 3.1, species: 1 },
  // Virginica samples
  { x1: 6.3, x2: 3.3, species: 2 }, { x1: 5.8, x2: 2.7, species: 2 },
  { x1: 7.1, x2: 3.0, species: 2 }, { x1: 6.3, x2: 2.9, species: 2 },
  { x1: 6.5, x2: 3.0, species: 2 }, { x1: 7.6, x2: 3.0, species: 2 },
  { x1: 4.9, x2: 2.5, species: 2 }, { x1: 7.3, x2: 2.9, species: 2 },
  { x1: 6.7, x2: 2.5, species: 2 }, { x1: 7.2, x2: 3.6, species: 2 },
  { x1: 6.5, x2: 3.2, species: 2 }, { x1: 6.4, x2: 2.7, species: 2 },
  { x1: 6.8, x2: 3.0, species: 2 }, { x1: 5.7, x2: 2.5, species: 2 },
  { x1: 5.8, x2: 2.8, species: 2 }, { x1: 6.4, x2: 3.2, species: 2 },
];

const speciesNames = ['Setosa (C₁)', 'Versicolor (C₂)', 'Virginica (C₃)'];
const speciesColors = ['#ef4444', '#3b82f6', '#10b981'];

// 核密度估计（简化版高斯核）
const gaussianKernel = (x: number, xi: number, bandwidth: number) => {
  const u = (x - xi) / bandwidth;
  return Math.exp(-0.5 * u * u) / (bandwidth * Math.sqrt(2 * Math.PI));
};

// 条件期望和条件标准差估计（局部加权）
const computeConditionalStats = (
  data: typeof irisData,
  xVal: number,
  direction: 'x2givenx1' | 'x1givenx2',
  bandwidth: number
) => {
  const weights = data.map(d => {
    const xi = direction === 'x2givenx1' ? d.x1 : d.x2;
    return gaussianKernel(xVal, xi, bandwidth);
  });
  
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  
  if (totalWeight < 0.001) return { mean: 0, std: 0 };
  
  const yi = data.map((d, i) => ({
    y: direction === 'x2givenx1' ? d.x2 : d.x1,
    w: weights[i] / totalWeight
  }));
  
  const mean = yi.reduce((sum, {y, w}) => sum + y * w, 0);
  const variance = yi.reduce((sum, {y, w}) => sum + w * (y - mean) * (y - mean), 0);
  const std = Math.sqrt(variance);
  
  return { mean, std };
};

export default function IrisContinuousConditionalPlay() {
  const [direction, setDirection] = useState<'x2givenx1' | 'x1givenx2'>('x2givenx1');
  const [showSpecies, setShowSpecies] = useState(false);
  const [showBandwidth1, setShowBandwidth1] = useState(true);
  const [showBandwidth2, setShowBandwidth2] = useState(false);
  const [bandwidth] = useState(0.5);

  const width = 600, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = 4, xMax = 8;
  const yMin = 1.5, yMax = 4.5;
  
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // 条件期望曲线
  const regressionCurve = useMemo(() => {
    const points: { x: number; mean: number; std: number }[] = [];
    const step = 0.2;
    for (let x = xMin; x <= xMax; x += step) {
      const stats = computeConditionalStats(irisData, x, direction, bandwidth);
      points.push({ x, mean: stats.mean, std: stats.std });
    }
    return points;
  }, [direction, bandwidth]);

  const xLabel = direction === 'x2givenx1' ? 'Sepal length (X₁), cm' : 'Sepal width (X₂), cm';
  const yLabel = direction === 'x2givenx1' ? 'Sepal width (X₂), cm' : 'Sepal length (X₁), cm';
  const condLabel = direction === 'x2givenx1' ? 'E(X₂|X₁)' : 'E(X₁|X₂)';

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🌸 连续鸢尾花数据：条件期望与带宽</h3>
        <p className="text-sm text-slate-500">回归曲线 = 条件期望</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">条件方向</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={direction === 'x2givenx1'}
                  onChange={() => setDirection('x2givenx1')}
                  className="w-4 h-4 accent-emerald-500"
                />
                <span className="text-sm">X₂ | X₁（宽度|长度）</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={direction === 'x1givenx2'}
                  onChange={() => setDirection('x1givenx2')}
                  className="w-4 h-4 accent-teal-500"
                />
                <span className="text-sm">X₁ | X₂（长度|宽度）</span>
              </label>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showSpecies}
                onChange={(e) => setShowSpecies(e.target.checked)}
                className="w-4 h-4 accent-emerald-500"
              />
              <span className="text-sm">按品种分层</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showBandwidth1}
                onChange={(e) => setShowBandwidth1(e.target.checked)}
                className="w-4 h-4 accent-blue-500"
              />
              <span className="text-sm">显示 ± σ 带宽</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showBandwidth2}
                onChange={(e) => setShowBandwidth2(e.target.checked)}
                className="w-4 h-4 accent-violet-500"
              />
              <span className="text-sm">显示 ± 2σ 带宽</span>
            </label>
          </div>

          <div className="bg-emerald-100 rounded-lg p-4">
            <div className="text-sm font-medium text-emerald-800 mb-2">条件期望 = 回归</div>
            <div className="text-xs text-emerald-700">
              黑色曲线就是"回归曲线"，表示给定条件下的最佳预测。
              带宽表示预测的不确定性。
            </div>
          </div>
        </div>

        {/* 右侧可视化 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {condLabel} 条件期望与带宽可视化
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-iris-cont" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-iris-cont)" />

              {/* 带宽 ± 2σ */}
              {showBandwidth2 && (
                <>
                  <path
                    d={regressionCurve.map((p, i) => {
                      const px = direction === 'x2givenx1' ? p.x : p.mean + 2 * p.std;
                      const py = direction === 'x2givenx1' ? p.mean + 2 * p.std : p.x;
                      return `${i === 0 ? 'M' : 'L'} ${scaleX(px)} ${scaleY(py)}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth={1.5}
                    strokeDasharray="4,2"
                    opacity={0.5}
                  />
                  <path
                    d={regressionCurve.map((p, i) => {
                      const px = direction === 'x2givenx1' ? p.x : p.mean - 2 * p.std;
                      const py = direction === 'x2givenx1' ? p.mean - 2 * p.std : p.x;
                      return `${i === 0 ? 'M' : 'L'} ${scaleX(px)} ${scaleY(py)}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth={1.5}
                    strokeDasharray="4,2"
                    opacity={0.5}
                  />
                </>
              )}

              {/* 带宽 ± σ */}
              {showBandwidth1 && (
                <>
                  <path
                    d={regressionCurve.map((p, i) => {
                      const px = direction === 'x2givenx1' ? p.x : p.mean + p.std;
                      const py = direction === 'x2givenx1' ? p.mean + p.std : p.x;
                      return `${i === 0 ? 'M' : 'L'} ${scaleX(px)} ${scaleY(py)}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    strokeDasharray="4,2"
                    opacity={0.7}
                  />
                  <path
                    d={regressionCurve.map((p, i) => {
                      const px = direction === 'x2givenx1' ? p.x : p.mean - p.std;
                      const py = direction === 'x2givenx1' ? p.mean - p.std : p.x;
                      return `${i === 0 ? 'M' : 'L'} ${scaleX(px)} ${scaleY(py)}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    strokeDasharray="4,2"
                    opacity={0.7}
                  />
                </>
              )}

              {/* 条件期望曲线（回归曲线） */}
              <path
                d={regressionCurve.map((p, i) => {
                  const px = direction === 'x2givenx1' ? p.x : p.mean;
                  const py = direction === 'x2givenx1' ? p.mean : p.x;
                  return `${i === 0 ? 'M' : 'L'} ${scaleX(px)} ${scaleY(py)}`;
                }).join(' ')}
                fill="none"
                stroke="#1f2937"
                strokeWidth={3}
              />

              {/* 散点 */}
              {irisData.map((d, i) => {
                const px = direction === 'x2givenx1' ? d.x1 : d.x2;
                const py = direction === 'x2givenx1' ? d.x2 : d.x1;
                return (
                  <circle
                    key={i}
                    cx={scaleX(px)}
                    cy={scaleY(py)}
                    r={3.5}
                    fill={showSpecies ? speciesColors[d.species] : '#94a3b8'}
                    opacity={0.6}
                    stroke="white"
                    strokeWidth={0.5}
                  />
                );
              })}

              {/* 坐标轴 */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH}
                stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH}
                stroke="#64748b" strokeWidth={1.5} />

              {/* X轴刻度 */}
              {[4, 5, 6, 7, 8].map(v => (
                <g key={`x${v}`}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5}
                    stroke="#64748b" />
                  <text x={scaleX(v)} y={margin.top + chartH + 18} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                </g>
              ))}

              {/* Y轴刻度 */}
              {[2, 3, 4].map(v => (
                <g key={`y${v}`}>
                  <line x1={margin.left - 5} y1={scaleY(v)} x2={margin.left} y2={scaleY(v)} stroke="#64748b" />
                  <text x={margin.left - 10} y={scaleY(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                </g>
              ))}

              {/* 轴标签 */}
              <text x={margin.left + chartW / 2} y={height - 8} textAnchor="middle" fontSize="12" fill="#374151">
                {xLabel}
              </text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="12" fill="#374151"
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                {yLabel}
              </text>

              {/* 图例 */}
              {showSpecies && (
                <g transform={`translate(${margin.left + 10}, ${margin.top + 10})`}>
                  <rect x={0} y={0} width={120} height={70} fill="white" opacity={0.9} rx={4} />
                  {speciesNames.map((name, i) => (
                    <g key={i} transform={`translate(10, ${15 + i * 20})`}>
                      <circle cx={5} cy={0} r={4} fill={speciesColors[i]} />
                      <text x={15} y={4} fontSize="10" fill="#374151">{name}</text>
                    </g>
                  ))}
                </g>
              )}
            </svg>
          </div>

          {/* 说明 */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="bg-slate-100 rounded-lg p-3">
              <div className="text-sm font-medium text-slate-700 mb-1">━ 黑色实线</div>
              <div className="text-xs text-slate-600">
                条件期望（回归曲线）
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm font-medium text-blue-700 mb-1">┅ 蓝色虚线</div>
              <div className="text-xs text-blue-600">
                ± σ 带宽
              </div>
            </div>
            <div className="bg-violet-50 rounded-lg p-3">
              <div className="text-sm font-medium text-violet-700 mb-1">┅ 紫色虚线</div>
              <div className="text-xs text-violet-600">
                ± 2σ 带宽
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>带宽随条件变化而变化，说明不同条件下的不确定性不同</li>
          <li>X₁ ≈ 7 cm 处带宽较窄，说明该处预测较准确</li>
          <li>X₁ ≈ 5.5 cm 处带宽较宽，说明该处散点分散，预测不确定性大</li>
        </ul>
      </div>
    </div>
  );
}
