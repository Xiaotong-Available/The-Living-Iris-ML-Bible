'use client';
import { useState } from 'react';

export default function TDistributionCIPlay() {
  const [confidenceLevel, setConfidenceLevel] = useState(0.95);
  const [sampleSize, setSampleSize] = useState(6); // df = n-1 = 5
  const [tailType, setTailType] = useState<'two' | 'left' | 'right'>('two');

  const df = sampleSize - 1; // degrees of freedom
  const alpha = 1 - confidenceLevel;

  // Approximate t critical values for common scenarios
  const getTCritical = (df: number, alpha: number, tail: 'two' | 'left' | 'right') => {
    // Simplified lookup table for t-distribution critical values
    const tTable: {[key: number]: {[key: string]: number}} = {
      1: { '0.20_two': 3.078, '0.10_two': 6.314, '0.05_two': 12.706, '0.01_two': 63.657, '0.20_one': 1.376, '0.10_one': 3.078, '0.05_one': 6.314, '0.01_one': 31.821 },
      2: { '0.20_two': 1.886, '0.10_two': 2.920, '0.05_two': 4.303, '0.01_two': 9.925, '0.20_one': 1.061, '0.10_one': 1.886, '0.05_one': 2.920, '0.01_one': 6.965 },
      3: { '0.20_two': 1.638, '0.10_two': 2.353, '0.05_two': 3.182, '0.01_two': 5.841, '0.20_one': 0.978, '0.10_one': 1.638, '0.05_one': 2.353, '0.01_one': 4.541 },
      4: { '0.20_two': 1.533, '0.10_two': 2.132, '0.05_two': 2.776, '0.01_two': 4.604, '0.20_one': 0.941, '0.10_one': 1.533, '0.05_one': 2.132, '0.01_one': 3.747 },
      5: { '0.20_two': 1.476, '0.10_two': 2.015, '0.05_two': 2.571, '0.01_two': 4.032, '0.20_one': 0.920, '0.10_one': 1.476, '0.05_one': 2.015, '0.01_one': 3.365 },
      10: { '0.20_two': 1.372, '0.10_two': 1.812, '0.05_two': 2.228, '0.01_two': 3.169, '0.20_one': 0.879, '0.10_one': 1.372, '0.05_one': 1.812, '0.01_one': 2.764 },
      15: { '0.20_two': 1.341, '0.10_two': 1.753, '0.05_two': 2.131, '0.01_two': 2.947, '0.20_one': 0.866, '0.10_one': 1.341, '0.05_one': 1.753, '0.01_one': 2.602 },
      20: { '0.20_two': 1.325, '0.10_two': 1.725, '0.05_two': 2.086, '0.01_two': 2.845, '0.20_one': 0.860, '0.10_one': 1.325, '0.05_one': 1.725, '0.01_one': 2.528 },
      30: { '0.20_two': 1.310, '0.10_two': 1.697, '0.05_two': 2.042, '0.01_two': 2.750, '0.20_one': 0.854, '0.10_one': 1.310, '0.05_one': 1.697, '0.01_one': 2.457 },
      100: { '0.20_two': 1.290, '0.10_two': 1.660, '0.05_two': 1.984, '0.01_two': 2.626, '0.20_one': 0.845, '0.10_one': 1.290, '0.05_one': 1.660, '0.01_one': 2.364 },
    };

    const alphaKey = alpha.toFixed(2);
    const tailKey = tail === 'two' ? 'two' : 'one';
    const key = `${alphaKey}_${tailKey}`;
    
    // Find closest df in table
    const availableDfs = Object.keys(tTable).map(Number).sort((a, b) => a - b);
    let closestDf = availableDfs[0];
    for (const tableDf of availableDfs) {
      if (df >= tableDf) closestDf = tableDf;
    }
    
    return tTable[closestDf][key] || 2.0;
  };

  const tCritical = getTCritical(df, alpha, tailType);

  // Compare with z-critical
  const getZCritical = (alpha: number, tail: 'two' | 'left' | 'right') => {
    if (tail === 'two') {
      if (Math.abs(alpha - 0.2) < 0.001) return 1.282;
      if (Math.abs(alpha - 0.1) < 0.001) return 1.645;
      if (Math.abs(alpha - 0.05) < 0.001) return 1.96;
      if (Math.abs(alpha - 0.01) < 0.001) return 2.576;
    } else {
      if (Math.abs(alpha - 0.2) < 0.001) return 0.842;
      if (Math.abs(alpha - 0.1) < 0.001) return 1.282;
      if (Math.abs(alpha - 0.05) < 0.001) return 1.645;
      if (Math.abs(alpha - 0.01) < 0.001) return 2.326;
    }
    return 1.96;
  };

  const zCritical = getZCritical(alpha, tailType);

  // Generate t-distribution and normal distribution curves
  const generateCurves = () => {
    const points = [];
    for (let i = 0; i <= 200; i++) {
      const x = -4 + i * 8 / 200;
      
      // Standard normal
      const normal = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
      
      // t-distribution approximation using gamma function approximation
      const tDist = Math.pow(1 + x * x / df, -(df + 1) / 2) * 
                    (1 / Math.sqrt(df * Math.PI)) * 
                    (Math.exp(logGamma((df + 1) / 2) - logGamma(df / 2)));
      
      points.push({ x, normal, tDist });
    }
    return points;
  };

  // Log gamma function approximation
  const logGamma = (z: number) => {
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    z -= 1;
    const x = 0.99999999999980993 + 
              676.5203681218851 / (z + 1) - 
              1259.1392167224028 / (z + 2) + 
              771.32342877765313 / (z + 3) - 
              176.61502916214059 / (z + 4) + 
              12.507343278686905 / (z + 5) - 
              0.13857109526572012 / (z + 6) + 
              9.9843695780195716e-6 / (z + 7) + 
              1.5056327351493116e-7 / (z + 8);
    return Math.log(Math.sqrt(2 * Math.PI)) + (z + 0.5) * Math.log(z + 0.5) - (z + 0.5) + Math.log(x);
  };

  const curves = generateCurves();

  return (
    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 瀛︾敓-t鍒嗗竷缃俊鍖洪棿锛堟柟宸湭鐭ワ級
        </h3>
        <p className="text-sm text-slate-500">Student's t-Distribution Confidence Interval</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          {/* Tail Type */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍖洪棿绫诲瀷</h4>
            <div className="space-y-2">
              {[
                { value: 'two' as const, label: '鍙屽熬', icon: '鈫旓笍' },
                { value: 'left' as const, label: '宸﹀熬', icon: '鈫? },
                { value: 'right' as const, label: '鍙冲熬', icon: '鈫? }
              ].map((type) => (
                <button
                  key={type.value}
                  onClick={() => setTailType(type.value)}
                  className={`w-full px-3 py-2 rounded text-xs text-left ${
                    tailType === type.value
                      ? 'bg-orange-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {type.icon} {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Parameters */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍙傛暟璁剧疆</h4>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  缃俊姘村钩 1-伪 = {(confidenceLevel * 100).toFixed(0)}%
                </label>
                <select
                  value={confidenceLevel}
                  onChange={(e) => setConfidenceLevel(Number(e.target.value))}
                  className="w-full p-2 border border-slate-300 rounded text-sm"
                >
                  <option value="0.80">80% (伪=0.20)</option>
                  <option value="0.90">90% (伪=0.10)</option>
                  <option value="0.95">95% (伪=0.05)</option>
                  <option value="0.99">99% (伪=0.01)</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  鏍锋湰閲?n = {sampleSize}
                </label>
                <input
                  type="range"
                  min="2"
                  max="100"
                  step="1"
                  value={sampleSize}
                  onChange={(e) => setSampleSize(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>2</span>
                  <span>100</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded p-2 text-xs">
                <strong>鑷敱搴?df = n-1 = {df}</strong>
              </div>
            </div>
          </div>

          {/* Critical Values Comparison */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">涓寸晫鍊煎姣?/div>
            <div className="space-y-2 text-xs">
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">t涓寸晫鍊?/div>
                <div className="text-xl font-bold">{tCritical.toFixed(3)}</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">z涓寸晫鍊?/div>
                <div className="text-xl font-bold">{zCritical.toFixed(3)}</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">宸€?/div>
                <div className="text-lg font-bold">{(tCritical - zCritical).toFixed(3)}</div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-3 border-l-4 border-amber-400">
            <div className="text-xs text-amber-800">
              <strong>鍏抽敭瑙傚療锛?/strong><br/>
              鈥?df灏忔椂锛宼鍊?> z鍊?br/>
              鈥?df鈫戞椂锛宼鍒嗗竷鈫掓鎬?br/>
              鈥?鍘氬熬鐜拌薄鏄庢樉
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Distribution Comparison */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?8. t鍒嗗竷 vs 鏍囧噯姝ｆ€佸垎甯?(df={df})
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="300" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <defs>
                    <pattern id="grid" width="60" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="600" height="300" fill="url(#grid)" />
                  
                  {/* Axes */}
                  <line x1="50" y1="250" x2="550" y2="250" stroke="#475569" strokeWidth="2" />
                  <line x1="300" y1="20" x2="300" y2="250" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2,2" />
                  
                  {/* Normal distribution (blue) */}
                  <path
                    d={curves.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${50 + (p.x + 4) * 62.5} ${250 - p.normal * 400}`
                    ).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    opacity="0.7"
                  />
                  
                  {/* t-distribution (red) */}
                  <path
                    d={curves.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${50 + (p.x + 4) * 62.5} ${250 - p.tDist * 400}`
                    ).join(' ')}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3"
                  />
                  
                  {/* Shade confidence regions for t-distribution */}
                  {tailType === 'two' && (
                    <path
                      d={[
                        `M ${50 + (4 - tCritical) * 62.5} 250`,
                        ...curves
                          .filter(p => p.x >= -tCritical && p.x <= tCritical)
                          .map(p => `L ${50 + (p.x + 4) * 62.5} ${250 - p.tDist * 400}`),
                        `L ${50 + (4 + tCritical) * 62.5} 250 Z`
                      ].join(' ')}
                      fill="#ef4444"
                      opacity="0.2"
                    />
                  )}
                  
                  {/* Critical value markers */}
                  {tailType === 'two' && (
                    <>
                      <line x1={50 + (4 - tCritical) * 62.5} y1="20" x2={50 + (4 - tCritical) * 62.5} y2="250" 
                            stroke="#ef4444" strokeWidth="2" strokeDasharray="4,4" />
                      <line x1={50 + (4 + tCritical) * 62.5} y1="20" x2={50 + (4 + tCritical) * 62.5} y2="250" 
                            stroke="#ef4444" strokeWidth="2" strokeDasharray="4,4" />
                    </>
                  )}
                  
                  {/* Labels */}
                  <text x="300" y="270" fontSize="12" fill="#64748b" textAnchor="middle">0</text>
                  {tailType === 'two' && (
                    <>
                      <text x={50 + (4 - tCritical) * 62.5} y="270" fontSize="10" fill="#ef4444" textAnchor="middle">
                        -{tCritical.toFixed(2)}
                      </text>
                      <text x={50 + (4 + tCritical) * 62.5} y="270" fontSize="10" fill="#ef4444" textAnchor="middle">
                        {tCritical.toFixed(2)}
                      </text>
                    </>
                  )}
                  
                  {/* Legend */}
                  <g transform="translate(400, 40)">
                    <line x1="0" y1="0" x2="30" y2="0" stroke="#ef4444" strokeWidth="3" />
                    <text x="35" y="5" fontSize="12" fill="#ef4444">t鍒嗗竷 (df={df})</text>
                    
                    <line x1="0" y1="20" x2="30" y2="20" stroke="#3b82f6" strokeWidth="2" opacity="0.7" />
                    <text x="35" y="25" fontSize="12" fill="#3b82f6">鏍囧噯姝ｆ€?/text>
                  </g>
                  
                  {/* Confidence level label */}
                  <text x="300" y="100" fontSize="16" fill="#ef4444" textAnchor="middle" fontWeight="bold">
                    {(confidenceLevel * 100).toFixed(0)}% 缃俊姘村钩
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                绾㈣壊涓簍鍒嗗竷锛岃摑鑹蹭负鏍囧噯姝ｆ€佸垎甯冦€傛敞鎰弔鍒嗗竷鐨?鍘氬熬"鐜拌薄
              </div>
            </div>

            {/* Tail comparison */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?9. 宸﹀熬/鍙冲熬缃俊鍖洪棿
              </h4>
              
              <div className="grid md:grid-cols-2 gap-4">
                {/* Left tail */}
                <div className="bg-slate-50 rounded p-4">
                  <div className="text-center font-bold text-sm mb-2">宸﹀熬</div>
                  <svg width="100%" height="150" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">
                    <path
                      d={curves.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${25 + (p.x + 4) * 31.25} ${130 - p.tDist * 200}`
                      ).join(' ')}
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2"
                    />
                    <path
                      d={[
                        `M 25 130`,
                        ...curves
                          .filter(p => p.x <= -getTCritical(df, alpha, 'left'))
                          .map(p => `L ${25 + (p.x + 4) * 31.25} ${130 - p.tDist * 200}`),
                        `L ${25 + (4 - getTCritical(df, alpha, 'left')) * 31.25} 130 Z`
                      ].join(' ')}
                      fill="#ef4444"
                      opacity="0.3"
                    />
                    <line x1="25" y1="130" x2="275" y2="130" stroke="#475569" strokeWidth="1" />
                    <text x="150" y="145" fontSize="10" fill="#64748b" textAnchor="middle">
                      t<tspan fontSize="8" baselineShift="sub">-伪</tspan>(df)
                    </text>
                  </svg>
                </div>

                {/* Right tail */}
                <div className="bg-slate-50 rounded p-4">
                  <div className="text-center font-bold text-sm mb-2">鍙冲熬</div>
                  <svg width="100%" height="150" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">
                    <path
                      d={curves.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${25 + (p.x + 4) * 31.25} ${130 - p.tDist * 200}`
                      ).join(' ')}
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2"
                    />
                    <path
                      d={[
                        `M ${25 + (4 + getTCritical(df, alpha, 'right')) * 31.25} 130`,
                        ...curves
                          .filter(p => p.x >= getTCritical(df, alpha, 'right'))
                          .map(p => `L ${25 + (p.x + 4) * 31.25} ${130 - p.tDist * 200}`),
                        `L 275 130 Z`
                      ].join(' ')}
                      fill="#ef4444"
                      opacity="0.3"
                    />
                    <line x1="25" y1="130" x2="275" y2="130" stroke="#475569" strokeWidth="1" />
                    <text x="150" y="145" fontSize="10" fill="#64748b" textAnchor="middle">
                      t<tspan fontSize="8" baselineShift="sub">-伪</tspan>(df)
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Formula */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 border-2 border-orange-300">
              <div className="font-bold text-orange-800 mb-3 text-sm">
                馃搻 鏂瑰樊鏈煡鏃剁殑缃俊鍖洪棿鍏紡
              </div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-orange-700 space-y-3">
                  <div className="bg-orange-50 rounded p-3">
                    <strong>鏍锋湰鏂瑰樊锛堝叕寮?6锛夛細</strong><br/>
                    <div className="font-mono text-xs mt-1">
                      s虏 = (1/(n-1))危岬⑩倢鈧佲伩(x岬?- x虅)虏
                    </div>
                  </div>
                  
                  <div className="bg-red-50 rounded p-3">
                    <strong>鏍锋湰鏍囧噯宸細</strong><br/>
                    <div className="font-mono text-xs mt-1">
                      s = 鈭歴虏
                    </div>
                  </div>
                  
                  {tailType === 'two' && (
                    <div className="font-mono text-center bg-orange-100 rounded p-3 text-xs">
                      CI = [x虅 - t<sub>1-伪/2</sub>(n-1)路s/鈭歯, x虅 + t<sub>1-伪/2</sub>(n-1)路s/鈭歯]
                    </div>
                  )}
                  {tailType === 'left' && (
                    <div className="font-mono text-center bg-orange-100 rounded p-3 text-xs">
                      CI = (-鈭? x虅 + t<sub>1-伪</sub>(n-1)路s/鈭歯]
                    </div>
                  )}
                  {tailType === 'right' && (
                    <div className="font-mono text-center bg-orange-100 rounded p-3 text-xs">
                      CI = [x虅 - t<sub>1-伪</sub>(n-1)路s/鈭歯, +鈭?
                    </div>
                  )}
                  
                  <div className="bg-amber-50 rounded p-3 text-xs">
                    <strong>鍏抽敭鍖哄埆锛?/strong><br/>
                    鈥?鐢?strong>鏍锋湰鏍囧噯宸畇</strong>浠ｆ浛鎬讳綋鏍囧噯宸?br/>
                    鈥?鐢?strong>t涓寸晫鍊?/strong>浠ｆ浛z涓寸晫鍊?br/>
                    鈥?t<sub>1-伪/2</sub>(n-1)涓鸿嚜鐢卞害n-1锛孋DF鍊间负1-伪/2鐨則鍒嗗竷閫嗙疮璁″垎甯冨€?
                  </div>
                </div>
              </div>
            </div>

            {/* Heavy tail explanation */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">馃搳</span>
                <div>
                  <h4 className="font-bold text-amber-800 mb-2">鍘氬熬鐜拌薄</h4>
                  <div className="text-amber-900/80 text-sm space-y-2">
                    <p>
                      <strong>鑷敱搴﹁緝灏忔椂</strong>锛屽鐢?t鍒嗗竷鏈夋槑鏄剧殑<strong>鍘氬熬鐜拌薄</strong>銆?
                    </p>
                    <div className="bg-amber-100 rounded p-3">
                      鐢变簬鍘氬熬鐜拌薄鐨勫瓨鍦紝鍚屾牱鐨勭疆淇″尯闂达細<br/>
                      鈥?瀛︾敓-t鍒嗗竷鐨勪复鐣屽€肩殑缁濆鍊?strong>瑕佸ぇ浜?/strong>鏍囧噯姝ｆ€佸垎甯?br/>
                      鈥?t<sub>{(confidenceLevel*100).toFixed(0)}%</sub> = {tCritical.toFixed(3)} > z<sub>{(confidenceLevel*100).toFixed(0)}%</sub> = {zCritical.toFixed(3)}
                    </div>
                    <div className="bg-yellow-100 rounded p-3">
                      浣嗘槸褰撹嚜鐢卞害<strong>df = n-1</strong>涓嶆柇鎻愰珮锛?br/>
                      瀛︾敓-t鍒嗗竷<strong>閫愭笎鎺ヨ繎</strong>鏍囧噯姝ｆ€佸垎甯冦€?
                    </div>
                    <p className="text-xs">
                      灏濊瘯璋冩暣鏍锋湰閲弉锛岃瀵焧鍊煎拰z鍊肩殑宸紓鍙樺寲锛?
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>鏂瑰樊鏈煡</strong> 鈥?鐢ㄦ牱鏈柟宸畇虏浼拌锛岄櫎浠?n-1)</li>
          <li><strong>t鍒嗗竷</strong> 鈥?浠ｆ浛鏍囧噯姝ｆ€佸垎甯冿紝鑰冭檻棰濆涓嶇‘瀹氭€?/li>
          <li><strong>鍘氬熬鐜拌薄</strong> 鈥?df灏忔椂灏鹃儴鏇撮噸锛屼复鐣屽€兼洿澶?/li>
          <li><strong>df鈫戣秼姝ｆ€?/strong> 鈥?澶ф牱鏈椂t鍒嗗竷鈫扤(0,1)</li>
          <li><strong>瀹為檯搴旂敤</strong> 鈥?鐪熷疄鍦烘櫙涓兟查€氬父鏈煡锛屽父鐢╰鍒嗗竷</li>
        </ul>
      </div>
    </div>
  );
}
