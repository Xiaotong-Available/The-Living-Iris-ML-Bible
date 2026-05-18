'use client';
import { useState } from 'react';

export default function DistanceComparisonPlay() {
  const [viewMode, setViewMode] = useState<'2d' | '3d' | 'contour' | 'computation'>('2d');

  // Iris data center
  const mu = [5.843, 3.057, 3.758, 1.199];
  
  // Covariance matrix
  const Sigma = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  // Inverse covariance matrix (concentration matrix)
  const SigmaInv = [
    [10.31, 6.71, 7.31, 5.74],
    [6.71, 11.06, 6.48, 6.17],
    [7.31, 6.48, 10.03, 14.51],
    [5.74, 6.17, 14.51, 27.69]
  ];

  // Calculate Euclidean distance from origin to center
  const euclideanDist = Math.sqrt(mu.reduce((sum, val) => sum + val * val, 0));

  // Calculate Mahalanobis distance from origin to center
  const mahalanobisDist2 = 129.245; // Pre-computed
  const mahalanobisDist = Math.sqrt(mahalanobisDist2);

  // Eigenvalues (for ellipse axes)
  const eigenvalues = [4.228, 0.242, 0.078, 0.024];
  const axes = eigenvalues.map(v => Math.sqrt(v));

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搹 娆ф皬璺濈 vs 椹皬璺濈
        </h3>
        <p className="text-sm text-slate-500">Euclidean Distance vs Mahalanobis Distance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず鍐呭</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('2d')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === '2d'
                    ? 'bg-orange-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                2D瀵规瘮
              </button>
              <button
                onClick={() => setViewMode('3d')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === '3d'
                    ? 'bg-amber-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                3D瀵规瘮
              </button>
              <button
                onClick={() => setViewMode('contour')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'contour'
                    ? 'bg-yellow-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                绛夎窛绾?
              </button>
              <button
                onClick={() => setViewMode('computation')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'computation'
                    ? 'bg-red-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                璁＄畻绀轰緥
              </button>
            </div>
          </div>

          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-xs text-orange-700 space-y-2">
              <div><strong>鍏紡56锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                d = ||(x-渭)||
              </div>
              <div className="mt-2">
                娆ф皬璺濈<br/>
                鏈夊崟浣?
              </div>
            </div>
          </div>

          <div className="bg-red-100 rounded-lg p-4">
            <div className="text-xs text-red-700 space-y-2">
              <div><strong>鍏紡60-61锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                d虏 = (x-渭)^T 危^(-1) (x-渭)
              </div>
              <div className="mt-2">
                椹皬璺濈<br/>
                鏃犲崟浣嶏紙鏍囧噯宸級
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === '2d' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  2D绌洪棿锛氬渾 vs 妞渾锛圖=2锛?
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm text-center">娆ф皬璺濈</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>鍏紡56-57锛?/strong><br/>
                        <div className="font-mono text-[10px] mt-1">
                          d虏 = (x-渭)^T(x-渭) = ||x-渭||虏
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>绛夎窛绾匡細</strong><br/>
                        d = 1 浠ｈ〃<strong>姝ｅ渾</strong>
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        (x鈧?渭鈧?虏 + (x鈧?渭鈧?虏 = 1
                      </div>
                      <div className="bg-blue-50 rounded p-2 text-center">
                        <div className="w-24 h-24 mx-auto border-2 border-blue-500 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-blue-700 rounded-full"></div>
                        </div>
                        <div className="text-[10px] mt-1">鍦嗗績渭锛屽崐寰?</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2 text-sm text-center">椹皬璺濈</div>
                    <div className="text-xs text-red-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>鍏紡60-61锛?/strong><br/>
                        <div className="font-mono text-[10px] mt-1">
                          d虏 = (x-渭)^T 危^(-1) (x-渭)
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>绛夎窛绾匡細</strong><br/>
                        d = 1 浠ｈ〃<strong>妞渾</strong>
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        鑰冭檻鏁版嵁鐩稿叧鎬у拰鏂瑰樊
                      </div>
                      <div className="bg-red-50 rounded p-2 text-center">
                        <div className="w-32 h-20 mx-auto border-2 border-red-500 rounded-full flex items-center justify-center" style={{transform: 'rotate(-15deg)'}}>
                          <div className="w-2 h-2 bg-red-700 rounded-full"></div>
                        </div>
                        <div className="text-[10px] mt-1">妞渾锛岃酱闀跨敱鐗瑰緛鍊煎喅瀹?/div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">鍏抽敭鍖哄埆</div>
                  <div className="text-xs text-purple-600 space-y-1">
                    <div>鈥?<strong>娆ф皬璺濈</strong>锛氬悇鏂瑰悜绛夋潈閲嶏紝涓嶈€冭檻鐩稿叧鎬?/div>
                    <div>鈥?<strong>椹皬璺濈</strong>锛氳€冭檻鏁版嵁鍗忔柟宸粨鏋勶紝娌夸富鏂瑰悜鎷変几</div>
                    <div>鈥?瀵硅鍗忔柟宸椂锛堢嫭绔嬪彉閲忥級锛屼袱鑰呯瓑浠凤紙浠呭樊缂╂斁锛?/div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === '3d' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  3D绌洪棿锛氱悆 vs 妞悆锛圖=3锛?
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm text-center">娆ф皬璺濈</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>鍏紡58锛?/strong><br/>
                        d = 1 浠ｈ〃<strong>姝ｇ悆浣?/strong>
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        (x鈧?渭鈧?虏 + (x鈧?渭鈧?虏 + (x鈧?渭鈧?虏 = 1
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>鐗圭偣锛?/strong><br/>
                        鈥?鍦嗗績浣嶄簬渭<br/>
                        鈥?鍗婂緞涓?<br/>
                        鈥?鍚勬柟鍚戠瓑闀?br/>
                        鈥?D>3锛氳秴鐞冧綋
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2 text-sm text-center">椹皬璺濈</div>
                    <div className="text-xs text-red-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>鍏紡65-66锛?/strong><br/>
                        d = 1 浠ｈ〃<strong>妞悆</strong>
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        (x鈧?渭鈧?虏/蟽鈧伮?+ (x鈧?渭鈧?虏/蟽鈧偮?+ (x鈧?渭鈧?虏/蟽鈧兟?= 1
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>鐗圭偣锛?/strong><br/>
                        鈥?鍦嗗績浣嶄簬渭<br/>
                        鈥?涓変釜鍗婁富杞达細鈭毼烩倎, 鈭毼烩倐, 鈭毼烩們<br/>
                        鈥?鏂瑰悜鐢辩壒寰佸悜閲忓喅瀹?br/>
                        鈥?D>3锛氳秴妞悆
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">鐗瑰緛鍊煎垎瑙ｇ殑浣滅敤锛堝叕寮?4锛?/div>
                  <div className="text-xs text-amber-600 space-y-2">
                    <div className="bg-white rounded p-3">
                      瀵瑰崗鏂瑰樊鐭╅樀危杩涜鐗瑰緛鍊煎垎瑙ｏ細<br/>
                      <div className="font-mono text-[10px] mt-1">
                        危 = V螞V^T锛屛?= diag([位鈧? 位鈧? 位鈧僝)
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white rounded p-2">
                        <strong>鐗瑰緛鍊硷細</strong><br/>
                        鍐冲畾妞悆鍗婁富杞撮暱搴?br/>
                        鈭毼烩倎, 鈭毼烩倐, 鈭毼烩們
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>鐗瑰緛鍚戦噺锛?/strong><br/>
                        鍐冲畾妞悆涓昏酱鏂瑰悜<br/>
                        v鈧? v鈧? v鈧?
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'contour' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  绛夎窛绾匡細鍚屽績鍦?vs 鍚屽績妞渾
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm text-center">娆ф皬璺濈绛夎窛绾?/div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        褰揹鍙栦笉鍚屽€兼椂锛?br/>
                        绛夎窛绾挎槸<strong>鍚屽績鍦?/strong>
                      </div>
                      <div className="bg-blue-50 rounded p-3">
                        <div className="space-y-2">
                          {[1, 2, 3, 4].map(d => (
                            <div key={d} className="flex items-center gap-2">
                              <div 
                                className="border-2 border-blue-500 rounded-full"
                                style={{
                                  width: `${d * 16}px`,
                                  height: `${d * 16}px`,
                                  minWidth: `${d * 16}px`,
                                  minHeight: `${d * 16}px`
                                }}
                              ></div>
                              <span className="text-[10px]">d = {d}</span>
                            </div>
                          ))}
                        </div>
                        <div className="text-center mt-2 text-[10px]">
                          涓€灞傚眰鍚屽績鍦?
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>鐗圭偣锛?/strong><br/>
                        鈥?鍚勬柟鍚戣窛绂诲闀跨浉鍚?br/>
                        鈥?鍚勫悜鍚屾€?
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2 text-sm text-center">椹皬璺濈绛夎窛绾?/div>
                    <div className="text-xs text-red-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        褰揹鍙栦笉鍚屽€兼椂锛?br/>
                        绛夎窛绾挎槸<strong>鍚屽績妞渾</strong>
                      </div>
                      <div className="bg-red-50 rounded p-3">
                        <div className="space-y-2">
                          {[1, 2, 3, 4].map(d => (
                            <div key={d} className="flex items-center gap-2">
                              <div 
                                className="border-2 border-red-500 rounded-full"
                                style={{
                                  width: `${d * 20}px`,
                                  height: `${d * 12}px`,
                                  minWidth: `${d * 20}px`,
                                  minHeight: `${d * 12}px`,
                                  transform: 'rotate(-15deg)'
                                }}
                              ></div>
                              <span className="text-[10px]">d = {d}</span>
                            </div>
                          ))}
                        </div>
                        <div className="text-center mt-2 text-[10px]">
                          涓€灞傚眰鍚屽績妞渾
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>鐗圭偣锛?/strong><br/>
                        鈥?娌夸富鏂瑰悜鎷変几<br/>
                        鈥?鍚勫悜寮傛€?
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">瀹為檯鎰忎箟</div>
                  <div className="text-xs text-green-600 space-y-1">
                    <div>鈥?<strong>娆ф皬璺濈</strong>锛氱畝鍗曠洿瑙傦紝浣嗗拷鐣ユ暟鎹粨鏋?/div>
                    <div>鈥?<strong>椹皬璺濈</strong>锛氳€冭檻鏁版嵁鍗忔柟宸紝鏇寸鍚堟暟鎹垎甯?/div>
                    <div>鈥?鍦?strong>楂樻柉鍒嗗竷</strong>涓紝椹皬璺濈d=1瀵瑰簲68%缃俊妞渾</div>
                    <div>鈥?d=2瀵瑰簲95%缃俊妞渾锛宒=3瀵瑰簲99.7%缃俊妞渾</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'computation' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  楦㈠熬鑺辨暟鎹細璁＄畻鍘熺偣鍒拌川蹇冪殑璺濈
                </div>

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg p-4">
                    <div className="font-bold text-slate-700 mb-2 text-sm">鏁版嵁璁惧畾</div>
                    <div className="text-xs text-slate-600 space-y-2">
                      <div className="grid md:grid-cols-2 gap-2">
                        <div className="bg-white rounded p-3">
                          <strong>鍘熺偣锛?/strong><br/>
                          <div className="font-mono text-[10px]">
                            x = [0, 0, 0, 0]
                          </div>
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>璐ㄥ績锛堝叕寮?9锛夛細</strong><br/>
                          <div className="font-mono text-[10px]">
                            渭 = [{mu.map(v => v.toFixed(3)).join(', ')}]
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">娆ф皬璺濈璁＄畻</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        d = ||渭 - 0|| = 鈭?渭鈧伮?+ 渭鈧偮?+ 渭鈧兟?+ 渭鈧劼?
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="font-mono text-[10px] space-y-1">
                          <div>= 鈭?{mu.map(v => `${v.toFixed(3)}虏`).join(' + ')})</div>
                          <div>= 鈭?{mu.map(v => (v*v).toFixed(3)).join(' + ')})</div>
                          <div>= 鈭歿mu.reduce((sum, v) => sum + v*v, 0).toFixed(3)}</div>
                          <div className="text-blue-700 font-bold">= {euclideanDist.toFixed(4)} cm</div>
                        </div>
                      </div>
                      <div className="bg-blue-50 rounded p-2">
                        <strong>娉ㄦ剰锛?/strong>娆ф皬璺濈<strong>鏈夊崟浣?/strong>锛堝帢绫筹級
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2 text-sm">椹皬璺濈璁＄畻锛堝叕寮?7-68锛?/div>
                    <div className="text-xs text-red-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        d虏 = (0-渭)^T 危^(-1) (0-渭) = 渭^T 危^(-1) 渭
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="font-mono text-[10px]">
                          闇€瑕佺敤鍒板崗鏂瑰樊鐭╅樀鐨勯€嗭紙闆嗕腑鐭╅樀锛夛細<br/>
                          危^(-1)鐨勮绠楁秹鍙婄煩闃垫眰閫?
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="font-mono text-[10px] space-y-1">
                          <div>d虏 = {mahalanobisDist2.toFixed(3)}</div>
                          <div>d = 鈭歿mahalanobisDist2.toFixed(3)}</div>
                          <div className="text-red-700 font-bold">= {mahalanobisDist.toFixed(4)}</div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded p-2">
                        <strong>娉ㄦ剰锛?/strong>椹皬璺濈<strong>鏃犻噺绾?/strong><br/>
                        鎴栬€呰鍗曚綅鏄?strong>鏍囧噯宸?/strong>锛?1.3686涓潎鏂瑰樊
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">瀵规瘮缁撴灉</div>
                    <div className="text-xs text-purple-600">
                      <div className="grid md:grid-cols-2 gap-2">
                        <div className="bg-white rounded p-3">
                          <strong>娆ф皬璺濈锛?/strong><br/>
                          <span className="text-lg font-bold text-blue-600">{euclideanDist.toFixed(4)}</span> cm
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>椹皬璺濈锛?/strong><br/>
                          <span className="text-lg font-bold text-red-600">{mahalanobisDist.toFixed(4)}</span> 
                          <span className="text-[10px]"> (鏍囧噯宸?</span>
                        </div>
                      </div>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>涓轰粈涔堜笉鍚岋紵</strong><br/>
                        鈥?娆ф皬璺濈锛氱畝鍗曠殑鍑犱綍璺濈<br/>
                        鈥?椹皬璺濈锛氳€冭檻浜嗘暟鎹殑鍗忔柟宸粨鏋?br/>
                        鈥?椹皬璺濈鏇磋兘鍙嶆槧鏁版嵁鐨?鐪熷疄"璺濈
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
          <li><strong>娆ф皬璺濈</strong> 鈥?浜屾鍨嬶細d虏 = (x-渭)^T(x-渭)锛岀瓑璺濈嚎鏄渾/鐞?/li>
          <li><strong>椹皬璺濈</strong> 鈥?浜屾鍨嬶細d虏 = (x-渭)^T 危^(-1) (x-渭)锛岀瓑璺濈嚎鏄き鍦?妞悆</li>
          <li><strong>鍗曚綅宸紓</strong> 鈥?娆ф皬鏈夊崟浣嶏紝椹皬鏃犲崟浣嶏紙鎴栨爣鍑嗗樊锛?/li>
          <li><strong>鍑犱綍鎰忎箟</strong> 鈥?椹皬璺濈鑰冭檻鏁版嵁鍗忔柟宸粨鏋勶紝鏇寸鍚堟暟鎹垎甯?/li>
          <li><strong>鐗瑰緛鍊间綔鐢?/strong> 鈥?妞渾/妞悆鐨勫崐涓昏酱鐢扁垰位獗煎喅瀹?/li>
          <li><strong>搴旂敤</strong> 鈥?椹皬璺濈鐢ㄤ簬寮傚父妫€娴嬨€佸垎绫汇€佽仛绫荤瓑</li>
        </ul>
      </div>
    </div>
  );
}
