'use client';
import { useState } from 'react';

export default function LinearSeparabilityPlay() {
  const [datasetType, setDatasetType] = useState<'separable' | 'nonseparable' | 'margin'>('separable');
  const [w1, setW1] = useState(1);
  const [w2, setW2] = useState(-1);
  const [b, setB] = useState(0);

  const datasets = {
    separable: {
      positive: [{ x: 2, y: 1 }, { x: 1.5, y: 2 }, { x: 2.5, y: 1.5 }, { x: 1, y: 1.5 }],
      negative: [{ x: -1, y: -1 }, { x: -1.5, y: -0.5 }, { x: -0.5, y: -1.5 }, { x: -2, y: -1 }]
    },
    nonseparable: {
      positive: [{ x: 1, y: 1 }, { x: -1, y: 1 }, { x: 0, y: 0.5 }],
      negative: [{ x: 0, y: 0 }, { x: 1, y: -1 }, { x: -1, y: -1 }]
    },
    margin: {
      positive: [{ x: 1.5, y: 0.5 }, { x: 2, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 0 }],
      negative: [{ x: -1.5, y: -0.5 }, { x: -2, y: -1 }, { x: -1, y: -1 }, { x: -2, y: 0 }]
    }
  };

  const data = datasets[datasetType];
  const allPoints = [...data.positive.map(p => ({ ...p, label: 1 })), ...data.negative.map(p => ({ ...p, label: -1 }))];

  // Check classification
  const classify = (x: number, y: number) => w1 * x + w2 * y + b;
  
  const correctCount = allPoints.filter(p => {
    const pred = classify(p.x, p.y);
    return (pred > 0 && p.label === 1) || (pred < 0 && p.label === -1);
  }).length;

  const accuracy = (correctCount / allPoints.length * 100);
  const isSeparated = correctCount === allPoints.length;

  // Margin calculation (distance of closest point to hyperplane)
  const normW = Math.sqrt(w1 * w1 + w2 * w2);
  const margins = allPoints.map(p => Math.abs(classify(p.x, p.y)) / normW);
  const minMargin = Math.min(...margins);

  // Line endpoints
  const getLinePoints = () => {
    if (Math.abs(w2) > Math.abs(w1)) {
      const x1 = -3, x2 = 3;
      return { x1, y1: -(w1 * x1 + b) / w2, x2, y2: -(w1 * x2 + b) / w2 };
    } else {
      const y1 = -3, y2 = 3;
      return { x1: -(w2 * y1 + b) / w1, y1, x2: -(w2 * y2 + b) / w1, y2 };
    }
  };

  const line = (w1 !== 0 || w2 !== 0) ? getLinePoints() : null;

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 线性可分性</h3>
        <p className="text-sm text-slate-500">能否用一条直线分开两类点？</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">数据集</div>
            <div className="flex gap-2">
              <button onClick={() => setDatasetType('separable')}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition ${
                  datasetType === 'separable' ? 'bg-emerald-500 text-white' : 'bg-slate-100'
                }`}>可分</button>
              <button onClick={() => setDatasetType('nonseparable')}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition ${
                  datasetType === 'nonseparable' ? 'bg-emerald-500 text-white' : 'bg-slate-100'
                }`}>不可分</button>
              <button onClick={() => setDatasetType('margin')}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition ${
                  datasetType === 'margin' ? 'bg-emerald-500 text-white' : 'bg-slate-100'
                }`}>大间隔</button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">调节分类器</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-8">w₁</span>
                <input type="range" min="-2" max="2" step="0.1" value={w1}
                  onChange={(e) => setW1(parseFloat(e.target.value))}
                  className="flex-1 accent-emerald-500" />
                <span className="w-8">{w1}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-8">w₂</span>
                <input type="range" min="-2" max="2" step="0.1" value={w2}
                  onChange={(e) => setW2(parseFloat(e.target.value))}
                  className="flex-1 accent-emerald-500" />
                <span className="w-8">{w2}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-8">b</span>
                <input type="range" min="-3" max="3" step="0.1" value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="flex-1 accent-emerald-500" />
                <span className="w-8">{b}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`rounded-lg p-3 ${isSeparated ? 'bg-emerald-100' : 'bg-amber-100'}`}>
              <div className="text-xs text-slate-500">准确率</div>
              <div className={`text-xl font-bold ${isSeparated ? 'text-emerald-600' : 'text-amber-600'}`}>
                {accuracy.toFixed(0)}%
              </div>
              <div className="text-xs">{correctCount}/{allPoints.length} 正确</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">最小间隔</div>
              <div className="text-xl font-bold text-emerald-600">{minMargin.toFixed(2)}</div>
              <div className="text-xs">到最近点</div>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${isSeparated ? 'bg-emerald-100' : 'bg-rose-100'}`}>
            <div className={`text-sm font-medium ${isSeparated ? 'text-emerald-700' : 'text-rose-700'}`}>
              {isSeparated ? '✓ 完美分离！' : '✗ 存在分类错误'}
            </div>
            <div className={`text-xs mt-1 ${isSeparated ? 'text-emerald-600' : 'text-rose-600'}`}>
              {datasetType === 'nonseparable' && !isSeparated 
                ? '此数据集线性不可分'
                : isSeparated ? 'SVM 会寻找最大间隔分类器' : '调节参数尝试分离'
              }
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridLS" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridLS)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Decision boundary */}
            {line && (
              <line
                x1={toScreen(line.x1, line.y1).x} y1={toScreen(line.x1, line.y1).y}
                x2={toScreen(line.x2, line.y2).x} y2={toScreen(line.x2, line.y2).y}
                stroke="#10b981" strokeWidth="3" />
            )}

            {/* Margin lines */}
            {isSeparated && line && normW > 0 && (
              <>
                <line
                  x1={toScreen(line.x1 + minMargin * w1 / normW, line.y1 + minMargin * w2 / normW).x}
                  y1={toScreen(line.x1 + minMargin * w1 / normW, line.y1 + minMargin * w2 / normW).y}
                  x2={toScreen(line.x2 + minMargin * w1 / normW, line.y2 + minMargin * w2 / normW).x}
                  y2={toScreen(line.x2 + minMargin * w1 / normW, line.y2 + minMargin * w2 / normW).y}
                  stroke="#10b981" strokeWidth="1" strokeDasharray="4 2" opacity="0.5" />
                <line
                  x1={toScreen(line.x1 - minMargin * w1 / normW, line.y1 - minMargin * w2 / normW).x}
                  y1={toScreen(line.x1 - minMargin * w1 / normW, line.y1 - minMargin * w2 / normW).y}
                  x2={toScreen(line.x2 - minMargin * w1 / normW, line.y2 - minMargin * w2 / normW).x}
                  y2={toScreen(line.x2 - minMargin * w1 / normW, line.y2 - minMargin * w2 / normW).y}
                  stroke="#10b981" strokeWidth="1" strokeDasharray="4 2" opacity="0.5" />
              </>
            )}

            {/* Positive class (circles) */}
            {data.positive.map((p, i) => {
              const pred = classify(p.x, p.y);
              const correct = pred > 0;
              return (
                <circle key={`pos-${i}`} cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                  r="8" fill={correct ? '#3b82f6' : '#ef4444'} stroke="white" strokeWidth="2" />
              );
            })}

            {/* Negative class (squares) */}
            {data.negative.map((p, i) => {
              const pred = classify(p.x, p.y);
              const correct = pred < 0;
              return (
                <rect key={`neg-${i}`}
                  x={toScreen(p.x, p.y).x - 6} y={toScreen(p.x, p.y).y - 6}
                  width="12" height="12"
                  fill={correct ? '#f97316' : '#ef4444'} stroke="white" strokeWidth="2" />
              );
            })}

            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            {/* Legend */}
            <g transform="translate(20, 260)">
              <circle cx="8" cy="8" r="6" fill="#3b82f6" />
              <text x="20" y="11" fontSize="9" fill="#64748b">正类</text>
              <rect x="55" y="2" width="10" height="10" fill="#f97316" />
              <text x="70" y="11" fontSize="9" fill="#64748b">负类</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>SVM 目标</strong>：找到最大间隔的分类超平面，间隔越大泛化能力越强。
      </div>
    </div>
  );
}
