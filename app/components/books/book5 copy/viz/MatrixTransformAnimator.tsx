'use client';

import React, { useState } from 'react';

export default function MatrixTransformAnimator() {
  const [showTransform, setShowTransform] = useState(false);
  const [highlightElement, setHighlightElement] = useState<{ type: string; i: number; j: number } | null>(null);

  // 绀轰緥锛氶涪灏捐姳鏁版嵁鐨勫崗鏂瑰樊鐭╅樀鍜岀浉鍏虫€х郴鏁扮煩闃?
  const Sigma = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  const P = [
    [1.00, -0.12, 0.87, 0.82],
    [-0.12, 1.00, -0.43, -0.37],
    [0.87, -0.43, 1.00, 0.96],
    [0.82, -0.37, 0.96, 1.00]
  ];

  // 鏍囧噯宸悜閲?
  const stdDev = Sigma.map((row, i) => Math.sqrt(row[i]));
  
  const D = [stdDev[0], stdDev[1], stdDev[2], stdDev[3]];

  const renderMatrix = (matrix: number[][], label: string, colorScheme: 'blue' | 'purple', side: 'left' | 'right') => {
    const isActive = (side === 'left' && !showTransform) || (side === 'right' && showTransform);
    
    return (
      <div className={`transition-all duration-500 ${isActive ? 'scale-105 opacity-100' : 'opacity-60'}`}>
        <div className="text-center mb-3">
          <div className={`inline-block bg-gradient-to-r ${
            colorScheme === 'blue' 
              ? 'from-blue-500 to-cyan-500' 
              : 'from-purple-500 to-pink-500'
          } text-white px-4 py-2 rounded-lg font-bold text-sm`}>
            {label}
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-lg">
          <table className="border-collapse mx-auto">
            <tbody>
              {matrix.map((row, i) => (
                <tr key={i}>
                  {row.map((val, j) => {
                    const isDiagonal = i === j;
                    const isHighlighted = highlightElement?.i === i && highlightElement?.j === j;
                    
                    return (
                      <td 
                        key={j}
                        onMouseEnter={() => setHighlightElement({ type: label, i, j })}
                        onMouseLeave={() => setHighlightElement(null)}
                        className={`
                          border-2 px-3 py-2 text-center font-mono text-xs cursor-pointer transition-all
                          ${isDiagonal 
                            ? colorScheme === 'blue' ? 'bg-blue-100 border-blue-400' : 'bg-purple-100 border-purple-400' 
                            : colorScheme === 'blue' ? 'bg-cyan-50 border-cyan-300' : 'bg-pink-50 border-pink-300'
                          }
                          ${isHighlighted ? 'ring-4 ring-yellow-400 scale-110 font-bold z-10' : ''}
                        `}
                      >
                        {val.toFixed(label === '危' ? 3 : 2)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className={`mt-3 text-xs text-center ${
            colorScheme === 'blue' ? 'text-blue-700' : 'text-purple-700'
          }`}>
            {label === '危' ? (
              <>
                <div className="font-bold">瀵硅绾匡細鏂瑰樊 蟽虏</div>
                <div>闈炲瑙掔嚎锛氬崗鏂瑰樊 cov</div>
              </>
            ) : (
              <>
                <div className="font-bold">瀵硅绾匡細鍏ㄤ负 1</div>
                <div>闈炲瑙掔嚎锛氱浉鍏崇郴鏁?蟻</div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-indigo-800 mb-2">馃攧 鐭╅樀鍙樻崲鍙鍖栧櫒</h3>
        <p className="text-sm text-indigo-600">鍗忔柟宸煩闃?危 鈫?鐩稿叧鎬х郴鏁扮煩闃?P 鐨勫疄鏃惰浆鎹?/p>
      </div>

      {/* 鎺у埗鎸夐挳 */}
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => setShowTransform(!showTransform)}
          className={`px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg transform hover:scale-105 ${
            showTransform
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
              : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
          }`}
        >
          {showTransform ? '鈫╋笍 危 鈫?P (閫嗗彉鎹?' : '鉃★笍 危 鈫?P (姝ｅ彉鎹?'}
        </button>
        <button
          onClick={() => setHighlightElement(null)}
          className="px-4 py-2 rounded-lg font-medium text-sm bg-slate-200 text-slate-700 hover:bg-slate-300 transition-all"
        >
          閲嶇疆楂樹寒
        </button>
      </div>

      {/* 鐭╅樀瀵规瘮灞曠ず */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {renderMatrix(Sigma, '危', 'blue', 'left')}
        {renderMatrix(P, 'P', 'purple', 'right')}
      </div>

      {/* 杞崲鍔ㄧ敾 */}
      {showTransform && (
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6 border-2 border-purple-400 animate-in slide-in-from-bottom">
          <div className="text-center mb-4">
            <div className="inline-flex items-center gap-3 bg-white rounded-lg px-6 py-3 shadow-lg">
              <div className="font-mono text-lg font-bold text-blue-700">危</div>
              <div className="flex flex-col items-center">
                <div className="text-xl text-purple-600">鈫?/div>
                <div className="text-xs font-bold text-purple-700">D鈦宦?/div>
              </div>
              <div className="font-mono text-lg font-bold text-purple-700">P</div>
              <div className="flex flex-col items-center">
                <div className="text-xl text-purple-600">鈫?/div>
                <div className="text-xs font-bold text-purple-700">D鈦宦?/div>
              </div>
            </div>
          </div>

          <div className="text-sm text-purple-800 text-center font-mono bg-white rounded-lg p-4 mb-4">
            <strong>P = D鈦宦?@ 危 @ D鈦宦?/strong>
          </div>

          {/* D鐭╅樀灞曠ず */}
          <div className="bg-white rounded-xl p-4">
            <div className="font-bold text-purple-700 mb-2 text-sm">瀵硅缂╂斁鐭╅樀 D</div>
            <div className="grid grid-cols-4 gap-2">
              {D.map((val, i) => (
                <div key={i} className="bg-purple-50 rounded p-3 text-center">
                  <div className="text-xs text-purple-600 mb-1">D[{i},{i}]</div>
                  <div className="font-mono text-sm font-bold text-purple-800">
                    蟽_{i + 1} = {val.toFixed(3)}
                  </div>
                  <div className="text-xs text-purple-500 mt-1">
                    D鈦宦筟{i},{i}] = {(1/val).toFixed(3)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 鍏冪礌璁＄畻绀轰緥 */}
          {highlightElement && (
            <div className="mt-4 bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 animate-in fade-in">
              <div className="font-bold text-yellow-800 mb-2">馃攳 鍏冪礌 [{highlightElement.i}, {highlightElement.j}] 鐨勮绠?/div>
              {highlightElement.i === highlightElement.j ? (
                <div className="font-mono text-sm space-y-1">
                  <div>瀵硅绾垮厓绱狅紙褰掍竴鍖栦负1锛夛細</div>
                  <div className="bg-white rounded p-2 mt-1">
                    P[{highlightElement.i},{highlightElement.j}] = 蟽_{highlightElement.i + 1}虏 / 蟽_{highlightElement.i + 1}虏 = 1.000
                  </div>
                </div>
              ) : (
                <div className="font-mono text-sm space-y-1">
                  <div>闈炲瑙掔嚎鍏冪礌锛?/div>
                  <div className="bg-white rounded p-2 mt-1">
                    P[{highlightElement.i},{highlightElement.j}] = 危[{highlightElement.i},{highlightElement.j}] / (蟽_{highlightElement.i + 1} 脳 蟽_{highlightElement.j + 1})
                  </div>
                  <div className="bg-white rounded p-2 mt-1">
                    = {Sigma[highlightElement.i][highlightElement.j].toFixed(3)} / ({D[highlightElement.i].toFixed(3)} 脳 {D[highlightElement.j].toFixed(3)})
                  </div>
                  <div className="bg-white rounded p-2 mt-1 font-bold text-purple-700">
                    = {P[highlightElement.i][highlightElement.j].toFixed(3)}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 鍙嶅悜鍙樻崲 */}
      {!showTransform && (
        <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-6 border-2 border-blue-400 animate-in slide-in-from-bottom">
          <div className="text-center mb-4">
            <div className="inline-flex items-center gap-3 bg-white rounded-lg px-6 py-3 shadow-lg">
              <div className="font-mono text-lg font-bold text-purple-700">P</div>
              <div className="flex flex-col items-center">
                <div className="text-xl text-blue-600">鈫?/div>
                <div className="text-xs font-bold text-blue-700">D</div>
              </div>
              <div className="font-mono text-lg font-bold text-blue-700">危</div>
              <div className="flex flex-col items-center">
                <div className="text-xl text-blue-600">鈫?/div>
                <div className="text-xs font-bold text-blue-700">D</div>
              </div>
            </div>
          </div>

          <div className="text-sm text-blue-800 text-center font-mono bg-white rounded-lg p-4 mb-4">
            <strong>危 = D @ P @ D</strong>
          </div>

          {/* 鍏冪礌璁＄畻绀轰緥 */}
          {highlightElement && (
            <div className="mt-4 bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 animate-in fade-in">
              <div className="font-bold text-yellow-800 mb-2">馃攳 鍏冪礌 [{highlightElement.i}, {highlightElement.j}] 鐨勮绠?/div>
              {highlightElement.i === highlightElement.j ? (
                <div className="font-mono text-sm space-y-1">
                  <div>瀵硅绾垮厓绱狅紙鏂瑰樊锛夛細</div>
                  <div className="bg-white rounded p-2 mt-1">
                    危[{highlightElement.i},{highlightElement.j}] = 蟽_{highlightElement.i + 1} 脳 1 脳 蟽_{highlightElement.i + 1}
                  </div>
                  <div className="bg-white rounded p-2 mt-1">
                    = 蟽_{highlightElement.i + 1}虏 = {D[highlightElement.i].toFixed(3)}虏
                  </div>
                  <div className="bg-white rounded p-2 mt-1 font-bold text-blue-700">
                    = {Sigma[highlightElement.i][highlightElement.j].toFixed(3)}
                  </div>
                </div>
              ) : (
                <div className="font-mono text-sm space-y-1">
                  <div>闈炲瑙掔嚎鍏冪礌锛堝崗鏂瑰樊锛夛細</div>
                  <div className="bg-white rounded p-2 mt-1">
                    危[{highlightElement.i},{highlightElement.j}] = 蟽_{highlightElement.i + 1} 脳 蟻_{highlightElement.i + 1}{highlightElement.j + 1} 脳 蟽_{highlightElement.j + 1}
                  </div>
                  <div className="bg-white rounded p-2 mt-1">
                    = {D[highlightElement.i].toFixed(3)} 脳 {P[highlightElement.i][highlightElement.j].toFixed(3)} 脳 {D[highlightElement.j].toFixed(3)}
                  </div>
                  <div className="bg-white rounded p-2 mt-1 font-bold text-blue-700">
                    = {Sigma[highlightElement.i][highlightElement.j].toFixed(3)}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 鍏抽敭娲炲療 */}
      <div className="mt-6 grid md:grid-cols-3 gap-3">
        <div className="bg-yellow-50 rounded-lg p-3 border-l-4 border-yellow-400">
          <div className="text-xs font-bold text-yellow-800 mb-1">馃帹 棰滆壊缂栫爜</div>
          <div className="text-xs text-yellow-700">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-4 h-4 bg-blue-100 border-2 border-blue-400 rounded"></div>
              <span>瀵硅绾?= 鏂瑰樊/1</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-cyan-50 border-2 border-cyan-300 rounded"></div>
              <span>闈炲瑙掔嚎 = 鍗忔柟宸?蟻</span>
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-400">
          <div className="text-xs font-bold text-blue-800 mb-1">馃攧 鍙樻崲鏈川</div>
          <div className="text-xs text-blue-700">
            D鐭╅樀鏄瑙掔缉鏀剧煩闃?br/>
            娑堥櫎/寮曞叆閲忕翰褰卞搷<br/>
            鍙€嗙嚎鎬у彉鎹?
          </div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-3 border-l-4 border-green-400">
          <div className="text-xs font-bold text-green-800 mb-1">鉁?搴旂敤浠峰€?/div>
          <div className="text-xs text-green-700">
            危淇濈暀瀹為檯灏哄害<br/>
            P渚夸簬姣旇緝鐩稿叧鎬?br/>
            浜掕ˉ浣跨敤
          </div>
        </div>
      </div>

      {/* 浣跨敤鎻愮ず */}
      <div className="mt-6 bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg p-3">
        <div className="text-xs text-indigo-700">
          <strong>馃挕 浜掑姩鎻愮ず锛?/strong><br/>
          鈥?鐐瑰嚮"姝ｅ彉鎹?閫嗗彉鎹?鎸夐挳鏌ョ湅危鍜孭濡備綍鐩镐簰杞崲<br/>
          鈥?榧犳爣鎮仠鍦ㄧ煩闃靛厓绱犱笂锛屾煡鐪嬭缁嗙殑璁＄畻杩囩▼<br/>
          鈥?瑙傚療D鐭╅樀濡備綍閫氳繃缂╂斁瀹炵幇涓や釜鐭╅樀涔嬮棿鐨勮浆鎹?br/>
          鈥?瀵硅绾垮厓绱犲拰闈炲瑙掔嚎鍏冪礌鐨勫彉鎹㈣鍒欎笉鍚?
        </div>
      </div>
    </div>
  );
}
