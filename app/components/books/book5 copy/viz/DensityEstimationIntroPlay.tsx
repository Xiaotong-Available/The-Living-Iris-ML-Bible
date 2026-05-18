'use client';
import { useState, useMemo } from 'react';

export default function DensityEstimationIntroPlay() {
  const [method, setMethod] = useState<'histogram' | 'gaussian' | 'kde'>('histogram');
  const [binCount, setBinCount] = useState(15);
  const [bandwidth, setBandwidth] = useState(0.3);

  // Simulate iris sepal length data (simplified)
  const irisSepalLength = useMemo(() => {
    const data = [];
    // Simulate setosa (mean ~5.0)
    for (let i = 0; i < 50; i++) {
      data.push(4.5 + Math.random() * 1.0);
    }
    // Simulate versicolor (mean ~5.9)
    for (let i = 0; i < 50; i++) {
      data.push(5.4 + Math.random() * 1.0);
    }
    // Simulate virginica (mean ~6.6)
    for (let i = 0; i < 50; i++) {
      data.push(6.1 + Math.random() * 1.0);
    }
    return data.sort((a, b) => a - b);
  }, []);

  // Calculate statistics
  const mean = irisSepalLength.reduce((a, b) => a + b, 0) / irisSepalLength.length;
  const variance = irisSepalLength.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / irisSepalLength.length;
  const std = Math.sqrt(variance);

  // Generate histogram data
  const histogramData = useMemo(() => {
    const min = Math.min(...irisSepalLength);
    const max = Math.max(...irisSepalLength);
    const binWidth = (max - min) / binCount;
    const bins = Array(binCount).fill(0);
    
    irisSepalLength.forEach(val => {
      const binIndex = Math.min(Math.floor((val - min) / binWidth), binCount - 1);
      bins[binIndex]++;
    });
    
    return bins.map((count, i) => ({
      x: min + (i + 0.5) * binWidth,
      count,
      density: count / (irisSepalLength.length * binWidth)
    }));
  }, [irisSepalLength, binCount]);

  // Gaussian PDF
  const gaussianPDF = (x: number) => {
    return (1 / (std * Math.sqrt(2 * Math.PI))) * 
           Math.exp(-Math.pow(x - mean, 2) / (2 * std * std));
  };

  // Gaussian kernel
  const gaussianKernel = (x: number, xi: number, h: number) => {
    const u = (x - xi) / h;
    return (1 / (h * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * u * u);
  };

  // KDE estimation
  const kdeEstimate = (x: number) => {
    let sum = 0;
    for (const xi of irisSepalLength) {
      sum += gaussianKernel(x, xi, bandwidth);
    }
    return sum / irisSepalLength.length;
  };

  // Generate curve points
  const curvePoints = useMemo(() => {
    const points = [];
    const min = 4;
    const max = 8;
    for (let i = 0; i <= 200; i++) {
      const x = min + (i / 200) * (max - min);
      points.push({
        x,
        gaussian: gaussianPDF(x),
        kde: kdeEstimate(x)
      });
    }
    return points;
  }, [irisSepalLength, bandwidth]);

  const maxY = method === 'histogram' 
    ? Math.max(...histogramData.map(d => d.density))
    : Math.max(...curvePoints.map(p => method === 'gaussian' ? p.gaussian : p.kde));

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 姒傜巼瀵嗗害浼拌鏂规硶瀵规瘮
        </h3>
        <p className="text-sm text-slate-500">Probability Density Estimation Methods</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          {/* Method Selection */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">浼拌鏂规硶</h4>
            <div className="space-y-2">
              {[
                { value: 'histogram' as const, label: '鐩存柟鍥?, icon: '馃搳', color: 'blue' },
                { value: 'gaussian' as const, label: '鍙傛暟浼拌', icon: '馃搱', color: 'green' },
                { value: 'kde' as const, label: '鏍稿瘑搴︿及璁?, icon: '馃寠', color: 'purple' }
              ].map((m) => (
                <button
                  key={m.value}
                  onClick={() => setMethod(m.value)}
                  className={`w-full px-3 py-2 rounded text-xs text-left ${
                    method === m.value
                      ? `bg-${m.color}-500 text-white font-semibold`
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  style={method === m.value ? {
                    backgroundColor: m.color === 'blue' ? '#3b82f6' : 
                                    m.color === 'green' ? '#22c55e' : '#a855f7'
                  } : {}}
                >
                  {m.icon} {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Parameters */}
          {method === 'histogram' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">鍙傛暟璁剧疆</h4>
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  缁勬暟 bins = {binCount}
                </label>
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="1"
                  value={binCount}
                  onChange={(e) => setBinCount(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {method === 'gaussian' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">缁熻閲?/h4>
              <div className="space-y-2 text-xs">
                <div className="bg-green-50 rounded p-2">
                  <div className="text-slate-600">鍧囧€?渭</div>
                  <div className="font-mono font-bold">{mean.toFixed(3)}</div>
                </div>
                <div className="bg-green-50 rounded p-2">
                  <div className="text-slate-600">鏍囧噯宸?蟽</div>
                  <div className="font-mono font-bold">{std.toFixed(3)}</div>
                </div>
              </div>
            </div>
          )}

          {method === 'kde' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">鍙傛暟璁剧疆</h4>
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  甯﹀ h = {bandwidth.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={bandwidth}
                  onChange={(e) => setBandwidth(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {/* Method Description */}
          <div className={`rounded-lg p-4 shadow-sm ${
            method === 'histogram' ? 'bg-blue-50' :
            method === 'gaussian' ? 'bg-green-50' : 'bg-purple-50'
          }`}>
            <div className="text-xs space-y-2">
              {method === 'histogram' && (
                <>
                  <div className="font-bold text-blue-800">鐩存柟鍥剧壒鐐?/div>
                  <div className="text-blue-700">
                    鈥?鏈€甯哥敤鐨勫瘑搴︿及璁?br/>
                    鈥?鍛堢幇闃舵鐘?br/>
                    鈥?涓嶅骞虫粦<br/>
                    鈥?渚濊禆缁勮窛閫夋嫨
                  </div>
                </>
              )}
              {method === 'gaussian' && (
                <>
                  <div className="font-bold text-green-800">鍙傛暟浼拌鐗圭偣</div>
                  <div className="text-green-700">
                    鈥?浣跨敤渭鍜屜冨弬鏁?br/>
                    鈥?鏇茬嚎骞虫粦<br/>
                    鈥?涓㈠け鏁版嵁缁嗚妭<br/>
                    鈥?鍋囪鏁版嵁姝ｆ€?
                  </div>
                </>
              )}
              {method === 'kde' && (
                <>
                  <div className="font-bold text-purple-800">鏍稿瘑搴︿及璁＄壒鐐?/div>
                  <div className="text-purple-700">
                    鈥?闈炲弬鏁版柟娉?br/>
                    鈥?鏇茬嚎骞虫粦<br/>
                    鈥?淇濈暀鏁版嵁缁嗚妭<br/>
                    鈥?闇€閫夋嫨甯﹀h
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Data Info */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-2 text-sm">鏁版嵁淇℃伅</h4>
            <div className="text-xs text-slate-600">
              鈥?鏍锋湰锛氶涪灏捐姳钀肩墖闀垮害<br/>
              鈥?鏍锋湰閲忥細n = {irisSepalLength.length}<br/>
              鈥?鑼冨洿锛歔{Math.min(...irisSepalLength).toFixed(1)}, {Math.max(...irisSepalLength).toFixed(1)}]
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Main Plot */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                {method === 'histogram' && '鍥?. 鐩存柟鍥句及璁?}
                {method === 'gaussian' && '鍥?. 鍙傛暟浼拌锛堥珮鏂垎甯冿級'}
                {method === 'kde' && '鍥?. 鏍稿瘑搴︿及璁★紙KDE锛?}
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="350" viewBox="0 0 700 350" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <defs>
                    <pattern id="grid-density" width="70" height="35" patternUnits="userSpaceOnUse">
                      <path d="M 70 0 L 0 0 0 35" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="700" height="350" fill="url(#grid-density)" />
                  
                  {/* Axes */}
                  <line x1="60" y1="300" x2="660" y2="300" stroke="#475569" strokeWidth="2" />
                  <line x1="60" y1="30" x2="60" y2="300" stroke="#475569" strokeWidth="2" />
                  
                  {/* Histogram */}
                  {method === 'histogram' && histogramData.map((bin, i) => {
                    const barWidth = 580 / binCount;
                    const x = 60 + i * barWidth;
                    const height = (bin.density / maxY) * 250;
                    const y = 300 - height;
                    
                    return (
                      <rect
                        key={i}
                        x={x}
                        y={y}
                        width={barWidth * 0.95}
                        height={height}
                        fill="#3b82f6"
                        opacity="0.7"
                        stroke="#2563eb"
                        strokeWidth="1"
                      />
                    );
                  })}
                  
                  {/* Gaussian curve */}
                  {method === 'gaussian' && (
                    <path
                      d={curvePoints.map((p, i) => {
                        const x = 60 + ((p.x - 4) / 4) * 600;
                        const y = 300 - (p.gaussian / maxY) * 250;
                        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="3"
                    />
                  )}
                  
                  {/* KDE curve */}
                  {method === 'kde' && (
                    <path
                      d={curvePoints.map((p, i) => {
                        const x = 60 + ((p.x - 4) / 4) * 600;
                        const y = 300 - (p.kde / maxY) * 250;
                        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#a855f7"
                      strokeWidth="3"
                    />
                  )}
                  
                  {/* Data points */}
                  {irisSepalLength.slice(0, 50).map((val, i) => {
                    const x = 60 + ((val - 4) / 4) * 600;
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={315}
                        r="2"
                        fill="#64748b"
                        opacity="0.5"
                      />
                    );
                  })}
                  
                  {/* Labels */}
                  <text x="360" y="335" fontSize="12" fill="#64748b" textAnchor="middle">
                    钀肩墖闀垮害 (cm)
                  </text>
                  <text x="30" y="165" fontSize="12" fill="#64748b" textAnchor="middle" transform="rotate(-90 30 165)">
                    姒傜巼瀵嗗害
                  </text>
                  
                  {/* X-axis ticks */}
                  {[4, 5, 6, 7, 8].map(val => {
                    const x = 60 + ((val - 4) / 4) * 600;
                    return (
                      <g key={val}>
                        <line x1={x} y1="300" x2={x} y2="305" stroke="#475569" strokeWidth="1" />
                        <text x={x} y="320" fontSize="10" fill="#64748b" textAnchor="middle">{val}</text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                {method === 'histogram' && '闃舵鐘讹紝涓嶅骞虫粦'}
                {method === 'gaussian' && `N(渭=${mean.toFixed(2)}, 蟽虏=${variance.toFixed(2)})`}
                {method === 'kde' && `楂樻柉鏍革紝甯﹀h=${bandwidth.toFixed(2)}`}
              </div>
            </div>

            {/* Comparison */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                <div className="font-bold text-blue-800 mb-2 text-sm">馃搳 鐩存柟鍥?/div>
                <div className="text-xs text-blue-700">
                  <strong>浼樼偣锛?/strong><br/>
                  鈥?绠€鍗曠洿瑙?br/>
                  鈥?璁＄畻蹇€?br/>
                  <strong>缂虹偣锛?/strong><br/>
                  鈥?涓嶅钩婊?br/>
                  鈥?渚濊禆缁勮窛
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                <div className="font-bold text-green-800 mb-2 text-sm">馃搱 鍙傛暟浼拌</div>
                <div className="text-xs text-green-700">
                  <strong>浼樼偣锛?/strong><br/>
                  鈥?骞虫粦鏇茬嚎<br/>
                  鈥?鏄撲簬鐞嗚В<br/>
                  <strong>缂虹偣锛?/strong><br/>
                  鈥?涓㈠け缁嗚妭<br/>
                  鈥?鍒嗗竷鍋囪
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                <div className="font-bold text-purple-800 mb-2 text-sm">馃寠 鏍稿瘑搴︿及璁?/div>
                <div className="text-xs text-purple-700">
                  <strong>浼樼偣锛?/strong><br/>
                  鈥?骞虫粦鏇茬嚎<br/>
                  鈥?淇濈暀缁嗚妭<br/>
                  <strong>缂虹偣锛?/strong><br/>
                  鈥?闇€閫夊甫瀹?br/>
                  鈥?璁＄畻杈冩參
                </div>
              </div>
            </div>

            {/* Formula */}
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-4 border-2 border-teal-300">
              <div className="font-bold text-teal-800 mb-3 text-sm">馃搻 鍏紡</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-teal-700 space-y-3">
                  {method === 'histogram' && (
                    <div className="font-mono text-center">
                      棰戞暟鐩存柟鍥撅細缁熻姣忎釜bin鍐呯殑鏍锋湰鏁?
                    </div>
                  )}
                  {method === 'gaussian' && (
                    <div className="font-mono text-center bg-green-50 rounded p-2">
                      f(x) = (1/(蟽鈭?2蟺))) exp[-(x-渭)虏/(2蟽虏)]
                    </div>
                  )}
                  {method === 'kde' && (
                    <div className="space-y-2">
                      <div className="font-mono text-center bg-purple-50 rounded p-2">
                        f虃(x) = (1/n)危岬⑩倢鈧佲伩 K((x-x岬?/h) / h
                      </div>
                      <div className="text-center text-xs">
                        K: 鏍稿嚱鏁? h: 甯﹀, n: 鏍锋湰鏁?
                      </div>
                    </div>
                  )}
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
          <li><strong>鐩存柟鍥?/strong> 鈥?鏈€绠€鍗曚絾涓嶅钩婊?/li>
          <li><strong>鍙傛暟浼拌</strong> 鈥?骞虫粦浣嗗彲鑳戒涪澶卞垎甯冪粏鑺?/li>
          <li><strong>鏍稿瘑搴︿及璁DE</strong> 鈥?骞虫粦涓斾繚鐣欑粏鑺傦紝鏄湰绔犻噸鐐?/li>
          <li><strong>楦㈠熬鑺辨暟鎹?/strong> 鈥?鑺辩摚闀垮害鍜屽搴﹀垎甯冧笉澶熸鎬?/li>
          <li><strong>瀹為檯搴旂敤</strong> 鈥?鏁版嵁绉戝銆佹満鍣ㄥ涔犻渶瑕佸钩婊戝瘑搴︽洸绾?/li>
        </ul>
      </div>
    </div>
  );
}
