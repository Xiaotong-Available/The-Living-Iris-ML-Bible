'use client';
import { useState } from 'react';

export default function BayesianUpdateLab() {
  const [prior, setPrior] = useState(0.5);
  const [likelihood, setLikelihood] = useState(0.8);
  const [evidence, setEvidence] = useState(0.6);

  const posterior = (prior * likelihood) / evidence;

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🔬 贝叶斯更新实验室</h3>
        <p className="text-sm text-slate-500">先验 × 似然 / 证据 = 后验</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">先验概率 P(H)</div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>{prior.toFixed(2)}</span>
              </div>
              <input type="range" min={0.1} max={0.9} step={0.05} value={prior} onChange={e => setPrior(parseFloat(e.target.value))} className="w-full accent-violet-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">似然 P(E|H)</div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>{likelihood.toFixed(2)}</span>
              </div>
              <input type="range" min={0.1} max={0.9} step={0.05} value={likelihood} onChange={e => setLikelihood(parseFloat(e.target.value))} className="w-full accent-purple-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">证据 P(E)</div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>{evidence.toFixed(2)}</span>
              </div>
              <input type="range" min={0.1} max={0.9} step={0.05} value={evidence} onChange={e => setEvidence(parseFloat(e.target.value))} className="w-full accent-indigo-500" />
            </div>
          </div>

          <div className="bg-violet-100 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-800 mb-2">贝叶斯公式</div>
            <div className="text-xs text-violet-700 font-mono text-center">
              P(H|E) = P(H) × P(E|H) / P(E)
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="text-center mb-4">
              <div className="text-2xl font-bold text-violet-600">后验概率</div>
              <div className="text-5xl font-bold text-violet-700 my-4">{posterior.toFixed(3)}</div>
              <div className="text-sm text-slate-500">P(H|E) = ({prior.toFixed(2)} × {likelihood.toFixed(2)}) / {evidence.toFixed(2)}</div>
            </div>

            <div className="h-8 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-300" style={{ width: `${posterior * 100}%` }}></div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-violet-50 rounded-lg p-4 text-center">
              <div className="text-xs text-violet-600 mb-1">先验</div>
              <div className="text-2xl font-bold text-violet-700">{prior.toFixed(2)}</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <div className="text-xs text-purple-600 mb-1">似然</div>
              <div className="text-2xl font-bold text-purple-700">{likelihood.toFixed(2)}</div>
            </div>
            <div className="bg-indigo-50 rounded-lg p-4 text-center">
              <div className="text-xs text-indigo-600 mb-1">证据</div>
              <div className="text-2xl font-bold text-indigo-700">{evidence.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        贝叶斯更新：结合先验信念和新证据，计算后验概率。后验 = (先验 × 似然) / 证据。
      </div>
    </div>
  );
}
