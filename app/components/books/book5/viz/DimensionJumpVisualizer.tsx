'use client';
import { useState } from 'react';

export default function DimensionJumpVisualizer() {
  const [dimension, setDimension] = useState<1 | 2 | 3>(2);

  const data1D = Array.from({ length: 20 }, (_, i) => ({ x: 2 + i * 0.3 + Math.random() * 0.3 }));
  const data2D = Array.from({ length: 30 }, () => ({ x: 2 + Math.random() * 6, y: 2 + Math.random() * 6 }));

  const width = 350, height = 300;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const scaleX = (x: number) => margin.left + ((x - 2) / 6) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - 2) / 6) * chartH;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">📐 维度跃迁可视化</h3>
        <p className="text-sm text-slate-500">从1D到2D到3D</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">维度选择</div>
            <div className="space-y-2">
              {[
                { dim: 1 as const, label: '1维 (线)' },
                { dim: 2 as const, label: '2维 (面)' },
                { dim: 3 as const, label: '3维 (体)' },
              ].map(d => (
                <button
                  key={d.dim}
                  onClick={() => setDimension(d.dim)}
                  className={`w-full px-3 py-2 rounded-lg text-sm transition ${
                    dimension === d.dim ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">当前维度</div>
            <div className="text-xs text-amber-700 space-y-1">
              {dimension === 1 && <div>1维：数轴上的点</div>}
              {dimension === 2 && <div>2维：平面上的点 (x, y)</div>}
              {dimension === 3 && <div>3维：空间中的点 (x, y, z)</div>}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            {dimension === 1 && (
              <>
                <line x1={margin.left} y1={height / 2} x2={margin.left + chartW} y2={height / 2} stroke="#64748b" strokeWidth={2} />
                {data1D.map((d, i) => (
                  <circle key={i} cx={scaleX(d.x)} cy={height / 2} r={5} fill="#f59e0b" fillOpacity={0.7} />
                ))}
                <text x={width / 2} y={height - 10} textAnchor="middle" fontSize="11" fill="#374151">X 轴</text>
              </>
            )}

            {dimension === 2 && (
              <>
                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="#fef3c7" fillOpacity={0.3} stroke="#e2e8f0" />
                {data2D.map((d, i) => (
                  <circle key={i} cx={scaleX(d.x)} cy={scaleY(d.y)} r={5} fill="#f59e0b" fillOpacity={0.7} />
                ))}
                <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
                <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
                <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">X</text>
                <text x={15} y={height / 2} textAnchor="middle" fontSize="11" fill="#374151" transform={`rotate(-90, 15, ${height / 2})`}>Y</text>
              </>
            )}

            {dimension === 3 && (
              <>
                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="#fef3c7" fillOpacity={0.2} stroke="#e2e8f0" />
                {data2D.map((d, i) => {
                  const z = Math.random() * 3;
                  const scale = 1 + z * 0.2;
                  return (
                    <circle
                      key={i}
                      cx={scaleX(d.x) - z * 10}
                      cy={scaleY(d.y) - z * 10}
                      r={5 * scale}
                      fill="#f59e0b"
                      fillOpacity={0.5 + z * 0.1}
                    />
                  );
                })}
                <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
                <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
                <line x1={margin.left} y1={margin.top + chartH} x2={margin.left - 40} y2={margin.top + chartH - 40} stroke="#94a3b8" strokeDasharray="3,2" />
                <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="10" fill="#374151">X</text>
                <text x={15} y={height / 2} textAnchor="middle" fontSize="10" fill="#374151" transform={`rotate(-90, 15, ${height / 2})`}>Y</text>
                <text x={margin - 35} y={margin + chartH - 45} fontSize="10" fill="#64748b">Z</text>
              </>
            )}
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        维度增加使数据表达能力增强，但也增加了计算复杂度和可视化难度（维度诅咒）。
      </div>
    </div>
  );
}
