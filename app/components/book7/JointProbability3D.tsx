'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function JointProbability3D() {
  const [rotationX, setRotationX] = useState(45);
  const [rotationZ, setRotationZ] = useState(30);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [animatePhase, setAnimatePhase] = useState(0);

  // 生成联合概率曲面数据
  const { surfaceC1, surfaceC2 } = useMemo(() => {
    const xMin = 4, xMax = 8, yMin = 2, yMax = 4.5;
    const gridSize = 25;
    const surfaceC1 = [];
    const surfaceC2 = [];

    for (let i = 0; i <= gridSize; i++) {
      for (let j = 0; j <= gridSize; j++) {
        const x = xMin + (xMax - xMin) * i / gridSize;
        const y = yMin + (yMax - yMin) * j / gridSize;
        
        // C1联合概率 = 先验 × 似然
        const prior1 = 1/3;
        const likelihood1 = Math.exp(-Math.pow(x - 5, 2) / 0.5 - Math.pow(y - 3.4, 2) / 0.3);
        const zC1 = prior1 * likelihood1;
        surfaceC1.push({ x, y, z: zC1 });
        
        // C2联合概率
        const prior2 = 1/3;
        const likelihood2 = Math.exp(-Math.pow(x - 6.5, 2) / 0.8 - Math.pow(y - 2.8, 2) / 0.25);
        const zC2 = prior2 * likelihood2;
        surfaceC2.push({ x, y, z: zC2 });
      }
    }

    return { surfaceC1, surfaceC2 };
  }, []);

  // 3D投影
  const project3D = (x: number, y: number, z: number) => {
    const scale = 60;
    const centerX = 350;
    const centerY = 250;
    
    const radX = (rotationX * Math.PI) / 180;
    const radZ = (rotationZ * Math.PI) / 180;
    
    const nx = (x - 6) * scale;
    const ny = (y - 3.2) * scale;
    const nz = z * scale * 3;
    
    const y1 = ny * Math.cos(radX) - nz * Math.sin(radX);
    const z1 = ny * Math.sin(radX) + nz * Math.cos(radX);
    
    const x2 = nx * Math.cos(radZ) - y1 * Math.sin(radZ);
    const y2 = nx * Math.sin(radZ) + y1 * Math.cos(radZ);
    
    return { x: centerX + x2, y: centerY - y2, depth: z1 };
  };

  // 渲染填充曲面（使用三角形网格）
  const renderFilledSurface = (surface: { x: number; y: number; z: number }[], color: string) => {
    const gridSize = 25;
    const triangles = [];

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const idx1 = i * (gridSize + 1) + j;
        const idx2 = idx1 + 1;
        const idx3 = (i + 1) * (gridSize + 1) + j;
        const idx4 = idx3 + 1;

        const p1 = project3D(surface[idx1].x, surface[idx1].y, surface[idx1].z);
        const p2 = project3D(surface[idx2].x, surface[idx2].y, surface[idx2].z);
        const p3 = project3D(surface[idx3].x, surface[idx3].y, surface[idx3].z);
        const p4 = project3D(surface[idx4].x, surface[idx4].y, surface[idx4].z);

        // 第一个三角形
        triangles.push({
          path: `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Z`,
          depth: (p1.depth + p2.depth + p3.depth) / 3
        });

        // 第二个三角形
        triangles.push({
          path: `M ${p2.x} ${p2.y} L ${p4.x} ${p4.y} L ${p3.x} ${p3.y} Z`,
          depth: (p2.depth + p4.depth + p3.depth) / 3
        });
      }
    }

    // 按深度排序（画家算法）
    triangles.sort((a, b) => a.depth - b.depth);

    return triangles.map((tri, idx) => (
      <path
        key={idx}
        d={tri.path}
        fill={color}
        fillOpacity="0.6"
        stroke={color}
        strokeWidth="0.3"
        strokeOpacity="0.8"
      />
    ));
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

  // 动画演示
  const phases = [
    { name: "先验概率", desc: "p(C₁) = p(C₂) = 1/3" },
    { name: "似然概率", desc: "f(x|C_k) - 特征在各类别的分布" },
    { name: "联合概率", desc: "f(C_k, x) = p(C_k) × f(x|C_k)" }
  ];

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-2 gap-4">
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

      {/* 动画演示控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <label className="text-sm font-semibold text-slate-700 mb-3 block">
          公式演示阶段：{phases[animatePhase].name}
        </label>
        <div className="flex gap-2">
          {phases.map((phase, idx) => (
            <button
              key={idx}
              onClick={() => setAnimatePhase(idx)}
              className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-colors ${
                animatePhase === idx
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {phase.name}
            </button>
          ))}
        </div>
        <div className="mt-2 text-xs text-slate-600 text-center">
          {phases[animatePhase].desc}
        </div>
      </div>

      {/* 3D可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          联合概率3D曲面：f(C<sub>k</sub>, x) = p(C<sub>k</sub>) × f(x | C<sub>k</sub>)
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-green-200">
          <motion.svg
            width="700"
            height="500"
            viewBox="0 0 700 500"
            className="cursor-move"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{ touchAction: 'none' }}
          >
            {/* 坐标轴 */}
            <g>
              <line {...project3D(4, 3.2, 0)} {...project3D(8, 3.2, 0)} stroke="#64748b" strokeWidth="2" />
              <text {...project3D(8.3, 3.2, 0)} fontSize="12" fill="#64748b" fontWeight="bold">x₁</text>
              
              <line {...project3D(6, 2, 0)} {...project3D(6, 4.5, 0)} stroke="#64748b" strokeWidth="2" />
              <text {...project3D(6, 4.8, 0)} fontSize="12" fill="#64748b" fontWeight="bold">x₂</text>
              
              <line {...project3D(6, 3.2, 0)} {...project3D(6, 3.2, 0.4)} stroke="#64748b" strokeWidth="2" />
              <text {...project3D(6, 3.2, 0.45)} fontSize="12" fill="#64748b" fontWeight="bold">P</text>
            </g>

            {/* C1曲面 (黄色) */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: animatePhase >= 2 ? 1 : 0.3 }}
              transition={{ duration: 0.5 }}
            >
              {renderFilledSurface(surfaceC1, '#fbbf24')}
            </motion.g>

            {/* C2曲面 (蓝色) */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: animatePhase >= 2 ? 1 : 0.3 }}
              transition={{ duration: 0.5 }}
            >
              {renderFilledSurface(surfaceC2, '#3b82f6')}
            </motion.g>

            {/* 公式标注 */}
            <motion.text
              x="350"
              y="30"
              fontSize="14"
              fill="#10b981"
              textAnchor="middle"
              fontWeight="bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={animatePhase}
            >
              {animatePhase === 0 && "先验：p(C₁) = p(C₂) = 1/3"}
              {animatePhase === 1 && "似然：f(x|C_k) 特征分布"}
              {animatePhase === 2 && "联合：f(C_k, x) = p(C_k) × f(x|C_k)"}
            </motion.text>

            <text x="350" y="480" fontSize="12" fill="#64748b" textAnchor="middle">
              🖱️ 拖拽旋转 | 📊 切换阶段查看公式构成
            </text>
          </motion.svg>

          {/* 说明 */}
          <div className="mt-4 bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="text-sm text-green-900 space-y-2">
              <p><strong>💡 联合概率 = 先验 × 似然：</strong></p>
              <div className="ml-4 space-y-1 text-xs">
                <div>• <strong>黄色曲面：</strong>f(C₁, x) = (1/3) × f(x|C₁)</div>
                <div>• <strong>蓝色曲面：</strong>f(C₂, x) = (1/3) × f(x|C₂)</div>
                <div>• <strong>曲面高度：</strong>表示联合概率密度值</div>
                <div>• <strong>决策规则：</strong>比较两个曲面高度，选择更高者</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 公式说明 */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
        <div className="text-sm text-green-900 space-y-2">
          <p><strong>📐 从联合概率到分类决策：</strong></p>
          <div className="ml-4 space-y-1 text-xs">
            <div>1️⃣ <strong>联合概率：</strong>f(C<sub>k</sub>, x) = p(C<sub>k</sub>) × f(x | C<sub>k</sub>)</div>
            <div>2️⃣ <strong>后验正比于联合：</strong>f(C<sub>k</sub> | x) ∝ f(C<sub>k</sub>, x)</div>
            <div>3️⃣ <strong>分类决策：</strong>ŷ = arg max f(C<sub>k</sub>, x)</div>
            <div>4️⃣ <strong>空间解释：</strong>比较曲面高度，取最高点对应的类别</div>
          </div>
        </div>
      </div>
    </div>
  );
}
