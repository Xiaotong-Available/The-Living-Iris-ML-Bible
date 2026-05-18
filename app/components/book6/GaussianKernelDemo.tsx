'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function GaussianKernelDemo() {
  const [sigma, setSigma] = useState(3);
  const [similarityThreshold, setSimilarityThreshold] = useState(0.4);

  const points = useMemo(() => [
    { id: 'a', x: 1, y: 6 },
    { id: 'b', x: 4, y: 6 },
    { id: 'c', x: 1, y: 5 },
    { id: 'd', x: 6, y: 0 },
    { id: 'e', x: 3, y: 8 },
    { id: 'f', x: 8, y: 3 },
    { id: 'g', x: 4, y: 1 },
    { id: 'h', x: 3, y: 5 },
    { id: 'i', x: 9, y: 2 },
    { id: 'j', x: 5, y: 9 },
    { id: 'k', x: 4, y: 9 },
    { id: 'l', x: 8, y: 4 },
  ], []);

  // 计算距离矩阵
  const distanceMatrix = useMemo(() => {
    const n = points.length;
    const matrix = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        matrix[i][j] = Math.sqrt(dx * dx + dy * dy);
      }
    }
    
    return matrix;
  }, [points]);

  // 高斯核函数
  const gaussianKernel = (distance: number, sig: number) => {
    return Math.exp(-(distance ** 2) / (2 * sig ** 2));
  };

  // 计算亲近度矩阵
  const similarityMatrix = useMemo(() => {
    const n = points.length;
    const matrix = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === j) {
          matrix[i][j] = 0; // 不绘制自环
        } else {
          matrix[i][j] = gaussianKernel(distanceMatrix[i][j], sigma);
        }
      }
    }
    
    return matrix;
  }, [points, distanceMatrix, sigma]);

  // 根据阈值过滤边
  const edges = useMemo(() => {
    const edgeList: Array<{from: number, to: number, similarity: number}> = [];
    
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const sim = similarityMatrix[i][j];
        if (sim >= similarityThreshold) {
          edgeList.push({ from: i, to: j, similarity: sim });
        }
      }
    }
    
    return edgeList;
  }, [points, similarityMatrix, similarityThreshold]);

  // 颜色映射
  const getEdgeColor = (similarity: number) => {
    const r = Math.round(255 * (1 - similarity));
    const b = Math.round(255 * similarity);
    return `rgb(${r}, 100, ${b})`;
  };

  // 生成高斯核曲线数据
  const gaussianCurve = useMemo(() => {
    const points = [];
    for (let d = 0; d <= 10; d += 0.1) {
      points.push({ d, value: gaussianKernel(d, sigma) });
    }
    return points;
  }, [sigma]);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          19.2 亲近度矩阵：高斯核函数
        </h3>
        <p className="text-green-100 text-sm">
          通过高斯核函数，将距离转化为"亲近度"
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-green-50 rounded-xl p-4 border border-green-200">
          <h4 className="font-semibold text-green-800 mb-3">高斯核函数</h4>
          <div className="p-4 bg-white rounded border">
            <div className="text-center font-mono text-lg mb-2">
              K(d<sub>ij</sub>) = exp(-d<sub>ij</sub><sup>2</sup> / (2σ<sup>2</sup>))
            </div>
            <div className="text-sm text-slate-600 text-center">
              距离越小，亲近度越大；距离越大，亲近度越小
            </div>
          </div>
        </div>

        <div className="mb-6 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="font-semibold text-slate-700">σ (核宽度): </label>
              <span className="text-2xl font-bold text-green-600">{sigma}</span>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="8"
                step="0.5"
                value={sigma}
                onChange={(e) => setSigma(Number(e.target.value))}
                className="flex-1"
              />
              <div className="flex gap-2">
                {[1, 3, 5, 8].map(val => (
                  <button
                    key={val}
                    onClick={() => setSigma(val)}
                    className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${
                      sigma === val
                        ? 'bg-green-500 text-white'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="font-semibold text-slate-700">亲近度阈值: </label>
              <span className="text-2xl font-bold text-blue-600">{similarityThreshold.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={similarityThreshold}
              onChange={(e) => setSimilarityThreshold(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        {/* 高斯核函数曲线 */}
        <div className="mb-6">
          <h4 className="font-semibold text-slate-800 mb-4">σ 对高斯核函数的影响</h4>
          <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
            <svg width="100%" height="200" viewBox="0 0 500 200">
              {/* 坐标轴 */}
              <line x1="50" y1="150" x2="450" y2="150" stroke="#94a3b8" strokeWidth="2" />
              <line x1="50" y1="20" x2="50" y2="150" stroke="#94a3b8" strokeWidth="2" />
              
              {/* 网格 */}
              {[0, 2, 4, 6, 8, 10].map(d => (
                <g key={d}>
                  <line
                    x1={50 + d * 40}
                    y1="150"
                    x2={50 + d * 40}
                    y2="155"
                    stroke="#94a3b8"
                    strokeWidth="1"
                  />
                  <text
                    x={50 + d * 40}
                    y="170"
                    textAnchor="middle"
                    className="text-xs fill-slate-600"
                  >
                    {d}
                  </text>
                </g>
              ))}
              
              {[0, 0.5, 1].map((val, idx) => (
                <g key={val}>
                  <line
                    x1="45"
                    y1={150 - val * 120}
                    x2="50"
                    y2={150 - val * 120}
                    stroke="#94a3b8"
                    strokeWidth="1"
                  />
                  <text
                    x="35"
                    y={150 - val * 120 + 4}
                    textAnchor="end"
                    className="text-xs fill-slate-600"
                  >
                    {val.toFixed(1)}
                  </text>
                </g>
              ))}

              {/* 曲线 */}
              <motion.path
                d={gaussianCurve.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${50 + p.d * 40} ${150 - p.value * 120}`
                ).join(' ')}
                stroke="#10b981"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8 }}
              />

              {/* 标签 */}
              <text x="250" y="195" textAnchor="middle" className="text-sm fill-slate-700">
                距离 d<sub>ij</sub>
              </text>
              <text x="20" y="100" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90, 20, 100)">
                亲近度
              </text>
            </svg>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 距离矩阵 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">距离矩阵 D</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-2">
              <svg width="100%" height="380" viewBox="0 0 320 380">
                {distanceMatrix.map((row, i) => (
                  row.map((val, j) => {
                    const size = 25;
                    const r = Math.round(255 * (val / 10));
                    const b = Math.round(255 * (1 - val / 10));
                    const color = i === j ? '#cbd5e1' : `rgb(${r}, 100, ${b})`;
                    
                    return (
                      <rect
                        key={`${i}-${j}`}
                        x={10 + j * size}
                        y={10 + i * size}
                        width={size - 1}
                        height={size - 1}
                        fill={color}
                      />
                    );
                  })
                ))}
                <text x="160" y="320" textAnchor="middle" className="text-xs fill-slate-600">
                  0 → 10 (距离)
                </text>
              </svg>
            </div>
          </div>

          {/* 亲近度矩阵 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">亲近度矩阵 K</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-2">
              <svg width="100%" height="380" viewBox="0 0 320 380">
                {similarityMatrix.map((row, i) => (
                  row.map((val, j) => {
                    const size = 25;
                    const r = Math.round(255 * (1 - val));
                    const b = Math.round(255 * val);
                    const color = `rgb(${r}, 100, ${b})`;
                    
                    return (
                      <rect
                        key={`${i}-${j}`}
                        x={10 + j * size}
                        y={10 + i * size}
                        width={size - 1}
                        height={size - 1}
                        fill={color}
                      />
                    );
                  })
                ))}
                <text x="160" y="320" textAnchor="middle" className="text-xs fill-slate-600">
                  0 → 1 (亲近度)
                </text>
              </svg>
            </div>
          </div>

          {/* 无向图 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">基于亲近度的图</h4>
            <svg width="100%" height="380" viewBox="0 0 320 380" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 网格 */}
              {Array.from({ length: 11 }).map((_, i) => (
                <React.Fragment key={i}>
                  <line x1={10} y1={10 + i * 35} x2={310} y2={10 + i * 35} stroke="#e2e8f0" strokeWidth="0.5" />
                  <line x1={10 + i * 30} y1={10} x2={10 + i * 30} y2={360} stroke="#e2e8f0" strokeWidth="0.5" />
                </React.Fragment>
              ))}

              {/* 边 */}
              {edges.map((edge, idx) => {
                const fromPoint = points[edge.from];
                const toPoint = points[edge.to];
                return (
                  <line
                    key={idx}
                    x1={10 + fromPoint.x * 30}
                    y1={360 - fromPoint.y * 35}
                    x2={10 + toPoint.x * 30}
                    y2={360 - toPoint.y * 35}
                    stroke={getEdgeColor(edge.similarity)}
                    strokeWidth="2"
                    opacity="0.6"
                  />
                );
              })}

              {/* 节点 */}
              {points.map((point) => (
                <g key={point.id}>
                  <circle
                    cx={10 + point.x * 30}
                    cy={360 - point.y * 35}
                    r="8"
                    fill="#10b981"
                    stroke="white"
                    strokeWidth="2"
                  />
                  <text
                    x={10 + point.x * 30}
                    y={360 - point.y * 35 + 3}
                    textAnchor="middle"
                    className="text-xs font-bold fill-white"
                  >
                    {point.id}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">参数 σ 的作用</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-1">σ 较小 (σ = 1)</div>
                <div className="text-xs">• 快速衰减，只有距离很近的点才有高亲近度</div>
                <div className="text-xs">• 图稀疏，边少</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-1">σ 适中 (σ = 3)</div>
                <div className="text-xs">• 平衡衰减，保留中等距离的连接</div>
                <div className="text-xs">• 图密度适中</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-purple-700 mb-1">σ 较大 (σ = 8)</div>
                <div className="text-xs">• 缓慢衰减，远距离点仍有亲近度</div>
                <div className="text-xs">• 图密集，边多</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">关键思想</h4>
            <div className="text-sm text-slate-700 space-y-3">
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-orange-700 mb-1">距离 → 亲近度</div>
                <div className="text-xs">通过高斯核函数，距离被"翻转"成亲近度</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-1">主对角线置0</div>
                <div className="text-xs">不绘制自环，节点与自己的亲近度设为0</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-1">阈值过滤</div>
                <div className="text-xs">低于阈值的亲近度置0，实现聚类分割</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-purple-700 mb-1">应用场景</div>
                <div className="text-xs">• 数据聚类 • 社区检测 • 特征工程</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
