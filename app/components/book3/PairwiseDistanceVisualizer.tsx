'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Point {
  x: number;
  y: number;
  label: string;
}

const samplePoints: Point[] = [
  { x: 1, y: 6, label: 'A' },
  { x: 4, y: 6, label: 'B' },
  { x: 1, y: 5, label: 'C' },
  { x: 6, y: 0, label: 'D' },
  { x: 3, y: 8, label: 'E' },
  { x: 8, y: 3, label: 'F' },
  { x: 4, y: 1, label: 'G' },
  { x: 3, y: 5, label: 'H' },
  { x: 9, y: 2, label: 'I' },
  { x: 5, y: 9, label: 'J' },
  { x: 4, y: 9, label: 'K' },
  { x: 8, y: 4, label: 'L' },
];

export default function PairwiseDistanceVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showLines, setShowLines] = useState(true);
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);

  const totalPairs = (samplePoints.length * (samplePoints.length - 1)) / 2;
  
  useEffect(() => {
    if (isPlaying && currentStep < totalPairs) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timer);
    } else if (currentStep >= totalPairs) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    if (currentStep >= totalPairs) {
      setCurrentStep(0);
    }
    setIsPlaying(!isPlaying);
  };

  const calculateDistance = (p1: Point, p2: Point) => {
    return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
  };

  const getDistanceMatrix = () => {
    const matrix: number[][] = [];
    for (let i = 0; i < samplePoints.length; i++) {
      matrix[i] = [];
      for (let j = 0; j < samplePoints.length; j++) {
        if (i === j) {
          matrix[i][j] = 0;
        } else {
          matrix[i][j] = calculateDistance(samplePoints[i], samplePoints[j]);
        }
      }
    }
    return matrix;
  };

  const distanceMatrix = getDistanceMatrix();
  const maxDistance = Math.max(...distanceMatrix.flat());
  const minNonZeroDistance = Math.min(...distanceMatrix.flat().filter(d => d > 0));

  const getPairIndex = (i: number, j: number) => {
    if (i >= j) return -1;
    let idx = 0;
    for (let a = 0; a < i; a++) {
      idx += samplePoints.length - a - 1;
    }
    idx += j - i - 1;
    return idx;
  };

  const renderScatterPlot = () => {
    const scale = 50;
    const offsetX = 50;
    const offsetY = 550;

    const lines: React.ReactElement[] = [];
    
    if (showLines) {
      let pairIdx = 0;
      for (let i = 0; i < samplePoints.length; i++) {
        for (let j = i + 1; j < samplePoints.length; j++) {
          const p1 = samplePoints[i];
          const p2 = samplePoints[j];
          const distance = distanceMatrix[i][j];
          const normalizedDist = (distance - minNonZeroDistance) / (maxDistance - minNonZeroDistance);
          
          const shouldShow = selectedPoint !== null 
            ? (i === selectedPoint || j === selectedPoint)
            : pairIdx < currentStep;

          if (shouldShow) {
            const hue = 240 - normalizedDist * 240;
            const color = `hsl(${hue}, 70%, 50%)`;
            
            lines.push(
              <line
                key={`line-${i}-${j}`}
                x1={offsetX + p1.x * scale}
                y1={offsetY - p1.y * scale}
                x2={offsetX + p2.x * scale}
                y2={offsetY - p2.y * scale}
                stroke={color}
                strokeWidth={selectedPoint !== null && (i === selectedPoint || j === selectedPoint) ? "3" : "1.5"}
                opacity={selectedPoint !== null && (i === selectedPoint || j === selectedPoint) ? 0.9 : 0.6}
              />
            );
          }
          pairIdx++;
        }
      }
    }

    return (
      <svg width="600" height="600" className="mx-auto">
        {/* Grid */}
        {[...Array(11)].map((_, i) => {
          const pos = offsetX + i * scale;
          return (
            <g key={`grid-${i}`}>
              <line x1={pos} y1={50} x2={pos} y2={550} stroke="#E5E7EB" strokeWidth="0.5" />
              <line x1={50} y1={offsetY - i * scale} x2={550} y2={offsetY - i * scale} stroke="#E5E7EB" strokeWidth="0.5" />
              {i <= 10 && (
                <>
                  <text x={pos} y={offsetY + 15} fontSize="10" textAnchor="middle" fill="#94A3B8">{i}</text>
                  <text x={35} y={offsetY - i * scale + 5} fontSize="10" textAnchor="end" fill="#94A3B8">{i}</text>
                </>
              )}
            </g>
          );
        })}

        {/* Lines */}
        {lines}

        {/* Points */}
        {samplePoints.map((point, idx) => (
          <g key={`point-${idx}`}>
            <motion.circle
              cx={offsetX + point.x * scale}
              cy={offsetY - point.y * scale}
              r={selectedPoint === idx ? 8 : 6}
              fill={selectedPoint === idx ? "#EF4444" : "#1E293B"}
              stroke="white"
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedPoint(selectedPoint === idx ? null : idx)}
            />
            <text
              x={offsetX + point.x * scale}
              y={offsetY - point.y * scale - 12}
              fontSize="11"
              fontWeight="bold"
              textAnchor="middle"
              fill={selectedPoint === idx ? "#EF4444" : "#1E293B"}
            >
              {point.label}
            </text>
          </g>
        ))}

        <text x={300} y={580} fontSize="12" textAnchor="middle" fill="#64748B">x₁</text>
        <text x={25} y={300} fontSize="12" textAnchor="middle" fill="#64748B" transform="rotate(-90 25 300)">x₂</text>
      </svg>
    );
  };

  const renderHeatmap = () => {
    const cellSize = 40;
    const offsetX = 80;
    const offsetY = 40;

    return (
      <svg width="600" height="600" className="mx-auto">
        {/* Heatmap cells */}
        {samplePoints.map((_, i) => 
          samplePoints.map((_, j) => {
            const distance = distanceMatrix[i][j];
            const normalizedDist = distance / maxDistance;
            const hue = 240 - normalizedDist * 240;
            const color = distance === 0 ? '#F1F5F9' : `hsl(${hue}, 70%, 50%)`;
            
            return (
              <g key={`cell-${i}-${j}`}>
                <rect
                  x={offsetX + j * cellSize}
                  y={offsetY + i * cellSize}
                  width={cellSize}
                  height={cellSize}
                  fill={color}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <text
                  x={offsetX + j * cellSize + cellSize / 2}
                  y={offsetY + i * cellSize + cellSize / 2 + 4}
                  fontSize="9"
                  textAnchor="middle"
                  fill={distance > maxDistance * 0.5 ? "white" : "black"}
                >
                  {distance.toFixed(1)}
                </text>
              </g>
            );
          })
        )}

        {/* Row labels */}
        {samplePoints.map((point, i) => (
          <text
            key={`row-${i}`}
            x={offsetX - 10}
            y={offsetY + i * cellSize + cellSize / 2 + 4}
            fontSize="12"
            textAnchor="end"
            fontWeight="bold"
          >
            {point.label}
          </text>
        ))}

        {/* Column labels */}
        {samplePoints.map((point, i) => (
          <text
            key={`col-${i}`}
            x={offsetX + i * cellSize + cellSize / 2}
            y={offsetY - 10}
            fontSize="12"
            textAnchor="middle"
            fontWeight="bold"
          >
            {point.label}
          </text>
        ))}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">成对距离可视化</h3>
        <p className="text-slate-600">
          展示12个点之间的所有成对距离
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {showHeatmap ? renderHeatmap() : renderScatterPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">统计信息</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white p-2 rounded">
                <strong>点数:</strong> {samplePoints.length}
              </div>
              <div className="bg-white p-2 rounded">
                <strong>成对数:</strong> {totalPairs}
              </div>
              <div className="bg-white p-2 rounded">
                <strong>最大距离:</strong> {maxDistance.toFixed(2)}
              </div>
              <div className="bg-white p-2 rounded">
                <strong>最小距离:</strong> {minNonZeroDistance.toFixed(2)}
              </div>
              {selectedPoint !== null && (
                <div className="bg-blue-100 p-2 rounded border-2 border-blue-400">
                  <strong>选中点:</strong> {samplePoints[selectedPoint].label}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">视图模式</h4>
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => setShowHeatmap(false)}
                className={`flex-1 px-3 py-2 rounded text-sm font-semibold transition-all ${
                  !showHeatmap
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                散点图
              </button>
              <button
                onClick={() => setShowHeatmap(true)}
                className={`flex-1 px-3 py-2 rounded text-sm font-semibold transition-all ${
                  showHeatmap
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                热力图
              </button>
            </div>

            {!showHeatmap && (
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={showLines}
                  onChange={(e) => setShowLines(e.target.checked)}
                  className="rounded"
                />
                显示连线
              </label>
            )}
          </div>

          {!showHeatmap && (
            <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
              <h4 className="font-semibold text-slate-800 mb-3">动画控制</h4>
              
              <div className="space-y-3">
                <div className="flex gap-2">
                  <button
                    onClick={handlePlayPause}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded font-semibold transition-all text-sm"
                  >
                    {isPlaying ? '⏸ 暂停' : currentStep >= totalPairs ? '🔄 重播' : '▶ 播放'}
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded font-semibold transition-all text-sm"
                  >
                    重置
                  </button>
                </div>

                <div>
                  <label className="text-sm text-slate-600 mb-1 block">
                    连线: {currentStep} / {totalPairs}
                  </label>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                      style={{ width: `${(currentStep / totalPairs) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-3 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2 text-sm">提示</h4>
            <p className="text-xs text-purple-800">
              点击散点图中的点可以高亮显示该点到其他所有点的距离
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-900 mb-2">💡 应用场景</h4>
        <div className="text-sm text-orange-800 space-y-1">
          <p>• <strong>聚类分析</strong>：根据点之间的距离将数据分组</p>
          <p>• <strong>最近邻搜索</strong>：找到与给定点距离最近的其他点</p>
          <p>• <strong>空间分布</strong>：分析点的分布密度和间隔</p>
          <p>• <strong>相似度度量</strong>：距离小表示两点相似，距离大表示差异大</p>
        </div>
      </div>
    </div>
  );
}
