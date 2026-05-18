'use client';
import { useState, useMemo } from 'react';

export default function BandwidthImpactPlay() {
  const [bandwidth, setBandwidth] = useState(1.0);
  const [showKernels, setShowKernels] = useState(false);

  // Simulate iris sepal length data (simplified)
  const irisData = useMemo(() => {
    const data = [];
    // Simulate setosa
    for (let i = 0; i < 50; i++) {
      data.push(4.5 + Math.random() * 1.0);
    }
    // Simulate versicolor
    for (let i = 0; i < 50; i++) {
      data.push(5.4 + Math.random() * 1.0);
    }
    // Simulate virginica
    for (let i = 0; i < 50; i++) {
      data.push(6.1 + Math.random() * 1.0);
    }
    return data.sort((a, b) => a - b);
  }, []);

  // Gaussian kernel
  const gaussianKernel = (x: number, xi: number, h: number) => {
    const u = (x - xi) / h;
    return (1 / (h * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * u * u);
  };

  // KDE estimate
  const kdeEstimate = (x: number, h: number) => {
    let sum = 0;
    for (const xi of irisData) {
      sum += gaussianKernel(x, xi, h);
    }
    return sum / irisData.length;
  };

  // Generate single kernel for demonstration (centered at 0)
  const singleKernelPoints = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 200; i++) {
      const x = -4 + (i / 200) * 8;
      const y = (1 / (bandwidth * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * (x / bandwidth) * (x / bandwidth));
      points.push({ x, y });
    }
    return points;
  }, [bandwidth]);

  // Generate KDE curves for different bandwidths
  const kdeCurves = useMemo(() => {
    const curves: { [key: string]: { x: number; y: number }[] } = {};
    const bandwidths = [0.1, 0.5, 1.0, 2.0];
    
    bandwidths.forEach(h => {
      const points = [];
      for (let i = 0; i <= 300; i++) {
        const x = 4 + (i / 300) * 4;
        points.push({
          x,
          y: kdeEstimate(x, h)
        });
      }
      curves[h.toString()] = points;
    });
    
    return curves;
  }, [irisData]);

  const currentKDE = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 300; i++) {
      const x = 4 + (i / 300) * 4;
      points.push({
        x,
        y: kdeEstimate(x, bandwidth)
      });
    }
    return points;
  }, [bandwidth, irisData]);

  const maxKernelY = Math.max(...singleKernelPoints.map(p => p.y));
  const maxKDEY = Math.max(...currentKDE.map(p => p.y));

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搹 甯﹀锛氬喅瀹氭牳鍑芥暟楂樼煯鑳栫槮
        </h3>
        <p className="text-sm text-slate-500">Bandwidth: Determining Kernel Shape</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          {/* Bandwidth Control */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">甯﹀ h</h4>
            <div>
              <label className="text-xs text-slate-600 block mb-1">
                h = {bandwidth.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.1"
                max="2.0"
                step="0.05"
                value={bandwidth}
                onChange={(e) => setBandwidth(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0.1</span>
                <span>2.0</span>
              </div>
            </div>
          </div>

          {/* Shape Description */}
          <div className={`rounded-lg p-4 shadow-sm ${
            bandwidth < 0.5 ? 'bg-red-50 border-2 border-red-300' :
            bandwidth > 1.5 ? 'bg-blue-50 border-2 border-blue-300' :
            'bg-green-50 border-2 border-green-300'
          }`}>
            <h4 className="font-bold mb-2 text-sm">
              {bandwidth < 0.5 && '鈿狅笍 h杩囧皬'}
              {bandwidth >= 0.5 && bandwidth <= 1.5 && '鉁?h閫備腑'}
              {bandwidth > 1.5 && '鈿狅笍 h杩囧ぇ'}
            </h4>
            <div className="text-xs">
              {bandwidth < 0.5 && (
                <>
                  <div className="font-bold text-red-700 mb-1">鏍稿嚱鏁帮細缁嗛珮</div>
                  <div className="text-red-600">
                    鈥?鏇茬嚎涓嶅骞虫粦<br/>
                    鈥?鏈夊櫔澹板拰娉㈠姩<br/>
                    鈥?杩囨嫙鍚堥闄?
                  </div>
                </>
              )}
              {bandwidth >= 0.5 && bandwidth <= 1.5 && (
                <>
                  <div className="font-bold text-green-700 mb-1">鏍稿嚱鏁帮細骞宠　</div>
                  <div className="text-green-600">
                    鈥?骞虫粦涓斾繚鐣欑粏鑺?br/>
                    鈥?閫傚綋鐨勫瘑搴︿及璁?br/>
                    鈥?鐞嗘兂閫夋嫨
                  </div>
                </>
              )}
              {bandwidth > 1.5 && (
                <>
                  <div className="font-bold text-blue-700 mb-1">鏍稿嚱鏁帮細鐭儢</div>
                  <div className="text-blue-600">
                    鈥?杩囧害骞虫粦<br/>
                    鈥?涓㈠け缁嗚妭淇℃伅<br/>
                    鈥?娆犳嫙鍚堥闄?
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Display Options */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showKernels}
                onChange={(e) => setShowKernels(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm">鏄剧ず鍚勪釜鏍稿嚱鏁?/span>
            </label>
          </div>

          {/* Key Points */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">鍏抽敭瑕佺偣</div>
            <div className="text-xs space-y-1">
              <div>鈥?h灏?鈫?鏍稿嚱鏁扮粏楂?/div>
              <div>鈥?h澶?鈫?鏍稿嚱鏁扮煯鑳?/div>
              <div>鈥?鎬婚潰绉缁堜负1</div>
              <div>鈥?闇€瑕佸钩琛″钩婊戝害鍜岀粏鑺?/div>
            </div>
          </div>

          {/* Area Info */}
          <div className="bg-purple-50 rounded-lg p-4 shadow-sm border-2 border-purple-200">
            <h4 className="font-bold text-purple-800 mb-2 text-sm">闈㈢Н褰掍竴鍖?/h4>
            <div className="text-xs text-purple-700">
              鏃犺h鐨勫ぇ灏忥紝鍚堟垚寰楀埌鐨勬鐜囧瘑搴︽洸绾夸笌妯酱鍖呰９鍖哄煙鐨勯潰绉缁堜繚鎸佷负<strong>1</strong>銆?
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Single Kernel Shape */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?. 甯﹀h瀵归珮鏂牳鍑芥暟褰㈢姸鐨勫奖鍝?
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="300" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <defs>
                    <pattern id="grid-bandwidth" width="60" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="600" height="300" fill="url(#grid-bandwidth)" />
                  
                  {/* Axes */}
                  <line x1="50" y1="250" x2="550" y2="250" stroke="#475569" strokeWidth="2" />
                  <line x1="300" y1="20" x2="300" y2="250" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2,2" />
                  
                  {/* Multiple bandwidth comparisons */}
                  {[0.3, 0.6, 1.0, 1.5, 2.0].map((h, idx) => {
                    const alpha = h === bandwidth ? 1 : 0.3;
                    const strokeWidth = h === bandwidth ? 3 : 1.5;
                    const color = h === bandwidth ? '#8b5cf6' : '#94a3b8';
                    
                    const points = [];
                    for (let i = 0; i <= 200; i++) {
                      const x = -4 + (i / 200) * 8;
                      const y = (1 / (h * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * (x / h) * (x / h));
                      points.push({ x, y });
                    }
                    const maxY = Math.max(...points.map(p => p.y));
                    
                    return (
                      <path
                        key={h}
                        d={points.map((p, i) => {
                          const px = 300 + p.x * 60;
                          const py = 250 - (p.y / maxY) * 200;
                          return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                        }).join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        opacity={alpha}
                      />
                    );
                  })}
                  
                  {/* Labels */}
                  <text x="300" y="270" fontSize="12" fill="#64748b" textAnchor="middle">0</text>
                  <text x="180" y="270" fontSize="10" fill="#64748b" textAnchor="middle">-2</text>
                  <text x="420" y="270" fontSize="10" fill="#64748b" textAnchor="middle">2</text>
                  
                  {/* Current h label */}
                  <text x="500" y="40" fontSize="14" fill="#8b5cf6" textAnchor="end" fontWeight="bold">
                    h = {bandwidth.toFixed(2)}
                  </text>
                  
                  {/* Shape labels */}
                  <text x="100" y="60" fontSize="11" fill="#64748b">
                    h灏忊啋缁嗛珮
                  </text>
                  <text x="450" y="200" fontSize="11" fill="#64748b">
                    h澶р啋鐭儢
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                绱壊绮楃嚎涓哄綋鍓峢鍊硷紝鐏拌壊缁嗙嚎涓哄叾浠杊鍊煎姣?
              </div>
            </div>

            {/* KDE on Real Data */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?0. 鏍稿嚱鏁板甫瀹藉姒傜巼瀵嗗害浼拌鏇茬嚎鐨勫奖鍝嶏紙楦㈠熬鑺辫惣鐗囬暱搴︼級
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="350" viewBox="0 0 700 350" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <rect width="700" height="350" fill="url(#grid-bandwidth)" />
                  
                  {/* Axes */}
                  <line x1="60" y1="300" x2="660" y2="300" stroke="#475569" strokeWidth="2" />
                  <line x1="60" y1="30" x2="60" y2="300" stroke="#475569" strokeWidth="2" />
                  
                  {/* Individual kernels */}
                  {showKernels && irisData.slice(0, 30).map((xi, idx) => (
                    <path
                      key={`kernel-${idx}`}
                      d={Array.from({ length: 100 }, (_, i) => {
                        const x = xi - 4 * bandwidth + (i / 100) * 8 * bandwidth;
                        const y = gaussianKernel(x, xi, bandwidth);
                        const px = 60 + ((x - 4) / 4) * 600;
                        const py = 300 - (y / maxKDEY) * 250;
                        return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="0.5"
                      opacity="0.3"
                    />
                  ))}
                  
                  {/* Current KDE */}
                  <path
                    d={currentKDE.map((p, i) => {
                      const x = 60 + ((p.x - 4) / 4) * 600;
                      const y = 300 - (p.y / maxKDEY) * 250;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="3"
                  />
                  
                  {/* Data points rug */}
                  {irisData.map((val, idx) => {
                    const x = 60 + ((val - 4) / 4) * 600;
                    return (
                      <line
                        key={`rug-${idx}`}
                        x1={x}
                        y1={300}
                        x2={x}
                        y2={310}
                        stroke="#64748b"
                        strokeWidth="1"
                        opacity="0.3"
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
                {bandwidth < 0.3 && 'h澶皬锛氭洸绾夸笉澶熷钩婊戯紝鏈夋槑鏄炬尝鍔?}
                {bandwidth >= 0.3 && bandwidth < 0.8 && 'h閫備腑锛氬钩婊戜笖淇濈暀缁嗚妭'}
                {bandwidth >= 0.8 && bandwidth < 1.5 && 'h鐣ュぇ锛氳緝骞虫粦浣嗙粏鑺傛湁鎵€涓㈠け'}
                {bandwidth >= 1.5 && 'h澶ぇ锛氳繃搴﹀钩婊戯紝涓㈠け閲嶈淇℃伅'}
              </div>
            </div>

            {/* Comparison Grid */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                涓嶅悓甯﹀瀵规瘮
              </h4>
              
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { h: 0.1, label: 'h = 0.1', desc: '杩囧皬锛氫笉骞虫粦', color: 'red' },
                  { h: 0.5, label: 'h = 0.5', desc: '閫備腑锛氬钩琛?, color: 'green' },
                  { h: 2.0, label: 'h = 2.0', desc: '杩囧ぇ锛氫涪澶辩粏鑺?, color: 'blue' }
                ].map(({ h, label, desc, color }) => (
                  <div key={h} className={`bg-${color}-50 rounded-lg p-3 border-2 border-${color}-200`}>
                    <div className={`font-bold text-${color}-800 mb-2 text-sm`}>{label}</div>
                    <div className={`text-xs text-${color}-700 mb-3`}>{desc}</div>
                    <svg width="100%" height="120" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet">
                      <rect width="200" height="120" fill="white" />
                      <line x1="10" y1="100" x2="190" y2="100" stroke="#cbd5e1" strokeWidth="1" />
                      <path
                        d={kdeCurves[h.toString()].map((p, i) => {
                          const x = 10 + ((p.x - 4) / 4) * 180;
                          const maxY = Math.max(...kdeCurves[h.toString()].map(pt => pt.y));
                          const y = 100 - (p.y / maxY) * 80;
                          return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                        }).join(' ')}
                        fill="none"
                        stroke={color === 'red' ? '#ef4444' : color === 'green' ? '#22c55e' : '#3b82f6'}
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical Guidelines */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">馃挕</span>
                <div>
                  <h4 className="font-bold text-amber-800 mb-2">瀹炶返鎸囧崡</h4>
                  <div className="text-amber-900/80 text-sm space-y-2">
                    <div className="bg-amber-100 rounded p-3">
                      <strong>杩囧皬鐨刪锛?/strong>浼氳姒傜巼瀵嗗害浼拌鏇茬嚎<strong>涓嶅骞虫粦</strong><br/>
                      鈥?鍑虹幇鍣０鍜屼笉蹇呰鐨勬尝鍔?br/>
                      鈥?杩囨嫙鍚堟暟鎹?
                    </div>
                    <div className="bg-yellow-100 rounded p-3">
                      <strong>澶ぇ鐨刪锛?/strong>浼氳姒傜巼瀵嗗害鏇茬嚎<strong>杩囦簬骞虫粦</strong><br/>
                      鈥?澶ч噺鏈夌敤淇℃伅琚拷鐣?br/>
                      鈥?娆犳嫙鍚堟暟鎹?br/>
                      鈥?濡傞涪灏捐姳鑺辩摚鐨勫弻宄板垎甯冧細琚钩婊戞垚鍗曞嘲
                    </div>
                    <div className="bg-amber-100 rounded p-3">
                      <strong>鍥?1鍜屽浘12</strong>鍒嗗埆灞曠ずh=0.1銆?鏃堕涪灏捐姳姒傜巼瀵嗗害浼拌鏇茬嚎銆?
                    </div>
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
          <li><strong>甯﹀h鑷冲叧閲嶈</strong> 鈥?鍐冲畾鏍稿嚱鏁伴珮鐭儢鐦?/li>
          <li><strong>h灏?/strong> 鈥?鏍稿嚱鏁扮粏楂橈紝鏇茬嚎涓嶅骞虫粦锛岃繃鎷熷悎</li>
          <li><strong>h澶?/strong> 鈥?鏍稿嚱鏁扮煯鑳栵紝鏇茬嚎杩囧害骞虫粦锛屾瑺鎷熷悎</li>
          <li><strong>闇€瑕佸钩琛?/strong> 鈥?鍦ㄥ钩婊戝害鍜岀粏鑺備繚鐣欎箣闂村彇鑸?/li>
          <li><strong>闈㈢Н鎭掑畾</strong> 鈥?鏃犺h澶у皬锛屾€婚潰绉缁堜负1</li>
          <li><strong>瀹為檯搴旂敤</strong> 鈥?閫氬父閫氳繃浜ゅ弶楠岃瘉绛夋柟娉曢€夋嫨鏈€浼榟</li>
        </ul>
      </div>
    </div>
  );
}
