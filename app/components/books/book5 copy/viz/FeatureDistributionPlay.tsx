'use client';
import React, { useState, useMemo } from 'react';

export default function FeatureDistributionPlay() {
  const [showPCA, setShowPCA] = useState(false);
  const [nSamples, setNSamples] = useState(50);

  // 鐢熸垚鍘熷鏁版嵁锛?涓浉鍏崇壒寰侊級
  const originalData = useMemo(() => {
    const data: number[][] = [[], [], [], []];
    
    for (let i = 0; i < nSamples; i++) {
      const base = (Math.random() - 0.5) * 10;
      data[0].push(base + (Math.random() - 0.5) * 2);
      data[1].push(base * 0.8 + (Math.random() - 0.5) * 2);
      data[2].push(base * 0.6 + (Math.random() - 0.5) * 2.5);
      data[3].push(base * 0.4 + (Math.random() - 0.5) * 3);
    }
    
    return data;
  }, [nSamples]);

  // 璁＄畻PCA鍙樻崲鍚庣殑鏁版嵁
  const pcaData = useMemo(() => {
    // 绠€鍖栫殑PCA锛氳繖閲屼娇鐢ㄦā鎷熺殑涓绘垚鍒嗗彉鎹?
    const data: number[][] = [[], [], [], []];
    
    for (let i = 0; i < nSamples; i++) {
      // PC1: 鏈€澶ф柟宸柟鍚?
      const pc1 = originalData[0][i] * 0.5 + originalData[1][i] * 0.5 + 
                  originalData[2][i] * 0.4 + originalData[3][i] * 0.3;
      data[0].push(pc1);
      
      // PC2: 娆″ぇ鏂瑰樊鏂瑰悜
      const pc2 = originalData[0][i] * 0.4 - originalData[1][i] * 0.3 + 
                  originalData[2][i] * 0.2 - originalData[3][i] * 0.1;
      data[1].push(pc2);
      
      // PC3: 鏇村皬鏂瑰樊
      const pc3 = (Math.random() - 0.5) * 2;
      data[2].push(pc3);
      
      // PC4: 鏈€灏忔柟宸?
      const pc4 = (Math.random() - 0.5) * 1;
      data[3].push(pc4);
    }
    
    return data;
  }, [originalData, nSamples]);

  const currentData = showPCA ? pcaData : originalData;

  // 璁＄畻姣忎釜鐗瑰緛鐨勭粺璁￠噺
  const stats = useMemo(() => {
    return currentData.map((feature, idx) => {
      const mean = feature.reduce((sum, val) => sum + val, 0) / feature.length;
      const variance = feature.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / (feature.length - 1);
      const std = Math.sqrt(variance);
      const min = Math.min(...feature);
      const max = Math.max(...feature);
      
      return { idx, mean, variance, std, min, max };
    });
  }, [currentData]);

  // 鐢熸垚鐩存柟鍥炬暟鎹?
  const getHistogram = (data: number[], bins: number = 15) => {
    const min = Math.min(...data);
    const max = Math.max(...data);
    const binWidth = (max - min) / bins;
    const histogram = Array(bins).fill(0);
    
    data.forEach(val => {
      const binIdx = Math.min(Math.floor((val - min) / binWidth), bins - 1);
      histogram[binIdx]++;
    });
    
    return { histogram, min, max, binWidth };
  };

  // SVG閰嶇疆
  const width = 180;
  const height = 150;
  const margin = { top: 20, right: 10, bottom: 30, left: 10 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃搳 鐗瑰緛鍒嗗竷瀵规瘮锛氬師濮?vs PCA
        </h3>
        <p className="text-sm text-slate-600">
          瑙傚療PCA濡備綍閲嶆柊鍒嗛厤鏂瑰樊鍒板悇涓绘垚鍒?
        </p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            鏍锋湰鏁伴噺
          </label>
          <input
            type="range"
            min="30"
            max="100"
            step="10"
            value={nSamples}
            onChange={(e) => setNSamples(parseInt(e.target.value))}
            className="w-full h-2 bg-blue-200 rounded-lg"
          />
          <div className="text-center mt-1 font-bold text-blue-600">n = {nSamples}</div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 flex items-center justify-center">
          <button
            onClick={() => setShowPCA(!showPCA)}
            className={`w-full py-3 rounded-lg font-bold text-lg transition-all ${
              showPCA
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
            }`}
          >
            {showPCA ? '馃幆 PCA鍙樻崲鍚? : '馃搳 鍘熷鐗瑰緛'}
          </button>
        </div>
      </div>

      {/* 缁熻鎽樿 */}
      <div className="mb-4 overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-2 py-2 text-left">鐗瑰緛</th>
              <th className="px-2 py-2 text-right">鍧囧€?渭</th>
              <th className="px-2 py-2 text-right">鏍囧噯宸?蟽</th>
              <th className="px-2 py-2 text-right">鏂瑰樊 蟽虏</th>
              <th className="px-2 py-2 text-right">鑼冨洿</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((stat, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50' : ''}>
                <td className="px-2 py-2 font-medium">
                  {showPCA ? `z${idx + 1} (PC${idx + 1})` : `x${idx + 1}`}
                </td>
                <td className="px-2 py-2 text-right font-mono">{stat.mean.toFixed(2)}</td>
                <td className="px-2 py-2 text-right font-mono font-bold text-blue-600">
                  {stat.std.toFixed(2)}
                </td>
                <td className="px-2 py-2 text-right font-mono">{stat.variance.toFixed(2)}</td>
                <td className="px-2 py-2 text-right font-mono text-xs">
                  [{stat.min.toFixed(1)}, {stat.max.toFixed(1)}]
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 鍒嗗竷鍥?*/}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {currentData.map((featureData, idx) => {
          const { histogram, min, max } = getHistogram(featureData);
          const maxCount = Math.max(...histogram);
          const stat = stats[idx];
          
          return (
            <div key={idx} className="border border-slate-200 rounded-lg p-2 bg-slate-50">
              <div className="text-center mb-1">
                <div className="font-bold text-slate-800 text-sm">
                  {showPCA ? `PC${idx + 1}` : `x${idx + 1}`}
                </div>
                <div className="text-xs text-slate-600">
                  蟽 = {stat.std.toFixed(2)}
                </div>
              </div>
              
              <svg width={width} height={height} className="mx-auto">
                {/* 鐩存柟鍥?*/}
                {histogram.map((count, i) => {
                  const barHeight = (count / maxCount) * plotHeight;
                  const x = margin.left + (i / histogram.length) * plotWidth;
                  const barWidth = plotWidth / histogram.length - 1;
                  
                  return (
                    <rect
                      key={i}
                      x={x}
                      y={margin.top + plotHeight - barHeight}
                      width={barWidth}
                      height={barHeight}
                      fill={showPCA ? (
                        idx === 0 ? '#ef4444' : 
                        idx === 1 ? '#3b82f6' : 
                        idx === 2 ? '#10b981' : '#94a3b8'
                      ) : '#8b5cf6'}
                      opacity={0.7}
                    />
                  );
                })}
                
                {/* 鍧囧€肩嚎 */}
                {Math.abs(stat.mean) < 0.01 && (
                  <line
                    x1={margin.left + plotWidth / 2}
                    y1={margin.top}
                    x2={margin.left + plotWidth / 2}
                    y2={margin.top + plotHeight}
                    stroke="#ef4444"
                    strokeWidth="2"
                    strokeDasharray="3,3"
                  />
                )}
                
                {/* X杞?*/}
                <line
                  x1={margin.left}
                  y1={margin.top + plotHeight}
                  x2={margin.left + plotWidth}
                  y2={margin.top + plotHeight}
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                
                {/* 鏍囩 */}
                <text
                  x={margin.left}
                  y={height - 5}
                  className="text-xs fill-slate-500"
                >
                  {min.toFixed(1)}
                </text>
                <text
                  x={width - margin.right}
                  y={height - 5}
                  textAnchor="end"
                  className="text-xs fill-slate-500"
                >
                  {max.toFixed(1)}
                </text>
              </svg>
            </div>
          );
        })}
      </div>

      {/* 瀵规瘮璇存槑 */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">馃搳 鍘熷鐗瑰緛 X</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?鍚勭壒寰佹爣鍑嗗樊<strong>鐩歌繎</strong></li>
            <li>鈥?鐗瑰緛闂村瓨鍦?strong>鐩稿叧鎬?/strong></li>
            <li>鈥?鏂瑰樊鍒嗗竷杈冧负<strong>鍧囧寑</strong></li>
            <li>鈥?鏃犳硶鐩磋鍒ゆ柇閲嶈鎬?/li>
          </ul>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-bold text-purple-800 mb-2">馃幆 PCA鍙樻崲 Z</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?PC1鏂瑰樊<strong>鏈€澶?/strong>锛堟渶閲嶈锛?/li>
            <li>鈥?PC2-PC4鏂瑰樊<strong>閫掑噺</strong></li>
            <li>鈥?涓绘垚鍒嗛棿<strong>浜掍笉鐩稿叧</strong></li>
            <li>鈥?鏂瑰樊宸紓<strong>鏄捐憲</strong></li>
          </ul>
        </div>
      </div>

      {/* 鍏抽敭鍙戠幇 */}
      <div className={`mt-4 border-l-4 rounded-r-lg p-4 ${
        showPCA 
          ? 'bg-purple-50 border-purple-500' 
          : 'bg-blue-50 border-blue-500'
      }`}>
        <h4 className="font-bold text-slate-800 mb-2">
          {showPCA ? '馃敩 PCA鏁堟灉' : '馃搱 鍘熷鏁版嵁鐗圭偣'}
        </h4>
        <p className="text-sm text-slate-700">
          {showPCA ? (
            <>
              缁忚繃PCA鍙樻崲鍚庯紝鏁版嵁鏂瑰樊琚?strong>閲嶆柊鍒嗛厤</strong>鍒板悇涓富鎴愬垎锛?
              <strong className="text-red-600"> PC1</strong>锛堢孩鑹诧級鎹曡幏鏈€澶氭柟宸紝
              <strong className="text-blue-600"> PC2</strong>锛堣摑鑹诧級娆′箣锛?
              鑰?strong className="text-slate-600"> PC3銆丳C4</strong>锛堢豢鑹层€佺伆鑹诧級鏂瑰樊寰堝皬锛屽彲浠ヨ垗寮冦€?
            </>
          ) : (
            <>
              鍘熷鏁版嵁鐨?涓壒寰佹爣鍑嗗樊杈冧负鎺ヨ繎锛岄毦浠ュ垽鏂摢涓壒寰佹洿閲嶈銆?
              鐗瑰緛涔嬮棿鍙兘瀛樺湪<strong>鍐椾綑</strong>鍜?strong>鐩稿叧鎬?/strong>銆?
            </>
          )}
        </p>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>鏍稿績瑕佺偣</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>PCA灏嗘暟鎹姇褰卞埌鏂板潗鏍囩郴锛屼娇鏂瑰樊<strong>浠庡ぇ鍒板皬</strong>鎺掑垪</li>
          <li>绗竴涓绘垚鍒哖C1瑙ｉ噴<strong>鏈€澶氭柟宸?/strong>锛屾渶涓洪噸瑕?/li>
          <li>鍚庣画涓绘垚鍒嗘柟宸€愭笎鍑忓皬锛屽彲浠?strong>鑸嶅純</strong>瀹炵幇闄嶇淮</li>
          <li>鍒囨崲鎸夐挳瑙傚療鍙樻崲鍓嶅悗鐨勫樊寮?/li>
        </ul>
      </div>
    </div>
  );
}
