'use client';
import React, { useState } from 'react';

type SVDType = 'full' | 'economy' | 'compact' | 'truncated';

export default function SVDTypesVisualization() {
  const [svdType, setSvdType] = useState<SVDType>('full');
  const [n, setN] = useState(12);
  const [D, setD] = useState(4);
  const [r, setR] = useState(3);
  const [p, setP] = useState(2);

  // 鐭╅樀鍧楁覆鏌?
  const Matrix = ({ 
    rows, 
    cols, 
    label, 
    color = 'blue',
    isEmpty = false,
    isDiagonal = false 
  }: { 
    rows: number; 
    cols: number; 
    label: string; 
    color?: string;
    isEmpty?: boolean;
    isDiagonal?: boolean;
  }) => {
    const cellSize = 8;
    const width = cols * cellSize;
    const height = rows * cellSize;
    
    const colorMap: Record<string, string> = {
      blue: '#3b82f6',
      green: '#10b981',
      purple: '#8b5cf6',
      orange: '#f59e0b',
      red: '#ef4444',
      gray: '#94a3b8'
    };

    return (
      <div className="inline-flex flex-col items-center">
        <svg width={width + 4} height={height + 4} className="border border-slate-300 rounded">
          {isEmpty ? (
            <text
              x={width / 2}
              y={height / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-xs fill-slate-400 font-bold"
            >
              O
            </text>
          ) : isDiagonal ? (
            // 瀵硅鐭╅樀
            Array.from({ length: Math.min(rows, cols) }).map((_, i) => (
              <rect
                key={i}
                x={2 + i * cellSize}
                y={2 + i * cellSize}
                width={cellSize}
                height={cellSize}
                fill={colorMap[color]}
                opacity="0.8"
              />
            ))
          ) : (
            // 鏅€氱煩闃?
            <rect
              x="2"
              y="2"
              width={width}
              height={height}
              fill={colorMap[color]}
              opacity="0.6"
            />
          )}
        </svg>
        <div className="text-xs text-slate-600 mt-1">{label}</div>
      </div>
    );
  };

  // 鑾峰彇褰撳墠SVD绫诲瀷鐨勭煩闃靛昂瀵?
  const getMatrixSizes = () => {
    switch (svdType) {
      case 'full':
        return {
          X: { rows: n, cols: D },
          U: { rows: n, cols: n },
          S: { rows: n, cols: D },
          V: { rows: D, cols: D },
          hasZero: true
        };
      case 'economy':
        return {
          X: { rows: n, cols: D },
          U: { rows: n, cols: D },
          S: { rows: D, cols: D },
          V: { rows: D, cols: D },
          hasZero: false
        };
      case 'compact':
        const rank = Math.min(r, D);
        return {
          X: { rows: n, cols: D },
          U: { rows: n, cols: rank },
          S: { rows: rank, cols: rank },
          V: { rows: rank, cols: D },
          hasZero: false
        };
      case 'truncated':
        const pc = Math.min(p, D);
        return {
          X: { rows: n, cols: D },
          U: { rows: n, cols: pc },
          S: { rows: pc, cols: pc },
          V: { rows: pc, cols: D },
          hasZero: false
        };
    }
  };

  const sizes = getMatrixSizes();

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃敩 鍥涚濂囧紓鍊煎垎瑙ｇ被鍨?
        </h3>
        <p className="text-sm text-slate-600">
          瀵规瘮涓嶅悓SVD鍒嗚В鐨勭煩闃靛舰鐘跺拰鐗圭偣
        </p>
      </div>

      {/* SVD绫诲瀷閫夋嫨 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {[
          { key: 'full', label: '瀹屽叏鍨?, desc: 'Full SVD', color: 'blue' },
          { key: 'economy', label: '缁忔祹鍨?, desc: 'Economy', color: 'green' },
          { key: 'compact', label: '绱у噾鍨?, desc: 'Compact', color: 'purple' },
          { key: 'truncated', label: '鎴柇鍨?, desc: 'Truncated', color: 'red' }
        ].map(({ key, label, desc, color }) => (
          <button
            key={key}
            onClick={() => setSvdType(key as SVDType)}
            className={`py-3 px-3 rounded-lg text-sm font-medium transition-all ${
              svdType === key
                ? color === 'blue' ? 'bg-blue-500 text-white shadow-md' :
                  color === 'green' ? 'bg-green-500 text-white shadow-md' :
                  color === 'purple' ? 'bg-purple-500 text-white shadow-md' :
                  'bg-red-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="font-bold">{label}</div>
            <div className="text-xs opacity-75">{desc}</div>
          </button>
        ))}
      </div>

      {/* 鍙傛暟鎺у埗 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">
            鏍锋湰鏁?n
          </label>
          <input
            type="range"
            min="8"
            max="20"
            value={n}
            onChange={(e) => setN(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 rounded"
          />
          <div className="text-center mt-1 text-sm font-bold text-slate-700">
            n = {n}
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">
            鐗瑰緛鏁?D
          </label>
          <input
            type="range"
            min="3"
            max="8"
            value={D}
            onChange={(e) => setD(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 rounded"
          />
          <div className="text-center mt-1 text-sm font-bold text-slate-700">
            D = {D}
          </div>
        </div>

        {svdType === 'compact' && (
          <div className="bg-purple-50 rounded-lg p-3">
            <label className="text-xs font-medium text-purple-700 block mb-1">
              绉?r (rank)
            </label>
            <input
              type="range"
              min="2"
              max={D}
              value={Math.min(r, D)}
              onChange={(e) => setR(parseInt(e.target.value))}
              className="w-full h-1 bg-purple-200 rounded"
            />
            <div className="text-center mt-1 text-sm font-bold text-purple-700">
              r = {Math.min(r, D)}
            </div>
          </div>
        )}

        {svdType === 'truncated' && (
          <div className="bg-red-50 rounded-lg p-3">
            <label className="text-xs font-medium text-red-700 block mb-1">
              涓绘垚鍒嗘暟 p
            </label>
            <input
              type="range"
              min="1"
              max={D}
              value={Math.min(p, D)}
              onChange={(e) => setP(parseInt(e.target.value))}
              className="w-full h-1 bg-red-200 rounded"
            />
            <div className="text-center mt-1 text-sm font-bold text-red-700">
              p = {Math.min(p, D)}
            </div>
          </div>
        )}
      </div>

      {/* SVD鍒嗚В鍙鍖?*/}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 mb-4">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {/* X鐭╅樀 */}
          <Matrix 
            rows={sizes.X.rows} 
            cols={sizes.X.cols} 
            label={`X (${sizes.X.rows}脳${sizes.X.cols})`}
            color="gray"
          />

          <div className="text-2xl font-bold text-slate-600">
            {svdType === 'truncated' ? '鈮? : '='}
          </div>

          {/* U鐭╅樀 */}
          <Matrix 
            rows={sizes.U.rows} 
            cols={sizes.U.cols} 
            label={`U (${sizes.U.rows}脳${sizes.U.cols})`}
            color="blue"
          />

          <div className="text-2xl font-bold text-slate-600">@</div>

          {/* S鐭╅樀 */}
          <div className="inline-flex flex-col">
            {svdType === 'full' && sizes.hasZero ? (
              <div className="flex flex-col items-center gap-1">
                <Matrix 
                  rows={D} 
                  cols={D} 
                  label={`S_diag (${D}脳${D})`}
                  color="green"
                  isDiagonal
                />
                <Matrix 
                  rows={n - D} 
                  cols={D} 
                  label="O (闆剁煩闃?"
                  color="gray"
                  isEmpty
                />
              </div>
            ) : (
              <Matrix 
                rows={sizes.S.rows} 
                cols={sizes.S.cols} 
                label={`S (${sizes.S.rows}脳${sizes.S.cols})`}
                color="green"
                isDiagonal
              />
            )}
          </div>

          <div className="text-2xl font-bold text-slate-600">@</div>

          {/* V^T鐭╅樀 */}
          <Matrix 
            rows={sizes.V.rows} 
            cols={sizes.V.cols} 
            label={`V岬€ (${sizes.V.rows}脳${sizes.V.cols})`}
            color="purple"
          />
        </div>
      </div>

      {/* 褰撳墠绫诲瀷璇存槑 */}
      <div className={`rounded-xl p-4 ${
        svdType === 'full' ? 'bg-blue-50 border border-blue-200' :
        svdType === 'economy' ? 'bg-green-50 border border-green-200' :
        svdType === 'compact' ? 'bg-purple-50 border border-purple-200' :
        'bg-red-50 border border-red-200'
      }`}>
        <h4 className={`font-bold mb-2 ${
          svdType === 'full' ? 'text-blue-800' :
          svdType === 'economy' ? 'text-green-800' :
          svdType === 'compact' ? 'text-purple-800' :
          'text-red-800'
        }`}>
          {svdType === 'full' && '馃摌 瀹屽叏鍨?(Full) SVD'}
          {svdType === 'economy' && '馃摋 缁忔祹鍨?(Economy-size) SVD'}
          {svdType === 'compact' && '馃摃 绱у噾鍨?(Compact) SVD'}
          {svdType === 'truncated' && '馃摍 鎴柇鍨?(Truncated) SVD'}
        </h4>
        <div className="text-sm text-slate-700 space-y-1">
          {svdType === 'full' && (
            <>
              <p>鈥?<strong>U</strong>: n脳n 鏂归樀锛堝乏濂囧紓鍚戦噺锛?/p>
              <p>鈥?<strong>S</strong>: n脳D 鐭╅樀锛屼笂鍗婇儴鍒嗕负瀵硅鐭╅樀锛屼笅鍗婇儴鍒嗕负闆剁煩闃?/p>
              <p>鈥?<strong>V</strong>: D脳D 鏂归樀锛堝彸濂囧紓鍚戦噺锛?/p>
              <p>鈥?鍖呭惈瀹屾暣淇℃伅锛屼絾U鐭╅樀鍙兘鍖呭惈鍐椾綑鍒?/p>
            </>
          )}
          {svdType === 'economy' && (
            <>
              <p>鈥?<strong>U</strong>: n脳D 鐭╅樀锛堜笌X鍚屽舰锛?/p>
              <p>鈥?<strong>S</strong>: D脳D 瀵硅鏂归樀</p>
              <p>鈥?<strong>V</strong>: D脳D 鏂归樀</p>
              <p>鈥?鍘绘帀瀹屽叏鍨嬩腑鐨勯浂鐭╅樀閮ㄥ垎锛?strong>鏈€甯哥敤</strong></p>
            </>
          )}
          {svdType === 'compact' && (
            <>
              <p>鈥?<strong>U</strong>: n脳r 鐭╅樀</p>
              <p>鈥?<strong>S</strong>: r脳r 瀵硅鏂归樀</p>
              <p>鈥?<strong>V</strong>: r脳D 鐭╅樀</p>
              <p>鈥?褰揦闈炴弧绉╂椂锛坮ank(X)=r{'<'}D锛夛紝杩涗竴姝ョ畝鍖?/p>
              <p>鈥?閫傜敤浜?strong>浣庣З鐭╅樀</strong></p>
            </>
          )}
          {svdType === 'truncated' && (
            <>
              <p>鈥?<strong>U</strong>: n脳p 鐭╅樀</p>
              <p>鈥?<strong>S</strong>: p脳p 瀵硅鏂归樀</p>
              <p>鈥?<strong>V</strong>: p脳D 鐭╅樀</p>
              <p>鈥?浠呬繚鐣?strong>鍓峱涓?/strong>涓绘垚鍒嗭紙p{'<'}D锛?/p>
              <p>鈥?鐢ㄤ簬<strong>闄嶇淮鍜岃繎浼?/strong>锛孹 鈮?USV岬€</p>
              <p>鈥?鏄?strong>PCA鐨勬牳蹇?/strong>锛?/p>
            </>
          )}
        </div>
      </div>

      {/* 瀵规瘮鎬荤粨 */}
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <h4 className="font-bold text-slate-800 mb-2">馃攽 鐭╅樀褰㈢姸瀵规瘮</h4>
          <div className="text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-blue-600 font-medium">瀹屽叏鍨婾:</span>
              <span>n脳n锛堟柟闃碉級</span>
            </div>
            <div className="flex justify-between">
              <span className="text-green-600 font-medium">缁忔祹鍨婾:</span>
              <span>n脳D锛堥暱鏂瑰舰锛?/span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-600 font-medium">绱у噾鍨婾:</span>
              <span>n脳r锛堢З绾﹀噺锛?/span>
            </div>
            <div className="flex justify-between">
              <span className="text-red-600 font-medium">鎴柇鍨婾:</span>
              <span>n脳p锛堥檷缁达級</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <h4 className="font-bold text-slate-800 mb-2">馃挕 搴旂敤鍦烘櫙</h4>
          <ul className="text-xs text-slate-700 space-y-1">
            <li>鈥?<strong>瀹屽叏鍨?/strong>: 鐞嗚鍒嗘瀽</li>
            <li>鈥?<strong>缁忔祹鍨?/strong>: 涓€鑸绠楋紙numpy榛樿锛?/li>
            <li>鈥?<strong>绱у噾鍨?/strong>: 浣庣З鐭╅樀</li>
            <li>鈥?<strong>鎴柇鍨?/strong>: PCA闄嶇淮 猸?/li>
          </ul>
        </div>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>浣跨敤鎻愮ず</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>璋冩暣鍙傛暟瑙傚療涓嶅悓SVD绫诲瀷鐨勭煩闃靛舰鐘跺彉鍖?/li>
          <li>娉ㄦ剰瀹屽叏鍨嬪寘鍚浂鐭╅樀锛岀粡娴庡瀷鍘绘帀浜嗛浂鐭╅樀</li>
          <li>绱у噾鍨嬬敤浜庨潪婊＄З鐭╅樀锛坮{'<'}D锛?/li>
          <li>鎴柇鍨嬩娇鐢ㄧ害绛夊彿锛堚増锛夛紝鍥犱负涓㈠け浜嗛儴鍒嗕俊鎭?/li>
        </ul>
      </div>
    </div>
  );
}
