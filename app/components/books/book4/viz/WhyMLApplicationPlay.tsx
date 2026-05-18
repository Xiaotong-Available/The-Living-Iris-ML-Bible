'use client';
import { useState, useMemo } from 'react';

export default function WhyMLApplicationPlay() {
  const [task, setTask] = useState<'regression' | 'classification'>('regression');

  // Sample data
  const data = useMemo(() => [
    { x: 1, y: 1.8, label: 0 }, { x: 1.5, y: 2.3, label: 0 },
    { x: 2, y: 2.6, label: 0 }, { x: 2.5, y: 3.1, label: 0 },
    { x: 3, y: 3.4, label: 0 }, { x: 3.5, y: 3.9, label: 1 },
    { x: 4, y: 4.2, label: 1 }, { x: 4.5, y: 4.6, label: 1 },
    { x: 5, y: 5.1, label: 1 }, { x: 5.5, y: 5.4, label: 1 }
  ], []);

  // Linear regression: y = mx + b
  const n = data.length;
  const sumX = data.reduce((s, p) => s + p.x, 0);
  const sumY = data.reduce((s, p) => s + p.y, 0);
  const sumXY = data.reduce((s, p) => s + p.x * p.y, 0);
  const sumX2 = data.reduce((s, p) => s + p.x * p.x, 0);
  const m = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const b = (sumY - m * sumX) / n;

  const scale = 35;
  const ox = 40, oy = 250;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-amber-500/20 rounded-full text-amber-300 text-sm mb-2">
          🎮 机器学习的线性代数基础
        </div>
        <h3 className="text-xl font-bold">回归与分类：矩阵运算无处不在</h3>
      </div>

      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => setTask('regression')}
          className={`px-4 py-2 rounded-lg font-medium transition ${task === 'regression' ? 'bg-blue-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📈 线性回归
        </button>
        <button onClick={() => setTask('classification')}
          className={`px-4 py-2 rounded-lg font-medium transition ${task === 'classification' ? 'bg-emerald-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          ✂️ 线性分类
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 300 280" className="w-full">
            <rect x="0" y="0" width="300" height="280" fill="#1e293b" rx="8" />
            
            {[0,1,2,3,4,5,6].map(i => (
              <g key={i}>
                <line x1={ox + i * scale} y1="20" x2={ox + i * scale} y2="260" stroke="#334155" strokeWidth="0.5" />
                <line x1="20" y1={oy - i * scale} x2="280" y2={oy - i * scale} stroke="#334155" strokeWidth="0.5" />
              </g>
            ))}

            <line x1="20" y1={oy} x2="280" y2={oy} stroke="#475569" strokeWidth="1" />
            <line x1={ox} y1="20" x2={ox} y2="260" stroke="#475569" strokeWidth="1" />

            {task === 'regression' ? (
              <>
                <line x1={ox} y1={oy - b * scale} x2={ox + 6 * scale} y2={oy - (m * 6 + b) * scale}
                  stroke="#3b82f6" strokeWidth="3" />
                {data.map((p, i) => (
                  <g key={i}>
                    <line x1={ox + p.x * scale} y1={oy - p.y * scale}
                      x2={ox + p.x * scale} y2={oy - (m * p.x + b) * scale}
                      stroke="#ef4444" strokeWidth="1" strokeDasharray="2" />
                    <circle cx={ox + p.x * scale} cy={oy - p.y * scale}
                      r="6" fill="#f59e0b" stroke="white" strokeWidth="1" />
                  </g>
                ))}
                <text x="150" y="25" fontSize="11" fill="#3b82f6" textAnchor="middle">
                  y = {m.toFixed(2)}x + {b.toFixed(2)}
                </text>
              </>
            ) : (
              <>
                <line x1={ox + 3.2 * scale} y1="20" x2={ox + 3.2 * scale} y2="260"
                  stroke="#10b981" strokeWidth="3" />
                <rect x={ox} y="20" width={3.2 * scale} height="240" fill="#3b82f610" />
                <rect x={ox + 3.2 * scale} y="20" width={2.8 * scale} height="240" fill="#ef444410" />
                {data.map((p, i) => (
                  <circle key={i} cx={ox + p.x * scale} cy={oy - p.y * scale}
                    r="8" fill={p.label === 0 ? '#3b82f6' : '#ef4444'} stroke="white" strokeWidth="2" />
                ))}
                <text x="150" y="25" fontSize="11" fill="#10b981" textAnchor="middle">
                  决策边界: x = 3.2
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-2">
              {task === 'regression' ? '📈 最小二乘回归' : '✂️ 线性分类器'}
            </div>
            <div className="text-sm text-slate-300 space-y-2">
              {task === 'regression' ? (
                <>
                  <p><strong>目标</strong>：找 w 使 ‖Xw - y‖² 最小</p>
                  <p><strong>解</strong>：w = (XᵀX)⁻¹Xᵀy</p>
                  <p>红色虚线 = 残差（预测误差）</p>
                </>
              ) : (
                <>
                  <p><strong>目标</strong>：找超平面 wᵀx + b = 0 分开两类</p>
                  <p><strong>预测</strong>：sign(wᵀx + b)</p>
                  <p>蓝/红区域 = 不同类别的预测区</p>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-500/20 rounded-xl p-3 text-center">
              <div className="text-xs text-slate-400">回归</div>
              <div className="font-mono text-blue-400 text-sm">w = (XᵀX)⁻¹Xᵀy</div>
            </div>
            <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
              <div className="text-xs text-slate-400">分类</div>
              <div className="font-mono text-emerald-400 text-sm">ŷ = sign(wᵀx)</div>
            </div>
          </div>

          <div className="bg-amber-500/20 border border-amber-500/30 rounded-xl p-4">
            <div className="font-bold text-amber-300 mb-2">💡 线性代数无处不在</div>
            <p className="text-sm text-slate-300">
              回归：矩阵求逆、最小二乘<br/>
              分类：超平面、内积判别<br/>
              降维：SVD、特征分解<br/>
              神经网络：矩阵乘法层
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="bg-blue-500/20 rounded-xl p-3 text-center">
          <div className="text-lg mb-1">📈</div>
          <div className="font-bold text-blue-300 text-sm">回归</div>
          <div className="text-xs text-slate-400">预测连续值</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-lg mb-1">✂️</div>
          <div className="font-bold text-emerald-300 text-sm">分类</div>
          <div className="text-xs text-slate-400">预测类别</div>
        </div>
        <div className="bg-purple-500/20 rounded-xl p-3 text-center">
          <div className="text-lg mb-1">📉</div>
          <div className="font-bold text-purple-300 text-sm">降维</div>
          <div className="text-xs text-slate-400">PCA/SVD</div>
        </div>
        <div className="bg-rose-500/20 rounded-xl p-3 text-center">
          <div className="text-lg mb-1">🧠</div>
          <div className="font-bold text-rose-300 text-sm">神经网络</div>
          <div className="text-xs text-slate-400">矩阵乘法</div>
        </div>
      </div>
    </div>
  );
}
