'use client';
import { useState } from 'react';

export default function ProjectionPlay() {
  const [bAngle, setBAngle] = useState(60);

  // Vector a is fixed
  const a = { x: 4, y: 0 };
  
  // Vector b rotates
  const rad = (bAngle * Math.PI) / 180;
  const bLen = 3;
  const b = { x: bLen * Math.cos(rad), y: bLen * Math.sin(rad) };

  // Projection of b onto a
  // proj_a(b) = (a·b / a·a) * a
  const dotAB = a.x * b.x + a.y * b.y;
  const dotAA = a.x * a.x + a.y * a.y;
  const scalar = dotAB / dotAA;
  
  const proj = { x: scalar * a.x, y: scalar * a.y };
  const projLen = Math.sqrt(proj.x ** 2 + proj.y ** 2) * Math.sign(scalar);

  // Error/residual vector
  const error = { x: b.x - proj.x, y: b.y - proj.y };
  const errorLen = Math.sqrt(error.x ** 2 + error.y ** 2);

  const scale = 35;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 向量投影</h3>
        <p className="text-sm text-slate-500">proj_a(b) = (a·b / a·a) × a</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              向量 b 的角度 = {bAngle}°
            </div>
            <input type="range" min="0" max="180" step="5" value={bAngle}
              onChange={(e) => setBAngle(parseInt(e.target.value))}
              className="w-full accent-orange-500" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-blue-50 rounded-lg p-3 text-center">
              <div className="text-xs text-blue-600">b 长度</div>
              <div className="text-lg font-bold text-blue-700">{bLen.toFixed(2)}</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-3 text-center">
              <div className="text-xs text-orange-600">投影长度</div>
              <div className="text-lg font-bold text-orange-700">{projLen.toFixed(2)}</div>
            </div>
            <div className="bg-rose-50 rounded-lg p-3 text-center">
              <div className="text-xs text-rose-600">误差长度</div>
              <div className="text-lg font-bold text-rose-700">{errorLen.toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-700">投影公式</div>
            <div className="font-mono text-sm mt-2">
              <div>proj_a(b) = (a·b / ‖a‖²) × a</div>
              <div className="text-orange-600 mt-1">
                = ({dotAB.toFixed(2)} / {dotAA.toFixed(0)}) × a = {scalar.toFixed(2)} × a
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">勾股定理验证</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2">
              <div>‖b‖² = ‖proj‖² + ‖error‖²</div>
              <div className="text-emerald-600 mt-1">
                {(bLen ** 2).toFixed(2)} ≈ {(projLen ** 2).toFixed(2)} + {(errorLen ** 2).toFixed(2)} = {(projLen ** 2 + errorLen ** 2).toFixed(2)} ✓
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">投影的应用</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• <strong>最小二乘回归</strong>：y 投影到 X 列空间</div>
              <div>• <strong>正交分解</strong>：b = proj + error</div>
              <div>• <strong>PCA</strong>：数据投影到主成分方向</div>
              <div>• <strong>信号处理</strong>：提取特定方向的分量</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridPJ" width="35" height="35" patternUnits="userSpaceOnUse">
                <path d="M 35 0 L 0 0 0 35" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowPJ1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowPJ2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowPJ3" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f97316" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridPJ)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Extended line for a direction */}
            <line x1={cx - 50} y1={cy} x2={cx + 180} y2={cy}
              stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 2" opacity="0.4" />

            {/* Vector a */}
            <line x1={cx} y1={cy}
              x2={toScreen(a.x, a.y).x} y2={toScreen(a.x, a.y).y}
              stroke="#3b82f6" strokeWidth="4" markerEnd="url(#arrowPJ1)" />
            <text x={toScreen(a.x, a.y).x + 5} y={toScreen(a.x, a.y).y + 20}
              fontSize="14" fill="#3b82f6" fontWeight="bold">a</text>

            {/* Vector b */}
            <line x1={cx} y1={cy}
              x2={toScreen(b.x, b.y).x} y2={toScreen(b.x, b.y).y}
              stroke="#10b981" strokeWidth="4" markerEnd="url(#arrowPJ2)" />
            <text x={toScreen(b.x, b.y).x + 10} y={toScreen(b.x, b.y).y - 5}
              fontSize="14" fill="#10b981" fontWeight="bold">b</text>

            {/* Projection vector */}
            <line x1={cx} y1={cy}
              x2={toScreen(proj.x, proj.y).x} y2={toScreen(proj.x, proj.y).y}
              stroke="#f97316" strokeWidth="4" markerEnd="url(#arrowPJ3)" />
            <text x={toScreen(proj.x / 2, proj.y / 2).x} y={toScreen(proj.x / 2, proj.y / 2).y + 20}
              fontSize="11" fill="#f97316" fontWeight="bold">proj</text>

            {/* Error vector (from proj to b) */}
            <line x1={toScreen(proj.x, proj.y).x} y1={toScreen(proj.x, proj.y).y}
              x2={toScreen(b.x, b.y).x} y2={toScreen(b.x, b.y).y}
              stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
            <text x={(toScreen(proj.x, proj.y).x + toScreen(b.x, b.y).x) / 2 + 10}
              y={(toScreen(proj.x, proj.y).y + toScreen(b.x, b.y).y) / 2}
              fontSize="10" fill="#ef4444">error</text>

            {/* Right angle marker */}
            {Math.abs(proj.x) > 0.1 && (
              <rect x={toScreen(proj.x, proj.y).x - 8} y={toScreen(proj.x, proj.y).y - 8}
                width="8" height="8" fill="none" stroke="#64748b" strokeWidth="1" />
            )}

            {/* Projection point */}
            <circle cx={toScreen(proj.x, proj.y).x} cy={toScreen(proj.x, proj.y).y}
              r="5" fill="#f97316" stroke="white" strokeWidth="2" />

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            橙色 = 投影，红色虚线 = 误差（⊥ a）
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>关键性质</strong>：误差向量 ⊥ 投影方向，这保证了投影是"最近点"。
      </div>
    </div>
  );
}
