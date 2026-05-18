'use client';

import React, { useState, useMemo } from 'react';

export default function RecamanSequence() {
  const [numTerms, setNumTerms] = useState(40);
  const [showLine, setShowLine] = useState(false);
  const [colorMode, setColorMode] = useState<'rainbow' | 'gradient'>('rainbow');

  const recamanSequence = useMemo(() => {
    const arr: number[] = [0];
    const seen = new Set<number>([0]);

    for (let i = 1; i < numTerms; i++) {
      const prev = arr[i - 1];
      let curr = prev - i;

      if (curr < 0 || seen.has(curr)) {
        curr = prev + i;
      }

      arr.push(curr);
      seen.add(curr);
    }

    return arr;
  }, [numTerms]);

  const { arcs, maxValue } = useMemo(() => {
    const arcsData: Array<{
      center: number;
      radius: number;
      direction: number;
      index: number;
      from: number;
      to: number;
    }> = [];
    for (let i = 1; i < recamanSequence.length; i++) {
      const lastA = recamanSequence[i - 1];
      const a = recamanSequence[i];
      const c = (a + lastA) / 2;
      const r = Math.abs(a - lastA) / 2;
      const direction = i % 2 === 0 ? 1 : -1;
      
      arcsData.push({
        center: c,
        radius: r,
        direction: direction,
        index: i,
        from: lastA,
        to: a
      });
    }

    const max = Math.max(...recamanSequence);
    return { arcs: arcsData, maxValue: max };
  }, [recamanSequence]);

  const getColor = (index: number) => {
    if (colorMode === 'rainbow') {
      const hue = (index / numTerms) * 360;
      return `hsl(${hue}, 75%, 55%)`;
    } else {
      const lightness = 30 + (index / numTerms) * 40;
      return `hsl(220, 70%, ${lightness}%)`;
    }
  };

  const createArcPath = (center: number, radius: number, direction: number) => {
    if (radius === 0) return '';
    
    const startX = center - radius;
    const endX = center + radius;
    const sweep = direction > 0 ? 0 : 1;
    
    return `M ${startX} 0 A ${radius} ${radius} 0 0 ${sweep} ${endX} 0`;
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🌈 雷卡曼数列可视化器</h3>
        <p className="text-slate-600 text-sm mb-4">
          雷卡曼数列：优先减法，如果结果为负或已存在则改用加法。
          用半圆弧连接数列中相邻两项，交替向上/向下，形成独特的彩虹图案。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            数列项数: {numTerms}
          </label>
          <input
            type="range"
            min="10"
            max="80"
            step="5"
            value={numTerms}
            onChange={(e) => setNumTerms(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-xs text-slate-500 mt-1">
            前10项: {recamanSequence.slice(0, 10).join(', ')}...
          </div>
          <div className="text-xs text-slate-500 mt-1">
            最大值: {maxValue}
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showLine}
              onChange={(e) => setShowLine(e.target.checked)}
              className="w-4 h-4 text-orange-600 rounded"
            />
            <span className="text-sm text-slate-700">显示折线图</span>
          </label>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              配色方案
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setColorMode('rainbow')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  colorMode === 'rainbow'
                    ? 'bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                🌈 彩虹
              </button>
              <button
                onClick={() => setColorMode('gradient')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  colorMode === 'gradient'
                    ? 'bg-gradient-to-r from-blue-400 to-blue-700 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                🔵 渐变
              </button>
            </div>
          </div>
        </div>
      </div>

      {showLine && (
        <div className="mb-6 bg-slate-50 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-slate-700 mb-3">折线图视图</h4>
          <svg width="100%" height="200" viewBox={`0 0 ${numTerms * 10} ${maxValue + 20}`} preserveAspectRatio="none">
            <polyline
              points={recamanSequence.map((val, i) => `${i * 10},${maxValue - val + 10}`).join(' ')}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
            />
            {recamanSequence.map((val, i) => (
              <circle
                key={i}
                cx={i * 10}
                cy={maxValue - val + 10}
                r="2"
                fill="#1e40af"
              />
            ))}
          </svg>
        </div>
      )}

      <div className="bg-slate-50 rounded-lg p-6 mb-6">
        <div className="flex justify-center">
          <svg
            width="800"
            height="400"
            viewBox={`-5 -${maxValue + 5} ${maxValue + 10} ${maxValue + 10}`}
            preserveAspectRatio="xMidYMid meet"
            className="max-w-full"
          >
          <line
            x1={-10}
            y1={0}
            x2={maxValue + 10}
            y2={0}
            stroke="#94a3b8"
            strokeWidth="1"
          />
          
          {Array.from({ length: Math.floor(maxValue / 5) + 1 }, (_, i) => i * 5).map(tick => (
            <g key={tick}>
              <line
                x1={tick}
                y1={-5}
                x2={tick}
                y2={5}
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <text
                x={tick}
                y={15}
                textAnchor="middle"
                fontSize="8"
                fill="#64748b"
              >
                {tick}
              </text>
            </g>
          ))}

          {arcs.map((arc, i) => (
            <path
              key={i}
              d={createArcPath(arc.center, arc.radius, arc.direction)}
              stroke={getColor(arc.index)}
              strokeWidth="2"
              fill="none"
              opacity="0.8"
            >
              <title>第{arc.index}项: {arc.from} → {arc.to}</title>
            </path>
          ))}
          
          {recamanSequence.map((val, i) => (
            <circle
              key={`dot-${i}`}
              cx={val}
              cy={0}
              r="2"
              fill="#1e293b"
              opacity="0.6"
            >
              <title>第{i}项: {val}</title>
            </circle>
          ))}
          </svg>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg">
          <h4 className="font-semibold text-orange-900 mb-2">🔢 递归规则</h4>
          <p className="text-sm text-orange-800">
            a₀ = 0；优先尝试 aₙ = aₙ₋₁ - n，
            如果结果为负或已存在，则 aₙ = aₙ₋₁ + n。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg">
          <h4 className="font-semibold text-amber-900 mb-2">🎨 半圆弧</h4>
          <p className="text-sm text-amber-800">
            圆心在两项中点，半径是差值的一半。
            交替向上/向下绘制，形成波浪图案。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-yellow-50 to-lime-50 rounded-lg">
          <h4 className="font-semibold text-yellow-900 mb-2">🌈 色彩映射</h4>
          <p className="text-sm text-yellow-800">
            HSV色彩空间映射，彩虹模式覆盖全色谱，
            渐变模式强调深浅变化。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          增加项数观察图案的复杂变化。雷卡曼数列具有不可预测性，
          但交替的半圆弧形成了和谐的视觉效果。折线图展示数列的跳跃特性，
          而圆弧图则突出其艺术美感。彩虹配色模式最能体现"雷卡曼彩虹"的魅力，
          每条弧线的颜色都不同，形成绚丽的视觉效果。
        </p>
      </div>
    </div>
  );
}
