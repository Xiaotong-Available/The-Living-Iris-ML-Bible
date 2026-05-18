'use client';
import { useState } from 'react';

export default function VectorBasicsPlay() {
  const [vx, setVx] = useState(3);
  const [vy, setVy] = useState(2);

  const magnitude = Math.sqrt(vx * vx + vy * vy);
  const angle = Math.atan2(vy, vx) * 180 / Math.PI;

  const scale = 30;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 向量基础</h3>
        <p className="text-sm text-slate-500">向量 = 有方向的量，用箭头表示</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">调节向量分量</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>x 分量 = {vx}</span>
                </div>
                <input type="range" min="-4" max="4" step="0.5" value={vx}
                  onChange={(e) => setVx(parseFloat(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>y 分量 = {vy}</span>
                </div>
                <input type="range" min="-4" max="4" step="0.5" value={vy}
                  onChange={(e) => setVy(parseFloat(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-center">
              <div className="text-sm text-blue-600">向量表示</div>
              <div className="font-mono text-xl font-bold text-blue-700">
                v = [{vx}, {vy}]ᵀ
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">模长 ‖v‖</div>
              <div className="text-xl font-bold text-blue-600">{magnitude.toFixed(2)}</div>
              <div className="text-xs text-slate-400">= √(x² + y²)</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">方向角 θ</div>
              <div className="text-xl font-bold text-blue-600">{angle.toFixed(1)}°</div>
              <div className="text-xs text-slate-400">= atan2(y, x)</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">向量的两种理解</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• <strong>几何</strong>：有方向和大小的箭头</div>
              <div>• <strong>代数</strong>：有序数组 [x, y]ᵀ</div>
              <div>• <strong>物理</strong>：位移、速度、力</div>
              <div>• <strong>数据</strong>：一个样本的多个特征</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">分量的意义</div>
            <div className="text-xs text-slate-600">
              <div>x = {vx}：水平方向投影</div>
              <div>y = {vy}：垂直方向投影</div>
              <div className="mt-1 text-blue-600">v = {vx}·e₁ + {vy}·e₂</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridVB" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowVB" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowVBx" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowVBy" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridVB)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Component vectors */}
            <line x1={cx} y1={cy}
              x2={toScreen(vx, 0).x} y2={toScreen(vx, 0).y}
              stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowVBx)" />
            <line x1={toScreen(vx, 0).x} y1={toScreen(vx, 0).y}
              x2={toScreen(vx, vy).x} y2={toScreen(vx, vy).y}
              stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowVBy)" />

            {/* Main vector */}
            <line x1={cx} y1={cy}
              x2={toScreen(vx, vy).x} y2={toScreen(vx, vy).y}
              stroke="#3b82f6" strokeWidth="4" markerEnd="url(#arrowVB)" />

            {/* Angle arc */}
            {magnitude > 0 && (
              <path d={`M ${cx + 25} ${cy} A 25 25 0 ${angle > 90 || angle < -90 ? 1 : 0} ${vy >= 0 ? 0 : 1} ${cx + 25 * Math.cos(angle * Math.PI / 180)} ${cy - 25 * Math.sin(angle * Math.PI / 180)}`}
                fill="none" stroke="#8b5cf6" strokeWidth="2" />
            )}
            <text x={cx + 35} y={cy - (vy >= 0 ? 5 : -15)} fontSize="10" fill="#8b5cf6">θ</text>

            {/* Labels */}
            <text x={toScreen(vx, vy).x + 10} y={toScreen(vx, vy).y - 5}
              fontSize="14" fill="#3b82f6" fontWeight="bold">v</text>
            <text x={toScreen(vx / 2, 0).x} y={cy + 15}
              fontSize="10" fill="#10b981" textAnchor="middle">x={vx}</text>
            <text x={toScreen(vx, vy / 2).x + 10} y={toScreen(vx, vy / 2).y}
              fontSize="10" fill="#f59e0b">y={vy}</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
            <text x={cx - 15} y={cy + 15} fontSize="10" fill="#64748b">O</text>

            {/* Endpoint */}
            <circle cx={toScreen(vx, vy).x} cy={toScreen(vx, vy).y} r="5" fill="#3b82f6" stroke="white" strokeWidth="2" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            蓝色箭头 = 向量 v，绿色 = x分量，黄色 = y分量
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心思想</strong>：向量是线性代数的基本对象，它连接了代数（数组）与几何（箭头）。
      </div>
    </div>
  );
}
