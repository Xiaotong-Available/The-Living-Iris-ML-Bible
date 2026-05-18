'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const RegularPolygonEvolution = () => {
  const [currentSides, setCurrentSides] = useState(3);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const minSides = 3;
  const maxSides = 20;

  useEffect(() => {
    if (isPlaying) {
      const timer = setTimeout(() => {
        if (currentSides < maxSides) {
          setCurrentSides(prev => prev + 1);
        } else {
          setIsPlaying(false);
        }
      }, 1000 / speed);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, currentSides, speed]);

  const handleReset = () => {
    setCurrentSides(minSides);
    setIsPlaying(false);
  };

  // 计算正多边形顶点
  const getPolygonPoints = (sides: number, radius: number = 100) => {
    const points: { x: number; y: number }[] = [];
    for (let i = 0; i < sides; i++) {
      const angle = (2 * Math.PI * i) / sides - Math.PI / 2;
      points.push({
        x: 150 + radius * Math.cos(angle),
        y: 150 + radius * Math.sin(angle)
      });
    }
    return points;
  };

  const points = getPolygonPoints(currentSides);
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  // 计算内角
  const interiorAngle = ((currentSides - 2) * 180) / currentSides;

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          正多边形演化：从三角形到圆
        </h3>
        <p className="text-slate-600">
          观察正多边形如何随着边数增加而逐渐接近圆形
        </p>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 flex flex-wrap items-center gap-4 p-4 bg-slate-50 rounded-lg">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={currentSides >= maxSides}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            currentSides >= maxSides
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-cyan-600 hover:bg-cyan-700 text-white'
          }`}
        >
          {isPlaying ? '暂停' : currentSides >= maxSides ? '已完成' : '播放'}
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
        >
          重置
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">速度:</span>
          {[0.5, 1, 2].map(s => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-3 py-1 rounded ${
                speed === s ? 'bg-cyan-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-600">边数:</span>
          <input
            type="range"
            min={minSides}
            max={maxSides}
            value={currentSides}
            onChange={(e) => setCurrentSides(Number(e.target.value))}
            className="w-32"
          />
          <span className="font-mono text-lg font-bold text-cyan-700">{currentSides}</span>
        </div>
      </div>

      {/* 可视化区域 */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* SVG图形 */}
        <div className="flex-1 flex justify-center items-center">
          <svg width="300" height="300" className="border-2 border-slate-200 rounded-lg bg-slate-50">
            {/* 参考圆 */}
            <circle
              cx="150"
              cy="150"
              r="100"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1"
              strokeDasharray="4 2"
            />
            
            {/* 正多边形 */}
            <motion.path
              d={pathD}
              fill="rgba(6, 182, 212, 0.2)"
              stroke="#06b6d4"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
            
            {/* 顶点 */}
            {points.map((p, i) => (
              <motion.circle
                key={i}
                cx={p.x}
                cy={p.y}
                r="4"
                fill="#0891b2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.05 }}
              />
            ))}
            
            {/* 中心点 */}
            <circle cx="150" cy="150" r="3" fill="#ef4444" />
          </svg>
        </div>

        {/* 信息面板 */}
        <div className="flex-1 space-y-4">
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-cyan-900 mb-3">几何特性</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">名称:</span>
                <span className="font-mono font-semibold text-cyan-700">
                  {currentSides === 3 ? '三角形' :
                   currentSides === 4 ? '正方形' :
                   currentSides === 5 ? '正五边形' :
                   currentSides === 6 ? '正六边形' :
                   currentSides === 8 ? '正八边形' :
                   `正${currentSides}边形`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">边数 (n):</span>
                <span className="font-mono font-semibold">{currentSides}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">顶点数:</span>
                <span className="font-mono font-semibold">{currentSides}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-3">角度计算</h4>
            <div className="space-y-3 text-sm">
              <div>
                <div className="text-slate-600 mb-1">内角和:</div>
                <div className="font-mono text-purple-700">
                  (n-2) × 180° = {(currentSides - 2) * 180}°
                </div>
              </div>
              <div>
                <div className="text-slate-600 mb-1">每个内角:</div>
                <div className="font-mono text-pink-700">
                  {interiorAngle.toFixed(2)}°
                </div>
              </div>
              <div>
                <div className="text-slate-600 mb-1">中心角:</div>
                <div className="font-mono text-purple-700">
                  360° / n = {(360 / currentSides).toFixed(2)}°
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-2">圆形逼近度</h4>
            <div className="relative h-3 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                className="absolute h-full bg-gradient-to-r from-green-400 to-emerald-500"
                initial={{ width: '0%' }}
                animate={{ 
                  width: `${Math.min(100, ((currentSides - 3) / (maxSides - 3)) * 100)}%` 
                }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="text-xs text-slate-600 mt-2 text-center">
              {currentSides < 8 ? '多边形特征明显' :
               currentSides < 12 ? '开始接近圆形' :
               currentSides < 16 ? '非常接近圆形' :
               '几乎是圆形'}
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 关键洞察：</strong>
        随着边数n趋向无穷大，正多边形逐渐逼近圆形。这个过程揭示了离散（多边形）与连续（圆）之间的关系。
      </div>
    </div>
  );
};

export default RegularPolygonEvolution;
