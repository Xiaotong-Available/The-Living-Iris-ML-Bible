'use client';
import React, { useState, useMemo } from 'react';

export default function VarianceExplainedPlay() {
  const [numFeatures, setNumFeatures] = useState(4);
  const [numComponents, setNumComponents] = useState(2);

  // 鐢熸垚妯℃嫙鐨勭壒寰佸€硷紙閫掑噺锛?
  const eigenvalues = useMemo(() => {
    const base = [8, 4.5, 2, 1, 0.5, 0.3, 0.2, 0.15];
    return base.slice(0, numFeatures);
  }, [numFeatures]);

  // 璁＄畻绱Н鏂瑰樊瑙ｉ噴鐜?
  const varianceData = useMemo(() => {
    const total = eigenvalues.reduce((sum, val) => sum + val, 0);
    let cumulative = 0;
    
    return eigenvalues.map((lambda, i) => {
      const individual = (lambda / total) * 100;
      cumulative += individual;
      return {
        pc: i + 1,
        eigenvalue: lambda,
        variance: individual,
        cumulative: cumulative
      };
    });
  }, [eigenvalues]);

  // SVG閰嶇疆
  const width = 700;
  const height = 400;
  const margin = { top: 40, right: 60, bottom: 60, left: 60 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  const maxVariance = Math.max(...varianceData.map(d => d.variance));
  const xScale = (i: number) => margin.left + (i / numFeatures) * plotWidth + plotWidth / (2 * numFeatures);
  const yScaleBar = (val: number) => height - margin.bottom - (val / maxVariance) * (plotHeight * 0.6);
  const yScaleLine = (val: number) => height - margin.bottom - (val / 100) * plotHeight;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃搳 鏂瑰樊璐＄尞鍒嗘瀽锛氱鐭冲浘 + 绱Н鏇茬嚎
        </h3>
        <p className="text-sm text-slate-600">
          閫夋嫨淇濈暀鍑犱釜涓绘垚鍒嗭紝骞宠　淇℃伅淇濈暀涓庨檷缁存晥鏋?
        </p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            鍘熷鐗瑰緛鏁?D
          </label>
          <input
            type="range"
            min="3"
            max="8"
            step="1"
            value={numFeatures}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              setNumFeatures(val);
              setNumComponents(Math.min(numComponents, val));
            }}
            className="w-full h-2 bg-blue-200 rounded-lg"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>3</span>
            <span className="font-bold text-blue-600 text-lg">D = {numFeatures}</span>
            <span>8</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            淇濈暀涓绘垚鍒嗘暟 p
          </label>
          <input
            type="range"
            min="1"
            max={numFeatures}
            step="1"
            value={numComponents}
            onChange={(e) => setNumComponents(parseInt(e.target.value))}
            className="w-full h-2 bg-purple-200 rounded-lg"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>1</span>
            <span className="font-bold text-purple-600 text-lg">p = {numComponents}</span>
            <span>{numFeatures}</span>
          </div>
        </div>
      </div>

      {/* 缁熻淇℃伅 */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-600 font-medium">鎬绘柟宸?/div>
          <div className="text-xl font-bold text-blue-800">100%</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-xs text-green-600 font-medium">宸茶В閲?/div>
          <div className="text-xl font-bold text-green-800">
            {varianceData[numComponents - 1]?.cumulative.toFixed(1)}%
          </div>
        </div>
        <div className="bg-orange-50 rounded-lg p-3">
          <div className="text-xs text-orange-600 font-medium">鏈В閲?/div>
          <div className="text-xl font-bold text-orange-800">
            {(100 - varianceData[numComponents - 1]?.cumulative).toFixed(1)}%
          </div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-xs text-purple-600 font-medium">闄嶇淮鐜?/div>
          <div className="text-xl font-bold text-purple-800">
            {((1 - numComponents / numFeatures) * 100).toFixed(0)}%
          </div>
        </div>
      </div>

      {/* 涓诲浘琛細纰庣煶鍥?+ 绱Н鏇茬嚎 */}
      <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-gradient-to-b from-slate-50 to-white">
        {/* 缃戞牸 */}
        <g>
          {[0, 20, 40, 60, 80, 100].map(val => (
            <line
              key={val}
              x1={margin.left}
              y1={yScaleLine(val)}
              x2={width - margin.right}
              y2={yScaleLine(val)}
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

        {/* 鏌辩姸鍥撅細涓綋鏂瑰樊璐＄尞 */}
        {varianceData.map((d, i) => {
          const barWidth = plotWidth / numFeatures * 0.6;
          const isSelected = i < numComponents;
          
          return (
            <g key={i}>
              <rect
                x={xScale(i) - barWidth / 2}
                y={yScaleBar(d.variance)}
                width={barWidth}
                height={height - margin.bottom - yScaleBar(d.variance)}
                fill={isSelected ? '#3b82f6' : '#cbd5e1'}
                opacity={isSelected ? 0.8 : 0.4}
                stroke={isSelected ? '#1e40af' : '#94a3b8'}
                strokeWidth="2"
              />
              <text
                x={xScale(i)}
                y={yScaleBar(d.variance) - 5}
                textAnchor="middle"
                className="text-xs fill-slate-700 font-medium"
              >
                {d.variance.toFixed(1)}%
              </text>
              <text
                x={xScale(i)}
                y={height - margin.bottom + 20}
                textAnchor="middle"
                className="text-sm fill-slate-700 font-medium"
              >
                PC{d.pc}
              </text>
            </g>
          );
        })}

        {/* 绱Н鏇茬嚎 */}
        <path
          d={varianceData.map((d, i) => 
            `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScaleLine(d.cumulative)}`
          ).join(' ')}
          fill="none"
          stroke="#ef4444"
          strokeWidth="3"
        />

        {/* 绱Н鏇茬嚎涓婄殑鐐?*/}
        {varianceData.map((d, i) => (
          <g key={i}>
            <circle
              cx={xScale(i)}
              cy={yScaleLine(d.cumulative)}
              r="5"
              fill={i < numComponents ? '#ef4444' : '#fecaca'}
              stroke="white"
              strokeWidth="2"
            />
            {i < numComponents && (
              <text
                x={xScale(i)}
                y={yScaleLine(d.cumulative) - 15}
                textAnchor="middle"
                className="text-xs fill-red-600 font-bold"
              >
                {d.cumulative.toFixed(1)}%
              </text>
            )}
          </g>
        ))}

        {/* 闃堝€肩嚎锛堥€氬父85%鎴?0%锛?*/}
        <line
          x1={margin.left}
          y1={yScaleLine(85)}
          x2={width - margin.right}
          y2={yScaleLine(85)}
          stroke="#10b981"
          strokeWidth="2"
          strokeDasharray="5,5"
          opacity="0.6"
        />
        <text
          x={width - margin.right + 5}
          y={yScaleLine(85)}
          className="text-xs fill-green-600 font-medium"
        >
          85%
        </text>

        {/* Y杞存爣绛?*/}
        <text
          x={20}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 20, ${height / 2})`}
          className="text-sm fill-slate-700 font-medium"
        >
          鏂瑰樊瑙ｉ噴鐜?(%)
        </text>

        {/* 鏍囬 */}
        <text x={width / 2} y={25} textAnchor="middle" className="text-base fill-slate-800 font-bold">
          纰庣煶鍥句笌绱Н鏂瑰樊鏇茬嚎
        </text>

        {/* 鍥句緥 */}
        <g transform={`translate(${width - 180}, 50)`}>
          <rect x="0" y="0" width="15" height="15" fill="#3b82f6" opacity="0.8" />
          <text x="20" y="12" className="text-xs fill-slate-700">鏌辩姸锛氫釜浣撹础鐚?/text>
          
          <line x1="0" y1="30" x2="15" y2="30" stroke="#ef4444" strokeWidth="3" />
          <text x="20" y="35" className="text-xs fill-slate-700">鎶樼嚎锛氱疮绉础鐚?/text>
        </g>
      </svg>

      {/* 涓绘垚鍒嗚鎯呰〃鏍?*/}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-3 py-2 text-left font-medium text-slate-700">涓绘垚鍒?/th>
              <th className="px-3 py-2 text-right font-medium text-slate-700">鐗瑰緛鍊?位</th>
              <th className="px-3 py-2 text-right font-medium text-slate-700">鏂瑰樊璐＄尞 (%)</th>
              <th className="px-3 py-2 text-right font-medium text-slate-700">绱Н璐＄尞 (%)</th>
              <th className="px-3 py-2 text-center font-medium text-slate-700">鐘舵€?/th>
            </tr>
          </thead>
          <tbody>
            {varianceData.map((d, i) => (
              <tr key={i} className={i < numComponents ? 'bg-blue-50' : ''}>
                <td className="px-3 py-2 font-medium">PC{d.pc}</td>
                <td className="px-3 py-2 text-right font-mono">{d.eigenvalue.toFixed(2)}</td>
                <td className="px-3 py-2 text-right font-mono">{d.variance.toFixed(2)}</td>
                <td className="px-3 py-2 text-right font-mono font-bold">{d.cumulative.toFixed(2)}</td>
                <td className="px-3 py-2 text-center">
                  {i < numComponents ? (
                    <span className="text-green-600 font-bold">鉁?淇濈暀</span>
                  ) : (
                    <span className="text-gray-400">涓㈠純</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 鍐崇瓥寤鸿 */}
      <div className="mt-4 grid md:grid-cols-2 gap-3">
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="font-bold text-green-800 mb-1">鉁?缁忛獙娉曞垯</div>
          <ul className="text-xs text-green-700 space-y-1">
            <li>鈥?<strong>Kaiser鍑嗗垯</strong>锛氫繚鐣櫸?{'>'} 1鐨勬垚鍒?/li>
            <li>鈥?<strong>绱Н鏂瑰樊</strong>锛氶€氬父淇濈暀85%-95%</li>
            <li>鈥?<strong>纰庣煶鍥?/strong>锛氭嫄鐐逛箣鍓嶇殑鎴愬垎</li>
          </ul>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <div className="font-bold text-blue-800 mb-1">馃挕 褰撳墠寤鸿</div>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>鈥?淇濈暀 <strong>p={numComponents}</strong> 涓富鎴愬垎</li>
            <li>鈥?绱Н鏂瑰樊锛?strong>{varianceData[numComponents - 1]?.cumulative.toFixed(1)}%</strong></li>
            <li>鈥?闄嶇淮 <strong>{numFeatures}</strong> 鈫?<strong>{numComponents}</strong> 缁?/li>
          </ul>
        </div>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>瑙傚療瑕佺偣</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li><strong>钃濊壊鏌辩姸鍥?/strong>锛氭瘡涓富鎴愬垎鐨勬柟宸础鐚紙涓綋锛?/li>
          <li><strong>绾㈣壊鎶樼嚎</strong>锛氱疮绉柟宸В閲婄巼锛堣秺蹇揪鍒?5%瓒婂ソ锛?/li>
          <li><strong>缁胯壊铏氱嚎</strong>锛氬父鐢ㄧ殑85%闃堝€肩嚎</li>
          <li>璋冩暣婊戝潡瑙傚療涓嶅悓p鍊间笅鐨勪俊鎭繚鐣欐儏鍐?/li>
        </ul>
      </div>
    </div>
  );
}
