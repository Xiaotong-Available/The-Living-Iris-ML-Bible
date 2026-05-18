'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const KPCAIntroduction: React.FC = () => {
  const [showKPCA, setShowKPCA] = useState(false);

  // 生成环形数据
  const generateCircleData = () => {
    const data: { x: number; y: number; label: number }[] = [];
    const n = 100;
    
    // 外圈
    for (let i = 0; i < n / 2; i++) {
      const angle = (i / (n / 2)) * 2 * Math.PI;
      const r = 1.2 + (Math.random() - 0.5) * 0.15;
      data.push({
        x: r * Math.cos(angle),
        y: r * Math.sin(angle),
        label: 1
      });
    }
    
    // 内圈
    for (let i = 0; i < n / 2; i++) {
      const angle = (i / (n / 2)) * 2 * Math.PI;
      const r = 0.4 + (Math.random() - 0.5) * 0.15;
      data.push({
        x: r * Math.cos(angle),
        y: r * Math.sin(angle),
        label: 0
      });
    }
    
    return data;
  };

  const circleData = React.useMemo(() => generateCircleData(), []);

  // PCA投影（对环形数据无效）
  const pcaProjection = circleData.map(d => ({
    ...d,
    projected: d.x * 0.7 + d.y * 0.7
  }));

  // KPCA投影（分离效果好）
  const kpcaProjection = circleData.map(d => {
    const r = Math.sqrt(d.x * d.x + d.y * d.y);
    return {
      ...d,
      projected: r > 0.8 ? r - 0.3 : -r + 0.3
    };
  });

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎯</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">核主成分分析引入</h3>
            <p className="text-slate-500">Kernel PCA vs Traditional PCA</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
        <p className="text-sm text-yellow-900">
          <strong>⚠️ PCA的局限性：</strong>
          PCA假设数据服从多元高斯分布。对于非线性数据（如环形、球形），PCA在降维和提取最大方差上几乎无效。
          KPCA通过核技巧将数据映射到高维空间，再进行PCA，从而处理非线性结构。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* 原始环形数据 */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
          <h4 className="text-lg font-bold text-blue-800 mb-4">图1：非线性环形数据</h4>
          <svg width="100%" height="350" viewBox="0 0 350 350">
            <defs>
              <radialGradient id="bgGradient">
                <stop offset="0%" stopColor="#f0f9ff" />
                <stop offset="100%" stopColor="#e0f2fe" />
              </radialGradient>
            </defs>
            <rect width="350" height="350" fill="url(#bgGradient)" rx="8" />
            
            {/* 坐标轴 */}
            <line x1="175" y1="30" x2="175" y2="320" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="30" y1="175" x2="320" y2="175" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />
            
            {/* 数据点 */}
            {circleData.map((d, i) => {
              const cx = 175 + d.x * 80;
              const cy = 175 - d.y * 80;
              return (
                <motion.circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="3"
                  fill={d.label === 1 ? '#ef4444' : '#3b82f6'}
                  opacity="0.7"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.005 }}
                />
              );
            })}
            
            <text x="175" y="340" textAnchor="middle" className="text-xs fill-slate-600">
              Feature 1
            </text>
            <text x="15" y="180" textAnchor="middle" className="text-xs fill-slate-600" transform="rotate(-90 15 180)">
              Feature 2
            </text>
          </svg>
          
          <div className="mt-4 flex items-center justify-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <span>内圈（类别0）</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <span>外圈（类别1）</span>
            </div>
          </div>
        </div>

        {/* PCA vs KPCA切换对比 */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-bold text-purple-800">
              {showKPCA ? 'KPCA投影（有效）' : 'PCA投影（无效）'}
            </h4>
            <button
              onClick={() => setShowKPCA(!showKPCA)}
              className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all"
            >
              {showKPCA ? '← PCA' : 'KPCA →'}
            </button>
          </div>
          
          <svg width="100%" height="350" viewBox="0 0 350 350">
            <rect width="350" height="350" fill="#faf5ff" rx="8" />
            
            <line x1="30" y1="175" x2="320" y2="175" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="175" y1="30" x2="175" y2="320" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />
            
            {/* 投影结果 */}
            {(showKPCA ? kpcaProjection : pcaProjection).map((d, i) => {
              const cx = 175 + d.projected * 80;
              const cy = 175 + (Math.random() - 0.5) * 20;
              
              return (
                <motion.circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="3"
                  fill={d.label === 1 ? '#ef4444' : '#3b82f6'}
                  opacity="0.7"
                  initial={{ cx: 175, opacity: 0 }}
                  animate={{ cx, cy, opacity: 0.7 }}
                  transition={{ duration: 0.5 }}
                />
              );
            })}
            
            <text x="175" y="340" textAnchor="middle" className="text-xs fill-slate-600 font-semibold">
              {showKPCA ? '第一主成分（核空间）' : '第一主成分'}
            </text>
          </svg>
          
          <div className="mt-4 p-3 bg-white rounded-lg border border-purple-200">
            <p className="text-xs text-slate-700">
              {showKPCA ? (
                <>
                  <strong className="text-green-700">✅ KPCA成功：</strong>
                  通过高斯核将数据映射到高维空间，内外圈被清晰分离在第一主成分上。
                </>
              ) : (
                <>
                  <strong className="text-red-700">❌ PCA失败：</strong>
                  线性投影无法分离两个同心圆，所有点混在一起，方差解释能力极差。
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-4 border-2 border-red-200">
          <div className="text-sm font-semibold text-red-700 mb-2">❌ PCA的问题</div>
          <ul className="text-xs text-slate-700 space-y-1">
            <li>• 假设：数据服从线性结构</li>
            <li>• 方法：在原始空间找最大方差方向</li>
            <li>• 局限：无法处理非线性关系</li>
            <li>• 结果：环形数据投影后完全混叠</li>
          </ul>
        </div>

        <div className="bg-white rounded-lg p-4 border-2 border-green-200">
          <div className="text-sm font-semibold text-green-700 mb-2">✅ KPCA的优势</div>
          <ul className="text-xs text-slate-700 space-y-1">
            <li>• 核技巧：φ(x) 映射到高维空间</li>
            <li>• 方法：在核空间进行PCA</li>
            <li>• 灵活：多项式核、高斯核、Sigmoid核</li>
            <li>• 结果：非线性数据在核空间线性可分</li>
          </ul>
        </div>
      </div>

      <div className="mt-6 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
        <p className="text-sm text-indigo-900">
          <strong>💡 核心思想：</strong>
          KPCA不直接在原始空间计算，而是通过核函数K(xᵢ, xⱼ)隐式地在高维空间完成内积运算。
          这样既避免了显式映射φ(x)的高计算成本，又能处理复杂的非线性结构。
        </p>
      </div>
    </div>
  );
};

export default KPCAIntroduction;
