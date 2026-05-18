'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type DataPoint = { x1: number; x2: number; label: 'good' | 'bad'; };

export default function DecisionTreeDemo() {
  const [splitStep, setSplitStep] = useState(0);

  // 贷款数据（简化版，对应markdown图15）
  const data: DataPoint[] = [
    // 好贷款（高收入+高信用分）
    { x1: 100, x2: 800, label: 'good' },
    { x1: 120, x2: 850, label: 'good' },
    { x1: 140, x2: 780, label: 'good' },
    { x1: 80, x2: 750, label: 'good' },
    { x1: 110, x2: 820, label: 'good' },
    { x1: 60, x2: 720, label: 'good' },
    { x1: 90, x2: 800, label: 'good' },
    { x1: 70, x2: 650, label: 'good' },
    
    // 坏贷款（低收入+低信用分）
    { x1: 20, x2: 500, label: 'bad' },
    { x1: 30, x2: 450, label: 'bad' },
    { x1: 40, x2: 550, label: 'bad' },
    { x1: 25, x2: 480, label: 'bad' },
    { x1: 50, x2: 600, label: 'bad' },
    { x1: 15, x2: 400, label: 'bad' },
    { x1: 35, x2: 520, label: 'bad' },
    { x1: 45, x2: 580, label: 'bad' },
  ];

  // 决策树分割点（对应markdown图16-19）
  const splits = [
    { feature: 'x1', threshold: 54.0, direction: 'horizontal' },
    { feature: 'x2', threshold: 712, direction: 'vertical' },
    { feature: 'x2', threshold: 614, direction: 'vertical' },
    { feature: 'x1', threshold: 35.1, direction: 'horizontal' },
  ];

  const currentSplits = splits.slice(0, splitStep + 1);

  // 获取区域标签
  const getRegionLabel = (x1: number, x2: number, step: number): string => {
    if (step >= 0) {
      if (x1 >= 54.0) return 'A';
      if (step >= 1) {
        if (x2 >= 712) return 'B';
        if (step >= 2) {
          if (x2 >= 614) return 'C';
          if (step >= 3) {
            if (x1 >= 35.1) return 'D';
            return 'E';
          }
          return 'D';
        }
        return 'C';
      }
      return 'B';
    }
    return '';
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          22.4 决策树：贷款分类
        </h3>
        <p className="text-orange-100 text-sm">
          递归二分法：根据特征划分决策区域
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-orange-50 rounded-xl p-4 border border-orange-200">
          <h4 className="font-semibold text-orange-800 mb-3">决策树结构</h4>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-orange-700 mb-2">节点类型</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• <strong>根节点</strong>：顶层决策</div>
                <div>• <strong>内部节点</strong>：中间判断</div>
                <div>• <strong>叶节点</strong>：最终分类</div>
              </div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-blue-700 mb-2">二分法</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 选择特征（x₁或x₂）</div>
                <div>• 找到最佳阈值</div>
                <div>• 划分为左右子树</div>
              </div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-green-700 mb-2">递归构建</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 每个节点独立判断</div>
                <div>• 形成分层结构</div>
                <div>• 直到满足停止条件</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold text-slate-700">划分步骤:</span>
            <div className="text-xl font-bold text-orange-600">
              第 {splitStep + 1}/{splits.length} 步
            </div>
          </div>
          <div className="flex gap-3">
            {[0, 1, 2, 3].map(step => (
              <button
                key={step}
                onClick={() => setSplitStep(step)}
                className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-colors ${
                  splitStep === step
                    ? 'bg-orange-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                步骤 {step + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* 散点图+决策边界 */}
          <div className="lg:col-span-3 min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">
              决策边界演化
            </h4>
            <svg width="100%" height="450" viewBox="0 0 500 450" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 坐标轴 */}
              <line x1="50" y1="400" x2="450" y2="400" stroke="#94a3b8" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="400" stroke="#94a3b8" strokeWidth="2" />
              
              {/* 刻度标签 */}
              <text x="250" y="435" textAnchor="middle" className="text-sm fill-slate-700">
                收入 x₁ (k$)
              </text>
              <text x="20" y="225" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90, 20, 225)">
                信用分 x₂
              </text>

              {/* 刻度 */}
              {[0, 40, 80, 120, 160].map(val => (
                <g key={val}>
                  <line x1={50 + val * 2.5} y1="400" x2={50 + val * 2.5} y2="405" stroke="#94a3b8" />
                  <text x={50 + val * 2.5} y="420" textAnchor="middle" className="text-xs fill-slate-600">
                    {val}
                  </text>
                </g>
              ))}
              {[300, 500, 700, 900].map(val => (
                <g key={val}>
                  <line x1="45" y1={400 - (val - 300) * 0.5} x2="50" y2={400 - (val - 300) * 0.5} stroke="#94a3b8" />
                  <text x="35" y={400 - (val - 300) * 0.5 + 4} textAnchor="end" className="text-xs fill-slate-600">
                    {val}
                  </text>
                </g>
              ))}

              {/* 决策边界 */}
              <AnimatePresence>
                {currentSplits.map((split, idx) => {
                  if (split.feature === 'x1') {
                    const x = 50 + split.threshold * 2.5;
                    return (
                      <motion.line
                        key={idx}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        exit={{ pathLength: 0 }}
                        transition={{ duration: 0.5 }}
                        x1={x}
                        y1={50}
                        x2={x}
                        y2={400}
                        stroke="#f97316"
                        strokeWidth="3"
                        strokeDasharray="8"
                      />
                    );
                  } else {
                    const y = 400 - (split.threshold - 300) * 0.5;
                    return (
                      <motion.line
                        key={idx}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        exit={{ pathLength: 0 }}
                        transition={{ duration: 0.5 }}
                        x1={50}
                        y1={y}
                        x2={450}
                        y2={y}
                        stroke="#f97316"
                        strokeWidth="3"
                        strokeDasharray="8"
                      />
                    );
                  }
                })}
              </AnimatePresence>

              {/* 数据点 */}
              {data.map((point, idx) => {
                const x = 50 + point.x1 * 2.5;
                const y = 400 - (point.x2 - 300) * 0.5;
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r="6"
                    fill={point.label === 'good' ? '#10b981' : '#ef4444'}
                    stroke="white"
                    strokeWidth="2"
                    opacity="0.8"
                  />
                );
              })}

              {/* 区域标签 */}
              {splitStep >= 0 && (
                <>
                  <text x={350} y={225} className="text-2xl font-bold fill-blue-600 opacity-30">A</text>
                  <text x={100} y={100} className="text-2xl font-bold fill-blue-600 opacity-30">B</text>
                </>
              )}
              {splitStep >= 2 && (
                <>
                  <text x={100} y={200} className="text-2xl font-bold fill-green-600 opacity-30">C</text>
                  <text x={100} y={350} className="text-2xl font-bold fill-green-600 opacity-30">D</text>
                </>
              )}
            </svg>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="p-3 bg-green-50 rounded border border-green-200">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-4 h-4 rounded-full bg-green-500"></div>
                  <span className="font-semibold text-green-800 text-sm">优质贷款 C₁</span>
                </div>
                <div className="text-xs text-slate-600">
                  高收入 + 高信用分
                </div>
              </div>
              <div className="p-3 bg-red-50 rounded border border-red-200">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-4 h-4 rounded-full bg-red-500"></div>
                  <span className="font-semibold text-red-800 text-sm">劣质贷款 C₂</span>
                </div>
                <div className="text-xs text-slate-600">
                  低收入 + 低信用分
                </div>
              </div>
            </div>
          </div>

          {/* 树结构+当前步骤说明 */}
          <div className="lg:col-span-2 min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">决策树结构</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <svg width="100%" height="350" viewBox="0 0 280 350">
                {/* 树的边 */}
                {splitStep >= 0 && (
                  <>
                    <line x1="140" y1="40" x2="70" y2="100" stroke="#94a3b8" strokeWidth="2" />
                    <line x1="140" y1="40" x2="210" y2="100" stroke="#94a3b8" strokeWidth="2" />
                  </>
                )}
                {splitStep >= 1 && (
                  <>
                    <line x1="70" y1="100" x2="40" y2="160" stroke="#94a3b8" strokeWidth="2" />
                    <line x1="70" y1="100" x2="100" y2="160" stroke="#94a3b8" strokeWidth="2" />
                  </>
                )}
                {splitStep >= 2 && (
                  <>
                    <line x1="40" y1="160" x2="20" y2="220" stroke="#94a3b8" strokeWidth="2" />
                    <line x1="40" y1="160" x2="60" y2="220" stroke="#94a3b8" strokeWidth="2" />
                  </>
                )}
                {splitStep >= 3 && (
                  <>
                    <line x1="20" y1="220" x2="10" y2="280" stroke="#94a3b8" strokeWidth="2" />
                    <line x1="20" y1="220" x2="30" y2="280" stroke="#94a3b8" strokeWidth="2" />
                  </>
                )}

                {/* 节点 */}
                <g>
                  <rect x="110" y="20" width="60" height="40" rx="5" fill={splitStep >= 0 ? '#f97316' : '#e5e7eb'} stroke="white" strokeWidth="2" />
                  <text x="140" y="35" textAnchor="middle" className="text-xs font-bold fill-white">x₁ ≥ 54</text>
                  <text x="140" y="50" textAnchor="middle" className="text-xs fill-white">步骤1</text>
                </g>

                {splitStep >= 0 && (
                  <>
                    <g>
                      <rect x="40" y="80" width="60" height="40" rx="5" fill={splitStep >= 1 ? '#f97316' : '#cbd5e1'} stroke="white" strokeWidth="2" />
                      <text x="70" y="95" textAnchor="middle" className="text-xs font-bold fill-white">x₂ ≥ 712</text>
                      <text x="70" y="110" textAnchor="middle" className="text-xs fill-white">步骤2</text>
                    </g>
                    <g>
                      <ellipse cx="210" cy="100" rx="30" ry="20" fill="#10b981" stroke="white" strokeWidth="2" />
                      <text x="210" y="105" textAnchor="middle" className="text-xs font-bold fill-white">A</text>
                    </g>
                  </>
                )}

                {splitStep >= 1 && (
                  <>
                    <g>
                      <rect x="10" y="140" width="60" height="40" rx="5" fill={splitStep >= 2 ? '#f97316' : '#cbd5e1'} stroke="white" strokeWidth="2" />
                      <text x="40" y="155" textAnchor="middle" className="text-xs font-bold fill-white">x₂ ≥ 614</text>
                      <text x="40" y="170" textAnchor="middle" className="text-xs fill-white">步骤3</text>
                    </g>
                    <g>
                      <ellipse cx="100" cy="160" rx="30" ry="20" fill="#10b981" stroke="white" strokeWidth="2" />
                      <text x="100" y="165" textAnchor="middle" className="text-xs font-bold fill-white">B</text>
                    </g>
                  </>
                )}

                {splitStep >= 2 && (
                  <>
                    <g>
                      <rect x="-10" y="200" width="60" height="40" rx="5" fill={splitStep >= 3 ? '#f97316' : '#cbd5e1'} stroke="white" strokeWidth="2" />
                      <text x="20" y="215" textAnchor="middle" className="text-xs font-bold fill-white">x₁ ≥ 35</text>
                      <text x="20" y="230" textAnchor="middle" className="text-xs fill-white">步骤4</text>
                    </g>
                    <g>
                      <ellipse cx="60" cy="220" rx="30" ry="20" fill="#10b981" stroke="white" strokeWidth="2" />
                      <text x="60" y="225" textAnchor="middle" className="text-xs font-bold fill-white">C</text>
                    </g>
                  </>
                )}

                {splitStep >= 3 && (
                  <>
                    <ellipse cx="10" cy="280" rx="30" ry="20" fill="#ef4444" stroke="white" strokeWidth="2" />
                    <text x="10" y="285" textAnchor="middle" className="text-xs font-bold fill-white">D</text>
                    <ellipse cx="30" cy="280" rx="30" ry="20" fill="#10b981" stroke="white" strokeWidth="2" />
                    <text x="30" y="285" textAnchor="middle" className="text-xs font-bold fill-white">E</text>
                  </>
                )}

                {/* 标签 */}
                <text x="30" y="330" className="text-xs fill-slate-600">← 否</text>
                <text x="240" y="330" className="text-xs fill-slate-600">是 →</text>
              </svg>
            </div>

            <div className="mt-4 p-4 bg-orange-50 rounded border border-orange-200">
              <div className="font-semibold text-orange-800 mb-2 text-sm">
                当前步骤：{splits[splitStep].feature === 'x1' ? '收入' : '信用分'} 
                {' '}≥ {splits[splitStep].threshold}
              </div>
              <div className="text-xs text-slate-700">
                {splitStep === 0 && '第一步：按收入x₁划分，阈值54k$'}
                {splitStep === 1 && '第二步：对左子树按信用分x₂划分，阈值712'}
                {splitStep === 2 && '第三步：继续细分，按信用分x₂划分，阈值614'}
                {splitStep === 3 && '第四步：最后一次划分，按收入x₁，阈值35k$'}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🎯 优势</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>易解释</strong>：树结构直观</div>
              <div>• <strong>非线性</strong>：处理复杂边界</div>
              <div>• <strong>特征选择</strong>：自动识别重要特征</div>
              <div>• <strong>混合数据</strong>：数值+类别</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">⚠️ 挑战</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>过拟合</strong>：树太深容易过拟合</div>
              <div>• <strong>特征选择</strong>：如何找最佳分割点？</div>
              <div>• <strong>停止条件</strong>：何时停止分裂？</div>
              <div>• <strong>剪枝</strong>：如何简化树？</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🌲 扩展</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>随机森林</strong>：多树集成</div>
              <div>• <strong>GBDT</strong>：梯度提升</div>
              <div>• <strong>XGBoost</strong>：优化版本</div>
              <div>• <strong>回归树</strong>：预测连续值</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
