'use client';
import React, { useState, useMemo } from 'react';

export default function PairwiseDeletionVisualizer() {
  const [selectedPair, setSelectedPair] = useState<[number, number]>([0, 1]);

  // 模拟4特征数据集，部分缺失
  const data = useMemo(() => [
    [5.1, 3.5, 1.4, 0.2],
    [null, 3.0, 1.4, 0.2],
    [4.7, 3.2, null, 0.2],
    [4.6, null, 1.5, 0.2],
    [5.0, 3.6, 1.4, null],
    [null, null, 1.3, 0.3],
    [4.4, 2.9, 1.4, 0.2],
    [4.9, 3.1, null, 0.1],
  ], []);

  const features = ['X₁', 'X₂', 'X₃', 'X₄'];

  // 计算选定特征对的可用数据点
  const { validIndices, correlation } = useMemo(() => {
    const [f1, f2] = selectedPair;
    const valid: number[] = [];
    const pairs: [number, number][] = [];

    data.forEach((row, i) => {
      if (row[f1] !== null && row[f2] !== null) {
        valid.push(i);
        pairs.push([row[f1] as number, row[f2] as number]);
      }
    });

    // 简单相关系数计算
    let corr = 0;
    if (pairs.length > 1) {
      const mean1 = pairs.reduce((s, p) => s + p[0], 0) / pairs.length;
      const mean2 = pairs.reduce((s, p) => s + p[1], 0) / pairs.length;
      const num = pairs.reduce((s, p) => s + (p[0] - mean1) * (p[1] - mean2), 0);
      const den1 = Math.sqrt(pairs.reduce((s, p) => s + (p[0] - mean1) ** 2, 0));
      const den2 = Math.sqrt(pairs.reduce((s, p) => s + (p[1] - mean2) ** 2, 0));
      corr = den1 && den2 ? num / (den1 * den2) : 0;
    }

    return { validIndices: valid, correlation: corr };
  }, [selectedPair, data]);

  const renderCell = (value: number | null, isHighlight: boolean) => {
    if (value === null) {
      return (
        <div className="w-12 h-8 flex items-center justify-center bg-red-100 border border-red-300 rounded text-red-600 text-xs font-bold">
          NaN
        </div>
      );
    }
    return (
      <div className={`w-12 h-8 flex items-center justify-center rounded border text-xs font-mono ${
        isHighlight ? 'bg-green-100 border-green-500 font-bold text-green-800' : 'bg-white border-slate-300 text-slate-700'
      }`}>
        {value.toFixed(1)}
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">🔗</span>
        <div>
          <h3 className="text-xl font-bold text-indigo-800">成对删除可视化器</h3>
          <p className="text-sm text-indigo-600">观察特征对之间的数据保留策略</p>
        </div>
      </div>

      {/* 特征对选择器 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <label className="text-sm font-semibold text-slate-700 mb-3 block">
          选择特征对计算相关性
        </label>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {features.map((f1, i) => 
            features.slice(i + 1).map((f2, j) => {
              const pair = [i, i + j + 1] as [number, number];
              const isSelected = selectedPair[0] === pair[0] && selectedPair[1] === pair[1];
              return (
                <button
                  key={`${i}-${i+j+1}`}
                  onClick={() => setSelectedPair(pair)}
                  className={`px-3 py-2 rounded-lg border-2 transition-all text-sm font-semibold ${
                    isSelected
                      ? 'bg-indigo-100 border-indigo-500 text-indigo-800'
                      : 'bg-white border-slate-200 hover:border-indigo-300 text-slate-600'
                  }`}
                >
                  {f1} × {f2}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* 数据表格 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-slate-700">
            数据集 ({data.length}行 × {features.length}列)
          </h4>
          <div className="text-xs text-indigo-600">
            绿色 = 当前特征对可用数据
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-slate-100">
                <th className="p-2 text-left font-semibold">样本</th>
                {features.map((f, i) => (
                  <th key={i} className={`p-2 text-center font-semibold ${
                    (i === selectedPair[0] || i === selectedPair[1]) ? 'text-indigo-700' : 'text-slate-700'
                  }`}>
                    {f}
                  </th>
                ))}
                <th className="p-2 text-center font-semibold">状态</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => {
                const isValid = validIndices.includes(i);
                return (
                  <tr key={i} className={`border-b border-slate-200 ${
                    isValid ? 'bg-green-50' : 'bg-slate-50'
                  }`}>
                    <td className="p-2 font-mono text-slate-600">{i}</td>
                    {row.map((val, j) => (
                      <td key={j} className="p-2 flex justify-center">
                        {renderCell(val, isValid && (j === selectedPair[0] || j === selectedPair[1]))}
                      </td>
                    ))}
                    <td className="p-2 text-center">
                      {isValid ? (
                        <span className="inline-flex items-center gap-1 text-green-700 text-xs">
                          <span>✓</span>
                          <span>保留</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-orange-600 text-xs">
                          <span>⊗</span>
                          <span>跳过</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white rounded-lg p-3 border border-slate-200">
          <div className="text-xs text-slate-600 mb-1">特征对</div>
          <div className="text-lg font-bold text-indigo-800">
            {features[selectedPair[0]]} × {features[selectedPair[1]]}
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-green-200">
          <div className="text-xs text-green-600 mb-1">可用样本数</div>
          <div className="text-2xl font-bold text-green-800">{validIndices.length}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-orange-200">
          <div className="text-xs text-orange-600 mb-1">跳过样本数</div>
          <div className="text-2xl font-bold text-orange-800">{data.length - validIndices.length}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-purple-200">
          <div className="text-xs text-purple-600 mb-1">相关系数</div>
          <div className="text-2xl font-bold text-purple-800">{correlation.toFixed(3)}</div>
        </div>
      </div>

      {/* 成对删除说明 */}
      <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl p-5 mb-4 border-l-4 border-indigo-500">
        <h4 className="font-bold text-indigo-800 mb-3">🔍 成对删除的工作原理</h4>
        <div className="space-y-2 text-sm text-indigo-900">
          <div className="flex gap-2">
            <span className="text-indigo-500">1.</span>
            <span>计算两个特征的相关性时，只需要这两个特征的数据都完整的样本</span>
          </div>
          <div className="flex gap-2">
            <span className="text-indigo-500">2.</span>
            <span>其他特征的缺失值不影响该特征对的计算（灰色背景行被跳过）</span>
          </div>
          <div className="flex gap-2">
            <span className="text-indigo-500">3.</span>
            <span>不同特征对使用的样本可能不同，最大化数据利用率</span>
          </div>
        </div>
      </div>

      {/* 对比：完全删除 vs 成对删除 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <h4 className="font-bold text-slate-800 mb-3">⚖️ 完全删除 vs 成对删除</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-red-50 rounded-lg p-3 border border-red-200">
            <div className="font-semibold text-red-800 mb-2 flex items-center gap-2">
              <span>❌</span>
              <span>完全删除（Listwise）</span>
            </div>
            <div className="text-xs text-red-700 space-y-1">
              <div>• 删除任何包含缺失值的行</div>
              <div>• 本例中只剩{data.filter(row => row.every(v => v !== null)).length}个样本</div>
              <div>• 浪费大量信息</div>
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-3 border border-green-200">
            <div className="font-semibold text-green-800 mb-2 flex items-center gap-2">
              <span>✓</span>
              <span>成对删除（Pairwise）</span>
            </div>
            <div className="text-xs text-green-700 space-y-1">
              <div>• 每对特征独立计算</div>
              <div>• 本例中{features[selectedPair[0]]}×{features[selectedPair[1]]}有{validIndices.length}个样本</div>
              <div>• 最大化数据利用</div>
            </div>
          </div>
        </div>
      </div>

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4 border-l-4 border-indigo-500">
        <div className="text-sm font-bold text-indigo-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-indigo-700 space-y-1">
          <li>• 切换不同的特征对，观察可用样本数的变化</li>
          <li>• 注意：不同特征对的样本数可能不同，导致协方差矩阵不一致</li>
          <li>• 对比完全删除（只保留完整行）会损失多少数据</li>
          <li>• 思考：成对删除适合计算相关性，但对某些算法可能引入问题</li>
        </ul>
      </div>
    </div>
  );
}
