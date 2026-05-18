'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ModeType = 'ma' | 'ewma' | 'comparison';

export default function EWMAWeightVisualizer() {
  const [mode, setMode] = useState<ModeType>('ma');
  const [lambda, setLambda] = useState(0.94);
  const [windowLength, setWindowLength] = useState(20);
  const [showFormula, setShowFormula] = useState(false);

  const halfLife = useMemo(() => {
    return Math.log(0.5) / Math.log(lambda);
  }, [lambda]);

  const maWeights = useMemo(() => {
    return Array(windowLength).fill(1 / windowLength);
  }, [windowLength]);

  const ewmaWeights = useMemo(() => {
    const weights: number[] = [];
    let sum = 0;
    for (let i = 0; i < windowLength; i++) {
      const w = (1 - lambda) * Math.pow(lambda, i);
      weights.push(w);
      sum += w;
    }
    return weights.map(w => w / sum).reverse();
  }, [lambda, windowLength]);

  const width = 800;
  const height = 400;
  const padding = { top: 50, right: 40, bottom: 80, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const maxWeight = mode === 'ma' 
    ? Math.max(...maWeights) 
    : mode === 'ewma'
    ? Math.max(...ewmaWeights)
    : Math.max(Math.max(...maWeights), Math.max(...ewmaWeights));

  const barWidth = mode === 'comparison' 
    ? chartWidth / (windowLength * 2.5)
    : chartWidth / (windowLength * 1.2);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              权重分配对比
            </h3>
            <p className="text-green-100 text-sm">
              理解MA vs EWMA的核心差异
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">λ = {lambda.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2">
          {[
            { id: 'ma' as const, label: '简单移动平均 (MA)', icon: '📊' },
            { id: 'ewma' as const, label: '指数加权 (EWMA)', icon: '📈' },
            { id: 'comparison' as const, label: '对比模式', icon: '⚖️' },
          ].map(({ id, label, icon }) => (
            <motion.button
              key={id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setMode(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === id
                  ? 'bg-green-100 text-green-700 border-2 border-green-400'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{icon}</span>
              <span>{label}</span>
            </motion.button>
          ))}
        </div>

        {mode !== 'ma' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6"
          >
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                衰减因子 λ = {lambda.toFixed(2)} (半衰期 HL = {halfLife.toFixed(1)} 天)
              </label>
            </div>
            <input
              type="range"
              min="0.90"
              max="0.99"
              step="0.01"
              value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.90 (快速衰减)</span>
              <span>0.99 (缓慢衰减)</span>
            </div>
          </motion.div>
        )}

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-700">
              回望窗口长度 L = {windowLength}
            </label>
          </div>
          <input
            type="range"
            min="10"
            max="30"
            step="5"
            value={windowLength}
            onChange={(e) => setWindowLength(parseInt(e.target.value))}
            className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-500"
          />
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={30} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              {mode === 'ma' && '简单移动平均 (MA) - 等权重'}
              {mode === 'ewma' && 'EWMA - 指数衰减权重'}
              {mode === 'comparison' && 'MA vs EWMA 权重对比'}
            </text>

            <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

            {mode === 'ma' && maWeights.map((weight, i) => {
              const x = padding.left + (i + 0.5) * (chartWidth / windowLength) - barWidth / 2;
              const h = (weight / maxWeight) * chartHeight;
              const y = padding.top + chartHeight - h;
              
              return (
                <motion.g key={i}>
                  <motion.rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={h}
                    fill="#f97316"
                    stroke="white"
                    strokeWidth={1}
                    initial={{ height: 0, y: padding.top + chartHeight }}
                    animate={{ height: h, y }}
                    transition={{ duration: 0.5, delay: i * 0.02 }}
                  />
                  {windowLength <= 15 && (
                    <text
                      x={x + barWidth / 2}
                      y={y - 5}
                      textAnchor="middle"
                      className="text-[10px] fill-orange-700 font-medium"
                    >
                      {(weight * 100).toFixed(1)}%
                    </text>
                  )}
                </motion.g>
              );
            })}

            {mode === 'ewma' && ewmaWeights.map((weight, i) => {
              const x = padding.left + (i + 0.5) * (chartWidth / windowLength) - barWidth / 2;
              const h = (weight / maxWeight) * chartHeight;
              const y = padding.top + chartHeight - h;
              
              return (
                <motion.g key={i}>
                  <motion.rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={h}
                    fill={`rgba(16, 185, 129, ${0.5 + (weight / maxWeight) * 0.5})`}
                    stroke="white"
                    strokeWidth={1}
                    initial={{ height: 0, y: padding.top + chartHeight }}
                    animate={{ height: h, y }}
                    transition={{ duration: 0.5, delay: i * 0.02 }}
                  />
                  {windowLength <= 15 && weight / maxWeight > 0.15 && (
                    <text
                      x={x + barWidth / 2}
                      y={y - 5}
                      textAnchor="middle"
                      className="text-[10px] fill-green-700 font-medium"
                    >
                      {(weight * 100).toFixed(1)}%
                    </text>
                  )}
                </motion.g>
              );
            })}

            {mode === 'comparison' && (
              <>
                {maWeights.map((weight, i) => {
                  const x = padding.left + (i + 0.5) * (chartWidth / windowLength) - barWidth * 1.2;
                  const h = (weight / maxWeight) * chartHeight;
                  const y = padding.top + chartHeight - h;
                  
                  return (
                    <motion.rect
                      key={`ma-${i}`}
                      x={x}
                      y={y}
                      width={barWidth}
                      height={h}
                      fill="#f97316"
                      stroke="white"
                      strokeWidth={1}
                      initial={{ height: 0, y: padding.top + chartHeight }}
                      animate={{ height: h, y }}
                      transition={{ duration: 0.5, delay: i * 0.02 }}
                    />
                  );
                })}
                
                {ewmaWeights.map((weight, i) => {
                  const x = padding.left + (i + 0.5) * (chartWidth / windowLength) + barWidth * 0.2;
                  const h = (weight / maxWeight) * chartHeight;
                  const y = padding.top + chartHeight - h;
                  
                  return (
                    <motion.rect
                      key={`ewma-${i}`}
                      x={x}
                      y={y}
                      width={barWidth}
                      height={h}
                      fill="#10b981"
                      stroke="white"
                      strokeWidth={1}
                      initial={{ height: 0, y: padding.top + chartHeight }}
                      animate={{ height: h, y }}
                      transition={{ duration: 0.5, delay: i * 0.02 }}
                    />
                  );
                })}

                <rect x={padding.left + 20} y={padding.top + 20} width={15} height={15} fill="#f97316" />
                <text x={padding.left + 40} y={padding.top + 32} className="text-xs fill-slate-700">MA</text>
                
                <rect x={padding.left + 20} y={padding.top + 45} width={15} height={15} fill="#10b981" />
                <text x={padding.left + 40} y={padding.top + 57} className="text-xs fill-slate-700">EWMA</text>
              </>
            )}

            <text x={padding.left + chartWidth / 2} y={height - 15} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
              时间滞后 (天) - 从最新数据向历史回溯
            </text>
            <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
              权重
            </text>

            {[0, 5, 10, 15, 20].filter(v => v < windowLength).map(v => (
              <g key={v}>
                <line
                  x1={padding.left + (v + 0.5) * (chartWidth / windowLength)}
                  y1={padding.top + chartHeight}
                  x2={padding.left + (v + 0.5) * (chartWidth / windowLength)}
                  y2={padding.top + chartHeight + 5}
                  stroke="#94a3b8"
                  strokeWidth={1}
                />
                <text
                  x={padding.left + (v + 0.5) * (chartWidth / windowLength)}
                  y={padding.top + chartHeight + 20}
                  textAnchor="middle"
                  className="text-xs fill-slate-600"
                >
                  {v}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setShowFormula(!showFormula)}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors"
          >
            {showFormula ? '隐藏公式' : '显示公式'}
          </button>
        </div>

        <AnimatePresence>
          {showFormula && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 bg-slate-50 rounded-xl p-5 border border-slate-200"
            >
              <h4 className="font-bold text-slate-800 mb-3">📐 权重计算公式</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h5 className="font-semibold text-orange-700 mb-2 text-sm">MA权重</h5>
                  <div className="text-xs text-slate-600 space-y-2">
                    <div className="font-mono bg-orange-50 p-2 rounded">w_i = 1/L</div>
                    <div>• 所有数据点权重相同</div>
                    <div>• L: 窗口长度</div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <h5 className="font-semibold text-green-700 mb-2 text-sm">EWMA权重</h5>
                  <div className="text-xs text-slate-600 space-y-2">
                    <div className="font-mono bg-green-50 p-2 rounded">w_i = (1-λ)λ^i / Σ(1-λ)λ^k</div>
                    <div>• λ: 衰减因子 (0 &lt; λ &lt; 1)</div>
                    <div>• 新数据权重高，旧数据权重指数衰减</div>
                    <div>• 半衰期: HL = ln(0.5) / ln(λ)</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200 mb-6">
          <h4 className="font-bold text-green-800 mb-4">🎯 核心差异与优势</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-orange-700 mb-3 text-sm">MA的问题</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>尾大不掉：</strong>陈旧数据权重过大</div>
                <div>• <strong>响应慢：</strong>窗口长时反应迟钝</div>
                <div>• <strong>边界效应：</strong>窗口边界数据突然进出</div>
                <div>• <strong>等权重：</strong>无法区分新旧数据重要性</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-green-700 mb-3 text-sm">EWMA的优势</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>指数衰减：</strong>新数据权重高，旧数据自然淡出</div>
                <div>• <strong>响应快：</strong>即使窗口长也能快速跟踪变化</div>
                <div>• <strong>平滑过渡：</strong>权重连续变化，无边界效应</div>
                <div>• <strong>参数灵活：</strong>通过λ调节响应速度</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span>📊</span>
              <span className="text-sm">半衰期 (HL)</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>当前HL = {halfLife.toFixed(1)} 天</div>
              <div>• 权重衰减一半的时间</div>
              <div>• λ越大，HL越长</div>
              <div>• 常用：λ=0.94 (HL≈11天)</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-300">
            <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
              <span>⚙️</span>
              <span className="text-sm">参数选择</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• λ=0.94: 快速响应（日度数据）</div>
              <div>• λ=0.97: 中等响应</div>
              <div>• λ=0.99: 缓慢响应（平滑优先）</div>
              <div>• 根据应用场景选择</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>🐍</span>
              <span className="text-sm">Python实现</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• df.rolling().mean()</div>
              <div>• df.ewm(alpha=1-λ).mean()</div>
              <div>• df.ewm(span=HL).mean()</div>
              <div>• pandas内置支持</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
          <div className="flex gap-3">
            <motion.span
              className="text-green-500 text-xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              💡
            </motion.span>
            <div>
              <div className="font-bold text-green-800 mb-2">EWMA解决的核心问题</div>
              <div className="text-xs text-green-700 space-y-1">
                <div>• <strong>"尾大不掉"：</strong>MA中陈旧数据权重过大，EWMA通过指数衰减自然淡出</div>
                <div>• <strong>响应速度：</strong>MA窗口长时反应慢，EWMA即使λ接近1也能快速响应</div>
                <div>• <strong>金融应用：</strong>GARCH模型、波动率预测、风险管理都依赖EWMA</div>
                <div>• <strong>贝叶斯视角：</strong>σₙ² = λσₙ₋₁² + (1-λ)rₙ₋₁²，先验+新数据的加权组合</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
