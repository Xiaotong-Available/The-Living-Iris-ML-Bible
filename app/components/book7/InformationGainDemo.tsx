'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type DataPoint = { x: number; y: number; class: 1 | 2 };

const InformationGainDemo: React.FC = () => {
  const [splitPosition, setSplitPosition] = useState(5.0);
  const [showCalculation, setShowCalculation] = useState(false);

  const data: DataPoint[] = useMemo(() => {
    const points: DataPoint[] = [];
    for (let i = 0; i < 30; i++) {
      points.push({ x: 3 + Math.random() * 3, y: 2 + Math.random() * 3, class: 1 });
    }
    for (let i = 0; i < 30; i++) {
      points.push({ x: 6 + Math.random() * 3, y: 2 + Math.random() * 3, class: 2 });
    }
    return points;
  }, []);

  const { omega1, omega2, ent1, ent2, entBefore, entAfter, infoGain } = useMemo(() => {
    const omega1 = data.filter(p => p.x < splitPosition);
    const omega2 = data.filter(p => p.x >= splitPosition);

    const calcEntropy = (subset: DataPoint[]) => {
      if (subset.length === 0) return 0;
      const c1 = subset.filter(p => p.class === 1).length;
      const c2 = subset.filter(p => p.class === 2).length;
      const p1 = c1 / subset.length;
      const p2 = c2 / subset.length;
      if (p1 === 0 || p2 === 0) return 0;
      return -p1 * Math.log2(p1) - p2 * Math.log2(p2);
    };

    const ent1 = calcEntropy(omega1);
    const ent2 = calcEntropy(omega2);
    const entBefore = calcEntropy(data);
    const entAfter = (omega1.length / data.length) * ent1 + (omega2.length / data.length) * ent2;
    const infoGain = entBefore - entAfter;

    return { omega1, omega2, ent1, ent2, entBefore, entAfter, infoGain };
  }, [data, splitPosition]);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📈</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">信息增益：通过划分，提高确定度</h3>
            <p className="text-slate-500">Information Gain • 公式7-16 • 图5</p>
          </div>
        </div>
      </div>

      {/* 公式展示 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-6 border-2 border-purple-200"
      >
        <div className="text-center mb-4">
          <div className="text-sm font-semibold text-purple-700 mb-2">公式 15</div>
          <div className="text-xl font-serif text-slate-800">
            Gain(Ω, a) = Ent(Ω) - Ent(Ω, a)
          </div>
          <div className="text-sm text-slate-600 mt-2">
            信息增益 = 划分前熵 - 划分后加权熵
          </div>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-purple-700 mb-2">公式 11 & 12</div>
          <div className="text-lg font-serif text-slate-800">
            Ent(Ω, a) = Σ (|Ω<sub>j</sub>| / |Ω|) × Ent(Ω<sub>j</sub>)
          </div>
          <div className="text-sm text-slate-600 mt-2">
            划分后加权熵 = 各子集熵的加权和
          </div>
        </div>
      </motion.div>

      {/* 交互控制 */}
      <div className="mb-6 bg-slate-50 rounded-xl p-6">
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-slate-700">
              划分位置 x₁ = {splitPosition.toFixed(2)}
            </label>
            <button
              onClick={() => setShowCalculation(!showCalculation)}
              className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm hover:bg-purple-200"
            >
              {showCalculation ? '隐藏' : '显示'}计算过程
            </button>
          </div>
          <input
            type="range"
            min="3"
            max="9"
            step="0.1"
            value={splitPosition}
            onChange={(e) => setSplitPosition(parseFloat(e.target.value))}
            className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>3.0</span>
            <span>最佳划分</span>
            <span>9.0</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-blue-100 rounded-lg p-4 border-2 border-blue-300">
            <div className="text-sm text-blue-700 mb-1">划分前熵</div>
            <div className="text-2xl font-bold text-blue-900">{entBefore.toFixed(4)}</div>
          </div>
          <div className="bg-amber-100 rounded-lg p-4 border-2 border-amber-300">
            <div className="text-sm text-amber-700 mb-1">划分后熵</div>
            <div className="text-2xl font-bold text-amber-900">{entAfter.toFixed(4)}</div>
          </div>
          <div className="bg-green-100 rounded-lg p-4 border-2 border-green-300">
            <div className="text-sm text-green-700 mb-1">信息增益 ⬆</div>
            <div className="text-2xl font-bold text-green-900">{infoGain.toFixed(4)}</div>
          </div>
        </div>
      </div>

      {/* 计算过程 */}
      <AnimatePresence>
        {showCalculation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 bg-amber-50 rounded-xl p-6 border-2 border-amber-200"
          >
            <div className="font-bold text-amber-900 mb-3">📝 详细计算过程</div>
            <div className="space-y-3 text-sm text-amber-900">
              <div className="bg-white rounded-lg p-3">
                <strong>步骤1：计算划分前熵</strong>
                <div className="mt-1 font-mono text-xs">
                  Ent(Ω) = {entBefore.toFixed(4)}
                </div>
                <div className="text-xs text-amber-700 mt-1">
                  数据集Ω有{data.length}个样本，类别1: {data.filter(p => p.class === 1).length}个，类别2: {data.filter(p => p.class === 2).length}个
                </div>
              </div>

              <div className="bg-white rounded-lg p-3">
                <strong>步骤2：按x₁={splitPosition.toFixed(2)}划分</strong>
                <div className="mt-1 font-mono text-xs">
                  Ω₁ (x₁ {'<'} {splitPosition.toFixed(2)}): {omega1.length}个样本
                  <br/>
                  Ω₂ (x₁ ≥ {splitPosition.toFixed(2)}): {omega2.length}个样本
                </div>
              </div>

              <div className="bg-white rounded-lg p-3">
                <strong>步骤3：计算子集熵</strong>
                <div className="mt-1 font-mono text-xs">
                  Ent(Ω₁) = {ent1.toFixed(4)} (C1: {omega1.filter(p => p.class === 1).length}, C2: {omega1.filter(p => p.class === 2).length})
                  <br/>
                  Ent(Ω₂) = {ent2.toFixed(4)} (C1: {omega2.filter(p => p.class === 1).length}, C2: {omega2.filter(p => p.class === 2).length})
                </div>
              </div>

              <div className="bg-white rounded-lg p-3">
                <strong>步骤4：计算加权熵（公式11）</strong>
                <div className="mt-1 font-mono text-xs">
                  Ent(Ω, x₁) = ({omega1.length}/{data.length}) × {ent1.toFixed(4)} + ({omega2.length}/{data.length}) × {ent2.toFixed(4)}
                  <br/>
                  = {entAfter.toFixed(4)}
                </div>
              </div>

              <div className="bg-green-100 rounded-lg p-3 border-2 border-green-300">
                <strong>步骤5：计算信息增益（公式15）</strong>
                <div className="mt-1 font-mono text-xs">
                  Gain(Ω, x₁) = {entBefore.toFixed(4)} - {entAfter.toFixed(4)} = <strong className="text-green-700">{infoGain.toFixed(4)}</strong>
                </div>
                <div className="text-xs text-green-700 mt-2">
                  信息增益越大，说明该划分使数据更加"有序"，不确定性降低越多
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 可视化 */}
      <div className="bg-slate-50 rounded-xl p-4 mb-6">
        <div className="text-center mb-2">
          <span className="font-semibold text-slate-700">图5. 数据集Ω划分为2个子集</span>
        </div>
        <svg width="600" height="400" className="mx-auto">
          <defs>
            <pattern id="grid-gain" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
            </pattern>
          </defs>

          {/* 背景 */}
          <rect x="50" y="50" width="500" height="300" fill="url(#grid-gain)" />

          {/* 划分线 */}
          <motion.line
            animate={{ x1: 50 + (splitPosition - 3) * 500 / 6, x2: 50 + (splitPosition - 3) * 500 / 6 }}
            y1="50"
            y2="350"
            stroke="#ef4444"
            strokeWidth="3"
            strokeDasharray="8 4"
          />
          <motion.text
            animate={{ x: 50 + (splitPosition - 3) * 500 / 6 }}
            y="40"
            textAnchor="middle"
            className="text-sm font-bold fill-red-600"
          >
            x₁ = {splitPosition.toFixed(2)}
          </motion.text>

          {/* 区域标注 */}
          <motion.text
            animate={{ x: 50 + (splitPosition - 3) * 250 / 6 }}
            y="30"
            textAnchor="middle"
            className="text-xl font-bold fill-blue-600"
          >
            Ω₁
          </motion.text>
          <motion.text
            animate={{ x: 50 + (splitPosition - 3) * 500 / 6 + 250 / 2 }}
            y="30"
            textAnchor="middle"
            className="text-xl font-bold fill-purple-600"
          >
            Ω₂
          </motion.text>

          {/* 数据点 */}
          {data.map((point, idx) => {
            const cx = 50 + (point.x - 3) * 500 / 6;
            const cy = 350 - (point.y - 2) * 300 / 3;
            return (
              <motion.circle
                key={idx}
                cx={cx}
                cy={cy}
                r="4"
                fill={point.class === 1 ? '#ef4444' : '#3b82f6'}
                stroke="#1e293b"
                strokeWidth="1"
                opacity="0.8"
                whileHover={{ r: 6, opacity: 1 }}
              />
            );
          })}

          {/* 坐标轴 */}
          <line x1="50" y1="350" x2="550" y2="350" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="350" stroke="#475569" strokeWidth="2" />

          {/* 轴标签 */}
          <text x="300" y="380" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
            x₁
          </text>
          <text x="20" y="200" textAnchor="middle" className="text-sm font-semibold fill-slate-700" transform="rotate(-90 20 200)">
            x₂
          </text>

          {/* 图例 */}
          <g transform="translate(450, 70)">
            <circle cx="0" cy="0" r="5" fill="#ef4444" />
            <text x="10" y="5" className="text-xs fill-slate-700">类别1 (C₁)</text>
            
            <circle cx="0" cy="20" r="5" fill="#3b82f6" />
            <text x="10" y="25" className="text-xs fill-slate-700">类别2 (C₂)</text>
          </g>
        </svg>

        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="font-semibold text-blue-900">Ω₁ 区域 (左)</div>
            <div className="text-blue-700 text-xs mt-1">
              样本数: {omega1.length} | 
              C₁: {omega1.filter(p => p.class === 1).length} | 
              C₂: {omega1.filter(p => p.class === 2).length}
              <br/>
              熵: {ent1.toFixed(4)}
            </div>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg">
            <div className="font-semibold text-purple-900">Ω₂ 区域 (右)</div>
            <div className="text-purple-700 text-xs mt-1">
              样本数: {omega2.length} | 
              C₁: {omega2.filter(p => p.class === 1).length} | 
              C₂: {omega2.filter(p => p.class === 2).length}
              <br/>
              熵: {ent2.toFixed(4)}
            </div>
          </div>
        </div>
      </div>

      {/* 关键洞察 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
          <div className="font-bold text-green-900 mb-2">✅ 信息增益作用</div>
          <div className="text-sm text-green-800">
            • 量化划分前后信息熵的变化
            <br/>
            • 增益越大，划分效果越好
            <br/>
            • 决策树选择最大化信息增益的特征和阈值
          </div>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
          <div className="font-bold text-purple-900 mb-2">🎯 最佳划分 (公式16)</div>
          <div className="text-sm text-purple-800">
            • 寻找 a* = arg max Gain(Ω, a)
            <br/>
            • 遍历所有可能的特征和阈值
            <br/>
            • 选择信息增益最大的划分点
          </div>
        </div>
      </div>

      {/* 总结 */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
        <div className="font-bold text-indigo-900 mb-3">💡 信息增益与决策树构建</div>
        <div className="text-sm text-indigo-900 space-y-2">
          <p>
            <strong>构建过程：</strong>决策树从根节点开始，递归地选择最大化信息增益的特征进行二分，
            直到达到停止条件（如最大深度、最小样本数、纯度阈值等）。
          </p>
          <p>
            <strong>直观理解：</strong>信息增益衡量"通过划分，数据变得更有序的程度"。
            增益大说明划分后的子集更"纯"，各子集内部样本更趋向同一类别。
          </p>
        </div>
      </div>
    </div>
  );
};

export default InformationGainDemo;
