'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type RelationType = 'equal' | 'diff3' | 'diff-3' | 'weighted' | 'sum8';

interface RelationData {
  type: RelationType;
  equation: string;
  description: string;
  color: string;
}

const relations: RelationData[] = [
  { type: 'equal', equation: 'd_A - d_B = 0', description: '到A和B距离相等', color: '#3B82F6' },
  { type: 'diff3', equation: 'd_A - d_B = 3', description: '到A的距离比到B多3', color: '#10B981' },
  { type: 'diff-3', equation: 'd_A - d_B = -3', description: '到A的距离比到B少3', color: '#F59E0B' },
  { type: 'weighted', equation: 'd_A - 2d_B = 0', description: '到A的距离是到B的2倍', color: '#8B5CF6' },
  { type: 'sum8', equation: 'd_A + d_B = 8', description: '到A和B距离之和为8', color: '#EC4899' },
];

export default function DistanceRelationshipsDemo() {
  const [selectedRelation, setSelectedRelation] = useState<RelationType>('equal');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showPoints, setShowPoints] = useState(true);
  const [showContours, setShowContours] = useState(true);

  const pointA = { x: 4, y: 2, label: 'A' };
  const pointB = { x: 0, y: -2, label: 'B' };

  const totalSteps = 100;
  const currentData = relations.find(r => r.type === selectedRelation) || relations[0];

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

  const calculateDistance = (x: number, y: number, point: { x: number; y: number }) => {
    return Math.sqrt((x - point.x) ** 2 + (y - point.y) ** 2);
  };

  const checkRelation = (x: number, y: number, relation: RelationType) => {
    const dA = calculateDistance(x, y, pointA);
    const dB = calculateDistance(x, y, pointB);
    const epsilon = 0.1;

    switch (relation) {
      case 'equal':
        return Math.abs(dA - dB) < epsilon;
      case 'diff3':
        return Math.abs((dA - dB) - 3) < epsilon;
      case 'diff-3':
        return Math.abs((dA - dB) + 3) < epsilon;
      case 'weighted':
        return Math.abs(dA - 2 * dB) < epsilon;
      case 'sum8':
        return Math.abs(dA + dB - 8) < epsilon;
      default:
        return false;
    }
  };

  const renderVisualization = () => {
    const scale = 50;
    const offsetX = 300;
    const offsetY = 300;

    const progress = currentStep / totalSteps;

    const pA = { x: offsetX + pointA.x * scale, y: offsetY - pointA.y * scale };
    const pB = { x: offsetX + pointB.x * scale, y: offsetY - pointB.y * scale };

    // Generate contour curve points
    const curvePoints: { x: number; y: number }[] = [];
    const resolution = 200;

    for (let i = 0; i <= resolution; i++) {
      const angle = (i / resolution) * 2 * Math.PI;
      
      for (let r = 0.1; r <= 10; r += 0.1) {
        const x = pointA.x + r * Math.cos(angle);
        const y = pointA.y + r * Math.sin(angle);
        
        if (x >= -8 && x <= 8 && y >= -8 && y <= 8) {
          if (checkRelation(x, y, selectedRelation)) {
            curvePoints.push({
              x: offsetX + x * scale,
              y: offsetY - y * scale
            });
            break;
          }
        }
      }
    }

    // Distance contours for points A and B
    const contoursA: React.ReactElement[] = [];
    const contoursB: React.ReactElement[] = [];

    if (showContours && progress > 0.2) {
      for (let level = 1; level <= 8; level++) {
        const radius = level * scale;
        const opacity = 0.3 * Math.min((progress - 0.2) / 0.5, 1);
        
        contoursA.push(
          <circle
            key={`contourA-${level}`}
            cx={pA.x}
            cy={pA.y}
            r={radius}
            fill="none"
            stroke="#EF4444"
            strokeWidth="1"
            opacity={opacity}
            strokeDasharray="3,3"
          />
        );

        contoursB.push(
          <circle
            key={`contourB-${level}`}
            cx={pB.x}
            cy={pB.y}
            r={radius}
            fill="none"
            stroke="#10B981"
            strokeWidth="1"
            opacity={opacity}
            strokeDasharray="3,3"
          />
        );
      }
    }

    return (
      <svg width="600" height="600" className="mx-auto">
        {/* Grid */}
        {[...Array(17)].map((_, i) => {
          const pos = offsetX + (i - 8) * scale;
          return (
            <g key={`grid-${i}`}>
              <line x1={pos} y1={50} x2={pos} y2={550} stroke="#E5E7EB" strokeWidth="0.5" />
              <line x1={50} y1={pos} x2={550} y2={pos} stroke="#E5E7EB" strokeWidth="0.5" />
            </g>
          );
        })}

        {/* Axes */}
        <defs>
          <marker id="arrowhead-rel" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#374151" />
          </marker>
        </defs>
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-rel)" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead-rel)" />
        <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x</text>
        <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">y</text>

        {/* Distance contours */}
        {contoursA}
        {contoursB}

        {/* Relation curve */}
        {progress > 0.5 && curvePoints.length > 10 && (
          <motion.path
            d={`M ${curvePoints.map(p => `${p.x},${p.y}`).join(' L ')}`}
            stroke={currentData.color}
            strokeWidth="4"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: Math.min((progress - 0.5) / 0.5, 1) }}
          />
        )}

        {/* Points */}
        {showPoints && (
          <>
            <motion.circle
              cx={pA.x}
              cy={pA.y}
              r="8"
              fill="#EF4444"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
            <text x={pA.x} y={pA.y - 15} fontSize="14" fontWeight="bold" textAnchor="middle">
              A ({pointA.x}, {pointA.y})
            </text>

            <motion.circle
              cx={pB.x}
              cy={pB.y}
              r="8"
              fill="#10B981"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            />
            <text x={pB.x} y={pB.y + 25} fontSize="14" fontWeight="bold" textAnchor="middle">
              B ({pointB.x}, {pointB.y})
            </text>
          </>
        )}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">距离量化关系</h3>
        <p className="text-slate-600">
          展示满足不同距离关系的点的轨迹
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
            <h4 className="font-semibold text-slate-800 mb-3">当前关系</h4>
            <div className="bg-white p-3 rounded">
              <div className="font-mono text-lg font-bold mb-2" style={{ color: currentData.color }}>
                {currentData.equation}
              </div>
              <div className="text-sm text-slate-600">
                {currentData.description}
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4 max-h-80 overflow-y-auto">
            <h4 className="font-semibold text-slate-800 mb-3">距离关系类型</h4>
            <div className="space-y-2">
              {relations.map((relation) => (
                <button
                  key={relation.type}
                  onClick={() => {
                    setSelectedRelation(relation.type);
                    handleReset();
                  }}
                  className={`w-full px-3 py-2 rounded text-left text-sm transition-all ${
                    selectedRelation === relation.type
                      ? 'bg-blue-100 border-2 border-blue-500 font-semibold'
                      : 'bg-slate-50 border-2 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="font-mono text-xs mb-1" style={{ color: relation.color }}>
                    {relation.equation}
                  </div>
                  <div className="text-xs text-slate-600">{relation.description}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">显示选项</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={showPoints}
                  onChange={(e) => setShowPoints(e.target.checked)}
                  className="rounded"
                />
                显示点A和B
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={showContours}
                  onChange={(e) => setShowContours(e.target.checked)}
                  className="rounded"
                />
                显示距离等高线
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
        <h4 className="font-semibold text-purple-900 mb-2">💡 几何曲线</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>d_A - d_B = 0</strong>：双曲线（两点距离差为常数）</p>
          <p>• <strong>d_A - d_B = ±3</strong>：双曲线的一支</p>
          <p>• <strong>d_A - 2d_B = 0</strong>：阿波罗尼斯圆（距离比为常数）</p>
          <p>• <strong>d_A + d_B = 8</strong>：椭圆（两点距离和为常数）</p>
        </div>
      </div>
    </div>
  );
}
