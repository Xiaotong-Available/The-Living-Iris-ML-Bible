'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RidgeRegressionExplorer() {
  const [alpha, setAlpha] = useState(1.0);
  const [viewMode, setViewMode] = useState<'contour' | 'alphaGrid' | 'coeffPath' | 'errorCompare' | 'polynomial'>('contour');
  const [polynomialDegree, setPolynomialDegree] = useState(8);

  // 生成数据点（模拟非线性数据）
  const generateData = (numPoints: number = 40) => {
    const data: { x: number; y: number }[] = [];
    for (let i = 0; i < numPoints; i++) {
      const x = (i / numPoints) * 4;
      const y = Math.sin(x * 1.5) + Math.random() * 0.3 - 0.15;
      data.push({ x, y });
    }
    return data;
  };

  // 多项式拟合（简化版）
  const polynomialFit = (data: { x: number; y: number }[], degree: number, alphaVal: number) => {
    const points: { x: number; y: number }[] = [];
    for (let x = 0; x <= 4; x += 0.05) {
      let y = 0;
      // 简化的多项式计算，模拟岭回归效果
      const shrinkage = 1 / (1 + alphaVal * 0.1);
      for (let d = 0; d <= degree; d++) {
        const coef = (Math.sin(d * 0.5) * shrinkage * (degree - d + 1)) / (degree + 1);
        y += coef * Math.pow(x - 2, d);
      }
      // 添加基础趋势
      y += Math.sin(x * 1.5) * shrinkage;
      points.push({ x, y });
    }
    return points;
  };

  const data = generateData();

  return (
    <div className="space-y-6">
      {/* 视图模式选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-5 gap-2">
          {[
            { mode: 'contour' as const, label: '图5: 等高线分解', icon: '🎯' },
            { mode: 'alphaGrid' as const, label: '图6: α变化序列', icon: '📊' },
            { mode: 'coeffPath' as const, label: '图8: 系数路径', icon: '📈' },
            { mode: 'errorCompare' as const, label: '图9: 误差对比', icon: '⚖️' },
            { mode: 'polynomial' as const, label: '图10: 多项式惩罚', icon: '🌊' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-3 rounded-lg border-2 transition-all text-sm ${
                viewMode === item.mode
                  ? 'bg-gradient-to-br from-green-100 to-emerald-100 border-green-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-xl mb-1">{item.icon}</div>
              <div className={`text-xs font-semibold ${viewMode === item.mode ? 'text-green-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* α参数控制 */}
      {(viewMode === 'contour' || viewMode === 'polynomial') && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200"
        >
          <label className="text-sm font-semibold text-green-900 mb-2 block">
            正则化强度 α = {alpha.toFixed(4)}
          </label>
          <input
            type="range"
            min="0.00001"
            max="100"
            step="0.01"
            value={Math.log10(alpha) * 10 + 50}
            onChange={(e) => setAlpha(Math.pow(10, (parseFloat(e.target.value) - 50) / 10))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-green-700 mt-1">
            <span>0.00001</span>
            <span>0.01</span>
            <span>1.0</span>
            <span>100</span>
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
          {/* 图5: 2D等高线分解 */}
          {viewMode === 'contour' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图5. 岭回归归化问题参数曲面</h4>
              
              <div className="grid md:grid-cols-3 gap-4">
                {/* OLS曲面 */}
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
                    
                    {/* 坐标轴 */}
                    <line x1="20" y1="220" x2="220" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="20" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <text x="205" y="235" fontSize="12" fill="#64748b">b₁</text>
                    <text x="5" y="30" fontSize="12" fill="#64748b">b₂</text>
                  </svg>
                </div>

                {/* L2正则项 */}
                <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                  <h5 className="text-sm font-bold text-green-900 mb-2 text-center">L2正则项 α||b||²</h5>
                  <svg width="240" height="240" viewBox="0 0 240 240">
                    {/* 圆形等高线 */}
                    {[1, 2, 3, 4, 5].map(level => (
                      <circle
                        key={level}
                        cx="20"
                        cy="220"
                        r={level * 30}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2"
                        opacity={0.6}
                      />
                    ))}
                    <circle cx="20" cy="220" r="4" fill="#3b82f6" />
                    <text x="30" y="225" fontSize="11" fill="#3b82f6" fontWeight="bold">原点</text>
                    
                    {/* 坐标轴 */}
                    <line x1="20" y1="220" x2="220" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="20" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <text x="205" y="235" fontSize="12" fill="#64748b">b₁</text>
                    <text x="5" y="30" fontSize="12" fill="#64748b">b₂</text>
                  </svg>
                </div>

                {/* 岭回归总目标函数 */}
                <div className="bg-white rounded-lg p-4 border-2 border-orange-200">
                  <h5 className="text-sm font-bold text-orange-900 mb-2 text-center">f(b₁, b₂) = OLS + αL2</h5>
                  <svg width="240" height="240" viewBox="0 0 240 240">
                    {/* 岭回归等高线（椭圆向原点收缩） */}
                    {[2, 3, 4, 5].map(level => {
                      const shrinkFactor = alpha * 10;
                      return (
                        <motion.ellipse
                          key={level}
                          cx={120 - shrinkFactor * 1.5}
                          cy={120 + shrinkFactor * 0.8}
                          rx={30 + level * 13}
                          ry={20 + level * 9}
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="2"
                          opacity={0.6}
                          transform={`rotate(-25, ${120 - shrinkFactor * 1.5}, ${120 + shrinkFactor * 0.8})`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.6 }}
                          transition={{ duration: 0.5 }}
                        />
                      );
                    })}
                    
                    {/* OLS解 */}
                    <circle cx="120" cy="120" r="3" fill="#ef4444" opacity="0.5" />
                    <text x="130" y="125" fontSize="10" fill="#ef4444" opacity="0.5">OLS</text>
                    
                    {/* 岭解 */}
                    <motion.circle
                      cx={120 - alpha * 15}
                      cy={120 + alpha * 8}
                      r="4"
                      fill="#f59e0b"
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.5, 1] }}
                      transition={{ duration: 0.6 }}
                    />
                    <text x={130 - alpha * 15} y={125 + alpha * 8} fontSize="11" fill="#f59e0b" fontWeight="bold">岭解</text>
                    
                    {/* 坐标轴 */}
                    <line x1="20" y1="220" x2="220" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="20" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <text x="205" y="235" fontSize="12" fill="#64748b">b₁</text>
                    <text x="5" y="30" fontSize="12" fill="#64748b">b₂</text>
                  </svg>
                </div>
              </div>

              <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
                <div className="text-sm text-blue-900">
                  <strong>可视化说明：</strong>
                  <span className="text-blue-600"> 蓝色OLS椭圆</span> + 
                  <span className="text-green-600"> 绿色L2圆</span> = 
                  <span className="text-orange-600"> 橙色岭回归等高线</span>
                  <br />
                  随着α增大，岭解（橙色×）向原点收缩，介于OLS解（红色×）和原点之间
                </div>
              </div>
            </div>
          )}

          {/* 图6: α变化序列（3×3网格） */}
          {viewMode === 'alphaGrid' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图6. 不断增大α，岭回归参数位置变化</h4>
              
              <div className="grid grid-cols-3 gap-3">
                {[0.00001, 0.0001, 0.01, 1.0, 10.0, 100.0, 1000.0, 10000.0, 100000.0].map((alphaVal, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-lg p-3 border-2 border-slate-200"
                  >
                    <div className="text-xs font-bold text-center mb-2 text-slate-700">
                      α = {alphaVal >= 1 ? alphaVal.toFixed(1) : alphaVal.toFixed(5)}
                    </div>
                    <svg width="180" height="180" viewBox="0 0 240 240">
                      {/* 岭回归等高线 */}
                      {[2, 3, 4, 5].map(level => {
                        const shrinkFactor = Math.log10(alphaVal + 1) * 8;
                        return (
                          <ellipse
                            key={level}
                            cx={120 - shrinkFactor * 1.5}
                            cy={120 + shrinkFactor * 0.8}
                            rx={30 + level * 13}
                            ry={20 + level * 9}
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="1.5"
                            opacity={0.5}
                            transform={`rotate(-25, ${120 - shrinkFactor * 1.5}, ${120 + shrinkFactor * 0.8})`}
                          />
                        );
                      })}
                      
                      {/* OLS解（红色） */}
                      <circle cx="120" cy="120" r="3" fill="#ef4444" />
                      
                      {/* 岭解（黄色） */}
                      <circle
                        cx={120 - Math.log10(alphaVal + 1) * 12}
                        cy={120 + Math.log10(alphaVal + 1) * 6.4}
                        r="4"
                        fill="#f59e0b"
                      />
                      
                      {/* 坐标轴 */}
                      <line x1="20" y1="220" x2="220" y2="220" stroke="#94a3b8" strokeWidth="1" />
                      <line x1="20" y1="20" x2="20" y2="220" stroke="#94a3b8" strokeWidth="1" />
                    </svg>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 bg-green-50 rounded-lg p-3 border border-green-200">
                <div className="text-sm text-green-900">
                  <strong>观察：</strong>
                  <span className="text-red-600"> 红色×</span> = OLS解（不变），
                  <span className="text-orange-600"> 橙色×</span> = 岭解（随α增大向原点移动）
                  <br />
                  α越大，岭解越接近原点（系数收缩），但不会完全为0
                </div>
              </div>
            </div>
          )}

          {/* 图8: 系数路径图 */}
          {viewMode === 'coeffPath' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图8. 随着α增大，岭回归系数变化</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <svg width="700" height="350" viewBox="0 0 700 350">
                  {/* 背景网格 */}
                  <defs>
                    <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="700" height="300" fill="url(#grid)" />
                  
                  {/* 坐标轴 */}
                  <line x1="80" y1="250" x2="650" y2="250" stroke="#475569" strokeWidth="2" />
                  <line x1="80" y1="30" x2="80" y2="250" stroke="#475569" strokeWidth="2" />
                  
                  {/* X轴标签（α值，对数刻度） */}
                  {[0.00001, 0.001, 0.1, 10, 1000, 100000].map((val, i) => {
                    const x = 80 + (i / 5) * 570;
                    return (
                      <g key={i}>
                        <line x1={x} y1="250" x2={x} y2="255" stroke="#475569" strokeWidth="1.5" />
                        <text x={x} y="275" fontSize="11" fill="#64748b" textAnchor="middle">
                          {val >= 1 ? val.toFixed(0) : val.toFixed(5)}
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
                  
                  {/* 系数路径曲线（模拟12个变量） */}
                  {[
                    { name: 'TSLA', color: '#ef4444', start: 0.25 },
                    { name: 'WMT', color: '#f97316', start: 0.15 },
                    { name: 'MCD', color: '#f59e0b', start: 0.14 },
                    { name: 'USB', color: '#84cc16', start: 0.10 },
                    { name: 'YUM', color: '#10b981', start: 0.15 },
                    { name: 'NFLX', color: '#14b8a6', start: 0.10 },
                    { name: 'JPM', color: '#06b6d4', start: 0.14 },
                    { name: 'PFE', color: '#3b82f6', start: 0.05 },
                    { name: 'F', color: '#6366f1', start: -0.07 },
                    { name: 'GM', color: '#8b5cf6', start: -0.01 },
                    { name: 'COST', color: '#a855f7', start: 0.22 },
                    { name: 'JNJ', color: '#ec4899', start: 0.24 }
                  ].map((stock, idx) => {
                    const points: string[] = [];
                    for (let i = 0; i <= 50; i++) {
                      const logAlpha = -5 + (i / 50) * 10; // -5 to 5
                      const x = 80 + (i / 50) * 570;
                      const shrinkage = 1 / (1 + Math.pow(10, logAlpha) * 0.01);
                      const y = 250 - stock.start * 800 * shrinkage;
                      points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
                    }
                    return (
                      <g key={idx}>
                        <path
                          d={points.join(' ')}
                          fill="none"
                          stroke={stock.color}
                          strokeWidth="2.5"
                          opacity="0.8"
                        />
                        <text
                          x="660"
                          y={250 - stock.start * 800 * (1 / (1 + 100000 * 0.01)) + 4}
                          fontSize="10"
                          fill={stock.color}
                          fontWeight="bold"
                        >
                          {stock.name}
                        </text>
                      </g>
                    );
                  })}
                  
                  {/* OLS标记线 */}
                  <line x1="80" y1="250" x2="90" y2="250" stroke="#64748b" strokeWidth="2" strokeDasharray="4" />
                  <text x="50" y="255" fontSize="12" fill="#64748b" fontWeight="bold">OLS</text>
                </svg>

                <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                  <div className="text-sm text-purple-900">
                    <strong>系数路径图解读：</strong>
                    每条彩色曲线代表一个变量的系数，α增大时所有系数逐步收缩至0（但不会完全为0）
                    <br />
                    <strong>关键发现：</strong>α越大，参数最大限度接近0，但≠0（这点和套索回归、弹性网络回归截然不同）
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 图9: 岭回归vs OLS误差对比 */}
          {viewMode === 'errorCompare' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图9. 和OLS相比，岭回归误差</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <svg width="700" height="300" viewBox="0 0 700 300">
                  {/* 背景 */}
                  <rect x="80" y="30" width="570" height="220" fill="#f8fafc" />
                  
                  {/* 坐标轴 */}
                  <line x1="80" y1="250" x2="650" y2="250" stroke="#475569" strokeWidth="2" />
                  <line x1="80" y1="30" x2="80" y2="250" stroke="#475569" strokeWidth="2" />
                  
                  {/* X轴标签（α，对数刻度） */}
                  {[0.0001, 0.01, 1, 100, 10000].map((val, i) => {
                    const x = 80 + (i / 4) * 570;
                    return (
                      <g key={i}>
                        <line x1={x} y1="250" x2={x} y2="255" stroke="#475569" strokeWidth="1.5" />
                        <text x={x} y="275" fontSize="12" fill="#64748b" textAnchor="middle">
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
                  
                  {/* S型曲线 */}
                  <path
                    d={(() => {
                      const points: string[] = [];
                      for (let i = 0; i <= 100; i++) {
                        const logAlpha = -4 + (i / 100) * 8;
                        const x = 80 + (i / 100) * 570;
                        const errorVal = 0.014 / (1 + Math.exp(-1.5 * (logAlpha + 1)));
                        const y = 250 - errorVal * 15000;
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
                        const logAlpha = -4 + (i / 100) * 8;
                        const x = 80 + (i / 100) * 570;
                        const errorVal = 0.014 / (1 + Math.exp(-1.5 * (logAlpha + 1)));
                        const y = 250 - errorVal * 15000;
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
                    <strong>MSE公式：</strong>MSE(b_ridge, b_OLS) = 1/(D+1) ||b_ridge - b_OLS||²
                    <br />
                    <strong>趋势：</strong>α越大，岭回归系数和OLS系数的差距越大（系数被压缩更多）
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 图10: 多项式惩罚效果 */}
          {viewMode === 'polynomial' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图10. 岭正则化中惩罚因子α对多项式回归模型的影响</h4>
              
              <div className="grid grid-cols-3 gap-4 mb-4">
                {[0.00001, 0.0001, 0.01, 1.0, 10.0, 100.0].map((alphaVal, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.08 }}
                    className={`bg-white rounded-lg p-4 border-2 ${
                      Math.abs(Math.log10(alpha) - Math.log10(alphaVal)) < 0.5
                        ? 'border-orange-400 shadow-lg'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="text-xs font-bold text-center mb-2 text-slate-700">
                      ({"abcdef"[idx]}) α = {alphaVal >= 1 ? alphaVal.toFixed(1) : alphaVal.toFixed(5)}
                    </div>
                    <svg width="220" height="180" viewBox="0 0 220 180">
                      {/* 背景 */}
                      <rect x="20" y="10" width="180" height="140" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
                      
                      {/* 数据点 */}
                      {data.map((point, i) => (
                        <circle
                          key={i}
                          cx={20 + point.x * 45}
                          cy={150 - (point.y + 1) * 50}
                          r="2"
                          fill="#3b82f6"
                          opacity="0.6"
                        />
                      ))}
                      
                      {/* 拟合曲线 */}
                      <path
                        d={(() => {
                          const fitPoints = polynomialFit(data, polynomialDegree, alphaVal);
                          return fitPoints
                            .map((p, i) => {
                              const x = 20 + p.x * 45;
                              const y = 150 - (p.y + 1) * 50;
                              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                            })
                            .join(' ');
                        })()}
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="2"
                      />
                      
                      {/* 坐标轴 */}
                      <line x1="20" y1="150" x2="200" y2="150" stroke="#64748b" strokeWidth="1" />
                      <line x1="20" y1="10" x2="20" y2="150" stroke="#64748b" strokeWidth="1" />
                    </svg>
                  </motion.div>
                ))}
              </div>

              <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                <div className="text-sm text-orange-900">
                  <strong>观察趋势：</strong>
                  <br />
                  • α很小（a,b）：几乎无正则化，曲线过拟合（剧烈波动）
                  <br />
                  • α适中（c,d）：平衡拟合与平滑，曲线合理
                  <br />
                  • α很大（e,f）：过度正则化，曲线过于平滑（欠拟合）
                  <br />
                  <strong>结论：</strong>参数α不断增大，f(b₁, b₂)曲面中L2正则圆（正圆曲面）影响力不断增强，参数α不断增大，f(b₁, b₂)曲面等高线为旋转椭圆渐渐变成正圆，最小值点也渐渐靠近（收缩到）原点
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 底部总结 */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
        <h4 className="text-lg font-bold text-green-900 mb-3">🎯 岭回归核心要点</h4>
        
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white rounded-lg p-3 border border-green-200">
            <div className="font-semibold text-green-900 mb-1">✅ 优势</div>
            <div className="text-green-800">
              • 系数收缩，提高模型稳定性
              <br />
              • 处理多重共线性问题
              <br />
              • 计算高效，有解析解
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-orange-200">
            <div className="font-semibold text-orange-900 mb-1">⚠️ 局限</div>
            <div className="text-orange-800">
              • 不产生稀疏解（系数≠0）
              <br />
              • 无自动特征选择能力
              <br />
              • 需要调参选择最优α
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
