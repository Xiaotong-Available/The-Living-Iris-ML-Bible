'use client';
import React, { useState, useMemo } from 'react';

export default function BayesianInferencePlay() {
  const [priorMean, setPriorMean] = useState(0.5);
  const [priorStd, setPriorStd] = useState(0.2);
  const [numObservations, setNumObservations] = useState(10);
  const [trueP, setTrueP] = useState(0.7);

  // Generate observations
  const observations = useMemo(() => {
    const obs = [];
    for (let i = 0; i < numObservations; i++) {
      obs.push(Math.random() < trueP ? 1 : 0);
    }
    return obs;
  }, [numObservations, trueP]);

  const numSuccesses = observations.filter(x => x === 1).length;
  const numFailures = numObservations - numSuccesses;

  // Beta distribution parameters (conjugate prior for Bernoulli)
  const priorAlpha = useMemo(() => {
    const variance = priorStd * priorStd;
    const mean = priorMean;
    return mean * ((mean * (1 - mean)) / variance - 1);
  }, [priorMean, priorStd]);

  const priorBeta = useMemo(() => {
    const variance = priorStd * priorStd;
    const mean = priorMean;
    return (1 - mean) * ((mean * (1 - mean)) / variance - 1);
  }, [priorMean, priorStd]);

  const posteriorAlpha = priorAlpha + numSuccesses;
  const posteriorBeta = priorBeta + numFailures;

  // Posterior mean
  const posteriorMean = posteriorAlpha / (posteriorAlpha + posteriorBeta);
  const posteriorStd = Math.sqrt((posteriorAlpha * posteriorBeta) / (Math.pow(posteriorAlpha + posteriorBeta, 2) * (posteriorAlpha + posteriorBeta + 1)));

  // Beta PDF
  const betaPDF = (x: number, alpha: number, beta: number) => {
    if (x <= 0 || x >= 1) return 0;
    const betaFunc = (a: number, b: number) => {
      // Approximation using Gamma function
      const gammaApprox = (z: number) => {
        if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaApprox(1 - z));
        z -= 1;
        const coef = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
        let x = coef[0];
        for (let i = 1; i < 9; i++) x += coef[i] / (z + i);
        const t = z + 7.5;
        return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
      };
      return (gammaApprox(a) * gammaApprox(b)) / gammaApprox(a + b);
    };
    return (Math.pow(x, alpha - 1) * Math.pow(1 - x, beta - 1)) / betaFunc(alpha, beta);
  };

  // Generate distribution curves
  const points = 100;
  const priorCurve = useMemo(() => {
    const curve = [];
    for (let i = 0; i <= points; i++) {
      const x = i / points;
      curve.push({ x, y: betaPDF(x, priorAlpha, priorBeta) });
    }
    return curve;
  }, [priorAlpha, priorBeta]);

  const posteriorCurve = useMemo(() => {
    const curve = [];
    for (let i = 0; i <= points; i++) {
      const x = i / points;
      curve.push({ x, y: betaPDF(x, posteriorAlpha, posteriorBeta) });
    }
    return curve;
  }, [posteriorAlpha, posteriorBeta]);

  const maxY = Math.max(
    ...priorCurve.map(p => p.y),
    ...posteriorCurve.map(p => p.y)
  );

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃幆 璐濆彾鏂帹鏂紨绀?
        </h3>
        <p className="text-sm text-slate-600">
          瑙傚療鍏堥獙濡備綍閫氳繃鏁版嵁鏇存柊涓哄悗楠?
        </p>
      </div>

      {/* 鍙傛暟鎺у埗 */}
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <label className="text-xs font-medium text-blue-700 block mb-2">
            鍏堥獙鍧囧€? {priorMean.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="0.9"
            step="0.05"
            value={priorMean}
            onChange={(e) => setPriorMean(parseFloat(e.target.value))}
            className="w-full h-1 bg-blue-200 rounded"
          />
        </div>

        <div className="bg-purple-50 rounded-lg p-3">
          <label className="text-xs font-medium text-purple-700 block mb-2">
            鍏堥獙鏍囧噯宸? {priorStd.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.05"
            max="0.3"
            step="0.05"
            value={priorStd}
            onChange={(e) => setPriorStd(parseFloat(e.target.value))}
            className="w-full h-1 bg-purple-200 rounded"
          />
        </div>

        <div className="bg-green-50 rounded-lg p-3">
          <label className="text-xs font-medium text-green-700 block mb-2">
            瑙傛祴鏁伴噺: {numObservations}
          </label>
          <input
            type="range"
            min="1"
            max="50"
            value={numObservations}
            onChange={(e) => setNumObservations(parseInt(e.target.value))}
            className="w-full h-1 bg-green-200 rounded"
          />
        </div>

        <div className="bg-orange-50 rounded-lg p-3">
          <label className="text-xs font-medium text-orange-700 block mb-2">
            鐪熷疄姒傜巼 p: {trueP.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="0.9"
            step="0.05"
            value={trueP}
            onChange={(e) => setTrueP(parseFloat(e.target.value))}
            className="w-full h-1 bg-orange-200 rounded"
          />
        </div>
      </div>

      {/* 鍏堥獙 vs 鍚庨獙 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-4">
        <h4 className="font-bold text-purple-800 mb-3">鍏堥獙鍒嗗竷 vs 鍚庨獙鍒嗗竷</h4>
        <svg width="100%" height="250" viewBox="0 0 600 250" className="bg-white rounded-lg">
          {/* Axes */}
          <line x1="50" y1="200" x2="550" y2="200" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="200" x2="50" y2="20" stroke="#475569" strokeWidth="2" />
          
          {/* Prior curve */}
          <path
            d={priorCurve.map((p, i) => {
              const x = 50 + p.x * 500;
              const y = 200 - (p.y / maxY) * 170;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#3b82f6"
            strokeWidth="3"
            fill="none"
            opacity="0.6"
          />
          
          {/* Posterior curve */}
          <path
            d={posteriorCurve.map((p, i) => {
              const x = 50 + p.x * 500;
              const y = 200 - (p.y / maxY) * 170;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#10b981"
            strokeWidth="3"
            fill="none"
          />
          
          {/* True value line */}
          <line
            x1={50 + trueP * 500}
            y1="20"
            x2={50 + trueP * 500}
            y2="200"
            stroke="#ef4444"
            strokeWidth="2"
            strokeDasharray="5,5"
          />
          
          {/* Labels */}
          <text x="300" y="235" textAnchor="middle" className="text-sm fill-slate-600 font-medium">鍙傛暟 胃</text>
          <text x="25" y="110" textAnchor="middle" className="text-sm fill-slate-600 font-medium" transform="rotate(-90 25 110)">瀵嗗害</text>
        </svg>
        
        <div className="flex items-center justify-center gap-6 mt-4 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-blue-500 opacity-60"></div>
            <span className="text-slate-700">鍏堥獙鍒嗗竷</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-green-500"></div>
            <span className="text-slate-700">鍚庨獙鍒嗗竷</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-red-500 border-dashed border-2 border-red-500"></div>
            <span className="text-slate-700">鐪熷疄鍊?/span>
          </div>
        </div>
      </div>

      {/* 瑙傛祴鏁版嵁 */}
      <div className="bg-slate-50 rounded-xl p-4 mb-4">
        <h4 className="font-bold text-slate-800 mb-3">瑙傛祴鏁版嵁</h4>
        <div className="bg-white rounded-lg p-3 mb-3">
          <div className="flex flex-wrap gap-1 mb-2">
            {observations.map((obs, i) => (
              <div
                key={i}
                className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${
                  obs === 1 ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                }`}
              >
                {obs}
              </div>
            ))}
          </div>
          <div className="text-sm text-slate-700">
            <span className="font-bold text-green-700">鎴愬姛: {numSuccesses}</span>
            {' / '}
            <span className="font-bold text-red-700">澶辫触: {numFailures}</span>
            {' = '}
            <span className="font-bold text-blue-700">鎬绘暟: {numObservations}</span>
          </div>
        </div>
      </div>

      {/* 缁熻閲忓姣?*/}
      <div className="grid md:grid-cols-3 gap-3 mb-4">
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-3">
          <div className="text-xs text-blue-600 font-medium mb-1">鍏堥獙鍧囧€?/div>
          <div className="text-2xl font-bold text-blue-700">{priorMean.toFixed(3)}</div>
        </div>
        
        <div className="bg-green-50 border-l-4 border-green-500 rounded-r-lg p-3">
          <div className="text-xs text-green-600 font-medium mb-1">鍚庨獙鍧囧€?/div>
          <div className="text-2xl font-bold text-green-700">{posteriorMean.toFixed(3)}</div>
        </div>
        
        <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-3">
          <div className="text-xs text-red-600 font-medium mb-1">鐪熷疄鍊?/div>
          <div className="text-2xl font-bold text-red-700">{trueP.toFixed(3)}</div>
        </div>
      </div>

      {/* 璐濆彾鏂叕寮忚鏄?*/}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4">
        <h4 className="font-bold text-indigo-800 mb-3">馃搻 璐濆彾鏂畾鐞?/h4>
        <div className="bg-white rounded-lg p-3 mb-3">
          <div className="font-mono text-xs text-center mb-2">
            P(胃|鏁版嵁) 鈭?P(鏁版嵁|胃) 脳 P(胃)
          </div>
          <div className="text-center text-sm text-slate-700">
            鍚庨獙 鈭?浼肩劧 脳 鍏堥獙
          </div>
        </div>
        
        <div className="space-y-2 text-sm text-slate-700">
          <p>鈥?<strong>鍏堥獙鍒嗗竷 P(胃)</strong>锛氳娴嬪墠瀵瑰弬鏁扮殑淇″康</p>
          <p>鈥?<strong>浼肩劧鍑芥暟 P(鏁版嵁|胃)</strong>锛氱粰瀹氬弬鏁颁笅鏁版嵁鐨勬鐜?/p>
          <p>鈥?<strong>鍚庨獙鍒嗗竷 P(胃|鏁版嵁)</strong>锛氳娴嬪悗瀵瑰弬鏁扮殑鏇存柊淇″康</p>
          <p>鈥?<strong>璇佹嵁 P(鏁版嵁)</strong>锛氬綊涓€鍖栧父鏁?/p>
        </div>

        <div className="mt-3 bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded-r-lg">
          <p className="text-xs text-slate-700">
            <strong className="text-yellow-700">馃挕 鍏抽敭娲炲療</strong>锛?
            闅忕潃瑙傛祴鏁版嵁澧炲锛屽悗楠屽垎甯冮€愭笎鍚戠湡瀹炲€兼敹鏁涳紝鍏堥獙鐨勫奖鍝嶉€愭笎鍑忓急锛?
          </p>
        </div>
      </div>
    </div>
  );
}
