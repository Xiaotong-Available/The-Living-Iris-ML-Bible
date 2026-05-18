'use client';
import React, { useState } from 'react';

export default function SVDPCARelation() {
  const [showDerivation, setShowDerivation] = useState(false);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃敆 SVD涓嶱CA鐨勫叧绯?
        </h3>
        <p className="text-sm text-slate-600">
          鐞嗚В濂囧紓鍊煎垎瑙ｅ浣曠敤浜庝富鎴愬垎鍒嗘瀽
        </p>
      </div>

      {/* 鏍稿績鍏崇郴 */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-4">
        <h4 className="font-bold text-blue-800 mb-3">馃搻 鏍稿績鍏紡閾炬潯</h4>
        
        <div className="space-y-4">
          {/* 姝ラ1锛歋VD鍒嗚В */}
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-xs font-bold">1</span>
              <span className="font-bold text-slate-800">瀵逛腑蹇冨寲鏁版嵁X杩涜SVD鍒嗚В</span>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 font-mono text-center">
              X = USV岬€
            </div>
            <p className="text-xs text-slate-600 mt-2">
              鍏朵腑 U 鍜?V 閮芥槸姝ｄ氦鐭╅樀锛孲 鏄瑙掔煩闃?
            </p>
          </div>

          {/* 姝ラ2锛氬崗鏂瑰樊鐭╅樀 */}
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 bg-purple-500 text-white rounded-full text-xs font-bold">2</span>
              <span className="font-bold text-slate-800">璁＄畻鍗忔柟宸煩闃?/span>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 font-mono text-sm space-y-2">
              <div className="text-center">危 = X岬€X / (n-1)</div>
              <div className="text-center">= (USV岬€)岬€(USV岬€) / (n-1)</div>
              <div className="text-center">= VS岬€U岬€USV岬€ / (n-1)</div>
              <div className="text-center">= VS岬€SV岬€ / (n-1)</div>
              <div className="text-center text-blue-600 font-bold">= V(S虏/(n-1))V岬€</div>
            </div>
            <p className="text-xs text-slate-600 mt-2">
              鍒╃敤 U岬€U = I锛堟浜ゆ€э級
            </p>
          </div>

          {/* 姝ラ3锛氱壒寰佸€煎垎瑙?*/}
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 bg-green-500 text-white rounded-full text-xs font-bold">3</span>
              <span className="font-bold text-slate-800">瀵规瘮鐗瑰緛鍊煎垎瑙ｅ舰寮?/span>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 font-mono text-center">
              危 = V螞V岬€
            </div>
            <p className="text-xs text-slate-600 mt-2">
              杩欐槸鍗忔柟宸煩闃电殑鐗瑰緛鍊煎垎瑙ｅ舰寮?
            </p>
          </div>

          {/* 姝ラ4锛氬叧绯?*/}
          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border-2 border-green-400">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 bg-green-600 text-white rounded-full text-xs font-bold">鉁?/span>
              <span className="font-bold text-green-800">缁撹锛氬寮傚€间笌鐗瑰緛鍊肩殑鍏崇郴</span>
            </div>
            <div className="bg-white rounded-lg p-3 space-y-2">
              <div className="font-mono text-center text-lg text-green-700 font-bold">
                位獗?= s虏獗?/ (n-1)
              </div>
              <div className="text-center text-sm text-slate-700">
                鎴栬€咃細<span className="font-mono text-blue-600 font-bold">s獗?= 鈭?位獗?n-1))</span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="bg-blue-50 rounded p-2">
                <strong className="text-blue-700">位獗?/strong>: 绗琷涓壒寰佸€?
                <div className="text-slate-600">鍗忔柟宸煩闃电殑鐗瑰緛鍊?/div>
              </div>
              <div className="bg-purple-50 rounded p-2">
                <strong className="text-purple-700">s獗?/strong>: 绗琷涓寮傚€?
                <div className="text-slate-600">SVD鍒嗚В涓璖鐭╅樀鐨勫瑙掑厓绱?/div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 鎺ㄥ杩囩▼寮€鍏?*/}
      <button
        onClick={() => setShowDerivation(!showDerivation)}
        className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg font-medium mb-4 transition-all"
      >
        {showDerivation ? '鈻?闅愯棌璇︾粏鎺ㄥ' : '鈻?鏌ョ湅璇︾粏鎺ㄥ杩囩▼'}
      </button>

      {/* 璇︾粏鎺ㄥ */}
      {showDerivation && (
        <div className="bg-slate-50 rounded-xl p-6 mb-4">
          <h4 className="font-bold text-slate-800 mb-4">馃摑 璇︾粏鏁板鎺ㄥ</h4>
          
          <div className="space-y-4 text-sm">
            <div>
              <div className="font-bold text-blue-700 mb-2">鍓嶆彁鏉′欢锛?/div>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-2">
                <li>鏁版嵁鐭╅樀 X 宸茬粡涓績鍖栵紙鍘诲潎鍊硷級</li>
                <li>瀵?X 杩涜缁忔祹鍨婼VD锛歑 = USV岬€</li>
                <li>U 鍜?V 鏄浜ょ煩闃碉細U岬€U = I, V岬€V = I</li>
                <li>S 鏄瑙掔煩闃碉細diag(s鈧? s鈧? ..., s_D)</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="font-bold text-purple-700 mb-2">姝ラ1锛氳绠?X岬€X</div>
              <div className="font-mono text-xs space-y-1 bg-slate-50 p-3 rounded">
                <div>X岬€X = (USV岬€)岬€(USV岬€)</div>
                <div className="ml-4">= (VS岬€U岬€)(USV岬€)</div>
                <div className="ml-4">= VS岬€(U岬€U)SV岬€</div>
                <div className="ml-4">= VS岬€ISV岬€</div>
                <div className="ml-4 text-blue-600 font-bold">= VS岬€SV岬€</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="font-bold text-green-700 mb-2">姝ラ2锛氳绠楀崗鏂瑰樊鐭╅樀 危</div>
              <div className="font-mono text-xs space-y-1 bg-slate-50 p-3 rounded">
                <div>危 = X岬€X / (n-1)</div>
                <div className="ml-4">= VS岬€SV岬€ / (n-1)</div>
                <div className="ml-4 text-green-600 font-bold">= V(S虏/(n-1))V岬€</div>
              </div>
              <p className="text-xs text-slate-600 mt-2">
                娉ㄦ剰锛歋虏 琛ㄧず瀵硅鐭╅樀S鐨勬瘡涓厓绱犲钩鏂癸紝鍗?diag(s鈧伮? s鈧偮? ..., s_D虏)
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="font-bold text-orange-700 mb-2">姝ラ3锛氬姣旂壒寰佸€煎垎瑙ｅ舰寮?/div>
              <div className="text-slate-700">
                <p className="mb-2">鍗忔柟宸煩闃电殑鐗瑰緛鍊煎垎瑙ｏ細</p>
                <div className="font-mono text-center bg-slate-50 p-3 rounded mb-2">
                  危 = V螞V岬€
                </div>
                <p className="mb-2">鍏朵腑 螞 = diag(位鈧? 位鈧? ..., 位_D)</p>
                <p className="text-xs text-slate-600">
                  瀵规瘮涓婁竴姝ョ殑缁撴灉锛屽彲浠ュ緱鍑猴細
                </p>
                <div className="font-mono text-center bg-blue-50 p-3 rounded mt-2 text-blue-700 font-bold">
                  螞 = S虏 / (n-1)
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4 border-2 border-red-300">
              <div className="font-bold text-red-700 mb-2">鉁?鏈€缁堢粨璁?/div>
              <div className="space-y-2">
                <div className="bg-white rounded p-3 font-mono text-center">
                  位獗?= s虏獗?/ (n-1)
                </div>
                <p className="text-sm text-slate-700">
                  杩欎釜鍏紡寤虹珛浜哠VD鐨勫寮傚€?s獗?涓嶱CA鐨勭壒寰佸€?位獗?涔嬮棿鐨勭簿纭叧绯伙紒
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 瀹炶返鎸囧 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">馃敡 Python瀹炵幇</h4>
          <div className="text-sm text-slate-700 space-y-2">
            <p className="font-mono text-xs bg-white rounded p-2">
              U, S, Vt = np.linalg.svd(X_centered)
            </p>
            <ul className="text-xs space-y-1">
              <li>鈥?<strong>U</strong>: 宸﹀寮傚悜閲忥紙鏍锋湰绌洪棿锛?/li>
              <li>鈥?<strong>S</strong>: 濂囧紓鍊兼暟缁勶紙涓€缁达級</li>
              <li>鈥?<strong>Vt</strong>: 鍙冲寮傚悜閲忚浆缃紙鐗瑰緛绌洪棿锛?/li>
              <li>鈥?<strong>Vt.T</strong> 灏辨槸涓绘垚鍒嗘柟鍚戯紒</li>
            </ul>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-bold text-green-800 mb-2">馃挕 鍏抽敭娲炲療</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?SVD鍒嗚В<strong>鐩存帴</strong>缁欏嚭涓绘垚鍒嗘柟鍚戯紙V锛?/li>
            <li>鈥?<strong>鏃犻渶</strong>璁＄畻鍗忔柟宸煩闃?/li>
            <li>鈥?<strong>鏃犻渶</strong>鐗瑰緛鍊煎垎瑙?/li>
            <li>鈥?鏁板€肩ǔ瀹氭€?strong>鏇村ソ</strong></li>
            <li>鈥?sklearn.PCA鍐呴儴浣跨敤<strong>SVD</strong></li>
          </ul>
        </div>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>鏍稿績瑕佺偣</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>SVD鏄疨CA鐨?strong>鏇撮珮鏁堝疄鐜?/strong>鏂瑰紡</li>
          <li>閫氳繃SVD鍙互<strong>鐩存帴寰楀埌</strong>涓绘垚鍒嗘柟鍚戝拰鐗瑰緛鍊?/li>
          <li>濂囧紓鍊?s獗?涓庣壒寰佸€?位獗?閫氳繃绠€鍗曠殑骞虫柟鍜屽綊涓€鍖栧叧绯昏仈绯?/li>
          <li>瀹為檯搴旂敤涓帹鑽愪娇鐢⊿VD鑰岄潪鐗瑰緛鍊煎垎瑙?/li>
        </ul>
      </div>
    </div>
  );
}
