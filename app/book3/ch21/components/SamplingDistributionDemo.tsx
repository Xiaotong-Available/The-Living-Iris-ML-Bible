'use client';

import { useState, useEffect, useRef } from 'react';

interface Sample {
  id: number;
  mean: number;
}

const SamplingDistributionDemo = () => {
  const [populationDist, setPopulationDist] = useState<'uniform' | 'skewed' | 'bimodal'>('uniform');
  const [sampleSize, setSampleSize] = useState(30);
  const [samples, setSamples] = useState<Sample[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [currentSample, setCurrentSample] = useState<number[]>([]);
  
  const maxSamples = 100;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const generatePopulationValue = () => {
    switch (populationDist) {
      case 'uniform':
        return Math.random() * 100;
      case 'skewed':
        const u1 = Math.random();
        const u2 = Math.random();
        return Math.min(u1, u2) * 100;
      case 'bimodal':
        return Math.random() < 0.5 
          ? 20 + Math.random() * 20 
          : 60 + Math.random() * 20;
      default:
        return Math.random() * 100;
    }
  };

  const drawSample = () => {
    const sampleData: number[] = [];
    for (let i = 0; i < sampleSize; i++) {
      sampleData.push(generatePopulationValue());
    }
    const mean = sampleData.reduce((sum, val) => sum + val, 0) / sampleSize;
    return { sampleData, mean };
  };

  const performSampling = () => {
    if (currentStep >= maxSamples) {
      setIsPlaying(false);
      return;
    }

    const { sampleData, mean } = drawSample();
    setCurrentSample(sampleData);
    setSamples(prev => [...prev, { id: currentStep + 1, mean }]);
    setCurrentStep(prev => prev + 1);
  };

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        performSampling();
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
  }, [isPlaying, speed, currentStep, sampleSize, populationDist]);

  const reset = () => {
    setIsPlaying(false);
    setSamples([]);
    setCurrentStep(0);
    setCurrentSample([]);
  };

  const calculateHistogram = () => {
    const bins = 20;
    const binWidth = 100 / bins;
    const histogram = new Array(bins).fill(0);
    
    samples.forEach(sample => {
      const binIndex = Math.min(Math.floor(sample.mean / binWidth), bins - 1);
      histogram[binIndex]++;
    });
    
    return { histogram, binWidth };
  };

  const { histogram, binWidth } = calculateHistogram();
  const maxCount = Math.max(...histogram, 1);

  const sampleMean = samples.length > 0 
    ? samples.reduce((sum, s) => sum + s.mean, 0) / samples.length 
    : 50;
  const sampleSE = samples.length > 1
    ? Math.sqrt(samples.reduce((sum, s) => sum + Math.pow(s.mean - sampleMean, 2), 0) / (samples.length - 1))
    : 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-800 mb-2">中心极限定理演示</h3>
        <p className="text-sm text-slate-600 mb-3">
          观察不同总体分布的样本均值如何收敛到正态分布
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">总体分布</label>
          <div className="space-y-2">
            {[
              { value: 'uniform', label: '均匀分布', color: 'blue' },
              { value: 'skewed', label: '偏态分布', color: 'purple' },
              { value: 'bimodal', label: '双峰分布', color: 'rose' }
            ].map(({ value, label, color }) => (
              <button
                key={value}
                onClick={() => {
                  setPopulationDist(value as any);
                  reset();
                }}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  populationDist === value
                    ? `bg-${color}-500 text-white`
                    : `bg-${color}-50 text-${color}-700 hover:bg-${color}-100`
                }`}
                style={{
                  backgroundColor: populationDist === value 
                    ? (color === 'blue' ? '#3b82f6' : color === 'purple' ? '#a855f7' : '#f43f5e')
                    : (color === 'blue' ? '#eff6ff' : color === 'purple' ? '#faf5ff' : '#fff1f2'),
                  color: populationDist === value ? 'white' : (color === 'blue' ? '#1e40af' : color === 'purple' ? '#6b21a8' : '#881337')
                }}
              >
                {label}
              </button>
            ))}
          </div>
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
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>10</span>
            <span>100</span>
          </div>

          <label className="block text-sm font-semibold text-slate-700 mb-2 mt-4">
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
          <div className="space-y-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={currentStep >= maxSamples}
              className="w-full px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
            >
              {isPlaying ? '⏸ 暂停' : '▶️ 播放'}
            </button>
            <button
              onClick={reset}
              className="w-full px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors"
            >
              🔄 重置
            </button>
            <div className="text-center text-sm text-slate-600 font-semibold">
              样本: {currentStep} / {maxSamples}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-2">当前样本 (n={sampleSize})</h4>
          <svg width="300" height="150" className="border border-slate-200 rounded-lg bg-slate-50">
            {currentSample.map((value, index) => {
              const x = 10 + (index % 20) * 14;
              const y = 10 + Math.floor(index / 20) * 14;
              const color = value < 33 ? '#3b82f6' : value < 67 ? '#8b5cf6' : '#f59e0b';
              
              return (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r={5}
                  fill={color}
                  opacity={0.7}
                />
              );
            })}
            
            {currentSample.length > 0 && (
              <>
                <line 
                  x1={10} 
                  y1={130} 
                  x2={290} 
                  y2={130} 
                  stroke="#dc2626" 
                  strokeWidth={2}
                  strokeDasharray="5,5"
                />
                <text x={295} y={135} className="text-xs font-semibold" fill="#dc2626">
                  x̄={(currentSample.reduce((s, v) => s + v, 0) / currentSample.length).toFixed(1)}
                </text>
              </>
            )}
          </svg>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-2">
            样本均值分布 ({samples.length}个样本)
          </h4>
          <svg width="300" height="150" className="border border-slate-200 rounded-lg bg-slate-50">
            <line x1={30} y1={0} x2={30} y2={130} stroke="#94a3b8" strokeWidth={1}/>
            <line x1={30} y1={130} x2={290} y2={130} stroke="#94a3b8" strokeWidth={1}/>
            
            {[0, 25, 50, 75, 100].map(val => (
              <g key={val}>
                <line x1={25} y1={130 - val * 1.3} x2={30} y2={130 - val * 1.3} stroke="#94a3b8"/>
                <text x={20} y={133 - val * 1.3} className="text-xs" fill="#64748b" textAnchor="end">
                  {val}
                </text>
              </g>
            ))}
            
            {histogram.map((count, index) => {
              const barHeight = (count / maxCount) * 120;
              const x = 35 + index * (250 / histogram.length);
              const barWidth = 250 / histogram.length - 2;
              
              return (
                <rect
                  key={index}
                  x={x}
                  y={130 - barHeight}
                  width={barWidth}
                  height={barHeight}
                  fill="#10b981"
                  opacity={0.7}
                />
              );
            })}
            
            {samples.length >= 30 && (
              <path
                d={`M ${35} ${130 - 60 * Math.exp(-Math.pow((0 - 50) / 15, 2))} 
                    ${Array.from({ length: 250 }, (_, i) => {
                      const x = i;
                      const mean = 50;
                      const sd = 15;
                      const y = 130 - 60 * Math.exp(-Math.pow((x / 2.5 - mean) / sd, 2));
                      return `L ${35 + i} ${y}`;
                    }).join(' ')}`}
                stroke="#dc2626"
                strokeWidth={2}
                fill="none"
              />
            )}
          </svg>
          
          {samples.length >= 30 && (
            <p className="text-xs text-emerald-700 font-semibold mt-2 text-center">
              ✓ 近似正态分布！E(x̄)={sampleMean.toFixed(1)}, SE={sampleSE.toFixed(1)}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border-l-4 border-blue-500">
        <p className="text-sm text-blue-900 font-semibold mb-2">🔍 关键观察</p>
        <ul className="text-xs text-slate-700 space-y-1">
          <li>• <strong>无论总体分布</strong>：均匀、偏态还是双峰</li>
          <li>• <strong>样本均值分布</strong>：都会趋向正态分布（红色曲线）</li>
          <li>• <strong>样本量越大</strong>：收敛速度越快，分布越集中</li>
          <li>• <strong>这就是CLT</strong>：统计推断的理论基础</li>
        </ul>
      </div>
    </div>
  );
};

export default SamplingDistributionDemo;
