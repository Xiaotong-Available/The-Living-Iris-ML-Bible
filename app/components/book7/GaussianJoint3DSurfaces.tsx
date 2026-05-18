'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function GaussianJoint3DSurfaces() {
  const [rotationX, setRotationX] = useState(30);
  const [rotationZ, setRotationZ] = useState(45);
  const [selectedClass, setSelectedClass] = useState<1 | 2 | 3>(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // 类别参数
  const classParams = {
    1: { name: 'Setosa', color: '#8b5cf6', mu1: 5.0, sigma1: 0.35, mu2: 3.4, sigma2: 0.38, prior: 1/3 },
    2: { name: 'Versicolor', color: '#8b5cf6', mu1: 5.9, sigma1: 0.52, mu2: 2.8, sigma2: 0.31, prior: 1/3 },
    3: { name: 'Virginica', color: '#8b5cf6', mu1: 6.6, sigma1: 0.64, mu2: 3.0, sigma2: 0.32, prior: 1/3 }
  };

  const currentClass = classParams[selectedClass];

  // 生成联合概率曲面
  const surfaceData = useMemo(() => {
    const xMin = 4, xMax = 8, yMin = 2, yMax = 4.5;
    const gridSize = 30;
    const surface = [];

    for (let i = 0; i <= gridSize; i++) {
      for (let j = 0; j <= gridSize; j++) {
        const x1 = xMin + (xMax - xMin) * i / gridSize;
        const x2 = yMin + (yMax - yMin) * j / gridSize;
        
        // 高斯似然
        const likelihood = Math.exp(
          -Math.pow(x1 - currentClass.mu1, 2) / (2 * currentClass.sigma1 * currentClass.sigma1) -
          Math.pow(x2 - currentClass.mu2, 2) / (2 * currentClass.sigma2 * currentClass.sigma2)
        ) / (2 * Math.PI * currentClass.sigma1 * currentClass.sigma2);
        
        // 联合概率 = 先验 × 似然
        const joint = currentClass.prior * likelihood;
        
        surface.push({ x: x1, y: x2, z: joint });
      }
    }
    return surface;
  }, [selectedClass, currentClass.mu1, currentClass.mu2, currentClass.sigma1, currentClass.sigma2, currentClass.prior]);

  // 3D投影
  const project3D = (x: number, y: number, z: number) => {
    const scale = 65;
    const centerX = 400;
    const centerY = 300;
    
    const radX = (rotationX * Math.PI) / 180;
    const radZ = (rotationZ * Math.PI) / 180;
    
    const nx = (x - 6) * scale;
    const ny = (y - 3.2) * scale;
    const nz = z * scale * 10;
    
    const y1 = ny * Math.cos(radX) - nz * Math.sin(radX);
    const z1 = ny * Math.sin(radX) + nz * Math.cos(radX);
    
    const x2 = nx * Math.cos(radZ) - y1 * Math.sin(radZ);
    const y2 = nx * Math.sin(radZ) + y1 * Math.cos(radZ);
    
    return { x: centerX + x2, y: centerY - y2, depth: z1 };
  };

  // 渲染网格曲面
  const renderWireframeSurface = () => {
    const gridSize = 30;
    const paths = [];

    for (let i = 0; i <= gridSize; i += 2) {
      const rowPoints = [];
      for (let j = 0; j <= gridSize; j++) {
        const idx = i * (gridSize + 1) + j;
        const p = surfaceData[idx];
        rowPoints.push(project3D(p.x, p.y, p.z));
      }
      const pathData = rowPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      paths.push(
        <path key={`row-${i}`} d={pathData} fill="none" stroke={currentClass.color} strokeWidth="1" opacity="0.6" />
      );
    }

    for (let j = 0; j <= gridSize; j += 2) {
      const colPoints = [];
      for (let i = 0; i <= gridSize; i++) {
        const idx = i * (gridSize + 1) + j;
        const p = surfaceData[idx];
        colPoints.push(project3D(p.x, p.y, p.z));
      }
      const pathData = colPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      paths.push(
        <path key={`col-${j}`} d={pathData} fill="none" stroke={currentClass.color} strokeWidth="1" opacity="0.6" />
      );
    }

    return paths;
  };

  // 渲染数据点
  const renderDataPoints = () => {
    const data = classParams[selectedClass];
    const points = [];
    const count = 15;
    
    for (let i = 0; i < count; i++) {
      const x1 = data.mu1 + (Math.random() - 0.5) * data.sigma1 * 3;
      const x2 = data.mu2 + (Math.random() - 0.5) * data.sigma2 * 3;
      const p = project3D(x1, x2, 0);
      points.push(
        <circle key={i} cx={p.x} cy={p.y} r="2" fill="#ffffff" opacity="0.8" />
      );
    }
    return points;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setRotationZ(rotationZ + dx * 0.5);
    setRotationX(Math.max(-90, Math.min(90, rotationX - dy * 0.5)));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">选择类别</label>
            <div className="flex gap-2">
              {([1, 2, 3] as const).map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedClass(c)}
                  className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-colors ${
                    selectedClass === c ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  C{c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              俯仰角 X: {rotationX.toFixed(0)}°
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
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              方位角 Z: {rotationZ.toFixed(0)}°
            </label>
            <input
              type="range"
              min="0"
              max="360"
              value={rotationZ}
              onChange={(e) => setRotationZ(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* 3D可视化 */}
      <motion.div
        className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        key={selectedClass}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          图 {24 + selectedClass}. f<sub>X₁,X₂,Y</sub>(x₁, x₂, C{selectedClass}) 概率密度曲面，基于高斯分布
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
          <motion.svg
            width="800"
            height="600"
            viewBox="0 0 800 600"
            className="cursor-move"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{ touchAction: 'none' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* 数据点 */}
            <g>{renderDataPoints()}</g>

            {/* 曲面 */}
            <g>{renderWireframeSurface()}</g>

            {/* 坐标轴 */}
            <g>
              <line {...project3D(4, 3.2, 0)} {...project3D(8, 3.2, 0)} stroke="#64748b" strokeWidth="2" />
              <text {...project3D(8.3, 3.2, 0)} fontSize="12" fill="#64748b" fontWeight="bold">
                Sepal length, x₁ (cm)
              </text>
              
              <line {...project3D(6, 2, 0)} {...project3D(6, 4.5, 0)} stroke="#64748b" strokeWidth="2" />
              <text {...project3D(6, 4.8, 0)} fontSize="12" fill="#64748b" fontWeight="bold">
                Sepal width, x₂ (cm)
              </text>
              
              <line {...project3D(4, 2, 0)} {...project3D(4, 2, 0.6)} stroke="#64748b" strokeWidth="2" />
              <text {...project3D(3.8, 2, 0.65)} fontSize="12" fill="#64748b" fontWeight="bold">
                f<sub>X₁,X₂,Y</sub>(x₁, x₂, C{selectedClass})
              </text>
            </g>

            {/* 标题 */}
            <text x="400" y="30" fontSize="16" fill="#7c3aed" textAnchor="middle" fontWeight="bold">
              联合概率密度曲面: C{selectedClass} ({currentClass.name})
            </text>

            {/* 操作提示 */}
            <text x="400" y="580" fontSize="12" fill="#64748b" textAnchor="middle">
              🖱️ 拖拽旋转 | 📐 调节角度 | 🔄 切换类别
            </text>
          </motion.svg>

          {/* 说明 */}
          <div className="mt-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="text-sm text-purple-900">
              <strong>💡 联合概率密度 - C{selectedClass} ({currentClass.name})：</strong>
              <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
                <div>
                  • <strong>公式：</strong>f(x₁, x₂, C{selectedClass}) = p(C{selectedClass}) × f(x₁|C{selectedClass}) × f(x₂|C{selectedClass})
                </div>
                <div>
                  • <strong>先验概率：</strong>p(C{selectedClass}) = {currentClass.prior.toFixed(3)}
                </div>
                <div>
                  • <strong>参数：</strong>μ₁={currentClass.mu1}, σ₁={currentClass.sigma1}, μ₂={currentClass.mu2}, σ₂={currentClass.sigma2}
                </div>
                <div>
                  • <strong>曲面峰值：</strong>位于(μ₁, μ₂)处，高度由先验×似然决定
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 技术说明 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <div className="text-sm text-purple-900 space-y-2">
          <p><strong>📊 三类联合概率密度曲面（图25-27）：</strong></p>
          <div className="grid md:grid-cols-3 gap-3 mt-2">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-1">图25: f(x₁, x₂, C₁)</div>
              <div className="text-xs text-slate-700">Setosa联合概率，峰值在(5.0, 3.4)</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-1">图26: f(x₁, x₂, C₂)</div>
              <div className="text-xs text-slate-700">Versicolor联合概率，峰值在(5.9, 2.8)</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-1">图27: f(x₁, x₂, C₃)</div>
              <div className="text-xs text-slate-700">Virginica联合概率，峰值在(6.6, 3.0)</div>
            </div>
          </div>
          <p className="mt-2 text-xs">
            <strong>分类依据：</strong>比较三个曲面在测试点(x₁, x₂)处的高度，选择最高者对应的类别。这等价于最大化联合概率。
          </p>
        </div>
      </div>
    </div>
  );
}
