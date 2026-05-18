'use client';
import { useState, useMemo } from 'react';

// Bivariate Gaussian PDF
const bivariateGaussianPDF = (x1: number, x2: number, mu1: number, mu2: number, 
  sigma1: number, sigma2: number, rho: number): number => {
  const z1 = (x1 - mu1) / sigma1;
  const z2 = (x2 - mu2) / sigma2;
  const rhoSq = rho * rho;
  const coef = 1 / (2 * Math.PI * sigma1 * sigma2 * Math.sqrt(1 - rhoSq));
  const exp = Math.exp(-1 / (2 * (1 - rhoSq)) * (z1 * z1 - 2 * rho * z1 * z2 + z2 * z2));
  return coef * exp;
};

// Conditional PDF: f(x2|x1) = f(x1,x2) / f_X1(x1)
const conditionalPDF = (x2: number, givenX1: number, mu1: number, mu2: number,
  sigma1: number, sigma2: number, rho: number): number => {
  const condMu = mu2 + rho * (sigma2 / sigma1) * (givenX1 - mu1);
  const condSigma = sigma2 * Math.sqrt(1 - rho * rho);
  const coef = 1 / (condSigma * Math.sqrt(2 * Math.PI));
  return coef * Math.exp(-0.5 * Math.pow((x2 - condMu) / condSigma, 2));
};

export default function ConditionalPDF3DPlay() {
  const [mu1, setMu1] = useState(0);
  const [mu2, setMu2] = useState(0);
  const [sigma1, setSigma1] = useState(1);
  const [sigma2, setSigma2] = useState(1);
  const [rho, setRho] = useState(0.6);
  const [givenX1, setGivenX1] = useState(0);
  const [showConditional, setShowConditional] = useState(true);

  // Generate 3D surface data
  const surfaceData = useMemo(() => {
    const resolution = 25;
    const range = 3;
    const step = (2 * range) / resolution;
    const data: { x1: number; x2: number; z: number }[] = [];
    let maxZ = 0;

    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x1 = -range + i * step;
        const x2 = -range + j * step;
        const z = bivariateGaussianPDF(x1, x2, mu1, mu2, sigma1, sigma2, rho);
        data.push({ x1, x2, z });
        if (z > maxZ) maxZ = z;
      }
    }
    return { data, maxZ };
  }, [mu1, mu2, sigma1, sigma2, rho]);

  // Conditional slice
  const conditionalSlice = useMemo(() => {
    const points: { x2: number; z: number }[] = [];
    for (let x2 = -3; x2 <= 3; x2 += 0.1) {
      const z = conditionalPDF(x2, givenX1, mu1, mu2, sigma1, sigma2, rho);
      points.push({ x2, z });
    }
    return points;
  }, [givenX1, mu1, mu2, sigma1, sigma2, rho]);

  // Marginal f_X1(x1)
  const marginalX1 = useMemo(() => {
    const points: { x1: number; z: number }[] = [];
    for (let x1 = -3; x1 <= 3; x1 += 0.1) {
      const coef = 1 / (sigma1 * Math.sqrt(2 * Math.PI));
      const z = coef * Math.exp(-0.5 * Math.pow((x1 - mu1) / sigma1, 2));
      points.push({ x1, z });
    }
    return points;
  }, [mu1, sigma1]);

  const width = 400, height = 320;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const scaleX1 = (x: number) => margin.left + ((x + 3) / 6) * chartW;
  const scaleX2 = (x: number) => margin.top + chartH - ((x + 3) / 6) * chartH;
  const scaleZ = (z: number, maxZ: number) => 120 * (z / maxZ);

  // Conditional mean and variance
  const condMu = mu2 + rho * (sigma2 / sigma1) * (givenX1 - mu1);
  const condSigma = sigma2 * Math.sqrt(1 - rho * rho);

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 条件概率密度 3D 可视化</h3>
        <p className="text-sm text-slate-500">f(X₂|X₁=x₁) 条件分布切片</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">二元高斯参数</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>相关系数 ρ</span>
                  <span>{rho.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={-0.9}
                  max={0.9}
                  step={0.1}
                  value={rho}
                  onChange={(e) => setRho(parseFloat(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>σ₁</span>
                  <span>{sigma1.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.1}
                  value={sigma1}
                  onChange={(e) => setSigma1(parseFloat(e.target.value))}
                  className="w-full accent-blue-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>σ₂</span>
                  <span>{sigma2.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.1}
                  value={sigma2}
                  onChange={(e) => setSigma2(parseFloat(e.target.value))}
                  className="w-full accent-pink-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">给定条件 X₁</div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>X₁ = {givenX1.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-2.5}
                max={2.5}
                step={0.25}
                value={givenX1}
                onChange={(e) => setGivenX1(parseFloat(e.target.value))}
                className="w-full accent-purple-500"
              />
            </div>
            <div className="mt-3 bg-purple-100 rounded-lg p-3">
              <div className="text-xs text-purple-800 space-y-1">
                <div>条件均值: μ₂|₁ = {condMu.toFixed(2)}</div>
                <div>条件标准差: σ₂|₁ = {condSigma.toFixed(2)}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">显示选项</div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showConditional}
                onChange={(e) => setShowConditional(e.target.checked)}
                className="accent-purple-500"
              />
              <span className="text-sm text-slate-700">显示条件切片</span>
            </label>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">条件分布公式</div>
            <div className="text-xs text-purple-700 font-mono space-y-1">
              <div>f(X₂|X₁=x₁) = f(x₁,x₂) / f_X₁(x₁)</div>
              <div className="mt-2">
                μ₂|₁ = μ₂ + ρ(σ₂/σ₁)(x₁-μ₁)
              </div>
              <div>
                σ²₂|₁ = σ²₂(1-ρ²)
              </div>
            </div>
          </div>
        </div>

        {/* 3D Visualization */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              联合分布 f(X₁, X₂) 与条件分布
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* 3D projection (isometric-style) */}
              {surfaceData.data.map((d, i) => {
                const x = scaleX1(d.x1);
                const y = scaleX2(d.x2);
                const z = scaleZ(d.z, surfaceData.maxZ);
                const intensity = d.z / surfaceData.maxZ;
                const isNearSlice = showConditional && Math.abs(d.x1 - givenX1) < 0.3;
                
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y - z}
                    r={1.5}
                    fill={isNearSlice ? '#a855f7' : `rgba(147, 51, 234, ${intensity * 0.6})`}
                    opacity={isNearSlice ? 1 : 0.4}
                  />
                );
              })}

              {/* Conditional slice plane */}
              {showConditional && (
                <line
                  x1={scaleX1(givenX1)}
                  y1={margin.top}
                  x2={scaleX1(givenX1)}
                  y2={margin.top + chartH}
                  stroke="#a855f7"
                  strokeWidth={2}
                  strokeDasharray="4,2"
                />
              )}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">X₁</text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="11" fill="#374151" 
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>X₂</text>

              {/* Slice indicator */}
              {showConditional && (
                <>
                  <text x={scaleX1(givenX1)} y={margin.top - 8} textAnchor="middle" fontSize="10" fill="#a855f7" fontWeight="bold">
                    X₁={givenX1.toFixed(1)}
                  </text>
                  <circle cx={scaleX1(givenX1)} cy={scaleX2(condMu)} r={5} fill="#ef4444" stroke="white" strokeWidth={1.5} />
                </>
              )}
            </svg>
          </div>

          {/* Conditional distribution curve */}
          {showConditional && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                条件分布 f(X₂|X₁={givenX1.toFixed(1)})
              </div>
              
              <svg viewBox="0 0 300 150" className="w-full">
                <defs>
                  <linearGradient id="condGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Grid */}
                <rect x={30} y={10} width={240} height={120} fill="#fafafa" stroke="#e2e8f0" />

                {/* Conditional PDF curve */}
                <path
                  d={`M 30 130 ` + conditionalSlice.map(p => {
                    const x = 30 + ((p.x2 + 3) / 6) * 240;
                    const maxCondZ = Math.max(...conditionalSlice.map(c => c.z));
                    const y = 130 - (p.z / maxCondZ) * 110;
                    return `L ${x} ${y}`;
                  }).join(' ') + ` L 270 130 Z`}
                  fill="url(#condGrad)"
                  stroke="#a855f7"
                  strokeWidth={2}
                />

                {/* Mean line */}
                <line
                  x1={30 + ((condMu + 3) / 6) * 240}
                  y1={10}
                  x2={30 + ((condMu + 3) / 6) * 240}
                  y2={130}
                  stroke="#ef4444"
                  strokeWidth={1.5}
                  strokeDasharray="3,2"
                />

                {/* Axis */}
                <line x1={30} y1={130} x2={270} y2={130} stroke="#64748b" strokeWidth={1} />
                {[-2, 0, 2].map(v => (
                  <text key={v} x={30 + ((v + 3) / 6) * 240} y={145} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
                ))}
                <text x={150} y={148} textAnchor="middle" fontSize="10" fill="#374151">X₂</text>

                <text x={30 + ((condMu + 3) / 6) * 240} y={8} textAnchor="middle" fontSize="9" fill="#ef4444">μ₂|₁={condMu.toFixed(2)}</text>
              </svg>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>条件分布</strong>：给定 X₁=x₁ 时，X₂ 的条件分布 f(X₂|X₁=x₁) 是联合分布在 x₁ 处的"切片"归一化后的结果。
        对于二元高斯分布，条件分布仍是高斯分布，条件均值是 X₁ 的线性函数。
      </div>
    </div>
  );
}
