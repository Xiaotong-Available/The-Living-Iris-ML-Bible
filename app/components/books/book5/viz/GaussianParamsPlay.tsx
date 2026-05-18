'use client';
import { useState, useMemo } from 'react';

// 高斯分布PDF
const gaussianPDF = (x: number, mu: number, sigma: number) => {
  const coeff = 1 / (sigma * Math.sqrt(2 * Math.PI));
  const exponent = -0.5 * Math.pow((x - mu) / sigma, 2);
  return coeff * Math.exp(exponent);
};

// 高斯分布CDF（使用误差函数近似）
const gaussianCDF = (x: number, mu: number, sigma: number) => {
  const z = (x - mu) / (sigma * Math.sqrt(2));
  // erf近似
  const erf = (x: number) => {
    const sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    const a1 = 0.254829592;
    const a2 = -0.284496736;
    const a3 = 1.421413741;
    const a4 = -1.453152027;
    const a5 = 1.061405429;
    const p = 0.3275911;
    const t = 1.0 / (1.0 + p * x);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return sign * y;
  };
  return 0.5 * (1 + erf(z));
};

export default function GaussianParamsPlay() {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [showMode, setShowMode] = useState<'pdf' | 'cdf'>('pdf');
  const [showAnnotations, setShowAnnotations] = useState(true);

  const width = 700, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = -6, xMax = 6;
  const yMin = 0, yMax = showMode === 'pdf' ? 0.6 : 1.1;
  
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // 生成曲线点
  const curvePoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    for (let x = xMin; x <= xMax; x += 0.05) {
      const y = showMode === 'pdf' 
        ? gaussianPDF(x, mu, sigma)
        : gaussianCDF(x, mu, sigma);
      points.push({ x, y });
    }
    return points;
  }, [mu, sigma, showMode]);

  // 计算关键点
  const maxPDF = gaussianPDF(mu, mu, sigma);
  const inflectionPoints = [mu - sigma, mu + sigma];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📊 一元高斯分布：μ 决定位置，σ 决定形状
        </h3>
        <p className="text-sm text-slate-500">探索期望值和标准差的影响</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">期望值 μ</h4>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.5"
              value={mu}
              onChange={(e) => setMu(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center text-sm font-mono text-blue-600 mt-2">
              μ = {mu.toFixed(1)}
            </div>
            <div className="text-xs text-slate-500 mt-2">
              决定分布的<strong>中心位置</strong>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">标准差 σ</h4>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.1"
              value={sigma}
              onChange={(e) => setSigma(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center text-sm font-mono text-purple-600 mt-2">
              σ = {sigma.toFixed(1)}
            </div>
            <div className="text-xs text-slate-500 mt-2">
              决定分布的<strong>形状</strong>（扁平 vs 瘦高）
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm space-y-2">
            <h4 className="font-bold text-slate-700 mb-3">显示模式</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={showMode === 'pdf'}
                onChange={() => setShowMode('pdf')}
                className="w-4 h-4 accent-blue-500"
              />
              <span className="text-sm">PDF（概率密度）</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={showMode === 'cdf'}
                onChange={() => setShowMode('cdf')}
                className="w-4 h-4 accent-green-500"
              />
              <span className="text-sm">CDF（累积概率）</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer mt-3">
              <input
                type="checkbox"
                checked={showAnnotations}
                onChange={(e) => setShowAnnotations(e.target.checked)}
                className="w-4 h-4 accent-indigo-500"
              />
              <span className="text-sm">显示标注</span>
            </label>
          </div>

          {showMode === 'pdf' && (
            <div className="bg-blue-100 rounded-lg p-4">
              <div className="text-sm font-medium text-blue-800 mb-2">PDF关键值</div>
              <div className="text-xs text-blue-700 space-y-1">
                <div>最大值: {maxPDF.toFixed(3)}</div>
                <div>位于 x = μ = {mu.toFixed(1)}</div>
                <div>拐点: μ ± σ</div>
                <div>= [{inflectionPoints[0].toFixed(1)}, {inflectionPoints[1].toFixed(1)}]</div>
              </div>
            </div>
          )}
        </div>

        {/* 右侧可视化 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showMode === 'pdf' ? '概率密度函数 (PDF)' : '累积分布函数 (CDF)'}
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-gauss" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
                <linearGradient id="grad-pdf" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-gauss)" />

              {/* PDF区域填充 */}
              {showMode === 'pdf' && (
                <path
                  d={`M ${scaleX(xMin)} ${scaleY(0)} ` +
                    curvePoints.map(p => `L ${scaleX(p.x)} ${scaleY(p.y)}`).join(' ') +
                    ` L ${scaleX(xMax)} ${scaleY(0)} Z`}
                  fill="url(#grad-pdf)"
                  opacity={0.3}
                />
              )}

              {/* 主曲线 */}
              <path
                d={curvePoints.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                ).join(' ')}
                fill="none"
                stroke={showMode === 'pdf' ? '#3b82f6' : '#10b981'}
                strokeWidth={3}
              />

              {/* 标注 */}
              {showAnnotations && (
                <>
                  {/* μ线 */}
                  <line
                    x1={scaleX(mu)}
                    y1={margin.top}
                    x2={scaleX(mu)}
                    y2={margin.top + chartH}
                    stroke="#ef4444"
                    strokeWidth={2}
                    strokeDasharray="4,4"
                  />
                  <text x={scaleX(mu)} y={margin.top - 10} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#ef4444">
                    μ = {mu.toFixed(1)}
                  </text>

                  {showMode === 'pdf' && (
                    <>
                      {/* μ±σ线 */}
                      {inflectionPoints.map((x, i) => (
                        <g key={i}>
                          <line
                            x1={scaleX(x)}
                            y1={margin.top}
                            x2={scaleX(x)}
                            y2={margin.top + chartH}
                            stroke="#8b5cf6"
                            strokeWidth={1.5}
                            strokeDasharray="2,2"
                            opacity={0.6}
                          />
                          <text 
                            x={scaleX(x)} 
                            y={margin.top + chartH + 15} 
                            textAnchor="middle" 
                            fontSize="10" 
                            fill="#8b5cf6"
                          >
                            {i === 0 ? 'μ-σ' : 'μ+σ'}
                          </text>
                        </g>
                      ))}

                      {/* 拐点标记 */}
                      {inflectionPoints.map((x, i) => {
                        const y = gaussianPDF(x, mu, sigma);
                        return (
                          <circle
                            key={`inflection-${i}`}
                            cx={scaleX(x)}
                            cy={scaleY(y)}
                            r={4}
                            fill="#8b5cf6"
                            stroke="white"
                            strokeWidth={2}
                          />
                        );
                      })}

                      {/* 最大值标记 */}
                      <circle
                        cx={scaleX(mu)}
                        cy={scaleY(maxPDF)}
                        r={5}
                        fill="#ef4444"
                        stroke="white"
                        strokeWidth={2}
                      />
                    </>
                  )}
                </>
              )}

              {/* 坐标轴 */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH}
                stroke="#374151" strokeWidth={2} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH}
                stroke="#374151" strokeWidth={2} />

              {/* X轴刻度 */}
              {[-6, -4, -2, 0, 2, 4, 6].map(v => (
                <g key={`x${v}`}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5}
                    stroke="#374151" />
                  <text x={scaleX(v)} y={margin.top + chartH + 20} textAnchor="middle" fontSize="11" fill="#64748b">
                    {v}
                  </text>
                </g>
              ))}

              {/* Y轴刻度 */}
              {showMode === 'pdf' 
                ? [0, 0.2, 0.4, 0.6].map(v => (
                    <g key={`y${v}`}>
                      <line x1={margin.left - 5} y1={scaleY(v)} x2={margin.left} y2={scaleY(v)} stroke="#374151" />
                      <text x={margin.left - 10} y={scaleY(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">
                        {v.toFixed(1)}
                      </text>
                    </g>
                  ))
                : [0, 0.5, 1.0].map(v => (
                    <g key={`y${v}`}>
                      <line x1={margin.left - 5} y1={scaleY(v)} x2={margin.left} y2={scaleY(v)} stroke="#374151" />
                      <text x={margin.left - 10} y={scaleY(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">
                        {v.toFixed(1)}
                      </text>
                    </g>
                  ))
              }

              {/* 轴标签 */}
              <text x={margin.left + chartW / 2} y={height - 10} textAnchor="middle" fontSize="14" fill="#374151">
                x
              </text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="14" fill="#374151"
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                {showMode === 'pdf' ? 'f(x)' : 'F(x)'}
              </text>
            </svg>
          </div>

          {/* 说明 */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-red-50 rounded-lg p-3">
              <div className="text-sm font-medium text-red-700 mb-1">━ μ（期望值）</div>
              <div className="text-xs text-red-600">
                分布的中心，决定曲线的<strong>位置</strong>
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-1">┅ μ±σ（拐点）</div>
              <div className="text-xs text-purple-600">
                PDF曲线凹凸性变化的点
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <strong className="text-blue-700">σ 越小：</strong>
            <ul className="list-disc list-inside mt-1 space-y-1 text-xs">
              <li>曲线越瘦高（尖峰）</li>
              <li>数据越集中</li>
              <li>不确定性越小</li>
            </ul>
          </div>
          <div>
            <strong className="text-purple-700">σ 越大：</strong>
            <ul className="list-disc list-inside mt-1 space-y-1 text-xs">
              <li>曲线越扁平</li>
              <li>数据越分散</li>
              <li>不确定性越大</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
