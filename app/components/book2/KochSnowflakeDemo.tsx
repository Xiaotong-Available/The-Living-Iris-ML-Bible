'use client';

import React, { useState, useMemo } from 'react';

export default function KochSnowflakeDemo() {
  const [depth, setDepth] = useState(3);
  const [showSnowflake, setShowSnowflake] = useState(true);

  // 递归生成科赫曲线的点
  const generateKochCurve = (
    xA: number, yA: number,
    xB: number, yB: number,
    d: number
  ): Array<{ x: number; y: number }> => {
    if (d === 0) {
      return [{ x: xA, y: yA }, { x: xB, y: yB }];
    }

    // 分成三等分点
    const xC = xA + (xB - xA) / 3;
    const yC = yA + (yB - yA) / 3;
    const xD = xA + 2 * (xB - xA) / 3;
    const yD = yA + 2 * (yB - yA) / 3;

    // 向外突出的顶点
    const sqrt3_2 = Math.sqrt(3) / 2;
    const xE = (xC + xD) / 2 - (yD - yC) * sqrt3_2;
    const yE = (yC + yD) / 2 + (xD - xC) * sqrt3_2;

    // 递归生成四段
    const p1 = generateKochCurve(xA, yA, xC, yC, d - 1);
    const p2 = generateKochCurve(xC, yC, xE, yE, d - 1);
    const p3 = generateKochCurve(xE, yE, xD, yD, d - 1);
    const p4 = generateKochCurve(xD, yD, xB, yB, d - 1);

    // 合并点（去除重复的连接点）
    return [...p1.slice(0, -1), ...p2.slice(0, -1), ...p3.slice(0, -1), ...p4];
  };

  // 生成完整科赫雪花或单条曲线
  const curvePoints = useMemo(() => {
    const size = 280;
    const cx = 160, cy = 170;

    if (showSnowflake) {
      // 等边三角形三个顶点
      const sqrt3_2 = Math.sqrt(3) / 2;
      const xA = cx - size / 2, yA = cy + size * sqrt3_2 / 3;
      const xB = cx, yB = cy - size * sqrt3_2 * 2 / 3;
      const xC = cx + size / 2, yC = cy + size * sqrt3_2 / 3;

      // 三条边
      const edge1 = generateKochCurve(xA, yA, xB, yB, depth);
      const edge2 = generateKochCurve(xB, yB, xC, yC, depth);
      const edge3 = generateKochCurve(xC, yC, xA, yA, depth);

      return [...edge1.slice(0, -1), ...edge2.slice(0, -1), ...edge3];
    } else {
      // 单条科赫曲线
      return generateKochCurve(30, 200, 290, 200, depth);
    }
  }, [depth, showSnowflake]);

  const pathD = curvePoints.map((p, i) => 
    i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`
  ).join(' ') + (showSnowflake ? ' Z' : '');

  return (
    <div className="w-full bg-gradient-to-br from-cyan-50 to-sky-50 rounded-2xl p-6 border-2 border-cyan-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-cyan-800 mb-2">
          ❄️ 科赫雪花
        </h3>
        <p className="text-sm text-cyan-600">
          Koch Snowflake - 无限边界，有限面积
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
              max="6"
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowSnowflake(true)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold ${
                showSnowflake
                  ? 'bg-cyan-500 text-white'
                  : 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200'
              }`}
            >
              ❄️ 雪花
            </button>
            <button
              onClick={() => setShowSnowflake(false)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold ${
                !showSnowflake
                  ? 'bg-cyan-500 text-white'
                  : 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200'
              }`}
            >
              📏 单边曲线
            </button>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-cyan-900 mb-2">📐 构造规则</h4>
            <ol className="text-xs text-cyan-700 space-y-1 list-decimal list-inside">
              <li>将每条边三等分</li>
              <li>以中间段为底，向外构造等边三角形</li>
              <li>删除原来的中间段</li>
              <li>对新的4条边重复步骤1-3</li>
            </ol>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-cyan-900 mb-2">📊 数学性质</h4>
            <p className="text-xs text-cyan-700">
              <strong>维度</strong> = log(4)/log(3) ≈ 1.26<br/>
              <strong>边数</strong> = 3 × 4ⁿ<br/>
              <strong>周长</strong> → ∞（无穷大）<br/>
              <strong>面积</strong> = 原三角形的 8/5
            </p>
          </div>
        </div>

        <div className="flex justify-center items-center bg-white rounded-lg p-2">
          <svg width="320" height="280" viewBox="0 0 320 280">
            <path
              d={pathD}
              fill={showSnowflake ? "#e0f2fe" : "none"}
              stroke="#0891b2"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>

      <div className="p-4 bg-cyan-100 rounded-lg">
        <p className="text-sm text-cyan-900">
          <strong>💡 悖论之美：</strong>
          科赫雪花具有无限长的边界却包围有限的面积，这是分形几何的经典悖论。
          它是第一个被描述的"处处连续但处处不可微"的曲线，挑战了传统的微积分概念。
        </p>
      </div>
    </div>
  );
}
