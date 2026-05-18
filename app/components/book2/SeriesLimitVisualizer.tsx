'use client';

import React, { useState, useMemo, useEffect } from 'react';

type VisualizationType = 'nested' | 'zeno';

export default function SeriesLimitVisualizer() {
  const maxTerms = 15;
  const [visualType, setVisualType] = useState<VisualizationType>('nested');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showLabels, setShowLabels] = useState(true);
  const [showFormula, setShowFormula] = useState(true);

  const { rectangles, allRectangles, partialSum, limit, formula } = useMemo(() => {
    if (visualType === 'nested') {
      const allRects = Array.from({ length: maxTerms }, (_, i) => {
        const size = Math.pow(0.5, i + 1);
        return {
          x: size,
          y: size,
          width: size,
          height: size,
          value: size * size,
          term: `(1/2)^${2*(i+1)}`,
          color: `hsl(${200 + (i / maxTerms) * 160}, 70%, ${65 - (i / maxTerms) * 15}%)`
        };
      });
      
      const visibleRects = allRects.slice(0, currentStep + 1);
      const sum = visibleRects.reduce((acc, r) => acc + r.value, 0);
      
      return { 
        rectangles: visibleRects,
        allRectangles: allRects,
        partialSum: sum, 
        limit: 1/3,
        formula: '∑(1/2)^(2n) = 1/3'
      };
    } else {
      const allRects = Array.from({ length: maxTerms }, (_, i) => {
        const x = 1 - Math.pow(0.5, Math.floor((i + 1) / 2));
        const y = 1 - Math.pow(0.5, Math.floor(i / 2));
        const width = Math.pow(0.5, Math.ceil((i + 1) / 2));
        const height = Math.pow(0.5, Math.floor((i + 1) / 2));
        
        return {
          x,
          y,
          width,
          height,
          value: width * height,
          term: `1/${Math.pow(2, i+1)}`,
          color: `hsl(${200 + (i / maxTerms) * 160}, 70%, ${65 - (i / maxTerms) * 15}%)`
        };
      });
      
      const visibleRects = allRects.slice(0, currentStep + 1);
      const sum = visibleRects.reduce((acc, r) => acc + r.value, 0);
      
      return { 
        rectangles: visibleRects,
        allRectangles: allRects,
        partialSum: sum, 
        limit: 1,
        formula: '∑1/2^n = 1'
      };
    }
  }, [currentStep, visualType]);

  const pathPoints = useMemo(() => {
    if (visualType !== 'zeno') return '';
    
    const points: string[] = ['0,1'];
    
    for (let i = 0; i <= currentStep; i++) {
      const x = 1 - Math.pow(0.5, Math.floor((i + 1) / 2));
      const y = 1 - Math.pow(0.5, Math.floor(i / 2));
      points.push(`${x},${y}`);
    }
    
    return points.join(' ');
  }, [currentStep, visualType]);

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= maxTerms - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1000 / speed);

    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const convergencePercent = ((partialSum / limit) * 100).toFixed(2);
  const currentArea = rectangles[rectangles.length - 1]?.value || 0;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">∑ 数列求和极限：逐步构建动画</h3>
        <p className="text-slate-600 text-sm mb-4">
          通过逐步添加矩形的动画，展示无穷级数如何逐渐逼近极限值。观察每增加一项，部分和如何变化。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            可视化模式
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setVisualType('nested');
                handleReset();
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                visualType === 'nested'
                  ? 'bg-amber-500 text-white shadow-md'
                  : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
              }`}
            >
              📦 嵌套正方形
            </button>
            <button
              onClick={() => {
                setVisualType('zeno');
                handleReset();
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                visualType === 'zeno'
                  ? 'bg-yellow-500 text-white shadow-md'
                  : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
              }`}
            >
              🏃 日取其半
            </button>
          </div>
          
          <div className="mt-4 p-3 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-700 space-y-1">
              {visualType === 'nested' ? (
                <>
                  <div><strong>级数：</strong>∑(1/2)²ⁿ，n=1→∞</div>
                  <div><strong>通项：</strong>{rectangles[rectangles.length - 1]?.term || '...'}</div>
                  <div><strong>极限：</strong>S = (1/4)/(3/4) = 1/3</div>
                </>
              ) : (
                <>
                  <div><strong>级数：</strong>1/2 + 1/4 + 1/8 + ...</div>
                  <div><strong>通项：</strong>{rectangles[rectangles.length - 1]?.term || '...'}</div>
                  <div><strong>极限：</strong>S = 1/(1-1/2) = 1</div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePlayPause}
              className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                isPlaying
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              {isPlaying ? (
                <>
                  <span>⏸</span>
                  <span>暂停</span>
                </>
              ) : (
                <>
                  <span>▶</span>
                  <span>播放</span>
                </>
              )}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg font-medium transition"
            >
              🔄 重置
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 flex justify-between">
              <span>动画速度: {speed}x</span>
              <span className="text-xs text-slate-500">步骤: {currentStep + 1} / {maxTerms}</span>
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
                className="w-4 h-4 text-amber-600 rounded"
              />
              <span className="text-sm text-slate-700">显示数值标签</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showFormula}
                onChange={(e) => setShowFormula(e.target.checked)}
                className="w-4 h-4 text-amber-600 rounded"
              />
              <span className="text-sm text-slate-700">显示公式推导</span>
            </label>
          </div>

          <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg border-2 border-amber-200">
            <div className="text-sm font-semibold text-amber-900 mb-2">📊 当前状态</div>
            <div className="text-xs text-amber-800 space-y-1">
              <div>当前项: 第 {currentStep + 1} 项</div>
              <div>当前面积: {currentArea.toFixed(6)}</div>
              <div>部分和 S<sub>{currentStep + 1}</sub> = {partialSum.toFixed(6)}</div>
              <div>极限值 S<sub>∞</sub> = {limit.toFixed(6)}</div>
              <div className="font-semibold text-amber-900 mt-2">
                收敛度：{convergencePercent}%
              </div>
            </div>
            <div className="mt-2 bg-amber-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-amber-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${convergencePercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {showFormula && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">📐 公式推导</h4>
          <div className="text-xs text-blue-800 space-y-1 font-mono">
            {visualType === 'nested' ? (
              <>
                <div>S = (1/2)² + (1/2)⁴ + (1/2)⁶ + ...</div>
                <div>S = 1/4 + 1/16 + 1/64 + ...</div>
                <div>这是首项 a = 1/4，公比 r = 1/4 的几何级数</div>
                <div className="font-semibold mt-2">S = a/(1-r) = (1/4)/(1-1/4) = (1/4)/(3/4) = 1/3</div>
              </>
            ) : (
              <>
                <div>S = 1/2 + 1/4 + 1/8 + 1/16 + ...</div>
                <div>这是首项 a = 1/2，公比 r = 1/2 的几何级数</div>
                <div className="font-semibold mt-2">S = a/(1-r) = (1/2)/(1-1/2) = (1/2)/(1/2) = 1</div>
                <div className="mt-2 text-blue-900">&quot;日取其半，万世不竭&quot; - 芝诺悖论</div>
              </>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-center mb-6 bg-slate-50 rounded-lg p-4">
        <svg
          width="550"
          height="550"
          viewBox="-0.05 -0.05 1.15 1.15"
          className="border-2 border-slate-300 rounded bg-white shadow-inner"
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="0.01" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          <rect x="0" y="0" width="1" height="1" fill="none" stroke="#94a3b8" strokeWidth="0.004" strokeDasharray="0.02,0.01" />
          
          {visualType === 'zeno' && pathPoints && (
            <>
              <polyline
                points={pathPoints}
                fill="none"
                stroke="#ef4444"
                strokeWidth="0.006"
                strokeDasharray="0.015,0.008"
                opacity="0.8"
              />
              <circle cx="0" cy="1" r="0.012" fill="#ef4444">
                <title>起点 (0, 1)</title>
              </circle>
              {currentStep > 0 && (
                <circle 
                  cx={rectangles[rectangles.length - 1]?.x || 0} 
                  cy={rectangles[rectangles.length - 1]?.y || 0} 
                  r="0.012" 
                  fill="#ef4444"
                  filter="url(#glow)"
                >
                  <title>当前位置</title>
                  <animate
                    attributeName="r"
                    values="0.012;0.018;0.012"
                    dur="1s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
            </>
          )}

          {rectangles.map((rect, i) => {
            const isLatest = i === rectangles.length - 1;
            return (
              <g key={i}>
                <rect
                  x={rect.x}
                  y={rect.y}
                  width={rect.width}
                  height={rect.height}
                  fill={rect.color}
                  stroke={isLatest ? "#1e40af" : "#1e293b"}
                  strokeWidth={isLatest ? "0.004" : "0.002"}
                  opacity={isLatest ? "0.95" : "0.85"}
                  filter={isLatest ? "url(#glow)" : "none"}
                >
                  <title>第{i+1}项: 面积 = {rect.value.toFixed(6)}</title>
                  {isLatest && (
                    <animate
                      attributeName="opacity"
                      values="0;0.95"
                      dur="0.5s"
                      fill="freeze"
                    />
                  )}
                </rect>
                {showLabels && rect.width > 0.05 && (
                  <text
                    x={rect.x + rect.width / 2}
                    y={rect.y + rect.height / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={Math.max(rect.width * 0.12, 0.018)}
                    fill={isLatest ? "#1e40af" : "#1e293b"}
                    fontWeight={isLatest ? "bold" : "normal"}
                  >
                    {i + 1}
                  </text>
                )}
              </g>
            );
          })}

          <line x1="0" y1="0" x2="1" y2="0" stroke="#475569" strokeWidth="0.004" />
          <line x1="0" y1="0" x2="0" y2="1" stroke="#475569" strokeWidth="0.004" />
          <line x1="1" y1="0" x2="1" y2="1" stroke="#475569" strokeWidth="0.004" />
          <line x1="0" y1="1" x2="1" y2="1" stroke="#475569" strokeWidth="0.004" />
          
          {[0, 0.25, 0.5, 0.75, 1].map(tick => (
            <React.Fragment key={tick}>
              <text
                x={tick}
                y={1.06}
                textAnchor="middle"
                fontSize="0.025"
                fill="#475569"
              >
                {tick}
              </text>
              <text
                x={-0.04}
                y={1 - tick}
                textAnchor="end"
                dominantBaseline="middle"
                fontSize="0.025"
                fill="#475569"
              >
                {tick}
              </text>
            </React.Fragment>
          ))}
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg">
          <h4 className="font-semibold text-amber-900 mb-2">📦 逐步构建</h4>
          <p className="text-sm text-amber-800">
            每次添加一个新矩形，观察面积如何变化。
            最新添加的矩形用蓝色边框高亮显示。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-yellow-50 to-lime-50 rounded-lg">
          <h4 className="font-semibold text-yellow-900 mb-2">📈 收敛过程</h4>
          <p className="text-sm text-yellow-800">
            部分和随着项数增加逐渐逼近极限值，
            但永远无法完全达到，这就是极限的本质。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-lime-50 to-green-50 rounded-lg">
          <h4 className="font-semibold text-lime-900 mb-2">🔴 轨迹线</h4>
          <p className="text-sm text-lime-800">
            "日取其半"模式中，红色虚线展示从(0,1)
            向(1,1)逼近的过程，体现芝诺悖论。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          点击播放按钮观看矩形逐个添加的动画。嵌套模式中，正方形越来越小，向右上角逼近。
          日取其半模式中，红色轨迹线显示"每次前进剩余距离的一半"的过程。
          观察收敛度进度条，看部分和如何逐渐接近极限值。调整速度可以更清楚地观察每一步的变化。
          最新添加的矩形会闪烁并用蓝色边框标注，帮助您跟踪当前步骤。
        </p>
      </div>
    </div>
  );
}
