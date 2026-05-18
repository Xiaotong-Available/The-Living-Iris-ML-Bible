'use client';
import { useState, useMemo } from 'react';

// Factorial
const factorial = (n: number): number => {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
};

// Multinomial coefficient
const multinomialCoeff = (n: number, xs: number[]): number => {
  let denom = 1;
  for (const x of xs) denom *= factorial(x);
  return factorial(n) / denom;
};

// Multinomial PMF
const multinomialPMF = (xs: number[], ps: number[]): number => {
  const n = xs.reduce((a, b) => a + b, 0);
  let prob = multinomialCoeff(n, xs);
  for (let i = 0; i < xs.length; i++) {
    prob *= Math.pow(ps[i], xs[i]);
  }
  return prob;
};

export default function MultinomialPlay() {
  const [n, setN] = useState(8);
  const [p1, setP1] = useState(0.6);
  const [p2, setP2] = useState(0.1);
  // p3 = 1 - p1 - p2
  
  const p3 = Math.max(0, 1 - p1 - p2);
  const ps = [p1, p2, p3];

  // Generate all valid (x1, x2, x3) combinations
  const combinations = useMemo(() => {
    const combs: { x1: number; x2: number; x3: number; prob: number }[] = [];
    for (let x1 = 0; x1 <= n; x1++) {
      for (let x2 = 0; x2 <= n - x1; x2++) {
        const x3 = n - x1 - x2;
        const prob = multinomialPMF([x1, x2, x3], ps);
        combs.push({ x1, x2, x3, prob });
      }
    }
    return combs;
  }, [n, ps]);

  const maxProb = Math.max(...combinations.map(c => c.prob));

  // Example calculation
  const exampleX = [2, 3, 3];
  const exampleProb = multinomialPMF(exampleX, ps);

  // Heatmap data (x1 vs x2, color by prob)
  const heatmapData = useMemo(() => {
    const data: number[][] = [];
    for (let x1 = 0; x1 <= n; x1++) {
      data[x1] = [];
      for (let x2 = 0; x2 <= n - x1; x2++) {
        const x3 = n - x1 - x2;
        data[x1][x2] = multinomialPMF([x1, x2, x3], ps);
      }
    }
    return data;
  }, [n, ps]);

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃帹 澶氶」鍒嗗竷鍙鍖?/h3>
        <p className="text-sm text-slate-500">n娆¤瘯楠屼腑K绉嶇粨鏋滃悇鍑虹幇鐨勬鏁?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍙傛暟璁剧疆</div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">n (鎬昏瘯楠屾鏁?: {n}</label>
                <input
                  type="range"
                  min={3}
                  max={12}
                  value={n}
                  onChange={(e) => setN(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">p鈧?(馃惏鍏斿瓙): {p1.toFixed(2)}</label>
                <input
                  type="range"
                  min={0.1}
                  max={0.8}
                  step={0.05}
                  value={p1}
                  onChange={(e) => {
                    const newP1 = parseFloat(e.target.value);
                    if (newP1 + p2 <= 1) setP1(newP1);
                  }}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">p鈧?(馃惙鐚?: {p2.toFixed(2)}</label>
                <input
                  type="range"
                  min={0.05}
                  max={0.5}
                  step={0.05}
                  value={p2}
                  onChange={(e) => {
                    const newP2 = parseFloat(e.target.value);
                    if (p1 + newP2 <= 1) setP2(newP2);
                  }}
                  className="w-full"
                />
              </div>
              <div className="bg-slate-50 rounded p-2 text-xs">
                <span className="text-slate-500">p鈧?(馃悢楦?: </span>
                <span className="font-mono text-slate-700">{p3.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Probability display */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">姒傜巼鍒嗗竷</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">馃惏</span>
                <div className="flex-1 h-4 bg-slate-100 rounded overflow-hidden">
                  <div className="h-full bg-pink-500" style={{ width: `${p1 * 100}%` }}></div>
                </div>
                <span className="text-xs font-mono w-10">{(p1*100).toFixed(0)}%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">馃惙</span>
                <div className="flex-1 h-4 bg-slate-100 rounded overflow-hidden">
                  <div className="h-full bg-amber-500" style={{ width: `${p2 * 100}%` }}></div>
                </div>
                <span className="text-xs font-mono w-10">{(p2*100).toFixed(0)}%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">馃悢</span>
                <div className="flex-1 h-4 bg-slate-100 rounded overflow-hidden">
                  <div className="h-full bg-orange-500" style={{ width: `${p3 * 100}%` }}></div>
                </div>
                <span className="text-xs font-mono w-10">{(p3*100).toFixed(0)}%</span>
              </div>
            </div>
          </div>

          {/* Example calculation */}
          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">绀轰緥璁＄畻</div>
            <div className="text-xs text-purple-700 space-y-1">
              <div>鎶?{n} 鍙姩鐗╋紝鍏朵腑:</div>
              <div>馃惏 x鈧?2, 馃惙 x鈧?3, 馃悢 x鈧?3</div>
              <div className="font-mono mt-2">
                P = {exampleProb.toFixed(6)}
              </div>
              <div className="text-purple-500 text-[10px]">
                = {n}!/({exampleX.join('!')} 脳 {exampleX.map((_, i) => `${ps[i].toFixed(1)}^${exampleX[i]}`).join(' 脳 ')}
              </div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          {/* Heatmap */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              PMF 鐑浘 (x鈧?vs x鈧? x鈧?= {n} - x鈧?- x鈧?
            </div>
            
            <div className="overflow-x-auto">
              <div className="inline-block">
                {/* Header */}
                <div className="flex items-center">
                  <div className="w-8 h-6 text-[10px] text-slate-400 flex items-center justify-center">
                    x鈧乗x鈧?
                  </div>
                  {Array(n + 1).fill(0).map((_, x2) => (
                    <div key={x2} className="w-7 h-6 text-[10px] flex items-center justify-center text-slate-500">
                      {x2}
                    </div>
                  ))}
                </div>
                
                {/* Rows */}
                {Array(n + 1).fill(0).map((_, x1) => (
                  <div key={x1} className="flex items-center">
                    <div className="w-8 h-7 text-[10px] flex items-center justify-center text-slate-500">
                      {x1}
                    </div>
                    {Array(n + 1).fill(0).map((_, x2) => {
                      const x3 = n - x1 - x2;
                      if (x3 < 0) {
                        return (
                          <div key={x2} className="w-7 h-7 bg-slate-50"></div>
                        );
                      }
                      const prob = heatmapData[x1]?.[x2] || 0;
                      const intensity = prob / maxProb;
                      return (
                        <div
                          key={x2}
                          className="w-7 h-7 flex items-center justify-center text-[8px]"
                          style={{ 
                            backgroundColor: `rgba(168, 85, 247, ${0.1 + intensity * 0.8})`,
                            color: intensity > 0.5 ? 'white' : '#334155'
                          }}
                          title={`(${x1},${x2},${x3}): ${prob.toFixed(4)}`}
                        >
                          {prob > 0.01 ? prob.toFixed(2) : ''}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-2 text-xs text-slate-500">
              <span>x鈧?= 馃惏鍏斿瓙鏁?/span>
              <span>x鈧?= 馃惙鐚暟</span>
              <span>x鈧?= 馃悢楦℃暟 = {n} - x鈧?- x鈧?/span>
            </div>
          </div>

          {/* Top probabilities */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">姒傜巼鏈€楂樼殑缁勫悎</div>
            <div className="grid grid-cols-3 gap-2">
              {combinations
                .sort((a, b) => b.prob - a.prob)
                .slice(0, 6)
                .map((c, i) => (
                  <div key={i} className="bg-purple-50 rounded p-2 text-center">
                    <div className="text-xs text-slate-500">
                      ({c.x1}, {c.x2}, {c.x3})
                    </div>
                    <div className="text-sm font-mono text-purple-700">
                      {c.prob.toFixed(3)}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {Array(c.x1).fill('馃惏').join('')}
                      {Array(c.x2).fill('馃惙').join('')}
                      {Array(c.x3).fill('馃悢').join('')}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Formula */}
          <div className="bg-pink-50 rounded-lg p-4">
            <div className="text-sm font-medium text-pink-800 mb-2">PMF 鍏紡</div>
            <div className="font-mono text-pink-700 text-center text-sm">
              p(x鈧?...,x<sub>K</sub>) = (n! / 螤 x<sub>i</sub>!) 路 螤 p<sub>i</sub><sup>x<sub>i</sub></sup>
            </div>
            <div className="text-xs text-pink-600 mt-2 text-center">
              绾︽潫: 危x<sub>i</sub> = n, 危p<sub>i</sub> = 1
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>澶氶」鍒嗗竷</strong>鏄簩椤瑰垎甯冪殑鎺ㄥ箍锛歯娆¤瘯楠屼腑<strong>K绉嶇粨鏋?/strong>鍚勫嚭鐜扮殑娆℃暟銆?
        褰?K=2 鏃堕€€鍖栦负浜岄」鍒嗗竷锛屽綋 n=1 鏃堕€€鍖栦负<strong>绫诲埆鍒嗗竷</strong>銆?
      </div>
    </div>
  );
}
