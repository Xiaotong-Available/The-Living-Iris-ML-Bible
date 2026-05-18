'use client';

import React, { useState, useMemo } from 'react';

export default function LinearFunction1D() {
  const [slope, setSlope] = useState(1);
  const [intercept, setIntercept] = useState(0);
  const [showGrid, setShowGrid] = useState(true);
  const [showPoint, setShowPoint] = useState(true);
  const [xPoint, setXPoint] = useState(0);

  const { xArray, yArray, yPoint } = useMemo(() => {
    const x = Array.from({ length: 41 }, (_, i) => -2 + i * 0.1);
    const y = x.map(xi => slope * xi + intercept);
    const yp = slope * xPoint + intercept;
    return { xArray: x, yArray: y, yPoint: yp };
  }, [slope, intercept, xPoint]);

  const viewBox = "-2.5 -2.5 5 5";

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📈 一元一次函数交互器</h3>
        <p className="text-slate-600 text-sm mb-4">
          探索一元一次函数 f(x) = ax + b 的性质。调整斜率a和截距b，观察直线变化。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              斜率 a: {slope.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.1"
              value={slope}
              onChange={(e) => setSlope(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-xs text-slate-500 mt-1">
              {slope > 0 ? '正斜率：递增' : slope < 0 ? '负斜率：递减' : '零斜率：水平线'}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              截距 b: {intercept.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.1"
              value={intercept}
              onChange={(e) => setIntercept(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-xs text-slate-500 mt-1">
              y轴截距（x=0时的函数值）
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              示例点 x: {xPoint.toFixed(1)} → f(x) = {yPoint.toFixed(2)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.1"
              value={xPoint}
              onChange={(e) => setXPoint(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-900 mb-2">函数方程</h4>
            <div className="text-lg font-mono text-blue-800">
              f(x) = {slope.toFixed(1)}x {intercept >= 0 ? '+' : ''} {intercept.toFixed(1)}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-slate-700">显示网格线</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showPoint}
                onChange={(e) => setShowPoint(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-slate-700">显示示例点</span>
            </label>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => { setSlope(1); setIntercept(0); }}
              className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition"
            >
              f(x) = x
            </button>
            <button
              onClick={() => { setSlope(2); setIntercept(1); }}
              className="flex-1 px-3 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg text-sm font-medium transition"
            >
              f(x) = 2x+1
            </button>
            <button
              onClick={() => { setSlope(-1); setIntercept(1); }}
              className="flex-1 px-3 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-sm font-medium transition"
            >
              f(x) = -x+1
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6 bg-slate-50 rounded-lg p-4">
        <svg
          width="500"
          height="500"
          viewBox={viewBox}
          className="border-2 border-slate-300 rounded bg-white"
        >
          {showGrid && (
            <g opacity="0.3">
              {Array.from({ length: 9 }, (_, i) => i - 4).map(i => (
                <React.Fragment key={`grid-${i}`}>
                  <line
                    x1={i * 0.5}
                    y1={-2.5}
                    x2={i * 0.5}
                    y2={2.5}
                    stroke="#94a3b8"
                    strokeWidth="0.02"
                    strokeDasharray="0.05,0.05"
                  />
                  <line
                    x1={-2.5}
                    y1={i * 0.5}
                    x2={2.5}
                    y2={i * 0.5}
                    stroke="#94a3b8"
                    strokeWidth="0.02"
                    strokeDasharray="0.05,0.05"
                  />
                </React.Fragment>
              ))}
            </g>
          )}

          <line x1="-2.5" y1="0" x2="2.5" y2="0" stroke="#475569" strokeWidth="0.04" />
          <line x1="0" y1="-2.5" x2="0" y2="2.5" stroke="#475569" strokeWidth="0.04" />

          {[-2, -1, 0, 1, 2].map(tick => (
            <React.Fragment key={tick}>
              <text
                x={tick}
                y={-0.15}
                textAnchor="middle"
                fontSize="0.15"
                fill="#475569"
              >
                {tick}
              </text>
              <text
                x={0.15}
                y={-tick}
                textAnchor="start"
                dominantBaseline="middle"
                fontSize="0.15"
                fill="#475569"
              >
                {tick}
              </text>
            </React.Fragment>
          ))}

          <polyline
            points={xArray.map((x, i) => `${x},${-yArray[i]}`).join(' ')}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="0.06"
          />

          {showPoint && (
            <>
              <circle
                cx={xPoint}
                cy={-yPoint}
                r="0.1"
                fill="#ef4444"
                stroke="white"
                strokeWidth="0.03"
              />
              <line
                x1={xPoint}
                y1={0}
                x2={xPoint}
                y2={-yPoint}
                stroke="#ef4444"
                strokeWidth="0.02"
                strokeDasharray="0.1,0.05"
                opacity="0.6"
              />
              <line
                x1={0}
                y1={-yPoint}
                x2={xPoint}
                y2={-yPoint}
                stroke="#ef4444"
                strokeWidth="0.02"
                strokeDasharray="0.1,0.05"
                opacity="0.6"
              />
              <text
                x={xPoint + 0.2}
                y={-yPoint - 0.2}
                fontSize="0.12"
                fill="#ef4444"
                fontWeight="bold"
              >
                ({xPoint.toFixed(1)}, {yPoint.toFixed(1)})
              </text>
            </>
          )}

          {intercept !== 0 && (
            <circle
              cx="0"
              cy={-intercept}
              r="0.08"
              fill="#10b981"
              stroke="white"
              strokeWidth="0.02"
            />
          )}

          <text x="2.3" y="0.2" fontSize="0.15" fill="#475569">x</text>
          <text x="0.1" y="-2.3" fontSize="0.15" fill="#475569">f(x)</text>
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">📐 斜率a</h4>
          <p className="text-sm text-blue-800">
            控制直线的倾斜程度。a&gt;0递增，a&lt;0递减，
            |a|越大越陡峭。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
          <h4 className="font-semibold text-cyan-900 mb-2">📍 截距b</h4>
          <p className="text-sm text-cyan-800">
            直线与y轴的交点。b&gt;0向上平移，
            b&lt;0向下平移。绿点标注截距位置。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg">
          <h4 className="font-semibold text-teal-900 mb-2">🎯 函数值</h4>
          <p className="text-sm text-teal-800">
            红点展示特定x对应的f(x)值。
            虚线辅助线帮助读取坐标。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          尝试将斜率调为0，观察水平线；调为负值，观察递减趋势。
          截距控制直线的上下位置，但不改变倾斜度。
          移动示例点x，观察函数值f(x)如何随x线性变化。
          这是最基本的函数关系，也是机器学习线性回归的基础。
        </p>
      </div>
    </div>
  );
}
