'use client';
import React, { useState, useMemo } from 'react';

export default function FrequentistInferencePlay() {
  const [n, setN] = useState(30);
  const [numSamples, setNumSamples] = useState(100);
  const [distribution, setDistribution] = useState<'uniform' | 'exponential' | 'bimodal'>('uniform');

  // Generate population data
  const sampleMeans = useMemo(() => {
    const means = [];
    for (let i = 0; i < numSamples; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        let value;
        if (distribution === 'uniform') {
          value = Math.random() * 10;
        } else if (distribution === 'exponential') {
          value = -Math.log(Math.random()) * 2;
        } else {
          // bimodal
          value = Math.random() < 0.5 ? Math.random() * 3 + 2 : Math.random() * 3 + 8;
        }
        sum += value;
      }
      means.push(sum / n);
    }
    return means;
  }, [n, numSamples, distribution]);

  const meanOfMeans = useMemo(() => {
    return sampleMeans.reduce((sum, val) => sum + val, 0) / sampleMeans.length;
  }, [sampleMeans]);

  const stdOfMeans = useMemo(() => {
    const variance = sampleMeans.reduce((sum, val) => sum + Math.pow(val - meanOfMeans, 2), 0) / (sampleMeans.length - 1);
    return Math.sqrt(variance);
  }, [sampleMeans, meanOfMeans]);

  // Create histogram
  const bins = 20;
  const minVal = Math.min(...sampleMeans);
  const maxVal = Math.max(...sampleMeans);
  const binWidth = (maxVal - minVal) / bins;

  const histogram = useMemo(() => {
    const hist = new Array(bins).fill(0);
    sampleMeans.forEach(val => {
      const binIndex = Math.min(Math.floor((val - minVal) / binWidth), bins - 1);
      hist[binIndex]++;
    });
    return hist;
  }, [sampleMeans, minVal, binWidth, bins]);

  const maxCount = Math.max(...histogram);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          中心极限定理演示
        </h3>
        <p className="text-sm text-slate-600">
          观察样本均值的分布如何趋近正态分布
        </p>
      </div>

      {/* 参数控制 */}
      <div className="grid md:grid-cols-3 gap-4 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <label className="text-xs font-medium text-blue-700 block mb-2">
            样本大小 n: {n}
          </label>
          <input
            type="range"
            min="5"
            max="100"
            value={n}
            onChange={(e) => setN(parseInt(e.target.value))}
            className="w-full h-1 bg-blue-200 rounded"
          />
        </div>

        <div className="bg-green-50 rounded-lg p-3">
          <label className="text-xs font-medium text-green-700 block mb-2">
            抽样次数: {numSamples}
          </label>
          <input
            type="range"
            min="50"
            max="500"
            step="50"
            value={numSamples}
            onChange={(e) => setNumSamples(parseInt(e.target.value))}
            className="w-full h-1 bg-green-200 rounded"
          />
        </div>

        <div className="bg-purple-50 rounded-lg p-3">
          <label className="text-xs font-medium text-purple-700 block mb-2">
            总体分布
          </label>
          <select
            value={distribution}
            onChange={(e) => setDistribution(e.target.value as any)}
            className="w-full px-2 py-1 bg-white border border-purple-200 rounded text-sm"
          >
            <option value="uniform">均匀分布</option>
            <option value="exponential">指数分布</option>
            <option value="bimodal">双峰分布</option>
          </select>
        </div>
      </div>

      {/* 直方图 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-4">
        <h4 className="font-bold text-blue-800 mb-3">样本均值分布</h4>
        <svg width="100%" height="250" viewBox="0 0 600 250" className="bg-white rounded-lg">
          {/* Axes */}
          <line x1="50" y1="200" x2="550" y2="200" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="200" x2="50" y2="20" stroke="#475569" strokeWidth="2" />

          {/* Histogram */}
          {histogram.map((count, i) => {
            const barHeight = (count / maxCount) * 170;
            const x = 50 + (i / bins) * 500;
            const barWidth = 500 / bins;
            return (
              <rect
                key={i}
                x={x}
                y={200 - barHeight}
                width={barWidth - 2}
                height={barHeight}
                fill="#3b82f6"
                opacity="0.7"
              />
            );
          })}

          {/* Mean line */}
          <line
            x1={50 + ((meanOfMeans - minVal) / (maxVal - minVal)) * 500}
            y1="20"
            x2={50 + ((meanOfMeans - minVal) / (maxVal - minVal)) * 500}
            y2="200"
            stroke="#ef4444"
            strokeWidth="3"
            strokeDasharray="5,5"
          />

          {/* Labels */}
          <text x="300" y="235" textAnchor="middle" className="text-sm fill-slate-600 font-medium">样本均值</text>
          <text x="25" y="110" textAnchor="middle" className="text-sm fill-slate-600 font-medium" transform="rotate(-90 25 110)">频数</text>
        </svg>

        <div className="flex items-center justify-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 opacity-70 rounded"></div>
            <span className="text-slate-700">样本均值分布</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-red-500 border-dashed border-2 border-red-500"></div>
            <span className="text-slate-700">均值</span>
          </div>
        </div>
      </div>

      {/* 统计量 */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-3">
          <div className="text-xs text-blue-600 font-medium mb-1">样本均值的均值</div>
          <div className="text-2xl font-bold text-blue-700">{meanOfMeans.toFixed(3)}</div>
          <div className="text-xs text-slate-600 mt-1">E(X̅)</div>
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 rounded-r-lg p-3">
          <div className="text-xs text-green-600 font-medium mb-1">样本均值的标准差</div>
          <div className="text-2xl font-bold text-green-700">{stdOfMeans.toFixed(3)}</div>
          <div className="text-xs text-slate-600 mt-1">σ/√n</div>
        </div>
      </div>

      {/* 中心极限定理说明 */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4">
        <h4 className="font-bold text-indigo-800 mb-3">中心极限定理 (CLT)</h4>
        <div className="bg-white rounded-lg p-3 mb-3">
          <div className="font-mono text-xs text-center mb-2">
            X̅ ~ N(μ, σ²/n)
          </div>
          <p className="text-sm text-slate-700">
            当样本量 n 足够大时，无论总体分布如何，样本均值 X̅ 的分布近似服从正态分布
          </p>
        </div>

        <div className="space-y-2 text-sm text-slate-700">
          <p>• <strong>总体均值</strong>：μ</p>
          <p>• <strong>总体标准差</strong>：σ</p>
          <p>• <strong>样本均值期望</strong>：E(X̅) = μ</p>
          <p>• <strong>样本均值方差</strong>：Var(X̅) = σ²/n</p>
          <p>• <strong>标准误差</strong>：SE = σ/√n</p>
        </div>

        <div className="mt-3 bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded-r-lg">
          <p className="text-xs text-slate-700">
            <strong className="text-yellow-700">关键洞察</strong>：
            样本量越大（n↑），样本均值的分布越集中（标准误差↓），更接近正态分布！
          </p>
        </div>
      </div>
    </div>
  );
}
