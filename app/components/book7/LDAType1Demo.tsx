'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function LDAType1Demo() {
  const [view, setView] = useState<'2d' | '3d' | 'both'>('both');
  const [rotationX, setRotationX] = useState(30);
  const [rotationZ, setRotationZ] = useState(45);

  // 第一类LDA参数（Σ₁ = Σ₂ = σ²I）
  const params = {
    mu1: [-1, 0],
    mu2: [2, 0],
    sigma: 1.0,
    prior1: 0.6,
    prior2: 0.4
  };

  // 生成训练数据
  const trainingData = useMemo(() => {
    const data: { x1: number; x2: number; label: 1 | 2 }[] = [];
    
    // C1数据（50个点）
    for (let i = 0; i < 50; i++) {
      const x1 = params.mu1[0] + (Math.random() - 0.5) * 2 * params.sigma;
      const x2 = params.mu1[1] + (Math.random() - 0.5) * 2 * params.sigma;
      data.push({ x1, x2, label: 1 });
    }
    
    // C2数据（50个点）
    for (let i = 0; i < 50; i++) {
      const x1 = params.mu2[0] + (Math.random() - 0.5) * 2 * params.sigma;
      const x2 = params.mu2[1] + (Math.random() - 0.5) * 2 * params.sigma;
      data.push({ x1, x2, label: 2 });
    }
    
    return data;
  }, []);

  // 计算联合概率
  const calculateJoint = (x1: number, x2: number, label: 1 | 2) => {
    const mu = label === 1 ? params.mu1 : params.mu2;
    const prior = label === 1 ? params.prior1 : params.prior2;
    
    const dx = x1 - mu[0];
    const dy = x2 - mu[1];
    const dist = dx * dx + dy * dy;
    
    const likelihood = Math.exp(-dist / (2 * params.sigma * params.sigma)) / 
                      (2 * Math.PI * params.sigma * params.sigma);
    
    return prior * likelihood;
  };

  // 3D投影
  const project3D = (x: number, y: number, z: number) => {
    const scale = 50;
    const centerX = 300;
    const centerY = 250;
    
    const radX = (rotationX * Math.PI) / 180;
    const radZ = (rotationZ * Math.PI) / 180;
    
    const nx = x * scale;
    const ny = y * scale;
    const nz = z * scale * 300;
    
    const y1 = ny * Math.cos(radX) - nz * Math.sin(radX);
    const z1 = ny * Math.sin(radX) + nz * Math.cos(radX);
    
    const x2 = nx * Math.cos(radZ) - y1 * Math.sin(radZ);
    const y2 = nx * Math.sin(radZ) + y1 * Math.cos(radZ);
    
    return { x: centerX + x2, y: centerY - y2, depth: z1 };
  };

  // 2D坐标转换
  const toSVG = (x: number, y: number) => {
    const scale = 60;
    const centerX = 300;
    const centerY = 200;
    return {
      x: centerX + x * scale,
      y: centerY - y * scale
    };
  };

  // 生成3D曲面
  const generate3DSurface = (label: 1 | 2) => {
    const paths = [];
    const gridSize = 20;
    const xMin = -3, xMax = 4, yMin = -2.5, yMax = 2.5;
    
    for (let i = 0; i < gridSize; i++) {
      const rowPoints = [];
      for (let j = 0; j <= gridSize; j++) {
        const x = xMin + (xMax - xMin) * j / gridSize;
        const y = yMin + (yMax - yMin) * i / gridSize;
        const z = calculateJoint(x, y, label);
        rowPoints.push(project3D(x, y, z));
      }
      
      const pathData = rowPoints.map((p, idx) => 
        `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
      ).join(' ');
      
      paths.push(
        <path
          key={`row-${i}`}
          d={pathData}
          fill="none"
          stroke={label === 1 ? '#3b82f6' : '#8b5cf6'}
          strokeWidth="1"
          opacity="0.6"
        />
      );
    }
    
    return paths;
  };

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-3 gap-4">
          {/* 视图选择 */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              视图模式
            </label>
            <div className="flex gap-2">
              {(['2d', '3d', 'both'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-colors ${
                    view === v
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {v === '2d' ? '2D' : v === '3d' ? '3D' : '对比'}
                </button>
              ))}
            </div>
          </div>

          {/* 旋转控制 */}
          {view !== '2d' && (
            <>
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  俯仰角 X: {rotationX}°
                </label>
                <input
                  type="range"
                  min="0"
                  max="60"
                  value={rotationX}
                  onChange={(e) => setRotationX(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  方位角 Z: {rotationZ}°
                </label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={rotationZ}
                  onChange={(e) => setRotationZ(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* 主可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          第一类LDA：Σ₁ = Σ₂ = σ²I（正圆等高线，直线决策边界）
        </h4>

        {/* 3D视图 */}
        {(view === '3d' || view === 'both') && (
          <div className="bg-white rounded-xl p-6 border-2 border-blue-200 mb-6">
            <h5 className="text-lg font-bold text-blue-900 mb-3">3D联合概率曲面对比</h5>
            <svg width="600" height="500" viewBox="0 0 600 500" className="mx-auto">
              {/* 底部平面 */}
              <g opacity="0.1">
                {[-2, -1, 0, 1, 2, 3].map(val => (
                  <g key={`grid-${val}`}>
                    <line {...project3D(val, -2, 0)} {...project3D(val, 2, 0)} stroke="#64748b" strokeWidth="1" />
                    <line {...project3D(-2, val, 0)} {...project3D(4, val, 0)} stroke="#64748b" strokeWidth="1" />
                  </g>
                ))}
              </g>

              {/* C1曲面（蓝色） */}
              <g>{generate3DSurface(1)}</g>

              {/* C2曲面（紫色） */}
              <g>{generate3DSurface(2)}</g>

              {/* 数据点投影 */}
              {trainingData.slice(0, 20).map((point, idx) => {
                const p = project3D(point.x1, point.x2, 0);
                return (
                  <circle
                    key={idx}
                    cx={p.x}
                    cy={p.y}
                    r="2"
                    fill={point.label === 1 ? '#3b82f6' : '#8b5cf6'}
                    opacity="0.6"
                  />
                );
              })}

              {/* 坐标轴 */}
              <g>
                <line {...project3D(-3, 0, 0)} {...project3D(4, 0, 0)} stroke="#64748b" strokeWidth="2" />
                <line {...project3D(0, -2.5, 0)} {...project3D(0, 2.5, 0)} stroke="#64748b" strokeWidth="2" />
                <line {...project3D(0, 0, 0)} {...project3D(0, 0, 0.15)} stroke="#64748b" strokeWidth="2" />
                
                <text {...project3D(4.2, 0, 0)} fontSize="12" fill="#64748b" fontWeight="bold">x₁</text>
                <text {...project3D(0, 2.7, 0)} fontSize="12" fill="#64748b" fontWeight="bold">x₂</text>
                <text {...project3D(0, 0, 0.17)} fontSize="12" fill="#64748b" fontWeight="bold">f(Ck,x)</text>
              </g>

              {/* 标题 */}
              <text x="300" y="30" fontSize="16" fill="#1e40af" textAnchor="middle" fontWeight="bold">
                f(C₁,x) vs f(C₂,x) 联合概率曲面
              </text>

              {/* 参数说明 */}
              <g transform="translate(450, 80)">
                <rect x="0" y="0" width="130" height="90" fill="white" opacity="0.9" rx="4" />
                <text x="10" y="20" fontSize="11" fill="#64748b" fontWeight="bold">参数：</text>
                <text x="10" y="38" fontSize="10" fill="#64748b">σ² = 1.0</text>
                <text x="10" y="54" fontSize="10" fill="#64748b">p(C₁) = 0.6</text>
                <text x="10" y="70" fontSize="10" fill="#64748b">p(C₂) = 0.4</text>
              </g>
            </svg>
          </div>
        )}

        {/* 2D视图 */}
        {(view === '2d' || view === 'both') && (
          <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
            <h5 className="text-lg font-bold text-purple-900 mb-3">2D等高线与决策边界</h5>
            <svg width="600" height="400" viewBox="0 0 600 400" className="mx-auto">
              {/* 背景网格 */}
              <g opacity="0.1">
                {[-3, -2, -1, 0, 1, 2, 3, 4].map(val => (
                  <g key={`grid2d-${val}`}>
                    <line {...toSVG(val, -2.5)} {...toSVG(val, 2.5)} stroke="#64748b" strokeWidth="1" />
                    <line {...toSVG(-3, val)} {...toSVG(4, val)} stroke="#64748b" strokeWidth="1" />
                  </g>
                ))}
              </g>

              {/* C1等高线（正圆） */}
              {[1.0, 1.5, 2.0].map((r, idx) => (
                <circle
                  key={`c1-circle-${idx}`}
                  {...toSVG(params.mu1[0], params.mu1[1])}
                  r={r * 60}
                  fill={idx === 0 ? '#3b82f6' : 'none'}
                  fillOpacity={idx === 0 ? 0.15 : 0}
                  stroke="#3b82f6"
                  strokeWidth={idx === 0 ? 2 : 1}
                  opacity={0.8 - idx * 0.2}
                />
              ))}

              {/* C2等高线（正圆） */}
              {[1.0, 1.5, 2.0].map((r, idx) => (
                <circle
                  key={`c2-circle-${idx}`}
                  {...toSVG(params.mu2[0], params.mu2[1])}
                  r={r * 60}
                  fill={idx === 0 ? '#8b5cf6' : 'none'}
                  fillOpacity={idx === 0 ? 0.15 : 0}
                  stroke="#8b5cf6"
                  strokeWidth={idx === 0 ? 2 : 1}
                  opacity={0.8 - idx * 0.2}
                />
              ))}

              {/* 决策边界（直线） */}
              <line
                {...toSVG(0.5, -2.5)}
                {...toSVG(0.5, 2.5)}
                stroke="#10b981"
                strokeWidth="3"
                strokeDasharray="5,5"
              />

              {/* 训练数据点 */}
              {trainingData.map((point, idx) => {
                const svg = toSVG(point.x1, point.x2);
                return (
                  <circle
                    key={idx}
                    cx={svg.x}
                    cy={svg.y}
                    r="3"
                    fill={point.label === 1 ? '#3b82f6' : '#8b5cf6'}
                    opacity="0.6"
                    stroke="white"
                    strokeWidth="0.5"
                  />
                );
              })}

              {/* 质心标记 */}
              <circle {...toSVG(params.mu1[0], params.mu1[1])} r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
              <circle {...toSVG(params.mu2[0], params.mu2[1])} r="6" fill="#8b5cf6" stroke="white" strokeWidth="2" />

              {/* 坐标轴 */}
              <line x1="50" y1="200" x2="550" y2="200" stroke="#64748b" strokeWidth="2" />
              <line x1="300" y1="50" x2="300" y2="350" stroke="#64748b" strokeWidth="2" />
              
              <text x="560" y="205" fontSize="14" fill="#64748b" fontWeight="bold">x₁</text>
              <text x="305" y="45" fontSize="14" fill="#64748b" fontWeight="bold">x₂</text>

              {/* 标注 */}
              <text {...toSVG(params.mu1[0] - 0.3, params.mu1[1] + 0.5)} fontSize="12" fill="#3b82f6" fontWeight="bold">μ₁</text>
              <text {...toSVG(params.mu2[0] + 0.3, params.mu2[1] + 0.5)} fontSize="12" fill="#8b5cf6" fontWeight="bold">μ₂</text>
              <text {...toSVG(0.7, 2.3)} fontSize="12" fill="#10b981" fontWeight="bold">决策边界</text>
            </svg>
          </div>
        )}

        {/* 说明 */}
        <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="text-sm text-blue-900">
            <strong>💡 第一类LDA特点：</strong>
            <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
              <div>
                • <strong>协方差矩阵：</strong>Σ₁ = Σ₂ = σ²I（单位矩阵的倍数）
              </div>
              <div>
                • <strong>等高线形状：</strong>正圆，大小相同（因为σ₁ = σ₂）
              </div>
              <div>
                • <strong>决策边界：</strong>直线（Σ₁ = Σ₂）
              </div>
              <div>
                • <strong>边界位置：</strong>p(C₁) {'>'} p(C₂)时，决策边界远离μ₁
              </div>
            </div>
            <div className="mt-2 text-xs">
              <strong>关键洞察：</strong>当先验概率相等时(p(C₁)=p(C₂))，决策边界恰好是μ₁和μ₂的中垂线。
            </div>
          </div>
        </div>
      </div>

      {/* 公式推导 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="text-sm text-indigo-900 space-y-2">
          <p><strong>📐 决策边界解析解推导：</strong></p>
          <div className="ml-4 space-y-2 text-xs bg-white rounded-lg p-3 mt-2">
            <div>1️⃣ <strong>判别函数：</strong>g(x) = ln[p(Ck) · f(x|Ck)]</div>
            <div>2️⃣ <strong>第一类条件：</strong>Σ₁ = Σ₂ = σ²I，代入消去二次项</div>
            <div>3️⃣ <strong>决策边界：</strong>g₁(x) = g₂(x)</div>
            <div>4️⃣ <strong>化简得到：</strong>(μ₂ - μ₁)ᵀx = ½[(μ₂)ᵀμ₂ - (μ₁)ᵀμ₁] + σ²ln[p(C₂)/p(C₁)]</div>
            <div>5️⃣ <strong>结论：</strong>决策边界为直线，法向量为(μ₂ - μ₁)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
