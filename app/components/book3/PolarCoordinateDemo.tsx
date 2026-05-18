'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

type CurveType = 'circle' | 'spiral' | 'rose';

const PolarCoordinateDemo = () => {
  const [curveType, setCurveType] = useState<CurveType>('circle');
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const totalSteps = 100;

  React.useEffect(() => {
    if (isDrawing && currentStep < totalSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 20);
      return () => clearTimeout(timer);
    } else if (currentStep >= totalSteps) {
      setIsDrawing(false);
    }
  }, [isDrawing, currentStep]);

  const handlePlay = () => {
    if (currentStep >= totalSteps) {
      setCurrentStep(0);
    }
    setIsDrawing(true);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsDrawing(false);
  };

  // 生成极坐标点
  const generatePoints = () => {
    const points: { theta: number; r: number; x: number; y: number }[] = [];
    const maxTheta = 6 * Math.PI;
    
    for (let i = 0; i <= currentStep; i++) {
      const theta = (maxTheta * i) / totalSteps;
      let r = 0;
      
      switch (curveType) {
        case 'circle':
          r = 10;
          break;
        case 'spiral':
          r = theta;
          break;
        case 'rose':
          r = 10 * Math.cos(6 * theta) + 10;
          break;
      }
      
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);
      points.push({ theta, r, x, y });
    }
    return points;
  };

  const points = generatePoints();
  const currentPoint = points[points.length - 1];

  // SVG参数
  const size = 500;
  const center = size / 2;
  const scale = 12;

  const getCurveInfo = () => {
    switch (curveType) {
      case 'circle':
        return {
          name: '圆',
          equation: 'r = 10',
          description: '半径恒定为10的圆',
          color: '#3b82f6'
        };
      case 'spiral':
        return {
          name: '阿基米德螺线',
          equation: 'r = θ',
          description: '半径随角度线性增长',
          color: '#22c55e'
        };
      case 'rose':
        return {
          name: '玫瑰线',
          equation: 'r = 10cos(6θ) + 10',
          description: '六瓣玫瑰花图案',
          color: '#ec4899'
        };
    }
  };

  const curveInfo = getCurveInfo();

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          平面极坐标系
        </h3>
        <p className="text-slate-600">
          用极坐标(r, θ)表示平面上的点，观察不同曲线的极坐标方程
        </p>
      </div>

      {/* 曲线类型选择 */}
      <div className="mb-6 flex flex-wrap gap-3">
        <button
          onClick={() => {
            setCurveType('circle');
            handleReset();
          }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            curveType === 'circle'
              ? 'bg-blue-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          圆 ⭕
        </button>
        <button
          onClick={() => {
            setCurveType('spiral');
            handleReset();
          }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            curveType === 'spiral'
              ? 'bg-green-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          螺线 🌀
        </button>
        <button
          onClick={() => {
            setCurveType('rose');
            handleReset();
          }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            curveType === 'rose'
              ? 'bg-pink-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          玫瑰线 🌹
        </button>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 flex flex-wrap items-center gap-4 p-4 bg-slate-50 rounded-lg">
        <button
          onClick={handlePlay}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold"
        >
          {isDrawing ? '绘制中...' : currentStep >= totalSteps ? '重新绘制' : '开始绘制'}
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold"
        >
          清除
        </button>
        <div className="ml-auto text-sm text-slate-600">
          进度: {currentStep} / {totalSteps}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 极坐标图 */}
        <div className="bg-slate-50 p-4 rounded-lg flex items-center justify-center">
          <svg width={size} height={size} className="border border-slate-200 rounded-full">
            {/* 极坐标网格圆 */}
            {[5, 10, 15, 20].map(r => (
              <circle
                key={r}
                cx={center}
                cy={center}
                r={r * scale}
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            ))}

            {/* 极坐标网格线 */}
            {Array.from({ length: 12 }, (_, i) => {
              const angle = (i * Math.PI) / 6;
              return (
                <line
                  key={i}
                  x1={center}
                  y1={center}
                  x2={center + 20 * scale * Math.cos(angle)}
                  y2={center + 20 * scale * Math.sin(angle)}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
              );
            })}

            {/* 主轴 */}
            <line
              x1={center}
              y1={0}
              x2={center}
              y2={size}
              stroke="#94a3b8"
              strokeWidth="2"
            />
            <line
              x1={0}
              y1={center}
              x2={size}
              y2={center}
              stroke="#94a3b8"
              strokeWidth="2"
            />

            {/* 曲线 */}
            {points.length > 1 && (
              <motion.path
                d={`M ${points.map(p => 
                  `${center + p.x * scale},${center - p.y * scale}`
                ).join(' L ')}`}
                stroke={curveInfo.color}
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
              />
            )}

            {/* 当前点 */}
            {currentPoint && (
              <>
                <motion.line
                  x1={center}
                  y1={center}
                  x2={center + currentPoint.x * scale}
                  y2={center - currentPoint.y * scale}
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
                <motion.circle
                  cx={center + currentPoint.x * scale}
                  cy={center - currentPoint.y * scale}
                  r="6"
                  fill="#ef4444"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                />
              </>
            )}

            {/* 半径标记 */}
            {[5, 10, 15, 20].map(r => (
              <text
                key={r}
                x={center + 5}
                y={center - r * scale + 4}
                fontSize="10"
                fill="#64748b"
              >
                {r}
              </text>
            ))}
          </svg>
        </div>

        {/* 信息面板 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-900 mb-3">
              {curveInfo.name}
            </h4>
            <div className="bg-white p-3 rounded mb-3">
              <div className="font-mono text-center text-lg" style={{ color: curveInfo.color }}>
                {curveInfo.equation}
              </div>
            </div>
            <p className="text-sm text-slate-700">{curveInfo.description}</p>
          </div>

          {currentPoint && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300 p-4 rounded-lg"
            >
              <h4 className="text-sm font-semibold text-red-900 mb-3">当前点</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded">
                  <div className="text-xs text-slate-600 mb-1">径向距离</div>
                  <div className="font-mono font-bold text-red-700">
                    r = {currentPoint.r.toFixed(2)}
                  </div>
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="text-xs text-slate-600 mb-1">角度</div>
                  <div className="font-mono font-bold text-red-700">
                    θ = {currentPoint.theta.toFixed(2)}
                  </div>
                </div>
              </div>
              <div className="mt-3 bg-white p-3 rounded">
                <div className="text-xs text-slate-600 mb-1">笛卡尔坐标</div>
                <div className="font-mono text-sm">
                  x = {currentPoint.x.toFixed(2)}, y = {currentPoint.y.toFixed(2)}
                </div>
              </div>
            </motion.div>
          )}

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-3">坐标转换</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white p-3 rounded">
                <strong>极坐标→笛卡尔：</strong>
                <div className="font-mono text-xs mt-1">
                  x = r cos(θ)<br/>
                  y = r sin(θ)
                </div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong>笛卡尔→极坐标：</strong>
                <div className="font-mono text-xs mt-1">
                  r = √(x² + y²)<br/>
                  θ = arctan(y/x)
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-2">应用场景</h4>
            <div className="text-xs text-green-800 space-y-1">
              <div>• 天文学：行星轨道</div>
              <div>• 物理学：波动、振动</div>
              <div>• 工程：机械设计</div>
              <div>• 数学：具有旋转对称性的曲线</div>
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 极坐标系：</strong>
        极坐标系用(r, θ)表示点的位置，其中r是到原点的距离，θ是与基准方向的夹角。
        极坐标特别适合描述具有圆形或旋转对称性的曲线。
      </div>
    </div>
  );
};

export default PolarCoordinateDemo;
