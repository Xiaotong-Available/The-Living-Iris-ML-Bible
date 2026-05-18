'use client';
import React, { useState, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function BayesianPosterior3D() {
  const [rotationX, setRotationX] = useState(45);
  const [rotationZ, setRotationZ] = useState(30);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showSurface, setShowSurface] = useState<'both' | 'C1' | 'C2'>('both');

  // 生成后验概率曲面数据
  const generateSurface = useMemo(() => {
    const xMin = 4, xMax = 8, yMin = 2, yMax = 4.5;
    const gridSize = 30;
    const surfaceC1: { x: number; y: number; z: number }[] = [];
    const surfaceC2: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i <= gridSize; i++) {
      for (let j = 0; j <= gridSize; j++) {
        const x = xMin + (xMax - xMin) * i / gridSize;
        const y = yMin + (yMax - yMin) * j / gridSize;
        
        // C1后验概率（简化模型）
        const zC1 = Math.exp(-Math.pow(x - 5, 2) / 0.5 - Math.pow(y - 3.4, 2) / 0.3);
        surfaceC1.push({ x, y, z: zC1 });
        
        // C2后验概率
        const zC2 = Math.exp(-Math.pow(x - 6.5, 2) / 0.8 - Math.pow(y - 2.8, 2) / 0.25);
        surfaceC2.push({ x, y, z: zC2 });
      }
    }

    return { surfaceC1, surfaceC2, gridSize };
  }, []);

  // 3D到2D投影
  const project3D = (x: number, y: number, z: number) => {
    const scale = 60;
    const centerX = 350;
    const centerY = 250;
    
    // 旋转矩阵
    const radX = (rotationX * Math.PI) / 180;
    const radZ = (rotationZ * Math.PI) / 180;
    
    // 归一化坐标
    const nx = (x - 6) * scale;
    const ny = (y - 3.2) * scale;
    const nz = z * scale * 2;
    
    // 绕X轴旋转
    const y1 = ny * Math.cos(radX) - nz * Math.sin(radX);
    const z1 = ny * Math.sin(radX) + nz * Math.cos(radX);
    
    // 绕Z轴旋转
    const x2 = nx * Math.cos(radZ) - y1 * Math.sin(radZ);
    const y2 = nx * Math.sin(radZ) + y1 * Math.cos(radZ);
    
    return {
      x: centerX + x2,
      y: centerY - y2,
      depth: z1
    };
  };

  // 绘制网格曲面
  const renderSurface = (surface: { x: number; y: number; z: number }[], color: string, opacity: number) => {
    const { gridSize } = generateSurface;
    const paths: JSX.Element[] = [];

    // 绘制网格线
    for (let i = 0; i <= gridSize; i++) {
      const rowPoints: { x: number; y: number; depth: number }[] = [];
      const colPoints: { x: number; y: number; depth: number }[] = [];
      
      for (let j = 0; j <= gridSize; j++) {
        const idxRow = i * (gridSize + 1) + j;
        const idxCol = j * (gridSize + 1) + i;
        
        const pRow = surface[idxRow];
        const pCol = surface[idxCol];
        
        rowPoints.push(project3D(pRow.x, pRow.y, pRow.z));
        colPoints.push(project3D(pCol.x, pCol.y, pCol.z));
      }
      
      // 行线
      const rowPath = rowPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      paths.push(
        <path
          key={`row-${i}`}
          d={rowPath}
          fill="none"
          stroke={color}
          strokeWidth="0.5"
          opacity={opacity * 0.6}
        />
      );
      
      // 列线
      const colPath = colPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      paths.push(
        <path
          key={`col-${i}`}
          d={colPath}
          fill="none"
          stroke={color}
          strokeWidth="0.5"
          opacity={opacity * 0.6}
        />
      );
    }

    return paths;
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
          {/* 旋转X */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              俯仰角度 X: {rotationX.toFixed(0)}°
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

          {/* 旋转Z */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              方位角度 Z: {rotationZ.toFixed(0)}°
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

          {/* 曲面选择 */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              显示曲面
            </label>
            <div className="flex gap-2">
              {(['both', 'C1', 'C2'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setShowSurface(type)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    showSurface === type
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {type === 'both' ? '两者' : type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3D可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          后验概率曲面：可拖拽旋转的3D视图
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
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
              {/* X轴 */}
              <line
                {...project3D(4, 3.2, 0)}
                {...project3D(8, 3.2, 0)}
                stroke="#64748b"
                strokeWidth="2"
              />
              <text
                {...project3D(8.2, 3.2, 0)}
                fontSize="12"
                fill="#64748b"
                fontWeight="bold"
              >
                x₁
              </text>

              {/* Y轴 */}
              <line
                {...project3D(6, 2, 0)}
                {...project3D(6, 4.5, 0)}
                stroke="#64748b"
                strokeWidth="2"
              />
              <text
                {...project3D(6, 4.7, 0)}
                fontSize="12"
                fill="#64748b"
                fontWeight="bold"
              >
                x₂
              </text>

              {/* Z轴 */}
              <line
                {...project3D(6, 3.2, 0)}
                {...project3D(6, 3.2, 1)}
                stroke="#64748b"
                strokeWidth="2"
              />
              <text
                {...project3D(6, 3.2, 1.1)}
                fontSize="12"
                fill="#64748b"
                fontWeight="bold"
              >
                P
              </text>
            </g>

            {/* C1曲面 (黄色) */}
            {(showSurface === 'both' || showSurface === 'C1') && (
              <g>
                {renderSurface(generateSurface.surfaceC1, '#fbbf24', 0.8)}
              </g>
            )}

            {/* C2曲面 (蓝色) */}
            {(showSurface === 'both' || showSurface === 'C2') && (
              <g>
                {renderSurface(generateSurface.surfaceC2, '#3b82f6', 0.8)}
              </g>
            )}

            {/* 决策边界标注 */}
            {showSurface === 'both' && (
              <text x="350" y="30" fontSize="14" fill="#10b981" textAnchor="middle" fontWeight="bold">
                决策边界：f(C₁|x) = f(C₂|x)
              </text>
            )}

            {/* 操作提示 */}
            <text x="350" y="480" fontSize="12" fill="#64748b" textAnchor="middle">
              🖱️ 拖拽旋转 | 📐 使用滑块精确调节角度
            </text>
          </motion.svg>

          {/* 说明 */}
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-200">
              <div className="text-sm text-yellow-900">
                <strong>黄色曲面：</strong>f<sub>Y|χ</sub>(C₁ | x₁, x₂)
                <div className="text-xs mt-1">Setosa类的后验概率</div>
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="text-sm text-blue-900">
                <strong>蓝色曲面：</strong>f<sub>Y|χ</sub>(C₂ | x₁, x₂)
                <div className="text-xs mt-1">Versicolor类的后验概率</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 交互说明 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <div className="text-sm text-blue-900 space-y-2">
          <p><strong>💡 3D可视化特点：</strong></p>
          <div className="ml-4 space-y-1">
            <div>• <strong>实时旋转：</strong>拖拽画布或使用滑块旋转视角，观察曲面形状</div>
            <div>• <strong>曲面对比：</strong>切换显示单个或两个后验概率曲面</div>
            <div>• <strong>决策边界：</strong>两个曲面相交处即为决策边界</div>
            <div>• <strong>空间关系：</strong>旋转可以看到曲面高度变化和空间分布</div>
          </div>
        </div>
      </div>
    </div>
  );
}
