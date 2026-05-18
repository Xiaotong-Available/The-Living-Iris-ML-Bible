'use client';
import React, { useState, useMemo, useEffect } from 'react';
import { motion, useAnimationControls } from 'framer-motion';

type ModeType = '1D' | '2D';

export default function BrownianMotionSimulator() {
  const [mode, setMode] = useState<ModeType>('1D');
  const [numParticles, setNumParticles] = useState(100);
  const [sigma, setSigma] = useState(1);
  const [numSteps, setNumSteps] = useState(200);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [showDistribution, setShowDistribution] = useState(true);
  
  const controls = useAnimationControls();

  const randomNormal = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  const paths = useMemo(() => {
    const result: number[][] = [];
    for (let p = 0; p < numParticles; p++) {
      const path: number[] = [0];
      for (let i = 1; i <= numSteps; i++) {
        const step = sigma * randomNormal();
        path.push(path[i - 1] + step);
      }
      result.push(path);
    }
    return result;
  }, [numParticles, sigma, numSteps]);

  const paths2D = useMemo(() => {
    const result: Array<{ x: number[]; y: number[] }> = [];
    for (let p = 0; p < numParticles; p++) {
      const pathX: number[] = [0];
      const pathY: number[] = [0];
      for (let i = 1; i <= numSteps; i++) {
        const stepX = sigma * randomNormal();
        const stepY = sigma * randomNormal();
        pathX.push(pathX[i - 1] + stepX);
        pathY.push(pathY[i - 1] + stepY);
      }
      result.push({ x: pathX, y: pathY });
    }
    return result;
  }, [numParticles, sigma, numSteps]);

  const distribution = useMemo(() => {
    if (!showDistribution || currentStep === 0) return [];
    const values = paths.map(p => p[currentStep]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const bins = 30;
    const binWidth = (max - min) / bins;
    const hist = new Array(bins).fill(0);
    
    values.forEach(v => {
      const bin = Math.min(Math.floor((v - min) / binWidth), bins - 1);
      hist[bin]++;
    });
    
    return hist.map((count, i) => ({
      x: min + (i + 0.5) * binWidth,
      y: count / numParticles / binWidth
    }));
  }, [paths, currentStep, showDistribution, numParticles]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentStep < numSteps) {
      interval = setInterval(() => {
        setCurrentStep(prev => Math.min(prev + 1, numSteps));
      }, 50 / speed);
    } else if (currentStep >= numSteps) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, numSteps, speed]);

  const width = mode === '1D' ? 900 : 600;
  const height = 400;
  const padding = { top: 40, right: mode === '1D' ? 150 : 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const yMin = mode === '1D' ? Math.min(...paths.flat()) * 1.1 : Math.min(...paths2D.flatMap(p => p.y)) * 1.1;
  const yMax = mode === '1D' ? Math.max(...paths.flat()) * 1.1 : Math.max(...paths2D.flatMap(p => p.y)) * 1.1;
  const xMin = mode === '2D' ? Math.min(...paths2D.flatMap(p => p.x)) * 1.1 : 0;
  const xMax = mode === '2D' ? Math.max(...paths2D.flatMap(p => p.x)) * 1.1 : numSteps;

  const xScale = (val: number) => padding.left + ((val - (mode === '2D' ? xMin : 0)) / (mode === '2D' ? xMax - xMin : numSteps)) * chartWidth;
  const yScale = (val: number) => padding.top + chartHeight / 2 - (val / (yMax - yMin)) * chartHeight;

  const theoreticalSD = sigma * Math.sqrt(currentStep);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              布朗运动模拟器
            </h3>
            <p className="text-blue-100 text-sm">
              观察随机游走与统计规律涌现
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div>步数: {currentStep}/{numSteps}</div>
              <div>粒子: {numParticles}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setMode('1D')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              mode === '1D'
                ? 'bg-blue-100 text-blue-700 border-2 border-blue-400'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            一维模式
          </button>
          <button
            onClick={() => setMode('2D')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              mode === '2D'
                ? 'bg-cyan-100 text-cyan-700 border-2 border-cyan-400'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            二维模式
          </button>

          <div className="flex-1" />

          <button
            onClick={() => {
              setCurrentStep(0);
              setIsPlaying(false);
            }}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium"
          >
            重置
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-6 py-2 rounded-lg text-sm font-medium ${
              isPlaying
                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
          >
            {isPlaying ? '⏸ 暂停' : '▶️ 播放'}
          </button>
        </div>

        <div className="mb-6 grid md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                粒子数量: {numParticles}
              </label>
            </div>
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={numParticles}
              onChange={(e) => setNumParticles(parseInt(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>10</span>
              <span>500</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                σ (波动率): {sigma.toFixed(1)}
              </label>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.1"
              value={sigma}
              onChange={(e) => setSigma(parseFloat(e.target.value))}
              className="w-full h-2 bg-cyan-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5</span>
              <span>3.0</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                速度: {speed}x
              </label>
            </div>
            <input
              type="range"
              min="0.5"
              max="4"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5x</span>
              <span>4x</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              {mode === '1D' ? '一维布朗运动' : '二维布朗运动'} (σ = {sigma}, 步数 = {currentStep})
            </text>

            {mode === '1D' ? (
              <>
                <line x1={padding.left} y1={yScale(0)} x2={padding.left + chartWidth} y2={yScale(0)} stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5,5" />
                <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
                <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

                {currentStep > 0 && (
                  <>
                    <line x1={padding.left} y1={yScale(theoreticalSD)} x2={padding.left + chartWidth} y2={yScale(theoreticalSD)} stroke="#10b981" strokeWidth={1} strokeDasharray="3,3" opacity={0.5} />
                    <line x1={padding.left} y1={yScale(-theoreticalSD)} x2={padding.left + chartWidth} y2={yScale(-theoreticalSD)} stroke="#10b981" strokeWidth={1} strokeDasharray="3,3" opacity={0.5} />
                    <line x1={padding.left} y1={yScale(2 * theoreticalSD)} x2={padding.left + chartWidth} y2={yScale(2 * theoreticalSD)} stroke="#f59e0b" strokeWidth={1} strokeDasharray="3,3" opacity={0.3} />
                    <line x1={padding.left} y1={yScale(-2 * theoreticalSD)} x2={padding.left + chartWidth} y2={yScale(-2 * theoreticalSD)} stroke="#f59e0b" strokeWidth={1} strokeDasharray="3,3" opacity={0.3} />
                  </>
                )}

                {paths.slice(0, Math.min(numParticles, 200)).map((path, i) => (
                  <motion.path
                    key={i}
                    d={path.slice(0, currentStep + 1).map((y, x) => `${x === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(y)}`).join(' ')}
                    fill="none"
                    stroke={`hsl(${(i / numParticles) * 360}, 70%, 60%)`}
                    strokeWidth={1}
                    opacity={0.4}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                ))}

                {paths.slice(0, Math.min(numParticles, 200)).map((path, i) => {
                  if (currentStep === 0) return null;
                  return (
                    <motion.circle
                      key={`point-${i}`}
                      cx={xScale(currentStep)}
                      cy={yScale(path[currentStep])}
                      r={3}
                      fill={`hsl(${(i / numParticles) * 360}, 70%, 50%)`}
                      initial={{ scale: 0 }}
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                    />
                  );
                })}

                {showDistribution && currentStep > 0 && (
                  <g transform={`translate(${padding.left + chartWidth + 10}, 0)`}>
                    {distribution.map((d, i) => (
                      <motion.rect
                        key={i}
                        x={0}
                        y={yScale(d.x) - 2}
                        width={Math.min(d.y * 1000, 120)}
                        height={4}
                        fill="#3b82f6"
                        opacity={0.6}
                        initial={{ width: 0 }}
                        animate={{ width: Math.min(d.y * 1000, 120) }}
                        transition={{ duration: 0.3 }}
                      />
                    ))}
                  </g>
                )}

                <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                  时间步 (t)
                </text>
                <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
                  位置 X(t)
                </text>
              </>
            ) : (
              <>
                <line x1={xScale(0)} y1={padding.top} x2={xScale(0)} y2={padding.top + chartHeight} stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5,5" />
                <line x1={padding.left} y1={yScale(0)} x2={padding.left + chartWidth} y2={yScale(0)} stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5,5" />
                <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
                <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

                {paths2D.slice(0, Math.min(numParticles, 150)).map((path, i) => (
                  <motion.path
                    key={i}
                    d={path.x.slice(0, currentStep + 1).map((x, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(path.y[idx])}`).join(' ')}
                    fill="none"
                    stroke={`hsl(${(i / numParticles) * 360}, 70%, 60%)`}
                    strokeWidth={1.5}
                    opacity={0.5}
                  />
                ))}

                {paths2D.slice(0, Math.min(numParticles, 150)).map((path, i) => {
                  if (currentStep === 0) return null;
                  return (
                    <motion.circle
                      key={`point2d-${i}`}
                      cx={xScale(path.x[currentStep])}
                      cy={yScale(path.y[currentStep])}
                      r={4}
                      fill={`hsl(${(i / numParticles) * 360}, 70%, 50%)`}
                      initial={{ scale: 0 }}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  );
                })}

                <circle cx={xScale(0)} cy={yScale(0)} r={6} fill="#ef4444" stroke="white" strokeWidth={2} />

                <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                  X 坐标
                </text>
                <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
                  Y 坐标
                </text>
              </>
            )}
          </svg>
        </div>

        {currentStep > 0 && mode === '1D' && (
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200 mb-6">
            <h4 className="font-bold text-blue-800 mb-4">📊 统计规律</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4">
                <div className="text-xs text-slate-600 mb-1">理论标准差</div>
                <div className="text-2xl font-bold text-blue-600">
                  {theoreticalSD.toFixed(2)}
                </div>
                <div className="text-xs text-slate-500 mt-1">σ√t = {sigma}√{currentStep}</div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="text-xs text-slate-600 mb-1">68%置信区间</div>
                <div className="text-lg font-bold text-green-600">
                  ±{theoreticalSD.toFixed(2)}
                </div>
                <div className="text-xs text-slate-500 mt-1">约68%粒子在此范围</div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="text-xs text-slate-600 mb-1">95%置信区间</div>
                <div className="text-lg font-bold text-orange-600">
                  ±{(2 * theoreticalSD).toFixed(2)}
                </div>
                <div className="text-xs text-slate-500 mt-1">约95%粒子在此范围</div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border border-slate-200">
          <h4 className="font-bold text-slate-800 mb-4">💡 核心洞察</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
            <div>
              <div className="font-semibold text-blue-700 mb-2">单个粒子</div>
              <div className="text-xs space-y-1">
                <div>• 路径完全随机，不可预测</div>
                <div>• 每步服从N(0, σ²)正态分布</div>
                <div>• 起点X(0) = 0</div>
              </div>
            </div>
            <div>
              <div className="font-semibold text-green-700 mb-2">多个粒子</div>
              <div className="text-xs space-y-1">
                <div>• 整体分布服从N(0, σ²t)</div>
                <div>• 标准差随时间√t增长</div>
                <div>• 68-95-99.7法则验证</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
