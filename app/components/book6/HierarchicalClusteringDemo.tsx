'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Point = { id: string; x: number; y: number; };
type Cluster = { id: string; points: string[]; height: number; };

export default function HierarchicalClusteringDemo() {
  const [buildStep, setBuildStep] = useState(0);
  const [cutHeight, setCutHeight] = useState(3.5);

  // 8个数据点（对应markdown图22）
  const points: Point[] = [
    { id: 'a', x: 1, y: 1 },
    { id: 'b', x: 2, y: 2 },
    { id: 'c', x: 2, y: 1 },
    { id: 'd', x: 5, y: 6 },
    { id: 'e', x: 6, y: 5 },
    { id: 'f', x: 7, y: 5 },
    { id: 'g', x: 6, y: 7 },
    { id: 'h', x: 3, y: 2 },
  ];

  // 欧氏距离
  const distance = (p1: Point, p2: Point) => 
    Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);

  // 距离矩阵
  const distanceMatrix = useMemo(() => {
    return points.map(p1 => 
      points.map(p2 => distance(p1, p2))
    );
  }, []);

  // 聚类步骤（single linkage）
  const clusterSteps = [
    { merge: ['a', 'c'], height: 1.0, name: 'C1' },
    { merge: ['b', 'h'], height: 1.414, name: 'C2' },
    { merge: ['C1', 'C2'], height: 2.0, name: 'C3' },
    { merge: ['C3', 'e'], height: 2.236, name: 'C4', extra: { merge: ['g', 'd'], name: 'C5' } },
    { merge: ['C5', 'f'], height: 3.162, name: 'C6' },
    { merge: ['C4', 'C6'], height: 4.123, name: 'C7' },
  ];

  const currentStep = clusterSteps[Math.min(buildStep, clusterSteps.length - 1)];

  // 根据切割高度获取聚类
  const getClusters = (height: number): string[][] => {
    const clusters: string[][] = points.map(p => [p.id]);
    
    for (const step of clusterSteps) {
      if (step.height > height) break;
      
      // 找到要合并的簇
      const idx1 = clusters.findIndex(c => 
        step.merge.every(m => c.includes(m) || clusters.some(c2 => c2.includes(m)))
      );
      
      // 简化：直接按步骤合并
      if (step.height <= height) {
        // 这里简化处理，实际应该追踪簇的演化
      }
    }
    
    // 简化版：根据height返回固定聚类结果
    if (height < 2.236) return [['a', 'c', 'b', 'h'], ['d', 'g'], ['e'], ['f']];
    if (height < 3.162) return [['a', 'c', 'b', 'h', 'e'], ['d', 'g', 'f']];
    if (height < 4.123) return [['a', 'c', 'b', 'h', 'e'], ['d', 'g', 'f']];
    return [['a', 'c', 'b', 'h', 'e', 'd', 'g', 'f']];
  };

  const clusters = getClusters(cutHeight);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          22.5-22.6 层次聚类与树形图
        </h3>
        <p className="text-purple-100 text-sm">
          自下而上合并：最近距离优先
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-purple-50 rounded-xl p-4 border border-purple-200">
          <h4 className="font-semibold text-purple-800 mb-3">层次聚类算法</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-purple-700 mb-2">自下而上（Agglomerative）</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>1. 每个点初始为一个簇</div>
                <div>2. 合并最近的两个簇</div>
                <div>3. 重复直到只剩一个簇</div>
              </div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-blue-700 mb-2">簇间距离（Linkage）</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• <strong>Single</strong>: 最近点距离</div>
                <div>• <strong>Complete</strong>: 最远点距离</div>
                <div>• <strong>Average</strong>: 平均距离</div>
                <div>• <strong>Centroid</strong>: 质心距离</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold text-slate-700">构建步骤:</span>
            <div className="text-xl font-bold text-purple-600">
              第 {buildStep + 1}/{clusterSteps.length} 步
            </div>
          </div>
          <div className="flex gap-2 mb-4">
            {clusterSteps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setBuildStep(idx)}
                className={`flex-1 px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
                  buildStep === idx
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* 散点图 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">数据点散布</h4>
            <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 坐标轴 */}
              <line x1="50" y1="350" x2="350" y2="350" stroke="#94a3b8" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="350" stroke="#94a3b8" strokeWidth="2" />
              
              {/* 刻度 */}
              {[0, 2, 4, 6, 8].map(val => (
                <g key={val}>
                  <line x1={50 + val * 37.5} y1="350" x2={50 + val * 37.5} y2="355" stroke="#94a3b8" />
                  <text x={50 + val * 37.5} y="370" textAnchor="middle" className="text-xs fill-slate-600">
                    {val}
                  </text>
                  <line x1="45" y1={350 - val * 37.5} x2="50" y2={350 - val * 37.5} stroke="#94a3b8" />
                  <text x="35" y={350 - val * 37.5 + 4} textAnchor="end" className="text-xs fill-slate-600">
                    {val}
                  </text>
                </g>
              ))}

              {/* 簇的高亮（如果在最后一步） */}
              {buildStep === clusterSteps.length - 1 && clusters.map((cluster, idx) => {
                const clusterPoints = points.filter(p => cluster.includes(p.id));
                if (clusterPoints.length === 0) return null;
                
                const xs = clusterPoints.map(p => 50 + p.x * 37.5);
                const ys = clusterPoints.map(p => 350 - p.y * 37.5);
                const minX = Math.min(...xs) - 15;
                const maxX = Math.max(...xs) + 15;
                const minY = Math.min(...ys) - 15;
                const maxY = Math.max(...ys) + 15;
                
                const colors = ['rgba(59, 130, 246, 0.1)', 'rgba(16, 185, 129, 0.1)', 'rgba(239, 68, 68, 0.1)'];
                const borderColors = ['#3b82f6', '#10b981', '#ef4444'];
                
                return (
                  <rect
                    key={idx}
                    x={minX}
                    y={minY}
                    width={maxX - minX}
                    height={maxY - minY}
                    fill={colors[idx % colors.length]}
                    stroke={borderColors[idx % borderColors.length]}
                    strokeWidth="2"
                    strokeDasharray="4"
                    rx="5"
                  />
                );
              })}

              {/* 数据点 */}
              {points.map((point) => {
                const x = 50 + point.x * 37.5;
                const y = 350 - point.y * 37.5;
                
                // 确定点的颜色（基于当前簇）
                let color = '#94a3b8';
                if (buildStep === clusterSteps.length - 1) {
                  const clusterIdx = clusters.findIndex(c => c.includes(point.id));
                  const colors = ['#3b82f6', '#10b981', '#ef4444'];
                  color = colors[clusterIdx % colors.length] || color;
                }
                
                return (
                  <g key={point.id}>
                    <circle
                      cx={x}
                      cy={y}
                      r="12"
                      fill={color}
                      stroke="white"
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      className="text-xs font-bold fill-white"
                    >
                      {point.id}
                    </text>
                  </g>
                );
              })}

              <text x="200" y="390" textAnchor="middle" className="text-sm fill-slate-700">x₁</text>
              <text x="20" y="200" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90, 20, 200)">x₂</text>
            </svg>
          </div>

          {/* 树形图（Dendrogram） */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4">树形图（Dendrogram）</h4>
            <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 坐标轴 */}
              <line x1="50" y1="350" x2="350" y2="350" stroke="#94a3b8" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="350" stroke="#94a3b8" strokeWidth="2" />
              
              {/* Y轴刻度（高度） */}
              {[0, 1, 2, 3, 4, 5].map(val => (
                <g key={val}>
                  <line x1="45" y1={350 - val * 60} x2="50" y2={350 - val * 60} stroke="#94a3b8" />
                  <text x="35" y={350 - val * 60 + 4} textAnchor="end" className="text-xs fill-slate-600">
                    {val}
                  </text>
                </g>
              ))}

              {/* X轴标签（点的顺序：按照聚类结果排序） */}
              {['a', 'c', 'b', 'h', 'e', 'd', 'g', 'f'].map((id, idx) => (
                <text
                  key={id}
                  x={80 + idx * 30}
                  y="370"
                  textAnchor="middle"
                  className="text-sm font-bold fill-slate-700"
                >
                  {id}
                </text>
              ))}

              {/* 绘制树形图的线 */}
              <AnimatePresence>
                {buildStep >= 0 && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* C1: a-c */}
                    <line x1="80" y1="350" x2="80" y2="290" stroke="#8b5cf6" strokeWidth="2" />
                    <line x1="110" y1="350" x2="110" y2="290" stroke="#8b5cf6" strokeWidth="2" />
                    <line x1="80" y1="290" x2="110" y2="290" stroke="#8b5cf6" strokeWidth="2" />
                  </motion.g>
                )}

                {buildStep >= 1 && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* C2: b-h */}
                    <line x1="140" y1="350" x2="140" y2="265" stroke="#8b5cf6" strokeWidth="2" />
                    <line x1="170" y1="350" x2="170" y2="265" stroke="#8b5cf6" strokeWidth="2" />
                    <line x1="140" y1="265" x2="170" y2="265" stroke="#8b5cf6" strokeWidth="2" />
                  </motion.g>
                )}

                {buildStep >= 2 && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* C3: C1-C2 */}
                    <line x1="95" y1="290" x2="95" y2="230" stroke="#8b5cf6" strokeWidth="2" />
                    <line x1="155" y1="265" x2="155" y2="230" stroke="#8b5cf6" strokeWidth="2" />
                    <line x1="95" y1="230" x2="155" y2="230" stroke="#8b5cf6" strokeWidth="2" />
                  </motion.g>
                )}

                {buildStep >= 3 && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* C4: C3-e, C5: g-d */}
                    <line x1="125" y1="230" x2="125" y2="216" stroke="#8b5cf6" strokeWidth="2" />
                    <line x1="200" y1="350" x2="200" y2="216" stroke="#8b5cf6" strokeWidth="2" />
                    <line x1="125" y1="216" x2="200" y2="216" stroke="#8b5cf6" strokeWidth="2" />
                    
                    <line x1="260" y1="350" x2="260" y2="216" stroke="#10b981" strokeWidth="2" />
                    <line x1="230" y1="350" x2="230" y2="216" stroke="#10b981" strokeWidth="2" />
                    <line x1="230" y1="216" x2="260" y2="216" stroke="#10b981" strokeWidth="2" />
                  </motion.g>
                )}

                {buildStep >= 4 && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* C6: C5-f */}
                    <line x1="245" y1="216" x2="245" y2="160" stroke="#10b981" strokeWidth="2" />
                    <line x1="290" y1="350" x2="290" y2="160" stroke="#10b981" strokeWidth="2" />
                    <line x1="245" y1="160" x2="290" y2="160" stroke="#10b981" strokeWidth="2" />
                  </motion.g>
                )}

                {buildStep >= 5 && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* C7: C4-C6 */}
                    <line x1="162" y1="216" x2="162" y2="102" stroke="#6366f1" strokeWidth="2" />
                    <line x1="267" y1="160" x2="267" y2="102" stroke="#6366f1" strokeWidth="2" />
                    <line x1="162" y1="102" x2="267" y2="102" stroke="#6366f1" strokeWidth="2" />
                  </motion.g>
                )}

                {/* 切割线 */}
                <line
                  x1="50"
                  y1={350 - cutHeight * 60}
                  x2="350"
                  y2={350 - cutHeight * 60}
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="8"
                />
              </AnimatePresence>

              <text x="200" y="390" textAnchor="middle" className="text-sm fill-slate-700">样本点</text>
              <text x="20" y="200" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90, 20, 200)">距离</text>
            </svg>

            <div className="mt-4">
              <label className="text-sm font-semibold text-slate-700 mb-2 block">
                切割高度: {cutHeight.toFixed(2)}
              </label>
              <input
                type="range"
                min="0"
                max="5"
                step="0.1"
                value={cutHeight}
                onChange={(e) => setCutHeight(Number(e.target.value))}
                className="w-full"
              />
              <div className="mt-2 text-xs text-slate-600">
                当前簇数: <strong className="text-purple-600">{clusters.length}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h4 className="font-semibold text-slate-800 mb-4">当前步骤说明</h4>
          <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-purple-700 mb-2">
                  步骤 {buildStep + 1}: 合并 {currentStep.merge.join(' 和 ')}
                </div>
                <div className="text-sm text-slate-700">
                  <div>距离（高度）: <strong className="text-purple-600">{currentStep.height.toFixed(3)}</strong></div>
                  <div>形成簇: <strong className="text-green-600">{currentStep.name}</strong></div>
                </div>
              </div>

              {currentStep.extra && (
                <div className="p-4 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-2">
                    同时: 合并 {currentStep.extra.merge.join(' 和 ')}
                  </div>
                  <div className="text-sm text-slate-700">
                    <div>距离相同，同时合并</div>
                    <div>形成簇: <strong className="text-green-600">{currentStep.extra.name}</strong></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🎯 优势</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>层次结构</strong>：揭示数据多尺度特征</div>
              <div>• <strong>无需指定K</strong>：不需预设簇数</div>
              <div>• <strong>树形图</strong>：可视化聚类过程</div>
              <div>• <strong>灵活切割</strong>：不同高度得到不同簇数</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">⚠️ 局限</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>计算复杂度</strong>：O(n²log n)或O(n³)</div>
              <div>• <strong>不可逆</strong>：合并后无法拆分</div>
              <div>• <strong>对噪声敏感</strong>：链式效应</div>
              <div>• <strong>内存占用</strong>：大数据集困难</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">📊 应用</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>生物信息</strong>：基因/物种分类</div>
              <div>• <strong>金融</strong>：股票相关性聚类</div>
              <div>• <strong>文本分析</strong>：文档聚类</div>
              <div>• <strong>图像处理</strong>：图像分割</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
