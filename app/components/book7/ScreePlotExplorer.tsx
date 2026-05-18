'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ScreePlotExplorer: React.FC = () => {
  const [selectedPCs, setSelectedPCs] = useState(2);
  const [showLabels, setShowLabels] = useState(true);
  const [animateBars, setAnimateBars] = useState(false);

  const eigenvalues = [4.228, 0.242, 0.078, 0.023];
  const totalVariance = eigenvalues.reduce((a, b) => a + b, 0);
  
  const varianceRatio = eigenvalues.map(ev => (ev / totalVariance) * 100);
  const cumulativeVariance = varianceRatio.reduce((acc, val, idx) => {
    acc.push(idx === 0 ? val : acc[idx - 1] + val);
    return acc;
  }, [] as number[]);

  const retainedVariance = cumulativeVariance[selectedPCs - 1];

  const pcColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📊</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">陡坡图交互式探索器</h3>
            <p className="text-slate-500">Scree Plot Interactive Explorer • 14.8节 • 图37</p>
          </div>
        </div>
      </div>

      {/* 主成分数量选择器 */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-6 border-2 border-green-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-bold text-green-900 mb-1">
              选择保留的主成分数量
            </div>
            <div className="text-sm text-green-700">
              当前保留: <strong className="text-lg">{selectedPCs}</strong>个主成分 • 
              累计解释方差: <strong className="text-lg">{retainedVariance.toFixed(1)}%</strong>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setAnimateBars(!animateBars)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                animateBars
                  ? 'bg-red-500 text-white'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {animateBars ? '⏸ 暂停' : '▶ 播放动画'}
            </button>
            <button
              onClick={() => setShowLabels(!showLabels)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                showLabels
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-green-700 border-2 border-green-300'
              }`}
            >
              {showLabels ? '✓' : ''} 数值标签
            </button>
          </div>
        </div>

        {/* 滑块 */}
        <div className="mb-4">
          <input
            type="range"
            min="1"
            max="4"
            step="1"
            value={selectedPCs}
            onChange={(e) => setSelectedPCs(parseInt(e.target.value))}
            className="w-full h-3 bg-green-200 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #10b981 0%, #10b981 ${((selectedPCs - 1) / 3) * 100}%, #d1fae5 ${((selectedPCs - 1) / 3) * 100}%, #d1fae5 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-green-700 mt-2 px-1">
            {[1, 2, 3, 4].map(n => (
              <button
                key={n}
                onClick={() => setSelectedPCs(n)}
                className={`font-semibold px-2 py-1 rounded ${
                  selectedPCs === n ? 'bg-green-500 text-white' : 'hover:bg-green-100'
                }`}
              >
                {n}个PC
              </button>
            ))}
          </div>
        </div>

        {/* 方差解释说明 */}
        <div className="grid grid-cols-4 gap-3">
          {eigenvalues.map((lambda, idx) => {
            const isSelected = idx < selectedPCs;
            const variance = varianceRatio[idx];
            const cumulative = cumulativeVariance[idx];

            return (
              <motion.div
                key={idx}
                className={`rounded-lg p-3 transition-all ${
                  isSelected
                    ? 'bg-green-500 text-white shadow-lg scale-105'
                    : 'bg-white text-slate-700'
                }`}
                animate={isSelected ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.5 }}
              >
                <div className="text-xs mb-1">PC{idx + 1}</div>
                <div className="font-bold text-lg mb-1">λ={lambda.toFixed(3)}</div>
                <div className="text-xs opacity-90">{variance.toFixed(1)}%</div>
                {isSelected && (
                  <div className="text-xs mt-1 font-semibold">
                    ∑={cumulative.toFixed(1)}%
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 双Y轴陡坡图（图37） */}
      <div className="bg-slate-50 rounded-xl p-6 mb-6">
        <div className="text-center mb-4">
          <span className="font-bold text-slate-700">图37: 陡坡图（双Y轴）</span>
          <div className="text-sm text-slate-600 mt-1">
            柱状图=方差λ（右Y轴）• 曲线=累计解释方差%（左Y轴）
          </div>
        </div>

        <svg width="100%" height="450" viewBox="0 0 800 450" className="mx-auto">
          <defs>
            {/* 渐变定义 */}
            {pcColors.map((color, idx) => (
              <linearGradient key={idx} id={`bar-gradient-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={color} stopOpacity="0.9" />
                <stop offset="100%" stopColor={color} stopOpacity="0.6" />
              </linearGradient>
            ))}
          </defs>

          {/* 背景网格 */}
          <rect x="80" y="50" width="640" height="320" fill="#f8fafc" />
          
          {/* 左Y轴网格线（累计方差%） */}
          {[0, 25, 50, 75, 100].map(val => (
            <g key={`left-${val}`}>
              <line
                x1="80"
                y1={370 - val * 3.2}
                x2="720"
                y2={370 - val * 3.2}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <text
                x="70"
                y={370 - val * 3.2 + 4}
                textAnchor="end"
                className="text-sm fill-blue-600 font-semibold"
              >
                {val}%
              </text>
            </g>
          ))}

          {/* 右Y轴刻度（方差λ） */}
          {[0, 1, 2, 3, 4].map(val => (
            <g key={`right-${val}`}>
              <text
                x="730"
                y={370 - val * 80 + 4}
                textAnchor="start"
                className="text-sm fill-red-600 font-semibold"
              >
                {val}
              </text>
            </g>
          ))}

          {/* X轴 */}
          <line x1="80" y1="370" x2="720" y2="370" stroke="#475569" strokeWidth="2" />
          
          {/* 左Y轴 */}
          <line x1="80" y1="50" x2="80" y2="370" stroke="#3b82f6" strokeWidth="3" />
          <text x="40" y="200" textAnchor="middle" className="text-base font-bold fill-blue-600" transform="rotate(-90 40 200)">
            累计解释方差 (%)
          </text>

          {/* 右Y轴 */}
          <line x1="720" y1="50" x2="720" y2="370" stroke="#ef4444" strokeWidth="3" />
          <text x="760" y="200" textAnchor="middle" className="text-base font-bold fill-red-600" transform="rotate(90 760 200)">
            方差 λ
          </text>

          {/* X轴标签 */}
          <text x="400" y="420" textAnchor="middle" className="text-base font-bold fill-slate-700">
            主成分 (Principal Components)
          </text>

          {/* 80%和90%参考线 */}
          <line x1="80" y1="114" x2="720" y2="114" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 3" />
          <text x="725" y="118" className="text-sm fill-amber-600 font-bold">90%</text>
          
          <line x1="80" y1="114 + 32" x2="720" y2="114 + 32" stroke="#ef4444" strokeWidth="2" strokeDasharray="6 3" />
          <text x="725" y="150" className="text-sm fill-red-600 font-bold">80%</text>

          {/* 方差柱状图（右Y轴） */}
          {eigenvalues.map((lambda, idx) => {
            const x = 180 + idx * 140;
            const height = lambda * 80; // λ映射到右Y轴
            const y = 370 - height;
            const isSelected = idx < selectedPCs;

            return (
              <motion.g
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                {/* 柱子 */}
                <motion.rect
                  x={x - 40}
                  y={y}
                  width="80"
                  height={height}
                  fill={`url(#bar-gradient-${idx})`}
                  stroke={isSelected ? '#10b981' : pcColors[idx]}
                  strokeWidth={isSelected ? 4 : 2}
                  rx="6"
                  animate={animateBars ? {
                    height: [height, height * 1.1, height],
                    y: [y, y - height * 0.1, y]
                  } : {}}
                  transition={{ duration: 1.5, repeat: animateBars ? Infinity : 0 }}
                />

                {/* 选中标记 */}
                {isSelected && (
                  <motion.text
                    x={x}
                    y={y - 10}
                    textAnchor="middle"
                    className="text-2xl"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    ✓
                  </motion.text>
                )}

                {/* λ值标签 */}
                {showLabels && (
                  <text
                    x={x}
                    y={y - 5}
                    textAnchor="middle"
                    className="text-sm font-bold fill-slate-800"
                  >
                    λ{idx + 1}={lambda.toFixed(3)}
                  </text>
                )}

                {/* PC标签 */}
                <text
                  x={x}
                  y="390"
                  textAnchor="middle"
                  className="text-base font-bold fill-slate-700"
                >
                  PC{idx + 1}
                </text>
              </motion.g>
            );
          })}

          {/* 累计方差曲线（左Y轴） */}
          <motion.path
            d={cumulativeVariance
              .map((cum, idx) => {
                const x = 180 + idx * 140;
                const y = 370 - cum * 3.2; // %映射到左Y轴
                return idx === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
              })
              .join(' ')}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* 累计方差数据点 */}
          {cumulativeVariance.map((cum, idx) => {
            const x = 180 + idx * 140;
            const y = 370 - cum * 3.2;
            const isSelected = idx < selectedPCs;
            const isLast = idx === selectedPCs - 1;

            return (
              <motion.g
                key={`point-${idx}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={isSelected ? 8 : 6}
                  fill={isSelected ? '#3b82f6' : '#93c5fd'}
                  stroke="#fff"
                  strokeWidth="3"
                />
                
                {showLabels && (
                  <text
                    x={x}
                    y={y - 15}
                    textAnchor="middle"
                    className={`text-sm font-bold ${isLast ? 'fill-green-600 text-base' : 'fill-blue-700'}`}
                  >
                    {cum.toFixed(1)}%
                  </text>
                )}

                {/* 高亮当前选中的累计值 */}
                {isLast && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <rect
                      x={x - 60}
                      y={y - 50}
                      width="120"
                      height="30"
                      fill="#10b981"
                      rx="6"
                      opacity="0.9"
                    />
                    <text
                      x={x}
                      y={y - 30}
                      textAnchor="middle"
                      className="text-sm font-bold fill-white"
                    >
                      Σ(λ₁...λ{selectedPCs}) = {cum.toFixed(1)}%
                    </text>
                  </motion.g>
                )}
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* 降维效果分析 */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className={`rounded-xl p-6 transition-all ${
          retainedVariance >= 90
            ? 'bg-gradient-to-br from-green-100 to-emerald-100 border-2 border-green-500'
            : retainedVariance >= 80
            ? 'bg-gradient-to-br from-blue-100 to-cyan-100 border-2 border-blue-500'
            : 'bg-gradient-to-br from-orange-100 to-amber-100 border-2 border-orange-500'
        }`}>
          <div className="text-center">
            <div className={`text-4xl font-bold mb-2 ${
              retainedVariance >= 90 ? 'text-green-700' : retainedVariance >= 80 ? 'text-blue-700' : 'text-orange-700'
            }`}>
              {retainedVariance.toFixed(1)}%
            </div>
            <div className={`text-sm ${
              retainedVariance >= 90 ? 'text-green-800' : retainedVariance >= 80 ? 'text-blue-800' : 'text-orange-800'
            }`}>
              保留{selectedPCs}个主成分的累计解释方差
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border-2 border-slate-300">
          <div className="text-center">
            <div className="text-4xl font-bold text-slate-700 mb-2">
              {4} → {selectedPCs}
            </div>
            <div className="text-sm text-slate-600">
              从4维降至{selectedPCs}维
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border-2 border-slate-300">
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-700 mb-2">
              {((100 - retainedVariance)).toFixed(1)}%
            </div>
            <div className="text-sm text-slate-600">
              信息损失（舍弃的方差）
            </div>
          </div>
        </div>
      </div>

      {/* 智能建议 */}
      <div className={`rounded-lg p-6 border-2 ${
        retainedVariance >= 90
          ? 'bg-green-50 border-green-300'
          : retainedVariance >= 80
          ? 'bg-blue-50 border-blue-300'
          : 'bg-orange-50 border-orange-300'
      }`}>
        <div className={`font-semibold mb-3 ${
          retainedVariance >= 90 ? 'text-green-900' : retainedVariance >= 80 ? 'text-blue-900' : 'text-orange-900'
        }`}>
          {retainedVariance >= 90 ? '✅ 优秀的降维效果' : retainedVariance >= 80 ? '👍 良好的降维效果' : '⚠️ 信息损失较大'}
        </div>
        <div className={`grid md:grid-cols-2 gap-4 text-sm ${
          retainedVariance >= 90 ? 'text-green-800' : retainedVariance >= 80 ? 'text-blue-800' : 'text-orange-800'
        }`}>
          <div>
            <strong>当前状态：</strong>
            <ul className="mt-2 space-y-1 ml-4">
              <li>• 保留{selectedPCs}个主成分</li>
              <li>• 解释{retainedVariance.toFixed(1)}%的总方差</li>
              <li>• 舍弃{(100 - retainedVariance).toFixed(1)}%的信息</li>
            </ul>
          </div>
          <div>
            <strong>降维建议：</strong>
            <ul className="mt-2 space-y-1 ml-4">
              {retainedVariance >= 90 ? (
                <>
                  <li>• 降维效果优秀，可以使用</li>
                  <li>• 保留了90%以上的信息</li>
                </>
              ) : retainedVariance >= 80 ? (
                <>
                  <li>• 降维效果良好，符合80-90%标准</li>
                  <li>• 可考虑是否增加一个主成分</li>
                </>
              ) : (
                <>
                  <li>• 信息损失超过20%，较大</li>
                  <li>• 建议增加主成分数量</li>
                </>
              )}
              <li>• 根据业务需求调整降维程度</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 公式说明 */}
      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-2 border-purple-200">
        <div className="text-purple-900 font-semibold mb-3">📐 公式19-20：方差贡献比例</div>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-purple-800">
          <div className="bg-white rounded-lg p-4">
            <div className="font-bold mb-2">单个主成分贡献：</div>
            <div className="font-mono text-center py-3 bg-purple-50 rounded">
              λⱼ / Σλᵢ × 100%
            </div>
            <div className="text-xs mt-2">
              第j个主成分对总方差的贡献百分比
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="font-bold mb-2">前p个主成分累计贡献：</div>
            <div className="font-mono text-center py-3 bg-purple-50 rounded">
              Σ(λ₁...λₚ) / Σλᵢ × 100%
            </div>
            <div className="text-xs mt-2">
              前p个主成分的累计解释方差比例
            </div>
          </div>
        </div>
      </div>

      {/* 交互提示 */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
        <div className="text-blue-900 font-semibold mb-2">💡 交互提示</div>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-blue-800">
          <div>• 拖动滑块选择保留的主成分数量</div>
          <div>• 观察累计方差是否达到80-90%</div>
          <div>• 根据智能建议决定降维方案</div>
        </div>
      </div>
    </div>
  );
};

export default ScreePlotExplorer;
