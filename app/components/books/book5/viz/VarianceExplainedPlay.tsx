'use client';
import React, { useState, useMemo } from 'react';

export default function VarianceExplainedPlay() {
  const [numFeatures, setNumFeatures] = useState(4);
  const [numComponents, setNumComponents] = useState(2);

  // 生成模拟的特征值（递减）
  const eigenvalues = useMemo(() => {
    const base = [8, 4.5, 2, 1, 0.5, 0.3, 0.2, 0.15];
    return base.slice(0, numFeatures);
  }, [numFeatures]);

  // 计算累积方差解释率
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

  // SVG配置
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
          📊 方差贡献分析：碎石图 + 累积曲线
        </h3>
        <p className="text-sm text-slate-600">
          选择保留几个主成分，平衡信息保留与降维效果
        </p>
      </div>

      {/* 控制面板 */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            原始特征数 D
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
            保留主成分数 p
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

      {/* 统计信息 */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-600 font-medium">总方差</div>
          <div className="text-xl font-bold text-blue-800">100%</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-xs text-green-600 font-medium">已解释</div>
          <div className="text-xl font-bold text-green-800">
            {varianceData[numComponents - 1]?.cumulative.toFixed(1)}%
          </div>
        </div>
        <div className="bg-orange-50 rounded-lg p-3">
          <div className="text-xs text-orange-600 font-medium">未解释</div>
          <div className="text-xl font-bold text-orange-800">
            {(100 - varianceData[numComponents - 1]?.cumulative).toFixed(1)}%
          </div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-xs text-purple-600 font-medium">降维率</div>
          <div className="text-xl font-bold text-purple-800">
            {((1 - numComponents / numFeatures) * 100).toFixed(0)}%
          </div>
        </div>
      </div>

      {/* 主图表：碎石图 + 累积曲线 */}
      <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-gradient-to-b from-slate-50 to-white">
        {/* 网格 */}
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

        {/* 柱状图：个体方差贡献 */}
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

        {/* 累积曲线 */}
        <path
          d={varianceData.map((d, i) => 
            `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScaleLine(d.cumulative)}`
          ).join(' ')}
          fill="none"
          stroke="#ef4444"
          strokeWidth="3"
        />

        {/* 累积曲线上的点 */}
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

        {/* 阈值线（通常85%或90%） */}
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

        {/* Y轴标签 */}
        <text
          x={20}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 20, ${height / 2})`}
          className="text-sm fill-slate-700 font-medium"
        >
          方差解释率 (%)
        </text>

        {/* 标题 */}
        <text x={width / 2} y={25} textAnchor="middle" className="text-base fill-slate-800 font-bold">
          碎石图与累积方差曲线
        </text>

        {/* 图例 */}
        <g transform={`translate(${width - 180}, 50)`}>
          <rect x="0" y="0" width="15" height="15" fill="#3b82f6" opacity="0.8" />
          <text x="20" y="12" className="text-xs fill-slate-700">柱状：个体贡献</text>
          
          <line x1="0" y1="30" x2="15" y2="30" stroke="#ef4444" strokeWidth="3" />
          <text x="20" y="35" className="text-xs fill-slate-700">折线：累积贡献</text>
        </g>
      </svg>

      {/* 主成分详情表格 */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-3 py-2 text-left font-medium text-slate-700">主成分</th>
              <th className="px-3 py-2 text-right font-medium text-slate-700">特征值 λ</th>
              <th className="px-3 py-2 text-right font-medium text-slate-700">方差贡献 (%)</th>
              <th className="px-3 py-2 text-right font-medium text-slate-700">累积贡献 (%)</th>
              <th className="px-3 py-2 text-center font-medium text-slate-700">状态</th>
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
                    <span className="text-green-600 font-bold">✓ 保留</span>
                  ) : (
                    <span className="text-gray-400">丢弃</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 决策建议 */}
      <div className="mt-4 grid md:grid-cols-2 gap-3">
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="font-bold text-green-800 mb-1">✅ 经验法则</div>
          <ul className="text-xs text-green-700 space-y-1">
            <li>• <strong>Kaiser准则</strong>：保留λ {'>'} 1的成分</li>
            <li>• <strong>累积方差</strong>：通常保留85%-95%</li>
            <li>• <strong>碎石图</strong>：拐点之前的成分</li>
          </ul>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <div className="font-bold text-blue-800 mb-1">💡 当前建议</div>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>• 保留 <strong>p={numComponents}</strong> 个主成分</li>
            <li>• 累积方差：<strong>{varianceData[numComponents - 1]?.cumulative.toFixed(1)}%</strong></li>
            <li>• 降维 <strong>{numFeatures}</strong> → <strong>{numComponents}</strong> 维</li>
          </ul>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>观察要点</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li><strong>蓝色柱状图</strong>：每个主成分的方差贡献（个体）</li>
          <li><strong>红色折线</strong>：累积方差解释率（越快达到85%越好）</li>
          <li><strong>绿色虚线</strong>：常用的85%阈值线</li>
          <li>调整滑块观察不同p值下的信息保留情况</li>
        </ul>
      </div>
    </div>
  );
}
