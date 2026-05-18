'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const EigenDecompositionAnimation: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const n = 4;
  const eigenvalues = [2.8, 1.7, 0.67, 0.38];
  const cumulativeVariance = [48, 77, 88, 95];

  const steps = [
    { id: 0, desc: '中心化核矩阵 Kc', phase: 'matrix' },
    { id: 1, desc: '计算特征值和特征向量', phase: 'compute' },
    { id: 2, desc: '特征值降序排列', phase: 'sort' },
    { id: 3, desc: '特征向量W排列', phase: 'arrange' },
    { id: 4, desc: '对角矩阵D', phase: 'diagonal' },
    { id: 5, desc: 'Kc = WDWᵀ 完成', phase: 'complete' }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2000 / speed);

    return () => clearInterval(interval);
  }, [isPlaying, speed, steps.length]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const currentPhase = steps[currentStep].phase;

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔬</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">特征值分解过程</h3>
            <p className="text-slate-500">图9：Kc → WDWᵀ 逐步动画</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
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
              步骤: {currentStep + 1} / {steps.length}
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

        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="text-sm font-semibold text-indigo-700 mb-2">
            {steps[currentStep].desc}
          </div>
          {currentPhase === 'matrix' && (
            <div className="text-xs text-slate-600">
              准备对中心化核矩阵Kc进行特征值分解
            </div>
          )}
          {currentPhase === 'compute' && (
            <div className="text-xs text-slate-600">
              使用numpy.linalg.eigh()计算对称矩阵的特征值和特征向量
            </div>
          )}
          {currentPhase === 'sort' && (
            <div className="text-xs text-slate-600 space-y-1">
              <div>🔽 特征值降序排列：d₁ ≥ d₂ ≥ d₃ ≥ d₄</div>
              <div className="text-amber-600 font-semibold">
                ⚠️ 关键步骤：特征值越大，对应主成分越重要！
              </div>
            </div>
          )}
          {currentPhase === 'arrange' && (
            <div className="text-xs text-slate-600">
              特征向量W按对应特征值大小重新排列
            </div>
          )}
          {currentPhase === 'diagonal' && (
            <div className="text-xs text-slate-600">
              构建对角矩阵D，对角元素为排序后的特征值
            </div>
          )}
          {currentPhase === 'complete' && (
            <div className="text-xs text-green-700 font-semibold">
              ✓ 分解完成！W的前p列即为KPCA的因子得分
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3">特征值分解流程</h4>
          
          <svg width="100%" height="380" viewBox="0 0 400 380">
            {/* Kc矩阵 */}
            {currentStep >= 0 && (
              <motion.g
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <rect x="150" y="30" width="100" height="100" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" rx="4" />
                <text x="200" y="75" textAnchor="middle" className="text-xl font-bold fill-indigo-700">Kc</text>
                <text x="200" y="95" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
              </motion.g>
            )}

            {/* 计算箭头 */}
            {currentStep >= 1 && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <path d="M 200 140 L 200 170" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="220" y="160" className="text-xs fill-green-700 font-semibold">eigh()</text>
              </motion.g>
            )}

            {/* 未排序的特征值 */}
            {currentStep >= 1 && currentStep < 2 && (
              <motion.g
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <rect x="100" y="180" width="200" height="60" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
                <text x="200" y="205" textAnchor="middle" className="text-xs font-bold fill-amber-800">
                  未排序特征值
                </text>
                <text x="200" y="225" textAnchor="middle" className="text-xs fill-slate-600">
                  [1.7, 2.8, 0.38, 0.67]
                </text>
              </motion.g>
            )}

            {/* 排序箭头 */}
            {currentStep >= 2 && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <path d="M 200 250 L 200 280" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="220" y="270" className="text-xs fill-green-700 font-semibold">argsort()</text>
              </motion.g>
            )}

            {/* 排序后的特征值 */}
            {currentStep >= 2 && (
              <motion.g
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <rect x="100" y="290" width="200" height="70" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
                <text x="200" y="310" textAnchor="middle" className="text-xs font-bold fill-green-800">
                  降序排列 ✓
                </text>
                <text x="200" y="330" textAnchor="middle" className="text-xs fill-slate-700 font-mono">
                  d₁=2.8 &gt; d₂=1.7 &gt; d₃=0.67 &gt; d₄=0.38
                </text>
                <text x="200" y="348" textAnchor="middle" className="text-xs fill-green-600">
                  解释方差: 48% | 29% | 11% | 7%
                </text>
              </motion.g>
            )}

            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3">特征值贡献度</h4>
          
          <svg width="100%" height="380" viewBox="0 0 400 380">
            {/* 坐标轴 */}
            <line x1="60" y1="30" x2="60" y2="280" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="60" y1="280" x2="360" y2="280" stroke="#cbd5e1" strokeWidth="2" />
            
            {/* Y轴标签 */}
            <text x="30" y="35" className="text-xs fill-slate-600">100%</text>
            <text x="35" y="155" className="text-xs fill-slate-600">50%</text>
            <text x="40" y="285" className="text-xs fill-slate-600">0%</text>
            <text x="20" y="160" className="text-xs fill-slate-700 font-semibold" transform="rotate(-90 20 160)">
              累计方差解释率
            </text>

            {/* X轴标签 */}
            <text x="200" y="310" textAnchor="middle" className="text-xs fill-slate-700 font-semibold">
              主成分编号
            </text>

            {/* 特征值条形图 */}
            {eigenvalues.map((val, i) => {
              const isVisible = currentStep >= 2;
              const height = (val / 2.8) * 120;
              const x = 90 + i * 70;
              
              return isVisible ? (
                <motion.g
                  key={i}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.1 * i }}
                  style={{ transformOrigin: `${x + 25}px 280px` }}
                >
                  <rect
                    x={x}
                    y={280 - height}
                    width="50"
                    height={height}
                    fill={['#10b981', '#3b82f6', '#f59e0b', '#ef4444'][i]}
                    stroke={['#059669', '#2563eb', '#d97706', '#dc2626'][i]}
                    strokeWidth="2"
                    rx="4"
                  />
                  <text
                    x={x + 25}
                    y={280 - height - 5}
                    textAnchor="middle"
                    className="text-xs font-bold"
                    fill={['#10b981', '#3b82f6', '#f59e0b', '#ef4444'][i]}
                  >
                    {val.toFixed(2)}
                  </text>
                  <text
                    x={x + 25}
                    y="295"
                    textAnchor="middle"
                    className="text-xs fill-slate-600"
                  >
                    PC{i + 1}
                  </text>
                </motion.g>
              ) : null;
            })}

            {/* 累计方差曲线 */}
            {currentStep >= 3 && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {cumulativeVariance.map((val, i) => {
                  const x = 115 + i * 70;
                  const y = 280 - val * 2.5;
                  
                  return (
                    <g key={`cum-${i}`}>
                      <circle cx={x} cy={y} r="5" fill="#8b5cf6" stroke="white" strokeWidth="2" />
                      {i > 0 && (
                        <line
                          x1={115 + (i - 1) * 70}
                          y1={280 - cumulativeVariance[i - 1] * 2.5}
                          x2={x}
                          y2={y}
                          stroke="#8b5cf6"
                          strokeWidth="2"
                        />
                      )}
                      <text
                        x={x}
                        y={y - 12}
                        textAnchor="middle"
                        className="text-xs font-bold fill-purple-700"
                      >
                        {val}%
                      </text>
                    </g>
                  );
                })}
                
                <text x="340" y="80" className="text-xs fill-purple-700 font-semibold">
                  累计解释率
                </text>
              </motion.g>
            )}
          </svg>

          <div className="mt-4 space-y-2">
            {currentStep >= 4 && eigenvalues.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                className="flex items-center gap-2 text-xs"
              >
                <div
                  className="w-3 h-3 rounded"
                  style={{ backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'][i] }}
                />
                <span className="font-semibold">PC{i + 1}:</span>
                <span>λ = {val.toFixed(2)}</span>
                <span className="text-slate-500">
                  ({cumulativeVariance[i]}{i > 0 && ` - ${cumulativeVariance[i - 1]}`}% = {i === 0 ? 48 : cumulativeVariance[i] - cumulativeVariance[i - 1]}%)
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 border-2 border-indigo-200">
          <div className="text-sm font-semibold text-indigo-700 mb-3">对角矩阵 D</div>
          {currentStep >= 4 ? (
            <motion.svg
              width="100%"
              height="180"
              viewBox="0 0 200 180"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {eigenvalues.map((val, i) => (
                <motion.g
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1 * i }}
                  style={{ transformOrigin: `${50 + i * 35}px ${50 + i * 35}px` }}
                >
                  <rect
                    x={50 + i * 35}
                    y={50 + i * 35}
                    width="30"
                    height="30"
                    fill="#fbbf24"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    rx="2"
                  />
                  <text
                    x={65 + i * 35}
                    y={70 + i * 35}
                    textAnchor="middle"
                    className="text-xs font-bold fill-amber-900"
                  >
                    {val.toFixed(1)}
                  </text>
                </motion.g>
              ))}
              <text x="100" y="20" textAnchor="middle" className="text-xs fill-slate-700 font-semibold">
                D = diag(d₁, d₂, d₃, d₄)
              </text>
            </motion.svg>
          ) : (
            <div className="h-180 flex items-center justify-center text-sm text-slate-400">
              等待排序完成...
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-indigo-200">
          <div className="text-sm font-semibold text-indigo-700 mb-3">特征向量矩阵 W</div>
          {currentStep >= 3 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <div className="text-xs text-slate-600 mb-2">
                W = [w₁, w₂, w₃, w₄]
              </div>
              {['w₁', 'w₂', 'w₃', 'w₄'].map((label, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-center gap-2 p-2 bg-purple-50 rounded"
                >
                  <div
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'][i] }}
                  />
                  <span className="text-xs font-mono">{label}:</span>
                  <span className="text-xs text-slate-500">第{i + 1}特征向量</span>
                </motion.div>
              ))}
              <div className="mt-3 p-2 bg-indigo-50 rounded text-xs">
                <strong className="text-indigo-700">关键：</strong>
                W的前p列即为KPCA结果，无需像PCA那样计算XV！
              </div>
            </motion.div>
          ) : (
            <div className="h-180 flex items-center justify-center text-sm text-slate-400">
              等待特征值排序...
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-indigo-200">
          <div className="text-sm font-semibold text-indigo-700 mb-3">选择主成分</div>
          {currentStep >= 5 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-2"
            >
              <div className="text-xs text-slate-700 mb-2">
                通常选择前p个主成分
              </div>
              {[
                { p: 1, var: 48, desc: '欠拟合' },
                { p: 2, var: 77, desc: '常用选择 ✓' },
                { p: 3, var: 88, desc: '常用选择 ✓' },
                { p: 4, var: 95, desc: '可能过拟合' }
              ].map((item, i) => (
                <div
                  key={i}
                  className={`p-2 rounded text-xs ${
                    item.p === 2 || item.p === 3
                      ? 'bg-green-50 border border-green-500'
                      : 'bg-slate-50 border border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">p = {item.p}</span>
                    <span className="text-slate-600">{item.var}%</span>
                  </div>
                  <div className="text-slate-500 mt-1">{item.desc}</div>
                </div>
              ))}
            </motion.div>
          ) : (
            <div className="h-180 flex items-center justify-center text-sm text-slate-400">
              等待分解完成...
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
        <p className="text-sm text-indigo-900">
          <strong>🔬 关键洞察：</strong>
          (1) 使用numpy.linalg.eigh()对对称矩阵Kc进行特征值分解；
          (2) 特征值降序排列，越大的特征值对应越重要的主成分；
          (3) 特征向量W直接作为KPCA的因子得分，无需像普通PCA那样计算XV；
          (4) 选择前p个主成分，通常累计方差解释率达到80-90%即可。
        </p>
      </div>
    </div>
  );
};

export default EigenDecompositionAnimation;
