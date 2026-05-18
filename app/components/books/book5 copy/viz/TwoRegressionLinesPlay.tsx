'use client';

import React, { useState, useMemo } from 'react';

export default function TwoRegressionLinesPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(1.2);
  const [rho, setRho] = useState(0.7);
  const [showStdBands, setShowStdBands] = useState(true);

  const bivariatePDF = (x: number, y: number): number => {
    const zx = (x - muX) / sigmaX;
    const zy = (y - muY) / sigmaY;
    const exponent = -0.5 / (1 - rho * rho) * (zx * zx - 2 * rho * zx * zy + zy * zy);
    return (1 / (2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho))) * Math.exp(exponent);
  };

  const contourData = useMemo(() => {
    const data: number[][] = [];
    const gridSize = 50;
    const range = 3;
    
    for (let i = 0; i < gridSize; i++) {
      data[i] = [];
      for (let j = 0; j < gridSize; j++) {
        const x = -range + (i / gridSize) * 2 * range;
        const y = -range + (j / gridSize) * 2 * range;
        data[i][j] = bivariatePDF(x, y);
      }
    }
    return data;
  }, [muX, muY, sigmaX, sigmaY, rho]);

  const maxPDF = useMemo(() => Math.max(...contourData.flat()), [contourData]);

  const getColor = (value: number) => {
    const normalized = value / maxPDF;
    if (normalized > 0.8) return '#7c2d12';
    if (normalized > 0.6) return '#ea580c';
    if (normalized > 0.4) return '#fb923c';
    if (normalized > 0.2) return '#fed7aa';
    return '#dbeafe';
  };

  // E(Y|X=x) regression line
  const regressionYX = (x: number) => muY + rho * (sigmaY / sigmaX) * (x - muX);
  const stdYX = sigmaY * Math.sqrt(1 - rho * rho);

  // E(X|Y=y) regression line
  const regressionXY = (y: number) => muX + rho * (sigmaX / sigmaY) * (y - muY);
  const stdXY = sigmaX * Math.sqrt(1 - rho * rho);

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-xl p-6 shadow-lg border-2 border-indigo-200">
      <h3 className="text-xl font-bold text-indigo-800 mb-4 text-center">
        馃搻 涓ゆ潯鍥炲綊绾夸笌鏉′欢鏍囧噯宸彲瑙嗗寲
      </h3>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Contour with two regression lines */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h4 className="text-sm font-bold text-slate-700 mb-3">
            鍥?6-17锛氫袱鏉″洖褰掔嚎鐨勫嚑浣曞叧绯?
          </h4>
          <svg viewBox="0 0 400 400" className="w-full h-auto border border-slate-200 rounded">
            {/* Heatmap */}
            {contourData.map((row, i) => 
              row.map((value, j) => {
                const x = 50 + (i / contourData.length) * 300;
                const y = 350 - (j / row.length) * 300;
                return (
                  <rect
                    key={`${i}-${j}`}
                    x={x}
                    y={y}
                    width={300 / contourData.length}
                    height={300 / row.length}
                    fill={getColor(value)}
                    opacity="0.8"
                  />
                );
              })
            )}

            {/* Regression line 1: E(Y|X=x) - RED */}
            {(() => {
              const y1 = regressionYX(-3);
              const y2 = regressionYX(3);
              const py1 = 350 - ((y1 + 3) / 6) * 300;
              const py2 = 350 - ((y2 + 3) / 6) * 300;
              return (
                <>
                  <line
                    x1="50"
                    y1={py1}
                    x2="350"
                    y2={py2}
                    stroke="#dc2626"
                    strokeWidth="3"
                  />
                  <text
                    x="320"
                    y={py2 - 10}
                    fontSize="11"
                    fill="#dc2626"
                    fontWeight="bold"
                  >
                    E(Y|X=x)
                  </text>
                </>
              );
            })()}

            {/* Parallel bounds for E(Y|X) */}
            {showStdBands && [-2, -1, 1, 2].map(k => {
              const y1 = regressionYX(-3) + k * stdYX;
              const y2 = regressionYX(3) + k * stdYX;
              const py1 = 350 - ((y1 + 3) / 6) * 300;
              const py2 = 350 - ((y2 + 3) / 6) * 300;
              return (
                <line
                  key={`yx-${k}`}
                  x1="50"
                  y1={py1}
                  x2="350"
                  y2={py2}
                  stroke="#dc2626"
                  strokeWidth="1"
                  strokeDasharray="4,2"
                  opacity="0.5"
                />
              );
            })}

            {/* Regression line 2: E(X|Y=y) - BLUE */}
            {(() => {
              const x1 = regressionXY(-3);
              const x2 = regressionXY(3);
              const px1 = 50 + ((x1 + 3) / 6) * 300;
              const px2 = 50 + ((x2 + 3) / 6) * 300;
              return (
                <>
                  <line
                    x1={px1}
                    y1="350"
                    x2={px2}
                    y2="50"
                    stroke="#2563eb"
                    strokeWidth="3"
                  />
                  <text
                    x={px2 + 10}
                    y="70"
                    fontSize="11"
                    fill="#2563eb"
                    fontWeight="bold"
                  >
                    E(X|Y=y)
                  </text>
                </>
              );
            })()}

            {/* Parallel bounds for E(X|Y) */}
            {showStdBands && [-2, -1, 1, 2].map(k => {
              const x1 = regressionXY(-3) + k * stdXY;
              const x2 = regressionXY(3) + k * stdXY;
              const px1 = 50 + ((x1 + 3) / 6) * 300;
              const px2 = 50 + ((x2 + 3) / 6) * 300;
              return (
                <line
                  key={`xy-${k}`}
                  x1={px1}
                  y1="350"
                  x2={px2}
                  y2="50"
                  stroke="#2563eb"
                  strokeWidth="1"
                  strokeDasharray="4,2"
                  opacity="0.5"
                />
              );
            })}

            {/* Center point */}
            <circle cx="200" cy="200" r="6" fill="#059669" stroke="#fff" strokeWidth="2" />
            <text x="210" y="195" fontSize="12" fill="#059669" fontWeight="bold">
              (渭<tspan fontSize="9" dy="2">X</tspan>, 渭<tspan fontSize="9">Y</tspan>)
            </text>

            {/* Axes */}
            <line x1="50" y1="350" x2="350" y2="350" stroke="#64748b" strokeWidth="2" />
            <text x="360" y="355" fontSize="12" fill="#64748b">x</text>
            <line x1="50" y1="50" x2="50" y2="350" stroke="#64748b" strokeWidth="2" />
            <text x="30" y="45" fontSize="12" fill="#64748b">y</text>

            {/* Grid labels */}
            {[-2, 0, 2].map(val => {
              const px = 50 + ((val + 3) / 6) * 300;
              return <text key={`x-${val}`} x={px} y="370" fontSize="10" fill="#64748b" textAnchor="middle">{val}</text>;
            })}
            {[-2, 0, 2].map(val => {
              const py = 350 - ((val + 3) / 6) * 300;
              return <text key={`y-${val}`} x="35" y={py + 4} fontSize="10" fill="#64748b" textAnchor="end">{val}</text>;
            })}
          </svg>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-4 h-4 bg-gradient-to-r from-blue-200 to-orange-800 rounded"></div>
              <span className="text-slate-600">姒傜巼瀵嗗害</span>
            </div>
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={showStdBands}
                onChange={(e) => setShowStdBands(e.target.checked)}
                className="rounded"
              />
              <span className="text-slate-600">鏄剧ず卤蟽杈圭晫</span>
            </label>
          </div>
        </div>

        {/* Annotations */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h4 className="text-sm font-bold text-slate-700 mb-3">涓ゆ潯鍥炲綊绾垮姣?/h4>
          
          <div className="space-y-3">
            <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-400">
              <div className="text-sm font-bold text-red-800 mb-2">
                E(Y|X=x)锛氱粰瀹歑锛岄娴媃
              </div>
              <div className="text-xs text-red-700 space-y-1">
                <div>鏂滅巼 = 蟻 路 蟽<sub>Y</sub>/蟽<sub>X</sub> = <span className="font-bold">{(rho * sigmaY / sigmaX).toFixed(3)}</span></div>
                <div>鏉′欢鏍囧噯宸?蟽<sub>Y|X</sub> = <span className="font-bold">{stdYX.toFixed(3)}</span></div>
                <div className="mt-2 bg-white rounded p-2">
                  <strong>鍑犱綍鎰忎箟锛?/strong>绾㈣壊铏氱嚎鏄钩琛屽洓杈瑰舰鐨勪笂涓嬭竟鐣岋紝闂磋窛鐢毕?sub>Y|X</sub>鍐冲畾
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
              <div className="text-sm font-bold text-blue-800 mb-2">
                E(X|Y=y)锛氱粰瀹歒锛岄娴媂
              </div>
              <div className="text-xs text-blue-700 space-y-1">
                <div>鏂滅巼 = 蟻 路 蟽<sub>X</sub>/蟽<sub>Y</sub> = <span className="font-bold">{(rho * sigmaX / sigmaY).toFixed(3)}</span></div>
                <div>鏉′欢鏍囧噯宸?蟽<sub>X|Y</sub> = <span className="font-bold">{stdXY.toFixed(3)}</span></div>
                <div className="mt-2 bg-white rounded p-2">
                  <strong>鍑犱綍鎰忎箟锛?/strong>钃濊壊铏氱嚎鏄彟涓€缁勫钩琛屽洓杈瑰舰鐨勫乏鍙宠竟鐣岋紝闂磋窛鐢毕?sub>X|Y</sub>鍐冲畾
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-3 border-l-4 border-green-400">
              <div className="text-xs font-bold text-green-800 mb-1">鍏抽敭鎬ц川</div>
              <div className="text-xs text-green-700 space-y-1">
                <div>鈥?涓ょ嚎浜や簬 <span className="font-bold">(渭<sub>X</sub>, 渭<sub>Y</sub>)</span></div>
                <div>鈥?鏂滅巼涔嬬Н = <span className="font-bold">蟻虏</span> = {(rho * rho).toFixed(3)}</div>
                <div>鈥?褰?|蟻| {'<'} 1 鏃讹紝涓ょ嚎<strong>涓嶉噸鍚?/strong></div>
                <div>鈥?浣撶幇<strong>鍥炲綊涓嶅彲閫嗘€?/strong></div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-3 border-l-4 border-purple-400">
              <div className="text-xs font-bold text-purple-800 mb-1">骞宠鍥涜竟褰㈠尯鍩?/div>
              <div className="text-xs text-purple-700">
                绾㈣壊鍜岃摑鑹茶櫄绾垮洿鎴愮殑鍖哄煙褰㈡垚涓や釜涓嶅悓鏂瑰悜鐨勫钩琛屽洓杈瑰舰锛?
                鍒嗗埆瀵瑰簲缁欏畾X鏉′欢涓媃鐨勫垎甯冨拰缁欏畾Y鏉′欢涓媂鐨勫垎甯冦€?
                铏氱嚎闂磋窛瓒婂皬锛岄娴嬭秺绮剧‘銆?
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 bg-white rounded-lg p-5 shadow-md">
        <h4 className="text-sm font-bold text-slate-700 mb-4">馃帥锔?鍙傛暟鎺у埗</h4>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              鐩稿叧绯绘暟 蟻 = {rho.toFixed(2)}
            </label>
            <input
              type="range"
              min="-0.95"
              max="0.95"
              step="0.05"
              value={rho}
              onChange={(e) => setRho(parseFloat(e.target.value))}
              className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-xs text-slate-500 mt-1">
              蟻虏 = {(rho * rho).toFixed(3)}锛堟枩鐜囦箣绉級
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              蟽<sub>X</sub> = {sigmaX.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={sigmaX}
              onChange={(e) => setSigmaX(parseFloat(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">
              蟽<sub>Y</sub> = {sigmaY.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={sigmaY}
              onChange={(e) => setSigmaY(parseFloat(e.target.value))}
              className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 border-l-4 border-amber-400">
        <div className="flex items-start gap-2">
          <span className="text-amber-600 text-lg">馃挕</span>
          <div className="text-xs text-amber-800">
            <strong>鎺㈢储寤鸿锛?/strong>
            <ul className="mt-1 space-y-1">
              <li>鈥?璋冩暣<strong>蟻</strong>锛氳瀵熶袱鏉″洖褰掔嚎鐨勫す瑙掑彉鍖栵紙蟻鈫捖?鏃朵袱绾块噸鍚堬級</li>
              <li>鈥?璋冩暣<strong>蟽<sub>X</sub>鍜屜?sub>Y</sub></strong>锛氳瀵熸き鍦嗗舰鐘跺拰铏氱嚎闂磋窛鐨勫彉鍖?/li>
              <li>鈥?鍕鹃€?鍙栨秷<strong>鏄剧ず卤蟽杈圭晫</strong>锛氭竻鏅扮湅鍒板钩琛屽洓杈瑰舰鍖哄煙</li>
              <li>鈥?娉ㄦ剰锛氫袱鏉″洖褰掔嚎鐨?strong>鏂滅巼涔嬬Н濮嬬粓绛変簬蟻虏</strong>锛岃繖鏄洖褰掍笉鍙€嗙殑鏁板琛ㄧ幇</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
