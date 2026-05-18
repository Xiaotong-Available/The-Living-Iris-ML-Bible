'use client';
import { useState, useMemo } from 'react';

// Generate bivariate Gaussian samples
const generateBivariateGaussian = (n: number, muX: number, muY: number, sigmaX: number, sigmaY: number, rho: number) => {
  const samples = [];
  for (let i = 0; i < n; i++) {
    // Box-Muller transform
    const u1 = Math.random();
    const u2 = Math.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
    
    // Transform to correlated
    const x = muX + sigmaX * z0;
    const y = muY + sigmaY * (rho * z0 + Math.sqrt(1 - rho * rho) * z1);
    
    samples.push({ x, y });
  }
  return samples;
};

// Generate Anscombe quartet-like data
const generateAnscombeData = (type: number) => {
  const n = 11;
  const data = [];
  
  for (let i = 0; i < n; i++) {
    const x = 4 + i;
    let y = 0;
    
    switch(type) {
      case 1: // Linear
        y = 3 + 0.5 * x + (Math.random() - 0.5) * 1.5;
        break;
      case 2: // Quadratic
        y = 3 + 0.5 * x + (Math.random() - 0.5) * 1.5;
        break;
      case 3: // Linear with outlier
        if (i === 10) {
          y = 12;
        } else {
          y = 3 + 0.5 * x + (Math.random() - 0.5) * 0.3;
        }
        break;
      case 4: // Vertical with outlier
        if (i === 10) {
          y = 7 + (Math.random() - 0.5) * 3;
        } else {
          y = 7 + (Math.random() - 0.5) * 0.3;
        }
        break;
    }
    
    data.push({ x, y });
  }
  return data;
};

type VisMode = 'scatter' | 'contour' | 'anscombe' | 'nonlinear';

export default function CorrelationVisPlay() {
  const [rho, setRho] = useState(0.75);
  const [visMode, setVisMode] = useState<VisMode>('scatter');
  const [numSamples, setNumSamples] = useState(100);

  const width = 400, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Generate data based on mode
  const data = useMemo(() => {
    if (visMode === 'scatter' || visMode === 'contour') {
      return generateBivariateGaussian(numSamples, 0, 0, 1, 1, rho);
    } else if (visMode === 'nonlinear') {
      // Y = X^2 example
      const samples = [];
      for (let i = 0; i < numSamples; i++) {
        const x = (Math.random() - 0.5) * 4;
        const y = x * x + (Math.random() - 0.5) * 0.5;
        samples.push({ x, y });
      }
      return samples;
    }
    return [];
  }, [visMode, numSamples, rho]);

  // Anscombe quartet data
  const anscombeData = useMemo(() => {
    return [
      generateAnscombeData(1),
      generateAnscombeData(2),
      generateAnscombeData(3),
      generateAnscombeData(4)
    ];
  }, []);

  // Calculate bounds
  const getBounds = (data: Array<{x: number, y: number}>) => {
    if (data.length === 0) return { xMin: -3, xMax: 3, yMin: -3, yMax: 3 };
    
    const xs = data.map(d => d.x);
    const ys = data.map(d => d.y);
    const xMin = Math.min(...xs);
    const xMax = Math.max(...xs);
    const yMin = Math.min(...ys);
    const yMax = Math.max(...ys);
    
    const xPadding = (xMax - xMin) * 0.1;
    const yPadding = (yMax - yMin) * 0.1;
    
    return {
      xMin: xMin - xPadding,
      xMax: xMax + xPadding,
      yMin: yMin - yPadding,
      yMax: yMax + yPadding
    };
  };

  const bounds = visMode === 'anscombe' 
    ? { xMin: 3, xMax: 15, yMin: 2, yMax: 13 }
    : visMode === 'nonlinear'
    ? { xMin: -2.5, xMax: 2.5, yMin: -0.5, yMax: 5 }
    : { xMin: -3, xMax: 3, yMin: -3, yMax: 3 };

  const scaleX = (x: number) => margin.left + ((x - bounds.xMin) / (bounds.xMax - bounds.xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - bounds.yMin) / (bounds.yMax - bounds.yMin)) * chartH;

  // Calculate correlation for display
  const calculateCorrelation = (data: Array<{x: number, y: number}>) => {
    if (data.length < 2) return 0;
    
    const n = data.length;
    const meanX = data.reduce((sum, d) => sum + d.x, 0) / n;
    const meanY = data.reduce((sum, d) => sum + d.y, 0) / n;
    
    let numerator = 0;
    let denomX = 0;
    let denomY = 0;
    
    for (const d of data) {
      const dx = d.x - meanX;
      const dy = d.y - meanY;
      numerator += dx * dy;
      denomX += dx * dx;
      denomY += dy * dy;
    }
    
    return numerator / Math.sqrt(denomX * denomY);
  };

  const currentCorr = visMode === 'anscombe' ? null : calculateCorrelation(data);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃帹 绾挎€х浉鍏崇郴鏁板彲瑙嗗寲
        </h3>
        <p className="text-sm text-slate-500">Correlation Coefficient Visualization</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 宸︿晶鎺у埗 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍙鍖栨ā寮?/h4>
            <div className="space-y-2">
              <button
                onClick={() => setVisMode('scatter')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  visMode === 'scatter' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鏁ｇ偣鍥?
              </button>
              <button
                onClick={() => setVisMode('contour')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  visMode === 'contour' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                绛夐珮绾?+ 鏁ｇ偣
              </button>
              <button
                onClick={() => setVisMode('anscombe')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  visMode === 'anscombe' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                瀹夋柉搴撳鍥涢噸濂?
              </button>
              <button
                onClick={() => setVisMode('nonlinear')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  visMode === 'nonlinear' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                闈炵嚎鎬у叧绯?(Y=X虏)
              </button>
            </div>
          </div>

          {(visMode === 'scatter' || visMode === 'contour') && (
            <>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-bold text-slate-700 mb-3">鐩稿叧绯绘暟 蟻</h4>
                <div>
                  <input
                    type="range"
                    min="-0.95"
                    max="0.95"
                    step="0.05"
                    value={rho}
                    onChange={(e) => setRho(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-center font-mono mt-1">{rho.toFixed(2)}</div>
                  <div className="text-xs text-center text-slate-500 mt-1">
                    {rho > 0.7 ? '寮烘鐩稿叧' : rho > 0.3 ? '涓瓑姝ｇ浉鍏? : rho > -0.3 ? '寮辩浉鍏? : rho > -0.7 ? '涓瓑璐熺浉鍏? : '寮鸿礋鐩稿叧'}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-bold text-slate-700 mb-3">鏍锋湰鏁伴噺</h4>
                <div>
                  <input
                    type="range"
                    min="50"
                    max="300"
                    step="50"
                    value={numSamples}
                    onChange={(e) => setNumSamples(parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-center font-mono mt-1">{numSamples}</div>
                </div>
              </div>
            </>
          )}

          {currentCorr !== null && (
            <div className="bg-indigo-100 rounded-lg p-4">
              <div className="text-sm font-medium text-indigo-800 mb-2">褰撳墠鐩稿叧绯绘暟</div>
              <div className="text-2xl font-mono font-bold text-indigo-700 text-center">
                {currentCorr.toFixed(3)}
              </div>
            </div>
          )}

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-1">
              <div><strong>鎻愮ず锛?/strong></div>
              {visMode === 'scatter' && <div>鏁ｇ偣鍥剧洿瑙傚睍绀轰袱鍙橀噺鍏崇郴</div>}
              {visMode === 'contour' && <div>绛夐珮绾挎樉绀鸿仈鍚堟鐜囧瘑搴?/div>}
              {visMode === 'anscombe' && <div>鐩稿悓鐩稿叧绯绘暟锛屽畬鍏ㄤ笉鍚屽垎甯冿紒</div>}
              {visMode === 'nonlinear' && <div>Y=X虏 鏈夊叧绯讳絾鐩稿叧绯绘暟鈮?</div>}
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          {visMode === 'anscombe' ? (
            // Anscombe quartet - 4 plots
            <div className="grid grid-cols-2 gap-4">
              {anscombeData.map((dataset, idx) => {
                const corr = calculateCorrelation(dataset);
                return (
                  <div key={idx} className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="text-xs font-medium text-slate-700 mb-2 text-center">
                      鍥?{idx + 1}: 蟻 = {corr.toFixed(3)}
                    </div>
                    <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                      <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="#f9fafb" />
                      
                      {/* Axes */}
                      <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#374151" strokeWidth={1.5} />
                      <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={1.5} />
                      
                      {/* Data points */}
                      {dataset.map((d, i) => (
                        <circle
                          key={i}
                          cx={scaleX(d.x)}
                          cy={scaleY(d.y)}
                          r={4}
                          fill="#6366f1"
                          opacity={0.7}
                        />
                      ))}
                      
                      {/* Labels */}
                      <text x={margin.left + chartW / 2} y={height - 10} textAnchor="middle" fontSize="10" fill="#64748b">X</text>
                      <text x={10} y={margin.top + chartH / 2} textAnchor="middle" fontSize="10" fill="#64748b" transform={`rotate(-90 10 ${margin.top + chartH / 2})`}>Y</text>
                    </svg>
                  </div>
                );
              })}
            </div>
          ) : (
            // Single plot
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                {visMode === 'scatter' && '鏁ｇ偣鍥?}
                {visMode === 'contour' && '绛夐珮绾?+ 鏁ｇ偣鍥?}
                {visMode === 'nonlinear' && '闈炵嚎鎬у叧绯荤ず渚?(Y = X虏)'}
              </div>

              <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                <defs>
                  <pattern id="grid-corr" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                  </pattern>
                </defs>

                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-corr)" />

                {/* Contour ellipses for correlated data */}
                {visMode === 'contour' && [1, 2, 3].map((level) => {
                  const points = [];
                  const numPoints = 100;
                  const scale = level;
                  
                  for (let i = 0; i <= numPoints; i++) {
                    const angle = (2 * Math.PI * i) / numPoints;
                    const det = 1 - rho * rho;
                    const a = scale / Math.sqrt(det);
                    const b = scale / Math.sqrt(det);
                    const rotAngle = Math.atan2(2 * rho, 0) / 2;
                    
                    const xLocal = a * Math.cos(angle);
                    const yLocal = b * Math.sin(angle);
                    
                    const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
                    const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
                    
                    points.push({ x: xRot, y: yRot });
                  }
                  
                  return (
                    <path
                      key={level}
                      d={points.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                      ).join(' ') + ' Z'}
                      fill="none"
                      stroke={`hsl(${250 - level * 20}, 60%, 60%)`}
                      strokeWidth={1.5}
                      opacity={0.5}
                    />
                  );
                })}

                {/* Data points */}
                {data.map((d, i) => (
                  <circle
                    key={i}
                    cx={scaleX(d.x)}
                    cy={scaleY(d.y)}
                    r={3}
                    fill="#6366f1"
                    opacity={0.6}
                  />
                ))}

                {/* Axes */}
                <line
                  x1={margin.left}
                  y1={margin.top + chartH}
                  x2={margin.left + chartW}
                  y2={margin.top + chartH}
                  stroke="#374151"
                  strokeWidth={2}
                />
                <line
                  x1={margin.left}
                  y1={margin.top}
                  x2={margin.left}
                  y2={margin.top + chartH}
                  stroke="#374151"
                  strokeWidth={2}
                />

                {/* Axis labels */}
                <text
                  x={margin.left + chartW / 2}
                  y={height - 10}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#374151"
                  fontWeight="bold"
                >
                  X
                </text>
                <text
                  x={15}
                  y={margin.top + chartH / 2}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#374151"
                  fontWeight="bold"
                  transform={`rotate(-90 15 ${margin.top + chartH / 2})`}
                >
                  Y
                </text>
              </svg>
            </div>
          )}

          {/* Explanations */}
          <div className="mt-4 grid grid-cols-1 gap-3">
            {visMode === 'anscombe' && (
              <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-300">
                <div className="text-sm font-bold text-amber-800 mb-2">鈿狅笍 瀹夋柉搴撳鍥涢噸濂忕殑鍚ず</div>
                <div className="text-xs text-amber-700 space-y-1">
                  <div>鈥?鍥涚粍鏁版嵁鐨勭浉鍏崇郴鏁板嚑涔庡畬鍏ㄧ浉鍚岋紙閮界害涓?0.816锛?/div>
                  <div>鈥?浣嗘暟鎹殑鍒嗗竷妯″紡瀹屽叏涓嶅悓锛?/div>
                  <div>鈥?鍥?锛氭爣鍑嗙嚎鎬у叧绯?/div>
                  <div>鈥?鍥?锛氶潪绾挎€у叧绯?/div>
                  <div>鈥?鍥?锛氱嚎鎬у叧绯?+ 绂荤兢鍊?/div>
                  <div>鈥?鍥?锛氬瀭鐩村垎甯?+ 绂荤兢鍊?/div>
                  <div className="mt-2 font-semibold">缁撹锛氱浉鍏崇郴鏁颁笉鏄竾鑳界殑锛岄渶瑕佺粨鍚堝彲瑙嗗寲锛?/div>
                </div>
              </div>
            )}

            {visMode === 'nonlinear' && (
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-300">
                <div className="text-sm font-bold text-blue-800 mb-2">馃挕 闈炵嚎鎬у叧绯荤殑渚嬪瓙</div>
                <div className="text-xs text-blue-700 space-y-1">
                  <div>鈥?Y = X虏 鏄槑鏄剧殑鍑芥暟鍏崇郴</div>
                  <div>鈥?X 鍜?Y 鏄剧劧涓嶇嫭绔?/div>
                  <div>鈥?浣嗙嚎鎬х浉鍏崇郴鏁?鈮?0</div>
                  <div className="mt-2 font-semibold">鍘熷洜锛歝ov(X, X虏) = E[X鲁] - E[X]路E[X虏] = 0锛堝绉板垎甯冿級</div>
                  <div className="mt-2">杩欒鏄庯細<strong>蟻 = 0 涓嶇瓑浜庣嫭绔嬶紒</strong></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>绾挎€х浉鍏崇郴鏁扮殑娉ㄦ剰浜嬮」锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鍙害閲忕嚎鎬у叧绯伙細</strong>蟻 鍙嶆槧鐨勬槸涓や釜鍙橀噺涔嬮棿鐨勭嚎鎬у叧绯诲己搴?/li>
          <li><strong>蟻 = 0 鈮?鐙珛锛?/strong>鐩稿叧绯绘暟涓?鍙〃绀烘棤绾挎€у叧绯伙紝涓嶄唬琛ㄥ彉閲忕嫭绔?/li>
          <li><strong>鏄撳彈绂荤兢鍊煎奖鍝嶏細</strong>灏戞暟鍑犱釜寮傚父鐐瑰氨鑳芥樉钁楁敼鍙樼浉鍏崇郴鏁?/li>
          <li><strong>闇€瑕佺粨鍚堝彲瑙嗗寲锛?/strong>瀹夋柉搴撳鍥涢噸濂忓憡璇夋垜浠紝鐩稿悓鐨勏佸彲鑳藉搴斿畬鍏ㄤ笉鍚岀殑鏁版嵁妯″紡</li>
          <li><strong>鍖哄垎姒傚康锛?/strong>缁熻涓殑"绾挎€х浉鍏崇郴鏁?涓嶅悓浜庣嚎鎬т唬鏁颁腑鐨?绾挎€х浉鍏?</li>
        </ul>
      </div>
    </div>
  );
}
