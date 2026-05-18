'use client';
import { useState, useMemo } from 'react';

// Poisson PMF: P(X=k) = (位^k * e^(-位)) / k!
const poissonPMF = (k: number, lambda: number): number => {
  if (k < 0 || !Number.isInteger(k)) return 0;
  let factorial = 1;
  for (let i = 2; i <= k; i++) factorial *= i;
  return Math.pow(lambda, k) * Math.exp(-lambda) / factorial;
};

// Poisson CDF
const poissonCDF = (k: number, lambda: number): number => {
  let sum = 0;
  for (let i = 0; i <= k; i++) {
    sum += poissonPMF(i, lambda);
  }
  return sum;
};

export default function PoissonPlay() {
  const [lambda, setLambda] = useState(4);
  const [showCDF, setShowCDF] = useState(false);

  const maxX = Math.max(20, Math.ceil(lambda * 3));
  const xValues = useMemo(() => Array.from({ length: maxX + 1 }, (_, i) => i), [maxX]);
  const pmfValues = useMemo(() => xValues.map(x => poissonPMF(x, lambda)), [xValues, lambda]);
  const cdfValues = useMemo(() => xValues.map(x => poissonCDF(x, lambda)), [xValues, lambda]);
  const maxPmf = Math.max(...pmfValues);

  // Expected value and variance (both equal to 位)
  const expectation = lambda;
  const variance = lambda;
  const std = Math.sqrt(variance);

  // SVG dimensions
  const width = 420, height = 200;
  const margin = { top: 30, right: 25, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const displayX = xValues.filter(x => x <= Math.ceil(lambda * 2.5 + 5));
  const barWidth = Math.min(chartW / displayX.length * 0.7, 20);
  const getX = (i: number) => margin.left + (i + 0.5) * (chartW / displayX.length);
  const getY = (p: number) => margin.top + chartH - (p / (showCDF ? 1 : maxPmf)) * chartH * 0.9;

  // Application examples
  const examples = [
    { name: '鍟嗗簵瀹㈡祦', icon: '馃彧', desc: '姣忓皬鏃惰繘搴椾汉鏁?, lambda: 5 },
    { name: '缃戠珯璁块棶', icon: '馃捇', desc: '姣忓垎閽熻姹傛暟', lambda: 10 },
    { name: '璁惧鏁呴殰', icon: '鈿欙笍', desc: '姣忔湀鏁呴殰娆℃暟', lambda: 2 },
    { name: '浜ら€氫簨鏁?, icon: '馃殫', desc: '姣忓ぉ浜嬫晠鏁?, lambda: 3 },
  ];

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">鈴憋笍 娉婃澗鍒嗗竷鍙鍖?/h3>
        <p className="text-sm text-slate-500">鍦ㄤ竴瀹氭椂闂?绌洪棿鍐呴殢鏈轰簨浠跺彂鐢熺殑娆℃暟</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍙傛暟 位 (骞冲潎鍙戠敓鐜?</div>
            <input
              type="range"
              min={0.5}
              max={15}
              step={0.5}
              value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center font-mono text-lg text-amber-600 font-bold">
              位 = {lambda}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鏄剧ず妯″紡</div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowCDF(false)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  !showCDF ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                PMF
              </button>
              <button
                onClick={() => setShowCDF(true)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  showCDF ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                CDF
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">缁熻閲?/div>
            <div className="text-xs text-amber-700 space-y-1 font-mono">
              <div>X ~ Poisson({lambda})</div>
              <div>E[X] = 位 = {expectation}</div>
              <div>var(X) = 位 = {variance}</div>
              <div>蟽(X) = 鈭毼?= {std.toFixed(3)}</div>
            </div>
            <div className="mt-2 text-xs text-amber-600">
              猸?鍧囧€?= 鏂瑰樊 = 位
            </div>
          </div>

          {/* Quick examples */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">搴旂敤鍦烘櫙</div>
            <div className="space-y-1">
              {examples.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => setLambda(ex.lambda)}
                  className={`w-full text-left px-2 py-1.5 text-xs rounded flex items-center gap-2 ${
                    lambda === ex.lambda ? 'bg-amber-100' : 'bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <span>{ex.icon}</span>
                  <span className="flex-1">{ex.name}</span>
                  <span className="text-amber-600">位={ex.lambda}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              娉婃澗鍒嗗竷 {showCDF ? 'CDF' : 'PMF'}: X ~ Poisson({lambda})
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              {[0, 0.25, 0.5, 0.75, 1].map(t => (
                <g key={t}>
                  <line 
                    x1={margin.left} 
                    y1={margin.top + chartH * (1 - t * 0.9)} 
                    x2={width - margin.right} 
                    y2={margin.top + chartH * (1 - t * 0.9)}
                    stroke="#e2e8f0" 
                    strokeDasharray="2,2" 
                  />
                  <text 
                    x={margin.left - 5} 
                    y={margin.top + chartH * (1 - t * 0.9) + 4} 
                    textAnchor="end" 
                    fontSize="8" 
                    fill="#64748b"
                  >
                    {showCDF ? t.toFixed(1) : (t * maxPmf).toFixed(2)}
                  </text>
                </g>
              ))}

              {/* Expected value line */}
              {!showCDF && (
                <>
                  <line
                    x1={getX(expectation)}
                    y1={margin.top}
                    x2={getX(expectation)}
                    y2={margin.top + chartH}
                    stroke="#f59e0b"
                    strokeWidth={2}
                    strokeDasharray="4,2"
                  />
                  <text x={getX(expectation)} y={margin.top - 5} textAnchor="middle" fontSize="9" fill="#f59e0b">
                    E[X]=位={lambda}
                  </text>
                </>
              )}

              {/* Bars/Lines */}
              {displayX.map((x, i) => {
                const value = showCDF ? cdfValues[x] : pmfValues[x];
                return (
                  <g key={x}>
                    {showCDF ? (
                      <>
                        {i > 0 && (
                          <line
                            x1={getX(i - 1)}
                            y1={getY(cdfValues[displayX[i - 1]])}
                            x2={getX(i)}
                            y2={getY(cdfValues[displayX[i - 1]])}
                            stroke="#f97316"
                            strokeWidth={2}
                          />
                        )}
                        <circle
                          cx={getX(i)}
                          cy={getY(value)}
                          r={4}
                          fill="#f97316"
                        />
                      </>
                    ) : (
                      <>
                        <line
                          x1={getX(i)}
                          y1={getY(0)}
                          x2={getX(i)}
                          y2={getY(value)}
                          stroke="#f59e0b"
                          strokeWidth={2}
                        />
                        <circle
                          cx={getX(i)}
                          cy={getY(value)}
                          r={4}
                          fill="#f59e0b"
                        />
                      </>
                    )}
                    {displayX.length <= 25 && (
                      <text x={getX(i)} y={getY(0) + 12} textAnchor="middle" fontSize="8" fill="#374151">
                        {x}
                      </text>
                    )}
                  </g>
                );
              })}

              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="10" fill="#374151">
                x (浜嬩欢鍙戠敓娆℃暟)
              </text>
            </svg>

            <div className="text-center text-xs text-slate-500 mt-1">
              {showCDF 
                ? `P(X 鈮?${Math.floor(lambda)}) = ${poissonCDF(Math.floor(lambda), lambda).toFixed(4)}`
                : `危 p(x) 鈮?${pmfValues.slice(0, maxX).reduce((a, b) => a + b, 0).toFixed(4)} 鈫?1`
              }
            </div>
          </div>

          {/* Key insight */}
          <div className="bg-orange-50 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-800 mb-2">馃敆 涓庝簩椤瑰垎甯冪殑鍏崇郴</div>
            <div className="text-xs text-orange-700">
              褰撲簩椤瑰垎甯?B(n, p) 涓?<strong>n 鈫?鈭?/strong>锛?strong>p 鈫?0</strong>锛?
              浣?<strong>np = 位 淇濇寔鏈夐檺</strong>鏃讹紝浜岄」鍒嗗竷瓒嬭繎浜庢硦鏉惧垎甯?Poisson(位)銆?
            </div>
          </div>

          {/* Formula */}
          <div className="bg-amber-50 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">PMF 鍏紡</div>
            <div className="font-mono text-amber-700 text-center">
              p(x) = (位<sup>x</sup> 路 e<sup>-位</sup>) / x!
            </div>
            <div className="text-xs text-amber-600 mt-2 text-center">
              x = 0, 1, 2, 3, ...锛堝彲鍙栦换鎰忛潪璐熸暣鏁帮級
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>娉婃澗鍒嗗竷</strong>鎻忚堪鍗曚綅鏃堕棿/绌洪棿鍐?strong>闅忔満浜嬩欢鍙戠敓娆℃暟</strong>鐨勬鐜囥€?
        鏈€閲嶈鐨勭壒鐐规槸<strong>鍧囧€?= 鏂瑰樊 = 位</strong>锛屽彧鐢变竴涓弬鏁扮‘瀹氬叏閮ㄥ舰鎬併€?
      </div>
    </div>
  );
}
