'use client';
import React, { useState, useMemo } from 'react';

export default function RidgeLassoCompare() {
  const [lambda, setLambda] = useState(1);
  const [modelType, setModelType] = useState<'ridge' | 'lasso'>('ridge');
  const [showPath, setShowPath] = useState(true);

  // 生成模拟数据 - 10个特征，其中只有3个真正有用
  const data = useMemo(() => {
    const n = 50;
    const p = 10;
    const trueCoefs = [2, -1.5, 1, 0, 0, 0, 0, 0, 0, 0]; // 只有前3个有效
    
    return { n, p, trueCoefs };
  }, []);

  // 计算Ridge系数（简化版）
  const calculateRidge = (lam: number) => {
    const { trueCoefs } = data;
    // 简化：系数收缩公式 coef_ridge = coef_true / (1 + lambda)
    return trueCoefs.map(c => c / (1 + lam * 0.5));
  };

  // 计算Lasso系数（简化版）
  const calculateLasso = (lam: number) => {
    const { trueCoefs } = data;
    // 简化：软阈值 coef_lasso = sign(coef) * max(|coef| - lambda, 0)
    return trueCoefs.map(c => {
      const absC = Math.abs(c);
      return absC > lam * 0.3 ? Math.sign(c) * (absC - lam * 0.3) : 0;
    });
  };

  const currentCoefs = modelType === 'ridge' ? calculateRidge(lambda) : calculateLasso(lambda);
  const nonZeroCount = currentCoefs.filter(c => Math.abs(c) > 0.01).length;

  // 生成系数路径（不同lambda值）
  const lambdaRange = Array.from({ length: 20 }, (_, i) => i * 0.5);
  const ridgePath = lambdaRange.map(lam => calculateRidge(lam));
  const lassoPath = lambdaRange.map(lam => calculateLasso(lam));
  const currentPath = modelType === 'ridge' ? ridgePath : lassoPath;

  // SVG尺寸
  const width = 700;
  const height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  // 坐标转换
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
          🎯 Ridge vs Lasso：正则化对比
        </h3>
        <p className="text-sm text-slate-600">
          调整λ观察系数收缩和稀疏性的差异
        </p>
      </div>

      {/* 模型选择 */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setModelType('ridge')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
            modelType === 'ridge'
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          🏔️ Ridge (L2)
        </button>
        <button
          onClick={() => setModelType('lasso')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
            modelType === 'lasso'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          🎯 Lasso (L1)
        </button>
      </div>

      {/* Lambda滑块 */}
      <div className="mb-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-slate-700">
            正则化强度 λ (lambda)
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
          <span>0 (无正则化)</span>
          <span>5 (中等)</span>
          <span>10 (强)</span>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className={`rounded-lg p-3 ${modelType === 'ridge' ? 'bg-green-50' : 'bg-purple-50'}`}>
          <div className={`text-xs font-medium ${modelType === 'ridge' ? 'text-green-600' : 'text-purple-600'}`}>
            非零系数
          </div>
          <div className={`text-2xl font-bold ${modelType === 'ridge' ? 'text-green-800' : 'text-purple-800'}`}>
            {nonZeroCount} / {data.p}
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-600 font-medium">惩罚类型</div>
          <div className="text-lg font-bold text-blue-800">
            {modelType === 'ridge' ? 'Σβ²' : 'Σ|β|'}
          </div>
        </div>
        <div className="bg-orange-50 rounded-lg p-3">
          <div className="text-xs text-orange-600 font-medium">稀疏性</div>
          <div className="text-2xl font-bold text-orange-800">
            {modelType === 'ridge' ? '密集' : '稀疏'}
          </div>
        </div>
      </div>

      {/* 系数柱状图 */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-bold text-slate-700">当前系数值</h4>
          <button
            onClick={() => setShowPath(!showPath)}
            className="text-xs px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded"
          >
            {showPath ? '隐藏' : '显示'}路径图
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
                <div className="text-xs text-slate-600 mt-1">β{i + 1}</div>
                <div className={`text-xs font-mono ${isZero ? 'text-gray-400' : 'text-slate-700'}`}>
                  {coef.toFixed(2)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 系数路径图 */}
      {showPath && (
        <div className="border border-slate-200 rounded-lg p-2 bg-white">
          <svg width={width} height={height} className="mx-auto">
            {/* 背景网格 */}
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

            {/* 坐标轴 */}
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

            {/* 系数路径 */}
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

            {/* 当前lambda位置的竖线 */}
            <line
              x1={xScale(lambda)}
              y1={margin.top}
              x2={xScale(lambda)}
              y2={height - margin.bottom}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5,5"
            />

            {/* 标签 */}
            <text
              x={width / 2}
              y={height - 10}
              textAnchor="middle"
              className="text-sm fill-slate-700 font-medium"
            >
              λ (正则化强度)
            </text>
            <text
              x={20}
              y={height / 2}
              textAnchor="middle"
              transform={`rotate(-90, 20, ${height / 2})`}
              className="text-sm fill-slate-700 font-medium"
            >
              系数值
            </text>
            <text
              x={width / 2}
              y={25}
              textAnchor="middle"
              className="text-base fill-slate-800 font-bold"
            >
              {modelType === 'ridge' ? 'Ridge' : 'Lasso'} 正则化路径
            </text>
          </svg>
        </div>
      )}

      {/* 对比说明 */}
      <div className="mt-4 grid md:grid-cols-2 gap-3">
        <div className="bg-green-50 rounded-lg p-3 border border-green-200">
          <div className="font-bold text-green-800 mb-1">🏔️ Ridge (L2)</div>
          <ul className="text-xs text-green-700 space-y-1">
            <li>• 系数<strong>收缩</strong>但不为0</li>
            <li>• 所有特征保留</li>
            <li>• λ↑ → 系数逐渐趋近0</li>
            <li>• 适合：特征都有用</li>
          </ul>
        </div>
        <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
          <div className="font-bold text-purple-800 mb-1">🎯 Lasso (L1)</div>
          <ul className="text-xs text-purple-700 space-y-1">
            <li>• 系数可<strong>精确为0</strong></li>
            <li>• 自动特征选择</li>
            <li>• λ↑ → 更多系数变为0</li>
            <li>• 适合：需要稀疏解</li>
          </ul>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>观察要点</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>拖动λ滑块，对比Ridge和Lasso的系数变化</li>
          <li>Ridge：系数平滑下降，但不会完全为0</li>
          <li>Lasso：系数会突然变为0，实现自动变量选择</li>
          <li>系数路径图：显示所有特征随λ变化的轨迹</li>
        </ul>
      </div>
    </div>
  );
}
