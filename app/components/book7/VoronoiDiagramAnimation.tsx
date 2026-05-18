'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Point {
  x: number;
  y: number;
  id: number;
}

const VoronoiDiagramAnimation: React.FC = () => {
  const [numPoints, setNumPoints] = useState(4);
  const [points, setPoints] = useState<Point[]>([]);
  const [showBisectors, setShowBisectors] = useState(true);
  const [showRegions, setShowRegions] = useState(true);
  const [animationStep, setAnimationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const generatePoints = (n: number) => {
    const newPoints: Point[] = [];
    for (let i = 0; i < n; i++) {
      newPoints.push({
        x: 100 + Math.random() * 300,
        y: 100 + Math.random() * 300,
        id: i
      });
    }
    setPoints(newPoints);
    setAnimationStep(0);
  };

  useEffect(() => {
    generatePoints(numPoints);
  }, [numPoints]);

  useEffect(() => {
    if (!isPlaying || animationStep >= points.length - 1) {
      if (animationStep >= points.length - 1) setIsPlaying(false);
      return;
    }

    const timer = setTimeout(() => {
      setAnimationStep(prev => prev + 1);
    }, 1500);

    return () => clearTimeout(timer);
  }, [isPlaying, animationStep, points.length]);

  const getMidpoint = (p1: Point, p2: Point) => ({
    x: (p1.x + p2.x) / 2,
    y: (p1.y + p2.y) / 2
  });

  const getPerpendicular = (p1: Point, p2: Point) => {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    return { dx: -dy, dy: dx };
  };

  const getBisectorLine = (p1: Point, p2: Point) => {
    const mid = getMidpoint(p1, p2);
    const perp = getPerpendicular(p1, p2);
    const length = 400;
    
    return {
      x1: mid.x - perp.dx * length,
      y1: mid.y - perp.dy * length,
      x2: mid.x + perp.dx * length,
      y2: mid.y + perp.dy * length
    };
  };

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

  const visiblePoints = points.slice(0, animationStep + 1);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🗺️</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">沃罗诺伊图 (Voronoi Diagram)</h3>
            <p className="text-slate-500">K-Means决策边界的几何本质</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-200">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm text-slate-700 font-semibold mb-2 block">
              点数: {numPoints}
            </label>
            <input
              type="range"
              min="2"
              max="8"
              value={numPoints}
              onChange={(e) => setNumPoints(parseInt(e.target.value))}
              disabled={isPlaying}
              className="w-full"
            />
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={animationStep >= points.length - 1}
              className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors disabled:bg-gray-400"
            >
              {isPlaying ? '⏸ 暂停' : '▶ 播放'}
            </button>
            <button
              onClick={() => {
                setAnimationStep(0);
                setIsPlaying(false);
              }}
              className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              🔄 重置
            </button>
            <button
              onClick={() => generatePoints(numPoints)}
              disabled={isPlaying}
              className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
            >
              🎲 随机
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={showBisectors}
              onChange={(e) => setShowBisectors(e.target.checked)}
              className="w-4 h-4"
            />
            显示中垂线
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={showRegions}
              onChange={(e) => setShowRegions(e.target.checked)}
              className="w-4 h-4"
            />
            显示区域着色
          </label>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">沃罗诺伊图可视化</h4>
          
          <svg width="100%" height="500" viewBox="0 0 500 500">
            <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />
            
            <defs>
              {visiblePoints.map((point, i) => (
                <radialGradient key={`grad-${i}`} id={`voronoi-grad-${i}`}>
                  <stop offset="0%" stopColor={colors[i]} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={colors[i]} stopOpacity="0.05" />
                </radialGradient>
              ))}
            </defs>

            {showRegions && visiblePoints.map((point, i) => {
              const gridSize = 5;
              const cells: React.ReactElement[] = [];
              
              for (let x = 0; x < 500; x += gridSize) {
                for (let y = 0; y < 500; y += gridSize) {
                  let minDist = Infinity;
                  let closestPoint = 0;
                  
                  visiblePoints.forEach((p, idx) => {
                    const dist = Math.sqrt(Math.pow(x - p.x, 2) + Math.pow(y - p.y, 2));
                    if (dist < minDist) {
                      minDist = dist;
                      closestPoint = idx;
                    }
                  });
                  
                  if (closestPoint === i) {
                    cells.push(
                      <rect
                        key={`${x}-${y}`}
                        x={x}
                        y={y}
                        width={gridSize}
                        height={gridSize}
                        fill={colors[i]}
                        opacity="0.15"
                      />
                    );
                  }
                }
              }
              
              return <g key={`region-${i}`}>{cells}</g>;
            })}

            {showBisectors && visiblePoints.map((p1, i) => 
              visiblePoints.slice(i + 1).map((p2, j) => {
                const actualJ = i + j + 1;
                if (actualJ <= animationStep) {
                  const bisector = getBisectorLine(p1, p2);
                  const mid = getMidpoint(p1, p2);
                  
                  return (
                    <g key={`${i}-${actualJ}`}>
                      <motion.line
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke="#94a3b8"
                        strokeWidth="1"
                        strokeDasharray="3,3"
                        opacity="0.5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5 }}
                      />
                      
                      <motion.line
                        x1={bisector.x1}
                        y1={bisector.y1}
                        x2={bisector.x2}
                        y2={bisector.y2}
                        stroke="#6366f1"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                      />
                      
                      <motion.circle
                        cx={mid.x}
                        cy={mid.y}
                        r="4"
                        fill="#6366f1"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 }}
                      />
                    </g>
                  );
                }
                return null;
              })
            )}

            {visiblePoints.map((point, i) => (
              <motion.g key={point.id}>
                <motion.circle
                  cx={point.x}
                  cy={point.y}
                  r="30"
                  fill={`url(#voronoi-grad-${i})`}
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ 
                    duration: 0.6,
                    repeat: i === animationStep ? Infinity : 0
                  }}
                />
                <motion.circle
                  cx={point.x}
                  cy={point.y}
                  r="8"
                  fill={colors[i]}
                  stroke="white"
                  strokeWidth="3"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.2 }}
                />
                <motion.text
                  x={point.x}
                  y={point.y - 20}
                  textAnchor="middle"
                  className="text-xs font-bold"
                  fill={colors[i]}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.2 + 0.3 }}
                >
                  P{i + 1}
                </motion.text>
              </motion.g>
            ))}
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">原理说明</h4>
          
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200"
            >
              <h5 className="text-sm font-semibold text-blue-800 mb-3">🎯 沃罗诺伊图定义</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <p>
                  给定平面上n个点（称为生成点或种子点），
                  沃罗诺伊图将平面分割成n个区域。
                </p>
                <p>
                  每个区域内的任意点到对应生成点的距离，
                  都小于到其他生成点的距离。
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200"
            >
              <h5 className="text-sm font-semibold text-green-800 mb-3">📐 中垂线构造</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>
                  <strong>步骤1:</strong> 连接两个相邻生成点
                </div>
                <div>
                  <strong>步骤2:</strong> 找到连线的中点
                </div>
                <div>
                  <strong>步骤3:</strong> 过中点作垂线（中垂线）
                </div>
                <div>
                  <strong>结果:</strong> 中垂线即为区域边界
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200"
            >
              <h5 className="text-sm font-semibold text-purple-800 mb-3">🔗 与K-Means关系</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>
                  <strong className="text-purple-700">生成点 = 簇质心μ:</strong><br/>
                  沃罗诺伊图的生成点对应K-Means的质心
                </div>
                <div>
                  <strong className="text-purple-700">区域 = 簇C:</strong><br/>
                  每个沃罗诺伊区域对应一个簇
                </div>
                <div>
                  <strong className="text-purple-700">边界 = 决策边界:</strong><br/>
                  中垂线即为K-Means的决策边界
                </div>
                <div className="bg-white p-2 rounded mt-2">
                  K-Means本质上是在不断调整沃罗诺伊图的生成点位置，
                  使每个区域内的点到生成点距离平方和最小。
                </div>
              </div>
            </motion.div>

            {animationStep > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-amber-50 rounded-lg p-4 border border-amber-200"
              >
                <h5 className="text-sm font-semibold text-amber-800 mb-3">
                  📊 当前状态 (步骤 {animationStep + 1}/{points.length})
                </h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>
                    <strong>已添加点数:</strong> {visiblePoints.length}
                  </div>
                  <div>
                    <strong>中垂线数量:</strong> {visiblePoints.length * (visiblePoints.length - 1) / 2}
                  </div>
                  <div>
                    <strong>区域数量:</strong> {visiblePoints.length}
                  </div>
                </div>
              </motion.div>
            )}

            <div className="bg-cyan-50 rounded-lg p-4 border border-cyan-200">
              <h5 className="text-sm font-semibold text-cyan-800 mb-3">🌍 实际应用</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• <strong>地理信息:</strong> 最近设施搜索</div>
                <div>• <strong>计算几何:</strong> 空间分割算法</div>
                <div>• <strong>生物学:</strong> 细胞生长模拟</div>
                <div>• <strong>天文学:</strong> 星系分布分析</div>
                <div>• <strong>机器学习:</strong> 最近质心分类器</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-teal-50 to-cyan-50 border-l-4 border-teal-500 p-4 rounded-r-lg">
        <p className="text-sm text-teal-900">
          <strong>🗺️ 几何直觉：</strong>
          沃罗诺伊图揭示了K-Means的几何本质——用欧氏距离将空间分割成多个区域，
          每个区域内的所有点都"最靠近"该区域的质心。
          中垂线保证了边界上的点到两侧质心的距离相等，这正是K-Means决策边界的定义。
          理解沃罗诺伊图，就理解了K-Means为什么能work，以及它的几何局限性
          （只能产生凸区域，无法处理非凸簇）。
        </p>
      </div>
    </div>
  );
};

export default VoronoiDiagramAnimation;
