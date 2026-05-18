'use client';
import { useState } from 'react';

export default function ChiSquareVarianceCIPlay() {
  const [confidenceLevel, setConfidenceLevel] = useState(0.95);
  const [sampleSize, setSampleSize] = useState(20);
  const [sampleVariance, setSampleVariance] = useState(10);

  const df = sampleSize - 1;
  const alpha = 1 - confidenceLevel;

  // Simplified chi-square critical values lookup table
  const getChiSquareCritical = (df: number, prob: number) => {
    // For common probabilities and df values
    const chiTable: {[key: number]: {[key: string]: number}} = {
      5: { '0.025': 0.831, '0.975': 12.833 },
      10: { '0.025': 3.247, '0.975': 20.483 },
      15: { '0.025': 6.262, '0.975': 27.488 },
      19: { '0.025': 8.907, '0.975': 32.852 },
      20: { '0.025': 9.591, '0.975': 34.170 },
      29: { '0.025': 16.047, '0.975': 45.722 },
      30: { '0.025': 16.791, '0.975': 46.979 },
      50: { '0.025': 32.357, '0.975': 71.420 },
    };

    const probKey = prob.toFixed(3);
    const availableDfs = Object.keys(chiTable).map(Number).sort((a, b) => a - b);
    let closestDf = availableDfs[0];
    for (const tableDf of availableDfs) {
      if (df >= tableDf) closestDf = tableDf;
    }
    
    // Approximate if exact value not in table
    if (chiTable[closestDf] && chiTable[closestDf][probKey]) {
      return chiTable[closestDf][probKey];
    }
    
    // Linear approximation for df
    return df * (prob < 0.5 ? prob * 2 : 2 - prob);
  };

  const chiLower = getChiSquareCritical(df, alpha / 2);
  const chiUpper = getChiSquareCritical(df, 1 - alpha / 2);

  // Variance confidence interval
  const varianceLower = (df * sampleVariance) / chiUpper;
  const varianceUpper = (df * sampleVariance) / chiLower;

  // Standard deviation confidence interval
  const stdLower = Math.sqrt(varianceLower);
  const stdUpper = Math.sqrt(varianceUpper);

  // Generate chi-square distribution curve
  const generateChiSquareCurve = () => {
    const points = [];
    const maxX = Math.max(chiUpper * 1.5, df * 2);
    for (let i = 0; i <= 200; i++) {
      const x = i * maxX / 200;
      if (x < 0.01) continue;
      
      // Chi-square PDF approximation
      const k = df;
      const numerator = Math.pow(x, k/2 - 1) * Math.exp(-x/2);
      const denominator = Math.pow(2, k/2) * gamma(k/2);
      const y = numerator / denominator;
      
      points.push({ x, y });
    }
    return points;
  };

  // Gamma function approximation
  const gamma = (z: number): number => {
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    z -= 1;
    const g = 7;
    const coef = [
      0.99999999999980993, 676.5203681218851, -1259.1392167224028,
      771.32342877765313, -176.61502916214059, 12.507343278686905,
      -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    let x = coef[0];
    for (let i = 1; i < g + 2; i++) {
      x += coef[i] / (z + i);
    }
    const t = z + g + 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  };

  const curve = generateChiSquareCurve();
  const maxY = Math.max(...curve.map(p => p.y));

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 鍗℃柟鍒嗗竷缃俊鍖洪棿锛氭柟宸及璁?
        </h3>
        <p className="text-sm text-slate-500">Chi-Square Distribution CI for Variance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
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
                  min="6"
                  max="50"
                  step="1"
                  value={sampleSize}
                  onChange={(e) => setSampleSize(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>6</span>
                  <span>50</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  鏍锋湰鏂瑰樊 s虏 = {sampleVariance.toFixed(1)}
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="0.5"
                  value={sampleVariance}
                  onChange={(e) => setSampleVariance(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>1</span>
                  <span>20</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded p-2 text-xs">
                <strong>鑷敱搴?df = n-1 = {df}</strong>
              </div>
            </div>
          </div>

          {/* Chi-square Critical Values */}
          <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">鍗℃柟涓寸晫鍊?/div>
            <div className="space-y-2 text-xs">
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">蠂虏<sub>伪/2</sub>(df)</div>
                <div className="text-xl font-bold">{chiLower.toFixed(3)}</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">蠂虏<sub>1-伪/2</sub>(df)</div>
                <div className="text-xl font-bold">{chiUpper.toFixed(3)}</div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3 text-sm">浼拌缁撴灉</h4>
            <div className="space-y-2 text-xs">
              <div className="bg-rose-50 rounded p-2">
                <div className="text-slate-600">鏂瑰樊蟽虏 缃俊鍖洪棿</div>
                <div className="font-mono font-bold text-rose-700">
                  [{varianceLower.toFixed(2)}, {varianceUpper.toFixed(2)}]
                </div>
              </div>
              <div className="bg-pink-50 rounded p-2">
                <div className="text-slate-600">鏍囧噯宸?缃俊鍖洪棿</div>
                <div className="font-mono font-bold text-pink-700">
                  [{stdLower.toFixed(2)}, {stdUpper.toFixed(2)}]
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Chi-square Distribution */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?0. 鍗℃柟鍒嗗竷鍜岀疆淇″尯闂?(df={df})
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="300" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <defs>
                    <pattern id="grid-chi" width="60" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="600" height="300" fill="url(#grid-chi)" />
                  
                  {/* Axes */}
                  <line x1="50" y1="250" x2="550" y2="250" stroke="#475569" strokeWidth="2" />
                  
                  {/* Chi-square curve */}
                  <path
                    d={curve.map((p, i) => {
                      const x = 50 + (p.x / Math.max(...curve.map(c => c.x))) * 480;
                      const y = 250 - (p.y / maxY) * 200;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#ec4899"
                    strokeWidth="3"
                  />
                  
                  {/* Shade confidence region */}
                  <path
                    d={[
                      `M ${50 + (chiLower / Math.max(...curve.map(c => c.x))) * 480} 250`,
                      ...curve
                        .filter(p => p.x >= chiLower && p.x <= chiUpper)
                        .map(p => {
                          const x = 50 + (p.x / Math.max(...curve.map(c => c.x))) * 480;
                          const y = 250 - (p.y / maxY) * 200;
                          return `L ${x} ${y}`;
                        }),
                      `L ${50 + (chiUpper / Math.max(...curve.map(c => c.x))) * 480} 250 Z`
                    ].join(' ')}
                    fill="#ec4899"
                    opacity="0.2"
                  />
                  
                  {/* Critical value markers */}
                  <line 
                    x1={50 + (chiLower / Math.max(...curve.map(c => c.x))) * 480} 
                    y1="20" 
                    x2={50 + (chiLower / Math.max(...curve.map(c => c.x))) * 480} 
                    y2="250" 
                    stroke="#ec4899" 
                    strokeWidth="2" 
                    strokeDasharray="4,4" 
                  />
                  <line 
                    x1={50 + (chiUpper / Math.max(...curve.map(c => c.x))) * 480} 
                    y1="20" 
                    x2={50 + (chiUpper / Math.max(...curve.map(c => c.x))) * 480} 
                    y2="250" 
                    stroke="#ec4899" 
                    strokeWidth="2" 
                    strokeDasharray="4,4" 
                  />
                  
                  {/* Labels */}
                  <text 
                    x={50 + (chiLower / Math.max(...curve.map(c => c.x))) * 480} 
                    y="270" 
                    fontSize="10" 
                    fill="#ec4899" 
                    textAnchor="middle"
                  >
                    蠂虏<tspan fontSize="8" baselineShift="sub">伪/2</tspan>={chiLower.toFixed(1)}
                  </text>
                  <text 
                    x={50 + (chiUpper / Math.max(...curve.map(c => c.x))) * 480} 
                    y="270" 
                    fontSize="10" 
                    fill="#ec4899" 
                    textAnchor="middle"
                  >
                    蠂虏<tspan fontSize="8" baselineShift="sub">1-伪/2</tspan>={chiUpper.toFixed(1)}
                  </text>
                  
                  {/* Confidence level label */}
                  <text x="300" y="100" fontSize="16" fill="#ec4899" textAnchor="middle" fontWeight="bold">
                    {(confidenceLevel * 100).toFixed(0)}% 缃俊姘村钩
                  </text>
                  
                  {/* Axis label */}
                  <text x="300" y="290" fontSize="12" fill="#64748b" textAnchor="middle">蠂虏</text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                鍗℃柟鍒嗗竷鏄彸鍋忕殑锛屾敞鎰忎袱涓复鐣屽€间笉瀵圭О
              </div>
            </div>

            {/* Formula */}
            <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg p-4 border-2 border-rose-300">
              <div className="font-bold text-rose-800 mb-3 text-sm">
                馃搻 鏂瑰樊缃俊鍖洪棿鍏紡
              </div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-rose-700 space-y-3">
                  <div className="bg-rose-50 rounded p-3">
                    <strong>鏍锋湰鏂瑰樊锛堝叕寮?9锛夛細</strong><br/>
                    <div className="font-mono text-xs mt-1">
                      s虏 = (1/(n-1))危岬⑩倢鈧佲伩(x岬?- x虅)虏
                    </div>
                  </div>
                  
                  <div className="bg-pink-50 rounded p-3">
                    <strong>鏂瑰樊蟽虏鐨勭疆淇″尯闂达紙鍏紡40锛夛細</strong><br/>
                    <div className="font-mono text-xs mt-2 text-center">
                      CI<sub>蟽虏</sub> = [(n-1)s虏/蠂虏<sub>1-伪/2</sub>(n-1), (n-1)s虏/蠂虏<sub>伪/2</sub>(n-1)]
                    </div>
                  </div>
                  
                  <div className="bg-rose-50 rounded p-3">
                    <strong>鏍囧噯宸冪殑缃俊鍖洪棿锛堝紑鏂癸級锛?/strong><br/>
                    <div className="font-mono text-xs mt-2 text-center">
                      CI<sub>蟽</sub> = [鈭?(n-1)s虏/蠂虏<sub>1-伪/2</sub>), 鈭?(n-1)s虏/蠂虏<sub>伪/2</sub>)]
                    </div>
                  </div>
                  
                  <div className="bg-amber-50 rounded p-3 text-xs">
                    <strong>娉ㄦ剰锛?/strong><br/>
                    鈥?鍒嗗瓙鍒嗘瘝浣嶇疆锛氳緝澶х殑鍗℃柟鍊煎湪鍒嗘瘝鈫掕緝灏忕殑CI涓嬬晫<br/>
                    鈥?蠂虏<sub>伪/2</sub>(df) 瀵瑰簲杈冨皬鐨勫崱鏂瑰€硷紙宸﹀熬锛?br/>
                    鈥?蠂虏<sub>1-伪/2</sub>(df) 瀵瑰簲杈冨ぇ鐨勫崱鏂瑰€硷紙鍙冲熬锛?br/>
                    鈥?鍗℃柟鍒嗗竷<strong>涓嶅绉?/strong>锛屾墍浠ョ疆淇″尯闂翠篃涓嶅绉?
                  </div>
                </div>
              </div>
            </div>

            {/* Calculation Example */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍏蜂綋璁＄畻绀轰緥
              </h4>
              
              <div className="grid md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-50 rounded p-3">
                  <div className="font-bold text-slate-700 mb-2">宸茬煡鏉′欢</div>
                  <div className="space-y-1">
                    <div>鈥?鏍锋湰閲?n = {sampleSize}</div>
                    <div>鈥?鏍锋湰鏂瑰樊 s虏 = {sampleVariance.toFixed(2)}</div>
                    <div>鈥?鑷敱搴?df = {df}</div>
                    <div>鈥?缃俊姘村钩 1-伪 = {(confidenceLevel*100).toFixed(0)}%</div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded p-3">
                  <div className="font-bold text-slate-700 mb-2">鍗℃柟涓寸晫鍊?/div>
                  <div className="space-y-1">
                    <div>鈥?蠂虏<sub>伪/2</sub>({df}) = {chiLower.toFixed(3)}</div>
                    <div>鈥?蠂虏<sub>1-伪/2</sub>({df}) = {chiUpper.toFixed(3)}</div>
                  </div>
                </div>

                <div className="bg-rose-50 rounded p-3">
                  <div className="font-bold text-rose-700 mb-2">鏂瑰樊缃俊鍖洪棿</div>
                  <div className="font-mono">
                    涓嬬晫: {df}脳{sampleVariance.toFixed(1)}/{chiUpper.toFixed(1)} = {varianceLower.toFixed(2)}<br/>
                    涓婄晫: {df}脳{sampleVariance.toFixed(1)}/{chiLower.toFixed(1)} = {varianceUpper.toFixed(2)}
                  </div>
                </div>

                <div className="bg-pink-50 rounded p-3">
                  <div className="font-bold text-pink-700 mb-2">鏍囧噯宸疆淇″尯闂?/div>
                  <div className="font-mono">
                    涓嬬晫: 鈭歿varianceLower.toFixed(2)} = {stdLower.toFixed(2)}<br/>
                    涓婄晫: 鈭歿varianceUpper.toFixed(2)} = {stdUpper.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            {/* Application Note */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">馃摎</span>
                <div>
                  <h4 className="font-bold text-amber-800 mb-2">鍗℃柟鍒嗗竷搴旂敤</h4>
                  <div className="text-amber-900/80 text-sm space-y-2">
                    <p>
                      鎴戜滑杩樹細鍦ㄦ湰涔?strong>绗?3绔?/strong>鏈夊叧<strong>椹皬璺濈</strong>鐨勫唴瀹圭敤鍒板崱鏂瑰垎甯冦€?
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
          <li><strong>鍗℃柟鍒嗗竷</strong> 鈥?鐢ㄤ簬鏂瑰樊/鏍囧噯宸殑缃俊鍖洪棿浼拌</li>
          <li><strong>涓嶅绉版€?/strong> 鈥?蠂虏鍒嗗竷鍙冲亸锛岀疆淇″尯闂翠笉瀵圭О</li>
          <li><strong>涓寸晫鍊奸『搴?/strong> 鈥?蠂虏<sub>伪/2</sub> < 蠂虏<sub>1-伪/2</sub></li>
          <li><strong>缃俊鍖洪棿</strong> 鈥?澶х殑蠂虏鍊煎湪鍒嗘瘝寰楀埌灏忕殑CI杈圭晫</li>
          <li><strong>鑷敱搴f=n-1</strong> 鈥?涓巘鍒嗗竷涓€鑷?/li>
        </ul>
      </div>
    </div>
  );
}
