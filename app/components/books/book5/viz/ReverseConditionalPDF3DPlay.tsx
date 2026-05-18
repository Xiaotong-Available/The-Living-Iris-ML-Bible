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

// f(x1|x2) = f(x1,x2) / f_X2(x2)
const reverseConditionalPDF = (x1: number, givenX2: number, mu1: number, mu2: number,
  sigma1: number, sigma2: number, rho: number): number => {
  const condMu = mu1 + rho * (sigma1 / sigma2) * (givenX2 - mu2);
  const condSigma = sigma1 * Math.sqrt(1 - rho * rho);
  const coef = 1 / (condSigma * Math.sqrt(2 * Math.PI));
  return coef * Math.exp(-0.5 * Math.pow((x1 - condMu) / condSigma, 2));
};

export default function ReverseConditionalPDF3DPlay() {
  const [mu1, setMu1] = useState(0);
  const [mu2, setMu2] = useState(0);
  const [sigma1, setSigma1] = useState(1);
  const [sigma2, setSigma2] = useState(1.2);
  const [rho, setRho] = useState(0.65);
  const [givenX2, setGivenX2] = useState(0.5);
  const [showBoth, setShowBoth] = useState(false);
  const [givenX1, setGivenX1] = useState(0);

  // Surface data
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

  // f(X1|X2=x2)
  const reverseSlice = useMemo(() => {
    const points: { x1: number; z: number }[] = [];
    for (let x1 = -3; x1 <= 3; x1 += 0.1) {
      const z = reverseConditionalPDF(x1, givenX2, mu1, mu2, sigma1, sigma2, rho);
      points.push({ x1, z });
    }
    return points;
  }, [givenX2, mu1, mu2, sigma1, sigma2, rho]);

  // f(X2|X1=x1) for comparison
  const forwardSlice = useMemo(() => {
    if (!showBoth) return [];
    const points: { x2: number; z: number }[] = [];
    const condMu = mu2 + rho * (sigma2 / sigma1) * (givenX1 - mu1);
    const condSigma = sigma2 * Math.sqrt(1 - rho * rho);
    for (let x2 = -3; x2 <= 3; x2 += 0.1) {
      const coef = 1 / (condSigma * Math.sqrt(2 * Math.PI));
      const z = coef * Math.exp(-0.5 * Math.pow((x2 - condMu) / condSigma, 2));
      points.push({ x2, z });
    }
    return points;
  }, [showBoth, givenX1, mu1, mu2, sigma1, sigma2, rho]);

  const condMu1 = mu1 + rho * (sigma1 / sigma2) * (givenX2 - mu2);
  const condSigma1 = sigma1 * Math.sqrt(1 - rho * rho);

  const condMu2 = mu2 + rho * (sigma2 / sigma1) * (givenX1 - mu1);
  const condSigma2 = sigma2 * Math.sqrt(1 - rho * rho);

  const width = 400, height = 320;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const scaleX1 = (x: number) => margin.left + ((x + 3) / 6) * chartW;
  const scaleX2 = (x: number) => margin.top + chartH - ((x + 3) / 6) * chartH;

  return (
    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🔄 逆向条件分布</h3>
        <p className="text-sm text-slate-500">f(X₁|X₂) vs f(X₂|X₁) 对比</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">分布参数</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>ρ</span>
                  <span>{rho.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={-0.9}
                  max={0.9}
                  step={0.1}
                  value={rho}
                  onChange={(e) => setRho(parseFloat(e.target.value))}
                  className="w-full accent-pink-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="text-xs text-slate-500 mb-1">σ₁: {sigma1.toFixed(1)}</div>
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
                  <div className="text-xs text-slate-500 mb-1">σ₂: {sigma2.toFixed(1)}</div>
                  <input
                    type="range"
                    min={0.5}
                    max={2}
                    step={0.1}
                    value={sigma2}
                    onChange={(e) => setSigma2(parseFloat(e.target.value))}
                    className="w-full accent-purple-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">逆向条件 f(X₁|X₂)</div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>给定 X₂ = {givenX2.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-2.5}
                max={2.5}
                step={0.25}
                value={givenX2}
                onChange={(e) => setGivenX2(parseFloat(e.target.value))}
                className="w-full accent-pink-500"
              />
            </div>
            <div className="mt-3 bg-pink-100 rounded-lg p-3">
              <div className="text-xs text-pink-800 space-y-1">
                <div>μ₁|₂ = {condMu1.toFixed(2)}</div>
                <div>σ₁|₂ = {condSigma1.toFixed(2)}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showBoth}
                onChange={(e) => setShowBoth(e.target.checked)}
                className="accent-rose-500"
              />
              <span className="text-sm text-slate-700">对比 f(X₂|X₁)</span>
            </label>
            {showBoth && (
              <div className="mt-3">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>给定 X₁ = {givenX1.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={-2.5}
                  max={2.5}
                  step={0.25}
                  value={givenX1}
                  onChange={(e) => setGivenX1(parseFloat(e.target.value))}
                  className="w-full accent-blue-500"
                />
                <div className="mt-2 bg-blue-100 rounded-lg p-2">
                  <div className="text-xs text-blue-800 space-y-1">
                    <div>μ₂|₁ = {condMu2.toFixed(2)}</div>
                    <div>σ₂|₁ = {condSigma2.toFixed(2)}</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-rose-100 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-800 mb-2">对称性</div>
            <div className="text-xs text-rose-700">
              虽然 f(X₁|X₂) ≠ f(X₂|X₁)，但它们都满足条件分布的性质，条件均值都是给定变量的线性函数。
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          {/* Contour with slices */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              联合分布与条件切片
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Heatmap */}
              {surfaceData.data.map((d, i) => {
                const intensity = d.z / surfaceData.maxZ;
                const isNearX2 = Math.abs(d.x2 - givenX2) < 0.3;
                const isNearX1 = showBoth && Math.abs(d.x1 - givenX1) < 0.3;
                return (
                  <circle
                    key={i}
                    cx={scaleX1(d.x1)}
                    cy={scaleX2(d.x2)}
                    r={1.5}
                    fill={isNearX2 ? '#ec4899' : isNearX1 ? '#3b82f6' : `rgba(236, 72, 153, ${intensity * 0.6})`}
                    opacity={isNearX2 || isNearX1 ? 1 : 0.4}
                  />
                );
              })}

              {/* Slice lines */}
              <line
                x1={margin.left}
                y1={scaleX2(givenX2)}
                x2={margin.left + chartW}
                y2={scaleX2(givenX2)}
                stroke="#ec4899"
                strokeWidth={2}
                strokeDasharray="4,2"
              />
              {showBoth && (
                <line
                  x1={scaleX1(givenX1)}
                  y1={margin.top}
                  x2={scaleX1(givenX1)}
                  y2={margin.top + chartH}
                  stroke="#3b82f6"
                  strokeWidth={2}
                  strokeDasharray="4,2"
                />
              )}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">X₁</text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="11" fill="#374151" 
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>X₂</text>

              {/* Labels */}
              <text x={margin.left + 5} y={scaleX2(givenX2) - 5} fontSize="10" fill="#ec4899" fontWeight="bold">
                X₂={givenX2.toFixed(1)}
              </text>
              {showBoth && (
                <text x={scaleX1(givenX1)} y={margin.top - 8} textAnchor="middle" fontSize="10" fill="#3b82f6" fontWeight="bold">
                  X₁={givenX1.toFixed(1)}
                </text>
              )}
            </svg>
          </div>

          {/* Conditional curves */}
          <div className="grid grid-cols-1 gap-3">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                f(X₁|X₂={givenX2.toFixed(1)})
              </div>
              <svg viewBox="0 0 300 120" className="w-full">
                <rect x={30} y={10} width={240} height={90} fill="#fef2f2" stroke="#fecdd3" />
                <path
                  d={`M 30 100 ` + reverseSlice.map(p => {
                    const x = 30 + ((p.x1 + 3) / 6) * 240;
                    const maxZ = Math.max(...reverseSlice.map(s => s.z));
                    const y = 100 - (p.z / maxZ) * 80;
                    return `L ${x} ${y}`;
                  }).join(' ') + ` L 270 100 Z`}
                  fill="rgba(236, 72, 153, 0.3)"
                  stroke="#ec4899"
                  strokeWidth={2}
                />
                <line x1={30 + ((condMu1 + 3) / 6) * 240} y1={10} x2={30 + ((condMu1 + 3) / 6) * 240} y2={100} stroke="#be123c" strokeWidth={1.5} strokeDasharray="3,2" />
                <line x1={30} y1={100} x2={270} y2={100} stroke="#64748b" strokeWidth={1} />
                <text x={150} y={118} textAnchor="middle" fontSize="10" fill="#374151">X₁</text>
              </svg>
            </div>

            {showBoth && (
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                  f(X₂|X₁={givenX1.toFixed(1)})
                </div>
                <svg viewBox="0 0 300 120" className="w-full">
                  <rect x={30} y={10} width={240} height={90} fill="#eff6ff" stroke="#bfdbfe" />
                  <path
                    d={`M 30 100 ` + forwardSlice.map(p => {
                      const x = 30 + ((p.x2 + 3) / 6) * 240;
                      const maxZ = Math.max(...forwardSlice.map(s => s.z));
                      const y = 100 - (p.z / maxZ) * 80;
                      return `L ${x} ${y}`;
                    }).join(' ') + ` L 270 100 Z`}
                    fill="rgba(59, 130, 246, 0.3)"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                  <line x1={30 + ((condMu2 + 3) / 6) * 240} y1={10} x2={30 + ((condMu2 + 3) / 6) * 240} y2={100} stroke="#1e40af" strokeWidth={1.5} strokeDasharray="3,2" />
                  <line x1={30} y1={100} x2={270} y2={100} stroke="#64748b" strokeWidth={1} />
                  <text x={150} y={118} textAnchor="middle" fontSize="10" fill="#374151">X₂</text>
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>逆向条件分布</strong>：f(X₁|X₂) 与 f(X₂|X₁) 虽然不同，但它们的数学形式相似。
        对于二元高斯分布，两个方向的条件分布都是高斯分布，条件均值都是给定变量的线性函数。
      </div>
    </div>
  );
}
