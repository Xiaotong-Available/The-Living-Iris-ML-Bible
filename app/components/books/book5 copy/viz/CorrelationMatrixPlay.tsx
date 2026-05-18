'use client';
import { useState } from 'react';

export default function CorrelationMatrixPlay() {
  const [viewMode, setViewMode] = useState<'comparison' | 'transform' | 'labeled'>('comparison');

  // Iris covariance matrix
  const Sigma = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  // Standard deviations (sqrt of diagonal elements)
  const stds = [
    Math.sqrt(0.686),  // 蟽鈧?
    Math.sqrt(0.190),  // 蟽鈧?
    Math.sqrt(3.116),  // 蟽鈧?
    Math.sqrt(0.581)   // 蟽鈧?
  ];

  // Correlation matrix P
  const P = [
    [1.00, -0.12, 0.87, 0.82],
    [-0.12, 1.00, -0.43, -0.37],
    [0.87, -0.43, 1.00, 0.96],
    [0.82, -0.37, 0.96, 1.00]
  ];

  // D matrix (diagonal of standard deviations)
  const D = stds.map((s, i) => stds.map((_, j) => i === j ? s : 0));

  // Three species correlation matrices
  const P1 = [
    [1.00, 0.74, 0.27, 0.28],
    [0.74, 1.00, 0.18, 0.28],
    [0.27, 0.18, 1.00, 0.33],
    [0.28, 0.28, 0.33, 1.00]
  ];

  const P2 = [
    [1.00, 0.53, 0.75, 0.55],
    [0.53, 1.00, 0.56, 0.66],
    [0.75, 0.56, 1.00, 0.79],
    [0.55, 0.66, 0.79, 1.00]
  ];

  const P3 = [
    [1.00, 0.46, 0.86, 0.28],
    [0.46, 1.00, 0.40, 0.54],
    [0.86, 0.40, 1.00, 0.32],
    [0.28, 0.54, 0.32, 1.00]
  ];

  const renderMatrix = (matrix: number[][], label: string, color: string, showDiagonal: boolean = false) => {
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
                  className={`w-12 text-center rounded p-1 ${i === j && showDiagonal ? 'ring-2 ring-yellow-400' : ''}`}
                  style={{
                    backgroundColor: val === 0 ? '#ffffff' : 
                      i === j ? '#fef08a' :
                      `rgba(${val > 0 ? '59, 130, 246' : '239, 68, 68'}, ${Math.abs(val) / maxVal * 0.6 + 0.2})`,
                    color: Math.abs(val) > 0.5 ? '#ffffff' : '#1e293b'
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

  const features = ['X鈧?, 'X鈧?, 'X鈧?, 'X鈧?];
  const featureNames = ['鑺辫惣闀垮害', '鑺辫惣瀹藉害', '鑺辩摚闀垮害', '鑺辩摚瀹藉害'];

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃敆 鐩稿叧鎬х郴鏁扮煩闃碉細鎻忚堪Z鍒嗘暟鍒嗗竷
        </h3>
        <p className="text-sm text-slate-500">Correlation Matrix</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず鍐呭</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('comparison')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'comparison'
                    ? 'bg-cyan-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                危 vs P 瀵规瘮
              </button>
              <button
                onClick={() => setViewMode('transform')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'transform'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                危 = DPD 鍙樻崲
              </button>
              <button
                onClick={() => setViewMode('labeled')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'labeled'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鎸夊搧绉嶅姣?
              </button>
            </div>
          </div>

          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-xs text-cyan-700 space-y-2">
              <div><strong>鍏紡16锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                P瀵硅绾夸负1<br/>
                闈炲瑙掔嚎涓合佱耽獗?
              </div>
              <div className="mt-2">
                鈥?鏍囧噯鍖栫殑鍗忔柟宸?br/>
                鈥?鏃犻噺绾?br/>
                鈥?-1 鈮?蟻 鈮?1
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>鍏紡17-18锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                危 = DPD<br/>
                P = D鈦宦刮鈦宦?
              </div>
              <div className="mt-2">
                D鏄瑙掔煩闃?br/>
                瀵硅绾夸负鏍囧噯宸?
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'comparison' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  鍗忔柟宸煩闃滴?vs 鐩稿叧鎬х郴鏁扮煩闃礟
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {renderMatrix(Sigma, '危 (鍗忔柟宸煩闃?', 'green', false)}
                  {renderMatrix(P, 'P (鐩稿叧鎬х郴鏁扮煩闃?', 'blue', true)}
                </div>

                <div className="mt-4 grid md:grid-cols-4 gap-2">
                  {features.map((f, i) => (
                    <div key={i} className="bg-slate-50 rounded p-2 text-xs">
                      <strong>{f}:</strong> {featureNames[i]}<br/>
                      <span className="text-slate-500">蟽 = {stds[i].toFixed(3)}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded p-3 text-xs text-green-700">
                    <strong>鍗忔柟宸煩闃滴ｏ細</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>瀵硅绾匡細鏂瑰樊蟽岬⒙?/li>
                      <li>闈炲瑙掔嚎锛氬崗鏂瑰樊cov(X岬?X獗?</li>
                      <li>鏈夐噺绾诧紙鍗曚綅锛?/li>
                      <li>鏁板€艰寖鍥村ぇ</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 rounded p-3 text-xs text-blue-700">
                    <strong>鐩稿叧鎬х郴鏁扮煩闃礟锛?/strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>瀵硅绾匡細鍏ㄤ负1</li>
                      <li>闈炲瑙掔嚎锛氱浉鍏崇郴鏁跋佱耽獗?/li>
                      <li>鏃犻噺绾诧紙鏍囧噯鍖栵級</li>
                      <li>-1 鈮?蟻 鈮?1</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'transform' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  鐭╅樀鍙樻崲锛毼?= D @ P @ D
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    {renderMatrix(Sigma, '危', 'green', false)}
                    <div className="text-2xl text-slate-400">=</div>
                    {renderMatrix(D, 'D', 'orange', true)}
                    <div className="text-2xl text-slate-400">@</div>
                    {renderMatrix(P, 'P', 'blue', true)}
                    <div className="text-2xl text-slate-400">@</div>
                    {renderMatrix(D, 'D', 'orange', true)}
                  </div>

                  <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4">
                    <div className="font-bold text-orange-700 mb-2 text-sm">D鐭╅樀锛堝瑙掗樀锛?/div>
                    <div className="text-xs text-orange-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        D = diag([蟽鈧? 蟽鈧? 蟽鈧? 蟽鈧刔)
                      </div>
                      <div className="grid grid-cols-4 gap-1 mt-2">
                        {stds.map((s, i) => (
                          <div key={i} className="bg-white rounded p-1 text-center">
                            蟽{i+1}={s.toFixed(3)}
                          </div>
                        ))}
                      </div>
                      <div className="mt-2">
                        <strong>鍑犱綍鎰忎箟锛?/strong>缂╂斁浣滅敤<br/>
                        灏嗘爣鍑嗗寲鐨勭浉鍏虫€ц繕鍘熶负鍗忔柟宸?
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">鍙嶅彉鎹細P = D鈦宦刮鈦宦?/div>
                    <div className="text-xs text-blue-600 space-y-1">
                      <div className="bg-white rounded p-2 font-mono">
                        P = D鈦宦?@ 危 @ D鈦宦?
                      </div>
                      <div className="mt-2">
                        鍏朵腑 D鈦宦?= diag([1/蟽鈧? 1/蟽鈧? 1/蟽鈧? 1/蟽鈧刔)<br/>
                        <strong>鍑犱綍鎰忎箟锛?/strong>鏍囧噯鍖?br/>
                        灏嗗崗鏂瑰樊鏍囧噯鍖栦负鐩稿叧绯绘暟
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded p-3 text-xs text-purple-700">
                    <strong>鍏抽敭鐞嗚В锛?/strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>P鏄ｇ殑鏍囧噯鍖栫増鏈?/li>
                      <li>D鎻愪緵閲忕翰锛堝崟浣嶏級</li>
                      <li>P鍏虫敞鐩稿叧鎬э紝危鍏虫敞灏哄害</li>
                      <li>P鏇撮€傚悎姣旇緝涓嶅悓閲忕翰鐨勫彉閲?/li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'labeled' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  涓変釜鍝佺鐨勭浉鍏虫€х郴鏁扮煩闃靛姣?
                </div>

                <div className="space-y-4">
                  {renderMatrix(P1, 'P鈧?(Setosa - 灞遍涪灏?', 'blue', true)}
                  {renderMatrix(P2, 'P鈧?(Versicolor - 鍙樿壊楦㈠熬)', 'green', true)}
                  {renderMatrix(P3, 'P鈧?(Virginica - 缁村悏灏间簹楦㈠熬)', 'purple', true)}
                </div>

                <div className="mt-4 bg-amber-50 rounded p-3 text-xs text-amber-700">
                  <strong>瑙傚療涓庡姣旓細</strong>
                  <div className="grid md:grid-cols-3 gap-2 mt-2">
                    <div className="bg-white rounded p-2">
                      <strong>Setosa锛?/strong><br/>
                      鈥?X鈧?X鈧傚己鐩稿叧(0.74)<br/>
                      鈥?鐗瑰緛鐩稿叧鎬ц緝寮?
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>Versicolor锛?/strong><br/>
                      鈥?X鈧?X鈧勫己鐩稿叧(0.79)<br/>
                      鈥?鍚勭壒寰佸潎琛＄浉鍏?
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>Virginica锛?/strong><br/>
                      鈥?X鈧?X鈧冨己鐩稿叧(0.86)<br/>
                      鈥?闀垮害鐗瑰緛鐩稿叧寮?
                    </div>
                  </div>
                  <div className="mt-2">
                    <strong>鎰忎箟锛?/strong>涓嶅悓鍝佺鏈変笉鍚岀殑鐗瑰緛鐩稿叧鎬фā寮忥紝<br/>
                    杩欎负鍒嗙被绠楁硶锛堝楂樻柉鍒ゅ埆鍒嗘瀽銆佹湸绱犺礉鍙舵柉锛夋彁渚涗簡鐞嗚渚濇嵁銆?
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
          <li><strong>瀵硅绾夸负1</strong> 鈥?鐩稿叧鎬х郴鏁扮煩闃电殑瀵硅绾垮厓绱犻兘鏄?</li>
          <li><strong>鏍囧噯鍖?/strong> 鈥?P鏄ｇ殑鏍囧噯鍖栫増鏈紝娑堥櫎浜嗛噺绾插奖鍝?/li>
          <li><strong>鑼冨洿闄愬畾</strong> 鈥?鐩稿叧绯绘暟蟻鐨勮寖鍥存槸[-1, 1]</li>
          <li><strong>D鐭╅樀</strong> 鈥?瀵硅鐭╅樀D璧峰埌缂╂斁浣滅敤锛岃繛鎺ノｅ拰P</li>
          <li><strong>鍙€嗗彉鎹?/strong> 鈥?危 = DPD 鍜?P = D鈦宦刮鈦宦?浜掍负閫嗗彉鎹?/li>
          <li><strong>鏃犻噺绾?/strong> 鈥?P閫傚悎姣旇緝涓嶅悓閲忕翰鐨勫彉閲忕浉鍏虫€?/li>
        </ul>
      </div>
    </div>
  );
}
