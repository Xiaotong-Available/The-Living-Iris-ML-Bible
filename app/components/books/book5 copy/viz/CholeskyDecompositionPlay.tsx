'use client';
import { useState } from 'react';

export default function CholeskyDecompositionPlay() {
  const [viewMode, setViewMode] = useState<'decomposition' | 'generation' | 'comparison'>('decomposition');

  // Iris covariance matrix
  const Sigma = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  // Cholesky decomposition: L (lower triangular)
  const L = [
    [0.828, 0, 0, 0],
    [-0.051, 0.434, 0, 0],
    [1.538, -0.703, 0.989, 0],
    [0.623, -0.192, 0.662, 0.164]
  ];

  // R = L^T (upper triangular)
  const R = [
    [0.828, -0.051, 1.538, 0.623],
    [0, 0.434, -0.703, -0.192],
    [0, 0, 0.989, 0.662],
    [0, 0, 0, 0.164]
  ];

  // Verify: L @ L^T should equal Sigma
  const multiplyMatrices = (A: number[][], B: number[][]) => {
    const result: number[][] = [];
    for (let i = 0; i < A.length; i++) {
      result[i] = [];
      for (let j = 0; j < B[0].length; j++) {
        let sum = 0;
        for (let k = 0; k < A[0].length; k++) {
          sum += A[i][k] * B[k][j];
        }
        result[i][j] = sum;
      }
    }
    return result;
  };

  const verifiedSigma = multiplyMatrices(L, R);

  const renderMatrix = (matrix: number[][], label: string, color: string, highlight: string = 'none') => {
    const maxVal = Math.max(...matrix.flat().map(Math.abs));
    return (
      <div className={`bg-${color}-50 rounded-lg p-3`}>
        <div className={`text-xs font-bold text-${color}-700 mb-2 text-center`}>{label}</div>
        <div className="font-mono text-[10px]">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-[2px] justify-center">
              {row.map((val, j) => {
                const isLower = highlight === 'lower' && i >= j;
                const isUpper = highlight === 'upper' && i <= j;
                const isDiag = i === j;
                return (
                  <div 
                    key={j} 
                    className={`w-12 text-center rounded p-1 ${
                      (isLower || isUpper) && isDiag ? 'ring-2 ring-yellow-400' : ''
                    }`}
                    style={{
                      backgroundColor: val === 0 ? '#f8fafc' : 
                        (isLower || isUpper) ? 
                          `rgba(${color === 'blue' ? '59, 130, 246' : color === 'green' ? '34, 197, 94' : '168, 85, 247'}, ${Math.abs(val) / maxVal * 0.6 + 0.4})` :
                          `rgba(${color === 'blue' ? '59, 130, 246' : color === 'green' ? '34, 197, 94' : '168, 85, 247'}, ${Math.abs(val) / maxVal * 0.3 + 0.1})`,
                      color: Math.abs(val) > 0.5 && (isLower || isUpper || val !== 0) ? '#ffffff' : '#1e293b'
                    }}
                  >
                    {val.toFixed(3)}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃敽 Cholesky鍒嗚В锛氬垪鍚戦噺鍧愭爣
        </h3>
        <p className="text-sm text-slate-500">Cholesky Decomposition</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず鍐呭</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('decomposition')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'decomposition'
                    ? 'bg-green-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Cholesky鍒嗚В
              </button>
              <button
                onClick={() => setViewMode('generation')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'generation'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鐢熸垚闅忔満鏁?
              </button>
              <button
                onClick={() => setViewMode('comparison')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'comparison'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                涓嶦VD瀵规瘮
              </button>
            </div>
          </div>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>鍏紡52锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                危 = LL^T = R^T R
              </div>
              <div className="mt-2">
                鈥?L锛氫笅涓夎鐭╅樀<br/>
                鈥?R = L^T锛氫笂涓夎<br/>
                鈥?鍒楀悜閲忓潗鏍?
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>鍏紡54-55锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                X = ZR + E(X)
              </div>
              <div className="mt-2">
                浠庢爣鍑嗘鎬乑<br/>
                鐢熸垚鐗瑰畾鍗忔柟宸甔
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'decomposition' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  Cholesky鍒嗚В锛毼?= LL^T = R^T R
                </div>

                <div className="flex items-center justify-center gap-2 flex-wrap mb-4">
                  {renderMatrix(Sigma, '危', 'purple', 'none')}
                  <div className="text-2xl text-slate-400">=</div>
                  {renderMatrix(L, 'L (涓嬩笁瑙?', 'green', 'lower')}
                  <div className="text-2xl text-slate-400">@</div>
                  {renderMatrix(R, 'L^T = R (涓婁笁瑙?', 'blue', 'upper')}
                </div>

                <div className="bg-amber-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm text-center">楠岃瘉鍒嗚В缁撴灉</div>
                  <div className="flex items-center justify-center gap-2">
                    {renderMatrix(verifiedSigma, 'L @ L^T', 'green', 'none')}
                    <div className="text-xl text-green-600">鈮?/div>
                    {renderMatrix(Sigma, '危 (鍘熷)', 'purple', 'none')}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">涓嬩笁瑙掔煩闃礚</div>
                    <div className="text-xs text-green-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        鈥?瀵硅绾垮強浠ヤ笅鏈夊€?br/>
                        鈥?瀵硅绾夸互涓婂叏涓?<br/>
                        鈥?鍞竴鍒嗚В锛堝瑙掔嚎鍏冪礌涓烘锛?
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>鍑犱綍鎰忎箟锛?/strong><br/>
                        鍒楀悜閲忓潗鏍囩郴缁?br/>
                        鎻忚堪妞渾鐨勬柟鍚戝拰灏哄害
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">涓婁笁瑙掔煩闃礡</div>
                    <div className="text-xs text-blue-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        鈥?R = L^T<br/>
                        鈥?瀵硅绾垮強浠ヤ笂鏈夊€?br/>
                        鈥?瀵硅绾夸互涓嬪叏涓?
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>搴旂敤锛?/strong><br/>
                        鐢熸垚鐩稿叧闅忔満鏁?br/>
                        鏁板€肩ǔ瀹氭€уソ
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">Cholesky鍒嗚В鐨勭壒鐐?/div>
                  <div className="text-xs text-purple-600 space-y-1">
                    <div>鈥?鍙€傜敤浜?strong>姝ｅ畾鐭╅樀</strong>锛堟墍鏈夌壒寰佸€?> 0锛?/div>
                    <div>鈥?鍒嗚В<strong>鍞竴</strong>锛堣瀹氬瑙掔嚎鍏冪礌涓烘锛?/div>
                    <div>鈥?璁＄畻鏁堢巼楂橈紝绾︿负鐗瑰緛鍊煎垎瑙ｇ殑<strong>涓€鍗?/strong></div>
                    <div>鈥?鏁板€肩ǔ瀹氭€уソ</div>
                    <div>鈥?銆婄煩闃靛姏閲忋€嬬12銆?4绔犳湁璇︾粏鍑犱綍瑙ｉ噴</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'generation' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  浠庢爣鍑嗘鎬佸垎甯冪敓鎴愬叿鏈夌壒瀹氬崗鏂瑰樊鐨勯殢鏈烘暟
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm text-center">鐢熸垚杩囩▼锛堝叕寮?4锛?/div>
                  <div className="space-y-3">
                    <div className="bg-white rounded p-3">
                      <div className="font-bold text-blue-600 mb-1 text-xs">姝ラ1锛氱敓鎴愭爣鍑嗘鎬佹暟鎹甖</div>
                      <div className="text-xs text-slate-600">
                        鈥?Z鐨勬瘡涓殢鏈哄彉閲忔湇浠庢爣鍑嗘鎬佸垎甯僋(0, 1)<br/>
                        鈥?鍚勫彉閲忕浉浜掔嫭绔嬶紙IID锛?br/>
                        鈥?Z鐨勫崗鏂瑰樊鐭╅樀涓哄崟浣嶇煩闃礗
                      </div>
                      <div className="font-mono bg-blue-50 rounded p-2 mt-2 text-[10px]">
                        Z ~ N(0, I)<br/>
                        危_Z = I
                      </div>
                    </div>

                    <div className="text-center text-2xl text-blue-400">鈫?/div>

                    <div className="bg-white rounded p-3">
                      <div className="font-bold text-cyan-600 mb-1 text-xs">姝ラ2锛氱嚎鎬у彉鎹?/div>
                      <div className="text-xs text-slate-600">
                        閫氳繃Cholesky鍒嗚В寰楀埌鐨凴鐭╅樀杩涜鍙樻崲锛?
                      </div>
                      <div className="font-mono bg-cyan-50 rounded p-2 mt-2 text-center text-xs">
                        X = ZR + E(X)
                      </div>
                      <div className="text-xs text-slate-600 mt-2">
                        鈥?ZR锛氱嚎鎬у彉鎹㈠紩鍏ョ浉鍏虫€?br/>
                        鈥?E(X)锛氬钩绉诲埌鐩爣鍧囧€?
                      </div>
                    </div>

                    <div className="text-center text-2xl text-green-400">鈫?/div>

                    <div className="bg-white rounded p-3">
                      <div className="font-bold text-green-600 mb-1 text-xs">姝ラ3锛氬緱鍒扮洰鏍囧垎甯僗</div>
                      <div className="text-xs text-slate-600">
                        X鍏锋湁鏈熸湜鐨勫崗鏂瑰樊鐭╅樀危锛?
                      </div>
                      <div className="font-mono bg-green-50 rounded p-2 mt-2 text-center text-xs">
                        危_X = R^T R
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">鎺ㄥX鐨勫崗鏂瑰樊鐭╅樀锛堝叕寮?5锛?/div>
                  <div className="font-mono text-xs space-y-1 text-purple-600">
                    <div className="bg-white rounded p-2">
                      危 = (X - E(X))(X - E(X))^T / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = (ZR)(ZR)^T / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = R^T Z^T ZR / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = R^T (Z^T Z / (n-1)) R
                    </div>
                    <div className="bg-white rounded p-2">
                      = R^T I R  (鍥犱负危_Z = I)
                    </div>
                    <div className="bg-white rounded p-2">
                      = R^T R = 危 鉁?
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">搴旂敤鍦烘櫙</div>
                  <div className="text-xs text-amber-600 space-y-1">
                    <div>鈥?鐢熸垚婊¤冻鐗瑰畾鐩稿叧鎬х殑<strong>妯℃嫙鏁版嵁</strong></div>
                    <div>鈥?<strong>钂欑壒鍗℃礇妯℃嫙</strong>涓殑闅忔満鏁扮敓鎴?/div>
                    <div>鈥?澶氬厓楂樻柉鍒嗗竷鐨?strong>閲囨牱</strong></div>
                    <div>鈥?閲戣瀺涓殑<strong>椋庨櫓寤烘ā</strong></div>
                    <div>鈥?鏈功绗?5绔犲皢灞曞紑璁茶В</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'comparison' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  Cholesky鍒嗚В vs 鐗瑰緛鍊煎垎瑙?
                </div>

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">Cholesky鍒嗚В</div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2 text-center">
                        危 = LL^T = R^T R
                      </div>
                      <div className="grid md:grid-cols-2 gap-2 mt-2">
                        <div className="bg-white rounded p-2">
                          <strong>L鐭╅樀锛?/strong><br/>
                          鈥?涓嬩笁瑙?br/>
                          鈥?闈炴浜?br/>
                          鈥?瀵硅绾夸负姝?
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>R鐭╅樀锛?/strong><br/>
                          鈥?涓婁笁瑙?br/>
                          鈥?闈炴浜?br/>
                          鈥?R = L^T
                        </div>
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>浼樼偣锛?/strong><br/>
                        鈥?璁＄畻閫熷害蹇紙绾VD鐨勪竴鍗婏級<br/>
                        鈥?鏁板€肩ǔ瀹?br/>
                        鈥?閫傚悎鐢熸垚闅忔満鏁?br/>
                        鈥?鍒楀悜閲忓潗鏍囩郴缁?
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>闄愬埗锛?/strong><br/>
                        鈥?鍙€傜敤浜庢瀹氱煩闃?br/>
                        鈥?涓嶆彁渚涗富鎴愬垎鏂瑰悜
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">鐗瑰緛鍊煎垎瑙ｏ紙EVD锛?/div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2 text-center">
                        危 = V螞V^T
                      </div>
                      <div className="grid md:grid-cols-2 gap-2 mt-2">
                        <div className="bg-white rounded p-2">
                          <strong>V鐭╅樀锛?/strong><br/>
                          鈥?姝ｄ氦鐭╅樀<br/>
                          鈥?鐗瑰緛鍚戦噺<br/>
                          鈥?鏃嬭浆浣滅敤
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>螞鐭╅樀锛?/strong><br/>
                          鈥?瀵硅鐭╅樀<br/>
                          鈥?鐗瑰緛鍊?br/>
                          鈥?缂╂斁浣滅敤
                        </div>
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>浼樼偣锛?/strong><br/>
                        鈥?鎻愪緵涓绘垚鍒嗘柟鍚?br/>
                        鈥?鎻ず鏁版嵁鍐呭湪缁撴瀯<br/>
                        鈥?閫傜敤浜嶱CA闄嶇淮<br/>
                        鈥?鍑犱綍鎰忎箟娓呮櫚
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>搴旂敤锛?/strong><br/>
                        鈥?涓绘垚鍒嗗垎鏋?br/>
                        鈥?闄嶇淮<br/>
                        鈥?鐗瑰緛鎻愬彇
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">浣跨敤寤鸿</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>閫夋嫨Cholesky鍒嗚В锛?/strong><br/>
                        鈥?闇€瑕佺敓鎴愮浉鍏抽殢鏈烘暟<br/>
                        鈥?姹傝В绾挎€ф柟绋嬬粍<br/>
                        鈥?闇€瑕佸揩閫熻绠?br/>
                        鈥?涓嶅叧蹇冧富鎴愬垎鏂瑰悜
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>閫夋嫨鐗瑰緛鍊煎垎瑙ｏ細</strong><br/>
                        鈥?闇€瑕佷富鎴愬垎鏂瑰悜<br/>
                        鈥?PCA闄嶇淮<br/>
                        鈥?鐞嗚В鏁版嵁缁撴瀯<br/>
                        鈥?鐗瑰緛鎻愬彇
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>鍏卞悓鐐癸細</strong><br/>
                        鈥?閮借兘鍒嗚В鍗忔柟宸煩闃?br/>
                        鈥?閮借姹傜煩闃垫瀹?br/>
                        鈥?閮借兘鐢ㄤ簬澶氬厓楂樻柉鍒嗗竷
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
          <li><strong>涓夎鍒嗚В</strong> 鈥?危 = LL^T = R^T R锛孡涓嬩笁瑙掞紝R涓婁笁瑙?/li>
          <li><strong>鍞竴鍒嗚В</strong> 鈥?瀵硅绾垮厓绱犱负姝ｆ椂锛屽垎瑙ｅ敮涓€</li>
          <li><strong>鐢熸垚闅忔満鏁?/strong> 鈥?X = ZR + E(X)锛屼粠鏍囧噯姝ｆ€佺敓鎴愮壒瀹氬崗鏂瑰樊</li>
          <li><strong>鎺ㄥ楠岃瘉</strong> 鈥?危 = R^T(Z^T Z/(n-1))R = R^T R</li>
          <li><strong>璁＄畻鏁堢巼</strong> 鈥?绾︿负鐗瑰緛鍊煎垎瑙ｇ殑涓€鍗?/li>
          <li><strong>鍒楀悜閲忓潗鏍?/strong> 鈥?L鐨勫垪鍚戦噺鏋勬垚鍧愭爣绯荤粺</li>
        </ul>
      </div>
    </div>
  );
}
