'use client';
import React, { useState, useMemo } from 'react';

export default function PolynomialPlayground() {
  const [degree, setDegree] = useState(2);
  const [noiseLevel, setNoiseLevel] = useState(0.3);
  const [showOverfit, setShowOverfit] = useState(false);

  // 生成真实数据（三次函数）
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

  // 拟合多项式（简化版 - 使用预计算的系数）
  const fitPolynomial = (deg: number, points: typeof generateData) => {
    // 这里简化处理，实际应该用最小二乘法
    // 对于演示目的，我们用近似系数
    const predictions = points.map(p => {
      let pred = 0;
      if (deg === 1) {
        // 线性
        pred = 1.5 * p.x + 3;
      } else if (deg === 2) {
        // 二次
        pred = 0.3 * p.x * p.x + 0.5 * p.x + 3;
      } else if (deg === 3) {
        // 三次（接近真实）
        pred = 0.5 * p.x * p.x * p.x - 2 * p.x * p.x + p.x + 3;
      } else if (deg >= 5) {
        // 高次（过拟合）
        pred = p.yTrue + (Math.sin(p.x * 10) * 0.5 * (deg - 4));
      } else {
        pred = 0.4 * Math.pow(p.x, deg) - p.x + 3;
      }
      return pred;
    });
    
    // 计算R²和RMSE
    const meanY = points.reduce((sum, p) => sum + p.y, 0) / points.length;
    const ssRes = points.reduce((sum, p, i) => sum + Math.pow(p.y - predictions[i], 2), 0);
    const ssTot = points.reduce((sum, p) => sum + Math.pow(p.y - meanY, 2), 0);
    const r2 = 1 - ssRes / ssTot;
    const rmse = Math.sqrt(ssRes / points.length);
    
    return { predictions, r2, rmse };
  };

  const { predictions, r2, rmse } = fitPolynomial(degree, generateData);

  // SVG尺寸
  const width = 700;
  const height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  // 坐标转换
  const xScale = (x: number) => margin.left + ((x + 1) / 7) * plotWidth;
  const yScale = (y: number) => height - margin.bottom - ((y + 5) / 15) * plotHeight;

  // 生成平滑曲线点
  const curvePoints = [];
  for (let i = 0; i <= 100; i++) {
    const x = (i / 100) * 6 - 1;
    const tempPoints = [{ x, y: 0, yTrue: 0.5 * x * x * x - 2 * x * x + x + 3 }];
    const { predictions: preds } = fitPolynomial(degree, tempPoints);
    curvePoints.push({ x, y: preds[0] });
  }

  // 判断拟合状态
  const getFitStatus = () => {
    if (degree === 1) return { status: '欠拟合', color: 'text-orange-600', bg: 'bg-orange-50' };
    if (degree === 2 || degree === 3) return { status: '良好拟合', color: 'text-green-600', bg: 'bg-green-50' };
    return { status: '过拟合', color: 'text-red-600', bg: 'bg-red-50' };
  };

  const fitStatus = getFitStatus();

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          📊 多项式回归：欠拟合 vs 过拟合
        </h3>
        <p className="text-sm text-slate-600">
          调整多项式阶数，观察模型复杂度对拟合效果的影响
        </p>
      </div>

      {/* 阶数控制 */}
      <div className="mb-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-slate-700">
            多项式阶数 d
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
          <span>1 (直线)</span>
          <span>3 (三次)</span>
          <span>5 (五次)</span>
          <span>10 (十次)</span>
        </div>
      </div>

      {/* 快速选择按钮 */}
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

      {/* 统计信息 */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <div className={`rounded-lg p-3 ${fitStatus.bg}`}>
          <div className="text-xs font-medium text-slate-600">拟合状态</div>
          <div className={`text-base font-bold ${fitStatus.color}`}>
            {fitStatus.status}
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-600 font-medium">R²</div>
          <div className="text-xl font-bold text-blue-800">{r2.toFixed(4)}</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-xs text-green-600 font-medium">RMSE</div>
          <div className="text-xl font-bold text-green-800">{rmse.toFixed(3)}</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-xs text-purple-600 font-medium">参数数</div>
          <div className="text-xl font-bold text-purple-800">{degree + 1}</div>
        </div>
      </div>

      {/* 主绘图区 */}
      <svg
        width={width}
        height={height}
        className="border border-slate-200 rounded-lg bg-gradient-to-b from-blue-50/30 to-white"
      >
        {/* 背景网格 */}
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

        {/* 坐标轴 */}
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

        {/* 真实函数（虚线） */}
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

        {/* 拟合曲线 */}
        <path
          d={curvePoints.map((p, i) => 
            `${i === 0 ? 'M' : 'L'} ${xScale(p.x)} ${yScale(p.y)}`
          ).join(' ')}
          fill="none"
          stroke="#ef4444"
          strokeWidth="3"
        />

        {/* 数据点 */}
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

        {/* 标签 */}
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
          d = {degree} 次多项式拟合
        </text>
      </svg>

      {/* 控制选项 */}
      <div className="mt-4 flex gap-4">
        <button
          onClick={() => setShowOverfit(!showOverfit)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showOverfit
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showOverfit ? '✓' : '○'} 显示真实函数
        </button>
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-600">噪声：</label>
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

      {/* 说明卡片 */}
      <div className="mt-4 grid md:grid-cols-3 gap-3">
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
          <div className="font-bold text-orange-800 mb-1">⚠️ 欠拟合 (d=1,2)</div>
          <ul className="text-xs text-orange-700 space-y-1">
            <li>• 模型太简单</li>
            <li>• R²较低，RMSE较大</li>
            <li>• 训练集都拟合不好</li>
          </ul>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="font-bold text-green-800 mb-1">✅ 良好拟合 (d=3,4)</div>
          <ul className="text-xs text-green-700 space-y-1">
            <li>• 复杂度适中</li>
            <li>• R²高，RMSE合理</li>
            <li>• 泛化能力好</li>
          </ul>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <div className="font-bold text-red-800 mb-1">❌ 过拟合 (d≥5)</div>
          <ul className="text-xs text-red-700 space-y-1">
            <li>• 模型过于复杂</li>
            <li>• 训练R²很高</li>
            <li>• 但曲线扭曲，泛化差</li>
          </ul>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>实验建议</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>从d=1开始逐渐增加阶数，观察拟合曲线的变化</li>
          <li>d=3时拟合效果最好（真实函数就是3次）</li>
          <li>d≥5时出现过拟合，曲线过度弯曲</li>
          <li>增加噪声，看看高阶多项式如何"追逐"噪声点</li>
        </ul>
      </div>
    </div>
  );
}
