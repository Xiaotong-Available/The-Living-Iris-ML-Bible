'use client';
import { useState } from 'react';

export default function ImageCompressSVD() {
  const [rank, setRank] = useState(5);
  const maxRank = 10;

  // Simulate image as a matrix with known SVD structure
  // Original: sum of rank-1 matrices with decreasing singular values
  const sigmas = [50, 30, 20, 12, 8, 5, 3, 2, 1, 0.5];

  // Energy calculations
  const totalEnergy = sigmas.reduce((s, v) => s + v * v, 0);
  const keptEnergy = sigmas.slice(0, rank).reduce((s, v) => s + v * v, 0);
  const energyRatio = (keptEnergy / totalEnergy * 100);

  // Compression ratio (conceptual)
  const originalSize = 100 * 100; // m x n
  const compressedSize = rank * (100 + 100 + 1); // r(m + n + 1)
  const compressionRatio = originalSize / compressedSize;

  // Generate visual pattern based on rank
  const generatePattern = () => {
    const size = 8;
    const cells: { x: number; y: number; val: number }[] = [];

    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        // Simulate low-rank approximation (smoother with lower rank)
        let val = 0;
        for (let k = 0; k < Math.min(rank, sigmas.length); k++) {
          // Outer product simulation
          val += sigmas[k] * Math.cos((i + 1) * k * 0.3) * Math.cos((j + 1) * k * 0.3);
        }
        cells.push({ x: j, y: i, val: Math.max(0, Math.min(255, 128 + val)) });
      }
    }
    return cells;
  };

  const pattern = generatePattern();
  const cellSize = 25;

  return (
    <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 SVD 图像压缩演示</h3>
        <p className="text-sm text-slate-500">保留前 k 个奇异值实现图像压缩</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">保留奇异值数 k = {rank}</div>
            <input type="range" min="1" max={maxRank} value={rank}
              onChange={(e) => setRank(parseInt(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-sky-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>1 (最压缩)</span>
              <span>{maxRank} (完整)</span>
            </div>
          </div>

          {/* Singular values bar */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">奇异值谱</div>
            <div className="flex items-end gap-1 h-16">
              {sigmas.map((s, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className={`w-full rounded-t transition-all ${i < rank ? 'bg-sky-500' : 'bg-slate-200'}`}
                    style={{ height: `${s / sigmas[0] * 100}%` }} />
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-500 text-center mt-1">
              保留 {rank}/{maxRank} 个
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-xs text-emerald-600">能量保留</div>
              <div className="text-xl font-bold text-emerald-700">{energyRatio.toFixed(1)}%</div>
              <div className="h-2 bg-emerald-100 rounded-full mt-1 overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all" style={{ width: `${energyRatio}%` }} />
              </div>
            </div>
            <div className="bg-sky-50 rounded-lg p-3">
              <div className="text-xs text-sky-600">压缩比</div>
              <div className="text-xl font-bold text-sky-700">{compressionRatio.toFixed(1)}x</div>
              <div className="text-xs text-sky-500 mt-1">空间节省</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">存储公式</div>
            <div className="text-xs font-mono text-slate-600 bg-slate-50 rounded p-2">
              原始: m×n = {originalSize}<br/>
              压缩: k(m+n+1) = {compressedSize}<br/>
              节省: {((1 - compressedSize/originalSize) * 100).toFixed(0)}%
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">重建图像（秩-{rank} 近似）</div>
          <div className="flex justify-center">
            <svg width={cellSize * 8 + 4} height={cellSize * 8 + 4} className="border border-slate-200 rounded">
              {pattern.map((cell, i) => (
                <rect key={i}
                  x={cell.x * cellSize + 2}
                  y={cell.y * cellSize + 2}
                  width={cellSize - 1}
                  height={cellSize - 1}
                  fill={`rgb(${cell.val}, ${cell.val}, ${cell.val})`}
                />
              ))}
            </svg>
          </div>
          <div className="mt-4 flex justify-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-white border border-slate-300"></div>
              <span className="text-slate-500">亮</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-slate-500"></div>
              <span className="text-slate-500">暗</span>
            </div>
          </div>
          <div className="mt-2 text-xs text-center text-slate-500">
            k 越大，细节越多；k 越小，越模糊
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>实际应用</strong>：JPEG 2000、推荐系统矩阵补全、人脸识别特征提取都基于类似原理。
      </div>
    </div>
  );
}
