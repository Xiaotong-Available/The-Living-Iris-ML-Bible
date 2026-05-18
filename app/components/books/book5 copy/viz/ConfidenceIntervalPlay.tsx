'use client';
import { useState, useEffect } from 'react';

export default function ConfidenceIntervalPlay() {
  const [confidenceLevel, setConfidenceLevel] = useState(0.95);
  const [sampleSize, setSampleSize] = useState(30);
  const [populationMean] = useState(0);
  const [populationStd] = useState(5);
  const [numTrials, setNumTrials] = useState(100);
  const [intervals, setIntervals] = useState<any[]>([]);
  const [tailType, setTailType] = useState<'two' | 'left' | 'right'>('two');

  // Calculate z critical value
  const getZCritical = (alpha: number, tail: 'two' | 'left' | 'right') => {
    // Using standard normal distribution approximation
    if (tail === 'two') {
      // For two-tailed, we need z_(1-伪/2)
      const halfAlpha = alpha / 2;
      // Common values
      if (Math.abs(alpha - 0.2) < 0.001) return 1.282;
      if (Math.abs(alpha - 0.1) < 0.001) return 1.645;
      if (Math.abs(alpha - 0.05) < 0.001) return 1.96;
      if (Math.abs(alpha - 0.01) < 0.001) return 2.576;
    } else {
      // For one-tailed, we need z_(1-伪)
      if (Math.abs(alpha - 0.2) < 0.001) return 0.842;
      if (Math.abs(alpha - 0.1) < 0.001) return 1.282;
      if (Math.abs(alpha - 0.05) < 0.001) return 1.645;
      if (Math.abs(alpha - 0.01) < 0.001) return 2.326;
    }
    // Default approximation
    return 1.96;
  };

  const alpha = 1 - confidenceLevel;
  const zCritical = getZCritical(alpha, tailType);

  // Generate samples and calculate confidence intervals
  const generateIntervals = () => {
    const newIntervals = [];
    const standardError = populationStd / Math.sqrt(sampleSize);
    
    for (let i = 0; i < numTrials; i++) {
      // Generate sample
      let sampleSum = 0;
      const sampleData = [];
      for (let j = 0; j < sampleSize; j++) {
        // Box-Muller transform for normal distribution
        const u1 = Math.random();
        const u2 = Math.random();
        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        const value = populationMean + populationStd * z;
        sampleData.push(value);
        sampleSum += value;
      }
      const sampleMean = sampleSum / sampleSize;
      
      // Calculate confidence interval
      const marginOfError = zCritical * standardError;
      let lowerBound, upperBound;
      
      if (tailType === 'two') {
        lowerBound = sampleMean - marginOfError;
        upperBound = sampleMean + marginOfError;
      } else if (tailType === 'left') {
        lowerBound = -Infinity;
        upperBound = sampleMean + marginOfError;
      } else {
        lowerBound = sampleMean - marginOfError;
        upperBound = Infinity;
      }
      
      const contains = populationMean >= lowerBound && populationMean <= upperBound;
      
      newIntervals.push({
        sampleMean,
        lowerBound,
        upperBound,
        contains,
        sampleData
      });
    }
    
    setIntervals(newIntervals);
  };

  useEffect(() => {
    generateIntervals();
  }, [confidenceLevel, sampleSize, numTrials, tailType]);

  const containsCount = intervals.filter(i => i.contains).length;
  const containsPercent = intervals.length > 0 ? (containsCount / intervals.length * 100).toFixed(1) : 0;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 缃俊鍖洪棿浜や簰婕旂ず
        </h3>
        <p className="text-sm text-slate-500">Confidence Interval Interactive Demo</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          {/* Tail Type Selection */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍖洪棿绫诲瀷</h4>
            <div className="space-y-2">
              {[
                { value: 'two' as const, label: '鍙岃竟 (Two-tailed)', icon: '鈫旓笍' },
                { value: 'left' as const, label: '宸﹀熬 (Left-tailed)', icon: '鈫? },
                { value: 'right' as const, label: '鍙冲熬 (Right-tailed)', icon: '鈫? }
              ].map((type) => (
                <button
                  key={type.value}
                  onClick={() => setTailType(type.value)}
                  className={`w-full px-3 py-2 rounded text-xs text-left ${
                    tailType === type.value
                      ? 'bg-blue-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {type.icon} {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Confidence Level */}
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
                  min="10"
                  max="100"
                  step="5"
                  value={sampleSize}
                  onChange={(e) => setSampleSize(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  璇曢獙娆℃暟 = {numTrials}
                </label>
                <input
                  type="range"
                  min="50"
                  max="200"
                  step="50"
                  value={numTrials}
                  onChange={(e) => setNumTrials(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">缁熻缁撴灉</div>
            <div className="space-y-2 text-xs">
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">鍖呭惈鐪熷€?/div>
                <div className="text-xl font-bold">{containsCount} / {intervals.length}</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">瑕嗙洊鐜?/div>
                <div className="text-xl font-bold">{containsPercent}%</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">涓寸晫鍊?z</div>
                <div className="text-lg font-bold">{zCritical.toFixed(3)}</div>
              </div>
            </div>
          </div>

          <button
            onClick={generateIntervals}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition"
          >
            馃攧 閲嶆柊妯℃嫙
          </button>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Confidence Intervals Plot */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?7(a). {numTrials}娆′及绠楃殑{(confidenceLevel * 100).toFixed(0)}%缃俊鍖洪棿
              </h4>
              
              <div className="bg-slate-50 rounded p-4 overflow-x-auto">
                <div className="min-w-[600px]">
                  <svg width="100%" height="400" viewBox="0 0 700 400" preserveAspectRatio="xMidYMid meet">
                    {/* Vertical line for population mean */}
                    <line x1="350" y1="20" x2="350" y2="380" stroke="black" strokeWidth="2" />
                    <text x="350" y="15" fontSize="12" fill="black" textAnchor="middle" fontWeight="bold">
                      渭 = {populationMean}
                    </text>
                    
                    {/* Draw confidence intervals */}
                    {intervals.slice(0, Math.min(50, intervals.length)).map((interval, i) => {
                      const y = 30 + i * 7;
                      const xScale = 50; // Scale factor for visualization
                      const xCenter = 350;
                      const xMean = xCenter + interval.sampleMean * xScale;
                      const xLower = tailType === 'left' ? 50 : xCenter + interval.lowerBound * xScale;
                      const xUpper = tailType === 'right' ? 650 : xCenter + interval.upperBound * xScale;
                      
                      const color = interval.contains ? '#3b82f6' : '#ef4444';
                      
                      return (
                        <g key={i}>
                          {/* Interval line */}
                          <line
                            x1={xLower}
                            y1={y}
                            x2={xUpper}
                            y2={y}
                            stroke={color}
                            strokeWidth="2"
                            opacity="0.6"
                          />
                          {/* Sample mean marker */}
                          <circle
                            cx={xMean}
                            cy={y}
                            r="2"
                            fill={color}
                          />
                        </g>
                      );
                    })}
                    
                    {/* Legend */}
                    <g transform="translate(550, 350)">
                      <line x1="0" y1="0" x2="30" y2="0" stroke="#3b82f6" strokeWidth="2" />
                      <text x="35" y="5" fontSize="10" fill="#3b82f6">鍖呭惈鐪熷€?/text>
                      
                      <line x1="0" y1="20" x2="30" y2="20" stroke="#ef4444" strokeWidth="2" />
                      <text x="35" y="25" fontSize="10" fill="#ef4444">鏈寘鍚湡鍊?/text>
                    </g>
                  </svg>
                </div>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                榛戣壊绔栫嚎涓烘€讳綋鍧囧€嘉硷紝钃濊壊鍖洪棿鍖呭惈鐪熷€硷紝绾㈣壊鍖洪棿涓嶅寘鍚湡鍊?
              </div>
            </div>

            {/* Standard Normal Distribution */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?6. 鏍囧噯姝ｆ€佸垎甯冨拰{(confidenceLevel * 100).toFixed(0)}%缃俊姘村钩
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="200" viewBox="0 0 500 200" preserveAspectRatio="xMidYMid meet">
                  {/* Draw standard normal curve */}
                  <path
                    d={Array.from({length: 200}, (_, i) => {
                      const x = -4 + i * 8 / 200;
                      const y = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
                      const px = 50 + (x + 4) * 50;
                      const py = 180 - y * 300;
                      return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                  
                  {/* Shade confidence region */}
                  {tailType === 'two' && (
                    <>
                      <path
                        d={[
                          `M ${50 + (4 - zCritical) * 50} 180`,
                          ...Array.from({length: 50}, (_, i) => {
                            const x = -zCritical + i * 2 * zCritical / 50;
                            const y = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
                            const px = 50 + (x + 4) * 50;
                            const py = 180 - y * 300;
                            return `L ${px} ${py}`;
                          }),
                          `L ${50 + (4 + zCritical) * 50} 180 Z`
                        ].join(' ')}
                        fill="#3b82f6"
                        opacity="0.3"
                      />
                    </>
                  )}
                  
                  {/* Axis */}
                  <line x1="50" y1="180" x2="450" y2="180" stroke="#475569" strokeWidth="1" />
                  
                  {/* Labels */}
                  <text x="250" y="195" fontSize="12" fill="#64748b" textAnchor="middle">0</text>
                  <text x={50 + (4 - zCritical) * 50} y="195" fontSize="10" fill="#64748b" textAnchor="middle">
                    -{zCritical.toFixed(2)}
                  </text>
                  <text x={50 + (4 + zCritical) * 50} y="195" fontSize="10" fill="#64748b" textAnchor="middle">
                    {zCritical.toFixed(2)}
                  </text>
                  
                  {/* Confidence level label */}
                  <text x="250" y="100" fontSize="14" fill="#3b82f6" textAnchor="middle" fontWeight="bold">
                    {(confidenceLevel * 100).toFixed(0)}% 缃俊姘村钩
                  </text>
                </svg>
              </div>
            </div>

            {/* Formula */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-800 mb-3 text-sm">
                馃搻 {tailType === 'two' ? '鍙岃竟' : tailType === 'left' ? '宸﹀熬' : '鍙冲熬'}缃俊鍖洪棿鍏紡
              </div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-blue-700 space-y-3">
                  {tailType === 'two' && (
                    <div className="font-mono text-center bg-blue-50 rounded p-3">
                      CI = [x虅 - z<sub>1-伪/2</sub>路蟽/鈭歯, x虅 + z<sub>1-伪/2</sub>路蟽/鈭歯]
                    </div>
                  )}
                  {tailType === 'left' && (
                    <div className="font-mono text-center bg-blue-50 rounded p-3">
                      CI = (-鈭? x虅 + z<sub>1-伪</sub>路蟽/鈭歯]
                    </div>
                  )}
                  {tailType === 'right' && (
                    <div className="font-mono text-center bg-blue-50 rounded p-3">
                      CI = [x虅 - z<sub>1-伪</sub>路蟽/鈭歯, +鈭?
                    </div>
                  )}
                  
                  <div className="bg-cyan-50 rounded p-3 text-xs">
                    <strong>鍙傛暟锛?/strong><br/>
                    鈥?伪 = {alpha.toFixed(2)} (鏄捐憲鎬ф按骞?<br/>
                    鈥?1-伪 = {confidenceLevel.toFixed(2)} (缃俊姘村钩)<br/>
                    鈥?z = {zCritical.toFixed(3)} (涓寸晫鍊?<br/>
                    鈥?n = {sampleSize} (鏍锋湰閲?<br/>
                    鈥?蟽 = {populationStd} (鎬讳綋鏍囧噯宸?
                  </div>
                </div>
              </div>
            </div>

            {/* Critical Values Table */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                琛?. 涓嶅悓鏄捐憲鎬ф按骞崇殑涓寸晫鍊?
              </h4>
              
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="px-3 py-2 text-left">鏄捐憲鎬ф按骞?缃俊姘村钩</th>
                      <th className="px-3 py-2 text-center">鍙屽熬</th>
                      <th className="px-3 py-2 text-center">宸﹀熬</th>
                      <th className="px-3 py-2 text-center">鍙冲熬</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {[
                      { alpha: 0.20, conf: 80, zTwo: 1.282, zOne: 0.842 },
                      { alpha: 0.10, conf: 90, zTwo: 1.645, zOne: 1.282 },
                      { alpha: 0.05, conf: 95, zTwo: 1.96, zOne: 1.645 },
                      { alpha: 0.01, conf: 99, zTwo: 2.576, zOne: 2.326 }
                    ].map((row) => (
                      <tr key={row.alpha} className={confidenceLevel === (1 - row.alpha) ? 'bg-blue-50' : ''}>
                        <td className="px-3 py-2">
                          伪 = {(row.alpha * 100).toFixed(0)}%<br/>
                          1-伪 = {row.conf}%
                        </td>
                        <td className="px-3 py-2 text-center font-mono">卤{row.zTwo}</td>
                        <td className="px-3 py-2 text-center font-mono">{row.zOne}</td>
                        <td className="px-3 py-2 text-center font-mono">-{row.zOne}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>缃俊鍖洪棿</strong> 鈥?鎬讳綋鍙傛暟钀藉湪鍖洪棿鍐呯殑姒傜巼</li>
          <li><strong>缃俊姘村钩</strong> 鈥?1-伪锛岄€氬父鍙?5%鎴?9%</li>
          <li><strong>鍙岃竟vs鍗曡竟</strong> 鈥?鍙屽熬銆佸乏灏俱€佸彸灏句笁绉嶇被鍨?/li>
          <li><strong>瑕嗙洊鐜?/strong> 鈥?鐞嗚涓婂簲鎺ヨ繎缃俊姘村钩锛堝95%锛?/li>
          <li><strong>鏍锋湰閲弉鈫?/strong> 鈥?鍖洪棿鍙樼獎锛屼及璁℃洿绮剧‘</li>
        </ul>
      </div>
    </div>
  );
}
