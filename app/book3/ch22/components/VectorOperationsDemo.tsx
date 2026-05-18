'use client';

import { useState, useEffect, useRef } from 'react';

type OperationType = 'addition' | 'subtraction' | 'scalar';

const VectorOperationsDemo = () => {
  const [vectorAX, setVectorAX] = useState(4);
  const [vectorAY, setVectorAY] = useState(1);
  const [vectorBX, setVectorBX] = useState(1);
  const [vectorBY, setVectorBY] = useState(3);
  const [scalar, setScalar] = useState(2);
  const [operation, setOperation] = useState<OperationType>('addition');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const maxSteps = operation === 'scalar' ? 2 : 3;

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
      }, 1200 / speed);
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
  }, [isPlaying, speed, maxSteps]);

  const reset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  useEffect(() => {
    reset();
  }, [operation]);

  const scale = 40;
  const originX = 100;
  const originY = 300;

  const resultX = operation === 'addition' ? vectorAX + vectorBX : 
                  operation === 'subtraction' ? vectorAX - vectorBX : 
                  vectorAX * scalar;
  const resultY = operation === 'addition' ? vectorAY + vectorBY : 
                  operation === 'subtraction' ? vectorAY - vectorBY : 
                  vectorAY * scalar;

  const getStepDescription = () => {
    if (operation === 'addition') {
      switch (currentStep) {
        case 0: return '步骤0：绘制向量⃗a';
        case 1: return '步骤1：绘制向量⃗b';
        case 2: return '步骤2：将⃗b平移到⃗a的终点';
        case 3: return `完成：⃗a + ⃗b = [${resultX}, ${resultY}]`;
        default: return '';
      }
    } else if (operation === 'subtraction') {
      switch (currentStep) {
        case 0: return '步骤0：绘制向量⃗a';
        case 1: return '步骤1：绘制向量⃗b';
        case 2: return '步骤2：从⃗b的终点指向⃗a的终点';
        case 3: return `完成：⃗a - ⃗b = [${resultX}, ${resultY}]`;
        default: return '';
      }
    } else {
      switch (currentStep) {
        case 0: return '步骤0：绘制原向量⃗a';
        case 1: return `步骤1：缩放${scalar}倍`;
        case 2: return `完成：${scalar}⃗a = [${resultX}, ${resultY}]`;
        default: return '';
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-800 mb-2">向量运算动画演示</h3>
        <p className="text-sm text-slate-600">
          观察向量加法、减法和标量乘法的几何过程
        </p>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          选择运算类型
        </label>
        <div className="flex gap-2">
          <button
            onClick={() => setOperation('addition')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              operation === 'addition'
                ? 'bg-blue-500 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            ⃗a + ⃗b
          </button>
          <button
            onClick={() => setOperation('subtraction')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              operation === 'subtraction'
                ? 'bg-red-500 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            ⃗a - ⃗b
          </button>
          <button
            onClick={() => setOperation('scalar')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              operation === 'scalar'
                ? 'bg-purple-500 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            k⃗a
          </button>
        </div>
      </div>

      {operation !== 'scalar' && (
        <div className="grid md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-blue-700 mb-2">
              ⃗a_x: {vectorAX}
            </label>
            <input
              type="range"
              min="-5"
              max="5"
              step="1"
              value={vectorAX}
              onChange={(e) => { setVectorAX(Number(e.target.value)); reset(); }}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-blue-700 mb-2">
              ⃗a_y: {vectorAY}
            </label>
            <input
              type="range"
              min="-5"
              max="5"
              step="1"
              value={vectorAY}
              onChange={(e) => { setVectorAY(Number(e.target.value)); reset(); }}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-red-700 mb-2">
              ⃗b_x: {vectorBX}
            </label>
            <input
              type="range"
              min="-5"
              max="5"
              step="1"
              value={vectorBX}
              onChange={(e) => { setVectorBX(Number(e.target.value)); reset(); }}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-red-700 mb-2">
              ⃗b_y: {vectorBY}
            </label>
            <input
              type="range"
              min="-5"
              max="5"
              step="1"
              value={vectorBY}
              onChange={(e) => { setVectorBY(Number(e.target.value)); reset(); }}
              className="w-full"
            />
          </div>
        </div>
      )}

      {operation === 'scalar' && (
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-blue-700 mb-2">
              ⃗a_x: {vectorAX}
            </label>
            <input
              type="range"
              min="-5"
              max="5"
              step="1"
              value={vectorAX}
              onChange={(e) => { setVectorAX(Number(e.target.value)); reset(); }}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-blue-700 mb-2">
              ⃗a_y: {vectorAY}
            </label>
            <input
              type="range"
              min="-5"
              max="5"
              step="1"
              value={vectorAY}
              onChange={(e) => { setVectorAY(Number(e.target.value)); reset(); }}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-purple-700 mb-2">
              标量 k: {scalar}
            </label>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.5"
              value={scalar}
              onChange={(e) => { setScalar(Number(e.target.value)); reset(); }}
              className="w-full"
            />
          </div>
        </div>
      )}

      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={currentStep >= maxSteps}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
        >
          {isPlaying ? '⏸ 暂停' : '▶️ 播放'}
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors"
        >
          🔄 重置
        </button>
        <div>
          <label className="text-sm font-semibold text-slate-700 mr-2">速度: {speed}x</label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.5"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-24"
          />
        </div>
        <div className="ml-auto text-sm text-slate-600">
          步骤 {currentStep} / {maxSteps}
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-3 rounded-lg mb-4 border-l-4 border-emerald-500">
        <p className="text-sm font-semibold text-emerald-900">
          {getStepDescription()}
        </p>
      </div>

      <svg width="500" height="400" className="w-full border border-slate-200 rounded-lg bg-slate-50">
        <defs>
          <marker id="arrow-blue-op" markerWidth="10" markerHeight="10" 
            refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
          </marker>
          <marker id="arrow-red-op" markerWidth="10" markerHeight="10" 
            refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
          </marker>
          <marker id="arrow-green-op" markerWidth="10" markerHeight="10" 
            refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#16a34a" />
          </marker>
          <marker id="arrow-purple-op" markerWidth="10" markerHeight="10" 
            refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#7c3aed" />
          </marker>
        </defs>

        <line x1="50" y1={originY} x2="450" y2={originY} stroke="#94a3b8" strokeWidth="2" />
        <line x1={originX} y1="50" x2={originX} y2="350" stroke="#94a3b8" strokeWidth="2" />

        <text x="460" y={originY + 5} className="text-sm font-bold" fill="#64748b">x</text>
        <text x={originX - 5} y="40" className="text-sm font-bold" fill="#64748b">y</text>

        {currentStep >= 0 && operation !== 'scalar' && (
          <g>
            <line
              x1={originX}
              y1={originY}
              x2={originX + vectorAX * scale - 5}
              y2={originY - vectorAY * scale}
              stroke="#2563eb"
              strokeWidth="3"
              markerEnd="url(#arrow-blue-op)"
              opacity={currentStep === 0 ? 1 : 0.5}
            />
            <text
              x={originX + (vectorAX * scale) / 2}
              y={originY - (vectorAY * scale) / 2 - 15}
              className="text-sm font-bold"
              fill="#2563eb"
            >
              ⃗a [{vectorAX}, {vectorAY}]
            </text>
          </g>
        )}

        {currentStep >= 1 && operation === 'addition' && (
          <g>
            <line
              x1={originX}
              y1={originY}
              x2={originX + vectorBX * scale - 5}
              y2={originY - vectorBY * scale}
              stroke="#dc2626"
              strokeWidth="3"
              markerEnd="url(#arrow-red-op)"
              opacity={currentStep === 1 ? 1 : 0.3}
            />
            <text
              x={originX + (vectorBX * scale) / 2 + 10}
              y={originY - (vectorBY * scale) / 2 + 20}
              className="text-sm font-bold"
              fill="#dc2626"
            >
              ⃗b [{vectorBX}, {vectorBY}]
            </text>
          </g>
        )}

        {currentStep >= 1 && operation === 'subtraction' && (
          <g>
            <line
              x1={originX}
              y1={originY}
              x2={originX + vectorBX * scale - 5}
              y2={originY - vectorBY * scale}
              stroke="#dc2626"
              strokeWidth="3"
              markerEnd="url(#arrow-red-op)"
              opacity={currentStep === 1 ? 1 : 0.3}
            />
            <text
              x={originX + (vectorBX * scale) / 2 + 10}
              y={originY - (vectorBY * scale) / 2 + 20}
              className="text-sm font-bold"
              fill="#dc2626"
            >
              ⃗b [{vectorBX}, {vectorBY}]
            </text>
          </g>
        )}

        {currentStep >= 2 && operation === 'addition' && (
          <g>
            <line
              x1={originX + vectorAX * scale}
              y1={originY - vectorAY * scale}
              x2={originX + vectorAX * scale + vectorBX * scale - 5}
              y2={originY - vectorAY * scale - vectorBY * scale}
              stroke="#dc2626"
              strokeWidth="3"
              strokeDasharray="5,5"
              markerEnd="url(#arrow-red-op)"
              opacity={0.7}
            />
          </g>
        )}

        {currentStep >= 2 && operation === 'subtraction' && (
          <g>
            <line
              x1={originX + vectorBX * scale}
              y1={originY - vectorBY * scale}
              x2={originX + vectorAX * scale - 5}
              y2={originY - vectorAY * scale}
              stroke="#16a34a"
              strokeWidth="3.5"
              strokeDasharray="5,5"
              markerEnd="url(#arrow-green-op)"
              opacity={currentStep === 2 ? 1 : 0.7}
            />
          </g>
        )}

        {currentStep >= 3 && (operation === 'addition' || operation === 'subtraction') && (
          <g>
            <line
              x1={originX}
              y1={originY}
              x2={originX + resultX * scale - 5}
              y2={originY - resultY * scale}
              stroke="#16a34a"
              strokeWidth="4"
              markerEnd="url(#arrow-green-op)"
            />
            <text
              x={originX + (resultX * scale) / 2 - 30}
              y={originY - (resultY * scale) / 2 - 20}
              className="text-base font-bold"
              fill="#16a34a"
            >
              {operation === 'addition' ? '⃗a + ⃗b' : '⃗a - ⃗b'}
            </text>
            <circle 
              cx={originX + resultX * scale} 
              cy={originY - resultY * scale} 
              r="5" 
              fill="#16a34a" 
            />
            <text
              x={originX + resultX * scale + 10}
              y={originY - resultY * scale - 10}
              className="text-xs"
              fill="#16a34a"
            >
              [{resultX}, {resultY}]
            </text>
          </g>
        )}

        {operation === 'scalar' && currentStep >= 0 && (
          <g>
            <line
              x1={originX}
              y1={originY}
              x2={originX + vectorAX * scale - 5}
              y2={originY - vectorAY * scale}
              stroke="#2563eb"
              strokeWidth="3"
              markerEnd="url(#arrow-blue-op)"
              opacity={currentStep === 0 ? 1 : 0.4}
            />
            <text
              x={originX + (vectorAX * scale) / 2}
              y={originY - (vectorAY * scale) / 2 - 15}
              className="text-sm font-bold"
              fill="#2563eb"
            >
              ⃗a
            </text>
          </g>
        )}

        {operation === 'scalar' && currentStep >= 1 && (
          <g>
            <line
              x1={originX}
              y1={originY}
              x2={originX + resultX * scale - 5}
              y2={originY - resultY * scale}
              stroke="#7c3aed"
              strokeWidth="4"
              markerEnd="url(#arrow-purple-op)"
            />
            <text
              x={originX + (resultX * scale) / 2 - 20}
              y={originY - (resultY * scale) / 2 + 30}
              className="text-base font-bold"
              fill="#7c3aed"
            >
              {scalar}⃗a
            </text>
            <circle 
              cx={originX + resultX * scale} 
              cy={originY - resultY * scale} 
              r="5" 
              fill="#7c3aed" 
            />
            <text
              x={originX + resultX * scale + 10}
              y={originY - resultY * scale - 10}
              className="text-xs"
              fill="#7c3aed"
            >
              [{resultX}, {resultY}]
            </text>
          </g>
        )}

        <circle cx={originX} cy={originY} r="4" fill="#1e293b" />
        <text x={originX - 10} y={originY + 20} className="text-xs" fill="#1e293b">O</text>
      </svg>

      <div className="mt-4 grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">➕ 向量加法</h4>
          <p className="text-sm text-slate-700">
            平行四边形法则：将⃗b平移到⃗a的终点，从原点到新终点就是⃗a + ⃗b
          </p>
        </div>

        <div className="bg-red-50 p-4 rounded-lg">
          <h4 className="font-semibold text-red-900 mb-2">➖ 向量减法</h4>
          <p className="text-sm text-slate-700">
            ⃗a - ⃗b 是从⃗b的终点指向⃗a的终点的向量
          </p>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">✖️ 标量乘法</h4>
          <p className="text-sm text-slate-700">
            k {'>'} 0时拉长，k {'<'} 0时反向，|k| 决定缩放比例
          </p>
        </div>
      </div>
    </div>
  );
};

export default VectorOperationsDemo;
