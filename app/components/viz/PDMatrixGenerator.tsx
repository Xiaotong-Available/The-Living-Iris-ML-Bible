'use client';
import { useState } from 'react';

export default function PDMatrixGenerator() {
  const [method, setMethod] = useState<'ata' | 'eigen' | 'diag'>('ata');
  const [param, setParam] = useState(1);

  // Generate positive definite matrix using different methods
  const generatePD = () => {
    if (method === 'ata') {
      // A^T A is always positive semi-definite
      const a = param, b = param * 0.5;
      const A = [[a, b], [0, a]];
      return {
        result: [[a*a, a*b], [a*b, b*b + a*a]],
        desc: 'AᵀA 法：任意矩阵 A 的 AᵀA 一定半正定'
      };
    } else if (method === 'eigen') {
      // Q Λ Q^T with positive eigenvalues
      const lambda1 = param + 1, lambda2 = 1;
      const c = 0.707, s = 0.707;
      return {
        result: [
          [lambda1*c*c + lambda2*s*s, (lambda1-lambda2)*c*s],
          [(lambda1-lambda2)*c*s, lambda1*s*s + lambda2*c*c]
        ],
        desc: 'QΛQᵀ 法：正特征值 + 正交矩阵'
      };
    } else {
      // Diagonal dominance
      const d = param + 2;
      return {
        result: [[d, 1], [1, d]],
        desc: '对角占优法：对角元素足够大'
      };
    }
  };

  const { result, desc } = generatePD();
  
  // Check positive definiteness
  const det = result[0][0] * result[1][1] - result[0][1] * result[1][0];
  const trace = result[0][0] + result[1][1];
  const isPD = result[0][0] > 0 && det > 0;

  const cellSize = 55;

  const renderMatrix = (m: number[][], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j} className="flex items-center justify-center text-sm font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {val.toFixed(2)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const methods = [
    { key: 'ata', name: 'AᵀA 法' },
    { key: 'eigen', name: '特征分解法' },
    { key: 'diag', name: '对角占优法' }
  ];

  return (
    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 正定矩阵生成器</h3>
        <p className="text-sm text-slate-500">三种方法构造正定矩阵</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">生成方法</div>
            <div className="flex gap-2">
              {methods.map(m => (
                <button key={m.key} onClick={() => setMethod(m.key as any)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium transition ${
                    method === m.key ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>{m.name}</button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">参数 = {param.toFixed(1)}</div>
            <input type="range" min="0.5" max="5" step="0.1" value={param}
              onChange={(e) => setParam(parseFloat(e.target.value))}
              className="w-full accent-rose-500" />
          </div>

          <div className="bg-rose-50 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-700 mb-1">方法说明</div>
            <div className="text-xs text-rose-600">{desc}</div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded-lg p-2 text-center shadow-sm">
              <div className="text-xs text-slate-500">a₁₁</div>
              <div className={`font-bold ${result[0][0] > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {result[0][0].toFixed(2)} {result[0][0] > 0 ? '✓' : '✗'}
              </div>
            </div>
            <div className="bg-white rounded-lg p-2 text-center shadow-sm">
              <div className="text-xs text-slate-500">det</div>
              <div className={`font-bold ${det > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {det.toFixed(2)} {det > 0 ? '✓' : '✗'}
              </div>
            </div>
            <div className={`rounded-lg p-2 text-center ${isPD ? 'bg-emerald-100' : 'bg-red-100'}`}>
              <div className="text-xs text-slate-500">正定?</div>
              <div className={`font-bold ${isPD ? 'text-emerald-700' : 'text-red-700'}`}>
                {isPD ? '是 ✓' : '否 ✗'}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm flex flex-col justify-center items-center">
          {renderMatrix(result, '生成的正定矩阵', '#fce7f3')}
          
          <div className="mt-4 text-center">
            <div className="text-sm text-slate-600">可进行 Cholesky 分解</div>
            <div className="text-xs text-slate-400 mt-1">
              L₁₁ = √{result[0][0].toFixed(2)} = {Math.sqrt(result[0][0]).toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>三种构造方法</strong>：AᵀA（最简单）、QΛQᵀ（指定特征值）、对角占优（保证正定）。
      </div>
    </div>
  );
}
