'use client';
import React, { useState, useMemo } from 'react';

export default function DataMatrixHeatmap() {
  const [nSamples, setNSamples] = useState(12);
  const [nFeatures, setNFeatures] = useState(4);
  const [centered, setCentered] = useState(true);

  // 鐢熸垚妯℃嫙鏁版嵁鐭╅樀
  const data = useMemo(() => {
    const matrix: number[][] = [];
    
    for (let i = 0; i < nSamples; i++) {
      const row: number[] = [];
      for (let j = 0; j < nFeatures; j++) {
        // 鐢熸垚鐩稿叧鎬ф暟鎹?
        const base = (i - nSamples / 2) * 0.5;
        const noise = (Math.random() - 0.5) * 2;
        const value = base + j * 0.3 + noise;
        row.push(value);
      }
      matrix.push(row);
    }
    
    // 濡傛灉闇€瑕佷腑蹇冨寲
    if (centered) {
      // 璁＄畻姣忓垪鍧囧€?
      const colMeans = Array(nFeatures).fill(0);
      for (let j = 0; j < nFeatures; j++) {
        for (let i = 0; i < nSamples; i++) {
          colMeans[j] += matrix[i][j];
        }
        colMeans[j] /= nSamples;
      }
      
      // 鍘讳腑蹇?
      for (let i = 0; i < nSamples; i++) {
        for (let j = 0; j < nFeatures; j++) {
          matrix[i][j] -= colMeans[j];
        }
      }
    }
    
    return matrix;
  }, [nSamples, nFeatures, centered]);

  // 璁＄畻鏁版嵁鑼冨洿鐢ㄤ簬棰滆壊鏄犲皠
  const dataRange = useMemo(() => {
    let min = Infinity;
    let max = -Infinity;
    data.forEach(row => {
      row.forEach(val => {
        min = Math.min(min, val);
        max = Math.max(max, val);
      });
    });
    const absMax = Math.max(Math.abs(min), Math.abs(max));
    return { min: -absMax, max: absMax };
  }, [data]);

  // 鍊煎埌棰滆壊鐨勬槧灏?
  const valueToColor = (value: number) => {
    const normalized = (value - dataRange.min) / (dataRange.max - dataRange.min);
    
    if (normalized < 0.5) {
      // 钃濊壊鍒伴粍鑹?
      const t = normalized * 2;
      const r = Math.round(100 + t * 155);
      const g = Math.round(150 + t * 105);
      const b = Math.round(255 - t * 55);
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      // 榛勮壊鍒扮孩鑹?
      const t = (normalized - 0.5) * 2;
      const r = 255;
      const g = Math.round(255 - t * 100);
      const b = Math.round(200 - t * 200);
      return `rgb(${r}, ${g}, ${b})`;
    }
  };

  // 鐑浘灏哄
  const cellSize = 40;
  const width = nFeatures * cellSize + 100;
  const height = nSamples * cellSize + 100;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃敟 鏁版嵁鐭╅樀鐑浘锛歑_{'{'}n脳D{'}'}
        </h3>
        <p className="text-sm text-slate-600">
          鍙鍖栧師濮嬫暟鎹煩闃碉紝绾㈣壊涓烘鍊硷紝钃濊壊涓鸿礋鍊?
        </p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            鏍锋湰鏁?n
          </label>
          <input
            type="range"
            min="6"
            max="20"
            step="1"
            value={nSamples}
            onChange={(e) => setNSamples(parseInt(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg"
          />
          <div className="text-center mt-1 font-bold text-blue-600">n = {nSamples}</div>
        </div>

        <div className="bg-purple-50 rounded-lg p-3">
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            鐗瑰緛鏁?D
          </label>
          <input
            type="range"
            min="2"
            max="6"
            step="1"
            value={nFeatures}
            onChange={(e) => setNFeatures(parseInt(e.target.value))}
            className="w-full h-2 bg-purple-200 rounded-lg"
          />
          <div className="text-center mt-1 font-bold text-purple-600">D = {nFeatures}</div>
        </div>

        <div className="bg-green-50 rounded-lg p-3 flex flex-col justify-center">
          <button
            onClick={() => setCentered(!centered)}
            className={`w-full py-2 rounded-lg font-medium ${
              centered
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            {centered ? '鉁?宸蹭腑蹇冨寲' : '鈼?鏈腑蹇冨寲'}
          </button>
          <div className="text-xs text-center text-slate-600 mt-1">
            E(X) = {centered ? '0' : '渭'}
          </div>
        </div>
      </div>

      {/* 鐭╅樀淇℃伅 */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-slate-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">鐭╅樀褰㈢姸</div>
          <div className="text-lg font-bold text-slate-800">
            {nSamples} 脳 {nFeatures}
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">鏁板€艰寖鍥?/div>
          <div className="text-sm font-mono text-slate-800">
            [{dataRange.min.toFixed(1)}, {dataRange.max.toFixed(1)}]
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">鎬诲厓绱犳暟</div>
          <div className="text-lg font-bold text-slate-800">
            {nSamples * nFeatures}
          </div>
        </div>
      </div>

      {/* 鐑浘 */}
      <div className="overflow-x-auto">
        <svg width={width} height={height} className="mx-auto">
          {/* 鏍囬 */}
          <text
            x={width / 2}
            y={20}
            textAnchor="middle"
            className="text-base fill-slate-800 font-bold"
          >
            鏁版嵁鐭╅樀 X {centered && '(涓績鍖?'}
          </text>

          {/* 鍒楁爣绛?*/}
          {Array.from({ length: nFeatures }).map((_, j) => (
            <text
              key={`col-${j}`}
              x={50 + j * cellSize + cellSize / 2}
              y={45}
              textAnchor="middle"
              className="text-xs fill-slate-600 font-medium"
            >
              x{j + 1}
            </text>
          ))}

          {/* 琛屾爣绛?*/}
          {Array.from({ length: nSamples }).map((_, i) => (
            <text
              key={`row-${i}`}
              x={35}
              y={60 + i * cellSize + cellSize / 2 + 4}
              textAnchor="end"
              className="text-xs fill-slate-600"
            >
              {i + 1}
            </text>
          ))}

          {/* 鐑浘鍗曞厓鏍?*/}
          {data.map((row, i) =>
            row.map((value, j) => (
              <g key={`cell-${i}-${j}`}>
                <rect
                  x={50 + j * cellSize}
                  y={60 + i * cellSize}
                  width={cellSize - 1}
                  height={cellSize - 1}
                  fill={valueToColor(value)}
                  stroke="white"
                  strokeWidth="1"
                />
                <text
                  x={50 + j * cellSize + cellSize / 2}
                  y={60 + i * cellSize + cellSize / 2 + 4}
                  textAnchor="middle"
                  className="text-xs fill-slate-700 font-mono"
                  style={{ pointerEvents: 'none' }}
                >
                  {value.toFixed(1)}
                </text>
              </g>
            ))
          )}

          {/* 鑹叉爣 */}
          <g transform={`translate(${width - 80}, 60)`}>
            <text x="0" y="-10" className="text-xs fill-slate-600 font-medium">
              鑹叉爣
            </text>
            {Array.from({ length: 20 }).map((_, i) => {
              const value = dataRange.min + (i / 19) * (dataRange.max - dataRange.min);
              return (
                <rect
                  key={i}
                  x="0"
                  y={i * 10}
                  width="20"
                  height="10"
                  fill={valueToColor(value)}
                />
              );
            })}
            <text x="25" y="5" className="text-xs fill-slate-600">
              {dataRange.max.toFixed(1)}
            </text>
            <text x="25" y="105" className="text-xs fill-slate-600">
              {dataRange.min.toFixed(1)}
            </text>
            <text x="25" y="205" className="text-xs fill-slate-600">
              0
            </text>
          </g>
        </svg>
      </div>

      {/* 鐭╅樀瑙ｉ噴 */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">馃搳 鎸夊垪鐞嗚В</h4>
          <p className="text-sm text-slate-700 mb-2">
            鐭╅樀 <strong>X</strong> 鐨勬瘡涓€鍒椾唬琛ㄤ竴涓壒寰佸悜閲忥細
          </p>
          <div className="bg-white rounded p-2 font-mono text-xs text-center mb-2">
            X = [x鈧? x鈧? ..., x_D]
          </div>
          <p className="text-xs text-slate-600">
            姣忎釜鐗瑰緛鍚戦噺鍖呭惈鎵€鏈夋牱鏈湪璇ョ壒寰佷笂鐨勫彇鍊?
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-bold text-purple-800 mb-2">馃搵 鎸夎鐞嗚В</h4>
          <p className="text-sm text-slate-700 mb-2">
            鐭╅樀 <strong>X</strong> 鐨勬瘡涓€琛屼唬琛ㄤ竴涓牱鏈細
          </p>
          <div className="bg-white rounded p-2 font-mono text-xs text-center mb-2">
            x鈦铰光伨 = [x鈧?鈧? x鈧?鈧? ..., x鈧?_D]
          </div>
          <p className="text-xs text-slate-600">
            姣忎釜鏍锋湰鏄竴涓狣缁村悜閲?
          </p>
        </div>
      </div>

      {/* 涓績鍖栬鏄?*/}
      {centered && (
        <div className="mt-4 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
          <h4 className="font-bold text-green-800 mb-2">鉁?鏁版嵁宸蹭腑蹇冨寲</h4>
          <p className="text-sm text-slate-700">
            璐ㄥ績宸茬Щ鍒板師鐐癸紝鍗?E(<strong>X</strong>) = <strong>0</strong>岬€銆傛瘡鍒楃殑鍧囧€间负0锛岃繖鏄疨CA鐨勬爣鍑嗛澶勭悊姝ラ銆?
          </p>
        </div>
      )}

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>瑙傚療瑕佺偣</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li><strong>绾㈣壊</strong>锛氭鍊硷紝鏁板€艰秺澶ч鑹茶秺娣?/li>
          <li><strong>钃濊壊</strong>锛氳礋鍊硷紝鏁板€艰秺灏忛鑹茶秺娣?/li>
          <li><strong>榛勮壊</strong>锛氭帴杩?鐨勫€?/li>
          <li>涓績鍖栧悗锛屾璐熷€煎垎甯冩洿鍧囧寑</li>
        </ul>
      </div>
    </div>
  );
}
