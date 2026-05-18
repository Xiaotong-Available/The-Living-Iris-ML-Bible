'use client';
import { useState } from 'react';

type DistType = 'uniform' | 'bernoulli' | 'binomial' | 'poisson' | 'geometric';

const distributions: Record<DistType, {
  name: string;
  nameCn: string;
  color: string;
  description: string;
  params: string[];
  pmf: (x: number, params: number[]) => number;
  range: number[];
  defaultParams: number[];
}> = {
  uniform: {
    name: 'Discrete Uniform',
    nameCn: '离散均匀分布',
    color: '#3b82f6',
    description: '所有结果等概率，不分厚薄',
    params: ['a (最小值)', 'b (最大值)'],
    pmf: (x, [a, b]) => (x >= a && x <= b) ? 1 / (b - a + 1) : 0,
    range: [1, 6],
    defaultParams: [1, 6],
  },
  bernoulli: {
    name: 'Bernoulli',
    nameCn: '伯努利分布',
    color: '#10b981',
    description: '单次试验，成功/失败',
    params: ['p (成功概率)'],
    pmf: (x, [p]) => x === 1 ? p : (x === 0 ? 1 - p : 0),
    range: [0, 1],
    defaultParams: [0.6],
  },
  binomial: {
    name: 'Binomial',
    nameCn: '二项分布',
    color: '#8b5cf6',
    description: 'n次独立试验中成功的次数',
    params: ['n (试验次数)', 'p (成功概率)'],
    pmf: (x, [n, p]) => {
      if (x < 0 || x > n || !Number.isInteger(x)) return 0;
      const comb = (n: number, k: number) => {
        if (k > n) return 0;
        let result = 1;
        for (let i = 0; i < k; i++) {
          result = result * (n - i) / (i + 1);
        }
        return result;
      };
      return comb(n, x) * Math.pow(p, x) * Math.pow(1 - p, n - x);
    },
    range: [0, 10],
    defaultParams: [10, 0.5],
  },
  poisson: {
    name: 'Poisson',
    nameCn: '泊松分布',
    color: '#f59e0b',
    description: '单位时间/空间内事件发生次数',
    params: ['λ (平均发生率)'],
    pmf: (x, [lambda]) => {
      if (x < 0 || !Number.isInteger(x)) return 0;
      let factorial = 1;
      for (let i = 2; i <= x; i++) factorial *= i;
      return Math.pow(lambda, x) * Math.exp(-lambda) / factorial;
    },
    range: [0, 15],
    defaultParams: [4],
  },
  geometric: {
    name: 'Geometric',
    nameCn: '几何分布',
    color: '#ec4899',
    description: '首次成功所需的试验次数',
    params: ['p (成功概率)'],
    pmf: (x, [p]) => x >= 1 ? Math.pow(1 - p, x - 1) * p : 0,
    range: [1, 12],
    defaultParams: [0.3],
  },
};

export default function DistributionOverviewPlay() {
  const [selectedDist, setSelectedDist] = useState<DistType>('uniform');
  const [params, setParams] = useState<number[]>(distributions.uniform.defaultParams);

  const dist = distributions[selectedDist];
  const xValues = Array.from(
    { length: dist.range[1] - dist.range[0] + 1 }, 
    (_, i) => dist.range[0] + i
  );
  const pmfValues = xValues.map(x => dist.pmf(x, params));
  const maxPmf = Math.max(...pmfValues, 0.01);

  // SVG dimensions
  const width = 400, height = 200;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const barWidth = Math.min(chartW / xValues.length * 0.6, 30);
  const getX = (i: number) => margin.left + (i + 0.5) * (chartW / xValues.length);
  const getY = (p: number) => margin.top + chartH - (p / maxPmf) * chartH;

  const handleDistChange = (type: DistType) => {
    setSelectedDist(type);
    setParams(distributions[type].defaultParams);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 常见离散分布一览</h3>
        <p className="text-sm text-slate-500">选择分布类型，调整参数，观察 PMF 形状</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Distribution selector */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择分布类型</div>
            <div className="space-y-2">
              {(Object.keys(distributions) as DistType[]).map(type => (
                <button
                  key={type}
                  onClick={() => handleDistChange(type)}
                  className={`w-full px-3 py-2 rounded-lg text-sm text-left transition ${
                    selectedDist === type
                      ? 'text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  style={selectedDist === type ? { backgroundColor: distributions[type].color } : {}}
                >
                  <div className="font-medium">{distributions[type].nameCn}</div>
                  <div className={`text-xs ${selectedDist === type ? 'opacity-80' : 'text-slate-400'}`}>
                    {distributions[type].name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Parameters */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">参数调节</div>
            <div className="space-y-3">
              {dist.params.map((paramName, i) => (
                <div key={i}>
                  <label className="text-xs text-slate-500 block mb-1">{paramName}</label>
                  <input
                    type="range"
                    min={paramName.includes('概率') ? 0.1 : (paramName.includes('最小') ? 1 : 1)}
                    max={paramName.includes('概率') ? 0.9 : (paramName.includes('最大') ? 12 : 15)}
                    step={paramName.includes('概率') ? 0.1 : 1}
                    value={params[i]}
                    onChange={(e) => {
                      const newParams = [...params];
                      newParams[i] = parseFloat(e.target.value);
                      setParams(newParams);
                    }}
                    className="w-full"
                  />
                  <div className="text-center font-mono text-sm" style={{ color: dist.color }}>
                    {params[i]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PMF chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              概率质量函数 PMF: {dist.nameCn}
            </div>
            <div className="text-xs text-slate-500 text-center mb-2">{dist.description}</div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[0, 0.25, 0.5, 0.75, 1].map(t => (
                <g key={t}>
                  <line 
                    x1={margin.left} 
                    y1={margin.top + chartH * (1 - t)} 
                    x2={width - margin.right} 
                    y2={margin.top + chartH * (1 - t)}
                    stroke="#e2e8f0" 
                    strokeDasharray="2,2" 
                  />
                  <text 
                    x={margin.left - 5} 
                    y={margin.top + chartH * (1 - t) + 4} 
                    textAnchor="end" 
                    fontSize="9" 
                    fill="#64748b"
                  >
                    {(t * maxPmf).toFixed(2)}
                  </text>
                </g>
              ))}

              {/* Bars (lollipop style) */}
              {pmfValues.map((p, i) => (
                <g key={i}>
                  {/* Stem */}
                  <line
                    x1={getX(i)}
                    y1={getY(0)}
                    x2={getX(i)}
                    y2={getY(p)}
                    stroke={dist.color}
                    strokeWidth={2}
                  />
                  {/* Head */}
                  <circle
                    cx={getX(i)}
                    cy={getY(p)}
                    r={5}
                    fill={dist.color}
                  />
                  {/* X label */}
                  <text 
                    x={getX(i)} 
                    y={getY(0) + 15} 
                    textAnchor="middle" 
                    fontSize="10" 
                    fill="#374151"
                  >
                    {xValues[i]}
                  </text>
                </g>
              ))}

              {/* Axis labels */}
              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">
                x
              </text>
              <text 
                x={15} 
                y={margin.top + chartH / 2} 
                textAnchor="middle" 
                fontSize="11" 
                fill="#374151"
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}
              >
                p(x)
              </text>
            </svg>

            {/* Sum verification */}
            <div className="text-center text-xs text-slate-500 mt-2">
              Σ p(x) = {pmfValues.reduce((a, b) => a + b, 0).toFixed(4)} ≈ 1 ✓
            </div>
          </div>

          {/* Key properties */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm text-center">
              <div className="text-xs text-slate-500">随机变量类型</div>
              <div className="font-medium text-slate-700">离散 (Discrete)</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm text-center">
              <div className="text-xs text-slate-500">可视化方式</div>
              <div className="font-medium text-slate-700">火柴梗图</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>概率分布</strong>是高度理想化的数学模型，描述随机变量取值的概率规律。
        离散分布对应<strong>概率质量函数 PMF</strong>，所有概率之和必须等于 1。
      </div>
    </div>
  );
}
