'use client';
import { useState } from 'react';

export default function StatisticsLab() {
  const [points, setPoints] = useState([
    { x: 3, y: 4 },
    { x: 5, y: 6 },
    { x: 7, y: 5 },
    { x: 4, y: 7 },
    { x: 6, y: 8 },
    { x: 8, y: 7 },
  ]);

  const [dragging, setDragging] = useState<number | null>(null);

  const xValues = points.map(p => p.x);
  const yValues = points.map(p => p.y);
  const n = points.length;

  const mean = yValues.reduce((a, b) => a + b, 0) / n;
  const sorted = [...yValues].sort((a, b) => a - b);
  const median = n % 2 === 0 ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2 : sorted[Math.floor(n / 2)];
  const variance = yValues.reduce((sum, y) => sum + (y - mean) ** 2, 0) / n;
  const std = Math.sqrt(variance);
  const min = Math.min(...yValues);
  const max = Math.max(...yValues);
  const range = max - min;
  const q1 = sorted[Math.floor(n * 0.25)];
  const q3 = sorted[Math.floor(n * 0.75)];
  const iqr = q3 - q1;

  const width = 500, height = 300;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = 0, xMax = 10;
  const yMin = 0, yMax = 10;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  const handleMouseDown = (i: number) => setDragging(i);
  const handleMouseUp = () => setDragging(null);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (dragging === null) return;
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left - margin.left) / chartW) * (xMax - xMin) + xMin;
    const y = yMax - ((e.clientY - rect.top - margin.top) / chartH) * (yMax - yMin);
    
    const newPoints = [...points];
    newPoints[dragging] = { x: Math.max(xMin, Math.min(xMax, x)), y: Math.max(yMin, Math.min(yMax, y)) };
    setPoints(newPoints);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🧪 统计实验室</h3>
        <p className="text-sm text-slate-500">拖动数据点，实时观察统计量变化</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">集中趋势</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">均值</span>
                <span className="font-mono font-medium text-blue-600">{mean.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">中位数</span>
                <span className="font-mono font-medium text-indigo-600">{median.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">离散程度</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">标准差</span>
                <span className="font-mono font-medium">{std.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">方差</span>
                <span className="font-mono font-medium">{variance.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">极差</span>
                <span className="font-mono font-medium">{range.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">四分位距</span>
                <span className="font-mono font-medium">{iqr.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setPoints([
              { x: 3, y: 4 }, { x: 5, y: 6 }, { x: 7, y: 5 },
              { x: 4, y: 7 }, { x: 6, y: 8 }, { x: 8, y: 7 },
            ])}
            className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium"
          >
            重置数据
          </button>
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full cursor-move"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="#f8fafc" stroke="#e2e8f0" />

            <line x1={margin.left} y1={scaleY(mean)} x2={margin.left + chartW} y2={scaleY(mean)} stroke="#3b82f6" strokeWidth={2} strokeDasharray="6,3" />
            <line x1={margin.left} y1={scaleY(median)} x2={margin.left + chartW} y2={scaleY(median)} stroke="#6366f1" strokeWidth={2} strokeDasharray="4,2" />

            {points.map((p, i) => (
              <g key={i}>
                <line x1={scaleX(p.x)} y1={scaleY(p.y)} x2={scaleX(p.x)} y2={scaleY(mean)} stroke="#cbd5e1" strokeWidth={1} opacity={0.5} />
                <circle
                  cx={scaleX(p.x)}
                  cy={scaleY(p.y)}
                  r={8}
                  fill="#3b82f6"
                  stroke="white"
                  strokeWidth={2}
                  style={{ cursor: 'grab' }}
                  onMouseDown={() => handleMouseDown(i)}
                />
              </g>
            ))}

            <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
            <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

            {[0, 2, 4, 6, 8, 10].map(v => (
              <text key={v} x={margin.left - 8} y={scaleY(v) + 4} textAnchor="end" fontSize="9" fill="#64748b">{v}</text>
            ))}

            <text x={15} y={height / 2} textAnchor="middle" fontSize="11" fill="#374151" transform={`rotate(-90, 15, ${height / 2})`}>Y 值</text>

            <text x={margin.left + 10} y={scaleY(mean) - 8} fontSize="10" fill="#3b82f6" fontWeight="bold">μ={mean.toFixed(1)}</text>
            <text x={margin.left + chartW - 10} y={scaleY(median) - 8} textAnchor="end" fontSize="10" fill="#6366f1" fontWeight="bold">中位数={median.toFixed(1)}</text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        拖动蓝色数据点，观察均值、中位数等统计量的实时变化。理解统计量如何反映数据分布特征。
      </div>
    </div>
  );
}
