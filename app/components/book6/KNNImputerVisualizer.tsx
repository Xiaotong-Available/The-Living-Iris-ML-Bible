'use client';
import React, { useState, useMemo } from 'react';

type Point = {
  id: number;
  x1: number | null;
  x2: number | null;
  species: 0 | 1 | 2;
};

function euclideanDistance(p1: Point, p2: Point): number {
  let sum = 0;
  let count = 0;
  
  if (p1.x1 !== null && p2.x1 !== null) {
    sum += (p1.x1 - p2.x1) ** 2;
    count++;
  }
  if (p1.x2 !== null && p2.x2 !== null) {
    sum += (p1.x2 - p2.x2) ** 2;
    count++;
  }
  
  return count > 0 ? Math.sqrt(sum) : Infinity;
}

export default function KNNImputerVisualizer() {
  const [k, setK] = useState(3);
  const [selectedPoint, setSelectedPoint] = useState<number | null>(0);
  const [showDistances, setShowDistances] = useState(true);

  const data: Point[] = useMemo(() => [
    { id: 0, x1: null, x2: 3.5, species: 0 },
    { id: 1, x1: 4.9, x2: 3.0, species: 0 },
    { id: 2, x1: 4.7, x2: 3.2, species: 0 },
    { id: 3, x1: 7.0, x2: 3.2, species: 1 },
    { id: 4, x1: 6.4, x2: null, species: 1 },
    { id: 5, x1: 6.9, x2: 3.1, species: 1 },
    { id: 6, x1: 6.3, x2: 3.3, species: 2 },
    { id: 7, x1: 5.8, x2: 2.7, species: 2 },
  ], []);

  const { neighbors, imputedValue } = useMemo(() => {
    if (selectedPoint === null) return { neighbors: [], imputedValue: null };
    
    const target = data[selectedPoint];
    const missingFeature = target.x1 === null ? 'x1' : target.x2 === null ? 'x2' : null;
    
    if (!missingFeature) return { neighbors: [], imputedValue: null };
    
    const distances = data
      .map((p, i) => ({ index: i, distance: euclideanDistance(target, p), point: p }))
      .filter(d => d.index !== selectedPoint && d.distance !== Infinity)
      .sort((a, b) => a.distance - b.distance);
    
    const topK = distances.slice(0, k);
    const values = topK
      .map(d => d.point[missingFeature])
      .filter(v => v !== null) as number[];
    
    const imputed = values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : null;
    
    return { neighbors: topK, imputedValue: imputed };
  }, [data, selectedPoint, k]);

  const scaleX = (val: number | null) => val !== null ? 50 + val * 60 : null;
  const scaleY = (val: number | null) => val !== null ? 350 - val * 80 : null;

  const colors = ['#3b82f6', '#10b981', '#f59e0b'];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">🎯</span>
        <div>
          <h3 className="text-xl font-bold text-purple-800">KNN插补可视化器</h3>
          <p className="text-sm text-purple-600">观察K近邻算法如何填补缺失值</p>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              邻居数量 K = {k}
            </label>
            <input
              type="range"
              min={1}
              max={5}
              value={k}
              onChange={(e) => setK(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-xs text-slate-500 mt-1">选择K个最近邻用于插补</div>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              选择待插补点
            </label>
            <select
              value={selectedPoint ?? ''}
              onChange={(e) => setSelectedPoint(Number(e.target.value))}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            >
              {data.map((p, i) => (
                <option key={i} value={i}>
                  点 {i}: {p.x1 === null ? 'x1缺失' : p.x2 === null ? 'x2缺失' : '完整'}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={showDistances}
                onChange={(e) => setShowDistances(e.target.checked)}
                id="showDist"
              />
              <label htmlFor="showDist" className="text-xs text-slate-600">显示距离</label>
            </div>
          </div>
        </div>
      </div>

      {/* 可视化区域 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <svg width="500" height="400" className="mx-auto">
          {/* 坐标轴 */}
          <line x1="50" y1="350" x2="450" y2="350" stroke="#94a3b8" strokeWidth="2" />
          <line x1="50" y1="350" x2="50" y2="50" stroke="#94a3b8" strokeWidth="2" />
          <text x="250" y="380" textAnchor="middle" className="text-xs fill-slate-600">特征 1</text>
          <text x="20" y="200" textAnchor="middle" className="text-xs fill-slate-600" transform="rotate(-90 20 200)">特征 2</text>

          {/* 距离线 */}
          {showDistances && selectedPoint !== null && neighbors.map((n, i) => {
            const target = data[selectedPoint];
            const sx = scaleX(target.x1);
            const sy = scaleY(target.x2);
            const ex = scaleX(n.point.x1);
            const ey = scaleY(n.point.x2);
            
            if (sx === null || sy === null || ex === null || ey === null) return null;
            
            return (
              <line
                key={i}
                x1={sx}
                y1={sy}
                x2={ex}
                y2={ey}
                stroke="#f59e0b"
                strokeWidth={i < k ? 2 : 1}
                strokeDasharray={i < k ? '0' : '4,4'}
                opacity={i < k ? 0.6 : 0.3}
              />
            );
          })}

          {/* 数据点 */}
          {data.map((p, i) => {
            const cx = scaleX(p.x1);
            const cy = scaleY(p.x2);
            
            if (cx === null || cy === null) return null;
            
            const isSelected = i === selectedPoint;
            const isNeighbor = neighbors.some(n => n.index === i);
            const neighborIndex = neighbors.findIndex(n => n.index === i);
            
            return (
              <g key={i}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 12 : isNeighbor && neighborIndex < k ? 10 : 6}
                  fill={colors[p.species]}
                  stroke={isSelected ? '#dc2626' : isNeighbor && neighborIndex < k ? '#f59e0b' : 'white'}
                  strokeWidth={isSelected ? 4 : isNeighbor && neighborIndex < k ? 3 : 2}
                  className="cursor-pointer transition-all"
                  onClick={() => setSelectedPoint(i)}
                />
                <text
                  x={cx}
                  y={cy - 18}
                  textAnchor="middle"
                  className="text-xs font-bold fill-slate-700"
                >
                  {i}
                </text>
                {isNeighbor && neighborIndex < k && (
                  <text
                    x={cx}
                    y={cy + 25}
                    textAnchor="middle"
                    className="text-xs fill-orange-600 font-bold"
                  >
                    d={neighbors[neighborIndex].distance.toFixed(2)}
                  </text>
                )}
              </g>
            );
          })}

          {/* 缺失值指示器 */}
          {selectedPoint !== null && data[selectedPoint].x1 === null && (
            <g>
              <rect x="420" y="340" width="25" height="15" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="3" />
              <text x="432" y="351" textAnchor="middle" className="text-xs font-bold fill-orange-700">?</text>
            </g>
          )}
          {selectedPoint !== null && data[selectedPoint].x2 === null && (
            <g>
              <rect x="42" y="40" width="15" height="25" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="3" />
              <text x="49" y="55" textAnchor="middle" className="text-xs font-bold fill-orange-700">?</text>
            </g>
          )}
        </svg>

        {/* 图例 */}
        <div className="flex items-center justify-center gap-4 mt-3 text-xs">
          {['Setosa', 'Versicolor', 'Virginica'].map((name, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ background: colors[i] }}></div>
              <span className="text-slate-600">{name}</span>
            </div>
          ))}
          <div className="flex items-center gap-2 ml-4">
            <div className="w-4 h-4 rounded-full border-4 border-red-600"></div>
            <span className="text-slate-600">待插补点</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border-3 border-orange-500"></div>
            <span className="text-slate-600">K近邻</span>
          </div>
        </div>
      </div>

      {/* 插补计算详情 */}
      {selectedPoint !== null && imputedValue !== null && (
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-4 border-2 border-orange-300 mb-4">
          <div className="text-sm font-bold text-orange-800 mb-3">📊 插补计算过程</div>
          
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-3">
              <div className="text-xs text-orange-600 mb-2">步骤1：找出K={k}个最近邻</div>
              <div className="space-y-1">
                {neighbors.slice(0, k).map((n, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <span className="text-slate-700">邻居{i + 1}（点{n.index}）</span>
                    <span className="font-mono text-orange-700">距离 = {n.distance.toFixed(3)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg p-3">
              <div className="text-xs text-orange-600 mb-2">
                步骤2：计算邻居的{data[selectedPoint].x1 === null ? '特征1' : '特征2'}均值
              </div>
              <div className="font-mono text-sm space-y-1">
                {neighbors.slice(0, k).map((n, i) => {
                  const val = data[selectedPoint].x1 === null ? n.point.x1 : n.point.x2;
                  return (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-slate-600">邻居{i + 1}:</span>
                      <span className="text-orange-700 font-bold">{val?.toFixed(3)}</span>
                      {i < neighbors.slice(0, k).length - 1 && <span className="text-orange-500">+</span>}
                    </div>
                  );
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">平均值 = </span>
                    <span className="text-green-700 font-bold text-lg">{imputedValue.toFixed(3)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-100 rounded-lg p-3 border-l-4 border-green-500">
              <div className="flex items-center gap-2">
                <span className="text-green-700">✓</span>
                <span className="text-sm font-bold text-green-800">
                  插补结果：{data[selectedPoint].x1 === null ? 'x1' : 'x2'} = {imputedValue.toFixed(3)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4 border-l-4 border-purple-500">
        <div className="text-sm font-bold text-purple-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-purple-700 space-y-1">
          <li>• 调整K值，观察插补结果如何变化（K越大越平滑）</li>
          <li>• 点击不同的数据点，查看各点的近邻分布</li>
          <li>• 观察同类样本（相同颜色）是否倾向于成为近邻</li>
          <li>• 思考：KNN插补为什么比简单均值插补更合理？</li>
        </ul>
      </div>
    </div>
  );
}
