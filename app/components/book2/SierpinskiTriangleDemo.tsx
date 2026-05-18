'use client';

import React, { useState, useMemo } from 'react';

export default function SierpinskiTriangleDemo() {
  const [depth, setDepth] = useState(4);

  // 递归生成谢尔宾斯基三角形的"空洞"三角形
  const generateHoles = useMemo(() => {
    const holes: Array<{ points: string; depth: number }> = [];
    const sqrt3_2 = Math.sqrt(3) / 2;

    const recurse = (x: number, y: number, size: number, d: number) => {
      if (d <= 0) return;

      // 当前三角形的三个顶点
      const xA = x, yA = y;
      const xB = x + size, yB = y;
      const xC = x + size / 2, yC = y + size * sqrt3_2;

      // 中心三角形的三个顶点（要挖空的）
      const xE = (xA + xB) / 2, yE = (yA + yB) / 2;
      const xF = (xB + xC) / 2, yF = (yB + yC) / 2;
      const xG = (xA + xC) / 2, yG = (yA + yC) / 2;

      holes.push({
        points: `${xE},${yE} ${xF},${yF} ${xG},${yG}`,
        depth: d
      });

      // 递归处理三个小三角形
      recurse(xA, yA, size / 2, d - 1);
      recurse(xE, yE, size / 2, d - 1);
      recurse(xG, yG, size / 2, d - 1);
    };

    recurse(0, 0, 300, depth);
    return holes;
  }, [depth]);

  const sqrt3_2 = Math.sqrt(3) / 2;

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-blue-800 mb-2">
          🔺 谢尔宾斯基三角形
        </h3>
        <p className="text-sm text-blue-600">
          Sierpiński Triangle - 递归删除中心三角形
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              递归深度：{depth}
            </label>
            <input
              type="range"
              min="0"
              max="7"
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0</span>
              <span>7</span>
            </div>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">📐 构造规则</h4>
            <ol className="text-xs text-blue-700 space-y-1 list-decimal list-inside">
              <li>从一个实心等边三角形开始</li>
              <li>将三角形分成4个全等小三角形</li>
              <li>移除中心的小三角形</li>
              <li>对剩余3个三角形重复步骤2-3</li>
            </ol>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">📊 分形维度</h4>
            <p className="text-xs text-blue-700">
              <strong>Hausdorff维度</strong> = log(3)/log(2) ≈ 1.585<br/>
              介于1维（线）和2维（面）之间
            </p>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <svg width="320" height="280" viewBox="-10 -10 320 280">
            {/* 外部大三角形（蓝色填充） */}
            <polygon
              points={`0,0 300,0 150,${300 * sqrt3_2}`}
              fill="#3b82f6"
              stroke="#1e40af"
              strokeWidth="1"
            />
            {/* 挖空的白色三角形 */}
            {generateHoles.map((hole, idx) => (
              <polygon
                key={idx}
                points={hole.points}
                fill="white"
                stroke="#e2e8f0"
                strokeWidth="0.5"
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {[0, 1, 2, 3, 4, 5, 6, 7].map(d => (
          <button
            key={d}
            onClick={() => setDepth(d)}
            className={`px-2 py-1 rounded text-xs font-semibold ${
              depth === d
                ? 'bg-blue-500 text-white'
                : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
            }`}
          >
            深度 {d}
          </button>
        ))}
      </div>

      <div className="p-4 bg-blue-100 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>💡 数学性质：</strong>
          谢尔宾斯基三角形的面积随递归趋于0，但边界长度趋于无穷。
          它是一个自相似分形——整体与任意局部在结构上完全相同。
          深度n时有3ⁿ个填充三角形，总面积为原始的(3/4)ⁿ。
        </p>
      </div>
    </div>
  );
}
