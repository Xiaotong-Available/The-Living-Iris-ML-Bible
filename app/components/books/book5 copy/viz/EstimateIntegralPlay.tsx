'use client';
import { useState, useEffect } from 'react';

export default function EstimateIntegralPlay() {
  const [sampleSize, setSampleSize] = useState(1000);
  const [samples, setSamples] = useState<{x: number, y: number, below: boolean}[]>([]);
  
  // Function f(x) = (x/2) * sin(x) + 8
  const f = (x: number) => (x / 2) * Math.sin(x) + 8;
  
  // Integration bounds
  const xMin = 2;
  const xMax = 10;
  const yMin = 0;
  const yMax = 12;
  const rectangleArea = (xMax - xMin) * (yMax - yMin); // 8 * 12 = 96
  
  // Generate random samples
  const generateSamples = () => {
    const newSamples: {x: number, y: number, below: boolean}[] = [];
    
    for (let i = 0; i < sampleSize; i++) {
      const x = xMin + Math.random() * (xMax - xMin);
      const y = yMin + Math.random() * (yMax - yMin);
      const fx = f(x);
      const below = y <= fx;
      
      newSamples.push({ x, y, below });
    }
    
    setSamples(newSamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [sampleSize]);
  
  // Count points below curve
  const countBelow = samples.filter(s => s.below).length;
  const estimatedArea = rectangleArea * (countBelow / sampleSize);
  
  // Calculate true integral using numerical integration (trapezoidal rule)
  const calculateTrueIntegral = () => {
    const n = 10000;
    const dx = (xMax - xMin) / n;
    let sum = (f(xMin) + f(xMax)) / 2;
    
    for (let i = 1; i < n; i++) {
      const x = xMin + i * dx;
      sum += f(x);
    }
    
    return sum * dx;
  };
  
  const trueIntegral = calculateTrueIntegral();
  const error = Math.abs(estimatedArea - trueIntegral);
  const errorPercent = (error / trueIntegral) * 100;

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 钂欑壒鍗℃礇浼扮畻绉垎
        </h3>
        <p className="text-sm text-slate-500">Monte Carlo Integration Estimation</p>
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
                {[100, 1000, 5000, 10000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      sampleSize === size
                        ? 'bg-green-500 text-white font-semibold'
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
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-600 transition"
          >
            馃攧 閲嶆柊鐢熸垚
          </button>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>绉垎鍖洪棿锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-center">
                [2, 10]
              </div>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>鍑芥暟鏈€澶у€硷細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center">
                y_max = 12
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Function Definition */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">鍑芥暟瀹氫箟锛堝叕寮?锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono text-lg mb-2">
                  f(x) = (x/2) 脳 sin(x) + 8
                </div>
                <div className="text-xs text-center text-slate-500">
                  鍦ㄥ尯闂?[2, 10] 涓婄殑瀹氱Н鍒?
                </div>
              </div>
            </div>

            {/* Integral Formula */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">瀹氱Н鍒嗭紙鍏紡4锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono space-y-2">
                  <div className="text-lg">
                    鈭倐鹿鈦?[(x/2) 脳 sin(x) + 8] dx
                  </div>
                  <div className="text-sm text-slate-600">
                    璁＄畻鍑芥暟鍦?[2, 10] 鍖洪棿鍐呮洸绾夸笅鐨勯潰绉?
                  </div>
                </div>
              </div>
            </div>

            {/* Monte Carlo Method */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">钂欑壒鍗℃礇鏂规硶锛堝浘2锛?/div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-green-600 space-y-2">
                    <p><strong>鍘熺悊锛?/strong></p>
                    <div className="bg-green-50 rounded p-2">
                      1. 鍦ㄩ暱鏂瑰舰鍖哄煙 [2, 10] 脳 [0, 12] 鍐呴殢鏈虹敓鎴愮偣<br/>
                      2. 鍒ゆ柇姣忎釜鐐规槸鍚﹀湪鏇茬嚎 f(x) 涓嬫柟<br/>
                      3. 缁熻鏇茬嚎涓嬫柟鐨勭偣鏁版瘮渚?br/>
                      4. 鐢ㄦ瘮渚嬩箻浠ラ暱鏂瑰舰闈㈢Н寰楀埌绉垎浼拌
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-green-600">闀挎柟褰㈤潰绉?/div>
                    <div className="font-mono text-lg">{rectangleArea}</div>
                    <div className="text-[10px] text-slate-500">8 脳 12</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-green-600">鏍锋湰鎬绘暟</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-blue-50 rounded p-2 text-center border-2 border-blue-400">
                    <div className="text-xs text-blue-600">鏇茬嚎涓嬫柟</div>
                    <div className="font-mono text-lg text-blue-700">{countBelow.toLocaleString()}</div>
                    <div className="text-[10px] text-blue-500">钃濊壊鐐?/div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-center border-2 border-red-400">
                    <div className="text-xs text-red-600">鏇茬嚎涓婃柟</div>
                    <div className="font-mono text-lg text-red-700">{(sampleSize - countBelow).toLocaleString()}</div>
                    <div className="text-[10px] text-red-500">绾㈣壊鐐?/div>
                  </div>
                </div>

                <div className="bg-green-100 rounded p-3">
                  <div className="text-xs text-green-700 mb-1">姣斾緥锛?/div>
                  <div className="font-mono text-center text-lg">
                    {(countBelow / sampleSize).toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Estimation Formula */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">浼扮畻鍏紡锛堝叕寮?锛?/div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-center font-mono space-y-2">
                    <div className="text-xs text-amber-600">
                      A 鈮?鐭╁舰闈㈢Н 脳 (鏇茬嚎涓嬫柟鐐规暟 / 鎬荤偣鏁?
                    </div>
                    <div className="text-lg">
                      A 鈮?{rectangleArea} 脳 ({countBelow} / {sampleSize})
                    </div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-4 border-2 border-amber-400">
                  <div className="text-xs text-amber-700 mb-1 text-center">钂欑壒鍗℃礇浼扮畻缁撴灉锛?/div>
                  <div className="font-mono text-center text-3xl font-bold text-amber-800">
                    A 鈮?{estimatedArea.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison with True Value */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">绮惧害鍒嗘瀽</div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-green-50 rounded p-3 text-center">
                  <div className="text-xs text-green-600 mb-1">钂欑壒鍗℃礇浼扮畻</div>
                  <div className="font-mono text-lg">{estimatedArea.toFixed(4)}</div>
                </div>
                <div className="bg-blue-50 rounded p-3 text-center">
                  <div className="text-xs text-blue-600 mb-1">鏁板€肩Н鍒嗭紙鐪熷€硷級</div>
                  <div className="font-mono text-lg">{trueIntegral.toFixed(4)}</div>
                </div>
                <div className="bg-red-50 rounded p-3 text-center">
                  <div className="text-xs text-red-600 mb-1">璇樊</div>
                  <div className="font-mono text-lg">{error.toFixed(4)}</div>
                  <div className="text-[10px] text-red-500">({errorPercent.toFixed(2)}%)</div>
                </div>
              </div>

              <div className="mt-3 bg-indigo-50 rounded p-3 text-xs text-indigo-600">
                馃挕 澧炲姞鏍锋湰鏁板彲浠ユ彁楂樹及绠楃簿搴︼紝瑙傚療璇樊濡備綍鍑忓皬
              </div>
            </div>

            {/* Visualization Description */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-3 text-sm">馃搳 鍥?璇存槑</div>
              <div className="text-xs text-indigo-600 space-y-2">
                <p>
                  濡傚浘2鎵€绀猴紝鍦?[2, 10] 鍖洪棿涓紝鍑芥暟 f(x) 鐨勬渶澶у€间负 12銆?
                </p>
                <p>
                  鍦ㄦí杞村彇鍊间粠 2 ~ 10锛岀旱杞村彇鍊间粠 0 ~ 12 鐨勯暱鏂瑰舰绌洪棿閲岋紝<br/>
                  浜х敓婊¤冻鍧囧寑鍒嗗竷鐨?{sampleSize} 涓暟鎹偣銆?
                </p>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <div className="bg-blue-100 rounded p-2">
                    <strong>钃濊壊鐐?(-)锛?/strong> 鍦ㄦ洸绾夸箣涓?
                  </div>
                  <div className="bg-red-100 rounded p-2">
                    <strong>绾㈣壊鐐?(脳)锛?/strong> 鍦ㄦ洸绾夸箣涓?
                  </div>
                </div>
                <p className="mt-2">
                  鍥?涓暣涓暱鏂瑰舰鐨勯潰绉负 96锛?br/>
                  瀹氱Н鍒嗗搴旀洸绾夸箣涓嬬殑闈㈢Н A锛屽彲浠ラ€氳繃鍏紡(5)浼扮畻寰楀埌銆?
                </p>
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
                      <th className="px-2 py-1 text-right">f(x)</th>
                      <th className="px-2 py-1 text-center">浣嶇疆</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {samples.slice(0, 10).map((sample, idx) => (
                      <tr key={idx} className="border-t border-slate-200">
                        <td className="px-2 py-1">{idx + 1}</td>
                        <td className="px-2 py-1 text-right">{sample.x.toFixed(3)}</td>
                        <td className="px-2 py-1 text-right">{sample.y.toFixed(3)}</td>
                        <td className="px-2 py-1 text-right">{f(sample.x).toFixed(3)}</td>
                        <td className={`px-2 py-1 text-center ${sample.below ? 'text-blue-600' : 'text-red-600'}`}>
                          {sample.below ? '涓嬫柟 (钃?' : '涓婃柟 (绾?'}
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
          <li><strong>鍑犱綍鎰忎箟</strong> 鈥?瀹氱Н鍒?= 鏇茬嚎涓嬫柟鐨勯潰绉?/li>
          <li><strong>钂欑壒鍗℃礇鎬濇兂</strong> 鈥?鐢ㄩ殢鏈虹偣鐨勬瘮渚嬩及璁￠潰绉瘮渚?/li>
          <li><strong>闀挎柟褰㈡瀹?/strong> 鈥?闇€瑕佺煡閬撳嚱鏁扮殑鍙栧€艰寖鍥达紙0 ~ 12锛?/li>
          <li><strong>鐐圭殑鍒嗙被</strong> 鈥?鍒ゆ柇 y 鈮?f(x) 纭畾鐐规槸鍚﹀湪鏇茬嚎涓嬫柟</li>
          <li><strong>绮惧害鎺у埗</strong> 鈥?鏍锋湰閲忚秺澶э紝浼扮畻瓒婂噯纭?/li>
          <li><strong>浠ｇ爜鏂囦欢</strong> 鈥?Bk5_Ch15_02.py 瀹炵幇浜嗚繖涓及绠楄繃绋?/li>
        </ul>
      </div>
    </div>
  );
}
