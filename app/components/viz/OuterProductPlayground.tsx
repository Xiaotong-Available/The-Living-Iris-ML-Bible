'use client';
import { useState } from 'react';

export default function OuterProductPlayground() {
  const [x1, setX1] = useState(1);
  const [x2, setX2] = useState(2);
  const [x3, setX3] = useState(3);
  const [y1, setY1] = useState(4);
  const [y2, setY2] = useState(5);

  const x = [x1, x2, x3];
  const y = [y1, y2];
  const result = x.map(xi => y.map(yi => xi * yi));

  return (
    <div className="bg-gradient-to-br from-rose-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 向量外积构建器</h3>
        <p className="text-sm text-slate-500">调整向量 x 和 y，观察外积矩阵 xyᵀ 如何生成</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-amber-400"></div>
              <span className="font-medium text-slate-700">列向量 x (3×1)</span>
            </div>
            <div className="space-y-2">
              {[x1, x2, x3].map((val, i) => (
                <label key={i} className="flex items-center gap-2 text-sm text-slate-600">
                  x{i + 1} = {val}
                  <input type="range" min="-5" max="5" step="1" value={val}
                    onChange={(e) => {
                      const v = parseInt(e.target.value);
                      if (i === 0) setX1(v);
                      else if (i === 1) setX2(v);
                      else setX3(v);
                    }}
                    className="flex-1 h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-500" />
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-blue-400"></div>
              <span className="font-medium text-slate-700">行向量 yᵀ (1×2)</span>
            </div>
            <div className="space-y-2">
              {[y1, y2].map((val, i) => (
                <label key={i} className="flex items-center gap-2 text-sm text-slate-600">
                  y{i + 1} = {val}
                  <input type="range" min="-5" max="5" step="1" value={val}
                    onChange={(e) => {
                      const v = parseInt(e.target.value);
                      if (i === 0) setY1(v);
                      else setY2(v);
                    }}
                    className="flex-1 h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-500" />
                </label>
              ))}
            </div>
          </div>

          {/* Key insight */}
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-700 mb-2">🔍 观察秩1特性</div>
            <div className="text-xs text-purple-600 space-y-1">
              <div>第1行 / 第2行 = {x[1] !== 0 ? (x[0] / x[1]).toFixed(2) : '∞'}</div>
              <div>第2行 / 第3行 = {x[2] !== 0 ? (x[1] / x[2]).toFixed(2) : '∞'}</div>
              <div className="mt-2 text-purple-700">每行都是第一行的倍数 → 秩 = 1</div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-3">
            {/* Column vector x */}
            <div className="text-center">
              <div className="text-xs text-slate-500 mb-1">x</div>
              <div className="flex flex-col gap-1">
                {x.map((val, i) => (
                  <div key={i} className="w-12 h-10 bg-amber-100 border-2 border-amber-400 rounded flex items-center justify-center">
                    <span className="font-bold text-amber-700">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xl text-slate-400">⊗</div>

            {/* Row vector y */}
            <div className="text-center">
              <div className="text-xs text-slate-500 mb-1">yᵀ</div>
              <div className="flex gap-1">
                {y.map((val, i) => (
                  <div key={i} className="w-12 h-10 bg-blue-100 border-2 border-blue-400 rounded flex items-center justify-center">
                    <span className="font-bold text-blue-700">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xl text-slate-400">=</div>

            {/* Result matrix */}
            <div className="text-center">
              <div className="text-xs text-slate-500 mb-1">xyᵀ (3×2)</div>
              <div className="flex flex-col gap-1">
                {result.map((row, i) => (
                  <div key={i} className="flex gap-1">
                    {row.map((val, j) => {
                      const intensity = Math.min(Math.abs(val) / 25, 1);
                      const bgColor = val >= 0 
                        ? `rgba(34, 197, 94, ${intensity * 0.5 + 0.1})`
                        : `rgba(239, 68, 68, ${intensity * 0.5 + 0.1})`;
                      return (
                        <div key={j} className="w-12 h-10 rounded flex items-center justify-center border"
                          style={{ backgroundColor: bgColor, borderColor: val >= 0 ? '#22c55e' : '#ef4444' }}>
                          <span className={`font-bold ${val >= 0 ? 'text-green-800' : 'text-red-800'}`}>{val}</span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Calculation breakdown */}
          <div className="mt-6 bg-slate-50 rounded-lg p-3">
            <div className="text-xs text-slate-500 mb-2">计算过程：每个元素 = x的元素 × y的元素</div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {result.map((row, i) => row.map((val, j) => (
                <div key={`${i}-${j}`} className="bg-white rounded px-2 py-1 text-slate-600">
                  [{i + 1},{j + 1}]: {x[i]} × {y[j]} = {val}
                </div>
              )))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
