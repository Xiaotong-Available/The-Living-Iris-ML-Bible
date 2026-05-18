'use client';
import React, { useState } from 'react';

export default function IrisReverseConditionalPlay() {
  const [x2, setX2] = useState(3.0);
  const [x3, setX3] = useState(4.0);

  const mu = [5.8, 3.0, 3.8];
  const b = [0.5, 0.3];
  const b0 = 1.2;

  const prediction = b0 + b[0] * x2 + b[1] * x3;

  return (
    <div className="w-full bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-green-800 mb-2">🌺 Iris Reverse Conditional</h3>
        <p className="text-sm text-green-600">Predict X₁ given X₂ and X₃</p>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
        <h4 className="font-bold text-green-700 mb-3">Input Features</h4>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">
              X₂ (Sepal Width) = {x2.toFixed(1)} cm
            </label>
            <input
              type="range"
              min="2"
              max="4.5"
              step="0.1"
              value={x2}
              onChange={(e) => setX2(parseFloat(e.target.value))}
              className="w-full h-2 bg-green-200 rounded"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">
              X₃ (Petal Length) = {x3.toFixed(1)} cm
            </label>
            <input
              type="range"
              min="1"
              max="7"
              step="0.1"
              value={x3}
              onChange={(e) => setX3(parseFloat(e.target.value))}
              className="w-full h-2 bg-green-200 rounded"
            />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-6 text-white text-center">
        <div className="text-sm font-medium mb-2">Predicted X₁ (Sepal Length)</div>
        <div className="text-4xl font-bold">{prediction.toFixed(2)} cm</div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4">
        <div className="text-xs text-slate-600">
          <strong>Regression Model:</strong><br/>
          X₁ = {b0.toFixed(2)} + {b[0].toFixed(2)}·X₂ + {b[1].toFixed(2)}·X₃
        </div>
      </div>
    </div>
  );
}
