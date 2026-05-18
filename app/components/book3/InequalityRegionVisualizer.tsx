'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type InequalityType = 'linear1' | 'linear2' | 'linear3' | 'linear4' | 'linear5' | 'abs1' | 'abs2' | 'circle';

interface InequalityData {
  type: InequalityType;
  name: string;
  inequality: string;
  description: string;
  color: string;
}

const inequalities: InequalityData[] = [
  { type: 'linear1', name: '半平面', inequality: 'x₁ + 1 > 0', description: '单边界线性不等式', color: '#3B82F6' },
  { type: 'linear2', name: '带状区域', inequality: '-1 < x₁ < 2', description: '两条平行线之间', color: '#10B981' },
  { type: 'linear3', name: '外部区域', inequality: 'x₂ < 0 或 x₂ > 2', description: '两条平行线外部', color: '#F59E0B' },
  { type: 'linear4', name: '倾斜半平面', inequality: 'x₁ - x₂ + 1 < 0', description: '斜线分割的半平面', color: '#8B5CF6' },
  { type: 'linear5', name: '倾斜半平面2', inequality: 'x₁ > 2x₂', description: '另一斜线分割', color: '#EF4444' },
  { type: 'abs1', name: '绝对值带', inequality: '|x₁ + x₂| < 1', description: '平行线构成的菱形带', color: '#EC4899' },
  { type: 'abs2', name: '菱形区域', inequality: '|x₁| + |x₂| < 2', description: 'L1范数圆', color: '#06B6D4' },
  { type: 'circle', name: '圆形区域', inequality: 'x₁² + x₂² < 4', description: 'L2范数圆', color: '#84CC16' },
];

export default function InequalityRegionVisualizer() {
  const [selectedInequality, setSelectedInequality] = useState<InequalityType>('linear1');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showBoundary, setShowBoundary] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  const totalSteps = 100;
  const currentData = inequalities.find(i => i.type === selectedInequality) || inequalities[0];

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

  const checkInequality = (x: number, y: number, type: InequalityType): boolean => {
    switch (type) {
      case 'linear1':
        return x + 1 > 0;
      case 'linear2':
        return x > -1 && x < 2;
      case 'linear3':
        return y < 0 || y > 2;
      case 'linear4':
        return x - y + 1 < 0;
      case 'linear5':
        return x > 2 * y;
      case 'abs1':
        return Math.abs(x + y) < 1;
      case 'abs2':
        return Math.abs(x) + Math.abs(y) < 2;
      case 'circle':
        return x * x + y * y < 4;
      default:
        return false;
    }
  };

  const generateRegion = () => {
    const cells: React.ReactElement[] = [];
    const resolution = 40;
    const range = 4;
    const step = (range * 2) / resolution;

    const progress = currentStep / totalSteps;

    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = -range + i * step;
        const y = range - j * step;

        const cellProgress = (i * resolution + j) / (resolution * resolution);
        if (cellProgress > progress) continue;

        if (checkInequality(x, y, selectedInequality)) {
          const screenX = 50 + (x + range) * (500 / (range * 2));
          const screenY = 50 + (range - y) * (500 / (range * 2));

          cells.push(
            <motion.rect
              key={`cell-${i}-${j}`}
              x={screenX}
              y={screenY}
              width={500 / resolution}
              height={500 / resolution}
              fill={currentData.color}
              fillOpacity={0.4}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
          );
        }
      }
    }

    return cells;
  };

  const generateBoundary = () => {
    if (!showBoundary) return null;

    const paths: React.ReactElement[] = [];
    const range = 4;
    const resolution = 200;

    const toScreen = (x: number, y: number) => ({
      x: 50 + (x + range) * (500 / (range * 2)),
      y: 50 + (range - y) * (500 / (range * 2)),
    });

    switch (selectedInequality) {
      case 'linear1': {
        const p1 = toScreen(-1, -range);
        const p2 = toScreen(-1, range);
        paths.push(
          <line
            key="boundary-1"
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke="#000"
            strokeWidth="3"
            strokeDasharray="5,5"
          />
        );
        break;
      }
      case 'linear2': {
        const p1 = toScreen(-1, -range);
        const p2 = toScreen(-1, range);
        const p3 = toScreen(2, -range);
        const p4 = toScreen(2, range);
        paths.push(
          <line key="boundary-1" x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#000" strokeWidth="3" strokeDasharray="5,5" />,
          <line key="boundary-2" x1={p3.x} y1={p3.y} x2={p4.x} y2={p4.y} stroke="#000" strokeWidth="3" strokeDasharray="5,5" />
        );
        break;
      }
      case 'linear3': {
        const p1 = toScreen(-range, 0);
        const p2 = toScreen(range, 0);
        const p3 = toScreen(-range, 2);
        const p4 = toScreen(range, 2);
        paths.push(
          <line key="boundary-1" x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#000" strokeWidth="3" strokeDasharray="5,5" />,
          <line key="boundary-2" x1={p3.x} y1={p3.y} x2={p4.x} y2={p4.y} stroke="#000" strokeWidth="3" strokeDasharray="5,5" />
        );
        break;
      }
      case 'linear4': {
        const p1 = toScreen(-range, -range + 1);
        const p2 = toScreen(range, range + 1);
        paths.push(
          <line key="boundary-1" x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#000" strokeWidth="3" strokeDasharray="5,5" />
        );
        break;
      }
      case 'linear5': {
        const p1 = toScreen(-range, -range / 2);
        const p2 = toScreen(range, range / 2);
        paths.push(
          <line key="boundary-1" x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#000" strokeWidth="3" strokeDasharray="5,5" />
        );
        break;
      }
      case 'abs1': {
        const points = [
          toScreen(1, 0),
          toScreen(0, 1),
          toScreen(-1, 0),
          toScreen(0, -1),
        ];
        const pathData = `M ${points[0].x},${points[0].y} L ${points[1].x},${points[1].y} L ${points[2].x},${points[2].y} L ${points[3].x},${points[3].y} Z`;
        paths.push(
          <path key="boundary-1" d={pathData} fill="none" stroke="#000" strokeWidth="3" strokeDasharray="5,5" />
        );
        break;
      }
      case 'abs2': {
        const points = [
          toScreen(2, 0),
          toScreen(0, 2),
          toScreen(-2, 0),
          toScreen(0, -2),
        ];
        const pathData = `M ${points[0].x},${points[0].y} L ${points[1].x},${points[1].y} L ${points[2].x},${points[2].y} L ${points[3].x},${points[3].y} Z`;
        paths.push(
          <path key="boundary-1" d={pathData} fill="none" stroke="#000" strokeWidth="3" strokeDasharray="5,5" />
        );
        break;
      }
      case 'circle': {
        const center = toScreen(0, 0);
        const radius = (2 / range) * (500 / 2);
        paths.push(
          <circle
            key="boundary-1"
            cx={center.x}
            cy={center.y}
            r={radius}
            fill="none"
            stroke="#000"
            strokeWidth="3"
            strokeDasharray="5,5"
          />
        );
        break;
      }
    }

    return paths;
  };

  const renderGrid = () => {
    if (!showGrid) return null;

    const lines: React.ReactElement[] = [];
    const range = 4;

    for (let i = -range; i <= range; i++) {
      const x = 50 + (i + range) * (500 / (range * 2));
      const y = 50 + (range - i) * (500 / (range * 2));

      lines.push(
        <line
          key={`grid-v-${i}`}
          x1={x}
          y1={50}
          x2={x}
          y2={550}
          stroke="#E5E7EB"
          strokeWidth="1"
        />
      );

      lines.push(
        <line
          key={`grid-h-${i}`}
          x1={50}
          y1={y}
          x2={550}
          y2={y}
          stroke="#E5E7EB"
          strokeWidth="1"
        />
      );
    }

    return lines;
  };

  const renderAxes = () => {
    const centerX = 50 + 500 / 2;
    const centerY = 50 + 500 / 2;

    return (
      <g>
        <defs>
          <marker id="arrowhead-ineq" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#374151" />
          </marker>
        </defs>

        <line x1={50} y1={centerY} x2={550} y2={centerY} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-ineq)" />
        <line x1={centerX} y1={550} x2={centerX} y2={50} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-ineq)" />

        <text x={540} y={centerY - 10} fill="#374151" fontSize="14" fontWeight="bold">x₁</text>
        <text x={centerX + 10} y={60} fill="#374151" fontSize="14" fontWeight="bold">x₂</text>

        <text x={centerX - 15} y={centerY + 20} fill="#6B7280" fontSize="12">O</text>
      </g>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">不等式区域可视化</h3>
        <p className="text-slate-600">
          动画展示二维平面上各类不等式定义的区域
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            <svg width="600" height="600" className="mx-auto">
              {renderGrid()}
              {renderAxes()}
              {generateRegion()}
              {generateBoundary()}
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-2">当前不等式</h4>
            <div className="text-sm space-y-1">
              <div className="font-mono text-lg font-bold" style={{ color: currentData.color }}>
                {currentData.inequality}
              </div>
              <div className="text-slate-600">{currentData.name}</div>
              <div className="text-xs text-slate-500">{currentData.description}</div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4 max-h-80 overflow-y-auto">
            <h4 className="font-semibold text-slate-800 mb-3">不等式类型</h4>
            <div className="space-y-2">
              {inequalities.map((ineq) => (
                <button
                  key={ineq.type}
                  onClick={() => {
                    setSelectedInequality(ineq.type);
                    handleReset();
                  }}
                  className={`w-full px-3 py-2 rounded text-left text-sm transition-all ${
                    selectedInequality === ineq.type
                      ? 'bg-blue-100 border-2 border-blue-500 font-semibold'
                      : 'bg-slate-50 border-2 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="font-mono text-xs mb-1" style={{ color: ineq.color }}>
                    {ineq.inequality}
                  </div>
                  <div className="text-xs text-slate-600">{ineq.name}</div>
                </button>
              ))}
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
                  填充进度: {currentStep}%
                </label>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                    style={{ width: `${currentStep}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={showBoundary}
                    onChange={(e) => setShowBoundary(e.target.checked)}
                    className="rounded"
                  />
                  显示边界
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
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
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">💡 几何解释</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>线性不等式</strong>：边界是直线，分割平面为两个半平面</p>
          <p>• <strong>绝对值不等式</strong>：边界是由直线段组成的菱形</p>
          <p>• <strong>二次不等式</strong>：边界是圆或椭圆等曲线</p>
          <p>• 满足不等式的点集构成平面上的一个区域（可能是开集或闭集）</p>
        </div>
      </div>
    </div>
  );
}
