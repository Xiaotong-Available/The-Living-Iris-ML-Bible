'use client';
import { useState, useMemo } from 'react';

// 标准正态分布PDF
const stdPDF = (z: number) => {
  return (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z);
};

// 标准正态分布CDF（误差函数近似）
const stdCDF = (z: number) => {
  const erf = (x: number) => {
    const sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
    const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    const t = 1.0 / (1.0 + p * x);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return sign * y;
  };
  return 0.5 * (1 + erf(z / Math.sqrt(2)));
};

// 一般高斯分布PDF
const gaussianPDF = (x: number, mu: number, sigma: number) => {
  return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
};

export default function GaussianRulePlay() {
  const [ruleLevel, setRuleLevel] = useState<1 | 2 | 3>(1);
  const [useStandard, setUseStandard] = useState(true);
  const [mu, setMu] = useState(5);
  const [sigma, setSigma] = useState(1.5);
  const [showSamples, setShowSamples] = useState(false);

  const width = 700, height = 500;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // 根据是否使用标准正态分布设置范围
  const xMin = useStandard ? -4 : mu - 4 * sigma;
  const xMax = useStandard ? 4 : mu + 4 * sigma;
  
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number, maxY: number) => margin.top + chartH - (y / maxY) * chartH;

  // 生成曲线点
  const curveData = useMemo(() => {
    const points = [];
    const step = (xMax - xMin) / 200;
    for (let x = xMin; x <= xMax; x += step) {
      const pdf = useStandard ? stdPDF(x) : gaussianPDF(x, mu, sigma);
      points.push({ x, pdf });
    }
    return points;
  }, [xMin, xMax, useStandard, mu, sigma]);

  const maxPDF = Math.max(...curveData.map(p => p.pdf));

  // 计算区间和概率
  const leftBound = useStandard ? -ruleLevel : mu - ruleLevel * sigma;
  const rightBound = useStandard ? ruleLevel : mu + ruleLevel * sigma;
  
  const probability = useStandard 
    ? stdCDF(ruleLevel) - stdCDF(-ruleLevel)
    : stdCDF(ruleLevel) - stdCDF(-ruleLevel);

  // 生成随机样本
  const samples = useMemo(() => {
    if (!showSamples) return [];
    const n = 500;
    const result = [];
    for (let i = 0; i < n; i++) {
      // Box-Muller 变换生成正态分布随机数
      const u1 = Math.random();
      const u2 = Math.random();
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      const x = useStandard ? z : mu + z * sigma;
      result.push(x);
    }
    return result;
  }, [showSamples, useStandard, mu, sigma]);

  const samplesInRange = samples.filter(s => s >= leftBound && s <= rightBound).length;
  const samplesOutRange = samples.length - samplesInRange;

  // 规则信息
  const ruleInfo = {
    1: { percent: 68.3, color: '#3b82f6', label: '±1σ' },
    2: { percent: 95.4, color: '#10b981', label: '±2σ' },
    3: { percent: 99.7, color: '#f59e0b', label: '±3σ' }
  };

  const currentRule = ruleInfo[ruleLevel];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📊 68-95-99.7 法则
        </h3>
        <p className="text-sm text-slate-500">Empirical Rule / Three-Sigma Rule</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">规则选择</h4>
            <div className="space-y-2">
              {([1, 2, 3] as const).map(level => (
                <label key={level} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={ruleLevel === level}
                    onChange={() => setRuleLevel(level)}
                    className="w-4 h-4 accent-blue-500"
                  />
                  <span className="text-sm">
                    ±{level}σ ({ruleInfo[level].percent}%)
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">分布类型</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={useStandard}
                  onChange={() => setUseStandard(true)}
                  className="w-4 h-4 accent-indigo-500"
                />
                <span className="text-sm">标准正态 N(0,1)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={!useStandard}
                  onChange={() => setUseStandard(false)}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">一般正态 N(μ,σ²)</span>
              </label>
            </div>

            {!useStandard && (
              <div className="mt-4 space-y-3">
                <div>
                  <label className="text-xs text-slate-600">均值 μ</label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    value={mu}
                    onChange={(e) => setMu(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-center font-mono">{mu.toFixed(1)}</div>
                </div>
                <div>
                  <label className="text-xs text-slate-600">标准差 σ</label>
                  <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.1"
                    value={sigma}
                    onChange={(e) => setSigma(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-center font-mono">{sigma.toFixed(1)}</div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showSamples}
                onChange={(e) => setShowSamples(e.target.checked)}
                className="w-4 h-4 accent-blue-500"
              />
              <span className="text-sm">显示随机样本</span>
            </label>
            {showSamples && (
              <div className="mt-3 text-xs text-slate-600 space-y-1">
                <div>总数: <strong>{samples.length}</strong></div>
                <div className="text-green-600">
                  区间内: <strong>{samplesInRange}</strong> ({(samplesInRange/samples.length*100).toFixed(1)}%)
                </div>
                <div className="text-red-600">
                  区间外: <strong>{samplesOutRange}</strong> ({(samplesOutRange/samples.length*100).toFixed(1)}%)
                </div>
              </div>
            )}
          </div>

          <div className={`rounded-lg p-4`} style={{ backgroundColor: currentRule.color + '20' }}>
            <div className="text-sm font-medium mb-2" style={{ color: currentRule.color }}>
              当前规则
            </div>
            <div className="text-xs space-y-1" style={{ color: currentRule.color }}>
              <div>区间: <strong>{currentRule.label}</strong></div>
              <div>理论概率: <strong>≈{currentRule.percent}%</strong></div>
              <div className="font-mono bg-white rounded p-1 mt-2">
                P({leftBound.toFixed(2)} ≤ X ≤ {rightBound.toFixed(2)})
              </div>
            </div>
          </div>
        </div>

        {/* 右侧可视化 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {useStandard ? '标准正态分布' : `正态分布 N(${mu}, ${sigma.toFixed(1)}²)`}
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-rule" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
                <linearGradient id={`shade-${ruleLevel}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={currentRule.color} stopOpacity="0.4" />
                  <stop offset="100%" stopColor={currentRule.color} stopOpacity="0.1" />
                </linearGradient>
              </defs>

              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-rule)" />

              {/* 阴影区域 */}
              <path
                d={`
                  M ${scaleX(leftBound)} ${margin.top + chartH}
                  ${curveData
                    .filter(p => p.x >= leftBound && p.x <= rightBound)
                    .map(p => `L ${scaleX(p.x)} ${scaleY(p.pdf, maxPDF)}`)
                    .join(' ')}
                  L ${scaleX(rightBound)} ${margin.top + chartH}
                  Z
                `}
                fill={`url(#shade-${ruleLevel})`}
                stroke={currentRule.color}
                strokeWidth={2}
              />

              {/* PDF曲线 */}
              <path
                d={curveData.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.pdf, maxPDF)}`
                ).join(' ')}
                fill="none"
                stroke="#1f2937"
                strokeWidth={2.5}
              />

              {/* 边界线 */}
              <line
                x1={scaleX(leftBound)}
                y1={margin.top}
                x2={scaleX(leftBound)}
                y2={margin.top + chartH}
                stroke={currentRule.color}
                strokeWidth={2}
                strokeDasharray="4,4"
              />
              <line
                x1={scaleX(rightBound)}
                y1={margin.top}
                x2={scaleX(rightBound)}
                y2={margin.top + chartH}
                stroke={currentRule.color}
                strokeWidth={2}
                strokeDasharray="4,4"
              />

              {/* 中心线 */}
              <line
                x1={scaleX(useStandard ? 0 : mu)}
                y1={margin.top}
                x2={scaleX(useStandard ? 0 : mu)}
                y2={margin.top + chartH}
                stroke="#64748b"
                strokeWidth={1.5}
                strokeDasharray="2,2"
              />

              {/* 随机样本点 */}
              {showSamples && samples.map((s, i) => {
                const inRange = s >= leftBound && s <= rightBound;
                return (
                  <circle
                    key={i}
                    cx={scaleX(s)}
                    cy={margin.top + chartH - 10}
                    r={1.5}
                    fill={inRange ? '#10b981' : '#ef4444'}
                    opacity={0.6}
                  />
                );
              })}

              {/* X轴 */}
              <line
                x1={margin.left}
                y1={margin.top + chartH}
                x2={margin.left + chartW}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* X轴刻度 */}
              {useStandard ? (
                [-3, -2, -1, 0, 1, 2, 3].map(v => (
                  <g key={v}>
                    <line
                      x1={scaleX(v)}
                      y1={margin.top + chartH}
                      x2={scaleX(v)}
                      y2={margin.top + chartH + 5}
                      stroke="#374151"
                      strokeWidth={2}
                    />
                    <text
                      x={scaleX(v)}
                      y={margin.top + chartH + 20}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#64748b"
                    >
                      {v}
                    </text>
                  </g>
                ))
              ) : (
                [mu - 3*sigma, mu - 2*sigma, mu - sigma, mu, mu + sigma, mu + 2*sigma, mu + 3*sigma].map((v, i) => (
                  <g key={i}>
                    <line
                      x1={scaleX(v)}
                      y1={margin.top + chartH}
                      x2={scaleX(v)}
                      y2={margin.top + chartH + 5}
                      stroke="#374151"
                      strokeWidth={1.5}
                    />
                    <text
                      x={scaleX(v)}
                      y={margin.top + chartH + 20}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#64748b"
                    >
                      {v.toFixed(1)}
                    </text>
                  </g>
                ))
              )}

              {/* 标签 */}
              <text
                x={margin.left + chartW / 2}
                y={margin.top + chartH + 45}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
              >
                {useStandard ? 'z' : 'x'}
              </text>

              {/* 百分比标注 */}
              <text
                x={margin.left + chartW / 2}
                y={margin.top + 20}
                textAnchor="middle"
                fontSize="16"
                fill={currentRule.color}
                fontWeight="bold"
              >
                {currentRule.percent}%
              </text>
            </svg>
          </div>

          {/* 三个规则对比 */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {([1, 2, 3] as const).map(level => (
              <div
                key={level}
                className={`rounded-lg p-3 cursor-pointer transition ${
                  ruleLevel === level ? 'ring-2' : ''
                }`}
                style={{
                  backgroundColor: ruleInfo[level].color + '20',
                  borderColor: ruleInfo[level].color
                }}
                onClick={() => setRuleLevel(level)}
              >
                <div className="text-sm font-medium mb-1" style={{ color: ruleInfo[level].color }}>
                  {ruleInfo[level].label}
                </div>
                <div className="text-xs" style={{ color: ruleInfo[level].color }}>
                  ≈{ruleInfo[level].percent}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>法则应用：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>数据集中程度：</strong>大部分数据（约68%）集中在均值附近1个标准差范围内</li>
          <li><strong>异常值检测：</strong>超出 ±3σ 范围的数据点（占比 &lt; 0.3%）通常被视为异常值</li>
          <li><strong>质量控制：</strong>工业生产中的"六西格玛"管理（±6σ 对应 99.9999998%）</li>
          <li><strong>直观理解：</strong>快速估算数据分布和概率，无需查表或计算</li>
        </ul>
      </div>
    </div>
  );
}
