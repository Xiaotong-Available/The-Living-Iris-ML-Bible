'use client';

import React, { useState, useMemo } from 'react';

export default function BarnsleyFernDemo() {
  const [numPoints, setNumPoints] = useState(5000);
  const [seed, setSeed] = useState(42);

  // 伪随机数生成器
  const seededRandom = (s: number) => {
    const x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };

  // Barnsley Fern IFS变换
  const fernPoints = useMemo(() => {
    const points: Array<{ x: number; y: number }> = [];
    let x = 0, y = 0;

    for (let i = 0; i < numPoints; i++) {
      const r = seededRandom(seed + i);
      let newX: number, newY: number;

      if (r < 0.01) {
        // f1: 茎
        newX = 0;
        newY = 0.16 * y;
      } else if (r < 0.86) {
        // f2: 主叶片
        newX = 0.85 * x + 0.04 * y;
        newY = -0.04 * x + 0.85 * y + 1.6;
      } else if (r < 0.93) {
        // f3: 左叶片
        newX = 0.20 * x - 0.26 * y;
        newY = 0.23 * x + 0.22 * y + 1.6;
      } else {
        // f4: 右叶片
        newX = -0.15 * x + 0.28 * y;
        newY = 0.26 * x + 0.24 * y + 0.44;
      }

      x = newX;
      y = newY;
      points.push({ x, y });
    }

    return points;
  }, [numPoints, seed]);

  // 归一化坐标到SVG空间
  const normalizedPoints = useMemo(() => {
    const minX = Math.min(...fernPoints.map(p => p.x));
    const maxX = Math.max(...fernPoints.map(p => p.x));
    const minY = Math.min(...fernPoints.map(p => p.y));
    const maxY = Math.max(...fernPoints.map(p => p.y));

    const width = 300, height = 400;
    const margin = 10;

    return fernPoints.map(p => ({
      x: margin + (p.x - minX) / (maxX - minX) * (width - 2 * margin),
      y: height - margin - (p.y - minY) / (maxY - minY) * (height - 2 * margin)
    }));
  }, [fernPoints]);

  return (
    <div className="w-full bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-green-800 mb-2">
          🌿 巴恩斯利蕨
        </h3>
        <p className="text-sm text-green-600">
          Barnsley Fern - IFS迭代函数系统生成自然形态
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              点数：{numPoints.toLocaleString()}
            </label>
            <input
              type="range"
              min="1000"
              max="20000"
              step="1000"
              value={numPoints}
              onChange={(e) => setNumPoints(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <button
            onClick={() => setSeed(seed + 1)}
            className="w-full px-4 py-2 rounded-lg font-semibold bg-green-500 text-white hover:bg-green-600"
          >
            🎲 重新生成
          </button>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2">📐 IFS变换</h4>
            <div className="text-xs text-green-700 space-y-1">
              <p><strong>f₁ (1%)</strong>：茎 → (0, 0.16y)</p>
              <p><strong>f₂ (85%)</strong>：主叶片 → 仿射变换</p>
              <p><strong>f₃ (7%)</strong>：左叶片 → 旋转+缩放</p>
              <p><strong>f₄ (7%)</strong>：右叶片 → 旋转+缩放</p>
            </div>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2">🎯 核心思想</h4>
            <p className="text-xs text-green-700">
              <strong>IFS (Iterated Function System)</strong>：
              通过随机选择并反复应用一组仿射变换，从简单规则生成复杂的自相似图形。
              每个变换对应蕨叶的一个部分。
            </p>
          </div>
        </div>

        <div className="flex justify-center items-center bg-white rounded-lg p-2">
          <svg width="300" height="400" viewBox="0 0 300 400" className="bg-slate-900 rounded">
            {normalizedPoints.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={0.8}
                fill="#22c55e"
                opacity={0.7}
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="p-4 bg-green-100 rounded-lg">
        <p className="text-sm text-green-900">
          <strong>💡 自然之美：</strong>
          Barnsley蕨是分形几何模拟自然形态的经典案例。仅用4个简单的仿射变换和概率权重，
          就能生成栩栩如生的蕨类植物叶片。这揭示了自然界复杂形态背后可能存在的简单数学规则。
        </p>
      </div>
    </div>
  );
}
