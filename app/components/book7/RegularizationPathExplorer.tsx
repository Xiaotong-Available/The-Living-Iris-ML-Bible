'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RegularizationPathExplorer() {
  const [lambda, setLambda] = useState(0.5);
  const [pathType, setPathType] = useState<'ridge' | 'lasso'>('ridge');

  // 生成岭回归路径
  const generateRidgePath = () => {
    const points: { x: number; y: number }[] = [];
    const olsX = 2.5;
    const olsY = 1.8;
    
    for (let l = 0; l <= 5; l += 0.1) {
      const shrinkFactor = 1 / (1 + l);
      points.push({
        x: olsX * shrinkFactor,
        y: olsY * shrinkFactor
      });
    }
    return points;
  };

  // 生成套索路径
  const generateLassoPath = () => {
    const points: { x: number; y: number }[] = [];
    const olsX = 2.5;
    const olsY = 1.8;
    
    // 第一段：向y轴移动
    for (let l = 0; l <= 2; l += 0.1) {
      const progress = l / 2;
      points.push({
        x: olsX * (1 - progress * 0.9),
        y: olsY + progress * 0.3
      });
    }
    
    // 第二段：沿y轴向原点
    for (let l = 2; l <= 5; l += 0.1) {
      const progress = (l - 2) / 3;
      points.push({
        x: olsX * 0.1 * (1 - progress),
        y: (olsY + 0.3) * (1 - progress)
      });
    }
    
    return points;
  };

  const ridgePath = generateRidgePath();
  const lassoPath = generateLassoPath();

  // 根据lambda找到当前位置
  const getCurrentPosition = () => {
    const path = pathType === 'ridge' ? ridgePath : lassoPath;
    const index = Math.min(Math.floor(lambda * 10), path.length - 1);
    return path[index];
  };

  const currentPos = getCurrentPosition();

  return (
    <div className="space-y-6">
      {/* 路径类型选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setPathType('ridge')}
            className={`p-3 rounded-lg border-2 transition-all ${
              pathType === 'ridge'
                ? 'bg-gradient-to-br from-green-100 to-teal-100 border-green-400 shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-2xl mb-1">⭕</div>
            <div className={`text-sm font-semibold mb-1 ${pathType === 'ridge' ? 'text-green-900' : 'text-gray-700'}`}>
              岭回归路径
            </div>
            <div className="text-xs text-gray-500">平滑收缩到原点</div>
          </button>
          
          <button
            onClick={() => setPathType('lasso')}
            className={`p-3 rounded-lg border-2 transition-all ${
              pathType === 'lasso'
                ? 'bg-gradient-to-br from-purple-100 to-pink-100 border-purple-400 shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-2xl mb-1">◇</div>
            <div className={`text-sm font-semibold mb-1 ${pathType === 'lasso' ? 'text-purple-900' : 'text-gray-700'}`}>
              套索回归路径
            </div>
            <div className="text-xs text-gray-500">沿轴快速归零</div>
          </button>
        </div>
      </div>

      {/* λ参数控制 */}
      <div className={`rounded-xl p-4 border-2 ${
        pathType === 'ridge' 
          ? 'bg-gradient-to-r from-green-50 to-teal-50 border-green-200' 
          : 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200'
      }`}>
        <label className={`text-sm font-semibold mb-2 block ${
          pathType === 'ridge' ? 'text-green-900' : 'text-purple-900'
        }`}>
          正则化强度 λ = {lambda.toFixed(2)}
        </label>
        <input
          type="range"
          min="0"
          max="5"
          step="0.1"
          value={lambda}
          onChange={(e) => setLambda(parseFloat(e.target.value))}
          className="w-full"
        />
        <div className={`flex justify-between text-xs mt-1 ${
          pathType === 'ridge' ? 'text-green-700' : 'text-purple-700'
        }`}>
          <span>0 (OLS)</span>
          <span>2.5</span>
          <span>5 (强收缩)</span>
        </div>
      </div>

      {/* 主可视化区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathType}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        >
          <h4 className="text-xl font-bold text-slate-900 mb-4">
            {pathType === 'ridge' ? '岭回归' : '套索回归'}：参数随λ变化的路径
          </h4>
          
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <svg width="600" height="500" viewBox="0 0 600 500">
              {/* 坐标轴 */}
              <line x1="80" y1="420" x2="550" y2="420" stroke="#64748b" strokeWidth="2" />
              <line x1="80" y1="50" x2="80" y2="420" stroke="#64748b" strokeWidth="2" />
              <text x="540" y="440" fontSize="14" fill="#64748b" fontWeight="bold">θ₁</text>
              <text x="60" y="60" fontSize="14" fill="#64748b" fontWeight="bold">θ₀</text>

              {/* 原点标注 */}
              <circle cx="80" cy="420" r="5" fill="#64748b" />
              <text x="90" y="435" fontSize="12" fill="#64748b">(0, 0)</text>

              {/* OLS解 */}
              <circle cx={80 + 2.5 * 100} cy={420 - 1.8 * 100} r="6" fill="#ef4444" />
              <text x={80 + 2.5 * 100 + 10} y={420 - 1.8 * 100 + 5} fontSize="12" fill="#ef4444" fontWeight="bold">
                OLS解
              </text>

              {/* 路径轨迹 */}
              {pathType === 'ridge' ? (
                <>
                  {/* 岭回归路径：平滑曲线 */}
                  <motion.path
                    d={ridgePath.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${80 + p.x * 100} ${420 - p.y * 100}`
                    ).join(' ')}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1 }}
                  />
                  
                  {/* 路径上的采样点 */}
                  {ridgePath.filter((_, i) => i % 10 === 0).map((p, i) => (
                    <circle
                      key={i}
                      cx={80 + p.x * 100}
                      cy={420 - p.y * 100}
                      r="3"
                      fill="#059669"
                      opacity="0.5"
                    />
                  ))}
                </>
              ) : (
                <>
                  {/* 套索路径：两段式 */}
                  <motion.path
                    d={lassoPath.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${80 + p.x * 100} ${420 - p.y * 100}`
                    ).join(' ')}
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="3"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1 }}
                  />
                  
                  {/* 路径上的采样点 */}
                  {lassoPath.filter((_, i) => i % 10 === 0).map((p, i) => (
                    <circle
                      key={i}
                      cx={80 + p.x * 100}
                      cy={420 - p.y * 100}
                      r="3"
                      fill="#7c3aed"
                      opacity="0.5"
                    />
                  ))}
                  
                  {/* y轴标注 */}
                  <line x1="80" y1="50" x2="80" y2="420" stroke="#a855f7" strokeWidth="1" strokeDasharray="2" opacity="0.3" />
                  <text x="90" y="240" fontSize="11" fill="#a855f7">θ₁=0轴</text>
                </>
              )}

              {/* 当前位置（动画） */}
              <motion.g
                animate={{
                  cx: 80 + currentPos.x * 100,
                  cy: 420 - currentPos.y * 100
                }}
                transition={{ duration: 0.3 }}
              >
                <circle
                  cx={80 + currentPos.x * 100}
                  cy={420 - currentPos.y * 100}
                  r="8"
                  fill={pathType === 'ridge' ? '#10b981' : '#a855f7'}
                  stroke="white"
                  strokeWidth="2"
                />
                <circle
                  cx={80 + currentPos.x * 100}
                  cy={420 - currentPos.y * 100}
                  r="12"
                  fill="none"
                  stroke={pathType === 'ridge' ? '#10b981' : '#a855f7'}
                  strokeWidth="2"
                  opacity="0.3"
                />
              </motion.g>

              {/* λ增大方向箭头 */}
              <g transform={`translate(${80 + 1.2 * 100}, ${420 - 0.9 * 100})`}>
                <text x="0" y="-10" fontSize="12" fill="#64748b" fontWeight="bold">λ increases →</text>
                <path d="M 0 0 L 60 0 L 55 -5 M 60 0 L 55 5" stroke="#64748b" strokeWidth="2" fill="none" />
              </g>

              {/* 参数值标注 */}
              <g transform="translate(400, 80)">
                <rect x="0" y="0" width="160" height="80" fill="white" stroke="#cbd5e1" strokeWidth="1" rx="5" />
                <text x="10" y="20" fontSize="12" fill="#64748b" fontWeight="bold">当前参数值：</text>
                <text x="10" y="40" fontSize="11" fill={pathType === 'ridge' ? '#059669' : '#7c3aed'}>
                  λ = {lambda.toFixed(2)}
                </text>
                <text x="10" y="55" fontSize="11" fill={pathType === 'ridge' ? '#059669' : '#7c3aed'}>
                  θ₀ ≈ {currentPos.y.toFixed(2)}
                </text>
                <text x="10" y="70" fontSize="11" fill={pathType === 'ridge' ? '#059669' : '#7c3aed'}>
                  θ₁ ≈ {currentPos.x.toFixed(2)}
                </text>
              </g>
            </svg>

            <div className={`mt-4 rounded-lg p-3 border ${
              pathType === 'ridge' 
                ? 'bg-green-50 border-green-200' 
                : 'bg-purple-50 border-purple-200'
            }`}>
              <div className={`text-sm ${
                pathType === 'ridge' ? 'text-green-900' : 'text-purple-900'
              }`}>
                {pathType === 'ridge' ? (
                  <>
                    <strong>岭回归路径特征：</strong>
                    <br />
                    • <strong>起点：</strong>OLS解（λ=0时）
                    <br />
                    • <strong>终点：</strong>原点(0,0)（λ→∞时）
                    <br />
                    • <strong>路径形状：</strong>平滑曲线，从OLS解直接向原点收缩
                    <br />
                    • <strong>系数行为：</strong>两个系数同时收缩，但永远不会精确为0
                    <br />
                    • <strong>贝叶斯解释：</strong>正态先验 → 向先验均值0"收缩"
                  </>
                ) : (
                  <>
                    <strong>套索回归路径特征：</strong>
                    <br />
                    • <strong>起点：</strong>OLS解（λ=0时）
                    <br />
                    • <strong>第一段：</strong>从OLS解沿斜线向θ₁=0轴移动
                    <br />
                    • <strong>第二段：</strong>沿θ₁=0轴向原点移动（θ₁已归零）
                    <br />
                    • <strong>系数行为：</strong>θ₁先归零，然后θ₀收缩
                    <br />
                    • <strong>贝叶斯解释：</strong>拉普拉斯先验 → 尖峰产生稀疏性
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 对比总结 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <h4 className="text-lg font-bold text-indigo-900 mb-3">正则化路径对比</h4>
        
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white rounded-lg p-3 border border-green-200">
            <div className="font-semibold text-green-900 mb-1">岭回归路径</div>
            <div className="text-green-800">
              • 路径：OLS → 原点（直线）
              <br />
              • 收缩：同时收缩，不归零
              <br />
              • 先验：正态分布（光滑）
              <br />
              • 应用：多重共线性、稳定性
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-purple-200">
            <div className="font-semibold text-purple-900 mb-1">套索回归路径</div>
            <div className="text-purple-800">
              • 路径：OLS → 轴 → 原点（折线）
              <br />
              • 收缩：分步归零，产生稀疏
              <br />
              • 先验：拉普拉斯（尖峰）
              <br />
              • 应用：特征选择、稀疏建模
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
