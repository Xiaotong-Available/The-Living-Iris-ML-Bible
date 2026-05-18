'use client';

import { useState } from 'react';

const Vector3DVisualizer = () => {
  const [vectorX, setVectorX] = useState(4);
  const [vectorY, setVectorY] = useState(3);
  const [vectorZ, setVectorZ] = useState(5);
  const [rotationAngle, setRotationAngle] = useState(60);
  const [elevation, setElevation] = useState(20);
  const [showProjections, setShowProjections] = useState(true);
  const [showComponents, setShowComponents] = useState(true);

  const magnitude = Math.sqrt(vectorX ** 2 + vectorY ** 2 + vectorZ ** 2);

  const project3DTo2D = (x: number, y: number, z: number, angle: number, elev: number) => {
    const rad = (angle * Math.PI) / 180;
    const elevRad = (elev * Math.PI) / 180;
    
    const scale = 30;
    const centerX = 250;
    const centerY = 250;
    
    const x2d = centerX + (x * Math.cos(rad) - y * Math.sin(rad)) * scale;
    const y2d = centerY - (x * Math.sin(rad) * Math.sin(elevRad) + 
                           y * Math.cos(rad) * Math.sin(elevRad) + 
                           z * Math.cos(elevRad)) * scale;
    
    return { x: x2d, y: y2d };
  };

  const origin = project3DTo2D(0, 0, 0, rotationAngle, elevation);
  const vectorEnd = project3DTo2D(vectorX, vectorY, vectorZ, rotationAngle, elevation);
  const xAxis = project3DTo2D(5, 0, 0, rotationAngle, elevation);
  const yAxis = project3DTo2D(0, 5, 0, rotationAngle, elevation);
  const zAxis = project3DTo2D(0, 0, 5, rotationAngle, elevation);

  const xComponent = project3DTo2D(vectorX, 0, 0, rotationAngle, elevation);
  const yComponent = project3DTo2D(0, vectorY, 0, rotationAngle, elevation);
  const zComponent = project3DTo2D(0, 0, vectorZ, rotationAngle, elevation);

  const xyProjection = project3DTo2D(vectorX, vectorY, 0, rotationAngle, elevation);
  const xzProjection = project3DTo2D(vectorX, 0, vectorZ, rotationAngle, elevation);
  const yzProjection = project3DTo2D(0, vectorY, vectorZ, rotationAngle, elevation);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-800 mb-2">三维向量交互可视化</h3>
        <p className="text-sm text-slate-600">
          调节向量分量和视角，探索三维空间中的向量表示
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-blue-700 mb-2">
            x分量: {vectorX}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="1"
            value={vectorX}
            onChange={(e) => setVectorX(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-red-700 mb-2">
            y分量: {vectorY}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="1"
            value={vectorY}
            onChange={(e) => setVectorY(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-green-700 mb-2">
            z分量: {vectorZ}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="1"
            value={vectorZ}
            onChange={(e) => setVectorZ(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            旋转角度: {rotationAngle}°
          </label>
          <input
            type="range"
            min="0"
            max="360"
            step="5"
            value={rotationAngle}
            onChange={(e) => setRotationAngle(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            仰角: {elevation}°
          </label>
          <input
            type="range"
            min="0"
            max="60"
            step="5"
            value={elevation}
            onChange={(e) => setElevation(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex gap-4 mb-4">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={showComponents}
            onChange={(e) => setShowComponents(e.target.checked)}
            className="rounded"
          />
          显示分量
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={showProjections}
            onChange={(e) => setShowProjections(e.target.checked)}
            className="rounded"
          />
          显示投影
        </label>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-4">
        <svg width="500" height="500" className="w-full border border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100">
          <defs>
            <marker id="arrow-x-3d" markerWidth="10" markerHeight="10" 
              refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
            </marker>
            <marker id="arrow-y-3d" markerWidth="10" markerHeight="10" 
              refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
            </marker>
            <marker id="arrow-z-3d" markerWidth="10" markerHeight="10" 
              refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#16a34a" />
            </marker>
            <marker id="arrow-vec-3d" markerWidth="10" markerHeight="10" 
              refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#7c3aed" />
            </marker>
          </defs>

          <line
            x1={origin.x}
            y1={origin.y}
            x2={xAxis.x - 5}
            y2={xAxis.y}
            stroke="#2563eb"
            strokeWidth="2.5"
            markerEnd="url(#arrow-x-3d)"
          />
          <text x={xAxis.x + 5} y={xAxis.y + 5} className="text-sm font-bold" fill="#2563eb">x</text>

          <line
            x1={origin.x}
            y1={origin.y}
            x2={yAxis.x - 5}
            y2={yAxis.y}
            stroke="#dc2626"
            strokeWidth="2.5"
            markerEnd="url(#arrow-y-3d)"
          />
          <text x={yAxis.x + 5} y={yAxis.y + 5} className="text-sm font-bold" fill="#dc2626">y</text>

          <line
            x1={origin.x}
            y1={origin.y}
            x2={zAxis.x}
            y2={zAxis.y - 5}
            stroke="#16a34a"
            strokeWidth="2.5"
            markerEnd="url(#arrow-z-3d)"
          />
          <text x={zAxis.x + 5} y={zAxis.y - 5} className="text-sm font-bold" fill="#16a34a">z</text>

          {showComponents && (
            <g>
              <line
                x1={origin.x}
                y1={origin.y}
                x2={xComponent.x}
                y2={xComponent.y}
                stroke="#2563eb"
                strokeWidth="2"
                strokeDasharray="5,5"
                opacity="0.5"
              />
              <line
                x1={xComponent.x}
                y1={xComponent.y}
                x2={xyProjection.x}
                y2={xyProjection.y}
                stroke="#dc2626"
                strokeWidth="2"
                strokeDasharray="5,5"
                opacity="0.5"
              />
              <line
                x1={xyProjection.x}
                y1={xyProjection.y}
                x2={vectorEnd.x}
                y2={vectorEnd.y}
                stroke="#16a34a"
                strokeWidth="2"
                strokeDasharray="5,5"
                opacity="0.5"
              />
            </g>
          )}

          {showProjections && (
            <g opacity="0.3">
              <line
                x1={origin.x}
                y1={origin.y}
                x2={xyProjection.x}
                y2={xyProjection.y}
                stroke="#94a3b8"
                strokeWidth="1.5"
                strokeDasharray="3,3"
              />
              <text
                x={xyProjection.x + 10}
                y={xyProjection.y + 10}
                className="text-xs"
                fill="#64748b"
              >
                xy投影
              </text>
            </g>
          )}

          <line
            x1={origin.x}
            y1={origin.y}
            x2={vectorEnd.x - 5 * (vectorEnd.x - origin.x) / Math.hypot(vectorEnd.x - origin.x, vectorEnd.y - origin.y)}
            y2={vectorEnd.y - 5 * (vectorEnd.y - origin.y) / Math.hypot(vectorEnd.x - origin.x, vectorEnd.y - origin.y)}
            stroke="#7c3aed"
            strokeWidth="4"
            markerEnd="url(#arrow-vec-3d)"
          />
          <text
            x={(origin.x + vectorEnd.x) / 2 + 20}
            y={(origin.y + vectorEnd.y) / 2}
            className="text-base font-bold"
            fill="#7c3aed"
          >
            ⃗v
          </text>

          <circle cx={vectorEnd.x} cy={vectorEnd.y} r="5" fill="#7c3aed" />
          <text
            x={vectorEnd.x + 10}
            y={vectorEnd.y - 10}
            className="text-xs font-bold"
            fill="#7c3aed"
          >
            ({vectorX}, {vectorY}, {vectorZ})
          </text>

          <circle cx={origin.x} cy={origin.y} r="4" fill="#1e293b" />
          <text x={origin.x - 15} y={origin.y + 20} className="text-xs" fill="#1e293b">O</text>
        </svg>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-lg border-2 border-purple-300">
            <h4 className="font-semibold text-purple-800 mb-3">向量表示</h4>
            <div className="space-y-2 text-sm">
              <div className="font-mono text-lg">
                ⃗v = [{vectorX}, {vectorY}, {vectorZ}]
              </div>
              <div className="font-mono text-sm text-slate-600">
                = {vectorX}⃗i + {vectorY}⃗j + {vectorZ}⃗k
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-2 border-blue-300">
            <h4 className="font-semibold text-blue-800 mb-3">向量模长</h4>
            <div className="space-y-2 text-sm">
              <div className="font-mono text-lg font-bold text-blue-700">
                ||⃗v|| = {magnitude.toFixed(3)}
              </div>
              <div className="text-xs text-slate-600">
                = √({vectorX}² + {vectorY}² + {vectorZ}²)
              </div>
              <div className="text-xs text-slate-600">
                = √({vectorX ** 2} + {vectorY ** 2} + {vectorZ ** 2})
              </div>
              <div className="text-xs text-slate-600">
                = √{(vectorX ** 2 + vectorY ** 2 + vectorZ ** 2).toFixed(0)}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-300">
            <h4 className="font-semibold text-slate-800 mb-3">坐标平面投影</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">xy平面</span>
                <span className="font-mono text-slate-800">
                  [{vectorX}, {vectorY}, 0]
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">xz平面</span>
                <span className="font-mono text-slate-800">
                  [{vectorX}, 0, {vectorZ}]
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">yz平面</span>
                <span className="font-mono text-slate-800">
                  [0, {vectorY}, {vectorZ}]
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-2 border-green-300">
            <h4 className="font-semibold text-green-800 mb-3">单位向量</h4>
            <div className="space-y-2 text-sm">
              <div className="text-slate-600 mb-1">⃗u = ⃗v / ||⃗v||</div>
              {magnitude > 0 && (
                <div className="font-mono text-green-700">
                  = [{(vectorX / magnitude).toFixed(3)}, {(vectorY / magnitude).toFixed(3)}, {(vectorZ / magnitude).toFixed(3)}]
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h4 className="font-semibold text-blue-900 mb-2">🎥 视角控制</h4>
          <p className="text-sm text-slate-700">
            调节旋转角度和仰角，从不同角度观察三维向量
          </p>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h4 className="font-semibold text-purple-900 mb-2">📐 投影理解</h4>
          <p className="text-sm text-slate-700">
            三维向量在坐标平面上的投影是二维向量
          </p>
        </div>

        <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <h4 className="font-semibold text-green-900 mb-2">🔢 维度推广</h4>
          <p className="text-sm text-slate-700">
            三维向量的所有运算法则可推广到任意维度
          </p>
        </div>
      </div>

      <div className="mt-4 bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border-l-4 border-indigo-500">
        <h4 className="font-semibold text-indigo-900 mb-2">🎯 探索建议</h4>
        <ul className="text-sm text-slate-700 space-y-1">
          <li>• 尝试只改变一个分量，观察向量如何沿对应轴移动</li>
          <li>• 旋转视角360度，建立三维空间的直观认识</li>
          <li>• 比较向量在不同平面的投影长度</li>
          <li>• 观察向量模长与各分量的关系（勾股定理的三维推广）</li>
        </ul>
      </div>
    </div>
  );
};

export default Vector3DVisualizer;
