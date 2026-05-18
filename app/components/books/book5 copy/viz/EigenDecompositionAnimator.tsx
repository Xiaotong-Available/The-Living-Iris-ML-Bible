'use client';

import React, { useState } from 'react';

export default function EigenDecompositionAnimator() {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [showDecomposition, setShowDecomposition] = useState(true);
  const [highlightComponent, setHighlightComponent] = useState<number | null>(null);

  // 楦㈠熬鑺辨暟鎹殑鍗忔柟宸煩闃碉紙绠€鍖栦负2脳2渚夸簬灞曠ず锛?
  const Sigma = [
    [0.686, 1.274],
    [1.274, 3.116]
  ];

  // 鐗瑰緛鍊煎拰鐗瑰緛鍚戦噺锛堥璁＄畻锛?
  const eigenvalues = [3.578, 0.224];
  const Lambda = [
    [3.578, 0],
    [0, 0.224]
  ];
  
  const V = [
    [0.361, -0.933],
    [0.933, 0.361]
  ];

  const phases = [
    {
      title: '鍘熷鍗忔柟宸煩闃?危',
      description: '瀵圭О姝ｅ畾鐭╅樀',
      visual: (
        <div className="flex justify-center">
          <div className="inline-block">
            <div className="text-center mb-2 font-bold text-purple-700">危 (2脳2)</div>
            <div className="grid grid-cols-2 gap-1">
              {Sigma.map((row, i) => row.map((val, j) => (
                <div
                  key={`${i}-${j}`}
                  className={`
                    w-24 h-24 flex items-center justify-center font-mono text-lg border-2 rounded-lg
                    ${i === j ? 'bg-purple-200 border-purple-500' : 'bg-yellow-100 border-yellow-500'}
                  `}
                >
                  {val.toFixed(3)}
                </div>
              )))}
            </div>
            <div className="mt-3 text-xs text-center text-purple-600">
              瀵硅绾匡細鏂瑰樊 | 闈炲瑙掔嚎锛氬崗鏂瑰樊
            </div>
          </div>
        </div>
      )
    },
    {
      title: '鐗瑰緛鍊煎垎瑙ｏ細危 = V 螞 V^T',
      description: '鍒嗚В涓烘棆杞?缂╂斁',
      visual: (
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <div className="text-center">
              <div className="font-bold text-purple-700 mb-2">危</div>
              <div className="grid grid-cols-2 gap-1">
                {Sigma.map((row, i) => row.map((val, j) => (
                  <div
                    key={`${i}-${j}`}
                    className="w-16 h-16 flex items-center justify-center font-mono text-sm bg-purple-100 border-2 border-purple-400 rounded"
                  >
                    {val.toFixed(2)}
                  </div>
                )))}
              </div>
            </div>

            <div className="text-3xl font-bold text-purple-600">=</div>

            <div className="text-center">
              <div className="font-bold text-blue-700 mb-2">V (鏃嬭浆)</div>
              <div className="grid grid-cols-2 gap-1">
                {V.map((row, i) => row.map((val, j) => (
                  <div
                    key={`${i}-${j}`}
                    className="w-16 h-16 flex items-center justify-center font-mono text-sm bg-blue-100 border-2 border-blue-400 rounded"
                  >
                    {val.toFixed(2)}
                  </div>
                )))}
              </div>
              <div className="text-xs text-blue-600 mt-1">姝ｄ氦鐭╅樀</div>
            </div>

            <div className="text-center">
              <div className="font-bold text-green-700 mb-2">螞 (缂╂斁)</div>
              <div className="grid grid-cols-2 gap-1">
                {Lambda.map((row, i) => row.map((val, j) => (
                  <div
                    key={`${i}-${j}`}
                    className={`
                      w-16 h-16 flex items-center justify-center font-mono text-sm border-2 rounded
                      ${i === j ? 'bg-green-200 border-green-500 font-bold' : 'bg-gray-100 border-gray-300 text-gray-400'}
                    `}
                  >
                    {val.toFixed(2)}
                  </div>
                )))}
              </div>
              <div className="text-xs text-green-600 mt-1">瀵硅鐭╅樀</div>
            </div>

            <div className="text-center">
              <div className="font-bold text-blue-700 mb-2">V^T</div>
              <div className="grid grid-cols-2 gap-1">
                {V[0].map((_, j) => V.map((row, i) => (
                  <div
                    key={`${i}-${j}`}
                    className="w-16 h-16 flex items-center justify-center font-mono text-sm bg-blue-100 border-2 border-blue-400 rounded"
                  >
                    {V[i][j].toFixed(2)}
                  </div>
                )))}
              </div>
              <div className="text-xs text-blue-600 mt-1">杞疆鐭╅樀</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 text-xs">
            <strong>鍏抽敭鎬ц川锛?/strong><br/>
            鈥?V 鏄浜ょ煩闃碉細VV^T = I锛堝垪鍚戦噺涓や袱姝ｄ氦涓斾负鍗曚綅鍚戦噺锛?br/>
            鈥?螞 鏄瑙掔煩闃碉細鍙湁瀵硅绾垮厓绱犻潪闆?br/>
            鈥?V^T = V^{-1}锛堟浜ょ煩闃电殑杞疆绛変簬閫嗭級
          </div>
        </div>
      )
    },
    {
      title: '鐗瑰緛鍚戦噺锛氭棆杞柟鍚?,
      description: 'V鐨勫垪鍚戦噺鏄壒寰佸悜閲?,
      visual: (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-400">
              <div className="font-bold text-blue-700 mb-2">鐗瑰緛鍚戦噺 v鈧?/div>
              <div className="flex items-center gap-3 mb-3">
                <div className="grid grid-rows-2 gap-1">
                  {V.map((row, i) => (
                    <div
                      key={i}
                      className="w-20 h-12 flex items-center justify-center font-mono text-sm bg-blue-200 border-2 border-blue-500 rounded font-bold"
                    >
                      {row[0].toFixed(3)}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-blue-600">
                  鍗曚綅鍚戦噺<br/>
                  ||v鈧亅| = 1
                </div>
              </div>
              <div className="bg-white rounded p-2 text-xs">
                <strong>鍑犱綍鎰忎箟锛?/strong><br/>
                绗竴涓绘垚鍒嗘柟鍚?br/>
                鏁版嵁鏂瑰樊鏈€澶х殑鏂瑰悜
              </div>
            </div>

            <div className="bg-indigo-50 rounded-lg p-4 border-2 border-indigo-400">
              <div className="font-bold text-indigo-700 mb-2">鐗瑰緛鍚戦噺 v鈧?/div>
              <div className="flex items-center gap-3 mb-3">
                <div className="grid grid-rows-2 gap-1">
                  {V.map((row, i) => (
                    <div
                      key={i}
                      className="w-20 h-12 flex items-center justify-center font-mono text-sm bg-indigo-200 border-2 border-indigo-500 rounded font-bold"
                    >
                      {row[1].toFixed(3)}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-indigo-600">
                  鍗曚綅鍚戦噺<br/>
                  ||v鈧倈| = 1
                </div>
              </div>
              <div className="bg-white rounded p-2 text-xs">
                <strong>鍑犱綍鎰忎箟锛?/strong><br/>
                绗簩涓绘垚鍒嗘柟鍚?br/>
                涓巚鈧佹浜?
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3 text-xs">
            <strong>姝ｄ氦鎬ч獙璇侊細</strong><br/>
            v鈧乛T @ v鈧?= {V[0][0] * V[0][1] + V[1][0] * V[1][1]} 鈮?0 鉁?
          </div>
        </div>
      )
    },
    {
      title: '鐗瑰緛鍊硷細缂╂斁澶у皬',
      description: '螞鐨勫瑙掔嚎鍏冪礌鏄壒寰佸€?,
      visual: (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-lg p-4 border-2 border-green-400">
              <div className="font-bold text-green-700 mb-2">鐗瑰緛鍊?位鈧?/div>
              <div className="flex items-center justify-center mb-3">
                <div className="w-32 h-32 flex items-center justify-center font-mono text-4xl bg-green-200 border-4 border-green-500 rounded-lg font-bold">
                  {eigenvalues[0].toFixed(3)}
                </div>
              </div>
              <div className="bg-white rounded p-2 text-xs space-y-1">
                <div><strong>鍑犱綍鎰忎箟锛?/strong></div>
                <div>鈥?娌縱鈧佹柟鍚戠殑鏂瑰樊</div>
                <div>鈥?绗竴涓绘垚鍒嗙殑閲嶈鎬?/div>
                <div>鈥?鏁板€兼渶澶?鈫?鏈€閲嶈</div>
              </div>
            </div>

            <div className="bg-teal-50 rounded-lg p-4 border-2 border-teal-400">
              <div className="font-bold text-teal-700 mb-2">鐗瑰緛鍊?位鈧?/div>
              <div className="flex items-center justify-center mb-3">
                <div className="w-32 h-32 flex items-center justify-center font-mono text-4xl bg-teal-200 border-4 border-teal-500 rounded-lg font-bold">
                  {eigenvalues[1].toFixed(3)}
                </div>
              </div>
              <div className="bg-white rounded p-2 text-xs space-y-1">
                <div><strong>鍑犱綍鎰忎箟锛?/strong></div>
                <div>鈥?娌縱鈧傛柟鍚戠殑鏂瑰樊</div>
                <div>鈥?绗簩涓绘垚鍒嗙殑閲嶈鎬?/div>
                <div>鈥?鏁板€艰緝灏?鈫?涓嶅お閲嶈</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4">
            <div className="grid md:grid-cols-2 gap-3 text-xs">
              <div className="bg-white rounded p-2">
                <strong>璐＄尞鐜囷細</strong><br/>
                位鈧?/ (位鈧?+ 位鈧? = {(eigenvalues[0] / (eigenvalues[0] + eigenvalues[1]) * 100).toFixed(1)}%
              </div>
              <div className="bg-white rounded p-2">
                <strong>绱Н璐＄尞锛?/strong><br/>
                绗竴涓绘垚鍒嗚В閲婁簡澶ч儴鍒嗘柟宸?
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: '澶栫Н灞曞紑锛氱З1鐭╅樀鍙犲姞',
      description: '危 = 位鈧乿鈧佲姉v鈧?+ 位鈧倂鈧傗姉v鈧?,
      visual: (
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <div className="text-center">
              <div className="font-bold text-purple-700 mb-2">危</div>
              <div className="grid grid-cols-2 gap-1">
                {Sigma.map((row, i) => row.map((val, j) => (
                  <div
                    key={`${i}-${j}`}
                    className="w-16 h-16 flex items-center justify-center font-mono text-sm bg-purple-100 border-2 border-purple-400 rounded"
                  >
                    {val.toFixed(2)}
                  </div>
                )))}
              </div>
            </div>

            <div className="text-2xl font-bold">=</div>

            <div 
              className={`text-center cursor-pointer transition-all ${
                highlightComponent === 0 ? 'scale-110 ring-4 ring-green-400' : ''
              }`}
              onMouseEnter={() => setHighlightComponent(0)}
              onMouseLeave={() => setHighlightComponent(null)}
            >
              <div className="font-bold text-green-700 mb-2">位鈧?v鈧佲姉v鈧?/div>
              <div className="grid grid-cols-2 gap-1">
                {V.map((row1, i) => V.map((row2, j) => (
                  <div
                    key={`${i}-${j}`}
                    className="w-16 h-16 flex items-center justify-center font-mono text-sm bg-green-100 border-2 border-green-400 rounded"
                  >
                    {(eigenvalues[0] * row1[0] * row2[0]).toFixed(2)}
                  </div>
                )))}
              </div>
              <div className="text-xs text-green-600 mt-1">绉?1</div>
            </div>

            <div className="text-2xl font-bold">+</div>

            <div 
              className={`text-center cursor-pointer transition-all ${
                highlightComponent === 1 ? 'scale-110 ring-4 ring-teal-400' : ''
              }`}
              onMouseEnter={() => setHighlightComponent(1)}
              onMouseLeave={() => setHighlightComponent(null)}
            >
              <div className="font-bold text-teal-700 mb-2">位鈧?v鈧傗姉v鈧?/div>
              <div className="grid grid-cols-2 gap-1">
                {V.map((row1, i) => V.map((row2, j) => (
                  <div
                    key={`${i}-${j}`}
                    className="w-16 h-16 flex items-center justify-center font-mono text-sm bg-teal-100 border-2 border-teal-400 rounded"
                  >
                    {(eigenvalues[1] * row1[1] * row2[1]).toFixed(2)}
                  </div>
                )))}
              </div>
              <div className="text-xs text-teal-600 mt-1">绉?1</div>
            </div>
          </div>

          {highlightComponent !== null && (
            <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 animate-in fade-in">
              <div className="font-bold text-yellow-800 mb-2">
                绗瑊highlightComponent + 1}涓З1鐭╅樀鐨勮础鐚?
              </div>
              <div className="text-xs text-yellow-700 space-y-1">
                <div>鈥?鐗瑰緛鍊硷細位_{highlightComponent + 1} = {eigenvalues[highlightComponent].toFixed(3)}</div>
                <div>鈥?鎺у埗缂╂斁澶у皬</div>
                <div>鈥?璐＄尞鐜囷細{(eigenvalues[highlightComponent] / (eigenvalues[0] + eigenvalues[1]) * 100).toFixed(1)}%</div>
                {highlightComponent === 0 && <div>鈥?<strong>涓昏璐＄尞鑰?/strong>锛氬嚑涔庡畬鍏ㄩ噸寤轰簡危</div>}
              </div>
            </div>
          )}

          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-3 text-xs">
            <strong>馃挕 鍏抽敭娲炲療锛?/strong><br/>
            铏界劧位鈧乿鈧佲姉v鈧佺殑绉╁彧鏈?锛屼絾鐢变簬位鈧佸緢澶э紝瀹冨凡缁忓嚑涔?杩樺師"浜嗘暣涓崗鏂瑰樊鐭╅樀危锛?br/>
            杩欏氨鏄疨CA闄嶇淮鐨勭悊璁哄熀纭€銆?
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-purple-800 mb-2">馃幆 鐗瑰緛鍊煎垎瑙ｅ姩鐢诲櫒</h3>
        <p className="text-sm text-purple-600">閫愭鐞嗚В鍗忔柟宸煩闃电殑璋卞垎瑙?/p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="mb-4">
          <label className="text-sm font-bold text-purple-700 mb-2 block">
            褰撳墠闃舵锛歿currentPhase + 1}/5
          </label>
          <div className="flex gap-1 mb-2">
            {phases.map((_, i) => (
              <div 
                key={i}
                className={`flex-1 h-3 rounded cursor-pointer transition-all ${
                  i === currentPhase 
                    ? 'bg-purple-500 scale-110' 
                    : i < currentPhase 
                    ? 'bg-green-500' 
                    : 'bg-slate-300'
                }`}
                onClick={() => setCurrentPhase(i)}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setCurrentPhase(p => Math.max(0, p - 1))}
            disabled={currentPhase === 0}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            鈫?涓婁竴闃舵
          </button>
          <button
            onClick={() => setCurrentPhase(p => Math.min(phases.length - 1, p + 1))}
            disabled={currentPhase === phases.length - 1}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            涓嬩竴闃舵 鈫?
          </button>
          <button
            onClick={() => setCurrentPhase(0)}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 transition-all"
          >
            馃攧 閲嶇疆
          </button>
          <button
            onClick={() => setShowDecomposition(!showDecomposition)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              showDecomposition
                ? 'bg-purple-500 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showDecomposition ? '鏄剧ず涓? : '鏄剧ず鍒嗚В'}
          </button>
        </div>
      </div>

      {/* 褰撳墠闃舵灞曠ず */}
      <div className="bg-white rounded-xl p-6 shadow-lg min-h-[400px]">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg">
            {currentPhase + 1}
          </div>
          <div>
            <div className="font-bold text-lg text-purple-800">{phases[currentPhase].title}</div>
            <div className="text-sm text-purple-600">{phases[currentPhase].description}</div>
          </div>
        </div>

        <div className="mt-6">
          {phases[currentPhase].visual}
        </div>
      </div>

      {/* 杩涘害娴佺▼鍥?*/}
      {showDecomposition && (
        <div className="mt-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-4">
          <div className="font-bold text-sm text-slate-700 mb-3">馃搱 鍒嗚В娴佺▼锛?/div>
          <div className="flex items-center justify-center gap-2 text-xs flex-wrap">
            <div className={`px-3 py-2 rounded ${currentPhase === 0 ? 'bg-purple-500 text-white font-bold' : 'bg-purple-100 text-purple-700'}`}>
              危 (鍘熷)
            </div>
            <span>鈫?/span>
            <div className={`px-3 py-2 rounded ${currentPhase === 1 ? 'bg-purple-500 text-white font-bold' : 'bg-purple-100 text-purple-700'}`}>
              V 螞 V^T
            </div>
            <span>鈫?/span>
            <div className={`px-3 py-2 rounded ${currentPhase === 2 ? 'bg-blue-500 text-white font-bold' : 'bg-blue-100 text-blue-700'}`}>
              鐗瑰緛鍚戦噺
            </div>
            <span>鈫?/span>
            <div className={`px-3 py-2 rounded ${currentPhase === 3 ? 'bg-green-500 text-white font-bold' : 'bg-green-100 text-green-700'}`}>
              鐗瑰緛鍊?
            </div>
            <span>鈫?/span>
            <div className={`px-3 py-2 rounded ${currentPhase === 4 ? 'bg-purple-500 text-white font-bold' : 'bg-purple-100 text-purple-700'}`}>
              澶栫Н灞曞紑
            </div>
          </div>
        </div>
      )}

      {/* 浣跨敤鎻愮ず */}
      <div className="mt-6 bg-purple-50 border-l-4 border-purple-400 rounded-r-lg p-3">
        <div className="text-xs text-purple-700">
          <strong>馃挕 浜掑姩鎻愮ず锛?/strong><br/>
          鈥?浣跨敤"涓婁竴闃舵/涓嬩竴闃舵"鎸夐挳閫愭鏌ョ湅鍒嗚В杩囩▼<br/>
          鈥?鐐瑰嚮杩涘害鏉″彲浠ュ揩閫熻烦杞埌浠绘剰闃舵<br/>
          鈥?鍦ㄥ绉睍寮€闃舵锛岄紶鏍囨偓鍋滃湪绉?鐭╅樀涓婃煡鐪嬪叾璐＄尞<br/>
          鈥?瑙傚療鐗瑰緛鍊煎浣曞喅瀹氭瘡涓垚鍒嗙殑閲嶈鎬?
        </div>
      </div>
    </div>
  );
}
