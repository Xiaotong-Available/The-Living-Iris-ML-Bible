'use client';
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ElasticNetExplorer() {
  const [viewMode, setViewMode] = useState<'contour' | 'alphaSeq' | 'rhoShape2D' | 'rhoShape3D' | 'coeffPath' | 'errorCompare'>('contour');
  const [alpha, setAlpha] = useState(0.001);
  const [rho, setRho] = useState(0.5);
  const [rotationX, setRotationX] = useState(60);
  const [rotationZ, setRotationZ] = useState(30);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const stockNames = ['TSLA', 'WMT', 'MCD', 'USB', 'YUM', 'NFLX', 'JPM', 'PFE', 'F', 'GM', 'COST', 'JNJ'];
  const olsCoef = [0.025, 0.027, 0.144, 0.016, 0.147, 0.097, 0.142, 0.055, -0.007, -0.011, 0.218, 0.241];

  // 生成弹性网络系数
  const getElasticCoef = (alphaVal: number, rhoVal: number) => {
    return olsCoef.map(c => {
      const l1Effect = alphaVal * rhoVal * 40;
      const l2Effect = alphaVal * (1 - rhoVal) * 2;
      const threshold = l1Effect;
      if (Math.abs(c) < threshold) return 0;
      return c * (1 - l2Effect) * (1 - l1Effect * 0.5);
    });
  };

  // 套索系数
  const getLassoCoef = (alphaVal: number) => {
    return olsCoef.map(c => {
      const threshold = alphaVal * 40;
      if (Math.abs(c) < threshold) return 0;
      return c * (1 - alphaVal * 8);
    });
  };

  const elasticCoef = getElasticCoef(alpha, rho);
  const lassoCoef = getLassoCoef(alpha);
  const numZeroCoef = elasticCoef.filter(c => c === 0).length;

  // 生成弹性网络等高线路径
  const generateElasticContour = (rhoVal: number, radius = 1) => {
    const points: string[] = [];
    const n = 100;
    for (let i = 0; i <= n; i++) {
      const angle = (i / n) * 2 * Math.PI;
      const x = Math.cos(angle);
      const y = Math.sin(angle);
      
      const l1 = Math.abs(x) + Math.abs(y);
      const l2 = Math.sqrt(x * x + y * y);
      const r = (radius * 80) / (rhoVal * l1 + (1 - rhoVal) * l2);
      
      const px = r * x;
      const py = -r * y;
      points.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
    }
    return points.join(' ') + ' Z';
  };

  // 3D投影
  const project3D = (x: number, y: number, z: number, scale = 1) => {
    const angleX = (rotationX * Math.PI) / 180;
    const angleZ = (rotationZ * Math.PI) / 180;

    const y1 = y * Math.cos(angleX) - z * Math.sin(angleX);
    const z1 = y * Math.sin(angleX) + z * Math.cos(angleX);

    const x2 = x * Math.cos(angleZ) - y1 * Math.sin(angleZ);
    const y2 = x * Math.sin(angleZ) + y1 * Math.cos(angleZ);

    return { x: x2 * scale, y: y2 * scale };
  };

  // 鼠标拖拽
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setRotationZ(rotationZ + dx * 0.5);
    setRotationX(Math.max(-90, Math.min(90, rotationX + dy * 0.5)));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="space-y-6">
      {/* 视图选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {[
            { mode: 'contour' as const, label: '图23:分解', icon: '🎯' },
            { mode: 'alphaSeq' as const, label: '图24:α序列', icon: '📊' },
            { mode: 'rhoShape2D' as const, label: '图26:ρ形状2D', icon: '◇' },
            { mode: 'rhoShape3D' as const, label: '图27:ρ形状3D', icon: '🎲' },
            { mode: 'coeffPath' as const, label: '图28-29:路径', icon: '📈' },
            { mode: 'errorCompare' as const, label: '图30:误差', icon: '⚖️' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-2 rounded-lg border-2 transition-all text-xs ${
                viewMode === item.mode
                  ? 'bg-gradient-to-br from-orange-100 to-amber-100 border-orange-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-lg mb-1">{item.icon}</div>
              <div className={`font-semibold ${viewMode === item.mode ? 'text-orange-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 参数控制 */}
      {(viewMode === 'contour' || viewMode === 'coeffPath') && (
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-4 border-2 border-orange-200">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-orange-900 mb-2 block">
                正则化强度 α = {alpha.toFixed(4)} ({numZeroCoef}个系数=0)
              </label>
              <input
                type="range"
                min="0.0001"
                max="0.01"
                step="0.0001"
                value={alpha}
                onChange={(e) => setAlpha(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-orange-900 mb-2 block">
                L1/L2比例 ρ = {rho.toFixed(2)}
                {rho === 0 && ' (纯L2岭)'}
                {rho === 1 && ' (纯L1套索)'}
                {rho > 0 && rho < 1 && ' (混合)'}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={rho}
                onChange={(e) => setRho(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-orange-700 mt-1">
                <span>0 (L2)</span>
                <span>0.5</span>
                <span>1 (L1)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'rhoShape2D' && (
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-4 border-2 border-teal-200">
          <label className="text-sm font-semibold text-teal-900 mb-2 block">
            L1/L2混合比例 ρ = {rho.toFixed(2)}
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={rho}
            onChange={(e) => setRho(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      )}

      {viewMode === 'rhoShape3D' && (
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-semibold text-indigo-900 mb-2 block">
                水平旋转: {rotationZ.toFixed(0)}°
              </label>
              <input
                type="range"
                min="-180"
                max="180"
                value={rotationZ}
                onChange={(e) => setRotationZ(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-indigo-900 mb-2 block">
                垂直旋转: {rotationX.toFixed(0)}°
              </label>
              <input
                type="range"
                min="-90"
                max="90"
                value={rotationX}
                onChange={(e) => setRotationX(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-indigo-900 mb-2 block">
                ρ = {rho.toFixed(2)}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={rho}
                onChange={(e) => setRho(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
          <div className="mt-2 text-xs text-indigo-700 text-center">
            💡 拖拽画布可旋转视角
          </div>
        </div>
      )}

      {/* 主可视化区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        >
          {/* 图23：等高线分解 */}
          {viewMode === 'contour' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图23. 构造弹性网络回归归化问题参数曲面等高线</h4>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
                  <h5 className="text-sm font-bold text-center text-blue-900 mb-2">OLS损失</h5>
                  <svg width="240" height="240" viewBox="0 0 240 240">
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
                        opacity="0.6"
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

                <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                  <h5 className="text-sm font-bold text-center text-green-900 mb-2">L2正则项 (1-ρ)||b||²₂</h5>
                  <svg width="240" height="240" viewBox="0 0 240 240">
                    {[1, 2, 3, 4, 5].map(level => (
                      <circle
                        key={level}
                        cx="20"
                        cy="220"
                        r={level * 30}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2"
                        opacity="0.6"
                      />
                    ))}
                    
                    <line x1="20" y1="220" x2="220" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="20" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <text x="205" y="235" fontSize="12" fill="#64748b">b₁</text>
                    <text x="5" y="30" fontSize="12" fill="#64748b">b₂</text>
                  </svg>
                </div>

                <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                  <h5 className="text-sm font-bold text-center text-purple-900 mb-2">L1正则项 ρ||b||₁</h5>
                  <svg width="240" height="240" viewBox="0 0 240 240">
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
                        opacity="0.6"
                        transform="rotate(45, 20, 220)"
                      />
                    ))}
                    
                    <line x1="20" y1="220" x2="220" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="20" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <text x="205" y="235" fontSize="12" fill="#64748b">b₁</text>
                    <text x="5" y="30" fontSize="12" fill="#64748b">b₂</text>
                  </svg>
                </div>

                <div className="bg-white rounded-lg p-4 border-2 border-orange-200">
                  <h5 className="text-sm font-bold text-center text-orange-900 mb-2">弹性网络 f(b₁,b₂)</h5>
                  <svg width="240" height="240" viewBox="0 0 240 240">
                    {[2, 3, 4, 5].map(level => {
                      const shrink = alpha * 3000;
                      return (
                        <motion.ellipse
                          key={level}
                          rx={30 + level * 13}
                          ry={20 + level * 9}
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="2"
                          opacity="0.6"
                          transform={`rotate(-25, ${120 - shrink * 1.5}, ${120 + shrink * 0.8})`}
                          animate={{
                            cx: 120 - shrink * 1.5,
                            cy: 120 + shrink * 0.8
                          }}
                          transition={{ duration: 0.3 }}
                        />
                      );
                    })}
                    
                    <circle cx="120" cy="120" r="3" fill="#ef4444" opacity="0.5" />
                    
                    <motion.circle
                      r="5"
                      fill="#f59e0b"
                      animate={{
                        cx: 120 - alpha * 3000 * 1.5,
                        cy: 120 + alpha * 3000 * 0.8
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    <line x1="20" y1="220" x2="220" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="20" y2="220" stroke="#64748b" strokeWidth="1.5" />
                    <text x="205" y="235" fontSize="12" fill="#64748b">b₁</text>
                    <text x="5" y="30" fontSize="12" fill="#64748b">b₂</text>
                  </svg>
                </div>
              </div>

              <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
                <div className="text-sm text-orange-900">
                  <strong>公式分解：</strong>
                  <span className="text-blue-600"> OLS椭圆</span> + 
                  <span className="text-green-600"> L2圆 × (1-ρ)</span> + 
                  <span className="text-purple-600"> L1菱形 × ρ</span> = 
                  <span className="text-orange-600"> 弹性网络等高线</span>
                  <br />
                  参数α为正则项强度系数，参数ρ用来调和L1和L2正则项的比例。
                </div>
              </div>
            </div>
          )}

          {/* 图24：α变化序列 */}
          {viewMode === 'alphaSeq' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图24. 不断增大α，弹性网络回归参数位置变化</h4>
              
              <div className="grid grid-cols-3 gap-3">
                {[0.0001, 0.0005, 0.001, 0.002, 0.004, 0.006, 0.008, 0.01, 0.015].map((alphaVal, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white rounded-lg p-3 border-2 border-slate-200"
                  >
                    <div className="text-xs font-bold text-center mb-2">α = {alphaVal.toFixed(4)}</div>
                    <svg width="160" height="160" viewBox="0 0 240 240">
                      {[2, 3, 4].map(level => {
                        const shrink = alphaVal * 3000;
                        return (
                          <ellipse
                            key={level}
                            cx={120 - shrink * 1.5}
                            cy={120 + shrink * 0.8}
                            rx={30 + level * 13}
                            ry={20 + level * 9}
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="1.5"
                            opacity="0.5"
                            transform={`rotate(-25, ${120 - shrink * 1.5}, ${120 + shrink * 0.8})`}
                          />
                        );
                      })}
                      
                      <circle cx="120" cy="120" r="2.5" fill="#ef4444" />
                      
                      <circle
                        cx={120 - alphaVal * 3000 * 1.5}
                        cy={120 + alphaVal * 3000 * 0.8}
                        r="4"
                        fill="#f59e0b"
                      />
                      
                      <line x1="20" y1="220" x2="220" y2="220" stroke="#94a3b8" strokeWidth="1" />
                      <line x1="20" y1="20" x2="20" y2="220" stroke="#94a3b8" strokeWidth="1" />
                    </svg>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 bg-orange-50 rounded-lg p-3 border border-orange-200">
                <div className="text-sm text-orange-900">
                  <strong>观察：</strong>α增大 → 弹性网络解向原点移动（系数收缩）
                  <br />
                  与套索类似，但收缩更平滑（L2分量的缓冲作用）
                </div>
              </div>
            </div>
          )}

          {/* 图26：ρ变化2D形状 */}
          {viewMode === 'rhoShape2D' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图26. 不断增大ρ，二维平面弹性网络正则项等高线形状</h4>
              
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((rhoVal, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: 1, 
                      scale: Math.abs(rhoVal - rho) < 0.15 ? 1.1 : 1,
                      borderColor: Math.abs(rhoVal - rho) < 0.15 ? '#f59e0b' : '#e2e8f0'
                    }}
                    className="bg-white rounded-lg p-3 border-2"
                  >
                    <div className="text-xs font-bold text-center mb-2">ρ = {rhoVal.toFixed(1)}</div>
                    <svg width="120" height="120" viewBox="-100 -100 200 200">
                      <line x1="-90" y1="0" x2="90" y2="0" stroke="#cbd5e1" strokeWidth="1" />
                      <line x1="0" y1="-90" x2="0" y2="90" stroke="#cbd5e1" strokeWidth="1" />
                      
                      <motion.path
                        d={generateElasticContour(rhoVal === 0 ? 0.001 : rhoVal)}
                        fill={rhoVal === 0 ? '#10b981' : rhoVal === 1 ? '#a855f7' : 'none'}
                        fillOpacity={rhoVal === 0 || rhoVal === 1 ? 0.15 : 0}
                        stroke={rhoVal === 0 ? '#10b981' : rhoVal === 1 ? '#a855f7' : '#f59e0b'}
                        strokeWidth="2.5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6 }}
                      />
                      
                      {rhoVal === 1 && (
                        <>
                          <circle cx="0" cy="-80" r="3" fill="#ef4444" />
                          <circle cx="80" cy="0" r="3" fill="#ef4444" />
                          <circle cx="0" cy="80" r="3" fill="#ef4444" />
                          <circle cx="-80" cy="0" r="3" fill="#ef4444" />
                        </>
                      )}
                    </svg>
                    <div className="text-xs text-center text-slate-600 mt-1">
                      {rhoVal === 0 && '纯L2圆'}
                      {rhoVal === 1 && '纯L1菱形'}
                      {rhoVal > 0 && rhoVal < 1 && '圆角菱形'}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 bg-teal-50 rounded-lg p-3 border border-teal-200">
                <div className="text-sm text-teal-900">
                  <strong>ρ increases（ρ增大）：</strong>
                  <br />
                  • 弹性网络正则项越接近L1，稀疏性越强
                  <br />
                  • ρ越小，弹性网络正则项越接近L2，稀疏性越弱
                  <br />
                  • 严格来讲，只有ρ=1才是L<sup>p</sup>范数
                </div>
              </div>
            </div>
          )}

          {/* 图27：ρ变化3D形状 */}
          {viewMode === 'rhoShape3D' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图27. 不断增大ρ，三维空间弹性网络正则项等高线曲面形状</h4>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((rhoVal, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.08 }}
                    className="bg-white rounded-lg p-3 border-2 border-slate-200"
                  >
                    <div className="text-sm font-bold text-center mb-2">ρ = {rhoVal.toFixed(1)}</div>
                    <svg
                      width="200"
                      height="180"
                      viewBox="-100 -120 200 200"
                      onMouseDown={handleMouseDown}
                      onMouseMove={handleMouseMove}
                      onMouseUp={handleMouseUp}
                      onMouseLeave={handleMouseUp}
                      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
                    >
                      <g>
                        {/* 简化的3D等高面 */}
                        {rhoVal === 0 ? (
                          // L2球体
                          <>
                            {[...Array(8)].map((_, lat) => {
                              const points: {x: number, y: number}[] = [];
                              const theta = (lat / 8) * Math.PI;
                              for (let lon = 0; lon <= 12; lon++) {
                                const phi = (lon / 12) * 2 * Math.PI;
                                const x = 60 * Math.sin(theta) * Math.cos(phi);
                                const y = 60 * Math.sin(theta) * Math.sin(phi);
                                const z = 60 * Math.cos(theta);
                                const p = project3D(x, y, z, 1);
                                points.push(p);
                              }
                              const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                              return <path key={`lat-${lat}`} d={pathD} fill="none" stroke="#10b981" strokeWidth="1" opacity="0.5" />;
                            })}
                          </>
                        ) : rhoVal === 1 ? (
                          // L1金字塔
                          <>
                            {(() => {
                              const apex = project3D(0, 0, 60, 1);
                              const b1 = project3D(60, 0, 0, 1);
                              const b2 = project3D(0, 60, 0, 1);
                              const b3 = project3D(-60, 0, 0, 1);
                              const b4 = project3D(0, -60, 0, 1);
                              return (
                                <>
                                  <polygon points={`${apex.x},${apex.y} ${b1.x},${b1.y} ${b2.x},${b2.y}`} fill="#a855f7" opacity="0.4" stroke="#7c3aed" strokeWidth="2" />
                                  <polygon points={`${apex.x},${apex.y} ${b2.x},${b2.y} ${b3.x},${b3.y}`} fill="#a855f7" opacity="0.3" stroke="#7c3aed" strokeWidth="2" />
                                  <polygon points={`${apex.x},${apex.y} ${b3.x},${b3.y} ${b4.x},${b4.y}`} fill="#a855f7" opacity="0.5" stroke="#7c3aed" strokeWidth="2" />
                                  <polygon points={`${apex.x},${apex.y} ${b4.x},${b4.y} ${b1.x},${b1.y}`} fill="#a855f7" opacity="0.6" stroke="#7c3aed" strokeWidth="2" />
                                </>
                              );
                            })()}
                          </>
                        ) : (
                          // 混合：圆角金字塔
                          <>
                            {[...Array(8)].map((_, lat) => {
                              const points: {x: number, y: number}[] = [];
                              const theta = (lat / 8) * Math.PI;
                              for (let lon = 0; lon <= 12; lon++) {
                                const phi = (lon / 12) * 2 * Math.PI;
                                const xRaw = Math.sin(theta) * Math.cos(phi);
                                const yRaw = Math.sin(theta) * Math.sin(phi);
                                const zRaw = Math.cos(theta);
                                
                                const l1 = Math.abs(xRaw) + Math.abs(yRaw) + Math.abs(zRaw);
                                const l2 = Math.sqrt(xRaw * xRaw + yRaw * yRaw + zRaw * zRaw);
                                const r = 60 / (rhoVal * l1 + (1 - rhoVal) * l2);
                                
                                const x = r * xRaw;
                                const y = r * yRaw;
                                const z = r * zRaw;
                                const p = project3D(x, y, z, 1);
                                points.push(p);
                              }
                              const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                              return <path key={`mix-${lat}`} d={pathD} fill="none" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />;
                            })}
                          </>
                        )}
                        
                        {/* 坐标轴 */}
                        {(() => {
                          const xAxis = project3D(80, 0, 0, 1);
                          const yAxis = project3D(0, 80, 0, 1);
                          const zAxis = project3D(0, 0, 80, 1);
                          const origin = project3D(0, 0, 0, 1);
                          return (
                            <>
                              <line x1={origin.x} y1={origin.y} x2={xAxis.x} y2={xAxis.y} stroke="#94a3b8" strokeWidth="1.5" />
                              <line x1={origin.x} y1={origin.y} x2={yAxis.x} y2={yAxis.y} stroke="#94a3b8" strokeWidth="1.5" />
                              <line x1={origin.x} y1={origin.y} x2={zAxis.x} y2={zAxis.y} stroke="#94a3b8" strokeWidth="1.5" />
                            </>
                          );
                        })()}
                      </g>
                    </svg>
                    <div className="text-xs text-center text-slate-600">
                      {rhoVal === 0 && '光滑球体'}
                      {rhoVal === 1 && '尖锐金字塔'}
                      {rhoVal > 0 && rhoVal < 1 && '圆角金字塔'}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 bg-indigo-50 rounded-lg p-3 border border-indigo-200">
                <div className="text-sm text-indigo-900">
                  <strong>3D形状演化：</strong>ρ从0→1，从球体→圆角金字塔→尖锐金字塔
                  <br />
                  <strong>尖点数量：</strong>ρ越大，尖点越明显，稀疏性越强
                </div>
              </div>
            </div>
          )}

          {/* 图28-29：系数路径对比 */}
          {viewMode === 'coeffPath' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图28-29. 系数路径对比：套索 vs 弹性网络</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <svg width="700" height="400" viewBox="0 0 700 400">
                  {/* 背景网格 */}
                  <defs>
                    <pattern id="grid-elastic" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="700" height="350" fill="url(#grid-elastic)" />
                  
                  {/* 坐标轴 */}
                  <line x1="80" y1="320" x2="650" y2="320" stroke="#475569" strokeWidth="2" />
                  <line x1="80" y1="30" x2="80" y2="320" stroke="#475569" strokeWidth="2" />
                  
                  {/* X轴标签 */}
                  {[0.00001, 0.0001, 0.001, 0.01, 0.1].map((val, i) => {
                    const x = 80 + (i / 4) * 570;
                    return (
                      <g key={i}>
                        <line x1={x} y1="320" x2={x} y2="325" stroke="#475569" strokeWidth="1.5" />
                        <text x={x} y="345" fontSize="10" fill="#64748b" textAnchor="middle">
                          10^{Math.log10(val).toFixed(0)}
                        </text>
                      </g>
                    );
                  })}
                  <text x="365" y="375" fontSize="14" fill="#475569" textAnchor="middle" fontWeight="bold">α</text>
                  
                  {/* Y轴标签 */}
                  <text x="40" y="180" fontSize="14" fill="#475569" textAnchor="middle" fontWeight="bold" transform="rotate(-90, 40, 180)">
                    系数值
                  </text>
                  
                  {/* 系数路径（套索 vs 弹性网络） */}
                  {stockNames.map((stock, idx) => {
                    const color = `hsl(${idx * 30}, 70%, 50%)`;
                    const olsVal = olsCoef[idx];
                    
                    // 套索路径
                    const lassoPoints: string[] = [];
                    for (let i = 0; i <= 50; i++) {
                      const logAlpha = -5 + (i / 50) * 6;
                      const a = Math.pow(10, logAlpha);
                      const x = 80 + (i / 50) * 570;
                      const lassoC = getLassoCoef(a)[idx];
                      const y = 320 - (Math.abs(lassoC) / 0.3) * 290;
                      lassoPoints.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
                    }
                    
                    // 弹性网络路径
                    const elasticPoints: string[] = [];
                    for (let i = 0; i <= 50; i++) {
                      const logAlpha = -5 + (i / 50) * 6;
                      const a = Math.pow(10, logAlpha);
                      const x = 80 + (i / 50) * 570;
                      const elasticC = getElasticCoef(a, rho)[idx];
                      const y = 320 - (Math.abs(elasticC) / 0.3) * 290;
                      elasticPoints.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
                    }
                    
                    return (
                      <g key={stock}>
                        {/* 套索：实线 */}
                        <path
                          d={lassoPoints.join(' ')}
                          fill="none"
                          stroke={color}
                          strokeWidth="2"
                          opacity="0.4"
                        />
                        
                        {/* 弹性网络：虚线 */}
                        <path
                          d={elasticPoints.join(' ')}
                          fill="none"
                          stroke={color}
                          strokeWidth="3"
                          strokeDasharray="4,4"
                          opacity="0.8"
                        />
                      </g>
                    );
                  })}
                  
                  {/* 图例 */}
                  <g transform="translate(520, 50)">
                    <line x1="0" y1="0" x2="30" y2="0" stroke="#64748b" strokeWidth="2" />
                    <text x="35" y="5" fontSize="11" fill="#64748b">套索（快速归零）</text>
                    
                    <line x1="0" y1="20" x2="30" y2="20" stroke="#64748b" strokeWidth="3" strokeDasharray="4,4" />
                    <text x="35" y="25" fontSize="11" fill="#64748b">弹性网络（平滑收缩）</text>
                  </g>
                </svg>

                <div className="mt-4 bg-rose-50 rounded-lg p-3 border border-rose-200">
                  <div className="text-sm text-rose-900">
                    <strong>图28对比：</strong>弹性网络系数收缩比套索更平滑（L2缓冲作用）
                    <br />
                    <strong>图29观察：</strong>套索速度快收缩到0，弹性网络更稳健，不会过早淘汰相关特征
                    <br />
                    <strong>稳定性：</strong>弹性网络继承了套索回归的稀疏性，也继承了岭回归的稳健性
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 图30：误差对比 */}
          {viewMode === 'errorCompare' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图30. 和OLS相比，弹性网络回归参数误差</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <svg width="700" height="300" viewBox="0 0 700 300">
                  {/* 背景 */}
                  <rect x="80" y="30" width="570" height="220" fill="#f8fafc" />
                  
                  {/* 坐标轴 */}
                  <line x1="80" y1="250" x2="650" y2="250" stroke="#475569" strokeWidth="2" />
                  <line x1="80" y1="30" x2="80" y2="250" stroke="#475569" strokeWidth="2" />
                  
                  {/* X轴 */}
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
                  
                  {/* Y轴 */}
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
                        const errorVal = 0.014 / (1 + Math.exp(-1.5 * (logAlpha + 2.5)));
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
                        const errorVal = 0.014 / (1 + Math.exp(-1.5 * (logAlpha + 2.5)));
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
                    <strong>误差趋势：</strong>α越大，弹性网络系数和OLS系数的差距越大
                    <br />
                    <strong>相比套索：</strong>弹性网络误差增长更平缓（L2正则项稳定作用）
                    <br />
                    <strong>实际应用：</strong>选择合适的α和ρ，平衡拟合误差和模型复杂度
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 底部总结 */}
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border-2 border-orange-300">
        <h4 className="text-lg font-bold text-orange-900 mb-3">🎯 弹性网络核心洞察</h4>
        
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white rounded-lg p-3 border border-orange-200">
            <div className="font-semibold text-orange-900 mb-1">📐 形状演化</div>
            <div className="text-orange-800">
              • ρ=0：纯L2正圆/球体
              <br />
              • 0&lt;ρ&lt;1：圆角菱形/金字塔
              <br />
              • ρ=1：纯L1菱形/金字塔
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-orange-200">
            <div className="font-semibold text-orange-900 mb-1">✨ 优势结合</div>
            <div className="text-orange-800">
              • L2稳定性 + L1稀疏性
              <br />
              • 处理强相关特征
              <br />
              • 不会过早淘汰特征
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-orange-200">
            <div className="font-semibold text-orange-900 mb-1">🎛️ 参数调节</div>
            <div className="text-orange-800">
              • α控制正则化强度
              <br />
              • ρ调节L1/L2比例
              <br />
              • 网格搜索最优组合
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
