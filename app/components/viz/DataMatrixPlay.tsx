'use client';
import { useState } from 'react';

export default function DataMatrixPlay() {
  const [viewMode, setViewMode] = useState<'row' | 'column'>('row');

  // Sample data matrix (5 samples, 3 features)
  const data = [
    [2.5, 3.2, 1.8],
    [1.8, 2.9, 2.1],
    [3.1, 3.5, 1.5],
    [2.2, 2.8, 2.3],
    [2.9, 3.1, 1.9],
  ];

  const n = data.length; // samples
  const d = data[0].length; // features

  const rowColors = ['#fef3c7', '#dbeafe', '#dcfce7', '#fce7f3', '#e0e7ff'];
  const colColors = ['#fef3c7', '#d1fae5', '#dbeafe'];

  const featureNames = ['身高', '体重', '年龄'];
  const sampleNames = ['样本1', '样本2', '样本3', '样本4', '样本5'];

  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 数据矩阵的两种视角</h3>
        <p className="text-sm text-slate-500">X ∈ ℝⁿˣᴰ — 行是样本，列是特征</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">视角切换</div>
            <div className="flex gap-2">
              <button onClick={() => setViewMode('row')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  viewMode === 'row' ? 'bg-amber-500 text-white' : 'bg-slate-100'
                }`}>行向量（样本）</button>
              <button onClick={() => setViewMode('column')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  viewMode === 'column' ? 'bg-emerald-500 text-white' : 'bg-slate-100'
                }`}>列向量（特征）</button>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${viewMode === 'row' ? 'bg-amber-50' : 'bg-emerald-50'}`}>
            <div className={`text-sm font-bold ${viewMode === 'row' ? 'text-amber-700' : 'text-emerald-700'}`}>
              {viewMode === 'row' ? '行向量视角' : '列向量视角'}
            </div>
            <div className="text-xs text-slate-600 mt-1">
              {viewMode === 'row' 
                ? '每行 x⁽ⁱ⁾ ∈ ℝᴰ 是一个样本，包含 D 个特征值'
                : '每列 xⱼ ∈ ℝⁿ 是一个特征，包含 n 个样本的取值'
              }
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">矩阵维度</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50 rounded p-2">
                <span className="text-slate-500">样本数 n = </span>
                <span className="font-bold">{n}</span>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <span className="text-slate-500">特征数 D = </span>
                <span className="font-bold">{d}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">
              {viewMode === 'row' ? '样本向量' : '特征向量'}
            </div>
            <div className="space-y-1 text-xs font-mono">
              {viewMode === 'row' ? (
                data.map((row, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-12 text-slate-500">x⁽{i+1}⁾ =</span>
                    <span className="px-2 py-1 rounded" style={{ backgroundColor: rowColors[i] }}>
                      [{row.join(', ')}]
                    </span>
                  </div>
                ))
              ) : (
                [0, 1, 2].map(j => (
                  <div key={j} className="flex items-center gap-2">
                    <span className="w-12 text-slate-500">x_{j+1} =</span>
                    <span className="px-2 py-1 rounded" style={{ backgroundColor: colColors[j] }}>
                      [{data.map(row => row[j]).join(', ')}]ᵀ
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">数据矩阵 X</div>
          
          {/* Column headers */}
          <div className="flex justify-center mb-2">
            <div className="w-16"></div>
            {featureNames.map((name, j) => (
              <div key={j} className={`w-16 text-center text-xs font-medium ${
                viewMode === 'column' ? 'text-emerald-600' : 'text-slate-500'
              }`}>{name}</div>
            ))}
          </div>

          {/* Matrix with row labels */}
          <div className="flex flex-col items-center">
            {data.map((row, i) => (
              <div key={i} className="flex items-center">
                <div className={`w-16 text-xs text-right pr-2 ${
                  viewMode === 'row' ? 'text-amber-600 font-medium' : 'text-slate-500'
                }`}>{sampleNames[i]}</div>
                {row.map((val, j) => (
                  <div key={j}
                    className={`w-16 h-10 flex items-center justify-center text-sm font-mono border border-slate-200 ${
                      viewMode === 'row' ? '' : ''
                    }`}
                    style={{
                      backgroundColor: viewMode === 'row' ? rowColors[i] : colColors[j],
                      opacity: 0.8
                    }}>
                    {val.toFixed(1)}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Dimension indicator */}
          <div className="mt-4 flex justify-center items-center gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <div className="w-4 h-8 border-2 border-amber-400 rounded"></div>
              <span>n = {n} 行</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-12 h-4 border-2 border-emerald-400 rounded"></div>
              <span>D = {d} 列</span>
            </div>
          </div>

          <div className="mt-4 text-center text-xs text-slate-500">
            X ∈ ℝ<sup>{n}×{d}</sup>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>关键理解</strong>：同一矩阵，行视角关注个体样本，列视角关注特征分布。PCA、协方差分析通常用列视角。
      </div>
    </div>
  );
}
