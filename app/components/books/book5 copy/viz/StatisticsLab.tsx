'use client';
import React, { useState, useCallback, useMemo } from 'react';

interface DataPoint {
  id: number;
  value: number;
}

export default function StatisticsLab() {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([
    { id: 1, value: 20 },
    { id: 2, value: 40 },
    { id: 3, value: 60 },
    { id: 4, value: 50 },
    { id: 5, value: 30 },
    { id: 6, value: 70 },
    { id: 7, value: 45 },
    { id: 8, value: 55 },
  ]);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const [hoveredStat, setHoveredStat] = useState<string | null>(null);

  const stats = useMemo(() => {
    const values = dataPoints.map(p => p.value);
    const n = values.length;
    const mean = values.reduce((a, b) => a + b, 0) / n;
    const sortedValues = [...values].sort((a, b) => a - b);
    const median = n % 2 === 0
      ? (sortedValues[n / 2 - 1] + sortedValues[n / 2]) / 2
      : sortedValues[Math.floor(n / 2)];
    
    const variance = values.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / n;
    const std = Math.sqrt(variance);
    
    const skewness = std === 0 ? 0 : values.reduce((sum, x) => sum + Math.pow((x - mean) / std, 3), 0) / n;
    const kurtosis = std === 0 ? 0 : values.reduce((sum, x) => sum + Math.pow((x - mean) / std, 4), 0) / n;
    
    const range = Math.max(...values) - Math.min(...values);
    const q1Index = Math.floor(n * 0.25);
    const q3Index = Math.floor(n * 0.75);
    const q1 = sortedValues[q1Index];
    const q3 = sortedValues[q3Index];
    const iqr = q3 - q1;

    return {
      mean: mean.toFixed(2),
      median: median.toFixed(2),
      std: std.toFixed(2),
      variance: variance.toFixed(2),
      range: range.toFixed(2),
      skewness: skewness.toFixed(3),
      kurtosis: kurtosis.toFixed(3),
      q1: q1.toFixed(2),
      q3: q3.toFixed(2),
      iqr: iqr.toFixed(2),
      min: Math.min(...values).toFixed(2),
      max: Math.max(...values).toFixed(2),
      rawMean: mean,
      rawStd: std,
    };
  }, [dataPoints]);

  const handleDrag = useCallback((e: React.MouseEvent, id: number) => {
    e.preventDefault();
    setDraggedId(id);
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      const container = document.getElementById('data-viz-container');
      if (!container) return;
      
      const rect = container.getBoundingClientRect();
      const y = moveEvent.clientY - rect.top;
      const containerHeight = rect.height - 40;
      const newValue = Math.max(0, Math.min(100, 100 - (y / containerHeight) * 100));
      
      setDataPoints(prev =>
        prev.map(p => p.id === id ? { ...p, value: newValue } : p)
      );
    };
    
    const handleMouseUp = () => {
      setDraggedId(null);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, []);

  const addDataPoint = () => {
    const newId = Math.max(...dataPoints.map(p => p.id)) + 1;
    setDataPoints([...dataPoints, { id: newId, value: 50 }]);
  };

  const removeDataPoint = () => {
    if (dataPoints.length > 3) {
      setDataPoints(dataPoints.slice(0, -1));
    }
  };

  const resetData = () => {
    setDataPoints([
      { id: 1, value: 20 },
      { id: 2, value: 40 },
      { id: 3, value: 60 },
      { id: 4, value: 50 },
      { id: 5, value: 30 },
      { id: 6, value: 70 },
      { id: 7, value: 45 },
      { id: 8, value: 55 },
    ]);
  };

  const containerHeight = 320;
  const meanY = containerHeight - 40 - (stats.rawMean / 100) * (containerHeight - 40);
  const stdTop = containerHeight - 40 - ((stats.rawMean + stats.rawStd) / 100) * (containerHeight - 40);
  const stdBottom = containerHeight - 40 - ((stats.rawMean - stats.rawStd) / 100) * (containerHeight - 40);

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border-2 border-blue-200 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <span className="text-3xl">馃И</span>
            缁熻瀹為獙瀹?Statistics Lab
          </h3>
          <p className="text-slate-600 mt-2">鎷栧姩鏁版嵁鐐?瑙傚療缁熻閲忕殑瀹炴椂鍙樺寲</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={addDataPoint}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
          >
            + 娣诲姞
          </button>
          <button
            onClick={removeDataPoint}
            disabled={dataPoints.length <= 3}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            - 鍒犻櫎
          </button>
          <button
            onClick={resetData}
            className="px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
          >
            鈫?閲嶇疆
          </button>
        </div>
      </div>

      {/* 鍙鍖栧尯鍩?- 鍏ㄥ */}
      <div className="bg-white rounded-xl p-6 shadow-md mb-6">
        <h4 className="font-bold text-slate-700 mb-4">鏁版嵁鍙鍖?/h4>
          <div
            id="data-viz-container"
            className="relative bg-gradient-to-b from-slate-50 to-white rounded-lg border-2 border-slate-200"
            style={{ height: `${containerHeight}px` }}
          >
            {/* Y杞村埢搴?*/}
            <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between py-5 text-xs text-slate-500">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>

            {/* 鍧囧€肩嚎 */}
            <div
              className={`absolute left-12 right-0 h-0.5 transition-all ${
                hoveredStat === 'mean' ? 'bg-blue-600' : 'bg-blue-400'
              }`}
              style={{ top: `${meanY}px` }}
              onMouseEnter={() => setHoveredStat('mean')}
              onMouseLeave={() => setHoveredStat(null)}
            >
              <span className="absolute -top-6 right-2 text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded">
                渭 = {stats.mean}
              </span>
            </div>

            {/* 鏍囧噯宸尯鍩?*/}
            <div
              className={`absolute left-12 right-0 transition-all ${
                hoveredStat === 'std' ? 'bg-purple-200' : 'bg-purple-100'
              }`}
              style={{
                top: `${stdTop}px`,
                height: `${stdBottom - stdTop}px`,
              }}
              onMouseEnter={() => setHoveredStat('std')}
              onMouseLeave={() => setHoveredStat(null)}
            >
              <span className="absolute top-1/2 -translate-y-1/2 right-2 text-xs font-bold text-purple-700 bg-white px-2 py-1 rounded">
                渭 卤 蟽
              </span>
            </div>

            {/* 鏁版嵁鐐?*/}
            {dataPoints.map((point, idx) => {
              const y = containerHeight - 40 - (point.value / 100) * (containerHeight - 40);
              const containerEl = document.getElementById('data-viz-container');
              const containerWidth = containerEl ? containerEl.clientWidth - 120 : 800;
              const x = 60 + idx * (containerWidth / dataPoints.length);
              
              return (
                <div
                  key={point.id}
                  className={`absolute w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white cursor-move transition-all ${
                    draggedId === point.id ? 'scale-125 bg-orange-500 shadow-lg' : 'bg-cyan-500 hover:bg-cyan-600'
                  }`}
                  style={{
                    left: `${x}px`,
                    top: `${y}px`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onMouseDown={(e) => handleDrag(e, point.id)}
                >
                  {point.value.toFixed(0)}
                </div>
              );
            })}
          </div>
        </div>

        {/* 缁熻閲忎华琛ㄦ澘 - 鍏ㄥ4鍒?*/}
        <div>
          <h4 className="font-bold text-slate-700 mb-4">缁熻閲忎华琛ㄦ澘</h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              icon="馃搳"
              label="鍧囧€?Mean"
              value={stats.mean}
              color="blue"
              hovered={hoveredStat === 'mean'}
              onHover={() => setHoveredStat('mean')}
              onLeave={() => setHoveredStat(null)}
              formula="渭 = (1/n)危x岬?
            />
            <StatCard
              icon="馃搷"
              label="涓綅鏁?Median"
              value={stats.median}
              color="green"
              hovered={hoveredStat === 'median'}
              onHover={() => setHoveredStat('median')}
              onLeave={() => setHoveredStat(null)}
              formula="50% 鍒嗕綅鏁?
            />
            <StatCard
              icon="馃搹"
              label="鏍囧噯宸?Std"
              value={stats.std}
              color="purple"
              hovered={hoveredStat === 'std'}
              onHover={() => setHoveredStat('std')}
              onLeave={() => setHoveredStat(null)}
              formula="蟽 = 鈭歏ar(X)"
            />
            <StatCard
              icon="馃搻"
              label="鏂瑰樊 Variance"
              value={stats.variance}
              color="indigo"
              hovered={hoveredStat === 'variance'}
              onHover={() => setHoveredStat('variance')}
              onLeave={() => setHoveredStat(null)}
              formula="蟽虏 = (1/n)危(x岬?渭)虏"
            />
            <StatCard
              icon="鈫旓笍"
              label="鏋佸樊 Range"
              value={stats.range}
              color="orange"
              hovered={hoveredStat === 'range'}
              onHover={() => setHoveredStat('range')}
              onLeave={() => setHoveredStat(null)}
              formula="max - min"
            />
            <StatCard
              icon="馃搳"
              label="IQR"
              value={stats.iqr}
              color="teal"
              hovered={hoveredStat === 'iqr'}
              onHover={() => setHoveredStat('iqr')}
              onLeave={() => setHoveredStat(null)}
              formula="Q鈧?- Q鈧?
            />
            <StatCard
              icon="鈫楋笍"
              label="鍋忓害 Skewness"
              value={stats.skewness}
              color="rose"
              hovered={hoveredStat === 'skewness'}
              onHover={() => setHoveredStat('skewness')}
              onLeave={() => setHoveredStat(null)}
              formula="E[(X-渭)鲁]/蟽鲁"
            />
            <StatCard
              icon="鉀帮笍"
              label="宄板害 Kurtosis"
              value={stats.kurtosis}
              color="amber"
              hovered={hoveredStat === 'kurtosis'}
              onHover={() => setHoveredStat('kurtosis')}
              onLeave={() => setHoveredStat(null)}
              formula="E[(X-渭)鈦碷/蟽鈦?
            />
          </div>
        </div>

        {/* 鎻愮ず鍖哄煙 - 涓ゅ垪 */}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg p-4 border-l-4 border-yellow-500">
            <div className="flex items-start gap-2">
              <span className="text-xl">馃挕</span>
              <div>
                <div className="font-bold text-yellow-800 mb-1">瀹炴椂鍥犳灉鍏崇郴</div>
                <p className="text-yellow-900 text-sm">
                  鎷栧姩浠绘剰鏁版嵁鐐?鎵€鏈夌粺璁￠噺绔嬪嵆鏇存柊!杩欑<strong>鍗虫椂鍙嶉</strong>甯姪浣犵悊瑙ｆ暟鎹笌缁熻閲忕殑鍥犳灉鍏崇郴銆?
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="flex items-start gap-2">
              <span className="text-xl">馃幆</span>
              <div>
                <div className="font-bold text-blue-800 mb-1">鎺㈢储寤鸿</div>
                <ul className="text-blue-900 text-sm space-y-1">
                  <li>鈥?灏濊瘯璁╂墍鏈夌偣鑱氶泦鈫掕瀵熸爣鍑嗗樊鍙樺皬</li>
                  <li>鈥?灏嗙偣鎷夊悜涓€渚р啋瑙傚療鍋忓害鍙樺寲</li>
                  <li>鈥?娣诲姞鏋佺鍊尖啋瑙傚療鍧囧€紇s涓綅鏁?/li>
                </ul>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}

interface StatCardProps {
  icon: string;
  label: string;
  value: string;
  color: string;
  hovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  formula: string;
}

function StatCard({ icon, label, value, color, hovered, onHover, onLeave, formula }: StatCardProps) {
  const colorMap: Record<string, { bg: string; text: string; border: string }> = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    green: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
    teal: { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' },
    rose: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  };

  const colors = colorMap[color];

  return (
    <div
      className={`${colors.bg} rounded-lg p-3 border-2 ${colors.border} transition-all cursor-pointer ${
        hovered ? 'scale-105 shadow-lg' : 'hover:scale-102'
      }`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div className="flex items-center gap-2 mb-1">
        <span>{icon}</span>
        <span className={`text-xs font-medium ${colors.text}`}>{label}</span>
      </div>
      <div className={`text-2xl font-bold ${colors.text}`}>{value}</div>
      <div className="text-xs text-slate-500 mt-1 font-mono">{formula}</div>
    </div>
  );
}
