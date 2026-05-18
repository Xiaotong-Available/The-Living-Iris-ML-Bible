'use client';
import { useState, useEffect } from 'react';

export default function EstimateSqrtPlay() {
  const [sampleSize, setSampleSize] = useState(1000);
  const [samples, setSamples] = useState<number[]>([]);
  const [squaredSamples, setSquaredSamples] = useState<number[]>([]);
  
  const trueSqrt2 = Math.sqrt(2);
  
  // Generate random samples
  const generateSamples = () => {
    const newSamples: number[] = [];
    const newSquaredSamples: number[] = [];
    
    for (let i = 0; i < sampleSize; i++) {
      const sample = Math.random() * 2; // [0, 2)
      newSamples.push(sample);
      newSquaredSamples.push(sample * sample);
    }
    
    setSamples(newSamples);
    setSquaredSamples(newSquaredSamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [sampleSize]);
  
  // Count samples less than sqrt(2)
  const countLessThanSqrt2 = samples.filter(x => x < trueSqrt2).length;
  const countSquaredLessThan2 = squaredSamples.filter(x => x < 2).length;
  
  // Estimate sqrt(2) using direct method
  const estimateDirect = 2 * (countLessThanSqrt2 / sampleSize);
  
  // Estimate sqrt(2) using square trick
  const estimateSquare = Math.sqrt(2 * (countSquaredLessThan2 / sampleSize));
  
  // Error calculation
  const errorDirect = Math.abs(estimateDirect - trueSqrt2);
  const errorSquare = Math.abs(estimateSquare - trueSqrt2);
  const errorPercentDirect = (errorDirect / trueSqrt2) * 100;
  const errorPercentSquare = (errorSquare / trueSqrt2) * 100;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幉 钂欑壒鍗℃礇浼扮畻鈭?
        </h3>
        <p className="text-sm text-slate-500">Monte Carlo Estimation of Square Root of 2</p>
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
                max="50000"
                step="100"
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-2 gap-2">
                {[1000, 5000, 10000, 50000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      sampleSize === size
                        ? 'bg-amber-500 text-white font-semibold'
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
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-amber-600 hover:to-orange-600 transition"
          >
            馃攧 閲嶆柊鐢熸垚
          </button>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>鐪熷疄鍊硷細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center text-lg">
                鈭? = {trueSqrt2.toFixed(6)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Method 1: Direct (needs sqrt(2) known) */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">鏂规硶1锛氱洿鎺ヤ及绠楋紙鐞嗚鏂规硶锛岄渶瑕佸凡鐭モ垰2锛?/div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-blue-600 mb-2">
                    <strong>鍘熺悊锛?/strong>鍦╗0, 2]鑼冨洿鍐呯敓鎴愰殢鏈烘暟锛岀粺璁″皬浜庘垰2鐨勬瘮渚?
                  </div>
                  <div className="bg-blue-50 rounded p-2 font-mono text-xs">
                    姒傜巼 P(x < 鈭?) = 鈭? / 2<br/>
                    鈭? = 2 脳 P(x < 鈭?)
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-blue-600">鏍锋湰鎬绘暟</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-blue-600">x < 鈭?</div>
                    <div className="font-mono text-lg">{countLessThanSqrt2.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-blue-600">姣斾緥</div>
                    <div className="font-mono text-lg">{(countLessThanSqrt2/sampleSize).toFixed(4)}</div>
                  </div>
                </div>

                <div className="bg-blue-100 rounded p-3">
                  <div className="text-xs text-blue-700 mb-1">浼扮畻缁撴灉锛?/div>
                  <div className="font-mono text-center text-2xl font-bold">
                    鈭? 鈮?{estimateDirect.toFixed(6)}
                  </div>
                  <div className="text-xs text-center mt-2">
                    璇樊锛歿errorDirect.toFixed(6)} ({errorPercentDirect.toFixed(3)}%)
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-2 text-xs text-amber-700">
                  <strong>闂锛?/strong>杩欎釜鏂规硶闇€瑕佷簨鍏堢煡閬撯垰2鏉ュ垽鏂瓁鏄惁灏忎簬鈭?锛屽舰鎴愬惊鐜璇侊紒
                </div>
              </div>
            </div>

            {/* Method 2: Square Trick (practical method) */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">猸?鏂规硶2锛氬钩鏂规妧宸э紙瀹炵敤鏂规硶锛屽浘1鎵€绀猴級</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-purple-600 mb-2">
                    <strong>鏍稿績鎬濇兂锛?/strong>鐢变簬鈭?鏈煡锛岄噰鐢ㄥ钩鏂规妧宸ч伩鍏嶅惊鐜璇?
                  </div>
                  <div className="bg-purple-50 rounded p-3 font-mono text-xs space-y-1">
                    <div>鍦╗0, 2]鐢熸垚闅忔満鏁皒</div>
                    <div>璁＄畻x虏 = x 脳 x</div>
                    <div>缁熻x虏 < 2鐨勬瘮渚?/div>
                    <div className="text-purple-700 font-bold mt-2">
                      P(x虏 < 2) = P(x < 鈭?) = 鈭? / 2
                    </div>
                    <div className="text-purple-700 font-bold">
                      鈭? = 鈭歔2 脳 P(x虏 < 2)]
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-purple-600">鏍锋湰鎬绘暟</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-purple-600">x虏 < 2</div>
                    <div className="font-mono text-lg">{countSquaredLessThan2.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-purple-600">姣斾緥</div>
                    <div className="font-mono text-lg">{(countSquaredLessThan2/sampleSize).toFixed(4)}</div>
                  </div>
                </div>

                <div className="bg-purple-100 rounded p-3 border-2 border-purple-400">
                  <div className="text-xs text-purple-700 mb-1">浼扮畻缁撴灉锛?/div>
                  <div className="font-mono text-center text-2xl font-bold text-purple-700">
                    鈭? 鈮?{estimateSquare.toFixed(6)}
                  </div>
                  <div className="text-xs text-center mt-2">
                    璇樊锛歿errorSquare.toFixed(6)} ({errorPercentSquare.toFixed(3)}%)
                  </div>
                </div>

                <div className="bg-green-100 rounded p-2 text-xs text-green-700">
                  <strong>鉁?浼樺娍锛?/strong>涓嶉渶瑕佷簨鍏堢煡閬撯垰2锛佸彧闇€鍒ゆ柇x虏鏄惁灏忎簬2锛堝凡鐭ワ級銆?
                </div>
              </div>
            </div>

            {/* Visualization Explanation */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-3 text-sm">馃搳 鍥?瑙ｉ噴锛氬钩鏂规妧宸у彲瑙嗗寲</div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-indigo-600 space-y-2">
                    <div className="font-bold">鍘熷绌洪棿锛歺 鈭?[0, 2]</div>
                    <div className="bg-indigo-50 rounded p-2">
                      鍖洪棿闀垮害锛?<br/>
                      鐩爣鍖洪棿锛歔0, 鈭?]<br/>
                      鐩爣闀垮害锛氣垰2<br/>
                      姒傜巼锛氣垰2 / 2
                    </div>
                    <div className="text-red-600">
                      闂锛氣垰2鏈煡锛屾棤娉曞垽鏂?
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="text-xs text-indigo-600 space-y-2">
                    <div className="font-bold">骞虫柟绌洪棿锛歺虏 鈭?[0, 4]</div>
                    <div className="bg-purple-50 rounded p-2">
                      鍖洪棿闀垮害锛?锛堢悊璁猴級<br/>
                      瀹為檯鏈€澶э細2虏 = 4<br/>
                      鐩爣鍖洪棿锛歔0, 2]<br/>
                      鐩爣闀垮害锛?锛堝凡鐭ワ紒锛?
                    </div>
                    <div className="text-green-600 font-bold">
                      鉁?鍙互鍒ゆ柇x虏 < 2
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Convergence */}
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="font-bold text-slate-700 mb-3 text-sm">馃搱 鏀舵暃鎬у垎鏋?/div>
              <div className="text-xs text-slate-600 space-y-2">
                <div className="bg-white rounded p-3">
                  <strong>鏍锋湰閲忎笌绮惧害锛?/strong><br/>
                  闅忕潃鏍锋湰閲忓鍔狅紝浼扮畻鍊间細閫愭笎鏀舵暃鍒扮湡瀹炲€尖垰2 = 1.414214...
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <strong>褰撳墠鏍锋湰閲忥細</strong><br/>
                    {sampleSize.toLocaleString()}
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>浼扮畻绮惧害锛?/strong><br/>
                    {errorPercentSquare.toFixed(3)}% 璇樊
                  </div>
                </div>
                <div className="bg-blue-100 rounded p-2">
                  馃挕 灏濊瘯澧炲姞鏍锋湰閲忥紙濡?0000锛夛紝瑙傚療璇樊濡備綍鍑忓皬
                </div>
              </div>
            </div>

            {/* Sample Statistics */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">馃敘 鍓?0涓牱鏈ず渚?/div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">搴忓彿</th>
                      <th className="px-2 py-1 text-right">x</th>
                      <th className="px-2 py-1 text-right">x虏</th>
                      <th className="px-2 py-1 text-center">x < 鈭??</th>
                      <th className="px-2 py-1 text-center">x虏 < 2?</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {samples.slice(0, 10).map((x, idx) => (
                      <tr key={idx} className="border-t border-slate-200">
                        <td className="px-2 py-1">{idx + 1}</td>
                        <td className="px-2 py-1 text-right">{x.toFixed(4)}</td>
                        <td className="px-2 py-1 text-right">{squaredSamples[idx].toFixed(4)}</td>
                        <td className={`px-2 py-1 text-center ${x < trueSqrt2 ? 'text-green-600' : 'text-red-600'}`}>
                          {x < trueSqrt2 ? '鉁? : '鉁?}
                        </td>
                        <td className={`px-2 py-1 text-center ${squaredSamples[idx] < 2 ? 'text-green-600' : 'text-red-600'}`}>
                          {squaredSamples[idx] < 2 ? '鉁? : '鉁?}
                        </td>
                      </tr>
                    ))}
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
          <li><strong>骞虫柟鎶€宸?/strong> 鈥?閫氳繃x虏鍙樻崲锛屽皢鏈煡鍊尖垰2杞寲涓哄凡鐭ュ€?</li>
          <li><strong>姒傜巼绛変环</strong> 鈥?P(x < 鈭?) = P(x虏 < 2)锛屼袱涓簨浠舵鐜囩浉鍚?/li>
          <li><strong>钂欑壒鍗℃礇鏍稿績</strong> 鈥?鐢ㄩ鐜囦及璁℃鐜囷紝鏍锋湰閲忚秺澶ц秺鍑嗙‘</li>
          <li><strong>瀹炵敤鎬?/strong> 鈥?鏂规硶2涓嶉渶瑕侀鍏堢煡閬撶瓟妗堬紝鍙互鐪熸鐢ㄤ簬浼扮畻</li>
          <li><strong>浠ｇ爜鏂囦欢</strong> 鈥?Bk5_Ch15_01.py 瀹炵幇浜嗚繖涓及绠楄繃绋?/li>
        </ul>
      </div>
    </div>
  );
}
