'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type ExampleType = 'distance' | 'transition';

export default function MatrixGraphExamples() {
  const [activeExample, setActiveExample] = useState<ExampleType>('distance');

  const distanceMatrix = [
    [0, 2.3, 4.1, 3.2, 5.6, 7.2, 6.1, 4.8, 5.9, 7.8, 6.5, 5.2],
    [2.3, 0, 3.5, 2.8, 4.9, 6.3, 5.4, 4.2, 5.1, 6.9, 5.8, 4.5],
    [4.1, 3.5, 0, 1.9, 3.2, 4.8, 3.9, 3.1, 3.8, 5.2, 4.3, 3.4],
    [3.2, 2.8, 1.9, 0, 2.5, 4.1, 3.3, 2.6, 3.2, 4.6, 3.7, 2.9],
    [5.6, 4.9, 3.2, 2.5, 0, 2.8, 2.1, 1.8, 2.3, 3.5, 2.7, 2.2],
    [7.2, 6.3, 4.8, 4.1, 2.8, 0, 1.5, 2.9, 3.4, 2.1, 1.8, 3.1],
    [6.1, 5.4, 3.9, 3.3, 2.1, 1.5, 0, 2.2, 2.7, 1.9, 1.4, 2.5],
    [4.8, 4.2, 3.1, 2.6, 1.8, 2.9, 2.2, 0, 1.6, 3.2, 2.5, 1.7],
    [5.9, 5.1, 3.8, 3.2, 2.3, 3.4, 2.7, 1.6, 0, 2.8, 2.1, 1.9],
    [7.8, 6.9, 5.2, 4.6, 3.5, 2.1, 1.9, 3.2, 2.8, 0, 1.3, 2.9],
    [6.5, 5.8, 4.3, 3.7, 2.7, 1.8, 1.4, 2.5, 2.1, 1.3, 0, 2.1],
    [5.2, 4.5, 3.4, 2.9, 2.2, 3.1, 2.5, 1.7, 1.9, 2.9, 2.1, 0]
  ];

  const points = [
    { x: 80, y: 80 }, { x: 120, y: 100 }, { x: 160, y: 90 },
    { x: 100, y: 130 }, { x: 140, y: 140 }, { x: 180, y: 130 },
    { x: 90, y: 170 }, { x: 130, y: 180 }, { x: 170, y: 170 },
    { x: 110, y: 210 }, { x: 150, y: 220 }, { x: 190, y: 210 }
  ];

  const renderDistanceExample = () => {
    const maxDist = Math.max(...distanceMatrix.flat());
    
    return (
      <div className="flex gap-6">
        <div className="flex-1">
          <div className="text-sm font-semibold text-slate-700 mb-3 text-center">成对欧氏距离矩阵（12×12）</div>
          <svg width="300" height="300" className="mx-auto border border-slate-200 rounded bg-white">
            {distanceMatrix.map((row, i) => 
              row.map((value, j) => {
                const intensity = 1 - (value / maxDist);
                return (
                  <rect
                    key={`${i}-${j}`}
                    x={j * 25}
                    y={i * 25}
                    width={25}
                    height={25}
                    fill={`rgba(59, 130, 246, ${intensity})`}
                    stroke="#e2e8f0"
                    strokeWidth="0.5"
                  />
                );
              })
            )}
          </svg>
          <div className="text-xs text-slate-600 text-center mt-2">
            颜色越深，距离越近
          </div>
        </div>

        <div className="flex items-center justify-center text-3xl text-slate-400">
          ⇔
        </div>

        <div className="flex-1">
          <div className="text-sm font-semibold text-slate-700 mb-3 text-center">加权无向图（12节点）</div>
          <svg width="300" height="300" className="mx-auto border border-slate-200 rounded bg-white">
            {points.map((p1, i) => 
              points.slice(i + 1).map((p2, j) => {
                const actualJ = i + j + 1;
                const dist = distanceMatrix[i][actualJ];
                const opacity = Math.max(0.1, 1 - (dist / maxDist));
                const strokeWidth = opacity > 0.5 ? 2 : 1;
                
                return (
                  <line
                    key={`${i}-${actualJ}`}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={`rgba(59, 130, 246, ${opacity})`}
                    strokeWidth={strokeWidth}
                  />
                );
              })
            )}

            {points.map((point, idx) => (
              <circle
                key={idx}
                cx={point.x}
                cy={point.y}
                r="6"
                fill="#3b82f6"
                stroke="white"
                strokeWidth="2"
              />
            ))}
          </svg>
          <div className="text-xs text-slate-600 text-center mt-2">
            边的粗细和透明度表示距离
          </div>
        </div>
      </div>
    );
  };

  const renderTransitionExample = () => {
    return (
      <div className="space-y-6">
        <div className="flex gap-6">
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-700 mb-3 text-center">转移矩阵 T</div>
            <div className="flex justify-center">
              <div className="bg-white rounded-lg p-6 border border-slate-200">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-16"></div>
                  <div className="text-sm font-bold text-purple-700">🐔</div>
                  <div className="text-sm font-bold text-blue-700">🐰</div>
                </div>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-16 text-sm font-bold text-purple-700">🐔</div>
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center text-white font-bold border-2 border-orange-500">
                    0.7
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-200 to-yellow-200 rounded-lg flex items-center justify-center text-slate-700 font-bold border-2 border-orange-300">
                    0.3
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 text-sm font-bold text-blue-700">🐰</div>
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-lg flex items-center justify-center text-slate-700 font-bold border-2 border-blue-300">
                    0.2
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center text-white font-bold border-2 border-blue-500">
                    0.8
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center text-3xl text-slate-400">
            ⇔
          </div>

          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-700 mb-3 text-center">有向图（状态转移）</div>
            <svg width="300" height="200" className="mx-auto">
              <defs>
                <marker id="arrowhead-chicken" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#f97316" />
                </marker>
                <marker id="arrowhead-rabbit" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                </marker>
              </defs>

              <path
                d="M 100 60 Q 80 20 60 60"
                fill="none"
                stroke="#f97316"
                strokeWidth="3"
                markerEnd="url(#arrowhead-chicken)"
              />
              <text x="70" y="25" className="text-xs font-bold fill-orange-600">0.7</text>

              <path
                d="M 110 80 Q 150 100 190 80"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2"
                markerEnd="url(#arrowhead-chicken)"
              />
              <text x="150" y="110" className="text-xs font-bold fill-yellow-600">0.3</text>

              <path
                d="M 190 120 Q 150 140 110 120"
                fill="none"
                stroke="#93c5fd"
                strokeWidth="2"
                markerEnd="url(#arrowhead-rabbit)"
              />
              <text x="150" y="150" className="text-xs font-bold fill-blue-400">0.2</text>

              <path
                d="M 240 100 Q 260 140 240 180"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                markerEnd="url(#arrowhead-rabbit)"
              />
              <text x="265" y="140" className="text-xs font-bold fill-blue-600">0.8</text>

              <g>
                <circle cx="80" cy="80" r="35" fill="#fef3c7" stroke="#f97316" strokeWidth="3" />
                <text x="80" y="90" textAnchor="middle" className="text-3xl">🐔</text>
              </g>

              <g>
                <circle cx="220" cy="120" r="35" fill="#dbeafe" stroke="#3b82f6" strokeWidth="3" />
                <text x="220" y="130" textAnchor="middle" className="text-3xl">🐰</text>
              </g>
            </svg>
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl p-6 border border-cyan-200">
          <h4 className="font-bold text-cyan-800 mb-4">🔄 条件概率解释</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-orange-700 mb-2">从鸡出发</div>
              <div className="text-xs space-y-1">
                <div>• Pr(🐔 | 🐔) = 0.7（保持为鸡）</div>
                <div>• Pr(🐰 | 🐔) = 0.3（变成兔）</div>
                <div>• 概率和 = 0.7 + 0.3 = 1.0</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-blue-700 mb-2">从兔出发</div>
              <div className="text-xs space-y-1">
                <div>• Pr(🐔 | 🐰) = 0.2（变成鸡）</div>
                <div>• Pr(🐰 | 🐰) = 0.8（保持为兔）</div>
                <div>• 概率和 = 0.2 + 0.8 = 1.0</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          矩阵也是图：距离矩阵与转移矩阵
        </h3>
        <p className="text-indigo-100 text-sm">
          欧氏距离矩阵、转移矩阵、相关性矩阵等都可以抽象成图
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setActiveExample('distance')}
            className={`flex-1 p-4 rounded-xl border-2 transition-all ${
              activeExample === 'distance'
                ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-blue-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold mb-1">📊 成对欧氏距离矩阵</div>
            <div className="text-xs opacity-90">12×12矩阵 ↔ 加权图</div>
          </button>

          <button
            onClick={() => setActiveExample('transition')}
            className={`flex-1 p-4 rounded-xl border-2 transition-all ${
              activeExample === 'transition'
                ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white border-purple-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
            }`}
          >
            <div className="font-bold mb-1">🔄 转移矩阵</div>
            <div className="text-xs opacity-90">鸡兔互变（马尔科夫链）</div>
          </button>
        </div>

        <div className="mb-6 bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
          {activeExample === 'distance' && renderDistanceExample()}
          {activeExample === 'transition' && renderTransitionExample()}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📊 距离矩阵 = 图</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>节点：</strong>数据点（12个散点）</div>
              <div>• <strong>边权重：</strong>成对欧氏距离</div>
              <div>• <strong>矩阵对称：</strong>无向图</div>
              <div>• <strong>应用：</strong>聚类分析、相似度网络</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🔄 转移矩阵 = 图</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>节点：</strong>状态（鸡、兔）</div>
              <div>• <strong>边权重：</strong>转移概率</div>
              <div>• <strong>有向图：</strong>状态转移有方向</div>
              <div>• <strong>应用：</strong>马尔科夫链、随机过程</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">拓展思维</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>相关性矩阵：</strong>股票收益率相关性 → 金融网络</div>
                <div>• <strong>协方差矩阵：</strong>特征协方差 → 高斯过程的图解释</div>
                <div>• <strong>亲近度矩阵：</strong>用户相似度 → 推荐系统图</div>
                <div>• <strong>图论工具：</strong>利用矩阵运算分析图的性质（特征值、PageRank等）</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
