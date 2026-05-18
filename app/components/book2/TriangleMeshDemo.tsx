'use client';

import React, { useState } from 'react';

export default function TriangleMeshDemo() {
  const [meshType, setMeshType] = useState<'sphere' | 'cone' | 'cylinder'>('sphere');
  const [segments, setSegments] = useState(16);
  const [showEdges, setShowEdges] = useState(true);

  // 生成三角网格顶点
  const generateMesh = () => {
    const vertices: { x: number; y: number; z: number }[] = [];
    const triangles: number[][] = [];

    if (meshType === 'sphere') {
      // 球体网格
      const rings = segments;
      const sectors = segments;
      
      for (let r = 0; r <= rings; r++) {
        const theta = (r / rings) * Math.PI;
        for (let s = 0; s <= sectors; s++) {
          const phi = (s / sectors) * 2 * Math.PI;
          vertices.push({
            x: Math.sin(theta) * Math.cos(phi),
            y: Math.sin(theta) * Math.sin(phi),
            z: Math.cos(theta)
          });
        }
      }

      // 生成三角形索引
      for (let r = 0; r < rings; r++) {
        for (let s = 0; s < sectors; s++) {
          const current = r * (sectors + 1) + s;
          const next = current + sectors + 1;
          
          triangles.push([current, next, current + 1]);
          triangles.push([current + 1, next, next + 1]);
        }
      }
    } else if (meshType === 'cone') {
      // 圆锥网格
      vertices.push({ x: 0, y: 0, z: 1.5 }); // 顶点
      
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * 2 * Math.PI;
        vertices.push({
          x: Math.cos(angle),
          y: Math.sin(angle),
          z: 0
        });
      }
      
      vertices.push({ x: 0, y: 0, z: 0 }); // 底面中心
      
      for (let i = 0; i < segments; i++) {
        triangles.push([0, i + 1, i + 2]);
        triangles.push([vertices.length - 1, i + 2, i + 1]);
      }
    } else {
      // 圆柱网格
      const height = 1.5;
      
      for (let h = 0; h <= 1; h++) {
        for (let i = 0; i <= segments; i++) {
          const angle = (i / segments) * 2 * Math.PI;
          vertices.push({
            x: Math.cos(angle),
            y: Math.sin(angle),
            z: h * height - height / 2
          });
        }
      }
      
      for (let i = 0; i < segments; i++) {
        const current = i;
        const next = i + 1;
        const currentNext = current + segments + 1;
        const nextNext = next + segments + 1;
        
        triangles.push([current, currentNext, next]);
        triangles.push([next, currentNext, nextNext]);
      }
    }

    return { vertices, triangles };
  };

  const { vertices, triangles } = generateMesh();

  // 简单的3D到2D投影
  const project = (x: number, y: number, z: number) => {
    const scale = 150;
    const distance = 4;
    const perspective = distance / (distance + z);
    
    return {
      x: 250 + x * scale * perspective,
      y: 250 - y * scale * perspective
    };
  };

  return (
    <div className="w-full bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-teal-800 mb-2">
          18.1 三角网格：离散化曲面表示
        </h3>
        <p className="text-sm text-teal-600">用三角形逼近复杂曲面，广泛应用于3D建模</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm space-y-4">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">网格类型</label>
          <div className="grid grid-cols-3 gap-2">
            {(['sphere', 'cone', 'cylinder'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setMeshType(type)}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  meshType === type
                    ? 'bg-teal-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {type === 'sphere' ? '球体' : type === 'cone' ? '圆锥' : '圆柱'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              细分程度：{segments}
            </label>
            <input
              type="range"
              min="8"
              max="32"
              step="4"
              value={segments}
              onChange={(e) => setSegments(Number(e.target.value))}
              className="w-full h-2 bg-teal-200 rounded-lg"
            />
          </div>

          <div className="flex items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showEdges}
                onChange={(e) => setShowEdges(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-semibold text-slate-700">显示网格边缘</span>
            </label>
          </div>
        </div>
      </div>

      {/* 3D可视化 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="520" viewBox="0 0 500 520" className="border border-slate-200 rounded-lg">
          {/* 绘制三角形 */}
          {triangles.map((tri, i) => {
            const v0 = vertices[tri[0]];
            const v1 = vertices[tri[1]];
            const v2 = vertices[tri[2]];
            
            const p0 = project(v0.x, v0.y, v0.z);
            const p1 = project(v1.x, v1.y, v1.z);
            const p2 = project(v2.x, v2.y, v2.z);
            
            // 计算法向量用于着色
            const normal = {
              x: (v1.y - v0.y) * (v2.z - v0.z) - (v1.z - v0.z) * (v2.y - v0.y),
              y: (v1.z - v0.z) * (v2.x - v0.x) - (v1.x - v0.x) * (v2.z - v0.z),
              z: (v1.x - v0.x) * (v2.y - v0.y) - (v1.y - v0.y) * (v2.x - v0.x)
            };
            const brightness = Math.max(0, normal.z / Math.sqrt(normal.x**2 + normal.y**2 + normal.z**2));
            const color = `rgb(${50 + brightness * 150}, ${100 + brightness * 100}, ${150 + brightness * 80})`;
            
            return (
              <g key={i}>
                <polygon
                  points={`${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y}`}
                  fill={color}
                  stroke={showEdges ? '#0d9488' : color}
                  strokeWidth={showEdges ? '0.5' : '0'}
                  opacity="0.9"
                />
              </g>
            );
          })}
        </svg>

        {/* 统计信息 */}
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-teal-50 rounded-lg">
            <div className="text-xs text-teal-600">顶点数</div>
            <div className="text-lg font-bold text-teal-700">{vertices.length}</div>
          </div>
          <div className="text-center p-3 bg-cyan-50 rounded-lg">
            <div className="text-xs text-cyan-600">三角形数</div>
            <div className="text-lg font-bold text-cyan-700">{triangles.length}</div>
          </div>
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-xs text-blue-600">边数</div>
            <div className="text-lg font-bold text-blue-700">{triangles.length * 3 / 2}</div>
          </div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D
import numpy as np

# 生成${meshType === 'sphere' ? '球体' : meshType === 'cone' ? '圆锥' : '圆柱'}网格
fig = plt.figure(figsize=(10, 10))
ax = fig.add_subplot(111, projection='3d')

${meshType === 'sphere' ? `# 球体参数方程
u = np.linspace(0, np.pi, ${segments})
v = np.linspace(0, 2*np.pi, ${segments})
U, V = np.meshgrid(u, v)

x = np.sin(U) * np.cos(V)
y = np.sin(U) * np.sin(V)
z = np.cos(U)

ax.plot_trisurf(x.flatten(), y.flatten(), z.flatten(), 
                cmap='viridis', alpha=0.9, edgecolor='${showEdges ? 'teal' : 'none'}')` :
meshType === 'cone' ? `# 圆锥网格
theta = np.linspace(0, 2*np.pi, ${segments})
r = np.linspace(0, 1, ${segments})
T, R = np.meshgrid(theta, r)

x = R * np.cos(T)
y = R * np.sin(T)
z = 1.5 * (1 - R)

ax.plot_trisurf(x.flatten(), y.flatten(), z.flatten(), 
                cmap='viridis', alpha=0.9)` :
`# 圆柱网格
theta = np.linspace(0, 2*np.pi, ${segments})
h = np.linspace(-0.75, 0.75, ${segments})
T, H = np.meshgrid(theta, h)

x = np.cos(T)
y = np.sin(T)
z = H

ax.plot_trisurf(x.flatten(), y.flatten(), z.flatten(), 
                cmap='viridis', alpha=0.9)`}

ax.set_xlabel('X')
ax.set_ylabel('Y')
ax.set_zlabel('Z')
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-teal-50 border-l-4 border-teal-400 rounded-r-lg p-3">
        <div className="text-sm text-teal-800">
          <strong>💡 三角网格的优势：</strong><br/>
          • <strong>万能表示</strong>：任何曲面都可以用三角形逼近<br/>
          • <strong>高效渲染</strong>：GPU优化的基本图元<br/>
          • <strong>易于计算</strong>：法向量、光照计算简单<br/>
          • <strong>广泛应用</strong>：3D建模、游戏、CAD、医学影像<br/>
          • 调整细分程度，观察精度与性能的权衡
        </div>
      </div>
    </div>
  );
}
