'use client';
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LassoGeometryExplorer() {
  const [viewMode, setViewMode] = useState<'l1Constraint' | 'cSequence' | 'lpNorm' | 'l1l2_3d'>('l1Constraint');
  const [rotationX, setRotationX] = useState(60);
  const [rotationZ, setRotationZ] = useState(30);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [pValue, setPValue] = useState(1);
  const [cValue, setCValue] = useState(1);
  const svgRef = useRef<SVGSVGElement>(null);

  // 3D投影函数
  const project3D = (x: number, y: number, z: number, scale = 1) => {
    const angleX = (rotationX * Math.PI) / 180;
    const angleZ = (rotationZ * Math.PI) / 180;

    const y1 = y * Math.cos(angleX) - z * Math.sin(angleX);
    const z1 = y * Math.sin(angleX) + z * Math.cos(angleX);

    const x2 = x * Math.cos(angleZ) - y1 * Math.sin(angleZ);
    const y2 = x * Math.sin(angleZ) + y1 * Math.cos(angleZ);

    return { x: x2 * scale * zoom, y: y2 * scale * zoom };
  };

  // 鼠标拖拽处理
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

  // 生成Lp范数轮廓
  const generateLpContour = (p: number, radius = 1) => {
    const points: string[] = [];
    const n = 100;
    for (let i = 0; i <= n; i++) {
      const angle = (i / n) * 2 * Math.PI;
      const x = Math.cos(angle);
      const y = Math.sin(angle);
      
      const r = Math.pow(
        Math.pow(Math.abs(x), p) + Math.pow(Math.abs(y), p),
        -1 / p
      ) * radius;
      
      const px = r * x;
      const py = -r * y;
      
      points.push(`${i === 0 ? 'M' : 'L'} ${px * 80} ${py * 80}`);
    }
    return points.join(' ') + ' Z';
  };

  // 生成3D L1正则项（菱形金字塔）
  const generateL1Pyramid = () => {
    const elements: React.ReactElement[] = [];
    const size = 100;
    
    // 4个面
    const apex = project3D(0, 0, size, 1);
    const base1 = project3D(size, 0, 0, 1);
    const base2 = project3D(0, size, 0, 1);
    const base3 = project3D(-size, 0, 0, 1);
    const base4 = project3D(0, -size, 0, 1);
    
    // 面1
    elements.push(
      <polygon
        key="face1"
        points={`${apex.x},${apex.y} ${base1.x},${base1.y} ${base2.x},${base2.y}`}
        fill="#a855f7"
        opacity="0.6"
        stroke="#7c3aed"
        strokeWidth="2"
      />
    );
    
    // 面2
    elements.push(
      <polygon
        key="face2"
        points={`${apex.x},${apex.y} ${base2.x},${base2.y} ${base3.x},${base3.y}`}
        fill="#a855f7"
        opacity="0.4"
        stroke="#7c3aed"
        strokeWidth="2"
      />
    );
    
    // 面3
    elements.push(
      <polygon
        key="face3"
        points={`${apex.x},${apex.y} ${base3.x},${base3.y} ${base4.x},${base4.y}`}
        fill="#a855f7"
        opacity="0.5"
        stroke="#7c3aed"
        strokeWidth="2"
      />
    );
    
    // 面4
    elements.push(
      <polygon
        key="face4"
        points={`${apex.x},${apex.y} ${base4.x},${base4.y} ${base1.x},${base1.y}`}
        fill="#a855f7"
        opacity="0.7"
        stroke="#7c3aed"
        strokeWidth="2"
      />
    );
    
    // 底面
    elements.push(
      <polygon
        key="base"
        points={`${base1.x},${base1.y} ${base2.x},${base2.y} ${base3.x},${base3.y} ${base4.x},${base4.y}`}
        fill="#a855f7"
        opacity="0.3"
        stroke="#7c3aed"
        strokeWidth="2"
      />
    );
    
    return elements;
  };

  // 生成3D L2正则项（球体）
  const generateL2Sphere = () => {
    const elements: React.ReactElement[] = [];
    const radius = 100;
    const latSteps = 12;
    const lonSteps = 16;
    
    // 经纬网格
    for (let lat = 0; lat < latSteps; lat++) {
      const points: { x: number; y: number }[] = [];
      const theta = (lat / latSteps) * Math.PI;
      for (let lon = 0; lon <= lonSteps; lon++) {
        const phi = (lon / lonSteps) * 2 * Math.PI;
        const x = radius * Math.sin(theta) * Math.cos(phi);
        const y = radius * Math.sin(theta) * Math.sin(phi);
        const z = radius * Math.cos(theta);
        const projected = project3D(x, y, z, 1);
        points.push(projected);
      }
      const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      elements.push(
        <path
          key={`lat-${lat}`}
          d={pathD}
          fill="none"
          stroke="#10b981"
          strokeWidth="1.5"
          opacity="0.6"
        />
      );
    }
    
    // 经线
    for (let lon = 0; lon < lonSteps; lon++) {
      const points: { x: number; y: number }[] = [];
      const phi = (lon / lonSteps) * 2 * Math.PI;
      for (let lat = 0; lat <= latSteps; lat++) {
        const theta = (lat / latSteps) * Math.PI;
        const x = radius * Math.sin(theta) * Math.cos(phi);
        const y = radius * Math.sin(theta) * Math.sin(phi);
        const z = radius * Math.cos(theta);
        const projected = project3D(x, y, z, 1);
        points.push(projected);
      }
      const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      elements.push(
        <path
          key={`lon-${lon}`}
          d={pathD}
          fill="none"
          stroke="#10b981"
          strokeWidth="1.5"
          opacity="0.6"
        />
      );
    }
    
    return elements;
  };

  return (
    <div className="space-y-6">
      {/* 视图选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-4 gap-3">
          {[
            { mode: 'l1Constraint' as const, label: 'L1正则约束', icon: '◇', desc: '菱形相切' },
            { mode: 'cSequence' as const, label: 'c值变化序列', icon: '📊', desc: '约束演化' },
            { mode: 'lpNorm' as const, label: 'Lp范数形状', icon: '🔺', desc: 'p值变形' },
            { mode: 'l1l2_3d' as const, label: '3D正则项', icon: '🎲', desc: '金字塔&球' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-3 rounded-lg border-2 transition-all ${
                viewMode === item.mode
                  ? 'bg-gradient-to-br from-purple-100 to-pink-100 border-purple-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className={`text-xs font-semibold mb-1 ${viewMode === item.mode ? 'text-purple-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-500">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 控制面板 */}
      {viewMode === 'l1l2_3d' && (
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
                缩放: {zoom.toFixed(1)}x
              </label>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
          <div className="mt-2 text-xs text-indigo-700 text-center">
            💡 提示：拖拽画布可旋转视角
          </div>
        </div>
      )}

      {viewMode === 'lpNorm' && (
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-4 border-2 border-teal-200">
          <label className="text-sm font-semibold text-teal-900 mb-2 block">
            Lp范数参数 p = {pValue.toFixed(2)}
            {pValue < 1 && <span className="ml-2 text-red-600">（非凸）</span>}
            {pValue === 1 && <span className="ml-2 text-purple-600">（L1套索）</span>}
            {pValue === 2 && <span className="ml-2 text-green-600">（L2岭）</span>}
            {pValue > 2 && <span className="ml-2 text-blue-600">（超L2）</span>}
          </label>
          <input
            type="range"
            min="0.05"
            max="8"
            step="0.05"
            value={pValue}
            onChange={(e) => setPValue(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-teal-700 mt-1">
            <span>0.05</span>
            <span>1 (L1)</span>
            <span>2 (L2)</span>
            <span>8</span>
          </div>
        </div>
      )}

      {viewMode === 'cSequence' && (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
          <label className="text-sm font-semibold text-purple-900 mb-2 block">
            约束参数 c = {cValue.toFixed(2)} (约束范围: |b₁| + |b₂| ≤ {cValue.toFixed(2)})
          </label>
          <input
            type="range"
            min="0.3"
            max="2"
            step="0.05"
            value={cValue}
            onChange={(e) => setCValue(parseFloat(e.target.value))}
            className="w-full"
          />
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
          {/* L1约束（图18） */}
          {viewMode === 'l1Constraint' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">套索回归的L1正则项：旋转正方形约束</h4>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                  <h5 className="text-sm font-bold text-center text-purple-900 mb-2">情况1：菱形未与椭圆相切</h5>
                  <svg width="300" height="300" viewBox="-150 -150 300 300">
                    {/* OLS椭圆等高线 */}
                    {[2, 3, 4, 5].map(level => (
                      <ellipse
                        key={level}
                        cx="60"
                        cy="-40"
                        rx={20 + level * 12}
                        ry={15 + level * 8}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="2"
                        opacity="0.5"
                        transform="rotate(-30, 60, -40)"
                      />
                    ))}
                    
                    {/* L1约束菱形 */}
                    <rect
                      x="-80"
                      y="-80"
                      width="160"
                      height="160"
                      fill="none"
                      stroke="#a855f7"
                      strokeWidth="3"
                      transform="rotate(45, 0, 0)"
                    />
                    
                    {/* 坐标轴 */}
                    <line x1="-140" y1="0" x2="140" y2="0" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="0" y1="-140" x2="0" y2="140" stroke="#64748b" strokeWidth="1.5" />
                    <text x="125" y="15" fontSize="14" fill="#64748b">b₁</text>
                    <text x="10" y="-125" fontSize="14" fill="#64748b">b₂</text>
                    
                    {/* OLS解 */}
                    <circle cx="60" cy="-40" r="4" fill="#ef4444" />
                    <text x="70" y="-35" fontSize="11" fill="#ef4444" fontWeight="bold">×</text>
                    
                    {/* 套索解（菱形顶点） */}
                    <circle cx="0" cy="-113" r="5" fill="#f59e0b" />
                    <circle cx="113" cy="0" r="4" fill="#f59e0b" opacity="0.5" />
                    <circle cx="0" cy="113" r="4" fill="#f59e0b" opacity="0.5" />
                    <circle cx="-113" cy="0" r="4" fill="#f59e0b" opacity="0.5" />
                  </svg>
                </div>

                <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                  <h5 className="text-sm font-bold text-center text-purple-900 mb-2">情况2：菱形与椭圆相切（套索解）</h5>
                  <svg width="300" height="300" viewBox="-150 -150 300 300">
                    {/* OLS椭圆 */}
                    {[2, 3, 4, 5, 6].map(level => (
                      <ellipse
                        key={level}
                        cx="60"
                        cy="-40"
                        rx={20 + level * 12}
                        ry={15 + level * 8}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="2"
                        opacity="0.5"
                        transform="rotate(-30, 60, -40)"
                      />
                    ))}
                    
                    {/* L1约束菱形 */}
                    <rect
                      x="-100"
                      y="-100"
                      width="200"
                      height="200"
                      fill="#a855f7"
                      fillOpacity="0.1"
                      stroke="#a855f7"
                      strokeWidth="3"
                      transform="rotate(45, 0, 0)"
                    />
                    
                    <line x1="-140" y1="0" x2="140" y2="0" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="0" y1="-140" x2="0" y2="140" stroke="#64748b" strokeWidth="1.5" />
                    <text x="125" y="15" fontSize="14" fill="#64748b">b₁</text>
                    <text x="10" y="-125" fontSize="14" fill="#64748b">b₂</text>
                    
                    <circle cx="60" cy="-40" r="4" fill="#ef4444" />
                    <text x="70" y="-35" fontSize="11" fill="#ef4444" fontWeight="bold">OLS解</text>
                    
                    {/* 套索解（相切点） */}
                    <circle cx="70" cy="-70" r="6" fill="#f59e0b" />
                    <text x="80" y="-65" fontSize="11" fill="#f59e0b" fontWeight="bold">套索解</text>
                    
                    {/* 切线 */}
                    <line x1="30" y1="-30" x2="110" y2="-110" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3" opacity="0.5" />
                  </svg>
                </div>
              </div>

              <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>核心观察：</strong>
                  <br />
                  • 上式为一个<span className="text-purple-600">旋转正方形</span>，中心位于原点，半径为√c
                  <br />
                  • OLS对应的是旋转椭圆等高线和菱形<strong>相切就是约束条件下优化解</strong>，也就是套索回归系数
                  <br />
                  • 注意，菱形有<strong className="text-red-600">4个尖点在坐标轴上</strong>，使得OLS等高线容易在尖点相切 → 某些系数=0（稀疏性）
                </div>
              </div>
            </div>
          )}

          {/* c值序列（图19） */}
          {viewMode === 'cSequence' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">c取不同值时，套索回归优化系数位置</h4>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[0.5, 1.0, 1.5, 2.0].map((c, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: c === cValue ? 1.05 : 1 }}
                    className={`bg-white rounded-lg p-3 border-2 transition-all ${
                      Math.abs(c - cValue) < 0.2 ? 'border-purple-400 shadow-lg' : 'border-slate-200'
                    }`}
                  >
                    <div className="text-xs font-bold text-center mb-2">c = {c.toFixed(1)}</div>
                    <svg width="160" height="160" viewBox="-80 -80 160 160">
                      {/* OLS椭圆 */}
                      {[2, 3, 4].map(level => (
                        <ellipse
                          key={level}
                          cx="30"
                          cy="-20"
                          rx={10 + level * 8}
                          ry={8 + level * 5}
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="1.5"
                          opacity="0.4"
                          transform="rotate(-30, 30, -20)"
                        />
                      ))}
                      
                      {/* L1菱形 */}
                      <rect
                        x={-c * 35}
                        y={-c * 35}
                        width={c * 70}
                        height={c * 70}
                        fill="#a855f7"
                        fillOpacity="0.1"
                        stroke="#a855f7"
                        strokeWidth="2.5"
                        transform="rotate(45, 0, 0)"
                      />
                      
                      <line x1="-70" y1="0" x2="70" y2="0" stroke="#94a3b8" strokeWidth="1" />
                      <line x1="0" y1="-70" x2="0" y2="70" stroke="#94a3b8" strokeWidth="1" />
                      
                      {/* OLS解 */}
                      <circle cx="30" cy="-20" r="2.5" fill="#ef4444" />
                      
                      {/* 套索解 */}
                      <circle
                        cx={c < 1.2 ? 0 : 30 - (2 - c) * 10}
                        cy={c < 1.2 ? -c * 35 * 1.4 : -20 - (2 - c) * 8}
                        r="3.5"
                        fill="#f59e0b"
                      />
                      
                      {c < 1.2 && (
                        <text x="5" y={-c * 35 * 1.4 - 8} fontSize="8" fill="#f59e0b" fontWeight="bold">
                          b₁=0
                        </text>
                      )}
                    </svg>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>观察趋势：</strong>
                  <br />
                  • c值越小，菱形越小，套索解越靠近原点（可能落在轴上，某系数=0）
                  <br />
                  • c值越大，菱形越大，套索解远离原点，逐渐接近OLS解
                  <br />
                  • 当样本数据矩阵特征过多，但是只有少数特征对回归模型有贡献，去掉剩下的特征对模型没什么影响
                  <br />
                  • 也就是说，<strong>回归模型只关注系数向量中非零项特征就足够了</strong>，因此区别于岭回归，<strong>套索回归可以进行特征选择</strong>
                </div>
              </div>
            </div>
          )}

          {/* Lp范数形状（图20） */}
          {viewMode === 'lpNorm' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">Lp范数等高线形状变化：从尖峰到正方形</h4>
              
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[0.05, 0.2, 0.5, 1, 1.5, 2, 4, 8, 100].map((p, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: 1, 
                      scale: Math.abs(p - pValue) < 0.2 ? 1.1 : 1,
                      borderColor: Math.abs(p - pValue) < 0.2 ? '#a855f7' : '#e2e8f0'
                    }}
                    className="bg-white rounded-lg p-3 border-2"
                  >
                    <div className="text-xs font-bold text-center mb-2">
                      p = {p < 1 ? p.toFixed(2) : p === 100 ? '∞' : p}
                    </div>
                    <svg width="130" height="130" viewBox="-100 -100 200 200">
                      {/* 坐标轴 */}
                      <line x1="-90" y1="0" x2="90" y2="0" stroke="#cbd5e1" strokeWidth="1" />
                      <line x1="0" y1="-90" x2="0" y2="90" stroke="#cbd5e1" strokeWidth="1" />
                      
                      {/* Lp等高线 */}
                      <motion.path
                        d={generateLpContour(p === 100 ? 20 : p)}
                        fill={p === 1 ? '#a855f7' : p === 2 ? '#10b981' : 'none'}
                        fillOpacity={p === 1 || p === 2 ? 0.15 : 0}
                        stroke={p === 1 ? '#a855f7' : p === 2 ? '#10b981' : '#3b82f6'}
                        strokeWidth="2.5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6 }}
                      />
                      
                      {/* 标注尖点（p≤1） */}
                      {p <= 1 && (
                        <>
                          <circle cx="0" cy="-80" r="3" fill="#ef4444" />
                          <circle cx="80" cy="0" r="3" fill="#ef4444" />
                          <circle cx="0" cy="80" r="3" fill="#ef4444" />
                          <circle cx="-80" cy="0" r="3" fill="#ef4444" />
                        </>
                      )}
                    </svg>
                    <div className="text-xs text-center text-slate-600 mt-1">
                      {p < 1 && '非凸'}
                      {p === 1 && 'L1 套索'}
                      {p === 2 && 'L2 岭'}
                      {p > 2 && p < 100 && '圆角'}
                      {p === 100 && '正方形'}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-teal-50 rounded-lg p-4 border border-teal-200">
                <div className="text-sm text-teal-900">
                  <strong>关键观察：</strong>
                  <br />
                  • <strong>p &lt; 1：</strong>L<sup>p</sup>范数等高线有尖峰，<span className="text-red-600">严格凸性失效，优化困难</span>
                  <br />
                  • <strong>p = 1：</strong>L1是<span className="text-purple-600">最小的凸范数</span>，有尖点在坐标轴 → 稀疏性
                  <br />
                  • <strong>p = 2：</strong>L2光滑圆形，无尖点 → 不产生稀疏解
                  <br />
                  • <strong>p &gt; 2：</strong>等高线逐渐从圆形向正方形演化，严格凸性保持
                  <br />
                  • <strong>p → ∞：</strong>L<sup>∞</sup>范数等高线为正方形，无穷范数严格来讲只有p ≥ 1才是L<sup>p</sup>范数
                  <br />
                  <br />
                  <strong>为何L1正则化产生稀疏性？</strong>
                  <br />
                  L2正则项作为正则项，无法产生稀疏性效果，二维情况面对的等高线是正圆，与正方形相比，<strong>正圆根本没有尖角</strong>，同时OLS等高线和这个正圆相切时，得到任意系数为0的机会几乎为0，这也就是为什么L2正则化不具备稀疏性的原因。
                </div>
              </div>
            </div>
          )}

          {/* 3D正则项（图21-22） */}
          {viewMode === 'l1l2_3d' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">三维空间的L1和L2正则项对比</h4>
              
              <div className="grid md:grid-cols-2 gap-4">
                {/* L1金字塔 */}
                <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                  <h5 className="text-sm font-bold text-center text-purple-900 mb-2">L1正则项（菱形金字塔）</h5>
                  <svg
                    ref={svgRef}
                    width="350"
                    height="350"
                    viewBox="-175 -175 350 350"
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
                  >
                    <g transform="translate(0, 0)">
                      {generateL1Pyramid()}
                      
                      {/* 坐标轴 */}
                      {(() => {
                        const xAxis = project3D(150, 0, 0, 1);
                        const yAxis = project3D(0, 150, 0, 1);
                        const zAxis = project3D(0, 0, 150, 1);
                        const origin = project3D(0, 0, 0, 1);
                        
                        return (
                          <>
                            <line x1={origin.x} y1={origin.y} x2={xAxis.x} y2={xAxis.y} stroke="#64748b" strokeWidth="2" />
                            <line x1={origin.x} y1={origin.y} x2={yAxis.x} y2={yAxis.y} stroke="#64748b" strokeWidth="2" />
                            <line x1={origin.x} y1={origin.y} x2={zAxis.x} y2={zAxis.y} stroke="#64748b" strokeWidth="2" />
                            <text x={xAxis.x + 10} y={xAxis.y + 5} fontSize="14" fill="#64748b" fontWeight="bold">b₁</text>
                            <text x={yAxis.x + 10} y={yAxis.y + 5} fontSize="14" fill="#64748b" fontWeight="bold">b₂</text>
                            <text x={zAxis.x + 10} y={zAxis.y + 5} fontSize="14" fill="#64748b" fontWeight="bold">b₃</text>
                          </>
                        );
                      })()}
                    </g>
                  </svg>
                  <div className="text-xs text-center text-purple-800 mt-2">
                    <strong>大量尖点：</strong>顶点在坐标轴和坐标平面
                  </div>
                </div>

                {/* L2球体 */}
                <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                  <h5 className="text-sm font-bold text-center text-green-900 mb-2">L2正则项（正球体）</h5>
                  <svg
                    width="350"
                    height="350"
                    viewBox="-175 -175 350 350"
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
                  >
                    <g transform="translate(0, 0)">
                      {generateL2Sphere()}
                      
                      {/* 坐标轴 */}
                      {(() => {
                        const xAxis = project3D(150, 0, 0, 1);
                        const yAxis = project3D(0, 150, 0, 1);
                        const zAxis = project3D(0, 0, 150, 1);
                        const origin = project3D(0, 0, 0, 1);
                        
                        return (
                          <>
                            <line x1={origin.x} y1={origin.y} x2={xAxis.x} y2={xAxis.y} stroke="#64748b" strokeWidth="2" />
                            <line x1={origin.x} y1={origin.y} x2={yAxis.x} y2={yAxis.y} stroke="#64748b" strokeWidth="2" />
                            <line x1={origin.x} y1={origin.y} x2={zAxis.x} y2={zAxis.y} stroke="#64748b" strokeWidth="2" />
                            <text x={xAxis.x + 10} y={xAxis.y + 5} fontSize="14" fill="#64748b" fontWeight="bold">b₁</text>
                            <text x={yAxis.x + 10} y={yAxis.y + 5} fontSize="14" fill="#64748b" fontWeight="bold">b₂</text>
                            <text x={zAxis.x + 10} y={zAxis.y + 5} fontSize="14" fill="#64748b" fontWeight="bold">b₃</text>
                          </>
                        );
                      })()}
                    </g>
                  </svg>
                  <div className="text-xs text-center text-green-800 mt-2">
                    <strong>光滑曲面：</strong>无尖点，任意一点抗动，比如计算误差、收敛等等，都会让回归系数不能恰好为0
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                <div className="text-sm text-indigo-900">
                  <strong>3D几何对比：</strong>
                  <br />
                  • <strong className="text-purple-600">L1金字塔：</strong>菱形多面体，存在大量尖点（顶点在坐标轴/平面） → OLS等高线易在尖点相切 → 某些特征系数被稀疏化为0
                  <br />
                  • <strong className="text-green-600">L2球体：</strong>完全光滑的正球体，无尖点 → OLS等高线几乎不会在轴上相切 → 回归系数不能恰好为0
                  <br />
                  <br />
                  <strong>高维推广：</strong>
                  <br />
                  以上论述不仅仅适用于二维、三维甚至更多维度同样适用。图21比较三维空间的L1和L2正则项等高线曲面。
                  <br />
                  <br />
                  <strong>组Lasso（Group Lasso）：</strong>
                  <br />
                  此外，有些问题希望一些特征参数同时为0，或者同时不为0。这时可以设计，组lasso(group lasso)惩罚项来实现这一目标。与传统的lasso回归不同之处在于，
                  组lasso回归在L1正则化项中增加了对特征分组的惩罚项。这个惩罚项是对组内系数的L1范数进行惩罚，从而鼓励组内特征系数共享相同的值或者趋近于零。
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 底部总结 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
        <h4 className="text-lg font-bold text-purple-900 mb-3">🎯 几何视角核心洞察</h4>
        
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white rounded-lg p-3 border border-purple-200">
            <div className="font-semibold text-purple-900 mb-1">📐 约束形状</div>
            <div className="text-purple-800">
              • L1约束：旋转正方形/菱形
              <br />
              • L2约束：正圆/正球
              <br />
              • 尖点位置：坐标轴/平面
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-purple-200">
            <div className="font-semibold text-purple-900 mb-1">✨ 稀疏性原理</div>
            <div className="text-purple-800">
              • 菱形有尖点在坐标轴
              <br />
              • OLS等高线易在尖点相切
              <br />
              • 相切点 → 某系数=0
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-purple-200">
            <div className="font-semibold text-purple-900 mb-1">🔢 Lp范数</div>
            <div className="text-purple-800">
              • p&lt;1：非凸，优化困难
              <br />
              • p=1：最小凸范数，稀疏
              <br />
              • p=2：光滑圆，非稀疏
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
