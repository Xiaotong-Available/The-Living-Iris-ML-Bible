'use client';

import { useState, useEffect } from 'react';

interface PathPoint {
  x: number;
  y: number;
}

interface Algorithm {
  name: string;
  color: string;
  path: PathPoint[];
  current: number;
}

export default function OptimizationComparison() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [selectedAlgorithms, setSelectedAlgorithms] = useState<string[]>(['gd', 'momentum', 'adam']);
  
  const f = (x: number, y: number) => x * x + y * y;
  
  const generatePath = (algorithm: string, startX: number, startY: number, steps: number) => {
    const path: PathPoint[] = [{ x: startX, y: startY }];
    let x = startX;
    let y = startY;
    let vx = 0;
    let vy = 0;
    let mx = 0;
    let my = 0;
    let vx_adam = 0;
    let vy_adam = 0;
    
    const alpha = 0.1;
    const beta = 0.9;
    const beta1 = 0.9;
    const beta2 = 0.999;
    const epsilon = 1e-8;
    
    for (let i = 0; i < steps; i++) {
      const gx = 2 * x;
      const gy = 2 * y;
      
      if (algorithm === 'gd') {
        x = x - alpha * gx;
        y = y - alpha * gy;
      } else if (algorithm === 'momentum') {
        vx = beta * vx + (1 - beta) * gx;
        vy = beta * vy + (1 - beta) * gy;
        x = x - alpha * vx;
        y = y - alpha * vy;
      } else if (algorithm === 'adam') {
        mx = beta1 * mx + (1 - beta1) * gx;
        my = beta1 * my + (1 - beta1) * gy;
        vx_adam = beta2 * vx_adam + (1 - beta2) * gx * gx;
        vy_adam = beta2 * vy_adam + (1 - beta2) * gy * gy;
        
        const mx_hat = mx / (1 - Math.pow(beta1, i + 1));
        const my_hat = my / (1 - Math.pow(beta1, i + 1));
        const vx_hat = vx_adam / (1 - Math.pow(beta2, i + 1));
        const vy_hat = vy_adam / (1 - Math.pow(beta2, i + 1));
        
        x = x - alpha * mx_hat / (Math.sqrt(vx_hat) + epsilon);
        y = y - alpha * my_hat / (Math.sqrt(vy_hat) + epsilon);
      }
      
      if (Math.abs(x) < 0.01 && Math.abs(y) < 0.01) break;
      path.push({ x, y });
    }
    
    return path;
  };

  const algorithms: Record<string, Algorithm> = {
    gd: {
      name: '标准梯度下降',
      color: '#3b82f6',
      path: generatePath('gd', 8, 6, 50),
      current: 0
    },
    momentum: {
      name: '动量法',
      color: '#10b981',
      path: generatePath('momentum', 8, 6, 50),
      current: 0
    },
    adam: {
      name: 'Adam',
      color: '#f59e0b',
      path: generatePath('adam', 8, 6, 50),
      current: 0
    }
  };

  useEffect(() => {
    if (!isPlaying) return;
    
    const maxSteps = Math.max(
      ...selectedAlgorithms.map(alg => algorithms[alg].path.length)
    );
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= maxSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 500 / speed);

    return () => clearInterval(interval);
  }, [isPlaying, speed, selectedAlgorithms]);

  const scaleX = (x: number) => 400 + x * 30;
  const scaleY = (y: number) => 300 - y * 30;

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const toggleAlgorithm = (alg: string) => {
    if (selectedAlgorithms.includes(alg)) {
      if (selectedAlgorithms.length > 1) {
        setSelectedAlgorithms(selectedAlgorithms.filter(a => a !== alg));
      }
    } else {
      setSelectedAlgorithms([...selectedAlgorithms, alg]);
    }
    setCurrentStep(0);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">优化算法对比：f(x,y) = x² + y²</h3>
        <p className="text-sm text-slate-600">对比不同优化算法从起点 (8, 6) 收敛到最优点 (0, 0) 的路径</p>
      </div>

      <svg viewBox="0 0 800 600" className="w-full h-auto border border-slate-200 rounded bg-gradient-to-br from-slate-50 to-white mb-4">
        <defs>
          {Object.entries(algorithms).map(([key, alg]) => (
            <marker
              key={key}
              id={`arrow-${key}`}
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill={alg.color} />
            </marker>
          ))}
        </defs>

        <line x1="50" y1="300" x2="750" y2="300" stroke="#cbd5e1" strokeWidth="1" />
        <line x1="400" y1="50" x2="400" y2="550" stroke="#cbd5e1" strokeWidth="1" />
        
        <text x="750" y="320" className="text-xs fill-slate-600">x</text>
        <text x="410" y="50" className="text-xs fill-slate-600">y</text>

        {[...Array(8)].map((_, i) => {
          const r = 40 + i * 40;
          return (
            <circle
              key={i}
              cx="400"
              cy="300"
              r={r}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1"
              strokeDasharray={i % 2 === 0 ? "none" : "3,3"}
            />
          );
        })}

        {selectedAlgorithms.map((algKey) => {
          const alg = algorithms[algKey];
          const visiblePath = alg.path.slice(0, Math.min(currentStep + 1, alg.path.length));
          
          return (
            <g key={algKey}>
              {visiblePath.map((point, i) => {
                if (i === 0) return null;
                const prev = visiblePath[i - 1];
                return (
                  <line
                    key={i}
                    x1={scaleX(prev.x)}
                    y1={scaleY(prev.y)}
                    x2={scaleX(point.x)}
                    y2={scaleY(point.y)}
                    stroke={alg.color}
                    strokeWidth="3"
                    markerEnd={`url(#arrow-${algKey})`}
                    opacity="0.8"
                  />
                );
              })}

              {visiblePath.map((point, i) => {
                const isLast = i === visiblePath.length - 1;
                const isCurrent = i === currentStep && currentStep < alg.path.length;
                return (
                  <circle
                    key={`point-${i}`}
                    cx={scaleX(point.x)}
                    cy={scaleY(point.y)}
                    r={isLast && isCurrent ? 8 : 4}
                    fill={alg.color}
                    stroke={isLast && isCurrent ? "#fff" : "none"}
                    strokeWidth="2"
                  >
                    {isLast && isCurrent && (
                      <animate
                        attributeName="r"
                        values="8;10;8"
                        dur="1s"
                        repeatCount="indefinite"
                      />
                    )}
                  </circle>
                );
              })}

              {visiblePath.length > 0 && visiblePath.length === alg.path.length && (
                <text
                  x={scaleX(alg.path[alg.path.length - 1].x) + 10}
                  y={scaleY(alg.path[alg.path.length - 1].y)}
                  className="text-xs font-semibold"
                  fill={alg.color}
                >
                  {alg.path.length}步
                </text>
              )}
            </g>
          );
        })}

        <circle cx={scaleX(8)} cy={scaleY(6)} r="8" fill="#10b981" stroke="#fff" strokeWidth="2" />
        <text x={scaleX(8)} y={scaleY(6) - 15} className="text-xs fill-green-600 font-bold" textAnchor="middle">
          起点 (8,6)
        </text>

        <circle cx={scaleX(0)} cy={scaleY(0)} r="10" fill="#ef4444" stroke="#fff" strokeWidth="2" />
        <text x={scaleX(0)} y={scaleY(0) + 25} className="text-xs fill-red-600 font-bold" textAnchor="middle">
          最优点 (0,0)
        </text>
      </svg>

      <div className="grid md:grid-cols-3 gap-4 mb-4">
        {Object.entries(algorithms).map(([key, alg]) => {
          const isSelected = selectedAlgorithms.includes(key);
          const visibleSteps = Math.min(currentStep + 1, alg.path.length);
          const isComplete = visibleSteps === alg.path.length;
          
          return (
            <div
              key={key}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                isSelected 
                  ? 'border-current bg-slate-50' 
                  : 'border-slate-200 bg-white opacity-50'
              }`}
              style={{ borderColor: isSelected ? alg.color : undefined }}
              onClick={() => toggleAlgorithm(key)}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: alg.color }}
                />
                <span className="font-semibold text-slate-800">{alg.name}</span>
              </div>
              <div className="text-sm space-y-1">
                <div className="text-slate-600">
                  当前步数: <span className="font-mono font-semibold">{visibleSteps - 1}</span>
                </div>
                <div className="text-slate-600">
                  总步数: <span className="font-mono font-semibold">{alg.path.length - 1}</span>
                </div>
                {isComplete && (
                  <div className="text-green-600 font-semibold">✓ 已收敛</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={currentStep >= Math.max(...selectedAlgorithms.map(alg => algorithms[alg].path.length)) - 1}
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
          <div className="flex-1">
            <div className="text-sm text-slate-600 mb-1">
              全局步数: {currentStep} / {Math.max(...selectedAlgorithms.map(alg => algorithms[alg].path.length - 1))}
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{
                  width: `${(currentStep / Math.max(...selectedAlgorithms.map(alg => algorithms[alg].path.length - 1))) * 100}%`
                }}
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            播放速度：{speed.toFixed(1)}x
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
      </div>

      <div className="mt-4 grid md:grid-cols-3 gap-3">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-3">
          <div className="font-semibold text-blue-900 mb-1">标准梯度下降</div>
          <p className="text-xs text-slate-700">
            直接沿负梯度方向更新，路径较直但收敛慢
          </p>
        </div>
        <div className="bg-green-50 border-l-4 border-green-500 p-3">
          <div className="font-semibold text-green-900 mb-1">动量法 (β=0.9)</div>
          <p className="text-xs text-slate-700">
            利用历史梯度信息，加速收敛并减少振荡
          </p>
        </div>
        <div className="bg-orange-50 border-l-4 border-orange-500 p-3">
          <div className="font-semibold text-orange-900 mb-1">Adam</div>
          <p className="text-xs text-slate-700">
            自适应学习率，收敛最快且最稳定
          </p>
        </div>
      </div>

      <div className="mt-4 bg-indigo-50 border-l-4 border-indigo-500 p-3">
        <p className="text-sm text-indigo-900">
          <strong>💡 观察要点：</strong>
          注意不同算法的收敛速度和路径平滑度。Adam 通常收敛最快，动量法路径更平滑，标准梯度下降最直接但可能较慢。
        </p>
      </div>
    </div>
  );
}
