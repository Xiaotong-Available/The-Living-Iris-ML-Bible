'use client';
import React, { useState, useMemo } from 'react';

export default function StatisticalDescriptorsPlay() {
  const [sampleSize, setSampleSize] = useState(50);
  const [distribution, setDistribution] = useState<'normal' | 'uniform' | 'bimodal'>('normal');

  const data = useMemo(() => {
    const result = [];
    for (let i = 0; i < sampleSize; i++) {
      let value;
      if (distribution === 'normal') {
        // Box-Muller transform for normal distribution
        const u1 = Math.random();
        const u2 = Math.random();
        value = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) * 2 + 10;
      } else if (distribution === 'uniform') {
        value = Math.random() * 15 + 2.5;
      } else {
        // Bimodal
        value = Math.random() < 0.5 
          ? Math.random() * 4 + 5 
          : Math.random() * 4 + 13;
      }
      result.push(value);
    }
    return result;
  }, [sampleSize, distribution]);

  const mean = useMemo(() => {
    return data.reduce((sum, val) => sum + val, 0) / data.length;
  }, [data]);

  const variance = useMemo(() => {
    const squaredDiffs = data.map(val => Math.pow(val - mean, 2));
    return squaredDiffs.reduce((sum, val) => sum + val, 0) / (data.length - 1);
  }, [data, mean]);

  const stdDev = useMemo(() => Math.sqrt(variance), [variance]);

  const min = useMemo(() => Math.min(...data), [data]);
  const max = useMemo(() => Math.max(...data), [data]);

  // Create histogram
  const bins = 20;
  const binWidth = (max - min) / bins;
  const histogram = useMemo(() => {
    const hist = new Array(bins).fill(0);
    data.forEach(val => {
      const binIndex = Math.min(Math.floor((val - min) / binWidth), bins - 1);
      hist[binIndex]++;
    });
    return hist;
  }, [data, min, max, bins, binWidth]);

  const maxCount = Math.max(...histogram);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃搳 缁熻鎻忚堪閲忔紨绀?
        </h3>
        <p className="text-sm text-slate-600">
          鐩磋鐞嗚В鍧囧€笺€佹柟宸€佹爣鍑嗗樊绛夌粺璁￠噺
        </p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 block mb-2">
            鏍锋湰鏁伴噺 n
          </label>
          <input
            type="range"
            min="20"
            max="200"
            value={sampleSize}
            onChange={(e) => setSampleSize(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded"
          />
          <div className="text-center mt-2 text-lg font-bold text-slate-700">
            n = {sampleSize}
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 block mb-2">
            鏁版嵁鍒嗗竷绫诲瀷
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { key: 'normal', label: '姝ｆ€? },
              { key: 'uniform', label: '鍧囧寑' },
              { key: 'bimodal', label: '鍙屽嘲' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setDistribution(key as any)}
                className={`py-2 px-3 rounded text-sm font-medium transition-all ${
                  distribution === key
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 鐩存柟鍥?*/}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-6">
        <h4 className="font-bold text-blue-800 mb-4">鏁版嵁鍒嗗竷鐩存柟鍥?/h4>
        <div className="relative" style={{ height: '200px' }}>
          <svg width="100%" height="100%" viewBox="0 0 600 200" preserveAspectRatio="none">
            {/* Histogram bars */}
            {histogram.map((count, i) => {
              const barHeight = (count / maxCount) * 180;
              const x = (i / bins) * 600;
              const barWidth = 600 / bins;
              return (
                <rect
                  key={i}
                  x={x}
                  y={200 - barHeight}
                  width={barWidth - 2}
                  height={barHeight}
                  fill="#3b82f6"
                  opacity="0.7"
                />
              );
            })}
            
            {/* Mean line */}
            <line
              x1={(mean - min) / (max - min) * 600}
              y1="0"
              x2={(mean - min) / (max - min) * 600}
              y2="200"
              stroke="#ef4444"
              strokeWidth="3"
              strokeDasharray="5,5"
            />
            
            {/* Standard deviation range */}
            <rect
              x={Math.max(0, (mean - stdDev - min) / (max - min) * 600)}
              y="0"
              width={Math.min(600, (2 * stdDev) / (max - min) * 600)}
              height="200"
              fill="#10b981"
              opacity="0.1"
            />
          </svg>
        </div>
        
        <div className="flex items-center justify-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-slate-700">鏁版嵁鍒嗗竷</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-red-500 border-dashed border-2 border-red-500"></div>
            <span className="text-slate-700">鍧囧€?渭</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 opacity-20 rounded"></div>
            <span className="text-slate-700">卤1蟽 鍖洪棿</span>
          </div>
        </div>
      </div>

      {/* 缁熻閲忓崱鐗?*/}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-3">
          <div className="text-xs text-blue-600 font-medium mb-1">鏍锋湰鍧囧€?/div>
          <div className="text-xl font-bold text-blue-700">{mean.toFixed(2)}</div>
          <div className="text-xs text-slate-600 mt-1">渭虅 = 危x岬?n</div>
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 rounded-r-lg p-3">
          <div className="text-xs text-green-600 font-medium mb-1">鏍锋湰鏂瑰樊</div>
          <div className="text-xl font-bold text-green-700">{variance.toFixed(2)}</div>
          <div className="text-xs text-slate-600 mt-1">蟽虏 = 危(x岬?渭)虏/(n-1)</div>
        </div>

        <div className="bg-purple-50 border-l-4 border-purple-500 rounded-r-lg p-3">
          <div className="text-xs text-purple-600 font-medium mb-1">鏍囧噯宸?/div>
          <div className="text-xl font-bold text-purple-700">{stdDev.toFixed(2)}</div>
          <div className="text-xs text-slate-600 mt-1">蟽 = 鈭毾兟?/div>
        </div>

        <div className="bg-orange-50 border-l-4 border-orange-500 rounded-r-lg p-3">
          <div className="text-xs text-orange-600 font-medium mb-1">鏈€灏忓€?/div>
          <div className="text-xl font-bold text-orange-700">{min.toFixed(2)}</div>
          <div className="text-xs text-slate-600 mt-1">min(X)</div>
        </div>

        <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-3">
          <div className="text-xs text-red-600 font-medium mb-1">鏈€澶у€?/div>
          <div className="text-xl font-bold text-red-700">{max.toFixed(2)}</div>
          <div className="text-xs text-slate-600 mt-1">max(X)</div>
        </div>
      </div>

      {/* 鍏紡璇存槑 */}
      <div className="bg-slate-50 rounded-xl p-4">
        <h4 className="font-bold text-slate-800 mb-3">馃搻 缁熻閲忓叕寮?/h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white rounded-lg p-3">
            <div className="font-bold text-blue-700 mb-2">鏍锋湰鍧囧€?(Mean)</div>
            <div className="font-mono text-xs bg-slate-50 p-2 rounded mb-2">
              渭虅 = (1/n) 危x岬?
            </div>
            <p className="text-slate-600">鏁版嵁鐨勪腑蹇冧綅缃紝鎵€鏈夊€肩殑骞冲潎</p>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-bold text-green-700 mb-2">鏍锋湰鏂瑰樊 (Variance)</div>
            <div className="font-mono text-xs bg-slate-50 p-2 rounded mb-2">
              蟽虏 = [1/(n-1)] 危(x岬?- 渭虅)虏
            </div>
            <p className="text-slate-600">鏁版嵁鐨勭鏁ｇ▼搴︼紝鍋忕鍧囧€肩殑骞虫柟骞冲潎</p>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-bold text-purple-700 mb-2">鏍囧噯宸?(Std Dev)</div>
            <div className="font-mono text-xs bg-slate-50 p-2 rounded mb-2">
              蟽 = 鈭毾兟?
            </div>
            <p className="text-slate-600">涓庡師濮嬫暟鎹悓閲忕翰鐨勭鏁ｅ害搴﹂噺</p>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-bold text-orange-700 mb-2">涓轰粈涔堥櫎浠?n-1锛?/div>
            <p className="text-slate-600 text-xs">
              <strong>鏃犲亸浼拌</strong>锛氫娇鐢?n-1锛堣礉濉炲皵淇锛夊緱鍒版€讳綋鏂瑰樊鐨勬棤鍋忎及璁?
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>瑙傚療瑕佺偣</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>绾㈣壊铏氱嚎鏍囪鍧囧€间綅缃紝鏄暟鎹殑"涓績"</li>
          <li>缁胯壊鍖哄煙鏄?卤1蟽 鑼冨洿锛岀害68%鐨勬暟鎹惤鍦ㄦ鍖洪棿锛堟鎬佸垎甯冿級</li>
          <li>鏍囧噯宸秺澶э紝鏁版嵁瓒婂垎鏁ｏ紱鏍囧噯宸秺灏忥紝鏁版嵁瓒婇泦涓?/li>
          <li>鍒囨崲涓嶅悓鍒嗗竷绫诲瀷瑙傚療缁熻閲忕殑鍙樺寲</li>
        </ul>
      </div>
    </div>
  );
}
