'use client';
import { useState } from 'react';

export default function EigenDecompositionCovPlay() {
  const [viewMode, setViewMode] = useState<'decomposition' | 'expansion' | 'projection' | 'properties'>('decomposition');

  // Iris covariance matrix eigendecomposition (simplified values)
  const Sigma = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  // Eigenvalues (sorted descending)
  const eigenvalues = [4.228, 0.242, 0.078, 0.024];
  const totalVariance = eigenvalues.reduce((a, b) => a + b, 0);

  // Eigenvectors (columns of V)
  const V = [
    [0.361, -0.657, 0.582, 0.315],
    [-0.085, -0.730, -0.598, -0.320],
    [0.857, -0.173, -0.076, -0.479],
    [0.358, -0.075, -0.547, 0.750]
  ];

  // Lambda diagonal matrix
  const Lambda = eigenvalues.map((val, i) => 
    eigenvalues.map((_, j) => i === j ? val : 0)
  );

  // Calculate variance contributions
  const varianceContributions = eigenvalues.map(val => (val / totalVariance) * 100);

  // Original feature variances
  const featureVariances = [0.686, 0.190, 3.116, 0.581];
  const featureVariancePercents = featureVariances.map(v => (v / totalVariance) * 100);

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
                  className={`w-12 text-center rounded p-1 ${isDiagonal && i === j ? 'ring-2 ring-yellow-400' : ''}`}
                  style={{
                    backgroundColor: val === 0 ? '#f8fafc' : 
                      isDiagonal && i === j ? '#fef08a' :
                      `rgba(${color === 'blue' ? '59, 130, 246' : color === 'green' ? '34, 197, 94' : '168, 85, 247'}, ${Math.abs(val) / maxVal * 0.6 + 0.2})`,
                    color: Math.abs(val) > 0.5 ? '#ffffff' : '#1e293b'
                  }}
                >
                  {val.toFixed(3)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const features = ['X鈧?, 'X鈧?, 'X鈧?, 'X鈧?];
  const featureNames = ['鑺辫惣闀垮害', '鑺辫惣瀹藉害', '鑺辩摚闀垮害', '鑺辩摚瀹藉害'];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幆 鐗瑰緛鍊煎垎瑙ｏ細鎵惧埌鏃嬭浆銆佺缉鏀?
        </h3>
        <p className="text-sm text-slate-500">Eigenvalue Decomposition of Covariance Matrix</p>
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
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                璋卞垎瑙?
              </button>
              <button
                onClick={() => setViewMode('expansion')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'expansion'
                    ? 'bg-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                澶栫Н灞曞紑
              </button>
              <button
                onClick={() => setViewMode('projection')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'projection'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鎶曞奖瑙嗚
              </button>
              <button
                onClick={() => setViewMode('properties')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'properties'
                    ? 'bg-green-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鐭╅樀鎬ц川
              </button>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>鍏紡20-22锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                危 = V螞V^T
              </div>
              <div className="mt-2">
                鈥?V锛氭浜ょ煩闃?br/>
                鈥?螞锛氱壒寰佸€煎瑙掔煩闃?br/>
                鈥?璋卞垎瑙?
              </div>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-xs text-indigo-700 space-y-2">
              <div><strong>鐗瑰緛鍊硷細</strong></div>
              {eigenvalues.map((val, i) => (
                <div key={i} className="bg-white rounded p-1 text-center">
                  位{i+1} = {val.toFixed(3)}
                </div>
              ))}
              <div className="mt-2">
                鎬绘柟宸?= {totalVariance.toFixed(3)}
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
                  鍗忔柟宸煩闃电殑璋卞垎瑙ｏ細危 = V螞V^T
                </div>

                <div className="flex items-center justify-center gap-2 flex-wrap">
                  {renderMatrix(Sigma, '危', 'green', false)}
                  <div className="text-2xl text-slate-400">=</div>
                  {renderMatrix(V, 'V', 'blue', false)}
                  <div className="text-2xl text-slate-400">@</div>
                  {renderMatrix(Lambda, '螞', 'purple', true)}
                  <div className="text-2xl text-slate-400">@</div>
                  <div className="text-xs text-slate-500">V^T</div>
                </div>

                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">姝ｄ氦鐭╅樀V</div>
                    <div className="text-xs text-blue-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        VV^T = I锛堟浜ゆ€э級
                      </div>
                      <div className="mt-2">
                        鈥?鍒楀悜閲忎负鐗瑰緛鍚戦噺<br/>
                        鈥?涓や袱姝ｄ氦<br/>
                        鈥?鍗曚綅闀垮害<br/>
                        鈥?浠ｈ〃鏃嬭浆
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">瀵硅鐭╅樀螞</div>
                    <div className="text-xs text-purple-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        瀵硅绾夸负鐗瑰緛鍊?
                      </div>
                      <div className="mt-2">
                        鈥?位鈧?鈮?位鈧?鈮?位鈧?鈮?位鈧?br/>
                        鈥?浠庡ぇ鍒板皬鎺掑垪<br/>
                        鈥?闈炲瑙掔嚎涓?<br/>
                        鈥?浠ｈ〃缂╂斁
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">璋卞垎瑙ｇ殑鎰忎箟</div>
                  <div className="text-xs text-green-600">
                    <strong>危瀵圭О 鈫?璋卞垎瑙?/strong><br/>
                    鍗忔柟宸煩闃垫槸瀵圭О鐭╅樀锛屽洜姝ゅ叾鐗瑰緛鍊煎垎瑙ｅ氨鏄氨鍒嗚В銆?br/>
                    鐗瑰緛鍚戦噺鏋勬垚鐨勬浜ょ煩闃礦浠ｈ〃<strong>鏃嬭浆</strong>锛?br/>
                    鐗瑰緛鍊煎瑙掔煩闃滴涗唬琛?strong>缂╂斁</strong>銆?
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'expansion' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  璋卞垎瑙ｅ绉睍寮€锛堝叕寮?4-25锛?
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-4">
                  <div className="font-mono text-xs text-center mb-2">
                    危 = 位鈧乿鈧佲姉v鈧?+ 位鈧倂鈧傗姉v鈧?+ 位鈧僾鈧冣姉v鈧?+ 位鈧剉鈧勨姉v鈧?
                  </div>
                  <div className="text-xs text-center text-indigo-600">
                    澶栫Н灞曞紑锛氱煩闃典箻娉曠殑绗簩瑙嗚
                  </div>
                </div>

                <div className="space-y-3">
                  {eigenvalues.map((lambda, i) => (
                    <div key={i} className={`bg-gradient-to-r from-${i === 0 ? 'purple' : i === 1 ? 'indigo' : i === 2 ? 'blue' : 'cyan'}-50 to-${i === 0 ? 'purple' : i === 1 ? 'indigo' : i === 2 ? 'blue' : 'cyan'}-100 rounded-lg p-3`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-bold text-sm">绗瑊i+1}椤癸細位{i+1}v{i+1}鈯梫{i+1}</div>
                        <div className="text-xs bg-white rounded px-2 py-1">
                          璐＄尞锛歿varianceContributions[i].toFixed(1)}%
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="bg-white rounded p-2">
                          <strong>位{i+1}:</strong> {lambda.toFixed(3)}
                        </div>
                        <div className="bg-white rounded p-2 col-span-2">
                          <strong>绉╀负1鐨勭煩闃?/strong><br/>
                          {i === 0 && '鍑犱箮"杩樺師"危'}
                          {i > 0 && '淇椤?}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">鍏抽敭瑙傚療</div>
                  <div className="text-xs text-amber-600 space-y-1">
                    <div>鈥?位鈧乿鈧佲姉v鈧佸崰鎬绘柟宸殑{varianceContributions[0].toFixed(1)}%</div>
                    <div>鈥?鍓嶄袱椤瑰崰{(varianceContributions[0] + varianceContributions[1]).toFixed(1)}%</div>
                    <div>鈥?杩欐槸<strong>闄嶇淮</strong>鐨勭悊璁哄熀纭€</div>
                    <div>鈥?鍑犱綍瑙嗚锛氫簩娆℃姇褰?/div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'projection' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  鎶曞奖瑙嗚锛歒 = X_c V
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">鍏紡27-28</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="font-mono bg-white rounded p-2">
                      Y = X_c V = (X - E(X)) V
                    </div>
                    <div className="mt-2">
                      鏁版嵁X鍦ㄧ壒寰佸悜閲忔柟鍚戜笂鐨勬姇褰卞緱鍒版柊鏁版嵁Y
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">鍘熷鐗瑰緛鏂瑰樊</div>
                    <div className="space-y-2">
                      {features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="text-xs w-8">{f}:</div>
                          <div className="flex-1 bg-white rounded-full h-4 overflow-hidden">
                            <div 
                              className="h-full bg-green-500"
                              style={{ width: `${featureVariancePercents[i]}%` }}
                            ></div>
                          </div>
                          <div className="text-xs w-12 text-right">
                            {featureVariancePercents[i].toFixed(1)}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">鎶曞奖鍚庢柟宸紙涓绘垚鍒嗭級</div>
                    <div className="space-y-2">
                      {eigenvalues.map((val, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="text-xs w-8">Y{i+1}:</div>
                          <div className="flex-1 bg-white rounded-full h-4 overflow-hidden">
                            <div 
                              className="h-full bg-blue-500"
                              style={{ width: `${varianceContributions[i]}%` }}
                            ></div>
                          </div>
                          <div className="text-xs w-12 text-right">
                            {varianceContributions[i].toFixed(1)}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">涓绘垚鍒嗗垎鏋愶紙PCA锛夌殑鎬濊矾</div>
                  <div className="text-xs text-purple-600 space-y-1">
                    <div>鈥?Y鐨勫崗鏂瑰樊鐭╅樀危_Y鏄?strong>瀵硅鐭╅樀</strong>螞</div>
                    <div>鈥?Y鐨勫悇鍒楀悜閲?strong>鐩镐簰姝ｄ氦</strong></div>
                    <div>鈥?Y鈧佺殑鏂瑰樊鏈€澶э紙位鈧?{eigenvalues[0].toFixed(3)}锛?/div>
                    <div>鈥?Y鈧佸鏁翠綋鏂瑰樊璐＄尞瓒呰繃<strong>{varianceContributions[0].toFixed(1)}%</strong></div>
                    <div>鈥?杩欎究鏄?strong>涓绘垚鍒嗗垎鏋?/strong>鐨勬€濊矾</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'properties' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  鍗忔柟宸煩闃电殑閲嶈鎬ц川
                </div>

                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">杩癸紙Trace锛? 鍏紡26</div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2">
                        trace(危) = 蟽鈧伮?+ 蟽鈧偮?+ 蟽鈧兟?+ 蟽鈧劼?= 位鈧?+ 位鈧?+ 位鈧?+ 位鈧?
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="bg-white rounded p-2">
                          <strong>宸﹁竟锛?/strong><br/>
                          {featureVariances.reduce((a, b) => a + b, 0).toFixed(3)}
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>鍙宠竟锛?/strong><br/>
                          {totalVariance.toFixed(3)}
                        </div>
                      </div>
                      <div className="mt-2">
                        鈥?杩逛笉鍙樻€э細鏃嬭浆涓嶆敼鍙樻暣浣撴柟宸?br/>
                        鈥?鎵€鏈夌壒寰佺殑鏂瑰樊涔嬪拰 = 鎵€鏈夌壒寰佸€间箣鍜?
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">琛屽垪寮忥紙Determinant锛? 鍏紡34</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2">
                        det(危) = 位鈧?脳 位鈧?脳 位鈧?脳 位鈧?
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        = {eigenvalues.reduce((a, b) => a * b, 1).toFixed(6)}
                      </div>
                      <div className="mt-2">
                        鈥?鍑犱綍鎰忎箟锛氭き鐞冧綋绉?br/>
                        鈥?鈭歞et(危)鍑虹幇鍦ㄥ鍏冮珮鏂疨DF涓?br/>
                        鈥?det(危) > 0 鈫?姝ｅ畾鐭╅樀
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">閫嗙煩闃电殑鐗瑰緛鍊煎垎瑙?- 鍏紡36</div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2">
                        危鈦宦?= V螞鈦宦筕^T
                      </div>
                      <div className="grid grid-cols-4 gap-1 mt-2">
                        {eigenvalues.map((val, i) => (
                          <div key={i} className="bg-white rounded p-1 text-center">
                            1/位{i+1}={(1/val).toFixed(2)}
                          </div>
                        ))}
                      </div>
                      <div className="mt-2">
                        鈥?鐗瑰緛鍚戦噺涓嶅彉<br/>
                        鈥?鐗瑰緛鍊煎彇鍊掓暟<br/>
                        鈥?鐢ㄤ簬闆嗕腑鐭╅樀锛坈oncentration matrix锛?
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4">
                    <div className="font-bold text-orange-700 mb-2 text-sm">寮€骞虫柟 - 鍏紡33</div>
                    <div className="text-xs text-orange-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2">
                        危 = V螞^(1/2) 路 (V螞^(1/2))^T
                      </div>
                      <div className="mt-2">
                        鈥?螞^(1/2)锛氬瑙掔嚎鍏冪礌鍙栧钩鏂规牴<br/>
                        鈥?鐢ㄤ簬鐢熸垚澶氬厓楂樻柉闅忔満鏁?br/>
                        鈥?Cholesky鍒嗚В鐨勬浛浠ｆ柟娉?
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
          <li><strong>璋卞垎瑙?/strong> 鈥?危瀵圭О鐭╅樀锛岀壒寰佸€煎垎瑙ｅ嵆璋卞垎瑙ｏ細危 = V螞V^T</li>
          <li><strong>澶栫Н灞曞紑</strong> 鈥?鐭╅樀涔樻硶绗簩瑙嗚锛屛烩倎v鈧佲姉v鈧佽础鐚渶澶?/li>
          <li><strong>鎶曞奖瑙嗚</strong> 鈥?Y = X_c V锛屾姇褰卞悗鏁版嵁鐨勫崗鏂瑰樊鐭╅樀鏄瑙掗樀螞</li>
          <li><strong>杩逛笉鍙?/strong> 鈥?trace(危) = 位鈧?位鈧?位鈧?位鈧勶紝鏃嬭浆涓嶆敼鍙樻€绘柟宸?/li>
          <li><strong>琛屽垪寮?/strong> 鈥?det(危) = 位鈧佄烩倐位鈧兾烩倓锛屽嚑浣曟剰涔夋槸妞悆浣撶Н</li>
          <li><strong>涓绘垚鍒嗗垎鏋?/strong> 鈥?绗竴涓绘垚鍒哬鈧佹柟宸渶澶э紝鏄疨CA鐨勭悊璁哄熀纭€</li>
        </ul>
      </div>
    </div>
  );
}
