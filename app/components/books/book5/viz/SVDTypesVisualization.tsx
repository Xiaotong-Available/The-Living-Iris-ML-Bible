'use client';
import React, { useState } from 'react';

type SVDType = 'full' | 'economy' | 'compact' | 'truncated';

export default function SVDTypesVisualization() {
  const [svdType, setSvdType] = useState<SVDType>('full');
  const [n, setN] = useState(12);
  const [D, setD] = useState(4);
  const [r, setR] = useState(3);
  const [p, setP] = useState(2);

  // 矩阵块渲染
  const Matrix = ({ 
    rows, 
    cols, 
    label, 
    color = 'blue',
    isEmpty = false,
    isDiagonal = false 
  }: { 
    rows: number; 
    cols: number; 
    label: string; 
    color?: string;
    isEmpty?: boolean;
    isDiagonal?: boolean;
  }) => {
    const cellSize = 8;
    const width = cols * cellSize;
    const height = rows * cellSize;
    
    const colorMap: Record<string, string> = {
      blue: '#3b82f6',
      green: '#10b981',
      purple: '#8b5cf6',
      orange: '#f59e0b',
      red: '#ef4444',
      gray: '#94a3b8'
    };

    return (
      <div className="inline-flex flex-col items-center">
        <svg width={width + 4} height={height + 4} className="border border-slate-300 rounded">
          {isEmpty ? (
            <text
              x={width / 2}
              y={height / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-xs fill-slate-400 font-bold"
            >
              O
            </text>
          ) : isDiagonal ? (
            // 对角矩阵
            Array.from({ length: Math.min(rows, cols) }).map((_, i) => (
              <rect
                key={i}
                x={2 + i * cellSize}
                y={2 + i * cellSize}
                width={cellSize}
                height={cellSize}
                fill={colorMap[color]}
                opacity="0.8"
              />
            ))
          ) : (
            // 普通矩阵
            <rect
              x="2"
              y="2"
              width={width}
              height={height}
              fill={colorMap[color]}
              opacity="0.6"
            />
          )}
        </svg>
        <div className="text-xs text-slate-600 mt-1">{label}</div>
      </div>
    );
  };

  // 获取当前SVD类型的矩阵尺寸
  const getMatrixSizes = () => {
    switch (svdType) {
      case 'full':
        return {
          X: { rows: n, cols: D },
          U: { rows: n, cols: n },
          S: { rows: n, cols: D },
          V: { rows: D, cols: D },
          hasZero: true
        };
      case 'economy':
        return {
          X: { rows: n, cols: D },
          U: { rows: n, cols: D },
          S: { rows: D, cols: D },
          V: { rows: D, cols: D },
          hasZero: false
        };
      case 'compact':
        const rank = Math.min(r, D);
        return {
          X: { rows: n, cols: D },
          U: { rows: n, cols: rank },
          S: { rows: rank, cols: rank },
          V: { rows: rank, cols: D },
          hasZero: false
        };
      case 'truncated':
        const pc = Math.min(p, D);
        return {
          X: { rows: n, cols: D },
          U: { rows: n, cols: pc },
          S: { rows: pc, cols: pc },
          V: { rows: pc, cols: D },
          hasZero: false
        };
    }
  };

  const sizes = getMatrixSizes();

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          🔬 四种奇异值分解类型
        </h3>
        <p className="text-sm text-slate-600">
          对比不同SVD分解的矩阵形状和特点
        </p>
      </div>

      {/* SVD类型选择 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {[
          { key: 'full', label: '完全型', desc: 'Full SVD', color: 'blue' },
          { key: 'economy', label: '经济型', desc: 'Economy', color: 'green' },
          { key: 'compact', label: '紧凑型', desc: 'Compact', color: 'purple' },
          { key: 'truncated', label: '截断型', desc: 'Truncated', color: 'red' }
        ].map(({ key, label, desc, color }) => (
          <button
            key={key}
            onClick={() => setSvdType(key as SVDType)}
            className={`py-3 px-3 rounded-lg text-sm font-medium transition-all ${
              svdType === key
                ? color === 'blue' ? 'bg-blue-500 text-white shadow-md' :
                  color === 'green' ? 'bg-green-500 text-white shadow-md' :
                  color === 'purple' ? 'bg-purple-500 text-white shadow-md' :
                  'bg-red-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="font-bold">{label}</div>
            <div className="text-xs opacity-75">{desc}</div>
          </button>
        ))}
      </div>

      {/* 参数控制 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">
            样本数 n
          </label>
          <input
            type="range"
            min="8"
            max="20"
            value={n}
            onChange={(e) => setN(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 rounded"
          />
          <div className="text-center mt-1 text-sm font-bold text-slate-700">
            n = {n}
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">
            特征数 D
          </label>
          <input
            type="range"
            min="3"
            max="8"
            value={D}
            onChange={(e) => setD(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 rounded"
          />
          <div className="text-center mt-1 text-sm font-bold text-slate-700">
            D = {D}
          </div>
        </div>

        {svdType === 'compact' && (
          <div className="bg-purple-50 rounded-lg p-3">
            <label className="text-xs font-medium text-purple-700 block mb-1">
              秩 r (rank)
            </label>
            <input
              type="range"
              min="2"
              max={D}
              value={Math.min(r, D)}
              onChange={(e) => setR(parseInt(e.target.value))}
              className="w-full h-1 bg-purple-200 rounded"
            />
            <div className="text-center mt-1 text-sm font-bold text-purple-700">
              r = {Math.min(r, D)}
            </div>
          </div>
        )}

        {svdType === 'truncated' && (
          <div className="bg-red-50 rounded-lg p-3">
            <label className="text-xs font-medium text-red-700 block mb-1">
              主成分数 p
            </label>
            <input
              type="range"
              min="1"
              max={D}
              value={Math.min(p, D)}
              onChange={(e) => setP(parseInt(e.target.value))}
              className="w-full h-1 bg-red-200 rounded"
            />
            <div className="text-center mt-1 text-sm font-bold text-red-700">
              p = {Math.min(p, D)}
            </div>
          </div>
        )}
      </div>

      {/* SVD分解可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 mb-4">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {/* X矩阵 */}
          <Matrix 
            rows={sizes.X.rows} 
            cols={sizes.X.cols} 
            label={`X (${sizes.X.rows}×${sizes.X.cols})`}
            color="gray"
          />

          <div className="text-2xl font-bold text-slate-600">
            {svdType === 'truncated' ? '≈' : '='}
          </div>

          {/* U矩阵 */}
          <Matrix 
            rows={sizes.U.rows} 
            cols={sizes.U.cols} 
            label={`U (${sizes.U.rows}×${sizes.U.cols})`}
            color="blue"
          />

          <div className="text-2xl font-bold text-slate-600">@</div>

          {/* S矩阵 */}
          <div className="inline-flex flex-col">
            {svdType === 'full' && sizes.hasZero ? (
              <div className="flex flex-col items-center gap-1">
                <Matrix 
                  rows={D} 
                  cols={D} 
                  label={`S_diag (${D}×${D})`}
                  color="green"
                  isDiagonal
                />
                <Matrix 
                  rows={n - D} 
                  cols={D} 
                  label="O (零矩阵)"
                  color="gray"
                  isEmpty
                />
              </div>
            ) : (
              <Matrix 
                rows={sizes.S.rows} 
                cols={sizes.S.cols} 
                label={`S (${sizes.S.rows}×${sizes.S.cols})`}
                color="green"
                isDiagonal
              />
            )}
          </div>

          <div className="text-2xl font-bold text-slate-600">@</div>

          {/* V^T矩阵 */}
          <Matrix 
            rows={sizes.V.rows} 
            cols={sizes.V.cols} 
            label={`Vᵀ (${sizes.V.rows}×${sizes.V.cols})`}
            color="purple"
          />
        </div>
      </div>

      {/* 当前类型说明 */}
      <div className={`rounded-xl p-4 ${
        svdType === 'full' ? 'bg-blue-50 border border-blue-200' :
        svdType === 'economy' ? 'bg-green-50 border border-green-200' :
        svdType === 'compact' ? 'bg-purple-50 border border-purple-200' :
        'bg-red-50 border border-red-200'
      }`}>
        <h4 className={`font-bold mb-2 ${
          svdType === 'full' ? 'text-blue-800' :
          svdType === 'economy' ? 'text-green-800' :
          svdType === 'compact' ? 'text-purple-800' :
          'text-red-800'
        }`}>
          {svdType === 'full' && '📘 完全型 (Full) SVD'}
          {svdType === 'economy' && '📗 经济型 (Economy-size) SVD'}
          {svdType === 'compact' && '📕 紧凑型 (Compact) SVD'}
          {svdType === 'truncated' && '📙 截断型 (Truncated) SVD'}
        </h4>
        <div className="text-sm text-slate-700 space-y-1">
          {svdType === 'full' && (
            <>
              <p>• <strong>U</strong>: n×n 方阵（左奇异向量）</p>
              <p>• <strong>S</strong>: n×D 矩阵，上半部分为对角矩阵，下半部分为零矩阵</p>
              <p>• <strong>V</strong>: D×D 方阵（右奇异向量）</p>
              <p>• 包含完整信息，但U矩阵可能包含冗余列</p>
            </>
          )}
          {svdType === 'economy' && (
            <>
              <p>• <strong>U</strong>: n×D 矩阵（与X同形）</p>
              <p>• <strong>S</strong>: D×D 对角方阵</p>
              <p>• <strong>V</strong>: D×D 方阵</p>
              <p>• 去掉完全型中的零矩阵部分，<strong>最常用</strong></p>
            </>
          )}
          {svdType === 'compact' && (
            <>
              <p>• <strong>U</strong>: n×r 矩阵</p>
              <p>• <strong>S</strong>: r×r 对角方阵</p>
              <p>• <strong>V</strong>: r×D 矩阵</p>
              <p>• 当X非满秩时（rank(X)=r{'<'}D），进一步简化</p>
              <p>• 适用于<strong>低秩矩阵</strong></p>
            </>
          )}
          {svdType === 'truncated' && (
            <>
              <p>• <strong>U</strong>: n×p 矩阵</p>
              <p>• <strong>S</strong>: p×p 对角方阵</p>
              <p>• <strong>V</strong>: p×D 矩阵</p>
              <p>• 仅保留<strong>前p个</strong>主成分（p{'<'}D）</p>
              <p>• 用于<strong>降维和近似</strong>，X ≈ USVᵀ</p>
              <p>• 是<strong>PCA的核心</strong>！</p>
            </>
          )}
        </div>
      </div>

      {/* 对比总结 */}
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <h4 className="font-bold text-slate-800 mb-2">🔑 矩阵形状对比</h4>
          <div className="text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-blue-600 font-medium">完全型U:</span>
              <span>n×n（方阵）</span>
            </div>
            <div className="flex justify-between">
              <span className="text-green-600 font-medium">经济型U:</span>
              <span>n×D（长方形）</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-600 font-medium">紧凑型U:</span>
              <span>n×r（秩约减）</span>
            </div>
            <div className="flex justify-between">
              <span className="text-red-600 font-medium">截断型U:</span>
              <span>n×p（降维）</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <h4 className="font-bold text-slate-800 mb-2">💡 应用场景</h4>
          <ul className="text-xs text-slate-700 space-y-1">
            <li>• <strong>完全型</strong>: 理论分析</li>
            <li>• <strong>经济型</strong>: 一般计算（numpy默认）</li>
            <li>• <strong>紧凑型</strong>: 低秩矩阵</li>
            <li>• <strong>截断型</strong>: PCA降维 ⭐</li>
          </ul>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>使用提示</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>调整参数观察不同SVD类型的矩阵形状变化</li>
          <li>注意完全型包含零矩阵，经济型去掉了零矩阵</li>
          <li>紧凑型用于非满秩矩阵（r{'<'}D）</li>
          <li>截断型使用约等号（≈），因为丢失了部分信息</li>
        </ul>
      </div>
    </div>
  );
}
