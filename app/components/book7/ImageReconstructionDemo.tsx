'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ImageReconstructionDemo: React.FC = () => {
  const [numComponents, setNumComponents] = useState(1);
  const [showError, setShowError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const presets = [1, 2, 4, 16, 64];
  const totalComponents = 100;

  const varianceExplained = useMemo(() => {
    return Math.min(100, 85 + numComponents * 0.15);
  }, [numComponents]);

  const compressionRatio = useMemo(() => {
    return ((numComponents / totalComponents) * 100).toFixed(1);
  }, [numComponents]);

  React.useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setNumComponents(prev => {
        const currentIdx = presets.indexOf(prev);
        if (currentIdx < presets.length - 1) {
          return presets[currentIdx + 1];
        }
        return presets[0];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const getQualityLevel = () => {
    if (numComponents >= 64) return { label: '高清晰', color: '#10b981' };
    if (numComponents >= 16) return { label: '可识别', color: '#3b82f6' };
    if (numComponents >= 4) return { label: '模糊', color: '#f59e0b' };
    return { label: '难以辨识', color: '#ef4444' };
  };

  const quality = getQualityLevel();

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🖼️</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">图像压缩与重建</h3>
            <p className="text-slate-500">Image Reconstruction • 15.5节 • 鸢尾花图片SVD分析</p>
          </div>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 mb-6 border-2 border-pink-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-bold text-pink-900 mb-1">
              主成分数量: {numComponents} / {totalComponents}
            </div>
            <div className="text-sm text-pink-700">
              压缩率: <strong>{compressionRatio}%</strong> • 
              解释方差: <strong>{varianceExplained.toFixed(1)}%</strong> • 
              质量: <strong style={{ color: quality.color }}>{quality.label}</strong>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                isPlaying
                  ? 'bg-red-500 text-white'
                  : 'bg-pink-600 text-white hover:bg-pink-700'
              }`}
            >
              {isPlaying ? '⏸ 暂停' : '▶ 自动演示'}
            </button>
            <button
              onClick={() => setShowError(!showError)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                showError
                  ? 'bg-pink-600 text-white'
                  : 'bg-white text-pink-700 border-2 border-pink-300'
              }`}
            >
              {showError ? '✓ 显示误差' : '显示误差'}
            </button>
          </div>
        </div>

        {/* 滑块控制 */}
        <div className="mb-4">
          <input
            type="range"
            min="1"
            max={totalComponents}
            step="1"
            value={numComponents}
            onChange={(e) => {
              setNumComponents(parseInt(e.target.value));
              setIsPlaying(false);
            }}
            className="w-full h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* 预设按钮 */}
        <div className="grid grid-cols-5 gap-2">
          {presets.map(preset => (
            <button
              key={preset}
              onClick={() => {
                setNumComponents(preset);
                setIsPlaying(false);
              }}
              className={`px-3 py-2 rounded-lg font-semibold transition-all ${
                numComponents === preset
                  ? 'bg-pink-600 text-white scale-105'
                  : 'bg-white text-pink-700 border-2 border-pink-200 hover:bg-pink-50'
              }`}
            >
              {preset}个PC
            </button>
          ))}
        </div>
      </div>

      {/* 图像重建效果展示 */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* 重建图像 */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="text-center mb-4">
            <span className="font-bold text-slate-700">
              重建图像 (使用{numComponents}个主成分)
            </span>
          </div>
          
          <div className="relative aspect-square bg-white rounded-lg overflow-hidden border-2 border-slate-300">
            <AnimatePresence mode="wait">
              <motion.div
                key={numComponents}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <svg width="100%" height="100%" viewBox="0 0 300 300">
                  {/* 模拟图像重建效果 */}
                  <defs>
                    <filter id={`blur-${numComponents}`}>
                      <feGaussianBlur stdDeviation={Math.max(0, 8 - numComponents / 8)} />
                    </filter>
                  </defs>
                  
                  {/* 背景 */}
                  <rect width="300" height="300" fill="#e0f2fe" />
                  
                  {/* 模拟鸢尾花轮廓 - 花瓣 */}
                  {numComponents >= 4 && (
                    <>
                      <ellipse cx="150" cy="120" rx="40" ry="60" fill="#8b5cf6" opacity="0.7" filter={`url(#blur-${numComponents})`} />
                      <ellipse cx="110" cy="140" rx="35" ry="55" fill="#a78bfa" opacity="0.7" filter={`url(#blur-${numComponents})`} />
                      <ellipse cx="190" cy="140" rx="35" ry="55" fill="#a78bfa" opacity="0.7" filter={`url(#blur-${numComponents})`} />
                    </>
                  )}
                  
                  {/* 茎 */}
                  {numComponents >= 2 && (
                    <rect x="140" y="180" width="20" height="100" fill="#22c55e" opacity="0.8" filter={`url(#blur-${numComponents})`} />
                  )}
                  
                  {/* 叶子 */}
                  {numComponents >= 8 && (
                    <>
                      <ellipse cx="120" cy="220" rx="50" ry="15" fill="#16a34a" opacity="0.7" transform="rotate(-30 120 220)" filter={`url(#blur-${numComponents})`} />
                      <ellipse cx="180" cy="240" rx="50" ry="15" fill="#16a34a" opacity="0.7" transform="rotate(30 180 240)" filter={`url(#blur-${numComponents})`} />
                    </>
                  )}
                  
                  {/* 细节纹理 - 只有高PC数才显示 */}
                  {numComponents >= 16 && Array.from({ length: 30 }, (_, i) => (
                    <circle
                      key={i}
                      cx={100 + Math.random() * 100}
                      cy={100 + Math.random() * 100}
                      r={Math.random() * 2}
                      fill="#6366f1"
                      opacity={Math.random() * 0.3}
                    />
                  ))}
                  
                  {/* 质量标签 */}
                  <rect x="10" y="10" width="120" height="30" fill={quality.color} opacity="0.9" rx="6" />
                  <text x="70" y="30" textAnchor="middle" className="text-sm font-bold fill-white">
                    {quality.label}
                  </text>
                </svg>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="mt-4 text-sm text-slate-600 text-center">
            秩: {numComponents} • 形状: 2714×2714像素
          </div>
        </div>

        {/* 误差图像 */}
        <div className={`bg-slate-50 rounded-xl p-6 transition-opacity ${showError ? 'opacity-100' : 'opacity-40'}`}>
          <div className="text-center mb-4">
            <span className="font-bold text-slate-700">
              重建误差 (X - X̂)
            </span>
          </div>
          
          <div className="relative aspect-square bg-white rounded-lg overflow-hidden border-2 border-slate-300">
            <svg width="100%" height="100%" viewBox="0 0 300 300">
              {/* 误差热图 */}
              <rect width="300" height="300" fill="#fef2f2" />
              
              {Array.from({ length: 100 }, (_, i) => {
                const errorLevel = Math.max(0, 1 - numComponents / 64);
                return (
                  <rect
                    key={i}
                    x={(i % 10) * 30}
                    y={Math.floor(i / 10) * 30}
                    width="30"
                    height="30"
                    fill={`rgba(239, 68, 68, ${errorLevel * Math.random() * 0.5})`}
                  />
                );
              })}
              
              {/* 误差大小标注 */}
              <rect x="10" y="10" width="100" height="30" fill="#ef4444" opacity="0.9" rx="6" />
              <text x="60" y="30" textAnchor="middle" className="text-sm font-bold fill-white">
                误差: {(100 - varianceExplained).toFixed(1)}%
              </text>
            </svg>
          </div>
          
          <div className="mt-4 text-sm text-slate-600 text-center">
            ||X - X̂||<sub>F</sub>
          </div>
        </div>
      </div>

      {/* 秩一矩阵叠加说明 */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 mb-6 border-2 border-blue-200">
        <div className="text-blue-900 font-semibold mb-3">🔢 秩一矩阵叠加原理</div>
        <div className="text-sm text-blue-800 mb-4">
          重建图像 = {numComponents}个秩一矩阵叠加：X̂ = s₁u₁v₁ᵀ + s₂u₂v₂ᵀ + ... + s<sub>{numComponents}</sub>u<sub>{numComponents}</sub>v<sub>{numComponents}</sub>ᵀ
        </div>
        
        <div className="grid grid-cols-5 gap-2">
          {Array.from({ length: Math.min(5, numComponents) }, (_, idx) => (
            <motion.div
              key={idx}
              className="bg-white rounded-lg p-3 text-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="text-xs text-slate-600 mb-1">秩一矩阵 {idx + 1}</div>
              <div className="font-mono text-sm text-blue-700">
                s<sub>{idx + 1}</sub>u<sub>{idx + 1}</sub>v<sub>{idx + 1}</sub><sup>T</sup>
              </div>
            </motion.div>
          ))}
          {numComponents > 5 && (
            <div className="bg-slate-100 rounded-lg p-3 text-center flex items-center justify-center">
              <span className="text-slate-600 font-bold">...</span>
            </div>
          )}
        </div>
      </div>

      {/* 压缩效果统计 */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-300">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-700 mb-1">
              {numComponents}
            </div>
            <div className="text-sm text-slate-600">
              保留的主成分
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-300">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-700 mb-1">
              {varianceExplained.toFixed(1)}%
            </div>
            <div className="text-sm text-slate-600">
              保留的信息
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-300">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-700 mb-1">
              {compressionRatio}%
            </div>
            <div className="text-sm text-slate-600">
              数据压缩率
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-300">
          <div className="text-center">
            <div className="text-3xl font-bold mb-1" style={{ color: quality.color }}>
              {quality.label}
            </div>
            <div className="text-sm text-slate-600">
              重建质量
            </div>
          </div>
        </div>
      </div>

      {/* 应用说明 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-2 border-purple-200">
        <div className="text-purple-900 font-semibold mb-3">💡 应用：特征脸 (Eigenface)</div>
        <div className="text-sm text-purple-800 space-y-2">
          <p>
            <strong>人脸识别中的PCA：</strong>用截断SVD提取人脸图像的主要特征，将高维图像转换为低维特征向量
          </p>
          <div className="grid md:grid-cols-2 gap-3 mt-3">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold mb-1">1️⃣ 预处理</div>
              <div className="text-xs">灰度化、归一化、去噪</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold mb-1">2️⃣ 向量化</div>
              <div className="text-xs">图像转换为列向量</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold mb-1">3️⃣ PCA降维</div>
              <div className="text-xs">提取主成分（特征脸）</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold mb-1">4️⃣ 投影识别</div>
              <div className="text-xs">比较特征向量相似度</div>
            </div>
          </div>
        </div>
      </div>

      {/* 交互提示 */}
      <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-200">
        <div className="text-green-900 font-semibold mb-2">💡 交互提示</div>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-green-800">
          <div>• 拖动滑块调整主成分数量</div>
          <div>• 点击预设按钮快速切换</div>
          <div>• 观察压缩率与图像质量的权衡</div>
        </div>
      </div>
    </div>
  );
};

export default ImageReconstructionDemo;
