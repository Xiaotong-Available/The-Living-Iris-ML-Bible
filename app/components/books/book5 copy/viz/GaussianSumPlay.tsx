'use client';
import { useState, useEffect } from 'react';

export default function GaussianSumPlay() {
  const [mu1, setMu1] = useState(-1);
  const [sigma1, setSigma1] = useState(1);
  const [mu2, setMu2] = useState(1);
  const [sigma2, setSigma2] = useState(1);
  const [rho, setRho] = useState(0);
  const [sampleSize, setSampleSize] = useState(5000);
  
  const [samplesX1, setSamplesX1] = useState<number[]>([]);
  const [samplesX2, setSamplesX2] = useState<number[]>([]);
  const [samplesY, setSamplesY] = useState<number[]>([]);
  
  // Box-Muller transform to generate normal random variables
  const boxMuller = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
    return [z0, z1];
  };
  
  // Generate correlated normal samples
  const generateSamples = () => {
    const x1Samples: number[] = [];
    const x2Samples: number[] = [];
    const ySamples: number[] = [];
    
    for (let i = 0; i < sampleSize / 2; i++) {
      const [z1, z2] = boxMuller();
      
      // X1 = 渭1 + 蟽1 * z1
      const x1 = mu1 + sigma1 * z1;
      
      // X2 = 渭2 + 蟽2 * (蟻*z1 + sqrt(1-蟻虏)*z2)
      const x2 = mu2 + sigma2 * (rho * z1 + Math.sqrt(1 - rho * rho) * z2);
      
      x1Samples.push(x1);
      x2Samples.push(x2);
      ySamples.push(x1 + x2);
      
      // Second pair
      const [z3, z4] = boxMuller();
      const x1b = mu1 + sigma1 * z3;
      const x2b = mu2 + sigma2 * (rho * z3 + Math.sqrt(1 - rho * rho) * z4);
      
      x1Samples.push(x1b);
      x2Samples.push(x2b);
      ySamples.push(x1b + x2b);
    }
    
    setSamplesX1(x1Samples);
    setSamplesX2(x2Samples);
    setSamplesY(ySamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [mu1, sigma1, mu2, sigma2, rho, sampleSize]);
  
  // Calculate theoretical parameters for Y
  const muY = mu1 + mu2;
  const sigmaY = Math.sqrt(sigma1 * sigma1 + sigma2 * sigma2 + 2 * rho * sigma1 * sigma2);
  
  // Create histogram data
  const createHistogram = (samples: number[], bins: number = 50) => {
    const min = Math.min(...samples);
    const max = Math.max(...samples);
    const binWidth = (max - min) / bins;
    const histogram = new Array(bins).fill(0);
    
    samples.forEach(value => {
      const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
      histogram[binIndex]++;
    });
    
    return histogram.map((count, i) => ({
      x: min + (i + 0.5) * binWidth,
      count,
      density: count / (samples.length * binWidth)
    }));
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 涓や釜楂樻柉鍒嗗竷闅忔満鍙橀噺鐩稿姞
        </h3>
        <p className="text-sm text-slate-500">Sum of Two Gaussian Random Variables</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">X鈧佸弬鏁?/h4>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-600 block">渭鈧?= {mu1}</label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.5"
                  value={mu1}
                  onChange={(e) => setMu1(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 block">蟽鈧?= {sigma1}</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.5"
                  value={sigma1}
                  onChange={(e) => setSigma1(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">X鈧傚弬鏁?/h4>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-600 block">渭鈧?= {mu2}</label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.5"
                  value={mu2}
                  onChange={(e) => setMu2(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 block">蟽鈧?= {sigma2}</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.5"
                  value={sigma2}
                  onChange={(e) => setSigma2(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鐩稿叧绯绘暟</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                蟻鈧?鈧?= {rho.toFixed(1)}
              </label>
              <input
                type="range"
                min="-0.8"
                max="0.8"
                step="0.2"
                value={rho}
                onChange={(e) => setRho(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-3 gap-1">
                {[-0.6, 0, 0.6].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRho(r)}
                    className={`px-2 py-1 rounded text-xs ${
                      rho === r
                        ? 'bg-purple-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {r.toFixed(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={generateSamples}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition"
          >
            馃攧 閲嶆柊鐢熸垚
          </button>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-1">
              <div><strong>鏍锋湰閲忥細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center">
                n = {sampleSize.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Formulas */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">鍒嗗竷瀹氫箟锛堝叕寮?8锛?/div>
              
              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-white rounded p-3">
                  <div className="font-mono text-sm text-center">
                    X鈧?~ N(渭鈧? 蟽鈧伮?
                  </div>
                  <div className="text-xs text-center mt-1 text-blue-600">
                    褰撳墠锛歂({mu1}, {(sigma1 * sigma1).toFixed(1)})
                  </div>
                </div>
                <div className="bg-white rounded p-3">
                  <div className="font-mono text-sm text-center">
                    X鈧?~ N(渭鈧? 蟽鈧偮?
                  </div>
                  <div className="text-xs text-center mt-1 text-blue-600">
                    褰撳墠锛歂({mu2}, {(sigma2 * sigma2).toFixed(1)})
                  </div>
                </div>
              </div>
            </div>

            {/* Sum Formula */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">鍜岀殑鍒嗗竷锛堝叕寮?9-20锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-purple-600 space-y-3">
                  <div className="font-mono text-center text-lg">
                    Y = X鈧?+ X鈧?~ N(渭Y, 蟽Y虏)
                  </div>
                  
                  <div className="bg-purple-50 rounded p-3">
                    <div className="font-bold mb-2">鍏朵腑锛?/div>
                    <div className="font-mono text-sm space-y-1">
                      <div>渭Y = 渭鈧?+ 渭鈧?= {mu1} + {mu2} = {muY.toFixed(2)}</div>
                      <div className="text-xs mt-2">
                        蟽Y虏 = 蟽鈧伮?+ 蟽鈧偮?+ 2蟻鈧?鈧傁冣倎蟽鈧?
                      </div>
                      <div className="text-xs">
                        = {(sigma1 * sigma1).toFixed(1)} + {(sigma2 * sigma2).toFixed(1)} + 2脳{rho.toFixed(1)}脳{sigma1}脳{sigma2}
                      </div>
                      <div className="text-xs">
                        = {(sigmaY * sigmaY).toFixed(2)}
                      </div>
                      <div className="mt-1">
                        蟽Y = {sigmaY.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Distributions Display */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">鍒嗗竷鍙鍖栵紙鍥?1锛?/div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-blue-600 mb-2 text-center font-bold">X鈧佸垎甯?/div>
                  <div className="h-32 flex items-end justify-center gap-0.5">
                    {createHistogram(samplesX1, 30).map((bin, i) => (
                      <div
                        key={i}
                        className="bg-blue-400 w-1"
                        style={{ height: `${(bin.density / 0.4) * 100}%` }}
                        title={`${bin.x.toFixed(1)}: ${bin.count}`}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-purple-600 mb-2 text-center font-bold">X鈧傚垎甯?/div>
                  <div className="h-32 flex items-end justify-center gap-0.5">
                    {createHistogram(samplesX2, 30).map((bin, i) => (
                      <div
                        key={i}
                        className="bg-purple-400 w-1"
                        style={{ height: `${(bin.density / 0.4) * 100}%` }}
                        title={`${bin.x.toFixed(1)}: ${bin.count}`}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-green-600 mb-2 text-center font-bold">Y = X鈧?+ X鈧?/div>
                  <div className="h-32 flex items-end justify-center gap-0.5">
                    {createHistogram(samplesY, 30).map((bin, i) => (
                      <div
                        key={i}
                        className="bg-green-500 w-1"
                        style={{ height: `${(bin.density / 0.4) * 100}%` }}
                        title={`${bin.x.toFixed(1)}: ${bin.count}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Correlation Effect */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">鐩稿叧绯绘暟蟻鐨勫奖鍝嶏紙鍥?2锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-amber-600 space-y-2">
                  <p>
                    鍥?2灞曠ず浜?绉嶄笉鍚岀浉鍏崇郴鏁板 X鈧?+ X鈧?鍒嗗竷鐨勫奖鍝嶏細
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {[0.8, 0.6, 0.4, 0.2, 0.0, -0.2, -0.4, -0.6, -0.8].map((r, idx) => (
                      <div
                        key={r}
                        className={`rounded p-2 text-center cursor-pointer ${
                          Math.abs(rho - r) < 0.01
                            ? 'bg-amber-200 font-bold border-2 border-amber-500'
                            : 'bg-amber-50 hover:bg-amber-100'
                        }`}
                        onClick={() => setRho(r)}
                      >
                        <div className="font-mono">({String.fromCharCode(97 + idx)}) 蟻 = {r.toFixed(1)}</div>
                        <div className="text-[10px] mt-1">
                          蟽Y虏 = {(sigma1 * sigma1 + sigma2 * sigma2 + 2 * r * sigma1 * sigma2).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-orange-50 rounded p-3 mt-3">
                    <strong>鍏抽敭瑙傚療锛?/strong><br/>
                    鈥?蟻 > 0锛堟鐩稿叧锛夆啋 鏂瑰樊澧炲ぇ锛屽垎甯冩洿鍒嗘暎<br/>
                    鈥?蟻 = 0锛堢嫭绔嬶級鈫?蟽Y虏 = 蟽鈧伮?+ 蟽鈧偮?br/>
                    鈥?蟻 < 0锛堣礋鐩稿叧锛夆啋 鏂瑰樊鍑忓皬锛屽垎甯冩洿闆嗕腑
                  </div>
                </div>
              </div>
            </div>

            {/* Theoretical vs Observed */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">鐞嗚鍊?vs 瑙傛祴鍊?/div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-purple-50 rounded p-3">
                  <div className="text-xs text-purple-600 mb-1 text-center">鍧囧€?/div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-[10px]">鐞嗚</div>
                      <div className="font-mono">{muY.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">瑙傛祴</div>
                      <div className="font-mono">
                        {(samplesY.reduce((a, b) => a + b, 0) / samplesY.length).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-pink-50 rounded p-3">
                  <div className="text-xs text-pink-600 mb-1 text-center">鏍囧噯宸?/div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-[10px]">鐞嗚</div>
                      <div className="font-mono">{sigmaY.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">瑙傛祴</div>
                      <div className="font-mono">
                        {Math.sqrt(
                          samplesY.reduce((sum, y) => {
                            const mean = samplesY.reduce((a, b) => a + b, 0) / samplesY.length;
                            return sum + Math.pow(y - mean, 2);
                          }, 0) / samplesY.length
                        ).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 rounded p-3">
                  <div className="text-xs text-blue-600 mb-1 text-center">鏍锋湰鐩稿叧绯绘暟</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-[10px]">璁惧畾</div>
                      <div className="font-mono">{rho.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">瑙傛祴</div>
                      <div className="font-mono">
                        {(() => {
                          const meanX1 = samplesX1.reduce((a, b) => a + b, 0) / samplesX1.length;
                          const meanX2 = samplesX2.reduce((a, b) => a + b, 0) / samplesX2.length;
                          const cov = samplesX1.reduce((sum, x1, i) => 
                            sum + (x1 - meanX1) * (samplesX2[i] - meanX2), 0) / samplesX1.length;
                          const stdX1 = Math.sqrt(samplesX1.reduce((sum, x) => sum + Math.pow(x - meanX1, 2), 0) / samplesX1.length);
                          const stdX2 = Math.sqrt(samplesX2.reduce((sum, x) => sum + Math.pow(x - meanX2, 2), 0) / samplesX2.length);
                          return (cov / (stdX1 * stdX2)).toFixed(2);
                        })()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Code Reference */}
            <div className="bg-slate-800 rounded-lg p-4">
              <div className="text-xs text-slate-200">
                <strong>Python浠ｇ爜锛?/strong><br/>
                <span className="text-green-400 font-mono">Bk5_Ch15_07.py</span> 缁樺埗鍥?2銆?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>姝ｆ€佸垎甯冩€ц川</strong> 鈥?涓や釜姝ｆ€佸垎甯冪浉鍔犱粛涓烘鎬佸垎甯?/li>
          <li><strong>鍧囧€煎彲鍔?/strong> 鈥?渭Y = 渭鈧?+ 渭鈧?/li>
          <li><strong>鏂瑰樊鍏紡</strong> 鈥?蟽Y虏 = 蟽鈧伮?+ 蟽鈧偮?+ 2蟻蟽鈧佅冣倐</li>
          <li><strong>鐩稿叧鎬у奖鍝?/strong> 鈥?蟻褰卞搷鍜岀殑鏂瑰樊澶у皬</li>
          <li><strong>鐙珛鎯呭喌</strong> 鈥?蟻=0鏃讹紝蟽Y虏 = 蟽鈧伮?+ 蟽鈧偮?/li>
          <li><strong>鍥?2灞曠ず</strong> 鈥?9绉嶇浉鍏崇郴鏁扮殑褰卞搷瀵规瘮</li>
        </ul>
      </div>
    </div>
  );
}
