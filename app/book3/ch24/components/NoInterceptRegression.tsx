'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
}

export default function NoInterceptRegression() {
  const [slopeParam, setSlopeParam] = useState(0.55);
  const [showResiduals, setShowResiduals] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);

  // 真实数据点（鸡和兔子数量）
  const dataPoints: DataPoint[] = [
    { x: 32, y: 22 }, { x: 110, y: 53 }, { x: 71, y: 39 },
    { x: 79, y: 40 }, { x: 45, y: 25 }, { x: 20, y: 15 },
    { x: 56, y: 34 }, { x: 55, y: 34 }, { x: 87, y: 52 },
    { x: 68, y: 41 }, { x: 87, y: 43 }, { x: 63, y: 33 },
    { x: 31, y: 24 }, { x: 88, y: 52 }
  ];

  const scale = 3.5;
  const offsetX = 50;
  const offsetY = 350;

  // 计算最优斜率 a* ≈ 0.5520
  const optimalSlope = 0.5520;

  // 计算SSE
  const calculateSSE = (slope: number) => {
    return dataPoints.reduce((sum, point) => {
      const predicted = slope * point.x;
      const error = point.y - predicted;
      return sum + error * error;
    }, 0);
  };

  const currentSSE = calculateSSE(slopeParam);
  const optimalSSE = calculateSSE(optimalSlope);

  // 动画逻辑：演示梯度下降
  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        if (animationStep < 20) {
          const progress = animationStep / 20;
          const newSlope = 0.2 + (optimalSlope - 0.2) * progress;
          setSlopeParam(newSlope);
          setAnimationStep(prev => prev + 1);
        } else {
          setIsAnimating(false);
          setAnimationStep(0);
        }
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isAnimating, animationStep]);

  const handleAnimate = () => {
    setIsAnimating(true);
    setAnimationStep(0);
    setSlopeParam(0.2);
  };

  const toScreenX = (x: number) => offsetX + x * scale;
  const toScreenY = (y: number) => offsetY - y * scale;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">无截距回归：y = ax</h3>
        <p className="text-sm text-slate-600">
          调整斜率参数 a，观察拟合效果和误差变化
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <svg width="450" height="400" className="border border-slate-200 rounded bg-gradient-to-br from-slate-50 to-white">
            {/* 网格 */}
            {[0, 20, 40, 60, 80, 100, 120].map(x => (
              <line
                key={`vgrid-${x}`}
                x1={toScreenX(x)}
                y1={offsetY}
                x2={toScreenX(x)}
                y2={offsetY - 80 * scale}
                stroke="#E5E7EB"
                strokeWidth={1}
              />
            ))}
            {[0, 20, 40, 60, 80].map(y => (
              <line
                key={`hgrid-${y}`}
                x1={offsetX}
                y1={toScreenY(y)}
                x2={offsetX + 120 * scale}
                y2={toScreenY(y)}
                stroke="#E5E7EB"
                strokeWidth={1}
              />
            ))}

            {/* 坐标轴 */}
            <line x1={offsetX} y1={offsetY} x2={offsetX + 120 * scale} y2={offsetY} stroke="#1F2937" strokeWidth={2} />
            <line x1={offsetX} y1={offsetY} x2={offsetX} y2={offsetY - 80 * scale} stroke="#1F2937" strokeWidth={2} />

            {/* 坐标轴标签 */}
            <text x={offsetX + 60 * scale} y={offsetY + 25} textAnchor="middle" className="text-xs fill-slate-600">
              x (鸡的数量)
            </text>
            <text x={offsetX - 35} y={offsetY - 40 * scale} textAnchor="middle" className="text-xs fill-slate-600" transform={`rotate(-90, ${offsetX - 35}, ${offsetY - 40 * scale})`}>
              y (兔子数量)
            </text>

            {/* 拟合线 */}
            <motion.line
              x1={offsetX}
              y1={offsetY}
              x2={toScreenX(120)}
              y2={toScreenY(slopeParam * 120)}
              stroke="#3B82F6"
              strokeWidth={3}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5 }}
            />

            {/* 最优拟合线（虚线） */}
            <line
              x1={offsetX}
              y1={offsetY}
              x2={toScreenX(120)}
              y2={toScreenY(optimalSlope * 120)}
              stroke="#10B981"
              strokeWidth={2}
              strokeDasharray="5,5"
              opacity={0.5}
            />

            {/* 残差线 */}
            {showResiduals && dataPoints.map((point, idx) => {
              const predicted = slopeParam * point.x;
              return (
                <motion.line
                  key={`residual-${idx}`}
                  x1={toScreenX(point.x)}
                  y1={toScreenY(point.y)}
                  x2={toScreenX(point.x)}
                  y2={toScreenY(predicted)}
                  stroke="#F59E0B"
                  strokeWidth={1}
                  opacity={0.6}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: idx * 0.05 }}
                />
              );
            })}

            {/* 数据点 */}
            {dataPoints.map((point, idx) => (
              <motion.circle
                key={`point-${idx}`}
                cx={toScreenX(point.x)}
                cy={toScreenY(point.y)}
                r={4}
                fill="#EF4444"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              />
            ))}

            {/* 预测点 */}
            {dataPoints.map((point, idx) => {
              const predicted = slopeParam * point.x;
              return (
                <circle
                  key={`pred-${idx}`}
                  cx={toScreenX(point.x)}
                  cy={toScreenY(predicted)}
                  r={3}
                  fill="#3B82F6"
                  opacity={0.7}
                />
              );
            })}
          </svg>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-blue-600"></div>
              <span>当前拟合线</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-green-600 opacity-50" style={{ borderTop: '2px dashed' }}></div>
              <span>最优拟合线</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>实际数据</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-3">参数控制</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-slate-700">斜率 a</label>
                  <span className="text-sm font-mono text-blue-700">{slopeParam.toFixed(4)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={slopeParam}
                  onChange={(e) => setSlopeParam(parseFloat(e.target.value))}
                  className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                  disabled={isAnimating}
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="showResiduals"
                  checked={showResiduals}
                  onChange={(e) => setShowResiduals(e.target.checked)}
                  className="w-4 h-4"
                />
                <label htmlFor="showResiduals" className="text-sm text-slate-700">显示残差</label>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-lg border-l-4 border-amber-500">
            <h4 className="font-semibold text-amber-900 mb-2">误差指标</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-700">当前 SSE:</span>
                <span className="font-mono font-bold text-amber-900">{currentSSE.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-700">最优 SSE:</span>
                <span className="font-mono font-bold text-green-700">{optimalSSE.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-amber-200">
                <span className="text-slate-700">最优斜率 a*:</span>
                <span className="font-mono font-bold text-green-700">{optimalSlope.toFixed(4)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleAnimate}
              disabled={isAnimating}
              className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-300 disabled:to-slate-400 text-white rounded-lg font-semibold transition-all"
            >
              {isAnimating ? '优化中...' : '演示参数优化'}
            </button>
            <button
              onClick={() => setSlopeParam(optimalSlope)}
              className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
            >
              跳转到最优解
            </button>
            <button
              onClick={() => setSlopeParam(0.55)}
              className="w-full px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-all"
            >
              重置
            </button>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-2 text-sm">💡 探索提示</h4>
            <ul className="text-xs text-slate-600 space-y-1">
              <li>• 拖动滑块观察拟合线如何影响残差</li>
              <li>• SSE越小，拟合效果越好</li>
              <li>• 最优解使所有残差平方和最小</li>
              <li>• 点击"演示参数优化"观察收敛过程</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
