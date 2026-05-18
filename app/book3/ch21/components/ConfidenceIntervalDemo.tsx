'use client';

import { useState, useEffect, useRef } from 'react';

interface ConfidenceInterval {
  id: number;
  sampleMean: number;
  lowerBound: number;
  upperBound: number;
  containsTrue: boolean;
}

const ConfidenceIntervalDemo = () => {
  const [trueMean] = useState(50);
  const [trueSD] = useState(10);
  const [sampleSize, setSampleSize] = useState(30);
  const [confidenceLevel, setConfidenceLevel] = useState(0.95);
  const [intervals, setIntervals] = useState<ConfidenceInterval[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [currentSample, setCurrentSample] = useState<number[]>([]);
  const [highlightedId, setHighlightedId] = useState<number | null>(null);
  
  const maxIntervals = 50;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const getZScore = (confidence: number) => {
    if (confidence === 0.90) return 1.645;
    if (confidence === 0.95) return 1.96;
    if (confidence === 0.99) return 2.576;
    return 1.96;
  };

  const generateSample = () => {
    const sample: number[] = [];
    for (let i = 0; i < sampleSize; i++) {
      const u1 = Math.random();
      const u2 = Math.random();
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      sample.push(trueMean + z * trueSD);
    }
    return sample;
  };

  const calculateInterval = () => {
    const sample = generateSample();
    const sampleMean = sample.reduce((sum, val) => sum + val, 0) / sample.length;
    const sampleSD = Math.sqrt(
      sample.reduce((sum, val) => sum + Math.pow(val - sampleMean, 2), 0) / (sample.length - 1)
    );
    const standardError = sampleSD / Math.sqrt(sample.length);
    const zScore = getZScore(confidenceLevel);
    const margin = zScore * standardError;
    
    const lowerBound = sampleMean - margin;
    const upperBound = sampleMean + margin;
    const containsTrue = trueMean >= lowerBound && trueMean <= upperBound;
    
    return { sample, sampleMean, lowerBound, upperBound, containsTrue };
  };

  const performSampling = () => {
    if (currentStep >= maxIntervals) {
      setIsPlaying(false);
      return;
    }

    const { sample, sampleMean, lowerBound, upperBound, containsTrue } = calculateInterval();
    
    setCurrentSample(sample);
    setHighlightedId(currentStep + 1);
    
    setIntervals(prev => [...prev, {
      id: currentStep + 1,
      sampleMean,
      lowerBound,
      upperBound,
      containsTrue
    }]);
    
    setCurrentStep(prev => prev + 1);
    
    setTimeout(() => setHighlightedId(null), 1000);
  };

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        performSampling();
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
  }, [isPlaying, speed, currentStep, sampleSize, confidenceLevel]);

  const reset = () => {
    setIsPlaying(false);
    setIntervals([]);
    setCurrentStep(0);
    setCurrentSample([]);
    setHighlightedId(null);
  };

  const coverageRate = intervals.length > 0
    ? (intervals.filter(i => i.containsTrue).length / intervals.length) * 100
    : 0;

  const displayIntervals = intervals.slice(-20);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-800 mb-2">置信区间重复抽样演示</h3>
        <p className="text-sm text-slate-600 mb-3">
          观察重复抽样时，置信区间如何覆盖真实总体均值
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            置信水平
          </label>
          <select
            value={confidenceLevel}
            onChange={(e) => {
              setConfidenceLevel(Number(e.target.value));
              reset();
            }}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          >
            <option value={0.90}>90%</option>
            <option value={0.95}>95%</option>
            <option value={0.99}>99%</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            样本量: {sampleSize}
          </label>
          <input
            type="range"
            min="10"
            max="100"
            step="10"
            value={sampleSize}
            onChange={(e) => {
              setSampleSize(Number(e.target.value));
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
            max="3"
            step="0.5"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">控制</label>
          <div className="space-y-1">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={currentStep >= maxIntervals}
              className="w-full px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 text-white text-sm rounded-lg font-semibold transition-colors"
            >
              {isPlaying ? '⏸ 暂停' : '▶️ 播放'}
            </button>
            <button
              onClick={reset}
              className="w-full px-3 py-1.5 bg-slate-500 hover:bg-slate-600 text-white text-sm rounded-lg font-semibold transition-colors"
            >
              🔄 重置
            </button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-sm font-semibold text-slate-700">
              当前样本 (n={sampleSize})
            </h4>
            {currentSample.length > 0 && (
              <span className="text-xs font-mono text-slate-600">
                x̄={((currentSample.reduce((s, v) => s + v, 0) / currentSample.length)).toFixed(2)}
              </span>
            )}
          </div>
          <svg width="280" height="120" className="border border-slate-200 rounded-lg bg-slate-50">
            {currentSample.map((value, index) => {
              const x = 15 + (index % 25) * 10;
              const y = 15 + Math.floor(index / 25) * 10;
              const color = Math.abs(value - trueMean) < trueSD ? '#10b981' : 
                           Math.abs(value - trueMean) < 2 * trueSD ? '#f59e0b' : '#ef4444';
              
              return (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r={3}
                  fill={color}
                  opacity={0.7}
                />
              );
            })}
          </svg>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-sm font-semibold text-slate-700">统计结果</h4>
          </div>
          <div className="space-y-2">
            <div className="bg-slate-50 p-3 rounded-lg">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-slate-600">真实总体均值 μ</span>
                <span className="text-sm font-bold text-slate-800">{trueMean}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-600">真实标准差 σ</span>
                <span className="text-sm font-bold text-slate-800">{trueSD}</span>
              </div>
            </div>

            <div className="bg-blue-50 p-3 rounded-lg border-2 border-blue-300">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-blue-900 font-semibold">置信水平</span>
                <span className="text-sm font-bold text-blue-700">{(confidenceLevel * 100).toFixed(0)}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-blue-900 font-semibold">Z分数</span>
                <span className="text-sm font-bold text-blue-700">{getZScore(confidenceLevel)}</span>
              </div>
            </div>

            <div className={`p-3 rounded-lg border-2 ${
              Math.abs(coverageRate - confidenceLevel * 100) < 5 
                ? 'bg-emerald-50 border-emerald-300' 
                : 'bg-amber-50 border-amber-300'
            }`}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-semibold">实际覆盖率</span>
                <span className="text-lg font-bold">{coverageRate.toFixed(1)}%</span>
              </div>
              <div className="text-xs text-slate-600">
                {intervals.filter(i => i.containsTrue).length} / {intervals.length} 包含真值
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-sm font-semibold text-slate-700">
            置信区间序列 (显示最近20个)
          </h4>
          <span className="text-xs text-slate-600">
            进度: {currentStep} / {maxIntervals}
          </span>
        </div>
        
        <svg width="100%" height="300" className="border border-slate-200 rounded-lg bg-slate-50">
          <line 
            x1={150} 
            y1={10} 
            x2={150} 
            y2={290} 
            stroke="#dc2626" 
            strokeWidth={2.5}
            strokeDasharray="5,5"
          />
          <text x={155} y={15} className="text-xs font-bold" fill="#dc2626">
            真实μ={trueMean}
          </text>

          <line x1={100} y1={20} x2={100} y2={290} stroke="#94a3b8" strokeWidth={1}/>
          {[20, 30, 40, 50, 60, 70, 80].map(val => (
            <g key={val}>
              <line x1={95} y1={150 + (val - 50) * 2} x2={100} y2={150 + (val - 50) * 2} stroke="#94a3b8"/>
              <text x={90} y={153 + (val - 50) * 2} className="text-xs" fill="#64748b" textAnchor="end">
                {val}
              </text>
            </g>
          ))}

          {displayIntervals.map((interval, index) => {
            const y = 30 + index * 13;
            const xScale = 4;
            const x1 = 150 + (interval.lowerBound - trueMean) * xScale;
            const x2 = 150 + (interval.upperBound - trueMean) * xScale;
            const xMean = 150 + (interval.sampleMean - trueMean) * xScale;
            const isHighlighted = interval.id === highlightedId;
            
            return (
              <g key={interval.id}>
                <line
                  x1={x1}
                  y1={y}
                  x2={x2}
                  y2={y}
                  stroke={interval.containsTrue ? '#10b981' : '#ef4444'}
                  strokeWidth={isHighlighted ? 3 : 2}
                  opacity={isHighlighted ? 1 : 0.7}
                />
                <circle
                  cx={xMean}
                  cy={y}
                  r={isHighlighted ? 4 : 3}
                  fill={interval.containsTrue ? '#10b981' : '#ef4444'}
                />
                <line x1={x1} y1={y-3} x2={x1} y2={y+3} 
                  stroke={interval.containsTrue ? '#10b981' : '#ef4444'} strokeWidth={2}/>
                <line x1={x2} y1={y-3} x2={x2} y2={y+3} 
                  stroke={interval.containsTrue ? '#10b981' : '#ef4444'} strokeWidth={2}/>
                
                {!interval.containsTrue && (
                  <text x={x2 + 10} y={y + 4} className="text-xs font-bold" fill="#ef4444">
                    ✗
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-4 rounded-lg border-l-4 border-emerald-500">
          <p className="text-sm text-emerald-900 font-semibold mb-2">✓ 包含真值的区间</p>
          <p className="text-xs text-slate-700">
            绿色区间跨越红色虚线（真实μ），这些区间"捕获"了总体参数
          </p>
        </div>

        <div className="bg-gradient-to-r from-rose-50 to-red-50 p-4 rounded-lg border-l-4 border-rose-500">
          <p className="text-sm text-rose-900 font-semibold mb-2">✗ 未包含真值的区间</p>
          <p className="text-xs text-slate-700">
            红色区间未跨越虚线，这是抽样误差导致的，约占{((1 - confidenceLevel) * 100).toFixed(0)}%
          </p>
        </div>
      </div>

      <div className="mt-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border-l-4 border-blue-500">
        <p className="text-sm text-blue-900 font-semibold mb-2">🔍 关键理解</p>
        <ul className="text-xs text-slate-700 space-y-1">
          <li>• <strong>置信水平{(confidenceLevel * 100).toFixed(0)}%</strong>：长期来看，约{(confidenceLevel * 100).toFixed(0)}%的区间包含真实μ</li>
          <li>• <strong>不是概率</strong>：对特定区间，μ要么在内（100%）要么在外（0%）</li>
          <li>• <strong>样本量越大</strong>：区间越窄，估计越精确</li>
          <li>• <strong>置信水平越高</strong>：区间越宽，更保守但更可靠</li>
        </ul>
      </div>
    </div>
  );
};

export default ConfidenceIntervalDemo;
