'use client';
import { useState } from 'react';

export default function DistributionMorpher() {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [skew, setSkew] = useState(0);

  const generateData = () => {
    const points: { x: number; y: number }[] = [];
    for (let x = mu - 4 * sigma; x <= mu + 4 * sigma; x += 0.1) {
      const z = (x - mu) / sigma;
      let y = Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
      
      if (skew !== 0) {
        const skewFactor = 1 + skew * z;
        y *= Math.max(0.1, skewFactor);
      }
      
      points.push({ x, y });
    }
    return points;
  };

  const data = generateData();
  const maxY = Math.max(...data.map(d => d.y)) * 1.1;

  const width = 400, height = 260;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = mu - 4 * sigma;
  const xMax = mu + 4 * sigma;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - (y / maxY) * chartH;

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎨 分布变形器</h3>
        <p className="text-sm text-slate-500">调节参数观察分布形状变化</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">分布参数</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>均值 μ</span>
                  <span>{mu.toFixed(1)}</span>
                </div>
                <input type="range" min={-3} max={3} step={0.5} value={mu} onChange={e => setMu(parseFloat(e.target.value))} className="w-full accent-emerald-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>标准差 σ</span>
                  <span>{sigma.toFixed(1)}</span>
                </div>
                <input type="range" min={0.5} max={2} step={0.1} value={sigma} onChange={e => setSigma(parseFloat(e.target.value))} className="w-full accent-teal-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>偏度 S</span>
                  <span>{skew.toFixed(1)}</span>
                </div>
                <input type="range" min={-1} max={1} step={0.1} value={skew} onChange={e => setSkew(parseFloat(e.target.value))} className="w-full accent-cyan-500" />
              </div>
            </div>
          </div>

          <div className="bg-emerald-100 rounded-lg p-4">
            <div className="text-sm font-medium text-emerald-800 mb-2">参数效果</div>
            <div className="text-xs text-emerald-700 space-y-1">
              <div>• μ 控制分布位置</div>
              <div>• σ 控制分布宽度</div>
              <div>• S {'>'} 0: 右偏（正偏）</div>
              <div>• S {'<'} 0: 左偏（负偏）</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            <defs>
              <linearGradient id="distGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="#fafafa" stroke="#e2e8f0" />

            <path
              d={`M ${scaleX(data[0].x)} ${scaleY(0)} ` + data.map(d => `L ${scaleX(d.x)} ${scaleY(d.y)}`).join(' ') + ` L ${scaleX(data[data.length - 1].x)} ${scaleY(0)} Z`}
              fill="url(#distGrad)"
              stroke="#10b981"
              strokeWidth={2.5}
            />

            <line x1={scaleX(mu)} y1={margin.top} x2={scaleX(mu)} y2={margin.top + chartH} stroke="#ef4444" strokeWidth={2} strokeDasharray="4,2" />

            <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
            <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

            <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
            <text x={15} y={height / 2} textAnchor="middle" fontSize="11" fill="#374151" transform={`rotate(-90, 15, ${height / 2})`}>f(x)</text>

            <text x={scaleX(mu)} y={margin.top - 8} textAnchor="middle" fontSize="10" fill="#ef4444" fontWeight="bold">μ={mu.toFixed(1)}</text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        通过调节参数观察分布形状的变化。μ平移曲线，σ改变宽度，偏度S改变对称性。
      </div>
    </div>
  );
}
