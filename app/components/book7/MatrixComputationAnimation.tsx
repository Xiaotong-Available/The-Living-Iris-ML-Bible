'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type ComputationTarget = 'P' | 'Q';

const MatrixComputationAnimation: React.FC = () => {
  const [target, setTarget] = useState<ComputationTarget>('P');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const totalSteps = 4;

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
    }, 1500 / speed);

    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔢</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">P和Q矩阵计算过程</h3>
            <p className="text-slate-500">逐步矩阵相乘动画</p>
          </div>
        </div>
      </div>

      <div className="mb-6 flex gap-3">
        <button
          onClick={() => { setTarget('P'); setCurrentStep(0); setIsPlaying(false); }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            target === 'P'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
          }`}
        >
          计算P矩阵
        </button>
        <button
          onClick={() => { setTarget('Q'); setCurrentStep(0); setIsPlaying(false); }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            target === 'Q'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
          }`}
        >
          计算Q矩阵
        </button>
      </div>

      <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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

        <div className="bg-white rounded-lg p-4">
          <div className="text-sm font-semibold text-blue-700 mb-2">
            {target === 'P' ? 'P = Σ⁻¹ₓₓ @ ΣXY @ Σ⁻¹YY @ ΣYX' : 'Q = Σ⁻¹YY @ ΣYX @ Σ⁻¹ₓₓ @ ΣXY'}
          </div>
          <div className="text-xs text-slate-600">
            {currentStep === 0 && '步骤1: 准备协方差矩阵的四个分块'}
            {currentStep === 1 && `步骤2: 计算逆矩阵 Σ⁻¹${target === 'P' ? 'ₓₓ' : 'YY'}`}
            {currentStep === 2 && `步骤3: 第一次矩阵相乘`}
            {currentStep === 3 && `步骤4: 继续相乘得到${target}矩阵`}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h4 className="text-sm font-bold text-slate-700 mb-4">
          {target === 'P' ? 'P矩阵计算流程' : 'Q矩阵计算流程'}
        </h4>
        
        <svg width="100%" height="500" viewBox="0 0 900 500">
          {target === 'P' ? (
            <>
              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <rect x="50" y="50" width="100" height="80" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
                  <text x="100" y="85" textAnchor="middle" className="text-sm font-bold fill-blue-800">
                    Σ⁻¹ₓₓ
                  </text>
                  <text x="100" y="105" textAnchor="middle" className="text-xs fill-slate-600">
                    p × p
                  </text>
                </motion.g>
              )}

              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <text x="165" y="95" textAnchor="middle" className="text-xl fill-slate-700">@</text>
                </motion.g>
              )}

              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <rect x="180" y="50" width="100" height="80" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
                  <text x="230" y="85" textAnchor="middle" className="text-sm font-bold fill-amber-800">
                    ΣXY
                  </text>
                  <text x="230" y="105" textAnchor="middle" className="text-xs fill-slate-600">
                    p × q
                  </text>
                </motion.g>
              )}

              {currentStep >= 2 && (
                <motion.path
                  d="M 230 140 L 230 180"
                  stroke="#10b981"
                  strokeWidth="3"
                  markerEnd="url(#arrowGreen)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
              )}

              {currentStep >= 2 && (
                <motion.g
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <rect x="130" y="190" width="200" height="80" fill="#d1fae5" stroke="#10b981" strokeWidth="2" rx="4" />
                  <text x="230" y="220" textAnchor="middle" className="text-sm font-bold fill-green-800">
                    中间结果1
                  </text>
                  <text x="230" y="240" textAnchor="middle" className="text-xs fill-slate-600">
                    Σ⁻¹ₓₓ @ ΣXY
                  </text>
                  <text x="230" y="258" textAnchor="middle" className="text-xs fill-slate-600">
                    p × q
                  </text>
                </motion.g>
              )}

              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <rect x="500" y="50" width="100" height="80" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
                  <text x="550" y="85" textAnchor="middle" className="text-sm font-bold fill-green-800">
                    Σ⁻¹YY
                  </text>
                  <text x="550" y="105" textAnchor="middle" className="text-xs fill-slate-600">
                    q × q
                  </text>
                </motion.g>
              )}

              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <text x="615" y="95" textAnchor="middle" className="text-xl fill-slate-700">@</text>
                </motion.g>
              )}

              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <rect x="630" y="50" width="100" height="80" fill="#fed7aa" stroke="#f97316" strokeWidth="2" rx="4" />
                  <text x="680" y="85" textAnchor="middle" className="text-sm font-bold fill-orange-800">
                    ΣYX
                  </text>
                  <text x="680" y="105" textAnchor="middle" className="text-xs fill-slate-600">
                    q × p
                  </text>
                </motion.g>
              )}

              {currentStep >= 3 && (
                <motion.path
                  d="M 680 140 L 680 180"
                  stroke="#8b5cf6"
                  strokeWidth="3"
                  markerEnd="url(#arrowPurple)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
              )}

              {currentStep >= 3 && (
                <motion.g
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <rect x="580" y="190" width="200" height="80" fill="#f3e8ff" stroke="#8b5cf6" strokeWidth="2" rx="4" />
                  <text x="680" y="220" textAnchor="middle" className="text-sm font-bold fill-purple-800">
                    中间结果2
                  </text>
                  <text x="680" y="240" textAnchor="middle" className="text-xs fill-slate-600">
                    Σ⁻¹YY @ ΣYX
                  </text>
                  <text x="680" y="258" textAnchor="middle" className="text-xs fill-slate-600">
                    q × p
                  </text>
                </motion.g>
              )}

              {currentStep >= 3 && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <path
                    d="M 335 230 Q 450 230 575 230"
                    stroke="#6366f1"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                  <text x="455" y="215" textAnchor="middle" className="text-sm fill-indigo-700 font-semibold">
                    最终相乘
                  </text>
                </motion.g>
              )}

              {currentStep >= 3 && (
                <motion.g
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <rect x="350" y="340" width="200" height="100" fill="#e0e7ff" stroke="#6366f1" strokeWidth="3" rx="6" />
                  <text x="450" y="370" textAnchor="middle" className="text-lg font-bold fill-indigo-800">
                    P矩阵
                  </text>
                  <text x="450" y="395" textAnchor="middle" className="text-sm fill-slate-700">
                    = 中间结果1 @ 中间结果2
                  </text>
                  <text x="450" y="420" textAnchor="middle" className="text-xs fill-slate-600">
                    p × p
                  </text>
                </motion.g>
              )}
            </>
          ) : (
            <>
              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <rect x="50" y="50" width="100" height="80" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
                  <text x="100" y="85" textAnchor="middle" className="text-sm font-bold fill-green-800">
                    Σ⁻¹YY
                  </text>
                  <text x="100" y="105" textAnchor="middle" className="text-xs fill-slate-600">
                    q × q
                  </text>
                </motion.g>
              )}

              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <text x="165" y="95" textAnchor="middle" className="text-xl fill-slate-700">@</text>
                </motion.g>
              )}

              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <rect x="180" y="50" width="100" height="80" fill="#fed7aa" stroke="#f97316" strokeWidth="2" rx="4" />
                  <text x="230" y="85" textAnchor="middle" className="text-sm font-bold fill-orange-800">
                    ΣYX
                  </text>
                  <text x="230" y="105" textAnchor="middle" className="text-xs fill-slate-600">
                    q × p
                  </text>
                </motion.g>
              )}

              {currentStep >= 2 && (
                <motion.path
                  d="M 230 140 L 230 180"
                  stroke="#ec4899"
                  strokeWidth="3"
                  markerEnd="url(#arrowPink)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
              )}

              {currentStep >= 2 && (
                <motion.g
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <rect x="130" y="190" width="200" height="80" fill="#fce7f3" stroke="#ec4899" strokeWidth="2" rx="4" />
                  <text x="230" y="220" textAnchor="middle" className="text-sm font-bold fill-pink-800">
                    中间结果1
                  </text>
                  <text x="230" y="240" textAnchor="middle" className="text-xs fill-slate-600">
                    Σ⁻¹YY @ ΣYX
                  </text>
                  <text x="230" y="258" textAnchor="middle" className="text-xs fill-slate-600">
                    q × p
                  </text>
                </motion.g>
              )}

              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <rect x="500" y="50" width="100" height="80" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
                  <text x="550" y="85" textAnchor="middle" className="text-sm font-bold fill-blue-800">
                    Σ⁻¹ₓₓ
                  </text>
                  <text x="550" y="105" textAnchor="middle" className="text-xs fill-slate-600">
                    p × p
                  </text>
                </motion.g>
              )}

              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <text x="615" y="95" textAnchor="middle" className="text-xl fill-slate-700">@</text>
                </motion.g>
              )}

              {currentStep >= 0 && (
                <motion.g
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <rect x="630" y="50" width="100" height="80" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
                  <text x="680" y="85" textAnchor="middle" className="text-sm font-bold fill-amber-800">
                    ΣXY
                  </text>
                  <text x="680" y="105" textAnchor="middle" className="text-xs fill-slate-600">
                    p × q
                  </text>
                </motion.g>
              )}

              {currentStep >= 3 && (
                <motion.path
                  d="M 680 140 L 680 180"
                  stroke="#06b6d4"
                  strokeWidth="3"
                  markerEnd="url(#arrowCyan)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
              )}

              {currentStep >= 3 && (
                <motion.g
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <rect x="580" y="190" width="200" height="80" fill="#cffafe" stroke="#06b6d4" strokeWidth="2" rx="4" />
                  <text x="680" y="220" textAnchor="middle" className="text-sm font-bold fill-cyan-800">
                    中间结果2
                  </text>
                  <text x="680" y="240" textAnchor="middle" className="text-xs fill-slate-600">
                    Σ⁻¹ₓₓ @ ΣXY
                  </text>
                  <text x="680" y="258" textAnchor="middle" className="text-xs fill-slate-600">
                    p × q
                  </text>
                </motion.g>
              )}

              {currentStep >= 3 && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <path
                    d="M 335 230 Q 450 230 575 230"
                    stroke="#7c3aed"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                  <text x="455" y="215" textAnchor="middle" className="text-sm fill-purple-700 font-semibold">
                    最终相乘
                  </text>
                </motion.g>
              )}

              {currentStep >= 3 && (
                <motion.g
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <rect x="350" y="340" width="200" height="100" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="3" rx="6" />
                  <text x="450" y="370" textAnchor="middle" className="text-lg font-bold fill-purple-800">
                    Q矩阵
                  </text>
                  <text x="450" y="395" textAnchor="middle" className="text-sm fill-slate-700">
                    = 中间结果1 @ 中间结果2
                  </text>
                  <text x="450" y="420" textAnchor="middle" className="text-xs fill-slate-600">
                    q × q
                  </text>
                </motion.g>
              )}
            </>
          )}

          <defs>
            <marker id="arrowGreen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
            </marker>
            <marker id="arrowPurple" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
            </marker>
            <marker id="arrowPink" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#ec4899" />
            </marker>
            <marker id="arrowCyan" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#06b6d4" />
            </marker>
          </defs>
        </svg>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
          <h5 className="font-semibold text-blue-800 mb-2">P矩阵 (p×p)</h5>
          <p className="text-sm text-slate-700 mb-2">
            P = Σ⁻¹ₓₓ ΣXY Σ⁻¹YY ΣYX
          </p>
          <p className="text-xs text-slate-600">
            对P进行特征值分解，得到的特征向量U包含投影方向u₁, u₂, ...
          </p>
        </div>

        <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
          <h5 className="font-semibold text-purple-800 mb-2">Q矩阵 (q×q)</h5>
          <p className="text-sm text-slate-700 mb-2">
            Q = Σ⁻¹YY ΣYX Σ⁻¹ₓₓ ΣXY
          </p>
          <p className="text-xs text-slate-600">
            对Q进行特征值分解，得到的特征向量V包含投影方向v₁, v₂, ...
          </p>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <p className="text-sm text-blue-900">
          <strong>🔍 关键发现：</strong>
          P和Q有相同的非零特征值！特征值的平方根就是典型相关系数ρ。
          P的特征向量给出u₁, u₂, ...，Q的特征向量给出v₁, v₂, ...。
          这样就找到了使得s₁=Xu₁和t₁=Yv₁相关性最大的投影方向。
        </p>
      </div>
    </div>
  );
};

export default MatrixComputationAnimation;
