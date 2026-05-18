'use client';
import { useState, useEffect } from 'react';

export default function RandomNumberGeneratorPlay() {
  const [distribution, setDistribution] = useState<'uniform' | 'normal' | 'exponential' | 'binomial'>('uniform');
  const [sampleSize, setSampleSize] = useState(1000);
  const [samples, setSamples] = useState<number[]>([]);
  
  // Generate random samples based on distribution
  const generateSamples = () => {
    const newSamples: number[] = [];
    
    for (let i = 0; i < sampleSize; i++) {
      let sample = 0;
      
      switch (distribution) {
        case 'uniform':
          // Uniform distribution [0, 1)
          sample = Math.random();
          break;
        case 'normal':
          // Box-Muller transform for normal distribution
          const u1 = Math.random();
          const u2 = Math.random();
          sample = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
          break;
        case 'exponential':
          // Exponential distribution with lambda = 1
          sample = -Math.log(1 - Math.random());
          break;
        case 'binomial':
          // Binomial distribution n=10, p=0.5
          let sum = 0;
          for (let j = 0; j < 10; j++) {
            sum += Math.random() < 0.5 ? 1 : 0;
          }
          sample = sum;
          break;
      }
      
      newSamples.push(sample);
    }
    
    setSamples(newSamples);
  };
  
  // Generate on mount and when distribution/sampleSize changes
  useEffect(() => {
    generateSamples();
  }, [distribution, sampleSize]);
  
  // Calculate statistics
  const mean = samples.reduce((a, b) => a + b, 0) / samples.length;
  const variance = samples.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / samples.length;
  const stdDev = Math.sqrt(variance);
  const min = Math.min(...samples);
  const max = Math.max(...samples);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幉 浼殢鏈烘暟鐢熸垚鍣ㄦ紨绀?
        </h3>
        <p className="text-sm text-slate-500">Pseudo-Random Number Generator Demo</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍒嗗竷绫诲瀷</h4>
            <div className="space-y-2">
              <button
                onClick={() => setDistribution('uniform')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  distribution === 'uniform'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鍧囧寑鍒嗗竷 Uniform
              </button>
              <button
                onClick={() => setDistribution('normal')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  distribution === 'normal'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                姝ｆ€佸垎甯?Normal
              </button>
              <button
                onClick={() => setDistribution('exponential')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  distribution === 'exponential'
                    ? 'bg-purple-500 text-white font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鎸囨暟鍒嗗竷 Exponential
              </button>
              <button
                onClick={() => setDistribution('binomial')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  distribution === 'binomial'
                    ? 'bg-amber-500 text-white font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                浜岄」鍒嗗竷 Binomial
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏍锋湰澶у皬</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                n = {sampleSize}
              </label>
              <input
                type="range"
                min="100"
                max="10000"
                step="100"
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex gap-2">
                {[100, 1000, 5000, 10000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs flex-1 ${
                      sampleSize === size
                        ? 'bg-cyan-500 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={generateSamples}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition"
          >
            馃攧 閲嶆柊鐢熸垚
          </button>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Statistics */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                缁熻閲?
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div className="bg-blue-50 rounded p-3">
                  <div className="text-xs text-blue-600 mb-1">鏍锋湰鏁?/div>
                  <div className="font-mono text-lg text-center">{sampleSize}</div>
                </div>
                <div className="bg-green-50 rounded p-3">
                  <div className="text-xs text-green-600 mb-1">鍧囧€?/div>
                  <div className="font-mono text-lg text-center">{mean.toFixed(3)}</div>
                </div>
                <div className="bg-purple-50 rounded p-3">
                  <div className="text-xs text-purple-600 mb-1">鏍囧噯宸?/div>
                  <div className="font-mono text-lg text-center">{stdDev.toFixed(3)}</div>
                </div>
                <div className="bg-amber-50 rounded p-3">
                  <div className="text-xs text-amber-600 mb-1">鏈€灏忓€?/div>
                  <div className="font-mono text-lg text-center">{min.toFixed(3)}</div>
                </div>
                <div className="bg-red-50 rounded p-3">
                  <div className="text-xs text-red-600 mb-1">鏈€澶у€?/div>
                  <div className="font-mono text-lg text-center">{max.toFixed(3)}</div>
                </div>
              </div>
            </div>

            {/* Distribution Info */}
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4">
              <div className="font-bold text-cyan-700 mb-3 text-sm">褰撳墠鍒嗗竷淇℃伅</div>
              
              {distribution === 'uniform' && (
                <div className="text-xs text-cyan-600 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>鍧囧寑鍒嗗竷 U(0, 1)锛?/strong><br/>
                    鈥?numpy.random.uniform()<br/>
                    鈥?numpy.random.random()<br/>
                    鈥?鐞嗚鍧囧€硷細0.5<br/>
                    鈥?鐞嗚鏍囧噯宸細鈮?.289
                  </div>
                  <div className="bg-white rounded p-3">
                    鎵€鏈夊€煎湪[0, 1)鍖洪棿鍐呯瓑姒傜巼鍑虹幇
                  </div>
                </div>
              )}
              
              {distribution === 'normal' && (
                <div className="text-xs text-green-600 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>鏍囧噯姝ｆ€佸垎甯?N(0, 1)锛?/strong><br/>
                    鈥?numpy.random.normal()<br/>
                    鈥?numpy.random.randn()<br/>
                    鈥?鐞嗚鍧囧€硷細0<br/>
                    鈥?鐞嗚鏍囧噯宸細1
                  </div>
                  <div className="bg-white rounded p-3">
                    閽熷舰鏇茬嚎锛?8%鏁版嵁鍦?蟽鍐?
                  </div>
                </div>
              )}
              
              {distribution === 'exponential' && (
                <div className="text-xs text-purple-600 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>鎸囨暟鍒嗗竷 Exp(位=1)锛?/strong><br/>
                    鈥?numpy.random.exponential()<br/>
                    鈥?鐞嗚鍧囧€硷細1<br/>
                    鈥?鐞嗚鏍囧噯宸細1
                  </div>
                  <div className="bg-white rounded p-3">
                    鍙冲亸鍒嗗竷锛屽父鐢ㄤ簬绛夊緟鏃堕棿寤烘ā
                  </div>
                </div>
              )}
              
              {distribution === 'binomial' && (
                <div className="text-xs text-amber-600 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>浜岄」鍒嗗竷 B(n=10, p=0.5)锛?/strong><br/>
                    鈥?numpy.random.binomial()<br/>
                    鈥?鐞嗚鍧囧€硷細5<br/>
                    鈥?鐞嗚鏍囧噯宸細鈮?.58
                  </div>
                  <div className="bg-white rounded p-3">
                    绂绘暎鍒嗗竷锛?0娆¤瘯楠屼腑鎴愬姛娆℃暟
                  </div>
                </div>
              )}
            </div>

            {/* Sample Display */}
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="font-bold text-slate-700 mb-3 text-sm">鍓?0涓牱鏈€?/div>
              <div className="grid grid-cols-5 gap-2">
                {samples.slice(0, 20).map((sample, idx) => (
                  <div key={idx} className="bg-white rounded p-2 text-center font-mono text-xs">
                    {sample.toFixed(3)}
                  </div>
                ))}
              </div>
            </div>

            {/* NumPy Functions Reference */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-3 text-sm">NumPy甯哥敤闅忔満鍑芥暟</div>
              <div className="text-xs text-indigo-600 space-y-1">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.uniform()</code> - 鍧囧寑鍒嗗竷
                  </div>
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.normal()</code> - 姝ｆ€佸垎甯?
                  </div>
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.exponential()</code> - 鎸囨暟鍒嗗竷
                  </div>
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.binomial()</code> - 浜岄」鍒嗗竷
                  </div>
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.poisson()</code> - 娉婃澗鍒嗗竷
                  </div>
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.beta()</code> - 璐濆鍒嗗竷
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭姒傚康锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>浼殢鏈烘暟</strong> 鈥?鐢辩畻鏈柟娉曚骇鐢燂紝纭畾鎬т絾鐪嬩技闅忔満</li>
          <li><strong>绉嶅瓙(seed)</strong> 鈥?璁剧疆绉嶅瓙鍙互閲嶇幇鐩稿悓鐨勯殢鏈哄簭鍒?/li>
          <li><strong>澶ф暟瀹氬緥</strong> 鈥?鏍锋湰閲忚秺澶э紝鏍锋湰缁熻閲忚秺鎺ヨ繎鐞嗚鍊?/li>
          <li><strong>钂欑壒鍗℃礇</strong> 鈥?鍩轰簬澶ч噺闅忔満鏍锋湰杩涜鏁板€艰绠楀拰妯℃嫙</li>
        </ul>
      </div>
    </div>
  );
}
