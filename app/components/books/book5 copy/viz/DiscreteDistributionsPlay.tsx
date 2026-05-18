'use client';
import React, { useState, useMemo } from 'react';

type DistType = 'uniform' | 'bernoulli' | 'binomial' | 'poisson';

export default function DiscreteDistributionsPlay() {
  const [distType, setDistType] = useState<DistType>('binomial');
  
  // Uniform parameters
  const [uniformA, setUniformA] = useState(1);
  const [uniformB, setUniformB] = useState(6);
  
  // Bernoulli & Binomial parameters
  const [p, setP] = useState(0.5);
  const [n, setN] = useState(10);
  
  // Poisson parameter
  const [lambda, setLambda] = useState(3);

  const distribution = useMemo(() => {
    const probs: { x: number; prob: number }[] = [];
    
    switch (distType) {
      case 'uniform':
        const uniformRange = uniformB - uniformA + 1;
        for (let x = uniformA; x <= uniformB; x++) {
          probs.push({ x, prob: 1 / uniformRange });
        }
        break;
        
      case 'bernoulli':
        probs.push({ x: 0, prob: 1 - p });
        probs.push({ x: 1, prob: p });
        break;
        
      case 'binomial':
        for (let k = 0; k <= n; k++) {
          const coef = factorial(n) / (factorial(k) * factorial(n - k));
          const prob = coef * Math.pow(p, k) * Math.pow(1 - p, n - k);
          probs.push({ x: k, prob });
        }
        break;
        
      case 'poisson':
        const maxK = Math.min(20, lambda + 15);
        for (let k = 0; k <= maxK; k++) {
          const prob = (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);
          probs.push({ x: k, prob });
        }
        break;
    }
    
    return probs;
  }, [distType, uniformA, uniformB, p, n, lambda]);

  const expectation = useMemo(() => {
    return distribution.reduce((sum, { x, prob }) => sum + x * prob, 0);
  }, [distribution]);

  const variance = useMemo(() => {
    const mean = expectation;
    return distribution.reduce((sum, { x, prob }) => sum + Math.pow(x - mean, 2) * prob, 0);
  }, [distribution, expectation]);

  const maxProb = Math.max(...distribution.map(d => d.prob));

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃幉 绂绘暎姒傜巼鍒嗗竷
        </h3>
        <p className="text-sm text-slate-600">
          鎺㈢储甯歌鐨勭鏁ｅ垎甯冨強鍏舵€ц川
        </p>
      </div>

      {/* 鍒嗗竷绫诲瀷閫夋嫨 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {[
          { key: 'uniform', label: '鍧囧寑鍒嗗竷', desc: 'Uniform' },
          { key: 'bernoulli', label: '浼姫鍒?, desc: 'Bernoulli' },
          { key: 'binomial', label: '浜岄」鍒嗗竷', desc: 'Binomial' },
          { key: 'poisson', label: '娉婃澗鍒嗗竷', desc: 'Poisson' }
        ].map(({ key, label, desc }) => (
          <button
            key={key}
            onClick={() => setDistType(key as DistType)}
            className={`py-3 px-2 rounded-lg text-sm font-medium transition-all ${
              distType === key
                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="font-bold">{label}</div>
            <div className="text-xs opacity-75">{desc}</div>
          </button>
        ))}
      </div>

      {/* 鍙傛暟鎺у埗 */}
      <div className="bg-slate-50 rounded-xl p-4 mb-4">
        {distType === 'uniform' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">
                涓嬬晫 a: {uniformA}
              </label>
              <input
                type="range"
                min="0"
                max="5"
                value={uniformA}
                onChange={(e) => setUniformA(parseInt(e.target.value))}
                className="w-full h-2 bg-blue-200 rounded"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">
                涓婄晫 b: {uniformB}
              </label>
              <input
                type="range"
                min={uniformA + 1}
                max="12"
                value={uniformB}
                onChange={(e) => setUniformB(parseInt(e.target.value))}
                className="w-full h-2 bg-blue-200 rounded"
              />
            </div>
          </div>
        )}
        
        {distType === 'bernoulli' && (
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">
              鎴愬姛姒傜巼 p: {p.toFixed(2)}
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={p}
              onChange={(e) => setP(parseFloat(e.target.value))}
              className="w-full h-2 bg-green-200 rounded"
            />
          </div>
        )}
        
        {distType === 'binomial' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">
                璇曢獙娆℃暟 n: {n}
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={n}
                onChange={(e) => setN(parseInt(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">
                鎴愬姛姒傜巼 p: {p.toFixed(2)}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={p}
                onChange={(e) => setP(parseFloat(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded"
              />
            </div>
          </div>
        )}
        
        {distType === 'poisson' && (
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">
              寮哄害鍙傛暟 位: {lambda.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="10"
              step="0.5"
              value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded"
            />
          </div>
        )}
      </div>

      {/* PMF 鍙鍖?*/}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-4">
        <h4 className="font-bold text-blue-800 mb-4">姒傜巼璐ㄩ噺鍑芥暟 (PMF)</h4>
        <svg width="100%" height="250" viewBox="0 0 600 250" className="bg-white rounded-lg">
          {/* Axes */}
          <line x1="50" y1="200" x2="550" y2="200" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="200" x2="50" y2="20" stroke="#475569" strokeWidth="2" />
          
          {/* Bars */}
          {distribution.map(({ x, prob }, i) => {
            const barX = 50 + ((x - (distribution[0]?.x || 0)) / (distribution.length - 1 || 1)) * 500;
            const barHeight = (prob / maxProb) * 170;
            return (
              <g key={i}>
                <rect
                  x={barX - 15}
                  y={200 - barHeight}
                  width="30"
                  height={barHeight}
                  fill="#3b82f6"
                  opacity="0.8"
                />
                <text
                  x={barX}
                  y="215"
                  textAnchor="middle"
                  className="text-xs fill-slate-600"
                >
                  {x}
                </text>
                <text
                  x={barX}
                  y={195 - barHeight}
                  textAnchor="middle"
                  className="text-xs fill-slate-700 font-medium"
                >
                  {prob.toFixed(3)}
                </text>
              </g>
            );
          })}
          
          {/* Labels */}
          <text x="300" y="240" textAnchor="middle" className="text-sm fill-slate-600 font-medium">X</text>
          <text x="25" y="110" textAnchor="middle" className="text-sm fill-slate-600 font-medium" transform="rotate(-90 25 110)">P(X=x)</text>
        </svg>
      </div>

      {/* 缁熻閲?*/}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-3">
          <div className="text-xs text-blue-600 font-medium mb-1">鏈熸湜 E(X)</div>
          <div className="text-2xl font-bold text-blue-700">{expectation.toFixed(3)}</div>
        </div>
        <div className="bg-green-50 border-l-4 border-green-500 rounded-r-lg p-3">
          <div className="text-xs text-green-600 font-medium mb-1">鏂瑰樊 Var(X)</div>
          <div className="text-2xl font-bold text-green-700">{variance.toFixed(3)}</div>
        </div>
      </div>

      {/* 鍒嗗竷璇存槑 */}
      <div className="bg-slate-50 rounded-xl p-4">
        {distType === 'uniform' && (
          <div>
            <h4 className="font-bold text-slate-800 mb-2">馃搳 绂绘暎鍧囧寑鍒嗗竷</h4>
            <div className="font-mono text-xs bg-white p-3 rounded mb-2">
              P(X=x) = 1/(b-a+1), x 鈭?[a, b]
            </div>
            <p className="text-sm text-slate-600">
              鍦ㄥ尯闂碵{uniformA}, {uniformB}]涓婏紝姣忎釜鏁存暟鍊肩殑姒傜巼鐩哥瓑锛屽潎涓?1/{uniformB - uniformA + 1}
            </p>
          </div>
        )}
        
        {distType === 'bernoulli' && (
          <div>
            <h4 className="font-bold text-slate-800 mb-2">馃幆 浼姫鍒╁垎甯?/h4>
            <div className="font-mono text-xs bg-white p-3 rounded mb-2">
              P(X=x) = p<sup>x</sup>(1-p)<sup>1-x</sup>, x 鈭?{'{'}0,1{'}'}
            </div>
            <p className="text-sm text-slate-600">
              鎻忚堪鍗曟璇曢獙鐨勭粨鏋滐細鎴愬姛(1)姒傜巼涓簕p.toFixed(2)}锛屽け璐?0)姒傜巼涓簕(1-p).toFixed(2)}
            </p>
          </div>
        )}
        
        {distType === 'binomial' && (
          <div>
            <h4 className="font-bold text-slate-800 mb-2">馃幉 浜岄」鍒嗗竷</h4>
            <div className="font-mono text-xs bg-white p-3 rounded mb-2">
              P(X=k) = C(n,k) 脳 p<sup>k</sup> 脳 (1-p)<sup>n-k</sup>
            </div>
            <p className="text-sm text-slate-600">
              {n}娆＄嫭绔嬮噸澶嶈瘯楠屼腑鎴愬姛k娆＄殑姒傜巼锛屾瘡娆℃垚鍔熸鐜囦负{p.toFixed(2)}銆?
              鏈熸湜 np = {(n * p).toFixed(2)}锛屾柟宸?np(1-p) = {(n * p * (1 - p)).toFixed(2)}
            </p>
          </div>
        )}
        
        {distType === 'poisson' && (
          <div>
            <h4 className="font-bold text-slate-800 mb-2">鈿?娉婃澗鍒嗗竷</h4>
            <div className="font-mono text-xs bg-white p-3 rounded mb-2">
              P(X=k) = (位<sup>k</sup> 脳 e<sup>-位</sup>) / k!
            </div>
            <p className="text-sm text-slate-600">
              鎻忚堪鍗曚綅鏃堕棿鍐呴殢鏈轰簨浠跺彂鐢熸鏁帮紝位={lambda.toFixed(1)}鏃㈡槸鏈熸湜涔熸槸鏂瑰樊銆?
              甯哥敤浜庯細缃戠珯璁块棶閲忋€佹斁灏勬€ц“鍙樸€佺數璇濆懠鍙瓑銆?
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function factorial(n: number): number {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
