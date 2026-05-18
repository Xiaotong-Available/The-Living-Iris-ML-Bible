'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function RollingRegressionExplorer() {
  const [windowLength, setWindowLength] = useState(100);
  const [showCI, setShowCI] = useState(true);

  const { X, Y } = useMemo(() => {
    const n = 300;
    const x: number[] = [];
    const y: number[] = [];
    
    for (let i = 0; i < n; i++) {
      const xVal = i / n;
      x.push(xVal);
      
      let slope = 2.0;
      if (i > 100 && i < 200) {
        slope = 1.0;
      }
      
      const yVal = 0.01 + slope * xVal + (Math.random() - 0.5) * 0.05;
      y.push(yVal);
    }
    
    return { X: x, Y: y };
  }, []);

  const regression = useMemo(() => {
    const slopes: number[] = [];
    const intercepts: number[] = [];
    const upperCI_slope: number[] = [];
    const lowerCI_slope: number[] = [];
    const upperCI_intercept: number[] = [];
    const lowerCI_intercept: number[] = [];
    
    for (let i = windowLength - 1; i < X.length; i++) {
      const xWindow = X.slice(i - windowLength + 1, i + 1);
      const yWindow = Y.slice(i - windowLength + 1, i + 1);
      
      const n = xWindow.length;
      const meanX = xWindow.reduce((a, b) => a + b, 0) / n;
      const meanY = yWindow.reduce((a, b) => a + b, 0) / n;
      
      let sumXY = 0, sumX2 = 0, sumY2 = 0;
      for (let j = 0; j < n; j++) {
        sumXY += (xWindow[j] - meanX) * (yWindow[j] - meanY);
        sumX2 += (xWindow[j] - meanX) ** 2;
        sumY2 += (yWindow[j] - meanY) ** 2;
      }
      
      const slope = sumXY / sumX2;
      const intercept = meanY - slope * meanX;
      
      let sumResiduals2 = 0;
      for (let j = 0; j < n; j++) {
        const predicted = intercept + slope * xWindow[j];
        sumResiduals2 += (yWindow[j] - predicted) ** 2;
      }
      const mse = sumResiduals2 / (n - 2);
      const slopeStdErr = Math.sqrt(mse / sumX2);
      const interceptStdErr = Math.sqrt(mse * (1 / n + meanX ** 2 / sumX2));
      
      const tValue = 1.96;
      
      slopes.push(slope);
      intercepts.push(intercept);
      upperCI_slope.push(slope + tValue * slopeStdErr);
      lowerCI_slope.push(slope - tValue * slopeStdErr);
      upperCI_intercept.push(intercept + tValue * interceptStdErr);
      lowerCI_intercept.push(intercept - tValue * interceptStdErr);
    }
    
    return { slopes, intercepts, upperCI_slope, lowerCI_slope, upperCI_intercept, lowerCI_intercept };
  }, [X, Y, windowLength]);

  const width = 900;
  const height = 600;
  const padding = { top: 40, right: 40, bottom: 80, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = (height - padding.top - padding.bottom - 40) / 2;

  const yMinSlope = Math.min(...regression.slopes, ...regression.lowerCI_slope) * 0.9;
  const yMaxSlope = Math.max(...regression.slopes, ...regression.upperCI_slope) * 1.1;
  const yMinIntercept = Math.min(...regression.intercepts, ...regression.lowerCI_intercept) * 0.9;
  const yMaxIntercept = Math.max(...regression.intercepts, ...regression.upperCI_intercept) * 1.1;

  const xScale = (i: number) => padding.left + (i / (X.length - 1)) * chartWidth;
  const ySlopeScale = (v: number) => padding.top + chartHeight - ((v - yMinSlope) / (yMaxSlope - yMinSlope)) * chartHeight;
  const yInterceptScale = (v: number) => padding.top + chartHeight + 40 + chartHeight - ((v - yMinIntercept) / (yMaxIntercept - yMinIntercept)) * chartHeight;

  const ciPathSlope = useMemo(() => {
    const upperPath = regression.upperCI_slope.map((v, i) => {
      const x = xScale(windowLength - 1 + i);
      const y = ySlopeScale(v);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    const lowerPath = regression.lowerCI_slope.map((v, i) => {
      const x = xScale(windowLength - 1 + i);
      const y = ySlopeScale(v);
      return `${x} ${y}`;
    }).reverse().join(' L ');

    return `${upperPath} L ${lowerPath} Z`;
  }, [regression, windowLength]);

  const ciPathIntercept = useMemo(() => {
    const upperPath = regression.upperCI_intercept.map((v, i) => {
      const x = xScale(windowLength - 1 + i);
      const y = yInterceptScale(v);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    const lowerPath = regression.lowerCI_intercept.map((v, i) => {
      const x = xScale(windowLength - 1 + i);
      const y = yInterceptScale(v);
      return `${x} ${y}`;
    }).reverse().join(' L ');

    return `${upperPath} L ${lowerPath} Z`;
  }, [regression, windowLength]);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              移动回归系数
            </h3>
            <p className="text-indigo-100 text-sm">
              追踪回归关系的动态变化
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
            min="50"
            max="200"
            step="10"
            value={windowLength}
            onChange={(e) => setWindowLength(parseInt(e.target.value))}
            className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>50天</span>
            <span>200天</span>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showCI}
              onChange={(e) => setShowCI(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            显示95%置信区间
          </label>
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              移动OLS回归系数 (窗口长度 = {windowLength})
            </text>

            <text x={padding.left - 10} y={padding.top + chartHeight / 2} textAnchor="end" className="text-xs fill-indigo-600 font-medium">斜率 b₁</text>
            <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

            {showCI && (
              <motion.path
                d={ciPathSlope}
                fill="rgba(99, 102, 241, 0.15)"
                stroke="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            )}

            <motion.path
              d={regression.slopes.map((v, i) => 
                `${i === 0 ? 'M' : 'L'} ${xScale(windowLength - 1 + i)} ${ySlopeScale(v)}`
              ).join(' ')}
              fill="none"
              stroke="#6366f1"
              strokeWidth={2.5}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />

            {showCI && (
              <>
                <path
                  d={regression.upperCI_slope.map((v, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(windowLength - 1 + i)} ${ySlopeScale(v)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                  opacity={0.5}
                />
                <path
                  d={regression.lowerCI_slope.map((v, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(windowLength - 1 + i)} ${ySlopeScale(v)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                  opacity={0.5}
                />
              </>
            )}

            <text x={padding.left - 10} y={padding.top + chartHeight + 40 + chartHeight / 2} textAnchor="end" className="text-xs fill-purple-600 font-medium">截距 b₀</text>
            <line x1={padding.left} y1={padding.top + chartHeight + 40 + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight + 40 + chartHeight} stroke="#94a3b8" strokeWidth={2} />
            <line x1={padding.left} y1={padding.top + chartHeight + 40} x2={padding.left} y2={padding.top + chartHeight + 40 + chartHeight} stroke="#94a3b8" strokeWidth={2} />

            {showCI && (
              <motion.path
                d={ciPathIntercept}
                fill="rgba(168, 85, 247, 0.15)"
                stroke="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            )}

            <motion.path
              d={regression.intercepts.map((v, i) => 
                `${i === 0 ? 'M' : 'L'} ${xScale(windowLength - 1 + i)} ${yInterceptScale(v)}`
              ).join(' ')}
              fill="none"
              stroke="#a855f7"
              strokeWidth={2.5}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />

            {showCI && (
              <>
                <path
                  d={regression.upperCI_intercept.map((v, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(windowLength - 1 + i)} ${yInterceptScale(v)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                  opacity={0.5}
                />
                <path
                  d={regression.lowerCI_intercept.map((v, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(windowLength - 1 + i)} ${yInterceptScale(v)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                  opacity={0.5}
                />
              </>
            )}

            <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
              时间 (t)
            </text>
          </svg>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200 mb-6">
          <h4 className="font-bold text-indigo-800 mb-4">📊 移动回归原理</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-indigo-700 mb-3 text-sm">OLS线性回归</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div className="font-mono bg-indigo-50 p-2 rounded text-[10px]">
                  Y = b₀ + b₁X + ε
                </div>
                <div>• <strong>斜率 b₁：</strong>cov(X,Y) / var(X)</div>
                <div>• <strong>截距 b₀：</strong>mean(Y) - b₁ · mean(X)</div>
                <div>• <strong>置信区间：</strong>b ± t · SE(b)</div>
                <div>• <strong>Python：</strong>statsmodels.RollingOLS()</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-purple-700 mb-3 text-sm">应用场景</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>金融Beta：</strong>资产vs市场的动态Beta系数</div>
                <div>• <strong>对冲比率：</strong>套期保值比例随时间调整</div>
                <div>• <strong>经济关系：</strong>变量间关系的结构性变化</div>
                <div>• <strong>预测模型：</strong>自适应线性模型</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span>📈</span>
              <span className="text-sm">斜率 b₁ 的意义</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• X每增加1个单位</div>
              <div>• Y平均变化b₁个单位</div>
              <div>• b₁ &gt; 0: 正相关</div>
              <div>• b₁ &lt; 0: 负相关</div>
              <div>• b₁变化→关系变化</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-300">
            <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
              <span>📊</span>
              <span className="text-sm">置信区间</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 估计的不确定性</div>
              <div>• 95%置信区间</div>
              <div>• 区间宽→不确定性高</div>
              <div>• 窗口长→区间窄</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200">
          <div className="flex gap-3">
            <motion.span
              className="text-indigo-500 text-xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              💡
            </motion.span>
            <div>
              <div className="font-bold text-indigo-800 mb-2">移动回归的价值</div>
              <div className="text-xs text-indigo-700 space-y-1">
                <div>• <strong>动态Beta：</strong>资产的市场敏感度随时间变化，用于动态风险管理</div>
                <div>• <strong>结构突变：</strong>可检测经济关系的结构性变化（如金融危机）</div>
                <div>• <strong>自适应模型：</strong>预测模型参数根据最新数据自动调整</div>
                <div>• <strong>政策评估：</strong>政策效果（如货币政策对通胀的影响）随时间演变</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
