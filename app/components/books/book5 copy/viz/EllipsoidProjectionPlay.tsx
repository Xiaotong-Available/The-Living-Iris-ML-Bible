'use client';
import { useState } from 'react';

export default function EllipsoidProjectionPlay() {
  const [viewMode, setViewMode] = useState<'concept' | 'projection3d' | 'projection2d' | 'rectangle'>('concept');
  const [selectedProjection, setSelectedProjection] = useState('123');

  // Iris eigenvalues
  const eigenvalues = [4.228, 0.242, 0.078, 0.024];
  const axes4D = eigenvalues.map(v => Math.sqrt(v));

  // Center
  const mu = [5.843, 3.057, 3.758, 1.199];

  // Projection covariance matrices (examples)
  const Sigma123 = [
    [0.686, -0.042, 1.274],
    [-0.042, 0.190, -0.330],
    [1.274, -0.330, 3.116]
  ];

  const Sigma12 = [
    [0.686, -0.042],
    [-0.042, 0.190]
  ];

  // Eigenvalues for Sigma_123
  const eigenvalues123 = [3.691, 0.241, 0.059];
  const axes3D = eigenvalues123.map(v => Math.sqrt(v));

  // Eigenvalues for Sigma_12
  const eigenvalues12 = [0.689, 0.186];
  const axes2D = eigenvalues12.map(v => Math.sqrt(v));

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃帹 鍑犱綍瑙嗚锛氳秴妞悆銆佹き鐞冦€佹き鍦?
        </h3>
        <p className="text-sm text-slate-500">Geometric Perspective: Hyperellipsoid, Ellipsoid, Ellipse</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず鍐呭</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('concept')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'concept'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                瓒呮き鐞冩蹇?
              </button>
              <button
                onClick={() => setViewMode('projection3d')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'projection3d'
                    ? 'bg-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                3D鎶曞奖
              </button>
              <button
                onClick={() => setViewMode('projection2d')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'projection2d'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                2D鎶曞奖
              </button>
              <button
                onClick={() => setViewMode('rectangle')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'rectangle'
                    ? 'bg-green-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鐭╁舰闈㈢Н
              </button>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>鍏紡69-71锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                4D瓒呮き鐞?br/>
                涓績锛毼?br/>
                鍗婁富杞达細鈭毼烩奔
              </div>
            </div>
          </div>

          {viewMode === 'projection3d' && (
            <div className="bg-indigo-100 rounded-lg p-4">
              <div className="text-xs text-indigo-700 space-y-2">
                <div><strong>閫夋嫨鎶曞奖锛?/strong></div>
                <select 
                  value={selectedProjection}
                  onChange={(e) => setSelectedProjection(e.target.value)}
                  className="w-full px-2 py-1 rounded text-xs"
                >
                  <option value="123">x鈧亁鈧倄鈧?/option>
                  <option value="124">x鈧亁鈧倄鈧?/option>
                  <option value="134">x鈧亁鈧儀鈧?/option>
                  <option value="234">x鈧倄鈧儀鈧?/option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'concept' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  鍥涚淮绌洪棿鐨?鏃嬭浆"瓒呮き鐞冿紙D=4锛?
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">瓒呮き鐞冨畾涔?/div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <p>鏍规嵁绗?3.6鑺傦紝濡傛灉D=4锛岄┈姘忚窛绂籨=1鐨勭偣闆嗘瀯鎴愬洓缁寸┖闂粹劃鈦翠腑鍦嗗績浣嶄簬渭鐨勮秴妞悆锛?/p>
                    <div className="font-mono bg-white rounded p-3 text-[10px]">
                      (x-渭)^T 危^(-1) (x-渭) = 1
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-cyan-700 mb-2 text-sm">鍦嗗績浣嶇疆锛堝叕寮?9锛?/div>
                    <div className="text-xs text-cyan-600">
                      <p>瀵逛簬楦㈠熬鑺辨牱鏈暟鎹甔锛岃秴妞悆鐨勫渾蹇冧綅浜嶦(X)锛?/p>
                      <div className="font-mono bg-white rounded p-2 mt-2 text-[10px]">
                        渭 = E(X) = [{mu.join(', ')}]^T
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-indigo-700 mb-2 text-sm">鍗婁富杞撮暱搴︼紙鍏紡70锛?/div>
                    <div className="text-xs text-indigo-600">
                      <p>鏍规嵁鐗瑰緛鍊煎垎瑙Ｎ?= V螞V^T锛岃秴妞悆鐨勫洓涓崐涓昏酱闀垮害涓猴細</p>
                      <div className="grid grid-cols-4 gap-2 mt-2">
                        {axes4D.map((axis, i) => (
                          <div key={i} className="bg-white rounded p-2 text-center">
                            <div className="font-bold text-indigo-700">鈭毼粄i+1}</div>
                            <div className="text-[10px]">{axis.toFixed(3)}</div>
                          </div>
                        ))}
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        浠庡ぇ鍒板皬锛歿axes4D[0].toFixed(3)} > {axes4D[1].toFixed(3)} > {axes4D[2].toFixed(3)} > {axes4D[3].toFixed(3)}
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">涓昏酱鏂瑰悜锛堝叕寮?1锛?/div>
                    <div className="text-xs text-purple-600">
                      <p>鈩濃伌涓秴妞悆鍥涗釜涓昏酱鏂瑰悜瀵瑰簲V鐨勫洓涓垪鍚戦噺锛?/p>
                      <div className="font-mono bg-white rounded p-2 mt-2 text-[10px]">
                        V = [v鈧? v鈧? v鈧? v鈧刔<br/>
                        鐗瑰緛鍚戦噺鏋勬垚姝ｄ氦鍩?
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">鍙鍖栨寫鎴?/div>
                  <div className="text-xs text-amber-600">
                    <p>
                      鍦ㄧ焊闈笂寰堥毦鍙鍖栦竴涓洓缁寸┖闂寸殑瓒呮き鐞冦€?br/>
                      鍥犳鎴戜滑閫夋嫨鐢?strong>鎶曞奖</strong>鐨勫姙娉曞皢瓒呮き鐞冩姇褰卞湪涓嶅悓涓夌淮绌洪棿銆佷簩缁村钩闈笂銆?
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'projection3d' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  "鏃嬭浆"瓒呮き鐞冩姇褰卞埌涓夌淮绌洪棿
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">鎶曞奖鏂规硶锛堝叕寮?2-75锛?/div>
                  <div className="text-xs text-indigo-600 space-y-2">
                    <p>浠鈧亁鈧倄鈧冧笁缁寸┖闂翠负渚嬶細</p>
                    <div className="space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>姝ラ1锛氬崗鏂瑰樊鐭╅樀鎶曞奖</strong><br/>
                        浠?脳4鍗忔柟宸煩闃滴?鎶曞奖"鍒皒鈧亁鈧倄鈧冪┖闂达細
                        <div className="font-mono text-[10px] mt-1">
                          危鈧佲倐鈧?= [I鈧?0] 危 [I鈧?0]^T
                        </div>
                        鐩稿綋浜庢秷鍘晃ｇ殑绗?琛屽拰绗?鍒?
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>姝ラ2锛氭暟鎹姇褰?/strong><br/>
                        鍘熷鏁版嵁鐭╅樀X鈧佲倕鈧€鈧撯倓鎶曞奖寰楀埌X鈧佲倐鈧冿細
                        <div className="font-mono text-[10px] mt-1">
                          X鈧佲倐鈧?= X [I鈧?0]^T = [x鈧? x鈧? x鈧僝
                        </div>
                        鐩稿綋浜庝繚鐣橷鐨勫墠涓夊垪鏁版嵁
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>姝ラ3锛氳川蹇冩姇褰?/strong><br/>
                        鍥涚淮绌洪棿瓒呮き鐞冪殑鍦嗗績E(X)鍦ㄤ笁缁寸┖闂寸殑浣嶇疆锛?
                        <div className="font-mono text-[10px] mt-1">
                          E(X)鈧佲倐鈧?= [5.843, 3.057, 3.758]^T
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">危鈧佲倐鈧冪殑鐗瑰緛鍊煎垎瑙ｏ紙鍏紡77锛?/div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="grid grid-cols-3 gap-2">
                      {axes3D.map((axis, i) => (
                        <div key={i} className="bg-white rounded p-2">
                          <div className="font-bold text-blue-700 text-center">涓昏酱{i+1}</div>
                          <div className="text-[10px] text-center">鈭毼粄i+1} = {axis.toFixed(3)} cm</div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      涓夌淮妞悆鐨勫崐闀胯酱銆佹闀胯酱銆佸崐鐭酱
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">鍥涚3D鎶曞奖</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className={`rounded p-3 ${selectedProjection === '123' ? 'bg-indigo-100 ring-2 ring-indigo-500' : 'bg-slate-50'}`}>
                        <strong>x鈧亁鈧倄鈧冪┖闂达紙鍥?5a锛?/strong><br/>
                        危鈧佲倐鈧?= 危鐨勫墠3脳3瀛愮煩闃?
                      </div>
                      <div className={`rounded p-3 ${selectedProjection === '124' ? 'bg-indigo-100 ring-2 ring-indigo-500' : 'bg-slate-50'}`}>
                        <strong>x鈧亁鈧倄鈧勭┖闂达紙鍥?5b锛?/strong><br/>
                        危鈧佲倐鈧?= 鍘绘帀绗?琛屽垪
                      </div>
                      <div className={`rounded p-3 ${selectedProjection === '134' ? 'bg-indigo-100 ring-2 ring-indigo-500' : 'bg-slate-50'}`}>
                        <strong>x鈧亁鈧儀鈧勭┖闂达紙鍥?5c锛?/strong><br/>
                        危鈧佲們鈧?= 鍘绘帀绗?琛屽垪
                      </div>
                      <div className={`rounded p-3 ${selectedProjection === '234' ? 'bg-indigo-100 ring-2 ring-indigo-500' : 'bg-slate-50'}`}>
                        <strong>x鈧倄鈧儀鈧勭┖闂达紙鍥?5d锛?/strong><br/>
                        危鈧傗們鈧?= 鍘绘帀绗?琛屽垪
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">閲嶈璇存槑</div>
                  <div className="text-xs text-amber-600 space-y-1">
                    <div>鈥?鎶曞奖鍚庡緱鍒扮殑鏄?strong>妞悆</strong>锛?缁达級</div>
                    <div>鈥?妞悆鐨勪富杞存柟鍚戦渶瑕佸鎶曞奖鍚庣殑鍗忔柟宸煩闃佃繘琛岀壒寰佸€煎垎瑙?/div>
                    <div>鈥?杩欎簺涓昏酱鏂瑰悜<strong>涓嶆槸</strong>鍘?缁寸┖闂碫鍦?缁翠腑鐨勬姇褰?/div>
                    <div>鈥?鍙湁娌跨潃v_j鏂瑰悜鎶曞奖锛寁_j鐨勫垎閲忔墠浼氭秷澶?/div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'projection2d' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  "鏃嬭浆"妞悆鎶曞奖鍒颁簩缁村钩闈?
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">鎶曞奖鍒皒鈧亁鈧傚钩闈紙鍏紡79-80锛?/div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <p>灏?脳4鍗忔柟宸煩闃滴ｆ姇褰卞埌x鈧亁鈧傚钩闈細</p>
                    <div className="bg-white rounded p-3 font-mono text-[10px]">
                      危鈧佲倐 = [I鈧?0 0] 危 [I鈧?0 0]^T<br/>
                      &nbsp;&nbsp;&nbsp;= [[0.686, -0.042],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[-0.042, 0.190]]
                    </div>
                    <p className="mt-2">瀵刮ｂ倎鈧傝繘琛岀壒寰佸€煎垎瑙ｏ細</p>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {axes2D.map((axis, i) => (
                        <div key={i} className="bg-white rounded p-2">
                          <div className="font-bold text-blue-700 text-center">
                            {i === 0 ? '鍗婇暱杞? : '鍗婄煭杞?}
                          </div>
                          <div className="text-[10px] text-center">
                            鈭毼粄i+1} = {axis.toFixed(3)} cm
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">鍏2D鎶曞奖锛堝浘27锛?/div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <p>涓嶈€冭檻x_i銆亁_j椤哄簭锛屸劃鈦翠腑瓒呮き鐞冩湞x_ix_j闈㈡姇褰憋紝鍏卞彲鑾峰緱C(4,2)=6涓笉鍚屽钩闈笂鐨勬き鍦嗭細</p>
                    <div className="grid md:grid-cols-3 gap-2 mt-2">
                      {[
                        { name: 'x鈧亁鈧?, desc: '危鈧佲倐: 2脳2鐭╅樀' },
                        { name: 'x鈧亁鈧?, desc: '危鈧佲們: 閫夌1,3琛屽垪' },
                        { name: 'x鈧亁鈧?, desc: '危鈧佲倓: 閫夌1,4琛屽垪' },
                        { name: 'x鈧倄鈧?, desc: '危鈧傗們: 閫夌2,3琛屽垪' },
                        { name: 'x鈧倄鈧?, desc: '危鈧傗倓: 閫夌2,4琛屽垪' },
                        { name: 'x鈧儀鈧?, desc: '危鈧冣倓: 閫夌3,4琛屽垪' }
                      ].map((proj, i) => (
                        <div key={i} className="bg-cyan-50 rounded p-2">
                          <div className="font-bold text-cyan-700">{proj.name}骞抽潰</div>
                          <div className="text-[10px]">{proj.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">鎶曞奖灞傛</div>
                  <div className="text-xs text-green-600">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-20 text-right font-bold">4D 鈫?3D:</div>
                        <div>瓒呮き鐞?鈫?妞悆锛?绉嶏級</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-20 text-right font-bold">4D 鈫?2D:</div>
                        <div>瓒呮き鐞?鈫?妞渾锛?绉嶏級</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-20 text-right font-bold">3D 鈫?2D:</div>
                        <div>妞悆 鈫?妞渾锛?绉嶏級</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'rectangle' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  鐭╁舰鐨勯潰绉€佸瑙掔嚎闀垮害锛堝浘28锛?
                </div>

                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">妞渾涓庣煩褰?/div>
                  <div className="text-xs text-green-600 space-y-2">
                    <p>妞渾鐩稿垏浜庣煩褰㈢殑鍥涙潯杈癸紝杩欎釜鐭╁舰鍏锋湁鐗规畩鐨勫嚑浣曟€ц川锛?/p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">鏂规硶涓€锛氬钩琛屼簬鍧愭爣杞?/div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>瀹屾暣鐭╁舰锛堝浘28a锛夛細</strong><br/>
                        鍥涗釜椤剁偣锛?br/>
                        (渭鈧?蟽鈧? 渭鈧?蟽鈧?, (渭鈧?蟽鈧? 渭鈧?蟽鈧?,<br/>
                        (渭鈧?蟽鈧? 渭鈧?蟽鈧?, (渭鈧?蟽鈧? 渭鈧?蟽鈧?
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>闈㈢Н锛?/strong>
                        <div className="font-mono text-[10px] mt-1">
                          Area = 4蟽鈧佅冣倐
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>1/4鐭╁舰锛堝浘28c锛夛細</strong><br/>
                        闈㈢Н = 蟽鈧佅冣倐<br/>
                        <div className="font-mono text-[10px] mt-1">
                          瀵硅绾?= 鈭?蟽鈧伮?+ 蟽鈧偮?<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 鈭歵r(危鈧傗倱鈧?  (鍏紡81)
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">鏂规硶浜岋細骞宠浜庝富杞?/div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>瀹屾暣鐭╁舰锛堝浘28b锛夛細</strong><br/>
                        涓ょ粍瀵硅竟鍒嗗埆骞宠浜巚鈧併€乿鈧?br/>
                        锛堜富杞存柟鍚戯級
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>闈㈢Н锛堝叕寮?2锛夛細</strong>
                        <div className="font-mono text-[10px] mt-1">
                          Area = 4鈭毼烩倎鈭毼烩倐<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 4鈭?位鈧佄烩倐)<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 4鈭歞et(危鈧傗倱鈧?
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>1/4鐭╁舰锛堝浘28d锛夛細</strong><br/>
                        闈㈢Н = 鈭?位鈧佄烩倐) = 鈭歞et(危鈧傗倱鈧?<br/>
                        <div className="font-mono text-[10px] mt-1">
                          瀵硅绾?= 鈭?位鈧?+ 位鈧?<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 鈭歵r(螞鈧傗倱鈧?  (鍏紡83)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">閲嶈鎬ц川锛堝叕寮?1-83锛?/div>
                  <div className="text-xs text-amber-600 space-y-2">
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-white rounded p-3">
                        <strong>杩癸紙Trace锛夛細</strong><br/>
                        <div className="font-mono text-[10px] mt-1">
                          鈭歵r(危) = 鈭?蟽鈧伮?+ 蟽鈧偮?<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 鈭?位鈧?+ 位鈧?
                        </div>
                        瀵硅绾块暱搴︼紙鏃嬭浆涓嶅彉锛?
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>琛屽垪寮忥紙Determinant锛夛細</strong><br/>
                        <div className="font-mono text-[10px] mt-1">
                          鈭歞et(危) = 鈭?位鈧佄烩倐)
                        </div>
                        鐭╁舰闈㈢Н锛堜綋绉殑搴﹂噺锛?
                      </div>
                    </div>
                    <div className="bg-white rounded p-3 mt-2">
                      杩欐槸鏈功涓嬩竴绔犺璁ㄨ鍗忔柟宸殑閲嶈鍑犱綍鎬ц川涔嬩竴銆?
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
          <li><strong>瓒呮き鐞冿紙4D锛?/strong> 鈥?鍗婁富杞粹垰位獗硷紝涓昏酱鏂瑰悜v獗硷紝涓績渭</li>
          <li><strong>鎶曞奖鍒?D</strong> 鈥?4绉嶆き鐞冩姇褰憋紝闇€瀵规姇褰卞崗鏂瑰樊危鈧佲倐鈧冪瓑鍋氱壒寰佸€煎垎瑙?/li>
          <li><strong>鎶曞奖鍒?D</strong> 鈥?6绉嶆き鍦嗘姇褰憋紝瀵瑰簲C(4,2)=6绉嶇粍鍚?/li>
          <li><strong>鐭╁舰闈㈢Н</strong> 鈥?4蟽鈧佅冣倐锛堝潗鏍囪酱锛夋垨4鈭?位鈧佄烩倐)锛堜富杞达級</li>
          <li><strong>瀵硅绾块暱搴?/strong> 鈥?鈭歵r(危) = 鈭?位鈧?位鈧?锛屾棆杞笉鍙?/li>
          <li><strong>琛屽垪寮?/strong> 鈥?鈭歞et(危) = 鈭?位鈧佄烩倐)锛岄潰绉?浣撶Н搴﹂噺</li>
        </ul>
      </div>
    </div>
  );
}
