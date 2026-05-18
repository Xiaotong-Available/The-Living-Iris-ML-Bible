'use client';
import { useState } from 'react';

export default function EnergyFunctionPlay() {
  const [stiffness1, setStiffness1] = useState(2);
  const [stiffness2, setStiffness2] = useState(1);

  // Energy function: E(x,y) = (1/2)(k₁x² + k₂y²)
  // This is a quadratic form with diagonal matrix [[k1, 0], [0, k2]]
  // Physical interpretation: spring potential energy

  const totalEnergy = (x: number, y: number) => 
    0.5 * (stiffness1 * x * x + stiffness2 * y * y);

  // Sample point
  const [point, setPoint] = useState({ x: 1.5, y: 1 });
  const energy = totalEnergy(point.x, point.y);

  // Force (negative gradient)
  const force = {
    x: -stiffness1 * point.x,
    y: -stiffness2 * point.y
  };

  const forceMag = Math.sqrt(force.x ** 2 + force.y ** 2);

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 能量函数与物理直觉</h3>
        <p className="text-sm text-slate-500">E(x) = ½xᵀKx — 弹簧势能模型</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">刚度系数（特征值）</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>k₁ = {stiffness1.toFixed(1)}</span>
                  <span className="text-emerald-600">x 方向刚度</span>
                </div>
                <input type="range" min="0.5" max="4" step="0.1" value={stiffness1}
                  onChange={(e) => setStiffness1(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>k₂ = {stiffness2.toFixed(1)}</span>
                  <span className="text-emerald-600">y 方向刚度</span>
                </div>
                <input type="range" min="0.5" max="4" step="0.1" value={stiffness2}
                  onChange={(e) => setStiffness2(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">测试点位置</div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-xs text-slate-500">x = {point.x.toFixed(1)}</span>
                <input type="range" min="-2" max="2" step="0.1" value={point.x}
                  onChange={(e) => setPoint({ ...point, x: parseFloat(e.target.value) })}
                  className="w-full accent-emerald-500" />
              </div>
              <div>
                <span className="text-xs text-slate-500">y = {point.y.toFixed(1)}</span>
                <input type="range" min="-2" max="2" step="0.1" value={point.y}
                  onChange={(e) => setPoint({ ...point, y: parseFloat(e.target.value) })}
                  className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-xs text-emerald-600">势能 E</div>
              <div className="text-2xl font-bold text-emerald-700">{energy.toFixed(2)}</div>
              <div className="text-xs text-emerald-500">½(k₁x² + k₂y²)</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-xs text-blue-600">恢复力 |F|</div>
              <div className="text-2xl font-bold text-blue-700">{forceMag.toFixed(2)}</div>
              <div className="text-xs text-blue-500">F = -∇E</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">物理-数学对应</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500">刚度矩阵 K</div>
                <div className="font-bold">= Hessian H</div>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500">恢复力 F</div>
                <div className="font-bold">= -梯度 ∇E</div>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500">平衡点</div>
                <div className="font-bold">= 极小点</div>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500">稳定性</div>
                <div className="font-bold">= 正定性</div>
              </div>
            </div>
          </div>

          <div className="bg-emerald-100 rounded-lg p-3">
            <div className="text-sm font-medium text-emerald-700">物理直觉</div>
            <div className="text-xs text-emerald-600 mt-1">
              刚度越大（特征值越大），该方向势能上升越快，等能线越扁
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridEF" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridEF)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Energy level curves (ellipses) */}
            {[0.5, 1, 2, 3, 4].map((level, i) => {
              const rx = Math.sqrt(2 * level / stiffness1) * scale;
              const ry = Math.sqrt(2 * level / stiffness2) * scale;
              return (
                <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry}
                  fill="none" stroke="#10b981" strokeWidth="1.5" opacity={0.2 + i * 0.15} />
              );
            })}

            {/* Current point */}
            <circle cx={toScreen(point.x, point.y).x} cy={toScreen(point.x, point.y).y}
              r="8" fill="#10b981" stroke="white" strokeWidth="2" />

            {/* Force vector (negative gradient) */}
            {forceMag > 0.1 && (
              <line
                x1={toScreen(point.x, point.y).x}
                y1={toScreen(point.x, point.y).y}
                x2={toScreen(point.x + force.x * 0.3, point.y + force.y * 0.3).x}
                y2={toScreen(point.x + force.x * 0.3, point.y + force.y * 0.3).y}
                stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowEF)" />
            )}

            <defs>
              <marker id="arrowEF" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
              </marker>
            </defs>

            {/* Equilibrium point */}
            <circle cx={cx} cy={cy} r="5" fill="#374151" stroke="white" strokeWidth="2" />

            {/* Labels */}
            <text x={toScreen(point.x, point.y).x + 12} y={toScreen(point.x, point.y).y - 5}
              fontSize="10" fill="#10b981">E={energy.toFixed(1)}</text>
            
            {forceMag > 0.1 && (
              <text x={toScreen(point.x + force.x * 0.15, point.y + force.y * 0.15).x + 10}
                y={toScreen(point.x + force.x * 0.15, point.y + force.y * 0.15).y}
                fontSize="9" fill="#3b82f6">F</text>
            )}

            <text x="265" y={cy - 5} fontSize="10" fill="#64748b">x</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#64748b">y</text>
          </svg>
          <div className="flex justify-center gap-4 mt-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-slate-500">等能线</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-1 bg-blue-500"></div>
              <span className="text-slate-500">恢复力</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>物理意义</strong>：二次型能量函数描述弹性系统。正定=稳定平衡，力总指向平衡点。
      </div>
    </div>
  );
}
