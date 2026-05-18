'use client';
import React, { useState } from 'react';

export default function ProjectionGeometry3D() {
  const [rotateX, setRotateX] = useState(30);
  const [rotateY, setRotateY] = useState(45);
  const [showResidual, setShowResidual] = useState(true);
  const [highlightVector, setHighlightVector] = useState<'y' | 'yhat' | 'epsilon' | null>(null);

  // 3D到2D投影
  const project3D = (x: number, y: number, z: number) => {
    const scale = 80;
    const cx = 250;
    const cy = 250;
    
    // 旋转
    const radX = (rotateX * Math.PI) / 180;
    const radY = (rotateY * Math.PI) / 180;
    
    // 绕X轴旋转
    const y1 = y * Math.cos(radX) - z * Math.sin(radX);
    const z1 = y * Math.sin(radX) + z * Math.cos(radX);
    
    // 绕Y轴旋转
    const x2 = x * Math.cos(radY) + z1 * Math.sin(radY);
    const z2 = -x * Math.sin(radY) + z1 * Math.cos(radY);
    
    return {
      x: cx + x2 * scale,
      y: cy - y1 * scale,
      z: z2
    };
  };

  // 定义关键点
  const origin = { x: 0, y: 0, z: 0 };
  const yVector = { x: 1, y: 1.5, z: 2 }; // 真实y向量
  const yhatVector = { x: 0.8, y: 1.2, z: 0 }; // 投影ŷ（在超平面H上）
  const epsilonVector = { 
    x: yVector.x - yhatVector.x, 
    y: yVector.y - yhatVector.y, 
    z: yVector.z - yhatVector.z 
  }; // 残差向量

  // 超平面的4个角点
  const planeSize = 2.5;
  const planeCorners = [
    { x: -planeSize, y: -planeSize, z: 0 },
    { x: planeSize, y: -planeSize, z: 0 },
    { x: planeSize, y: planeSize, z: 0 },
    { x: -planeSize, y: planeSize, z: 0 }
  ];

  // 投影到2D
  const projOrigin = project3D(origin.x, origin.y, origin.z);
  const projY = project3D(yVector.x, yVector.y, yVector.z);
  const projYhat = project3D(yhatVector.x, yhatVector.y, yhatVector.z);
  const projEpsilon = {
    start: projYhat,
    end: projY
  };
  const projPlane = planeCorners.map(p => project3D(p.x, p.y, p.z));

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-green-900 mb-2">几何解释：投影到超平面</h3>
        <p className="text-green-700 text-sm">
          理解多元回归的向量投影本质：预测值ŷ是因变量y在自变量张成的超平面H上的投影
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="md:col-span-2 bg-white rounded-xl p-4 border border-green-200">
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-semibold text-green-900">3D投影视图</h4>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setRotateX(30);
                  setRotateY(45);
                }}
                className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200"
              >
                重置视角
              </button>
            </div>
          </div>

          <svg viewBox="0 0 500 500" className="w-full border border-green-200 rounded bg-gradient-to-br from-green-50 to-white">
            {/* 超平面H */}
            <path
              d={`M ${projPlane[0].x} ${projPlane[0].y} L ${projPlane[1].x} ${projPlane[1].y} L ${projPlane[2].x} ${projPlane[2].y} L ${projPlane[3].x} ${projPlane[3].y} Z`}
              fill="#10b981"
              fillOpacity="0.15"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
            <text
              x={projPlane[2].x - 20}
              y={projPlane[2].y - 10}
              className="text-sm font-semibold"
              fill="#10b981"
            >
              超平面 H
            </text>

            {/* 坐标系 */}
            {/* X轴 */}
            <line
              x1={projOrigin.x}
              y1={projOrigin.y}
              x2={project3D(2, 0, 0).x}
              y2={project3D(2, 0, 0).y}
              stroke="#94a3b8"
              strokeWidth="1.5"
              opacity="0.5"
            />
            <text x={project3D(2.2, 0, 0).x} y={project3D(2.2, 0, 0).y} className="text-xs" fill="#64748b">x₁</text>

            {/* Y轴 */}
            <line
              x1={projOrigin.x}
              y1={projOrigin.y}
              x2={project3D(0, 2, 0).x}
              y2={project3D(0, 2, 0).y}
              stroke="#94a3b8"
              strokeWidth="1.5"
              opacity="0.5"
            />
            <text x={project3D(0, 2.2, 0).x} y={project3D(0, 2.2, 0).y} className="text-xs" fill="#64748b">x₂</text>

            {/* Z轴 */}
            <line
              x1={projOrigin.x}
              y1={projOrigin.y}
              x2={project3D(0, 0, 2).x}
              y2={project3D(0, 0, 2).y}
              stroke="#94a3b8"
              strokeWidth="1.5"
              opacity="0.5"
            />

            {/* ŷ 向量（投影） */}
            <line
              x1={projOrigin.x}
              y1={projOrigin.y}
              x2={projYhat.x}
              y2={projYhat.y}
              stroke={highlightVector === 'yhat' ? '#3b82f6' : '#10b981'}
              strokeWidth={highlightVector === 'yhat' ? 5 : 3}
              markerEnd="url(#arrow-yhat)"
              className="transition-all"
            />
            <defs>
              <marker
                id="arrow-yhat"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill={highlightVector === 'yhat' ? '#3b82f6' : '#10b981'} />
              </marker>
            </defs>
            <text
              x={projYhat.x + 10}
              y={projYhat.y - 5}
              className="text-sm font-bold"
              fill={highlightVector === 'yhat' ? '#3b82f6' : '#10b981'}
            >
              ŷ (预测值)
            </text>

            {/* y 向量（真实值） */}
            <line
              x1={projOrigin.x}
              y1={projOrigin.y}
              x2={projY.x}
              y2={projY.y}
              stroke={highlightVector === 'y' ? '#dc2626' : '#ef4444'}
              strokeWidth={highlightVector === 'y' ? 5 : 3}
              markerEnd="url(#arrow-y)"
              className="transition-all"
            />
            <defs>
              <marker
                id="arrow-y"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill={highlightVector === 'y' ? '#dc2626' : '#ef4444'} />
              </marker>
            </defs>
            <text
              x={projY.x + 10}
              y={projY.y}
              className="text-sm font-bold"
              fill={highlightVector === 'y' ? '#dc2626' : '#ef4444'}
            >
              y (真实值)
            </text>

            {/* ε 向量（残差） */}
            {showResidual && (
              <>
                <line
                  x1={projEpsilon.start.x}
                  y1={projEpsilon.start.y}
                  x2={projEpsilon.end.x}
                  y2={projEpsilon.end.y}
                  stroke={highlightVector === 'epsilon' ? '#d97706' : '#f59e0b'}
                  strokeWidth={highlightVector === 'epsilon' ? 5 : 3}
                  strokeDasharray="5,3"
                  markerEnd="url(#arrow-epsilon)"
                  className="transition-all"
                />
                <defs>
                  <marker
                    id="arrow-epsilon"
                    markerWidth="10"
                    markerHeight="10"
                    refX="9"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 10 3, 0 6" fill={highlightVector === 'epsilon' ? '#d97706' : '#f59e0b'} />
                  </marker>
                </defs>
                <text
                  x={(projEpsilon.start.x + projEpsilon.end.x) / 2 + 15}
                  y={(projEpsilon.start.y + projEpsilon.end.y) / 2}
                  className="text-sm font-bold"
                  fill={highlightVector === 'epsilon' ? '#d97706' : '#f59e0b'}
                >
                  ε (残差)
                </text>

                {/* 垂直标记 */}
                <path
                  d={`M ${projYhat.x - 5} ${projYhat.y - 5} L ${projYhat.x} ${projYhat.y} L ${projYhat.x + 5} ${projYhat.y - 5}`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                />
              </>
            )}

            {/* 原点标记 */}
            <circle cx={projOrigin.x} cy={projOrigin.y} r="4" fill="#64748b" />
            <text x={projOrigin.x - 20} y={projOrigin.y + 20} className="text-xs" fill="#64748b">O</text>
          </svg>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <div>
              <label className="text-xs text-green-700 mb-1 block">旋转X轴: {rotateX}°</label>
              <input
                type="range"
                min="-90"
                max="90"
                value={rotateX}
                onChange={(e) => setRotateX(parseInt(e.target.value))}
                className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div>
              <label className="text-xs text-green-700 mb-1 block">旋转Y轴: {rotateY}°</label>
              <input
                type="range"
                min="-90"
                max="90"
                value={rotateY}
                onChange={(e) => setRotateY(parseInt(e.target.value))}
                className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div
            className={`bg-white rounded-lg p-4 border-2 cursor-pointer transition-all ${
              highlightVector === 'y' ? 'border-red-500 shadow-lg' : 'border-red-200'
            }`}
            onMouseEnter={() => setHighlightVector('y')}
            onMouseLeave={() => setHighlightVector(null)}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <h5 className="font-semibold text-red-900">y - 因变量向量</h5>
            </div>
            <p className="text-sm text-red-800">
              n维空间中的观测值向量，通常不在超平面H内
            </p>
          </div>

          <div
            className={`bg-white rounded-lg p-4 border-2 cursor-pointer transition-all ${
              highlightVector === 'yhat' ? 'border-green-500 shadow-lg' : 'border-green-200'
            }`}
            onMouseEnter={() => setHighlightVector('yhat')}
            onMouseLeave={() => setHighlightVector(null)}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <h5 className="font-semibold text-green-900">ŷ - 预测值向量</h5>
            </div>
            <p className="text-sm text-green-800">
              y在超平面H上的正交投影，即ŷ = Xb = Hy
            </p>
            <div className="font-mono text-xs bg-green-50 p-2 rounded mt-2">
              ŷ = b₁x₁ + b₂x₂ + ... + bᴅxᴅ
            </div>
          </div>

          <div
            className={`bg-white rounded-lg p-4 border-2 cursor-pointer transition-all ${
              highlightVector === 'epsilon' ? 'border-amber-500 shadow-lg' : 'border-amber-200'
            }`}
            onMouseEnter={() => setHighlightVector('epsilon')}
            onMouseLeave={() => setHighlightVector(null)}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
              <h5 className="font-semibold text-amber-900">ε - 残差向量</h5>
            </div>
            <p className="text-sm text-amber-800">
              垂直于超平面H，ε ⊥ X，即X<sup>T</sup>ε = 0
            </p>
            <div className="font-mono text-xs bg-amber-50 p-2 rounded mt-2">
              ε = y - ŷ = (I - H)y
            </div>
          </div>

          <button
            onClick={() => setShowResidual(!showResidual)}
            className={`w-full px-4 py-2 rounded-lg font-semibold transition-all ${
              showResidual
                ? 'bg-amber-500 text-white hover:bg-amber-600'
                : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
            }`}
          >
            {showResidual ? '隐藏残差' : '显示残差'}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-4">
        <div className="bg-white rounded-lg p-4 border-2 border-green-200">
          <h5 className="font-semibold text-green-900 mb-2">投影公式</h5>
          <div className="font-mono text-xs bg-green-50 p-3 rounded space-y-1">
            <div>ŷ = Hy</div>
            <div>H = X(X<sup>T</sup>X)<sup>-1</sup>X<sup>T</sup></div>
          </div>
          <p className="text-xs text-green-700 mt-2">
            帽子矩阵H是幂等矩阵：H² = H
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border-2 border-green-200">
          <h5 className="font-semibold text-green-900 mb-2">正交性</h5>
          <div className="font-mono text-xs bg-green-50 p-3 rounded space-y-1">
            <div>X<sup>T</sup>ε = 0</div>
            <div>ε ⊥ ŷ</div>
          </div>
          <p className="text-xs text-green-700 mt-2">
            残差垂直于超平面H内的一切向量
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border-2 border-green-200">
          <h5 className="font-semibold text-green-900 mb-2">勾股定理</h5>
          <div className="font-mono text-xs bg-green-50 p-3 rounded space-y-1">
            <div>||y||² = ||ŷ||² + ||ε||²</div>
            <div>SST = SSR + SSE</div>
          </div>
          <p className="text-xs text-green-700 mt-2">
            y、ŷ、ε 构成直角三角形
          </p>
        </div>
      </div>

      <div className="bg-emerald-50 rounded-lg p-4 border-l-4 border-emerald-500">
        <p className="text-sm text-emerald-900">
          <strong>💡 核心洞察：</strong>多元线性回归本质上是向量投影问题。
          OLS寻找y在X张成的超平面H上的正交投影ŷ，使得残差向量ε垂直于H，从而最小化||ε||²。
          拖动旋转滑块从不同角度观察这一几何关系。
        </p>
      </div>
    </div>
  );
}
