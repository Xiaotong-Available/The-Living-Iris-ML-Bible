'use client';
import { useState } from 'react';

export default function SVDCovariancePlay() {
  const [viewMode, setViewMode] = useState<'svd' | 'relationship' | 'expansion'>('svd');

  // Iris data: n=150, D=4
  const n = 150;
  const D = 4;

  // Singular values (from SVD of X_c)
  const singularValues = [25.09, 6.01, 3.42, 1.89];

  // Eigenvalues (from eigendecomposition of 危)
  const eigenvalues = [4.228, 0.242, 0.078, 0.024];

  // Verify relationship: 位 = s虏/(n-1)
  const calculatedEigenvalues = singularValues.map(s => (s * s) / (n - 1));

  // S matrix (diagonal)
  const S = singularValues.map((val, i) => 
    singularValues.map((_, j) => i === j ? val : 0)
  );

  // Lambda matrix
  const Lambda = eigenvalues.map((val, i) => 
    eigenvalues.map((_, j) => i === j ? val : 0)
  );

  const renderMatrix = (matrix: number[][], label: string, color: string, isDiagonal: boolean = false) => {
    const maxVal = Math.max(...matrix.flat().map(Math.abs));
    return (
      <div className={`bg-${color}-50 rounded-lg p-3`}>
        <div className={`text-xs font-bold text-${color}-700 mb-2 text-center`}>{label}</div>
        <div className="font-mono text-[10px]">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-[2px] justify-center">
              {row.map((val, j) => (
                <div 
                  key={j} 
                  className={`w-14 text-center rounded p-1 ${isDiagonal && i === j ? 'ring-2 ring-yellow-400' : ''}`}
                  style={{
                    backgroundColor: val === 0 ? '#f8fafc' : 
                      isDiagonal && i === j ? '#fef08a' :
                      `rgba(${color === 'blue' ? '59, 130, 246' : color === 'purple' ? '168, 85, 247' : '34, 197, 94'}, ${Math.abs(val) / maxVal * 0.6 + 0.2})`,
                    color: Math.abs(val) > 5 ? '#ffffff' : '#1e293b'
                  }}
                >
                  {val.toFixed(2)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃攧 SVD鍒嗚В锛氬垎瑙ｆ暟鎹煩闃?
        </h3>
        <p className="text-sm text-slate-500">Singular Value Decomposition</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず鍐呭</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('svd')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'svd'
                    ? 'bg-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                SVD鍒嗚В
              </button>
              <button
                onClick={() => setViewMode('relationship')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'relationship'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鐗瑰緛鍊紇s濂囧紓鍊?
              </button>
              <button
                onClick={() => setViewMode('expansion')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'expansion'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                澶栫Н灞曞紑
              </button>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-xs text-indigo-700 space-y-2">
              <div><strong>鍏紡38锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                X_c = USV^T
              </div>
              <div className="mt-2">
                鈥?U: n脳D<br/>
                鈥?S: 瀵硅鐭╅樀<br/>
                鈥?V: D脳D姝ｄ氦
              </div>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>鍏紡45-46锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                位獗?= s獗悸?(n-1)
              </div>
              <div className="mt-2">
                鐗瑰緛鍊间笌濂囧紓鍊煎叧绯?
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'svd' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  涓績鍖栨暟鎹煩闃礨_c鐨勭粡娴庡瀷SVD鍒嗚В
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-4">
                  <div className="font-mono text-sm text-center mb-3">
                    X_c = U @ S @ V^T
                  </div>
                  <div className="text-xs text-center text-indigo-600">
                    锛堝叕寮?8锛?
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">鐭╅樀U锛坣脳D锛?/div>
                    <div className="text-xs text-blue-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        鈥?褰㈢姸锛歿n}脳{D}<br/>
                        鈥?涓嶺_c褰㈢姸鐩稿悓<br/>
                        鈥?鍒楀悜閲忎袱涓ゆ浜わ細U^T U = I<sub>D脳D</sub><br/>
                        鈥?浣嗕笉婊¤冻锛歎U^T = I<sub>n脳n</sub>
                      </div>
                      <div className="mt-2 text-[10px]">
                        <strong>瀹屽叏鍨婼VD锛?/strong><br/>
                        U褰㈢姸涓簄脳n锛屾弧瓒砋^T U = UU^T = I<sub>n脳n</sub>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">鐭╅樀S锛圖脳D瀵硅锛?/div>
                    <div className="text-xs text-purple-600 space-y-1">
                      <div className="grid grid-cols-4 gap-1">
                        {singularValues.map((s, i) => (
                          <div key={i} className="bg-white rounded p-2 text-center">
                            s{i+1}={s.toFixed(2)}
                          </div>
                        ))}
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        鈥?瀵硅鏂归樀锛圖脳D锛?br/>
                        鈥?瀵硅鍏冪礌涓哄寮傚€約岬?br/>
                        鈥?浠庡ぇ鍒板皬鎺掑垪锛歴鈧?鈮?s鈧?鈮?s鈧?鈮?s鈧?
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">鐭╅樀V锛圖脳D姝ｄ氦锛?/div>
                    <div className="text-xs text-green-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        鈥?褰㈢姸锛歿D}脳{D}<br/>
                        鈥?姝ｄ氦鐭╅樀锛歏^T V = VV^T = I<sub>D脳D</sub><br/>
                        鈥?瑙勮寖姝ｄ氦鍩?br/>
                        鈥?娉細鍚庢枃鍐欎綔V_c浠ュ尯鍒嗕笉鍚岃鑼冩浜ゅ熀
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">鎶曞奖瑙嗚锛堝叕寮?9-43锛?/div>
                  <div className="text-xs text-amber-600 space-y-2">
                    <div className="bg-white rounded p-2">
                      灏嗕腑蹇冨寲鐭╅樀X_c鎶曞奖鍒癡寰楀埌Y_c锛?br/>
                      <strong>Y_c = X_c V</strong>
                    </div>
                    <div className="grid md:grid-cols-2 gap-2 mt-2">
                      <div className="bg-white rounded p-2">
                        <strong>X_c璐ㄥ績锛?/strong><br/>
                        E(X_c) = [0, 0, 0, 0]
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>Y_c璐ㄥ績锛?/strong><br/>
                        E(Y_c) = [0, 0, 0, 0]
                      </div>
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      鍘熸暟鎹甔涔熷彲浠ユ姇褰憋細<strong>Y = XV</strong><br/>
                      Y鐨勫崗鏂瑰樊鐭╅樀涓嶻_c瀹屽叏鐩稿悓
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'relationship' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  鐗瑰緛鍊间笌濂囧紓鍊肩殑鍏崇郴锛堝叕寮?4-46锛?
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm text-center">鎺ㄥ杩囩▼锛堝叕寮?4锛?/div>
                  <div className="font-mono text-xs space-y-1">
                    <div className="bg-white rounded p-2">
                      危 = X_c^T X_c / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = (USV^T)^T (USV^T) / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = VS^T U^T USV^T / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = V(S^T S)V^T / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = V(S虏)V^T / (n-1)
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm text-center">鍏崇郴寮忥紙鍏紡45-46锛?/div>
                  <div className="text-center space-y-2">
                    <div className="font-mono text-sm bg-white rounded p-3">
                      V螞V^T = V(S虏/(n-1))V^T
                    </div>
                    <div className="text-xs text-indigo-600">
                      鈫?
                    </div>
                    <div className="font-mono text-sm bg-white rounded p-3">
                      螞 = S虏 / (n-1)
                    </div>
                    <div className="text-xs text-indigo-600">
                      鈫?
                    </div>
                    <div className="font-mono text-sm bg-white rounded p-3">
                      位獗?= s獗悸?/ (n-1)
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-sm font-medium text-slate-700 text-center mb-2">
                    楦㈠熬鑺辨暟鎹獙璇侊紙n={n}锛?
                  </div>
                  
                  {renderMatrix(S, 'S (濂囧紓鍊肩煩闃?', 'purple', true)}
                  
                  <div className="text-center text-slate-400">鈫?骞虫柟鍚庨櫎浠?n-1)</div>
                  
                  {renderMatrix(Lambda, '螞 (鐗瑰緛鍊肩煩闃?', 'blue', true)}

                  <div className="grid md:grid-cols-4 gap-2 mt-4">
                    {singularValues.map((s, i) => (
                      <div key={i} className="bg-gradient-to-br from-purple-50 to-blue-50 rounded p-3">
                        <div className="text-xs font-bold text-purple-700 mb-1">
                          绗瑊i+1}涓?
                        </div>
                        <div className="text-[10px] space-y-1">
                          <div className="bg-white rounded p-1">
                            s{i+1} = {s.toFixed(2)}
                          </div>
                          <div className="bg-white rounded p-1">
                            s{i+1}虏 = {(s * s).toFixed(2)}
                          </div>
                          <div className="bg-white rounded p-1">
                            位{i+1} = {calculatedEigenvalues[i].toFixed(3)}
                          </div>
                          <div className="bg-white rounded p-1">
                            瀹為檯位{i+1} = {eigenvalues[i].toFixed(3)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">鍏抽敭鐞嗚В</div>
                  <div className="text-xs text-green-600 space-y-1">
                    <div>鈥?绛夊紡宸﹀彸涓や晶鐨刅閮芥槸姝ｄ氦鐭╅樀</div>
                    <div>鈥?浠ｇ爜璁＄畻缁撴灉鍦ㄦ璐熷彿涓婂彲鑳藉瓨鍦ㄥ樊鍒?/div>
                    <div>鈥?濂囧紓鍊间笌鐗瑰緛鍊兼湁鏄庣‘鐨勯噺鍖栧叧绯?/div>
                    <div>鈥?SVD鍒嗚В鏁版嵁鐭╅樀锛岀壒寰佸€煎垎瑙ｅ崗鏂瑰樊鐭╅樀</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'expansion' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  SVD鐨勫绉睍寮€锛堝叕寮?8-51锛?
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">绗竴绉嶅睍寮€鏂瑰紡锛堝叕寮?8-49锛?/div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      X_c = USV^T = 危(j=1 to D) s獗紆獗紇獗糬T
                    </div>
                    <div className="mt-2">
                      鍒╃敤<strong>鐭╅樀涔樻硶绗簩瑙嗚</strong>锛屽皢SVD鍒嗚В灞曞紑鍐欐垚鍔犳硶锛?
                    </div>
                    <div className="font-mono bg-white rounded p-2 text-[10px]">
                      X_c = s鈧乽鈧佲姉v鈧?+ s鈧倁鈧傗姉v鈧?+ s鈧僽鈧冣姉v鈧?+ s鈧剈鈧勨姉v鈧?
                    </div>
                    <div className="mt-2">
                      鈥?u獗笺€乿獗间粎鎻愪緵鎶曞奖鏂瑰悜<br/>
                      鈥?s獗煎喅瀹氶噸瑕佹€?br/>
                      鈥?绫讳技鍥?2鐨勫睍寮€鏂瑰紡
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {singularValues.map((s, i) => (
                    <div key={i} className={`bg-gradient-to-r from-${i === 0 ? 'blue' : i === 1 ? 'indigo' : i === 2 ? 'purple' : 'pink'}-50 to-${i === 0 ? 'cyan' : i === 1 ? 'blue' : i === 2 ? 'indigo' : 'purple'}-100 rounded-lg p-3`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-bold text-sm">绗瑊i+1}椤癸細s{i+1}u{i+1}鈯梫{i+1}</div>
                        <div className="text-xs bg-white rounded px-2 py-1">
                          s{i+1} = {s.toFixed(2)}
                        </div>
                      </div>
                      <div className="text-xs bg-white rounded p-2">
                        鈥?u獗硷細{n}脳1鍒楀悜閲忥紙鏍锋湰绌洪棿锛?br/>
                        鈥?v獗硷細{D}脳1鍒楀悜閲忥紙鐗瑰緛绌洪棿锛?br/>
                        鈥?u獗紇獗糬T锛歿n}脳{D}绉?鐭╅樀<br/>
                        鈥?璐＄尞绋嬪害鐢眘{i+1}={s.toFixed(2)}鍐冲畾
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">绗簩绉嶅睍寮€鏂瑰紡锛堝叕寮?0-51锛?/div>
                  <div className="text-xs text-green-600 space-y-2">
                    <div className="bg-white rounded p-2">
                      鍒╃敤<strong>"浜屾鎶曞奖"</strong>灞曞紑鏂瑰紡锛?
                    </div>
                    <div className="font-mono bg-white rounded p-2 text-[10px]">
                      X_c = X_c I = X_c VV^T = 危(j=1 to D) (X_c v獗?v獗糬T
                    </div>
                    <div className="mt-2">
                      鐢ㄥ紶閲忕Н琛ㄧず锛?
                    </div>
                    <div className="font-mono bg-white rounded p-2 text-[10px]">
                      X_c = 危(j=1 to D) (X_c v獗?鈯梫獗?
                    </div>
                    <div className="mt-2">
                      鈥?X_c v獗兼槸鎶曞奖缁撴灉<br/>
                      鈥?v獗兼槸鎶曞奖鏂瑰悜<br/>
                      鈥?銆婄煩闃靛姏閲忋€嬬10绔犲唴瀹?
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
          <li><strong>SVD鍒嗚В鏁版嵁</strong> 鈥?X_c = USV^T锛屽垎瑙ｆ暟鎹煩闃垫湰韬?/li>
          <li><strong>鐗瑰緛鍊煎垎瑙ｅ崗鏂瑰樊</strong> 鈥?危 = V螞V^T锛屽垎瑙ｅ崗鏂瑰樊鐭╅樀</li>
          <li><strong>閲忓寲鍏崇郴</strong> 鈥?位獗?= s獗悸?(n-1)锛岀壒寰佸€间笌濂囧紓鍊煎钩鏂规垚姝ｆ瘮</li>
          <li><strong>澶栫Н灞曞紑</strong> 鈥?涓ょ灞曞紑鏂瑰紡锛岄兘鏄З1鐭╅樀鐨勫彔鍔?/li>
          <li><strong>鎶曞奖涓€鑷?/strong> 鈥?X_c鎶曞奖鍒癡鍜孹鎶曞奖鍒癡锛屽崗鏂瑰樊鐭╅樀鐩稿悓</li>
          <li><strong>V鐭╅樀</strong> 鈥?SVD鍜岀壒寰佸€煎垎瑙ｅ緱鍒扮殑姝ｄ氦鐭╅樀锛堝彲鑳芥湁姝ｈ礋鍙峰樊寮傦級</li>
        </ul>
      </div>
    </div>
  );
}
