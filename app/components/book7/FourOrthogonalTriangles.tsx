'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FourOrthogonalTriangles() {
  const [activeTriangle, setActiveTriangle] = useState<1 | 2 | 3 | 4>(1);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCalculation, setShowCalculation] = useState(false);

  // 动画步骤配置
  const triangles = {
    1: {
      title: '第一个直角三角形',
      subtitle: '||y - ȳ1||² = ||ŷ - ȳ1||² + ||y - ŷ||²',
      formula: 'SST = SSR + SSE',
      color: 'blue',
      steps: [
        { label: '1. 从原点出发，绘制向量 ŷ - ȳ1（回归解释部分）', vectors: ['v2'] },
        { label: '2. 从 ŷ - ȳ1 末端，绘制垂直向量 y - ŷ（残差）', vectors: ['v2', 'v3'] },
        { label: '3. 连接原点到终点，形成向量 y - ȳ1（总变异）', vectors: ['v1', 'v2', 'v3'] },
        { label: '4. 标注直角，验证勾股定理：SST = SSR + SSE', vectors: ['v1', 'v2', 'v3'], showAngle: true }
      ],
      vectors: {
        v1: { name: 'y - ȳ1', length: 200, angle: 40, color: '#3b82f6', value: 'SST' },
        v2: { name: 'ŷ - ȳ1', length: 160, angle: 40, color: '#10b981', value: 'SSR', from: 'origin' },
        v3: { name: 'y - ŷ', length: 120, angle: 130, color: '#f59e0b', value: 'SSE', from: 'v2' }
      },
      pythagoras: { a: 'SSR', b: 'SSE', c: 'SST', values: { SSR: 160*160, SSE: 120*120, SST: 200*200 } }
    },
    2: {
      title: '第二个直角三角形',
      subtitle: '||y||² = ||ŷ||² + ||ε||²',
      formula: '残差垂直于预测值',
      color: 'purple',
      steps: [
        { label: '1. 从原点出发，绘制预测值向量 ŷ', vectors: ['v2'] },
        { label: '2. 从 ŷ 末端，绘制垂直的残差向量 ε = y - ŷ', vectors: ['v2', 'v3'] },
        { label: '3. 连接原点到终点，形成实际值向量 y', vectors: ['v1', 'v2', 'v3'] },
        { label: '4. 标注直角，验证 ε ⊥ ŷ', vectors: ['v1', 'v2', 'v3'], showAngle: true }
      ],
      vectors: {
        v1: { name: 'y', length: 200, angle: 35, color: '#a855f7', value: '||y||²' },
        v2: { name: 'ŷ', length: 170, angle: 35, color: '#10b981', value: '||ŷ||²', from: 'origin' },
        v3: { name: 'ε', length: 110, angle: 125, color: '#f59e0b', value: '||ε||²', from: 'v2' }
      },
      pythagoras: { a: '||ŷ||²', b: '||ε||²', c: '||y||²', values: { a: 170*170, b: 110*110, c: 200*200 } }
    },
    3: {
      title: '第三个直角三角形',
      subtitle: '(ȳ1)ᵀ(y - ȳ1) = 0',
      formula: 'y的去中心化部分垂直于均值',
      color: 'rose',
      steps: [
        { label: '1. 从原点出发，绘制均值向量 ȳ1', vectors: ['v3'] },
        { label: '2. 从 ȳ1 末端，绘制垂直向量 y - ȳ1（去中心化）', vectors: ['v2', 'v3'] },
        { label: '3. 连接原点到终点，形成向量 y', vectors: ['v1', 'v2', 'v3'] },
        { label: '4. 标注直角，验证正交性', vectors: ['v1', 'v2', 'v3'], showAngle: true }
      ],
      vectors: {
        v1: { name: 'y', length: 200, angle: 50, color: '#f43f5e', value: 'y' },
        v2: { name: 'y - ȳ1', length: 160, angle: 50, color: '#ec4899', value: 'y - ȳ1', from: 'v3' },
        v3: { name: 'ȳ1', length: 120, angle: -40, color: '#64748b', value: 'ȳ1', from: 'origin' }
      },
      pythagoras: null
    },
    4: {
      title: '第四个直角三角形',
      subtitle: 'ȳ1ᵀ(ŷ - ȳ1) = 0',
      formula: '预测值的去中心化部分垂直于均值',
      color: 'emerald',
      steps: [
        { label: '1. 从原点出发，绘制均值向量 ȳ1', vectors: ['v3'] },
        { label: '2. 从 ȳ1 末端，绘制垂直向量 ŷ - ȳ1', vectors: ['v2', 'v3'] },
        { label: '3. 连接原点到终点，形成预测值向量 ŷ', vectors: ['v1', 'v2', 'v3'] },
        { label: '4. 标注直角，这表明 ŷ 的均值等于 ȳ', vectors: ['v1', 'v2', 'v3'], showAngle: true }
      ],
      vectors: {
        v1: { name: 'ŷ', length: 180, angle: 45, color: '#10b981', value: 'ŷ' },
        v2: { name: 'ŷ - ȳ1', length: 150, angle: 45, color: '#059669', value: 'ŷ - ȳ1', from: 'v3' },
        v3: { name: 'ȳ1', length: 100, angle: -45, color: '#64748b', value: 'ȳ1', from: 'origin' }
      },
      pythagoras: null
    }
  };

  // 自动播放逻辑
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      const maxSteps = triangles[activeTriangle].steps.length;
      if (currentStep < maxSteps - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setIsPlaying(false);
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, activeTriangle]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    setShowCalculation(false);
  };

  const handlePlayPause = () => {
    if (currentStep === triangles[activeTriangle].steps.length - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(!isPlaying);
  };

  const current = triangles[activeTriangle];
  const currentStepData = current.steps[currentStep];
  const colorMap: Record<string, { bg: string; border: string; text: string; button: string }> = {
    blue: { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-900', button: 'bg-blue-600 hover:bg-blue-700' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-300', text: 'text-purple-900', button: 'bg-purple-600 hover:bg-purple-700' },
    rose: { bg: 'bg-rose-50', border: 'border-rose-300', text: 'text-rose-900', button: 'bg-rose-600 hover:bg-rose-700' },
    emerald: { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-900', button: 'bg-emerald-600 hover:bg-emerald-700' }
  };
  const colors = colorMap[current.color];

  // SVG绘制带动画
  const renderTriangle = () => {
    const cx = 250;
    const cy = 250;
    const scale = 1.2;

    const { v1, v2, v3 } = current.vectors;
    const visibleVectors = currentStepData.vectors;

    // 计算向量端点
    const calcEnd = (vec: any, startX: number, startY: number) => ({
      x: startX + vec.length * scale * Math.cos((vec.angle * Math.PI) / 180),
      y: startY - vec.length * scale * Math.sin((vec.angle * Math.PI) / 180)
    });

    const v2End = calcEnd(v2, cx, cy);
    const v3Start = v2.from === 'origin' ? { x: cx, y: cy } : v2End;
    const v3End = calcEnd(v3, v3Start.x, v3Start.y);
    const v1End = calcEnd(v1, cx, cy);

    return (
      <svg viewBox="0 0 500 500" className={`w-full h-[400px] border-2 ${colors.border} rounded-lg ${colors.bg}`}>
        <defs>
          <marker id="arrow-v1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill={v1.color} />
          </marker>
          <marker id="arrow-v2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill={v2.color} />
          </marker>
          <marker id="arrow-v3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill={v3.color} />
          </marker>
        </defs>

        {/* 原点 */}
        <circle cx={cx} cy={cy} r="6" fill="#1e293b" />
        <text x={cx - 20} y={cy + 25} className="text-sm font-semibold" fill="#1e293b">原点</text>

        {/* 向量v2 */}
        {visibleVectors.includes('v2') && (
          <AnimatePresence>
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              x1={cx}
              y1={cy}
              x2={v2End.x}
              y2={v2End.y}
              stroke={v2.color}
              strokeWidth="5"
              markerEnd="url(#arrow-v2)"
            />
            <motion.text
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              x={(cx + v2End.x) / 2}
              y={(cy + v2End.y) / 2 + (v2.angle > 0 ? 30 : -15)}
              className="text-sm font-bold"
              fill={v2.color}
            >
              {v2.name}
            </motion.text>
            <motion.circle
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6 }}
              cx={v2End.x}
              cy={v2End.y}
              r="5"
              fill={v2.color}
            />
          </AnimatePresence>
        )}

        {/* 向量v3 */}
        {visibleVectors.includes('v3') && (
          <AnimatePresence>
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              x1={v3Start.x}
              y1={v3Start.y}
              x2={v3End.x}
              y2={v3End.y}
              stroke={v3.color}
              strokeWidth="5"
              markerEnd="url(#arrow-v3)"
            />
            <motion.text
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              x={(v3Start.x + v3End.x) / 2 + 25}
              y={(v3Start.y + v3End.y) / 2}
              className="text-sm font-bold"
              fill={v3.color}
            >
              {v3.name}
            </motion.text>
            <motion.circle
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6 }}
              cx={v3End.x}
              cy={v3End.y}
              r="5"
              fill={v3.color}
            />
          </AnimatePresence>
        )}

        {/* 向量v1（斜边） */}
        {visibleVectors.includes('v1') && (
          <AnimatePresence>
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              x1={cx}
              y1={cy}
              x2={v1End.x}
              y2={v1End.y}
              stroke={v1.color}
              strokeWidth="6"
              markerEnd="url(#arrow-v1)"
            />
            <motion.text
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              x={(cx + v1End.x) / 2 - 30}
              y={(cy + v1End.y) / 2 - 15}
              className="text-sm font-bold"
              fill={v1.color}
            >
              {v1.name}
            </motion.text>
          </AnimatePresence>
        )}

        {/* 直角标记 */}
        {currentStepData.showAngle && (
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            <rect
              x={v2End.x - 12}
              y={v2End.y - 12}
              width="24"
              height="24"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="3"
            />
            <text x={v2End.x + 20} y={v2End.y + 5} className="text-xs font-bold" fill="#f59e0b">
              90°
            </text>
          </motion.g>
        )}
      </svg>
    );
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-indigo-900 mb-2">四个正交关系的动态构建过程</h3>
        <p className="text-indigo-700">
          观察向量如何逐步构建直角三角形，揭示正交关系和方差分解的几何本质
        </p>
      </div>

      {/* 三角形选择器 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {([1, 2, 3, 4] as const).map((num) => {
          const t = triangles[num];
          const isActive = activeTriangle === num;
          const c = colorMap[t.color];
          return (
            <button
              key={num}
              onClick={() => { setActiveTriangle(num); handleReset(); }}
              className={`p-4 rounded-lg border-2 transition-all ${
                isActive
                  ? `${c.bg} ${c.border} shadow-lg scale-105`
                  : 'bg-white border-slate-300 hover:border-slate-400'
              }`}
            >
              <div className={`text-2xl font-bold mb-1 ${isActive ? c.text : 'text-slate-700'}`}>
                {num}
              </div>
              <div className={`text-xs ${isActive ? c.text : 'text-slate-600'}`}>
                {t.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* 动画控制和可视化 */}
      <div className="space-y-4 mb-6">
        {/* 标题和公式 */}
        <div className={`${colors.bg} rounded-xl p-4 border-2 ${colors.border}`}>
          <h4 className={`text-xl font-bold ${colors.text} mb-1`}>{current.title}</h4>
          <div className="font-mono text-lg text-slate-700 mb-2">{current.subtitle}</div>
          <div className={`text-sm ${colors.text} font-semibold`}>{current.formula}</div>
        </div>

        {/* 步骤说明和控制 */}
        <div className="bg-white rounded-xl p-4 border-2 border-slate-300">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-700">步骤 {currentStep + 1} / {current.steps.length}</span>
              <span className={`px-2 py-1 rounded text-xs font-semibold ${colors.bg} ${colors.text}`}>
                {isPlaying ? '播放中' : '已暂停'}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handlePlayPause}
                className={`px-4 py-2 rounded-lg ${colors.button} text-white font-semibold text-sm transition-all`}
              >
                {isPlaying ? '⏸ 暂停' : currentStep === current.steps.length - 1 ? '🔄 重播' : '▶ 播放'}
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-sm transition-all"
              >
                ⏮ 重置
              </button>
            </div>
          </div>
          <div className={`${colors.bg} rounded-lg p-3 border ${colors.border}`}>
            <p className={`text-sm ${colors.text} font-medium`}>{currentStepData.label}</p>
          </div>
          <div className="flex gap-2 mt-3">
            {current.steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => { setCurrentStep(idx); setIsPlaying(false); }}
                className={`flex-1 h-2 rounded-full transition-all ${
                  idx === currentStep ? colors.button : idx < currentStep ? 'bg-slate-400' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 可视化 */}
        <div className="bg-white rounded-xl p-4 border-2 border-slate-300">
          {renderTriangle()}
        </div>

        {/* 勾股定理验证 */}
        {current.pythagoras && currentStep === current.steps.length - 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300"
          >
            <h5 className="text-lg font-bold text-amber-900 mb-3">✓ 勾股定理验证</h5>
            <div className="font-mono text-sm space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-amber-800">{current.pythagoras.a}<sup>2</sup> =</span>
                <span className="text-amber-600">{Object.values(current.pythagoras.values)[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-800">{current.pythagoras.b}<sup>2</sup> =</span>
                <span className="text-amber-600">{Object.values(current.pythagoras.values)[1]}</span>
              </div>
              <div className="border-t-2 border-amber-300 my-2"></div>
              <div className="flex items-center gap-2">
                <span className="text-amber-900 font-bold">{current.pythagoras.c}<sup>2</sup> =</span>
                <span className="text-amber-700 font-bold">{Object.values(current.pythagoras.values)[2]}</span>
                <span className="text-green-600 font-bold ml-2">✓ {Object.values(current.pythagoras.values)[0] + Object.values(current.pythagoras.values)[1]} = {Object.values(current.pythagoras.values)[2]}</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* 四个三角形总结 */}
      <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
        <h4 className="text-lg font-bold text-indigo-900 mb-4">四个正交关系总结</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="font-semibold text-blue-900 mb-1">① 方差分解</div>
              <div className="font-mono text-xs text-blue-800">||y - ȳ1||² = ||ŷ - ȳ1||² + ||y - ŷ||²</div>
              <div className="text-xs text-blue-700 mt-1">用于R²计算</div>
            </div>

            <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
              <div className="font-semibold text-purple-900 mb-1">② 中心化分解</div>
              <div className="font-mono text-xs text-purple-800">||y||² = ||ŷ||² + ||ε||²</div>
              <div className="text-xs text-purple-700 mt-1">ε ⊥ ŷ</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-rose-50 rounded-lg p-3 border border-rose-200">
              <div className="font-semibold text-rose-900 mb-1">③ y的正交分解</div>
              <div className="font-mono text-xs text-rose-800">(y - ȳ1)ᵀ(ȳ1) = 0</div>
              <div className="text-xs text-rose-700 mt-1">y垂直于均值向量</div>
            </div>

            <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
              <div className="font-semibold text-emerald-900 mb-1">④ ŷ的正交分解</div>
              <div className="font-mono text-xs text-emerald-800">(ŷ - ȳ1)ᵀ(ȳ1) = 0</div>
              <div className="text-xs text-emerald-700 mt-1">残差之和为0</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-500">
        <p className="text-sm text-indigo-900">
          <strong>📐 几何直觉：</strong>这四个直角三角形从不同角度展示了回归分析的几何本质。
          第①个用于方差分解和R²计算，第②个揭示残差正交性，第③④个说明均值和残差的关系。
          点击上方按钮切换不同的三角形，点击播放按钮观看向量逐步构建过程。
        </p>
      </div>
    </div>
  );
}
