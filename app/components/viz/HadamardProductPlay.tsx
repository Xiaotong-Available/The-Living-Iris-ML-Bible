'use client';
import { useState } from 'react';

export default function HadamardProductPlay() {
  const [a1, setA1] = useState(2);
  const [a2, setA2] = useState(3);
  const [a3, setA3] = useState(4);
  const [b1, setB1] = useState(5);
  const [b2, setB2] = useState(2);
  const [b3, setB3] = useState(1);

  const result = [a1 * b1, a2 * b2, a3 * b3];
  const dotProduct = a1 * b1 + a2 * b2 + a3 * b3;

  return (
    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 逐项积 (Hadamard 积)</h3>
        <p className="text-sm text-slate-500">a ⊙ b = [a₁b₁, a₂b₂, a₃b₃]ᵀ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">向量 a</div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <div className="text-xs text-blue-500 mb-1">a₁ = {a1}</div>
                <input type="range" min="0" max="5" step="1" value={a1}
                  onChange={(e) => setA1(parseInt(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
              <div>
                <div className="text-xs text-blue-500 mb-1">a₂ = {a2}</div>
                <input type="range" min="0" max="5" step="1" value={a2}
                  onChange={(e) => setA2(parseInt(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
              <div>
                <div className="text-xs text-blue-500 mb-1">a₃ = {a3}</div>
                <input type="range" min="0" max="5" step="1" value={a3}
                  onChange={(e) => setA3(parseInt(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">向量 b</div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <div className="text-xs text-emerald-500 mb-1">b₁ = {b1}</div>
                <input type="range" min="0" max="5" step="1" value={b1}
                  onChange={(e) => setB1(parseInt(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
              <div>
                <div className="text-xs text-emerald-500 mb-1">b₂ = {b2}</div>
                <input type="range" min="0" max="5" step="1" value={b2}
                  onChange={(e) => setB2(parseInt(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
              <div>
                <div className="text-xs text-emerald-500 mb-1">b₃ = {b3}</div>
                <input type="range" min="0" max="5" step="1" value={b3}
                  onChange={(e) => setB3(parseInt(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>

          <div className="bg-pink-100 rounded-lg p-4">
            <div className="text-sm font-medium text-pink-700">逐项积结果</div>
            <div className="font-mono text-xl font-bold text-pink-800 mt-2">
              a ⊙ b = [{result.join(', ')}]ᵀ
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">与内积的关系</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2">
              <div>a · b = sum(a ⊙ b)</div>
              <div className="text-purple-600 mt-1">
                = {result.join(' + ')} = {dotProduct}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">应用场景</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• <strong>神经网络</strong>：激活函数逐元素应用</div>
              <div>• <strong>注意力机制</strong>：权重逐元素相乘</div>
              <div>• <strong>掩码操作</strong>：0/1 向量过滤</div>
              <div>• <strong>特征缩放</strong>：逐特征调整</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">可视化对比</div>
          <svg viewBox="0 0 280 320" className="w-full">
            <defs>
              <pattern id="gridHP" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="280" height="320" fill="url(#gridHP)" />

            {/* Vector a bars */}
            <g transform="translate(30, 30)">
              <text x="30" y="-5" fontSize="11" fill="#3b82f6" fontWeight="600">向量 a</text>
              {[a1, a2, a3].map((v, i) => (
                <g key={`a-${i}`}>
                  <rect x={i * 70} y={60 - v * 10} width="50" height={v * 10}
                    fill="#3b82f6" rx="4" />
                  <text x={i * 70 + 25} y="75" fontSize="10" fill="#64748b" textAnchor="middle">
                    a{i + 1}={v}
                  </text>
                </g>
              ))}
            </g>

            {/* Operator */}
            <text x="140" y="115" fontSize="20" fill="#ec4899" textAnchor="middle">⊙</text>

            {/* Vector b bars */}
            <g transform="translate(30, 130)">
              <text x="30" y="-5" fontSize="11" fill="#10b981" fontWeight="600">向量 b</text>
              {[b1, b2, b3].map((v, i) => (
                <g key={`b-${i}`}>
                  <rect x={i * 70} y={60 - v * 10} width="50" height={v * 10}
                    fill="#10b981" rx="4" />
                  <text x={i * 70 + 25} y="75" fontSize="10" fill="#64748b" textAnchor="middle">
                    b{i + 1}={v}
                  </text>
                </g>
              ))}
            </g>

            {/* Equals */}
            <text x="140" y="215" fontSize="20" fill="#64748b" textAnchor="middle">=</text>

            {/* Result bars */}
            <g transform="translate(30, 230)">
              <text x="30" y="-5" fontSize="11" fill="#ec4899" fontWeight="600">a ⊙ b</text>
              {result.map((v, i) => (
                <g key={`r-${i}`}>
                  <rect x={i * 70} y={60 - Math.min(v, 25) * 2} width="50" height={Math.min(v, 25) * 2}
                    fill="#ec4899" rx="4" />
                  <text x={i * 70 + 25} y="75" fontSize="10" fill="#64748b" textAnchor="middle">
                    {v}
                  </text>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>记忆技巧</strong>：逐项积保持向量维度不变，内积把结果压缩成标量。
      </div>
    </div>
  );
}
