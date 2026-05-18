'use client';
import { useState, useMemo } from 'react';

type ExperimentType = 'coin' | 'dice' | 'twoCoins' | 'twoDice';

export default function ClassicalProbPlay() {
  const [experiment, setExperiment] = useState<ExperimentType>('coin');
  const [trials, setTrials] = useState<number[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const experimentInfo = {
    coin: { name: '鎶涗竴鏋氱‖甯?, outcomes: [0, 1], labels: ['鍙嶉潰', '姝ｉ潰'], prob: 0.5 },
    dice: { name: '鎺蜂竴鏋氶瀛?, outcomes: [1, 2, 3, 4, 5, 6], labels: ['鈿€', '鈿?, '鈿?, '鈿?, '鈿?, '鈿?], prob: 1/6 },
    twoCoins: { name: '鎶涗袱鏋氱‖甯?, outcomes: ['00', '01', '10', '11'], labels: ['(0,0)', '(0,1)', '(1,0)', '(1,1)'], prob: 0.25 },
    twoDice: { name: '鎺蜂袱鏋氶瀛?, outcomes: Array.from({length: 36}, (_, i) => `${Math.floor(i/6)+1},${i%6+1}`), labels: [], prob: 1/36 },
  };

  const info = experimentInfo[experiment];

  const runExperiment = () => {
    const newTrials: number[] = [];
    for (let i = 0; i < 100; i++) {
      if (experiment === 'coin') {
        newTrials.push(Math.random() < 0.5 ? 0 : 1);
      } else if (experiment === 'dice') {
        newTrials.push(Math.floor(Math.random() * 6) + 1);
      } else if (experiment === 'twoCoins') {
        const c1 = Math.random() < 0.5 ? 0 : 1;
        const c2 = Math.random() < 0.5 ? 0 : 1;
        newTrials.push(c1 * 2 + c2);
      } else {
        const d1 = Math.floor(Math.random() * 6);
        const d2 = Math.floor(Math.random() * 6);
        newTrials.push(d1 * 6 + d2);
      }
    }
    setTrials(newTrials);
  };

  const frequencies = useMemo(() => {
    const counts: Record<number, number> = {};
    trials.forEach(t => { counts[t] = (counts[t] || 0) + 1; });
    return counts;
  }, [trials]);

  const runningAvg = useMemo(() => {
    if (experiment !== 'coin' || trials.length === 0) return [];
    const avgs: number[] = [];
    let sum = 0;
    trials.forEach((t, i) => {
      sum += t;
      avgs.push(sum / (i + 1));
    });
    return avgs;
  }, [trials, experiment]);

  // SVG for coin/dice bar chart
  const width = 400, height = 200;
  const padding = { top: 30, right: 20, bottom: 40, left: 50 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const numOutcomes = experiment === 'twoDice' ? 36 : info.outcomes.length;
  const barWidth = chartW / numOutcomes - 2;
  const maxFreq = Math.max(...Object.values(frequencies), 1);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 鍙ゅ吀姒傜巼妯℃嫙鍣?/h3>
        <p className="text-sm text-slate-500">瑙傚療鐞嗚姒傜巼涓庤瘯楠屾鐜囩殑鍏崇郴</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨璇曢獙</div>
            <div className="space-y-2">
              {(['coin', 'dice', 'twoCoins', 'twoDice'] as ExperimentType[]).map(exp => (
                <button
                  key={exp}
                  onClick={() => { setExperiment(exp); setTrials([]); }}
                  className={`w-full px-3 py-2 rounded-lg text-left text-sm transition ${
                    experiment === exp ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {experimentInfo[exp].name}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={runExperiment}
            className="w-full px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition"
          >
            馃幉 杩愯 100 娆¤瘯楠?
          </button>

          {/* Theory */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鐞嗚姒傜巼</div>
            <div className="text-2xl font-mono font-bold text-purple-600">
              {experiment === 'coin' && '1/2 = 0.5'}
              {experiment === 'dice' && '1/6 鈮?0.167'}
              {experiment === 'twoCoins' && '1/4 = 0.25'}
              {experiment === 'twoDice' && '1/36 鈮?0.028'}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              姣忎釜缁撴灉鐨勬鐜囩浉绛?
            </div>
          </div>

          {/* Sample space */}
          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">鏍锋湰绌洪棿 惟</div>
            <div className="text-xs text-indigo-700 font-mono">
              {experiment === 'coin' && '惟 = {0, 1}锛寍惟| = 2'}
              {experiment === 'dice' && '惟 = {1,2,3,4,5,6}锛寍惟| = 6'}
              {experiment === 'twoCoins' && '惟 = {(0,0),(0,1),(1,0),(1,1)}锛寍惟| = 4'}
              {experiment === 'twoDice' && '惟 = {(i,j): i,j 鈭?{1..6}}锛寍惟| = 36'}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          {/* Frequency chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">
              璇曢獙棰戠巼鍒嗗竷 {trials.length > 0 && `(n = ${trials.length})`}
            </div>
            
            {experiment !== 'twoDice' ? (
              <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                <rect x={padding.left} y={padding.top} width={chartW} height={chartH} fill="#fafafa" stroke="#e2e8f0" />
                
                {/* Theoretical line */}
                <line
                  x1={padding.left}
                  y1={padding.top + chartH * (1 - info.prob * 100 / Math.max(maxFreq, 30))}
                  x2={width - padding.right}
                  y2={padding.top + chartH * (1 - info.prob * 100 / Math.max(maxFreq, 30))}
                  stroke="#a855f7"
                  strokeDasharray="4,4"
                  strokeWidth={2}
                />

                {/* Bars */}
                {info.outcomes.map((outcome, i) => {
                  const freq = frequencies[typeof outcome === 'string' ? i : outcome] || 0;
                  const barH = (freq / Math.max(maxFreq, 30)) * chartH;
                  const x = padding.left + i * (chartW / numOutcomes) + 1;
                  return (
                    <g key={i}>
                      <rect
                        x={x}
                        y={padding.top + chartH - barH}
                        width={barWidth}
                        height={barH}
                        fill="#6366f1"
                        fillOpacity={0.7}
                      />
                      <text x={x + barWidth / 2} y={height - 10} textAnchor="middle" fontSize="10" fill="#64748b">
                        {info.labels[i]}
                      </text>
                      {freq > 0 && (
                        <text x={x + barWidth / 2} y={padding.top + chartH - barH - 5} textAnchor="middle" fontSize="9" fill="#6366f1">
                          {freq}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Y axis */}
                <text x={15} y={height / 2} textAnchor="middle" fontSize="10" fill="#64748b" transform={`rotate(-90 15 ${height / 2})`}>棰戞暟</text>
                
                {/* Legend */}
                <g transform={`translate(${width - 100}, 15)`}>
                  <line x1={0} y1={0} x2={20} y2={0} stroke="#a855f7" strokeDasharray="4,4" strokeWidth={2} />
                  <text x={25} y={4} fontSize="9" fill="#64748b">鐞嗚鍊?/text>
                </g>
              </svg>
            ) : (
              <div className="grid grid-cols-6 gap-1 text-xs">
                {Array.from({length: 36}, (_, i) => {
                  const freq = frequencies[i] || 0;
                  const row = Math.floor(i / 6) + 1;
                  const col = i % 6 + 1;
                  return (
                    <div
                      key={i}
                      className="aspect-square flex items-center justify-center rounded text-white font-medium"
                      style={{ backgroundColor: `rgba(99, 102, 241, ${0.2 + freq * 0.15})` }}
                      title={`(${row},${col}): ${freq}娆}
                    >
                      {freq > 0 ? freq : ''}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Running average for coin */}
          {experiment === 'coin' && runningAvg.length > 0 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">绱骞冲潎鍊兼敹鏁?/div>
              <svg viewBox="0 0 400 120" className="w-full">
                <rect x={40} y={10} width={350} height={90} fill="#fafafa" stroke="#e2e8f0" />
                
                {/* 0.5 line */}
                <line x1={40} y1={55} x2={390} y2={55} stroke="#a855f7" strokeDasharray="4,4" strokeWidth={2} />
                <text x={35} y={58} textAnchor="end" fontSize="9" fill="#a855f7">0.5</text>
                
                {/* Path */}
                <polyline
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth={1.5}
                  points={runningAvg.map((avg, i) => `${40 + i * 3.5},${100 - avg * 80}`).join(' ')}
                />
                
                <text x={40} y={108} fontSize="9" fill="#64748b">1</text>
                <text x={390} y={108} fontSize="9" fill="#64748b" textAnchor="end">100</text>
                <text x={215} y={118} fontSize="9" fill="#64748b" textAnchor="middle">璇曢獙娆℃暟</text>
              </svg>
              <p className="text-xs text-slate-500 mt-2">
                闅忕潃璇曢獙娆℃暟澧炲姞锛屾牱鏈潎鍊奸€愭笎鏀舵暃鍒扮悊璁烘鐜?0.5
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍙ゅ吀姒傜巼</strong>锛氬綋鎵€鏈夌粨鏋滅瓑鍙兘鏃讹紝P(A) = |A| / |惟|銆?strong>璇曢獙姒傜巼</strong>閫氳繃閲嶅璇曢獙楠岃瘉鐞嗚棰勬祴锛岄殢鐫€璇曢獙娆℃暟澧炲姞锛岄鐜囪秼杩戞鐜囥€?
      </div>
    </div>
  );
}
