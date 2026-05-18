'use client';
import { useState, useMemo } from 'react';

const irisData = {
  sepalLength: [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9],
  sepalWidth: [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0],
  species: ['setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','setosa','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','versicolor','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica','virginica']
};

const speciesInfo = [
  { name: 'setosa', label: 'Setosa', color: '#3b82f6' },
  { name: 'versicolor', label: 'Versicolor', color: '#10b981' },
  { name: 'virginica', label: 'Virginica', color: '#f59e0b' },
];

export default function CentralTendencyPlay() {
  const [highlightMean, setHighlightMean] = useState(true);
  const [showClassMeans, setShowClassMeans] = useState(false);

  const stats = useMemo(() => {
    const n = irisData.sepalLength.length;
    const mean1 = irisData.sepalLength.reduce((a, b) => a + b, 0) / n;
    const mean2 = irisData.sepalWidth.reduce((a, b) => a + b, 0) / n;
    
    const sorted1 = [...irisData.sepalLength].sort((a, b) => a - b);
    const sorted2 = [...irisData.sepalWidth].sort((a, b) => a - b);
    const median1 = sorted1[Math.floor(n / 2)];
    const median2 = sorted2[Math.floor(n / 2)];

    const classMeans: Record<string, { x1: number; x2: number; count: number }> = {};
    speciesInfo.forEach(sp => {
      const indices = irisData.species.map((s, i) => s === sp.name ? i : -1).filter(i => i >= 0);
      const x1Values = indices.map(i => irisData.sepalLength[i]);
      const x2Values = indices.map(i => irisData.sepalWidth[i]);
      classMeans[sp.name] = {
        x1: x1Values.reduce((a, b) => a + b, 0) / x1Values.length,
        x2: x2Values.reduce((a, b) => a + b, 0) / x2Values.length,
        count: x1Values.length,
      };
    });

    return { mean1, mean2, median1, median2, n, classMeans };
  }, []);

  const width = 480;
  const height = 400;
  const padding = { top: 50, right: 30, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xScale = (val: number) => padding.left + ((val - 4) / 4) * chartWidth;
  const yScale = (val: number) => padding.top + chartHeight - ((val - 2) / 2.5) * chartHeight;

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搷 闆嗕腑瓒嬪娍涓庤川蹇?/h3>
        <p className="text-sm text-slate-500">鐞嗚В鍧囧€间綔涓烘暟鎹腑蹇冪殑鍑犱綍鎰忎箟</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍙鍖栭€夐」</div>
            <div className="space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={highlightMean} onChange={e => setHighlightMean(e.target.checked)} className="accent-rose-500" />
                <span className="text-sm text-slate-700">鏄剧ず鎬讳綋璐ㄥ績</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showClassMeans} onChange={e => setShowClassMeans(e.target.checked)} className="accent-rose-500" />
                <span className="text-sm text-slate-700">鏄剧ず绫昏川蹇?/span>
              </label>
            </div>
          </div>

          {showClassMeans && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-3">绫昏川蹇冪粺璁?/div>
              <div className="space-y-2">
                {speciesInfo.map(sp => (
                  <div key={sp.name} className="text-xs">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sp.color }}></div>
                      <span className="font-medium text-slate-700">{sp.label}</span>
                    </div>
                    <div className="ml-5 text-slate-600 font-mono">
                      <div>渭鈧?= {stats.classMeans[sp.name].x1.toFixed(2)}</div>
                      <div>渭鈧?= {stats.classMeans[sp.name].x2.toFixed(2)}</div>
                      <div className="text-slate-500">n = {stats.classMeans[sp.name].count}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-rose-100 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-800 mb-2">鍧囧€煎叕寮?/div>
            <div className="text-xs text-rose-700 font-mono bg-white/50 rounded p-2">
              渭 = (1/n) 危x岬?
            </div>
            <div className="text-xs text-rose-600 mt-2">
              n = {stats.n} 涓牱鏈?
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            <rect x={padding.left} y={padding.top} width={chartWidth} height={chartHeight} fill="#fafafa" stroke="#e2e8f0" />

            {[0.25, 0.5, 0.75].map(ratio => (
              <g key={ratio}>
                <line x1={padding.left + ratio * chartWidth} y1={padding.top} x2={padding.left + ratio * chartWidth} y2={padding.top + chartHeight} stroke="#f1f5f9" />
                <line x1={padding.left} y1={padding.top + ratio * chartHeight} x2={padding.left + chartWidth} y2={padding.top + ratio * chartHeight} stroke="#f1f5f9" />
              </g>
            ))}

            {highlightMean && (
              <>
                <line x1={xScale(stats.mean1)} y1={padding.top} x2={xScale(stats.mean1)} y2={padding.top + chartHeight} stroke="#e11d48" strokeWidth={2} strokeDasharray="6 3" />
                <line x1={padding.left} y1={yScale(stats.mean2)} x2={padding.left + chartWidth} y2={yScale(stats.mean2)} stroke="#e11d48" strokeWidth={2} strokeDasharray="6 3" />
              </>
            )}

            {irisData.sepalLength.map((x, i) => {
              const sp = speciesInfo.find(s => s.name === irisData.species[i])!;
              return (
                <circle
                  key={i}
                  cx={xScale(x)}
                  cy={yScale(irisData.sepalWidth[i])}
                  r={4}
                  fill={showClassMeans ? sp.color : '#94a3b8'}
                  fillOpacity={0.6}
                />
              );
            })}

            {highlightMean && (
              <g>
                <circle cx={xScale(stats.mean1)} cy={yScale(stats.mean2)} r={10} fill="#e11d48" stroke="white" strokeWidth={2} />
                <text x={xScale(stats.mean1)} y={yScale(stats.mean2) + 4} textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">渭</text>
              </g>
            )}

            {showClassMeans && speciesInfo.map(sp => (
              <g key={sp.name}>
                <circle cx={xScale(stats.classMeans[sp.name].x1)} cy={yScale(stats.classMeans[sp.name].x2)} r={8} fill={sp.color} stroke="white" strokeWidth={2} />
                <text x={xScale(stats.classMeans[sp.name].x1)} y={yScale(stats.classMeans[sp.name].x2) + 3} textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">脳</text>
              </g>
            ))}

            <line x1={padding.left} y1={padding.top + chartHeight} x2={width - padding.right} y2={padding.top + chartHeight} stroke="#64748b" />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" />
            
            {[4, 5, 6, 7, 8].map(val => (
              <text key={val} x={xScale(val)} y={padding.top + chartHeight + 18} textAnchor="middle" fontSize="10" fill="#64748b">{val}</text>
            ))}
            <text x={width / 2} y={height - 8} textAnchor="middle" fontSize="11" fill="#475569">鑺辫惣闀垮害 X鈧?(cm)</text>
            
            {[2, 2.5, 3, 3.5, 4, 4.5].map(val => (
              <text key={val} x={padding.left - 8} y={yScale(val) + 4} textAnchor="end" fontSize="10" fill="#64748b">{val}</text>
            ))}
            <text x={15} y={height / 2} textAnchor="middle" fontSize="11" fill="#475569" transform={`rotate(-90 15 ${height / 2})`}>鑺辫惣瀹藉害 X鈧?(cm)</text>
            
            <text x={width / 2} y={22} textAnchor="middle" fontSize="13" fill="#334155" fontWeight="500">
              鍧囧€间笌璐ㄥ績鍙鍖?
            </text>

            {highlightMean && (
              <g transform={`translate(${padding.left + 10}, ${padding.top + 10})`}>
                <rect x={0} y={0} width={120} height={showClassMeans ? 90 : 30} fill="white" fillOpacity={0.9} rx={4} stroke="#e2e8f0" />
                <circle cx={12} cy={15} r={6} fill="#e11d48" />
                <text x={24} y={19} fontSize="10" fill="#475569">鎬讳綋璐ㄥ績 (渭鈧? 渭鈧?</text>
                {showClassMeans && speciesInfo.map((sp, i) => (
                  <g key={sp.name} transform={`translate(0, ${20 + i * 20})`}>
                    <circle cx={12} cy={15} r={5} fill={sp.color} />
                    <text x={24} y={19} fontSize="9" fill="#475569">{sp.label}璐ㄥ績</text>
                  </g>
                ))}
              </g>
            )}
          </svg>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">涓綅鏁?X鈧?/div>
              <div className="font-bold text-slate-700">{stats.median1.toFixed(2)}</div>
            </div>
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">涓綅鏁?X鈧?/div>
              <div className="font-bold text-slate-700">{stats.median2.toFixed(2)}</div>
            </div>
            <div className="bg-slate-50 rounded p-2">
              <div className="text-slate-500">鏍锋湰鏁?/div>
              <div className="font-bold text-slate-700">{stats.n}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鐞嗚В璐ㄥ績</strong>锛氳川蹇冩槸鎵€鏈夋暟鎹偣鐨?閲嶅績"锛岀敱鍚勭淮搴﹀潎鍊肩粍鎴愩€傚湪浜岀淮绌洪棿涓紝璐ㄥ績 (渭鈧? 渭鈧? 琛ㄧず鏁版嵁鐨勪腑蹇冧綅缃€?
        瀵逛簬鏈夋爣绛炬暟鎹紝姣忎釜绫诲埆閮芥湁鑷繁鐨勮川蹇冿紝绉颁负<strong>绫昏川蹇?/strong>锛屾槸鑱氱被鍒嗘瀽鐨勯噸瑕佹蹇点€?
      </div>
    </div>
  );
}
