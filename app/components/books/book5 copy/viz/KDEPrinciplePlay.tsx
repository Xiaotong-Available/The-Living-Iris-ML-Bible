'use client';
import { useState, useMemo } from 'react';

export default function KDEPrinciplePlay() {
  const [bandwidth, setBandwidth] = useState(1.0);
  const [showIndividual, setShowIndividual] = useState(true);
  const [showCombined, setShowCombined] = useState(true);
  const [dataPoints] = useState([-3, -2, 0, 2, 2.5, 3, 4]);

  // Gaussian kernel function K(x)
  const gaussianKernel = (x: number) => {
    return (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * x * x);
  };

  // Scaled and shifted kernel: (1/h)K((x-xi)/h)
  const scaledKernel = (x: number, xi: number, h: number) => {
    const u = (x - xi) / h;
    return (1 / h) * gaussianKernel(u);
  };

  // KDE estimate: (1/n)危(1/h)K((x-xi)/h)
  const kdeEstimate = (x: number) => {
    let sum = 0;
    for (const xi of dataPoints) {
      sum += scaledKernel(x, xi, bandwidth);
    }
    return sum / dataPoints.length;
  };

  // Generate curve points
  const curvePoints = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 400; i++) {
      const x = -6 + (i / 400) * 12;
      points.push({
        x,
        kde: kdeEstimate(x),
        individual: dataPoints.map(xi => scaledKernel(x, xi, bandwidth))
      });
    }
    return points;
  }, [bandwidth, dataPoints]);

  const maxY = Math.max(...curvePoints.map(p => p.kde)) * 1.2;

  // Calculate area under curve (approximate)
  const areaPerKernel = 1 / dataPoints.length;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃寠 鏍稿瘑搴︿及璁″師鐞嗭細鑻ュ共鏍稿嚱鏁板姞鏉冨彔鍚?
        </h3>
        <p className="text-sm text-slate-500">KDE Principle: Weighted Sum of Kernel Functions</p>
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
                min="0.3"
                max="2.0"
                step="0.1"
                value={bandwidth}
                onChange={(e) => setBandwidth(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0.3</span>
                <span>2.0</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-600">
              {bandwidth < 0.7 && '鈥?h灏忥細鏍稿嚱鏁扮粏楂?}
              {bandwidth >= 0.7 && bandwidth <= 1.3 && '鈥?h閫備腑锛氬钩琛?}
              {bandwidth > 1.3 && '鈥?h澶э細鏍稿嚱鏁扮煯鑳?}
            </div>
          </div>

          {/* Display Options */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showIndividual}
                  onChange={(e) => setShowIndividual(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">鍗曚釜鏍稿嚱鏁?/span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCombined}
                  onChange={(e) => setShowCombined(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">鍚堟垚鏇茬嚎</span>
              </label>
            </div>
          </div>

          {/* Data Points */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏁版嵁鐐?/h4>
            <div className="text-xs space-y-1">
              <div className="font-mono text-purple-700">
                {'{' + dataPoints.join(', ') + '}'}
              </div>
              <div className="text-slate-600 mt-2">
                鏍锋湰鏁?n = {dataPoints.length}
              </div>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">鏍稿嚱鏁板叕寮?/div>
            <div className="space-y-2 text-xs">
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">楂樻柉鏍?/div>
                <div className="font-mono text-xs">
                  K(x) = (1/鈭?2蟺))e^(-x虏/2)
                </div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">缂╂斁骞崇Щ</div>
                <div className="font-mono text-xs">
                  (1/h)K((x-x岬?/h)
                </div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">KDE浼拌</div>
                <div className="font-mono text-xs">
                  f虃(x) = (1/n)危岬?1/h)K((x-x岬?/h)
                </div>
              </div>
            </div>
          </div>

          {/* Area Info */}
          <div className="bg-purple-50 rounded-lg p-4 shadow-sm border-2 border-purple-200">
            <h4 className="font-bold text-purple-800 mb-2 text-sm">闈㈢Н褰掍竴鍖?/h4>
            <div className="text-xs text-purple-700">
              鈥?姣忎釜鏍稿嚱鏁伴潰绉? 1/n = {areaPerKernel.toFixed(3)}<br/>
              鈥?鎬婚潰绉? {dataPoints.length} 脳 {areaPerKernel.toFixed(3)} = 1<br/>
              鈥?鏃犺h澶у皬锛屾€婚潰绉缁堜负1
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Main Plot */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?. 鐢▄dataPoints.length}涓珮鏂牳鍑芥暟鏋勯€犵殑姒傜巼瀵嗗害浼拌鏇茬嚎
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="400" viewBox="0 0 700 400" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <defs>
                    <pattern id="grid-kde" width="70" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 70 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="700" height="400" fill="url(#grid-kde)" />
                  
                  {/* Axes */}
                  <line x1="60" y1="350" x2="660" y2="350" stroke="#475569" strokeWidth="2" />
                  <line x1="60" y1="30" x2="60" y2="350" stroke="#475569" strokeWidth="2" />
                  
                  {/* Individual kernels */}
                  {showIndividual && dataPoints.map((xi, idx) => {
                    const color = `hsl(${(idx * 360) / dataPoints.length}, 70%, 60%)`;
                    return (
                      <path
                        key={`kernel-${idx}`}
                        d={curvePoints.map((p, i) => {
                          const x = 60 + ((p.x + 6) / 12) * 600;
                          const y = 350 - (p.individual[idx] / maxY) * 300;
                          return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                        }).join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth="1.5"
                        opacity="0.5"
                      />
                    );
                  })}
                  
                  {/* Combined KDE curve */}
                  {showCombined && (
                    <path
                      d={curvePoints.map((p, i) => {
                        const x = 60 + ((p.x + 6) / 12) * 600;
                        const y = 350 - (p.kde / maxY) * 300;
                        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="4"
                    />
                  )}
                  
                  {/* Data points on x-axis */}
                  {dataPoints.map((xi, idx) => {
                    const x = 60 + ((xi + 6) / 12) * 600;
                    const color = `hsl(${(idx * 360) / dataPoints.length}, 70%, 60%)`;
                    return (
                      <g key={`point-${idx}`}>
                        <circle cx={x} cy={350} r="5" fill={color} stroke="#1e293b" strokeWidth="1.5" />
                        <line x1={x} y1="350" x2={x} y2="355" stroke="#475569" strokeWidth="1" />
                        <text x={x} y="370" fontSize="10" fill="#64748b" textAnchor="middle">
                          {xi}
                        </text>
                      </g>
                    );
                  })}
                  
                  {/* Labels */}
                  <text x="360" y="390" fontSize="12" fill="#64748b" textAnchor="middle">x</text>
                  <text x="30" y="190" fontSize="12" fill="#64748b" textAnchor="middle" transform="rotate(-90 30 190)">
                    姒傜巼瀵嗗害
                  </text>
                  
                  {/* Bandwidth label */}
                  <text x="600" y="60" fontSize="14" fill="#8b5cf6" textAnchor="end" fontWeight="bold">
                    h = {bandwidth.toFixed(2)}
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                {showIndividual && '褰╄壊缁嗙嚎锛氬悇涓牳鍑芥暟  '}
                {showCombined && '绱壊绮楃嚎锛氬彔鍔犲钩鍧囧悗鐨凨DE鏇茬嚎'}
              </div>
            </div>

            {/* Key Properties */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
                <h4 className="font-bold text-blue-800 mb-3 text-sm">瀵圭О鎬э紙鍏紡5锛?/h4>
                <div className="text-xs text-blue-700 space-y-2">
                  <div className="font-mono bg-white rounded p-2">
                    K(x) = K(-x)
                  </div>
                  <div>
                    鏍稿嚱鏁拌姹傚叿鏈?strong>瀵圭О鎬?/strong>锛屽嵆鍏充簬绾佃酱瀵圭О銆?br/>
                    鍥犳K(x-x岬?鍏充簬x=x岬㈠绉般€?
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-200">
                <h4 className="font-bold text-green-800 mb-3 text-sm">闈㈢Н涓?锛堝叕寮?锛?/h4>
                <div className="text-xs text-green-700 space-y-2">
                  <div className="font-mono bg-white rounded p-2">
                    鈭倠鈭炩伜鈭?K(x)dx = 1
                  </div>
                  <div>
                    K(x)鐨勯噸瑕佹€ц川涔嬩竴鏄?strong>闈㈢Н涓?</strong>銆?br/>
                    鍒╃敤鎹㈠厓绉垎锛宖(x)鍜宑f(cx)闈㈢Н鐩稿悓銆?
                  </div>
                </div>
              </div>
            </div>

            {/* Scaling Explanation */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <h4 className="font-bold text-purple-800 mb-3 text-sm">馃搻 缂╂斁锛堝叕寮?锛?/h4>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-purple-700 space-y-3">
                  <div className="bg-purple-50 rounded p-3">
                    <strong>骞崇Щ (Shift)锛?/strong><br/>
                    <div className="font-mono mt-1">K(x - x岬?</div>
                    <div className="mt-1">浠ｈ〃鏇茬嚎鍦ㄦ按骞虫柟鍚戝钩绉伙紝鍏充簬x=x岬㈠绉?/div>
                  </div>
                  
                  <div className="bg-pink-50 rounded p-3">
                    <strong>缂╂斁 (Scale)锛?/strong><br/>
                    <div className="font-mono mt-1">(1/h)K((x-x岬?/h)</div>
                    <div className="mt-1">
                      鈥?甯﹀h浠ｈ〃姘村钩鏂瑰悜缂╂斁<br/>
                      鈥?h灏?鈫?鏍稿嚱鏁扮粏楂?br/>
                      鈥?h澶?鈫?鏍稿嚱鏁扮煯鑳?br/>
                      鈥?闈㈢Н濮嬬粓涓?
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded p-3">
                    <strong>鍥?鍙傝€冿細</strong><br/>
                    鏉ヨ嚜銆婃暟瀛﹁绱犮€嬬12绔狅紝灞曠ずf(x)鍜宑f(cx)闈㈢Н鐩稿悓鐨勫師鐞?
                  </div>
                </div>
              </div>
            </div>

            {/* Step by Step */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">馃挕</span>
                <div>
                  <h4 className="font-bold text-amber-800 mb-2">鍙犲姞 鈫?骞冲潎</h4>
                  <div className="text-amber-900/80 text-sm space-y-2">
                    <p>
                      濡傚浘6鎵€绀猴紝姣忎釜鏁版嵁鐐圭粰鎬荤殑姒傜巼瀵嗗害鏇茬嚎浼拌<strong>璐＄尞涓€鏉℃洸绾?/strong>銆?
                    </p>
                    <div className="bg-amber-100 rounded p-3 text-xs">
                      <strong>姝ラ锛?/strong><br/>
                      1. 瀵规瘡涓暟鎹偣x岬紝鏋勯€犳牳鍑芥暟(1/h)K((x-x岬?/h)<br/>
                      2. 姣忔潯鏇茬嚎鍜屾í杞寸殑闈㈢Н涓?strong>1/n</strong><br/>
                      3. 鍙犲姞n涓牳鍑芥暟<br/>
                      4. 骞冲潎锛氫箻浠?/n<br/>
                      5. 寰楀埌鐨勬洸闈㈠拰妯酱鍥存垚鍥惧舰鐨勯潰绉负<strong>1</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Formula Derivation */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍏紡鎺ㄥ
              </h4>
              
              <div className="space-y-3 text-sm">
                <div className="bg-purple-50 rounded p-3">
                  <strong>鍏紡2锛堝崟涓牳鍑芥暟锛夛細</strong><br/>
                  <div className="font-mono text-center my-2">
                    (1/h)K((x-x岬?/h)
                  </div>
                  <div className="text-xs text-slate-600">
                    鈥?骞崇Щ锛歺-x岬?br/>
                    鈥?缂╂斁锛氶櫎浠<br/>
                    鈥?褰掍竴鍖栵細涔樹互1/h
                  </div>
                </div>

                <div className="bg-pink-50 rounded p-3">
                  <strong>鍏紡3锛圞DE浼拌锛夛細</strong><br/>
                  <div className="font-mono text-center my-2">
                    f虃(x) = (1/n)危岬⑩倢鈧佲伩 (1/h)K((x-x岬?/h)
                  </div>
                  <div className="text-xs text-slate-600">
                    鈥?n涓牳鍑芥暟鍙犲姞<br/>
                    鈥?骞冲潎锛氫箻浠?/n<br/>
                    鈥?淇濊瘉鎬婚潰绉负1
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-3">
                  <strong>楂樻柉鏍稿嚱鏁帮紙鍏紡4锛夛細</strong><br/>
                  <div className="font-mono text-center my-2">
                    K(x) = (1/鈭?2蟺))e^(-x虏/2)
                  </div>
                  <div className="text-xs text-slate-600">
                    鏍囧噯姝ｆ€佸垎甯冪殑姒傜巼瀵嗗害鍑芥暟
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
          <li><strong>鏍稿嚱鏁?/strong> 鈥?鐢ㄦ潵鎻忚堪姣忎釜鏁版嵁鐐癸紝鏈€甯歌鐨勬槸楂樻柉鏍?/li>
          <li><strong>瀵圭О鎬?/strong> 鈥?K(x) = K(-x)锛屽叧浜庣旱杞村绉?/li>
          <li><strong>闈㈢Н涓?</strong> 鈥?姣忎釜鏍稿嚱鏁扮Н鍒嗕负1</li>
          <li><strong>甯﹀h</strong> 鈥?鎺у埗鏍稿嚱鏁伴珮鐭儢鐦︼紝h灏忓垯缁嗛珮锛宧澶у垯鐭儢</li>
          <li><strong>鍙犲姞骞冲潎</strong> 鈥?n涓牳鍑芥暟鍙犲姞鍚庨櫎浠锛屼繚璇佹€婚潰绉负1</li>
          <li><strong>KDE鏈川</strong> 鈥?鐩存柟鍥剧殑鑷劧鎷撳睍锛屾洿鍔犲钩婊?/li>
        </ul>
      </div>
    </div>
  );
}
