'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type CenteringStep = 'original' | 'col_center' | 'row_center' | 'complete';

const KernelCenteringAnimation: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<CenteringStep>('original');
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const steps: CenteringStep[] = ['original', 'col_center', 'row_center', 'complete'];
  const stepIndex = steps.indexOf(currentStep);

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        const idx = steps.indexOf(prev);
        if (idx >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return steps[idx + 1];
      });
    }, 2000 / speed);

    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const handleReset = () => {
    setCurrentStep('original');
    setIsPlaying(false);
  };

  const n = 4;
  const generateMatrix = (type: 'K' | 'M' | 'Kc') => {
    const matrix: number[][] = [];
    for (let i = 0; i < n; i++) {
      matrix[i] = [];
      for (let j = 0; j < n; j++) {
        if (type === 'M') {
          matrix[i][j] = i === j ? 1 - 1/n : -1/n;
        } else if (type === 'K') {
          const dist = Math.abs(i - j);
          matrix[i][j] = Math.exp(-0.5 * dist * dist);
        } else {
          const dist = Math.abs(i - j);
          const k = Math.exp(-0.5 * dist * dist);
          matrix[i][j] = k - 0.5;
        }
      }
    }
    return matrix;
  };

  const K = generateMatrix('K');
  const M = generateMatrix('M');
  const Kc = generateMatrix('Kc');

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎛️</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">核矩阵中心化过程</h3>
            <p className="text-slate-500">图8：MKMᵀ逐步动画</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
            >
              {isPlaying ? '⏸ 暂停' : '▶ 播放'}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              🔄 重置
            </button>
            <div className="text-sm text-slate-700">
              步骤: {stepIndex + 1} / {steps.length}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <label className="text-sm text-slate-700">
              速度: {speed}x
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-24"
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-4">
          {[
            { id: 'original', label: '原始核矩阵K', active: currentStep === 'original' },
            { id: 'col_center', label: '①列中心化 MK', active: currentStep === 'col_center' },
            { id: 'row_center', label: '②行中心化 (MK)Mᵀ', active: currentStep === 'row_center' },
            { id: 'complete', label: '③完成 Kc', active: currentStep === 'complete' }
          ].map((step) => (
            <div
              key={step.id}
              className={`px-3 py-2 rounded-lg text-xs text-center font-semibold transition-all ${
                step.active
                  ? 'bg-cyan-600 text-white shadow-md scale-105'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {step.label}
            </div>
          ))}
        </div>

        {currentStep === 'original' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-l-4 border-cyan-500 p-4 rounded-r-lg"
          >
            <div className="text-sm font-semibold text-cyan-700 mb-2">原始核矩阵 K</div>
            <div className="text-xs text-slate-600">
              高斯核函数计算得到的对称矩阵，但行列均值不为0，需要中心化才能进行PCA。
            </div>
          </motion.div>
        )}

        {currentStep === 'col_center' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-l-4 border-blue-500 p-4 rounded-r-lg"
          >
            <div className="text-sm font-semibold text-blue-700 mb-2">步骤①：列中心化 MK</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• M = I - (1/n)·11ᵀ 是中心化矩阵</div>
              <div>• MK 对K的每一列减去列均值</div>
              <div>• 结果：每列均值为0</div>
            </div>
          </motion.div>
        )}

        {currentStep === 'row_center' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-l-4 border-indigo-500 p-4 rounded-r-lg"
          >
            <div className="text-sm font-semibold text-indigo-700 mb-2">步骤②：行中心化 (MK)Mᵀ</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 右乘Mᵀ对每一行减去行均值</div>
              <div>• 因为Mᵀ = M（对称矩阵）</div>
              <div>• 结果：每行和每列均值都为0</div>
            </div>
          </motion.div>
        )}

        {currentStep === 'complete' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-l-4 border-green-500 p-4 rounded-r-lg"
          >
            <div className="text-sm font-semibold text-green-700 mb-2">步骤③：完成 Kc = MKMᵀ</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 中心化核矩阵Kc准备就绪</div>
              <div>• 每行和每列的均值都为0</div>
              <div>• 满足PCA的中心化假设</div>
              <div className="mt-2 font-semibold text-green-700">→ 下一步：特征值分解</div>
            </div>
          </motion.div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3">矩阵运算可视化</h4>
          
          <svg width="100%" height="320" viewBox="0 0 500 320">
            {currentStep === 'original' && (
              <g>
                <rect x="200" y="110" width="100" height="100" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
                <text x="250" y="155" textAnchor="middle" className="text-xl font-bold fill-green-700">K</text>
                <text x="250" y="175" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
                
                <text x="250" y="240" textAnchor="middle" className="text-xs fill-green-600">原始核矩阵</text>
              </g>
            )}

            {currentStep === 'col_center' && (
              <g>
                <motion.rect
                  x="100" y="110" width="70" height="100"
                  fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                />
                <text x="135" y="155" textAnchor="middle" className="text-lg font-bold fill-amber-700">M</text>
                <text x="135" y="175" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
                
                <motion.text
                  x="185" y="165" textAnchor="middle" className="text-2xl fill-slate-700"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  @
                </motion.text>
                
                <rect x="230" y="110" width="70" height="100" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
                <text x="265" y="155" textAnchor="middle" className="text-lg font-bold fill-green-700">K</text>
                <text x="265" y="175" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
                
                <motion.text
                  x="320" y="165" textAnchor="middle" className="text-2xl fill-slate-700"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  =
                </motion.text>
                
                <motion.rect
                  x="350" y="110" width="90" height="100"
                  fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 }}
                />
                <text x="395" y="155" textAnchor="middle" className="text-lg font-bold fill-blue-700">MK</text>
                <text x="395" y="240" textAnchor="middle" className="text-xs fill-blue-600">列中心化</text>
              </g>
            )}

            {currentStep === 'row_center' && (
              <g>
                <rect x="80" y="110" width="80" height="100" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
                <text x="120" y="155" textAnchor="middle" className="text-base font-bold fill-blue-700">MK</text>
                
                <text x="175" y="165" textAnchor="middle" className="text-2xl fill-slate-700">@</text>
                
                <motion.rect
                  x="210" y="110" width="70" height="100"
                  fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                />
                <text x="245" y="155" textAnchor="middle" className="text-lg font-bold fill-amber-700">Mᵀ</text>
                
                <motion.text
                  x="300" y="165" textAnchor="middle" className="text-2xl fill-slate-700"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  =
                </motion.text>
                
                <motion.rect
                  x="330" y="110" width="100" height="100"
                  fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" rx="4"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                />
                <text x="380" y="155" textAnchor="middle" className="text-lg font-bold fill-indigo-700">Kc</text>
                <text x="380" y="240" textAnchor="middle" className="text-xs fill-indigo-600">行列中心化</text>
              </g>
            )}

            {currentStep === 'complete' && (
              <g>
                <motion.rect
                  x="200" y="110" width="100" height="100"
                  fill="#e0e7ff" stroke="#6366f1" strokeWidth="3" rx="4"
                  animate={{
                    boxShadow: ['0 0 0 0 rgba(99, 102, 241, 0.4)', '0 0 0 10px rgba(99, 102, 241, 0)']
                  }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
                <text x="250" y="150" textAnchor="middle" className="text-2xl font-bold fill-indigo-700">Kc</text>
                <text x="250" y="175" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
                <text x="250" y="240" textAnchor="middle" className="text-sm fill-indigo-600 font-semibold">
                  中心化完成 ✓
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3">
            {currentStep === 'original' && '原始核矩阵 K'}
            {currentStep === 'col_center' && '列中心化后 MK'}
            {currentStep === 'row_center' && '行中心化后 Kc'}
            {currentStep === 'complete' && '中心化核矩阵 Kc'}
          </h4>
          
          <svg width="100%" height="260" viewBox="0 0 300 260">
            {(currentStep === 'original' ? K : Kc).map((row, i) =>
              row.map((val, j) => {
                const absVal = Math.abs(val);
                const color = currentStep === 'original'
                  ? `rgba(16, 185, 129, ${absVal})`
                  : val > 0
                  ? `rgba(59, 130, 246, ${absVal * 2})`
                  : `rgba(239, 68, 68, ${absVal * 2})`;
                
                return (
                  <g key={`${i}-${j}`}>
                    <motion.rect
                      x={60 + j * 55}
                      y={20 + i * 55}
                      width={50}
                      height={50}
                      fill={color}
                      stroke="#cbd5e1"
                      strokeWidth="1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: (i * n + j) * 0.05 }}
                    />
                    <text
                      x={85 + j * 55}
                      y={48 + i * 55}
                      textAnchor="middle"
                      className="text-xs font-mono"
                      fill={absVal > 0.5 ? 'white' : 'black'}
                    >
                      {val.toFixed(2)}
                    </text>
                  </g>
                );
              })
            )}
            
            {[0, 1, 2, 3].map(idx => (
              <g key={`label-${idx}`}>
                <text x={85 + idx * 55} y="12" textAnchor="middle" className="text-xs fill-slate-600">
                  {idx}
                </text>
                <text x="45" y={48 + idx * 55} textAnchor="middle" className="text-xs fill-slate-600">
                  {idx}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-500 p-4 rounded-r-lg">
        <p className="text-sm text-cyan-900">
          <strong>🔄 中心化的必要性：</strong>
          PCA要求数据中心化（均值为0）。在核空间中，我们无法直接访问φ(x)，
          只能通过核矩阵K间接操作。使用中心化矩阵M = I - (1/n)·11ᵀ，
          通过Kc = MKMᵀ实现行列同时去均值，等价于在核空间中对数据中心化。
        </p>
      </div>
    </div>
  );
};

export default KernelCenteringAnimation;
