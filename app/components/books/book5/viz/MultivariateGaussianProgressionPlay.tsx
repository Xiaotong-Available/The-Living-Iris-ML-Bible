'use client';
import { useState } from 'react';

export default function MultivariateGaussianProgressionPlay() {
  const [dimension, setDimension] = useState<1 | 2 | 3>(2);
  const [rho, setRho] = useState(0.7071); // Default: 45 degrees

  const width = 400, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const correlationPresets = [
    { angle: 0, rho: 1, label: '0°', disabled: true },
    { angle: 30, rho: 0.8660, label: '30°' },
    { angle: 45, rho: 0.7071, label: '45°' },
    { angle: 60, rho: 0.5, label: '60°' },
    { angle: 90, rho: 0, label: '90°' },
    { angle: 120, rho: -0.5, label: '120°' },
    { angle: 135, rho: -0.7071, label: '135°' },
    { angle: 150, rho: -0.8660, label: '150°' },
    { angle: 180, rho: -1, label: '180°', disabled: true }
  ];

  // Generate 1D Gaussian curve
  const generate1DGaussian = () => {
    const points = [];
    const numPoints = 200;
    for (let i = 0; i <= numPoints; i++) {
      const x = -4 + (8 * i) / numPoints;
      const y = (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * x * x);
      points.push({ x, y });
    }
    return points;
  };

  // Generate 2D Gaussian ellipse
  const generate2DEllipse = (rho: number, level: number = 1) => {
    const points = [];
    const numPoints = 100;
    const det = 1 - rho * rho;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      const a = level / Math.sqrt(det);
      const b = level / Math.sqrt(det);
      
      const rotAngle = Math.atan2(2 * rho, 0) / 2;
      
      const xLocal = a * Math.cos(angle);
      const yLocal = b * Math.sin(angle);
      
      const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
      const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
      
      points.push({ x: xRot, y: yRot });
    }
    
    return points;
  };

  const scale1DX = (x: number) => margin.left + ((x + 4) / 8) * chartW;
  const scale1DY = (y: number) => margin.top + chartH - (y * chartH * 2);

  const scale2D = (val: number, range: number = 3) => {
    return margin.left + chartW / 2 + (val / range) * (chartW / 2);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📊 从一元到多元高斯分布
        </h3>
        <p className="text-sm text-slate-500">Progression from Univariate to Multivariate Gaussian</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">选择维度</h4>
            <div className="space-y-2">
              <button
                onClick={() => setDimension(1)}
                className={`w-full px-3 py-2 rounded text-sm ${
                  dimension === 1 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                一元 (D=1)
              </button>
              <button
                onClick={() => setDimension(2)}
                className={`w-full px-3 py-2 rounded text-sm ${
                  dimension === 2 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                二元 (D=2)
              </button>
              <button
                onClick={() => setDimension(3)}
                className={`w-full px-3 py-2 rounded text-sm ${
                  dimension === 3 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                三元 (D=3)
              </button>
            </div>
          </div>

          {dimension === 2 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">相关系数 ρ</h4>
              <div className="space-y-2">
                {correlationPresets.map((preset) => (
                  <button
                    key={preset.angle}
                    onClick={() => !preset.disabled && setRho(preset.rho)}
                    disabled={preset.disabled}
                    className={`w-full px-2 py-1 rounded text-xs ${
                      Math.abs(rho - preset.rho) < 0.01
                        ? 'bg-blue-500 text-white font-semibold'
                        : preset.disabled
                        ? 'bg-slate-50 text-slate-300 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    θ={preset.label}, ρ={preset.rho.toFixed(4)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-1">
              <div><strong>说明：</strong></div>
              {dimension === 1 && <div>一元高斯：钟形曲线</div>}
              {dimension === 2 && <div>二元高斯：椭圆等高线</div>}
              {dimension === 3 && <div>三元高斯：椭球结构</div>}
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {dimension === 1 && 'f(x) = (1/√(2π)) · exp(-x²/2)'}
              {dimension === 2 && `f(x₁, x₂) with ρ = ${rho.toFixed(4)}`}
              {dimension === 3 && 'f(x₁, x₂, x₃) - 椭球切片'}
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-mvg" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              {/* Grid */}
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-mvg)" />

              {/* Dimension 1: 1D Gaussian */}
              {dimension === 1 && (
                <g>
                  <path
                    d={generate1DGaussian().map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${scale1DX(p.x)} ${scale1DY(p.y)}`
                    ).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                  <line
                    x1={scale1DX(-1)}
                    y1={margin.top}
                    x2={scale1DX(-1)}
                    y2={margin.top + chartH}
                    stroke="#ef4444"
                    strokeWidth={1}
                    strokeDasharray="4,4"
                  />
                  <line
                    x1={scale1DX(1)}
                    y1={margin.top}
                    x2={scale1DX(1)}
                    y2={margin.top + chartH}
                    stroke="#ef4444"
                    strokeWidth={1}
                    strokeDasharray="4,4"
                  />
                  <text x={scale1DX(-1)} y={margin.top + chartH + 15} textAnchor="middle" fontSize="10" fill="#ef4444">
                    μ-σ
                  </text>
                  <text x={scale1DX(1)} y={margin.top + chartH + 15} textAnchor="middle" fontSize="10" fill="#ef4444">
                    μ+σ
                  </text>
                </g>
              )}

              {/* Dimension 2: 2D Gaussian Ellipse */}
              {dimension === 2 && (
                <g>
                  {[1, 2, 3].map(level => (
                    <path
                      key={level}
                      d={generate2DEllipse(rho, level).map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(p.y)}`
                      ).join(' ') + ' Z'}
                      fill="none"
                      stroke={level === 1 ? '#3b82f6' : '#94a3b8'}
                      strokeWidth={level === 1 ? 2 : 1}
                      opacity={level === 1 ? 1 : 0.5}
                    />
                  ))}
                  <circle
                    cx={scale2D(0)}
                    cy={scale2D(0)}
                    r={4}
                    fill="#ef4444"
                    stroke="white"
                    strokeWidth={2}
                  />
                  {rho === 0 && (
                    <>
                      <rect
                        x={scale2D(-1)}
                        y={scale2D(-1)}
                        width={scale2D(1) - scale2D(-1)}
                        height={scale2D(1) - scale2D(-1)}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth={1.5}
                        strokeDasharray="5,5"
                      />
                    </>
                  )}
                </g>
              )}

              {/* Dimension 3: 3D Gaussian Slices */}
              {dimension === 3 && (
                <g>
                  {[-1, -0.5, 0, 0.5, 1].map((z, idx) => {
                    const radius = 50 * Math.exp(-0.5 * z * z);
                    const cx = margin.left + chartW / 2;
                    const cy = margin.top + chartH / 2 - z * 60;
                    return (
                      <g key={idx}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={radius}
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth={1.5}
                          opacity={0.6}
                        />
                        <text x={cx + radius + 10} y={cy + 4} fontSize="10" fill="#64748b">
                          x₃={z.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}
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

              {/* Labels */}
              <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold">
                {dimension === 1 ? 'x' : dimension === 2 ? 'x₁' : 'x₁'}
              </text>
              {dimension >= 2 && (
                <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold"
                  transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>
                  {dimension === 2 ? 'x₂' : 'x₂'}
                </text>
              )}
            </svg>
          </div>

          {/* Matrix notation */}
          <div className="mt-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border-2 border-purple-300">
            <div className="text-sm font-medium text-purple-800 mb-2">矩阵表示</div>
            <div className="text-xs text-purple-700 font-mono bg-white rounded p-3 space-y-2">
              {dimension === 1 && (
                <>
                  <div>f(x) = (1/√(2πσ²)) · exp(-(x-μ)²/(2σ²))</div>
                  <div className="mt-2 text-purple-600">参数数量: 2个 (μ, σ)</div>
                </>
              )}
              {dimension === 2 && (
                <>
                  <div>f(x) = (1/(2π|Σ|^(1/2))) · exp(-½(x-μ)ᵀΣ⁻¹(x-μ))</div>
                  <div className="mt-2">
                    μ = [μ₁, μ₂]ᵀ
                  </div>
                  <div>
                    Σ = [σ₁²,  ρσ₁σ₂]<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;[ρσ₁σ₂, σ₂²]
                  </div>
                  <div className="mt-2 text-purple-600">参数数量: 5个 (μ₁, μ₂, σ₁, σ₂, ρ)</div>
                </>
              )}
              {dimension === 3 && (
                <>
                  <div>f(x) = (1/((2π)^(3/2)|Σ|^(1/2))) · exp(-½(x-μ)ᵀΣ⁻¹(x-μ))</div>
                  <div className="mt-2">
                    μ = [μ₁, μ₂, μ₃]ᵀ
                  </div>
                  <div>
                    Σ = 3×3 对称矩阵
                  </div>
                  <div className="mt-2 text-purple-600">参数数量: 9个 (3个μ + 6个Σ独立元素)</div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>维度越高，代数表达式越复杂</strong> — 三元以上无法手写展开</li>
          <li><strong>矩阵表示统一简洁</strong> — 无论多少维，公式形式相同</li>
          <li><strong>几何形态</strong>: 1D钟形 → 2D椭圆 → 3D椭球 → D维超椭球</li>
          <li><strong>参数增长</strong>: D维需要 D + D(D+1)/2 个参数 (质心 + 协方差矩阵)</li>
          <li><strong>ρ=±1时奇异</strong> — 协方差矩阵不可逆，PDF无定义</li>
        </ul>
      </div>
    </div>
  );
}
