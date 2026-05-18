'use client';
import React, { useState, useMemo } from 'react';

export default function RidgeLassoCompare() {
  const [lambda, setLambda] = useState(1);
  const [modelType, setModelType] = useState<'ridge' | 'lasso'>('ridge');
  const [showPath, setShowPath] = useState(true);

  // 鐢熸垚妯℃嫙鏁版嵁 - 10涓壒寰侊紝鍏朵腑鍙湁3涓湡姝ｆ湁鐢?
  const data = useMemo(() => {
    const n = 50;
    const p = 10;
    const trueCoefs = [2, -1.5, 1, 0, 0, 0, 0, 0, 0, 0]; // 鍙湁鍓?涓湁鏁?
    
    return { n, p, trueCoefs };
  }, []);

  // 璁＄畻Ridge绯绘暟锛堢畝鍖栫増锛?
  const calculateRidge = (lam: number) => {
    const { trueCoefs } = data;
    // 绠€鍖栵細绯绘暟鏀剁缉鍏紡 coef_ridge = coef_true / (1 + lambda)
    return trueCoefs.map(c => c / (1 + lam * 0.5));
  };

  // 璁＄畻Lasso绯绘暟锛堢畝鍖栫増锛?
  const calculateLasso = (lam: number) => {
    const { trueCoefs } = data;
    // 绠€鍖栵細杞槇鍊?coef_lasso = sign(coef) * max(|coef| - lambda, 0)
    return trueCoefs.map(c => {
      const absC = Math.abs(c);
      return absC > lam * 0.3 ? Math.sign(c) * (absC - lam * 0.3) : 0;
    });
  };

  const currentCoefs = modelType === 'ridge' ? calculateRidge(lambda) : calculateLasso(lambda);
  const nonZeroCount = currentCoefs.filter(c => Math.abs(c) > 0.01).length;

  // 鐢熸垚绯绘暟璺緞锛堜笉鍚宭ambda鍊硷級
  const lambdaRange = Array.from({ length: 20 }, (_, i) => i * 0.5);
  const ridgePath = lambdaRange.map(lam => calculateRidge(lam));
  const lassoPath = lambdaRange.map(lam => calculateLasso(lam));
  const currentPath = modelType === 'ridge' ? ridgePath : lassoPath;

  // SVG灏哄
  const width = 700;
  const height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  // 鍧愭爣杞崲
  const xScale = (lam: number) => margin.left + (lam / 10) * plotWidth;
  const yScale = (coef: number) => margin.top + plotHeight / 2 - (coef / 3) * (plotHeight / 2);

  const colors = [
    '#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6',
    '#ec4899', '#14b8a6', '#f97316', '#6366f1', '#84cc16'
  ];

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃幆 Ridge vs Lasso锛氭鍒欏寲瀵规瘮
        </h3>
        <p className="text-sm text-slate-600">
          璋冩暣位瑙傚療绯绘暟鏀剁缉鍜岀█鐤忔€х殑宸紓
        </p>
      </div>

      {/* 妯″瀷閫夋嫨 */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setModelType('ridge')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
            modelType === 'ridge'
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          馃彅锔?Ridge (L2)
        </button>
        <button
          onClick={() => setModelType('lasso')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
            modelType === 'lasso'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          馃幆 Lasso (L1)
        </button>
      </div>

      {/* Lambda婊戝潡 */}
      <div className="mb-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-slate-700">
            姝ｅ垯鍖栧己搴?位 (lambda)
          </label>
          <span className="text-lg font-bold text-blue-600">{lambda.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0"
          max="10"
          step="0.1"
          value={lambda}
          onChange={(e) => setLambda(parseFloat(e.target.value))}
          className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${lambda * 10}%, #ddd ${lambda * 10}%, #ddd 100%)`
          }}
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>0 (鏃犳鍒欏寲)</span>
          <span>5 (涓瓑)</span>
          <span>10 (寮?</span>
        </div>
      </div>

      {/* 缁熻淇℃伅 */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className={`rounded-lg p-3 ${modelType === 'ridge' ? 'bg-green-50' : 'bg-purple-50'}`}>
          <div className={`text-xs font-medium ${modelType === 'ridge' ? 'text-green-600' : 'text-purple-600'}`}>
            闈為浂绯绘暟
          </div>
          <div className={`text-2xl font-bold ${modelType === 'ridge' ? 'text-green-800' : 'text-purple-800'}`}>
            {nonZeroCount} / {data.p}
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-600 font-medium">鎯╃綒绫诲瀷</div>
          <div className="text-lg font-bold text-blue-800">
            {modelType === 'ridge' ? '危尾虏' : '危|尾|'}
          </div>
        </div>
        <div className="bg-orange-50 rounded-lg p-3">
          <div className="text-xs text-orange-600 font-medium">绋€鐤忔€?/div>
          <div className="text-2xl font-bold text-orange-800">
            {modelType === 'ridge' ? '瀵嗛泦' : '绋€鐤?}
          </div>
        </div>
      </div>

      {/* 绯绘暟鏌辩姸鍥?*/}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-bold text-slate-700">褰撳墠绯绘暟鍊?/h4>
          <button
            onClick={() => setShowPath(!showPath)}
            className="text-xs px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded"
          >
            {showPath ? '闅愯棌' : '鏄剧ず'}璺緞鍥?
          </button>
        </div>
        <div className="flex gap-1 items-end h-32 bg-gradient-to-b from-slate-50 to-white rounded-lg p-3">
          {currentCoefs.map((coef, i) => {
            const absCoef = Math.abs(coef);
            const isZero = absCoef < 0.01;
            const height = (absCoef / 2.5) * 100;
            
            return (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full rounded-t transition-all duration-300"
                  style={{
                    height: `${height}%`,
                    backgroundColor: isZero ? '#e5e7eb' : colors[i],
                    opacity: isZero ? 0.3 : 1
                  }}
                />
                <div className="text-xs text-slate-600 mt-1">尾{i + 1}</div>
                <div className={`text-xs font-mono ${isZero ? 'text-gray-400' : 'text-slate-700'}`}>
                  {coef.toFixed(2)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 绯绘暟璺緞鍥?*/}
      {showPath && (
        <div className="border border-slate-200 rounded-lg p-2 bg-white">
          <svg width={width} height={height} className="mx-auto">
            {/* 鑳屾櫙缃戞牸 */}
            <g>
              {[0, 2.5, 5, 7.5, 10].map(lam => (
                <line
                  key={`vgrid-${lam}`}
                  x1={xScale(lam)}
                  y1={margin.top}
                  x2={xScale(lam)}
                  y2={height - margin.bottom}
                  stroke="#f0f0f0"
                  strokeWidth="1"
                />
              ))}
              {[-2, -1, 0, 1, 2].map(coef => (
                <line
                  key={`hgrid-${coef}`}
                  x1={margin.left}
                  y1={yScale(coef)}
                  x2={width - margin.right}
                  y2={yScale(coef)}
                  stroke="#f0f0f0"
                  strokeWidth="1"
                />
              ))}
            </g>

            {/* 鍧愭爣杞?*/}
            <line
              x1={margin.left}
              y1={yScale(0)}
              x2={width - margin.right}
              y2={yScale(0)}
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

            {/* 绯绘暟璺緞 */}
            {data.trueCoefs.map((_, featureIdx) => {
              const pathData = currentPath.map((coefs, i) => ({
                x: lambdaRange[i],
                y: coefs[featureIdx]
              }));

              const pathString = pathData
                .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(p.x)} ${yScale(p.y)}`)
                .join(' ');

              return (
                <path
                  key={featureIdx}
                  d={pathString}
                  fill="none"
                  stroke={colors[featureIdx]}
                  strokeWidth="2.5"
                  opacity="0.8"
                />
              );
            })}

            {/* 褰撳墠lambda浣嶇疆鐨勭珫绾?*/}
            <line
              x1={xScale(lambda)}
              y1={margin.top}
              x2={xScale(lambda)}
              y2={height - margin.bottom}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5,5"
            />

            {/* 鏍囩 */}
            <text
              x={width / 2}
              y={height - 10}
              textAnchor="middle"
              className="text-sm fill-slate-700 font-medium"
            >
              位 (姝ｅ垯鍖栧己搴?
            </text>
            <text
              x={20}
              y={height / 2}
              textAnchor="middle"
              transform={`rotate(-90, 20, ${height / 2})`}
              className="text-sm fill-slate-700 font-medium"
            >
              绯绘暟鍊?
            </text>
            <text
              x={width / 2}
              y={25}
              textAnchor="middle"
              className="text-base fill-slate-800 font-bold"
            >
              {modelType === 'ridge' ? 'Ridge' : 'Lasso'} 姝ｅ垯鍖栬矾寰?
            </text>
          </svg>
        </div>
      )}

      {/* 瀵规瘮璇存槑 */}
      <div className="mt-4 grid md:grid-cols-2 gap-3">
        <div className="bg-green-50 rounded-lg p-3 border border-green-200">
          <div className="font-bold text-green-800 mb-1">馃彅锔?Ridge (L2)</div>
          <ul className="text-xs text-green-700 space-y-1">
            <li>鈥?绯绘暟<strong>鏀剁缉</strong>浣嗕笉涓?</li>
            <li>鈥?鎵€鏈夌壒寰佷繚鐣?/li>
            <li>鈥?位鈫?鈫?绯绘暟閫愭笎瓒嬭繎0</li>
            <li>鈥?閫傚悎锛氱壒寰侀兘鏈夌敤</li>
          </ul>
        </div>
        <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
          <div className="font-bold text-purple-800 mb-1">馃幆 Lasso (L1)</div>
          <ul className="text-xs text-purple-700 space-y-1">
            <li>鈥?绯绘暟鍙?strong>绮剧‘涓?</strong></li>
            <li>鈥?鑷姩鐗瑰緛閫夋嫨</li>
            <li>鈥?位鈫?鈫?鏇村绯绘暟鍙樹负0</li>
            <li>鈥?閫傚悎锛氶渶瑕佺█鐤忚В</li>
          </ul>
        </div>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>瑙傚療瑕佺偣</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>鎷栧姩位婊戝潡锛屽姣擱idge鍜孡asso鐨勭郴鏁板彉鍖?/li>
          <li>Ridge锛氱郴鏁板钩婊戜笅闄嶏紝浣嗕笉浼氬畬鍏ㄤ负0</li>
          <li>Lasso锛氱郴鏁颁細绐佺劧鍙樹负0锛屽疄鐜拌嚜鍔ㄥ彉閲忛€夋嫨</li>
          <li>绯绘暟璺緞鍥撅細鏄剧ず鎵€鏈夌壒寰侀殢位鍙樺寲鐨勮建杩?/li>
        </ul>
      </div>
    </div>
  );
}
