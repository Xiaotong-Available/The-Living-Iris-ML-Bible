'use client';
import { useState, useEffect } from 'react';

export default function AcceptRejectSamplingPlay() {
  const [sampleSize, setSampleSize] = useState(2000);
  const [samples, setSamples] = useState<{x: number, y: number, accepted: boolean}[]>([]);
  
  // Target distribution: a custom PDF similar to Figure 10
  // Using a mixture of two normal distributions
  const targetPDF = (x: number) => {
    const pdf1 = Math.exp(-0.5 * Math.pow((x + 1.5) / 0.8, 2)) / (0.8 * Math.sqrt(2 * Math.PI));
    const pdf2 = Math.exp(-0.5 * Math.pow((x - 1) / 1.2, 2)) / (1.2 * Math.sqrt(2 * Math.PI));
    return 0.6 * pdf1 + 0.4 * pdf2;
  };
  
  // Find maximum of target PDF for visualization
  const maxPDF = 0.5; // Approximate maximum
  
  // Proposal distribution: uniform over [-4, 4]
  const xMin = -4;
  const xMax = 4;
  
  // Generate samples using accept-reject method
  const generateSamples = () => {
    const newSamples: {x: number, y: number, accepted: boolean}[] = [];
    
    for (let i = 0; i < sampleSize; i++) {
      // Generate uniform random x in [xMin, xMax]
      const x = xMin + Math.random() * (xMax - xMin);
      // Generate uniform random y in [0, maxPDF]
      const y = Math.random() * maxPDF;
      
      // Accept if y <= f(x)
      const fx = targetPDF(x);
      const accepted = y <= fx;
      
      newSamples.push({ x, y, accepted });
    }
    
    setSamples(newSamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [sampleSize]);
  
  const acceptedSamples = samples.filter(s => s.accepted);
  const rejectedSamples = samples.filter(s => !s.accepted);
  const acceptanceRate = (acceptedSamples.length / samples.length) * 100;

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          鉁傦笍 鎺ュ彈-鎷掔粷鎶芥牱娉?
        </h3>
        <p className="text-sm text-slate-500">Accept-Reject Sampling Method</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏍锋湰鏁伴噺</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                n = {sampleSize.toLocaleString()}
              </label>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-2 gap-2">
                {[1000, 2000, 3000, 5000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      sampleSize === size
                        ? 'bg-teal-500 text-white font-semibold'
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
            className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-teal-600 hover:to-cyan-600 transition"
          >
            馃攧 閲嶆柊鎶芥牱
          </button>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>杈呭姪鍒嗗竷锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                Uniform[-4, 4] 脳 [0, 0.5]
              </div>
            </div>
          </div>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>鎺ュ彈鐜囷細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center text-lg">
                {acceptanceRate.toFixed(1)}%
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Method Overview */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">鏂规硶姒傝堪</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-blue-600 space-y-2">
                  <p>
                    闅忔満鍙橀噺X鐨勬鐜囧瘑搴﹀嚱鏁颁负 f_X(x)锛屼絾鏄?f_X(x) <strong>涓嶅彲浠ョ洿鎺ユ娊鏍?/strong>銆?br/>
                    鎴戜滑鍙互閲囩敤<strong>鎺ュ彈-鎷掔粷鎶芥牱娉?/strong>銆?
                  </p>
                  <div className="bg-blue-50 rounded p-3 mt-2">
                    <strong>閫傜敤鍦烘櫙锛?/strong><br/>
                    姒傜巼瀵嗗害鍑芥暟澶嶆潅銆佷笉鑳界洿鎺ユ娊鏍风殑鎯呭喌
                  </div>
                </div>
              </div>
            </div>

            {/* Basic Idea */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">鍩烘湰鎬濇兂</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-purple-600 space-y-3">
                  <div className="bg-purple-50 rounded p-3">
                    <strong>1. 鐢熸垚杈呭姪鍒嗗竷</strong><br/>
                    <p className="text-xs mt-1">
                      鐢熸垚涓€涓?strong>杈呭姪鍒嗗竷</strong> (proposal distribution)锛?br/>
                      骞跺埄鐢ㄨ繖涓垎甯冩潵鐢熸垚闅忔満鏁般€?
                    </p>
                  </div>

                  <div className="bg-pink-50 rounded p-3">
                    <strong>2. 璁＄畻鎺ュ彈鐜?/strong><br/>
                    <p className="text-xs mt-1">
                      璁＄畻鐩爣姒傜巼鍒嗗竷鍦ㄨ鐐瑰鐨勬鐜囧瘑搴︼紝<br/>
                      骞跺皢鍏堕櫎浠ヨ緟鍔╁垎甯冨湪璇ョ偣澶勭殑姒傜巼瀵嗗害锛?br/>
                      寰楀埌<strong>鎺ュ彈鐜?/strong> (acceptance ratio)銆?
                    </p>
                  </div>

                  <div className="bg-purple-50 rounded p-3">
                    <strong>3. 鍒ゆ柇鎺ュ彈鎴栨嫆缁?/strong><br/>
                    <p className="text-xs mt-1">
                      闅忔満鐢熸垚涓€涓粙浜?鍜?涔嬮棿鐨勫潎鍖€鍒嗗竷鐨勯殢鏈烘暟锛?br/>
                      濡傛灉杩欎釜闅忔満鏁板皬浜庢帴鍙楃巼锛屽垯<strong>鎺ュ彈</strong>杩欎釜鏍锋湰锛?br/>
                      鍚﹀垯<strong>鎷掔粷</strong>銆傞噸澶嶆杩囩▼锛岀洿鍒扮敓鎴愯冻澶熷鐨勬牱鏈€?
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Figure 10-13 Explanation */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">鍥?0-13锛氬彲瑙嗗寲杩囩▼</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-blue-600 mb-2 text-xs">鍥?0. 鐩爣姒傜巼瀵嗗害鍑芥暟</div>
                  <div className="text-xs text-blue-600">
                    <div className="bg-blue-50 rounded p-2">
                      缁欏畾闅忔満鍙橀噺X鐨勬鐜囧瘑搴﹀嚱鏁?f_X(x)銆?br/>
                      鏄剧劧娌℃湁"鐜版垚"鐨勯殢鏈烘暟鍙戠敓鍣ㄨ兘澶熺洿鎺ョ敓鎴愭弧瓒?f_X(x) 鐨勯殢鏈烘暟銆?
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-600 mb-2 text-xs">鍥?1. 鐢熸垚杩炵画鍧囧寑鍒嗗竷闅忔満鏁?/div>
                  <div className="text-xs text-purple-600">
                    <div className="bg-purple-50 rounded p-2">
                      棣栧厛鐢熸垚杩炵画鍧囧寑鍒嗗竷闅忔満鏁般€?br/>
                      鍦ㄧ煩褰㈠尯鍩?[x_min, x_max] 脳 [0, y_max] 鍐呭潎鍖€閲囨牱銆?
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-green-600 mb-2 text-xs">鍥?2. "鍓"杩炵画鍧囧寑鍒嗗竷闅忔満鏁?/div>
                  <div className="text-xs text-green-600">
                    <div className="bg-green-50 rounded p-2">
                      绠€鍗曟潵璇达紝鎺ュ彈-鎷掔粷鎶芥牱娉曞氨鏄湪鍥?1涓?strong>"鍓"</strong>寰楀埌褰技鍥?0鐨勯儴鍒嗭紝<br/>
                      骞?strong>"鎺ュ彈"</strong>杩欎簺闅忔満鏁般€?
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-teal-600 mb-2 text-xs">鍥?3. "鎺ュ彈" vs "鎷掔粷"閮ㄥ垎闅忔満鏁?/div>
                  <div className="text-xs text-teal-600">
                    <div className="bg-teal-50 rounded p-2">
                      鐢ㄧ洿鏂瑰浘鍙鍖?鎷掔粷"鍜?鎺ュ彈"閮ㄥ垎鐨勯殢鏈烘暟銆?br/>
                      娴呰摑鑹查儴鍒嗙煩褰㈡瀯鎴愬舰鐘跺舰浼煎浘10涓殑 f_X(x)銆?
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulation Results */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">鎶芥牱缁撴灉缁熻</div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-amber-600">鎬绘牱鏈暟</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                  <div className="bg-green-50 rounded p-2 text-center border-2 border-green-400">
                    <div className="text-xs text-green-600">鎺ュ彈鏍锋湰</div>
                    <div className="font-mono text-lg text-green-700">{acceptedSamples.length.toLocaleString()}</div>
                    <div className="text-[10px] text-green-500">娴呰摑鑹?/div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-center border-2 border-red-400">
                    <div className="text-xs text-red-600">鎷掔粷鏍锋湰</div>
                    <div className="font-mono text-lg text-red-700">{rejectedSamples.length.toLocaleString()}</div>
                    <div className="text-[10px] text-red-500">娣辫壊</div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-4 border-2 border-amber-400">
                  <div className="text-xs text-amber-700 mb-1 text-center">鎺ュ彈鐜囷細</div>
                  <div className="font-mono text-center text-3xl font-bold text-amber-800">
                    {acceptanceRate.toFixed(2)}%
                  </div>
                  <div className="text-xs text-center mt-2">
                    = {acceptedSamples.length} / {sampleSize} 脳 100%
                  </div>
                </div>
              </div>
            </div>

            {/* Advantages and Disadvantages */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 border-2 border-indigo-300">
              <div className="font-bold text-indigo-700 mb-3 text-sm">浼樼偣涓庣己鐐?/div>
              
              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-green-600 mb-2 text-xs">鉁?浼樼偣</div>
                  <div className="text-xs text-green-700 space-y-1">
                    <div className="bg-green-50 rounded p-2">
                      鈥?<strong>绠€鍗曟槗鐢?/strong><br/>
                      绠楁硶鍘熺悊鐩磋锛屽鏄撶悊瑙ｅ拰瀹炵幇
                    </div>
                    <div className="bg-green-50 rounded p-2">
                      鈥?<strong>閫傜敤鑼冨洿骞?/strong><br/>
                      鍙互搴旂敤浜庡悇绉嶄笉鍚岀殑姒傜巼鍒嗗竷
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-red-600 mb-2 text-xs">鉁?缂虹偣</div>
                  <div className="text-xs text-red-700 space-y-1">
                    <div className="bg-red-50 rounded p-2">
                      鈥?<strong>鏁堢巼鍙兘杈冧綆</strong><br/>
                      闇€瑕佽繘琛屾帴鍙楀拰鎷掔粷鐨勫垽鏂?
                    </div>
                    <div className="bg-red-50 rounded p-2">
                      鈥?<strong>杈呭姪鍒嗗竷閫夋嫨閲嶈</strong><br/>
                      瀵规牱鏈敓鎴愮殑鏁堢巼鍜岀簿搴﹀奖鍝嶅ぇ
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sample Visualization Description */}
            <div className="bg-cyan-50 rounded-lg p-4">
              <div className="font-bold text-cyan-700 mb-3 text-sm">馃搳 鍙鍖栬鏄?/div>
              <div className="text-xs text-cyan-600 space-y-2">
                <div className="grid md:grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <strong className="text-green-600">鎺ュ彈鐨勬牱鏈紙缁胯壊锛夛細</strong><br/>
                    鐐瑰湪鐩爣PDF鏇茬嚎涓嬫柟锛寉 鈮?f_X(x)
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong className="text-red-600">鎷掔粷鐨勬牱鏈紙绾㈣壊锛夛細</strong><br/>
                    鐐瑰湪鐩爣PDF鏇茬嚎涓婃柟锛寉 > f_X(x)
                  </div>
                </div>
                <div className="bg-cyan-100 rounded p-3 mt-2">
                  <strong>瑙傚療锛?/strong><br/>
                  鎺ュ彈鐨勬牱鏈湪x杞翠笂鐨勫垎甯冧細閫愭笎閫艰繎鐩爣姒傜巼瀵嗗害鍑芥暟 f_X(x)銆?br/>
                  鍥?3鐨勭洿鏂瑰浘娴呰摑鑹查儴鍒嗗舰鐘朵細褰技鍥?0鐨勭洰鏍嘝DF銆?
                </div>
              </div>
            </div>

            {/* Sample Data */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">馃敘 鍓?0涓牱鏈ず渚?/div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">搴忓彿</th>
                      <th className="px-2 py-1 text-right">x</th>
                      <th className="px-2 py-1 text-right">y</th>
                      <th className="px-2 py-1 text-right">f_X(x)</th>
                      <th className="px-2 py-1 text-center">鍒ゆ柇</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {samples.slice(0, 10).map((sample, idx) => {
                      const fx = targetPDF(sample.x);
                      return (
                        <tr key={idx} className="border-t border-slate-200">
                          <td className="px-2 py-1">{idx + 1}</td>
                          <td className="px-2 py-1 text-right">{sample.x.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{sample.y.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{fx.toFixed(3)}</td>
                          <td className={`px-2 py-1 text-center ${sample.accepted ? 'text-green-600' : 'text-red-600'}`}>
                            {sample.accepted ? '鉁?鎺ュ彈' : '鉁?鎷掔粷'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Future Reference */}
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="font-bold text-purple-700 mb-2 text-sm">馃摉 鍚庣画搴旂敤</div>
              <div className="text-xs text-purple-600">
                鎴戜滑灏嗗湪鏈功<strong>绗?2绔?/strong>鐢ㄥ埌鎺ュ彈-鎷掔粷鎶芥牱娉曘€?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>闂鍦烘櫙</strong> 鈥?鐩爣PDF澶嶆潅锛屾棤娉曠洿鎺ユ娊鏍?/li>
          <li><strong>杈呭姪鍒嗗竷</strong> 鈥?鐢熸垚鏄撲簬閲囨牱鐨勫潎鍖€鍒嗗竷</li>
          <li><strong>鍓鎬濇兂</strong> 鈥?浠庡潎鍖€鍒嗗竷涓?鍓"鍑虹洰鏍囧垎甯?/li>
          <li><strong>鎺ュ彈鏉′欢</strong> 鈥?y 鈮?f_X(x)鍒欐帴鍙楋紝鍚﹀垯鎷掔粷</li>
          <li><strong>鏁堢巼鑰冮噺</strong> 鈥?鎺ュ彈鐜囪秺楂橈紝鏁堢巼瓒婇珮</li>
          <li><strong>鍥惧舰鐩磋</strong> 鈥?鍥?0-13瀹屾暣灞曠ず浜嗘暣涓繃绋?/li>
        </ul>
      </div>
    </div>
  );
}
