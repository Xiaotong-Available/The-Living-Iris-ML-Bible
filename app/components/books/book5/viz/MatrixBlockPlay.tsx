'use client';
import React, { useState } from 'react';

export default function MatrixBlockPlay() {
  const [showPartition, setShowPartition] = useState<'none' | 'row' | 'col' | 'both'>('both');

  const matrix = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
  ];

  const getBlockColor = (i: number, j: number) => {
    if (showPartition === 'none') return 'bg-blue-100';
    if (showPartition === 'row') {
      return i < 2 ? 'bg-blue-200' : 'bg-green-200';
    }
    if (showPartition === 'col') {
      return j < 2 ? 'bg-purple-200' : 'bg-orange-200';
    }
    if (showPartition === 'both') {
      if (i < 2 && j < 2) return 'bg-blue-300';
      if (i < 2 && j >= 2) return 'bg-green-300';
      if (i >= 2 && j < 2) return 'bg-purple-300';
      return 'bg-orange-300';
    }
    return 'bg-gray-100';
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">📊 Matrix Block Partitions</h3>
        <p className="text-sm text-slate-600">Explore different ways to partition a matrix</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
        {[
          { key: 'none', label: 'No Partition' },
          { key: 'row', label: 'Row Blocks' },
          { key: 'col', label: 'Column Blocks' },
          { key: 'both', label: 'Block Matrix' }
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setShowPartition(key as any)}
            className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              showPartition === key
                ? 'bg-blue-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex justify-center bg-slate-50 rounded-xl p-6">
        <div className="inline-block">
          {matrix.map((row, i) => (
            <div key={i} className="flex">
              {row.map((val, j) => (
                <div
                  key={j}
                  className={`w-16 h-16 flex items-center justify-center font-mono font-bold text-lg border-2 border-slate-300 transition-all ${getBlockColor(i, j)}`}
                >
                  {val}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 bg-blue-50 rounded-lg p-4">
        <div className="text-sm text-slate-700">
          {showPartition === 'none' && <p>Matrix shown as a single block</p>}
          {showPartition === 'row' && <p>Matrix partitioned into 2 row blocks (2×4 each)</p>}
          {showPartition === 'col' && <p>Matrix partitioned into 2 column blocks (4×2 each)</p>}
          {showPartition === 'both' && <p>Matrix partitioned into 4 blocks (2×2 each)</p>}
        </div>
      </div>
    </div>
  );
}
