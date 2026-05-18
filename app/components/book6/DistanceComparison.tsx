'use client';
import React, { useState, useMemo } from 'react';

type DistanceType = 'euclidean' | 'standardized' | 'mahalanobis' | 'manhattan' | 'chebyshev' | 'minkowski';

export default function DistanceComparison() {
  const [distanceType, setDistanceType] = useState<DistanceType>('euclidean');
  const [minkowskiP, setMinkowskiP] = useState(3);
  const [showPoints, setShowPoints] = useState(true);

  const points = useMemo(() => [
    { x: 5, y: 0, label: 'x⁽¹⁾' },
    { x: 4, y: 3, label: 'x⁽²⁾' },
    { x: 3, y: -4, label: 'x⁽³⁾' },
  ], []);

  const width = 700;
  const height = 600;
  const padding = { top: 50, right: 50, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = -6;
  const xMax = 6;
  const yMin = -6;
  const yMax = 6;

  const xScale = (x: number) => padding.left + ((x - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (y: number) => padding.top + chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  const generateContour = (distance: number) => {
    const nPoints = 100;
    const pathPoints: { x: number; y: number }[] = [];

    for (let i = 0; i <= nPoints; i++) {
      const angle = (i / nPoints) * 2 * Math.PI;
      let x = 0, y = 0;

      if (distanceType === 'euclidean') {
        x = distance * Math.cos(angle);
        y = distance * Math.sin(angle);
      } else if (distanceType === 'standardized') {
        const sigma1 = 2;
        const sigma2 = 1;
        const a = Math.cos(angle) / sigma1;
        const b = Math.sin(angle) / sigma2;
        const r = distance / Math.sqrt(a * a + b * b);
        x = r * Math.cos(angle);
        y = r * Math.sin(angle);
      } else if (distanceType === 'mahalanobis') {
        const rho = 0.7;
        const sigma1 = 2;
        const sigma2 = 1;
        const theta = Math.atan2(Math.sin(angle), Math.cos(angle));
        const cos2 = Math.cos(theta) * Math.cos(theta);
        const sin2 = Math.sin(theta) * Math.sin(theta);
        const sin2theta = Math.sin(2 * theta);
        
        const a = cos2 / (sigma1 * sigma1) + sin2 / (sigma2 * sigma2) - rho * sin2theta / (sigma1 * sigma2);
        const r = distance / Math.sqrt(Math.max(a, 0.01));
        x = r * Math.cos(angle);
        y = r * Math.sin(angle);
      } else if (distanceType === 'manhattan') {
        const t = (i / nPoints) * 4;
        if (t < 1) {
          x = distance * t;
          y = distance * (1 - t);
        } else if (t < 2) {
          x = distance * (2 - t);
          y = -distance * (t - 1);
        } else if (t < 3) {
          x = -distance * (t - 2);
          y = -distance * (3 - t);
        } else {
          x = -distance * (4 - t);
          y = distance * (t - 3);
        }
      } else if (distanceType === 'chebyshev') {
        const t = (i / nPoints) * 4;
        if (t < 1) {
          x = distance * t;
          y = distance;
        } else if (t < 2) {
          x = distance;
          y = distance * (2 - t * 2);
        } else if (t < 3) {
          x = distance * (3 - t * 2);
          y = -distance;
        } else {
          x = -distance;
          y = -distance + distance * 2 * (t - 3);
        }
      } else if (distanceType === 'minkowski') {
        const p = minkowskiP;
        const absX = Math.pow(Math.abs(Math.cos(angle)), p);
        const absY = Math.pow(Math.abs(Math.sin(angle)), p);
        const r = distance / Math.pow(absX + absY, 1 / p);
        x = r * Math.cos(angle);
        y = r * Math.sin(angle);
      }

      pathPoints.push({ x, y });
    }

    return pathPoints.map((p, i) => {
      const sx = xScale(p.x);
      const sy = yScale(p.y);
      return i === 0 ? `M ${sx} ${sy}` : `L ${sx} ${sy}`;
    }).join(' ') + ' Z';
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              距离度量对比
            </h3>
            <p className="text-purple-100 text-sm">
              不同距离定义的等距线可视化
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">{distanceType.toUpperCase()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 grid grid-cols-3 md:grid-cols-6 gap-2">
          {[
            { id: 'euclidean' as const, label: '欧氏', icon: '⭕' },
            { id: 'standardized' as const, label: '标准化欧氏', icon: '🔵' },
            { id: 'mahalanobis' as const, label: '马氏', icon: '🟣' },
            { id: 'manhattan' as const, label: '城市街区', icon: '◆' },
            { id: 'chebyshev' as const, label: '切比雪夫', icon: '■' },
            { id: 'minkowski' as const, label: '闵氏', icon: '⬟' },
          ].map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setDistanceType(id)}
              className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg text-xs font-medium transition-all ${
                distanceType === id
                  ? 'bg-purple-100 text-purple-700 border-2 border-purple-400'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span className="text-lg">{icon}</span>
              <span className="text-center">{label}</span>
            </button>
          ))}
        </div>

        {distanceType === 'minkowski' && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">Minkowski参数 p = {minkowskiP.toFixed(1)}</label>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="0.5"
              value={minkowskiP}
              onChange={(e) => setMinkowskiP(parseFloat(e.target.value))}
              className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>p=1 (曼哈顿)</span>
              <span>p=2 (欧氏)</span>
              <span>p=∞ (切比雪夫)</span>
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 mb-6">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showPoints}
              onChange={(e) => setShowPoints(e.target.checked)}
              className="w-4 h-4 text-purple-600 rounded"
            />
            显示样本点
          </label>
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              {distanceType === 'euclidean' && '欧氏距离 - 同心圆'}
              {distanceType === 'standardized' && '标准化欧氏距离 - 正椭圆'}
              {distanceType === 'mahalanobis' && '马氏距离 - 旋转椭圆'}
              {distanceType === 'manhattan' && '城市街区距离 (L₁范数) - 旋转正方形'}
              {distanceType === 'chebyshev' && '切比雪夫距离 (L∞范数) - 正方形'}
              {distanceType === 'minkowski' && `闵氏距离 (Lₚ范数, p=${minkowskiP.toFixed(1)})`}
            </text>

            <line x1={xScale(xMin)} y1={yScale(0)} x2={xScale(xMax)} y2={yScale(0)} stroke="#cbd5e1" strokeWidth={1} />
            <line x1={xScale(0)} y1={yScale(yMin)} x2={xScale(0)} y2={yScale(yMax)} stroke="#cbd5e1" strokeWidth={1} />

            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
              </marker>
            </defs>

            <line x1={xScale(0)} y1={yScale(0)} x2={xScale(xMax)} y2={yScale(0)} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#arrowhead)" />
            <line x1={xScale(0)} y1={yScale(0)} x2={xScale(0)} y2={yScale(yMax)} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#arrowhead)" />

            <text x={xScale(xMax) - 10} y={yScale(0) + 20} textAnchor="end" className="text-xs fill-slate-600 font-medium">x₁</text>
            <text x={xScale(0) - 10} y={yScale(yMax) + 5} textAnchor="end" className="text-xs fill-slate-600 font-medium">x₂</text>

            {[1, 2, 3, 4, 5].map(d => (
              <path
                key={d}
                d={generateContour(d)}
                fill="none"
                stroke={d === 5 ? '#8b5cf6' : '#e9d5ff'}
                strokeWidth={d === 5 ? 2 : 1}
                opacity={d === 5 ? 1 : 0.5}
              />
            ))}

            <circle cx={xScale(0)} cy={yScale(0)} r={5} fill="#ef4444" stroke="white" strokeWidth={2}>
              <title>查询点 q = (0, 0)</title>
            </circle>
            <text x={xScale(0) + 10} y={yScale(0) - 10} className="text-xs fill-red-600 font-bold">q</text>

            {showPoints && points.map((p, i) => (
              <g key={i}>
                <circle cx={xScale(p.x)} cy={yScale(p.y)} r={6} fill="#3b82f6" stroke="white" strokeWidth={2} />
                <text x={xScale(p.x) + 12} y={yScale(p.y) + 4} className="text-xs fill-blue-700 font-bold">{p.label}</text>
              </g>
            ))}

            {[-6, -4, -2, 2, 4, 6].map(v => (
              <g key={`x${v}`}>
                <line x1={xScale(v)} y1={yScale(0) - 3} x2={xScale(v)} y2={yScale(0) + 3} stroke="#94a3b8" strokeWidth={1} />
                <text x={xScale(v)} y={yScale(0) + 20} textAnchor="middle" className="text-xs fill-slate-600">{v}</text>
              </g>
            ))}

            {[-6, -4, -2, 2, 4, 6].map(v => (
              <g key={`y${v}`}>
                <line x1={xScale(0) - 3} y1={yScale(v)} x2={xScale(0) + 3} y2={yScale(v)} stroke="#94a3b8" strokeWidth={1} />
                <text x={xScale(0) - 10} y={yScale(v) + 4} textAnchor="end" className="text-xs fill-slate-600">{v}</text>
              </g>
            ))}
          </svg>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200 mb-6">
          <h4 className="font-bold text-purple-800 mb-4">📐 距离公式与特性</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-blue-700 mb-3 text-sm">当前距离: {distanceType === 'euclidean' ? '欧氏距离' : 
                distanceType === 'standardized' ? '标准化欧氏距离' : 
                distanceType === 'mahalanobis' ? '马氏距离' : 
                distanceType === 'manhattan' ? '城市街区距离' : 
                distanceType === 'chebyshev' ? '切比雪夫距离' : '闵氏距离'}</h5>
              <div className="text-xs text-slate-600 space-y-2">
                {distanceType === 'euclidean' && (
                  <>
                    <div>• <strong>公式：</strong>d = √[(x₁-q₁)² + (x₂-q₂)²]</div>
                    <div>• <strong>等距线：</strong>同心圆</div>
                    <div>• <strong>应用：</strong>KNN, K-Means聚类</div>
                    <div>• <strong>特点：</strong>L₂范数，最常用距离</div>
                  </>
                )}
                {distanceType === 'standardized' && (
                  <>
                    <div>• <strong>公式：</strong>d = √[(x₁-q₁)²/σ₁² + (x₂-q₂)²/σ₂²]</div>
                    <div>• <strong>等距线：</strong>正椭圆（不旋转）</div>
                    <div>• <strong>特点：</strong>考虑标准差，消除量纲影响</div>
                    <div>• <strong>应用：</strong>特征尺度差异大的场景</div>
                  </>
                )}
                {distanceType === 'mahalanobis' && (
                  <>
                    <div>• <strong>公式：</strong>d = √[(x-q)ᵀΣ⁻¹(x-q)]</div>
                    <div>• <strong>等距线：</strong>旋转椭圆</div>
                    <div>• <strong>特点：</strong>考虑标准差+相关性</div>
                    <div>• <strong>应用：</strong>离群值检测，多元高斯</div>
                  </>
                )}
                {distanceType === 'manhattan' && (
                  <>
                    <div>• <strong>公式：</strong>d = |x₁-q₁| + |x₂-q₂|</div>
                    <div>• <strong>等距线：</strong>旋转45°正方形</div>
                    <div>• <strong>特点：</strong>L₁范数，城市街区路径</div>
                    <div>• <strong>应用：</strong>网格世界路径规划</div>
                  </>
                )}
                {distanceType === 'chebyshev' && (
                  <>
                    <div>• <strong>公式：</strong>d = max(|x₁-q₁|, |x₂-q₂|)</div>
                    <div>• <strong>等距线：</strong>正方形（不旋转）</div>
                    <div>• <strong>特点：</strong>L∞范数，国际象棋王走法</div>
                    <div>• <strong>应用：</strong>游戏AI, 棋类算法</div>
                  </>
                )}
                {distanceType === 'minkowski' && (
                  <>
                    <div>• <strong>公式：</strong>d = (|x₁-q₁|ᵖ + |x₂-q₂|ᵖ)^(1/p)</div>
                    <div>• <strong>特殊情况：</strong>p=1→曼哈顿, p=2→欧氏, p→∞→切比雪夫</div>
                    <div>• <strong>特点：</strong>Lₚ范数，参数化距离</div>
                    <div>• <strong>应用：</strong>可调节的距离度量</div>
                  </>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-green-700 mb-3 text-sm">几何理解</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>等距线：</strong>到查询点q距离相同的点集合</div>
                <div>• <strong>形状差异：</strong>反映距离定义的不同</div>
                <div>• <strong>应用选择：</strong>根据数据特点选择距离</div>
                <div>• <strong>标准化：</strong>数据预处理影响距离计算</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span>🔢</span>
              <span className="text-sm">Lₚ范数家族</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• L₁: 曼哈顿距离</div>
              <div>• L₂: 欧氏距离</div>
              <div>• L∞: 切比雪夫距离</div>
              <div>• Lₚ: 闵氏距离统一形式</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>🛠️</span>
              <span className="text-sm">Python实现</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• scipy.spatial.distance</div>
              <div>• sklearn.metrics.pairwise</div>
              <div>• numpy.linalg.norm</div>
              <div>• 参数metric控制距离类型</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>💡</span>
              <span className="text-sm">选择建议</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 通用场景→欧氏距离</div>
              <div>• 尺度差异大→标准化欧氏</div>
              <div>• 特征相关→马氏距离</div>
              <div>• 网格世界→曼哈顿距离</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
          <div className="flex gap-3">
            <span className="text-purple-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-purple-800 mb-2">为什么距离如此重要？</div>
              <div className="text-xs text-purple-700 space-y-1">
                <div>• <strong>机器学习核心：</strong>KNN、K-Means、层次聚类等算法都基于距离</div>
                <div>• <strong>相似性度量：</strong>距离越小，样本越相似</div>
                <div>• <strong>特征空间：</strong>不同距离定义不同的特征空间几何结构</div>
                <div>• <strong>优化问题：</strong>很多优化目标本质上是最小化距离</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
