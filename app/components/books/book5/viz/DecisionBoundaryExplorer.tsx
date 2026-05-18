'use client';
import { useState } from 'react';

export default function DecisionBoundaryExplorer() {
  const [threshold, setThreshold] = useState(0.5);

  const class0 = Array.from({ length: 30 }, () => ({
    x: 2 + Math.random() * 3,
    y: 2 + Math.random() * 3,
    label: 0,
  }));

  const class1 = Array.from({ length: 30 }, () => ({
    x: 5 + Math.random() * 3,
    y: 5 + Math.random() * 3,
    label: 1,
  }));

  const data = [...class0, ...class1];

  const width = 360, height = 360;
  const margin = 40;
  const chartSize = width - margin * 2;

  const xMin = 0, xMax = 10;
  const yMin = 0, yMax = 10;

  const scaleX = (x: number) => margin + ((x - xMin) / (xMax - xMin)) * chartSize;
  const scaleY = (y: number) => margin + chartSize - ((y - yMin) / (yMax - yMin)) * chartSize;

  const boundaryX = threshold * 10;

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎯 决策边界探索器</h3>
        <p className="text-sm text-slate-500">调节阈值观察分类结果</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">决策阈值</div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>{threshold.toFixed(2)}</span>
              </div>
              <input type="range" min={0.1} max={0.9} step={0.05} value={threshold} onChange={e => setThreshold(parseFloat(e.target.value))} className="w-full accent-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">分类统计</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">类别0</span>
                <span className="font-mono font-medium text-blue-600">{class0.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">类别1</span>
                <span className="font-mono font-medium text-orange-600">{class1.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-sm font-medium text-green-800 mb-2">决策规则</div>
            <div className="text-xs text-green-700">
              x {'<'} {boundaryX.toFixed(1)} → 类别0<br />
              x ≥ {boundaryX.toFixed(1)} → 类别1
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            <rect x={margin} y={margin} width={chartSize} height={chartSize} fill="#fafafa" stroke="#e2e8f0" />

            <line x1={scaleX(boundaryX)} y1={margin} x2={scaleX(boundaryX)} y2={margin + chartSize} stroke="#10b981" strokeWidth={3} strokeDasharray="6,3" />

            {data.map((d, i) => (
              <circle
                key={i}
                cx={scaleX(d.x)}
                cy={scaleY(d.y)}
                r={5}
                fill={d.label === 0 ? '#3b82f6' : '#f97316'}
                fillOpacity={0.7}
              />
            ))}

            <line x1={margin} y1={margin + chartSize} x2={margin + chartSize} y2={margin + chartSize} stroke="#64748b" strokeWidth={1.5} />
            <line x1={margin} y1={margin} x2={margin} y2={margin + chartSize} stroke="#64748b" strokeWidth={1.5} />

            {[0, 2, 4, 6, 8, 10].map(v => (
              <g key={v}>
                <text x={scaleX(v)} y={margin + chartSize + 18} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
                <text x={margin - 12} y={scaleY(v) + 4} textAnchor="end" fontSize="9" fill="#64748b">{v}</text>
              </g>
            ))}

            <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">X</text>
            <text x={12} y={height / 2} textAnchor="middle" fontSize="11" fill="#374151" transform={`rotate(-90, 12, ${height / 2})`}>Y</text>

            <text x={scaleX(boundaryX)} y={margin - 10} textAnchor="middle" fontSize="10" fill="#10b981" fontWeight="bold">边界 x={boundaryX.toFixed(1)}</text>

            <rect x={margin + 10} y={margin + 10} width={80} height={50} fill="white" fillOpacity={0.9} rx={4} stroke="#e2e8f0" />
            <circle cx={margin + 20} cy={margin + 25} r={4} fill="#3b82f6" />
            <text x={margin + 28} y={margin + 28} fontSize="9" fill="#3b82f6">类别0</text>
            <circle cx={margin + 20} cy={margin + 45} r={4} fill="#f97316" />
            <text x={margin + 28} y={margin + 48} fontSize="9" fill="#f97316">类别1</text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        决策边界分隔不同类别。调节阈值观察分类结果的变化。实际应用中需要权衡准确率和召回率。
      </div>
    </div>
  );
}
