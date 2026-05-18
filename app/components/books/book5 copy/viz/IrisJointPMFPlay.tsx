'use client';
import { useState, useMemo } from 'react';

// Simulated discretized Iris data (sepal length x sepal width)
// Frequencies based on the book's data
const irisFrequencies = [
  // X2: 2.0, 2.5, 3.0, 3.5, 4.0, 4.5
  // X1=4.5
  [0, 1, 8, 2, 0, 0],
  // X1=5.0
  [1, 5, 8, 16, 4, 0],
  // X1=5.5
  [0, 9, 9, 5, 4, 1],
  // X1=6.0
  [3, 7, 13, 2, 1, 0],
  // X1=6.5
  [0, 6, 20, 5, 0, 0],
  // X1=7.0
  [0, 0, 11, 1, 0, 0],
  // X1=7.5
  [0, 1, 5, 0, 1, 0],
  // X1=8.0
  [0, 0, 0, 0, 1, 0],
];

const x1Values = [4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0];
const x2Values = [2.0, 2.5, 3.0, 3.5, 4.0, 4.5];

export default function IrisJointPMFPlay() {
  const [showProbability, setShowProbability] = useState(true);
  const [highlightX1, setHighlightX1] = useState<number | null>(null);
  const [highlightX2, setHighlightX2] = useState<number | null>(null);

  const totalSamples = useMemo(() => 
    irisFrequencies.flat().reduce((a, b) => a + b, 0), []
  );

  // Joint PMF
  const jointPMF = useMemo(() => 
    irisFrequencies.map(row => row.map(f => f / totalSamples)), 
    [totalSamples]
  );

  // Marginal PMFs
  const marginalX1 = useMemo(() => 
    jointPMF.map(row => row.reduce((a, b) => a + b, 0)), 
    [jointPMF]
  );
  
  const marginalX2 = useMemo(() => 
    x2Values.map((_, j) => jointPMF.reduce((sum, row) => sum + row[j], 0)), 
    [jointPMF]
  );

  const maxFreq = Math.max(...irisFrequencies.flat());
  const maxProb = Math.max(...jointPMF.flat());

  const getColor = (value: number, max: number, isHighlighted: boolean) => {
    const intensity = value / max;
    if (isHighlighted) {
      return `rgba(139, 92, 246, ${0.2 + intensity * 0.8})`;
    }
    return showProbability 
      ? `rgba(16, 185, 129, ${0.1 + intensity * 0.8})`
      : `rgba(59, 130, 246, ${0.1 + intensity * 0.8})`;
  };

  return (
    <div className="bg-gradient-to-br from-lime-50 to-green-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃尭 楦㈠熬鑺辨暟鎹細鑱斿悎涓庤竟缂?PMF</h3>
        <p className="text-sm text-slate-500">鑺辫惣闀垮害 X鈧?涓庤姳钀煎搴?X鈧?鐨勭鏁ｅ寲鏁版嵁</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鏄剧ず妯″紡</div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowProbability(false)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  !showProbability
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                棰戞暟
              </button>
              <button
                onClick={() => setShowProbability(true)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition ${
                  showProbability
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                姒傜巼
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              楂樹寒 X鈧?(鑺辫惣闀垮害)
            </div>
            <div className="flex gap-1 flex-wrap">
              {x1Values.map((x, i) => (
                <button
                  key={i}
                  onClick={() => setHighlightX1(highlightX1 === i ? null : i)}
                  className={`px-2 py-1 rounded text-xs font-mono ${
                    highlightX1 === i
                      ? 'bg-violet-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {x}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              楂樹寒 X鈧?(鑺辫惣瀹藉害)
            </div>
            <div className="flex gap-1 flex-wrap">
              {x2Values.map((x, j) => (
                <button
                  key={j}
                  onClick={() => setHighlightX2(highlightX2 === j ? null : j)}
                  className={`px-2 py-1 rounded text-xs font-mono ${
                    highlightX2 === j
                      ? 'bg-pink-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {x}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-lime-100 rounded-lg p-4">
            <div className="text-sm font-medium text-lime-800 mb-2">鏁版嵁缁熻</div>
            <div className="text-xs text-lime-700 space-y-1">
              <div>鏍锋湰鎬绘暟: {totalSamples}</div>
              <div>X鈧?鍙栧€? {x1Values.length} 涓?/div>
              <div>X鈧?鍙栧€? {x2Values.length} 涓?/div>
            </div>
          </div>

          {/* Selected info */}
          {(highlightX1 !== null || highlightX2 !== null) && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">杈圭紭鍖栨眰鍜?/div>
              {highlightX1 !== null && (
                <div className="bg-violet-50 rounded p-2 mb-2 text-xs">
                  <div className="text-violet-700">
                    p<sub>X鈧?/sub>({x1Values[highlightX1]}) = {marginalX1[highlightX1].toFixed(3)}
                  </div>
                  <div className="text-violet-500">
                    棰戞暟: {irisFrequencies[highlightX1].reduce((a,b) => a+b, 0)}
                  </div>
                </div>
              )}
              {highlightX2 !== null && (
                <div className="bg-pink-50 rounded p-2 text-xs">
                  <div className="text-pink-700">
                    p<sub>X鈧?/sub>({x2Values[highlightX2]}) = {marginalX2[highlightX2].toFixed(3)}
                  </div>
                  <div className="text-pink-500">
                    棰戞暟: {irisFrequencies.reduce((sum, row) => sum + row[highlightX2], 0)}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Heatmap */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3 text-center">
              {showProbability ? '鑱斿悎姒傜巼 p(x鈧? x鈧?' : '棰戞暟鍒嗗竷'}
            </div>
            
            <div className="overflow-x-auto">
              <div className="inline-block">
                {/* Header */}
                <div className="flex items-center">
                  <div className="w-12 h-8 text-xs text-slate-400 flex items-center justify-center">
                    X鈧乗X鈧?
                  </div>
                  {x2Values.map((x, j) => (
                    <div 
                      key={j} 
                      className={`w-12 h-8 text-xs flex items-center justify-center font-mono ${
                        highlightX2 === j ? 'text-pink-600 font-bold' : 'text-slate-500'
                      }`}
                    >
                      {x}
                    </div>
                  ))}
                  <div className="w-14 h-8 text-xs flex items-center justify-center text-violet-600 font-medium">
                    p<sub>X鈧?/sub>
                  </div>
                </div>
                
                {/* Rows */}
                {x1Values.map((x1, i) => (
                  <div key={i} className="flex items-center">
                    <div className={`w-12 h-10 text-xs flex items-center justify-center font-mono ${
                      highlightX1 === i ? 'text-violet-600 font-bold' : 'text-slate-500'
                    }`}>
                      {x1}
                    </div>
                    {x2Values.map((_, j) => {
                      const isHighlighted = highlightX1 === i || highlightX2 === j;
                      const value = showProbability ? jointPMF[i][j] : irisFrequencies[i][j];
                      const max = showProbability ? maxProb : maxFreq;
                      return (
                        <div
                          key={j}
                          className={`w-12 h-10 text-[10px] flex items-center justify-center font-mono transition-all ${
                            isHighlighted ? 'ring-2 ring-purple-400 z-10' : ''
                          }`}
                          style={{ backgroundColor: getColor(value, max, isHighlighted) }}
                          title={`(${x1}, ${x2Values[j]}): ${showProbability ? value.toFixed(3) : value}`}
                        >
                          {showProbability ? (value > 0 ? value.toFixed(2) : '0') : value}
                        </div>
                      );
                    })}
                    {/* Marginal X1 */}
                    <div className={`w-14 h-10 text-xs flex items-center justify-center font-mono font-bold ${
                      highlightX1 === i ? 'bg-violet-200 text-violet-800' : 'bg-violet-100 text-violet-700'
                    }`}>
                      {showProbability ? marginalX1[i].toFixed(2) : irisFrequencies[i].reduce((a,b)=>a+b,0)}
                    </div>
                  </div>
                ))}
                
                {/* Marginal X2 row */}
                <div className="flex items-center">
                  <div className="w-12 h-10 text-xs flex items-center justify-center text-pink-600 font-medium">
                    p<sub>X鈧?/sub>
                  </div>
                  {x2Values.map((_, j) => (
                    <div
                      key={j}
                      className={`w-12 h-10 text-xs flex items-center justify-center font-mono font-bold ${
                        highlightX2 === j ? 'bg-pink-200 text-pink-800' : 'bg-pink-100 text-pink-700'
                      }`}
                    >
                      {showProbability 
                        ? marginalX2[j].toFixed(2) 
                        : irisFrequencies.reduce((sum, row) => sum + row[j], 0)
                      }
                    </div>
                  ))}
                  <div className="w-14 h-10 bg-purple-200 text-purple-800 text-xs flex items-center justify-center font-mono font-bold">
                    {showProbability ? '1.00' : totalSamples}
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 flex items-center justify-center gap-4 text-xs">
              <span className="text-slate-500">浣?/span>
              <div className="flex">
                {[0.1, 0.3, 0.5, 0.7, 0.9].map((t, i) => (
                  <div 
                    key={i} 
                    className="w-6 h-4" 
                    style={{ 
                      backgroundColor: showProbability 
                        ? `rgba(16, 185, 129, ${t})`
                        : `rgba(59, 130, 246, ${t})`
                    }} 
                  />
                ))}
              </div>
              <span className="text-slate-500">楂?/span>
            </div>
          </div>

          {/* Discretization explanation */}
          <div className="mt-4 bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">馃搹 绂绘暎鍖栨柟娉?/div>
            <div className="bg-amber-50 rounded p-3 text-xs text-amber-800 font-mono text-center">
              绂绘暎鍊?= round(2 脳 鍘熷鍊? / 2
            </div>
            <p className="text-xs text-slate-500 mt-2 text-center">
              鐩稿綋浜庣敤绮惧害涓?0.5 cm 鐨勭洿灏烘祴閲忥紝淇濈暀涓€浣嶅皬鏁帮紙0 鎴?5锛?
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>楦㈠熬鑺辨暟鎹ず渚?/strong>锛氬皢杩炵画鐨勮姳钀奸暱搴︺€佸搴﹂€氳繃<strong>绂绘暎鍖?/strong>杞负绂绘暎闅忔満鍙橀噺銆?
        鑱斿悎姒傜巼 = 棰戞暟/鎬绘牱鏈暟銆傝竟缂樻鐜囬€氳繃<strong>鍋忔眰鍜?/strong>寰楀埌锛屾墍鏈夋鐜囦箣鍜?= 1銆?
      </div>
    </div>
  );
}
