'use client';
import React, { useState, useMemo } from 'react';

export default function CovarianceCorrelationPlay() {
  const [correlation, setCorrelation] = useState(0.7);
  const [n, setN] = useState(60);

  const data = useMemo(() => {
    const points = [];
    for (let i = 0; i < n; i++) {
      // Generate correlated data
      const x = Math.random() * 10;
      const noise = (Math.random() - 0.5) * 3;
      const y = 5 + correlation * (x - 5) + noise;
      points.push({ x, y });
    }
    return points;
  }, [n, correlation]);

  const meanX = useMemo(() => {
    return data.reduce((sum, p) => sum + p.x, 0) / n;
  }, [data, n]);

  const meanY = useMemo(() => {
    return data.reduce((sum, p) => sum + p.y, 0) / n;
  }, [data, n]);

  const varX = useMemo(() => {
    return data.reduce((sum, p) => sum + Math.pow(p.x - meanX, 2), 0) / (n - 1);
  }, [data, meanX, n]);

  const varY = useMemo(() => {
    return data.reduce((sum, p) => sum + Math.pow(p.y - meanY, 2), 0) / (n - 1);
  }, [data, meanY, n]);

  const covariance = useMemo(() => {
    return data.reduce((sum, p) => sum + (p.x - meanX) * (p.y - meanY), 0) / (n - 1);
  }, [data, meanX, meanY, n]);

  const correlationCoef = useMemo(() => {
    return covariance / (Math.sqrt(varX) * Math.sqrt(varY));
  }, [covariance, varX, varY]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃敆 鍗忔柟宸笌鐩稿叧绯绘暟
        </h3>
        <p className="text-sm text-slate-600">
          鐞嗚В涓や釜鍙橀噺涔嬮棿鐨勭嚎鎬у叧绯?
        </p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 block mb-2">
            鐩爣鐩稿叧鎬?蟻
          </label>
          <input
            type="range"
            min="-1"
            max="1"
            step="0.1"
            value={correlation}
            onChange={(e) => setCorrelation(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded"
          />
          <div className="text-center mt-2 text-lg font-bold text-slate-700">
            蟻 = {correlation.toFixed(1)}
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 block mb-2">
            鏍锋湰鏁伴噺 n
          </label>
          <input
            type="range"
            min="20"
            max="100"
            value={n}
            onChange={(e) => setN(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded"
          />
          <div className="text-center mt-2 text-lg font-bold text-slate-700">
            n = {n}
          </div>
        </div>
      </div>

      {/* 鏁ｇ偣鍥?*/}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
        <h4 className="font-bold text-purple-800 mb-4">浜屽厓鏁版嵁鏁ｇ偣鍥?/h4>
        <svg width="100%" height="400" viewBox="0 0 500 400" className="bg-white rounded-lg">
          {/* Grid */}
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="500" height="400" fill="url(#grid)" />
          
          {/* Axes */}
          <line x1="50" y1="350" x2="450" y2="350" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="350" stroke="#475569" strokeWidth="2" />
          
          {/* Mean lines */}
          <line 
            x1={50 + meanX * 40} 
            y1="50" 
            x2={50 + meanX * 40} 
            y2="350" 
            stroke="#ef4444" 
            strokeWidth="2" 
            strokeDasharray="5,5"
            opacity="0.5"
          />
          <line 
            x1="50" 
            y1={350 - meanY * 30} 
            x2="450" 
            y2={350 - meanY * 30} 
            stroke="#3b82f6" 
            strokeWidth="2" 
            strokeDasharray="5,5"
            opacity="0.5"
          />
          
          {/* Data points */}
          {data.map((point, i) => (
            <circle
              key={i}
              cx={50 + point.x * 40}
              cy={350 - point.y * 30}
              r="4"
              fill={correlationCoef > 0 ? '#10b981' : correlationCoef < 0 ? '#ef4444' : '#6b7280'}
              opacity="0.7"
            />
          ))}
          
          {/* Labels */}
          <text x="250" y="390" textAnchor="middle" className="text-xs fill-slate-600 font-medium">X</text>
          <text x="20" y="200" textAnchor="middle" className="text-xs fill-slate-600 font-medium">Y</text>
        </svg>

        <div className="flex items-center justify-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 opacity-50 rounded"></div>
            <span className="text-slate-700">X鍧囧€?/span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 opacity-50 rounded"></div>
            <span className="text-slate-700">Y鍧囧€?/span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded ${correlationCoef > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-slate-700">鏁版嵁鐐?/span>
          </div>
        </div>
      </div>

      {/* 缁熻閲?*/}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-3">
          <div className="text-xs text-blue-600 font-medium mb-1">X鏂瑰樊</div>
          <div className="text-lg font-bold text-blue-700">{varX.toFixed(2)}</div>
          <div className="text-xs text-slate-600 mt-1">var(X)</div>
        </div>

        <div className="bg-purple-50 border-l-4 border-purple-500 rounded-r-lg p-3">
          <div className="text-xs text-purple-600 font-medium mb-1">Y鏂瑰樊</div>
          <div className="text-lg font-bold text-purple-700">{varY.toFixed(2)}</div>
          <div className="text-xs text-slate-600 mt-1">var(Y)</div>
        </div>

        <div className="bg-orange-50 border-l-4 border-orange-500 rounded-r-lg p-3">
          <div className="text-xs text-orange-600 font-medium mb-1">鍗忔柟宸?/div>
          <div className="text-lg font-bold text-orange-700">{covariance.toFixed(2)}</div>
          <div className="text-xs text-slate-600 mt-1">cov(X,Y)</div>
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 rounded-r-lg p-3">
          <div className="text-xs text-green-600 font-medium mb-1">鐩稿叧绯绘暟</div>
          <div className="text-lg font-bold text-green-700">{correlationCoef.toFixed(3)}</div>
          <div className="text-xs text-slate-600 mt-1">蟻(X,Y)</div>
        </div>
      </div>

      {/* 鍏紡涓庤В閲?*/}
      <div className="bg-slate-50 rounded-xl p-4">
        <h4 className="font-bold text-slate-800 mb-3">馃搻 鍏紡涓庡惈涔?/h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white rounded-lg p-3">
            <div className="font-bold text-orange-700 mb-2">鍗忔柟宸?Covariance</div>
            <div className="font-mono text-xs bg-slate-50 p-2 rounded mb-2">
              cov(X,Y) = [1/(n-1)] 危(x岬?渭鈧?(y岬?渭岬?
            </div>
            <ul className="text-slate-600 space-y-1 text-xs">
              <li>鈥?<strong>姝ｅ崗鏂瑰樊</strong>: X鈫?鏃?Y鈫?/li>
              <li>鈥?<strong>璐熷崗鏂瑰樊</strong>: X鈫?鏃?Y鈫?/li>
              <li>鈥?<strong>闆跺崗鏂瑰樊</strong>: 鏃犵嚎鎬у叧绯?/li>
              <li>鈥?鍗曚綅锛歑鍗曚綅 脳 Y鍗曚綅</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-bold text-green-700 mb-2">鐩稿叧绯绘暟 Correlation</div>
            <div className="font-mono text-xs bg-slate-50 p-2 rounded mb-2">
              蟻(X,Y) = cov(X,Y) / (蟽鈧?脳 蟽岬?
            </div>
            <ul className="text-slate-600 space-y-1 text-xs">
              <li>鈥?<strong>鍙栧€艰寖鍥?/strong>: -1 鈮?蟻 鈮?1</li>
              <li>鈥?<strong>蟻 = 1</strong>: 瀹屽叏姝ｇ浉鍏?/li>
              <li>鈥?<strong>蟻 = -1</strong>: 瀹屽叏璐熺浉鍏?/li>
              <li>鈥?<strong>蟻 = 0</strong>: 鏃犵嚎鎬х浉鍏?/li>
              <li>鈥?鏃犻噺绾诧紙鏍囧噯鍖栫殑鍗忔柟宸級</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded-r-lg">
          <p className="text-sm text-slate-700">
            <strong className="text-yellow-700">鈿狅笍 閲嶈鍖哄埆</strong>锛?
            鍗忔柟宸彈鍙橀噺閲忕翰褰卞搷锛岀浉鍏崇郴鏁版秷闄や簡閲忕翰褰卞搷锛屾洿閫傚悎姣旇緝涓嶅悓鍙橀噺瀵逛箣闂寸殑鐩稿叧鎬у己搴︺€?
          </p>
        </div>
      </div>

      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>浜や簰鎻愮ず</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>鎷栧姩鐩稿叧鎬ф粦鍧楄瀵熸暎鐐瑰浘褰㈡€佸彉鍖?/li>
          <li>蟻 > 0: 姝ｇ浉鍏筹紙鍙充笂鍊炬枩锛夛紝蟻 < 0: 璐熺浉鍏筹紙鍙充笅鍊炬枩锛?/li>
          <li>|蟻| 瓒婃帴杩?锛岀偣瓒婃帴杩戜竴鏉＄洿绾?/li>
          <li>绾㈣壊铏氱嚎鍜岃摑鑹茶櫄绾垮垎鍒爣璁癤鍜孻鐨勫潎鍊?/li>
        </ul>
      </div>
    </div>
  );
}
