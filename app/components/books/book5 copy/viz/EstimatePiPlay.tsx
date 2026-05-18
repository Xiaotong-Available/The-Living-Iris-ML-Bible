'use client';
import { useState, useEffect } from 'react';

export default function EstimatePiPlay() {
  const [sampleSize, setSampleSize] = useState(500);
  const [samples, setSamples] = useState<{x: number, y: number, inside: boolean}[]>([]);
  const [history, setHistory] = useState<{n: number, pi: number}[]>([]);
  
  const truePi = Math.PI;
  
  // Generate random samples in a square [-1, 1] x [-1, 1]
  const generateSamples = () => {
    const newSamples: {x: number, y: number, inside: boolean}[] = [];
    const newHistory: {n: number, pi: number}[] = [];
    let insideCount = 0;
    
    for (let i = 0; i < sampleSize; i++) {
      const x = Math.random() * 2 - 1; // [-1, 1]
      const y = Math.random() * 2 - 1; // [-1, 1]
      const distance = Math.sqrt(x * x + y * y);
      const inside = distance <= 1;
      
      if (inside) insideCount++;
      
      newSamples.push({ x, y, inside });
      
      // Record history every 10 samples
      if ((i + 1) % 10 === 0) {
        const piEstimate = 4 * (insideCount / (i + 1));
        newHistory.push({ n: i + 1, pi: piEstimate });
      }
    }
    
    setSamples(newSamples);
    setHistory(newHistory);
  };
  
  useEffect(() => {
    generateSamples();
  }, [sampleSize]);
  
  // Count points inside circle
  const countInside = samples.filter(s => s.inside).length;
  const estimatedPi = 4 * (countInside / sampleSize);
  
  const error = Math.abs(estimatedPi - truePi);
  const errorPercent = (error / truePi) * 100;

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幆 钂欑壒鍗℃礇浼扮畻鍦嗗懆鐜囅€
        </h3>
        <p className="text-sm text-slate-500">Monte Carlo Estimation of Pi</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏍锋湰澶у皬</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                n = {sampleSize.toLocaleString()}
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
              <div className="grid grid-cols-2 gap-2">
                {[500, 1000, 5000, 10000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      sampleSize === size
                        ? 'bg-rose-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {size.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={generateSamples}
            className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-600 transition"
          >
            馃攧 閲嶆柊鐢熸垚
          </button>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>鐪熷疄鍊硷細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center text-lg">
                蟺 = {truePi.toFixed(6)}
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>鍥?瀵瑰簲锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-center">
                n = 500
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Area Ratio Formula */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">闈㈢Н姣斾緥鍏崇郴锛堝叕寮?锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono space-y-2">
                  <div className="text-lg">
                    A_circle / A_square = 蟺 / 4
                  </div>
                  <div className="text-xs text-slate-600 mt-2">
                    鍦嗛潰绉?/ 姝ｆ柟褰㈤潰绉?= 蟺 / 4
                  </div>
                </div>
              </div>
            </div>

            {/* Pi Formula */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">鍦嗗懆鐜囪绠楀叕寮忥紙鍏紡9锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono space-y-2">
                  <div className="text-xl font-bold text-purple-700">
                    蟺 = 4 脳 (A_circle / A_square)
                  </div>
                  <div className="text-sm text-slate-600 mt-3">
                    蟺 = 4 脳 (鍦嗗唴鐐规暟 / 鎬荤偣鏁?
                  </div>
                </div>
              </div>
            </div>

            {/* Monte Carlo Method */}
            <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg p-4 border-2 border-rose-300">
              <div className="font-bold text-rose-700 mb-3 text-sm">钂欑壒鍗℃礇鏂规硶锛堝浘4锛?/div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-rose-600 space-y-2">
                    <p><strong>鍘熺悊锛?/strong></p>
                    <div className="bg-rose-50 rounded p-2">
                      1. 鍦ㄦ鏂瑰舰 [-1, 1] 脳 [-1, 1] 鍐呴殢鏈虹敓鎴愮偣<br/>
                      2. 鍒ゆ柇鐐瑰埌鍘熺偣璺濈锛氣垰(x虏 + y虏) 鈮?1锛堝湪鍗曚綅鍦嗗唴锛?br/>
                      3. 缁熻鍦嗗唴鐐圭殑姣斾緥<br/>
                      4. 鐢ㄥ叕寮?蟺 鈮?4 脳 (鍦嗗唴鐐规暟 / 鎬荤偣鏁?
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-rose-600">姝ｆ柟褰㈤潰绉?/div>
                    <div className="font-mono text-lg">4</div>
                    <div className="text-[10px] text-slate-500">2 脳 2</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-rose-600">鏍锋湰鎬绘暟</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-rose-600">姣斾緥</div>
                    <div className="font-mono text-lg">{(countInside / sampleSize).toFixed(4)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-blue-50 rounded p-2 text-center border-2 border-blue-400">
                    <div className="text-xs text-blue-600">鍦嗗唴鐐?/div>
                    <div className="font-mono text-lg text-blue-700">{countInside.toLocaleString()}</div>
                    <div className="text-[10px] text-blue-500">钃濊壊鐐?/div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-center border-2 border-red-400">
                    <div className="text-xs text-red-600">鍦嗗鐐?/div>
                    <div className="font-mono text-lg text-red-700">{(sampleSize - countInside).toLocaleString()}</div>
                    <div className="text-[10px] text-red-500">绾㈣壊鐐?/div>
                  </div>
                </div>
              </div>
            </div>

            {/* Estimation Result */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">蟺浼扮畻缁撴灉</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-center font-mono space-y-2">
                    <div className="text-xs text-amber-600">
                      蟺 鈮?4 脳 (鍦嗗唴鐐规暟 / 鎬荤偣鏁?
                    </div>
                    <div className="text-lg">
                      蟺 鈮?4 脳 ({countInside} / {sampleSize})
                    </div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-4 border-2 border-amber-400">
                  <div className="text-xs text-amber-700 mb-1 text-center">钂欑壒鍗℃礇浼扮畻蟺锛?/div>
                  <div className="font-mono text-center text-3xl font-bold text-amber-800">
                    蟺 鈮?{estimatedPi.toFixed(6)}
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">绮惧害鍒嗘瀽</div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-rose-50 rounded p-3 text-center">
                  <div className="text-xs text-rose-600 mb-1">钂欑壒鍗℃礇浼扮畻</div>
                  <div className="font-mono text-lg">{estimatedPi.toFixed(6)}</div>
                </div>
                <div className="bg-green-50 rounded p-3 text-center">
                  <div className="text-xs text-green-600 mb-1">鐪熷疄鍊?/div>
                  <div className="font-mono text-lg">{truePi.toFixed(6)}</div>
                </div>
                <div className="bg-red-50 rounded p-3 text-center">
                  <div className="text-xs text-red-600 mb-1">璇樊</div>
                  <div className="font-mono text-lg">{error.toFixed(6)}</div>
                  <div className="text-[10px] text-red-500">({errorPercent.toFixed(2)}%)</div>
                </div>
              </div>

              <div className="mt-3 bg-purple-50 rounded p-3 text-xs text-purple-600">
                馃挕 鍥?灞曠ずn=500鏃剁殑浼扮畻鏁堟灉锛屽浘5灞曠ず鏍锋湰閲忓鍔犳椂绮惧害鎻愰珮
              </div>
            </div>

            {/* Convergence Visualization */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 border-2 border-indigo-300">
              <div className="font-bold text-indigo-700 mb-3 text-sm">馃搱 鏀舵暃杩囩▼锛堝浘5锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-indigo-600 mb-3">
                  闅忕潃鏍锋湰鏁伴噺澧炲姞锛屜€鐨勪及绠楀€奸€愭笎鏀舵暃鍒扮湡瀹炲€硷細
                </div>
                
                <div className="grid grid-cols-5 gap-2">
                  {history.filter((_, idx) => idx % Math.max(1, Math.floor(history.length / 5)) === 0).slice(0, 5).map((h, idx) => (
                    <div key={idx} className="bg-indigo-50 rounded p-2 text-center">
                      <div className="text-[10px] text-indigo-500">n={h.n}</div>
                      <div className="font-mono text-xs">{h.pi.toFixed(4)}</div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-3 text-xs text-center text-slate-500">
                  鏍锋湰閲忎粠 10 澧炲姞鍒?{sampleSize}锛屼及绠楃簿搴︿笉鏂彁楂?
                </div>
              </div>
            </div>

            {/* Figure Explanations */}
            <div className="bg-pink-50 rounded-lg p-4">
              <div className="font-bold text-pink-700 mb-3 text-sm">馃搳 鍥?鍜屽浘5璇存槑</div>
              <div className="text-xs text-pink-600 space-y-2">
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-blue-700 mb-2">鍥?锛氬崟娆′及绠楋紙n=500锛?/div>
                    <div className="text-[10px]">
                      鈥?姝ｆ柟褰?[-1, 1] 脳 [-1, 1]<br/>
                      鈥?鍗曚綅鍦嗭細x虏 + y虏 鈮?1<br/>
                      鈥?钃濊壊鐐癸細鍦嗗唴<br/>
                      鈥?绾㈣壊鐐癸細鍦嗗<br/>
                      鈥?涓€娆￠殢鏈烘暟鏁伴噺涓?00
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-purple-700 mb-2">鍥?锛氭敹鏁涙洸绾?/div>
                    <div className="text-[10px]">
                      鈥?妯酱锛氭牱鏈暟閲忥紙瀵规暟鍧愭爣锛?br/>
                      鈥?绾佃酱锛毾€浼扮畻鍊?br/>
                      鈥?浠?0鲁鍒?0鈦?br/>
                      鈥?闅忔満鏁伴噺鈫?鈫?绮惧害鈫?br/>
                      鈥?閫愭笎鏀舵暃鍒跋€ 鈮?3.14159
                    </div>
                  </div>
                </div>

                <div className="bg-pink-100 rounded p-3">
                  <div className="font-bold text-pink-700 mb-2">鍏抽敭瑙傚療</div>
                  <div className="text-[10px]">
                    鍥?浣跨敤瀵规暟鍧愭爣锛坢atplotlib.pyplot.semilogx()锛夛紝<br/>
                    娓呮灞曠ず锛氫笉鏂澶ч殢鏈烘暟鏁伴噺锛屽渾鍛ㄧ巼浼扮畻绮剧‘搴︿笉鏂彁楂樸€?
                  </div>
                </div>
              </div>
            </div>

            {/* Sample Points Preview */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">馃敘 鍓?0涓牱鏈ず渚?/div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">搴忓彿</th>
                      <th className="px-2 py-1 text-right">x</th>
                      <th className="px-2 py-1 text-right">y</th>
                      <th className="px-2 py-1 text-right">璺濈</th>
                      <th className="px-2 py-1 text-center">浣嶇疆</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {samples.slice(0, 10).map((sample, idx) => {
                      const dist = Math.sqrt(sample.x * sample.x + sample.y * sample.y);
                      return (
                        <tr key={idx} className="border-t border-slate-200">
                          <td className="px-2 py-1">{idx + 1}</td>
                          <td className="px-2 py-1 text-right">{sample.x.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{sample.y.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{dist.toFixed(3)}</td>
                          <td className={`px-2 py-1 text-center ${sample.inside ? 'text-blue-600' : 'text-red-600'}`}>
                            {sample.inside ? '鍦嗗唴 (钃?' : '鍦嗗 (绾?'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鍑犱綍鍏崇郴</strong> 鈥?鍦嗛潰绉?姝ｆ柟褰㈤潰绉?= 蟺/4</li>
          <li><strong>鐐圭殑鍒ゆ柇</strong> 鈥?鈭?x虏 + y虏) 鈮?1 纭畾鐐瑰湪鍗曚綅鍦嗗唴</li>
          <li><strong>浼扮畻鍏紡</strong> 鈥?蟺 鈮?4 脳 (鍦嗗唴鐐规暟 / 鎬荤偣鏁?</li>
          <li><strong>鏀舵暃鎬?/strong> 鈥?鏍锋湰閲忚秺澶э紝浼扮畻瓒婂噯纭紙鍥?锛?/li>
          <li><strong>缁忓吀搴旂敤</strong> 鈥?蟺浼扮畻鏄挋鐗瑰崱娲涙柟娉曠殑缁忓吀妗堜緥</li>
          <li><strong>浠ｇ爜鏂囦欢</strong> 鈥?Bk5_Ch15_04.py 鍒╃敤钂欑壒鍗℃礇妯℃嫙浼扮畻鍦嗗懆鐜?/li>
        </ul>
      </div>
    </div>
  );
}
