'use client';
import { useState } from 'react';

export default function SpectralDecompPlay() {
  const [showLayer, setShowLayer] = useState([true, true]);

  // Symmetric matrix A = λ1*q1*q1^T + λ2*q2*q2^T
  const lambda1 = 4, lambda2 = 1;
  const q1 = { x: 0.707, y: 0.707 };
  const q2 = { x: -0.707, y: 0.707 };

  // Outer products
  const P1 = [[q1.x * q1.x, q1.x * q1.y], [q1.y * q1.x, q1.y * q1.y]];
  const P2 = [[q2.x * q2.x, q2.x * q2.y], [q2.y * q2.x, q2.y * q2.y]];

  // Full matrix A
  const A = [
    [lambda1 * P1[0][0] + lambda2 * P2[0][0], lambda1 * P1[0][1] + lambda2 * P2[0][1]],
    [lambda1 * P1[1][0] + lambda2 * P2[1][0], lambda1 * P1[1][1] + lambda2 * P2[1][1]]
  ];

  // Reconstructed based on selected layers
  const reconstructed = [
    [(showLayer[0] ? lambda1 * P1[0][0] : 0) + (showLayer[1] ? lambda2 * P2[0][0] : 0),
     (showLayer[0] ? lambda1 * P1[0][1] : 0) + (showLayer[1] ? lambda2 * P2[0][1] : 0)],
    [(showLayer[0] ? lambda1 * P1[1][0] : 0) + (showLayer[1] ? lambda2 * P2[1][0] : 0),
     (showLayer[0] ? lambda1 * P1[1][1] : 0) + (showLayer[1] ? lambda2 * P2[1][1] : 0)]
  ];

  const cellSize = 55;

  const renderMatrix = (m: number[][], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j}
                className="flex items-center justify-center text-sm font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {val.toFixed(2)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const scale = 60;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 谱分解可视化</h3>
        <p className="text-sm text-slate-500">A = λ1·q1q1T + λ2·q2q2T，秩-1 矩阵的叠加</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">谱分量开关</div>
            <div className="space-y-2">
              <button onClick={() => setShowLayer([!showLayer[0], showLayer[1]])}
                className={`w-full py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                  showLayer[0] ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                λ1·q1q1T (λ1 = {lambda1})
              </button>
              <button onClick={() => setShowLayer([showLayer[0], !showLayer[1]])}
                className={`w-full py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                  showLayer[1] ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                λ2·q2q2T (λ2 = {lambda2})
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex flex-wrap justify-center items-center gap-2">
              {renderMatrix(A, '原矩阵 A', '#e0e7ff')}
              <span className="text-lg text-slate-400">=</span>
              {renderMatrix(reconstructed, '重建', showLayer[0] && showLayer[1] ? '#dcfce7' : '#fef3c7')}
            </div>
            <div className={`mt-3 text-center text-sm ${showLayer[0] && showLayer[1] ? 'text-emerald-600' : 'text-amber-600'}`}>
              {showLayer[0] && showLayer[1] ? '✓ 完美重建' : '部分重建（低秩近似）'}
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-100 to-violet-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-700 mb-2">谱分解公式</div>
            <div className="font-mono text-xs text-indigo-600">
              A = Σ λi · qi · qiT<br/>
              = {showLayer[0] ? `${lambda1}·q1q1T` : ''} 
              {showLayer[0] && showLayer[1] ? ' + ' : ''}
              {showLayer[1] ? `${lambda2}·q2q2T` : ''}
              {!showLayer[0] && !showLayer[1] ? '0' : ''}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridSD" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridSD)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* q1 direction */}
            {showLayer[0] && (
              <>
                <line x1={toScreen(-q1.x * 2, -q1.y * 2).x} y1={toScreen(-q1.x * 2, -q1.y * 2).y}
                  x2={toScreen(q1.x * 2, q1.y * 2).x} y2={toScreen(q1.x * 2, q1.y * 2).y}
                  stroke="#ef4444" strokeWidth="3" opacity="0.3" />
                <line x1={cx} y1={cy} x2={toScreen(q1.x * 1.5, q1.y * 1.5).x} y2={toScreen(q1.x * 1.5, q1.y * 1.5).y}
                  stroke="#ef4444" strokeWidth="3" />
                <circle cx={toScreen(q1.x * 1.5, q1.y * 1.5).x} cy={toScreen(q1.x * 1.5, q1.y * 1.5).y} r="5" fill="#ef4444" />
                <text x={toScreen(q1.x * 1.7, q1.y * 1.7).x} y={toScreen(q1.x * 1.7, q1.y * 1.7).y}
                  fontSize="12" fill="#ef4444" fontWeight="600">q1 (λ={lambda1})</text>
              </>
            )}

            {/* q2 direction */}
            {showLayer[1] && (
              <>
                <line x1={toScreen(-q2.x * 2, -q2.y * 2).x} y1={toScreen(-q2.x * 2, -q2.y * 2).y}
                  x2={toScreen(q2.x * 2, q2.y * 2).x} y2={toScreen(q2.x * 2, q2.y * 2).y}
                  stroke="#3b82f6" strokeWidth="3" opacity="0.3" />
                <line x1={cx} y1={cy} x2={toScreen(q2.x * 1.5, q2.y * 1.5).x} y2={toScreen(q2.x * 1.5, q2.y * 1.5).y}
                  stroke="#3b82f6" strokeWidth="3" />
                <circle cx={toScreen(q2.x * 1.5, q2.y * 1.5).x} cy={toScreen(q2.x * 1.5, q2.y * 1.5).y} r="5" fill="#3b82f6" />
                <text x={toScreen(q2.x * 1.7, q2.y * 1.7).x} y={toScreen(q2.x * 1.7, q2.y * 1.7).y}
                  fontSize="12" fill="#3b82f6" fontWeight="600">q2 (λ={lambda2})</text>
              </>
            )}

            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            每个谱分量对应一个主轴方向
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>谱分解理解</strong>：矩阵 A 的作用可以分解为沿各特征向量方向的独立缩放。
        关闭某个分量相当于低秩近似，保留主要特征值对应的分量可以压缩信息。
      </div>
    </div>
  );
}
