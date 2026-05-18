'use client';
import { useState } from 'react';

export default function UnitVectorPlay() {
  const [vx, setVx] = useState(3);
  const [vy, setVy] = useState(4);

  const magnitude = Math.sqrt(vx * vx + vy * vy);
  const unitX = magnitude > 0 ? vx / magnitude : 0;
  const unitY = magnitude > 0 ? vy / magnitude : 0;

  const scale = 30;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 单位向量</h3>
        <p className="text-sm text-slate-500">û = v / ‖v‖ — 保持方向，长度变为1</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">调节向量分量</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>x = {vx}</span>
                </div>
                <input type="range" min="-5" max="5" step="0.5" value={vx}
                  onChange={(e) => setVx(parseFloat(e.target.value))}
                  className="w-full accent-teal-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>y = {vy}</span>
                </div>
                <input type="range" min="-5" max="5" step="0.5" value={vy}
                  onChange={(e) => setVy(parseFloat(e.target.value))}
                  className="w-full accent-teal-500" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-xs text-blue-600">原向量 v</div>
              <div className="font-mono text-sm font-bold text-blue-700">
                [{vx}, {vy}]ᵀ
              </div>
              <div className="text-xs text-slate-500 mt-1">
                ‖v‖ = {magnitude.toFixed(2)}
              </div>
            </div>
            <div className="bg-teal-50 rounded-lg p-3">
              <div className="text-xs text-teal-600">单位向量 û</div>
              <div className="font-mono text-sm font-bold text-teal-700">
                [{unitX.toFixed(3)}, {unitY.toFixed(3)}]ᵀ
              </div>
              <div className="text-xs text-slate-500 mt-1">
                ‖û‖ = 1.000
              </div>
            </div>
          </div>

          <div className="bg-teal-100 rounded-lg p-4">
            <div className="text-sm font-medium text-teal-700">单位化公式</div>
            <div className="font-mono text-sm mt-2 bg-white/50 rounded p-2">
              <div>û = v / ‖v‖</div>
              <div className="text-teal-600 mt-1">
                = [{vx}, {vy}]ᵀ / {magnitude.toFixed(2)}
              </div>
              <div className="text-teal-600">
                = [{unitX.toFixed(3)}, {unitY.toFixed(3)}]ᵀ
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">验证</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2">
              <div>‖û‖² = {unitX.toFixed(3)}² + {unitY.toFixed(3)}²</div>
              <div className="text-emerald-600 mt-1">
                = {(unitX ** 2).toFixed(4)} + {(unitY ** 2).toFixed(4)} = {(unitX ** 2 + unitY ** 2).toFixed(4)} ≈ 1 ✓
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">单位向量的作用</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 提取<strong>方向信息</strong>，忽略大小</div>
              <div>• 余弦相似度只用单位向量</div>
              <div>• 标准基 e₁, e₂ 都是单位向量</div>
              <div>• 旋转矩阵的列是单位向量</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridUV" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowUV1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowUV2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#14b8a6" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridUV)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Unit circle */}
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#14b8a6" strokeWidth="2" strokeDasharray="4 2" />
            <text x={cx + scale + 5} y={cy - 5} fontSize="10" fill="#14b8a6">r=1</text>

            {/* Original vector v */}
            {magnitude > 0 && (
              <line x1={cx} y1={cy}
                x2={toScreen(vx, vy).x} y2={toScreen(vx, vy).y}
                stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowUV1)" opacity="0.5" />
            )}
            <text x={toScreen(vx, vy).x + 10} y={toScreen(vx, vy).y - 5}
              fontSize="12" fill="#3b82f6">v</text>

            {/* Unit vector û */}
            {magnitude > 0 && (
              <line x1={cx} y1={cy}
                x2={toScreen(unitX, unitY).x} y2={toScreen(unitX, unitY).y}
                stroke="#14b8a6" strokeWidth="4" markerEnd="url(#arrowUV2)" />
            )}

            {/* Endpoint on unit circle */}
            {magnitude > 0 && (
              <circle cx={toScreen(unitX, unitY).x} cy={toScreen(unitX, unitY).y}
                r="6" fill="#14b8a6" stroke="white" strokeWidth="2" />
            )}
            <text x={toScreen(unitX, unitY).x + 10} y={toScreen(unitX, unitY).y + 15}
              fontSize="12" fill="#14b8a6" fontWeight="bold">û</text>

            {/* Direction line */}
            {magnitude > 0 && (
              <line x1={cx - unitX * 100} y1={cy + unitY * 100}
                x2={cx + unitX * 150} y2={cy - unitY * 150}
                stroke="#14b8a6" strokeWidth="1" strokeDasharray="2 4" opacity="0.3" />
            )}

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Standard basis */}
            <text x={toScreen(1, 0).x + 5} y={cy + 15} fontSize="10" fill="#64748b">e₁</text>
            <text x={cx - 15} y={toScreen(0, 1).y} fontSize="10" fill="#64748b">e₂</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            单位向量 û 的终点始终在单位圆上
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何理解</strong>：单位向量只保留方向，所有单位向量的终点都在单位圆（球）上。
      </div>
    </div>
  );
}
