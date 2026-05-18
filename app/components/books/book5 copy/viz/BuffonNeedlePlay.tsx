'use client';
import { useState, useEffect } from 'react';

export default function BuffonNeedlePlay() {
  const [needleCount, setNeedleCount] = useState(2000);
  const [needles, setNeedles] = useState<{x: number, theta: number, crosses: boolean}[]>([]);
  
  const needleLength = 1; // l
  const lineSpacing = 2;  // t
  const truePi = Math.PI;
  
  // Generate random needles
  const generateNeedles = () => {
    const newNeedles: {x: number, theta: number, crosses: boolean}[] = [];
    
    for (let i = 0; i < needleCount; i++) {
      // x: distance from center to nearest line [0, t/2]
      const x = Math.random() * (lineSpacing / 2);
      // theta: angle [0, 蟺/2]
      const theta = Math.random() * (Math.PI / 2);
      
      // Check if needle crosses a line
      // Condition: x <= (l/2) * sin(theta)
      const crosses = x <= (needleLength / 2) * Math.sin(theta);
      
      newNeedles.push({ x, theta, crosses });
    }
    
    setNeedles(newNeedles);
  };
  
  useEffect(() => {
    generateNeedles();
  }, [needleCount]);
  
  // Count crossing needles
  const crossCount = needles.filter(n => n.crosses).length;
  
  // Estimate Pi using formula (17): 蟺 鈮?2ln/(tc)
  const estimatedPi = crossCount > 0 ? (2 * needleLength * needleCount) / (lineSpacing * crossCount) : 0;
  
  // Theoretical crossing probability: Pr(cross) = 2l/(蟺t)
  const theoreticalProb = (2 * needleLength) / (truePi * lineSpacing);
  const observedProb = crossCount / needleCount;
  
  const error = Math.abs(estimatedPi - truePi);
  const errorPercent = (error / truePi) * 100;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搷 甯冧赴鎶曢拡浼扮畻蟺
        </h3>
        <p className="text-sm text-slate-500">Buffon's Needle Problem for Estimating Pi</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鎶曢拡鏁伴噺</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                n = {needleCount.toLocaleString()}
              </label>
              <input
                type="range"
                min="100"
                max="5000"
                step="100"
                value={needleCount}
                onChange={(e) => setNeedleCount(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-2 gap-2">
                {[500, 1000, 2000, 5000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setNeedleCount(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      needleCount === size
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
            onClick={generateNeedles}
            className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-amber-600 hover:to-yellow-600 transition"
          >
            馃攧 閲嶆柊鎶曢拡
          </button>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>鍙傛暟璁剧疆锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                閽堥暱搴?l = {needleLength}<br/>
                绾块棿璺?t = {lineSpacing}<br/>
                鐭拡锛歭 < t
              </div>
            </div>
          </div>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>鐪熷疄鍊硷細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center text-lg">
                蟺 = {truePi.toFixed(6)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Problem Description */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">甯冧赴鎶曢拡闂</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-blue-600 space-y-2">
                  <p>
                    <strong>鍗佸叓涓栫邯</strong>锛屾硶鍥藉崥鐗╁瀹?strong>甯冧赴</strong> (Comte de Buffon) 鎻愬嚭锛?
                  </p>
                  <div className="bg-blue-50 rounded p-3">
                    涓€涓敤骞宠涓旂瓑璺濇湪绾归摵鎴愮殑鍦版澘锛?br/>
                    闅忔剰鎶曟幏涓€鏀暱搴︽瘮鏈ㄧ汗闂磋窛鐣ュ皬鐨勯拡锛?br/>
                    姹傞拡鍜屽叾涓竴鏉℃湪绾圭浉浜ょ殑姒傜巼銆?
                  </div>
                </div>
              </div>
            </div>

            {/* Variables */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">闅忔満鍙橀噺锛堝浘6-7锛?/div>
              
              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-600 mb-2 text-xs">X锛氶拡涓績鍒版渶杩戝钩琛岀嚎璺濈</div>
                  <div className="text-xs text-purple-600">
                    <div className="bg-purple-50 rounded p-2">
                      鈥?鑼冨洿锛歔0, t/2] = [0, 1]<br/>
                      鈥?鍧囧寑鍒嗗竷<br/>
                      鈥?姒傜巼瀵嗗害锛歠_X(x) = 2/t
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-pink-600 mb-2 text-xs">螛锛氶拡涓庡钩琛岀嚎澶硅</div>
                  <div className="text-xs text-pink-600">
                    <div className="bg-pink-50 rounded p-2">
                      鈥?鑼冨洿锛歔0, 蟺/2]<br/>
                      鈥?鍧囧寑鍒嗗竷<br/>
                      鈥?姒傜巼瀵嗗害锛歠_螛(胃) = 2/蟺
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 bg-white rounded p-3">
                <div className="text-xs text-purple-600">
                  <strong>鐙珛鎬э細</strong>X 鍜?螛 鐩镐簰鐙珛锛岃仈鍚堟鐜囧瘑搴?= (2/t) 脳 (2/蟺)
                </div>
              </div>
            </div>

            {/* Crossing Condition */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">鐩镐氦鏉′欢</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-green-600 space-y-2">
                  <p>缁欏畾澶硅胃锛岄拡鍜屽钩琛岀嚎鐩镐氦鐨勬潯浠讹細</p>
                  <div className="bg-green-50 rounded p-3 font-mono text-center text-lg">
                    x 鈮?(l/2) 脳 sin(胃)
                  </div>
                  <div className="text-xs text-center mt-2">
                    閽堜腑蹇冭窛绂?鈮?閽堢鐐瑰埌涓績鐨勬姇褰辫窛绂?
                  </div>
                </div>
              </div>
            </div>

            {/* Probability Calculation */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 border-2 border-orange-300">
              <div className="font-bold text-orange-700 mb-3 text-sm">鐩镐氦姒傜巼锛堝叕寮?4锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-orange-600 space-y-2">
                  <p>鍙岄噸瀹氱Н鍒嗚绠楋細</p>
                  <div className="bg-orange-50 rounded p-3 space-y-2">
                    <div className="font-mono text-center">
                      Pr(cross) = 鈭個^(蟺/2) 鈭個^((l/2)sin(胃)) (2/t)(2/蟺) dx d胃
                    </div>
                    <div className="font-mono text-center text-lg font-bold text-orange-700">
                      = 2l / (蟺t)
                    </div>
                  </div>
                  <div className="text-xs text-center">
                    鏈緥涓細Pr(cross) = 2脳1/(蟺脳2) = 1/蟺 鈮?{theoreticalProb.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Pi Estimation Formula */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 border-2 border-indigo-300">
              <div className="font-bold text-indigo-700 mb-3 text-sm">蟺浼扮畻鍏紡锛堝叕寮?7锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-indigo-600 space-y-3">
                  <div>
                    <p className="mb-2">鍋囪鎶沶鏍归拡锛屽叾涓璫鏍瑰拰骞宠绾跨浉浜わ細</p>
                    <div className="bg-indigo-50 rounded p-2 font-mono text-xs text-center">
                      Pr(cross) 鈮?c / n
                    </div>
                  </div>
                  
                  <div>
                    <p className="mb-2">鑱旂珛鍏紡14鍜?5锛屾帹瀵煎緱鍒帮細</p>
                    <div className="bg-indigo-50 rounded p-3 font-mono text-center space-y-2">
                      <div>2l/(蟺t) 鈮?c/n</div>
                      <div className="text-xl font-bold text-indigo-700">
                        蟺 鈮?2ln / (tc)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulation Results */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">妯℃嫙缁撴灉锛堝浘8锛?/div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-amber-600">鎬绘姇閽堟暟 n</div>
                    <div className="font-mono text-lg">{needleCount.toLocaleString()}</div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-center border-2 border-red-400">
                    <div className="text-xs text-red-600">鐩镐氦鏁?c</div>
                    <div className="font-mono text-lg text-red-700">{crossCount.toLocaleString()}</div>
                    <div className="text-[10px] text-red-500">绾㈣壊閽?/div>
                  </div>
                  <div className="bg-blue-50 rounded p-2 text-center border-2 border-blue-400">
                    <div className="text-xs text-blue-600">涓嶇浉浜ゆ暟</div>
                    <div className="font-mono text-lg text-blue-700">{(needleCount - crossCount).toLocaleString()}</div>
                    <div className="text-[10px] text-blue-500">钃濊壊閽?/div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-2">
                  <div className="bg-white rounded p-3">
                    <div className="text-xs text-amber-600 mb-1">鐞嗚姒傜巼</div>
                    <div className="font-mono text-center text-lg">
                      {theoreticalProb.toFixed(4)}
                    </div>
                  </div>
                  <div className="bg-white rounded p-3">
                    <div className="text-xs text-amber-600 mb-1">瑙傛祴姒傜巼</div>
                    <div className="font-mono text-center text-lg">
                      {observedProb.toFixed(4)}
                    </div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-4 border-2 border-amber-400">
                  <div className="text-xs text-amber-700 mb-1 text-center">甯冧赴鎶曢拡浼扮畻蟺锛?/div>
                  <div className="font-mono text-center text-3xl font-bold text-amber-800">
                    蟺 鈮?{estimatedPi.toFixed(6)}
                  </div>
                  <div className="text-xs text-center mt-2">
                    = 2脳{needleLength}脳{needleCount} / ({lineSpacing}脳{crossCount})
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">绮惧害鍒嗘瀽</div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-amber-50 rounded p-3 text-center">
                  <div className="text-xs text-amber-600 mb-1">甯冧赴浼扮畻</div>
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

              <div className="mt-3 bg-blue-50 rounded p-3 text-xs text-blue-600">
                馃挕 鍥?绀轰緥锛氭姇鎺?000鏍归拡锛?12鏍圭浉浜わ紝l=1锛宼=2
              </div>
            </div>

            {/* Simplified Method */}
            <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg p-4 border-2 border-cyan-300">
              <div className="font-bold text-cyan-700 mb-3 text-sm">绠€鍖栨柟娉曪紙鍥?锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-cyan-600 space-y-2">
                  <p>
                    鍦?胃, x)绌洪棿鐨勯槾褰卞尯鍩熶骇鐢熷潎鍖€鍒嗗竷闅忔満鏁帮細
                  </p>
                  <div className="bg-cyan-50 rounded p-3">
                    鈥?胃 鈭?[0, 蟺/2]<br/>
                    鈥?x 鈭?[0, t/2]<br/>
                    鈥?钃濊壊鍖哄煙锛歺 鈮?(l/2)sin(胃)<br/>
                    鈥?闅忔満鐐硅惤鍏ヨ摑鑹插尯鍩?= 閽堢浉浜?br/>
                    鈥?钃濊壊鍖哄煙闈㈢Н / 鎬婚潰绉?= Pr(cross)
                  </div>
                  <div className="text-[10px] text-center mt-2">
                    浠ｇ爜鏂囦欢锛欱k5_Ch15_05.py 瀹屾垚绠€鍖栫増甯冧赴鎶曢拡钂欑壒鍗℃礇妯℃嫙璇曢獙
                  </div>
                </div>
              </div>
            </div>

            {/* Sample Data */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">馃敘 鍓?0鏍归拡绀轰緥</div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">搴忓彿</th>
                      <th className="px-2 py-1 text-right">x</th>
                      <th className="px-2 py-1 text-right">胃 (搴?</th>
                      <th className="px-2 py-1 text-right">(l/2)sin(胃)</th>
                      <th className="px-2 py-1 text-center">鏄惁鐩镐氦</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {needles.slice(0, 10).map((needle, idx) => {
                      const threshold = (needleLength / 2) * Math.sin(needle.theta);
                      return (
                        <tr key={idx} className="border-t border-slate-200">
                          <td className="px-2 py-1">{idx + 1}</td>
                          <td className="px-2 py-1 text-right">{needle.x.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{(needle.theta * 180 / Math.PI).toFixed(1)}掳</td>
                          <td className="px-2 py-1 text-right">{threshold.toFixed(3)}</td>
                          <td className={`px-2 py-1 text-center ${needle.crosses ? 'text-red-600' : 'text-blue-600'}`}>
                            {needle.crosses ? '鉁?绾㈣壊' : '鉁?钃濊壊'}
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
          <li><strong>缁忓吀闂</strong> 鈥?鍗佸叓涓栫邯甯冧赴鎻愬嚭鐨勬鐜囧嚑浣曢棶棰?/li>
          <li><strong>鐭拡鏉′欢</strong> 鈥?閽堥暱搴灏忎簬骞宠绾块棿璺漷锛堟湰渚嬶細l=1, t=2锛?/li>
          <li><strong>闅忔満鍙橀噺</strong> 鈥?X鈭圼0,t/2]鍧囧寑鍒嗗竷锛屛樷垐[0,蟺/2]鍧囧寑鍒嗗竷</li>
          <li><strong>鐩镐氦鏉′欢</strong> 鈥?x 鈮?(l/2)sin(胃)</li>
          <li><strong>鐩镐氦姒傜巼</strong> 鈥?Pr(cross) = 2l/(蟺t)</li>
          <li><strong>蟺浼扮畻鍏紡</strong> 鈥?蟺 鈮?2ln/(tc)</li>
          <li><strong>鍑犱綍浼橀泤</strong> 鈥?鐢ㄥ嚑浣曟鐜囦及绠椣€锛屾€濇兂宸у</li>
        </ul>
      </div>
    </div>
  );
}
