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
    nameCn: '绂绘暎鍧囧寑鍒嗗竷',
    color: '#3b82f6',
    description: '鎵€鏈夌粨鏋滅瓑姒傜巼锛屼笉鍒嗗帤钖?,
    params: ['a (鏈€灏忓€?', 'b (鏈€澶у€?'],
    pmf: (x, [a, b]) => (x >= a && x <= b) ? 1 / (b - a + 1) : 0,
    range: [1, 6],
    defaultParams: [1, 6],
  },
  bernoulli: {
    name: 'Bernoulli',
    nameCn: '浼姫鍒╁垎甯?,
    color: '#10b981',
    description: '鍗曟璇曢獙锛屾垚鍔?澶辫触',
    params: ['p (鎴愬姛姒傜巼)'],
    pmf: (x, [p]) => x === 1 ? p : (x === 0 ? 1 - p : 0),
    range: [0, 1],
    defaultParams: [0.6],
  },
  binomial: {
    name: 'Binomial',
    nameCn: '浜岄」鍒嗗竷',
    color: '#8b5cf6',
    description: 'n娆＄嫭绔嬭瘯楠屼腑鎴愬姛鐨勬鏁?,
    params: ['n (璇曢獙娆℃暟)', 'p (鎴愬姛姒傜巼)'],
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
    nameCn: '娉婃澗鍒嗗竷',
    color: '#f59e0b',
    description: '鍗曚綅鏃堕棿/绌洪棿鍐呬簨浠跺彂鐢熸鏁?,
    params: ['位 (骞冲潎鍙戠敓鐜?'],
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
    nameCn: '鍑犱綍鍒嗗竷',
    color: '#ec4899',
    description: '棣栨鎴愬姛鎵€闇€鐨勮瘯楠屾鏁?,
    params: ['p (鎴愬姛姒傜巼)'],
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
        <h3 className="text-lg font-semibold text-slate-700">馃幃 甯歌绂绘暎鍒嗗竷涓€瑙?/h3>
        <p className="text-sm text-slate-500">閫夋嫨鍒嗗竷绫诲瀷锛岃皟鏁村弬鏁帮紝瑙傚療 PMF 褰㈢姸</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Distribution selector */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨鍒嗗竷绫诲瀷</div>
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
            <div className="text-sm font-medium text-slate-700 mb-3">鍙傛暟璋冭妭</div>
            <div className="space-y-3">
              {dist.params.map((paramName, i) => (
                <div key={i}>
                  <label className="text-xs text-slate-500 block mb-1">{paramName}</label>
                  <input
                    type="range"
                    min={paramName.includes('姒傜巼') ? 0.1 : (paramName.includes('鏈€灏?) ? 1 : 1)}
                    max={paramName.includes('姒傜巼') ? 0.9 : (paramName.includes('鏈€澶?) ? 12 : 15)}
                    step={paramName.includes('姒傜巼') ? 0.1 : 1}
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
              姒傜巼璐ㄩ噺鍑芥暟 PMF: {dist.nameCn}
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
              危 p(x) = {pmfValues.reduce((a, b) => a + b, 0).toFixed(4)} 鈮?1 鉁?
            </div>
          </div>

          {/* Key properties */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm text-center">
              <div className="text-xs text-slate-500">闅忔満鍙橀噺绫诲瀷</div>
              <div className="font-medium text-slate-700">绂绘暎 (Discrete)</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm text-center">
              <div className="text-xs text-slate-500">鍙鍖栨柟寮?/div>
              <div className="font-medium text-slate-700">鐏煷姊楀浘</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>姒傜巼鍒嗗竷</strong>鏄珮搴︾悊鎯冲寲鐨勬暟瀛︽ā鍨嬶紝鎻忚堪闅忔満鍙橀噺鍙栧€肩殑姒傜巼瑙勫緥銆?
        绂绘暎鍒嗗竷瀵瑰簲<strong>姒傜巼璐ㄩ噺鍑芥暟 PMF</strong>锛屾墍鏈夋鐜囦箣鍜屽繀椤荤瓑浜?1銆?
      </div>
    </div>
  );
}
