'use client';
import { useState, useEffect } from 'react';

export default function ExpectationPlay() {
  const [numTrials, setNumTrials] = useState(50);
  const [results, setResults] = useState<number[]>([]);
  const [runningMeans, setRunningMeans] = useState<number[]>([]);

  // Single dice PMF
  const dicePMF = [1, 2, 3, 4, 5, 6].map(x => ({ x, p: 1/6 }));
  const theoreticalE = 3.5;
  const theoreticalVar = 35/12; // 鈮?2.917

  // Calculate expectation
  const calculateE = (pmf: {x: number, p: number}[]) => {
    return pmf.reduce((sum, d) => sum + d.x * d.p, 0);
  };

  // Calculate variance
  const calculateVar = (pmf: {x: number, p: number}[], E: number) => {
    return pmf.reduce((sum, d) => sum + Math.pow(d.x - E, 2) * d.p, 0);
  };

  // Run simulation
  const runSimulation = () => {
    const newResults: number[] = [];
    const newRunningMeans: number[] = [];
    let sum = 0;
    
    for (let i = 0; i < numTrials; i++) {
      const roll = Math.floor(Math.random() * 6) + 1;
      newResults.push(roll);
      sum += roll;
      newRunningMeans.push(sum / (i + 1));
    }
    
    setResults(newResults);
    setRunningMeans(newRunningMeans);
  };

  useEffect(() => {
    runSimulation();
  }, []);

  const sampleMean = results.length > 0 
    ? results.reduce((a, b) => a + b, 0) / results.length 
    : 0;

  // SVG dimensions for convergence chart
  const width = 400, height = 180;
  const margin = { top: 30, right: 20, bottom: 30, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const getX = (i: number) => margin.left + (i / Math.max(numTrials - 1, 1)) * chartW;
  const getY = (v: number) => margin.top + chartH - ((v - 1) / 5) * chartH;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 鏈熸湜涓庢柟宸彲瑙嗗寲</h3>
        <p className="text-sm text-slate-500">瑙傚療鏍锋湰鍧囧€煎浣曟敹鏁涘埌鏈熸湜鍊?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">璇曢獙娆℃暟</div>
            <div className="flex gap-2 flex-wrap">
              {[10, 50, 100, 500].map(n => (
                <button
                  key={n}
                  onClick={() => setNumTrials(n)}
                  className={`px-3 py-1 rounded text-sm transition ${
                    numTrials === n
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <button
              onClick={runSimulation}
              className="w-full mt-3 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition font-medium"
            >
              馃幉 閲嶆柊妯℃嫙
            </button>
          </div>

          {/* Theoretical values */}
          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">鐞嗚鍊?/div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-amber-700">E(X)</span>
                <span className="font-mono font-bold text-amber-800">{theoreticalE.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-700">Var(X)</span>
                <span className="font-mono font-bold text-amber-800">{theoreticalVar.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-700">蟽(X)</span>
                <span className="font-mono font-bold text-amber-800">{Math.sqrt(theoreticalVar).toFixed(3)}</span>
              </div>
            </div>
          </div>

          {/* Sample values */}
          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-800 mb-2">鏍锋湰缁熻閲?/div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-orange-700">鏍锋湰鍧囧€?/span>
                <span className="font-mono font-bold text-orange-800">{sampleMean.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-orange-700">璇樊</span>
                <span className="font-mono text-orange-600">
                  {(sampleMean - theoreticalE).toFixed(3)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 space-y-4">
          {/* Convergence chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              杩愯鍧囧€兼敹鏁涘埌鏈熸湜 E(X) = 3.5
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid lines */}
              {[1, 2, 3, 4, 5, 6].map(v => (
                <g key={v}>
                  <line
                    x1={margin.left}
                    y1={getY(v)}
                    x2={width - margin.right}
                    y2={getY(v)}
                    stroke="#e2e8f0"
                    strokeDasharray="2,2"
                  />
                  <text x={margin.left - 5} y={getY(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                </g>
              ))}

              {/* Theoretical expectation line */}
              <line
                x1={margin.left}
                y1={getY(theoreticalE)}
                x2={width - margin.right}
                y2={getY(theoreticalE)}
                stroke="#f59e0b"
                strokeWidth={2}
                strokeDasharray="6,3"
              />
              <text x={width - margin.right + 5} y={getY(theoreticalE) + 4} fontSize="10" fill="#f59e0b" fontWeight="bold">
                E(X)
              </text>

              {/* Running mean line */}
              {runningMeans.length > 1 && (
                <path
                  d={runningMeans.map((v, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(v)}`).join(' ')}
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth={2}
                />
              )}

              {/* Axis labels */}
              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">
                璇曢獙娆℃暟
              </text>
            </svg>
          </div>

          {/* Formula breakdown */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鏈熸湜鍊艰绠?/div>
            
            <div className="bg-amber-50 rounded-lg p-3 mb-3 font-mono text-sm text-center">
              E(X) = 危 x 路 p<sub>X</sub>(x)
            </div>
            
            <div className="overflow-x-auto">
              <div className="flex gap-1 text-xs">
                {dicePMF.map((d, i) => (
                  <div key={i} className="text-center min-w-[50px]">
                    <div className="bg-indigo-100 rounded-t px-2 py-1">x = {d.x}</div>
                    <div className="bg-indigo-50 px-2 py-1">脳 1/6</div>
                    <div className="bg-amber-100 rounded-b px-2 py-1 font-bold">
                      {(d.x / 6).toFixed(3)}
                    </div>
                  </div>
                ))}
                <div className="flex items-center px-2 text-lg">=</div>
                <div className="flex items-center px-2 font-bold text-amber-600 text-lg">
                  {theoreticalE}
                </div>
              </div>
            </div>
          </div>

          {/* Variance formula */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鏂瑰樊璁＄畻</div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">瀹氫箟寮?/div>
                <div className="font-mono text-xs text-slate-700">
                  Var(X) = E[(X - E(X))虏]
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">绠€渚跨畻娉?/div>
                <div className="font-mono text-xs text-slate-700">
                  Var(X) = E(X虏) - E(X)虏
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏈熸湜 E(X)</strong> 鏄殢鏈哄彉閲忓彇鍊肩殑<strong>鍔犳潈骞冲潎</strong>锛屾潈閲嶄负 PMF銆?
        闅忕潃璇曢獙娆℃暟澧炲姞锛屾牱鏈潎鍊?strong>鏀舵暃</strong>鍒扮悊璁烘湡鏈涘€硷紙澶ф暟瀹氬緥锛夈€?
      </div>
    </div>
  );
}
