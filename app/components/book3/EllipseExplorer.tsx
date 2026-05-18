'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type EllipseType = 'standard-h' | 'standard-v' | 'offset-h' | 'offset-v' | 'rotated-45' | 'rotated-135' | 'custom';

interface EllipseData {
  type: EllipseType;
  name: string;
  a: number;
  b: number;
  h: number;
  k: number;
  rotation: number;
  equation: string;
  color: string;
}

const presetEllipses: EllipseData[] = [
  {
    type: 'standard-h',
    name: '标准椭圆 (水平)',
    a: 2,
    b: 1,
    h: 0,
    k: 0,
    rotation: 0,
    equation: 'x₁²/4 + x₂² = 1',
    color: '#3B82F6'
  },
  {
    type: 'standard-v',
    name: '标准椭圆 (垂直)',
    a: 1,
    b: 2,
    h: 0,
    k: 0,
    rotation: 0,
    equation: 'x₁² + x₂²/4 = 1',
    color: '#10B981'
  },
  {
    type: 'offset-h',
    name: '偏移椭圆 (水平)',
    a: 2,
    b: 1,
    h: 0.5,
    k: 0.5,
    rotation: 0,
    equation: '(x₁-0.5)²/4 + (x₂-0.5)² = 1',
    color: '#F59E0B'
  },
  {
    type: 'offset-v',
    name: '偏移椭圆 (垂直)',
    a: 1,
    b: 2,
    h: 0.5,
    k: 0.5,
    rotation: 0,
    equation: '(x₁-0.5)² + (x₂-0.5)²/4 = 1',
    color: '#8B5CF6'
  },
  {
    type: 'rotated-45',
    name: '旋转椭圆 (π/4)',
    a: 2,
    b: 1,
    h: 0,
    k: 0,
    rotation: Math.PI / 4,
    equation: '5x₁²/8 - 3x₁x₂/4 + 5x₂²/8 = 1',
    color: '#EC4899'
  },
  {
    type: 'rotated-135',
    name: '旋转椭圆 (3π/4)',
    a: 2,
    b: 1,
    h: 0,
    k: 0,
    rotation: (3 * Math.PI) / 4,
    equation: '5x₁²/8 + 3x₁x₂/4 + 5x₂²/8 = 1',
    color: '#EF4444'
  }
];

export default function EllipseExplorer() {
  const [selectedType, setSelectedType] = useState<EllipseType>('standard-h');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showAxes, setShowAxes] = useState(true);
  const [showCenter, setShowCenter] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  // Custom parameters
  const [customA, setCustomA] = useState(2);
  const [customB, setCustomB] = useState(1);
  const [customH, setCustomH] = useState(0);
  const [customK, setCustomK] = useState(0);
  const [customRotation, setCustomRotation] = useState(0);

  const totalSteps = 100;

  const currentEllipse = selectedType === 'custom' 
    ? {
        type: 'custom' as EllipseType,
        name: '自定义椭圆',
        a: customA,
        b: customB,
        h: customH,
        k: customK,
        rotation: (customRotation * Math.PI) / 180,
        equation: `(x₁-${customH})²/${customA}² + (x₂-${customK})²/${customB}² = 1`,
        color: '#06B6D4'
      }
    : presetEllipses.find(e => e.type === selectedType) || presetEllipses[0];

  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 30);
      return () => clearTimeout(timer);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    if (currentStep >= totalSteps) {
      setCurrentStep(0);
    }
    setIsPlaying(!isPlaying);
  };

  const generateEllipsePoints = (numPoints: number) => {
    const points: { x: number; y: number }[] = [];
    const { a, b, h, k, rotation } = currentEllipse;

    for (let i = 0; i <= numPoints; i++) {
      const t = (i / numPoints) * 2 * Math.PI;
      
      // Parametric equation
      const x_local = a * Math.cos(t);
      const y_local = b * Math.sin(t);

      // Apply rotation
      const x_rotated = x_local * Math.cos(rotation) - y_local * Math.sin(rotation);
      const y_rotated = x_local * Math.sin(rotation) + y_local * Math.cos(rotation);

      // Apply translation
      const x = x_rotated + h;
      const y = y_rotated + k;

      points.push({ x, y });
    }

    return points;
  };

  const renderVisualization = () => {
    const scale = 80;
    const offsetX = 300;
    const offsetY = 300;

    const progress = currentStep / totalSteps;
    const numPoints = Math.floor(200 * progress);
    const ellipsePoints = generateEllipsePoints(numPoints);

    const centerX = offsetX + currentEllipse.h * scale;
    const centerY = offsetY - currentEllipse.k * scale;

    // Major and minor axes endpoints
    const axisLength = currentEllipse.a * scale;
    const axisWidth = currentEllipse.b * scale;
    const rotation = currentEllipse.rotation;

    const majorEnd1 = {
      x: centerX + axisLength * Math.cos(rotation),
      y: centerY - axisLength * Math.sin(rotation)
    };
    const majorEnd2 = {
      x: centerX - axisLength * Math.cos(rotation),
      y: centerY + axisLength * Math.sin(rotation)
    };

    const minorEnd1 = {
      x: centerX + axisWidth * Math.cos(rotation + Math.PI / 2),
      y: centerY - axisWidth * Math.sin(rotation + Math.PI / 2)
    };
    const minorEnd2 = {
      x: centerX - axisWidth * Math.cos(rotation + Math.PI / 2),
      y: centerY + axisWidth * Math.sin(rotation + Math.PI / 2)
    };

    return (
      <svg width="600" height="600" className="mx-auto">
        {/* Grid */}
        {showGrid && [...Array(13)].map((_, i) => {
          const pos = offsetX + (i - 6) * scale / 2;
          return (
            <g key={`grid-${i}`}>
              <line x1={pos} y1={50} x2={pos} y2={550} stroke="#E5E7EB" strokeWidth="0.5" />
              <line x1={50} y1={pos} x2={550} y2={pos} stroke="#E5E7EB" strokeWidth="0.5" />
            </g>
          );
        })}

        {/* Axes */}
        {showAxes && (
          <>
            <defs>
              <marker id="arrowhead-ellipse" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#374151" />
              </marker>
            </defs>
            <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-ellipse)" />
            <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-ellipse)" />
            <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x₁</text>
            <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">x₂</text>
          </>
        )}

        {/* Major and minor axes */}
        {progress > 0.1 && (
          <>
            <motion.line
              x1={majorEnd1.x}
              y1={majorEnd1.y}
              x2={majorEnd2.x}
              y2={majorEnd2.y}
              stroke="#94A3B8"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
            />
            <motion.line
              x1={minorEnd1.x}
              y1={minorEnd1.y}
              x2={minorEnd2.x}
              y2={minorEnd2.y}
              stroke="#94A3B8"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
            />
          </>
        )}

        {/* Ellipse curve */}
        {ellipsePoints.length > 1 && (
          <motion.path
            d={`M ${ellipsePoints.map(p => 
              `${offsetX + p.x * scale},${offsetY - p.y * scale}`
            ).join(' L ')}`}
            stroke={currentEllipse.color}
            strokeWidth="3"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
          />
        )}

        {/* Center point */}
        {showCenter && progress > 0 && (
          <>
            <motion.circle
              cx={centerX}
              cy={centerY}
              r="5"
              fill="#EF4444"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
            <text x={centerX + 10} y={centerY - 10} fontSize="12" fill="#EF4444" fontWeight="bold">
              ({currentEllipse.h.toFixed(1)}, {currentEllipse.k.toFixed(1)})
            </text>
          </>
        )}

        {/* Current drawing point */}
        {progress > 0 && progress < 1 && ellipsePoints.length > 0 && (
          <motion.circle
            cx={offsetX + ellipsePoints[ellipsePoints.length - 1].x * scale}
            cy={offsetY - ellipsePoints[ellipsePoints.length - 1].y * scale}
            r="4"
            fill={currentEllipse.color}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.5, 1]
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity
            }}
          />
        )}

        {/* Axis labels */}
        {progress > 0.2 && (
          <>
            <text 
              x={(majorEnd1.x + majorEnd2.x) / 2} 
              y={(majorEnd1.y + majorEnd2.y) / 2 - 10}
              fontSize="11" 
              fill="#64748B"
              textAnchor="middle"
            >
              a = {currentEllipse.a}
            </text>
            <text 
              x={(minorEnd1.x + minorEnd2.x) / 2} 
              y={(minorEnd1.y + minorEnd2.y) / 2 - 10}
              fontSize="11" 
              fill="#64748B"
              textAnchor="middle"
            >
              b = {currentEllipse.b}
            </text>
          </>
        )}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">椭圆探索器</h3>
        <p className="text-slate-600">
          交互式展示椭圆的标准形式、偏移和旋转
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderVisualization()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前椭圆</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white p-3 rounded">
                <div className="font-semibold mb-1" style={{ color: currentEllipse.color }}>
                  {currentEllipse.name}
                </div>
                <div className="font-mono text-xs text-slate-700">
                  {currentEllipse.equation}
                </div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <strong>半长轴 a:</strong> {currentEllipse.a}
                  </div>
                  <div>
                    <strong>半短轴 b:</strong> {currentEllipse.b}
                  </div>
                  <div>
                    <strong>中心 h:</strong> {currentEllipse.h}
                  </div>
                  <div>
                    <strong>中心 k:</strong> {currentEllipse.k}
                  </div>
                  <div className="col-span-2">
                    <strong>旋转角:</strong> {((currentEllipse.rotation * 180) / Math.PI).toFixed(0)}°
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4 max-h-80 overflow-y-auto">
            <h4 className="font-semibold text-slate-800 mb-3">椭圆类型</h4>
            <div className="space-y-2">
              {presetEllipses.map((ellipse) => (
                <button
                  key={ellipse.type}
                  onClick={() => {
                    setSelectedType(ellipse.type);
                    handleReset();
                  }}
                  className={`w-full px-3 py-2 rounded text-left text-sm transition-all ${
                    selectedType === ellipse.type
                      ? 'bg-blue-100 border-2 border-blue-500 font-semibold'
                      : 'bg-slate-50 border-2 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="font-semibold mb-1" style={{ color: ellipse.color }}>
                    {ellipse.name}
                  </div>
                  <div className="font-mono text-xs text-slate-600">
                    {ellipse.equation}
                  </div>
                </button>
              ))}
              <button
                onClick={() => {
                  setSelectedType('custom');
                  handleReset();
                }}
                className={`w-full px-3 py-2 rounded text-left text-sm transition-all ${
                  selectedType === 'custom'
                    ? 'bg-cyan-100 border-2 border-cyan-500 font-semibold'
                    : 'bg-slate-50 border-2 border-slate-200 hover:border-cyan-300'
                }`}
              >
                <div className="font-semibold text-cyan-700">
                  🎨 自定义参数
                </div>
              </button>
            </div>
          </div>

          {selectedType === 'custom' && (
            <div className="bg-white border-2 border-cyan-500 rounded-lg p-4">
              <h4 className="font-semibold text-slate-800 mb-3">自定义参数</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <label className="text-slate-600 mb-1 block">半长轴 a: {customA}</label>
                  <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.1"
                    value={customA}
                    onChange={(e) => setCustomA(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-slate-600 mb-1 block">半短轴 b: {customB}</label>
                  <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.1"
                    value={customB}
                    onChange={(e) => setCustomB(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-slate-600 mb-1 block">中心 h: {customH}</label>
                  <input
                    type="range"
                    min="-2"
                    max="2"
                    step="0.1"
                    value={customH}
                    onChange={(e) => setCustomH(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-slate-600 mb-1 block">中心 k: {customK}</label>
                  <input
                    type="range"
                    min="-2"
                    max="2"
                    step="0.1"
                    value={customK}
                    onChange={(e) => setCustomK(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-slate-600 mb-1 block">旋转角: {customRotation}°</label>
                  <input
                    type="range"
                    min="0"
                    max="180"
                    step="5"
                    value={customRotation}
                    onChange={(e) => setCustomRotation(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">显示选项</h4>
            <div className="space-y-2 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showAxes}
                  onChange={(e) => setShowAxes(e.target.checked)}
                  className="rounded"
                />
                显示坐标轴
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showCenter}
                  onChange={(e) => setShowCenter(e.target.checked)}
                  className="rounded"
                />
                显示中心点
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(e) => setShowGrid(e.target.checked)}
                  className="rounded"
                />
                显示网格
              </label>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">动画控制</h4>
            
            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handlePlayPause}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded font-semibold transition-all"
                >
                  {isPlaying ? '⏸ 暂停' : currentStep >= totalSteps ? '🔄 重播' : '▶ 播放'}
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded font-semibold transition-all"
                >
                  重置
                </button>
              </div>

              <div>
                <label className="text-sm text-slate-600 mb-1 block">
                  进度: {currentStep}%
                </label>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                    style={{ width: `${currentStep}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">💡 椭圆方程</h4>
        <div className="text-sm text-purple-800 space-y-2">
          <div className="bg-white p-3 rounded">
            <strong>标准方程：</strong>
            <div className="font-mono text-xs mt-1">
              (x₁-h)²/a² + (x₂-k)²/b² = 1
            </div>
            <div className="text-xs text-slate-600 mt-1">
              (h, k)是中心，a是半长轴，b是半短轴
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-2">
            <div className="bg-white p-2 rounded text-xs">
              <strong>a {'>'} b：</strong> 水平方向拉长
            </div>
            <div className="bg-white p-2 rounded text-xs">
              <strong>b {'>'} a：</strong> 垂直方向拉长
            </div>
            <div className="bg-white p-2 rounded text-xs">
              <strong>旋转：</strong> 添加x₁x₂交叉项
            </div>
            <div className="bg-white p-2 rounded text-xs">
              <strong>偏移：</strong> 改变(h, k)值
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
