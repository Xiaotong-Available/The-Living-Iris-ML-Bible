'use client';

import React, { useState, useMemo } from 'react';

export default function RandomWalkTrend() {
  const [drift, setDrift] = useState(-0.2);
  const [numPaths, setNumPaths] = useState(50);

  const { paths, mean, confidenceBands } = useMemo(() => {
    const steps = 100;
    const sigma = 1;
    const dt = 1;
    
    // 生成多条随机行走路径
    const allPaths: number[][] = [];
    for (let p = 0; p < numPaths; p++) {
      const path = [0];
      for (let t = 1; t <= steps; t++) {
        const delta = (Math.random() - 0.5) * 2 * sigma * Math.sqrt(dt) + drift * dt;
        path.push(path[t - 1] + delta);
      }
      allPaths.push(path);
    }
    
    // 计算均值
    const meanPath = Array.from({ length: steps + 1 }, (_, t) => {
      const sum = allPaths.reduce((acc, path) => acc + path[t], 0);
      return sum / numPaths;
    });
    
    // 计算置信带（3层）
    const bands = Array.from({ length: 3 }, (_, layer) => {
      const k = layer + 1;
      const upper = Array.from({ length: steps + 1 }, (_, t) => 
        drift * t + k * sigma * Math.sqrt(t)
      );
      const lower = Array.from({ length: steps + 1 }, (_, t) => 
        drift * t - k * sigma * Math.sqrt(t)
      );
      return { upper, lower };
    });
    
    return { paths: allPaths, mean: meanPath, confidenceBands: bands };
  }, [drift, numPaths]);

  const yMin = Math.min(...paths.flat(), ...confidenceBands[2].lower);
  const yMax = Math.max(...paths.flat(), ...confidenceBands[2].upper);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📈 随机行走的趋势</h3>
        <p className="text-slate-600 text-sm">
          观察漂移率μ如何影响随机行走的长期趋势，以及置信区域的演化
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              漂移率 μ = {drift.toFixed(2)}
            </label>
            <input
              type="range"
              min="-0.5"
              max="0.5"
              step="0.1"
              value={drift}
              onChange={(e) => setDrift(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>-0.5</span>
              <span>0</span>
              <span>0.5</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              路径数量 = {numPaths}
            </label>
            <input
              type="range"
              min="10"
              max="100"
              step="10"
              value={numPaths}
              onChange={(e) => setNumPaths(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>10</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">参数设置</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>漂移率 μ:</strong> {drift.toFixed(2)}</p>
            <p><strong>标准差 σ:</strong> 1</p>
            <p><strong>时间步 Δt:</strong> 1</p>
            <p><strong>总步数:</strong> 100</p>
            <p className="mt-2 text-blue-600">
              {drift > 0.1 ? '📈 向上漂移趋势' :
               drift < -0.1 ? '📉 向下漂移趋势' :
               '↔️ 无明显漂移'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="600" height="400" viewBox="0 0 600 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 绘制置信带（3层） */}
          {confidenceBands.map((band, idx) => {
            const opacity = 0.15 * (3 - idx);
            const points = band.upper.map((y, t) => {
              const x = (t / 100) * 580 + 10;
              const yPos = 200 - ((y - (yMin + yMax) / 2) / (yMax - yMin)) * 360;
              return `${x},${yPos}`;
            }).join(' ');
            const pointsLower = band.lower.map((y, t) => {
              const x = (t / 100) * 580 + 10;
              const yPos = 200 - ((y - (yMin + yMax) / 2) / (yMax - yMin)) * 360;
              return `${x},${yPos}`;
            }).reverse().join(' ');
            
            return (
              <polygon
                key={idx}
                points={`${points} ${pointsLower}`}
                fill="#0ea5e9"
                opacity={opacity}
              />
            );
          })}

          {/* 绘制所有路径 */}
          {paths.map((path, idx) => (
            <polyline
              key={idx}
              points={path.map((y, t) => {
                const x = (t / 100) * 580 + 10;
                const yPos = 200 - ((y - (yMin + yMax) / 2) / (yMax - yMin)) * 360;
                return `${x},${yPos}`;
              }).join(' ')}
              fill="none"
              stroke="#1e3a8a"
              strokeWidth="0.5"
              opacity="0.3"
            />
          ))}

          {/* 绘制均值路径 */}
          <polyline
            points={mean.map((y, t) => {
              const x = (t / 100) * 580 + 10;
              const yPos = 200 - ((y - (yMin + yMax) / 2) / (yMax - yMin)) * 360;
              return `${x},${yPos}`;
            }).join(' ')}
            fill="none"
            stroke="#dc2626"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🔵 置信区域</h4>
          <p className="text-sm text-blue-800">
            3层蓝色带：μt ± kσ√t（k=1,2,3）<br/>
            理论上约68%, 95%, 99.7%的路径落在对应区域内。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg">
          <h4 className="font-semibold text-slate-900 mb-2">⚫ 深蓝细线</h4>
          <p className="text-sm text-slate-800">
            每条细线代表一条随机行走路径，
            展示个体轨迹的随机性。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-red-50 to-rose-50 rounded-lg">
          <h4 className="font-semibold text-red-900 mb-2">🔴 红色粗线</h4>
          <p className="text-sm text-red-800">
            所有路径的均值，
            应接近理论趋势 E[X_t] = μt。
          </p>
        </div>
      </div>
    </div>
  );
}
