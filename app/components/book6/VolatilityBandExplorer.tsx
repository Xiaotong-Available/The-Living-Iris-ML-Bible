'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

type MethodType = 'ma' | 'ewma';

export default function VolatilityBandExplorer() {
  const [method, setMethod] = useState<MethodType>('ma');
  const [windowLength, setWindowLength] = useState(50);
  const [lambda, setLambda] = useState(0.94);
  const [showOutliers, setShowOutliers] = useState(true);

  const returns = useMemo(() => {
    const n = 300;
    const data: number[] = [];
    for (let i = 0; i < n; i++) {
      const r = (Math.random() - 0.5) * 0.04;
      if (i === 100 || i === 200) {
        data.push(r * 3);
      } else {
        data.push(r);
      }
    }
    return data;
  }, []);

  const maVolatility = useMemo(() => {
    const result: number[] = [];
    for (let i = windowLength - 1; i < returns.length; i++) {
      const window = returns.slice(i - windowLength + 1, i + 1);
      const mean = window.reduce((a, b) => a + b, 0) / window.length;
      const variance = window.reduce((a, b) => a + (b - mean) ** 2, 0) / window.length;
      result.push(Math.sqrt(variance));
    }
    return result;
  }, [returns, windowLength]);

  const ewmaVolatility = useMemo(() => {
    const result: number[] = [];
    let sigma2 = 0.001;
    
    for (let i = 0; i < returns.length; i++) {
      if (i > 0) {
        sigma2 = lambda * sigma2 + (1 - lambda) * returns[i - 1] ** 2;
      }
      result.push(Math.sqrt(sigma2));
    }
    
    return result.slice(windowLength - 1);
  }, [returns, lambda, windowLength]);

  const volatility = method === 'ma' ? maVolatility : ewmaVolatility;

  const outliers = useMemo(() => {
    const outlierIndices: number[] = [];
    for (let i = 0; i < volatility.length; i++) {
      const returnIdx = i + windowLength - 1;
      const ret = returns[returnIdx];
      const vol = volatility[i];
      if (Math.abs(ret) > 2 * vol) {
        outlierIndices.push(returnIdx);
      }
    }
    return outlierIndices;
  }, [returns, volatility, windowLength]);

  const width = 900;
  const height = 400;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const yMin = Math.min(...returns) * 1.2;
  const yMax = Math.max(...returns) * 1.2;

  const xScale = (i: number) => padding.left + (i / (returns.length - 1)) * chartWidth;
  const yScale = (v: number) => padding.top + chartHeight / 2 - (v / (yMax - yMin)) * chartHeight;

  const upperBand = volatility.map(v => 2 * v);
  const lowerBand = volatility.map(v => -2 * v);

  const bandPath = useMemo(() => {
    const upperPath = upperBand.map((v, i) => {
      const x = xScale(i + windowLength - 1);
      const y = yScale(v);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    const lowerPath = lowerBand.map((v, i) => {
      const x = xScale(i + windowLength - 1);
      const y = yScale(v);
      return `${x} ${y}`;
    }).reverse().join(' L ');

    return `${upperPath} L ${lowerPath} Z`;
  }, [upperBand, lowerBand, windowLength]);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-red-200 overflow-hidden">
      <div className="bg-gradient-to-r from-red-500 to-orange-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              ±2σ 波动率带
            </h3>
            <p className="text-red-100 text-sm">
              异常值检测与波动率监控
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">{method === 'ma' ? 'MA' : 'EWMA'}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setMethod('ma')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              method === 'ma'
                ? 'bg-orange-100 text-orange-700 border-2 border-orange-400'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            MA方法
          </button>
          <button
            onClick={() => setMethod('ewma')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              method === 'ewma'
                ? 'bg-green-100 text-green-700 border-2 border-green-400'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            EWMA方法
          </button>

          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer ml-auto">
            <input
              type="checkbox"
              checked={showOutliers}
              onChange={(e) => setShowOutliers(e.target.checked)}
              className="w-4 h-4 text-red-600 rounded"
            />
            标注异常值
          </label>
        </div>

        <div className="mb-6 grid md:grid-cols-2 gap-6">
          {method === 'ma' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-700">
                  窗口长度 L = {windowLength}
                </label>
              </div>
              <input
                type="range"
                min="20"
                max="250"
                step="10"
                value={windowLength}
                onChange={(e) => setWindowLength(parseInt(e.target.value))}
                className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>20天</span>
                <span>250天</span>
              </div>
            </div>
          )}

          {method === 'ewma' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-700">
                  衰减因子 λ = {lambda.toFixed(2)}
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
                <span>0.90</span>
                <span>0.99</span>
              </div>
            </div>
          )}

          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-4 border border-red-200">
            <h5 className="font-semibold text-red-700 mb-2 text-sm">异常值统计</h5>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-2xl font-bold text-red-600">{outliers.length}</div>
                <div className="text-xs text-slate-600">超出±2σ的点</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {((outliers.length / returns.length) * 100).toFixed(1)}%
                </div>
                <div className="text-xs text-slate-600">异常比例</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              日收益率 ±2σ 波动率带 ({method === 'ma' ? 'MA' : 'EWMA'})
            </text>

            <line x1={padding.left} y1={yScale(0)} x2={padding.left + chartWidth} y2={yScale(0)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="5,5" />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

            <defs>
              <clipPath id="chart-clip">
                <rect x={padding.left} y={padding.top} width={chartWidth} height={chartHeight} />
              </clipPath>
            </defs>

            <motion.path
              d={bandPath}
              fill="rgba(239, 68, 68, 0.15)"
              stroke="none"
              clipPath="url(#chart-clip)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />

            <path
              d={upperBand.map((v, i) => {
                const x = xScale(i + windowLength - 1);
                const y = yScale(v);
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              fill="none"
              stroke="#ef4444"
              strokeWidth={2}
              strokeDasharray="3,3"
              clipPath="url(#chart-clip)"
            />

            <path
              d={lowerBand.map((v, i) => {
                const x = xScale(i + windowLength - 1);
                const y = yScale(v);
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              fill="none"
              stroke="#ef4444"
              strokeWidth={2}
              strokeDasharray="3,3"
              clipPath="url(#chart-clip)"
            />

            {returns.map((r, i) => (
              <circle
                key={i}
                cx={xScale(i)}
                cy={yScale(r)}
                r={showOutliers && outliers.includes(i) ? 4 : 1.5}
                fill={showOutliers && outliers.includes(i) ? '#dc2626' : '#64748b'}
                opacity={showOutliers && outliers.includes(i) ? 1 : 0.5}
              />
            ))}

            {showOutliers && outliers.map((idx, i) => (
              <motion.circle
                key={`outlier-${i}`}
                cx={xScale(idx)}
                cy={yScale(returns[idx])}
                r={6}
                fill="none"
                stroke="#dc2626"
                strokeWidth={2}
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}

            <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
              时间 (t)
            </text>
            <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
              日收益率
            </text>

            <g transform={`translate(${padding.left + chartWidth - 150}, ${padding.top + 20})`}>
              <rect x={0} y={0} width={140} height={80} fill="white" stroke="#e5e7eb" strokeWidth={1} rx={5} />
              <text x={10} y={18} className="text-xs font-bold fill-slate-700">图例</text>
              <line x1={10} y1={30} x2={30} y2={30} stroke="#64748b" strokeWidth={2} />
              <text x={35} y={34} className="text-[10px] fill-slate-600">收益率</text>
              <line x1={10} y1={48} x2={30} y2={48} stroke="#ef4444" strokeWidth={2} strokeDasharray="3,3" />
              <text x={35} y={52} className="text-[10px] fill-slate-600">±2σ带</text>
              <circle cx={20} cy={65} r={4} fill="#dc2626" />
              <text x={35} y={69} className="text-[10px] fill-slate-600">异常值</text>
            </g>
          </svg>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-200 mb-6">
          <h4 className="font-bold text-red-800 mb-4">📊 ±2σ 波动率带原理</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-red-700 mb-3 text-sm">波动率计算</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>MA波动率：</strong>√[Σ(rᵢ - μ)² / L]</div>
                <div>• <strong>EWMA波动率：</strong>σₙ² = λσₙ₋₁² + (1-λ)rₙ₋₁²</div>
                <div>• <strong>上轨：</strong>+2σ（期望值 + 2倍标准差）</div>
                <div>• <strong>下轨：</strong>-2σ（期望值 - 2倍标准差）</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-orange-700 mb-3 text-sm">应用场景</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>异常检测：</strong>超出±2σ的点可能是异常值</div>
                <div>• <strong>风险管理：</strong>监控市场波动率变化</div>
                <div>• <strong>交易信号：</strong>布林带技术指标</div>
                <div>• <strong>正态假设：</strong>95.4%数据应在±2σ内</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span>📈</span>
              <span className="text-sm">MA波动率带</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 窗口长→带宽平滑</div>
              <div>• 响应较慢</div>
              <div>• 计算简单</div>
              <div>• 适合稳定市场</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>📉</span>
              <span className="text-sm">EWMA波动率带</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 响应快速</div>
              <div>• 捕捉波动变化</div>
              <div>• 权重指数衰减</div>
              <div>• 适合动态市场</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-300">
            <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
              <span>⚠️</span>
              <span className="text-sm">注意事项</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 并非所有异常都是错误</div>
              <div>• 需结合领域知识</div>
              <div>• 可调节σ倍数（1.5σ, 3σ）</div>
              <div>• 假阳性vs假阴性权衡</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-4 border border-red-200">
          <div className="flex gap-3">
            <motion.span
              className="text-red-500 text-xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              💡
            </motion.span>
            <div>
              <div className="font-bold text-red-800 mb-2">为什么是±2σ？</div>
              <div className="text-xs text-red-700 space-y-1">
                <div>• <strong>正态分布：</strong>如果数据服从正态分布，约95.4%的数据落在±2σ内</div>
                <div>• <strong>异常检测：</strong>超出±2σ的点只有约4.6%，可视为潜在异常</div>
                <div>• <strong>灵活调节：</strong>±1.5σ（更敏感）、±3σ（更保守）根据场景选择</div>
                <div>• <strong>金融应用：</strong>VaR（Value at Risk）风险度量，GARCH波动率建模</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
