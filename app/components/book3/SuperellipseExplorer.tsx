'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function SuperellipseExplorer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedP, setSelectedP] = useState(2);
  const [selectedQ, setSelectedQ] = useState(2);
  const [showAllCombos, setShowAllCombos] = useState(false);

  const totalSteps = 100;
  const pqValues = [0.5, 1, 2, 3];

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

  const generateSuperellipsePath = (p: number, q: number) => {
    const points: { x: number; y: number }[] = [];
    const numPoints = 200;
    const a = 1;
    const b = 1;

    for (let i = 0; i <= numPoints; i++) {
      const theta = (i / numPoints) * 2 * Math.PI;
      
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      
      const x = a * Math.sign(cosT) * Math.pow(Math.abs(cosT), 2 / p);
      const y = b * Math.sign(sinT) * Math.pow(Math.abs(sinT), 2 / q);
      
      points.push({ x, y });
    }

    return points;
  };

  const renderSingleView = () => {
    const scale = 80;
    const offsetX = 300;
    const offsetY = 300;

    const progress = currentStep / totalSteps;
    const points = generateSuperellipsePath(selectedP, selectedQ);

    const visiblePoints = Math.floor(points.length * progress);
    const visiblePath = points.slice(0, visiblePoints);

    // Calculate Lp metric values for contour
    const contours: React.ReactElement[] = [];
    const levels = [0.5, 1, 1.5, 2];

    if (progress > 0.2) {
      for (let level of levels) {
        const contourPoints = generateSuperellipsePath(selectedP, selectedQ).map(p => ({
          x: p.x * level,
          y: p.y * level
        }));

        contours.push(
          <path
            key={`contour-${level}`}
            d={`M ${contourPoints.map(p => `${offsetX + p.x * scale},${offsetY - p.y * scale}`).join(' L ')}`}
            stroke={level === 1 ? "#1E293B" : "#CBD5E1"}
            strokeWidth={level === 1 ? "2" : "1"}
            fill="none"
            opacity="0.5"
          />
        );
      }
    }

    return (
      <svg width="600" height="600" className="mx-auto">
        {/* Axes */}
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#94A3B8" strokeWidth="1" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#94A3B8" strokeWidth="1" />
        <text x={540} y={offsetY - 10} fontSize="12" fill="#64748B">x₁</text>
        <text x={offsetX + 10} y={60} fontSize="12" fill="#64748B">x₂</text>

        {/* Grid */}
        {[...Array(9)].map((_, i) => {
          const pos = offsetX + (i - 4) * scale / 2;
          return (
            <g key={`grid-${i}`}>
              <line x1={pos} y1={100} x2={pos} y2={500} stroke="#E5E7EB" strokeWidth="0.5" />
              <line x1={100} y1={pos} x2={500} y2={pos} stroke="#E5E7EB" strokeWidth="0.5" />
            </g>
          );
        })}

        {/* Contours */}
        {contours}

        {/* Superellipse */}
        {visiblePath.length > 1 && (
          <motion.path
            d={`M ${visiblePath.map(p => `${offsetX + p.x * scale},${offsetY - p.y * scale}`).join(' L ')}`}
            stroke="#3B82F6"
            strokeWidth="3"
            fill="none"
          />
        )}

        {/* Current point */}
        {visiblePath.length > 0 && progress < 1 && (
          <motion.circle
            cx={offsetX + visiblePath[visiblePath.length - 1].x * scale}
            cy={offsetY - visiblePath[visiblePath.length - 1].y * scale}
            r="5"
            fill="#EF4444"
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
      </svg>
    );
  };

  const renderGridView = () => {
    const scale = 35;
    const offsetX = 75;
    const offsetY = 75;

    return (
      <svg width="600" height="600" className="mx-auto">
        {pqValues.map((p, pIdx) =>
          pqValues.map((q, qIdx) => {
            const baseX = qIdx * 150;
            const baseY = pIdx * 150;
            const centerX = baseX + offsetX;
            const centerY = baseY + offsetY;

            const points = generateSuperellipsePath(p, q);

            return (
              <g key={`cell-${pIdx}-${qIdx}`}>
                {/* Background */}
                <rect
                  x={baseX}
                  y={baseY}
                  width={150}
                  height={150}
                  fill="#F8FAFC"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />

                {/* Axes */}
                <line x1={baseX + 20} y1={centerY} x2={baseX + 130} y2={centerY} stroke="#CBD5E1" strokeWidth="0.5" />
                <line x1={centerX} y1={baseY + 20} x2={centerX} y2={baseY + 130} stroke="#CBD5E1" strokeWidth="0.5" />

                {/* Superellipse */}
                <path
                  d={`M ${points.map(pt => `${centerX + pt.x * scale},${centerY - pt.y * scale}`).join(' L ')}`}
                  stroke="#3B82F6"
                  strokeWidth="2"
                  fill="none"
                />

                {/* Unit contour */}
                <path
                  d={`M ${points.map(pt => `${centerX + pt.x * scale},${centerY - pt.y * scale}`).join(' L ')}`}
                  stroke="#1E293B"
                  strokeWidth="1.5"
                  fill="none"
                />

                {/* Title */}
                <text
                  x={baseX + 75}
                  y={baseY + 15}
                  fontSize="10"
                  textAnchor="middle"
                  fontWeight="bold"
                  fill="#475569"
                >
                  p={p}, q={q}
                </text>
              </g>
            );
          })
        )}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">超椭圆与Lp空间</h3>
        <p className="text-slate-600">
          探索不同p和q参数下的Lp度量空间形状
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {showAllCombos ? renderGridView() : renderSingleView()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">Lp度量</h4>
            <div className="space-y-2 text-sm">
              <div className="bg-white p-3 rounded">
                <div className="font-mono text-xs text-slate-700 mb-2">
                  (|x₁/a|^p + |x₂/b|^q)^(1/q) = 1
                </div>
                <div className="text-xs text-slate-600">
                  参数p和q决定空间形状
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">视图模式</h4>
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => setShowAllCombos(false)}
                className={`flex-1 px-3 py-2 rounded text-sm font-semibold transition-all ${
                  !showAllCombos
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                单个视图
              </button>
              <button
                onClick={() => setShowAllCombos(true)}
                className={`flex-1 px-3 py-2 rounded text-sm font-semibold transition-all ${
                  showAllCombos
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                4×4网格
              </button>
            </div>

            {!showAllCombos && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-slate-600 mb-1 block">
                    参数 p: {selectedP}
                  </label>
                  <div className="flex gap-2">
                    {pqValues.map(val => (
                      <button
                        key={`p-${val}`}
                        onClick={() => {
                          setSelectedP(val);
                          handleReset();
                        }}
                        className={`flex-1 px-2 py-1 rounded text-xs transition-all ${
                          selectedP === val
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-slate-600 mb-1 block">
                    参数 q: {selectedQ}
                  </label>
                  <div className="flex gap-2">
                    {pqValues.map(val => (
                      <button
                        key={`q-${val}`}
                        onClick={() => {
                          setSelectedQ(val);
                          handleReset();
                        }}
                        className={`flex-1 px-2 py-1 rounded text-xs transition-all ${
                          selectedQ === val
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {!showAllCombos && (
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
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">🔢 形状特征</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>p, q = 0.5</strong>：星形，凹陷</p>
          <p>• <strong>p, q = 1</strong>：菱形（L₁范数）</p>
          <p>• <strong>p, q = 2</strong>：圆形（L₂范数，欧几里得距离）</p>
          <p>• <strong>p, q = 3</strong>：方形，边缘更平直</p>
          <p>• <strong>p, q → ∞</strong>：正方形（L∞范数）</p>
        </div>
      </div>
    </div>
  );
}
