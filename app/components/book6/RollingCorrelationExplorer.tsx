'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function RollingCorrelationExplorer() {
  const [windowLength, setWindowLength] = useState(100);
  const [showPairwise, setShowPairwise] = useState(false);

  const generateTimeSeries = (n: number, volatility: number, trend: number = 0) => {
    const data: number[] = [];
    let value = 100;
    for (let i = 0; i < n; i++) {
      value += (Math.random() - 0.5) * volatility + trend;
      data.push(value);
    }
    return data;
  };

  const { series1, series2 } = useMemo(() => {
    const s1 = generateTimeSeries(300, 5, 0.1);
    const s2 = s1.map((v, i) => v * 0.7 + generateTimeSeries(1, 3)[0]);
    return { series1: s1, series2: s2 };
  }, []);

  const rollingCorrelation = useMemo(() => {
    const result: number[] = [];
    for (let i = windowLength - 1; i < series1.length; i++) {
      const window1 = series1.slice(i - windowLength + 1, i + 1);
      const window2 = series2.slice(i - windowLength + 1, i + 1);
      
      const mean1 = window1.reduce((a, b) => a + b, 0) / window1.length;
      const mean2 = window2.reduce((a, b) => a + b, 0) / window2.length;
      
      let cov = 0, var1 = 0, var2 = 0;
      for (let j = 0; j < window1.length; j++) {
        const d1 = window1[j] - mean1;
        const d2 = window2[j] - mean2;
        cov += d1 * d2;
        var1 += d1 * d1;
        var2 += d2 * d2;
      }
      
      const corr = cov / Math.sqrt(var1 * var2);
      result.push(corr);
    }
    return result;
  }, [series1, series2, windowLength]);

  const width = 900;
  const height = showPairwise ? 600 : 400;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = showPairwise ? (height - padding.top - padding.bottom - 80) / 2 : height - padding.top - padding.bottom;

  const yMin1 = Math.min(...series1) * 0.98;
  const yMax1 = Math.max(...series1) * 1.02;
  const yMin2 = Math.min(...series2) * 0.98;
  const yMax2 = Math.max(...series2) * 1.02;

  const xScale = (i: number) => padding.left + (i / (series1.length - 1)) * chartWidth;
  const yScale1 = (v: number) => padding.top + chartHeight - ((v - yMin1) / (yMax1 - yMin1)) * chartHeight;
  const yScale2 = (v: number) => padding.top + chartHeight - ((v - yMin2) / (yMax2 - yMin2)) * chartHeight;
  const corrScale = (v: number) => padding.top + chartHeight - ((v + 1) / 2) * chartHeight;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              移动相关性
            </h3>
            <p className="text-purple-100 text-sm">
              追踪两个时间序列间的动态关系
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">L = {windowLength}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-700">
              窗口长度 L = {windowLength}
            </label>
          </div>
          <input
            type="range"
            min="20"
            max="200"
            step="10"
            value={windowLength}
            onChange={(e) => setWindowLength(parseInt(e.target.value))}
            className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>20天</span>
            <span>200天</span>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showPairwise}
              onChange={(e) => setShowPairwise(e.target.checked)}
              className="w-4 h-4 text-purple-600 rounded"
            />
            显示原始序列
          </label>
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              移动相关性系数 (窗口长度 = {windowLength})
            </text>

            {showPairwise && (
              <>
                <text x={padding.left - 10} y={padding.top + chartHeight / 2} textAnchor="end" className="text-xs fill-blue-600 font-medium">序列1</text>
                <text x={padding.left - 10} y={padding.top + chartHeight + 100} textAnchor="end" className="text-xs fill-green-600 font-medium">序列2</text>

                <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={1} />
                <path
                  d={series1.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale1(v)}`).join(' ')}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth={1.5}
                  opacity={0.7}
                />

                <line x1={padding.left} y1={padding.top + chartHeight + 100} x2={padding.left + chartWidth} y2={padding.top + chartHeight + 100} stroke="#94a3b8" strokeWidth={1} />
                <path
                  d={series2.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale2(v) + 100}`).join(' ')}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth={1.5}
                  opacity={0.7}
                />

                <line x1={padding.left} y1={padding.top + chartHeight * 2 + 150} x2={padding.left + chartWidth} y2={padding.top + chartHeight * 2 + 150} stroke="#94a3b8" strokeWidth={2} />
                <line x1={padding.left} y1={padding.top + chartHeight * 2 + 100} x2={padding.left} y2={padding.top + chartHeight * 2 + 150} stroke="#94a3b8" strokeWidth={2} />

                <line x1={padding.left} y1={padding.top + chartHeight * 2 + 125} x2={padding.left + chartWidth} y2={padding.top + chartHeight * 2 + 125} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="5,5" />
                
                <text x={padding.left - 10} y={padding.top + chartHeight * 2 + 105} textAnchor="end" className="text-[10px] fill-slate-600">1.0</text>
                <text x={padding.left - 10} y={padding.top + chartHeight * 2 + 128} textAnchor="end" className="text-[10px] fill-slate-600">0.0</text>
                <text x={padding.left - 10} y={padding.top + chartHeight * 2 + 150} textAnchor="end" className="text-[10px] fill-slate-600">-1.0</text>

                <motion.path
                  d={rollingCorrelation.map((v, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(windowLength - 1 + i)} ${padding.top + chartHeight * 2 + 125 - v * (chartHeight / 4)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth={2.5}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1 }}
                />
              </>
            )}

            {!showPairwise && (
              <>
                <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
                <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

                <line x1={padding.left} y1={corrScale(0)} x2={padding.left + chartWidth} y2={corrScale(0)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="5,5" />
                
                {[-1, -0.5, 0, 0.5, 1].map(v => (
                  <g key={v}>
                    <line x1={padding.left - 5} y1={corrScale(v)} x2={padding.left} y2={corrScale(v)} stroke="#94a3b8" strokeWidth={1} />
                    <text x={padding.left - 10} y={corrScale(v) + 4} textAnchor="end" className="text-xs fill-slate-600">{v.toFixed(1)}</text>
                  </g>
                ))}

                <motion.path
                  d={rollingCorrelation.map((v, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(windowLength - 1 + i)} ${corrScale(v)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1 }}
                />

                {rollingCorrelation.map((v, i) => {
                  if (i % 20 === 0) {
                    return (
                      <circle
                        key={i}
                        cx={xScale(windowLength - 1 + i)}
                        cy={corrScale(v)}
                        r={3}
                        fill="#8b5cf6"
                        stroke="white"
                        strokeWidth={1.5}
                      />
                    );
                  }
                  return null;
                })}
              </>
            )}

            <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
              时间 (t)
            </text>
            <text x={15} y={showPairwise ? height / 2 : padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${showPairwise ? height / 2 : padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
              相关系数 ρ
            </text>
          </svg>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200 mb-6">
          <h4 className="font-bold text-purple-800 mb-4">📊 移动相关性原理</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-purple-700 mb-3 text-sm">计算公式</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div className="font-mono bg-purple-50 p-2 rounded text-[10px]">
                  ρ(t) = cov(X,Y) / (σ_X · σ_Y)
                </div>
                <div>• <strong>协方差：</strong>cov(X,Y) = E[(X-μ_X)(Y-μ_Y)]</div>
                <div>• <strong>标准差：</strong>σ_X, σ_Y 各序列标准差</div>
                <div>• <strong>窗口内计算：</strong>每个时间点用窗口内数据</div>
                <div>• <strong>取值范围：</strong>ρ ∈ [-1, 1]</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-pink-700 mb-3 text-sm">应用场景</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>资产配对交易：</strong>监控股票间相关性变化</div>
                <div>• <strong>风险管理：</strong>动态对冲策略</div>
                <div>• <strong>宏观经济：</strong>经济指标间关系演变</div>
                <div>• <strong>多元分析：</strong>变量间动态依赖结构</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span>🔵</span>
              <span className="text-sm">正相关 (ρ &gt; 0)</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 两序列同向变化</div>
              <div>• ρ越接近1，关系越强</div>
              <div>• 适合分散化投资</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-4 border-2 border-slate-300">
            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
              <span>⚪</span>
              <span className="text-sm">无关 (ρ ≈ 0)</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 两序列独立变化</div>
              <div>• 无线性关系</div>
              <div>• 风险独立</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-4 border-2 border-red-300">
            <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
              <span>🔴</span>
              <span className="text-sm">负相关 (ρ &lt; 0)</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 两序列反向变化</div>
              <div>• ρ越接近-1，反向越强</div>
              <div>• 对冲策略基础</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
          <div className="flex gap-3">
            <motion.span
              className="text-purple-500 text-xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              💡
            </motion.span>
            <div>
              <div className="font-bold text-purple-800 mb-2">为什么相关性会随时间变化？</div>
              <div className="text-xs text-purple-700 space-y-1">
                <div>• <strong>市场环境：</strong>牛市vs熊市，相关性结构不同</div>
                <div>• <strong>危机传染：</strong>金融危机时，相关性趋于1（同涨同跌）</div>
                <div>• <strong>政策影响：</strong>货币政策、贸易政策改变变量关系</div>
                <div>• <strong>Python实现：</strong>df.rolling(window).corr() 计算移动相关性</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
