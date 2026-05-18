'use client';

import React, { useState, useMemo } from 'react';
import { Slider } from '@/components/ui/slider';

export default function DistanceLiveCalculator() {
  const [x1, setX1] = useState(6.0);
  const [x2, setX2] = useState(3.5);
  const [x3, setX3] = useState(4.5);
  const [x4, setX4] = useState(1.5);

  // 楦㈠熬鑺辨暟鎹殑璐ㄥ績鍜屽崗鏂瑰樊鐭╅樀
  const mu = [5.843, 3.057, 3.758, 1.199];
  const Sigma = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  // 璁＄畻危鐨勯€嗙煩闃碉紙绠€鍖栫ず渚嬶紝瀹為檯搴旂敤涓娇鐢ㄦ暟鍊煎簱锛?
  const SigmaInv = [
    [2.647, 1.039, -0.567, -1.698],
    [1.039, 6.307, -0.047, -1.052],
    [-0.567, -0.047, 0.815, -1.504],
    [-1.698, -1.052, -1.504, 4.881]
  ];

  const x = [x1, x2, x3, x4];

  // 璁＄畻娆ф皬璺濈
  const { euclideanDist, euclideanTerms } = useMemo(() => {
    const diff = x.map((val, i) => val - mu[i]);
    const terms = diff.map(d => d * d);
    const sumSquares = terms.reduce((sum, t) => sum + t, 0);
    return {
      euclideanDist: Math.sqrt(sumSquares),
      euclideanTerms: { diff, terms, sumSquares }
    };
  }, [x, mu]);

  // 璁＄畻椹皬璺濈
  const { mahalanobisDist, mahalanobisTerms } = useMemo(() => {
    const diff = x.map((val, i) => val - mu[i]);
    
    // (x-渭)岬€ @ 危鈦宦?
    const temp = SigmaInv.map(row => 
      row.reduce((sum, val, j) => sum + val * diff[j], 0)
    );
    
    // temp @ (x-渭)
    const distSquared = temp.reduce((sum, val, i) => sum + val * diff[i], 0);
    
    return {
      mahalanobisDist: Math.sqrt(distSquared),
      mahalanobisTerms: { diff, temp, distSquared }
    };
  }, [x, mu, SigmaInv]);

  return (
    <div className="w-full bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-6 border-2 border-orange-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-orange-800 mb-2">馃搹 瀹炴椂璺濈璁＄畻鍣?/h3>
        <p className="text-sm text-orange-600">浜や簰寮忚绠楁姘忚窛绂诲拰椹皬璺濈</p>
      </div>

      {/* 杈撳叆鎺у埗 */}
      <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
        <div className="font-bold text-orange-700 mb-4">馃幆 杈撳叆鐐?x 鐨勫潗鏍囷紙楦㈠熬鑺?涓壒寰侊級</div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-bold text-blue-700 mb-2 block flex items-center justify-between">
              <span>X鈧?(鑺辫惣闀垮害 cm)</span>
              <span className="font-mono text-lg">{x1.toFixed(2)}</span>
            </label>
            <Slider
              value={[x1]}
              onValueChange={(val) => setX1(val[0])}
              min={4}
              max={8}
              step={0.1}
              className="mb-2"
            />
            <div className="flex justify-between text-xs text-slate-500">
              <span>4.0</span>
              <span>8.0</span>
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-green-700 mb-2 block flex items-center justify-between">
              <span>X鈧?(鑺辫惣瀹藉害 cm)</span>
              <span className="font-mono text-lg">{x2.toFixed(2)}</span>
            </label>
            <Slider
              value={[x2]}
              onValueChange={(val) => setX2(val[0])}
              min={2}
              max={4.5}
              step={0.1}
              className="mb-2"
            />
            <div className="flex justify-between text-xs text-slate-500">
              <span>2.0</span>
              <span>4.5</span>
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-purple-700 mb-2 block flex items-center justify-between">
              <span>X鈧?(鑺辩摚闀垮害 cm)</span>
              <span className="font-mono text-lg">{x3.toFixed(2)}</span>
            </label>
            <Slider
              value={[x3]}
              onValueChange={(val) => setX3(val[0])}
              min={1}
              max={7}
              step={0.1}
              className="mb-2"
            />
            <div className="flex justify-between text-xs text-slate-500">
              <span>1.0</span>
              <span>7.0</span>
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-pink-700 mb-2 block flex items-center justify-between">
              <span>X鈧?(鑺辩摚瀹藉害 cm)</span>
              <span className="font-mono text-lg">{x4.toFixed(2)}</span>
            </label>
            <Slider
              value={[x4]}
              onValueChange={(val) => setX4(val[0])}
              min={0.1}
              max={2.5}
              step={0.1}
              className="mb-2"
            />
            <div className="flex justify-between text-xs text-slate-500">
              <span>0.1</span>
              <span>2.5</span>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-orange-50 rounded-lg p-3">
          <div className="text-xs text-orange-700">
            <strong>璐ㄥ績浣嶇疆 渭锛?/strong>
            <span className="font-mono ml-2">[{mu.map(m => m.toFixed(2)).join(', ')}]</span>
          </div>
        </div>
      </div>

      {/* 璺濈璁＄畻瀵规瘮 */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* 娆ф皬璺濈 */}
        <div className="bg-white rounded-xl p-5 shadow-lg border-2 border-blue-400">
          <div className="font-bold text-blue-800 mb-3 text-lg flex items-center gap-2">
            <span>馃搹</span>
            <span>娆ф皬璺濈</span>
          </div>

          <div className="bg-blue-50 rounded-lg p-3 mb-3">
            <div className="font-mono text-sm text-blue-800">
              d = ||x - 渭|| = 鈭歔(x - 渭)岬€(x - 渭)]
            </div>
          </div>

          {/* 璁＄畻姝ラ */}
          <div className="space-y-2 mb-4">
            <div className="text-xs font-bold text-blue-700">姝ラ1锛氳绠楀亸宸?(x - 渭)</div>
            {euclideanTerms.diff.map((d, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-mono">
                <span className="text-blue-600">{x[i].toFixed(2)}</span>
                <span>-</span>
                <span className="text-blue-600">{mu[i].toFixed(2)}</span>
                <span>=</span>
                <span className={`font-bold ${d >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {d.toFixed(3)}
                </span>
              </div>
            ))}

            <div className="text-xs font-bold text-blue-700 mt-3">姝ラ2锛氬钩鏂规眰鍜?/div>
            {euclideanTerms.terms.map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-mono">
                <span className="text-blue-600">{euclideanTerms.diff[i].toFixed(3)}虏</span>
                <span>=</span>
                <span className="font-bold text-blue-700">{t.toFixed(4)}</span>
              </div>
            ))}
            
            <div className="border-t pt-2 mt-2 flex items-center gap-2 text-xs font-mono">
              <span>危 =</span>
              <span className="font-bold text-blue-800">{euclideanTerms.sumSquares.toFixed(4)}</span>
            </div>

            <div className="text-xs font-bold text-blue-700 mt-3">姝ラ3锛氬紑骞虫柟</div>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span>d = 鈭歿euclideanTerms.sumSquares.toFixed(4)}</span>
            </div>
          </div>

          {/* 缁撴灉 */}
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg p-4 text-center">
            <div className="text-xs mb-1">娆ф皬璺濈</div>
            <div className="font-mono text-3xl font-bold">{euclideanDist.toFixed(4)}</div>
            <div className="text-xs mt-1">cm (鏈夊崟浣?</div>
          </div>

          <div className="mt-3 bg-blue-50 rounded p-2 text-xs text-blue-700">
            鉁?鍚勬柟鍚戠瓑鏉冮噸<br/>
            鉁?涓嶈€冭檻鐩稿叧鎬?br/>
            鉁?鍑犱綍鎰忎箟鐩磋
          </div>
        </div>

        {/* 椹皬璺濈 */}
        <div className="bg-white rounded-xl p-5 shadow-lg border-2 border-red-400">
          <div className="font-bold text-red-800 mb-3 text-lg flex items-center gap-2">
            <span>馃幆</span>
            <span>椹皬璺濈</span>
          </div>

          <div className="bg-red-50 rounded-lg p-3 mb-3">
            <div className="font-mono text-sm text-red-800">
              d = 鈭歔(x - 渭)岬€ 危鈦宦?(x - 渭)]
            </div>
          </div>

          {/* 璁＄畻姝ラ */}
          <div className="space-y-2 mb-4">
            <div className="text-xs font-bold text-red-700">姝ラ1锛氳绠楀亸宸?(x - 渭)</div>
            <div className="text-xs font-mono text-red-600">
              [{mahalanobisTerms.diff.map(d => d.toFixed(3)).join(', ')}]
            </div>

            <div className="text-xs font-bold text-red-700 mt-3">姝ラ2锛?x-渭)岬€ @ 危鈦宦?/div>
            <div className="bg-red-50 rounded p-2">
              <div className="text-xs font-mono space-y-1">
                {mahalanobisTerms.temp.map((t, i) => (
                  <div key={i} className="text-red-600">
                    temp[{i}] = {t.toFixed(4)}
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xs font-bold text-red-700 mt-3">姝ラ3锛歵emp @ (x-渭)</div>
            <div className="bg-red-50 rounded p-2">
              <div className="text-xs font-mono space-y-1">
                {mahalanobisTerms.temp.map((t, i) => (
                  <div key={i} className="flex items-center gap-2 text-red-600">
                    <span>{t.toFixed(4)}</span>
                    <span>脳</span>
                    <span>{mahalanobisTerms.diff[i].toFixed(3)}</span>
                  </div>
                ))}
                <div className="border-t pt-1 mt-1 font-bold text-red-800">
                  d虏 = {mahalanobisTerms.distSquared.toFixed(4)}
                </div>
              </div>
            </div>

            <div className="text-xs font-bold text-red-700 mt-3">姝ラ4锛氬紑骞虫柟</div>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span>d = 鈭歿mahalanobisTerms.distSquared.toFixed(4)}</span>
            </div>
          </div>

          {/* 缁撴灉 */}
          <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg p-4 text-center">
            <div className="text-xs mb-1">椹皬璺濈</div>
            <div className="font-mono text-3xl font-bold">{mahalanobisDist.toFixed(4)}</div>
            <div className="text-xs mt-1">鏃犻噺绾?(鏍囧噯宸?</div>
          </div>

          <div className="mt-3 bg-red-50 rounded p-2 text-xs text-red-700">
            鉁?鑰冭檻鍗忔柟宸粨鏋?br/>
            鉁?鍚勬柟鍚戜笉鍚屾潈閲?br/>
            鉁?鏇寸鍚堟暟鎹垎甯?
          </div>
        </div>
      </div>

      {/* 璺濈姣旇緝 */}
      <div className="mt-6 bg-white rounded-xl p-5 shadow-sm">
        <div className="font-bold text-orange-700 mb-3">馃搳 璺濈瀵规瘮鍒嗘瀽</div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-3">
            <div className="text-xs font-bold text-blue-700 mb-1">娆ф皬璺濈</div>
            <div className="font-mono text-2xl font-bold text-blue-800">{euclideanDist.toFixed(3)}</div>
            <div className="text-xs text-blue-600 mt-1">cm</div>
          </div>

          <div className="bg-red-50 rounded-lg p-3">
            <div className="text-xs font-bold text-red-700 mb-1">椹皬璺濈</div>
            <div className="font-mono text-2xl font-bold text-red-800">{mahalanobisDist.toFixed(3)}</div>
            <div className="text-xs text-red-600 mt-1">鏍囧噯宸崟浣?/div>
          </div>

          <div className="bg-purple-50 rounded-lg p-3">
            <div className="text-xs font-bold text-purple-700 mb-1">璺濈姣斿€?/div>
            <div className="font-mono text-2xl font-bold text-purple-800">
              {(mahalanobisDist / euclideanDist).toFixed(3)}
            </div>
            <div className="text-xs text-purple-600 mt-1">椹皬/娆ф皬</div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg p-3">
          <div className="text-xs text-amber-700">
            <strong>馃挕 瑙傚療锛?/strong>
            {mahalanobisDist > euclideanDist ? (
              <span>椹皬璺濈 > 娆ф皬璺濈锛岃鏄庣偣鍦ㄨ€冭檻鍗忔柟宸粨鏋勫悗"鏇磋繙"</span>
            ) : mahalanobisDist < euclideanDist ? (
              <span>椹皬璺濈 < 娆ф皬璺濈锛岃鏄庣偣鍦ㄨ€冭檻鍗忔柟宸粨鏋勫悗"鏇磋繎"</span>
            ) : (
              <span>涓や釜璺濈鐩哥瓑锛岃繖鍦ㄥ疄闄呮暟鎹腑寰堝皯瑙?/span>
            )}
          </div>
        </div>
      </div>

      {/* 鎺㈢储寤鸿 */}
      <div className="mt-6 bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl p-4 border-l-4 border-orange-400">
        <div className="font-bold text-orange-800 mb-2 text-sm">馃敩 鎺㈢储寤鸿</div>
        <div className="text-xs text-orange-700 space-y-1">
          <div>鈥?灏嗙偣璁剧疆涓鸿川蹇?渭锛岃瀵熶袱涓窛绂婚兘鍙樹负0</div>
          <div>鈥?鍙敼鍙樹竴涓壒寰侊紝瑙傚療涓や釜璺濈濡備綍鍙樺寲</div>
          <div>鈥?灏濊瘯鏋佺鍊硷紝鐪嬪摢涓窛绂诲寮傚父鍊兼洿鏁忔劅</div>
          <div>鈥?姣旇緝涓や釜璺濈鐨勫彉鍖栬秼鍔挎槸鍚︿竴鑷?/div>
        </div>
      </div>

      {/* 浣跨敤鎻愮ず */}
      <div className="mt-6 bg-orange-50 border-l-4 border-orange-400 rounded-r-lg p-3">
        <div className="text-xs text-orange-700">
          <strong>馃挕 浜掑姩鎻愮ず锛?/strong><br/>
          鈥?鎷栧姩婊戝潡鏀瑰彉鐐箈鐨勫潗鏍囷紝瀹炴椂璁＄畻涓ょ璺濈<br/>
          鈥?宸︿晶灞曠ず娆ф皬璺濈鐨勯€愭璁＄畻杩囩▼<br/>
          鈥?鍙充晶灞曠ず椹皬璺濈鐨勭煩闃佃繍绠楄繃绋?br/>
          鈥?瑙傚療涓ょ璺濈鍦ㄦ暟鍊煎拰鍚箟涓婄殑宸紓
        </div>
      </div>
    </div>
  );
}
