'use client';
import { useState, useMemo } from 'react';

// Calculate binomial coefficient C(n, k)
const binomial = (n: number, k: number): number => {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  let result = 1;
  for (let i = 0; i < k; i++) {
    result = result * (n - i) / (i + 1);
  }
  return Math.round(result);
};

export default function PascalTrianglePlay() {
  const [numCoins, setNumCoins] = useState(6);
  const [trials, setTrials] = useState<number[]>([]);

  // Generate Pascal's triangle row
  const pascalRow = useMemo(() => {
    const row: number[] = [];
    for (let k = 0; k <= numCoins; k++) {
      row.push(binomial(numCoins, k));
    }
    return row;
  }, [numCoins]);

  const total = Math.pow(2, numCoins);
  const probs = pascalRow.map(c => c / total);

  // Run experiment
  const runExperiment = () => {
    const newTrials: number[] = [];
    for (let i = 0; i < 1000; i++) {
      let heads = 0;
      for (let j = 0; j < numCoins; j++) {
        if (Math.random() < 0.5) heads++;
      }
      newTrials.push(heads);
    }
    setTrials(newTrials);
  };

  // Count frequencies
  const frequencies = useMemo(() => {
    const counts = new Array(numCoins + 1).fill(0);
    trials.forEach(t => { if (t >= 0 && t <= numCoins) counts[t]++; });
    return counts;
  }, [trials, numCoins]);

  const maxFreq = Math.max(...frequencies, 1);
  const maxProb = Math.max(...probs);

  // SVG dimensions
  const width = 450, height = 200;
  const padding = { top: 30, right: 20, bottom: 40, left: 50 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;
  const barWidth = chartW / (numCoins + 1) - 4;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 鏉ㄨ緣涓夎涓庢鐜?/h3>
        <p className="text-sm text-slate-500">鎺㈢储浜岄」寮忕郴鏁颁笌鎶涚‖甯佹鐜囩殑鍏崇郴</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">纭竵鏁伴噺 n = {numCoins}</div>
            <input
              type="range"
              min={2}
              max={10}
              value={numCoins}
              onChange={(e) => { setNumCoins(Number(e.target.value)); setTrials([]); }}
              className="w-full accent-amber-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>2</span>
              <span>10</span>
            </div>
          </div>

          <button
            onClick={runExperiment}
            className="w-full px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition"
          >
            馃獧 杩愯 1000 娆¤瘯楠?
          </button>

          {/* Pascal's Triangle Row */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鏉ㄨ緣涓夎绗?{numCoins} 琛?/div>
            <div className="flex flex-wrap gap-1 justify-center">
              {pascalRow.map((c, i) => (
                <div key={i} className="px-2 py-1 bg-amber-100 rounded text-xs font-mono text-amber-800">
                  C({numCoins},{i})={c}
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-500 mt-2 text-center">
              鎬诲拰 = 2^{numCoins} = {total}
            </div>
          </div>

          {/* Formula */}
          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">鐞嗚姒傜巼鍏紡</div>
            <div className="text-xs text-amber-700 font-mono text-center">
              Pr(k姝ｉ潰) = C(n,k) / 2鈦?
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">
              姒傜巼鍒嗗竷 {trials.length > 0 && `(璇曢獙 n=${trials.length})`}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <rect x={padding.left} y={padding.top} width={chartW} height={chartH} fill="#fafafa" stroke="#e2e8f0" />

              {/* Theoretical bars */}
              {probs.map((p, i) => {
                const barH = (p / maxProb) * chartH * 0.9;
                const x = padding.left + i * (chartW / (numCoins + 1)) + 2;
                return (
                  <rect
                    key={`theory-${i}`}
                    x={x}
                    y={padding.top + chartH - barH}
                    width={barWidth / 2 - 1}
                    height={barH}
                    fill="#f59e0b"
                    fillOpacity={0.7}
                  />
                );
              })}

              {/* Experimental bars */}
              {trials.length > 0 && frequencies.map((f, i) => {
                const expProb = f / trials.length;
                const barH = (expProb / maxProb) * chartH * 0.9;
                const x = padding.left + i * (chartW / (numCoins + 1)) + barWidth / 2 + 3;
                return (
                  <rect
                    key={`exp-${i}`}
                    x={x}
                    y={padding.top + chartH - barH}
                    width={barWidth / 2 - 1}
                    height={barH}
                    fill="#6366f1"
                    fillOpacity={0.7}
                  />
                );
              })}

              {/* X axis labels */}
              {Array.from({ length: numCoins + 1 }, (_, i) => (
                <text
                  key={i}
                  x={padding.left + i * (chartW / (numCoins + 1)) + barWidth / 2}
                  y={height - 10}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#64748b"
                >
                  {i}
                </text>
              ))}
              <text x={width / 2} y={height - 2} textAnchor="middle" fontSize="10" fill="#475569">姝ｉ潰娆℃暟 k</text>

              {/* Legend */}
              <g transform={`translate(${width - 110}, 15)`}>
                <rect x={0} y={0} width={10} height={10} fill="#f59e0b" fillOpacity={0.7} />
                <text x={15} y={9} fontSize="9" fill="#64748b">鐞嗚</text>
                <rect x={50} y={0} width={10} height={10} fill="#6366f1" fillOpacity={0.7} />
                <text x={65} y={9} fontSize="9" fill="#64748b">璇曢獙</text>
              </g>
            </svg>
          </div>

          {/* Stats table */}
          <div className="bg-white rounded-lg p-4 shadow-sm overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-amber-50">
                  <th className="px-2 py-1 text-left">k</th>
                  {Array.from({ length: Math.min(numCoins + 1, 8) }, (_, i) => (
                    <th key={i} className="px-2 py-1 text-center">{i}</th>
                  ))}
                  {numCoins >= 8 && <th className="px-2 py-1 text-center">...</th>}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-2 py-1 font-medium text-amber-700">C(n,k)</td>
                  {pascalRow.slice(0, 8).map((c, i) => (
                    <td key={i} className="px-2 py-1 text-center font-mono">{c}</td>
                  ))}
                  {numCoins >= 8 && <td className="px-2 py-1 text-center">...</td>}
                </tr>
                <tr>
                  <td className="px-2 py-1 font-medium text-amber-700">Pr(鐞嗚)</td>
                  {probs.slice(0, 8).map((p, i) => (
                    <td key={i} className="px-2 py-1 text-center font-mono">{p.toFixed(3)}</td>
                  ))}
                  {numCoins >= 8 && <td className="px-2 py-1 text-center">...</td>}
                </tr>
                {trials.length > 0 && (
                  <tr>
                    <td className="px-2 py-1 font-medium text-indigo-700">Pr(璇曢獙)</td>
                    {frequencies.slice(0, 8).map((f, i) => (
                      <td key={i} className="px-2 py-1 text-center font-mono text-indigo-600">
                        {(f / trials.length).toFixed(3)}
                      </td>
                    ))}
                    {numCoins >= 8 && <td className="px-2 py-1 text-center">...</td>}
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏉ㄨ緣涓夎</strong>锛堝笗鏂崱涓夎锛夌殑绗?n 琛岀粰鍑轰簡鎶?n 鏋氱‖甯佸悇绉嶇粨鏋滅殑缁勫悎鏁般€?
        姣忎釜缁撴灉鐨勬鐜?= 缁勫悎鏁?/ 2鈦匡紝杩欐鏄?strong>浜岄」鍒嗗竷</strong>鐨勫熀纭€銆?
      </div>
    </div>
  );
}
