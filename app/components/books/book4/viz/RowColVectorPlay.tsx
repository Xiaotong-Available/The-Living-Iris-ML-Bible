'use client';
import { useState } from 'react';

export default function RowColVectorPlay() {
  const [view, setView] = useState<'row' | 'col'>('row');
  const [highlight, setHighlight] = useState(0);

  // Sample data matrix (4 samples, 3 features)
  const data = [
    [5.1, 3.5, 1.4],
    [4.9, 3.0, 1.4],
    [4.7, 3.2, 1.3],
    [4.6, 3.1, 1.5],
  ];

  const featureNames = ['花萼长', '花萼宽', '花瓣长'];
  const sampleNames = ['样本1', '样本2', '样本3', '样本4'];

  const rowColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
  const colColors = ['#8b5cf6', '#ec4899', '#06b6d4'];

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 行向量 vs 列向量</h3>
        <p className="text-sm text-slate-500">矩阵的两种视角：样本 vs 特征</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择视角</div>
            <div className="flex gap-2">
              <button onClick={() => setView('row')}
                className={`flex-1 py-2 text-sm rounded-lg font-medium transition ${
                  view === 'row' ? 'bg-blue-500 text-white' : 'bg-slate-100'
                }`}>行向量（样本）</button>
              <button onClick={() => setView('col')}
                className={`flex-1 py-2 text-sm rounded-lg font-medium transition ${
                  view === 'col' ? 'bg-purple-500 text-white' : 'bg-slate-100'
                }`}>列向量（特征）</button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              选择{view === 'row' ? '样本' : '特征'}
            </div>
            <div className="flex gap-2">
              {(view === 'row' ? sampleNames : featureNames).map((name, i) => (
                <button key={i} onClick={() => setHighlight(i)}
                  className={`flex-1 py-2 text-xs rounded-lg font-medium transition`}
                  style={{
                    backgroundColor: highlight === i
                      ? (view === 'row' ? rowColors[i] : colColors[i])
                      : '#f1f5f9',
                    color: highlight === i ? 'white' : '#64748b'
                  }}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className={`rounded-lg p-4 ${view === 'row' ? 'bg-blue-100' : 'bg-purple-100'}`}>
            <div className={`text-lg font-bold ${view === 'row' ? 'text-blue-700' : 'text-purple-700'}`}>
              {view === 'row' ? `行向量 x⁽${highlight + 1}⁾` : `列向量 x${highlight + 1}`}
            </div>
            <div className="font-mono text-sm mt-2">
              {view === 'row'
                ? `[${data[highlight].join(', ')}]`
                : `[${data.map(row => row[highlight]).join(', ')}]ᵀ`}
            </div>
            <div className="text-xs text-slate-600 mt-2">
              {view === 'row'
                ? '一个样本的所有特征值'
                : '所有样本的某一特征值'}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">矩阵维度</div>
            <div className="font-mono text-sm bg-slate-50 rounded p-2">
              <div>X ∈ ℝⁿˣᵈ</div>
              <div className="text-xs text-slate-500 mt-1">
                n = {data.length} 样本，d = {data[0].length} 特征
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">
              {view === 'row' ? '行向量的意义' : '列向量的意义'}
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              {view === 'row' ? (
                <>
                  <div>• 每行 = 一个数据点/样本</div>
                  <div>• 行数 n = 样本数量</div>
                  <div>• 行向量维度 = 特征数</div>
                  <div>• 常用于：数据可视化、聚类</div>
                </>
              ) : (
                <>
                  <div>• 每列 = 一个特征/变量</div>
                  <div>• 列数 d = 特征数量</div>
                  <div>• 列向量维度 = 样本数</div>
                  <div>• 常用于：统计分析、相关性</div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">数据矩阵 X</div>
          <svg viewBox="0 0 280 280" className="w-full">
            <defs>
              <pattern id="gridRC" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="280" height="280" fill="url(#gridRC)" />

            {/* Feature labels */}
            {featureNames.map((name, j) => (
              <text key={`fl-${j}`} x={80 + j * 60} y={35} fontSize="10"
                fill={view === 'col' && highlight === j ? colColors[j] : '#64748b'}
                textAnchor="middle" fontWeight={view === 'col' && highlight === j ? 'bold' : 'normal'}>
                {name}
              </text>
            ))}

            {/* Sample labels */}
            {sampleNames.map((name, i) => (
              <text key={`sl-${i}`} x={25} y={70 + i * 50} fontSize="10"
                fill={view === 'row' && highlight === i ? rowColors[i] : '#64748b'}
                textAnchor="end" fontWeight={view === 'row' && highlight === i ? 'bold' : 'normal'}>
                {name}
              </text>
            ))}

            {/* Matrix bracket left */}
            <path d="M 40 45 L 35 45 L 35 245 L 40 245" fill="none" stroke="#374151" strokeWidth="2" />
            {/* Matrix bracket right */}
            <path d="M 240 45 L 245 45 L 245 245 L 240 245" fill="none" stroke="#374151" strokeWidth="2" />

            {/* Matrix cells */}
            {data.map((row, i) => (
              row.map((val, j) => {
                const isHighlightRow = view === 'row' && highlight === i;
                const isHighlightCol = view === 'col' && highlight === j;
                const bgColor = isHighlightRow ? rowColors[i] + '40'
                  : isHighlightCol ? colColors[j] + '40' : '#f8fafc';
                const textColor = isHighlightRow ? rowColors[i]
                  : isHighlightCol ? colColors[j] : '#374151';

                return (
                  <g key={`${i}-${j}`}>
                    <rect x={50 + j * 60} y={50 + i * 50} width="55" height="40"
                      fill={bgColor} stroke="#e2e8f0" rx="4" />
                    <text x={77 + j * 60} y={75 + i * 50}
                      fontSize="14" fill={textColor} textAnchor="middle"
                      fontWeight={isHighlightRow || isHighlightCol ? 'bold' : 'normal'}>
                      {val}
                    </text>
                  </g>
                );
              })
            ))}

            {/* Row/Col indicator */}
            {view === 'row' && (
              <rect x={48} y={48 + highlight * 50} width={180} height={44}
                fill="none" stroke={rowColors[highlight]} strokeWidth="3" rx="6" />
            )}
            {view === 'col' && (
              <rect x={48 + highlight * 60} y={48} width={59} height={194}
                fill="none" stroke={colColors[highlight]} strokeWidth="3" rx="6" />
            )}
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {view === 'row' ? '行向量：横向读取' : '列向量：纵向读取'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>数据科学视角</strong>：行向量是"样本空间"的点，列向量是"特征空间"的坐标。
      </div>
    </div>
  );
}
