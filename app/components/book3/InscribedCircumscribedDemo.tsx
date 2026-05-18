'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const InscribedCircumscribedDemo = () => {
  const [currentSides, setCurrentSides] = useState(6);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showInscribed, setShowInscribed] = useState(true);
  const [showCircumscribed, setShowCircumscribed] = useState(true);
  const sidesOptions = [6, 8, 10, 12, 14, 16];

  useEffect(() => {
    if (isPlaying) {
      const currentIndex = sidesOptions.indexOf(currentSides);
      if (currentIndex < sidesOptions.length - 1) {
        const timer = setTimeout(() => {
          setCurrentSides(sidesOptions[currentIndex + 1]);
        }, 1500 / speed);
        return () => clearTimeout(timer);
      } else {
        setIsPlaying(false);
      }
    }
  }, [isPlaying, currentSides, speed]);

  const handleReset = () => {
    setCurrentSides(6);
    setIsPlaying(false);
  };

  // 计算正多边形顶点
  const getPolygonPoints = (sides: number, radius: number) => {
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

  const circleRadius = 100;
  const inscribedRadius = circleRadius;
  const circumscribedRadius = circleRadius / Math.cos(Math.PI / currentSides);

  const inscribedPoints = getPolygonPoints(currentSides, inscribedRadius);
  const circumscribedPoints = getPolygonPoints(currentSides, circumscribedRadius);

  const inscribedPath = inscribedPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
  const circumscribedPath = circumscribedPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          正圆的内接与外切正多边形
        </h3>
        <p className="text-slate-600">
          观察正多边形如何内接于圆或外切于圆
        </p>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 p-4 bg-slate-50 rounded-lg space-y-4">
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={currentSides >= 16}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              currentSides >= 16
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            }`}
          >
            {isPlaying ? '暂停' : currentSides >= 16 ? '已完成' : '播放'}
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
                  speed === s ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-700'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-sm text-slate-600">边数选择:</span>
          {sidesOptions.map(n => (
            <button
              key={n}
              onClick={() => setCurrentSides(n)}
              className={`px-3 py-2 rounded font-mono ${
                currentSides === n
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showInscribed}
              onChange={() => setShowInscribed(!showInscribed)}
              className="w-4 h-4"
            />
            <span className="text-sm text-blue-700 font-semibold">显示内接多边形</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showCircumscribed}
              onChange={() => setShowCircumscribed(!showCircumscribed)}
              className="w-4 h-4"
            />
            <span className="text-sm text-green-700 font-semibold">显示外接多边形</span>
          </label>
        </div>
      </div>

      {/* 可视化区域 */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* SVG图形 */}
        <div className="flex-1 flex justify-center items-center">
          <svg width="300" height="300" className="border-2 border-slate-200 rounded-lg bg-slate-50">
            {/* 外接多边形 */}
            {showCircumscribed && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <path
                  d={circumscribedPath}
                  fill="rgba(34, 197, 94, 0.15)"
                  stroke="#22c55e"
                  strokeWidth="2"
                />
                {circumscribedPoints.map((p, i) => (
                  <circle
                    key={`circ-${i}`}
                    cx={p.x}
                    cy={p.y}
                    r="3"
                    fill="#16a34a"
                  />
                ))}
              </motion.g>
            )}
            
            {/* 单位圆 */}
            <circle
              cx="150"
              cy="150"
              r={circleRadius}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
            />
            
            {/* 内接多边形 */}
            {showInscribed && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <path
                  d={inscribedPath}
                  fill="rgba(59, 130, 246, 0.2)"
                  stroke="#3b82f6"
                  strokeWidth="2"
                />
                {inscribedPoints.map((p, i) => (
                  <circle
                    key={`insc-${i}`}
                    cx={p.x}
                    cy={p.y}
                    r="3"
                    fill="#2563eb"
                  />
                ))}
              </motion.g>
            )}
            
            {/* 中心点 */}
            <circle cx="150" cy="150" r="3" fill="#ef4444" />
            
            {/* 半径标注 */}
            <line
              x1="150"
              y1="150"
              x2="150"
              y2="50"
              stroke="#f59e0b"
              strokeWidth="1"
              strokeDasharray="4 2"
            />
            <text x="155" y="100" fontSize="10" fill="#f59e0b">r=1</text>
          </svg>
        </div>

        {/* 信息面板 */}
        <div className="flex-1 space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-900 mb-3">内接多边形（顶点在圆上）</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">半径:</span>
                <span className="font-mono">r = 1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">边数:</span>
                <span className="font-mono">{currentSides}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">周长近似:</span>
                <span className="font-mono text-blue-700">
                  {(currentSides * 2 * Math.sin(Math.PI / currentSides)).toFixed(4)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-3">外接多边形（边与圆相切）</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">半径:</span>
                <span className="font-mono">r = 1/cos(π/n) = {(1 / Math.cos(Math.PI / currentSides)).toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">边数:</span>
                <span className="font-mono">{currentSides}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">周长近似:</span>
                <span className="font-mono text-green-700">
                  {(currentSides * 2 * Math.tan(Math.PI / currentSides)).toFixed(4)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-3">圆周长（π的2倍）</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">理论值:</span>
                <span className="font-mono text-purple-700">2π = {(2 * Math.PI).toFixed(4)}</span>
              </div>
              <div className="mt-3 p-2 bg-white rounded">
                <div className="text-xs text-slate-600 mb-1">逼近关系:</div>
                <div className="font-mono text-xs">
                  内接周长 &lt; 2π &lt; 外接周长
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-purple-50 rounded-lg text-sm text-purple-900">
        <strong>💡 几何洞察：</strong>
        随着边数增加，内接多边形和外接多边形都逐渐逼近圆形。内接多边形的周长从下方逼近2π，
        外接多边形的周长从上方逼近2π。这为估算圆周率提供了上下界。
      </div>
    </div>
  );
};

export default InscribedCircumscribedDemo;
