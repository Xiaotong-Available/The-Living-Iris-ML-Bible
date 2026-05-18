'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Vector2D {
  x: number;
  y: number;
  label: string;
}

export default function CoordinateSystemTransformer() {
  const [showStandardBasis, setShowStandardBasis] = useState(true);
  const [showNewBasis, setShowNewBasis] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [vectorCoords, setVectorCoords] = useState({ x1: 3, x2: 8 });

  const scale = 40;
  const centerX = 200;
  const centerY = 200;

  const e1 = { x: 1, y: 0, label: 'e₁' };
  const e2 = { x: 0, y: 1, label: 'e₂' };
  
  const a1 = { x: 1, y: 2, label: 'a₁' };
  const a2 = { x: 1, y: 4, label: 'a₂' };

  const steps = [
    { description: '标准正交基 (e₁, e₂)', basis: 'standard' },
    { description: '向量 v 在标准基下的表示', basis: 'standard', showVector: true },
    { description: '切换到新基 (a₁, a₂)', basis: 'transition' },
    { description: '同一向量在新基下的坐标', basis: 'new', showVector: true }
  ];

  useEffect(() => {
    if (isAnimating && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        updateBasisDisplay(currentStep + 1);
      }, 2000);
      return () => clearTimeout(timer);
    } else if (currentStep >= steps.length - 1) {
      setIsAnimating(false);
    }
  }, [isAnimating, currentStep]);

  const updateBasisDisplay = (step: number) => {
    const currentStepData = steps[step];
    if (currentStepData.basis === 'standard') {
      setShowStandardBasis(true);
      setShowNewBasis(false);
    } else if (currentStepData.basis === 'transition') {
      setShowStandardBasis(true);
      setShowNewBasis(true);
    } else if (currentStepData.basis === 'new') {
      setShowStandardBasis(false);
      setShowNewBasis(true);
    }
  };

  const handlePlayPause = () => {
    if (currentStep >= steps.length - 1) {
      setCurrentStep(0);
      updateBasisDisplay(0);
      setIsAnimating(true);
    } else {
      setIsAnimating(!isAnimating);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsAnimating(false);
    updateBasisDisplay(0);
  };

  const toScreenCoords = (x: number, y: number) => ({
    x: centerX + x * scale,
    y: centerY - y * scale
  });

  const renderVector = (vec: Vector2D, color: string, dashed: boolean = false) => {
    const start = toScreenCoords(0, 0);
    const end = toScreenCoords(vec.x, vec.y);
    const arrowSize = 8;
    const angle = Math.atan2(end.y - start.y, end.x - start.x);

    return (
      <g key={vec.label}>
        <motion.line
          x1={start.x}
          y1={start.y}
          x2={end.x}
          y2={end.y}
          stroke={color}
          strokeWidth={3}
          strokeDasharray={dashed ? '5,5' : '0'}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        <motion.polygon
          points={`
            ${end.x},${end.y}
            ${end.x - arrowSize * Math.cos(angle - Math.PI / 6)},${end.y - arrowSize * Math.sin(angle - Math.PI / 6)}
            ${end.x - arrowSize * Math.cos(angle + Math.PI / 6)},${end.y - arrowSize * Math.sin(angle + Math.PI / 6)}
          `}
          fill={color}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.3 }}
        />
        <motion.text
          x={end.x + 10}
          y={end.y - 10}
          fill={color}
          fontSize="16"
          fontWeight="bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {vec.label}
        </motion.text>
      </g>
    );
  };

  const renderGrid = (basis1: Vector2D, basis2: Vector2D, color: string, opacity: number) => {
    const lines: React.ReactElement[] = [];
    const range = 5;

    for (let i = -range; i <= range; i++) {
      const start1 = toScreenCoords(
        i * basis1.x - range * basis2.x,
        i * basis1.y - range * basis2.y
      );
      const end1 = toScreenCoords(
        i * basis1.x + range * basis2.x,
        i * basis1.y + range * basis2.y
      );

      const start2 = toScreenCoords(
        -range * basis1.x + i * basis2.x,
        -range * basis1.y + i * basis2.y
      );
      const end2 = toScreenCoords(
        range * basis1.x + i * basis2.x,
        range * basis1.y + i * basis2.y
      );

      lines.push(
        <line
          key={`grid1-${i}`}
          x1={start1.x}
          y1={start1.y}
          x2={end1.x}
          y2={end1.y}
          stroke={color}
          strokeWidth={1}
          opacity={opacity}
        />
      );

      lines.push(
        <line
          key={`grid2-${i}`}
          x1={start2.x}
          y1={start2.y}
          x2={end2.x}
          y2={end2.y}
          stroke={color}
          strokeWidth={1}
          opacity={opacity}
        />
      );
    }

    return <g>{lines}</g>;
  };

  const renderTargetVector = () => {
    if (!steps[currentStep]?.showVector) return null;

    let vecInStandard;
    if (showNewBasis && !showStandardBasis) {
      const newCoords = solveForNewCoords();
      vecInStandard = {
        x: newCoords[0] * a1.x + newCoords[1] * a2.x,
        y: newCoords[0] * a1.y + newCoords[1] * a2.y
      };
    } else {
      vecInStandard = { x: vectorCoords.x1, y: vectorCoords.x2 };
    }

    const start = toScreenCoords(0, 0);
    const end = toScreenCoords(vecInStandard.x, vecInStandard.y);
    const arrowSize = 10;
    const angle = Math.atan2(end.y - start.y, end.x - start.x);

    return (
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <line
          x1={start.x}
          y1={start.y}
          x2={end.x}
          y2={end.y}
          stroke="#FF1493"
          strokeWidth={4}
        />
        <polygon
          points={`
            ${end.x},${end.y}
            ${end.x - arrowSize * Math.cos(angle - Math.PI / 6)},${end.y - arrowSize * Math.sin(angle - Math.PI / 6)}
            ${end.x - arrowSize * Math.cos(angle + Math.PI / 6)},${end.y - arrowSize * Math.sin(angle + Math.PI / 6)}
          `}
          fill="#FF1493"
        />
        <text
          x={end.x + 15}
          y={end.y - 15}
          fill="#FF1493"
          fontSize="18"
          fontWeight="bold"
        >
          v
        </text>
      </motion.g>
    );
  };

  const solveForNewCoords = () => {
    const det = a1.x * a2.y - a1.y * a2.x;
    const x1 = (a2.y * vectorCoords.x1 - a2.x * vectorCoords.x2) / det;
    const x2 = (-a1.y * vectorCoords.x1 + a1.x * vectorCoords.x2) / det;
    return [x1, x2];
  };

  const newCoords = solveForNewCoords();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">坐标系变换可视化</h3>
        <p className="text-sm text-slate-600">
          观察同一向量在不同基下的表示
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-50 p-4 rounded-lg">
          <svg width="400" height="400" className="border border-slate-200 rounded bg-white">
            {showStandardBasis && renderGrid(e1, e2, '#3B82F6', 0.2)}
            {showNewBasis && renderGrid(a1, a2, '#EF4444', 0.2)}

            <line x1={centerX} y1={0} x2={centerX} y2={400} stroke="#CBD5E1" strokeWidth={1} />
            <line x1={0} y1={centerY} x2={400} y2={centerY} stroke="#CBD5E1" strokeWidth={1} />

            <AnimatePresence>
              {showStandardBasis && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {renderVector(e1, '#3B82F6')}
                  {renderVector(e2, '#10B981')}
                </motion.g>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showNewBasis && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {renderVector(a1, '#EF4444', true)}
                  {renderVector(a2, '#F59E0B', true)}
                </motion.g>
              )}
            </AnimatePresence>

            {renderTargetVector()}
          </svg>

          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={handlePlayPause}
              className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all"
            >
              {isAnimating ? '暂停' : currentStep >= steps.length - 1 ? '重播' : '播放'}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold transition-all"
            >
              重置
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-900 mb-3">当前步骤 {currentStep + 1}/4</h4>
            <p className="text-sm text-slate-700 mb-3">{steps[currentStep].description}</p>
            
            {showStandardBasis && !showNewBasis && (
              <div className="text-sm space-y-1">
                <div className="font-mono">e₁ = [1, 0] <span className="text-blue-600">●</span></div>
                <div className="font-mono">e₂ = [0, 1] <span className="text-green-600">●</span></div>
                <div className="font-mono text-pink-700 font-bold mt-2">
                  v = [{vectorCoords.x1}, {vectorCoords.x2}]
                </div>
                <div className="text-slate-600 text-xs mt-2">
                  = {vectorCoords.x1}e₁ + {vectorCoords.x2}e₂
                </div>
              </div>
            )}

            {showNewBasis && showStandardBasis && (
              <div className="text-sm space-y-1">
                <div className="font-semibold text-slate-700 mb-2">正在切换基...</div>
                <div className="font-mono">a₁ = [1, 2] <span className="text-red-600">●</span></div>
                <div className="font-mono">a₂ = [1, 4] <span className="text-amber-600">●</span></div>
              </div>
            )}

            {showNewBasis && !showStandardBasis && (
              <div className="text-sm space-y-1">
                <div className="font-mono">a₁ = [1, 2] <span className="text-red-600">●</span></div>
                <div className="font-mono">a₂ = [1, 4] <span className="text-amber-600">●</span></div>
                <div className="font-mono text-pink-700 font-bold mt-2">
                  v = [{newCoords[0].toFixed(1)}, {newCoords[1].toFixed(1)}]<sub>新基</sub>
                </div>
                <div className="text-slate-600 text-xs mt-2">
                  = {newCoords[0].toFixed(1)}a₁ + {newCoords[1].toFixed(1)}a₂
                </div>
              </div>
            )}
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3">调整向量 v</h4>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-1">
                  x₁ (标准基): {vectorCoords.x1}
                </label>
                <input
                  type="range"
                  min="0"
                  max="8"
                  step="1"
                  value={vectorCoords.x1}
                  onChange={(e) => setVectorCoords({ ...vectorCoords, x1: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-1">
                  x₂ (标准基): {vectorCoords.x2}
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  value={vectorCoords.x2}
                  onChange={(e) => setVectorCoords({ ...vectorCoords, x2: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
            <h4 className="font-semibold text-green-900 mb-2">坐标变换公式</h4>
            <div className="text-sm font-mono space-y-1 text-slate-700">
              <div>v = Ax</div>
              <div className="text-xs text-slate-600">其中 A = [a₁ | a₂]</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h4 className="font-semibold text-blue-900 mb-2">🎯 核心洞察</h4>
          <p className="text-sm text-slate-700">
            向量本身不变，只是用不同的"尺子"来度量
          </p>
        </div>
        <div className="bg-rose-50 p-4 rounded-lg border-l-4 border-rose-500">
          <h4 className="font-semibold text-rose-900 mb-2">📐 几何意义</h4>
          <p className="text-sm text-slate-700">
            网格线的变化反映了坐标系的旋转和拉伸
          </p>
        </div>
        <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
          <h4 className="font-semibold text-amber-900 mb-2">🔄 可逆性</h4>
          <p className="text-sm text-slate-700">
            只要基向量线性无关，坐标变换就可逆
          </p>
        </div>
      </div>
    </div>
  );
}
