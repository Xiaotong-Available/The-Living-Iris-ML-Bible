'use client';
import { useState, useEffect } from 'react';

export default function CholeskyCorrelationPlay() {
  const [mu1, setMu1] = useState(2);
  const [mu2, setMu2] = useState(4);
  const [sigma1, setSigma1] = useState(2);
  const [sigma2, setSigma2] = useState(1.414); // sqrt(2)
  const [rho, setRho] = useState(0.707); // sqrt(2)/2
  const [sampleSize, setSampleSize] = useState(1000);
  
  const [samplesZ, setSamplesZ] = useState<{z1: number, z2: number}[]>([]);
  const [samplesX, setSamplesX] = useState<{x1: number, x2: number}[]>([]);
  
  // Box-Muller transform
  const boxMuller = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
    return [z0, z1];
  };
  
  // Cholesky decomposition of 2x2 covariance matrix
  const choleskyDecomposition = (sigma1: number, sigma2: number, rho: number) => {
    // Covariance matrix: [[sigma1^2, rho*sigma1*sigma2], [rho*sigma1*sigma2, sigma2^2]]
    // Cholesky L: [[l11, 0], [l21, l22]]
    // L * L^T = Sigma
    
    const l11 = sigma1;
    const l21 = rho * sigma2;
    const l22 = sigma2 * Math.sqrt(1 - rho * rho);
    
    return { l11, l21, l22 };
  };
  
  // Generate samples
  const generateSamples = () => {
    const zSamples: {z1: number, z2: number}[] = [];
    const xSamples: {x1: number, x2: number}[] = [];
    
    const { l11, l21, l22 } = choleskyDecomposition(sigma1, sigma2, rho);
    
    for (let i = 0; i < sampleSize / 2; i++) {
      const [z1, z2] = boxMuller();
      zSamples.push({ z1, z2 });
      
      // X = L * Z + mu
      // X1 = l11 * Z1 + mu1
      // X2 = l21 * Z1 + l22 * Z2 + mu2
      const x1 = l11 * z1 + mu1;
      const x2 = l21 * z1 + l22 * z2 + mu2;
      xSamples.push({ x1, x2 });
      
      // Second pair
      const [z3, z4] = boxMuller();
      zSamples.push({ z1: z3, z2: z4 });
      
      const x1b = l11 * z3 + mu1;
      const x2b = l21 * z3 + l22 * z4 + mu2;
      xSamples.push({ x1: x1b, x2: x2b });
    }
    
    setSamplesZ(zSamples);
    setSamplesX(xSamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [mu1, mu2, sigma1, sigma2, rho, sampleSize]);
  
  // Calculate observed statistics
  const calcStats = (samples: {x1: number, x2: number}[]) => {
    const n = samples.length;
    const meanX1 = samples.reduce((sum, s) => sum + s.x1, 0) / n;
    const meanX2 = samples.reduce((sum, s) => sum + s.x2, 0) / n;
    
    const varX1 = samples.reduce((sum, s) => sum + Math.pow(s.x1 - meanX1, 2), 0) / (n - 1);
    const varX2 = samples.reduce((sum, s) => sum + Math.pow(s.x2 - meanX2, 2), 0) / (n - 1);
    
    const cov = samples.reduce((sum, s) => sum + (s.x1 - meanX1) * (s.x2 - meanX2), 0) / (n - 1);
    const corr = cov / (Math.sqrt(varX1) * Math.sqrt(varX2));
    
    return {
      meanX1, meanX2,
      stdX1: Math.sqrt(varX1),
      stdX2: Math.sqrt(varX2),
      cov, corr
    };
  };
  
  const statsX = calcStats(samplesX);
  const { l11, l21, l22 } = choleskyDecomposition(sigma1, sigma2, rho);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃敘 浜х敓婊¤冻鐗瑰畾鐩稿叧鎬х殑闅忔満鏁?
        </h3>
        <p className="text-sm text-slate-500">Cholesky Decomposition for Correlated Random Numbers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏈熸湜鍊?渭</h4>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-600 block">渭鈧?= {mu1}</label>
                <input
                  type="range"
                  min="-2"
                  max="6"
                  step="1"
                  value={mu1}
                  onChange={(e) => setMu1(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 block">渭鈧?= {mu2}</label>
                <input
                  type="range"
                  min="0"
                  max="8"
                  step="1"
                  value={mu2}
                  onChange={(e) => setMu2(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏍囧噯宸?蟽</h4>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-600 block">蟽鈧?= {sigma1.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={sigma1}
                  onChange={(e) => setSigma1(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 block">蟽鈧?= {sigma2.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={sigma2}
                  onChange={(e) => setSigma2(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鐩稿叧绯绘暟 蟻</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                蟻 = {rho.toFixed(3)}
              </label>
              <input
                type="range"
                min="-0.95"
                max="0.95"
                step="0.05"
                value={rho}
                onChange={(e) => setRho(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-3 gap-1">
                {[0, 0.707, 0.9].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRho(r)}
                    className={`px-2 py-1 rounded text-xs ${
                      Math.abs(rho - r) < 0.01
                        ? 'bg-indigo-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {r.toFixed(2)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={generateSamples}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-600 transition"
          >
            馃攧 閲嶆柊鐢熸垚
          </button>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Figure 23 Reference */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">鍥?3. 鍑犱綍鍙樻崲锛堟潵鑷€婄煩闃靛姏閲忋€嬬14绔狅級</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-blue-600 space-y-2">
                  <p>
                    鎴戜滑鍦ㄣ€婄煩闃靛姏閲忋€嬬14绔犱腑瀛﹁繃濡備綍瀹屾垚<strong>"鍗曚綅鍦嗏啋姝ｆき鍦嗏啋鏃嬭浆妞渾"</strong>鍑犱綍鍙樻崲銆?
                  </p>
                  <div className="grid md:grid-cols-3 gap-2">
                    <div className="bg-blue-50 rounded p-2">
                      <div className="font-bold">鍗曚綅鍦?/div>
                      <div className="font-mono text-[10px]">N(0, I)</div>
                    </div>
                    <div className="bg-cyan-50 rounded p-2">
                      <div className="font-bold">姝ｆき鍦?/div>
                      <div className="text-[10px]">缂╂斁</div>
                    </div>
                    <div className="bg-indigo-50 rounded p-2">
                      <div className="font-bold">鏃嬭浆妞渾</div>
                      <div className="font-mono text-[10px]">N(0, 危)</div>
                    </div>
                  </div>
                  <div className="bg-blue-100 rounded p-2 mt-2">
                    鍐嶇粡杩?strong>骞崇Щ</strong>锛屽氨鍙互鍒?N(渭, 危)
                  </div>
                  <div className="text-[10px] mt-2">
                    鍥?3鐢ㄥ埌鐨勬暟瀛﹀伐鍏锋槸LDL鍒嗚В銆?br/>
                    瀹為檯涓婏紝鍒╃敤<strong>Cholesky鍒嗚В</strong>鎴戜滑鍙互閫氳繃<strong>涓€娆＄煩闃典箻娉?/strong>渚垮畬鎴?缂╂斁+鍓垏"銆?
                  </div>
                </div>
              </div>
            </div>

            {/* Cholesky Decomposition */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">Cholesky鍒嗚В锛堝叕寮?1锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-purple-600 space-y-3">
                  <div className="font-mono text-center">
                    危 = R<sup>T</sup>R  鎴? 危 = LL<sup>T</sup>
                  </div>
                  
                  <div className="bg-purple-50 rounded p-3">
                    <div className="font-bold mb-2">鍗忔柟宸煩闃碉細</div>
                    <div className="font-mono text-xs text-center">
                      危 = [{sigma1.toFixed(2)}虏, {(rho * sigma1 * sigma2).toFixed(2)}]
                      <br/>
                      [{(rho * sigma1 * sigma2).toFixed(2)}, {sigma2.toFixed(2)}虏]
                      <br/><br/>
                      = [{(sigma1 * sigma1).toFixed(2)}, {(rho * sigma1 * sigma2).toFixed(2)}]
                      <br/>
                      [{(rho * sigma1 * sigma2).toFixed(2)}, {(sigma2 * sigma2).toFixed(2)}]
                    </div>
                  </div>

                  <div className="bg-pink-50 rounded p-3">
                    <div className="font-bold mb-2">Cholesky涓嬩笁瑙掔煩闃礚锛?/div>
                    <div className="font-mono text-xs text-center">
                      L = [{l11.toFixed(3)}, 0]
                      <br/>
                      [{l21.toFixed(3)}, {l22.toFixed(3)}]
                    </div>
                    <div className="text-[10px] mt-2">
                      鍏朵腑锛歭鈧佲倎 = 蟽鈧? l鈧傗倎 = 蟻蟽鈧? l鈧傗倐 = 蟽鈧傗垰(1-蟻虏)
                    </div>
                  </div>

                  <div className="bg-purple-100 rounded p-2 text-xs">
                    <strong>娉ㄦ剰锛?/strong>瑕佹眰危涓?strong>姝ｅ畾</strong>锛涘惁鍒欙紝涓嶈兘杩涜Cholesky鍒嗚В銆?
                  </div>
                </div>
              </div>
            </div>

            {/* Transformation Formula */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">鍙樻崲鍏紡锛堝叕寮?2, 29锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-green-600 space-y-3">
                  <div className="bg-green-50 rounded p-3">
                    <div className="font-bold mb-2">浠嶯(0, I)鍒癗(渭, 危)锛?/div>
                    <div className="font-mono text-center">
                      X = ZR + E(X)  鎴? 蠂 = L蟼 + 渭
                    </div>
                    <div className="text-xs mt-2">
                      鍏朵腑锛?br/>
                      鈥?Z (鎴栂? ~ N(0, I) - 鏍囧噯姝ｆ€佸垎甯?br/>
                      鈥?R (鎴朙) - Cholesky鍒嗚В缁撴灉<br/>
                      鈥?E(X) (鎴栁? - 鏈熸湜鍚戦噺
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-3">
                    <div className="font-bold mb-2">灞曞紑褰㈠紡锛圖=2锛夛細</div>
                    <div className="font-mono text-xs">
                      X鈧?= l鈧佲倎路Z鈧?+ 渭鈧?br/>
                      X鈧?= l鈧傗倎路Z鈧?+ l鈧傗倐路Z鈧?+ 渭鈧?
                    </div>
                    <div className="text-xs mt-2">
                      鐭╅樀R涓惈鏈夊浘23涓?strong>"鍓垏"</strong>銆?strong>"缂╂斁"</strong>涓や釜鎴愬垎銆?
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scatter Plots */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">鍥?5. 鍙樻崲鍙鍖?/div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-blue-600 mb-2 text-center font-bold">
                    (a) Z ~ N(0, I)
                  </div>
                  <div className="h-48 bg-slate-50 rounded relative">
                    <svg width="100%" height="100%" viewBox="-4 -4 8 8" preserveAspectRatio="xMidYMid meet">
                      <circle cx="0" cy="0" r="2" fill="none" stroke="#94a3b8" strokeWidth="0.05" />
                      <line x1="-4" y1="0" x2="4" y2="0" stroke="#cbd5e1" strokeWidth="0.02" />
                      <line x1="0" y1="-4" x2="0" y2="4" stroke="#cbd5e1" strokeWidth="0.02" />
                      {samplesZ.slice(0, 200).map((s, i) => (
                        <circle
                          key={i}
                          cx={s.z1}
                          cy={-s.z2}
                          r="0.05"
                          fill="#3b82f6"
                          opacity="0.5"
                        />
                      ))}
                    </svg>
                  </div>
                  <div className="text-xs text-center mt-1 text-slate-500">
                    鏍囧噯姝ｆ€佸垎甯冿紙IID锛?
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="text-xs text-purple-600 mb-2 text-center font-bold">
                    (b) X ~ N(渭, 危)
                  </div>
                  <div className="h-48 bg-slate-50 rounded relative">
                    <svg width="100%" height="100%" viewBox="-2 0 10 8" preserveAspectRatio="xMidYMid meet">
                      <line x1="-2" y1="4" x2="8" y2="4" stroke="#cbd5e1" strokeWidth="0.05" />
                      <line x1="3" y1="0" x2="3" y2="8" stroke="#cbd5e1" strokeWidth="0.05" />
                      {samplesX.slice(0, 200).map((s, i) => (
                        <circle
                          key={i}
                          cx={s.x1}
                          cy={8 - s.x2}
                          r="0.08"
                          fill="#8b5cf6"
                          opacity="0.5"
                        />
                      ))}
                    </svg>
                  </div>
                  <div className="text-xs text-center mt-1 text-slate-500">
                    鐗瑰畾鍧囧€煎拰鍗忔柟宸?
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 rounded p-3 mt-3 text-xs">
                <strong>鍙樻崲杩囩▼锛?/strong><br/>
                灏嗘湇浠?strong>IID浜岀淮鏍囧噯姝ｆ€佸垎甯?/strong>闅忔満鏁?br/>
                杞寲涓烘弧瓒?strong>鐗瑰畾璐ㄥ績鍜屽崗鏂瑰樊</strong>瑕佹眰鐨勯殢鏈烘暟
              </div>
            </div>

            {/* Statistics Comparison */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">鐞嗚鍊?vs 瑙傛祴鍊?/div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-blue-50 rounded p-3">
                  <div className="text-xs text-blue-600 mb-2 text-center">鏈熸湜鍊?/div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-[10px]">鐞嗚 渭鈧?/div>
                      <div className="font-mono">{mu1.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">瑙傛祴</div>
                      <div className="font-mono">{statsX.meanX1.toFixed(2)}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs mt-2">
                    <div>
                      <div className="text-[10px]">鐞嗚 渭鈧?/div>
                      <div className="font-mono">{mu2.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">瑙傛祴</div>
                      <div className="font-mono">{statsX.meanX2.toFixed(2)}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-3">
                  <div className="text-xs text-purple-600 mb-2 text-center">鏍囧噯宸?/div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-[10px]">鐞嗚 蟽鈧?/div>
                      <div className="font-mono">{sigma1.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">瑙傛祴</div>
                      <div className="font-mono">{statsX.stdX1.toFixed(2)}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs mt-2">
                    <div>
                      <div className="text-[10px]">鐞嗚 蟽鈧?/div>
                      <div className="font-mono">{sigma2.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">瑙傛祴</div>
                      <div className="font-mono">{statsX.stdX2.toFixed(2)}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded p-3">
                  <div className="text-xs text-green-600 mb-2 text-center">鐩稿叧绯绘暟</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-[10px]">鐞嗚 蟻</div>
                      <div className="font-mono">{rho.toFixed(3)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">瑙傛祴</div>
                      <div className="font-mono">{statsX.corr.toFixed(3)}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs mt-2">
                    <div>
                      <div className="text-[10px]">鐞嗚 Cov</div>
                      <div className="font-mono">{(rho * sigma1 * sigma2).toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">瑙傛祴</div>
                      <div className="font-mono">{statsX.cov.toFixed(2)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Code Reference */}
            <div className="bg-slate-800 rounded-lg p-4">
              <div className="text-xs text-slate-200">
                <strong>Python浠ｇ爜锛?/strong><br/>
                <span className="text-green-400 font-mono">Bk5_Ch15_08.py</span> 鐢熸垚鍥?5銆備唬鐮佷腑鐢ㄥ埌浜咰holesky鍒嗚В銆?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>Cholesky鍒嗚В</strong> 鈥?危 = LL<sup>T</sup>鎴栁?= R<sup>T</sup>R</li>
          <li><strong>鍙樻崲鍏紡</strong> 鈥?X = ZR + 渭锛屼粠N(0,I)鍒癗(渭,危)</li>
          <li><strong>鍑犱綍鎰忎箟</strong> 鈥?缂╂斁+鍓垏锛屼竴娆＄煩闃典箻娉曞畬鎴?/li>
          <li><strong>姝ｅ畾瑕佹眰</strong> 鈥?危蹇呴』姝ｅ畾鎵嶈兘鍒嗚В</li>
          <li><strong>鐭╅樀鍔涢噺鑱旂郴</strong> 鈥?绗?4绔犲嚑浣曞彉鎹㈢殑搴旂敤</li>
          <li><strong>鍥?4-25</strong> 鈥?瀹屾暣灞曠ず鍙樻崲杩囩▼</li>
        </ul>
      </div>
    </div>
  );
}
