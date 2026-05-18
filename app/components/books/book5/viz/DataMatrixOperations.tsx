'use client';
import React, { useState, useMemo } from 'react';

export default function DataMatrixOperations() {
  const [n, setN] = useState(6);
  const [D, setD] = useState(3);
  const [showOperation, setShowOperation] = useState<'original' | 'center' | 'standardize' | 'gram' | 'covariance' | 'correlation'>('original');

  const data = useMemo(() => {
    const result = [];
    for (let i = 0; i < n; i++) {
      const row = [];
      for (let j = 0; j < D; j++) {
        row.push(Math.sin(i * 0.5 + j) * 2 + Math.cos(i + j * 0.3) * 3 + (j + 1) * 2);
      }
      result.push(row);
    }
    return result;
  }, [n, D]);

  const centroid = useMemo(() => {
    const result = [];
    for (let j = 0; j < D; j++) {
      let sum = 0;
      for (let i = 0; i < n; i++) sum += data[i][j];
      result.push(sum / n);
    }
    return result;
  }, [data, n, D]);

  const centeredData = useMemo(() => {
    return data.map(row => row.map((val, j) => val - centroid[j]));
  }, [data, centroid]);

  const stdDev = useMemo(() => {
    return centroid.map((_, j) => {
      const variance = data.reduce((sum, row) => sum + Math.pow(row[j] - centroid[j], 2), 0) / (n - 1);
      return Math.sqrt(variance);
    });
  }, [data, centroid, n]);

  const standardizedData = useMemo(() => {
    return data.map(row => row.map((val, j) => (val - centroid[j]) / stdDev[j]));
  }, [data, centroid, stdDev]);

  const gramMatrix = useMemo(() => {
    const result = [];
    for (let i = 0; i < D; i++) {
      const row = [];
      for (let j = 0; j < D; j++) {
        let sum = 0;
        for (let k = 0; k < n; k++) sum += data[k][i] * data[k][j];
        row.push(sum);
      }
      result.push(row);
    }
    return result;
  }, [data, n, D]);

  const covarianceMatrix = useMemo(() => {
    const result = [];
    for (let i = 0; i < D; i++) {
      const row = [];
      for (let j = 0; j < D; j++) {
        let sum = 0;
        for (let k = 0; k < n; k++) {
          sum += (data[k][i] - centroid[i]) * (data[k][j] - centroid[j]);
        }
        row.push(sum / (n - 1));
      }
      result.push(row);
    }
    return result;
  }, [data, centroid, n, D]);

  const correlationMatrix = useMemo(() => {
    const result = [];
    for (let i = 0; i < D; i++) {
      const row = [];
      for (let j = 0; j < D; j++) {
        row.push(covarianceMatrix[i][j] / (stdDev[i] * stdDev[j]));
      }
      result.push(row);
    }
    return result;
  }, [covarianceMatrix, stdDev, D]);

  const getDisplayMatrix = () => {
    switch (showOperation) {
      case 'original': return data;
      case 'center': return centeredData;
      case 'standardize': return standardizedData;
      case 'gram': return gramMatrix;
      case 'covariance': return covarianceMatrix;
      case 'correlation': return correlationMatrix;
    }
  };

  const displayMatrix = getDisplayMatrix();

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">📊 Data Matrix Operations</h3>
        <p className="text-sm text-slate-600">Interactive exploration of various matrix operations</p>
      </div>

      <div className="grid md:grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">Samples n: {n}</label>
          <input type="range" min="4" max="10" value={n} onChange={(e) => setN(parseInt(e.target.value))} className="w-full" />
        </div>
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">Features D: {D}</label>
          <input type="range" min="2" max="5" value={D} onChange={(e) => setD(parseInt(e.target.value))} className="w-full" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
        {[
          { key: 'original', label: 'Original Data' },
          { key: 'center', label: 'Centered' },
          { key: 'standardize', label: 'Standardized' },
          { key: 'gram', label: 'Gram Matrix' },
          { key: 'covariance', label: 'Covariance' },
          { key: 'correlation', label: 'Correlation' }
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setShowOperation(key as any)}
            className={`py-2 px-2 rounded-lg text-xs font-medium transition-all ${
              showOperation === key ? 'bg-blue-500 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="bg-slate-50 rounded-xl p-4 mb-4 overflow-x-auto">
        <div className="flex justify-center">
          <table className="border-collapse">
            <tbody>
              {displayMatrix.map((row, i) => (
                <tr key={i}>
                  {row.map((val, j) => (
                    <td key={j} className="border border-slate-300 px-2 py-1 text-center font-mono text-xs" style={{ minWidth: '50px' }}>
                      {val.toFixed(2)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
