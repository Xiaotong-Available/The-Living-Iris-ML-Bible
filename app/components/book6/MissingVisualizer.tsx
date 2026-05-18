'use client';
import React, { useState, useMemo } from 'react';

export default function MissingVisualizer() {
  const [missingRate, setMissingRate] = useState(0.3);
  const [seed, setSeed] = useState(42);
  const [rows, setRows] = useState(150);
  const [cols] = useState(4);

  const matrix = useMemo(() => {
    const result: boolean[][] = [];
    let rng = seed;
    for (let i = 0; i < rows; i++) {
      const row: boolean[] = [];
      for (let j = 0; j < cols; j++) {
        rng = (rng * 1103515245 + 12345) & 0x7fffffff;
        row.push((rng / 0x7fffffff) < missingRate);
      }
      result.push(row);
    }
    return result;
  }, [missingRate, seed, rows, cols]);

  const stats = useMemo(() => {
    const total = rows * cols;
    const missing = matrix.flat().filter(x => x).length;
    const colMissing = Array(cols).fill(0).map((_, j) => 
      matrix.filter(row => row[j]).length
    );
    return { total, missing, rate: missing / total, colMissing };
  }, [matrix, rows, cols]);

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border-2 border-orange-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">🔍</span>
        <div>
          <h3 className="text-xl font-bold text-orange-800">缺失值模式可视化器</h3>
          <p className="text-sm text-orange-600">交互式探索数据缺失模式</p>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              缺失率：{(missingRate * 100).toFixed(0)}%
            </label>
            <input
              type="range"
              min={0}
              max={0.8}
              step={0.05}
              value={missingRate}
              onChange={(e) => setMissingRate(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              样本数：{rows}
            </label>
            <input
              type="range"
              min={10}
              max={150}
              step={10}
              value={rows}
              onChange={(e) => setRows(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              随机种子
            </label>
            <input
              type="number"
              value={seed}
              onChange={(e) => setSeed(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white rounded-lg p-3 border border-orange-200">
          <div className="text-xs text-orange-600 mb-1">总元素数</div>
          <div className="text-2xl font-bold text-orange-800">{stats.total}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-red-200">
          <div className="text-xs text-red-600 mb-1">缺失值数量</div>
          <div className="text-2xl font-bold text-red-800">{stats.missing}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-green-200">
          <div className="text-xs text-green-600 mb-1">完整值数量</div>
          <div className="text-2xl font-bold text-green-800">{stats.total - stats.missing}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-purple-200">
          <div className="text-xs text-purple-600 mb-1">实际缺失率</div>
          <div className="text-2xl font-bold text-purple-800">{(stats.rate * 100).toFixed(1)}%</div>
        </div>
      </div>

      {/* 热图可视化 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="text-sm font-semibold text-slate-700 mb-3">缺失值热图（行×列）</div>
        <div className="overflow-auto" style={{ maxHeight: '400px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 16px)`,
            gap: 2,
            justifyContent: 'start'
          }}>
            {matrix.flatMap((r, i) => r.map((cell, j) => (
              <div
                key={`${i}-${j}`}
                title={`Row ${i}, Col ${j}: ${cell ? '缺失' : '完整'}`}
                className="transition-all hover:scale-150 cursor-pointer"
                style={{
                  width: 16,
                  height: 16,
                  background: cell ? '#dc2626' : '#10b981',
                  borderRadius: 2
                }}
              />
            )))}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-600 rounded"></div>
            <span className="text-slate-600">缺失值</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-slate-600">完整值</span>
          </div>
        </div>
      </div>

      {/* 按列统计 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="text-sm font-semibold text-slate-700 mb-3">各特征缺失统计</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['花萼长度', '花萼宽度', '花瓣长度', '花瓣宽度'].map((name, j) => (
            <div key={j} className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs text-slate-600 mb-2">{name}</div>
              <div className="text-lg font-bold text-slate-800">
                {stats.colMissing[j]}
                <span className="text-xs font-normal text-slate-500 ml-1">
                  / {rows}
                </span>
              </div>
              <div className="text-xs text-orange-600 mt-1">
                {((stats.colMissing[j] / rows) * 100).toFixed(1)}% 缺失
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg p-4 border-l-4 border-orange-500">
        <div className="text-sm font-bold text-orange-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-orange-700 space-y-1">
          <li>• 尝试调整缺失率，观察热图变化</li>
          <li>• 增加样本数，观察缺失值分布的统计规律</li>
          <li>• 改变随机种子，生成不同的缺失模式</li>
          <li>• 观察是否有某些列的缺失率特别高</li>
        </ul>
      </div>
    </div>
  );
}


