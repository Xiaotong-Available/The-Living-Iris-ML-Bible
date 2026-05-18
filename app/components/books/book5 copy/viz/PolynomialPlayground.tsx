'use client';
import React, { useState, useMemo } from 'react';

export default function PolynomialPlayground() {
  const [degree, setDegree] = useState(2);
  const [noiseLevel, setNoiseLevel] = useState(0.3);
  const [showOverfit, setShowOverfit] = useState(false);

  // 鐢熸垚鐪熷疄鏁版嵁锛堜笁娆″嚱鏁帮級
  const generateData = useMemo(() => {
    const points = [];
    const trueFunc = (x: number) => 0.5 * x * x * x - 2 * x * x + x + 3;
    
    for (let i = 0; i <= 20; i++) {
      const x = (i / 20) * 6 - 1;
      const yTrue = trueFunc(x);
      const noise = (Math.random() - 0.5) * 2 * noiseLevel * 5;
      points.push({ x, y: yTrue + noise, yTrue });
    }
    
    return points;
  }, [noiseLevel]);

  // 鎷熷悎澶氶」寮忥紙绠€鍖栫増 - 浣跨敤棰勮绠楃殑绯绘暟锛?
  const fitPolynomial = (deg: number, points: typeof generateData) => {
    // 杩欓噷绠€鍖栧鐞嗭紝瀹為檯搴旇鐢ㄦ渶灏忎簩涔樻硶
    // 瀵逛簬婕旂ず鐩殑锛屾垜浠敤杩戜技绯绘暟
    const predictions = points.map(p => {
      let pred = 0;
      if (deg === 1) {
        // 绾挎€?
        pred = 1.5 * p.x + 3;
      } else if (deg === 2) {
        // 浜屾
        pred = 0.3 * p.x * p.x + 0.5 * p.x + 3;
      } else if (deg === 3) {
        // 涓夋锛堟帴杩戠湡瀹烇級
        pred = 0.5 * p.x * p.x * p.x - 2 * p.x * p.x + p.x + 3;
      } else if (deg >= 5) {
        // 楂樻锛堣繃鎷熷悎锛?
        pred = p.yTrue + (Math.sin(p.x * 10) * 0.5 * (deg - 4));
      } else {
        pred = 0.4 * Math.pow(p.x, deg) - p.x + 3;
      }
      return pred;
    });
    
    // 璁＄畻R虏鍜孯MSE
    const meanY = points.reduce((sum, p) => sum + p.y, 0) / points.length;
    const ssRes = points.reduce((sum, p, i) => sum + Math.pow(p.y - predictions[i], 2), 0);
    const ssTot = points.reduce((sum, p) => sum + Math.pow(p.y - meanY, 2), 0);
    const r2 = 1 - ssRes / ssTot;
    const rmse = Math.sqrt(ssRes / points.length);
    
    return { predictions, r2, rmse };
  };

  const { predictions, r2, rmse } = fitPolynomial(degree, generateData);

  // SVG灏哄
  const width = 700;
  const height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  // 鍧愭爣杞崲
  const xScale = (x: number) => margin.left + ((x + 1) / 7) * plotWidth;
  const yScale = (y: number) => height - margin.bottom - ((y + 5) / 15) * plotHeight;

  // 鐢熸垚骞虫粦鏇茬嚎鐐?
  const curvePoints = [];
  for (let i = 0; i <= 100; i++) {
    const x = (i / 100) * 6 - 1;
    const tempPoints = [{ x, y: 0, yTrue: 0.5 * x * x * x - 2 * x * x + x + 3 }];
    const { predictions: preds } = fitPolynomial(degree, tempPoints);
    curvePoints.push({ x, y: preds[0] });
  }

  // 鍒ゆ柇鎷熷悎鐘舵€?
  const getFitStatus = () => {
    if (degree === 1) return { status: '娆犳嫙鍚?, color: 'text-orange-600', bg: 'bg-orange-50' };
    if (degree === 2 || degree === 3) return { status: '鑹ソ鎷熷悎', color: 'text-green-600', bg: 'bg-green-50' };
    return { status: '杩囨嫙鍚?, color: 'text-red-600', bg: 'bg-red-50' };
  };

  const fitStatus = getFitStatus();

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃搳 澶氶」寮忓洖褰掞細娆犳嫙鍚?vs 杩囨嫙鍚?
        </h3>
        <p className="text-sm text-slate-600">
          璋冩暣澶氶」寮忛樁鏁帮紝瑙傚療妯″瀷澶嶆潅搴﹀鎷熷悎鏁堟灉鐨勫奖鍝?
        </p>
      </div>

      {/* 闃舵暟鎺у埗 */}
      <div className="mb-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-slate-700">
            澶氶」寮忛樁鏁?d
          </label>
          <span className="text-2xl font-bold text-purple-600">d = {degree}</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          step="1"
          value={degree}
          onChange={(e) => setDegree(parseInt(e.target.value))}
          className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>1 (鐩寸嚎)</span>
          <span>3 (涓夋)</span>
          <span>5 (浜旀)</span>
          <span>10 (鍗佹)</span>
        </div>
      </div>

      {/* 蹇€熼€夋嫨鎸夐挳 */}
      <div className="flex gap-2 mb-4">
        {[1, 2, 3, 5, 8, 10].map(d => (
          <button
            key={d}
            onClick={() => setDegree(d)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              degree === d
                ? 'bg-purple-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            d={d}
          </button>
        ))}
      </div>

      {/* 缁熻淇℃伅 */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <div className={`rounded-lg p-3 ${fitStatus.bg}`}>
          <div className="text-xs font-medium text-slate-600">鎷熷悎鐘舵€?/div>
          <div className={`text-base font-bold ${fitStatus.color}`}>
            {fitStatus.status}
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-600 font-medium">R虏</div>
          <div className="text-xl font-bold text-blue-800">{r2.toFixed(4)}</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-xs text-green-600 font-medium">RMSE</div>
          <div className="text-xl font-bold text-green-800">{rmse.toFixed(3)}</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-xs text-purple-600 font-medium">鍙傛暟鏁?/div>
          <div className="text-xl font-bold text-purple-800">{degree + 1}</div>
        </div>
      </div>

      {/* 涓荤粯鍥惧尯 */}
      <svg
        width={width}
        height={height}
        className="border border-slate-200 rounded-lg bg-gradient-to-b from-blue-50/30 to-white"
      >
        {/* 鑳屾櫙缃戞牸 */}
        <g>
          {[-1, 0, 1, 2, 3, 4, 5].map(x => (
            <line
              key={`vgrid-${x}`}
              x1={xScale(x)}
              y1={margin.top}
              x2={xScale(x)}
              y2={height - margin.bottom}
              stroke="#f0f0f0"
              strokeWidth="1"
            />
          ))}
          {[-4, -2, 0, 2, 4, 6, 8, 10].map(y => (
            <line
              key={`hgrid-${y}`}
              x1={margin.left}
              y1={yScale(y)}
              x2={width - margin.right}
              y2={yScale(y)}
              stroke="#f0f0f0"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* 鍧愭爣杞?*/}
        <line
          x1={margin.left}
          y1={height - margin.bottom}
          x2={width - margin.right}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="2"
        />
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="2"
        />

        {/* 鐪熷疄鍑芥暟锛堣櫄绾匡級 */}
        {showOverfit && (
          <path
            d={generateData.map((p, i) => 
              `${i === 0 ? 'M' : 'L'} ${xScale(p.x)} ${yScale(p.yTrue)}`
            ).join(' ')}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity="0.5"
          />
        )}

        {/* 鎷熷悎鏇茬嚎 */}
        <path
          d={curvePoints.map((p, i) => 
            `${i === 0 ? 'M' : 'L'} ${xScale(p.x)} ${yScale(p.y)}`
          ).join(' ')}
          fill="none"
          stroke="#ef4444"
          strokeWidth="3"
        />

        {/* 鏁版嵁鐐?*/}
        {generateData.map((point, i) => (
          <circle
            key={i}
            cx={xScale(point.x)}
            cy={yScale(point.y)}
            r="6"
            fill="#3b82f6"
            stroke="white"
            strokeWidth="2"
          />
        ))}

        {/* 鏍囩 */}
        <text
          x={width / 2}
          y={height - 10}
          textAnchor="middle"
          className="text-sm fill-slate-700 font-medium"
        >
          X
        </text>
        <text
          x={20}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 20, ${height / 2})`}
          className="text-sm fill-slate-700 font-medium"
        >
          Y
        </text>
        <text
          x={width / 2}
          y={25}
          textAnchor="middle"
          className="text-base fill-slate-800 font-bold"
        >
          d = {degree} 娆″椤瑰紡鎷熷悎
        </text>
      </svg>

      {/* 鎺у埗閫夐」 */}
      <div className="mt-4 flex gap-4">
        <button
          onClick={() => setShowOverfit(!showOverfit)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showOverfit
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showOverfit ? '鉁? : '鈼?} 鏄剧ず鐪熷疄鍑芥暟
        </button>
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-600">鍣０锛?/label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={noiseLevel}
            onChange={(e) => setNoiseLevel(parseFloat(e.target.value))}
            className="w-32"
          />
          <span className="text-sm font-mono">{noiseLevel.toFixed(1)}</span>
        </div>
      </div>

      {/* 璇存槑鍗＄墖 */}
      <div className="mt-4 grid md:grid-cols-3 gap-3">
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
          <div className="font-bold text-orange-800 mb-1">鈿狅笍 娆犳嫙鍚?(d=1,2)</div>
          <ul className="text-xs text-orange-700 space-y-1">
            <li>鈥?妯″瀷澶畝鍗?/li>
            <li>鈥?R虏杈冧綆锛孯MSE杈冨ぇ</li>
            <li>鈥?璁粌闆嗛兘鎷熷悎涓嶅ソ</li>
          </ul>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="font-bold text-green-800 mb-1">鉁?鑹ソ鎷熷悎 (d=3,4)</div>
          <ul className="text-xs text-green-700 space-y-1">
            <li>鈥?澶嶆潅搴﹂€備腑</li>
            <li>鈥?R虏楂橈紝RMSE鍚堢悊</li>
            <li>鈥?娉涘寲鑳藉姏濂?/li>
          </ul>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <div className="font-bold text-red-800 mb-1">鉂?杩囨嫙鍚?(d鈮?)</div>
          <ul className="text-xs text-red-700 space-y-1">
            <li>鈥?妯″瀷杩囦簬澶嶆潅</li>
            <li>鈥?璁粌R虏寰堥珮</li>
            <li>鈥?浣嗘洸绾挎壄鏇诧紝娉涘寲宸?/li>
          </ul>
        </div>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>瀹為獙寤鸿</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>浠巇=1寮€濮嬮€愭笎澧炲姞闃舵暟锛岃瀵熸嫙鍚堟洸绾跨殑鍙樺寲</li>
          <li>d=3鏃舵嫙鍚堟晥鏋滄渶濂斤紙鐪熷疄鍑芥暟灏辨槸3娆★級</li>
          <li>d鈮?鏃跺嚭鐜拌繃鎷熷悎锛屾洸绾胯繃搴﹀集鏇?/li>
          <li>澧炲姞鍣０锛岀湅鐪嬮珮闃跺椤瑰紡濡備綍"杩介€?鍣０鐐?/li>
        </ul>
      </div>
    </div>
  );
}
