'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

type ViewMode = 'decompose' | 'compare';

export default function DriftComparisonExplorer() {
  const [mu, setMu] = useState(0.5);
  const [sigma, setSigma] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>('decompose');
  const [numPaths, setNumPaths] = useState(50);

  const randomNormal = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  const numSteps = 200;
  const dt = 1;

  const driftPaths = useMemo(() => {
    const result: Array<{ drift: number[]; random: number[]; total: number[] }> = [];
    
    for (let p = 0; p < numPaths; p++) {
      const drift: number[] = [0];
      const random: number[] = [0];
      const total: number[] = [0];
      
      for (let i = 1; i <= numSteps; i++) {
        const driftStep = mu * dt;
        const randomStep = sigma * Math.sqrt(dt) * randomNormal();
        
        drift.push(drift[i - 1] + driftStep);
        random.push(random[i - 1] + randomStep);
        total.push(total[i - 1] + driftStep + randomStep);
      }
      
      result.push({ drift, random, total });
    }
    
    return result;
  }, [mu, sigma, numPaths]);

  const noDriftPaths = useMemo(() => {
    const result: number[][] = [];
    for (let p = 0; p < numPaths; p++) {
      const path: number[] = [0];
      for (let i = 1; i <= numSteps; i++) {
        const step = sigma * Math.sqrt(dt) * randomNormal();
        path.push(path[i - 1] + step);
      }
      result.push(path);
    }
    return result;
  }, [sigma, numPaths]);

  const width = viewMode === 'decompose' ? 900 : 1000;
  const height = viewMode === 'decompose' ? 600 : 400;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };

  const allValues = viewMode === 'decompose' 
    ? [...driftPaths.flatMap(p => [...p.drift, ...p.random, ...p.total])]
    : [...driftPaths.flatMap(p => p.total), ...noDriftPaths.flat()];
  const yMin = Math.min(...allValues) * 1.1;
  const yMax = Math.max(...allValues) * 1.1;

  const xScale = (t: number, chartWidth: number) => padding.left + (t / numSteps) * chartWidth;
  const yScale = (v: number, chartHeight: number) => padding.top + chartHeight / 2 - (v / (yMax - yMin)) * chartHeight;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              漂移布朗运动探索器
            </h3>
            <p className="text-orange-100 text-sm">
              理解"确定性趋势 + 随机波动"的叠加
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div>µ = {mu.toFixed(2)}</div>
              <div>σ = {sigma.toFixed(1)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setViewMode('decompose')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'decompose'
                ? 'bg-green-100 text-green-700 border-2 border-green-400'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            分解模式
          </button>
          <button
            onClick={() => setViewMode('compare')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'compare'
                ? 'bg-purple-100 text-purple-700 border-2 border-purple-400'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            对比模式
          </button>

          <div className="flex-1" />

          <button
            onClick={() => setMu(Math.abs(mu) * (mu >= 0 ? -1 : 1))}
            className="px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg text-sm font-medium"
          >
            µ 正负切换
          </button>
        </div>

        <div className="mb-6 grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                漂移率 µ = {mu.toFixed(2)}
              </label>
            </div>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.1"
              value={mu}
              onChange={(e) => setMu(parseFloat(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>-2.0</span>
              <span>0</span>
              <span>+2.0</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                波动率 σ = {sigma.toFixed(1)}
              </label>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.1"
              value={sigma}
              onChange={(e) => setSigma(parseFloat(e.target.value))}
              className="w-full h-2 bg-cyan-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5</span>
              <span>3.0</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-6">
          {viewMode === 'decompose' ? (
            <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
              <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
                漂移布朗运动分解：µt（绿）+ σB(t)（蓝）= X(t)（橙）
              </text>

              {[0, 1, 2].map((row) => {
                const chartHeight = (height - padding.top - padding.bottom - 80) / 3;
                const chartWidth = width - padding.left - padding.right;
                const offsetY = padding.top + row * (chartHeight + 40);
                
                let title = '';
                let color = '';
                let paths: number[][] = [];
                
                if (row === 0) {
                  title = '确定项：µt（历史进程）';
                  color = '#10b981';
                  paths = driftPaths.slice(0, 1).map(p => p.drift);
                } else if (row === 1) {
                  title = '随机项：σB(t)（生活细节）';
                  color = '#06b6d4';
                  paths = driftPaths.slice(0, 10).map(p => p.random);
                } else {
                  title = '叠加：µt + σB(t)（实际轨迹）';
                  color = '#f97316';
                  paths = driftPaths.slice(0, 10).map(p => p.total);
                }

                return (
                  <g key={row}>
                    <text x={padding.left} y={offsetY - 10} className="text-xs font-semibold fill-slate-700">
                      {title}
                    </text>
                    
                    <line x1={padding.left} y1={yScale(0, chartHeight) + (offsetY - padding.top)} x2={padding.left + chartWidth} y2={yScale(0, chartHeight) + (offsetY - padding.top)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="5,5" />
                    <line x1={padding.left} y1={offsetY} x2={padding.left} y2={offsetY + chartHeight} stroke="#94a3b8" strokeWidth={2} />
                    <line x1={padding.left} y1={offsetY + chartHeight} x2={padding.left + chartWidth} y2={offsetY + chartHeight} stroke="#94a3b8" strokeWidth={2} />

                    {paths.map((path, i) => (
                      <motion.path
                        key={i}
                        d={path.map((v, t) => `${t === 0 ? 'M' : 'L'} ${xScale(t, chartWidth)} ${yScale(v, chartHeight) + (offsetY - padding.top)}`).join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth={row === 0 ? 3 : 2}
                        opacity={row === 0 ? 1 : 0.4}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: row * 0.3 }}
                      />
                    ))}

                    {row < 2 && (
                      <line x1={xScale(numSteps / 2, chartWidth)} y1={offsetY + chartHeight + 10} x2={xScale(numSteps / 2, chartWidth)} y2={offsetY + chartHeight + 30} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#arrow)" strokeDasharray="3,3" />
                    )}
                  </g>
                );
              })}

              <defs>
                <marker id="arrow" markerWidth="10" markerHeight="10" refX="5" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L0,6 L9,3 z" fill="#94a3b8" />
                </marker>
              </defs>

              <text x={padding.left + (width - padding.left - padding.right) / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                时间 t
              </text>
            </svg>
          ) : (
            <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
              <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
                对比：无漂移（µ=0，蓝）vs 有漂移（µ={mu.toFixed(2)}，橙）
              </text>

              {[0, 1].map((col) => {
                const chartWidth = (width - padding.left - padding.right - 40) / 2;
                const chartHeight = height - padding.top - padding.bottom;
                const offsetX = padding.left + col * (chartWidth + 40);
                
                const title = col === 0 ? '无漂移 (µ = 0)' : `有漂移 (µ = ${mu.toFixed(2)})`;
                const paths = col === 0 ? noDriftPaths.slice(0, 20) : driftPaths.slice(0, 20).map(p => p.total);
                const color = col === 0 ? '#3b82f6' : '#f97316';

                return (
                  <g key={col}>
                    <text x={offsetX + chartWidth / 2} y={padding.top - 10} textAnchor="middle" className="text-xs font-semibold fill-slate-700">
                      {title}
                    </text>
                    
                    <rect x={offsetX} y={padding.top} width={chartWidth} height={chartHeight} fill="none" stroke="#e5e7eb" strokeWidth={1} />
                    <line x1={offsetX} y1={yScale(0, chartHeight)} x2={offsetX + chartWidth} y2={yScale(0, chartHeight)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="5,5" />

                    {paths.map((path, i) => (
                      <motion.path
                        key={i}
                        d={path.map((v, t) => `${t === 0 ? 'M' : 'L'} ${offsetX + (t / numSteps) * chartWidth} ${yScale(v, chartHeight)}`).join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth={1.5}
                        opacity={0.5}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1 }}
                      />
                    ))}
                  </g>
                );
              })}

              <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                时间 t
              </text>
            </svg>
          )}
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-200 mb-6">
          <h4 className="font-bold text-orange-800 mb-4">📐 漂移布朗运动公式</h4>
          <div className="bg-white rounded-xl p-4 mb-4">
            <div className="font-mono text-center text-lg mb-2">
              X(t) = µt + σB(t)
            </div>
            <div className="text-xs text-slate-600 text-center space-y-1">
              <div>其中 B(t) ~ N(0, t) 为标准布朗运动</div>
              <div>X(t) ~ N(µt, σ²t)</div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <div className="font-semibold text-green-700 mb-2">确定项 µt</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• <strong>µ &gt; 0：</strong>向上漂移（上升趋势）</div>
                <div>• <strong>µ &lt; 0：</strong>向下漂移（下降趋势）</div>
                <div>• <strong>µ = 0：</strong>无漂移</div>
                <div>• 类比：浩浩汤汤的历史进程</div>
              </div>
            </div>
            <div>
              <div className="font-semibold text-cyan-700 mb-2">随机项 σB(t)</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• σ 控制波动幅度</div>
                <div>• 标准差随√t增长</div>
                <div>• 代表不确定性、噪音</div>
                <div>• 类比：时时刻刻的生活细节</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>📈</span>
              <span className="text-sm">µ &gt; 0</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 长期向上趋势</div>
              <div>• 期望值E[X(t)] = µt</div>
              <div>• 短期可能下跌</div>
              <div>• 例：股市长期上涨</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-4 border-2 border-slate-300">
            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
              <span>⚖️</span>
              <span className="text-sm">µ = 0</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 无趋势，纯随机游走</div>
              <div>• E[X(t)] = 0</div>
              <div>• 对称分布</div>
              <div>• 例：公平赌博</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-4 border-2 border-red-300">
            <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
              <span>📉</span>
              <span className="text-sm">µ &lt; 0</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 长期向下趋势</div>
              <div>• E[X(t)] = µt &lt; 0</div>
              <div>• 短期可能上涨</div>
              <div>• 例：放射性衰变</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200">
          <div className="flex gap-3">
            <motion.span
              className="text-orange-500 text-xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              💡
            </motion.span>
            <div>
              <div className="font-bold text-orange-800 mb-2">核心洞察</div>
              <div className="text-xs text-orange-700 space-y-1">
                <div>• <strong>确定 + 随机：</strong>漂移布朗运动 = 确定的趋势（µt）+ 随机的波动（σB(t)）</div>
                <div>• <strong>长期vs短期：</strong>长期看趋势（µ主导），短期看波动（σ主导）</div>
                <div>• <strong>可控vs不可控：</strong>µ可预测，σB(t)不可预测但服从统计规律</div>
                <div>• <strong>应用：</strong>金融建模、物理布朗运动、信号处理中的趋势+噪音</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
