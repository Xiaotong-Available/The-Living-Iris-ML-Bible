'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const EntropyExplorer: React.FC = () => {
  const [p, setP] = useState(0.5);
  const [showFormula, setShowFormula] = useState(true);

  const entropy = useMemo(() => {
    if (p === 0 || p === 1) return 0;
    return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
  }, [p]);

  const gini = useMemo(() => {
    return 2 * p * (1 - p);
  }, [p]);

  const renderCurve = () => {
    const points: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const px = i / 100;
      const ent = px === 0 || px === 1 ? 0 : -px * Math.log2(px) - (1 - px) * Math.log2(1 - px);
      const x = 50 + px * 500;
      const y = 350 - ent * 300;
      points.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`);
    }
    return points.join(' ');
  };

  const renderGiniCurve = () => {
    const points: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const px = i / 100;
      const g = 2 * px * (1 - px);
      const x = 50 + px * 500;
      const y = 350 - g * 300;
      points.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`);
    }
    return points.join(' ');
  };

  const currentX = 50 + p * 500;
  const currentY = 350 - entropy * 300;

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📊</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">信息熵：不确定性度量</h3>
            <p className="text-slate-500">Information Entropy • 公式1-6 • 图4</p>
          </div>
        </div>
      </div>

      {/* 公式展示 */}
      {showFormula && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-6 border-2 border-blue-200"
        >
          <div className="text-center mb-4">
            <div className="text-sm font-semibold text-blue-700 mb-2">公式 1 & 3</div>
            <div className="text-xl font-serif text-slate-800 mb-4">
              Ent(Ω) = -Σ p<sub>k</sub> log₂(p<sub>k</sub>)
            </div>
            <div className="text-lg font-serif text-slate-800">
              对于二分类：Ent(Ω) = -p log₂(p) - (1-p) log₂(1-p)
            </div>
          </div>
          <div className="text-sm text-slate-600 text-center">
            其中 p 为第一类样本所占比例，特别约定：0 × log₂(0) = 0
          </div>
        </motion.div>
      )}

      {/* 交互控制 */}
      <div className="mb-6 bg-slate-50 rounded-xl p-6">
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-slate-700">
              类别1占比 p = {p.toFixed(3)}
            </label>
            <div className="text-sm text-slate-600">
              类别2占比 (1-p) = {(1 - p).toFixed(3)}
            </div>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={p}
            onChange={(e) => setP(parseFloat(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>0 (纯度最高)</span>
            <span>0.5 (纯度最低)</span>
            <span>1 (纯度最高)</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-100 rounded-lg p-4 border-2 border-blue-300">
            <div className="text-sm text-blue-700 mb-1">信息熵 Ent(Ω)</div>
            <div className="text-3xl font-bold text-blue-900">{entropy.toFixed(4)}</div>
            <div className="text-xs text-blue-600 mt-1">
              {entropy < 0.3 ? '不确定性低' : entropy < 0.8 ? '不确定性中等' : '不确定性高'}
            </div>
          </div>
          <div className="bg-purple-100 rounded-lg p-4 border-2 border-purple-300">
            <div className="text-sm text-purple-700 mb-1">基尼指数 Gini(Ω)</div>
            <div className="text-3xl font-bold text-purple-900">{gini.toFixed(4)}</div>
            <div className="text-xs text-purple-600 mt-1">
              {gini < 0.15 ? '纯度高' : gini < 0.4 ? '纯度中等' : '纯度低'}
            </div>
          </div>
        </div>
      </div>

      {/* 可视化图表 */}
      <div className="bg-slate-50 rounded-xl p-4 mb-6">
        <div className="text-center mb-2">
          <span className="font-semibold text-slate-700">图4. 信息熵 Ent(Ω) 随 p 变化趋势</span>
        </div>
        <svg width="600" height="400" className="mx-auto">
          <defs>
            <pattern id="grid-entropy" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
            </pattern>
          </defs>

          {/* 背景网格 */}
          <rect x="50" y="50" width="500" height="300" fill="url(#grid-entropy)" />

          {/* 坐标轴 */}
          <line x1="50" y1="350" x2="550" y2="350" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="350" stroke="#475569" strokeWidth="2" />

          {/* X轴刻度 */}
          {[0, 0.2, 0.4, 0.6, 0.8, 1].map((val) => (
            <g key={val}>
              <line
                x1={50 + val * 500}
                y1="350"
                x2={50 + val * 500}
                y2="355"
                stroke="#475569"
                strokeWidth="2"
              />
              <text
                x={50 + val * 500}
                y="370"
                textAnchor="middle"
                className="text-xs fill-slate-600"
              >
                {val.toFixed(1)}
              </text>
            </g>
          ))}

          {/* Y轴刻度 */}
          {[0, 0.2, 0.4, 0.6, 0.8, 1].map((val) => (
            <g key={val}>
              <line
                x1="45"
                y1={350 - val * 300}
                x2="50"
                y2={350 - val * 300}
                stroke="#475569"
                strokeWidth="2"
              />
              <text
                x="35"
                y={350 - val * 300 + 5}
                textAnchor="end"
                className="text-xs fill-slate-600"
              >
                {val.toFixed(1)}
              </text>
            </g>
          ))}

          {/* 轴标签 */}
          <text x="300" y="395" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
            p (类别1占比)
          </text>
          <text x="15" y="200" textAnchor="middle" className="text-sm font-semibold fill-slate-700" transform="rotate(-90 15 200)">
            Ent(Ω)
          </text>

          {/* 信息熵曲线 */}
          <path
            d={renderCurve()}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
          />

          {/* 基尼曲线 */}
          <path
            d={renderGiniCurve()}
            fill="none"
            stroke="#a855f7"
            strokeWidth="2"
            strokeDasharray="5 3"
          />

          {/* 当前位置标记 */}
          <motion.g
            animate={{ x: currentX, y: currentY }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <circle
              cx="0"
              cy="0"
              r="6"
              fill="#ef4444"
              stroke="#fff"
              strokeWidth="2"
            />
            <circle
              cx="0"
              cy="0"
              r="10"
              fill="none"
              stroke="#ef4444"
              strokeWidth="2"
              opacity="0.5"
            />
          </motion.g>

          {/* 关键点标注 */}
          <text x="50" y="340" textAnchor="middle" className="text-xs font-bold fill-green-600">
            A
          </text>
          <text x="300" y="40" textAnchor="middle" className="text-xs font-bold fill-red-600">
            B (最大)
          </text>
          <text x="550" y="340" textAnchor="middle" className="text-xs font-bold fill-green-600">
            C
          </text>

          {/* 图例 */}
          <g transform="translate(450, 80)">
            <line x1="0" y1="0" x2="30" y2="0" stroke="#3b82f6" strokeWidth="3" />
            <text x="35" y="5" className="text-xs fill-slate-700">Ent(Ω)</text>
            
            <line x1="0" y1="20" x2="30" y2="20" stroke="#a855f7" strokeWidth="2" strokeDasharray="5 3" />
            <text x="35" y="25" className="text-xs fill-slate-700">Gini(Ω)</text>
          </g>
        </svg>
      </div>

      {/* 关键洞察 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
          <div className="font-bold text-green-900 mb-2">🎯 点A & C (p=0 或 p=1)</div>
          <div className="text-sm text-green-800">
            样本只属于某一类别，数据<strong>纯度最高</strong>，不确定性最低，信息熵 <strong>Ent(Ω) = 0</strong>
          </div>
        </div>
        <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-500">
          <div className="font-bold text-red-900 mb-2">🔴 点B (p=0.5)</div>
          <div className="text-sm text-red-800">
            两类样本各占一半，数据<strong>纯度最低</strong>，不确定性最高，信息熵 <strong>Ent(Ω) = 1</strong>
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
          <div className="font-bold text-blue-900 mb-2">📈 曲线趋势</div>
          <div className="text-sm text-blue-800">
            从A→B信息熵增大；从B→C信息熵减小。对称分布，在p=0.5处取得最大值。
          </div>
        </div>
      </div>

      {/* 控制选项 */}
      <div className="mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showFormula}
            onChange={(e) => setShowFormula(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-slate-700">显示公式</span>
        </label>
      </div>

      {/* 核心概念 */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
        <div className="font-bold text-indigo-900 mb-3">💡 核心概念</div>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-indigo-900">
          <div>
            <strong>• 熵 (Entropy)：</strong>起源于热力学，由德国物理学家鲁道夫·克劳修斯(1854)引入，表示系统混乱程度
          </div>
          <div>
            <strong>• 信息熵：</strong>1948年香农(Claude Shannon)提出，也称香农熵，用于度量随机变量的不确定性
          </div>
          <div>
            <strong>• 数据纯度：</strong>信息熵越小，数据纯度越高，不确定性越低
          </div>
          <div>
            <strong>• 决策树应用：</strong>选择能最大化信息增益(减小熵)的特征进行划分
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntropyExplorer;
