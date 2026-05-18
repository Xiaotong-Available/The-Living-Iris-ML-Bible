'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

const RGBCubeExplorer = () => {
  const [rotation, setRotation] = useState({ elev: 34, azim: 38 });
  const [autoRotate, setAutoRotate] = useState(false);
  const [selectedVertex, setSelectedVertex] = useState<number | null>(null);
  const [showLabels, setShowLabels] = useState(true);

  // 8个顶点：RGB立方体的角
  const vertices = [
    { rgb: [0, 0, 0], name: '黑色', hex: '#000000', emoji: '⚫' },
    { rgb: [1, 0, 0], name: '红色', hex: '#FF0000', emoji: '🔴' },
    { rgb: [0, 1, 0], name: '绿色', hex: '#00FF00', emoji: '🟢' },
    { rgb: [0, 0, 1], name: '蓝色', hex: '#0000FF', emoji: '🔵' },
    { rgb: [1, 1, 0], name: '黄色', hex: '#FFFF00', emoji: '🟡' },
    { rgb: [1, 0, 1], name: '品红', hex: '#FF00FF', emoji: '🟣' },
    { rgb: [0, 1, 1], name: '青色', hex: '#00FFFF', emoji: '🔷' },
    { rgb: [1, 1, 1], name: '白色', hex: '#FFFFFF', emoji: '⚪' },
  ];

  // 自动旋转
  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setRotation(prev => ({ ...prev, azim: (prev.azim + 1) % 360 }));
    }, 50);
    return () => clearInterval(interval);
  }, [autoRotate]);

  const width = 450;
  const height = 450;
  const centerX = width / 2;
  const centerY = height / 2;
  const scale = 140;

  const project3D = (x: number, y: number, z: number) => {
    const elevRad = (rotation.elev * Math.PI) / 180;
    const azimRad = (rotation.azim * Math.PI) / 180;

    const cosElev = Math.cos(elevRad);
    const sinElev = Math.sin(elevRad);
    const cosAzim = Math.cos(azimRad);
    const sinAzim = Math.sin(azimRad);

    const x1 = x * cosAzim - y * sinAzim;
    const y1 = x * sinAzim + y * cosAzim;
    const z1 = z;

    const x2 = x1;
    const y2 = y1 * cosElev - z1 * sinElev;

    return {
      x: centerX + x2 * scale,
      y: centerY - y2 * scale,
      depth: y1 * sinElev + z1 * cosElev,
    };
  };

  // 12条边
  const edges = [
    [0, 1], [0, 2], [0, 4], // 从黑色出发
    [1, 3], [1, 5], // 从红色出发
    [2, 4], [2, 6], // 从绿色出发
    [4, 3], // 从蓝色出发
    [3, 5], [3, 7], // 黄色
    [5, 7], [6, 7], // 品红、青色到白色
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🎲 RGB立方体探索器</CardTitle>
        <p className="text-sm text-slate-600">
          交互式探索RGB色彩立方体的8个顶点和12条边
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 3D可视化 */}
          <div className="space-y-4">
            <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-white">
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* 绘制边 */}
              {edges.map(([i, j], idx) => {
                const v1 = vertices[i];
                const v2 = vertices[j];
                const p1 = project3D(v1.rgb[0], v1.rgb[1], v1.rgb[2]);
                const p2 = project3D(v2.rgb[0], v2.rgb[1], v2.rgb[2]);
                
                return (
                  <motion.line
                    key={idx}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke="#999"
                    strokeWidth="2"
                    opacity={0.3}
                  />
                );
              })}

              {/* 绘制顶点 */}
              {vertices.map((vertex, i) => {
                const pos = project3D(vertex.rgb[0], vertex.rgb[1], vertex.rgb[2]);
                const isSelected = selectedVertex === i;
                
                return (
                  <g key={i}>
                    <motion.circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 20 : 14}
                      fill={vertex.hex}
                      stroke={isSelected ? '#fbbf24' : '#fff'}
                      strokeWidth={isSelected ? 4 : 2}
                      className="cursor-pointer"
                      onClick={() => setSelectedVertex(i)}
                      whileHover={{ scale: 1.3 }}
                      whileTap={{ scale: 0.9 }}
                      animate={{ r: isSelected ? 20 : 14 }}
                      filter={isSelected ? 'url(#glow)' : undefined}
                    />
                    {showLabels && (
                      <text
                        x={pos.x}
                        y={pos.y + 30}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="bold"
                        fill="#333"
                      >
                        {vertex.emoji}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* 坐标轴 */}
              {[
                { end: [1.2, 0, 0], color: '#ef4444', label: 'R' },
                { end: [0, 1.2, 0], color: '#22c55e', label: 'G' },
                { end: [0, 0, 1.2], color: '#3b82f6', label: 'B' },
              ].map(({ end, color, label }) => {
                const origin = project3D(0, 0, 0);
                const endPos = project3D(end[0], end[1], end[2]);
                return (
                  <g key={label}>
                    <line
                      x1={origin.x}
                      y1={origin.y}
                      x2={endPos.x}
                      y2={endPos.y}
                      stroke={color}
                      strokeWidth="3"
                      markerEnd="url(#arrow)"
                    />
                    <text
                      x={endPos.x}
                      y={endPos.y - 10}
                      textAnchor="middle"
                      fontSize="16"
                      fontWeight="bold"
                      fill={color}
                    >
                      {label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* 控制按钮 */}
            <div className="flex gap-2">
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  autoRotate
                    ? 'bg-green-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {autoRotate ? '⏸️ 停止旋转' : '▶️ 自动旋转'}
              </button>
              <button
                onClick={() => setShowLabels(!showLabels)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700"
              >
                {showLabels ? '隐藏标签' : '显示标签'}
              </button>
              <button
                onClick={() => {
                  setRotation({ elev: 34, azim: 38 });
                  setSelectedVertex(null);
                }}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold"
              >
                🔄 重置
              </button>
            </div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">🧭 探索建议</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• 点击任意顶点，查看其RGB值和颜色信息</li>
                <li>• 开启自动旋转，观察立方体的完整结构</li>
                <li>• 注意：对角线上的顶点（黑↔白）代表灰度轴</li>
                <li>• 发现规律：相邻顶点只有一个通道值不同</li>
              </ul>
            </div>
          </div>

          {/* 信息面板 */}
          <div className="space-y-4">
            {/* 当前选中顶点 */}
            {selectedVertex !== null ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-xl border-4 border-amber-400 bg-gradient-to-br from-white to-amber-50"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{vertices[selectedVertex].emoji}</div>
                  <div>
                    <h4 className="text-2xl font-bold text-slate-800">
                      {vertices[selectedVertex].name}
                    </h4>
                    <p className="text-sm text-slate-600">立方体顶点 #{selectedVertex}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="h-24 rounded-lg" style={{ backgroundColor: vertices[selectedVertex].hex }} />
                  
                  <div className="grid grid-cols-3 gap-2">
                    {['R', 'G', 'B'].map((channel, i) => (
                      <div key={channel} className="bg-white p-3 rounded-lg text-center">
                        <div className="text-xs text-slate-600">{channel}</div>
                        <div className="text-2xl font-bold">{vertices[selectedVertex].rgb[i]}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white p-3 rounded-lg">
                    <div className="text-xs text-slate-600 mb-1">HEX</div>
                    <div className="text-xl font-mono font-bold">{vertices[selectedVertex].hex}</div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="p-6 bg-slate-50 rounded-xl text-center text-slate-500">
                <div className="text-4xl mb-2">👆</div>
                <p>点击任意顶点查看详情</p>
              </div>
            )}

            {/* 8个顶点列表 */}
            <div className="bg-white rounded-xl p-4 border border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3">🎨 8个基本颜色</h4>
              <div className="grid grid-cols-2 gap-2">
                {vertices.map((vertex, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedVertex(i)}
                    className={`p-3 rounded-lg border-2 transition-all text-left ${
                      selectedVertex === i
                        ? 'border-amber-400 bg-amber-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded border-2 border-white"
                        style={{ backgroundColor: vertex.hex }}
                      />
                      <div>
                        <div className="text-sm font-semibold">{vertex.emoji} {vertex.name}</div>
                        <div className="text-xs text-slate-500 font-mono">
                          ({vertex.rgb.join(', ')})
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 视角控制 */}
            <div className="bg-slate-50 rounded-xl p-4">
              <h4 className="font-semibold text-slate-800 mb-3">🎥 视角控制</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Elevation（仰角）</span>
                    <span className="font-mono">{rotation.elev}°</span>
                  </div>
                  <input
                    type="range"
                    min="-90"
                    max="90"
                    value={rotation.elev}
                    onChange={(e) => {
                      setRotation({ ...rotation, elev: parseInt(e.target.value) });
                      setAutoRotate(false);
                    }}
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Azimuth（方位角）</span>
                    <span className="font-mono">{rotation.azim}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={rotation.azim}
                    onChange={(e) => {
                      setRotation({ ...rotation, azim: parseInt(e.target.value) });
                      setAutoRotate(false);
                    }}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* 关键洞察 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">💡 关键洞察</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• <strong>加法混色</strong>：三原色相加得到白色</li>
                <li>• <strong>对角线</strong>：(0,0,0)→(1,1,1) 是灰度轴</li>
                <li>• <strong>互补色</strong>：立方体相对的顶点</li>
                <li>• <strong>边的意义</strong>：只改变一个通道的值</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RGBCubeExplorer;
