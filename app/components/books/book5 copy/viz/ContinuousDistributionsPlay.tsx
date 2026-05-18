'use client';
import React, { useState, useMemo } from 'react';

type DistType = 'uniform' | 'normal' | 'exponential' | 'beta';

export default function ContinuousDistributionsPlay() {
  const [distType, setDistType] = useState<DistType>('normal');
  
  // Uniform parameters
  const [a, setA] = useState(0);
  const [b, setB] = useState(5);
  
  // Normal parameters
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  
  // Exponential parameter
  const [lambda, setLambda] = useState(1);
  
  // Beta parameters
  const [alpha, setAlpha] = useState(2);
  const [beta, setBeta] = useState(5);

  const pdf = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    const numPoints = 200;
    
    let xMin, xMax;
    switch (distType) {
      case 'uniform':
        xMin = a - 1;
        xMax = b + 1;
        break;
      case 'normal':
        xMin = mu - 4 * sigma;
        xMax = mu + 4 * sigma;
        break;
      case 'exponential':
        xMin = 0;
        xMax = 5 / lambda;
        break;
      case 'beta':
        xMin = 0;
        xMax = 1;
        break;
    }
    
    for (let i = 0; i <= numPoints; i++) {
      const x = xMin + (xMax - xMin) * i / numPoints;
      let y = 0;
      
      switch (distType) {
        case 'uniform':
          y = (x >= a && x <= b) ? 1 / (b - a) : 0;
          break;
        case 'normal':
          y = (1 / (sigma * Math.sqrt(2 * Math.PI))) * 
              Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
          break;
        case 'exponential':
          y = x >= 0 ? lambda * Math.exp(-lambda * x) : 0;
          break;
        case 'beta':
          if (x > 0 && x < 1) {
            y = (Math.pow(x, alpha - 1) * Math.pow(1 - x, beta - 1)) / 
                betaFunction(alpha, beta);
          }
          break;
      }
      
      points.push({ x, y });
    }
    
    return points;
  }, [distType, a, b, mu, sigma, lambda, alpha, beta]);

  const stats = useMemo(() => {
    let expectation = 0;
    let variance = 0;
    
    switch (distType) {
      case 'uniform':
        expectation = (a + b) / 2;
        variance = Math.pow(b - a, 2) / 12;
        break;
      case 'normal':
        expectation = mu;
        variance = sigma * sigma;
        break;
      case 'exponential':
        expectation = 1 / lambda;
        variance = 1 / (lambda * lambda);
        break;
      case 'beta':
        expectation = alpha / (alpha + beta);
        variance = (alpha * beta) / (Math.pow(alpha + beta, 2) * (alpha + beta + 1));
        break;
    }
    
    return { expectation, variance };
  }, [distType, a, b, mu, sigma, lambda, alpha, beta]);

  const maxY = Math.max(...pdf.map(p => p.y));
  const xExtent = [Math.min(...pdf.map(p => p.x)), Math.max(...pdf.map(p => p.x))];

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃搱 杩炵画姒傜巼鍒嗗竷
        </h3>
        <p className="text-sm text-slate-600">
          鎺㈢储甯歌鐨勮繛缁垎甯冨強鍏舵鐜囧瘑搴﹀嚱鏁?
        </p>
      </div>

      {/* 鍒嗗竷绫诲瀷閫夋嫨 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {[
          { key: 'uniform', label: '鍧囧寑鍒嗗竷', desc: 'Uniform', color: 'blue' },
          { key: 'normal', label: '姝ｆ€佸垎甯?, desc: 'Normal', color: 'green' },
          { key: 'exponential', label: '鎸囨暟鍒嗗竷', desc: 'Exponential', color: 'orange' },
          { key: 'beta', label: 'Beta鍒嗗竷', desc: 'Beta', color: 'purple' }
        ].map(({ key, label, desc, color }) => (
          <button
            key={key}
            onClick={() => setDistType(key as DistType)}
            className={`py-3 px-2 rounded-lg text-sm font-medium transition-all ${
              distType === key
                ? color === 'blue' ? 'bg-blue-500 text-white shadow-lg' :
                  color === 'green' ? 'bg-green-500 text-white shadow-lg' :
                  color === 'orange' ? 'bg-orange-500 text-white shadow-lg' :
                  'bg-purple-500 text-white shadow-lg'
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
                涓嬬晫 a: {a.toFixed(1)}
              </label>
              <input
                type="range"
                min="-2"
                max="2"
                step="0.1"
                value={a}
                onChange={(e) => setA(parseFloat(e.target.value))}
                className="w-full h-2 bg-blue-200 rounded"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">
                涓婄晫 b: {b.toFixed(1)}
              </label>
              <input
                type="range"
                min={a + 0.5}
                max="8"
                step="0.1"
                value={b}
                onChange={(e) => setB(parseFloat(e.target.value))}
                className="w-full h-2 bg-blue-200 rounded"
              />
            </div>
          </div>
        )}
        
        {distType === 'normal' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">
                鍧囧€?渭: {mu.toFixed(1)}
              </label>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.1"
                value={mu}
                onChange={(e) => setMu(parseFloat(e.target.value))}
                className="w-full h-2 bg-green-200 rounded"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">
                鏍囧噯宸?蟽: {sigma.toFixed(1)}
              </label>
              <input
                type="range"
                min="0.3"
                max="3"
                step="0.1"
                value={sigma}
                onChange={(e) => setSigma(parseFloat(e.target.value))}
                className="w-full h-2 bg-green-200 rounded"
              />
            </div>
          </div>
        )}
        
        {distType === 'exponential' && (
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">
              閫熺巼鍙傛暟 位: {lambda.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.2"
              max="3"
              step="0.1"
              value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded"
            />
          </div>
        )}
        
        {distType === 'beta' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">
                鍙傛暟 伪: {alpha.toFixed(1)}
              </label>
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.5"
                value={alpha}
                onChange={(e) => setAlpha(parseFloat(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">
                鍙傛暟 尾: {beta.toFixed(1)}
              </label>
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.5"
                value={beta}
                onChange={(e) => setBeta(parseFloat(e.target.value))}
                className="w-full h-2 bg-purple-200 rounded"
              />
            </div>
          </div>
        )}
      </div>

      {/* PDF 鍙鍖?*/}
      <div className={`rounded-xl p-6 mb-4 ${
        distType === 'uniform' ? 'bg-gradient-to-br from-blue-50 to-cyan-50' :
        distType === 'normal' ? 'bg-gradient-to-br from-green-50 to-emerald-50' :
        distType === 'exponential' ? 'bg-gradient-to-br from-orange-50 to-yellow-50' :
        'bg-gradient-to-br from-purple-50 to-pink-50'
      }`}>
        <h4 className={`font-bold mb-4 ${
          distType === 'uniform' ? 'text-blue-800' :
          distType === 'normal' ? 'text-green-800' :
          distType === 'exponential' ? 'text-orange-800' :
          'text-purple-800'
        }`}>
          姒傜巼瀵嗗害鍑芥暟 (PDF)
        </h4>
        <svg width="100%" height="250" viewBox="0 0 600 250" className="bg-white rounded-lg">
          {/* Axes */}
          <line x1="50" y1="200" x2="550" y2="200" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="200" x2="50" y2="20" stroke="#475569" strokeWidth="2" />
          
          {/* PDF curve */}
          <path
            d={pdf.map((p, i) => {
              const x = 50 + ((p.x - xExtent[0]) / (xExtent[1] - xExtent[0])) * 500;
              const y = 200 - (p.y / maxY) * 170;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke={
              distType === 'uniform' ? '#3b82f6' :
              distType === 'normal' ? '#10b981' :
              distType === 'exponential' ? '#f59e0b' :
              '#a855f7'
            }
            strokeWidth="3"
            fill="none"
          />
          
          {/* Mean line */}
          {(distType === 'normal' || distType === 'uniform') && (
            <line
              x1={50 + ((stats.expectation - xExtent[0]) / (xExtent[1] - xExtent[0])) * 500}
              y1="20"
              x2={50 + ((stats.expectation - xExtent[0]) / (xExtent[1] - xExtent[0])) * 500}
              y2="200"
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
          )}
          
          {/* Labels */}
          <text x="300" y="235" textAnchor="middle" className="text-sm fill-slate-600 font-medium">x</text>
          <text x="25" y="110" textAnchor="middle" className="text-sm fill-slate-600 font-medium" transform="rotate(-90 25 110)">f(x)</text>
        </svg>
        
        <div className="flex items-center justify-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-0.5 rounded ${
              distType === 'uniform' ? 'bg-blue-500' :
              distType === 'normal' ? 'bg-green-500' :
              distType === 'exponential' ? 'bg-orange-500' :
              'bg-purple-500'
            }`}></div>
            <span className="text-slate-700">PDF鏇茬嚎</span>
          </div>
          {(distType === 'normal' || distType === 'uniform') && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-red-500 border-dashed border-2 border-red-500"></div>
              <span className="text-slate-700">鏈熸湜 E(X)</span>
            </div>
          )}
        </div>
      </div>

      {/* 缁熻閲?*/}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-3">
          <div className="text-xs text-blue-600 font-medium mb-1">鏈熸湜 E(X)</div>
          <div className="text-2xl font-bold text-blue-700">{stats.expectation.toFixed(3)}</div>
        </div>
        <div className="bg-green-50 border-l-4 border-green-500 rounded-r-lg p-3">
          <div className="text-xs text-green-600 font-medium mb-1">鏂瑰樊 Var(X)</div>
          <div className="text-2xl font-bold text-green-700">{stats.variance.toFixed(3)}</div>
        </div>
      </div>

      {/* 鍒嗗竷璇存槑 */}
      <div className="bg-slate-50 rounded-xl p-4">
        {distType === 'uniform' && (
          <div>
            <h4 className="font-bold text-slate-800 mb-2">馃搳 杩炵画鍧囧寑鍒嗗竷</h4>
            <div className="font-mono text-xs bg-white p-3 rounded mb-2">
              f(x) = 1/(b-a) for a 鈮?x 鈮?b, 0 otherwise
            </div>
            <p className="text-sm text-slate-600 mb-2">
              鍦ㄥ尯闂碵{a.toFixed(1)}, {b.toFixed(1)}]涓婏紝姒傜巼瀵嗗害鎭掑畾涓簕(1/(b-a)).toFixed(3)}
            </p>
            <p className="text-xs text-slate-500">
              鈥?E(X) = (a+b)/2, Var(X) = (b-a)虏/12
            </p>
          </div>
        )}
        
        {distType === 'normal' && (
          <div>
            <h4 className="font-bold text-slate-800 mb-2">馃搱 姝ｆ€佸垎甯?(楂樻柉鍒嗗竷)</h4>
            <div className="font-mono text-xs bg-white p-3 rounded mb-2">
              f(x) = (1/蟽鈭?2蟺)) exp(-(x-渭)虏/(2蟽虏))
            </div>
            <p className="text-sm text-slate-600 mb-2">
              渭={mu.toFixed(1)}鎺у埗涓績浣嶇疆锛屜?{sigma.toFixed(1)}鎺у埗鍒嗘暎绋嬪害
            </p>
            <p className="text-xs text-slate-500">
              鈥?鏈€閲嶈鐨勮繛缁垎甯冿紝涓績鏋侀檺瀹氱悊鐨勬牳蹇?
              <br/>鈥?绾?8%鏁版嵁钀藉湪渭卤蟽鑼冨洿鍐咃紝95%鍦ㄎ悸?蟽鑼冨洿鍐?
            </p>
          </div>
        )}
        
        {distType === 'exponential' && (
          <div>
            <h4 className="font-bold text-slate-800 mb-2">鈿?鎸囨暟鍒嗗竷</h4>
            <div className="font-mono text-xs bg-white p-3 rounded mb-2">
              f(x) = 位e<sup>-位x</sup> for x 鈮?0
            </div>
            <p className="text-sm text-slate-600 mb-2">
              位={lambda.toFixed(2)}鏄€熺巼鍙傛暟锛屾弿杩颁簨浠跺彂鐢熺殑蹇參
            </p>
            <p className="text-xs text-slate-500">
              鈥?E(X) = 1/位, Var(X) = 1/位虏
              <br/>鈥?甯哥敤浜庯細绛夊緟鏃堕棿銆佸鍛藉垎鏋愩€佹硦鏉捐繃绋嬫椂闂撮棿闅?
              <br/>鈥?鏃犺蹇嗘€э細P(X{'>'}s+t | X{'>'}s) = P(X{'>'}t)
            </p>
          </div>
        )}
        
        {distType === 'beta' && (
          <div>
            <h4 className="font-bold text-slate-800 mb-2">馃帹 Beta鍒嗗竷</h4>
            <div className="font-mono text-xs bg-white p-3 rounded mb-2">
              f(x) = x<sup>伪-1</sup>(1-x)<sup>尾-1</sup> / B(伪,尾)
            </div>
            <p className="text-sm text-slate-600 mb-2">
              瀹氫箟鍦╗0,1]涓婏紝伪={alpha.toFixed(1)}, 尾={beta.toFixed(1)}鎺у埗褰㈢姸
            </p>
            <p className="text-xs text-slate-500">
              鈥?伪=尾=1: 鍧囧寑鍒嗗竷
              <br/>鈥?伪{'<'}1, 尾{'<'}1: U褰?
              <br/>鈥?伪{'>'}1, 尾{'>'}1: 鍗曞嘲褰?
              <br/>鈥?甯哥敤浜庯細璐濆彾鏂帹鏂腑鐨勫厛楠屽垎甯冦€佹鐜囩殑姒傜巼寤烘ā
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function betaFunction(alpha: number, beta: number): number {
  return (gamma(alpha) * gamma(beta)) / gamma(alpha + beta);
}

function gamma(z: number): number {
  if (z < 0.5) {
    return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
  }
  z -= 1;
  const g = 7;
  const coef = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7
  ];
  let x = coef[0];
  for (let i = 1; i < g + 2; i++) {
    x += coef[i] / (z + i);
  }
  const t = z + g + 0.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
}
