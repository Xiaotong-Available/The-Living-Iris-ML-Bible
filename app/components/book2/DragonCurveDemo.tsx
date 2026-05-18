'use client';

import React, { useState, useMemo } from 'react';

export default function DragonCurveDemo() {
  const [depth, setDepth] = useState(10);

  // 使用L-System生成龙曲线
  const dragonPath = useMemo(() => {
    // L-System规则
    // F → F+G
    // G → F-G
    // 展开到指定深度
    let sequence = 'F';
    for (let i = 0; i < depth; i++) {
      let newSeq = '';
      for (const char of sequence) {
        if (char === 'F') newSeq += 'F+G';
        else if (char === 'G') newSeq += 'F-G';
        else newSeq += char;
      }
      sequence = newSeq;
    }

    // 将序列转换为路径
    const points: Array<{ x: number; y: number }> = [];
    let x = 0, y = 0;
    let angle = 0; // 初始方向
    const step = 3;

    points.push({ x, y });

    for (const char of sequence) {
      if (char === 'F' || char === 'G') {
        x += step * Math.cos(angle * Math.PI / 180);
        y += step * Math.sin(angle * Math.PI / 180);
        points.push({ x, y });
      } else if (char === '+') {
        angle += 90;
      } else if (char === '-') {
        angle -= 90;
      }
    }

    return points;
  }, [depth]);

  // 归一化到SVG视口
  const normalizedPath = useMemo(() => {
    if (dragonPath.length === 0) return [];

    const minX = Math.min(...dragonPath.map(p => p.x));
    const maxX = Math.max(...dragonPath.map(p => p.x));
    const minY = Math.min(...dragonPath.map(p => p.y));
    const maxY = Math.max(...dragonPath.map(p => p.y));

    const width = 350, height = 300;
    const margin = 20;
    const scaleX = (width - 2 * margin) / (maxX - minX || 1);
    const scaleY = (height - 2 * margin) / (maxY - minY || 1);
    const scale = Math.min(scaleX, scaleY);

    const offsetX = (width - (maxX - minX) * scale) / 2;
    const offsetY = (height - (maxY - minY) * scale) / 2;

    return dragonPath.map(p => ({
      x: offsetX + (p.x - minX) * scale,
      y: offsetY + (p.y - minY) * scale
    }));
  }, [dragonPath]);

  const pathD = normalizedPath.map((p, i) =>
    i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`
  ).join(' ');

  // 颜色渐变
  const getColor = (depth: number): string => {
    const hue = 120 + depth * 15; // 从绿色到蓝色
    return `hsl(${hue % 360}, 70%, 50%)`;
  };

  return (
    <div className="w-full bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-teal-800 mb-2">
          🐉 龙曲线
        </h3>
        <p className="text-sm text-teal-600">
          Dragon Curve - 纸折痕的分形几何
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
              min="1"
              max="15"
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-teal-900 mb-2">📐 L-System规则</h4>
            <div className="text-xs text-teal-700 font-mono space-y-1">
              <p>初始：F</p>
              <p>F → F+G</p>
              <p>G → F-G</p>
              <p>+ : 右转90°</p>
              <p>- : 左转90°</p>
            </div>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-teal-900 mb-2">📄 物理实现</h4>
            <p className="text-xs text-teal-700">
              反复折叠一张纸条，然后展开使每个折痕成90°角，
              从侧面看就是龙曲线！这是最容易用纸张演示的分形。
            </p>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-teal-900 mb-2">📊 数学性质</h4>
            <p className="text-xs text-teal-700">
              <strong>维度</strong> = 2（空间填充曲线）<br/>
              <strong>线段数</strong> = 2ⁿ<br/>
              <strong>自相似性</strong>：两条龙曲线拼接
            </p>
          </div>
        </div>

        <div className="flex justify-center items-center bg-white rounded-lg p-2">
          <svg width="350" height="300" viewBox="0 0 350 300">
            <path
              d={pathD}
              fill="none"
              stroke={getColor(depth)}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1 mb-4">
        {[1, 5, 8, 10, 12, 14].map(d => (
          <button
            key={d}
            onClick={() => setDepth(d)}
            className={`px-2 py-1 rounded text-xs font-semibold ${
              depth === d
                ? 'bg-teal-500 text-white'
                : 'bg-teal-100 text-teal-700 hover:bg-teal-200'
            }`}
          >
            深度 {d}
          </button>
        ))}
      </div>

      <div className="p-4 bg-teal-100 rounded-lg">
        <p className="text-sm text-teal-900">
          <strong>💡 空间填充：</strong>
          龙曲线是一种空间填充曲线，随着深度增加，它会逐渐填满整个平面区域，
          但永远不会自交叉。两条龙曲线可以完美拼接成一条更大的龙曲线。
        </p>
      </div>
    </div>
  );
}
