'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type AnimationStep = 'combined' | 'highlight' | 'blocks' | 'formula';

const CovarianceMatrixAnimation: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AnimationStep>('combined');
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const steps: AnimationStep[] = ['combined', 'highlight', 'blocks', 'formula'];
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
    setCurrentStep('combined');
    setIsPlaying(false);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📊</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">协方差矩阵分块</h3>
            <p className="text-slate-500">[X, Y] 的协方差矩阵结构</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border-2 border-emerald-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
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
            { id: 'combined', label: '① 组合矩阵', active: currentStep === 'combined' },
            { id: 'highlight', label: '② 识别分块', active: currentStep === 'highlight' },
            { id: 'blocks', label: '③ 四个子块', active: currentStep === 'blocks' },
            { id: 'formula', label: '④ 方差协方差', active: currentStep === 'formula' }
          ].map((step) => (
            <div
              key={step.id}
              className={`px-3 py-2 rounded-lg text-xs text-center font-semibold transition-all ${
                step.active
                  ? 'bg-emerald-600 text-white shadow-md scale-105'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {step.label}
            </div>
          ))}
        </div>

        {currentStep === 'combined' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-l-4 border-emerald-500 p-4 rounded-r-lg"
          >
            <div className="text-sm font-semibold text-emerald-700 mb-2">组合数据矩阵 [X, Y]</div>
            <div className="text-xs text-slate-600">
              将X (n×p) 和Y (n×q) 水平拼接成 [X, Y] (n×(p+q))，然后计算其协方差矩阵。
            </div>
          </motion.div>
        )}

        {currentStep === 'highlight' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-l-4 border-teal-500 p-4 rounded-r-lg"
          >
            <div className="text-sm font-semibold text-teal-700 mb-2">识别四个分块</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 左上: ΣXX (p×p) - X的协方差矩阵</div>
              <div>• 右下: ΣYY (q×q) - Y的协方差矩阵</div>
              <div>• 右上: ΣXY (p×q) - X和Y的互协方差</div>
              <div>• 左下: ΣYX (q×p) - Y和X的互协方差</div>
            </div>
          </motion.div>
        )}

        {currentStep === 'blocks' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-l-4 border-cyan-500 p-4 rounded-r-lg"
          >
            <div className="text-sm font-semibold text-cyan-700 mb-2">分块矩阵性质</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• ΣXX和ΣYY是方阵且对称</div>
              <div>• ΣXY和ΣYX互为转置: ΣXY = ΣᵀYX</div>
              <div>• 整个协方差矩阵是对称的</div>
            </div>
          </motion.div>
        )}

        {currentStep === 'formula' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-l-4 border-indigo-500 p-4 rounded-r-lg"
          >
            <div className="text-sm font-semibold text-indigo-700 mb-2">方差和协方差公式</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>var(S₁) = uᵀ₁ΣXXu₁</div>
              <div>var(T₁) = vᵀ₁ΣYYv₁</div>
              <div>cov(S₁, T₁) = uᵀ₁ΣXYv₁</div>
            </div>
          </motion.div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3">协方差矩阵可视化</h4>
          
          <svg width="100%" height="380" viewBox="0 0 400 380">
            <motion.rect
              x="100" y="60" width="200" height="200"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />

            {currentStep === 'combined' && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <rect x="100" y="60" width="200" height="200" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="2" />
                <text x="200" y="155" textAnchor="middle" className="text-lg font-bold fill-sky-700">
                  Cov([X, Y])
                </text>
                <text x="200" y="180" textAnchor="middle" className="text-xs fill-slate-600">
                  (p+q) × (p+q)
                </text>
              </motion.g>
            )}

            {(currentStep === 'highlight' || currentStep === 'blocks' || currentStep === 'formula') && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.rect
                  x="100" y="60" width="120" height="120"
                  fill="#dbeafe"
                  stroke="#3b82f6"
                  strokeWidth={currentStep === 'highlight' ? 3 : 2}
                  animate={{
                    fill: currentStep === 'highlight' ? '#bfdbfe' : '#dbeafe'
                  }}
                />
                <text x="160" y="115" textAnchor="middle" className="text-sm font-bold fill-blue-800">
                  ΣXX
                </text>
                <text x="160" y="135" textAnchor="middle" className="text-xs fill-slate-600">
                  p × p
                </text>

                <motion.rect
                  x="220" y="60" width="80" height="120"
                  fill="#fef3c7"
                  stroke="#f59e0b"
                  strokeWidth={currentStep === 'highlight' ? 3 : 2}
                  animate={{
                    fill: currentStep === 'highlight' ? '#fde68a' : '#fef3c7'
                  }}
                />
                <text x="260" y="115" textAnchor="middle" className="text-sm font-bold fill-amber-800">
                  ΣXY
                </text>
                <text x="260" y="135" textAnchor="middle" className="text-xs fill-slate-600">
                  p × q
                </text>

                <motion.rect
                  x="100" y="180" width="120" height="80"
                  fill="#fed7aa"
                  stroke="#f97316"
                  strokeWidth={currentStep === 'highlight' ? 3 : 2}
                  animate={{
                    fill: currentStep === 'highlight' ? '#fdba74' : '#fed7aa'
                  }}
                />
                <text x="160" y="215" textAnchor="middle" className="text-sm font-bold fill-orange-800">
                  ΣYX
                </text>
                <text x="160" y="235" textAnchor="middle" className="text-xs fill-slate-600">
                  q × p
                </text>

                <motion.rect
                  x="220" y="180" width="80" height="80"
                  fill="#dcfce7"
                  stroke="#10b981"
                  strokeWidth={currentStep === 'highlight' ? 3 : 2}
                  animate={{
                    fill: currentStep === 'highlight' ? '#bbf7d0' : '#dcfce7'
                  }}
                />
                <text x="260" y="215" textAnchor="middle" className="text-sm font-bold fill-green-800">
                  ΣYY
                </text>
                <text x="260" y="235" textAnchor="middle" className="text-xs fill-slate-600">
                  q × q
                </text>
              </motion.g>
            )}

            <text x="80" y="120" textAnchor="end" className="text-xs fill-slate-600">p</text>
            <text x="80" y="220" textAnchor="end" className="text-xs fill-slate-600">q</text>
            
            <text x="160" y="45" textAnchor="middle" className="text-xs fill-slate-600">p</text>
            <text x="260" y="45" textAnchor="middle" className="text-xs fill-slate-600">q</text>

            {currentStep === 'blocks' && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <text x="200" y="290" textAnchor="middle" className="text-xs fill-blue-700">
                  对角块: 方阵
                </text>
                <text x="200" y="310" textAnchor="middle" className="text-xs fill-amber-700">
                  非对角块: 互为转置
                </text>
              </motion.g>
            )}
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3">典型相关系数公式</h4>
          
          {currentStep === 'formula' ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                <div className="text-xs text-slate-700 mb-2 font-semibold">相关系数公式：</div>
                <div className="font-mono text-xs bg-white p-3 rounded border border-slate-200">
                  <div className="text-center mb-2">corr(S₁, T₁) =</div>
                  <div className="text-center border-t border-slate-300 pt-2">
                    <div>uᵀ₁ΣXYv₁</div>
                    <div className="text-lg">─────────────</div>
                    <div>√(uᵀ₁ΣXXu₁) · √(vᵀ₁ΣYYv₁)</div>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                <div className="text-xs text-slate-700 mb-2 font-semibold">优化目标：</div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>• 分子: 最大化协方差 cov(S₁, T₁)</div>
                  <div>• 分母: 标准化处理，控制方差</div>
                  <div>• 结果: 找到最相关的线性组合</div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="text-xs text-slate-700 mb-2 font-semibold">瑞利商形式：</div>
                <div className="text-xs text-slate-600">
                  观察上述公式，实际上是瑞利商(Rayleigh quotient)的形式，
                  可以通过特征值分解求解最优的u₁和v₁。
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-slate-400">
                <div className="text-4xl mb-2">📐</div>
                <div className="text-sm">播放到公式步骤查看详细推导</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {currentStep === 'blocks' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 grid md:grid-cols-2 gap-4"
        >
          <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">📦</span>
              </div>
              <div className="text-sm font-bold text-blue-800">对角块</div>
            </div>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• ΣXX: X自身的协方差矩阵</div>
              <div>• ΣYY: Y自身的协方差矩阵</div>
              <div>• 都是对称正定矩阵</div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">🔗</span>
              </div>
              <div className="text-sm font-bold text-amber-800">非对角块</div>
            </div>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• ΣXY: X和Y的互协方差</div>
              <div>• ΣYX = ΣᵀXY (转置关系)</div>
              <div>• 衡量X和Y的线性关系</div>
            </div>
          </div>
        </motion.div>
      )}

      <div className="mt-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-4 rounded-r-lg">
        <p className="text-sm text-emerald-900">
          <strong>🔑 关键洞察：</strong>
          协方差矩阵分块是CCA的理论基础。通过分块，我们可以分别关注X和Y的内部结构(ΣXX, ΣYY)
          以及它们之间的关系(ΣXY, ΣYX)。CCA的优化问题本质上是在这四个子块上进行操作，
          找到使得uᵀ₁ΣXYv₁最大的投影方向u₁和v₁。
        </p>
      </div>
    </div>
  );
};

export default CovarianceMatrixAnimation;
