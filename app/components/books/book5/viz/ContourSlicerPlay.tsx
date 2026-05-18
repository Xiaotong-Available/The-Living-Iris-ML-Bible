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

export default function ContourSlicerPlay() {
  const [mu1] = useState(0);
  const [mu2] = useState(0);
  const [sigma1, setSigma1] = useState(1);
  const [sigma2, setSigma2] = useState(1.5);
  const [rho, setRho] = useState(0.7);
  const [sliceType, setSliceType] = useState<'x1' | 'x2'>('x1');
  const [sliceValue, setSliceValue] = useState(0);

  // Generate contour data
  const contourData = useMemo(() => {
    const resolution = 40;
    const range = 3.5;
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

  // Slice curve
  const sliceCurve = useMemo(() => {
    const points: { value: number; z: number }[] = [];
    for (let v = -3.5; v <= 3.5; v += 0.1) {
      const z = sliceType === 'x1' 
        ? bivariateGaussianPDF(sliceValue, v, mu1, mu2, sigma1, sigma2, rho)
        : bivariateGaussianPDF(v, sliceValue, mu1, mu2, sigma1, sigma2, rho);
      points.push({ value: v, z });
    }
    return points;
  }, [sliceType, sliceValue, mu1, mu2, sigma1, sigma2, rho]);

  const width = 360, height = 360;
  const padding = 40;
  const chartSize = width - padding * 2;

  const scaleX = (x: number) => padding + ((x + 3.5) / 7) * chartSize;
  const scaleY = (y: number) => padding + chartSize - ((y + 3.5) / 7) * chartSize;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🔪 等高线切片器</h3>
        <p className="text-sm text-slate-500">在不同位置切割二元分布</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">分布参数</div>
            <div className="space-y-3">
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
                  className="w-full accent-cyan-500"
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
                  className="w-full accent-blue-500"
                />
              </div>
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
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">切片方向</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setSliceType('x1')}
                className={`px-3 py-2 rounded-lg text-sm transition ${
                  sliceType === 'x1' ? 'bg-cyan-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                固定 X₁
              </button>
              <button
                onClick={() => setSliceType('x2')}
                className={`px-3 py-2 rounded-lg text-sm transition ${
                  sliceType === 'x2' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                固定 X₂
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              切片位置 {sliceType === 'x1' ? 'X₁' : 'X₂'}
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>{sliceType === 'x1' ? 'X₁' : 'X₂'} = {sliceValue.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-2.5}
                max={2.5}
                step={0.25}
                value={sliceValue}
                onChange={(e) => setSliceValue(parseFloat(e.target.value))}
                className="w-full accent-purple-500"
              />
            </div>
          </div>

          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-sm font-medium text-cyan-800 mb-2">切片说明</div>
            <div className="text-xs text-cyan-700">
              {sliceType === 'x1' 
                ? `固定 X₁=${sliceValue.toFixed(1)}，观察 f(${sliceValue.toFixed(1)}, X₂) 随 X₂ 变化`
                : `固定 X₂=${sliceValue.toFixed(1)}，观察 f(X₁, ${sliceValue.toFixed(1)}) 随 X₁ 变化`}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          {/* Contour plot */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              等高线图与切片线
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Contour heatmap */}
              {contourData.data.map((d, i) => {
                const intensity = d.z / contourData.maxZ;
                const cellSize = chartSize / 40;
                return (
                  <rect
                    key={i}
                    x={scaleX(d.x1) - cellSize / 2}
                    y={scaleY(d.x2) - cellSize / 2}
                    width={cellSize}
                    height={cellSize}
                    fill={`rgba(14, 165, 233, ${intensity * 0.8})`}
                  />
                );
              })}

              {/* Contour lines */}
              {[0.2, 0.4, 0.6, 0.8].map(level => {
                const threshold = contourData.maxZ * level;
                const points = contourData.data.filter(d => 
                  Math.abs(d.z - threshold) < contourData.maxZ * 0.05
                );
                return (
                  <g key={level}>
                    {points.map((p, i) => (
                      <circle key={i} cx={scaleX(p.x1)} cy={scaleY(p.x2)} r={1} fill="white" opacity={0.5} />
                    ))}
                  </g>
                );
              })}

              {/* Slice line */}
              {sliceType === 'x1' ? (
                <line
                  x1={scaleX(sliceValue)}
                  y1={padding}
                  x2={scaleX(sliceValue)}
                  y2={padding + chartSize}
                  stroke="#a855f7"
                  strokeWidth={2.5}
                  strokeDasharray="6,3"
                />
              ) : (
                <line
                  x1={padding}
                  y1={scaleY(sliceValue)}
                  x2={padding + chartSize}
                  y2={scaleY(sliceValue)}
                  stroke="#a855f7"
                  strokeWidth={2.5}
                  strokeDasharray="6,3"
                />
              )}

              {/* Axes */}
              <line x1={padding} y1={padding + chartSize} x2={padding + chartSize} y2={padding + chartSize} stroke="#64748b" strokeWidth={1.5} />
              <line x1={padding} y1={padding} x2={padding} y2={padding + chartSize} stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              {[-2, 0, 2].map(v => (
                <g key={v}>
                  <text x={scaleX(v)} y={padding + chartSize + 18} textAnchor="middle" fontSize="10" fill="#64748b">{v}</text>
                  <text x={padding - 12} y={scaleY(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">{v}</text>
                </g>
              ))}
              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">X₁</text>
              <text x={12} y={height / 2} textAnchor="middle" fontSize="11" fill="#374151" 
                transform={`rotate(-90, 12, ${height / 2})`}>X₂</text>
            </svg>
          </div>

          {/* Slice curve */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              切片曲线 {sliceType === 'x1' ? `f(${sliceValue.toFixed(1)}, X₂)` : `f(X₁, ${sliceValue.toFixed(1)})`}
            </div>

            <svg viewBox="0 0 300 140" className="w-full">
              <defs>
                <linearGradient id="sliceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                </linearGradient>
              </defs>

              <rect x={30} y={10} width={250} height={110} fill="#fafafa" stroke="#e2e8f0" />

              {/* Slice curve */}
              <path
                d={`M 30 120 ` + sliceCurve.map(p => {
                  const x = 30 + ((p.value + 3.5) / 7) * 250;
                  const maxZ = Math.max(...sliceCurve.map(s => s.z));
                  const y = 120 - (p.z / maxZ) * 100;
                  return `L ${x} ${y}`;
                }).join(' ') + ` L 280 120 Z`}
                fill="url(#sliceGrad)"
                stroke="#a855f7"
                strokeWidth={2}
              />

              <line x1={30} y1={120} x2={280} y2={120} stroke="#64748b" strokeWidth={1} />
              {[-2, 0, 2].map(v => (
                <text key={v} x={30 + ((v + 3.5) / 7) * 250} y={135} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
              ))}
              <text x={155} y={138} textAnchor="middle" fontSize="10" fill="#374151">
                {sliceType === 'x1' ? 'X₂' : 'X₁'}
              </text>
            </svg>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>等高线切片</strong>：在二元分布的等高线图上选择一条垂直或水平线，观察沿该线的概率密度变化。
        这种"切片"操作揭示了固定一个变量后，另一个变量的分布形态。
      </div>
    </div>
  );
}
