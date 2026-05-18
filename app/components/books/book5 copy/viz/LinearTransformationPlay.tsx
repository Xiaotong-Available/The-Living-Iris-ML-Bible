'use client';
import { useState } from 'react';

export default function LinearTransformationPlay() {
  const [viewMode, setViewMode] = useState<'univariate' | 'bivariate' | 'projection' | 'orthogonal'>('univariate');
  
  // Constants for demonstrations
  const a = 2;
  const b = 1;
  const muX = 5;
  const varX = 0.5;
  
  // Bivariate parameters
  const mu1 = 5.843;
  const mu2 = 3.057;
  const var1 = 0.686;
  const var2 = 0.190;
  const cov12 = -0.042;
  
  // Projection vector (unit vector)
  const v1 = 0.8;
  const v2 = 0.6;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搻 绾挎€у彉鎹細鎶曞奖瑙嗚
        </h3>
        <p className="text-sm text-slate-500">Linear Transformation: Projection Perspective</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍙樻崲绫诲瀷</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('univariate')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'univariate'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                涓€鍏冮殢鏈哄彉閲?
              </button>
              <button
                onClick={() => setViewMode('bivariate')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'bivariate'
                    ? 'bg-cyan-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                浜屽厓闅忔満鍙橀噺
              </button>
              <button
                onClick={() => setViewMode('projection')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'projection'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鍗曟柟鍚戞姇褰?
              </button>
              <button
                onClick={() => setViewMode('orthogonal')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'orthogonal'
                    ? 'bg-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                姝ｄ氦绯绘姇褰?
              </button>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>鏍稿績姒傚康锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                浠垮皠鍙樻崲<br/>
                Y = aX + b<br/>
                缂╂斁 + 骞崇Щ
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'univariate' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  涓€鍏冮殢鏈哄彉閲忕嚎鎬у彉鎹?
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">鍩烘湰褰㈠紡锛堝叕寮?-2锛?/div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <p>濡傛灉X涓轰竴涓殢鏈哄彉閲忥紝瀵筙杩涜鍑芥暟鍙樻崲锛屽彲浠ュ緱鍒板叾浠栫殑闅忔満鍙橀噺Y锛?/p>
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      Y = h(X)
                    </div>
                    <p className="mt-2">鐗瑰埆鍦帮紝濡傛灉h()涓虹嚎鎬у嚱鏁帮紝鍒橷鍒癥杩涜鐨勫氨鏄?strong>绾挎€у彉鎹?/strong>锛?/p>
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      Y = aX + b
                    </div>
                    <p className="text-[10px] mt-1">鍏朵腑锛宎鍜宐涓哄父鏁?/p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">鏈熸湜鍙樻崲锛堝叕寮?锛?/div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-sm">
                        E(Y) = E(aX + b)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= aE(X) + b
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>绀轰緥锛?/strong><br/>
                        a = {a}, b = {b}<br/>
                        E(X) = {muX}<br/>
                        E(Y) = {a}脳{muX} + {b} = {(a * muX + b).toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">鏂瑰樊鍙樻崲锛堝叕寮?锛?/div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-sm">
                        var(Y) = var(aX + b)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= a虏var(X)
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>绀轰緥锛?/strong><br/>
                        a = {a}<br/>
                        var(X) = {varX}<br/>
                        var(Y) = {a}虏脳{varX} = {(a * a * varX).toFixed(2)}
                      </div>
                      <div className="bg-amber-50 rounded p-2 mt-2 text-[10px]">
                        娉ㄦ剰锛氬钩绉籦涓嶅奖鍝嶆柟宸?
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">鍑犱綍瑙ｉ噴</div>
                  <div className="text-xs text-amber-600 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>Y = aX + b 鐩稿綋浜庯細</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li><strong>缂╂斁</strong>锛坅锛夛細鏀瑰彉灏哄害锛屽奖鍝嶆柟宸?/li>
                        <li><strong>骞崇Щ</strong>锛坆锛夛細鏀瑰彉浣嶇疆锛屽奖鍝嶆湡鏈?/li>
                      </ul>
                    </div>
                    <div className="bg-white rounded p-3 mt-2">
                      <strong>浠垮皠鍙樻崲锛圓ffine Transformation锛夛細</strong><br/>
                      绾挎€у彉鎹?+ 骞崇Щ鍚戦噺鐨勭粍鍚?
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'bivariate' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  浜屽厓闅忔満鍙橀噺绾挎€у彉鎹?
                </div>

                <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">鍩烘湰褰㈠紡锛堝叕寮?-6锛?/div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <p>濡傛灉Y鍜屼簩鍏冮殢鏈哄彉閲?X鈧? X鈧?瀛樺湪濡備笅鍏崇郴锛?/p>
                    <div className="bg-white rounded p-3 font-mono text-sm text-center">
                      Y = aX鈧?+ bX鈧?
                    </div>
                    <p className="mt-2">鍙互鍐欐垚鐭╅樀褰㈠紡锛?/p>
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Y = [a b][X鈧?X鈧俔岬€ = v岬€蠂
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">鏈熸湜锛堝叕寮?-8锛?/div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        E(Y) = E(aX鈧?+ bX鈧?<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= aE(X鈧? + bE(X鈧?<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [a b][E(X鈧? E(X鈧?]岬€<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= v岬€渭
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">鏂瑰樊锛堝叕寮?-12锛?/div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        var(Y) = var(aX鈧?+ bX鈧?<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= a虏var(X鈧? + b虏var(X鈧? + 2ab路cov(X鈧?X鈧?
                      </div>
                      <p className="mt-2">鐭╅樀褰㈠紡锛?/p>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        var(Y) = [a b]危[a b]岬€<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= v岬€危v
                      </div>
                      <p className="mt-2">鍏朵腑鍗忔柟宸煩闃滴ｄ负锛?/p>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        危 = [[var(X鈧?, cov(X鈧?X鈧?],<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[cov(X鈧?X鈧?, var(X鈧?]]
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">楦㈠熬鑺辨暟鎹ず渚?/div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-2">
                        <strong>缁欏畾锛?/strong><br/>
                        E(X鈧? = {mu1.toFixed(3)} (鑺辫惣闀垮害鍧囧€?<br/>
                        E(X鈧? = {mu2.toFixed(3)} (鑺辫惣瀹藉害鍧囧€?<br/>
                        var(X鈧? = {var1.toFixed(3)}<br/>
                        var(X鈧? = {var2.toFixed(3)}<br/>
                        cov(X鈧?X鈧? = {cov12.toFixed(3)}
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>璁＄畻Y = X鈧?+ X鈧傦細</strong><br/>
                        a = 1, b = 1<br/>
                        E(Y) = {mu1.toFixed(3)} + {mu2.toFixed(3)} = {(mu1 + mu2).toFixed(3)}<br/>
                        var(Y) = {var1.toFixed(3)} + {var2.toFixed(3)} + 2脳{cov12.toFixed(3)}<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= {(var1 + var2 + 2*cov12).toFixed(3)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'projection' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  D缁撮殢鏈哄彉閲忥細鏈濆崟涓€鏂瑰悜鎶曞奖
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">鎶曞奖鍏紡锛堝叕寮?3-15锛?/div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <p>濡傛灉闅忔満鍚戦噺蠂 = [X鈧? X鈧? ..., X_D]岬€鏈嶄粠N(渭_蠂, 危_蠂)锛屜囧湪鍗曚綅鍚戦噺v鏂瑰悜涓婃姇褰卞緱鍒癥锛?/p>
                    <div className="bg-white rounded p-3 font-mono text-xs text-center">
                      Y = v岬€蠂 = v鈧乆鈧?+ v鈧俋鈧?+ ... + v_DX_D
                    </div>
                    <p className="text-[10px] mt-1">鍏朵腑v鏄崟浣嶅悜閲忥細||v|| = 1</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">Y鐨勬湡鏈涳紙鍏紡14锛?/div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        E(Y) = E(v岬€蠂)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= v岬€E(蠂)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= v岬€渭
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        鎶曞奖鍚庣殑鏈熸湜鏄師鏈熸湜鍦╲鏂瑰悜涓婄殑鎶曞奖
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">Y鐨勬柟宸紙鍏紡15锛?/div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        var(Y) = var(v岬€蠂)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= v岬€危v
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        鎶曞奖鍚庣殑鏂瑰樊鏄簩娆″瀷v岬€危v
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-indigo-50 rounded-lg p-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">鍑犱綍瑙ｉ噴</div>
                  <div className="text-xs text-indigo-600 space-y-2">
                    <div className="bg-white rounded p-3">
                      <strong>鎶曞奖鐨勬湰璐細</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>灏咲缁存暟鎹姇褰卞埌1缁寸洿绾夸笂</li>
                        <li>v鏄姇褰辨柟鍚戯紙鍗曚綅鍚戦噺锛?/li>
                        <li>Y = v岬€蠂鏄囧湪v鏂瑰悜涓婄殑鏍囬噺鎶曞奖</li>
                        <li>杩欐槸闄嶇淮鐨勪竴绉嶆柟寮?/li>
                      </ul>
                    </div>
                    <div className="bg-white rounded p-3 mt-2">
                      <strong>鏂瑰樊鐨勬剰涔夛細</strong><br/>
                      v岬€危v搴﹂噺鏁版嵁鍦╲鏂瑰悜涓婄殑鍒嗘暎绋嬪害
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'orthogonal' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  D缁撮殢鏈哄彉閲忥細鏈濇浜ょ郴鎶曞奖
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">鎶曞奖鍏紡锛堝叕寮?6-18锛?/div>
                  <div className="text-xs text-indigo-600 space-y-2">
                    <p>蠂 = [X鈧? X鈧? ..., X_D]岬€鏈嶄粠N(渭_蠂, 危_蠂)锛屜囧湪瑙勮寖姝ｄ氦绯籚鎶曞奖寰楀埌纬 = [Y鈧? Y鈧? ..., Y_D]岬€锛?/p>
                    <div className="bg-white rounded p-3 font-mono text-xs text-center">
                      纬 = V岬€蠂
                    </div>
                    <p className="text-[10px] mt-1">鍏朵腑V = [v鈧? v鈧? ..., v_D]鏄鑼冩浜ょ郴锛歏岬€V = I</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">纬鐨勬湡鏈涳紙鍏紡17锛?/div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        E(纬) = E(V岬€蠂)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= V岬€E(蠂)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= V岬€渭
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        璐ㄥ績鍦ㄦ柊鍧愭爣绯讳腑鐨勫潗鏍?
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">纬鐨勫崗鏂瑰樊鐭╅樀锛堝叕寮?8锛?/div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        var(纬) = var(V岬€蠂)<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= V岬€危V
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        鍗忔柟宸煩闃靛湪鏂板潗鏍囩郴涓殑琛ㄧず
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">鐗规畩鎯呭喌锛歏鏄ｇ殑鐗瑰緛鍚戦噺鐭╅樀</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        濡傛灉V鏄崗鏂瑰樊鐭╅樀危鐨勭壒寰佸悜閲忕煩闃碉紝鍗澄?= V螞V岬€锛屽垯锛?
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        var(纬) = V岬€危V<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= V岬€V螞V岬€V<br/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 螞
                      </div>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>閲嶈缁撹锛?/strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          <li>鏂板潗鏍囩郴涓殑鍗忔柟宸煩闃垫槸<strong>瀵硅鐭╅樀</strong></li>
                          <li>鍚勫垎閲?strong>涓嶇浉鍏?/strong></li>
                          <li>杩欏氨鏄?strong>涓绘垚鍒嗗垎鏋愶紙PCA锛?/strong>鐨勬牳蹇冩€濇兂锛?/li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded-lg p-4">
                    <div className="font-bold text-amber-700 mb-2 text-sm">鍗忔柟宸€ц川</div>
                    <div className="text-xs text-amber-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        瀵逛簬姝ｄ氦绯籚锛寁_i岬€蠂鍜寁_j岬€蠂鐨勫崗鏂瑰樊涓猴細
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-xs">
                        cov(v_i岬€蠂, v_j岬€蠂) = v_i岬€危v_j
                      </div>
                      <div className="bg-white rounded p-3 mt-2">
                        濡傛灉V鏄壒寰佸悜閲忕煩闃碉紝鍒檝_i岬€危v_j = 0锛坕鈮爅锛夛紝鍗充笉鍚屾柟鍚戠殑鎶曞奖涓嶇浉鍏?
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>涓€鍏冨彉鎹?/strong> 鈥?Y = aX + b锛屾湡鏈汦(Y) = aE(X)+b锛屾柟宸畍ar(Y) = a虏var(X)</li>
          <li><strong>浜屽厓鍙樻崲</strong> 鈥?Y = aX鈧?+ bX鈧傦紝鏂瑰樊var(Y) = a虏var(X鈧? + b虏var(X鈧? + 2ab路cov(X鈧?X鈧?</li>
          <li><strong>鍗曟柟鍚戞姇褰?/strong> 鈥?Y = v岬€蠂锛孍(Y) = v岬€渭锛寁ar(Y) = v岬€危v</li>
          <li><strong>姝ｄ氦绯绘姇褰?/strong> 鈥?纬 = V岬€蠂锛孍(纬) = V岬€渭锛寁ar(纬) = V岬€危V</li>
          <li><strong>PCA鏍稿績</strong> 鈥?閫夋嫨危鐨勭壒寰佸悜閲忎綔涓篤锛屼娇var(纬) = 螞瀵硅鍖?/li>
        </ul>
      </div>
    </div>
  );
}
