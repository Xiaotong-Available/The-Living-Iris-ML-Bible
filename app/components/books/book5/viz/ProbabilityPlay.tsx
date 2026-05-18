'use client';
import React, { useState } from 'react';

export default function ProbabilityPlay() {
  const [totalOutcomes, setTotalOutcomes] = useState(6);
  const [favorableOutcomes, setFavorableOutcomes] = useState(1);

  const probability = favorableOutcomes / totalOutcomes;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">🎲 Probability Calculator</h3>
        <p className="text-sm text-slate-600">Explore basic probability concepts</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 block mb-2">
            Total Outcomes: {totalOutcomes}
          </label>
          <input
            type="range"
            min="1"
            max="20"
            value={totalOutcomes}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              setTotalOutcomes(val);
              if (favorableOutcomes > val) setFavorableOutcomes(val);
            }}
            className="w-full"
          />
        </div>

        <div className="bg-slate-50 rounded-lg p-4">
          <label className="text-sm font-medium text-slate-700 block mb-2">
            Favorable Outcomes: {favorableOutcomes}
          </label>
          <input
            type="range"
            min="0"
            max={totalOutcomes}
            value={favorableOutcomes}
            onChange={(e) => setFavorableOutcomes(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl p-6 text-white text-center mb-4">
        <div className="text-sm font-medium mb-2">Probability</div>
        <div className="text-4xl font-bold mb-2">
          P = {favorableOutcomes}/{totalOutcomes} = {probability.toFixed(4)}
        </div>
        <div className="text-sm opacity-90">
          {(probability * 100).toFixed(2)}%
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl p-4">
        <div className="grid grid-cols-10 gap-1">
          {Array.from({ length: totalOutcomes }, (_, i) => (
            <div
              key={i}
              className={`aspect-square rounded flex items-center justify-center text-xs font-bold ${
                i < favorableOutcomes ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
