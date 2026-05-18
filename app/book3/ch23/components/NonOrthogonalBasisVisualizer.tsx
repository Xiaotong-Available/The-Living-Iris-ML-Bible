'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function NonOrthogonalBasisVisualizer() {
  const [angle, setAngle] = useState(60);
  const [showParallelogram, setShowParallelogram] = useState(true);
  const [highlightVector, setHighlightVector] = useState<number | null>(null);

  const scale = 30;
  const centerX = 250;
  const centerY = 250;

  const angleRad = (angle * Math.PI) / 180;
  
  const r1 = { x: 1, y: 2 };
  const r2 = { x: 3, y: 1 };
  
  const exampleVector = { x: 10, y: 10 };

  const dotProduct = r1.x * r2.x + r1.y * r2.y;
  const isOrthogonal = Math.abs(dotProduct) < 0.1;

  const toScreenCoords = (x: number, y: number) => ({
    x: centerX + x * scale,
    y: centerY - y * scale
  });

  const renderGrid = (basis1: { x: number; y: number }, basis2: { x: number; y: number }) => {
    const lines: React.ReactElement[] = [];
    const range = 8;

    for (let i = -range; i <= range; i++) {
      if (i === 0) continue;

      const start1 = toScreenCoords(
        i * basis1.x - range * basis2.x,
        i * basis1.y - range * basis2.y
      );
      const end1 = toScreenCoords(
        i * basis1.x + range * basis2.x,
        i * basis1.y + range * basis2.y
      );

      const start2 = toScreenCoords(
        -range * basis1.x + i * basis2.x,
        -range * basis1.y + i * basis2.y
      );
      const end2 = toScreenCoords(
        range * basis1.x + i * basis2.x,
        range * basis1.y + i * basis2.y
      );

      lines.push(
        <line
          key={`grid1-${i}`}
          x1={start1.x}
          y1={start1.y}
          x2={end1.x}
          y2={end1.y}
          stroke={i % 2 === 0 ? '#E5E7EB' : '#F3F4F6'}
          strokeWidth={1}
        />
      );

      lines.push(
        <line
          key={`grid2-${i}`}
          x1={start2.x}
          y1={start2.y}
          x2={end2.x}
          y2={end2.y}
          stroke={i % 2 === 0 ? '#E5E7EB' : '#F3F4F6'}
          strokeWidth={1}
        />
      );
    }

    return <g>{lines}</g>;
  };

  const renderVector = (
    vec: { x: number; y: number },
    color: string,
    label: string,
    strokeWidth: number = 3
  ) => {
    const start = toScreenCoords(0, 0);
    const end = toScreenCoords(vec.x, vec.y);
    const arrowSize = 10;
    const angle = Math.atan2(end.y - start.y, end.x - start.x);

    return (
      <g>
        <line
          x1={start.x}
          y1={start.y}
          x2={end.x}
          y2={end.y}
          stroke={color}
          strokeWidth={strokeWidth}
        />
        <polygon
          points={`
            ${end.x},${end.y}
            ${end.x - arrowSize * Math.cos(angle - Math.PI / 6)},${end.y - arrowSize * Math.sin(angle - Math.PI / 6)}
            ${end.x - arrowSize * Math.cos(angle + Math.PI / 6)},${end.y - arrowSize * Math.sin(angle + Math.PI / 6)}
          `}
          fill={color}
        />
        <text
          x={end.x + 15}
          y={end.y - 10}
          fill={color}
          fontSize="16"
          fontWeight="bold"
        >
          {label}
        </text>
      </g>
    );
  };

  const renderParallelogram = () => {
    const origin = toScreenCoords(0, 0);
    const p1 = toScreenCoords(r1.x, r1.y);
    const p2 = toScreenCoords(r2.x, r2.y);
    const p3 = toScreenCoords(r1.x + r2.x, r1.y + r2.y);

    return (
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <polygon
          points={`${origin.x},${origin.y} ${p1.x},${p1.y} ${p3.x},${p3.y} ${p2.x},${p2.y}`}
          fill="#818CF8"
          stroke="#4F46E5"
          strokeWidth={2}
          strokeDasharray="5,5"
        />
      </motion.g>
    );
  };

  const renderAngleArc = () => {
    const arcRadius = 40;
    const start = toScreenCoords(0, 0);
    
    const angle1 = Math.atan2(r1.y, r1.x);
    const angle2 = Math.atan2(r2.y, r2.x);
    
    const startAngle = Math.min(angle1, angle2);
    const endAngle = Math.max(angle1, angle2);
    
    const startX = start.x + arcRadius * Math.cos(-startAngle);
    const startY = start.y + arcRadius * Math.sin(-startAngle);
    const endX = start.x + arcRadius * Math.cos(-endAngle);
    const endY = start.y + arcRadius * Math.sin(-endAngle);
    
    const largeArc = (endAngle - startAngle) > Math.PI ? 1 : 0;

    return (
      <g>
        <path
          d={`M ${startX} ${startY} A ${arcRadius} ${arcRadius} 0 ${largeArc} 0 ${endX} ${endY}`}
          fill="none"
          stroke="#8B5CF6"
          strokeWidth={2}
        />
        <text
          x={start.x + arcRadius * 1.5 * Math.cos(-(startAngle + endAngle) / 2)}
          y={start.y + arcRadius * 1.5 * Math.sin(-(startAngle + endAngle) / 2)}
          fill="#8B5CF6"
          fontSize="14"
          fontWeight="bold"
        >
          θ
        </text>
      </g>
    );
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">非正交坐标系探索器</h3>
        <p className="text-sm text-slate-600">
          观察基向量不垂直时的坐标系结构
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-50 p-4 rounded-lg">
          <svg width="500" height="500" className="border border-slate-200 rounded bg-white">
            {renderGrid(r1, r2)}

            <line
              x1={centerX}
              y1={0}
              x2={centerX}
              y2={500}
              stroke="#CBD5E1"
              strokeWidth={2}
              strokeDasharray="4,4"
            />
            <line
              x1={0}
              y1={centerY}
              x2={500}
              y2={centerY}
              stroke="#CBD5E1"
              strokeWidth={2}
              strokeDasharray="4,4"
            />

            {showParallelogram && renderParallelogram()}

            <motion.g
              animate={{
                opacity: highlightVector === 1 ? 1 : 0.7,
                scale: highlightVector === 1 ? 1.05 : 1
              }}
              transition={{ duration: 0.3 }}
            >
              {renderVector(r1, '#0070F3', 'r₁', highlightVector === 1 ? 4 : 3)}
            </motion.g>

            <motion.g
              animate={{
                opacity: highlightVector === 2 ? 1 : 0.7,
                scale: highlightVector === 2 ? 1.05 : 1
              }}
              transition={{ duration: 0.3 }}
            >
              {renderVector(r2, '#FF0080', 'r₂', highlightVector === 2 ? 4 : 3)}
            </motion.g>

            {renderAngleArc()}

            <motion.g
              animate={{
                opacity: highlightVector === 3 ? 1 : 0.5,
                scale: highlightVector === 3 ? 1.05 : 1
              }}
              transition={{ duration: 0.3 }}
            >
              {renderVector(exampleVector, '#10B981', 'v', 2)}
            </motion.g>
          </svg>

          <div className="flex items-center justify-center gap-4 mt-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showParallelogram}
                onChange={(e) => setShowParallelogram(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-semibold">显示平行四边形</span>
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
            <h4 className="font-semibold text-purple-900 mb-3">基向量定义</h4>
            <div className="space-y-2 text-sm">
              <div
                className="p-2 rounded cursor-pointer hover:bg-purple-100 transition-colors"
                onMouseEnter={() => setHighlightVector(1)}
                onMouseLeave={() => setHighlightVector(null)}
              >
                <div className="font-mono text-blue-700 font-bold">
                  r₁ = [{r1.x}, {r1.y}]
                </div>
                <div className="text-xs text-slate-600">第一个基向量</div>
              </div>
              <div
                className="p-2 rounded cursor-pointer hover:bg-purple-100 transition-colors"
                onMouseEnter={() => setHighlightVector(2)}
                onMouseLeave={() => setHighlightVector(null)}
              >
                <div className="font-mono text-pink-700 font-bold">
                  r₂ = [{r2.x}, {r2.y}]
                </div>
                <div className="text-xs text-slate-600">第二个基向量</div>
              </div>
            </div>
          </div>

          <div className={`p-4 rounded-lg border-l-4 ${
            isOrthogonal 
              ? 'bg-green-50 border-green-500' 
              : 'bg-amber-50 border-amber-500'
          }`}>
            <h4 className={`font-semibold mb-3 ${
              isOrthogonal ? 'text-green-900' : 'text-amber-900'
            }`}>
              {isOrthogonal ? '✓ 正交基' : '⚠ 非正交基'}
            </h4>
            <div className="space-y-2 text-sm">
              <div className="font-mono">
                r₁ · r₂ = {r1.x}×{r2.x} + {r1.y}×{r2.y} = <span className="font-bold text-lg">{dotProduct}</span>
              </div>
              <div className="text-xs text-slate-600">
                {isOrthogonal 
                  ? '点积为0，两向量垂直' 
                  : `点积≠0，两向量夹角约${Math.round(Math.acos(dotProduct / (Math.sqrt(r1.x**2 + r1.y**2) * Math.sqrt(r2.x**2 + r2.y**2))) * 180 / Math.PI)}°`
                }
              </div>
            </div>
          </div>

          <div 
            className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500 cursor-pointer hover:bg-green-100 transition-colors"
            onMouseEnter={() => setHighlightVector(3)}
            onMouseLeave={() => setHighlightVector(null)}
          >
            <h4 className="font-semibold text-green-900 mb-3">示例向量</h4>
            <div className="text-sm space-y-2">
              <div className="font-mono text-green-700 font-bold">
                v = [{exampleVector.x}, {exampleVector.y}]
              </div>
              <div className="text-xs text-slate-600">
                标准正交基下的坐标
              </div>
              <div className="mt-2 pt-2 border-t border-green-200">
                <div className="text-xs text-slate-600 mb-1">在非正交基下：</div>
                <div className="font-mono text-sm">
                  解方程组找到新坐标
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">变换矩阵</h4>
            <div className="font-mono text-sm text-center space-y-1">
              <div>R = [r₁ | r₂]</div>
              <div className="text-lg">
                = [{r1.x}  {r2.x}]
                <br />
                <span className="ml-4">[{r1.y}  {r2.y}]</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h4 className="font-semibold text-blue-900 mb-2">📐 几何特征</h4>
          <p className="text-sm text-slate-700">
            网格变成平行四边形，不再是正方形
          </p>
        </div>
        <div className="bg-rose-50 p-4 rounded-lg border-l-4 border-rose-500">
          <h4 className="font-semibold text-rose-900 mb-2">🔍 判定方法</h4>
          <p className="text-sm text-slate-700">
            点积r₁·r₂=0 ⇔ 基向量正交
          </p>
        </div>
        <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
          <h4 className="font-semibold text-amber-900 mb-2">💡 实际应用</h4>
          <p className="text-sm text-slate-700">
            晶体结构、应力分析中常见非正交基
          </p>
        </div>
      </div>
    </div>
  );
}
