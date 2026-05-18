'use client';
import { useState } from 'react';

export default function StandardizationPlay() {
  const [step, setStep] = useState<'original' | 'centered' | 'standardized'>('original');

  // Original data with different scales
  const feature1 = [100, 120, 110, 130, 115]; // e.g., height in cm
  const feature2 = [2.5, 3.0, 2.8, 3.2, 2.9]; // e.g., some ratio

  const n = feature1.length;

  // Statistics for feature 1
  const mean1 = feature1.reduce((a, b) => a + b, 0) / n;
  const std1 = Math.sqrt(feature1.reduce((s, x) => s + (x - mean1) ** 2, 0) / n);

  // Statistics for feature 2
  const mean2 = feature2.reduce((a, b) => a + b, 0) / n;
  const std2 = Math.sqrt(feature2.reduce((s, x) => s + (x - mean2) ** 2, 0) / n);

  // Transformed data
  const getData = () => {
    if (step === 'original') {
      return feature1.map((x1, i) => ({ x: x1, y: feature2[i] }));
    } else if (step === 'centered') {
      return feature1.map((x1, i) => ({ x: x1 - mean1, y: feature2[i] - mean2 }));
    } else {
      return feature1.map((x1, i) => ({
        x: (x1 - mean1) / std1,
        y: (feature2[i] - mean2) / std2
      }));
    }
  };

  const data = getData();

  // Current statistics
  const currentMeanX = data.reduce((s, p) => s + p.x, 0) / n;
  const currentMeanY = data.reduce((s, p) => s + p.y, 0) / n;
  const currentStdX = Math.sqrt(data.reduce((s, p) => s + (p.x - currentMeanX) ** 2, 0) / n);
  const currentStdY = Math.sqrt(data.reduce((s, p) => s + (p.y - currentMeanY) ** 2, 0) / n);

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 标准化 (Z-Score)</h3>
        <p className="text-sm text-slate-500">z = (x - μ) / σ — 均值0，标准差1</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">变换步骤</div>
            <div className="flex gap-2">
              <button onClick={() => setStep('original')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  step === 'original' ? 'bg-rose-500 text-white' : 'bg-slate-100'
                }`}>原始</button>
              <button onClick={() => setStep('centered')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  step === 'centered' ? 'bg-rose-500 text-white' : 'bg-slate-100'
                }`}>中心化</button>
              <button onClick={() => setStep('standardized')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  step === 'standardized' ? 'bg-rose-500 text-white' : 'bg-slate-100'
                }`}>标准化</button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`rounded-lg p-3 ${Math.abs(currentMeanX) < 0.01 ? 'bg-emerald-50' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-500">X 均值</div>
              <div className="text-lg font-bold">{currentMeanX.toFixed(2)}</div>
            </div>
            <div className={`rounded-lg p-3 ${Math.abs(currentMeanY) < 0.01 ? 'bg-emerald-50' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-500">Y 均值</div>
              <div className="text-lg font-bold">{currentMeanY.toFixed(2)}</div>
            </div>
            <div className={`rounded-lg p-3 ${Math.abs(currentStdX - 1) < 0.01 ? 'bg-emerald-50' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-500">X 标准差</div>
              <div className="text-lg font-bold">{currentStdX.toFixed(2)}</div>
            </div>
            <div className={`rounded-lg p-3 ${Math.abs(currentStdY - 1) < 0.01 ? 'bg-emerald-50' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-500">Y 标准差</div>
              <div className="text-lg font-bold">{currentStdY.toFixed(2)}</div>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${
            step === 'original' ? 'bg-amber-100' : 
            step === 'centered' ? 'bg-blue-100' : 'bg-emerald-100'
          }`}>
            <div className={`text-sm font-bold ${
              step === 'original' ? 'text-amber-700' : 
              step === 'centered' ? 'text-blue-700' : 'text-emerald-700'
            }`}>
              {step === 'original' && '原始数据：不同尺度，难以比较'}
              {step === 'centered' && '中心化：均值=0，但尺度不同'}
              {step === 'standardized' && '标准化：均值=0，标准差=1 ✓'}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">变换公式</div>
            <div className="space-y-2 text-xs font-mono">
              <div className={step === 'centered' || step === 'standardized' ? 'text-blue-600' : 'text-slate-400'}>
                1. 中心化: x̃ = x - μ
              </div>
              <div className={step === 'standardized' ? 'text-emerald-600' : 'text-slate-400'}>
                2. 缩放: z = x̃ / σ
              </div>
              <div className={step === 'standardized' ? 'text-rose-600 font-bold' : 'text-slate-400'}>
                合并: z = (x - μ) / σ
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">标准化的作用</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 消除量纲差异（cm vs kg）</div>
              <div>• 使不同特征可比较</div>
              <div>• 加速梯度下降收敛</div>
              <div>• 防止大尺度特征主导模型</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridST" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridST)" />

            {/* Dynamic axes based on step */}
            {step === 'original' ? (
              <>
                <line x1="50" y1="250" x2="280" y2="250" stroke="#94a3b8" strokeWidth="1" />
                <line x1="50" y1="250" x2="50" y2="30" stroke="#94a3b8" strokeWidth="1" />
                <text x="165" y="270" fontSize="9" fill="#64748b">X (100-130)</text>
                <text x="20" y="140" fontSize="9" fill="#64748b" transform="rotate(-90 20 140)">Y (2.5-3.2)</text>
              </>
            ) : (
              <>
                <line x1="20" y1="150" x2="280" y2="150" stroke="#94a3b8" strokeWidth="1" />
                <line x1="150" y1="20" x2="150" y2="280" stroke="#94a3b8" strokeWidth="1" />
              </>
            )}

            {/* Data points */}
            {data.map((p, i) => {
              let screenX, screenY;
              if (step === 'original') {
                screenX = 50 + (p.x - 95) * 7;
                screenY = 250 - (p.y - 2.3) * 200;
              } else {
                const scale = step === 'standardized' ? 60 : 4;
                screenX = 150 + p.x * scale;
                screenY = 150 - p.y * scale;
              }
              return (
                <circle key={i} cx={screenX} cy={screenY}
                  r="8"
                  fill={step === 'original' ? '#f59e0b' : step === 'centered' ? '#3b82f6' : '#10b981'}
                  stroke="white" strokeWidth="2" />
              );
            })}

            {/* Unit circle for standardized */}
            {step === 'standardized' && (
              <>
                <circle cx="150" cy="150" r="60" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="4 2" opacity="0.5" />
                <text x="215" y="145" fontSize="9" fill="#10b981">σ=1</text>
              </>
            )}

            {/* Origin marker */}
            {step !== 'original' && (
              <circle cx="150" cy="150" r="4" fill="#ef4444" />
            )}
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {step === 'original' && '原始尺度差异大'}
            {step === 'centered' && '以原点为中心'}
            {step === 'standardized' && '单位方差，尺度一致'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>机器学习</strong>：标准化是数据预处理的标配。特别是使用梯度下降的模型（神经网络、SVM等）。
      </div>
    </div>
  );
}
