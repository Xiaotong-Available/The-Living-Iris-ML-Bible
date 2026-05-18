'use client';
import { useState, useEffect } from 'react';

export default function EstimateVolumePlay() {
  const [sampleSize, setSampleSize] = useState(5000);
  const [samples, setSamples] = useState<{x: number, y: number, z: number, below: boolean}[]>([]);
  
  // Surface function: z = 2 - x虏 - y虏
  const surfaceZ = (x: number, y: number) => 2 - x * x - y * y;
  
  // Bounds
  const xMin = -1, xMax = 1;
  const yMin = -1, yMax = 1;
  const zMin = 0, zMax = 2;
  const cubeVolume = (xMax - xMin) * (yMax - yMin) * (zMax - zMin); // 2 * 2 * 2 = 8
  
  // Generate random samples
  const generateSamples = () => {
    const newSamples: {x: number, y: number, z: number, below: boolean}[] = [];
    
    for (let i = 0; i < sampleSize; i++) {
      const x = xMin + Math.random() * (xMax - xMin);
      const y = yMin + Math.random() * (yMax - yMin);
      const z = zMin + Math.random() * (zMax - zMin);
      const surfaceHeight = surfaceZ(x, y);
      const below = z <= surfaceHeight;
      
      newSamples.push({ x, y, z, below });
    }
    
    setSamples(newSamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [sampleSize]);
  
  // Count points below surface
  const countBelow = samples.filter(s => s.below).length;
  const estimatedVolume = cubeVolume * (countBelow / sampleSize);
  
  // Calculate true volume using numerical integration
  const calculateTrueVolume = () => {
    // Double integral: 鈭埆 (2 - x虏 - y虏) dx dy from -1 to 1
    const n = 100;
    const dx = (xMax - xMin) / n;
    const dy = (yMax - yMin) / n;
    let sum = 0;
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = xMin + (i + 0.5) * dx;
        const y = yMin + (j + 0.5) * dy;
        const height = surfaceZ(x, y);
        if (height > 0) {
          sum += height;
        }
      }
    }
    
    return sum * dx * dy;
  };
  
  const trueVolume = calculateTrueVolume();
  const error = Math.abs(estimatedVolume - trueVolume);
  const errorPercent = (error / trueVolume) * 100;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幉 钂欑壒鍗℃礇浼扮畻3D浣撶Н
        </h3>
        <p className="text-sm text-slate-500">Monte Carlo 3D Volume Estimation</p>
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
                {[1000, 5000, 8000, 10000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      sampleSize === size
                        ? 'bg-indigo-500 text-white font-semibold'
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
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-600 transition"
          >
            馃攧 閲嶆柊鐢熸垚
          </button>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>绌洪棿鑼冨洿锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                x 鈭?[-1, 1]<br/>
                y 鈭?[-1, 1]<br/>
                z 鈭?[0, 2]
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>绔嬫柟浣撲綋绉細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center text-lg">
                {cubeVolume}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Surface Equation */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">浜屾鏇查潰瑙ｆ瀽寮忥紙鍏紡6锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono text-lg mb-2">
                  z = 2 - x虏 - y虏
                </div>
                <div className="text-xs text-center text-slate-500">
                  杩欐槸涓€涓紑鍙ｅ悜涓嬬殑鎶涚墿闈?
                </div>
              </div>
            </div>

            {/* Double Integral */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">鍙岄噸瀹氱Н鍒嗭紙鍏紡7锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono space-y-2">
                  <div className="text-lg">
                    鈭倠鈧伮?鈭倠鈧伮?(2 - x虏 - y虏) dx dy
                  </div>
                  <div className="text-sm text-slate-600">
                    璁＄畻鏇查潰涓?z = 0 骞抽潰涔嬮棿鐨勪綋绉?
                  </div>
                </div>
              </div>
            </div>

            {/* Monte Carlo Method */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">钂欑壒鍗℃礇鏂规硶锛堝浘3锛?/div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-green-600 space-y-2">
                    <p><strong>姝ラ锛?/strong></p>
                    <div className="bg-green-50 rounded p-2">
                      1. 鍦ㄧ珛鏂逛綋绌洪棿 [-1,1] 脳 [-1,1] 脳 [0,2] 鍐呴殢鏈虹敓鎴愮偣<br/>
                      2. 瀵规瘡涓偣 (x, y, z)锛岃绠楁洸闈㈤珮搴?z_surface = 2 - x虏 - y虏<br/>
                      3. 鍒ゆ柇 z 鈮?z_surface锛堢偣鍦ㄦ洸闈笅鏂癸級<br/>
                      4. 缁熻鏇查潰涓嬫柟鐐圭殑姣斾緥<br/>
                      5. 鐢ㄦ瘮渚嬩箻浠ョ珛鏂逛綋浣撶Н寰楀埌浣撶Н浼拌
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-green-600">绔嬫柟浣撲綋绉?/div>
                    <div className="font-mono text-lg">{cubeVolume}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-green-600">鏍锋湰鎬绘暟</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-green-600">姣斾緥</div>
                    <div className="font-mono text-lg">{(countBelow / sampleSize).toFixed(4)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-blue-50 rounded p-2 text-center border-2 border-blue-400">
                    <div className="text-xs text-blue-600">鏇查潰涓嬫柟</div>
                    <div className="font-mono text-lg text-blue-700">{countBelow.toLocaleString()}</div>
                    <div className="text-[10px] text-blue-500">钃濊壊鐐?/div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-center border-2 border-red-400">
                    <div className="text-xs text-red-600">鏇查潰涓婃柟</div>
                    <div className="font-mono text-lg text-red-700">{(sampleSize - countBelow).toLocaleString()}</div>
                    <div className="text-[10px] text-red-500">绾㈣壊鐐?/div>
                  </div>
                </div>
              </div>
            </div>

            {/* Estimation Result */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">浣撶Н浼扮畻缁撴灉</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-center font-mono space-y-2">
                    <div className="text-xs text-amber-600">
                      V 鈮?绔嬫柟浣撲綋绉?脳 (鏇查潰涓嬫柟鐐规暟 / 鎬荤偣鏁?
                    </div>
                    <div className="text-lg">
                      V 鈮?{cubeVolume} 脳 ({countBelow} / {sampleSize})
                    </div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-4 border-2 border-amber-400">
                  <div className="text-xs text-amber-700 mb-1 text-center">钂欑壒鍗℃礇浼扮畻浣撶Н锛?/div>
                  <div className="font-mono text-center text-3xl font-bold text-amber-800">
                    V 鈮?{estimatedVolume.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">绮惧害鍒嗘瀽</div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-green-50 rounded p-3 text-center">
                  <div className="text-xs text-green-600 mb-1">钂欑壒鍗℃礇浼扮畻</div>
                  <div className="font-mono text-lg">{estimatedVolume.toFixed(4)}</div>
                </div>
                <div className="bg-blue-50 rounded p-3 text-center">
                  <div className="text-xs text-blue-600 mb-1">鏁板€肩Н鍒嗭紙鐪熷€硷級</div>
                  <div className="font-mono text-lg">{trueVolume.toFixed(4)}</div>
                </div>
                <div className="bg-red-50 rounded p-3 text-center">
                  <div className="text-xs text-red-600 mb-1">璇樊</div>
                  <div className="font-mono text-lg">{error.toFixed(4)}</div>
                  <div className="text-[10px] text-red-500">({errorPercent.toFixed(2)}%)</div>
                </div>
              </div>

              <div className="mt-3 bg-purple-50 rounded p-3 text-xs text-purple-600">
                馃挕 鍥?(b)涓及绠椾綋绉害涓?5.3712锛屾帴杩戠湡瀹炲€?
              </div>
            </div>

            {/* Figure 3 Explanation */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-3 text-sm">馃搳 鍥?璇存槑</div>
              <div className="text-xs text-indigo-600 space-y-2">
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-indigo-700 mb-2">鍥?(a)锛氫簩娆℃洸闈?/div>
                    <div className="text-[10px]">
                      鈥?鏄剧ず鏇查潰 z = 2 - x虏 - y虏<br/>
                      鈥?x, y 鑼冨洿锛歔-1, 1]<br/>
                      鈥?钃濊壊骞抽潰锛歾 = 0<br/>
                      鈥?鐩爣锛氳绠椾腑闂翠綋绉?
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-pink-700 mb-2">鍥?(b)锛氶殢鏈虹偣鍒嗗竷</div>
                    <div className="text-[10px]">
                      鈥?钃濊壊鐐癸細鏇查潰涓嬫柟<br/>
                      鈥?绾㈣壊鐐癸細鏇查潰涓婃柟<br/>
                      鈥?鍧囧寑鍒嗗竷鍦ㄧ珛鏂逛綋鍐?br/>
                      鈥?浼扮畻浣撶Н 鈮?5.3712
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-100 rounded p-3">
                  <div className="font-bold text-indigo-700 mb-2">绌洪棿璁剧疆</div>
                  <div className="text-[10px]">
                    褰?x 鍜?y 鍧囧湪 [-1, 1] 鑼冨洿鍐呮椂锛?br/>
                    鐢ㄨ挋鐗瑰崱娲涙ā鎷熶及绠楀浘3(a)鏇查潰鍜?z = 0 骞抽潰锛堣摑鑹诧級鏋勯€犵殑绌洪棿浣撶Н銆?br/>
                    鏁翠釜绔嬫柟浣撶┖闂翠綋绉负 8锛屽湪杩欎釜绌洪棿鍧囧寑浜х敓澶ч噺闅忔満鐐癸紙濡?000涓級銆?
                  </div>
                </div>

                <div className="bg-purple-100 rounded p-3">
                  <div className="font-bold text-purple-700 mb-2">鏂规硶瀵规瘮</div>
                  <div className="text-[10px]">
                    绫讳技涓婁竴鑺傦紙15.3浼扮畻绉垎锛夛紝<br/>
                    鏍规嵁闅忔満鐐圭殑姣斾緥锛屽彲浠ヤ及绠楀叕寮?7)鐨勫弻閲嶅畾绉垎銆?br/>
                    <strong>鍖哄埆锛?/strong>浠?D绉垎鎵╁睍鍒?D浣撶Н浼扮畻锛?
                  </div>
                </div>
              </div>
            </div>

            {/* Sample Details */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">馃敘 鍓?0涓牱鏈ず渚?/div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">搴忓彿</th>
                      <th className="px-2 py-1 text-right">x</th>
                      <th className="px-2 py-1 text-right">y</th>
                      <th className="px-2 py-1 text-right">z</th>
                      <th className="px-2 py-1 text-right">z_surface</th>
                      <th className="px-2 py-1 text-center">浣嶇疆</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {samples.slice(0, 10).map((sample, idx) => {
                      const zSurf = surfaceZ(sample.x, sample.y);
                      return (
                        <tr key={idx} className="border-t border-slate-200">
                          <td className="px-2 py-1">{idx + 1}</td>
                          <td className="px-2 py-1 text-right">{sample.x.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{sample.y.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{sample.z.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{zSurf.toFixed(3)}</td>
                          <td className={`px-2 py-1 text-center ${sample.below ? 'text-blue-600' : 'text-red-600'}`}>
                            {sample.below ? '涓嬫柟 (钃?' : '涓婃柟 (绾?'}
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
          <li><strong>3D鎵╁睍</strong> 鈥?浠?D绉垎鎵╁睍鍒?D浣撶Н浼扮畻</li>
          <li><strong>鍙岄噸绉垎</strong> 鈥?鈭?2 - x虏 - y虏) dx dy 琛ㄧず浣撶Н</li>
          <li><strong>绔嬫柟浣撴瀹?/strong> 鈥?闇€瑕佺‘瀹氬寘鍚洸闈㈢殑绔嬫柟浣撶┖闂?/li>
          <li><strong>鐐圭殑鍒ゆ柇</strong> 鈥?z 鈮?2 - x虏 - y虏 纭畾鐐瑰湪鏇查潰涓嬫柟</li>
          <li><strong>姣斾緥浼扮畻</strong> 鈥?浣撶Н 鈮?绔嬫柟浣撲綋绉?脳 涓嬫柟鐐规瘮渚?/li>
          <li><strong>浠ｇ爜鏂囦欢</strong> 鈥?Bk5_Ch15_03.py 浼扮畻鏈妭浣撶Н</li>
        </ul>
      </div>
    </div>
  );
}
