'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

type ModeType = 'slope-positive' | 'slope-negative' | 'intercept-positive' | 'intercept-negative';

export default function LinearFunctionExplorer() {
  const [mode, setMode] = useState<ModeType>('slope-positive');
  const [animateLines, setAnimateLines] = useState(true);

  const generateLines = () => {
    const lines: Array<{ slope: number; intercept: number; label: string; color: string }> = [];
    
    switch (mode) {
      case 'slope-positive':
        // y = w1 * x, w1 > 0
        const wPositive = [1/5, 1/4, 1/3, 1/2, 1, 2, 3, 4, 5];
        wPositive.forEach((w, idx) => {
          const hue = (idx / wPositive.length) * 240;
          lines.push({
            slope: w,
            intercept: 0,
            label: `w = ${w.toFixed(2)}`,
            color: `hsl(${240 - hue}, 70%, 50%)`
          });
        });
        break;
      
      case 'slope-negative':
        // y = w1 * x, w1 < 0
        const wNegative = [-1/5, -1/4, -1/3, -1/2, -1, -2, -3, -4, -5];
        wNegative.forEach((w, idx) => {
          const hue = (idx / wNegative.length) * 240;
          lines.push({
            slope: w,
            intercept: 0,
            label: `w = ${w.toFixed(2)}`,
            color: `hsl(${240 - hue}, 70%, 50%)`
          });
        });
        break;
      
      case 'intercept-positive':
        // y = x + b
        const bArray = [-3, -2, -1, 0, 1, 2, 3];
        bArray.forEach((b, idx) => {
          const hue = (idx / bArray.length) * 240;
          lines.push({
            slope: 1,
            intercept: b,
            label: `b = ${b}`,
            color: `hsl(${240 - hue}, 70%, 50%)`
          });
        });
        break;
      
      case 'intercept-negative':
        // y = -x + b
        const bArray2 = [-3, -2, -1, 0, 1, 2, 3];
        bArray2.forEach((b, idx) => {
          const hue = (idx / bArray2.length) * 240;
          lines.push({
            slope: -1,
            intercept: b,
            label: `b = ${b}`,
            color: `hsl(${240 - hue}, 70%, 50%)`
          });
        });
        break;
    }
    
    return lines;
  };

  const renderPlot = () => {
    const width = 600, height = 600;
    const scale = mode.includes('intercept') ? 60 : 120;
    const offsetX = width / 2;
    const offsetY = height / 2;
    const range = mode.includes('intercept') ? 4 : 2;

    const lines = generateLines();

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        {[...Array(2 * range * 2 + 1)].map((_, i) => {
          const pos = offsetX + ((i - 2 * range) * scale / 2);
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

        {/* Tick marks */}
        {[...Array(2 * range + 1)].map((_, i) => {
          const val = i - range;
          if (val !== 0) {
            return (
              <g key={`tick-${val}`}>
                <line x1={offsetX + val * scale} y1={offsetY - 5} x2={offsetX + val * scale} y2={offsetY + 5} stroke="#64748B" strokeWidth="1.5" />
                <line x1={offsetX - 5} y1={offsetY - val * scale} x2={offsetX + 5} y2={offsetY - val * scale} stroke="#64748B" strokeWidth="1.5" />
                <text x={offsetX + val * scale} y={offsetY + 20} fontSize="10" textAnchor="middle" fill="#64748B">{val}</text>
                <text x={offsetX - 20} y={offsetY - val * scale + 5} fontSize="10" textAnchor="middle" fill="#64748B">{val}</text>
              </g>
            );
          }
          return null;
        })}

        {/* Lines */}
        {lines.map((line, idx) => {
          const x1 = -range, x2 = range;
          const y1 = line.slope * x1 + line.intercept;
          const y2 = line.slope * x2 + line.intercept;

          const path = `M ${offsetX + x1 * scale},${offsetY - y1 * scale} L ${offsetX + x2 * scale},${offsetY - y2 * scale}`;

          return (
            <motion.path
              key={`line-${idx}`}
              d={path}
              stroke={line.color}
              strokeWidth="2"
              fill="none"
              initial={animateLines ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: idx * 0.05 }}
            />
          );
        })}
      </svg>
    );
  };

  const getModeDescription = () => {
    switch (mode) {
      case 'slope-positive':
        return { title: 'y = w₁·x (w₁ > 0)', desc: '正斜率，斜率越大越陡' };
      case 'slope-negative':
        return { title: 'y = w₁·x (w₁ < 0)', desc: '负斜率，绝对值越大越陡' };
      case 'intercept-positive':
        return { title: 'y = x + b', desc: '斜率为1，改变截距b实现平移' };
      case 'intercept-negative':
        return { title: 'y = -x + b', desc: '斜率为-1，改变截距b实现平移' };
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">一元线性函数：斜率与截距</h3>
        <p className="text-slate-600">
          探索斜率和截距对直线的影响
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前模式</h4>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-blue-700 mb-1">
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
                  setMode('slope-positive');
                  setAnimateLines(true);
                  setTimeout(() => setAnimateLines(false), 100);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  mode === 'slope-positive'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="font-semibold">正斜率</div>
                <div className="text-xs opacity-90">y = w₁·x (w₁ {'>'} 0)</div>
              </button>
              <button
                onClick={() => {
                  setMode('slope-negative');
                  setAnimateLines(true);
                  setTimeout(() => setAnimateLines(false), 100);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  mode === 'slope-negative'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="font-semibold">负斜率</div>
                <div className="text-xs opacity-90">y = w₁·x (w₁ {'<'} 0)</div>
              </button>
              <button
                onClick={() => {
                  setMode('intercept-positive');
                  setAnimateLines(true);
                  setTimeout(() => setAnimateLines(false), 100);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  mode === 'intercept-positive'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="font-semibold">截距平移+</div>
                <div className="text-xs opacity-90">y = x + b</div>
              </button>
              <button
                onClick={() => {
                  setMode('intercept-negative');
                  setAnimateLines(true);
                  setTimeout(() => setAnimateLines(false), 100);
                }}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  mode === 'intercept-negative'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="font-semibold">截距平移-</div>
                <div className="text-xs opacity-90">y = -x + b</div>
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">图例</h4>
            <div className="space-y-1 text-xs">
              {generateLines().slice(0, 5).map((line, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-8 h-0.5" style={{ backgroundColor: line.color }}></div>
                  <span className="text-slate-600">{line.label}</span>
                </div>
              ))}
              {generateLines().length > 5 && (
                <div className="text-slate-500">...共{generateLines().length}条</div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">📐 参数意义</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>斜率w₁</strong>：控制直线的倾斜程度，w₁{'>'} 0向上倾斜，w₁{'<'}0向下倾斜</p>
          <p>• <strong>截距b</strong>：直线与y轴的交点，控制直线的垂直位置</p>
          <p>• <strong>平行线</strong>：斜率相同的直线互相平行</p>
          <p>• <strong>颜色渐变</strong>：蓝→红表示参数从小到大</p>
        </div>
      </div>
    </div>
  );
}
