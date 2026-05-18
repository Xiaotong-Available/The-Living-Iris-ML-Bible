'use client';
import { useState } from 'react';

export default function PCAStepsPlay() {
  const [step, setStep] = useState(0);

  const steps = [
    { name: '原始数据', desc: '2D 数据点，有相关性' },
    { name: '中心化', desc: '减去均值，移到原点' },
    { name: '协方差矩阵', desc: '计算 Σ = (1/n)X̃ᵀX̃' },
    { name: '特征分解', desc: '求 Σ 的特征值和特征向量' },
    { name: '主成分', desc: '按特征值大小排序' },
    { name: '投影降维', desc: '保留前 k 个主成分' },
  ];

  // Sample data points
  const rawData = [
    { x: 2, y: 3 }, { x: 3, y: 4.2 }, { x: 4, y: 5.1 },
    { x: 2.5, y: 3.8 }, { x: 3.5, y: 4.5 }, { x: 4.5, y: 5.8 },
    { x: 1.5, y: 2.5 }, { x: 3.2, y: 4.1 },
  ];

  // Calculate mean
  const meanX = rawData.reduce((s, p) => s + p.x, 0) / rawData.length;
  const meanY = rawData.reduce((s, p) => s + p.y, 0) / rawData.length;

  // Centered data
  const centeredData = rawData.map(p => ({ x: p.x - meanX, y: p.y - meanY }));

  // Simulated eigenvalues and eigenvectors
  const lambda1 = 1.8, lambda2 = 0.2;
  const angle = 40 * Math.PI / 180;
  const v1 = { x: Math.cos(angle), y: Math.sin(angle) };
  const v2 = { x: -Math.sin(angle), y: Math.cos(angle) };

  const scale = 40;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number, centered: boolean) => {
    if (centered || step >= 1) {
      return { x: cx + x * scale, y: cy - y * scale };
    }
    return { x: 50 + (x - 1) * 40, y: 280 - (y - 2) * 50 };
  };

  const data = step >= 1 ? centeredData : rawData;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 PCA 步骤详解</h3>
        <p className="text-sm text-slate-500">从原始数据到主成分的完整流程</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">步骤 {step + 1}/{steps.length}</div>
            <div className="flex flex-wrap gap-1">
              {steps.map((s, i) => (
                <button key={i} onClick={() => setStep(i)}
                  className={`px-2 py-1 text-xs rounded font-medium transition ${
                    step === i ? 'bg-indigo-500 text-white' : 'bg-slate-100 hover:bg-slate-200'
                  }`}>
                  {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-lg font-bold text-indigo-700">{steps[step].name}</div>
            <div className="text-sm text-indigo-600 mt-1">{steps[step].desc}</div>
          </div>

          {step === 0 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">原始数据</div>
              <div className="text-xs text-slate-600">
                {rawData.length} 个样本，2 个特征，存在正相关
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">中心化</div>
              <div className="font-mono text-xs bg-slate-50 rounded p-2">
                <div>μₓ = {meanX.toFixed(2)}, μᵧ = {meanY.toFixed(2)}</div>
                <div>x̃ = x - μ</div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">协方差矩阵</div>
              <div className="flex justify-center">
                <div className="font-mono text-sm">
                  Σ = (1/n) X̃ᵀX̃
                </div>
              </div>
            </div>
          )}

          {step >= 3 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">特征值</div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-indigo-50 rounded p-2 text-center">
                  <div className="text-xs text-indigo-500">λ₁</div>
                  <div className="text-xl font-bold text-indigo-700">{lambda1}</div>
                  <div className="text-xs text-slate-500">{(lambda1 / (lambda1 + lambda2) * 100).toFixed(0)}% 方差</div>
                </div>
                <div className="bg-violet-50 rounded p-2 text-center">
                  <div className="text-xs text-violet-500">λ₂</div>
                  <div className="text-xl font-bold text-violet-700">{lambda2}</div>
                  <div className="text-xs text-slate-500">{(lambda2 / (lambda1 + lambda2) * 100).toFixed(0)}% 方差</div>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="bg-emerald-100 rounded-lg p-3">
              <div className="text-sm font-medium text-emerald-700">降维结果</div>
              <div className="text-xs text-emerald-600 mt-1">
                保留 PC1，丢弃 PC2，保留 {(lambda1 / (lambda1 + lambda2) * 100).toFixed(0)}% 信息
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <button onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="flex-1 py-2 rounded-lg bg-slate-100 font-medium disabled:opacity-50">
              ← 上一步
            </button>
            <button onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
              disabled={step === steps.length - 1}
              className="flex-1 py-2 rounded-lg bg-indigo-500 text-white font-medium disabled:opacity-50">
              下一步 →
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridPCA" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridPCA)" />

            {step >= 1 && (
              <>
                <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
                <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />
              </>
            )}

            {/* Principal components (step >= 3) */}
            {step >= 3 && (
              <>
                <line x1={cx - v1.x * 100} y1={cy + v1.y * 100}
                  x2={cx + v1.x * 100} y2={cy - v1.y * 100}
                  stroke="#6366f1" strokeWidth="3" />
                <text x={cx + v1.x * 110} y={cy - v1.y * 110}
                  fontSize="11" fill="#6366f1" fontWeight="600">PC1</text>

                <line x1={cx - v2.x * 50} y1={cy + v2.y * 50}
                  x2={cx + v2.x * 50} y2={cy - v2.y * 50}
                  stroke="#a855f7" strokeWidth="2" strokeDasharray={step === 5 ? "4 2" : "0"} 
                  opacity={step === 5 ? 0.4 : 1} />
                {step < 5 && (
                  <text x={cx + v2.x * 60} y={cy - v2.y * 60}
                    fontSize="11" fill="#a855f7" fontWeight="600">PC2</text>
                )}
              </>
            )}

            {/* Projections to PC1 (step 5) */}
            {step === 5 && centeredData.map((p, i) => {
              const proj = (p.x * v1.x + p.y * v1.y);
              const px = proj * v1.x;
              const py = proj * v1.y;
              return (
                <line key={`proj-${i}`}
                  x1={toScreen(p.x, p.y, true).x}
                  y1={toScreen(p.x, p.y, true).y}
                  x2={toScreen(px, py, true).x}
                  y2={toScreen(px, py, true).y}
                  stroke="#10b981" strokeWidth="1" strokeDasharray="3 2" />
              );
            })}

            {/* Data points */}
            {data.map((p, i) => (
              <circle key={i}
                cx={toScreen(p.x, p.y, step >= 1).x}
                cy={toScreen(p.x, p.y, step >= 1).y}
                r="6"
                fill={step === 5 ? '#10b981' : '#6366f1'}
                stroke="white" strokeWidth="2" />
            ))}

            {/* Mean point */}
            {step >= 1 && (
              <circle cx={cx} cy={cy} r="4" fill="#ef4444" stroke="white" strokeWidth="2" />
            )}
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {step === 0 && '原始数据分布'}
            {step === 1 && '以均值为原点'}
            {step >= 3 && step < 5 && 'PC1 方差最大方向'}
            {step === 5 && '投影到 PC1（降维）'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>PCA 核心</strong>：找到方差最大的正交方向，按重要性排序，保留前 k 个实现降维。
      </div>
    </div>
  );
}
