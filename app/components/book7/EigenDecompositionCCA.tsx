'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type DecompTarget = 'P' | 'Q';

const EigenDecompositionCCA: React.FC = () => {
  const [target, setTarget] = useState<DecompTarget>('P');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const totalSteps = 3;

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2000 / speed);

    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const eigenvaluesP = [0.89, 0.02];
  const eigenvaluesQ = [0.89, 0.02];
  
  const eigenvectorsU = [
    [0.92, -0.39],
    [0.46, 0.89]
  ];
  
  const eigenvectorsV = [
    [0.94, -0.33],
    [-1.45, 1.57]
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎯</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">特征值分解求解CCA</h3>
            <p className="text-slate-500">获得投影方向u和v</p>
          </div>
        </div>
      </div>

      <div className="mb-6 flex gap-3">
        <button
          onClick={() => { setTarget('P'); setCurrentStep(0); setIsPlaying(false); }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            target === 'P'
              ? 'bg-violet-600 text-white shadow-md'
              : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
          }`}
        >
          P矩阵分解
        </button>
        <button
          onClick={() => { setTarget('Q'); setCurrentStep(0); setIsPlaying(false); }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            target === 'Q'
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
          }`}
        >
          Q矩阵分解
        </button>
      </div>

      <div className="mb-6 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl p-6 border-2 border-violet-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors"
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
              步骤: {currentStep + 1} / {totalSteps}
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
          <div className="text-sm font-semibold text-violet-700 mb-2">
            {target === 'P' ? 'P = U Λ_P U⁻¹' : 'Q = V Λ_Q V⁻¹'}
          </div>
          <div className="text-xs text-slate-600">
            {currentStep === 0 && `对${target}矩阵进行特征值分解`}
            {currentStep === 1 && '特征值降序排列，特征值越大越重要'}
            {currentStep === 2 && `得到投影向量${target === 'P' ? 'u₁, u₂' : 'v₁, v₂'}`}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">
            {target === 'P' ? 'P矩阵特征值分解' : 'Q矩阵特征值分解'}
          </h4>
          
          <svg width="100%" height="380" viewBox="0 0 450 380">
            {currentStep >= 0 && (
              <motion.g
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <rect x="150" y="30" width="150" height="80" fill={target === 'P' ? '#e0e7ff' : '#f3e8ff'} stroke={target === 'P' ? '#6366f1' : '#7c3aed'} strokeWidth="2" rx="4" />
                <text x="225" y="60" textAnchor="middle" className="text-xl font-bold" fill={target === 'P' ? '#4f46e5' : '#6b21a8'}>
                  {target}
                </text>
                <text x="225" y="85" textAnchor="middle" className="text-xs fill-slate-600">
                  {target === 'P' ? '2 × 2' : '2 × 2'}
                </text>
              </motion.g>
            )}

            {currentStep >= 0 && (
              <motion.path
                d="M 225 120 L 225 160"
                stroke="#10b981"
                strokeWidth="3"
                markerEnd="url(#arrowEigen)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.3 }}
              />
            )}

            {currentStep >= 0 && (
              <motion.text
                x="245" y="145" className="text-xs fill-green-700 font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                特征值分解
              </motion.text>
            )}

            {currentStep >= 1 && (
              <motion.g
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <rect x="40" y="170" width="120" height="180" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
                <text x="100" y="195" textAnchor="middle" className="text-sm font-bold fill-green-800">
                  {target === 'P' ? '特征向量 U' : '特征向量 V'}
                </text>
                <text x="100" y="215" textAnchor="middle" className="text-xs fill-slate-600">
                  2 × 2
                </text>

                {(target === 'P' ? eigenvectorsU : eigenvectorsV).map((col, i) => (
                  <g key={i}>
                    <text x={70 + i * 60} y="240" textAnchor="middle" className="text-xs font-semibold fill-slate-700">
                      {target === 'P' ? `u${i + 1}` : `v${i + 1}`}
                    </text>
                    {col.map((val, j) => (
                      <text
                        key={j}
                        x={70 + i * 60}
                        y={265 + j * 30}
                        textAnchor="middle"
                        className="text-xs font-mono fill-slate-700"
                      >
                        {val.toFixed(2)}
                      </text>
                    ))}
                  </g>
                ))}
              </motion.g>
            )}

            {currentStep >= 1 && (
              <motion.g
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <rect x="180" y="170" width="120" height="180" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
                <text x="240" y="195" textAnchor="middle" className="text-sm font-bold fill-amber-800">
                  特征值 Λ
                </text>
                <text x="240" y="215" textAnchor="middle" className="text-xs fill-slate-600">
                  对角矩阵
                </text>

                {(target === 'P' ? eigenvaluesP : eigenvaluesQ).map((val, i) => (
                  <g key={i}>
                    <rect
                      x={205 + i * 50}
                      y={240 + i * 50}
                      width="40"
                      height="40"
                      fill="#fbbf24"
                      stroke="#f59e0b"
                      strokeWidth="2"
                      rx="2"
                    />
                    <text
                      x={225 + i * 50}
                      y={265 + i * 50}
                      textAnchor="middle"
                      className="text-sm font-bold fill-amber-900"
                    >
                      {val.toFixed(2)}
                    </text>
                  </g>
                ))}
              </motion.g>
            )}

            {currentStep >= 2 && (
              <motion.g
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <rect x="320" y="170" width="100" height="180" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
                <text x="370" y="195" textAnchor="middle" className="text-sm font-bold fill-blue-800">
                  {target === 'P' ? 'U⁻¹' : 'V⁻¹'}
                </text>
                <text x="370" y="215" textAnchor="middle" className="text-xs fill-slate-600">
                  逆矩阵
                </text>
                <text x="370" y="280" textAnchor="middle" className="text-xs fill-blue-700">
                  (正交矩阵)
                </text>
              </motion.g>
            )}

            <defs>
              <marker id="arrowEigen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">特征值与典型相关系数</h4>
          
          {currentStep >= 1 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 border border-amber-200">
                <div className="text-xs text-slate-700 mb-3 font-semibold">特征值 Λ：</div>
                {(target === 'P' ? eigenvaluesP : eigenvaluesQ).map((val, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i }}
                    className="flex items-center gap-2 mb-2"
                  >
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: i === 0 ? '#f59e0b' : '#fbbf24' }} />
                    <span className="text-sm font-mono">λ{i + 1} = {val.toFixed(3)}</span>
                  </motion.div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                <div className="text-xs text-slate-700 mb-3 font-semibold">典型相关系数 ρ：</div>
                {(target === 'P' ? eigenvaluesP : eigenvaluesQ).map((val, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + 0.1 * i }}
                    className="flex items-center justify-between mb-2"
                  >
                    <span className="text-sm font-semibold">ρ{i + 1} = √λ{i + 1}</span>
                    <span className="text-lg font-bold text-green-700">
                      {Math.sqrt(val).toFixed(3)}
                    </span>
                  </motion.div>
                ))}
              </div>

              {currentStep >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-lg p-4 border border-blue-200"
                >
                  <div className="text-xs text-slate-700 mb-2 font-semibold">
                    投影向量 {target === 'P' ? 'U' : 'V'}：
                  </div>
                  <div className="space-y-2">
                    {(target === 'P' ? ['u₁', 'u₂'] : ['v₁', 'v₂']).map((label, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded bg-blue-500" />
                        <span className="font-semibold">{label}:</span>
                        <span className="text-slate-600">
                          对应 ρ{i + 1} = {Math.sqrt((target === 'P' ? eigenvaluesP : eigenvaluesQ)[i]).toFixed(3)}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-slate-400">
                <div className="text-4xl mb-2">⏳</div>
                <div className="text-sm">播放动画查看特征值分解结果</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {currentStep >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 grid md:grid-cols-2 gap-4"
        >
          <div className="bg-violet-50 rounded-lg p-4 border-2 border-violet-200">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-violet-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">📐</span>
              </div>
              <div className="text-sm font-bold text-violet-800">P矩阵特征向量 U</div>
            </div>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• u₁ = [0.92, -0.39]ᵀ</div>
              <div>• u₂ = [0.46, 0.89]ᵀ</div>
              <div>• 投影方向for X: s₁ = Xu₁, s₂ = Xu₂</div>
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">📐</span>
              </div>
              <div className="text-sm font-bold text-purple-800">Q矩阵特征向量 V</div>
            </div>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• v₁ = [0.94, -0.33]ᵀ</div>
              <div>• v₂ = [-1.45, 1.57]ᵀ</div>
              <div>• 投影方向for Y: t₁ = Yv₁, t₂ = Yv₂</div>
            </div>
          </div>
        </motion.div>
      )}

      <div className="mt-6 bg-gradient-to-r from-violet-50 to-purple-50 border-l-4 border-violet-500 p-4 rounded-r-lg">
        <p className="text-sm text-violet-900">
          <strong>✨ 关键发现：</strong>
          P和Q的非零特征值相同！λ₁=0.89对应ρ₁=√0.89≈0.94，这就是第一对典型变量的相关系数。
          λ₂=0.02对应ρ₂≈0.14，是第二对典型变量的相关系数。
          特征向量U给出X的投影方向，V给出Y的投影方向。
          通过s₁=Xu₁和t₁=Yv₁，我们将X和Y各自压缩成一维，且这两个一维变量的相关性最大。
        </p>
      </div>
    </div>
  );
};

export default EigenDecompositionCCA;
