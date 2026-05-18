'use client';
import { useState } from 'react';

export default function LinearTransformRVPlay() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(1);

  const muX = 2;
  const varX = 1;
  const sigmaX = Math.sqrt(varX);

  const muY = a * muX + b;
  const varY = a * a * varX;
  const sigmaY = Math.sqrt(varY);

  const scale = 25;
  const cx = 150;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 随机变量的线性变换</h3>
        <p className="text-sm text-slate-500">Y = aX + b — 期望和方差如何变化</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">变换参数</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>缩放 a = {a.toFixed(1)}</span>
                </div>
                <input type="range" min="-2" max="3" step="0.1" value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="w-full accent-purple-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>平移 b = {b.toFixed(1)}</span>
                </div>
                <input type="range" min="-3" max="5" step="0.1" value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="w-full accent-pink-500" />
              </div>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-center font-mono text-lg text-purple-700">
              Y = {a.toFixed(1)}X + {b.toFixed(1)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-xs text-blue-600 font-medium">原始 X</div>
              <div className="text-sm mt-1">E[X] = {muX}</div>
              <div className="text-sm">Var(X) = {varX}</div>
              <div className="text-sm">σ = {sigmaX.toFixed(2)}</div>
            </div>
            <div className="bg-pink-50 rounded-lg p-3">
              <div className="text-xs text-pink-600 font-medium">变换后 Y</div>
              <div className="text-sm mt-1">E[Y] = {muY.toFixed(2)}</div>
              <div className="text-sm">Var(Y) = {varY.toFixed(2)}</div>
              <div className="text-sm">σ = {sigmaY.toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">变换公式</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2 space-y-1">
              <div className="text-purple-600">E[Y] = a·E[X] + b</div>
              <div className="text-purple-600">    = {a.toFixed(1)} × {muX} + {b.toFixed(1)} = {muY.toFixed(2)}</div>
              <div className="text-pink-600 mt-2">Var(Y) = a²·Var(X)</div>
              <div className="text-pink-600">      = {a.toFixed(1)}² × {varX} = {varY.toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">关键洞察</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 期望：线性变换（加法+乘法都影响）</div>
              <div>• 方差：只受缩放影响，平移不变</div>
              <div>• 标准差：|a| 倍缩放</div>
              <div>• a {'<'} 0 时分布翻转，但方差不变</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 280" className="w-full">
            <defs>
              <pattern id="gridRV" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="280" fill="url(#gridRV)" />

            <line x1="20" y1="200" x2="280" y2="200" stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="220" stroke="#94a3b8" strokeWidth="1" />

            {/* X distribution (blue) */}
            <g>
              {Array.from({ length: 61 }, (_, i) => {
                const t = -3 + i * 0.1;
                const x = muX + t * sigmaX;
                const y = 0.4 * Math.exp(-0.5 * t * t);
                const screenX = cx + (x - 3) * scale;
                const screenY = 200 - y * 150;
                return i === 0 ? `M ${screenX} ${screenY}` : `L ${screenX} ${screenY}`;
              }).reduce((acc, cur, i) => i === 0 ? cur : acc + ' ' + cur, '')}
              <path d={Array.from({ length: 61 }, (_, i) => {
                const t = -3 + i * 0.1;
                const x = muX + t * sigmaX;
                const y = 0.4 * Math.exp(-0.5 * t * t);
                const screenX = cx + (x - 3) * scale;
                const screenY = 200 - y * 150;
                return i === 0 ? `M ${screenX} ${screenY}` : `L ${screenX} ${screenY}`;
              }).join(' ')} fill="none" stroke="#3b82f6" strokeWidth="3" />
              <line x1={cx + (muX - 3) * scale} y1="200" x2={cx + (muX - 3) * scale} y2="140"
                stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" />
              <text x={cx + (muX - 3) * scale} y="215" fontSize="10" fill="#3b82f6" textAnchor="middle">μₓ</text>
            </g>

            {/* Y distribution (pink) */}
            {Math.abs(a) > 0.1 && (
              <g>
                <path d={Array.from({ length: 61 }, (_, i) => {
                  const t = -3 + i * 0.1;
                  const x = muY + t * sigmaY;
                  const y = 0.4 * Math.exp(-0.5 * t * t) / Math.abs(a);
                  const screenX = cx + (x - 3) * scale;
                  const screenY = 200 - y * 150;
                  return i === 0 ? `M ${screenX} ${screenY}` : `L ${screenX} ${screenY}`;
                }).join(' ')} fill="none" stroke="#ec4899" strokeWidth="3" />
                <line x1={cx + (muY - 3) * scale} y1="200" x2={cx + (muY - 3) * scale} y2="140"
                  stroke="#ec4899" strokeWidth="2" strokeDasharray="4 2" />
                <text x={cx + (muY - 3) * scale} y="230" fontSize="10" fill="#ec4899" textAnchor="middle">μᵧ</text>
              </g>
            )}

            {/* Legend */}
            <g transform="translate(20, 250)">
              <line x1="0" y1="0" x2="20" y2="0" stroke="#3b82f6" strokeWidth="3" />
              <text x="25" y="4" fontSize="10" fill="#64748b">X 分布</text>
              <line x1="80" y1="0" x2="100" y2="0" stroke="#ec4899" strokeWidth="3" />
              <text x="105" y="4" fontSize="10" fill="#64748b">Y 分布</text>
            </g>

            <text x="270" y="195" fontSize="10" fill="#64748b">x</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {a > 0 ? '缩放使分布变宽' : a < 0 ? '负缩放使分布翻转' : '缩放为0，Y为常数'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>多维推广</strong>：Y = AX + b 时，Cov(Y) = A·Cov(X)·Aᵀ（协方差矩阵变换公式）。
      </div>
    </div>
  );
}
