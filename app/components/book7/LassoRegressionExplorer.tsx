'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LassoRegressionExplorer() {
  const [alpha, setAlpha] = useState(0.0001);
  const [viewMode, setViewMode] = useState<'contour' | 'alphaGrid' | 'coeffPath' | 'errorCompare'>('contour');

  const stockNames = ['TSLA', 'WMT', 'MCD', 'USB', 'YUM', 'NFLX', 'JPM', 'PFE', 'F', 'GM', 'COST', 'JNJ'];
  const olsCoef = [0.025, 0.027, 0.144, 0.016, 0.147, 0.097, 0.142, 0.055, -0.007, -0.011, 0.218, 0.241];

  // 套索回归系数（模拟稀疏性）
  const getLassoCoef = (alphaVal: number) => {
    return olsCoef.map(c => {
      const threshold = alphaVal * 40;
      if (Math.abs(c) < threshold) return 0;
      return c * (1 - alphaVal * 8);
    });
  };

  const lassoCoef = getLassoCoef(alpha);
  const numZeroCoef = lassoCoef.filter(c => c === 0).length;

  return (
    <div className="space-y-6">
      {/* 视图模式选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-4 gap-3">
          {[
            { mode: 'contour' as const, label: '图14: 等高线分解', icon: '🎯' },
            { mode: 'alphaGrid' as const, label: '图15: α变化序列', icon: '📊' },
            { mode: 'coeffPath' as const, label: '图16: 系数路径', icon: '📈' },
            { mode: 'errorCompare' as const, label: '图17: 误差对比', icon: '⚖️' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-3 rounded-lg border-2 transition-all text-sm ${
                viewMode === item.mode
                  ? 'bg-gradient-to-br from-purple-100 to-pink-100 border-purple-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-xl mb-1">{item.icon}</div>
              <div className={`text-xs font-semibold ${viewMode === item.mode ? 'text-purple-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* α参数控制 */}
      {(viewMode === 'contour' || viewMode === 'coeffPath') && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200"
        >
          <label className="text-sm font-semibold text-purple-900 mb-2 block">
            正则化强度 α = {alpha.toFixed(6)}
            {numZeroCoef > 0 && <span className="ml-2 text-purple-700">（{numZeroCoef}个系数为0）</span>}
          </label>
          <input
            type="range"
            min="0.00001"
            max="0.01"
            step="0.00001"
            value={Math.log10(alpha) * 10 + 50}
            onChange={(e) => setAlpha(Math.pow(10, (parseFloat(e.target.value) - 50) / 10))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-purple-700 mt-1">
            <span>0.00001</span>
            <span>0.001</span>
            <span>0.01</span>
          </div>
        </motion.div>
      )}

      {/* 主可视化区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        >
          {/* 图14: 等高线分解 */}
          {viewMode === 'contour' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图14. 构造套索回归归化问题参数曲面</h4>
              
              <div className="grid md:grid-cols-3 gap-4">
                {/* OLS损失曲面 */}
                <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
                  <h5 className="text-sm font-bold text-blue-900 mb-2 text-center">OLS损失</h5>
                  <svg width="240" height="240" viewBox="0 0 240 240">
                    {/* 椭圆等高线 */}
                    {[1, 2, 3, 4, 5].map(level => (
                      <ellipse
                        key={level}
                        cx="120"
                        cy="120"
                        rx={30 + level * 15}
                        ry={20 + level * 10}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="2"
                        opacity={0.6}
                        transform="rotate(-30, 120, 120)"
                      />
                    ))}
                    <circle cx="120" cy="120" r="4" fill="#ef4444" />
                    <text x="130" y="125" fontSize="11" fill="#ef4444" fontWeight="bold">OLS解</text>
                    
                    <line x1="20" y1="220" x2="220" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="20" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <text x="205" y="235" fontSize="12" fill="#64748b">b₁</text>
                    <text x="5" y="30" fontSize="12" fill="#64748b">b₂</text>
                  </svg>
                </div>

                {/* L1正则项 */}
                <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                  <h5 className="text-sm font-bold text-purple-900 mb-2 text-center">L1正则项 α||b||₁</h5>
                  <svg width="240" height="240" viewBox="0 0 240 240">
                    {/* 菱形等高线 */}
                    {[1, 2, 3, 4, 5].map(level => (
                      <rect
                        key={level}
                        x={20 - level * 30}
                        y={220 - level * 30}
                        width={level * 60}
                        height={level * 60}
                        fill="none"
                        stroke="#a855f7"
                        strokeWidth="2"
                        opacity={0.6}
                        transform="rotate(45, 20, 220)"
                      />
                    ))}
                    <circle cx="20" cy="220" r="4" fill="#3b82f6" />
                    <text x="30" y="225" fontSize="11" fill="#3b82f6" fontWeight="bold">原点</text>
                    
                    <line x1="20" y1="220" x2="220" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="20" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <text x="205" y="235" fontSize="12" fill="#64748b">b₁</text>
                    <text x="5" y="30" fontSize="12" fill="#64748b">b₂</text>
                  </svg>
                </div>

                {/* 套索回归总目标函数 */}
                <div className="bg-white rounded-lg p-4 border-2 border-orange-200">
                  <h5 className="text-sm font-bold text-orange-900 mb-2 text-center">f(b₁, b₂) = OLS + αL1</h5>
                  <svg width="240" height="240" viewBox="0 0 240 240">
                    {/* 套索回归等高线 */}
                    {[2, 3, 4, 5].map(level => {
                      const shrinkFactor = alpha * 5000;
                      return (
                        <motion.ellipse
                          key={level}
                          cx={120 - shrinkFactor * 1.8}
                          cy={120 + shrinkFactor * 1.0}
                          rx={30 + level * 13}
                          ry={20 + level * 9}
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="2"
                          opacity={0.6}
                          transform={`rotate(-25, ${120 - shrinkFactor * 1.8}, ${120 + shrinkFactor * 1.0})`}
                          animate={{
                            cx: 120 - shrinkFactor * 1.8,
                            cy: 120 + shrinkFactor * 1.0
                          }}
                          transition={{ duration: 0.3 }}
                        />
                      );
                    })}
                    
                    <circle cx="120" cy="120" r="3" fill="#ef4444" opacity="0.5" />
                    <text x="130" y="125" fontSize="10" fill="#ef4444" opacity="0.5">OLS</text>
                    
                    {/* 套索解（可能在轴上） */}
                    <motion.circle
                      r="4"
                      fill="#f59e0b"
                      animate={{
                        cx: alpha > 0.002 ? 20 : 120 - alpha * 5000 * 1.8,
                        cy: alpha > 0.002 ? 220 - (alpha - 0.002) * 50000 : 120 + alpha * 5000
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    {alpha > 0.002 && (
                      <text x="30" y={220 - (alpha - 0.002) * 50000} fontSize="10" fill="#f59e0b" fontWeight="bold">
                        套索解<tspan x="30" dy="12">(b₁=0)</tspan>
                      </text>
                    )}
                    {alpha <= 0.002 && (
                      <text x={130 - alpha * 5000 * 1.8} y={125 + alpha * 5000} fontSize="11" fill="#f59e0b" fontWeight="bold">
                        套索解
                      </text>
                    )}
                    
                    <line x1="20" y1="220" x2="220" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="20" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <text x="205" y="235" fontSize="12" fill="#64748b">b₁</text>
                    <text x="5" y="30" fontSize="12" fill="#64748b">b₂</text>
                  </svg>
                </div>
              </div>

              <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>可视化说明：</strong>
                  <span className="text-blue-600"> 蓝色OLS椭圆</span> + 
                  <span className="text-purple-600"> 紫色L1菱形</span> = 
                  <span className="text-orange-600"> 橙色套索等高线</span>
                  <br />
                  容易发现，<span className="text-orange-600">黄色◇</span>（套索解）位于<span className="text-red-600">红色×</span>（OLS解）和<span className="text-blue-600">蓝色◇</span>（原点）之间；
                  相对OLS线性回归参数<span className="text-red-600">红色×</span>，岭回归参数<span className="text-orange-600">黄色◇</span>，更靠近原点。
                </div>
              </div>
            </div>
          )}

          {/* 图15: α变化序列 */}
          {viewMode === 'alphaGrid' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图15. 不断增大α，套索回归参数位置变化</h4>
              
              <div className="grid grid-cols-3 gap-3">
                {[0.00001, 0.0001, 0.001, 0.00001, 0.0001, 0.001, 0.00001, 0.0001, 0.001].map((alphaVal, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.08 }}
                    className="bg-white rounded-lg p-3 border-2 border-slate-200"
                  >
                    <div className="text-xs font-bold text-center mb-2 text-slate-700">
                      α = {alphaVal.toFixed(5)}
                    </div>
                    <svg width="180" height="180" viewBox="0 0 240 240">
                      {/* 套索回归等高线 */}
                      {[2, 3, 4, 5].map(level => {
                        const shrinkFactor = alphaVal * 5000;
                        return (
                          <ellipse
                            key={level}
                            cx={120 - shrinkFactor * 1.8}
                            cy={120 + shrinkFactor * 1.0}
                            rx={30 + level * 13}
                            ry={20 + level * 9}
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="1.5"
                            opacity={0.5}
                            transform={`rotate(-25, ${120 - shrinkFactor * 1.8}, ${120 + shrinkFactor * 1.0})`}
                          />
                        );
                      })}
                      
                      {/* OLS解（红色） */}
                      <circle cx="120" cy="120" r="3" fill="#ef4444" />
                      
                      {/* 套索解（黄色，可能在轴上） */}
                      <circle
                        cx={alphaVal > 0.0005 ? 20 : 120 - alphaVal * 5000 * 1.8}
                        cy={alphaVal > 0.0005 ? 220 - (alphaVal - 0.0005) * 100000 : 120 + alphaVal * 5000}
                        r="4"
                        fill="#f59e0b"
                      />
                      
                      <line x1="20" y1="220" x2="220" y2="220" stroke="#94a3b8" strokeWidth="1" />
                      <line x1="20" y1="20" x2="20" y2="220" stroke="#94a3b8" strokeWidth="1" />
                    </svg>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>观察：</strong>
                  <span className="text-red-600"> 红色×</span> = OLS解（不变），
                  <span className="text-orange-600"> 橙色×</span> = 套索解（随α增大向轴移动）
                  <br />
                  α足够大时，套索解直接落在坐标轴上（某系数=0），实现特征选择
                </div>
              </div>
            </div>
          )}

          {/* 图16: 系数路径图 */}
          {viewMode === 'coeffPath' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图16. 随着α增大，套索回归系数变化</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <svg width="700" height="350" viewBox="0 0 700 350">
                  {/* 背景网格 */}
                  <defs>
                    <pattern id="grid-lasso" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="700" height="300" fill="url(#grid-lasso)" />
                  
                  {/* 坐标轴 */}
                  <line x1="80" y1="250" x2="650" y2="250" stroke="#475569" strokeWidth="2" />
                  <line x1="80" y1="30" x2="80" y2="250" stroke="#475569" strokeWidth="2" />
                  
                  {/* X轴标签（α，对数刻度） */}
                  {[0.0000001, 0.00001, 0.001, 0.1, 10].map((val, i) => {
                    const x = 80 + (i / 4) * 570;
                    return (
                      <g key={i}>
                        <line x1={x} y1="250" x2={x} y2="255" stroke="#475569" strokeWidth="1.5" />
                        <text x={x} y="275" fontSize="10" fill="#64748b" textAnchor="middle">
                          10^{Math.log10(val).toFixed(0)}
                        </text>
                      </g>
                    );
                  })}
                  <text x="365" y="310" fontSize="14" fill="#475569" textAnchor="middle" fontWeight="bold">
                    α (对数刻度)
                  </text>
                  
                  {/* Y轴标签 */}
                  <text x="40" y="145" fontSize="14" fill="#475569" textAnchor="middle" fontWeight="bold" transform="rotate(-90, 40, 145)">
                    系数值
                  </text>
                  
                  {/* 系数路径曲线（套索：快速归零） */}
                  {stockNames.map((stock, idx) => {
                    const color = `hsl(${idx * 30}, 70%, 50%)`;
                    const olsVal = olsCoef[idx];
                    
                    const points: string[] = [];
                    for (let i = 0; i <= 50; i++) {
                      const logAlpha = -7 + (i / 50) * 8;
                      const a = Math.pow(10, logAlpha);
                      const x = 80 + (i / 50) * 570;
                      
                      // 套索：急速归零
                      const threshold = a * 40;
                      let coef = 0;
                      if (Math.abs(olsVal) > threshold) {
                        coef = olsVal * (1 - a * 8);
                      }
                      
                      const y = 250 - (Math.abs(coef) / 0.3) * 220;
                      points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
                    }
                    
                    return (
                      <g key={stock}>
                        <path
                          d={points.join(' ')}
                          fill="none"
                          stroke={color}
                          strokeWidth="2.5"
                          opacity="0.8"
                        />
                        <text
                          x="660"
                          y={250 - (Math.abs(getLassoCoef(0.1)[idx]) / 0.3) * 220 + 4}
                          fontSize="10"
                          fill={color}
                          fontWeight="bold"
                        >
                          {stock}
                        </text>
                      </g>
                    );
                  })}
                  
                  {/* 当前α位置标记 */}
                  <motion.line
                    x1={80 + ((Math.log10(alpha) + 7) / 8) * 570}
                    y1="30"
                    x2={80 + ((Math.log10(alpha) + 7) / 8) * 570}
                    y2="250"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    strokeDasharray="4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                  />
                </svg>

                <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                  <div className="text-sm text-purple-900">
                    <strong>套索回归系数路径特点：</strong>
                    <br />
                    • α增大，一些特征快速收缩到0，这个过程也是一个<strong>特征选择</strong>的过程
                    <br />
                    • 在套索回归中，<strong>系数越小表示对结果的影响越小</strong>，系数为0表示该特征没有对结果的影响，因此套索回归可以用于特征选择和稀疏性
                    <br />
                    • 因此套索回归可以用于去除没有必要的特征，<strong>产生更为简洁的回归模型</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 图17: 套索vs OLS误差对比 */}
          {viewMode === 'errorCompare' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图17. 和OLS相比，套索回归参数误差</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <svg width="700" height="300" viewBox="0 0 700 300">
                  {/* 背景 */}
                  <rect x="80" y="30" width="570" height="220" fill="#f8fafc" />
                  
                  {/* 坐标轴 */}
                  <line x1="80" y1="250" x2="650" y2="250" stroke="#475569" strokeWidth="2" />
                  <line x1="80" y1="30" x2="80" y2="250" stroke="#475569" strokeWidth="2" />
                  
                  {/* X轴标签（α，对数刻度） */}
                  {[0.0000001, 0.00001, 0.001, 0.1, 10].map((val, i) => {
                    const x = 80 + (i / 4) * 570;
                    return (
                      <g key={i}>
                        <line x1={x} y1="250" x2={x} y2="255" stroke="#475569" strokeWidth="1.5" />
                        <text x={x} y="275" fontSize="11" fill="#64748b" textAnchor="middle">
                          10^{Math.log10(val).toFixed(0)}
                        </text>
                      </g>
                    );
                  })}
                  <text x="365" y="295" fontSize="14" fill="#475569" textAnchor="middle" fontWeight="bold">α</text>
                  
                  {/* Y轴标签 */}
                  <text x="40" y="145" fontSize="14" fill="#475569" textAnchor="middle" fontWeight="bold" transform="rotate(-90, 40, 145)">
                    系数误差
                  </text>
                  
                  {/* 误差曲线（S型） */}
                  <path
                    d={(() => {
                      const points: string[] = [];
                      for (let i = 0; i <= 100; i++) {
                        const logAlpha = -7 + (i / 100) * 8;
                        const x = 80 + (i / 100) * 570;
                        const errorVal = 0.014 / (1 + Math.exp(-1.8 * (logAlpha + 2)));
                        const y = 250 - errorVal * 14000;
                        points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
                      }
                      return points.join(' ');
                    })()}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3"
                  />
                  
                  {/* 填充区域 */}
                  <path
                    d={(() => {
                      const points: string[] = ['M 80 250'];
                      for (let i = 0; i <= 100; i++) {
                        const logAlpha = -7 + (i / 100) * 8;
                        const x = 80 + (i / 100) * 570;
                        const errorVal = 0.014 / (1 + Math.exp(-1.8 * (logAlpha + 2)));
                        const y = 250 - errorVal * 14000;
                        points.push(`L ${x} ${y}`);
                      }
                      points.push('L 650 250 Z');
                      return points.join(' ');
                    })()}
                    fill="#3b82f6"
                    opacity="0.2"
                  />
                </svg>

                <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <div className="text-sm text-blue-900">
                    <strong>趋势：</strong>α越大，套索回归系数和OLS系数的差距越大（更多系数被压缩为0）
                    <br />
                    <strong>与岭回归对比：</strong>套索回归的误差增长更陡峭，因为系数直接归零而非渐进收缩
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 底部总结 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
        <h4 className="text-lg font-bold text-purple-900 mb-3">🎯 套索回归核心要点</h4>
        
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white rounded-lg p-3 border border-purple-200">
            <div className="font-semibold text-purple-900 mb-1">✅ 稀疏性优势</div>
            <div className="text-purple-800">
              • α增大时，部分系数直接=0
              <br />
              • 自动特征选择，淘汰无关特征
              <br />
              • 产生简洁、可解释的模型
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-purple-200">
            <div className="font-semibold text-purple-900 mb-1">📐 几何原理</div>
            <div className="text-purple-800">
              • L1约束为菱形（有尖点）
              <br />
              • OLS等高线易在尖点相切
              <br />
              • 尖点在坐标轴 → 某系数=0
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
