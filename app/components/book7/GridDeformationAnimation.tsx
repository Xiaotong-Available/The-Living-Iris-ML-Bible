'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const GridDeformationAnimation: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [gamma, setGamma] = useState(1.0);

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setAnimationProgress(prev => {
        if (prev >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return prev + 0.02 * speed;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const handleReset = () => {
    setAnimationProgress(0);
    setIsPlaying(false);
  };

  const gridSize = 10;
  const spacing = 30;

  const applyKernelTransform = (x: number, y: number, progress: number) => {
    const centerX = 5;
    const centerY = 5;
    const dx = x - centerX;
    const dy = y - centerY;
    const distSq = dx * dx + dy * dy;
    
    const kernelValue = Math.exp(-gamma * distSq / 10);
    const scale = 1 + kernelValue * 2 * progress;
    
    return {
      x: centerX + dx * scale,
      y: centerY + dy * scale,
      intensity: kernelValue
    };
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🌀</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">非线性网格变形</h3>
            <p className="text-slate-500">图10：核映射的升维效果</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 border-2 border-pink-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
            >
              {isPlaying ? '⏸ 暂停' : '▶ 播放'}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              🔄 重置
            </button>
            <div className="text-sm text-slate-700">
              进度: {(animationProgress * 100).toFixed(0)}%
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <label className="text-sm text-slate-700">
              速度: {speed}x
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-24"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="text-sm font-semibold text-pink-700 mb-2">
            {animationProgress === 0 && '原始特征空间：规则网格'}
            {animationProgress > 0 && animationProgress < 1 && '核映射进行中：网格变形...'}
            {animationProgress === 1 && '核空间：非线性变换完成'}
          </div>
          <div className="text-xs text-slate-600">
            高斯核κ(x,x')=exp(-γ·||x-x'||²)将平面网格映射到高维空间，
            近距离点被"拉开"，远距离点被"压缩"
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            γ (gamma): {gamma.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            value={gamma}
            onChange={(e) => {
              setGamma(parseFloat(e.target.value));
              setAnimationProgress(0);
            }}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>γ小：变形温和</span>
            <span>γ大：变形剧烈</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3">
            原始特征空间（2D）
          </h4>
          
          <svg width="100%" height="380" viewBox="0 0 400 380">
            <rect x="50" y="20" width="300" height="300" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            
            {/* 水平网格线 */}
            {Array.from({ length: gridSize + 1 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="50"
                y1={20 + i * spacing}
                x2="350"
                y2={20 + i * spacing}
                stroke="#cbd5e1"
                strokeWidth="1"
              />
            ))}
            
            {/* 垂直网格线 */}
            {Array.from({ length: gridSize + 1 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={50 + i * spacing}
                y1="20"
                x2={50 + i * spacing}
                y2="320"
                stroke="#cbd5e1"
                strokeWidth="1"
              />
            ))}

            {/* 网格点 */}
            {Array.from({ length: gridSize + 1 }).map((_, i) =>
              Array.from({ length: gridSize + 1 }).map((_, j) => (
                <circle
                  key={`p-${i}-${j}`}
                  cx={50 + j * spacing}
                  cy={20 + i * spacing}
                  r="2"
                  fill="#64748b"
                />
              ))
            )}

            <text x="200" y="350" textAnchor="middle" className="text-xs fill-slate-700">
              原始特征1
            </text>
            <text x="25" y="170" textAnchor="middle" className="text-xs fill-slate-700" transform="rotate(-90 25 170)">
              原始特征2
            </text>

            <text x="200" y="370" textAnchor="middle" className="text-sm fill-slate-600 font-semibold">
              规则网格（线性空间）
            </text>
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3">
            核空间（高维映射）
          </h4>
          
          <svg width="100%" height="380" viewBox="0 0 400 380">
            <rect x="50" y="20" width="300" height="300" fill="#fef2f8" stroke="#ec4899" strokeWidth="1" />
            
            {/* 变形后的网格线 - 水平 */}
            {Array.from({ length: gridSize + 1 }).map((_, i) => {
              const points = Array.from({ length: gridSize + 1 }).map((_, j) => {
                const transformed = applyKernelTransform(j, i, animationProgress);
                return `${50 + transformed.x * spacing},${20 + transformed.y * spacing}`;
              }).join(' ');
              
              return (
                <motion.polyline
                  key={`h-${i}`}
                  points={points}
                  fill="none"
                  stroke="#ec4899"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
              );
            })}

            {/* 变形后的网格线 - 垂直 */}
            {Array.from({ length: gridSize + 1 }).map((_, j) => {
              const points = Array.from({ length: gridSize + 1 }).map((_, i) => {
                const transformed = applyKernelTransform(j, i, animationProgress);
                return `${50 + transformed.x * spacing},${20 + transformed.y * spacing}`;
              }).join(' ');
              
              return (
                <motion.polyline
                  key={`v-${j}`}
                  points={points}
                  fill="none"
                  stroke="#ec4899"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
              );
            })}

            {/* 变形后的网格点 */}
            {Array.from({ length: gridSize + 1 }).map((_, i) =>
              Array.from({ length: gridSize + 1 }).map((_, j) => {
                const transformed = applyKernelTransform(j, i, animationProgress);
                const isCenter = i === 5 && j === 5;
                
                return (
                  <motion.circle
                    key={`p-${i}-${j}`}
                    cx={50 + transformed.x * spacing}
                    cy={20 + transformed.y * spacing}
                    r={isCenter ? 6 : 3}
                    fill={isCenter ? '#dc2626' : `rgba(236, 72, 153, ${0.4 + transformed.intensity * 0.6})`}
                    stroke={isCenter ? '#fff' : 'none'}
                    strokeWidth="2"
                    animate={{
                      cx: 50 + transformed.x * spacing,
                      cy: 20 + transformed.y * spacing,
                      scale: isCenter ? [1, 1.2, 1] : 1
                    }}
                    transition={{ repeat: isCenter ? Infinity : 0, duration: 1 }}
                  />
                );
              })
            )}

            {/* 中心标注 */}
            <text x="200" y="185" textAnchor="middle" className="text-xs fill-red-600 font-bold">
              核心区域（高相似度）
            </text>

            <text x="200" y="350" textAnchor="middle" className="text-xs fill-slate-700">
              核主成分1
            </text>
            <text x="25" y="170" textAnchor="middle" className="text-xs fill-slate-700" transform="rotate(-90 25 170)">
              核主成分2
            </text>

            <text x="200" y="370" textAnchor="middle" className="text-sm fill-pink-600 font-semibold">
              非线性变形（核空间）
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">📐</span>
            </div>
            <div className="text-sm font-bold text-blue-800">原始空间</div>
          </div>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 2维线性空间</div>
            <div>• 规则网格</div>
            <div>• 欧氏距离度量</div>
            <div>• 无法分离非线性数据</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">🌀</span>
            </div>
            <div className="text-sm font-bold text-purple-800">核映射</div>
          </div>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• φ: ℝ² → ℝ∞（隐式）</div>
            <div>• 高斯核函数</div>
            <div>• 近点拉开，远点压缩</div>
            <div>• γ控制变形强度</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg p-4 border-2 border-pink-200">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">✨</span>
            </div>
            <div className="text-sm font-bold text-pink-800">核空间</div>
          </div>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 无穷维特征空间</div>
            <div>• 非线性变形网格</div>
            <div>• 局部结构放大</div>
            <div>• 可分离复杂模式</div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
        <p className="text-sm text-purple-900">
          <strong>🌀 升维的本质：</strong>
          高斯核κ(x,x')=exp(-γ·||x-x'||²)隐式地将数据映射到无穷维空间。
          网格变形展示了这种非线性映射：中心区域被"拉伸"（高相似度区域被放大），
          外围区域被"压缩"（低相似度区域被缩小）。
          这种变形使得原本线性不可分的环形、月牙形数据在核空间中变得可分。
          γ越大，变形越剧烈，但可能导致过拟合。
        </p>
      </div>
    </div>
  );
};

export default GridDeformationAnimation;
