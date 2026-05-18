'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const GiniIndexComparisonDemo: React.FC = () => {
  const [p, setP] = useState(0.5);

  const entropy = useMemo(() => {
    if (p === 0 || p === 1) return 0;
    return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
  }, [p]);

  const gini = useMemo(() => {
    return 1 - p * p - (1 - p) * (1 - p);
  }, [p]);

  const gini2x = gini * 2;

  const renderComparisonCurve = () => {
    const points = { entropy: [] as string[], gini2x: [] as string[] };
    
    for (let i = 0; i <= 100; i++) {
      const px = i / 100;
      const ent = px === 0 || px === 1 ? 0 : -px * Math.log2(px) - (1 - px) * Math.log2(1 - px);
      const gin = 2 * (1 - px * px - (1 - px) * (1 - px));
      
      const x = 50 + px * 500;
      const yEnt = 350 - ent * 300;
      const yGin = 350 - gin * 300;
      
      points.entropy.push(i === 0 ? `M ${x} ${yEnt}` : `L ${x} ${yEnt}`);
      points.gini2x.push(i === 0 ? `M ${x} ${yGin}` : `L ${x} ${yGin}`);
    }
    
    return points;
  };

  const curves = useMemo(() => renderComparisonCurve(), []);
  const currentX = 50 + p * 500;
  const currentYEnt = 350 - entropy * 300;
  const currentYGini = 350 - gini2x * 300;

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📊</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">基尼指数：指数越大，不确定性越高</h3>
            <p className="text-slate-500">Gini Index • 公式17-18 • 图6</p>
          </div>
        </div>
      </div>

      {/* 公式展示 */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200"
        >
          <div className="text-center">
            <div className="text-sm font-semibold text-blue-700 mb-2">信息熵 (公式1)</div>
            <div className="text-lg font-serif text-slate-800 mb-3">
              Ent(Ω) = -Σ p<sub>i</sub> log₂(p<sub>i</sub>)
            </div>
            <div className="text-base font-serif text-slate-800">
              = -p log₂(p) - (1-p) log₂(1-p)
            </div>
            <div className="mt-3 text-xs text-slate-600">
              香农(Shannon)1948年提出
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 border-2 border-pink-200"
        >
          <div className="text-center">
            <div className="text-sm font-semibold text-pink-700 mb-2">基尼指数 (公式17-18)</div>
            <div className="text-lg font-serif text-slate-800 mb-3">
              Gini(Ω) = 1 - Σ p<sub>i</sub>²
            </div>
            <div className="text-base font-serif text-slate-800">
              = 1 - p² - (1-p)² = 2p(1-p)
            </div>
            <div className="mt-3 text-xs text-slate-600">
              sklearn默认使用Gini指数
            </div>
          </div>
        </motion.div>
      </div>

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
            className="w-full h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-blue-100 rounded-lg p-4 border-2 border-blue-300">
            <div className="text-sm text-blue-700 mb-1">信息熵</div>
            <div className="text-2xl font-bold text-blue-900">{entropy.toFixed(4)}</div>
            <div className="text-xs text-blue-600 mt-1">Ent(Ω)</div>
          </div>
          <div className="bg-pink-100 rounded-lg p-4 border-2 border-pink-300">
            <div className="text-sm text-pink-700 mb-1">基尼指数</div>
            <div className="text-2xl font-bold text-pink-900">{gini.toFixed(4)}</div>
            <div className="text-xs text-pink-600 mt-1">Gini(Ω)</div>
          </div>
          <div className="bg-purple-100 rounded-lg p-4 border-2 border-purple-300">
            <div className="text-sm text-purple-700 mb-1">2×基尼</div>
            <div className="text-2xl font-bold text-purple-900">{gini2x.toFixed(4)}</div>
            <div className="text-xs text-purple-600 mt-1">2×Gini(Ω)</div>
          </div>
        </div>
      </div>

      {/* 对比可视化 */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* (a) Gini(Ω) 曲线 */}
        <div className="bg-slate-50 rounded-xl p-4">
          <div className="text-center mb-2">
            <span className="font-semibold text-slate-700">(a) Gini(Ω) 曲线</span>
          </div>
          <svg width="100%" height="300" viewBox="0 0 300 300">
            <defs>
              <pattern id="grid-gini-a" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
              </pattern>
            </defs>

            <rect x="30" y="30" width="240" height="240" fill="url(#grid-gini-a)" />

            {/* 坐标轴 */}
            <line x1="30" y1="270" x2="270" y2="270" stroke="#475569" strokeWidth="2" />
            <line x1="30" y1="30" x2="30" y2="270" stroke="#475569" strokeWidth="2" />

            {/* 刻度 */}
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map((val) => (
              <g key={val}>
                <line x1={30 + val * 240} y1="270" x2={30 + val * 240} y2="275" stroke="#475569" strokeWidth="1" />
                <text x={30 + val * 240} y="290" textAnchor="middle" className="text-[10px] fill-slate-600">
                  {val.toFixed(1)}
                </text>
              </g>
            ))}

            {/* 基尼曲线 */}
            <path
              d={curves.gini2x.map(p => p.replace(/M (\d+\.?\d*) (\d+\.?\d*)|L (\d+\.?\d*) (\d+\.?\d*)/g, (match, mx, my, lx, ly) => {
                if (mx !== undefined) {
                  return `M ${(parseFloat(mx) - 50) * 240 / 500 + 30} ${(parseFloat(my) - 50) * 240 / 300 + 30}`;
                } else {
                  return `L ${(parseFloat(lx) - 50) * 240 / 500 + 30} ${(parseFloat(ly) - 50) * 240 / 300 + 30}`;
                }
              })).join(' ')}
              fill="none"
              stroke="#ec4899"
              strokeWidth="3"
            />

            {/* 当前点 */}
            <motion.circle
              animate={{ 
                cx: 30 + p * 240, 
                cy: 270 - gini2x * 240 
              }}
              r="5"
              fill="#ef4444"
              stroke="#fff"
              strokeWidth="2"
            />

            <text x="150" y="295" textAnchor="middle" className="text-[11px] font-semibold fill-slate-700">p</text>
            <text x="15" y="150" textAnchor="middle" className="text-[11px] font-semibold fill-slate-700" transform="rotate(-90 15 150)">Gini(Ω)</text>
          </svg>
        </div>

        {/* (b) 对比图 */}
        <div className="bg-slate-50 rounded-xl p-4">
          <div className="text-center mb-2">
            <span className="font-semibold text-slate-700">(b) 2×Gini(Ω) vs Ent(Ω)</span>
          </div>
          <svg width="100%" height="300" viewBox="0 0 300 300">
            <defs>
              <pattern id="grid-gini-b" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
              </pattern>
            </defs>

            <rect x="30" y="30" width="240" height="240" fill="url(#grid-gini-b)" />

            {/* 坐标轴 */}
            <line x1="30" y1="270" x2="270" y2="270" stroke="#475569" strokeWidth="2" />
            <line x1="30" y1="30" x2="30" y2="270" stroke="#475569" strokeWidth="2" />

            {/* 刻度 */}
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map((val) => (
              <g key={val}>
                <line x1={30 + val * 240} y1="270" x2={30 + val * 240} y2="275" stroke="#475569" strokeWidth="1" />
                <text x={30 + val * 240} y="290" textAnchor="middle" className="text-[10px] fill-slate-600">
                  {val.toFixed(1)}
                </text>
              </g>
            ))}

            {/* 2×Gini曲线 */}
            <path
              d={curves.gini2x.map(p => p.replace(/M (\d+\.?\d*) (\d+\.?\d*)|L (\d+\.?\d*) (\d+\.?\d*)/g, (match, mx, my, lx, ly) => {
                if (mx !== undefined) {
                  return `M ${(parseFloat(mx) - 50) * 240 / 500 + 30} ${(parseFloat(my) - 50) * 240 / 300 + 30}`;
                } else {
                  return `L ${(parseFloat(lx) - 50) * 240 / 500 + 30} ${(parseFloat(ly) - 50) * 240 / 300 + 30}`;
                }
              })).join(' ')}
              fill="none"
              stroke="#a855f7"
              strokeWidth="2.5"
            />

            {/* Ent曲线 */}
            <path
              d={curves.entropy.map(p => p.replace(/M (\d+\.?\d*) (\d+\.?\d*)|L (\d+\.?\d*) (\d+\.?\d*)/g, (match, mx, my, lx, ly) => {
                if (mx !== undefined) {
                  return `M ${(parseFloat(mx) - 50) * 240 / 500 + 30} ${(parseFloat(my) - 50) * 240 / 300 + 30}`;
                } else {
                  return `L ${(parseFloat(lx) - 50) * 240 / 500 + 30} ${(parseFloat(ly) - 50) * 240 / 300 + 30}`;
                }
              })).join(' ')}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.5"
            />

            {/* 当前点 - Gini */}
            <motion.circle
              animate={{ 
                cx: 30 + p * 240, 
                cy: 270 - gini2x * 240 
              }}
              r="4"
              fill="#a855f7"
              stroke="#fff"
              strokeWidth="2"
            />

            {/* 当前点 - Ent */}
            <motion.circle
              animate={{ 
                cx: 30 + p * 240, 
                cy: 270 - entropy * 240 
              }}
              r="4"
              fill="#3b82f6"
              stroke="#fff"
              strokeWidth="2"
            />

            <text x="150" y="295" textAnchor="middle" className="text-[11px] font-semibold fill-slate-700">p</text>

            {/* 图例 */}
            <g transform="translate(180, 50)">
              <line x1="0" y1="0" x2="20" y2="0" stroke="#a855f7" strokeWidth="2.5" />
              <text x="25" y="4" className="text-[10px] fill-slate-700">2×Gini(Ω)</text>
              
              <line x1="0" y1="15" x2="20" y2="15" stroke="#3b82f6" strokeWidth="2.5" />
              <text x="25" y="19" className="text-[10px] fill-slate-700">Ent(Ω)</text>
            </g>
          </svg>
        </div>
      </div>

      {/* 关键洞察 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-pink-50 rounded-lg p-4 border-l-4 border-pink-500">
          <div className="font-bold text-pink-900 mb-2">📈 基尼指数特点</div>
          <div className="text-sm text-pink-800">
            • Gini(Ω) 在 p=0.5 时达到最大值 0.5
            <br/>
            • 在 p=0 或 p=1 时为 0（纯度最高）
            <br/>
            • 公式18：Gini(Ω) = 2p(1-p)
            <br/>
            • <strong>sklearn默认使用Gini指数</strong>
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
          <div className="font-bold text-blue-900 mb-2">🔄 与信息熵的关系</div>
          <div className="text-sm text-blue-800">
            • 2×Gini(Ω) 与 Ent(Ω) 曲线形状相似
            <br/>
            • 都在 p=0.5 时达到最大值
            <br/>
            • 都可以衡量样本集合的纯度
            <br/>
            • Gini计算更简单，不涉及对数
          </div>
        </div>
      </div>

      {/* 对比说明 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
        <div className="font-bold text-purple-900 mb-3">💡 基尼指数 vs 信息熵</div>
        <div className="grid md:grid-cols-2 gap-6 text-sm text-purple-900">
          <div>
            <div className="font-semibold mb-2">相同点：</div>
            <ul className="space-y-1 ml-4">
              <li>• 都用于衡量数据集的"不纯度"或"不确定性"</li>
              <li>• 都在数据完全均匀分布时达到最大值</li>
              <li>• 都在数据完全纯净时为0</li>
              <li>• 都可用于选择最佳划分特征</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">不同点：</div>
            <ul className="space-y-1 ml-4">
              <li>• <strong>计算复杂度</strong>：Gini不涉及对数，计算更快</li>
              <li>• <strong>数值范围</strong>：Gini ∈ [0, 0.5]，Ent ∈ [0, 1]</li>
              <li>• <strong>默认使用</strong>：sklearn.tree.DecisionTreeClassifier 默认criterion='gini'</li>
              <li>• <strong>实际效果</strong>：两者在大多数情况下结果相近</li>
            </ul>
          </div>
        </div>
        <div className="mt-4 bg-white bg-opacity-50 rounded-lg p-3 border border-purple-200">
          <strong>注意：</strong>图6(b)中的基尼指数是<strong>2×Gini(Ω)</strong>，目的是方便与Ent(Ω)进行形状对比。
          实际使用时Gini(Ω)的取值范围是[0, 0.5]。
        </div>
      </div>
    </div>
  );
};

export default GiniIndexComparisonDemo;
