'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

type ModeType = 'coeff-negative' | 'coeff-positive' | 'shift-h' | 'shift-k';

export default function QuadraticFunctionExplorer() {
  const [mode, setMode] = useState<ModeType>('coeff-positive');
  const [animateCurves, setAnimateCurves] = useState(true);

  const generateCurves = () => {
    const curves: Array<{ a: number; h: number; k: number; label: string; color: string }> = [];
    
    switch (mode) {
      case 'coeff-positive':
        // y = a*x^2, a > 0
        const aPositive = [1, 2, 3, 4, 5, 6];
        aPositive.forEach((a, idx) => {
          const hue = (idx / aPositive.length) * 240;
          curves.push({
            a: a,
            h: 0,
            k: 0,
            label: `a = ${a}`,
            color: `hsl(${240 - hue}, 70%, 50%)`
          });
        });
        break;
      
      case 'coeff-negative':
        // y = a*x^2, a < 0
        const aNegative = [-1, -2, -3, -4, -5, -6];
        aNegative.forEach((a, idx) => {
          const hue = (idx / aNegative.length) * 240;
          curves.push({
            a: a,
            h: 0,
            k: 0,
            label: `a = ${a}`,
            color: `hsl(${240 - hue}, 70%, 50%)`
          });
        });
        break;
      
      case 'shift-h':
        // y = (x-h)^2
        const hArray = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
        hArray.forEach((h, idx) => {
          const hue = (idx / hArray.length) * 240;
          curves.push({
            a: 1,
            h: h,
            k: 0,
            label: `h = ${h}`,
            color: `hsl(${240 - hue}, 70%, 50%)`
          });
        });
        break;
      
      case 'shift-k':
        // y = x^2 + k
        const kArray = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
        kArray.forEach((k, idx) => {
          const hue = (idx / kArray.length) * 240;
          curves.push({
            a: 1,
            h: 0,
            k: k,
            label: `k = ${k}`,
            color: `hsl(${240 - hue}, 70%, 50%)`
          });
        });
        break;
    }
    
    return curves;
  };

  const renderPlot = () => {
    const width = 600, height = 600;
    const scale = mode.includes('shift') ? 50 : 60;
    const offsetX = width / 2;
    const offsetY = height / 2;
    const xRange = mode.includes('shift') ? 5 : 2;

    const curves = generateCurves();

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        {[...Array(xRange * 4 + 1)].map((_, i) => {
          const pos = offsetX + ((i - xRange * 2) * scale / 2);
          return (
            <g key={`grid-${i}`}>
              <line x1={pos} y1={50} x2={pos} y2={550} stroke="#E5E7EB" strokeWidth="0.5" />
              <line x1={50} y1={pos} x2={550} y2={pos} stroke="#E5E7EB" strokeWidth="0.5" />
            </g>
          );
        })}

        {/* Axes */}
        <line x1={50} y1={offsetY} x2={550} y2={offsetY} stroke="#374151" strokeWidth="2" />
        <line x1={offsetX} y1={550} x2={offsetX} y2={50} stroke="#374151" strokeWidth="2" />
        <text x={540} y={offsetY - 10} fontSize="14" fontWeight="bold">x</text>
        <text x={offsetX + 10} y={60} fontSize="14" fontWeight="bold">f(x)</text>

        {/* Curves */}
        {curves.map((curve, idx) => {
          const points: string[] = [];
          const numPoints = 100;
          
          for (let i = 0; i <= numPoints; i++) {
            const x = -xRange + (i / numPoints) * (2 * xRange);
            const y = curve.a * Math.pow(x - curve.h, 2) + curve.k;
            
            // Check if point is within bounds
            if (Math.abs(y) < 10) {
              const px = offsetX + x * scale;
              const py = offsetY - y * scale;
              points.push(`${px},${py}`);
            }
          }

          if (points.length > 0) {
            return (
              <motion.path
                key={`curve-${idx}`}
                d={`M ${points.join(' L ')}`}
                stroke={curve.color}
                strokeWidth="2"
                fill="none"
                initial={animateCurves ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 1 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: idx * 0.05 }}
              />
            );
          }
          return null;
        })}
      </svg>
    );
  };

  const getModeDescription = () => {
    switch (mode) {
      case 'coeff-positive':
        return { title: 'f(x) = a·x² (a > 0)', desc: '开口向上，a越大开口越窄' };
      case 'coeff-negative':
        return { title: 'f(x) = a·x² (a < 0)', desc: '开口向下，|a|越大开口越窄' };
      case 'shift-h':
        return { title: 'f(x) = (x-h)²', desc: '水平平移，h控制顶点横坐标' };
      case 'shift-k':
        return { title: 'f(x) = x² + k', desc: '垂直平移，k控制顶点纵坐标' };
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">二次函数：开口与平移</h3>
        <p className="text-slate-600">
          探索二次函数参数对抛物线形状的影响
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前模式</h4>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-green-700 mb-1">
                {getModeDescription().title}
              </div>
              <div className="text-xs text-slate-600">
                {getModeDescription().desc}
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">选择模式</h4>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setMode('coeff-positive');
                  setAnimateCurves(true);
                  setTimeout(() => setAnimateCurves(false), 100);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  mode === 'coeff-positive'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="font-semibold">正系数开口</div>
                <div className="text-xs opacity-90">a·x² (a {'>'} 0)</div>
              </button>
              <button
                onClick={() => {
                  setMode('coeff-negative');
                  setAnimateCurves(true);
                  setTimeout(() => setAnimateCurves(false), 100);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  mode === 'coeff-negative'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="font-semibold">负系数开口</div>
                <div className="text-xs opacity-90">a·x² (a {'<'} 0)</div>
              </button>
              <button
                onClick={() => {
                  setMode('shift-h');
                  setAnimateCurves(true);
                  setTimeout(() => setAnimateCurves(false), 100);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  mode === 'shift-h'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="font-semibold">水平平移</div>
                <div className="text-xs opacity-90">(x-h)²</div>
              </button>
              <button
                onClick={() => {
                  setMode('shift-k');
                  setAnimateCurves(true);
                  setTimeout(() => setAnimateCurves(false), 100);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  mode === 'shift-k'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="font-semibold">垂直平移</div>
                <div className="text-xs opacity-90">x² + k</div>
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">标准形式</h4>
            <div className="bg-slate-50 p-3 rounded font-mono text-sm text-center">
              f(x) = a(x-h)² + k
            </div>
            <div className="mt-3 text-xs text-slate-600 space-y-1">
              <p>• <strong>a</strong>: 开口方向和宽窄</p>
              <p>• <strong>h</strong>: 顶点横坐标</p>
              <p>• <strong>k</strong>: 顶点纵坐标</p>
              <p>• 顶点: (h, k)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-900 mb-2">🎯 抛物线特征</h4>
        <div className="text-sm text-orange-800 space-y-1">
          <p>• <strong>开口方向</strong>：a {'>'} 0向上，a {'<'} 0向下</p>
          <p>• <strong>开口宽窄</strong>：|a|越大开口越窄，|a|越小开口越宽</p>
          <p>• <strong>对称轴</strong>：x = h</p>
          <p>• <strong>顶点</strong>：抛物线的最高点（a{'<'}0）或最低点（a{'>'}0）</p>
        </div>
      </div>
    </div>
  );
}
