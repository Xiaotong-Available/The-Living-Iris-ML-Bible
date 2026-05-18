'use client';
import { useState } from 'react';

export default function BayesianBlendVisualizer() {
  const [priorWeight, setPriorWeight] = useState(0.5);
  
  const priorMean = 0.3;
  const likelihoodMean = 0.7;
  const posteriorMean = priorWeight * priorMean + (1 - priorWeight) * likelihoodMean;

  const width = 400, height = 200;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const scaleX = (x: number) => margin.left + x * chartW;
  const scaleY = (i: number) => margin.top + (i / 3) * chartH;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎨 贝叶斯融合可视化</h3>
        <p className="text-sm text-slate-500">先验与似然的加权融合</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">先验权重</div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>先验: {priorWeight.toFixed(2)}</span>
                <span>似然: {(1 - priorWeight).toFixed(2)}</span>
              </div>
              <input type="range" min={0} max={1} step={0.05} value={priorWeight} onChange={e => setPriorWeight(parseFloat(e.target.value))} className="w-full accent-indigo-500" />
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">融合结果</div>
            <div className="text-xs text-indigo-700 space-y-1">
              <div>先验均值: {priorMean.toFixed(2)}</div>
              <div>似然均值: {likelihoodMean.toFixed(2)}</div>
              <div className="font-bold">后验均值: {posteriorMean.toFixed(2)}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="#fafafa" stroke="#e2e8f0" />

            <line x1={scaleX(priorMean)} y1={scaleY(0)} x2={scaleX(priorMean)} y2={scaleY(0.8)} stroke="#6366f1" strokeWidth={3} />
            <circle cx={scaleX(priorMean)} cy={scaleY(0)} r={6} fill="#6366f1" />
            <text x={scaleX(priorMean)} y={scaleY(0) - 10} textAnchor="middle" fontSize="10" fill="#6366f1" fontWeight="bold">先验</text>

            <line x1={scaleX(likelihoodMean)} y1={scaleY(1)} x2={scaleX(likelihoodMean)} y2={scaleY(1.8)} stroke="#3b82f6" strokeWidth={3} />
            <circle cx={scaleX(likelihoodMean)} cy={scaleY(1)} r={6} fill="#3b82f6" />
            <text x={scaleX(likelihoodMean)} y={scaleY(1) - 10} textAnchor="middle" fontSize="10" fill="#3b82f6" fontWeight="bold">似然</text>

            <line x1={scaleX(posteriorMean)} y1={scaleY(2)} x2={scaleX(posteriorMean)} y2={scaleY(2.8)} stroke="#a855f7" strokeWidth={4} />
            <circle cx={scaleX(posteriorMean)} cy={scaleY(2)} r={8} fill="#a855f7" />
            <text x={scaleX(posteriorMean)} y={scaleY(2) - 12} textAnchor="middle" fontSize="11" fill="#a855f7" fontWeight="bold">后验</text>

            <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map(v => (
              <text key={v} x={scaleX(v)} y={margin.top + chartH + 16} textAnchor="middle" fontSize="9" fill="#64748b">{v.toFixed(1)}</text>
            ))}
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        后验是先验与似然的加权平均。调节权重观察后验位置的变化。权重反映对先验信念的信心程度。
      </div>
    </div>
  );
}
