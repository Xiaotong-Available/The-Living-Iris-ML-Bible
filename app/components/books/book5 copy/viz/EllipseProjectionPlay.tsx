'use client';
import { useState } from 'react';

export default function EllipseProjectionPlay() {
  const [viewMode, setViewMode] = useState<'姝ｇ煩褰? | '涓昏酱鐭╁舰' | '鍒囩嚎'>('姝ｇ煩褰?);
  
  // Iris data statistics
  const mu1 = 5.8433;
  const mu2 = 3.0573;
  const sigma1 = Math.sqrt(0.6856);
  const sigma2 = Math.sqrt(0.1899);
  
  // Eigenvalues and eigenvectors (from PCA)
  const lambda1 = 0.6939; // largest eigenvalue
  const lambda2 = 0.1817; // smallest eigenvalue
  const sqrt_lambda1 = Math.sqrt(lambda1);
  const sqrt_lambda2 = Math.sqrt(lambda2);
  
  // Diagonal length and area calculations
  const diagonalNormal = Math.sqrt(sigma1 * sigma1 + sigma2 * sigma2);
  const areaNormal = 4 * sigma1 * sigma2;
  const diagonalPCA = Math.sqrt(lambda1 + lambda2);
  const areaPCA = 4 * Math.sqrt(lambda1 * lambda2);

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 浠ユき鍦嗘姇褰变负瑙嗚鐪嬬嚎鎬у彉鎹?
        </h3>
        <p className="text-sm text-slate-500">Linear Transformation from Ellipse Projection Perspective</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鐭╁舰绫诲瀷</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('姝ｇ煩褰?)}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === '姝ｇ煩褰?
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                "姝?鐭╁舰
              </button>
              <button
                onClick={() => setViewMode('涓昏酱鐭╁舰')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === '涓昏酱鐭╁舰'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                "涓昏酱"鐭╁舰
              </button>
              <button
                onClick={() => setViewMode('鍒囩嚎')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === '鍒囩嚎'
                    ? 'bg-green-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                妞渾鍒囩嚎
              </button>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>鍗忔柟宸煩闃靛弬鏁帮細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                蟽鈧?= {sigma1.toFixed(4)}<br/>
                蟽鈧?= {sigma2.toFixed(4)}<br/>
                位鈧?= {lambda1.toFixed(4)}<br/>
                位鈧?= {lambda2.toFixed(4)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {viewMode === '姝ｇ煩褰? && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                    "姝?鐭╁舰锛堝浘12锛?
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">瀹氫箟</div>
                    <div className="text-xs text-blue-600">
                      <p>濡傚浘12鎵€绀猴紝涓変釜"姝?鐭╁舰鐨勫洓鏉¤竟鍒嗗埆鍜岄┈姘忚窛绂讳负1銆?銆?鐨勬き鍦嗙浉鍒囥€?/p>
                      <p className="mt-2">
                        鍏朵腑锛屽拰椹皬璺濈涓?鐨勭煩褰㈢浉鍒囩殑鐭╁舰鐨勯暱銆佸鍒嗗埆涓?strong>2蟽鈧併€?蟽鈧?/strong>銆?
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="font-bold text-green-700 mb-2 text-sm">鐭╁舰闈㈢Н</div>
                      <div className="text-xs text-green-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-sm">
                          闈㈢Н = 4蟽鈧佅冣倐
                        </div>
                        <div className="bg-green-100 rounded p-3 font-mono text-center text-lg">
                          = 4 脳 {sigma1.toFixed(4)} 脳 {sigma2.toFixed(4)}<br/>
                          = {areaNormal.toFixed(4)}
                        </div>
                      </div>
                    </div>

                    <div className="bg-amber-50 rounded-lg p-4">
                      <div className="font-bold text-amber-700 mb-2 text-sm">瀵硅绾块暱搴?/div>
                      <div className="text-xs text-amber-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          瀵硅绾?= 鈭?蟽鈧伮?+ 蟽鈧偮?<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 鈭歵r(危)
                        </div>
                        <div className="bg-amber-100 rounded p-3 font-mono text-center text-lg">
                          = {diagonalNormal.toFixed(4)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">1/4鐭╁舰锛堥槾褰卞尯鍩燂級</div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <p>涓婁竴绔犵壒鍒己璋冨浘12涓槾褰卞尯鍩熷搴旂殑1/4鐭╁舰銆?/p>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="bg-white rounded p-2">
                          <strong>闈㈢Н锛?/strong><br/>
                          <span className="font-mono">蟽鈧佅冣倐 = {(sigma1 * sigma2).toFixed(4)}</span>
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>瀵硅绾匡細</strong><br/>
                          <span className="font-mono">鈭?蟽鈧伮?+ 蟽鈧偮? = {diagonalNormal.toFixed(4)}</span>
                        </div>
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        杩欎釜鍊兼槸鍏跺崗鏂瑰樊杩圭殑骞虫柟鏍癸細鈭歵r(危) = 鈭?蟽鈧伮?+ 蟽鈧偮?
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-indigo-700 mb-2 text-sm">鐭╁舰杈圭殑浣嶇疆</div>
                    <div className="text-xs text-indigo-600 space-y-2">
                      <p>鏍规嵁鏈珷鏈夊叧闅忔満鍙橀噺绾挎€у彉鎹㈠唴瀹癸紝濡傚浘12鎵€绀猴細</p>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>涓変釜鐭╁舰"闀胯竟"鎵€鍦ㄤ綅缃細</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          <li>渭鈧?卤 蟽鈧?/li>
                          <li>渭鈧?卤 2蟽鈧?/li>
                          <li>渭鈧?卤 3蟽鈧?/li>
                        </ul>
                      </div>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>"瀹借竟"鎵€鍦ㄤ綅缃細</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          <li>渭鈧?卤 蟽鈧?/li>
                          <li>渭鈧?卤 2蟽鈧?/li>
                          <li>渭鈧?卤 3蟽鈧?/li>
                        </ul>
                      </div>
                      <div className="bg-amber-100 rounded p-2 mt-2">
                        <strong>杩欏苟涓嶆槸宸у悎锛?/strong>鏈妭鍚庣画灏嗙敤鏁板宸ュ叿鍔犱互璇佹槑銆?
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {viewMode === '涓昏酱鐭╁舰' && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                    "涓昏酱"鐭╁舰锛堝浘13-14锛?
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4 mb-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">鏃犳暟涓棆杞煩褰紙鍥?3锛?/div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <p>濡傚浘13鎵€绀猴紝鍜岄┈姘忚窛绂讳负1鐨勬き鍦嗙浉鍒囩殑鐭╁舰鏈?strong>鏃犳暟涓?/strong>銆?/p>
                      <p className="mt-2">
                        瑙傚療杩欎簺鐭╁舰锛屽ぇ瀹惰兘澶熷彂鐜板畠浠殑<strong>椤剁偣浣嶄簬姝ｅ渾涔嬩笂</strong>銆?
                      </p>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>閲嶈鎬ц川锛?/strong><br/>
                        杩欐剰鍛崇潃杩欎簺鐭╁舰鐨?strong>瀵硅绾块暱搴︾浉鍚?/strong>锛岄兘鏄?br/>
                        <span className="font-mono">2鈭?位鈧?+ 位鈧? = {(2 * diagonalPCA).toFixed(4)}</span>
                      </div>
                      <div className="bg-amber-100 rounded p-2 mt-2 text-[10px]">
                        鎯宠璇佹槑杩欎釜瑙傚療锛岄渶瑕佺敤鍒扮煩闃佃抗鐨勬€ц川锛岃瘉鏄庣暀缁欏ぇ瀹惰嚜琛屽畬鎴愩€?
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-lg p-4 mb-4">
                    <div className="font-bold text-indigo-700 mb-2 text-sm">"涓昏酱"鐭╁舰锛堝浘14锛?/div>
                    <div className="text-xs text-indigo-600 space-y-2">
                      <p>
                        闄や簡鍥?2涓殑"姝?鐭╁舰涔嬪锛岃繕鏈変竴涓?鏃嬭浆"鐭╁舰鐗瑰埆鍊煎緱鎴戜滑鍏虫敞銆?br/>
                        杩欏氨鏄浘14鎵€绀虹殑<strong>"涓昏酱"鐭╁舰</strong>銆?
                      </p>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>涓轰粈涔堝彨"涓昏酱"鐭╁舰锛?/strong><br/>
                        鍥犱负杩欎釜鐭╁舰鐨勫洓鏉¤竟<strong>骞宠浜庢き鍦嗙殑涓ゆ潯涓昏酱</strong>锛堥暱杞淬€佺煭杞达級銆?
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="font-bold text-green-700 mb-2 text-sm">涓昏酱鐭╁舰闈㈢Н</div>
                      <div className="text-xs text-green-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          闈㈢Н = 4鈭?位鈧佄烩倐)<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;= 4鈭歞et(危)
                        </div>
                        <div className="bg-green-100 rounded p-3 font-mono text-center text-lg">
                          = {areaPCA.toFixed(4)}
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="font-bold text-blue-700 mb-2 text-sm">瀵硅绾块暱搴?/div>
                      <div className="text-xs text-blue-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          瀵硅绾?= 鈭?位鈧?+ 位鈧?<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 鈭歵r(螞)
                        </div>
                        <div className="bg-blue-100 rounded p-3 font-mono text-center text-lg">
                          = {diagonalPCA.toFixed(4)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-red-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2 text-sm">鏁板宸ュ叿</div>
                    <div className="text-xs text-red-600">
                      <p>
                        鑰?strong>鐗瑰緛鍊煎垎瑙ｅ崗鏂瑰樊鐭╅樀</strong>灏辨槸鑾峰緱妞渾涓昏酱鏂瑰悜銆侀暱杞撮暱搴︺€佺煭杞撮暱搴︾殑鏁板宸ュ叿銆?
                      </p>
                      <div className="bg-white rounded p-3 mt-2">
                        璇峰ぇ瀹舵牴鎹笂涓€绔犲唴瀹硅嚜琛屽垎鏋愬浘14涓拰椹皬璺濈涓?妞渾鐩稿垏鐨?涓昏酱"鐭╁舰鐨勫嚑浣曠壒寰併€?
                      </div>
                      <div className="bg-white rounded p-3 mt-2">
                        璇峰ぇ瀹跺洖蹇嗗崗鏂瑰樊鐗瑰緛鍊煎垎瑙ｅ緱鍒扮殑鐗瑰緛鍊煎拰鎶曞奖鑾峰緱鐨勪袱涓垎甯冪殑<strong>鏂瑰樊銆佹爣鍑嗗樊</strong>鍏崇郴銆?
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-amber-50 rounded-lg p-4">
                    <div className="font-bold text-amber-700 mb-2 text-sm">涓ょ鐭╁舰瀵规瘮</div>
                    <div className="text-xs text-amber-600">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white rounded p-2">
                          <strong>"姝?鐭╁舰锛?/strong><br/>
                          杈瑰钩琛屼簬鍧愭爣杞?br/>
                          闀垮锛?蟽鈧? 2蟽鈧?
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>"涓昏酱"鐭╁舰锛?/strong><br/>
                          杈瑰钩琛屼簬涓昏酱<br/>
                          闀垮锛?鈭毼烩倎, 2鈭毼烩倐
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {viewMode === '鍒囩嚎' && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                    妞渾鍒囩嚎锛堝浘15锛?
                  </div>

                  <div className="bg-green-50 rounded-lg p-4 mb-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">缁樺埗鏃嬭浆鐭╁舰鐨勬柟娉?/div>
                    <div className="text-xs text-green-600 space-y-2">
                      <p>澶у鍙兘濂藉濡備綍缁樺埗鍥?3杩欑粍鏃嬭浆鐭╁舰銆?/p>
                      <p className="mt-2">濡傚浘15鎵€绀猴紝棣栧厛锛岃绠楁き鍦嗗渾蹇兾煎拰妞渾涓婁换鎰忎竴鐐筽鍒囩嚎鐨勮窛绂籬銆?/p>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>姝ラ锛?/strong>
                        <ol className="list-decimal list-inside mt-1 space-y-1">
                          <li>2h灏辨槸鐭╁舰涓€鏉¤竟闀垮害</li>
                          <li>鍒囩嚎鐨勬搴﹀悜閲弉鍙互鐢ㄦ潵瀹氫綅鐭╁舰鐨勬棆杞搴?/li>
                          <li>鏍规嵁鐭╁舰鐨勫瑙掔嚎闀垮害涓?鈭?位鈧?位鈧?锛屽緱鍒扮煩褰㈠彟澶栦竴鏉¤竟鐨勯暱搴?/li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">闂锛氬浣曡绠梙鍜宯锛?/div>
                    <div className="text-xs text-blue-600">
                      <p>鎴戜滑鍦ㄣ€婄煩闃靛姏閲忋€嬬20绔犱粙缁嶈繃濡備綍姹傝В妞渾鍒囩嚎銆?/p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-purple-50 rounded-lg p-4">
                      <div className="font-bold text-purple-700 mb-2 text-sm">妞渾瑙ｆ瀽寮忥紙鍏紡50锛?/div>
                      <div className="text-xs text-purple-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          (x - 渭)岬€危鈦宦?x - 渭) - 1 = 0
                        </div>
                      </div>
                    </div>

                    <div className="bg-indigo-50 rounded-lg p-4">
                      <div className="font-bold text-indigo-700 mb-2 text-sm">鐐筽鍦ㄦき鍦嗕笂锛堝叕寮?1锛?/div>
                      <div className="text-xs text-indigo-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          (p - 渭)岬€危鈦宦?p - 渭) - 1 = 0
                        </div>
                      </div>
                    </div>

                    <div className="bg-cyan-50 rounded-lg p-4">
                      <div className="font-bold text-cyan-700 mb-2 text-sm">瀹氫箟鍑芥暟f(x)锛堝叕寮?2锛?/div>
                      <div className="text-xs text-cyan-600 space-y-2">
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          f(x) = (x - 渭)岬€危鈦宦?x - 渭) - 1 = 0
                        </div>
                      </div>
                    </div>

                    <div className="bg-amber-50 rounded-lg p-4">
                      <div className="font-bold text-amber-700 mb-2 text-sm">姊害鍚戦噺n锛堝叕寮?3-54锛?/div>
                      <div className="text-xs text-amber-600 space-y-2">
                        <p>f(x)瀵箈姹傚亸瀵间究寰楀埌姊害鍚戦噺n锛?/p>
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          n = 鈭噁(x) = 2危鈦宦?x - 渭)
                        </div>
                        <p className="mt-2">涔熷氨鏄锛屽浘13涓き鍦嗕笂p鐐瑰鍒囩嚎鐨勬硶鍚戦噺涓猴細</p>
                        <div className="bg-white rounded p-3 font-mono text-xs">
                          n = 2危鈦宦?p - 渭)
                        </div>
                        <div className="bg-amber-100 rounded p-2 mt-2 text-[10px]">
                          涓婂紡鐢ㄥ埌浜嗐€婄煩闃靛姏閲忋€嬬17绔犵殑澶氬厓寰垎銆?
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="font-bold text-green-700 mb-2 text-sm">璺濈h鐨勮绠?/div>
                      <div className="text-xs text-green-600 space-y-2">
                        <p>
                          鍒囩偣p鍜屾き鍦嗗渾蹇兾肩殑璺濈鍚戦噺p - 渭锛屽搴斿浘13涓殑缁胯壊绠ご銆?br/>
                          鑰岃窛绂籬灏辨槸鍚戦噺p - 渭鍦ㄦ搴﹀悜閲弉涓婄殑<strong>鏍囬噺鎶曞奖</strong>銆?
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-slate-100 rounded-lg p-4">
                    <div className="font-bold text-slate-700 mb-2 text-sm">缂栫▼缁冧範</div>
                    <div className="text-xs text-slate-600">
                      <p>鏈変簡浠ヤ笂鎺ㄥ锛岃澶у鑷缂栧啓浠ｇ爜缁樺埗鍥?4銆?/p>
                      <p className="mt-2">銆婂彲瑙嗕箣缇庛€嬩竴鍐岃缁嗚瑙ｈ繃杩欐鍙鍖栦唬鐮併€?/p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>"姝?鐭╁舰</strong> 鈥?杈瑰钩琛屼簬鍧愭爣杞达紝闀垮2蟽鈧佸拰2蟽鈧傦紝闈㈢Н4蟽鈧佅冣倐</li>
          <li><strong>"涓昏酱"鐭╁舰</strong> 鈥?杈瑰钩琛屼簬妞渾涓昏酱锛岄暱瀹?鈭毼烩倎鍜?鈭毼烩倐锛岄潰绉?鈭?位鈧佄烩倐)</li>
          <li><strong>瀵硅绾挎亽瀹?/strong> 鈥?鎵€鏈夌浉鍒囩煩褰㈢殑瀵硅绾块暱搴︾浉鍚岋紝绛変簬2鈭歵r(危)</li>
          <li><strong>妞渾鍒囩嚎</strong> 鈥?娉曞悜閲弉 = 2危鈦宦?p - 渭)锛岀敤浜庤绠楁棆杞煩褰?/li>
          <li><strong>鎶曞奖瀵瑰簲</strong> 鈥?鐭╁舰杈圭殑浣嶇疆瀵瑰簲渭 卤 d蟽锛宒=1,2,3</li>
        </ul>
      </div>
    </div>
  );
}
