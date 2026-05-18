'use client';
import { useState } from 'react';

export default function CovariancePlay() {
  const [correlation, setCorrelation] = useState(0.8);

  // Generate correlated 2D data
  const n = 20;
  const generateData = () => {
    const data: { x: number; y: number }[] = [];
    for (let i = 0; i < n; i++) {
      const t = (i / n) * 4 - 2;
      const noise = (Math.random() - 0.5) * 2 * (1 - Math.abs(correlation));
      const x = t + (Math.random() - 0.5) * 0.5;
      const y = correlation * t + noise + (Math.random() - 0.5) * 0.5;
      data.push({ x, y });
    }
    return data;
  };

  const [data] = useState(generateData);

  // Calculate statistics
  const meanX = data.reduce((s, p) => s + p.x, 0) / n;
  const meanY = data.reduce((s, p) => s + p.y, 0) / n;
  
  const varX = data.reduce((s, p) => s + (p.x - meanX) ** 2, 0) / n;
  const varY = data.reduce((s, p) => s + (p.y - meanY) ** 2, 0) / n;
  const stdX = Math.sqrt(varX);
  const stdY = Math.sqrt(varY);
  
  const covariance = data.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0) / n;
  const corrCoef = covariance / (stdX * stdY);

  // Determine relationship type
  let relationType = '';
  let relationColor = '';
  if (corrCoef > 0.5) {
    relationType = '强正相关';
    relationColor = '#10b981';
  } else if (corrCoef > 0.2) {
    relationType = '弱正相关';
    relationColor = '#84cc16';
  } else if (corrCoef > -0.2) {
    relationType = '无相关';
    relationColor = '#64748b';
  } else if (corrCoef > -0.5) {
    relationType = '弱负相关';
    relationColor = '#f59e0b';
  } else {
    relationType = '强负相关';
    relationColor = '#ef4444';
  }

  const scale = 40;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 协方差与相关性</h3>
        <p className="text-sm text-slate-500">Cov(X,Y) = (1/n) Σᵢ (xᵢ-μₓ)(yᵢ-μᵧ)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              目标相关性: {correlation.toFixed(1)}
            </div>
            <input type="range" min="-1" max="1" step="0.1" value={correlation}
              onChange={(e) => setCorrelation(parseFloat(e.target.value))}
              className="w-full accent-purple-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>负相关</span>
              <span>无相关</span>
              <span>正相关</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-xs text-purple-600">协方差</div>
              <div className="text-xl font-bold text-purple-700">{covariance.toFixed(3)}</div>
              <div className="text-xs text-purple-500">Cov(X,Y)</div>
            </div>
            <div className="rounded-lg p-3" style={{ backgroundColor: relationColor + '20' }}>
              <div className="text-xs" style={{ color: relationColor }}>相关系数</div>
              <div className="text-xl font-bold" style={{ color: relationColor }}>{corrCoef.toFixed(3)}</div>
              <div className="text-xs" style={{ color: relationColor }}>{relationType}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">相关系数公式</div>
            <div className="font-mono text-sm text-center bg-slate-50 rounded p-2">
              ρ = Cov(X,Y) / (σₓ · σᵧ)
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              = {covariance.toFixed(3)} / ({stdX.toFixed(3)} × {stdY.toFixed(3)})
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">相关性解释</div>
            <div className="space-y-1 text-xs">
              <div className={`p-2 rounded ${corrCoef > 0.5 ? 'bg-emerald-100' : 'bg-slate-50'}`}>
                <span className="text-emerald-600">ρ {'>'} 0.5</span>: X↑ 则 Y↑（强正相关）
              </div>
              <div className={`p-2 rounded ${corrCoef < -0.5 ? 'bg-rose-100' : 'bg-slate-50'}`}>
                <span className="text-rose-600">ρ {'<'} -0.5</span>: X↑ 则 Y↓（强负相关）
              </div>
              <div className={`p-2 rounded ${Math.abs(corrCoef) < 0.2 ? 'bg-slate-200' : 'bg-slate-50'}`}>
                <span className="text-slate-600">|ρ| {'<'} 0.2</span>: X 与 Y 线性无关
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">四象限分析</div>
            <div className="grid grid-cols-2 gap-1 text-xs text-center">
              <div className="bg-emerald-50 p-2 rounded">
                <div className="text-emerald-600">I: (+,+)</div>
                <div className="text-slate-500">正贡献</div>
              </div>
              <div className="bg-rose-50 p-2 rounded">
                <div className="text-rose-600">II: (-,+)</div>
                <div className="text-slate-500">负贡献</div>
              </div>
              <div className="bg-rose-50 p-2 rounded">
                <div className="text-rose-600">III: (-,-)</div>
                <div className="text-slate-500">正贡献</div>
              </div>
              <div className="bg-emerald-50 p-2 rounded">
                <div className="text-emerald-600">IV: (+,-)</div>
                <div className="text-slate-500">负贡献</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCV" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCV)" />

            {/* Quadrant backgrounds */}
            <rect x={toScreen(0, 0).x} y="20" width={130} height={toScreen(0, 0).y - 20}
              fill="#10b98110" />
            <rect x="20" y="20" width={toScreen(0, 0).x - 20} height={toScreen(0, 0).y - 20}
              fill="#ef444410" />
            <rect x="20" y={toScreen(0, 0).y} width={toScreen(0, 0).x - 20} height={130}
              fill="#10b98110" />
            <rect x={toScreen(0, 0).x} y={toScreen(0, 0).y} width={130} height={130}
              fill="#ef444410" />

            {/* Axes through mean */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Mean lines */}
            <line x1={toScreen(meanX, -3).x} y1={toScreen(meanX, -3).y}
              x2={toScreen(meanX, 3).x} y2={toScreen(meanX, 3).y}
              stroke="#ef4444" strokeWidth="1" strokeDasharray="4 2" />
            <line x1={toScreen(-3, meanY).x} y1={toScreen(-3, meanY).y}
              x2={toScreen(3, meanY).x} y2={toScreen(3, meanY).y}
              stroke="#ef4444" strokeWidth="1" strokeDasharray="4 2" />

            {/* Data points */}
            {data.map((p, i) => {
              const inPositive = (p.x - meanX) * (p.y - meanY) > 0;
              return (
                <circle key={i}
                  cx={toScreen(p.x, p.y).x}
                  cy={toScreen(p.x, p.y).y}
                  r="5"
                  fill={inPositive ? '#10b981' : '#ef4444'}
                  stroke="white" strokeWidth="1" opacity="0.8" />
              );
            })}

            {/* Centroid */}
            <circle cx={toScreen(meanX, meanY).x} cy={toScreen(meanX, meanY).y}
              r="6" fill="#8b5cf6" stroke="white" strokeWidth="2" />

            {/* Labels */}
            <text x="270" y={cy - 5} fontSize="10" fill="#64748b">X</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#64748b">Y</text>
            <text x={toScreen(meanX, meanY).x + 10} y={toScreen(meanX, meanY).y - 5}
              fontSize="10" fill="#8b5cf6">(μₓ,μᵧ)</text>
          </svg>
          <div className="flex justify-center gap-4 mt-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-slate-500">正贡献</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <span className="text-slate-500">负贡献</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何理解</strong>：协方差 = 各点在四象限的"面积"之和。I、III象限贡献正值，II、IV象限贡献负值。
      </div>
    </div>
  );
}
