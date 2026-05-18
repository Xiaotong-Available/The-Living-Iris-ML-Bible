'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
}

export default function WithInterceptRegression() {
  const [slopeParam, setSlopeParam] = useState(0.44);
  const [interceptParam, setInterceptParam] = useState(8.0);
  const [viewMode, setViewMode] = useState<'2d' | 'contour'>('2d');
  const [showResiduals, setShowResiduals] = useState(true);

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

  const optimalSlope = 0.4434;
  const optimalIntercept = 7.9641;

  const calculateSSE = (slope: number, intercept: number) => {
    return dataPoints.reduce((sum, point) => {
      const predicted = slope * point.x + intercept;
      const error = point.y - predicted;
      return sum + error * error;
    }, 0);
  };

  const currentSSE = calculateSSE(slopeParam, interceptParam);
  const optimalSSE = calculateSSE(optimalSlope, optimalIntercept);

  const toScreenX = (x: number) => offsetX + x * scale;
  const toScreenY = (y: number) => offsetY - y * scale;

  const renderScatterPlot = () => (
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

      {/* 拟合线 */}
      <motion.line
        x1={toScreenX(0)}
        y1={toScreenY(interceptParam)}
        x2={toScreenX(120)}
        y2={toScreenY(slopeParam * 120 + interceptParam)}
        stroke="#3B82F6"
        strokeWidth={3}
        key={`fit-${slopeParam}-${interceptParam}`}
      />

      {/* 最优拟合线 */}
      <line
        x1={toScreenX(0)}
        y1={toScreenY(optimalIntercept)}
        x2={toScreenX(120)}
        y2={toScreenY(optimalSlope * 120 + optimalIntercept)}
        stroke="#10B981"
        strokeWidth={2}
        strokeDasharray="5,5"
        opacity={0.5}
      />

      {/* 残差线 */}
      {showResiduals && dataPoints.map((point, idx) => {
        const predicted = slopeParam * point.x + interceptParam;
        return (
          <line
            key={`residual-${idx}`}
            x1={toScreenX(point.x)}
            y1={toScreenY(point.y)}
            x2={toScreenX(point.x)}
            y2={toScreenY(predicted)}
            stroke="#F59E0B"
            strokeWidth={1}
            opacity={0.6}
          />
        );
      })}

      {/* 数据点 */}
      {dataPoints.map((point, idx) => (
        <circle
          key={`point-${idx}`}
          cx={toScreenX(point.x)}
          cy={toScreenY(point.y)}
          r={4}
          fill="#EF4444"
        />
      ))}

      {/* Y轴截距标记 */}
      <circle
        cx={offsetX}
        cy={toScreenY(interceptParam)}
        r={5}
        fill="#8B5CF6"
        stroke="white"
        strokeWidth={2}
      />
      <text
        x={offsetX - 25}
        y={toScreenY(interceptParam) + 5}
        className="text-xs fill-purple-700 font-semibold"
      >
        b
      </text>
    </svg>
  );

  const renderContourPlot = () => {
    const slopeRange = { min: 0, max: 0.9, step: 0.05 };
    const interceptRange = { min: -20, max: 36, step: 2 };
    const contourWidth = 400;
    const contourHeight = 350;
    const contourOffsetX = 25;
    const contourOffsetY = 25;

    const toContourX = (slope: number) => 
      contourOffsetX + ((slope - slopeRange.min) / (slopeRange.max - slopeRange.min)) * contourWidth;
    
    const toContourY = (intercept: number) => 
      contourOffsetY + ((interceptRange.max - intercept) / (interceptRange.max - interceptRange.min)) * contourHeight;

    const levels = [200, 400, 800, 1600, 3200, 6400];

    return (
      <svg width="450" height="400" className="border border-slate-200 rounded bg-gradient-to-br from-slate-50 to-white">
        {/* 背景渐变 */}
        <defs>
          <radialGradient id="sseGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#10B981" stopOpacity={0.2} />
            <stop offset="50%" stopColor="#F59E0B" stopOpacity={0.2} />
            <stop offset="100%" stopColor="#EF4444" stopOpacity={0.2} />
          </radialGradient>
        </defs>

        <rect
          x={toContourX(optimalSlope) - 100}
          y={toContourY(optimalIntercept) - 100}
          width={200}
          height={200}
          fill="url(#sseGradient)"
        />

        {/* 等高线圈 */}
        {levels.map((level, idx) => {
          const radius = Math.sqrt(level / 50);
          return (
            <ellipse
              key={`contour-${idx}`}
              cx={toContourX(optimalSlope)}
              cy={toContourY(optimalIntercept)}
              rx={radius}
              ry={radius * 0.8}
              fill="none"
              stroke={idx < 2 ? '#10B981' : idx < 4 ? '#F59E0B' : '#EF4444'}
              strokeWidth={1.5}
              opacity={0.6}
            />
          );
        })}

        {/* 坐标轴 */}
        <line
          x1={contourOffsetX}
          y1={toContourY(interceptRange.min)}
          x2={contourOffsetX + contourWidth}
          y2={toContourY(interceptRange.min)}
          stroke="#1F2937"
          strokeWidth={2}
        />
        <line
          x1={contourOffsetX}
          y1={toContourY(interceptRange.min)}
          x2={contourOffsetX}
          y2={toContourY(interceptRange.max)}
          stroke="#1F2937"
          strokeWidth={2}
        />

        {/* 标签 */}
        <text x={contourOffsetX + contourWidth / 2} y={395} textAnchor="middle" className="text-xs fill-slate-600">
          斜率 a
        </text>
        <text
          x={5}
          y={toContourY((interceptRange.min + interceptRange.max) / 2)}
          textAnchor="middle"
          className="text-xs fill-slate-600"
          transform={`rotate(-90, 5, ${toContourY((interceptRange.min + interceptRange.max) / 2)})`}
        >
          截距 b
        </text>

        {/* 最优点 */}
        <motion.circle
          cx={toContourX(optimalSlope)}
          cy={toContourY(optimalIntercept)}
          r={6}
          fill="#10B981"
          stroke="white"
          strokeWidth={2}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300 }}
        />

        {/* 当前参数点 */}
        <motion.circle
          cx={toContourX(slopeParam)}
          cy={toContourY(interceptParam)}
          r={6}
          fill="#3B82F6"
          stroke="white"
          strokeWidth={2}
          key={`current-${slopeParam}-${interceptParam}`}
        />

        {/* 连接线 */}
        <line
          x1={toContourX(slopeParam)}
          y1={toContourY(interceptParam)}
          x2={toContourX(optimalSlope)}
          y2={toContourY(optimalIntercept)}
          stroke="#6366F1"
          strokeWidth={1}
          strokeDasharray="3,3"
          opacity={0.5}
        />
      </svg>
    );
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">有截距回归：y = ax + b</h3>
        <p className="text-sm text-slate-600">
          同时调整斜率和截距，在参数空间中探索误差分布
        </p>
      </div>

      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setViewMode('2d')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            viewMode === '2d'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          散点图视图
        </button>
        <button
          onClick={() => setViewMode('contour')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            viewMode === 'contour'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          等高线视图
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {viewMode === '2d' ? renderScatterPlot() : renderContourPlot()}

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-blue-600"></div>
              <span>当前拟合</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-green-600 opacity-50" style={{ borderTop: '2px dashed' }}></div>
              <span>最优拟合</span>
            </div>
            {viewMode === '2d' && (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>数据点</span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-3">参数控制</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-slate-700">斜率 a</label>
                  <span className="text-sm font-mono text-green-700">{slopeParam.toFixed(4)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="0.9"
                  step="0.01"
                  value={slopeParam}
                  onChange={(e) => setSlopeParam(parseFloat(e.target.value))}
                  className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-slate-700">截距 b</label>
                  <span className="text-sm font-mono text-purple-700">{interceptParam.toFixed(4)}</span>
                </div>
                <input
                  type="range"
                  min="-20"
                  max="36"
                  step="0.5"
                  value={interceptParam}
                  onChange={(e) => setInterceptParam(parseFloat(e.target.value))}
                  className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {viewMode === '2d' && (
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="showResiduals2"
                    checked={showResiduals}
                    onChange={(e) => setShowResiduals(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <label htmlFor="showResiduals2" className="text-sm text-slate-700">显示残差</label>
                </div>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-lg border-l-4 border-emerald-500">
            <h4 className="font-semibold text-emerald-900 mb-2">误差对比</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-700">当前 SSE:</span>
                <span className="font-mono font-bold text-emerald-900">{currentSSE.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-700">最优 SSE:</span>
                <span className="font-mono font-bold text-green-700">{optimalSSE.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-emerald-200 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-700">最优 a*:</span>
                  <span className="font-mono font-bold text-green-700">{optimalSlope.toFixed(4)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-700">最优 b*:</span>
                  <span className="font-mono font-bold text-green-700">{optimalIntercept.toFixed(4)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => {
                setSlopeParam(optimalSlope);
                setInterceptParam(optimalIntercept);
              }}
              className="w-full px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-lg font-semibold transition-all"
            >
              跳转到最优解
            </button>
            <button
              onClick={() => {
                setSlopeParam(0.44);
                setInterceptParam(8.0);
              }}
              className="w-full px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-all"
            >
              重置参数
            </button>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-2 text-sm">💡 探索提示</h4>
            <ul className="text-xs text-slate-600 space-y-1">
              <li>• 等高线视图：参数空间中的误差分布</li>
              <li>• 中心绿点是全局最优解</li>
              <li>• 等高线越密集，误差变化越快</li>
              <li>• 尝试从不同位置到达最优解</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
