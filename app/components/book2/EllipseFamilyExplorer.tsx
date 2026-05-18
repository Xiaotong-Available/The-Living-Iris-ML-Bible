'use client';

import React, { useState, useMemo } from 'react';

type VisualizationType = 'normal' | 'rotated';

export default function EllipseFamilyExplorer() {
  const [visualizationType, setVisualizationType] = useState<VisualizationType>('normal');
  const [sumValue, setSumValue] = useState(2.0);
  const [showAxes, setShowAxes] = useState(true);

  const ellipsePaths = useMemo(() => {
    const paths: { path: string; color: string; a: number; b: number }[] = [];
    const centerX = 200;
    const centerY = 200;
    const scale = 60;

    const stepSize = 0.05;
    const aSquaredArray: number[] = [];
    for (let a_sq = stepSize; a_sq < sumValue; a_sq += stepSize) {
      aSquaredArray.push(a_sq);
    }

    const colors = aSquaredArray.map((_, idx) => {
      const hue = (idx / aSquaredArray.length) * 360;
      return `hsl(${hue}, 80%, 50%)`;
    });

    if (visualizationType === 'normal') {
      aSquaredArray.forEach((a_sq, idx) => {
        const b_sq = sumValue - a_sq;
        if (b_sq <= 0) return;

        const a = Math.sqrt(a_sq);
        const b = Math.sqrt(b_sq);

        const points: string[] = [];
        for (let i = 0; i <= 100; i++) {
          const theta = (i / 100) * 2 * Math.PI;
          const x = centerX + a * scale * Math.cos(theta);
          const y = centerY + b * scale * Math.sin(theta);
          points.push(`${x},${y}`);
        }

        paths.push({
          path: points.join(' '),
          color: colors[idx],
          a: a_sq,
          b: b_sq
        });
      });
    } else {
      const thetaAngles = [Math.PI / 4, Math.PI / 2, 3 * Math.PI / 4];

      aSquaredArray.forEach((a_sq, idx) => {
        thetaAngles.forEach(theta_angle => {
          const b_sq = sumValue - a_sq;
          if (b_sq <= 0) return;

          const a = Math.sqrt(a_sq);
          const b = Math.sqrt(b_sq);
          const ab_cos_theta = Math.cos(theta_angle) * a * b;

          const points: string[] = [];
          for (let i = 0; i <= 100; i++) {
            const t = (i / 100) * 2 * Math.PI;
            
            const cos_t = Math.cos(t);
            const sin_t = Math.sin(t);
            
            const x1 = a * cos_t;
            const x2 = b * sin_t;
            
            const cos_angle = Math.cos(theta_angle);
            const sin_angle = Math.sin(theta_angle);
            
            const x = centerX + scale * (x1 * cos_angle - x2 * sin_angle);
            const y = centerY + scale * (x1 * sin_angle + x2 * cos_angle);
            
            points.push(`${x},${y}`);
          }

          paths.push({
            path: points.join(' '),
            color: colors[idx],
            a: a_sq,
            b: b_sq
          });
        });
      });
    }

    return paths;
  }, [visualizationType, sumValue]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🎨 椭圆族：长短轴平方和恒定</h3>
        <p className="text-slate-600 text-sm">
          当椭圆的长半轴平方a²与短半轴平方b²之和保持恒定时，
          随着a增大b减小，椭圆从接近圆形逐渐拉长
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">椭圆类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setVisualizationType('normal')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'normal'
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                正椭圆
              </button>
              <button
                onClick={() => setVisualizationType('rotated')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'rotated'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                旋转椭圆
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              a² + b² = {sumValue.toFixed(1)}
            </label>
            <input
              type="range"
              min="1"
              max="4"
              step="0.1"
              value={sumValue}
              onChange={(e) => setSumValue(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showAxes}
              onChange={(e) => setShowAxes(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm text-slate-700">显示坐标轴</span>
          </label>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">约束条件</h4>
          <div className="text-xs text-blue-700 space-y-2">
            <p><strong>恒定和</strong>: a² + b² = {sumValue.toFixed(1)}</p>
            <p><strong>参数范围</strong>: 0 &lt; a² &lt; {sumValue.toFixed(1)}</p>
            <p><strong>对应b²</strong>: b² = {sumValue.toFixed(1)} - a²</p>
            <div className="mt-3 p-2 bg-white rounded">
              <p className="font-semibold mb-1">椭圆方程（正椭圆）:</p>
              <p className="font-mono text-xs">x²/a² + y²/b² = 1</p>
            </div>
            {visualizationType === 'rotated' && (
              <div className="mt-2 p-2 bg-white rounded">
                <p className="font-semibold mb-1">旋转椭圆:</p>
                <p className="text-xs">添加交叉项 2ρxy/ab</p>
                <p className="text-xs">ρ = cos(θ)，θ为旋转角</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {showAxes && (
            <>
              <line x1="200" y1="0" x2="200" y2="400" stroke="#ccc" strokeWidth="1" />
              <line x1="0" y1="200" x2="400" y2="200" stroke="#ccc" strokeWidth="1" />
            </>
          )}
          
          {ellipsePaths.map((item, idx) => (
            <polyline
              key={`ellipse-${idx}`}
              points={item.path}
              fill="none"
              stroke={item.color}
              strokeWidth="1"
              opacity="0.7"
            />
          ))}
        </svg>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">📐 正椭圆族</h4>
          <p className="text-sm text-blue-800">
            所有椭圆的主轴与坐标轴平行。
            当a² = b²时，椭圆退化为圆。
            当a²接近{sumValue.toFixed(1)}时，b²接近0，椭圆变得极扁。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🔄 旋转椭圆族</h4>
          <p className="text-sm text-purple-800">
            同一组a²和b²值，但椭圆以不同角度旋转。
            展示3个旋转角：45°、90°、135°。
            形成更丰富的图案。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 数学意义</strong>：
          这组椭圆展示了在约束条件a² + b² = C下，椭圆形状的连续变化。
          在优化理论中，这类约束常见于椭球不变量问题。
          在物理学中，对应能量守恒下的相空间轨迹。
          颜色编码帮助区分不同的a²/b²比例。
        </p>
      </div>
    </div>
  );
}
