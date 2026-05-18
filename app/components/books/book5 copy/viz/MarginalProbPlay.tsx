'use client';
import { useState } from 'react';

export default function MarginalProbPlay() {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [selectedCol, setSelectedCol] = useState<number | null>(null);
  const [showMarginalX, setShowMarginalX] = useState(true);
  const [showMarginalY, setShowMarginalY] = useState(true);

  // Joint PMF data (9x9 grid, simulating two dice sum distribution)
  const size = 9;
  const jointPMF: number[][] = [];
  
  // Generate a bell-shaped joint distribution
  for (let i = 0; i < size; i++) {
    jointPMF[i] = [];
    for (let j = 0; j < size; j++) {
      const cx = 4, cy = 4;
      const dist = Math.sqrt(Math.pow(i - cx, 2) + Math.pow(j - cy, 2));
      jointPMF[i][j] = Math.exp(-dist * 0.5);
    }
  }
  
  // Normalize
  const total = jointPMF.flat().reduce((a, b) => a + b, 0);
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      jointPMF[i][j] /= total;
    }
  }

  // Calculate marginals
  const marginalX = jointPMF.map(row => row.reduce((a, b) => a + b, 0));
  const marginalY = Array(size).fill(0).map((_, j) => 
    jointPMF.reduce((sum, row) => sum + row[j], 0)
  );

  // Max value for color scaling
  const maxP = Math.max(...jointPMF.flat());

  const getColor = (p: number, highlight: boolean = false) => {
    const intensity = p / maxP;
    if (highlight) {
      return `rgba(139, 92, 246, ${0.3 + intensity * 0.7})`;
    }
    return `rgba(99, 102, 241, ${0.1 + intensity * 0.6})`;
  };

  return (
    <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 杈圭紭鍖栧彲瑙嗗寲</h3>
        <p className="text-sm text-slate-500">鐞嗚В鍋忔眰鍜屼笌闄嶇淮杩囩▼</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鏄剧ず杈圭紭鍒嗗竷</div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMarginalX}
                  onChange={(e) => setShowMarginalX(e.target.checked)}
                  className="rounded text-indigo-500"
                />
                <span className="text-sm">p<sub>X</sub>(x) - 琛屾眰鍜岋紙鍙充晶锛?/span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMarginalY}
                  onChange={(e) => setShowMarginalY(e.target.checked)}
                  className="rounded text-pink-500"
                />
                <span className="text-sm">p<sub>Y</sub>(y) - 鍒楁眰鍜岋紙涓嬫柟锛?/span>
              </label>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨鍒囩墖</div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">鍥哄畾 X = x锛堥珮浜垪锛?/label>
                <div className="flex gap-1 flex-wrap mt-1">
                  {Array(size).fill(0).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedCol(selectedCol === i ? null : i)}
                      className={`w-7 h-7 rounded text-xs font-mono ${
                        selectedCol === i
                          ? 'bg-indigo-500 text-white'
                          : 'bg-slate-100 hover:bg-slate-200'
                      }`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-500">鍥哄畾 Y = y锛堥珮浜锛?/label>
                <div className="flex gap-1 flex-wrap mt-1">
                  {Array(size).fill(0).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedRow(selectedRow === i ? null : i)}
                      className={`w-7 h-7 rounded text-xs font-mono ${
                        selectedRow === i
                          ? 'bg-pink-500 text-white'
                          : 'bg-slate-100 hover:bg-slate-200'
                      }`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Selected info */}
          {(selectedCol !== null || selectedRow !== null) && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">鍒囩墖姹傚拰</div>
              {selectedCol !== null && (
                <div className="bg-indigo-50 rounded p-2 mb-2">
                  <div className="text-xs text-indigo-600">
                    危<sub>y</sub> p(X={selectedCol}, y)
                  </div>
                  <div className="font-mono font-bold text-indigo-700">
                    = p<sub>X</sub>({selectedCol}) = {marginalX[selectedCol].toFixed(4)}
                  </div>
                </div>
              )}
              {selectedRow !== null && (
                <div className="bg-pink-50 rounded p-2">
                  <div className="text-xs text-pink-600">
                    危<sub>x</sub> p(x, Y={selectedRow})
                  </div>
                  <div className="font-mono font-bold text-pink-700">
                    = p<sub>Y</sub>({selectedRow}) = {marginalY[selectedRow].toFixed(4)}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Verification */}
          <div className="bg-teal-100 rounded-lg p-4">
            <div className="text-sm font-medium text-teal-800 mb-2">褰掍竴寰嬮獙璇?/div>
            <div className="text-xs font-mono text-teal-700 space-y-1">
              <div>危 p<sub>X</sub>(x) = {marginalX.reduce((a, b) => a + b, 0).toFixed(4)}</div>
              <div>危 p<sub>Y</sub>(y) = {marginalY.reduce((a, b) => a + b, 0).toFixed(4)}</div>
            </div>
          </div>
        </div>

        {/* Heat map with marginals */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3 text-center">
              鑱斿悎 PMF p<sub>X,Y</sub>(x, y) 涓庤竟缂樺垎甯?
            </div>
            
            <div className="overflow-x-auto">
              <div className="inline-block">
                {/* Header row */}
                <div className="flex items-center">
                  <div className="w-10 h-8 text-xs text-slate-400 flex items-center justify-center">X\Y</div>
                  {Array(size).fill(0).map((_, j) => (
                    <div key={j} className={`w-10 h-8 text-xs flex items-center justify-center font-mono ${
                      selectedCol === j ? 'text-indigo-600 font-bold' : 'text-slate-500'
                    }`}>
                      {j}
                    </div>
                  ))}
                  {showMarginalX && (
                    <div className="w-14 h-8 text-xs flex items-center justify-center text-indigo-600 font-medium">
                      p<sub>X</sub>
                    </div>
                  )}
                </div>
                
                {/* Data rows */}
                {jointPMF.map((row, i) => (
                  <div key={i} className="flex items-center">
                    <div className={`w-10 h-10 text-xs flex items-center justify-center font-mono ${
                      selectedRow === i ? 'text-pink-600 font-bold' : 'text-slate-500'
                    }`}>
                      {i}
                    </div>
                    {row.map((p, j) => {
                      const isHighlighted = selectedCol === j || selectedRow === i;
                      return (
                        <div
                          key={j}
                          className={`w-10 h-10 text-[10px] flex items-center justify-center font-mono transition-all ${
                            isHighlighted ? 'ring-2 ring-purple-400' : ''
                          }`}
                          style={{ backgroundColor: getColor(p, isHighlighted) }}
                          title={`p(${j},${i})=${p.toFixed(4)}`}
                        >
                          {p.toFixed(2)}
                        </div>
                      );
                    })}
                    {/* Marginal X */}
                    {showMarginalX && (
                      <div className={`w-14 h-10 text-xs flex items-center justify-center font-mono font-bold ${
                        selectedRow === i ? 'bg-indigo-200 text-indigo-800' : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        {marginalX[i].toFixed(3)}
                      </div>
                    )}
                  </div>
                ))}
                
                {/* Marginal Y row */}
                {showMarginalY && (
                  <div className="flex items-center">
                    <div className="w-10 h-10 text-xs flex items-center justify-center text-pink-600 font-medium">
                      p<sub>Y</sub>
                    </div>
                    {marginalY.map((p, j) => (
                      <div
                        key={j}
                        className={`w-10 h-10 text-xs flex items-center justify-center font-mono font-bold ${
                          selectedCol === j ? 'bg-pink-200 text-pink-800' : 'bg-pink-100 text-pink-700'
                        }`}
                      >
                        {p.toFixed(3)}
                      </div>
                    ))}
                    {showMarginalX && (
                      <div className="w-14 h-10 bg-purple-200 text-purple-800 text-xs flex items-center justify-center font-mono font-bold">
                        1.000
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Formula reminder */}
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              <div className="bg-indigo-50 rounded p-2 text-center">
                <span className="text-indigo-700 font-mono">
                  p<sub>X</sub>(x) = 危<sub>y</sub> p<sub>X,Y</sub>(x, y)
                </span>
                <div className="text-indigo-500 mt-1">琛屾眰鍜?鈫?娑堝幓 Y</div>
              </div>
              <div className="bg-pink-50 rounded p-2 text-center">
                <span className="text-pink-700 font-mono">
                  p<sub>Y</sub>(y) = 危<sub>x</sub> p<sub>X,Y</sub>(x, y)
                </span>
                <div className="text-pink-500 mt-1">鍒楁眰鍜?鈫?娑堝幓 X</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>杈圭紭鍖?/strong>灏辨槸<strong>鍋忔眰鍜?/strong>锛氬涓嶅叧蹇冪殑缁村害姹傚拰锛?鎶樺彔"璇ョ淮搴︺€?
        浠庝簩缁磋仈鍚堝垎甯冨彲浠ュ緱鍒颁袱涓竴缁磋竟缂樺垎甯冿紝鐩稿綋浜?strong>闄嶇淮</strong>銆?
        杈圭紭姒傜巼 p<sub>X</sub>(x) 鍜?p<sub>Y</sub>(y) 鍚勮嚜姹傚拰閮界瓑浜?1銆?
      </div>
    </div>
  );
}
