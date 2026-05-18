'use client';
import { useState } from 'react';

export default function SpecialMatrixExplorer() {
  const [matrixType, setMatrixType] = useState<'identity' | 'diagonal' | 'symmetric' | 'upper' | 'lower'>('identity');
  const [size, setSize] = useState(3);
  const [diagValues, setDiagValues] = useState([2, 5, 3]);

  const generateMatrix = () => {
    const matrix: number[][] = Array.from({ length: size }, () => Array(size).fill(0));
    
    switch (matrixType) {
      case 'identity':
        for (let i = 0; i < size; i++) matrix[i][i] = 1;
        break;
      case 'diagonal':
        for (let i = 0; i < size; i++) matrix[i][i] = diagValues[i] || (i + 1);
        break;
      case 'symmetric':
        for (let i = 0; i < size; i++) {
          for (let j = i; j < size; j++) {
            const val = i === j ? (i + 1) * 2 : (i + 1) + (j + 1);
            matrix[i][j] = val;
            matrix[j][i] = val;
          }
        }
        break;
      case 'upper':
        for (let i = 0; i < size; i++) {
          for (let j = i; j < size; j++) {
            matrix[i][j] = i * size + j + 1;
          }
        }
        break;
      case 'lower':
        for (let i = 0; i < size; i++) {
          for (let j = 0; j <= i; j++) {
            matrix[i][j] = i * size + j + 1;
          }
        }
        break;
    }
    return matrix;
  };

  const matrix = generateMatrix();
  const cellSize = 50;

  const types = [
    { key: 'identity', name: '单位矩阵', color: '#3b82f6', desc: '对角线全1，其他全0' },
    { key: 'diagonal', name: '对角矩阵', color: '#f59e0b', desc: '只有对角线非零' },
    { key: 'symmetric', name: '对称矩阵', color: '#10b981', desc: 'A = Aᵀ' },
    { key: 'upper', name: '上三角', color: '#8b5cf6', desc: '下方全0' },
    { key: 'lower', name: '下三角', color: '#ec4899', desc: '上方全0' },
  ];

  const currentType = types.find(t => t.key === matrixType)!;

  const getCellColor = (i: number, j: number, val: number) => {
    if (val === 0) return '#f3f4f6';
    if (matrixType === 'identity') return i === j ? '#dbeafe' : '#f3f4f6';
    if (matrixType === 'diagonal') return i === j ? '#fef3c7' : '#f3f4f6';
    if (matrixType === 'symmetric') return i === j ? '#dcfce7' : '#d1fae5';
    if (matrixType === 'upper') return '#ede9fe';
    if (matrixType === 'lower') return '#fce7f3';
    return '#f8fafc';
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 特殊矩阵探索器</h3>
        <p className="text-sm text-slate-500">选择矩阵类型，理解不同结构的特点</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Type selector */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">矩阵类型</div>
            <div className="grid grid-cols-2 gap-2">
              {types.map(({ key, name, color }) => (
                <button key={key}
                  onClick={() => setMatrixType(key as any)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                    matrixType === key ? 'text-white' : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                  }`}
                  style={{ backgroundColor: matrixType === key ? color : undefined }}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Size selector */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">矩阵大小</div>
            <div className="flex gap-2">
              {[2, 3, 4].map(s => (
                <button key={s}
                  onClick={() => setSize(s)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition ${
                    size === s ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                  {s}×{s}
                </button>
              ))}
            </div>
          </div>

          {/* Diagonal values (for diagonal matrix) */}
          {matrixType === 'diagonal' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-3">对角线元素</div>
              <div className="flex gap-2">
                {Array.from({ length: size }, (_, i) => (
                  <input key={i}
                    type="number"
                    value={diagValues[i] || 0}
                    onChange={(e) => {
                      const newVals = [...diagValues];
                      newVals[i] = parseFloat(e.target.value) || 0;
                      setDiagValues(newVals);
                    }}
                    className="w-16 px-2 py-1 border rounded text-center font-mono"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Type description */}
          <div className="rounded-lg p-4 text-white" style={{ backgroundColor: currentType.color }}>
            <div className="font-semibold mb-1">{currentType.name}</div>
            <div className="text-sm opacity-90">{currentType.desc}</div>
            
            {matrixType === 'identity' && (
              <div className="mt-2 text-sm bg-white/20 rounded p-2">
                性质：AI = IA = A（乘法单位元）
              </div>
            )}
            {matrixType === 'diagonal' && (
              <div className="mt-2 text-sm bg-white/20 rounded p-2">
                性质：逆矩阵对角线取倒数
              </div>
            )}
            {matrixType === 'symmetric' && (
              <div className="mt-2 text-sm bg-white/20 rounded p-2">
                性质：所有特征值都是实数
              </div>
            )}
            {(matrixType === 'upper' || matrixType === 'lower') && (
              <div className="mt-2 text-sm bg-white/20 rounded p-2">
                性质：行列式 = 对角线乘积
              </div>
            )}
          </div>
        </div>

        {/* Matrix visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm flex justify-center items-center">
          <svg width={size * cellSize + 40} height={size * cellSize + 40}>
            {/* Left bracket */}
            <path d={`M 15 10 L 5 10 L 5 ${size * cellSize + 30} L 15 ${size * cellSize + 30}`}
              fill="none" stroke="#374151" strokeWidth="2" />
            
            {/* Cells */}
            {matrix.map((row, i) =>
              row.map((val, j) => (
                <g key={`${i}-${j}`}>
                  <rect
                    x={20 + j * cellSize}
                    y={15 + i * cellSize}
                    width={cellSize - 4}
                    height={cellSize - 4}
                    fill={getCellColor(i, j, val)}
                    stroke={val === 0 ? '#d1d5db' : currentType.color}
                    strokeWidth={val === 0 ? 1 : 2}
                    rx="4"
                  />
                  <text
                    x={20 + j * cellSize + cellSize / 2 - 2}
                    y={15 + i * cellSize + cellSize / 2 + 5}
                    fontSize="14"
                    fill={val === 0 ? '#9ca3af' : '#374151'}
                    textAnchor="middle"
                    fontWeight={val === 0 ? 'normal' : '600'}
                  >
                    {val}
                  </text>
                </g>
              ))
            )}
            
            {/* Right bracket */}
            <path d={`M ${size * cellSize + 15} 10 L ${size * cellSize + 25} 10 L ${size * cellSize + 25} ${size * cellSize + 30} L ${size * cellSize + 15} ${size * cellSize + 30}`}
              fill="none" stroke="#374151" strokeWidth="2" />
            
            {/* Diagonal highlight for symmetric */}
            {matrixType === 'symmetric' && (
              <line
                x1={20}
                y1={15}
                x2={20 + size * cellSize - 4}
                y2={15 + size * cellSize - 4}
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="4 2"
                opacity="0.5"
              />
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}
