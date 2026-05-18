'use client';
import { useState } from 'react';

export default function MultivariateConditionalPlay() {
  const [showMode, setShowMode] = useState<'structure' | 'computation' | 'regression'>('structure');

  // Iris data statistics (simplified)
  const muX = [5.843, 3.057, 3.758]; // Sepal length, Sepal width, Petal length
  const muY = 1.199; // Petal width
  
  const SigmaXX = [
    [0.686, -0.042, 1.274],
    [-0.042, 0.190, -0.330],
    [1.274, -0.330, 3.116]
  ];
  
  const SigmaYX = [0.516, -0.122, 1.296];
  const SigmaYY = 0.581;

  // Calculate regression coefficients b = SigmaYX @ inv(SigmaXX)
  const b = [-0.207, 0.223, 0.524];
  const b0 = -0.240;

  const renderMatrix = (matrix: number[][], label: string, color: string) => {
    return (
      <div className={`bg-${color}-50 rounded-lg p-3`}>
        <div className={`text-xs font-bold text-${color}-700 mb-2`}>{label}</div>
        <div className="font-mono text-xs">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-2">
              {row.map((val, j) => (
                <div key={j} className={`w-16 text-center bg-white rounded p-1 text-${color}-600`}>
                  {val.toFixed(3)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderVector = (vector: number[], label: string, color: string, isRow: boolean = false) => {
    return (
      <div className={`bg-${color}-50 rounded-lg p-3`}>
        <div className={`text-xs font-bold text-${color}-700 mb-2`}>{label}</div>
        <div className="font-mono text-xs">
          {isRow ? (
            <div className="flex gap-2">
              {vector.map((val, i) => (
                <div key={i} className={`w-16 text-center bg-white rounded p-1 text-${color}-600`}>
                  {val.toFixed(3)}
                </div>
              ))}
            </div>
          ) : (
            vector.map((val, i) => (
              <div key={i} className={`w-16 text-center bg-white rounded p-1 mb-1 text-${color}-600`}>
                {val.toFixed(3)}
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幆 澶氬厓鏉′欢鍒嗗竷锛氱煩闃佃繍绠?
        </h3>
        <p className="text-sm text-slate-500">Multivariate Conditional Distribution</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず鍐呭</h4>
            <div className="space-y-2">
              <button
                onClick={() => setShowMode('structure')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  showMode === 'structure'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鐭╅樀鍒嗗潡缁撴瀯
              </button>
              <button
                onClick={() => setShowMode('computation')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  showMode === 'computation'
                    ? 'bg-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鏉′欢鏈熸湜璁＄畻
              </button>
              <button
                onClick={() => setShowMode('regression')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  showMode === 'regression'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                澶氬厓绾挎€у洖褰?
              </button>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>楦㈠熬鑺辨暟鎹細</strong></div>
              <div className="bg-white rounded p-2">
                <strong>鑷彉閲徬囷細</strong><br/>
                鈥?鑺辫惣闀垮害 X鈧?br/>
                鈥?鑺辫惣瀹藉害 X鈧?br/>
                鈥?鑺辩摚闀垮害 X鈧?
              </div>
              <div className="bg-white rounded p-2 mt-2">
                <strong>鍥犲彉閲廦锛?/strong><br/>
                鈥?鑺辩摚瀹藉害
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {showMode === 'structure' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  澶氬厓楂樻柉鍒嗗竷鐨勫垎鍧楄〃绀?
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 mb-4">
                  <div className="text-xs font-mono text-center mb-3">
                    <div className="mb-2">
                      [<strong>蠂</strong>] ~ N(<strong>渭</strong>, <strong>危</strong>)
                    </div>
                    <div>
                      [<strong>纬</strong>]
                    </div>
                  </div>
                  <div className="text-xs text-center">
                    鍏朵腑鍧囧€煎悜閲忓拰鍗忔柟宸煩闃靛垎鍧椾负锛?
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="text-sm font-bold text-blue-700 mb-3">鍧囧€煎悜閲?/div>
                    <div className="font-mono text-xs space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>渭</strong> = [<strong>渭<sub>蠂</sub></strong>]<br/>
                        <span className="ml-8">[<strong>渭<sub>纬</sub></strong>]</span>
                      </div>
                      <div className="text-blue-600 mt-2">
                        鈥?<strong>渭<sub>蠂</sub></strong>: D脳1鍚戦噺<br/>
                        鈥?<strong>渭<sub>纬</sub></strong>: M脳1鍚戦噺
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="text-sm font-bold text-green-700 mb-3">鍗忔柟宸煩闃?/div>
                    <div className="font-mono text-xs space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>危</strong> = [<strong>危<sub>蠂蠂</sub></strong> <strong>危<sub>蠂纬</sub></strong>]<br/>
                        <span className="ml-8">[<strong>危<sub>纬蠂</sub></strong> <strong>危<sub>纬纬</sub></strong>]</span>
                      </div>
                      <div className="text-green-600 mt-2">
                        鈥?<strong>危<sub>蠂蠂</sub></strong>: D脳D鐭╅樀<br/>
                        鈥?<strong>危<sub>纬纬</sub></strong>: M脳M鐭╅樀<br/>
                        鈥?<strong>危<sub>蠂纬</sub></strong> = <strong>危<sub>纬蠂</sub></strong><sup>T</sup>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-purple-50 rounded-lg p-4">
                  <div className="text-sm font-bold text-purple-700 mb-2">楦㈠熬鑺辩ず渚?/div>
                  <div className="text-xs text-purple-600">
                    鈥?D = 3 (涓変釜鑷彉閲?<br/>
                    鈥?M = 1 (涓€涓洜鍙橀噺)<br/>
                    鈥?<strong>危<sub>蠂蠂</sub></strong>: 3脳3鐭╅樀<br/>
                    鈥?<strong>危<sub>Y蠂</sub></strong>: 1脳3鍚戦噺
                  </div>
                </div>
              </div>
            </div>
          )}

          {showMode === 'computation' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  鏉′欢鏈熸湜鐨勭煩闃佃绠楋紙鍏紡25锛?
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 mb-4">
                  <div className="font-mono text-xs text-center">
                    <strong>渭<sub>纬|蠂=x</sub></strong> = <strong>危<sub>纬蠂</sub></strong> 路 <strong>危<sub>蠂蠂</sub></strong><sup>-1</sup> 路 (<strong>x</strong> - <strong>渭<sub>蠂</sub></strong>) + <strong>渭<sub>纬</sub></strong>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-3">
                    {renderVector(muX, '渭蠂 (鍧囧€煎悜閲?', 'blue')}
                    <div className="bg-green-50 rounded-lg p-3">
                      <div className="text-xs font-bold text-green-700 mb-2">渭纬 (鍥犲彉閲忓潎鍊?</div>
                      <div className="font-mono text-xs">
                        <div className="w-16 text-center bg-white rounded p-1 text-green-600">
                          {muY.toFixed(3)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {renderMatrix(SigmaXX, '危蠂蠂 (鑷彉閲忓崗鏂瑰樊鐭╅樀)', 'purple')}
                  {renderVector(SigmaYX, '危Y蠂 (浜掑崗鏂瑰樊鍚戦噺)', 'pink', true)}
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="text-sm font-bold text-amber-700 mb-2">鍏抽敭姝ラ</div>
                  <div className="text-xs text-amber-600 space-y-1">
                    1. 璁＄畻<strong>危<sub>蠂蠂</sub></strong><sup>-1</sup>锛堝崗鏂瑰樊鐭╅樀鐨勯€嗭級<br/>
                    2. 璁＄畻<strong>危<sub>纬蠂</sub></strong> 路 <strong>危<sub>蠂蠂</sub></strong><sup>-1</sup>锛堝洖褰掔郴鏁帮級<br/>
                    3. 浠ｅ叆<strong>x</strong>鍊艰绠楁潯浠舵湡鏈?
                  </div>
                </div>
              </div>
            </div>
          )}

          {showMode === 'regression' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  澶氬厓绾挎€у洖褰掔郴鏁拌绠?
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-mono text-xs text-center mb-2">
                    <strong>b</strong> = <strong>危<sub>Y蠂</sub></strong> 路 <strong>危<sub>蠂蠂</sub></strong><sup>-1</sup>
                  </div>
                  <div className="text-xs text-center text-blue-600">
                    锛堝叕寮?1锛氬洖褰掔郴鏁板悜閲忥級
                  </div>
                </div>

                <div className="space-y-3">
                  {renderVector(b, 'b = [b鈧? b鈧? b鈧僝 (鍥炲綊绯绘暟)', 'blue', true)}
                  
                  <div className="bg-green-50 rounded-lg p-3">
                    <div className="text-xs font-bold text-green-700 mb-2">b鈧€ (甯告暟椤癸紝鍏紡32)</div>
                    <div className="font-mono text-xs">
                      <div className="w-20 text-center bg-white rounded p-1 text-green-600">
                        {b0.toFixed(3)}
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                    <div className="text-sm font-bold text-purple-700 mb-3">鍥炲綊鏂圭▼锛堝叕寮?6锛?/div>
                    <div className="font-mono text-xs bg-white rounded p-3 text-purple-600">
                      y = {b[0].toFixed(3)} 路 x鈧?+ {b[1].toFixed(3)} 路 x鈧?+ {b[2].toFixed(3)} 路 x鈧?+ {b0.toFixed(3)}
                    </div>
                    <div className="text-xs text-purple-600 mt-2">
                      鍗筹細<br/>
                      <strong>鑺辩摚瀹藉害</strong> = -0.207脳鑺辫惣闀垮害 + 0.223脳鑺辫惣瀹藉害 + 0.524脳鑺辩摚闀垮害 - 0.240
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-3">
                    <div className="bg-red-50 rounded-lg p-3">
                      <div className="text-xs font-bold text-red-700 mb-1">绯绘暟b鈧?/div>
                      <div className="text-xs text-red-600">
                        = -0.207<br/>
                        <span className="text-xs">鑺辫惣闀垮害鐨勫奖鍝嶄负璐?/span>
                      </div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="text-xs font-bold text-blue-700 mb-1">绯绘暟b鈧?/div>
                      <div className="text-xs text-blue-600">
                        = 0.223<br/>
                        <span className="text-xs">鑺辫惣瀹藉害鐨勫奖鍝嶄负姝?/span>
                      </div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3">
                      <div className="text-xs font-bold text-green-700 mb-1">绯绘暟b鈧?/div>
                      <div className="text-xs text-green-600">
                        = 0.524<br/>
                        <span className="text-xs">鑺辩摚闀垮害褰卞搷鏈€澶?/span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Formula reference */}
          <div className="mt-4 bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-sm font-medium text-slate-700 mb-3">鍏抽敭鍏紡鎬荤粨</div>
            <div className="grid md:grid-cols-2 gap-3 text-xs">
              <div className="bg-indigo-50 rounded p-3">
                <strong className="text-indigo-700">鏉′欢鏈熸湜锛堝叕寮?5锛夛細</strong>
                <div className="font-mono text-indigo-600 mt-1">
                  E(<strong>纬</strong>|<strong>蠂</strong>=<strong>x</strong>) = <strong>危<sub>纬蠂</sub>危<sub>蠂蠂</sub></strong><sup>-1</sup>(<strong>x</strong>-<strong>渭<sub>蠂</sub></strong>)+<strong>渭<sub>纬</sub></strong>
                </div>
              </div>
              <div className="bg-purple-50 rounded p-3">
                <strong className="text-purple-700">鏉′欢鏂瑰樊锛堝叕寮?6锛夛細</strong>
                <div className="font-mono text-purple-600 mt-1">
                  Var(<strong>纬</strong>|<strong>蠂</strong>=<strong>x</strong>) = <strong>危<sub>纬纬</sub></strong>-<strong>危<sub>纬蠂</sub>危<sub>蠂蠂</sub></strong><sup>-1</sup><strong>危<sub>蠂纬</sub></strong>
                </div>
              </div>
              <div className="bg-blue-50 rounded p-3">
                <strong className="text-blue-700">鍥炲綊绯绘暟锛堝叕寮?1锛夛細</strong>
                <div className="font-mono text-blue-600 mt-1">
                  <strong>b</strong> = <strong>危<sub>Y蠂</sub>危<sub>蠂蠂</sub></strong><sup>-1</sup>
                </div>
              </div>
              <div className="bg-green-50 rounded p-3">
                <strong className="text-green-700">甯告暟椤癸紙鍏紡32锛夛細</strong>
                <div className="font-mono text-green-600 mt-1">
                  b鈧€ = 渭<sub>Y</sub> - <strong>b渭<sub>蠂</sub></strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鐭╅樀鍒嗗潡</strong> 鈥?鍗忔柟宸煩闃靛垎涓鸿嚜鍙橀噺銆佸洜鍙橀噺銆佷簰鍗忔柟宸笁閮ㄥ垎</li>
          <li><strong>鏉′欢鏈熸湜</strong> 鈥?閫氳繃鐭╅樀涔樻硶璁＄畻锛屼綋鐜颁簡鍙橀噺闂寸殑绾挎€у叧绯?/li>
          <li><strong>鍥炲綊绯绘暟</strong> 鈥?b = 危<sub>Y蠂</sub>危<sub>蠂蠂</sub><sup>-1</sup>锛岀洿鎺ヤ粠鍗忔柟宸煩闃靛緱鍑?/li>
          <li><strong>澶氬厓鎺ㄥ箍</strong> 鈥?浜屽厓鍏紡鑷劧鎺ㄥ箍鍒板鍏冩儏鍐?/li>
          <li><strong>瀹為檯搴旂敤</strong> 鈥?楦㈠熬鑺辨暟鎹睍绀轰簡濡備綍鐢ㄤ笁涓壒寰侀娴嬬鍥涗釜鐗瑰緛</li>
          <li><strong>鍥犳灉璀﹀憡</strong> 鈥?绾挎€у洖褰掓樉绀虹浉鍏虫€э紝浣嗕笉绛変簬鍥犳灉鍏崇郴</li>
        </ul>
      </div>
    </div>
  );
}
