'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function GBMStockSimulator() {
  const [muAnnual, setMuAnnual] = useState(0.15);
  const [sigmaAnnual, setSigmaAnnual] = useState(0.25);
  const [numDays, setNumDays] = useState(50);
  const [numPaths, setNumPaths] = useState(100);
  const [S0] = useState(100);
  const [showConfidence, setShowConfidence] = useState(true);

  const randomNormal = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  const simulatePaths = useMemo(() => {
    const dt = 1 / 252;
    const result: number[][] = [];

    for (let p = 0; p < numPaths; p++) {
      const path: number[] = [S0];
      for (let i = 1; i <= numDays; i++) {
        const epsilon = randomNormal();
        const logReturn = (muAnnual - 0.5 * sigmaAnnual ** 2) * dt + sigmaAnnual * Math.sqrt(dt) * epsilon;
        path.push(path[i - 1] * Math.exp(logReturn));
      }
      result.push(path);
    }

    return result;
  }, [muAnnual, sigmaAnnual, numDays, numPaths, S0]);

  const finalPrices = useMemo(() => {
    return simulatePaths.map(p => p[numDays]).sort((a, b) => a - b);
  }, [simulatePaths, numDays]);

  const meanPath = useMemo(() => {
    const mean: number[] = [];
    for (let t = 0; t <= numDays; t++) {
      const sum = simulatePaths.reduce((acc, path) => acc + path[t], 0);
      mean.push(sum / numPaths);
    }
    return mean;
  }, [simulatePaths, numDays, numPaths]);

  const expectedPrice = S0 * Math.exp(muAnnual * (numDays / 252));
  const percentile5 = finalPrices[Math.floor(finalPrices.length * 0.05)];
  const percentile95 = finalPrices[Math.floor(finalPrices.length * 0.95)];
  const median = finalPrices[Math.floor(finalPrices.length * 0.5)];

  const width = 1000;
  const height = 450;
  const padding = { top: 40, right: 180, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const allPrices = simulatePaths.flat();
  const yMin = Math.min(...allPrices) * 0.95;
  const yMax = Math.max(...allPrices) * 1.05;

  const xScale = (day: number) => padding.left + (day / numDays) * chartWidth;
  const yScale = (price: number) => padding.top + chartHeight - ((price - yMin) / (yMax - yMin)) * chartHeight;

  const histogramBins = 30;
  const histogram = useMemo(() => {
    const binWidth = (yMax - yMin) / histogramBins;
    const bins = new Array(histogramBins).fill(0);
    
    finalPrices.forEach(price => {
      const bin = Math.min(Math.floor((price - yMin) / binWidth), histogramBins - 1);
      bins[bin]++;
    });

    return bins.map((count, i) => ({
      y: yMin + (i + 0.5) * binWidth,
      count: count
    }));
  }, [finalPrices, yMin, yMax, histogramBins]);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              几何布朗运动股价模拟器
            </h3>
            <p className="text-purple-100 text-sm">
              蒙特卡洛模拟未来股价分布
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div>初始价格: ${S0}</div>
              <div>路径数: {numPaths}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 grid md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                年化收益率 µ = {(muAnnual * 100).toFixed(1)}%
              </label>
            </div>
            <input
              type="range"
              min="0"
              max="0.5"
              step="0.01"
              value={muAnnual}
              onChange={(e) => setMuAnnual(parseFloat(e.target.value))}
              className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0%</span>
              <span>50%</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                年化波动率 σ = {(sigmaAnnual * 100).toFixed(1)}%
              </label>
            </div>
            <input
              type="range"
              min="0.1"
              max="0.6"
              step="0.01"
              value={sigmaAnnual}
              onChange={(e) => setSigmaAnnual(parseFloat(e.target.value))}
              className="w-full h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>10%</span>
              <span>60%</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                模拟天数: {numDays}天
              </label>
            </div>
            <input
              type="range"
              min="30"
              max="252"
              step="10"
              value={numDays}
              onChange={(e) => setNumDays(parseInt(e.target.value))}
              className="w-full h-2 bg-cyan-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>30</span>
              <span>252</span>
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showConfidence}
              onChange={(e) => setShowConfidence(e.target.checked)}
              className="w-4 h-4 accent-purple-500"
            />
            显示90%置信区间
          </label>
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-gradient-to-br from-white to-slate-50">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              几何布朗运动股价模拟 (µ = {(muAnnual * 100).toFixed(1)}%, σ = {(sigmaAnnual * 100).toFixed(1)}%, {numDays}天)
            </text>

            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
            <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

            {[S0, S0 * 0.8, S0 * 1.2, S0 * 1.4].map((price, i) => (
              <g key={i}>
                <line x1={padding.left - 5} y1={yScale(price)} x2={padding.left + chartWidth} y2={yScale(price)} stroke="#e5e7eb" strokeWidth={1} strokeDasharray="3,3" />
                <text x={padding.left - 10} y={yScale(price) + 4} textAnchor="end" className="text-xs fill-slate-600">
                  ${price.toFixed(0)}
                </text>
              </g>
            ))}

            {showConfidence && (
              <>
                <line x1={xScale(numDays)} y1={yScale(percentile5)} x2={xScale(numDays)} y2={yScale(percentile95)} stroke="#10b981" strokeWidth={3} opacity={0.6} />
                <circle cx={xScale(numDays)} cy={yScale(percentile5)} r={4} fill="#10b981" />
                <circle cx={xScale(numDays)} cy={yScale(percentile95)} r={4} fill="#10b981" />
                <text x={xScale(numDays) + 10} y={yScale(percentile95) - 5} className="text-xs fill-green-700 font-semibold">
                  95%: ${percentile95.toFixed(1)}
                </text>
                <text x={xScale(numDays) + 10} y={yScale(percentile5) + 15} className="text-xs fill-green-700 font-semibold">
                  5%: ${percentile5.toFixed(1)}
                </text>
              </>
            )}

            {simulatePaths.slice(0, Math.min(numPaths, 100)).map((path, i) => (
              <motion.path
                key={i}
                d={path.map((price, day) => `${day === 0 ? 'M' : 'L'} ${xScale(day)} ${yScale(price)}`).join(' ')}
                fill="none"
                stroke={`hsl(${270 + (i / numPaths) * 60}, 70%, 60%)`}
                strokeWidth={1}
                opacity={0.2}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: i * 0.005 }}
              />
            ))}

            <motion.path
              d={meanPath.map((price, day) => `${day === 0 ? 'M' : 'L'} ${xScale(day)} ${yScale(price)}`).join(' ')}
              fill="none"
              stroke="#ef4444"
              strokeWidth={3}
              strokeDasharray="8,4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2 }}
            />

            <motion.path
              d={Array.from({ length: numDays + 1 }, (_, day) => {
                const expectedValue = S0 * Math.exp(muAnnual * (day / 252));
                return `${day === 0 ? 'M' : 'L'} ${xScale(day)} ${yScale(expectedValue)}`;
              }).join(' ')}
              fill="none"
              stroke="#3b82f6"
              strokeWidth={2}
              strokeDasharray="5,5"
              opacity={0.8}
            />

            <circle cx={xScale(0)} cy={yScale(S0)} r={6} fill="#8b5cf6" stroke="white" strokeWidth={2} />

            <g transform={`translate(${padding.left + chartWidth + 10}, 0)`}>
              {histogram.map((d, i) => (
                <motion.rect
                  key={i}
                  x={0}
                  y={yScale(d.y) - 2}
                  width={Math.min(d.count * 1.5, 150)}
                  height={4}
                  fill="#a855f7"
                  opacity={0.6}
                  initial={{ width: 0 }}
                  animate={{ width: Math.min(d.count * 1.5, 150) }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              ))}
              <text x={5} y={padding.top - 10} className="text-xs fill-slate-600 font-semibold">
                未来分布
              </text>
            </g>

            <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
              交易日
            </text>
            <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
              股价 ($)
            </text>

            <g transform={`translate(${padding.left + 10}, ${padding.top + 10})`}>
              <rect x={0} y={0} width={160} height={75} fill="white" fillOpacity={0.95} stroke="#cbd5e1" strokeWidth={1} rx={4} />
              <text x={8} y={18} className="text-xs fill-slate-700 font-semibold">图例</text>
              <line x1={8} y1={30} x2={28} y2={30} stroke="#a855f7" strokeWidth={1} opacity={0.3} />
              <text x={35} y={34} className="text-xs fill-slate-600">单条路径</text>
              <line x1={8} y1={45} x2={28} y2={45} stroke="#ef4444" strokeWidth={3} strokeDasharray="8,4" />
              <text x={35} y={49} className="text-xs fill-slate-600">模拟均值</text>
              <line x1={8} y1={60} x2={28} y2={60} stroke="#3b82f6" strokeWidth={2} strokeDasharray="5,5" />
              <text x={35} y={64} className="text-xs fill-slate-600">理论期望</text>
            </g>
          </svg>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <motion.div
            className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200"
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-xs text-slate-600 mb-1">理论期望价格</div>
            <div className="text-2xl font-bold text-blue-600">
              ${expectedPrice.toFixed(2)}
            </div>
            <div className="text-xs text-slate-500 mt-1">E[S(T)] = S₀e^(µT)</div>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-4 border border-red-200"
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-xs text-slate-600 mb-1">模拟均值</div>
            <div className="text-2xl font-bold text-red-600">
              ${meanPath[numDays].toFixed(2)}
            </div>
            <div className="text-xs text-slate-500 mt-1">平均模拟结果</div>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200"
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-xs text-slate-600 mb-1">中位数</div>
            <div className="text-2xl font-bold text-green-600">
              ${median.toFixed(2)}
            </div>
            <div className="text-xs text-slate-500 mt-1">50%分位数</div>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200"
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-xs text-slate-600 mb-1">90%置信区间</div>
            <div className="text-lg font-bold text-purple-600">
              ${percentile5.toFixed(1)} - ${percentile95.toFixed(1)}
            </div>
            <div className="text-xs text-slate-500 mt-1">5% - 95%</div>
          </motion.div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200 mb-6">
          <h4 className="font-bold text-purple-800 mb-4">🎲 几何布朗运动公式</h4>
          <div className="bg-white rounded-xl p-4 mb-4">
            <div className="font-mono text-center text-lg mb-2">
              dS<sub>t</sub> = µS<sub>t</sub>dt + σS<sub>t</sub>dB<sub>t</sub>
            </div>
            <div className="text-xs text-slate-600 text-center mb-3">
              解析解：S(t) = S₀ exp((µ - σ²/2)t + σB(t))
            </div>
            <div className="font-mono text-center text-sm mb-2">
              离散形式：ln(S<sub>t+Δt</sub>) - ln(S<sub>t</sub>) = (µ - σ²/2)Δt + σ√Δt · ε
            </div>
            <div className="text-xs text-slate-600 text-center">
              其中 ε ~ N(0, 1)，Δt = 1/252（每个交易日）
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <div className="font-semibold text-purple-700 mb-2">关键性质</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 股价S(t) &gt; 0（不会为负）</div>
                <div>• ln(S(t))服从正态分布</div>
                <div>• 收益率服从正态分布</div>
                <div>• 期望值E[S(t)] = S₀e^(µt)</div>
              </div>
            </div>
            <div>
              <div className="font-semibold text-pink-700 mb-2">应用场景</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 期权定价（Black-Scholes）</div>
                <div>• 风险管理（VaR）</div>
                <div>• 投资组合模拟</div>
                <div>• 蒙特卡洛期权定价</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-4 border border-red-200">
          <div className="flex gap-3">
            <span className="text-red-500 text-xl">⚠️</span>
            <div>
              <div className="font-bold text-red-800 mb-2">模型局限性</div>
              <div className="text-xs text-red-700 space-y-1">
                <div>• <strong>历史数据：</strong>参数估计基于历史，未必代表未来</div>
                <div>• <strong>正态假设：</strong>实际收益率分布有"厚尾"（黑天鹅事件）</div>
                <div>• <strong>恒定波动率：</strong>实际市场波动率随时间变化（考虑GARCH模型）</div>
                <div>• <strong>独立增量：</strong>实际股价可能存在自相关和跳跃</div>
                <div>• <strong>建议：</strong>结合其他风险管理工具，不可过度依赖模型</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
