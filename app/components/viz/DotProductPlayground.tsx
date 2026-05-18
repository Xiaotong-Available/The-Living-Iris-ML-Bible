'use client';
import { useState } from 'react';

export default function DotProductPlayground() {
  const [x1, setX1] = useState(3);
  const [x2, setX2] = useState(1);
  const [y1, setY1] = useState(1);
  const [y2, setY2] = useState(3);

  const dotProduct = x1 * y1 + x2 * y2;
  const magX = Math.sqrt(x1 * x1 + x2 * x2);
  const magY = Math.sqrt(y1 * y1 + y2 * y2);
  const cosTheta = magX > 0 && magY > 0 ? dotProduct / (magX * magY) : 0;
  const theta = Math.acos(Math.max(-1, Math.min(1, cosTheta))) * 180 / Math.PI;

  const scale = 30;
  const cx = 200, cy = 150;

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 向量内积探索器</h3>
        <p className="text-sm text-slate-500">拖动滑块改变向量，观察内积和夹角的变化</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-amber-400"></div>
              <span className="font-medium text-slate-700">向量 x</span>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                x₁ = {x1}
                <input type="range" min="-5" max="5" step="0.5" value={x1}
                  onChange={(e) => setX1(parseFloat(e.target.value))}
                  className="flex-1 h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-500" />
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                x₂ = {x2}
                <input type="range" min="-5" max="5" step="0.5" value={x2}
                  onChange={(e) => setX2(parseFloat(e.target.value))}
                  className="flex-1 h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-500" />
              </label>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-blue-400"></div>
              <span className="font-medium text-slate-700">向量 y</span>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                y₁ = {y1}
                <input type="range" min="-5" max="5" step="0.5" value={y1}
                  onChange={(e) => setY1(parseFloat(e.target.value))}
                  className="flex-1 h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-500" />
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                y₂ = {y2}
                <input type="range" min="-5" max="5" step="0.5" value={y2}
                  onChange={(e) => setY2(parseFloat(e.target.value))}
                  className="flex-1 h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-500" />
              </label>
            </div>
          </div>

          {/* Results */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-3">
                <div className="text-xs text-emerald-600 mb-1">内积 x·y</div>
                <div className="text-2xl font-bold text-emerald-700">{dotProduct.toFixed(1)}</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3">
                <div className="text-xs text-purple-600 mb-1">夹角 θ</div>
                <div className="text-2xl font-bold text-purple-700">{theta.toFixed(1)}°</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-500 text-center">
              x·y = ‖x‖·‖y‖·cos(θ) = {magX.toFixed(2)} × {magY.toFixed(2)} × {cosTheta.toFixed(2)}
            </div>
          </div>

          {/* Interpretation */}
          <div className={`rounded-lg p-3 text-sm text-center ${
            Math.abs(dotProduct) < 0.1 ? 'bg-violet-100 text-violet-700' :
            dotProduct > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {Math.abs(dotProduct) < 0.1 ? '⊥ 两向量正交（垂直）' :
             dotProduct > 0 ? '↗ 两向量方向相近（锐角）' : '↙ 两向量方向相反（钝角）'}
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 400 300" className="w-full">
            {/* Grid */}
            <defs>
              <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="400" height="300" fill="url(#grid)" />
            
            {/* Axes */}
            <line x1="50" y1={cy} x2="350" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />
            
            {/* Angle arc */}
            {magX > 0 && magY > 0 && (
              <path
                d={`M ${cx + 40 * x1 / magX} ${cy - 40 * x2 / magX} A 40 40 0 ${theta > 180 ? 1 : 0} ${
                  (x1 * y2 - x2 * y1) > 0 ? 0 : 1
                } ${cx + 40 * y1 / magY} ${cy - 40 * y2 / magY}`}
                fill="none" stroke="#a855f7" strokeWidth="2" strokeDasharray="4 2"
              />
            )}
            
            {/* Vector x */}
            <line x1={cx} y1={cy} x2={cx + x1 * scale} y2={cy - x2 * scale}
              stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowX)" />
            <defs>
              <marker id="arrowX" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#f59e0b" />
              </marker>
            </defs>
            <text x={cx + x1 * scale + 10} y={cy - x2 * scale} fontSize="14" fill="#b45309" fontWeight="600">x</text>
            
            {/* Vector y */}
            <line x1={cx} y1={cy} x2={cx + y1 * scale} y2={cy - y2 * scale}
              stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowY)" />
            <defs>
              <marker id="arrowY" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
              </marker>
            </defs>
            <text x={cx + y1 * scale + 10} y={cy - y2 * scale} fontSize="14" fill="#1d4ed8" fontWeight="600">y</text>
            
            {/* Projection (when dot product is positive) */}
            {dotProduct !== 0 && magY > 0 && (
              <>
                <line x1={cx + x1 * scale} y1={cy - x2 * scale}
                  x2={cx + (dotProduct / (magY * magY)) * y1 * scale}
                  y2={cy - (dotProduct / (magY * magY)) * y2 * scale}
                  stroke="#10b981" strokeWidth="1" strokeDasharray="4 2" />
                <circle cx={cx + (dotProduct / (magY * magY)) * y1 * scale}
                  cy={cy - (dotProduct / (magY * magY)) * y2 * scale}
                  r="4" fill="#10b981" />
              </>
            )}
            
            {/* Angle label */}
            <text x={cx + 55} y={cy - 10} fontSize="12" fill="#a855f7" fontWeight="500">θ = {theta.toFixed(0)}°</text>
          </svg>
        </div>
      </div>
    </div>
  );
}
