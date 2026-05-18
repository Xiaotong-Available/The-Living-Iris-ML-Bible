'use client';

import { useState, useEffect } from 'react';

interface DataPoint {
  id: number;
  value: number;
}

const StatisticsLab = () => {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([
    { id: 1, value: 5 },
    { id: 2, value: 8 },
    { id: 3, value: 12 },
    { id: 4, value: 15 },
    { id: 5, value: 18 },
    { id: 6, value: 22 },
    { id: 7, value: 25 },
  ]);
  
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const [showOutlier, setShowOutlier] = useState(false);

  const minValue = 0;
  const maxValue = 30;
  const chartHeight = 200;
  const chartWidth = 600;

  const calculateStatistics = () => {
    const values = dataPoints.map(p => p.value).sort((a, b) => a - b);
    const n = values.length;
    
    const mean = values.reduce((sum, v) => sum + v, 0) / n;
    
    const median = n % 2 === 0 
      ? (values[n/2 - 1] + values[n/2]) / 2 
      : values[Math.floor(n/2)];
    
    const counts = new Map<number, number>();
    values.forEach(v => counts.set(v, (counts.get(v) || 0) + 1));
    const maxCount = Math.max(...counts.values());
    const modes = Array.from(counts.entries())
      .filter(([_, count]) => count === maxCount)
      .map(([value, _]) => value);
    const mode = maxCount > 1 ? modes[0] : null;
    
    const variance = values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / (n - 1);
    const stdDev = Math.sqrt(variance);
    
    const range = values[n - 1] - values[0];
    
    const q1 = values[Math.floor(n * 0.25)];
    const q3 = values[Math.floor(n * 0.75)];
    const iqr = q3 - q1;
    
    const cv = (stdDev / mean) * 100;
    
    return { mean, median, mode, variance, stdDev, range, q1, q3, iqr, cv, values };
  };

  const stats = calculateStatistics();

  const handleMouseDown = (id: number) => {
    setDraggingId(id);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (draggingId === null) return;
    
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const y = e.clientY - rect.top;
    
    const newValue = Math.max(minValue, Math.min(maxValue, 
      maxValue - (y / chartHeight) * (maxValue - minValue)
    ));
    
    setDataPoints(prev => prev.map(p => 
      p.id === draggingId ? { ...p, value: Math.round(newValue * 10) / 10 } : p
    ));
  };

  const handleMouseUp = () => {
    setDraggingId(null);
  };

  const addOutlier = () => {
    if (!showOutlier) {
      const newId = Math.max(...dataPoints.map(p => p.id)) + 1;
      setDataPoints([...dataPoints, { id: newId, value: 2 }]);
      setShowOutlier(true);
    } else {
      setDataPoints(dataPoints.filter(p => p.value !== 2 || p.id <= 7));
      setShowOutlier(false);
    }
  };

  const resetData = () => {
    setDataPoints([
      { id: 1, value: 5 },
      { id: 2, value: 8 },
      { id: 3, value: 12 },
      { id: 4, value: 15 },
      { id: 5, value: 18 },
      { id: 6, value: 22 },
      { id: 7, value: 25 },
    ]);
    setShowOutlier(false);
  };

  const yToValue = (value: number) => {
    return chartHeight - ((value - minValue) / (maxValue - minValue)) * chartHeight;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-800 mb-2">统计实验室</h3>
        <p className="text-sm text-slate-600 mb-3">
          拖拽数据点上下移动，观察统计量如何实时变化
        </p>
        <div className="flex gap-2">
          <button
            onClick={addOutlier}
            className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white text-sm rounded-lg transition-colors"
          >
            {showOutlier ? '移除极端值' : '添加极端值'}
          </button>
          <button
            onClick={resetData}
            className="px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white text-sm rounded-lg transition-colors"
          >
            重置
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <svg
            width={chartWidth}
            height={chartHeight}
            className="border border-slate-200 rounded-lg bg-slate-50 cursor-move"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <line 
              x1={50} y1={yToValue(stats.mean)} 
              x2={chartWidth - 20} y2={yToValue(stats.mean)}
              stroke="#3b82f6" strokeWidth={2} strokeDasharray="5,5"
            />
            <text x={chartWidth - 15} y={yToValue(stats.mean) - 5} className="text-xs" fill="#3b82f6">
              均值
            </text>
            
            <line 
              x1={50} y1={yToValue(stats.median)} 
              x2={chartWidth - 20} y2={yToValue(stats.median)}
              stroke="#10b981" strokeWidth={2} strokeDasharray="3,3"
            />
            <text x={chartWidth - 15} y={yToValue(stats.median) + 12} className="text-xs" fill="#10b981">
              中位数
            </text>
            
            <line x1={50} y1={0} x2={50} y2={chartHeight} stroke="#94a3b8" strokeWidth={1}/>
            <line x1={50} y1={chartHeight} x2={chartWidth - 20} y2={chartHeight} stroke="#94a3b8" strokeWidth={1}/>
            
            {[0, 10, 20, 30].map(val => (
              <g key={val}>
                <line x1={45} y1={yToValue(val)} x2={50} y2={yToValue(val)} stroke="#94a3b8"/>
                <text x={35} y={yToValue(val) + 4} className="text-xs" fill="#64748b" textAnchor="end">
                  {val}
                </text>
              </g>
            ))}
            
            {dataPoints.map((point, index) => {
              const x = 80 + index * 70;
              const y = yToValue(point.value);
              const isOutlier = point.value < 4;
              
              return (
                <g key={point.id}>
                  <line x1={x} y1={chartHeight} x2={x} y2={y} 
                    stroke={isOutlier ? "#ef4444" : "#8b5cf6"} 
                    strokeWidth={2}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={draggingId === point.id ? 10 : 8}
                    fill={isOutlier ? "#ef4444" : "#8b5cf6"}
                    stroke="white"
                    strokeWidth={2}
                    onMouseDown={() => handleMouseDown(point.id)}
                    className="cursor-grab active:cursor-grabbing"
                    style={{ transition: draggingId === point.id ? 'none' : 'all 0.2s' }}
                  />
                  <text x={x} y={y - 15} className="text-xs font-semibold" 
                    fill={isOutlier ? "#ef4444" : "#8b5cf6"} textAnchor="middle">
                    {point.value.toFixed(1)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="space-y-3">
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-blue-900">均值 (Mean)</span>
              <span className="text-lg font-bold text-blue-700">{stats.mean.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-green-50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-green-900">中位数 (Median)</span>
              <span className="text-lg font-bold text-green-700">{stats.median.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-rose-50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-rose-900">众数 (Mode)</span>
              <span className="text-lg font-bold text-rose-700">
                {stats.mode !== null ? stats.mode.toFixed(1) : '无'}
              </span>
            </div>
          </div>

          <div className="bg-purple-50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-purple-900">标准差 (SD)</span>
              <span className="text-lg font-bold text-purple-700">{stats.stdDev.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-indigo-50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-indigo-900">方差 (Var)</span>
              <span className="text-lg font-bold text-indigo-700">{stats.variance.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-amber-50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-amber-900">极差 (Range)</span>
              <span className="text-lg font-bold text-amber-700">{stats.range.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-cyan-50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-cyan-900">四分位距 (IQR)</span>
              <span className="text-lg font-bold text-cyan-700">{stats.iqr.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-teal-50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-teal-900">变异系数 (CV)</span>
              <span className="text-lg font-bold text-teal-700">{stats.cv.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-gradient-to-r from-amber-50 to-yellow-50 p-4 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900 font-semibold mb-2">💡 探索建议</p>
        <ul className="text-xs text-slate-700 space-y-1">
          <li>• 添加极端值，观察<strong>均值</strong>大幅变化，但<strong>中位数</strong>稳定</li>
          <li>• 将数据点聚集在一起，观察<strong>标准差</strong>和<strong>IQR</strong>减小</li>
          <li>• 使数据点分散，观察<strong>极差</strong>和<strong>方差</strong>增大</li>
        </ul>
      </div>
    </div>
  );
};

export default StatisticsLab;
