'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LDAvsQDAComparison() {
  const [currentView, setCurrentView] = useState<'projection' | 'comparison'>('projection');
  const [projectionAngle, setProjectionAngle] = useState(45);
  const [showFormula, setShowFormula] = useState(false);

  // 模拟数据点
  const generateClassData = (centerX: number, centerY: number, count: number, spread: number, color: string) => {
    return Array.from({ length: count }, (_, i) => ({
      x: centerX + (Math.random() - 0.5) * spread,
      y: centerY + (Math.random() - 0.5) * spread,
      color
    }));
  };

  const class1Data = generateClassData(-1.5, 1, 15, 2, '#ef4444');
  const class2Data = generateClassData(1.5, -1, 15, 2, '#3b82f6');

  // 投影方向向量
  const angleRad = (projectionAngle * Math.PI) / 180;
  const wX = Math.cos(angleRad);
  const wY = Math.sin(angleRad);

  // 计算投影点
  const projectPoint = (x: number, y: number) => {
    const projection = x * wX + y * wY;
    return {
      projX: projection * wX,
      projY: projection * wY,
      scalar: projection
    };
  };

  // 计算投影后的统计量
  const class1Projections = class1Data.map(p => projectPoint(p.x, p.y).scalar);
  const class2Projections = class2Data.map(p => projectPoint(p.x, p.y).scalar);
  
  const mean1 = class1Projections.reduce((a, b) => a + b, 0) / class1Projections.length;
  const mean2 = class2Projections.reduce((a, b) => a + b, 0) / class2Projections.length;
  
  const var1 = class1Projections.reduce((sum, x) => sum + Math.pow(x - mean1, 2), 0) / class1Projections.length;
  const var2 = class2Projections.reduce((sum, x) => sum + Math.pow(x - mean2, 2), 0) / class2Projections.length;
  
  const betweenClassVar = Math.pow(mean1 - mean2, 2);
  const withinClassVar = var1 + var2;
  const fisherRatio = betweenClassVar / (withinClassVar + 0.0001);

  // 坐标转换
  const toSVG = (x: number, y: number, width: number, height: number) => {
    const scale = 60;
    return {
      x: width / 2 + x * scale,
      y: height / 2 - y * scale
    };
  };

  return (
    <div className="space-y-6">
      {/* 视图切换 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex gap-4">
          <button
            onClick={() => setCurrentView('projection')}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
              currentView === 'projection'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            📊 投影原理（图17）
          </button>
          <button
            onClick={() => setCurrentView('comparison')}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
              currentView === 'comparison'
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🔄 LDA vs QDA 对比（图18-19）
          </button>
        </div>
      </div>

      {/* 投影原理视图 */}
      {currentView === 'projection' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* 投影角度控制 */}
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <div className="mb-4">
              <label className="text-sm font-semibold text-slate-700 mb-2 block">
                投影方向 w 的角度：{projectionAngle}° (Fisher比率：{fisherRatio.toFixed(3)})
              </label>
              <input
                type="range"
                min="0"
                max="180"
                step="5"
                value={projectionAngle}
                onChange={(e) => setProjectionAngle(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-slate-600 mt-2">
                💡 拖动调节投影方向，观察Fisher比率变化。最佳角度使类间距离最大、类内方差最小。
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFormula(!showFormula)}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
              >
                {showFormula ? '隐藏公式' : '显示公式推导'}
              </button>
              <div className="text-xs text-slate-600">
                类间距离：{Math.abs(mean1 - mean2).toFixed(3)} | 
                类内方差：σ₁²={var1.toFixed(3)}, σ₂²={var2.toFixed(3)}
              </div>
            </div>
          </div>

          {/* 公式推导 */}
          <AnimatePresence>
            {showFormula && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border-2 border-purple-200"
              >
                <h5 className="text-lg font-bold text-purple-900 mb-4">LDA目标函数推导</h5>
                
                <div className="space-y-4 text-sm">
                  <div className="bg-white rounded-lg p-4 border border-purple-200">
                    <div className="font-semibold text-purple-900 mb-2">步骤1：投影变换</div>
                    <div className="font-mono text-slate-800 mb-2">μ₁_w = wᵀμ₁,  μ₂_w = wᵀμ₂</div>
                    <div className="text-slate-700">将原始均值向量μ₁和μ₂投影到方向w上</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-purple-200">
                    <div className="font-semibold text-purple-900 mb-2">步骤2：投影后方差</div>
                    <div className="font-mono text-slate-800 mb-2">σ₁²_w = wᵀΣ₁w,  σ₂²_w = wᵀΣ₂w</div>
                    <div className="text-slate-700">计算投影后每类的方差</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-purple-200">
                    <div className="font-semibold text-purple-900 mb-2">步骤3：Fisher判别准则（公式30）</div>
                    <div className="font-mono text-slate-800 mb-2 text-center bg-amber-50 p-3 rounded">
                      arg max_w (μ₁_w - μ₂_w)² / (σ₁²_w + σ₂²_w)
                    </div>
                    <div className="text-slate-700">
                      目标：最大化类间距离的平方，最小化类内方差之和
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-purple-200">
                    <div className="font-semibold text-purple-900 mb-2">步骤4：代入展开（公式31）</div>
                    <div className="font-mono text-xs text-slate-800 mb-2 text-center bg-amber-50 p-3 rounded">
                      arg max_w [wᵀ(μ₁-μ₂)(μ₁-μ₂)ᵀw] / [wᵀ(Σ₁+Σ₂)w]
                    </div>
                    <div className="text-slate-700">
                      分子：类间散度矩阵 | 分母：类内散度矩阵
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-green-200">
                    <div className="font-semibold text-green-900 mb-2">✨ 关键洞察</div>
                    <div className="text-slate-700 space-y-1">
                      <div>• LDA找到一个投影方向w，使得投影后的类间距离最大</div>
                      <div>• 同时最小化类内的方差，保证类内数据紧凑</div>
                      <div>• 这是一个广义特征值问题的解</div>
                      <div>• 决策边界：wᵀx + b = 0（线性）</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 投影可视化 */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* 左侧：2D原始空间 */}
            <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
              <h5 className="text-lg font-bold text-blue-900 mb-4">2D原始空间 + 投影方向</h5>
              <svg width="400" height="400" viewBox="0 0 400 400">
                {/* 坐标轴 */}
                <line x1="20" y1="200" x2="380" y2="200" stroke="#cbd5e1" strokeWidth="2" />
                <line x1="200" y1="20" x2="200" y2="380" stroke="#cbd5e1" strokeWidth="2" />

                {/* 投影方向线 */}
                <line
                  x1="200"
                  y1="200"
                  x2={200 + wX * 150}
                  y2={200 - wY * 150}
                  stroke="#10b981"
                  strokeWidth="3"
                  markerEnd="url(#arrow-w)"
                />
                <defs>
                  <marker id="arrow-w" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                  </marker>
                </defs>
                <text x={200 + wX * 160} y={200 - wY * 160} fontSize="14" fill="#10b981" fontWeight="bold">w</text>

                {/* 原始数据点 */}
                {class1Data.map((point, idx) => {
                  const svg = toSVG(point.x, point.y, 400, 400);
                  return (
                    <circle
                      key={`c1-${idx}`}
                      cx={svg.x}
                      cy={svg.y}
                      r="4"
                      fill={point.color}
                      opacity="0.7"
                    />
                  );
                })}
                {class2Data.map((point, idx) => {
                  const svg = toSVG(point.x, point.y, 400, 400);
                  return (
                    <circle
                      key={`c2-${idx}`}
                      cx={svg.x}
                      cy={svg.y}
                      r="4"
                      fill={point.color}
                      opacity="0.7"
                    />
                  );
                })}

                {/* 投影点（在w方向上） */}
                {class1Data.map((point, idx) => {
                  const proj = projectPoint(point.x, point.y);
                  const svg = toSVG(proj.projX, proj.projY, 400, 400);
                  const origSvg = toSVG(point.x, point.y, 400, 400);
                  return (
                    <g key={`proj1-${idx}`}>
                      <line x1={origSvg.x} y1={origSvg.y} x2={svg.x} y2={svg.y} stroke={point.color} strokeWidth="1" strokeDasharray="2,2" opacity="0.3" />
                      <circle cx={svg.x} cy={svg.y} r="3" fill={point.color} stroke="white" strokeWidth="1" />
                    </g>
                  );
                })}
                {class2Data.map((point, idx) => {
                  const proj = projectPoint(point.x, point.y);
                  const svg = toSVG(proj.projX, proj.projY, 400, 400);
                  const origSvg = toSVG(point.x, point.y, 400, 400);
                  return (
                    <g key={`proj2-${idx}`}>
                      <line x1={origSvg.x} y1={origSvg.y} x2={svg.x} y2={svg.y} stroke={point.color} strokeWidth="1" strokeDasharray="2,2" opacity="0.3" />
                      <circle cx={svg.x} cy={svg.y} r="3" fill={point.color} stroke="white" strokeWidth="1" />
                    </g>
                  );
                })}

                <text x="385" y="205" fontSize="12" fill="#64748b" fontWeight="bold">x₁</text>
                <text x="205" y="15" fontSize="12" fill="#64748b" fontWeight="bold">x₂</text>
              </svg>
            </div>

            {/* 右侧：1D投影空间 */}
            <div className="bg-white rounded-xl p-6 border-2 border-green-200">
              <h5 className="text-lg font-bold text-green-900 mb-4">1D投影空间（w方向）</h5>
              <svg width="400" height="400" viewBox="0 0 400 400">
                {/* 投影轴 */}
                <line x1="50" y1="200" x2="350" y2="200" stroke="#10b981" strokeWidth="3" />
                <text x="360" y="205" fontSize="12" fill="#10b981" fontWeight="bold">w方向</text>

                {/* 投影点分布（堆叠显示） */}
                {class1Projections.map((scalar, idx) => {
                  const x = 200 + scalar * 60;
                  const y = 180 - (idx % 8) * 8;
                  return (
                    <circle
                      key={`proj1-${idx}`}
                      cx={x}
                      cy={y}
                      r="4"
                      fill="#ef4444"
                      opacity="0.7"
                    />
                  );
                })}
                {class2Projections.map((scalar, idx) => {
                  const x = 200 + scalar * 60;
                  const y = 220 + (idx % 8) * 8;
                  return (
                    <circle
                      key={`proj2-${idx}`}
                      cx={x}
                      cy={y}
                      r="4"
                      fill="#3b82f6"
                      opacity="0.7"
                    />
                  );
                })}

                {/* 类均值标记 */}
                <line x1={200 + mean1 * 60} y1="150" x2={200 + mean1 * 60} y2="250" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,4" />
                <text x={200 + mean1 * 60} y="140" fontSize="12" fill="#ef4444" textAnchor="middle" fontWeight="bold">μ₁_w</text>
                
                <line x1={200 + mean2 * 60} y1="150" x2={200 + mean2 * 60} y2="250" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,4" />
                <text x={200 + mean2 * 60} y="270" fontSize="12" fill="#3b82f6" textAnchor="middle" fontWeight="bold">μ₂_w</text>

                {/* 类间距离标注 */}
                <line
                  x1={200 + mean1 * 60}
                  y1="300"
                  x2={200 + mean2 * 60}
                  y2="300"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  markerStart="url(#arrow-left)"
                  markerEnd="url(#arrow-right)"
                />
                <defs>
                  <marker id="arrow-left" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
                    <polygon points="8 0, 8 8, 0 4" fill="#f59e0b" />
                  </marker>
                  <marker id="arrow-right" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#f59e0b" />
                  </marker>
                </defs>
                <text x={200 + (mean1 + mean2) / 2 * 60} y="320" fontSize="11" fill="#f59e0b" textAnchor="middle" fontWeight="bold">
                  |μ₁_w - μ₂_w| = {Math.abs(mean1 - mean2).toFixed(2)}
                </text>

                {/* 统计信息 */}
                <text x="200" y="50" fontSize="12" fill="#64748b" textAnchor="middle">
                  Fisher比率 = {fisherRatio.toFixed(3)}
                </text>
                <text x="200" y="70" fontSize="10" fill="#64748b" textAnchor="middle">
                  类间距离²/(σ₁²+σ₂²) = {betweenClassVar.toFixed(2)}/{withinClassVar.toFixed(2)}
                </text>
              </svg>
            </div>
          </div>

          {/* 说明卡片 */}
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-4 border-2 border-blue-200">
            <div className="text-sm text-blue-900 space-y-2">
              <p><strong>🎯 LDA投影原理：</strong></p>
              <div className="grid md:grid-cols-3 gap-3 text-xs">
                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold text-blue-900 mb-1">投影降维</div>
                  <div className="text-slate-700">
                    从2D投影到1D（w方向）<br/>
                    保留最大类间差异信息<br/>
                    虚线：投影过程<br/>
                    实心点：投影后位置
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold text-blue-900 mb-1">Fisher准则</div>
                  <div className="text-slate-700">
                    最大化：类间距离平方<br/>
                    最小化：类内方差之和<br/>
                    比率越大，分类效果越好<br/>
                    最优w使比率最大
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold text-blue-900 mb-1">决策边界</div>
                  <div className="text-slate-700">
                    投影后在1D上找阈值<br/>
                    wᵀx + b = 0<br/>
                    在2D空间为直线<br/>
                    垂直于w方向
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* LDA vs QDA 对比视图 */}
      {currentView === 'comparison' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h5 className="text-lg font-bold text-slate-800 mb-4">LDA vs QDA 决策边界对比（鸢尾花数据集示例）</h5>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* LDA决策边界 */}
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
                <h6 className="text-md font-bold text-blue-900 mb-3">LDA：线性决策边界（图18）</h6>
                <div className="bg-white rounded-lg p-4 mb-3">
                  <div className="text-sm text-slate-700 space-y-2">
                    <div><strong>假设：</strong>Σ₁ = Σ₂ = Σ（完全一致）</div>
                    <div><strong>边界：</strong>直线（平行或相交）</div>
                    <div><strong>优点：</strong>简单、稳定、计算快</div>
                    <div><strong>适用：</strong>类别方差相似的情况</div>
                    <div><strong>sklearn：</strong>LinearDiscriminantAnalysis</div>
                  </div>
                </div>
                <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 text-sm">
                  <div className="text-center">
                    <div className="mb-2">📊 LDA决策边界示意</div>
                    <div className="text-xs">三类鸢尾花数据</div>
                    <div className="text-xs">决策边界为直线</div>
                    <div className="text-xs mt-2">（参考书中图18）</div>
                  </div>
                </div>
              </div>

              {/* QDA决策边界 */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-200">
                <h6 className="text-md font-bold text-purple-900 mb-3">QDA：二次决策边界（图19）</h6>
                <div className="bg-white rounded-lg p-4 mb-3">
                  <div className="text-sm text-slate-700 space-y-2">
                    <div><strong>假设：</strong>Σ₁ ≠ Σ₂（各类不同）</div>
                    <div><strong>边界：</strong>二次曲线（椭圆、双曲线等）</div>
                    <div><strong>优点：</strong>灵活、拟合复杂边界</div>
                    <div><strong>适用：</strong>类别方差差异较大</div>
                    <div><strong>sklearn：</strong>QuadraticDiscriminantAnalysis</div>
                  </div>
                </div>
                <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 text-sm">
                  <div className="text-center">
                    <div className="mb-2">📈 QDA决策边界示意</div>
                    <div className="text-xs">三类鸢尾花数据</div>
                    <div className="text-xs">决策边界为曲线</div>
                    <div className="text-xs mt-2">（参考书中图19）</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 对比总结表格 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h5 className="text-lg font-bold text-slate-800 mb-4">LDA vs QDA 完整对比</h5>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3 text-left font-semibold text-slate-700">特征</th>
                    <th className="p-3 text-left font-semibold text-blue-700">LDA（线性判别分析）</th>
                    <th className="p-3 text-left font-semibold text-purple-700">QDA（二次判别分析）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-3 font-semibold">协方差矩阵</td>
                    <td className="p-3">Σ₁ = Σ₂ = Σ（共享）</td>
                    <td className="p-3">Σ₁ ≠ Σ₂（各类独立）</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="p-3 font-semibold">决策边界</td>
                    <td className="p-3">线性（直线、平面）</td>
                    <td className="p-3">二次曲线（椭圆、双曲线等）</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-semibold">参数数量</td>
                    <td className="p-3">较少（共享Σ）</td>
                    <td className="p-3">较多（每类独立Σ）</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="p-3 font-semibold">模型复杂度</td>
                    <td className="p-3">简单</td>
                    <td className="p-3">复杂</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-semibold">计算效率</td>
                    <td className="p-3">高</td>
                    <td className="p-3">中等</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="p-3 font-semibold">过拟合风险</td>
                    <td className="p-3">低</td>
                    <td className="p-3">较高（样本少时）</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-semibold">适用场景</td>
                    <td className="p-3">类别方差相似</td>
                    <td className="p-3">类别方差差异大</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="p-3 font-semibold">sklearn函数</td>
                    <td className="p-3 font-mono text-xs">LinearDiscriminantAnalysis</td>
                    <td className="p-3 font-mono text-xs">QuadraticDiscriminantAnalysis</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 选择建议 */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
            <h5 className="text-md font-bold text-amber-900 mb-3">📌 模型选择建议</h5>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-blue-900 mb-2">✓ 选择LDA的情况：</div>
                <div className="text-slate-700 space-y-1 text-xs">
                  <div>• 样本量较小（避免过拟合）</div>
                  <div>• 各类协方差矩阵相似</div>
                  <div>• 需要模型简单、可解释</div>
                  <div>• 计算资源有限</div>
                  <div>• 线性边界已足够</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-purple-900 mb-2">✓ 选择QDA的情况：</div>
                <div className="text-slate-700 space-y-1 text-xs">
                  <div>• 样本量充足</div>
                  <div>• 各类协方差矩阵明显不同</div>
                  <div>• 数据分布复杂</div>
                  <div>• 需要更灵活的边界</div>
                  <div>• 性能优先于可解释性</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
