'use client';
import React, { useState, useMemo } from 'react';

type DistanceMetric = 'euclidean' | 'manhattan' | 'cosine';

export default function PairwiseDistanceVisualizer() {
  const [metric, setMetric] = useState<DistanceMetric>('euclidean');
  const [showHeatmap, setShowHeatmap] = useState(true);

  const points = useMemo(() => [
    { label: 'A', x: 1, y: 8 },
    { label: 'B', x: 2, y: 6 },
    { label: 'C', x: 1, y: 4 },
    { label: 'D', x: 3, y: 7 },
    { label: 'E', x: 4, y: 5 },
    { label: 'F', x: 5, y: 8 },
    { label: 'G', x: 6, y: 4 },
    { label: 'H', x: 7, y: 6 },
    { label: 'I', x: 6, y: 2 },
    { label: 'J', x: 8, y: 5 },
    { label: 'K', x: 9, y: 7 },
    { label: 'L', x: 9, y: 3 },
  ], []);

  const distanceMatrix = useMemo(() => {
    const n = points.length;
    const matrix: number[][] = Array(n).fill(0).map(() => Array(n).fill(0));

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === j) {
          matrix[i][j] = 0;
        } else {
          const p1 = points[i];
          const p2 = points[j];
          
          if (metric === 'euclidean') {
            matrix[i][j] = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
          } else if (metric === 'manhattan') {
            matrix[i][j] = Math.abs(p1.x - p2.x) + Math.abs(p1.y - p2.y);
          } else if (metric === 'cosine') {
            const dot = p1.x * p2.x + p1.y * p2.y;
            const norm1 = Math.sqrt(p1.x ** 2 + p1.y ** 2);
            const norm2 = Math.sqrt(p2.x ** 2 + p2.y ** 2);
            const similarity = dot / (norm1 * norm2);
            matrix[i][j] = 1 - similarity;
          }
        }
      }
    }
    return matrix;
  }, [points, metric]);

  const maxDistance = useMemo(() => {
    let max = 0;
    distanceMatrix.forEach(row => {
      row.forEach(val => {
        if (val > max) max = val;
      });
    });
    return max;
  }, [distanceMatrix]);

  const scatterWidth = 450;
  const scatterHeight = 450;
  const padding = { top: 30, right: 30, bottom: 40, left: 40 };

  const xScale = (x: number) => padding.left + (x / 10) * (scatterWidth - padding.left - padding.right);
  const yScale = (y: number) => scatterHeight - padding.bottom - (y / 10) * (scatterHeight - padding.top - padding.bottom);

  const heatmapSize = 400;
  const cellSize = heatmapSize / points.length;

  const getColor = (value: number) => {
    if (value === 0) return '#fff';
    const ratio = value / maxDistance;
    const r = Math.floor(255 * (1 - ratio) + 239 * ratio);
    const g = Math.floor(255 * (1 - ratio) + 68 * ratio);
    const b = Math.floor(255 * (1 - ratio) + 68 * ratio);
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              成对距离矩阵
            </h3>
            <p className="text-blue-100 text-sm">
              Pairwise Distance Matrix Visualization
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">{points.length}×{points.length}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 flex flex-wrap gap-4 items-center">
          <div className="flex gap-2">
            {[
              { id: 'euclidean' as const, label: '欧氏距离' },
              { id: 'manhattan' as const, label: '曼哈顿距离' },
              { id: 'cosine' as const, label: '余弦距离' },
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setMetric(id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  metric === id
                    ? 'bg-blue-100 text-blue-700 border-2 border-blue-400'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer ml-auto">
            <input
              type="checkbox"
              checked={showHeatmap}
              onChange={(e) => setShowHeatmap(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            显示热图
          </label>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div>
            <h4 className="text-sm font-bold text-slate-800 mb-3">散点图 - 12个样本点</h4>
            <svg width={scatterWidth} height={scatterHeight} className="border-2 border-slate-200 rounded-lg bg-white">
              <line x1={padding.left} y1={scatterHeight - padding.bottom} x2={scatterWidth - padding.right} y2={scatterHeight - padding.bottom} stroke="#94a3b8" strokeWidth={2} />
              <line x1={padding.left} y1={padding.top} x2={padding.left} y2={scatterHeight - padding.bottom} stroke="#94a3b8" strokeWidth={2} />

              {[0, 2, 4, 6, 8, 10].map(v => (
                <g key={`x${v}`}>
                  <line x1={xScale(v)} y1={scatterHeight - padding.bottom} x2={xScale(v)} y2={scatterHeight - padding.bottom + 5} stroke="#94a3b8" strokeWidth={1} />
                  <text x={xScale(v)} y={scatterHeight - padding.bottom + 20} textAnchor="middle" className="text-xs fill-slate-600">{v}</text>
                </g>
              ))}

              {[0, 2, 4, 6, 8, 10].map(v => (
                <g key={`y${v}`}>
                  <line x1={padding.left - 5} y1={yScale(v)} x2={padding.left} y2={yScale(v)} stroke="#94a3b8" strokeWidth={1} />
                  <text x={padding.left - 10} y={yScale(v) + 4} textAnchor="end" className="text-xs fill-slate-600">{v}</text>
                </g>
              ))}

              <text x={scatterWidth / 2} y={scatterHeight - 5} textAnchor="middle" className="text-xs fill-slate-700 font-medium">x₁</text>
              <text x={15} y={scatterHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${scatterHeight / 2})`} className="text-xs fill-slate-700 font-medium">x₂</text>

              {points.map((p, i) => (
                <g key={i}>
                  <circle cx={xScale(p.x)} cy={yScale(p.y)} r={8} fill="#3b82f6" stroke="white" strokeWidth={2} />
                  <text x={xScale(p.x)} y={yScale(p.y) + 4} textAnchor="middle" className="text-xs fill-white font-bold">{p.label}</text>
                </g>
              ))}
            </svg>
          </div>

          {showHeatmap && (
            <div>
              <h4 className="text-sm font-bold text-slate-800 mb-3">成对距离矩阵热图</h4>
              <svg width={heatmapSize + 60} height={heatmapSize + 60} className="border-2 border-slate-200 rounded-lg bg-white">
                {points.map((p, i) => (
                  <text key={`row-${i}`} x={25} y={30 + i * cellSize + cellSize / 2 + 4} textAnchor="end" className="text-xs fill-slate-700 font-medium">{p.label}</text>
                ))}

                {points.map((p, j) => (
                  <text key={`col-${j}`} x={30 + j * cellSize + cellSize / 2} y={20} textAnchor="middle" className="text-xs fill-slate-700 font-medium">{p.label}</text>
                ))}

                {distanceMatrix.map((row, i) =>
                  row.map((val, j) => (
                    <g key={`${i}-${j}`}>
                      <rect
                        x={30 + j * cellSize}
                        y={30 + i * cellSize}
                        width={cellSize}
                        height={cellSize}
                        fill={getColor(val)}
                        stroke="#e2e8f0"
                        strokeWidth={0.5}
                      />
                      {cellSize > 25 && (
                        <text
                          x={30 + j * cellSize + cellSize / 2}
                          y={30 + i * cellSize + cellSize / 2 + 4}
                          textAnchor="middle"
                          className="text-[8px] fill-slate-700"
                        >
                          {val.toFixed(1)}
                        </text>
                      )}
                    </g>
                  ))
                )}
              </svg>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200 mb-6">
          <h4 className="font-bold text-blue-800 mb-4">📊 成对距离矩阵特性</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-blue-700 mb-3 text-sm">矩阵性质</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>对称性：</strong>d(i,j) = d(j,i)，矩阵对称</div>
                <div>• <strong>主对角线：</strong>d(i,i) = 0，自身距离为0</div>
                <div>• <strong>有效信息：</strong>下三角矩阵即可，C(n,2) = n(n-1)/2个距离</div>
                <div>• <strong>维度：</strong>n个点的成对距离矩阵为n×n</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-green-700 mb-3 text-sm">应用场景</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>层次聚类：</strong>根据距离矩阵构建树状图</div>
                <div>• <strong>相似性分析：</strong>找出最相似/相异的样本对</div>
                <div>• <strong>降维：</strong>MDS多维缩放基于距离矩阵</div>
                <div>• <strong>可视化：</strong>热图展示样本间关系</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-300">
            <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
              <span>🔢</span>
              <span className="text-sm">计算复杂度</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 朴素算法：O(n²×d)</div>
              <div>• n: 样本数量</div>
              <div>• d: 特征维度</div>
              <div>• 可用KD树等加速</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>🐍</span>
              <span className="text-sm">Python实现</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• sklearn.metrics.pairwise</div>
              <div>• euclidean_distances()</div>
              <div>• manhattan_distances()</div>
              <div>• cosine_distances()</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>⚡</span>
              <span className="text-sm">优化技巧</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 仅存储下三角矩阵</div>
              <div>• 使用向量化运算</div>
              <div>• 大数据集分块计算</div>
              <div>• 并行化处理</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
          <div className="flex gap-3">
            <span className="text-blue-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-blue-800 mb-2">成对距离的价值</div>
              <div className="text-xs text-blue-700 space-y-1">
                <div>• <strong>全局视角：</strong>成对距离矩阵提供所有样本间关系的全局视图</div>
                <div>• <strong>聚类基础：</strong>层次聚类、谱聚类等算法的输入</div>
                <div>• <strong>降维工具：</strong>MDS可以从距离矩阵重构低维嵌入</div>
                <div>• <strong>相似性度量：</strong>快速识别最相似或最不相似的样本对</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
