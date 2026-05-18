'use client';
import { useState } from 'react';

export default function CorrelationHeatmapPlay() {
  const [dataType, setDataType] = useState<'iris' | 'mixed' | 'uncorrelated'>('iris');

  // Pre-defined correlation matrices
  const corrMatrices = {
    iris: {
      labels: ['花瓣长', '花瓣宽', '萼片长', '萼片宽'],
      matrix: [
        [1.00, 0.96, 0.87, 0.82],
        [0.96, 1.00, 0.82, 0.78],
        [0.87, 0.82, 1.00, 0.76],
        [0.82, 0.78, 0.76, 1.00]
      ],
      desc: '鸢尾花数据集：特征间强正相关'
    },
    mixed: {
      labels: ['身高', '体重', '年龄', '收入'],
      matrix: [
        [1.00, 0.65, 0.10, 0.25],
        [0.65, 1.00, 0.05, 0.20],
        [0.10, 0.05, 1.00, 0.55],
        [0.25, 0.20, 0.55, 1.00]
      ],
      desc: '混合数据：部分相关'
    },
    uncorrelated: {
      labels: ['X₁', 'X₂', 'X₃', 'X₄'],
      matrix: [
        [1.00, 0.05, -0.03, 0.08],
        [0.05, 1.00, 0.02, -0.05],
        [-0.03, 0.02, 1.00, 0.04],
        [0.08, -0.05, 0.04, 1.00]
      ],
      desc: '独立特征：几乎无相关'
    }
  };

  const current = corrMatrices[dataType];
  const n = current.labels.length;

  // Color mapping function
  const getColor = (val: number) => {
    if (val > 0.7) return '#10b981';
    if (val > 0.4) return '#84cc16';
    if (val > 0.1) return '#fbbf24';
    if (val > -0.1) return '#94a3b8';
    if (val > -0.4) return '#fb923c';
    return '#ef4444';
  };

  const getOpacity = (val: number) => {
    return 0.3 + Math.abs(val) * 0.7;
  };

  const cellSize = 55;

  return (
    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 相关性热力图</h3>
        <p className="text-sm text-slate-500">可视化特征间的相关结构</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">数据类型</div>
            <div className="flex gap-2">
              <button onClick={() => setDataType('iris')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  dataType === 'iris' ? 'bg-orange-500 text-white' : 'bg-slate-100'
                }`}>强相关</button>
              <button onClick={() => setDataType('mixed')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  dataType === 'mixed' ? 'bg-orange-500 text-white' : 'bg-slate-100'
                }`}>混合</button>
              <button onClick={() => setDataType('uncorrelated')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  dataType === 'uncorrelated' ? 'bg-orange-500 text-white' : 'bg-slate-100'
                }`}>独立</button>
            </div>
          </div>

          <div className="bg-orange-50 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-700">{current.desc}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">颜色图例</div>
            <div className="flex items-center gap-1">
              <div className="w-8 h-4 rounded" style={{ backgroundColor: '#ef4444' }}></div>
              <div className="w-8 h-4 rounded" style={{ backgroundColor: '#fb923c' }}></div>
              <div className="w-8 h-4 rounded" style={{ backgroundColor: '#94a3b8' }}></div>
              <div className="w-8 h-4 rounded" style={{ backgroundColor: '#fbbf24' }}></div>
              <div className="w-8 h-4 rounded" style={{ backgroundColor: '#84cc16' }}></div>
              <div className="w-8 h-4 rounded" style={{ backgroundColor: '#10b981' }}></div>
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>-1</span>
              <span>0</span>
              <span>+1</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">解读方法</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 对角线总是 1（自己与自己相关）</div>
              <div>• 矩阵对称：ρ(X,Y) = ρ(Y,X)</div>
              <div>• 深绿色块 = 强正相关特征对</div>
              <div>• 灰色块 = 独立特征（可单独使用）</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特征选择提示</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 高相关特征可能冗余，考虑只保留一个</div>
              <div>• 低相关特征提供独立信息</div>
              <div>• VIF {'>'} 10 表示严重多重共线性</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">相关系数矩阵</div>
          <svg viewBox={`0 0 ${n * cellSize + 60} ${n * cellSize + 60}`} className="w-full">
            {/* Column labels */}
            {current.labels.map((label, j) => (
              <text key={`col-${j}`}
                x={60 + j * cellSize + cellSize / 2}
                y={25}
                fontSize="10"
                fill="#64748b"
                textAnchor="middle"
                fontWeight="500">
                {label}
              </text>
            ))}

            {/* Row labels and cells */}
            {current.matrix.map((row, i) => (
              <g key={`row-${i}`}>
                <text x={55}
                  y={40 + i * cellSize + cellSize / 2 + 4}
                  fontSize="10"
                  fill="#64748b"
                  textAnchor="end"
                  fontWeight="500">
                  {current.labels[i]}
                </text>
                {row.map((val, j) => (
                  <g key={`cell-${i}-${j}`}>
                    <rect x={60 + j * cellSize}
                      y={40 + i * cellSize}
                      width={cellSize - 2}
                      height={cellSize - 2}
                      fill={getColor(val)}
                      opacity={getOpacity(val)}
                      rx="4" />
                    <text x={60 + j * cellSize + cellSize / 2 - 1}
                      y={40 + i * cellSize + cellSize / 2 + 4}
                      fontSize="11"
                      fill={Math.abs(val) > 0.5 ? '#1e293b' : '#64748b'}
                      textAnchor="middle"
                      fontWeight={i === j ? 'bold' : 'normal'}>
                      {val.toFixed(2)}
                    </text>
                  </g>
                ))}
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>应用场景</strong>：特征工程、多重共线性检测、特征选择、数据探索分析。
      </div>
    </div>
  );
}
