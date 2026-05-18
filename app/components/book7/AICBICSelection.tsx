'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type CovType = 'spherical' | 'tied' | 'diag' | 'full';

interface ModelScore {
  k: number;
  covType: CovType;
  aic: number;
  bic: number;
}

const AICBICSelection: React.FC = () => {
  const [metric, setMetric] = useState<'aic' | 'bic'>('aic');
  const [selectedCovType, setSelectedCovType] = useState<CovType | 'all'>('all');

  const generateScores = (): ModelScore[] => {
    const scores: ModelScore[] = [];
    const covTypes: CovType[] = ['spherical', 'tied', 'diag', 'full'];
    
    covTypes.forEach(covType => {
      for (let k = 1; k <= 6; k++) {
        let baseAIC, baseBIC;
        
        if (covType === 'spherical') {
          baseAIC = 4000 + (k - 3) * (k - 3) * 200 + Math.random() * 100;
          baseBIC = 4000 + (k - 3) * (k - 3) * 250 + Math.random() * 100;
        } else if (covType === 'tied') {
          baseAIC = 4200 + (k - 3) * (k - 3) * 220 + Math.random() * 100;
          baseBIC = 4200 + (k - 3) * (k - 3) * 270 + Math.random() * 100;
        } else if (covType === 'diag') {
          baseAIC = 4100 + (k - 3) * (k - 3) * 210 + Math.random() * 100;
          baseBIC = 4100 + (k - 3) * (k - 3) * 260 + Math.random() * 100;
        } else {
          baseAIC = 4300 + (k - 3) * (k - 3) * 230 + Math.random() * 100;
          baseBIC = 4300 + (k - 3) * (k - 3) * 280 + Math.random() * 100;
        }
        
        scores.push({
          k,
          covType,
          aic: baseAIC,
          bic: baseBIC
        });
      }
    });
    
    return scores;
  };

  const scores = generateScores();
  
  const bestModel = scores.reduce((best, current) => {
    const currentValue = metric === 'aic' ? current.aic : current.bic;
    const bestValue = metric === 'aic' ? best.aic : best.bic;
    return currentValue < bestValue ? current : best;
  });

  const filteredScores = selectedCovType === 'all' 
    ? scores 
    : scores.filter(s => s.covType === selectedCovType);

  const covTypeColors = {
    spherical: '#10b981',
    tied: '#3b82f6',
    diag: '#f59e0b',
    full: '#8b5cf6'
  };

  const covTypeLabels = {
    spherical: 'Spherical',
    tied: 'Tied',
    diag: 'Diag',
    full: 'Full'
  };

  const minScore = Math.min(...scores.map(s => metric === 'aic' ? s.aic : s.bic));
  const maxScore = Math.max(...scores.map(s => metric === 'aic' ? s.aic : s.bic));

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📉</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">AIC/BIC模型选择</h3>
            <p className="text-slate-500">确定最优分量数K和协方差类型</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border-2 border-emerald-200">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm text-slate-700 font-semibold mb-2 block">
              评价指标
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setMetric('aic')}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                  metric === 'aic'
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                AIC
              </button>
              <button
                onClick={() => setMetric('bic')}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                  metric === 'bic'
                    ? 'bg-teal-600 text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                BIC
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-700 font-semibold mb-2 block">
              协方差类型筛选
            </label>
            <select
              value={selectedCovType}
              onChange={(e) => setSelectedCovType(e.target.value as CovType | 'all')}
              className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 bg-white"
            >
              <option value="all">全部类型</option>
              <option value="spherical">Spherical</option>
              <option value="tied">Tied</option>
              <option value="diag">Diag</option>
              <option value="full">Full</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4">
          <div className="text-sm mb-2">
            <strong>公式：</strong>
          </div>
          {metric === 'aic' ? (
            <div className="text-xs font-mono bg-slate-50 p-3 rounded">
              AIC = -2ln(L) + 2K<br/>
              <span className="text-slate-600">
                L=似然函数，K=参数数量<br/>
                惩罚项: 2K
              </span>
            </div>
          ) : (
            <div className="text-xs font-mono bg-slate-50 p-3 rounded">
              BIC = -2ln(L) + K·ln(n)<br/>
              <span className="text-slate-600">
                L=似然函数，K=参数数量，n=样本数<br/>
                惩罚项: K·ln(n) &gt; 2K（更严格）
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">
            {metric === 'aic' ? 'AIC' : 'BIC'}值对比（越小越好）
          </h4>
          
          <svg width="100%" height="450" viewBox="0 0 600 450">
            <rect x="0" y="0" width="600" height="450" fill="#f8fafc" />

            <line x1="60" y1="400" x2="550" y2="400" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="60" y1="50" x2="60" y2="400" stroke="#cbd5e1" strokeWidth="2" />

            {[1, 2, 3, 4, 5, 6].map((k) => (
              <g key={k}>
                <line
                  x1={60 + (k - 1) * 80 + 40}
                  y1="400"
                  x2={60 + (k - 1) * 80 + 40}
                  y2="405"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />
                <text
                  x={60 + (k - 1) * 80 + 40}
                  y="420"
                  textAnchor="middle"
                  className="text-xs fill-slate-600"
                >
                  K={k}
                </text>
              </g>
            ))}

            {[3800, 4200, 4600, 5000, 5400].map((val, idx) => (
              <g key={val}>
                <line
                  x1="55"
                  y1={400 - idx * 70}
                  x2="60"
                  y2={400 - idx * 70}
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />
                <text
                  x="50"
                  y={400 - idx * 70 + 4}
                  textAnchor="end"
                  className="text-xs fill-slate-600"
                >
                  {val}
                </text>
              </g>
            ))}

            <text x="300" y="440" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
              分量数量 K
            </text>
            <text
              x="20"
              y="225"
              textAnchor="middle"
              className="text-sm fill-slate-700 font-semibold"
              transform="rotate(-90 20 225)"
            >
              {metric === 'aic' ? 'AIC' : 'BIC'}
            </text>

            {(['spherical', 'tied', 'diag', 'full'] as CovType[]).map((covType) => {
              if (selectedCovType !== 'all' && selectedCovType !== covType) return null;
              
              const typeScores = scores.filter(s => s.covType === covType);
              const points = typeScores.map(s => ({
                x: 60 + (s.k - 1) * 80 + 40,
                y: 400 - ((metric === 'aic' ? s.aic : s.bic) - 3800) * (280 / 1600),
                value: metric === 'aic' ? s.aic : s.bic,
                k: s.k
              }));

              return (
                <g key={covType}>
                  <motion.path
                    d={`M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`}
                    fill="none"
                    stroke={covTypeColors[covType]}
                    strokeWidth="2.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: Object.keys(covTypeColors).indexOf(covType) * 0.2 }}
                  />

                  {points.map((point, idx) => {
                    const isBest = typeScores[idx].k === bestModel.k && 
                                   typeScores[idx].covType === bestModel.covType;
                    
                    return (
                      <motion.g key={idx}>
                        <motion.circle
                          cx={point.x}
                          cy={point.y}
                          r={isBest ? "8" : "5"}
                          fill={covTypeColors[covType]}
                          stroke="white"
                          strokeWidth={isBest ? "3" : "2"}
                          initial={{ scale: 0 }}
                          animate={{ 
                            scale: isBest ? [1, 1.3, 1] : 1
                          }}
                          transition={{ 
                            duration: 0.6,
                            repeat: isBest ? Infinity : 0,
                            delay: Object.keys(covTypeColors).indexOf(covType) * 0.2 + idx * 0.1
                          }}
                        />
                        {isBest && (
                          <motion.text
                            x={point.x}
                            y={point.y - 15}
                            textAnchor="middle"
                            className="text-xs font-bold"
                            fill={covTypeColors[covType]}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            最优
                          </motion.text>
                        )}
                      </motion.g>
                    );
                  })}
                </g>
              );
            })}

            {selectedCovType === 'all' && (
              <g>
                {(['spherical', 'tied', 'diag', 'full'] as CovType[]).map((covType, idx) => (
                  <g key={covType}>
                    <rect
                      x={400}
                      y={60 + idx * 25}
                      width="15"
                      height="3"
                      fill={covTypeColors[covType]}
                    />
                    <text
                      x={420}
                      y={60 + idx * 25 + 4}
                      className="text-xs fill-slate-700"
                    >
                      {covTypeLabels[covType]}
                    </text>
                  </g>
                ))}
              </g>
            )}
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">模型评分详情</h4>
          
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300"
            >
              <h5 className="text-lg font-bold text-green-800 mb-3">
                ✨ 最优模型
              </h5>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white p-3 rounded">
                  <div className="text-slate-600 text-xs">协方差类型</div>
                  <div className="font-bold" style={{ color: covTypeColors[bestModel.covType] }}>
                    {covTypeLabels[bestModel.covType]}
                  </div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-slate-600 text-xs">分量数K</div>
                  <div className="font-bold text-green-700">
                    {bestModel.k}
                  </div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-slate-600 text-xs">AIC</div>
                  <div className="font-bold text-blue-700">
                    {bestModel.aic.toFixed(1)}
                  </div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-slate-600 text-xs">BIC</div>
                  <div className="font-bold text-purple-700">
                    {bestModel.bic.toFixed(1)}
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h5 className="text-sm font-semibold text-blue-800 mb-3">📊 评分排行</h5>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {filteredScores
                  .sort((a, b) => {
                    const aVal = metric === 'aic' ? a.aic : a.bic;
                    const bVal = metric === 'aic' ? b.aic : b.bic;
                    return aVal - bVal;
                  })
                  .slice(0, 10)
                  .map((score, idx) => {
                    const value = metric === 'aic' ? score.aic : score.bic;
                    const isBest = score.k === bestModel.k && score.covType === bestModel.covType;
                    
                    return (
                      <motion.div
                        key={`${score.covType}-${score.k}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`flex items-center justify-between p-2 rounded ${
                          isBest ? 'bg-green-100 border-2 border-green-300' : 'bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-500">#{idx + 1}</span>
                          <span
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: covTypeColors[score.covType] }}
                          />
                          <span className="text-xs font-semibold">
                            {covTypeLabels[score.covType]}, K={score.k}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono">{value.toFixed(1)}</span>
                          {isBest && <span className="text-xs">👑</span>}
                        </div>
                      </motion.div>
                    );
                  })}
              </div>
            </div>

            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
              <h5 className="text-sm font-semibold text-amber-800 mb-3">⚖️ AIC vs BIC</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div className="bg-white p-2 rounded">
                  <strong className="text-blue-700">AIC (赤池信息量准则)：</strong><br/>
                  惩罚项2K较小，倾向选择复杂模型
                </div>
                <div className="bg-white p-2 rounded">
                  <strong className="text-purple-700">BIC (贝叶斯信息准则)：</strong><br/>
                  惩罚项K·ln(n)更大，倾向简单模型
                </div>
                <div>
                  • 样本量n越大，BIC惩罚越强
                </div>
                <div>
                  • BIC更保守，防止过拟合
                </div>
                <div>
                  • 两者都是"越小越好"
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <h5 className="text-sm font-semibold text-purple-800 mb-3">🎯 选择策略</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>
                  <strong>1. 观察曲线拐点：</strong><br/>
                  类似肘部法则，找到{metric === 'aic' ? 'AIC' : 'BIC'}下降趋缓的位置
                </div>
                <div>
                  <strong>2. 对比不同协方差：</strong><br/>
                  在相同K下，选择{metric === 'aic' ? 'AIC' : 'BIC'}最小的协方差类型
                </div>
                <div>
                  <strong>3. 平衡复杂度：</strong><br/>
                  参数多的模型灵活但易过拟合，需要惩罚项约束
                </div>
                <div className="bg-white p-2 rounded mt-2">
                  当前最优：<strong style={{ color: covTypeColors[bestModel.covType] }}>
                    {covTypeLabels[bestModel.covType]}
                  </strong> + K={bestModel.k}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-4 rounded-r-lg">
        <p className="text-sm text-emerald-900">
          <strong>📐 信息准则的作用：</strong>
          AIC和BIC都基于最大似然估计，同时考虑模型拟合度（-2ln L）和复杂度惩罚。
          似然函数L越大，模型拟合越好，-2ln L越小；但参数越多，惩罚项越大。
          两者权衡找到最优模型。对于GMM，需要同时选择分量数K和协方差类型，
          AIC/BIC提供了系统的比较框架。通常BIC选出的模型更简洁，AIC更灵活。
        </p>
      </div>
    </div>
  );
};

export default AICBICSelection;
