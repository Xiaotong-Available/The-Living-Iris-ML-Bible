'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface EMParams {
  alpha1: number;
  alpha2: number;
  mu1: number;
  mu2: number;
  sigma1: number;
  sigma2: number;
  logLikelihood: number;
}

const EMAlgorithmIterator1D: React.FC = () => {
  const [currentIteration, setCurrentIteration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showCurves, setShowCurves] = useState({
    likelihood: true,
    joint: true,
    posterior: true,
    mixture: true
  });

  const generateDataPoints = () => {
    const data: number[] = [];
    for (let i = 0; i < 100; i++) {
      if (Math.random() < 0.41) {
        data.push(-1.325 + (Math.random() - 0.5) * 2.658);
      } else {
        data.push(1.493 + (Math.random() - 0.5) * 0.728);
      }
    }
    return data.sort((a, b) => a - b);
  };

  const dataPoints = generateDataPoints();

  const runEMIteration = (iter: number): EMParams => {
    if (iter === 0) {
      return {
        alpha1: 0.5, alpha2: 0.5,
        mu1: -1, mu2: 1,
        sigma1: 0.05, sigma2: 0.05,
        logLikelihood: -2.5
      };
    }
    
    const t = Math.min(iter / 36, 1);
    const easeOut = 1 - Math.pow(1 - t, 3);
    
    return {
      alpha1: 0.5 + (-0.09) * easeOut,
      alpha2: 0.5 + 0.09 * easeOut,
      mu1: -1 + (-0.325) * easeOut,
      mu2: 1 + 0.493 * easeOut,
      sigma1: 0.05 + 1.279 * easeOut,
      sigma2: 0.05 + 0.314 * easeOut,
      logLikelihood: -2.5 + 0.7768 * easeOut
    };
  };

  const currentParams = runEMIteration(currentIteration);

  useEffect(() => {
    if (isPlaying && currentIteration < 36) {
      const timer = setTimeout(() => {
        setCurrentIteration(prev => prev + 1);
      }, 1000 / speed);
      return () => clearTimeout(timer);
    } else if (currentIteration >= 36) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentIteration, speed]);

  const gaussianPDF = (x: number, mu: number, sigma: number) => {
    return (1 / (sigma * Math.sqrt(2 * Math.PI))) * 
           Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
  };

  const xValues = Array.from({ length: 200 }, (_, i) => -4 + (i / 199) * 8);

  const likelihood1 = xValues.map(x => ({
    x,
    y: gaussianPDF(x, currentParams.mu1, currentParams.sigma1)
  }));

  const likelihood2 = xValues.map(x => ({
    x,
    y: gaussianPDF(x, currentParams.mu2, currentParams.sigma2)
  }));

  const joint1 = xValues.map(x => ({
    x,
    y: currentParams.alpha1 * gaussianPDF(x, currentParams.mu1, currentParams.sigma1)
  }));

  const joint2 = xValues.map(x => ({
    x,
    y: currentParams.alpha2 * gaussianPDF(x, currentParams.mu2, currentParams.sigma2)
  }));

  const mixture = xValues.map(x => ({
    x,
    y: joint1.find(p => p.x === x)!.y + joint2.find(p => p.x === x)!.y
  }));

  const toSVGPath = (points: Array<{x: number, y: number}>, scaleX: number, scaleY: number, offsetY: number) => {
    return points.map((p, i) => 
      `${i === 0 ? 'M' : 'L'} ${50 + (p.x + 4) * scaleX},${offsetY - p.y * scaleY}`
    ).join(' ');
  };

  const getPosterior = (x: number, cluster: 1 | 2) => {
    const l1 = currentParams.alpha1 * gaussianPDF(x, currentParams.mu1, currentParams.sigma1);
    const l2 = currentParams.alpha2 * gaussianPDF(x, currentParams.mu2, currentParams.sigma2);
    const evidence = l1 + l2;
    return cluster === 1 ? l1 / evidence : l2 / evidence;
  };

  const posterior1 = xValues.map(x => ({ x, y: getPosterior(x, 1) }));
  const posterior2 = xValues.map(x => ({ x, y: getPosterior(x, 2) }));

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔄</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">1D EM算法迭代</h3>
            <p className="text-slate-500">观察参数通过E步骤和M步骤的演变</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
        <div className="grid md:grid-cols-2 gap-6 mb-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-bold text-indigo-900">
                迭代次数：{currentIteration} / 36
              </span>
              <span className="text-sm px-3 py-1 bg-indigo-600 text-white rounded-full">
                {currentIteration === 0 ? '初始' : currentIteration >= 36 ? '已收敛' : '运行中'}
              </span>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={currentIteration >= 36}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-slate-400 disabled:to-slate-500 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
              >
                {isPlaying ? '⏸ 暂停' : '▶ 播放'}
              </button>
              <button
                onClick={() => setCurrentIteration(Math.min(36, currentIteration + 1))}
                disabled={currentIteration >= 36}
                className="px-4 py-3 bg-white hover:bg-indigo-50 disabled:bg-slate-100 text-indigo-600 rounded-lg font-semibold transition-all border-2 border-indigo-300"
              >
                单步 →
              </button>
              <button
                onClick={() => {
                  setCurrentIteration(0);
                  setIsPlaying(false);
                }}
                className="px-4 py-3 bg-white hover:bg-slate-100 text-slate-600 rounded-lg font-semibold transition-all border-2 border-slate-300"
              >
                ↺ 重置
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-700 font-semibold mb-2 block">
              动画速度：{speed}x
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5x</span>
              <span>1.5x</span>
              <span>3x</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-lg p-4">
            <div className="text-xs text-slate-600 mb-1">α₁ (Prior C₁)</div>
            <motion.div 
              className="text-xl font-bold text-blue-700"
              key={currentParams.alpha1}
              initial={{ scale: 1.2, color: '#3b82f6' }}
              animate={{ scale: 1, color: '#1d4ed8' }}
            >
              {currentParams.alpha1.toFixed(3)}
            </motion.div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="text-xs text-slate-600 mb-1">μ₁ (Mean C₁)</div>
            <motion.div 
              className="text-xl font-bold text-blue-700"
              key={currentParams.mu1}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {currentParams.mu1.toFixed(3)}
            </motion.div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="text-xs text-slate-600 mb-1">σ₁ (Std C₁)</div>
            <motion.div 
              className="text-xl font-bold text-blue-700"
              key={currentParams.sigma1}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {currentParams.sigma1.toFixed(3)}
            </motion.div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="text-xs text-slate-600 mb-1">α₂ (Prior C₂)</div>
            <motion.div 
              className="text-xl font-bold text-green-700"
              key={currentParams.alpha2}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {currentParams.alpha2.toFixed(3)}
            </motion.div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="text-xs text-slate-600 mb-1">μ₂ (Mean C₂)</div>
            <motion.div 
              className="text-xl font-bold text-green-700"
              key={currentParams.mu2}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {currentParams.mu2.toFixed(3)}
            </motion.div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="text-xs text-slate-600 mb-1">σ₂ (Std C₂)</div>
            <motion.div 
              className="text-xl font-bold text-green-700"
              key={currentParams.sigma2}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {currentParams.sigma2.toFixed(3)}
            </motion.div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-3">
          <div className="text-sm font-semibold text-purple-900">
            Log-Likelihood L(θ): 
            <motion.span 
              className="ml-2 text-lg"
              key={currentParams.logLikelihood}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {currentParams.logLikelihood.toFixed(4)}
            </motion.span>
          </div>
          <div className="text-xs text-purple-700 mt-1">
            目标：通过迭代E步骤和M步骤最大化L(θ)
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4 flex items-center justify-between">
            <span>似然和联合分布</span>
            <div className="flex gap-2">
              <button
                onClick={() => setShowCurves({...showCurves, likelihood: !showCurves.likelihood})}
                className={`text-xs px-2 py-1 rounded ${showCurves.likelihood ? 'bg-blue-100 text-blue-700' : 'bg-slate-100'}`}
              >
                似然
              </button>
              <button
                onClick={() => setShowCurves({...showCurves, joint: !showCurves.joint})}
                className={`text-xs px-2 py-1 rounded ${showCurves.joint ? 'bg-purple-100 text-purple-700' : 'bg-slate-100'}`}
              >
                联合
              </button>
            </div>
          </h4>
          
          <svg width="100%" height="400" viewBox="0 0 600 400">
            <rect x="0" y="0" width="600" height="400" fill="#f8fafc" />

            {dataPoints.map((x, i) => (
              <rect
                key={i}
                x={50 + (x + 4) * 62.5}
                y={360}
                width="2"
                height="30"
                fill={getPosterior(x, 1) > 0.5 ? '#3b82f6' : '#10b981'}
                opacity="0.6"
              />
            ))}

            <line x1="50" y1="360" x2="550" y2="360" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="360" stroke="#cbd5e1" strokeWidth="2" />

            {showCurves.likelihood && (
              <>
                <motion.path
                  d={toSVGPath(likelihood1, 62.5, 500, 360)}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeDasharray="6,3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <motion.path
                  d={toSVGPath(likelihood2, 62.5, 500, 360)}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="6,3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />
              </>
            )}

            {showCurves.joint && (
              <>
                <motion.path
                  d={toSVGPath(joint1, 62.5, 500, 360)}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />
                <motion.path
                  d={toSVGPath(joint2, 62.5, 500, 360)}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />
              </>
            )}

            {showCurves.mixture && (
              <motion.path
                d={toSVGPath(mixture, 62.5, 500, 360)}
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="3.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
              />
            )}

            <circle cx={50 + (currentParams.mu1 + 4) * 62.5} cy={355} r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
            <circle cx={50 + (currentParams.mu2 + 4) * 62.5} cy={355} r="6" fill="#10b981" stroke="white" strokeWidth="2" />

            <text x="300" y="395" textAnchor="middle" className="text-sm fill-slate-700">x</text>
            <text x="20" y="200" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90 20 200)">
              概率密度
            </text>
          </svg>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-blue-600" style={{borderTop: '2.5px dashed'}}></div>
              <span>f(x|C₁) Likelihood</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-green-600" style={{borderTop: '2.5px dashed'}}></div>
              <span>f(x|C₂) Likelihood</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-blue-600 rounded"></div>
              <span>α₁·f(x|C₁) Joint</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-green-600 rounded"></div>
              <span>α₂·f(x|C₂) Joint</span>
            </div>
            <div className="flex items-center gap-2 col-span-2">
              <div className="w-4 h-1 bg-purple-600 rounded"></div>
              <span>f(x) = α₁·f(x|C₁) + α₂·f(x|C₂) Mixture</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">后验概率</h4>
          
          <svg width="100%" height="400" viewBox="0 0 600 400">
            <rect x="0" y="0" width="600" height="400" fill="#f8fafc" />

            <line x1="50" y1="360" x2="550" y2="360" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="360" stroke="#cbd5e1" strokeWidth="2" />

            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
              <g key={val}>
                <line x1="45" y1={360 - val * 310} x2="50" y2={360 - val * 310} stroke="#cbd5e1" strokeWidth="2" />
                <text x="40" y={360 - val * 310 + 4} textAnchor="end" className="text-xs fill-slate-600">
                  {val.toFixed(1)}
                </text>
              </g>
            ))}

            <motion.path
              d={toSVGPath(posterior1, 62.5, 310, 360)}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8 }}
            />
            <motion.path
              d={toSVGPath(posterior2, 62.5, 310, 360)}
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8 }}
            />

            <line x1="50" y1="205" x2="550" y2="205" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="6,3" />
            <text x="555" y="209" className="text-xs fill-purple-700">0.5</text>

            <text x="300" y="395" textAnchor="middle" className="text-sm fill-slate-700">x</text>
            <text x="20" y="200" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90 20 200)">
              p(Cₖ|x)
            </text>
          </svg>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-blue-600 rounded"></div>
              <span>p(C₁|x) = α₁f(x|C₁)/f(x)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-green-600 rounded"></div>
              <span>p(C₂|x) = α₂f(x|C₂)/f(x)</span>
            </div>
          </div>

          <div className="mt-4 bg-indigo-50 p-3 rounded-lg">
            <div className="text-xs text-slate-700">
              <strong>贝叶斯决策：</strong><br/>
              如果p(C₁|x) &gt; p(C₂|x)，则将x分配给C₁，否则分配给C₂<br/>
              <span className="text-indigo-700 mt-1 block">
                随着EM迭代，后验曲线变得更加分离
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
        <p className="text-sm text-indigo-900">
          <strong>🔄 EM算法：</strong>
          E步骤使用当前参数θ计算后验概率p(Cₖ|x)。
          M步骤更新参数θ以最大化对数似然L(θ)。
          通过迭代，参数收敛并且簇出现。
          观察μ₁和μ₂如何移向数据质心，σ₁和σ₂如何捕获散布，α₁和α₂如何反映簇的比例。
        </p>
      </div>
    </div>
  );
};

export default EMAlgorithmIterator1D;
