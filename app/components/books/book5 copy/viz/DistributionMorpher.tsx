'use client';
import React, { useState, useMemo } from 'react';

export default function DistributionMorpher() {
  const [mean, setMean] = useState(50);
  const [std, setStd] = useState(15);
  const [skewness, setSkewness] = useState(0);
  const [kurtosis, setKurtosis] = useState(3);
  const [showFormulas, setShowFormulas] = useState(false);

  const distributionData = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    const numPoints = 200;
    
    for (let i = 0; i < numPoints; i++) {
      const x = (i / numPoints) * 100;
      const z = (x - mean) / (std || 1);
      
      let y = Math.exp(-0.5 * z * z) / (std * Math.sqrt(2 * Math.PI));
      
      if (skewness !== 0) {
        const skewFactor = 1 + skewness * z;
        y *= Math.max(0, skewFactor);
      }
      
      if (kurtosis !== 3) {
        const kurtFactor = Math.pow(1 + (kurtosis - 3) * 0.1 * z * z, 0.5);
        y *= kurtFactor;
      }
      
      points.push({ x, y: y * 2000 });
    }
    
    const maxY = Math.max(...points.map(p => p.y));
    return points.map(p => ({ ...p, y: (p.y / maxY) * 100 }));
  }, [mean, std, skewness, kurtosis]);

  const svgPath = useMemo(() => {
    if (distributionData.length === 0) return '';
    
    const scaledPoints = distributionData.map(p => ({
      x: p.x * 6,
      y: 300 - p.y * 2.5,
    }));
    
    let path = `M ${scaledPoints[0].x} 300`;
    scaledPoints.forEach(p => {
      path += ` L ${p.x} ${p.y}`;
    });
    path += ` L ${scaledPoints[scaledPoints.length - 1].x} 300 Z`;
    
    return path;
  }, [distributionData]);

  const getDistributionType = () => {
    if (Math.abs(skewness) < 0.3 && Math.abs(kurtosis - 3) < 0.5) {
      return { type: '姝ｆ€佸垎甯?, color: 'text-green-600', emoji: '鉁? };
    }
    if (skewness > 0.5) {
      return { type: '姝ｅ亸鎬?, color: 'text-orange-600', emoji: '鈫楋笍' };
    }
    if (skewness < -0.5) {
      return { type: '璐熷亸鎬?, color: 'text-blue-600', emoji: '鈫欙笍' };
    }
    if (kurtosis > 4) {
      return { type: '楂樺嘲鎬?, color: 'text-purple-600', emoji: '鉀帮笍' };
    }
    if (kurtosis < 2) {
      return { type: '浣庡嘲鎬?, color: 'text-teal-600', emoji: '馃彅锔? };
    }
    return { type: '杩戜技姝ｆ€?, color: 'text-slate-600', emoji: '馃搳' };
  };

  const distType = getDistributionType();

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <span className="text-3xl">馃帹</span>
            鍒嗗竷鍙樺舰鍣?Distribution Morpher
          </h3>
          <p className="text-slate-600 mt-2">璋冭妭鍙傛暟,瀹炴椂瑙傚療鍒嗗竷褰㈡€佺殑鍙樺寲</p>
        </div>
        <button
          onClick={() => setShowFormulas(!showFormulas)}
          className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors"
        >
          {showFormulas ? '闅愯棌' : '鏄剧ず'} 鍏紡
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* 鍙鍖栧尯鍩?*/}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-slate-700">鍒嗗竷鏇茬嚎</h4>
            <div className={`${distType.color} font-bold flex items-center gap-2`}>
              <span>{distType.emoji}</span>
              {distType.type}
            </div>
          </div>
          
          <svg width="600" height="300" className="w-full">
            {/* 缃戞牸绾?*/}
            <g className="opacity-20">
              {[0, 25, 50, 75, 100].map(x => (
                <line
                  key={`v-${x}`}
                  x1={x * 6}
                  y1={0}
                  x2={x * 6}
                  y2={300}
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
              ))}
              {[0, 100, 200, 300].map(y => (
                <line
                  key={`h-${y}`}
                  x1={0}
                  y1={y}
                  x2={600}
                  y2={y}
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
              ))}
            </g>

            {/* X杞?*/}
            <line x1={0} y1={300} x2={600} y2={300} stroke="#1e293b" strokeWidth="2" />
            {/* Y杞?*/}
            <line x1={0} y1={0} x2={0} y2={300} stroke="#1e293b" strokeWidth="2" />

            {/* 鍧囧€肩嚎 */}
            <line
              x1={mean * 6}
              y1={0}
              x2={mean * 6}
              y2={300}
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
            <text x={mean * 6 + 5} y={20} fill="#3b82f6" fontSize="12" fontWeight="bold">
              渭 = {mean}
            </text>

            {/* 鏍囧噯宸尯鍩?*/}
            <rect
              x={(mean - std) * 6}
              y={0}
              width={std * 2 * 6}
              height={300}
              fill="#8b5cf6"
              opacity="0.1"
            />
            <text
              x={(mean - std) * 6 + 5}
              y={290}
              fill="#8b5cf6"
              fontSize="10"
              fontWeight="bold"
            >
              渭-蟽
            </text>
            <text
              x={(mean + std) * 6 - 25}
              y={290}
              fill="#8b5cf6"
              fontSize="10"
              fontWeight="bold"
            >
              渭+蟽
            </text>

            {/* 鍒嗗竷鏇茬嚎 */}
            <path
              d={svgPath}
              fill="url(#gradient)"
              stroke="#8b5cf6"
              strokeWidth="3"
            />

            {/* 娓愬彉瀹氫箟 */}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#c084fc" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* X杞存爣绛?*/}
            {[0, 25, 50, 75, 100].map(x => (
              <text key={x} x={x * 6} y={320} fill="#64748b" fontSize="10" textAnchor="middle">
                {x}
              </text>
            ))}
          </svg>
        </div>

        {/* 鍙傛暟鎺у埗鍖哄煙 */}
        <div className="space-y-6">
          <h4 className="font-bold text-slate-700">鍙傛暟鎺у埗闈㈡澘</h4>

          {/* 鍧囧€兼粦鍧?*/}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <span className="text-lg">馃搷</span>
                鍧囧€?(渭) - 浣嶇疆鍙傛暟
              </label>
              <span className="text-lg font-bold text-blue-600">{mean}</span>
            </div>
            <input
              type="range"
              min="20"
              max="80"
              value={mean}
              onChange={(e) => setMean(Number(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer slider-thumb-blue"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>鍚戝乏绉诲姩</span>
              <span>鍚戝彸绉诲姩</span>
            </div>
          </div>

          {/* 鏍囧噯宸粦鍧?*/}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <span className="text-lg">馃搹</span>
                鏍囧噯宸?(蟽) - 灏哄害鍙傛暟
              </label>
              <span className="text-lg font-bold text-purple-600">{std}</span>
            </div>
            <input
              type="range"
              min="5"
              max="25"
              value={std}
              onChange={(e) => setStd(Number(e.target.value))}
              className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer slider-thumb-purple"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>鏇撮泦涓?/span>
              <span>鏇村垎鏁?/span>
            </div>
          </div>

          {/* 鍋忓害婊戝潡 */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <span className="text-lg">鈫楋笍</span>
                鍋忓害 (S) - 瀵圭О鎬у弬鏁?
              </label>
              <span className="text-lg font-bold text-orange-600">{skewness.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.1"
              value={skewness}
              onChange={(e) => setSkewness(Number(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer slider-thumb-orange"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>璐熷亸(宸﹀亸)</span>
              <span>瀵圭О</span>
              <span>姝ｅ亸(鍙冲亸)</span>
            </div>
          </div>

          {/* 宄板害婊戝潡 */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <span className="text-lg">鉀帮笍</span>
                宄板害 (K) - 灏鹃儴鍙傛暟
              </label>
              <span className="text-lg font-bold text-teal-600">{kurtosis.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="0.1"
              value={kurtosis}
              onChange={(e) => setKurtosis(Number(e.target.value))}
              className="w-full h-2 bg-teal-200 rounded-lg appearance-none cursor-pointer slider-thumb-teal"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>浣庡嘲鎬?/span>
              <span>姝ｆ€?3)</span>
              <span>楂樺嘲鎬?/span>
            </div>
          </div>

          {/* 鍏紡灞曠ず */}
          {showFormulas && (
            <div className="bg-slate-800 rounded-lg p-4 space-y-3 text-white">
              <div>
                <div className="text-xs text-slate-400 mb-1">鍧囧€?Mean</div>
                <div className="font-mono text-sm">渭 = (1/n) 危x岬?/div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">鏍囧噯宸?Standard Deviation</div>
                <div className="font-mono text-sm">蟽 = 鈭歔(1/n) 危(x岬?渭)虏]</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">鍋忓害 Skewness</div>
                <div className="font-mono text-sm">S = [1/n 危(x岬?渭)鲁] / 蟽鲁</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">宄板害 Kurtosis</div>
                <div className="font-mono text-sm">K = [1/n 危(x岬?渭)鈦碷 / 蟽鈦?/div>
              </div>
            </div>
          )}

          {/* 閲嶇疆鎸夐挳 */}
          <button
            onClick={() => {
              setMean(50);
              setStd(15);
              setSkewness(0);
              setKurtosis(3);
            }}
            className="w-full px-4 py-3 bg-slate-500 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
          >
            鈫?閲嶇疆涓烘爣鍑嗘鎬佸垎甯?
          </button>
        </div>
      </div>

      {/* 搴曢儴璇存槑 */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-l-4 border-blue-500">
          <div className="flex items-start gap-2">
            <span className="text-xl">馃幆</span>
            <div>
              <div className="font-bold text-blue-800 mb-1">鍙傛暟鐨勫嚑浣曟剰涔?/div>
              <ul className="text-blue-900 text-sm space-y-1">
                <li>鈥?<strong>鍧囧€嘉?/strong>: 鏇茬嚎鐨勪腑蹇冧綅缃?宸﹀彸骞崇Щ)</li>
                <li>鈥?<strong>鏍囧噯宸?/strong>: 鏇茬嚎鐨勫绐勭▼搴?鑳栫槮)</li>
                <li>鈥?<strong>鍋忓害S</strong>: 鏇茬嚎鐨勫€炬枩鏂瑰悜(瀵圭О鎬?</li>
                <li>鈥?<strong>宄板害K</strong>: 鏇茬嚎鐨勫皷閿愮▼搴?灏鹃儴鍘氳杽)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
          <div className="flex items-start gap-2">
            <span className="text-xl">馃挕</span>
            <div>
              <div className="font-bold text-purple-800 mb-1">瀹炶返鎺㈢储</div>
              <ul className="text-purple-900 text-sm space-y-1">
                <li>鈥?灏濊瘯灏嗗亸搴﹁皟鍒?2,瑙傚療"闀垮熬"鐜拌薄</li>
                <li>鈥?灏嗗嘲搴﹁皟鍒?,鐪?鑲ュ熬"鍒嗗竷</li>
                <li>鈥?鏍囧噯宸秺灏?68%鏁版嵁瓒婇泦涓湪渭卤蟽</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider-thumb-blue::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #3b82f6;
          cursor: pointer;
          border-radius: 50%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        .slider-thumb-purple::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #8b5cf6;
          cursor: pointer;
          border-radius: 50%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        .slider-thumb-orange::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #f97316;
          cursor: pointer;
          border-radius: 50%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        .slider-thumb-teal::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #14b8a6;
          cursor: pointer;
          border-radius: 50%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}
