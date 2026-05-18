'use client';
import { useState, useMemo } from 'react';

const bivariateGaussianPDF = (x1: number, x2: number, mu1: number, mu2: number, 
  sigma1: number, sigma2: number, rho: number): number => {
  const z1 = (x1 - mu1) / sigma1;
  const z2 = (x2 - mu2) / sigma2;
  const rhoSq = rho * rho;
  const coef = 1 / (2 * Math.PI * sigma1 * sigma2 * Math.sqrt(1 - rhoSq));
  const exp = Math.exp(-1 / (2 * (1 - rhoSq)) * (z1 * z1 - 2 * rho * z1 * z2 + z2 * z2));
  return coef * exp;
};

export default function SymmetryComparator() {
  const [rho, setRho] = useState(0.6);

  const covData = useMemo(() => {
    const res = 30;
    const range = 3;
    const step = (2 * range) / res;
    const data: { x1: number; x2: number; z: number }[] = [];
    let maxZ = 0;

    for (let i = 0; i < res; i++) {
      for (let j = 0; j < res; j++) {
        const x1 = -range + i * step;
        const x2 = -range + j * step;
        const z = bivariateGaussianPDF(x1, x2, 0, 0, 1, 1, rho);
        data.push({ x1, x2, z });
        if (z > maxZ) maxZ = z;
      }
    }
    return { data, maxZ };
  }, [rho]);

  const width = 300, height = 300;
  const margin = 30;
  const chartSize = width - margin * 2;

  const scaleX = (x: number) => margin + ((x + 3) / 6) * chartSize;
  const scaleY = (y: number) => margin + chartSize - ((y + 3) / 6) * chartSize;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🔄 协方差矩阵对称性</h3>
        <p className="text-sm text-slate-500">Σ₁₂ = Σ₂₁ 的可视化</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">相关系数</div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>ρ = {rho.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-0.9}
                max={0.9}
                step={0.1}
                value={rho}
                onChange={e => setRho(parseFloat(e.target.value))}
                className="w-full accent-purple-500"
              />
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">对称性</div>
            <div className="text-xs text-purple-700 space-y-1">
              <div>Cov(X₁, X₂) = Cov(X₂, X₁)</div>
              <div>协方差矩阵是对称矩阵</div>
              <div>Σ = Σᵀ</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">矩阵形式</div>
            <div className="font-mono text-xs text-slate-600 text-center space-y-1">
              <div>┌       ┐</div>
              <div>│ 1.0  {rho.toFixed(1)} │</div>
              <div>│ {rho.toFixed(1)}  1.0 │</div>
              <div>└       ┘</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              等高线椭圆（关于 y=x 对称）
            </div>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {covData.data.map((d, i) => {
                const intensity = d.z / covData.maxZ;
                const cellSize = chartSize / 30;
                return (
                  <rect
                    key={i}
                    x={scaleX(d.x1) - cellSize / 2}
                    y={scaleY(d.x2) - cellSize / 2}
                    width={cellSize}
                    height={cellSize}
                    fill={`rgba(147, 51, 234, ${intensity * 0.7})`}
                  />
                );
              })}

              <line x1={margin} y1={margin} x2={margin + chartSize} y2={margin + chartSize} stroke="#ec4899" strokeWidth={2} strokeDasharray="6,3" />

              <line x1={margin} y1={margin + chartSize} x2={margin + chartSize} y2={margin + chartSize} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin} y1={margin} x2={margin} y2={margin + chartSize} stroke="#64748b" strokeWidth={1.5} />

              {[-2, 0, 2].map(v => (
                <g key={v}>
                  <text x={scaleX(v)} y={margin + chartSize + 18} textAnchor="middle" fontSize="10" fill="#64748b">{v}</text>
                  <text x={margin - 12} y={scaleY(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">{v}</text>
                </g>
              ))}

              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">X₁</text>
              <text x={12} y={height / 2} textAnchor="middle" fontSize="11" fill="#374151" transform={`rotate(-90, 12, ${height / 2})`}>X₂</text>

              <text x={margin + 10} y={margin + 20} fontSize="9" fill="#ec4899">y = x</text>
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-1">Σ₁₂</div>
              <div className="text-xs text-purple-600">X₁对X₂的协方差</div>
              <div className="font-mono text-sm text-purple-800 mt-1">{rho.toFixed(3)}</div>
            </div>
            <div className="bg-pink-50 rounded-lg p-3">
              <div className="text-sm font-medium text-pink-700 mb-1">Σ₂₁</div>
              <div className="text-xs text-pink-600">X₂对X₁的协方差</div>
              <div className="font-mono text-sm text-pink-800 mt-1">{rho.toFixed(3)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        协方差矩阵的对称性：Σ₁₂ = Σ₂₁，因为 Cov(X,Y) = Cov(Y,X)。等高线椭圆关于y=x对称。
      </div>
    </div>
  );
}
