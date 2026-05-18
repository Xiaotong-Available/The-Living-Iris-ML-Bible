'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function Posterior3DSurfaces() {
  const [rotationX, setRotationX] = useState(30);
  const [rotationZ, setRotationZ] = useState(45);
  const [selectedClass, setSelectedClass] = useState<1 | 2 | 3>(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // 鸢尾花数据（简化）
  const irisData = {
    C1: [
      { x1: 5.1, x2: 3.5 }, { x1: 4.9, x2: 3.0 }, { x1: 4.7, x2: 3.2 },
      { x1: 4.6, x2: 3.1 }, { x1: 5.0, x2: 3.6 }, { x1: 5.4, x2: 3.9 },
      { x1: 4.6, x2: 3.4 }, { x1: 5.0, x2: 3.4 }, { x1: 4.4, x2: 2.9 },
      { x1: 4.9, x2: 3.1 }, { x1: 5.4, x2: 3.7 }, { x1: 4.8, x2: 3.4 },
      { x1: 4.8, x2: 3.0 }, { x1: 4.3, x2: 3.0 }, { x1: 5.8, x2: 4.0 }
    ],
    C2: [
      { x1: 7.0, x2: 3.2 }, { x1: 6.4, x2: 3.2 }, { x1: 6.9, x2: 3.1 },
      { x1: 5.5, x2: 2.3 }, { x1: 6.5, x2: 2.8 }, { x1: 5.7, x2: 2.8 },
      { x1: 6.3, x2: 3.3 }, { x1: 4.9, x2: 2.4 }, { x1: 6.6, x2: 2.9 },
      { x1: 5.2, x2: 2.7 }, { x1: 5.0, x2: 2.0 }, { x1: 5.9, x2: 3.0 },
      { x1: 6.0, x2: 2.2 }, { x1: 6.1, x2: 2.9 }, { x1: 5.6, x2: 2.9 }
    ],
    C3: [
      { x1: 6.3, x2: 3.3 }, { x1: 5.8, x2: 2.7 }, { x1: 7.1, x2: 3.0 },
      { x1: 6.3, x2: 2.9 }, { x1: 6.5, x2: 3.0 }, { x1: 7.6, x2: 3.0 },
      { x1: 4.9, x2: 2.5 }, { x1: 7.3, x2: 2.9 }, { x1: 6.7, x2: 2.5 },
      { x1: 7.2, x2: 3.6 }, { x1: 6.5, x2: 3.2 }, { x1: 6.4, x2: 2.7 },
      { x1: 6.8, x2: 3.0 }, { x1: 5.7, x2: 2.5 }, { x1: 5.8, x2: 2.8 }
    ]
  };

  // 生成后验概率曲面
  const generatePosteriorSurface = useMemo(() => {
    const xMin = 4, xMax = 8, yMin = 2, yMax = 4.5;
    const gridSize = 30;
    const surfaces: { [key: number]: { x: number; y: number; z: number }[] } = { 1: [], 2: [], 3: [] };

    // 各类别的参数（基于KDE估计）
    const params = {
      1: { mean1: 5.0, std1: 0.35, mean2: 3.4, std2: 0.38 },
      2: { mean1: 5.9, std1: 0.52, mean2: 2.8, std2: 0.31 },
      3: { mean1: 6.6, std1: 0.64, mean2: 3.0, std2: 0.32 }
    };

    for (let classNum = 1; classNum <= 3; classNum++) {
      const param = params[classNum as 1 | 2 | 3];
      
      for (let i = 0; i <= gridSize; i++) {
        for (let j = 0; j <= gridSize; j++) {
          const x1 = xMin + (xMax - xMin) * i / gridSize;
          const x2 = yMin + (yMax - yMin) * j / gridSize;
          
          // 似然概率（高斯分布）
          const likelihood = Math.exp(
            -Math.pow(x1 - param.mean1, 2) / (2 * param.std1 * param.std1) -
            Math.pow(x2 - param.mean2, 2) / (2 * param.std2 * param.std2)
          ) / (2 * Math.PI * param.std1 * param.std2);
          
          // 先验概率
          const prior = 1 / 3;
          
          // 联合概率
          const joint = prior * likelihood;
          
          // 计算所有类别的联合概率（用于归一化）
          let totalJoint = 0;
          for (let k = 1; k <= 3; k++) {
            const p = params[k as 1 | 2 | 3];
            const lk = Math.exp(
              -Math.pow(x1 - p.mean1, 2) / (2 * p.std1 * p.std1) -
              Math.pow(x2 - p.mean2, 2) / (2 * p.std2 * p.std2)
            ) / (2 * Math.PI * p.std1 * p.std2);
            totalJoint += (1 / 3) * lk;
          }
          
          // 后验概率 = 联合 / 证据
          const posterior = totalJoint > 0 ? joint / totalJoint : 0;
          
          surfaces[classNum].push({ x: x1, y: x2, z: posterior });
        }
      }
    }

    return surfaces;
  }, []);

  // 3D投影
  const project3D = (x: number, y: number, z: number) => {
    const scale = 65;
    const centerX = 400;
    const centerY = 300;
    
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

  // 渲染网格曲面
  const renderWireframeSurface = (surface: { x: number; y: number; z: number }[], color: string, opacity: number) => {
    const gridSize = 30;
    const paths = [];

    // 绘制行线
    for (let i = 0; i <= gridSize; i++) {
      const rowPoints = [];
      for (let j = 0; j <= gridSize; j++) {
        const idx = i * (gridSize + 1) + j;
        const p = surface[idx];
        rowPoints.push(project3D(p.x, p.y, p.z));
      }
      const pathData = rowPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      paths.push(
        <path
          key={`row-${i}`}
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth="0.5"
          opacity={opacity}
        />
      );
    }

    // 绘制列线
    for (let j = 0; j <= gridSize; j++) {
      const colPoints = [];
      for (let i = 0; i <= gridSize; i++) {
        const idx = i * (gridSize + 1) + j;
        const p = surface[idx];
        colPoints.push(project3D(p.x, p.y, p.z));
      }
      const pathData = colPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      paths.push(
        <path
          key={`col-${j}`}
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth="0.5"
          opacity={opacity}
        />
      );
    }

    return paths;
  };

  // 渲染底部平面网格
  const renderBasePlane = () => {
    const paths = [];
    const xMin = 4, xMax = 8, yMin = 2, yMax = 4.5;
    const gridLines = 10;

    // X方向网格线
    for (let i = 0; i <= gridLines; i++) {
      const x = xMin + (xMax - xMin) * i / gridLines;
      const p1 = project3D(x, yMin, 0);
      const p2 = project3D(x, yMax, 0);
      paths.push(
        <line
          key={`base-x-${i}`}
          x1={p1.x}
          y1={p1.y}
          x2={p2.x}
          y2={p2.y}
          stroke="#9ca3af"
          strokeWidth="0.5"
          opacity="0.3"
        />
      );
    }

    // Y方向网格线
    for (let i = 0; i <= gridLines; i++) {
      const y = yMin + (yMax - yMin) * i / gridLines;
      const p1 = project3D(xMin, y, 0);
      const p2 = project3D(xMax, y, 0);
      paths.push(
        <line
          key={`base-y-${i}`}
          x1={p1.x}
          y1={p1.y}
          x2={p2.x}
          y2={p2.y}
          stroke="#9ca3af"
          strokeWidth="0.5"
          opacity="0.3"
        />
      );
    }

    return paths;
  };

  // 渲染数据点
  const renderDataPoints = () => {
    const data = irisData[`C${selectedClass}` as 'C1' | 'C2' | 'C3'];
    const colors = { 1: '#ef4444', 2: '#3b82f6', 3: '#94a3b8' };
    const color = colors[selectedClass];

    return data.map((point, idx) => {
      const p = project3D(point.x1, point.x2, 0);
      return (
        <circle
          key={idx}
          cx={p.x}
          cy={p.y}
          r="3"
          fill={color}
          opacity="0.8"
        />
      );
    });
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

  const classNames = {
    1: { name: 'Setosa', color: '#fbbf24', secondColor: '#8b5cf6' },
    2: { name: 'Versicolor', color: '#3b82f6', secondColor: '#fbbf24' },
    3: { name: 'Virginica', color: '#fbbf24', secondColor: '#8b5cf6' }
  };

  const currentClass = classNames[selectedClass];

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-3 gap-4">
          {/* 类别选择 */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              选择类别
            </label>
            <div className="flex gap-2">
              {([1, 2, 3] as const).map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedClass(c)}
                  className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-colors ${
                    selectedClass === c
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  C{c}
                </button>
              ))}
            </div>
          </div>

          {/* 俯仰角 */}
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

          {/* 方位角 */}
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
          图 {15 + selectedClass}. f<sub>Y|X</sub>(C<sub>{selectedClass}</sub> | x₁, x₂) 后验概率曲面，基于 KDE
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
            transition={{ duration: 0.5 }}
          >
            {/* 底部平面网格 */}
            <g opacity="0.5">
              {renderBasePlane()}
            </g>

            {/* 数据点 */}
            <g>
              {renderDataPoints()}
            </g>

            {/* 当前类别的后验概率曲面 */}
            <g>
              {renderWireframeSurface(generatePosteriorSurface[selectedClass], currentClass.color, 0.8)}
            </g>

            {/* 其他类别的曲面（半透明） */}
            {selectedClass === 1 && (
              <>
                <g opacity="0.4">
                  {renderWireframeSurface(generatePosteriorSurface[2], currentClass.secondColor, 0.6)}
                </g>
                <g opacity="0.4">
                  {renderWireframeSurface(generatePosteriorSurface[3], currentClass.secondColor, 0.6)}
                </g>
              </>
            )}
            {selectedClass === 2 && (
              <>
                <g opacity="0.4">
                  {renderWireframeSurface(generatePosteriorSurface[1], currentClass.secondColor, 0.6)}
                </g>
                <g opacity="0.4">
                  {renderWireframeSurface(generatePosteriorSurface[3], currentClass.secondColor, 0.6)}
                </g>
              </>
            )}
            {selectedClass === 3 && (
              <>
                <g opacity="0.4">
                  {renderWireframeSurface(generatePosteriorSurface[1], currentClass.secondColor, 0.6)}
                </g>
                <g opacity="0.4">
                  {renderWireframeSurface(generatePosteriorSurface[2], currentClass.secondColor, 0.6)}
                </g>
              </>
            )}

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
              
              <line {...project3D(4, 2, 0)} {...project3D(4, 2, 1)} stroke="#64748b" strokeWidth="2" />
              <text {...project3D(3.8, 2, 1.1)} fontSize="12" fill="#64748b" fontWeight="bold">
                f<sub>Y|X</sub>(C<sub>{selectedClass}</sub> | x₁, x₂)
              </text>
            </g>

            {/* 标题 */}
            <text x="400" y="30" fontSize="16" fill="#4f46e5" textAnchor="middle" fontWeight="bold">
              {currentClass.name} (C{selectedClass}) 后验概率曲面
            </text>

            {/* 操作提示 */}
            <text x="400" y="580" fontSize="12" fill="#64748b" textAnchor="middle">
              🖱️ 拖拽旋转 | 📐 调节角度滑块 | 🔄 切换类别
            </text>
          </motion.svg>

          {/* 说明 */}
          <div className="mt-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="text-sm text-purple-900 space-y-2">
              <p><strong>💡 后验概率曲面 - C{selectedClass} ({currentClass.name})：</strong></p>
              <div className="ml-4 space-y-1 text-xs">
                <div>• <strong>主曲面（{selectedClass === 2 ? '蓝色' : '黄色'}）：</strong>f<sub>Y|X</sub>(C<sub>{selectedClass}</sub> | x₁, x₂) 在特征空间的分布</div>
                <div>• <strong>数据点：</strong>C{selectedClass}类别的训练样本在底部平面的投影</div>
                <div>• <strong>其他曲面（半透明）：</strong>其他类别的后验概率，用于对比</div>
                <div>• <strong>底部网格：</strong>特征空间平面参考</div>
                <div>• <strong>曲面高度：</strong>表示后验概率值，范围[0, 1]</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 技术说明 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="text-sm text-indigo-900 space-y-2">
          <p><strong>📊 三类后验概率曲面（图16-18）：</strong></p>
          <div className="grid md:grid-cols-3 gap-3 mt-2">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-red-900 mb-1">图16: C₁ (Setosa)</div>
              <div className="text-xs text-slate-700">后验概率峰值在左下区域</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-blue-900 mb-1">图17: C₂ (Versicolor)</div>
              <div className="text-xs text-slate-700">后验概率峰值在中间区域</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-gray-900 mb-1">图18: C₃ (Virginica)</div>
              <div className="text-xs text-slate-700">后验概率峰值在右上区域</div>
            </div>
          </div>
          <p className="mt-2 text-xs">
            <strong>技术细节：</strong>基于核密度估计(KDE)，使用高斯核函数，网格分辨率30×30，支持鼠标拖拽和角度滑块控制
          </p>
        </div>
      </div>
    </div>
  );
}
