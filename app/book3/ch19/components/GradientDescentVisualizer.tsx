'use client';

import { useState, useEffect } from 'react';

interface Point {
  x: number;
  y: number;
  value: number;
}

export default function GradientDescentVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [learningRate, setLearningRate] = useState(0.1);
  const [path, setPath] = useState<Point[]>([]);
  const [showGradient, setShowGradient] = useState(true);

  const f = (x: number) => x * x;
  const df = (x: number) => 2 * x;

  const initializePath = (alpha: number) => {
    const points: Point[] = [];
    let x = 10;
    points.push({ x, y: f(x), value: x });
    
    for (let i = 0; i < 15; i++) {
      const grad = df(x);
      x = x - alpha * grad;
      if (Math.abs(x) < 0.01) break;
      points.push({ x, y: f(x), value: x });
    }
    
    return points;
  };

  useEffect(() => {
    setPath(initializePath(learningRate));
    setCurrentStep(0);
  }, [learningRate]);

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= path.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1000 / speed);

    return () => clearInterval(interval);
  }, [isPlaying, speed, path.length]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const scaleX = (x: number) => 400 + x * 30;
  const scaleY = (y: number) => 350 - y * 2;

  const currentPoint = path[currentStep];
  const nextPoint = currentStep < path.length - 1 ? path[currentStep + 1] : null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">梯度下降动画演示：f(x) = x²</h3>
        <p className="text-sm text-slate-600">观察从起点 x₀ = 10 逐步下降到最小值点 x* = 0 的过程</p>
      </div>

      <svg viewBox="0 0 800 400" className="w-full h-auto border border-slate-200 rounded">
        <defs>
          <marker id="arrowGrad" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
          </marker>
          <marker id="gradientArrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#ef4444" />
          </marker>
        </defs>

        <line x1="50" y1="350" x2="750" y2="350" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="400" y1="370" x2="400" y2="30" stroke="#cbd5e1" strokeWidth="2" />
        
        <text x="750" y="370" className="text-xs fill-slate-600">x</text>
        <text x="410" y="30" className="text-xs fill-slate-600">f(x)</text>

        <path
          d={(() => {
            const points: string[] = [];
            for (let i = -12; i <= 12; i += 0.1) {
              const px = scaleX(i);
              const py = scaleY(f(i));
              points.push(`${px},${py}`);
            }
            return 'M ' + points.join(' L ');
          })()}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
        />

        {path.slice(0, currentStep + 1).map((point, i) => {
          if (i === 0) return null;
          const prev = path[i - 1];
          return (
            <line
              key={i}
              x1={scaleX(prev.value)}
              y1={scaleY(prev.y)}
              x2={scaleX(point.value)}
              y2={scaleY(point.y)}
              stroke="#3b82f6"
              strokeWidth="3"
              markerEnd="url(#arrowGrad)"
            />
          );
        })}

        {path.slice(0, currentStep + 1).map((point, i) => (
          <g key={`point-${i}`}>
            <circle
              cx={scaleX(point.value)}
              cy={scaleY(point.y)}
              r={i === currentStep ? 8 : 5}
              fill={i === currentStep ? "#3b82f6" : "#60a5fa"}
              stroke={i === currentStep ? "#fff" : "none"}
              strokeWidth="2"
            >
              {i === currentStep && (
                <animate
                  attributeName="r"
                  values="8;10;8"
                  dur="1s"
                  repeatCount="indefinite"
                />
              )}
            </circle>
            {i === 0 && (
              <text x={scaleX(point.value)} y={scaleY(point.y) - 15} className="text-xs fill-green-600 font-semibold" textAnchor="middle">
                起点 x₀
              </text>
            )}
          </g>
        ))}

        {showGradient && currentPoint && nextPoint && (
          <g>
            <line
              x1={scaleX(currentPoint.value)}
              y1={scaleY(currentPoint.y)}
              x2={scaleX(currentPoint.value) - df(currentPoint.value) * 30}
              y2={scaleY(currentPoint.y)}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5,5"
              markerEnd="url(#gradientArrow)"
            />
            <text
              x={scaleX(currentPoint.value) - df(currentPoint.value) * 15}
              y={scaleY(currentPoint.y) - 10}
              className="text-xs fill-red-600 font-semibold"
              textAnchor="middle"
            >
              -∇f = -{df(currentPoint.value).toFixed(1)}
            </text>
          </g>
        )}

        <circle cx={scaleX(0)} cy={scaleY(0)} r="8" fill="#10b981" stroke="#fff" strokeWidth="2" />
        <text x={scaleX(0)} y={scaleY(0) + 25} className="text-xs fill-green-600 font-bold" textAnchor="middle">
          最小值点 x* = 0
        </text>
      </svg>

      <div className="mt-4 bg-slate-50 p-4 rounded">
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-slate-600">当前步骤：</span>
            <span className="font-mono font-semibold text-blue-600 ml-1">{currentStep} / {path.length - 1}</span>
          </div>
          <div>
            <span className="text-slate-600">当前位置：</span>
            <span className="font-mono font-semibold text-blue-600 ml-1">x = {currentPoint?.value.toFixed(3)}</span>
          </div>
          <div>
            <span className="text-slate-600">函数值：</span>
            <span className="font-mono font-semibold text-blue-600 ml-1">f(x) = {currentPoint?.y.toFixed(3)}</span>
          </div>
        </div>
        {currentStep > 0 && currentStep < path.length - 1 && (
          <div className="mt-2 text-sm">
            <span className="text-slate-600">梯度：</span>
            <span className="font-mono font-semibold text-red-600 ml-1">∇f = {df(currentPoint.value).toFixed(3)}</span>
            <span className="text-slate-600 ml-3">更新：</span>
            <span className="font-mono text-slate-700 ml-1">
              x<sub>{currentStep + 1}</sub> = {currentPoint.value.toFixed(3)} - {learningRate} × {df(currentPoint.value).toFixed(3)} = {(currentPoint.value - learningRate * df(currentPoint.value)).toFixed(3)}
            </span>
          </div>
        )}
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={currentStep >= path.length - 1}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
          >
            {isPlaying ? '⏸ 暂停' : '▶ 播放'}
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
          >
            🔄 重置
          </button>
          <button
            onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
            disabled={currentStep === 0}
            className="px-4 py-2 bg-slate-400 hover:bg-slate-500 disabled:bg-slate-200 text-white rounded-lg font-semibold transition-colors"
          >
            ← 上一步
          </button>
          <button
            onClick={() => currentStep < path.length - 1 && setCurrentStep(currentStep + 1)}
            disabled={currentStep >= path.length - 1}
            className="px-4 py-2 bg-slate-400 hover:bg-slate-500 disabled:bg-slate-200 text-white rounded-lg font-semibold transition-colors"
          >
            下一步 →
          </button>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            速度：{speed.toFixed(1)}x
          </label>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            学习率 α：{learningRate.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.01"
            max="0.5"
            step="0.01"
            value={learningRate}
            onChange={(e) => setLearningRate(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>太小（慢）</span>
            <span>合适</span>
            <span>太大（不稳定）</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="showGradient"
            checked={showGradient}
            onChange={(e) => setShowGradient(e.target.checked)}
            className="w-4 h-4"
          />
          <label htmlFor="showGradient" className="text-sm text-slate-700">
            显示梯度方向
          </label>
        </div>
      </div>

      <div className="mt-4 bg-blue-50 border-l-4 border-blue-500 p-3">
        <p className="text-sm text-blue-900">
          <strong>💡 观察要点：</strong>
          学习率过小时收敛慢，过大时可能振荡。观察每步更新如何沿负梯度方向减小函数值。
        </p>
      </div>
    </div>
  );
}
