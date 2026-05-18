'use client';

import React, { useState, useMemo } from 'react';

export default function PadovanTriangles() {
  const [numTriangles, setNumTriangles] = useState(12);
  const [showLabels, setShowLabels] = useState(true);
  const [showGrid, setShowGrid] = useState(false);

  const { padovanSequence, triangles } = useMemo(() => {
    const P = [1, 1, 1, 2];
    for (let i = 4; i < numTriangles; i++) {
      P.push(P[i - 2] + P[i - 3]);
    }

    const getVertex = (p1: [number, number], p2: [number, number]): [number, number] => {
      const theta = (60 * Math.PI) / 180;
      const dx = p2[0] - p1[0];
      const dy = p2[1] - p1[1];
      const x3 = p1[0] + dx * Math.cos(theta) - dy * Math.sin(theta);
      const y3 = p1[1] + dx * Math.sin(theta) + dy * Math.cos(theta);
      return [x3, y3];
    };

    const V0: [number, number] = [0, 0];
    const V1: [number, number] = [1, 0];
    const V2 = getVertex(V0, V1);
    const V3 = getVertex(V2, V1);
    const V4 = getVertex(V2, V3);
    const V5 = getVertex(V0, V4);
    const V6 = getVertex(V0, V5);
    const V7 = getVertex(V1, V6);

    const T: Array<[[number, number], [number, number], [number, number]]> = [
      [V0, V1, V2],
      [V2, V1, V3],
      [V2, V3, V4],
      [V0, V4, V5],
      [V0, V5, V6],
      [V1, V6, V7]
    ];

    for (let i = 6; i < numTriangles; i++) {
      const v0 = T[i - 4][1];
      const v1 = T[i - 1][2];
      T.push([v0, v1, getVertex(v0, v1)]);
    }

    const trianglesData = T.map((triangle, i) => {
      const [v0, v1, v2] = triangle;
      const centerX = (v0[0] + v1[0] + v2[0]) / 3;
      const centerY = (v0[1] + v1[1] + v2[1]) / 3;
      return {
        vertices: triangle,
        center: [centerX, centerY] as [number, number],
        value: P[i],
        color: `hsl(${200 + (i / numTriangles) * 160}, 65%, ${70 - (i / numTriangles) * 20}%)`
      };
    });

    return {
      padovanSequence: P,
      triangles: trianglesData
    };
  }, [numTriangles]);

  const viewBox = useMemo(() => {
    const allX = triangles.flatMap(t => t.vertices.map(v => v[0]));
    const allY = triangles.flatMap(t => t.vertices.map(v => v[1]));
    const minX = Math.min(...allX) - 2;
    const maxX = Math.max(...allX) + 2;
    const minY = Math.min(...allY) - 2;
    const maxY = Math.max(...allY) + 2;
    const width = maxX - minX;
    const height = maxY - minY;
    const size = Math.max(width, height);
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    return `${centerX - size/2} ${centerY - size/2} ${size} ${size}`;
  }, [triangles]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">△ 巴都万数列可视化器</h3>
        <p className="text-slate-600 text-sm mb-4">
          巴都万数列：P(n) = P(n-2) + P(n-3)，初始值 P(0)=P(1)=P(2)=1。
          通过等边三角形的递归排列，展现独特的几何美学。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            巴都万项数: {numTriangles}
          </label>
          <input
            type="range"
            min="6"
            max="15"
            step="1"
            value={numTriangles}
            onChange={(e) => setNumTriangles(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-xs text-slate-500 mt-1">
            数列: {padovanSequence.slice(0, 10).join(', ')}
            {numTriangles > 10 && '...'}
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showLabels}
              onChange={(e) => setShowLabels(e.target.checked)}
              className="w-4 h-4 text-rose-600 rounded"
            />
            <span className="text-sm text-slate-700">显示数值标签</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
              className="w-4 h-4 text-rose-600 rounded"
            />
            <span className="text-sm text-slate-700">显示网格参考</span>
          </label>
          <div className="p-3 bg-rose-50 rounded-lg">
            <div className="text-xs text-rose-900">
              <strong>递归规律：</strong>P({numTriangles-1}) = P({numTriangles-3}) + P({numTriangles-4})
            </div>
            <div className="text-xs text-rose-800 mt-1">
              = {padovanSequence[numTriangles-3]} + {padovanSequence[numTriangles-4]} = {padovanSequence[numTriangles-1]}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-lg p-6 mb-6">
        <div className="flex justify-center">
          <svg
            width="600"
            height="600"
            viewBox={viewBox}
            preserveAspectRatio="xMidYMid meet"
            className="max-w-full"
          >
          {showGrid && (
            <g opacity="0.2">
              {Array.from({ length: 20 }, (_, i) => i - 10).map(i => (
                <React.Fragment key={`grid-${i}`}>
                  <line
                    x1={i}
                    y1={-10}
                    x2={i}
                    y2={10}
                    stroke="#94a3b8"
                    strokeWidth="0.1"
                  />
                  <line
                    x1={-10}
                    y1={i}
                    x2={10}
                    y2={i}
                    stroke="#94a3b8"
                    strokeWidth="0.1"
                  />
                </React.Fragment>
              ))}
            </g>
          )}

          {triangles.map((triangle, i) => (
            <g key={i}>
              <polygon
                points={triangle.vertices.map(v => `${v[0]},${v[1]}`).join(' ')}
                fill={triangle.color}
                stroke="#1e293b"
                strokeWidth="0.8"
                strokeLinejoin="bevel"
                opacity="0.85"
              />
              {showLabels && (
                <text
                  x={triangle.center[0]}
                  y={triangle.center[1]}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#1e293b"
                  fontSize="0.6"
                  fontWeight="bold"
                >
                  {triangle.value}
                </text>
              )}
            </g>
          ))}
          </svg>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-rose-900 mb-2">🔢 塑性常数</h4>
          <p className="text-sm text-rose-800">
            相邻两项比值 P(n+1)/P(n) 趋向塑性常数 ψ ≈ 1.324，
            类似斐波那契的黄金比例。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg">
          <h4 className="font-semibold text-pink-900 mb-2">△ 60度旋转</h4>
          <p className="text-sm text-pink-800">
            给定等边三角形两个顶点，第三个顶点通过
            60度旋转矩阵计算得出。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🌀 螺旋结构</h4>
          <p className="text-sm text-purple-800">
            三角形按特定规律排列，形成向外扩展的螺旋，
            展现递归之美。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          调整项数观察三角形螺旋的生长规律。每个三角形的边长对应巴都万数列的值。
          注意前6个三角形的位置是特殊设定的，从第7个开始遵循递归规律：
          新三角形的两个顶点来自前面特定位置的三角形顶点。
          这种递归关系体现了巴都万数列与斐波那契数列的本质区别。
        </p>
      </div>
    </div>
  );
}
