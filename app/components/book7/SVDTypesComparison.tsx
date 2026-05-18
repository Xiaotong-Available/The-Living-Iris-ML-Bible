'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type SVDType = 'full' | 'economy' | 'compact' | 'truncated';

const SVDTypesComparison: React.FC = () => {
  const [currentType, setCurrentType] = useState<SVDType>('full');
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);

  const n = 150;
  const D = 4;
  const r = 4;
  const p = 2;

  const svdTypes = [
    {
      id: 'full' as SVDType,
      name: '完全型 (Full)',
      description: 'U和V都是正交方阵，S可能包含0',
      equation: 'X = U @ S @ V^T',
      dimensions: {
        X: `${n}×${D}`,
        U: `${n}×${n}`,
        S: `${n}×${D}`,
        V: `${D}×${D}`
      },
      color: '#3b82f6'
    },
    {
      id: 'economy' as SVDType,
      name: '经济型 (Economy/Thin)',
      description: 'U和X形状相同，S是方阵',
      equation: 'X = U @ S @ V^T',
      dimensions: {
        X: `${n}×${D}`,
        U: `${n}×${D}`,
        S: `${D}×${D}`,
        V: `${D}×${D}`
      },
      color: '#10b981'
    },
    {
      id: 'compact' as SVDType,
      name: '紧缩型 (Compact)',
      description: '只保留非零奇异值及对应的向量',
      equation: 'X = U @ S @ V^T',
      dimensions: {
        X: `${n}×${D}`,
        U: `${n}×${r}`,
        S: `${r}×${r}`,
        V: `${D}×${r}`
      },
      color: '#f59e0b',
      condition: 'S_(D-r)×(D-r) = 0'
    },
    {
      id: 'truncated' as SVDType,
      name: '截断型 (Truncated)',
      description: '只保留前p个最大奇异值（p < r）',
      equation: 'X̂ ≈ U @ S @ V^T',
      dimensions: {
        X: `${n}×${D}`,
        U: `${n}×${p}`,
        S: `${p}×${p}`,
        V: `${D}×${p}`
      },
      color: '#ef4444',
      approximation: true
    }
  ];

  const currentSVD = svdTypes.find(t => t.id === currentType)!;

  React.useEffect(() => {
    if (!autoPlay) return;

    const types: SVDType[] = ['full', 'economy', 'compact', 'truncated'];
    const currentIndex = types.indexOf(currentType);
    
    const timer = setTimeout(() => {
      const nextIndex = (currentIndex + 1) % types.length;
      setCurrentType(types[nextIndex]);
    }, 3000);

    return () => clearTimeout(timer);
  }, [autoPlay, currentType]);

  const getMatrixWidth = (dim: string) => {
    const [rows, cols] = dim.split('×').map(Number);
    return Math.min(100, cols * 15);
  };

  const getMatrixHeight = (dim: string) => {
    const [rows, cols] = dim.split('×').map(Number);
    return Math.min(150, Math.max(60, rows * 0.4));
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔀</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">四种SVD分解形式</h3>
            <p className="text-slate-500">SVD Types Evolution • 15.2节 • 完全型→经济型→紧缩型→截断型</p>
          </div>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-6 border-2 border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-bold text-purple-900 mb-1">选择SVD分解类型</div>
            <div className="text-sm text-purple-700">
              当前: <strong style={{ color: currentSVD.color }}>{currentSVD.name}</strong>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                autoPlay
                  ? 'bg-red-500 text-white'
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              {autoPlay ? '⏸ 暂停自动播放' : '▶ 自动播放'}
            </button>
            <button
              onClick={() => setShowAnnotations(!showAnnotations)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                showAnnotations
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-purple-700 border-2 border-purple-300'
              }`}
            >
              {showAnnotations ? '✓' : ''} 标注
            </button>
          </div>
        </div>

        {/* 四种类型按钮 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {svdTypes.map((type, idx) => (
            <button
              key={type.id}
              onClick={() => setCurrentType(type.id)}
              className={`px-4 py-3 rounded-xl transition-all ${
                currentType === type.id
                  ? 'shadow-lg scale-105'
                  : 'hover:scale-102'
              }`}
              style={{
                backgroundColor: currentType === type.id ? type.color : '#fff',
                color: currentType === type.id ? '#fff' : type.color,
                border: `2px solid ${type.color}`
              }}
            >
              <div className="font-bold mb-1">{idx + 1}. {type.name}</div>
              <div className="text-xs opacity-90">
                {type.id === 'full' && '完全分解'}
                {type.id === 'economy' && '经济分解'}
                {type.id === 'compact' && '紧缩分解'}
                {type.id === 'truncated' && '截断分解'}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* SVD分解可视化 */}
      <div className="bg-slate-50 rounded-xl p-6 mb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentType}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-4">
              <span className="font-bold text-lg" style={{ color: currentSVD.color }}>
                {currentSVD.name}
              </span>
              {currentSVD.approximation && (
                <span className="ml-2 text-sm text-red-600">（近似分解）</span>
              )}
            </div>

            <svg width="100%" height="250" viewBox="0 0 900 250" className="mx-auto">
              {/* X矩阵 */}
              <g>
                <rect
                  x="50"
                  y="75"
                  width={getMatrixWidth(currentSVD.dimensions.X)}
                  height={getMatrixHeight(currentSVD.dimensions.X)}
                  fill={currentSVD.approximation ? '#fecaca' : '#dbeafe'}
                  stroke="#3b82f6"
                  strokeWidth="2"
                  rx="4"
                />
                <text
                  x={50 + getMatrixWidth(currentSVD.dimensions.X) / 2}
                  y="65"
                  textAnchor="middle"
                  className="text-base font-bold fill-slate-700"
                >
                  {currentSVD.approximation ? 'X̂' : 'X'}
                </text>
                <text
                  x={50 + getMatrixWidth(currentSVD.dimensions.X) / 2}
                  y={90 + getMatrixHeight(currentSVD.dimensions.X)}
                  textAnchor="middle"
                  className="text-sm fill-slate-600"
                >
                  {currentSVD.dimensions.X}
                </text>
              </g>

              {/* 等号或约等号 */}
              <text
                x="180"
                y="130"
                textAnchor="middle"
                className="text-3xl font-bold fill-slate-700"
              >
                {currentSVD.approximation ? '≈' : '='}
              </text>

              {/* U矩阵 */}
              <g>
                <motion.rect
                  x="240"
                  y="75"
                  width={getMatrixWidth(currentSVD.dimensions.U)}
                  height={getMatrixHeight(currentSVD.dimensions.U)}
                  fill={currentSVD.color}
                  opacity="0.3"
                  stroke={currentSVD.color}
                  strokeWidth="2"
                  rx="4"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                />
                <text
                  x={240 + getMatrixWidth(currentSVD.dimensions.U) / 2}
                  y="65"
                  textAnchor="middle"
                  className="text-base font-bold fill-slate-700"
                >
                  U
                </text>
                <text
                  x={240 + getMatrixWidth(currentSVD.dimensions.U) / 2}
                  y={90 + getMatrixHeight(currentSVD.dimensions.U)}
                  textAnchor="middle"
                  className="text-sm fill-slate-600"
                >
                  {currentSVD.dimensions.U}
                </text>
              </g>

              {/* @符号 */}
              <text
                x="380"
                y="130"
                textAnchor="middle"
                className="text-2xl font-bold fill-slate-500"
              >
                @
              </text>

              {/* S矩阵 */}
              <g>
                <motion.rect
                  x="420"
                  y="75"
                  width={getMatrixWidth(currentSVD.dimensions.S)}
                  height={getMatrixHeight(currentSVD.dimensions.S)}
                  fill={currentSVD.color}
                  opacity="0.5"
                  stroke={currentSVD.color}
                  strokeWidth="2"
                  rx="4"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
                <text
                  x={420 + getMatrixWidth(currentSVD.dimensions.S) / 2}
                  y="65"
                  textAnchor="middle"
                  className="text-base font-bold fill-slate-700"
                >
                  S
                </text>
                <text
                  x={420 + getMatrixWidth(currentSVD.dimensions.S) / 2}
                  y={90 + getMatrixHeight(currentSVD.dimensions.S)}
                  textAnchor="middle"
                  className="text-sm fill-slate-600"
                >
                  {currentSVD.dimensions.S}
                </text>
                
                {/* 对角线标记 */}
                <motion.line
                  x1="425"
                  y1="80"
                  x2={420 + getMatrixWidth(currentSVD.dimensions.S) - 5}
                  y2={75 + getMatrixHeight(currentSVD.dimensions.S) - 5}
                  stroke={currentSVD.color}
                  strokeWidth="3"
                  strokeDasharray="4 2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                />
              </g>

              {/* @符号 */}
              <text
                x="560"
                y="130"
                textAnchor="middle"
                className="text-2xl font-bold fill-slate-500"
              >
                @
              </text>

              {/* V^T矩阵 */}
              <g>
                <motion.rect
                  x="600"
                  y="75"
                  width={getMatrixWidth(currentSVD.dimensions.V.replace(/×(\d+)/, (_, cols) => `×${D}`))}
                  height={getMatrixHeight(currentSVD.dimensions.V.replace(/×(\d+)/, (_, cols) => `×${D}`))}
                  fill={currentSVD.color}
                  opacity="0.3"
                  stroke={currentSVD.color}
                  strokeWidth="2"
                  rx="4"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                />
                <text
                  x={600 + getMatrixWidth(currentSVD.dimensions.V.replace(/×(\d+)/, (_, cols) => `×${D}`)) / 2}
                  y="65"
                  textAnchor="middle"
                  className="text-base font-bold fill-slate-700"
                >
                  V<tspan fontSize="12" dy="-5">T</tspan>
                </text>
                <text
                  x={600 + getMatrixWidth(currentSVD.dimensions.V.replace(/×(\d+)/, (_, cols) => `×${D}`)) / 2}
                  y={90 + getMatrixHeight(currentSVD.dimensions.V.replace(/×(\d+)/, (_, cols) => `×${D}`))}
                  textAnchor="middle"
                  className="text-sm fill-slate-600"
                >
                  {currentSVD.dimensions.V.split('×').reverse().join('×')}
                </text>
              </g>

              {/* 条件标注 */}
              {showAnnotations && currentSVD.condition && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <rect
                    x="350"
                    y="200"
                    width="200"
                    height="35"
                    fill="#fef3c7"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    rx="6"
                  />
                  <text
                    x="450"
                    y="222"
                    textAnchor="middle"
                    className="text-sm font-semibold fill-amber-800"
                  >
                    前提: {currentSVD.condition}
                  </text>
                </motion.g>
              )}
            </svg>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 说明文字 */}
      <div className="bg-white rounded-xl p-6 mb-6 border-2 border-slate-200">
        <div className="font-bold text-slate-800 mb-3" style={{ color: currentSVD.color }}>
          📝 {currentSVD.name}
        </div>
        <div className="text-slate-700 mb-3">
          {currentSVD.description}
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-slate-50 rounded-lg p-3">
            <div className="font-semibold text-slate-700 mb-2">矩阵维度：</div>
            <ul className="space-y-1 text-slate-600">
              <li>• X: {currentSVD.dimensions.X} {currentSVD.approximation && '(近似)'}</li>
              <li>• U: {currentSVD.dimensions.U} (左奇异向量)</li>
              <li>• S: {currentSVD.dimensions.S} (奇异值对角阵)</li>
              <li>• V: {currentSVD.dimensions.V} (右奇异向量)</li>
            </ul>
          </div>

          <div className="bg-slate-50 rounded-lg p-3">
            <div className="font-semibold text-slate-700 mb-2">关键特点：</div>
            <ul className="space-y-1 text-slate-600">
              {currentType === 'full' && (
                <>
                  <li>• U是n×n正交方阵</li>
                  <li>• V是D×D正交方阵</li>
                  <li>• S可能包含零奇异值</li>
                </>
              )}
              {currentType === 'economy' && (
                <>
                  <li>• U形状与X相同</li>
                  <li>• S是D×D方阵</li>
                  <li>• 节省存储空间</li>
                </>
              )}
              {currentType === 'compact' && (
                <>
                  <li>• 只保留非零奇异值</li>
                  <li>• r = rank(X) ≤ min(n, D)</li>
                  <li>• 最紧凑的精确分解</li>
                </>
              )}
              {currentType === 'truncated' && (
                <>
                  <li>• 只保留前p个最大奇异值</li>
                  <li>• p &lt; r，是近似分解</li>
                  <li>• 用于降维和压缩</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* 演化流程图 */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="font-bold text-blue-900 mb-4">🔄 四种SVD形式的演化关系</div>
        
        <div className="flex items-center justify-between gap-4">
          {svdTypes.map((type, idx) => (
            <React.Fragment key={type.id}>
              <motion.div
                className={`flex-1 rounded-lg p-4 cursor-pointer transition-all ${
                  currentType === type.id ? 'scale-105' : ''
                }`}
                style={{
                  backgroundColor: currentType === type.id ? type.color : '#fff',
                  color: currentType === type.id ? '#fff' : type.color,
                  border: `2px solid ${type.color}`,
                  boxShadow: currentType === type.id ? `0 0 0 4px ${type.color}20` : 'none'
                }}
                onClick={() => setCurrentType(type.id)}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-center font-bold">{type.name}</div>
              </motion.div>
              
              {idx < svdTypes.length - 1 && (
                <div className="text-2xl text-blue-600 font-bold">→</div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="mt-4 text-sm text-blue-800">
          <strong>演化规律：</strong>完全型→经济型（去除U中的零列）→紧缩型（去除S中的零对角元素）→截断型（只保留前p个最大奇异值）
        </div>
      </div>

      {/* 交互提示 */}
      <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-200">
        <div className="text-green-900 font-semibold mb-2">💡 交互提示</div>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-green-800">
          <div>• 点击按钮切换不同的SVD形式</div>
          <div>• 观察矩阵维度的变化</div>
          <div>• 自动播放查看演化过程</div>
        </div>
      </div>
    </div>
  );
};

export default SVDTypesComparison;
