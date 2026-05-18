'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TTestCoefficientVisualizer() {
  const [selectedCoeff, setSelectedCoeff] = useState(1);
  const [alpha, setAlpha] = useState(0.05);
  const [showDistribution, setShowDistribution] = useState(false);

  // 示例数据
  const n = 100; // 样本数
  const k = 3;   // 参数数（含截距）
  const df = n - k; // 自由度

  // 模拟回归系数和统计量
  const coefficients = [
    { name: 'b₀ (截距)', value: 2.345, se: 0.421, tStat: 5.570, pValue: 0.0001 },
    { name: 'b₁ (x₁)', value: 0.876, se: 0.156, tStat: 5.615, pValue: 0.0001 },
    { name: 'b₂ (x₂)', value: -0.234, se: 0.089, tStat: -2.629, pValue: 0.0098 }
  ];

  const current = coefficients[selectedCoeff];
  const tCritical = alpha === 0.05 ? 1.984 : alpha === 0.01 ? 2.626 : 1.645;
  const reject = Math.abs(current.tStat) > tCritical;
  const significant = current.pValue < alpha;
  

  // 渲染t分布曲线
  const renderTDistribution = () => {
    const points: string[] = [];
    const width = 500;
    const height = 200;
    const scale = 50;
    
    for (let x = -4; x <= 4; x += 0.1) {
      const t = x;
      // 简化的t分布（接近正态分布）
      const y = Math.exp(-0.5 * t * t) / Math.sqrt(2 * Math.PI);
      const px = width / 2 + x * scale;
      const py = height - y * height * 2;
      points.push(`${px},${py}`);
    }

    const tStatPosition = width / 2 + current.tStat * scale;
    const tCritPositive = width / 2 + tCritical * scale;
    const tCritNegative = width / 2 - tCritical * scale;

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-48 border-2 border-blue-300 rounded-lg bg-blue-50">
        {/* 分布曲线 */}
        <polyline
          points={points.join(' ')}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="3"
        />

        {/* 拒绝域（两侧阴影） */}
        <rect x="0" y="0" width={tCritNegative} height={height} fill="#ef4444" opacity="0.2" />
        <rect x={tCritPositive} y="0" width={width - tCritPositive} height={height} fill="#ef4444" opacity="0.2" />

        {/* 临界值线 */}
        <line x1={tCritNegative} y1="0" x2={tCritNegative} y2={height} stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
        <line x1={tCritPositive} y1="0" x2={tCritPositive} y2={height} stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
        <text x={tCritNegative} y={height - 10} fill="#ef4444" fontSize="12" textAnchor="middle">
          -{tCritical.toFixed(2)}
        </text>
        <text x={tCritPositive} y={height - 10} fill="#ef4444" fontSize="12" textAnchor="middle">
          {tCritical.toFixed(2)}
        </text>

        {/* t统计量位置 */}
        <line
          x1={tStatPosition}
          y1="0"
          x2={tStatPosition}
          y2={height}
          stroke="#10b981"
          strokeWidth="3"
        />
        <circle cx={tStatPosition} cy={height/2} r="6" fill="#10b981" />
        <text x={tStatPosition} y="20" fill="#10b981" fontSize="14" fontWeight="bold" textAnchor="middle">
          T = {current.tStat.toFixed(2)}
        </text>

        {/* 中心线 */}
        <line x1={width/2} y1="0" x2={width/2} y2={height} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
        <text x={width/2} y={height - 10} fill="#64748b" fontSize="12" textAnchor="middle">0</text>
      </svg>
    );
  };

  // 渲染置信区间
  const renderConfidenceInterval = () => {
    const lower = current.value - tCritical * current.se;
    const upper = current.value + tCritical * current.se;
    const range = upper - lower;
    const position = 50; // 百分比位置

    return (
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border-2 border-emerald-300">
        <h5 className="text-lg font-bold text-emerald-900 mb-4">📊 {(1-alpha)*100}% 置信区间</h5>
        
        {/* 数值显示 */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between bg-white rounded-lg p-3 border border-emerald-200">
            <span className="text-sm text-emerald-800">下界</span>
            <span className="font-mono font-bold text-emerald-900">{lower.toFixed(4)}</span>
          </div>
          <div className="flex items-center justify-between bg-emerald-100 rounded-lg p-3 border-2 border-emerald-400">
            <span className="text-sm text-emerald-900 font-semibold">点估计 b̂ⱼ</span>
            <span className="font-mono font-bold text-emerald-900 text-lg">{current.value.toFixed(4)}</span>
          </div>
          <div className="flex items-center justify-between bg-white rounded-lg p-3 border border-emerald-200">
            <span className="text-sm text-emerald-800">上界</span>
            <span className="font-mono font-bold text-emerald-900">{upper.toFixed(4)}</span>
          </div>
        </div>

        {/* 可视化区间 */}
        <div className="relative h-20 bg-white rounded-lg border-2 border-emerald-200 p-4">
          <div className="absolute top-1/2 left-0 right-0 h-2 bg-emerald-200 transform -translate-y-1/2"></div>
          
          {/* 下界标记 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-1/2 left-[10%] transform -translate-y-1/2"
          >
            <div className="w-3 h-8 bg-emerald-500 rounded"></div>
            <div className="text-xs text-emerald-700 mt-1 whitespace-nowrap">{lower.toFixed(2)}</div>
          </motion.div>

          {/* 点估计 */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          >
            <div className="w-4 h-4 bg-emerald-600 rounded-full ring-4 ring-emerald-300"></div>
            <div className="text-xs font-bold text-emerald-900 mt-2 whitespace-nowrap">{current.value.toFixed(2)}</div>
          </motion.div>

          {/* 上界标记 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="absolute top-1/2 right-[10%] transform -translate-y-1/2"
          >
            <div className="w-3 h-8 bg-emerald-500 rounded"></div>
            <div className="text-xs text-emerald-700 mt-1 whitespace-nowrap">{upper.toFixed(2)}</div>
          </motion.div>
        </div>

        <div className="mt-4 text-sm text-emerald-800">
          <strong>公式：</strong> b̂ⱼ ± t<sub>α/2,{df}</sub> · SE(b̂ⱼ) = {current.value.toFixed(3)} ± {tCritical.toFixed(3)} × {current.se.toFixed(3)}
        </div>
        
        <div className="mt-3 bg-white rounded-lg p-3 border border-emerald-200">
          <div className="text-xs text-emerald-900">
            <strong>解释：</strong>我们有 {(1-alpha)*100}% 的把握认为，真实参数 bⱼ 位于区间 [{lower.toFixed(3)}, {upper.toFixed(3)}] 内。
          </div>
        </div>
      </div>
    );
  };

  // 渲染决策结果
  const renderDecision = () => {
    const reject = Math.abs(current.tStat) > tCritical;
    const significant = current.pValue < alpha;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring' }}
        className={`rounded-xl p-6 border-2 ${
          reject 
            ? 'bg-gradient-to-br from-red-50 to-orange-50 border-red-300' 
            : 'bg-gradient-to-br from-gray-50 to-slate-50 border-gray-300'
        }`}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className={`text-4xl ${reject ? 'text-red-600' : 'text-gray-600'}`}>
            {reject ? '❌' : '✓'}
          </div>
          <div>
            <h5 className={`text-xl font-bold ${reject ? 'text-red-900' : 'text-gray-900'}`}>
              {reject ? '拒绝原假设 H₀' : '不能拒绝 H₀'}
            </h5>
            <p className={`text-sm ${reject ? 'text-red-700' : 'text-gray-700'}`}>
              {reject ? '系数显著不为0' : '系数不显著'}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-gray-600 mb-1">t统计量</div>
                <div className="font-mono font-bold text-lg text-blue-900">{current.tStat.toFixed(3)}</div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">临界值 (α={alpha})</div>
                <div className="font-mono font-bold text-lg text-red-900">±{tCritical.toFixed(3)}</div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">|T|值</div>
                <div className="font-mono font-bold text-lg text-purple-900">{Math.abs(current.tStat).toFixed(3)}</div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">P值</div>
                <div className="font-mono font-bold text-lg text-green-900">{current.pValue.toFixed(4)}</div>
              </div>
            </div>
          </div>

          <div className={`rounded-lg p-4 border-2 ${
            reject ? 'bg-red-50 border-red-300' : 'bg-gray-50 border-gray-300'
          }`}>
            <div className={`text-sm font-semibold mb-2 ${reject ? 'text-red-900' : 'text-gray-900'}`}>
              判定依据：
            </div>
            <div className={`text-xs ${reject ? 'text-red-800' : 'text-gray-800'}`}>
              <div>• |T| = {Math.abs(current.tStat).toFixed(3)} {reject ? '>' : '≤'} {tCritical.toFixed(3)}</div>
              <div>• P值 = {current.pValue.toFixed(4)} {significant ? '<' : '≥'} α = {alpha}</div>
              <div className="mt-2 font-semibold">
                {reject 
                  ? `⟹ 在${alpha}显著性水平下，${current.name}显著不为0` 
                  : `⟹ 在${alpha}显著性水平下，无充分证据表明${current.name}不为0`
                }
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-blue-900 mb-2">t检验：系数显著性检验</h3>
        <p className="text-blue-700">
          选择回归系数和显著性水平，实时查看t检验结果
        </p>
      </div>

      {/* 参数选择 */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* 选择系数 */}
        <div className="bg-white rounded-xl p-4 border-2 border-blue-200">
          <label className="text-sm font-semibold text-blue-900 mb-2 block">选择回归系数</label>
          <div className="space-y-2">
            {coefficients.map((coef, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCoeff(idx)}
                className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                  selectedCoeff === idx
                    ? 'bg-blue-100 border-blue-400 shadow-md'
                    : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`font-semibold ${selectedCoeff === idx ? 'text-blue-900' : 'text-gray-700'}`}>
                      {coef.name}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      估计值 = {coef.value.toFixed(3)}, SE = {coef.se.toFixed(3)}
                    </div>
                  </div>
                  {selectedCoeff === idx && <span className="text-blue-600 text-xl">✓</span>}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 显著性水平 */}
        <div className="bg-white rounded-xl p-4 border-2 border-blue-200">
          <label className="text-sm font-semibold text-blue-900 mb-3 block">显著性水平 α</label>
          <div className="space-y-3">
            {[0.01, 0.05, 0.10].map((a) => (
              <button
                key={a}
                onClick={() => setAlpha(a)}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all ${
                  alpha === a
                    ? 'bg-indigo-100 border-indigo-400 shadow-md'
                    : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`font-semibold ${alpha === a ? 'text-indigo-900' : 'text-gray-700'}`}>
                    α = {a} ({(1-a)*100}% 置信度)
                  </div>
                  {alpha === a && <span className="text-indigo-600 text-xl">✓</span>}
                </div>
              </button>
            ))}
          </div>
          
          <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
            <div className="text-xs text-blue-900">
              <strong>当前设置：</strong><br/>
              自由度 df = {n} - {k} = {df}<br/>
              临界值 t<sub>{alpha/2},{df}</sub> ≈ ±{tCritical.toFixed(3)}
            </div>
          </div>
        </div>
      </div>


      {/* 主要内容区 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* 左侧：t分布和决策 */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
            <h4 className="text-lg font-bold text-blue-900 mb-4">t分布与检验</h4>
            {renderTDistribution()}
            <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
              <div className="bg-red-50 rounded p-2 border border-red-200">
                <div className="font-semibold text-red-900">拒绝域（左）</div>
                <div className="text-red-700">T {'<'} -{tCritical.toFixed(2)}</div>
              </div>
              <div className="bg-green-50 rounded p-2 border border-green-200">
                <div className="font-semibold text-green-900">接受域</div>
                <div className="text-green-700">|T| ≤ {tCritical.toFixed(2)}</div>
              </div>
              <div className="bg-red-50 rounded p-2 border border-red-200">
                <div className="font-semibold text-red-900">拒绝域（右）</div>
                <div className="text-red-700">T {'>'} {tCritical.toFixed(2)}</div>
              </div>
            </div>
          </div>

          {renderDecision()}
        </div>

        {/* 右侧：置信区间和公式 */}
        <div className="space-y-6">
          {renderConfidenceInterval()}

          <div className="bg-white rounded-xl p-4 border-2 border-slate-300">
            <h5 className="font-bold text-slate-900 mb-3">📐 关键公式汇总</h5>
            <div className="space-y-2 text-xs">
              <div className="bg-slate-50 rounded p-2 border border-slate-200">
                <div className="font-mono text-slate-800">C = σ̂²(X^TX)^(-1)</div>
                <div className="text-slate-600">协方差矩阵</div>
              </div>
              <div className="bg-slate-50 rounded p-2 border border-slate-200">
                <div className="font-mono text-slate-800">SE(b̂<sub>j</sub>) = √C<sub>j+1,j+1</sub></div>
                <div className="text-slate-600">标准误</div>
              </div>
              <div className="bg-slate-50 rounded p-2 border border-slate-200">
                <div className="font-mono text-slate-800">T = (b̂<sub>j</sub> - 0) / SE(b̂<sub>j</sub>)</div>
                <div className="text-slate-600">t统计量</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border-2 border-slate-300">
            <h5 className="font-bold text-slate-900 mb-3">💡 检验步骤</h5>
            <ol className="space-y-2 text-xs list-decimal list-inside text-slate-700">
              <li>建立假设 H₀: b<sub>j</sub>=0 vs H₁: b<sub>j</sub>≠0</li>
              <li>计算t统计量 T = (b̂<sub>j</sub> - 0) / SE(b̂<sub>j</sub>)</li>
              <li>确定临界值 t<sub>α/2,n-k</sub> = ±{tCritical.toFixed(3)}</li>
              <li>比较 |T| 与临界值，做出统计决策</li>
              <li>报告置信区间 b̂<sub>j</sub> ± t · SE</li>
            </ol>
          </div>
        </div>
      </div>

      {/* 底部说明 */}
      <div className="mt-6 bg-indigo-50 rounded-xl p-4 border-2 border-indigo-200">
        <p className="text-sm text-indigo-900">
          <strong>🎯 核心思想：</strong>t检验帮助我们判断回归系数是否显著不为0。通过计算t统计量并与临界值比较，
          我们可以在给定的显著性水平下做出统计决策。P值越小，证据越强。置信区间给出参数的可能取值范围。
        </p>
      </div>
    </div>
  );
}
