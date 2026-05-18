'use client';

import { useState, useEffect, useRef } from 'react';

const VectorDecompositionDemo = () => {
  const [vectorX, setVectorX] = useState(4);
  const [vectorY, setVectorY] = useState(3);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showGrid, setShowGrid] = useState(true);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const maxSteps = 3; // 0: 原点, 1: 显示x分量, 2: 显示y分量, 3: 显示合成向量

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= maxSteps) {
            setIsPlaying(false);
            return maxSteps;
          }
          return prev + 1;
        });
      }, 1000 / speed);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, speed]);

  const reset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const scale = 40;
  const originX = 100;
  const originY = 300;

  const endX = originX + vectorX * scale;
  const endY = originY - vectorY * scale;

  const getStepDescription = () => {
    switch (currentStep) {
      case 0:
        return '起点：从原点开始';
      case 1:
        return `步骤1：沿x轴方向移动 ${vectorX}⃗i`;
      case 2:
        return `步骤2：沿y轴方向移动 ${vectorY}⃗j`;
      case 3:
        return `完成：⃗v = ${vectorX}⃗i + ${vectorY}⃗j = [${vectorX}, ${vectorY}]`;
      default:
        return '';
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-800 mb-2">向量分解与合成动画</h3>
        <p className="text-sm text-slate-600">
          观察向量如何由基向量⃗i和⃗j逐步合成
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            x分量: {vectorX}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="1"
            value={vectorX}
            onChange={(e) => {
              setVectorX(Number(e.target.value));
              reset();
            }}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            y分量: {vectorY}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="1"
            value={vectorY}
            onChange={(e) => {
              setVectorY(Number(e.target.value));
              reset();
            }}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            速度: {speed}x
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.5"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={currentStep >= maxSteps}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
        >
          {isPlaying ? '⏸ 暂停' : '▶️ 播放'}
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors"
        >
          🔄 重置
        </button>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={showGrid}
            onChange={(e) => setShowGrid(e.target.checked)}
            className="rounded"
          />
          显示网格
        </label>
        <div className="ml-auto text-sm text-slate-600">
          步骤 {currentStep} / {maxSteps}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-3 rounded-lg mb-4 border-l-4 border-blue-500">
        <p className="text-sm font-semibold text-blue-900">
          {getStepDescription()}
        </p>
      </div>

      <svg width="500" height="400" className="w-full border border-slate-200 rounded-lg bg-slate-50">
        <defs>
          <marker id="arrowhead-blue" markerWidth="10" markerHeight="10" 
            refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
          </marker>
          <marker id="arrowhead-red" markerWidth="10" markerHeight="10" 
            refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
          </marker>
          <marker id="arrowhead-green" markerWidth="10" markerHeight="10" 
            refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#16a34a" />
          </marker>
          <marker id="arrowhead-purple" markerWidth="10" markerHeight="10" 
            refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#7c3aed" />
          </marker>
        </defs>

        {showGrid && (
          <g opacity="0.3">
            {Array.from({ length: 11 }, (_, i) => {
              const x = originX + (i - 5) * scale;
              return (
                <line
                  key={`v-${i}`}
                  x1={x}
                  y1="50"
                  x2={x}
                  y2="350"
                  stroke="#cbd5e1"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
              );
            })}
            {Array.from({ length: 11 }, (_, i) => {
              const y = originY - (i - 5) * scale;
              return (
                <line
                  key={`h-${i}`}
                  x1="50"
                  y1={y}
                  x2="450"
                  y2={y}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
              );
            })}
          </g>
        )}

        <line
          x1="50"
          y1={originY}
          x2="450"
          y2={originY}
          stroke="#94a3b8"
          strokeWidth="2"
        />
        <line
          x1={originX}
          y1="50"
          x2={originX}
          y2="350"
          stroke="#94a3b8"
          strokeWidth="2"
        />

        <text x="460" y={originY + 5} className="text-sm font-bold" fill="#64748b">x</text>
        <text x={originX - 5} y="40" className="text-sm font-bold" fill="#64748b">y</text>

        {currentStep >= 1 && (
          <g>
            <line
              x1={originX}
              y1={originY}
              x2={originX + vectorX * scale}
              y2={originY}
              stroke="#2563eb"
              strokeWidth="3"
              markerEnd="url(#arrowhead-blue)"
              strokeDasharray={currentStep === 1 ? "5,5" : "0"}
              opacity={currentStep === 1 ? 1 : 0.6}
            />
            <text
              x={originX + (vectorX * scale) / 2}
              y={originY - 10}
              className="text-sm font-bold"
              fill="#2563eb"
              textAnchor="middle"
            >
              {vectorX}⃗i
            </text>
          </g>
        )}

        {currentStep >= 2 && (
          <g>
            <line
              x1={originX + vectorX * scale}
              y1={originY}
              x2={originX + vectorX * scale}
              y2={originY - vectorY * scale}
              stroke="#dc2626"
              strokeWidth="3"
              markerEnd="url(#arrowhead-red)"
              strokeDasharray={currentStep === 2 ? "5,5" : "0"}
              opacity={currentStep === 2 ? 1 : 0.6}
            />
            <text
              x={originX + vectorX * scale + 15}
              y={originY - (vectorY * scale) / 2}
              className="text-sm font-bold"
              fill="#dc2626"
              textAnchor="start"
            >
              {vectorY}⃗j
            </text>
          </g>
        )}

        {currentStep >= 3 && (
          <g>
            <line
              x1={originX}
              y1={originY}
              x2={endX - 5}
              y2={endY}
              stroke="#16a34a"
              strokeWidth="4"
              markerEnd="url(#arrowhead-green)"
            />
            <text
              x={(originX + endX) / 2 - 20}
              y={(originY + endY) / 2}
              className="text-base font-bold"
              fill="#16a34a"
            >
              ⃗v
            </text>
            <circle cx={endX} cy={endY} r="5" fill="#16a34a" />
            <text
              x={endX + 10}
              y={endY - 10}
              className="text-xs"
              fill="#16a34a"
            >
              ({vectorX}, {vectorY})
            </text>
          </g>
        )}

        <circle cx={originX} cy={originY} r="4" fill="#1e293b" />
        <text x={originX - 10} y={originY + 20} className="text-xs" fill="#1e293b">O</text>

        <line
          x1={originX}
          y1={originY}
          x2={originX + scale}
          y2={originY}
          stroke="#2563eb"
          strokeWidth="1.5"
          markerEnd="url(#arrowhead-blue)"
          opacity="0.3"
        />
        <text x={originX + scale / 2} y={originY + 20} className="text-xs" fill="#2563eb">⃗i</text>

        <line
          x1={originX}
          y1={originY}
          x2={originX}
          y2={originY - scale}
          stroke="#dc2626"
          strokeWidth="1.5"
          markerEnd="url(#arrowhead-red)"
          opacity="0.3"
        />
        <text x={originX - 20} y={originY - scale / 2} className="text-xs" fill="#dc2626">⃗j</text>
      </svg>

      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">💡 理解向量分解</h4>
          <p className="text-sm text-slate-700">
            向量分解是将一个向量表示为基向量的线性组合。任意二维向量⃗v都可以唯一地表示为 ⃗v = x⃗i + y⃗j。
          </p>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">🎯 探索建议</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 调节x、y分量观察向量变化</li>
            <li>• 尝试负值，观察方向变化</li>
            <li>• 注意分量的顺序和几何意义</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VectorDecompositionDemo;
