'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Point {
  x: number;
  y: number;
  label: string;
}

const CartesianCoordinateDemo = () => {
  const predefinedPoints: Point[] = [
    { x: 4, y: 2, label: 'A' },
    { x: 0, y: -2, label: 'B' },
    { x: -5, y: 7, label: 'C' },
    { x: -4, y: -6, label: 'D' },
    { x: 6, y: -5, label: 'E' },
    { x: 0, y: 0, label: 'O' }
  ];

  const [points, setPoints] = useState<Point[]>(predefinedPoints);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [customPoint, setCustomPoint] = useState({ x: '', y: '' });

  React.useEffect(() => {
    if (isPlaying && currentStep < points.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 800);
      return () => clearTimeout(timer);
    } else if (currentStep >= points.length) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, points.length]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleAddPoint = () => {
    const x = parseFloat(customPoint.x);
    const y = parseFloat(customPoint.y);
    if (!isNaN(x) && !isNaN(y) && x >= -8 && x <= 8 && y >= -8 && y <= 8) {
      const newLabel = String.fromCharCode(65 + points.length);
      setPoints([...points, { x, y, label: newLabel }]);
      setCustomPoint({ x: '', y: '' });
    }
  };

  const handleResetPoints = () => {
    setPoints(predefinedPoints);
    setCurrentStep(0);
    setIsPlaying(false);
  };

  // SVG坐标转换
  const width = 500;
  const height = 500;
  const padding = 40;
  const scale = (width - 2 * padding) / 16; // -8 to 8 range

  const toSvgX = (x: number) => padding + (x + 8) * scale;
  const toSvgY = (y: number) => height - padding - (y + 8) * scale;

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          平面直角坐标系
        </h3>
        <p className="text-slate-600">
          交互式学习如何在坐标系中标记点，理解坐标的几何意义
        </p>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-wrap items-center gap-4 p-4 bg-slate-50 rounded-lg">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={currentStep >= points.length}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              currentStep >= points.length
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isPlaying ? '暂停' : currentStep >= points.length ? '已完成' : '播放'}
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
          >
            重置动画
          </button>
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              showGrid ? 'bg-green-600 text-white' : 'bg-slate-200 text-slate-700'
            }`}
          >
            {showGrid ? '隐藏网格' : '显示网格'}
          </button>
          <div className="ml-auto text-sm text-slate-600">
            进度: {currentStep} / {points.length}
          </div>
        </div>

        {/* 添加自定义点 */}
        <div className="flex flex-wrap items-center gap-3 p-4 bg-blue-50 rounded-lg">
          <span className="text-sm font-semibold text-blue-900">添加点：</span>
          <input
            type="number"
            value={customPoint.x}
            onChange={(e) => setCustomPoint({ ...customPoint, x: e.target.value })}
            placeholder="x"
            min="-8"
            max="8"
            className="w-20 px-3 py-2 border border-blue-300 rounded"
          />
          <input
            type="number"
            value={customPoint.y}
            onChange={(e) => setCustomPoint({ ...customPoint, y: e.target.value })}
            placeholder="y"
            min="-8"
            max="8"
            className="w-20 px-3 py-2 border border-blue-300 rounded"
          />
          <button
            onClick={handleAddPoint}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
          >
            添加
          </button>
          <button
            onClick={handleResetPoints}
            className="px-4 py-2 bg-slate-400 hover:bg-slate-500 text-white rounded-lg"
          >
            恢复默认
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 坐标系图 */}
        <div className="bg-slate-50 p-4 rounded-lg flex items-center justify-center">
          <svg width={width} height={height} className="border border-slate-200 rounded">
            {/* 网格 */}
            {showGrid && (
              <g>
                {Array.from({ length: 17 }, (_, i) => i - 8).map(val => (
                  <g key={`grid-${val}`}>
                    <line
                      x1={toSvgX(val)}
                      y1={padding}
                      x2={toSvgX(val)}
                      y2={height - padding}
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    <line
                      x1={padding}
                      y1={toSvgY(val)}
                      x2={width - padding}
                      y2={toSvgY(val)}
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                  </g>
                ))}
              </g>
            )}

            {/* 坐标轴 */}
            <line
              x1={toSvgX(0)}
              y1={padding}
              x2={toSvgX(0)}
              y2={height - padding}
              stroke="#1e293b"
              strokeWidth="2"
            />
            <line
              x1={padding}
              y1={toSvgY(0)}
              x2={width - padding}
              y2={toSvgY(0)}
              stroke="#1e293b"
              strokeWidth="2"
            />

            {/* 刻度标记 */}
            {Array.from({ length: 17 }, (_, i) => i - 8).map(val => (
              <g key={`tick-${val}`}>
                {val !== 0 && (
                  <>
                    <text
                      x={toSvgX(val)}
                      y={toSvgY(0) + 20}
                      fontSize="10"
                      fill="#64748b"
                      textAnchor="middle"
                    >
                      {val}
                    </text>
                    <text
                      x={toSvgX(0) - 20}
                      y={toSvgY(val) + 4}
                      fontSize="10"
                      fill="#64748b"
                      textAnchor="middle"
                    >
                      {val}
                    </text>
                  </>
                )}
              </g>
            ))}

            {/* 轴标签 */}
            <text
              x={width - padding + 10}
              y={toSvgY(0) + 4}
              fontSize="14"
              fill="#1e293b"
              fontWeight="bold"
            >
              x
            </text>
            <text
              x={toSvgX(0) + 4}
              y={padding - 10}
              fontSize="14"
              fill="#1e293b"
              fontWeight="bold"
            >
              y
            </text>

            {/* 点和标签 */}
            {points.slice(0, currentStep).map((point, idx) => (
              <AnimatePresence key={point.label}>
                <motion.g
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* 辅助线 */}
                  <motion.line
                    x1={toSvgX(0)}
                    y1={toSvgY(point.y)}
                    x2={toSvgX(point.x)}
                    y2={toSvgY(point.y)}
                    stroke="#3b82f6"
                    strokeWidth="1"
                    strokeDasharray="4 2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  />
                  <motion.line
                    x1={toSvgX(point.x)}
                    y1={toSvgY(0)}
                    x2={toSvgX(point.x)}
                    y2={toSvgY(point.y)}
                    stroke="#3b82f6"
                    strokeWidth="1"
                    strokeDasharray="4 2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  />

                  {/* 点 */}
                  <motion.circle
                    cx={toSvgX(point.x)}
                    cy={toSvgY(point.y)}
                    r="5"
                    fill="#3b82f6"
                    stroke="#1e40af"
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                  />

                  {/* 标签 */}
                  <motion.text
                    x={toSvgX(point.x)}
                    y={toSvgY(point.y) - 15}
                    fontSize="12"
                    fill="#1e40af"
                    fontWeight="bold"
                    textAnchor="middle"
                    initial={{ opacity: 0, y: toSvgY(point.y) }}
                    animate={{ opacity: 1, y: toSvgY(point.y) - 15 }}
                    transition={{ duration: 0.3, delay: 0.6 }}
                  >
                    {point.label}({point.x}, {point.y})
                  </motion.text>
                </motion.g>
              </AnimatePresence>
            ))}
          </svg>
        </div>

        {/* 信息面板 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-900 mb-3">坐标系统</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white p-3 rounded">
                <strong>横坐标 x：</strong>
                <div className="text-slate-600">点到y轴的有向距离</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong>纵坐标 y：</strong>
                <div className="text-slate-600">点到x轴的有向距离</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong>原点 O：</strong>
                <div className="text-slate-600">坐标 (0, 0)，两轴交点</div>
              </div>
            </div>
          </div>

          {/* 当前点信息 */}
          {currentStep > 0 && currentStep <= points.length && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 p-4 rounded-lg"
            >
              <h4 className="text-sm font-semibold text-green-900 mb-3">
                当前点 #{currentStep}
              </h4>
              <div className="bg-white p-4 rounded">
                <div className="text-center mb-3">
                  <span className="text-2xl font-bold text-green-700">
                    {points[currentStep - 1].label}
                  </span>
                  <span className="text-xl text-slate-600 ml-2">
                    ({points[currentStep - 1].x}, {points[currentStep - 1].y})
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-blue-50 p-2 rounded">
                    <div className="text-xs text-slate-600">横坐标</div>
                    <div className="font-mono font-bold text-blue-700">
                      x = {points[currentStep - 1].x}
                    </div>
                  </div>
                  <div className="bg-blue-50 p-2 rounded">
                    <div className="text-xs text-slate-600">纵坐标</div>
                    <div className="font-mono font-bold text-blue-700">
                      y = {points[currentStep - 1].y}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 点列表 */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-3">所有点</h4>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {points.map((point, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded flex items-center justify-between ${
                    idx < currentStep ? 'bg-white' : 'bg-slate-100 opacity-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-purple-700">{point.label}</span>
                    <span className="font-mono text-sm">({point.x}, {point.y})</span>
                  </div>
                  {idx < currentStep && (
                    <span className="text-green-600 text-xs">✓</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 平面直角坐标系：</strong>
        笛卡尔坐标系是解析几何的基础，它建立了代数和几何之间的桥梁。
        每个点由一对有序数(x, y)唯一确定，反之亦然。
      </div>
    </div>
  );
};

export default CartesianCoordinateDemo;
