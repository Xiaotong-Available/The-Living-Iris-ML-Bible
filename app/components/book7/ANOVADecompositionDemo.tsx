'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface DataPoint {
  x: number;
  y: number;
}

export default function ANOVADecompositionDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [speed, setSpeed] = useState(1);
  
  // 示例数据
  const data: DataPoint[] = [
    { x: 1, y: 2.1 },
    { x: 2, y: 3.8 },
    { x: 3, y: 4.2 },
    { x: 4, y: 6.1 },
    { x: 5, y: 7.8 },
    { x: 6, y: 8.2 },
    { x: 7, y: 9.9 }
  ];

  // 计算统计量
  const n = data.length;
  const xMean = data.reduce((sum, p) => sum + p.x, 0) / n;
  const yMean = data.reduce((sum, p) => sum + p.y, 0) / n;
  
  // OLS线性回归
  const sumXY = data.reduce((sum, p) => sum + (p.x - xMean) * (p.y - yMean), 0);
  const sumX2 = data.reduce((sum, p) => sum + (p.x - xMean) ** 2, 0);
  const b1 = sumXY / sumX2;
  const b0 = yMean - b1 * xMean;
  
  const yPred = data.map(p => ({ x: p.x, y: b0 + b1 * p.x }));
  
  // 三个平方和
  const SST = data.reduce((sum, p) => sum + (p.y - yMean) ** 2, 0);
  const SSR = yPred.reduce((sum, p) => sum + (p.y - yMean) ** 2, 0);
  const SSE = data.reduce((sum, p, i) => sum + (p.y - yPred[i].y) ** 2, 0);
  const R2 = SSR / SST;
  
  // 动画步骤定义
  const totalSteps = 5 * n + 5; // 每个点5步 + 5个总结步骤
  
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && currentStep < totalSteps) {
      timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1000 / speed);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, speed, totalSteps]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  // 获取当前步骤信息
  const getStepInfo = () => {
    if (currentStep === 0) return { phase: 'intro', index: -1, desc: '准备分解方差' };
    if (currentStep <= n) return { phase: 'sst', index: currentStep - 1, desc: `计算总离差 (yᵢ - ȳ)²` };
    if (currentStep <= 2 * n) return { phase: 'ssr', index: currentStep - n - 1, desc: `计算回归离差 (ŷᵢ - ȳ)²` };
    if (currentStep <= 3 * n) return { phase: 'sse', index: currentStep - 2 * n - 1, desc: `计算残差 (yᵢ - ŷᵢ)²` };
    return { phase: 'summary', index: -1, desc: 'ANOVA分解完成' };
  };

  const stepInfo = getStepInfo();
  
  // SVG参数
  const padding = 40;
  const width = 600;
  const height = 400;
  const plotWidth = width - 2 * padding;
  const plotHeight = height - 2 * padding;
  
  const xScale = (x: number) => padding + ((x - 0.5) / 7.5) * plotWidth;
  const yScale = (y: number) => height - padding - ((y - 0) / 12) * plotHeight;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          📊 ANOVA方差分解动画
        </h3>
        <p className="text-blue-100 text-sm">
          逐步展示 SST = SSR + SSE 的分解过程
        </p>
      </div>

      <div className="p-6">
        {/* 控制面板 */}
        <div className="mb-6 bg-slate-50 rounded-xl p-4 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                {isPlaying ? '暂停' : '播放'}
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors flex items-center gap-2"
              >
                <RotateCcw size={18} />
                重置
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-600">速度:</span>
              {[0.5, 1, 2, 3].map(s => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-3 py-1 rounded ${
                    speed === s
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-700">
              <span className="font-semibold">当前步骤:</span> {currentStep} / {totalSteps}
            </div>
            <div className="text-sm text-blue-700 font-medium">
              {stepInfo.desc}
            </div>
          </div>

          {/* 进度条 */}
          <div className="mt-3 h-2 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3">数据与回归线</h4>
            <svg width={width} height={height} className="bg-white rounded border border-slate-200">
              {/* 网格 */}
              <defs>
                <pattern id="grid-anova" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width={width} height={height} fill="url(#grid-anova)" />

              {/* 坐标轴 */}
              <line x1={padding} y1={yScale(0)} x2={width - padding} y2={yScale(0)} stroke="#64748b" strokeWidth="2" />
              <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#64748b" strokeWidth="2" />

              {/* 均值线 */}
              {currentStep > 0 && (
                <motion.line
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  x1={padding}
                  y1={yScale(yMean)}
                  x2={width - padding}
                  y2={yScale(yMean)}
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              )}

              {/* 回归线 */}
              {currentStep > n && (
                <motion.line
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  x1={xScale(0.5)}
                  y1={yScale(b0 + b1 * 0.5)}
                  x2={xScale(7.5)}
                  y2={yScale(b0 + b1 * 7.5)}
                  stroke="#3b82f6"
                  strokeWidth="2"
                />
              )}

              {/* SST: 总离差 */}
              {stepInfo.phase === 'sst' && stepInfo.index >= 0 && (
                <motion.line
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  x1={xScale(data[stepInfo.index].x)}
                  y1={yScale(data[stepInfo.index].y)}
                  x2={xScale(data[stepInfo.index].x)}
                  y2={yScale(yMean)}
                  stroke="#ef4444"
                  strokeWidth="3"
                />
              )}

              {/* SSR: 回归离差 */}
              {stepInfo.phase === 'ssr' && stepInfo.index >= 0 && (
                <motion.line
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  x1={xScale(data[stepInfo.index].x)}
                  y1={yScale(yPred[stepInfo.index].y)}
                  x2={xScale(data[stepInfo.index].x)}
                  y2={yScale(yMean)}
                  stroke="#10b981"
                  strokeWidth="3"
                />
              )}

              {/* SSE: 残差 */}
              {stepInfo.phase === 'sse' && stepInfo.index >= 0 && (
                <motion.line
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  x1={xScale(data[stepInfo.index].x)}
                  y1={yScale(data[stepInfo.index].y)}
                  x2={xScale(data[stepInfo.index].x)}
                  y2={yScale(yPred[stepInfo.index].y)}
                  stroke="#a855f7"
                  strokeWidth="3"
                />
              )}

              {/* 数据点 */}
              {data.map((point, i) => (
                <motion.circle
                  key={i}
                  cx={xScale(point.x)}
                  cy={yScale(point.y)}
                  r={stepInfo.index === i ? 8 : 5}
                  fill={stepInfo.index === i ? '#ef4444' : '#1e293b'}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                />
              ))}

              {/* 预测点 */}
              {currentStep > n && yPred.map((point, i) => (
                <motion.circle
                  key={`pred-${i}`}
                  cx={xScale(point.x)}
                  cy={yScale(point.y)}
                  r={3}
                  fill="#3b82f6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                />
              ))}
            </svg>
          </div>

          {/* 统计量显示 */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-5 border-2 border-red-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-red-900">SST (总离差平方和)</span>
                {stepInfo.phase === 'sst' && <span className="text-xs bg-red-600 text-white px-2 py-1 rounded">计算中</span>}
              </div>
              <div className="text-3xl font-bold text-red-700">{SST.toFixed(3)}</div>
              <div className="text-xs text-red-600 mt-1">Σ(yᵢ - ȳ)²</div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-green-900">SSR (回归平方和)</span>
                {stepInfo.phase === 'ssr' && <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">计算中</span>}
              </div>
              <div className="text-3xl font-bold text-green-700">{SSR.toFixed(3)}</div>
              <div className="text-xs text-green-600 mt-1">Σ(ŷᵢ - ȳ)²</div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-5 border-2 border-purple-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-purple-900">SSE (残差平方和)</span>
                {stepInfo.phase === 'sse' && <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded">计算中</span>}
              </div>
              <div className="text-3xl font-bold text-purple-700">{SSE.toFixed(3)}</div>
              <div className="text-xs text-purple-600 mt-1">Σ(yᵢ - ŷᵢ)²</div>
            </div>

            {currentStep > 3 * n && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border-2 border-blue-300"
              >
                <div className="font-bold text-blue-900 mb-2">验证关系</div>
                <div className="text-sm space-y-1 text-blue-800">
                  <div>SST = {SST.toFixed(3)}</div>
                  <div>SSR + SSE = {(SSR + SSE).toFixed(3)}</div>
                  <div className="pt-2 border-t border-blue-200 font-semibold">
                    误差: {Math.abs(SST - (SSR + SSE)).toFixed(6)}
                  </div>
                  <div className="pt-2 mt-2 border-t border-blue-200">
                    <div className="font-semibold mb-1">R² = SSR/SST</div>
                    <div className="text-2xl font-bold text-blue-700">{R2.toFixed(4)}</div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* 图例说明 */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <span className="text-slate-700">总离差 (yᵢ - ȳ)</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span className="text-slate-700">回归离差 (ŷᵢ - ȳ)</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 rounded-full bg-purple-500"></div>
            <span className="text-slate-700">残差 (yᵢ - ŷᵢ)</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-0.5 bg-amber-500"></div>
            <span className="text-slate-700">均值线 ȳ</span>
          </div>
        </div>

        {/* 探索建议 */}
        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-1">探索建议</div>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• 观察每个数据点对三个平方和的贡献</li>
                <li>• 注意SSR和SSE如何组合成SST</li>
                <li>• 理解R²是SSR占SST的比例</li>
                <li>• 回归线越拟合数据，SSR越大，SSE越小</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
