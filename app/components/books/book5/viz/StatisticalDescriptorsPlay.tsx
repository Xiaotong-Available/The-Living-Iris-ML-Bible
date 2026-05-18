'use client';
import React, { useState, useMemo } from 'react';

export default function StatisticalDescriptorsPlay() {
  const [data, setData] = useState([2, 4, 4, 4, 5, 5, 7, 9]);

  const stats = useMemo(() => {
    const sorted = [...data].sort((a, b) => a - b);
    const n = data.length;
    const sum = data.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const variance = data.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / n;
    const stdDev = Math.sqrt(variance);
    const median = n % 2 === 0 ? (sorted[n/2 - 1] + sorted[n/2]) / 2 : sorted[Math.floor(n/2)];
    const min = sorted[0];
    const max = sorted[n - 1];
    const range = max - min;

    return { mean, median, variance, stdDev, min, max, range };
  }, [data]);

  const addValue = () => {
    setData([...data, 5]);
  };

  const removeValue = () => {
    if (data.length > 1) setData(data.slice(0, -1));
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">📊 Statistical Descriptors</h3>
        <p className="text-sm text-slate-600">Explore basic statistical measures</p>
      </div>

      <div className="bg-slate-50 rounded-xl p-4 mb-4">
        <div className="flex gap-2 mb-3">
          <button onClick={addValue} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
            Add Value
          </button>
          <button onClick={removeValue} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
            Remove Value
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.map((val, i) => (
            <div key={i} className="w-12 h-12 bg-blue-500 text-white rounded flex items-center justify-center font-bold">
              {val}
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">Mean</div>
          <div className="text-xl font-bold text-blue-700">{stats.mean.toFixed(2)}</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">Median</div>
          <div className="text-xl font-bold text-green-700">{stats.median.toFixed(2)}</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">Variance</div>
          <div className="text-xl font-bold text-purple-700">{stats.variance.toFixed(2)}</div>
        </div>
        <div className="bg-orange-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">Std Dev</div>
          <div className="text-xl font-bold text-orange-700">{stats.stdDev.toFixed(2)}</div>
        </div>
        <div className="bg-red-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">Range</div>
          <div className="text-xl font-bold text-red-700">{stats.range}</div>
        </div>
        <div className="bg-cyan-50 rounded-lg p-3">
          <div className="text-xs text-slate-600">Min / Max</div>
          <div className="text-xl font-bold text-cyan-700">{stats.min} / {stats.max}</div>
        </div>
      </div>
    </div>
  );
}
