'use client';
import { useState, useMemo } from 'react';

// 鏍囧噯姝ｆ€佸垎甯働DF
const stdPDF = (z: number) => {
  return (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z);
};

// 鏍囧噯姝ｆ€佸垎甯僀DF锛堣宸嚱鏁拌繎浼硷級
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

// 涓€鑸珮鏂垎甯働DF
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

  // 鏍规嵁鏄惁浣跨敤鏍囧噯姝ｆ€佸垎甯冭缃寖鍥?
  const xMin = useStandard ? -4 : mu - 4 * sigma;
  const xMax = useStandard ? 4 : mu + 4 * sigma;
  
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number, maxY: number) => margin.top + chartH - (y / maxY) * chartH;

  // 鐢熸垚鏇茬嚎鐐?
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

  // 璁＄畻鍖洪棿鍜屾鐜?
  const leftBound = useStandard ? -ruleLevel : mu - ruleLevel * sigma;
  const rightBound = useStandard ? ruleLevel : mu + ruleLevel * sigma;
  
  const probability = useStandard 
    ? stdCDF(ruleLevel) - stdCDF(-ruleLevel)
    : stdCDF(ruleLevel) - stdCDF(-ruleLevel);

  // 鐢熸垚闅忔満鏍锋湰
  const samples = useMemo(() => {
    if (!showSamples) return [];
    const n = 500;
    const result = [];
    for (let i = 0; i < n; i++) {
      // Box-Muller 鍙樻崲鐢熸垚姝ｆ€佸垎甯冮殢鏈烘暟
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

  // 瑙勫垯淇℃伅
  const ruleInfo = {
    1: { percent: 68.3, color: '#3b82f6', label: '卤1蟽' },
    2: { percent: 95.4, color: '#10b981', label: '卤2蟽' },
    3: { percent: 99.7, color: '#f59e0b', label: '卤3蟽' }
  };

  const currentRule = ruleInfo[ruleLevel];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 68-95-99.7 娉曞垯
        </h3>
        <p className="text-sm text-slate-500">Empirical Rule / Three-Sigma Rule</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 宸︿晶鎺у埗 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">瑙勫垯閫夋嫨</h4>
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
                    卤{level}蟽 ({ruleInfo[level].percent}%)
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍒嗗竷绫诲瀷</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={useStandard}
                  onChange={() => setUseStandard(true)}
                  className="w-4 h-4 accent-indigo-500"
                />
                <span className="text-sm">鏍囧噯姝ｆ€?N(0,1)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={!useStandard}
                  onChange={() => setUseStandard(false)}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">涓€鑸鎬?N(渭,蟽虏)</span>
              </label>
            </div>

            {!useStandard && (
              <div className="mt-4 space-y-3">
                <div>
                  <label className="text-xs text-slate-600">鍧囧€?渭</label>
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
                  <label className="text-xs text-slate-600">鏍囧噯宸?蟽</label>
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
              <span className="text-sm">鏄剧ず闅忔満鏍锋湰</span>
            </label>
            {showSamples && (
              <div className="mt-3 text-xs text-slate-600 space-y-1">
                <div>鎬绘暟: <strong>{samples.length}</strong></div>
                <div className="text-green-600">
                  鍖洪棿鍐? <strong>{samplesInRange}</strong> ({(samplesInRange/samples.length*100).toFixed(1)}%)
                </div>
                <div className="text-red-600">
                  鍖洪棿澶? <strong>{samplesOutRange}</strong> ({(samplesOutRange/samples.length*100).toFixed(1)}%)
                </div>
              </div>
            )}
          </div>

          <div className={`rounded-lg p-4`} style={{ backgroundColor: currentRule.color + '20' }}>
            <div className="text-sm font-medium mb-2" style={{ color: currentRule.color }}>
              褰撳墠瑙勫垯
            </div>
            <div className="text-xs space-y-1" style={{ color: currentRule.color }}>
              <div>鍖洪棿: <strong>{currentRule.label}</strong></div>
              <div>鐞嗚姒傜巼: <strong>鈮坽currentRule.percent}%</strong></div>
              <div className="font-mono bg-white rounded p-1 mt-2">
                P({leftBound.toFixed(2)} 鈮?X 鈮?{rightBound.toFixed(2)})
              </div>
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {useStandard ? '鏍囧噯姝ｆ€佸垎甯? : `姝ｆ€佸垎甯?N(${mu}, ${sigma.toFixed(1)}虏)`}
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

              {/* 闃村奖鍖哄煙 */}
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

              {/* PDF鏇茬嚎 */}
              <path
                d={curveData.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.pdf, maxPDF)}`
                ).join(' ')}
                fill="none"
                stroke="#1f2937"
                strokeWidth={2.5}
              />

              {/* 杈圭晫绾?*/}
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

              {/* 涓績绾?*/}
              <line
                x1={scaleX(useStandard ? 0 : mu)}
                y1={margin.top}
                x2={scaleX(useStandard ? 0 : mu)}
                y2={margin.top + chartH}
                stroke="#64748b"
                strokeWidth={1.5}
                strokeDasharray="2,2"
              />

              {/* 闅忔満鏍锋湰鐐?*/}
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

              {/* X杞?*/}
              <line
                x1={margin.left}
                y1={margin.top + chartH}
                x2={margin.left + chartW}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* X杞村埢搴?*/}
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

              {/* 鏍囩 */}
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

              {/* 鐧惧垎姣旀爣娉?*/}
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

          {/* 涓変釜瑙勫垯瀵规瘮 */}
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
                  鈮坽ruleInfo[level].percent}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>娉曞垯搴旂敤锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鏁版嵁闆嗕腑绋嬪害锛?/strong>澶ч儴鍒嗘暟鎹紙绾?8%锛夐泦涓湪鍧囧€奸檮杩?涓爣鍑嗗樊鑼冨洿鍐?/li>
          <li><strong>寮傚父鍊兼娴嬶細</strong>瓒呭嚭 卤3蟽 鑼冨洿鐨勬暟鎹偣锛堝崰姣?< 0.3%锛夐€氬父琚涓哄紓甯稿€?/li>
          <li><strong>璐ㄩ噺鎺у埗锛?/strong>宸ヤ笟鐢熶骇涓殑"鍏タ鏍肩帥"绠＄悊锛埪?蟽 瀵瑰簲 99.9999998%锛?/li>
          <li><strong>鐩磋鐞嗚В锛?/strong>蹇€熶及绠楁暟鎹垎甯冨拰姒傜巼锛屾棤闇€鏌ヨ〃鎴栬绠?/li>
        </ul>
      </div>
    </div>
  );
}
