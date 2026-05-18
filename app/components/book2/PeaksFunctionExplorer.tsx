'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const PeaksFunctionExplorer: React.FC = () => {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [showContour, setShowContour] = useState(true);
  const [resolution, setResolution] = useState(30);
  const [rotation, setRotation] = useState(45);

  const peaksFunction = (x: number, y: number): number => {
    return 3 * (1 - x) ** 2 * Math.exp(-(x ** 2) - ((y + 1) ** 2)) -
      10 * (x / 5 - x ** 3 - y ** 5) * Math.exp(-(x ** 2) - (y ** 2)) -
      (1 / 3) * Math.exp(-((x + 1) ** 2) - (y ** 2));
  };

  const generateGridData = useMemo(() => {
    const data: { x: number; y: number; z: number }[] = [];
    const range = 3;
    const step = (2 * range) / resolution;
    
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution; j++) {
        const x = -range + i * step;
        const y = -range + j * step;
        const z = peaksFunction(x, y);
        data.push({ x, y, z });
      }
    }
    
    return data;
  }, [resolution]);

  const getZMinMax = () => {
    const zValues = generateGridData.map(d => d.z);
    return {
      min: Math.min(...zValues),
      max: Math.max(...zValues)
    };
  };

  const getColorForZ = (z: number): string => {
    const { min, max } = getZMinMax();
    const normalized = (z - min) / (max - min);
    
    if (normalized < 0.25) {
      const t = normalized / 0.25;
      return `rgb(${Math.round(68 + (59 - 68) * t)}, ${Math.round(1 + (130 - 1) * t)}, ${Math.round(84 + (246 - 84) * t)})`;
    } else if (normalized < 0.5) {
      const t = (normalized - 0.25) / 0.25;
      return `rgb(${Math.round(59 + (34 - 59) * t)}, ${Math.round(130 + (197 - 130) * t)}, ${Math.round(246 + (94 - 246) * t)})`;
    } else if (normalized < 0.75) {
      const t = (normalized - 0.5) / 0.25;
      return `rgb(${Math.round(34 + (253 - 34) * t)}, ${Math.round(197 + (186 - 197) * t)}, ${Math.round(94 + (116 - 94) * t)})`;
    } else {
      const t = (normalized - 0.75) / 0.25;
      return `rgb(${Math.round(253 + (220 - 253) * t)}, ${Math.round(186 + (38 - 186) * t)}, ${Math.round(116 + (38 - 116) * t)})`;
    }
  };

  const render2DContour = () => {
    const width = 600;
    const height = 600;
    const padding = 50;
    const range = 3;
    
    const xScale = (x: number) => padding + ((x + range) / (2 * range)) * (width - 2 * padding);
    const yScale = (y: number) => height - padding - ((y + range) / (2 * range)) * (height - 2 * padding);
    
    const contourLevels = [-6, -4, -2, 0, 2, 4, 6, 8];
    
    return (
      <svg width={width} height={height} className="mx-auto bg-white rounded-lg border border-slate-200">
        <defs>
          <radialGradient id="peaksGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#DC2626" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FBBF24" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.3" />
          </radialGradient>
        </defs>
        
        {/* Grid points */}
        {generateGridData.map((point, idx) => (
          <circle
            key={`point-${idx}`}
            cx={xScale(point.x)}
            cy={yScale(point.y)}
            r={3}
            fill={getColorForZ(point.z)}
            opacity="0.6"
          />
        ))}
        
        {/* Axes */}
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#374151"
          strokeWidth="2"
        />
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={height - padding}
          stroke="#374151"
          strokeWidth="2"
        />
        
        {/* Axis labels */}
        {[-3, -2, -1, 0, 1, 2, 3].map(tick => (
          <g key={`tick-${tick}`}>
            <text
              x={xScale(tick)}
              y={height - padding + 20}
              textAnchor="middle"
              className="text-xs fill-slate-600"
            >
              {tick}
            </text>
            <text
              x={padding - 20}
              y={yScale(tick)}
              textAnchor="middle"
              className="text-xs fill-slate-600"
            >
              {tick}
            </text>
          </g>
        ))}
        
        <text
          x={width / 2}
          y={height - 10}
          textAnchor="middle"
          className="text-sm fill-slate-700 font-semibold"
        >
          x
        </text>
        <text
          x={20}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 20, ${height / 2})`}
          className="text-sm fill-slate-700 font-semibold"
        >
          y
        </text>
        
        {/* Title */}
        <text
          x={width / 2}
          y={25}
          textAnchor="middle"
          className="text-base fill-slate-800 font-bold"
        >
          MATLAB Peaks Function (2D View)
        </text>
      </svg>
    );
  };

  const render3DView = () => {
    const width = 600;
    const height = 600;
    const centerX = width / 2;
    const centerY = height / 2;
    const scale = 60;
    
    const rad = (rotation * Math.PI) / 180;
    const cosRot = Math.cos(rad);
    const sinRot = Math.sin(rad);
    
    const project3D = (x: number, y: number, z: number) => {
      const xRot = x * cosRot - y * sinRot;
      const yRot = x * sinRot + y * cosRot;
      
      const xProj = centerX + xRot * scale;
      const yProj = centerY - yRot * scale * 0.5 - z * scale * 0.3;
      
      return { x: xProj, y: yProj };
    };
    
    const gridSize = resolution;
    const range = 3;
    const step = (2 * range) / gridSize;
    
    const surfaces: Array<{ points: Array<{ x: number; y: number }>; z: number; color: string }> = [];
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = -range + i * step;
        const y1 = -range + j * step;
        const x2 = x1 + step;
        const y2 = y1 + step;
        
        const z1 = peaksFunction(x1, y1);
        const z2 = peaksFunction(x2, y1);
        const z3 = peaksFunction(x2, y2);
        const z4 = peaksFunction(x1, y2);
        
        const avgZ = (z1 + z2 + z3 + z4) / 4;
        
        const p1 = project3D(x1, y1, z1);
        const p2 = project3D(x2, y1, z2);
        const p3 = project3D(x2, y2, z3);
        const p4 = project3D(x1, y2, z4);
        
        surfaces.push({
          points: [p1, p2, p3, p4],
          z: avgZ,
          color: getColorForZ(avgZ)
        });
      }
    }
    
    surfaces.sort((a, b) => a.z - b.z);
    
    return (
      <svg width={width} height={height} className="mx-auto bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200">
        {surfaces.map((surface, idx) => (
          <motion.polygon
            key={`surface-${idx}`}
            points={surface.points.map(p => `${p.x},${p.y}`).join(' ')}
            fill={surface.color}
            stroke="#00000020"
            strokeWidth="0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.5, delay: idx * 0.001 }}
          />
        ))}
        
        <text
          x={width / 2}
          y={30}
          textAnchor="middle"
          className="text-base fill-slate-800 font-bold"
        >
          MATLAB Peaks Function (3D View)
        </text>
      </svg>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl shadow-xl">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            🏔
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">MATLAB Peaks 函数探索器</h3>
            <p className="text-slate-600">经典的三维测试函数，展示多峰地形</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">视图模式</label>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('2d')}
                className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
                  viewMode === '2d'
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                2D 俯视图
              </button>
              <button
                onClick={() => setViewMode('3d')}
                className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
                  viewMode === '3d'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                3D 立体图
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700">
                网格分辨率
              </label>
              <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-xs font-mono">
                {resolution} × {resolution}
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="50"
              step="5"
              value={resolution}
              onChange={(e) => setResolution(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>粗糙 (10)</span>
              <span>精细 (50)</span>
            </div>
          </div>
        </div>

        {viewMode === '3d' && (
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700">
                旋转角度
              </label>
              <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs font-mono">
                {rotation}°
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="5"
              value={rotation}
              onChange={(e) => setRotation(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0°</span>
              <span>180°</span>
              <span>360°</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowContour(!showContour)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showContour
                ? 'bg-teal-500 text-white shadow-md'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showContour ? '隐藏等高线' : '显示等高线'}
          </button>

          <button
            onClick={() => {
              setResolution(30);
              setRotation(45);
            }}
            className="px-4 py-2 bg-slate-600 text-white rounded-lg font-semibold hover:bg-slate-700 transition-all"
          >
            重置参数
          </button>
        </div>
      </div>

      <div className="mb-6">
        {viewMode === '2d' ? render2DContour() : render3DView()}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h4 className="font-bold text-slate-800 mb-3">📐 函数定义</h4>
        <div className="bg-slate-50 p-4 rounded-lg mb-4">
          <code className="text-xs md:text-sm text-slate-700 font-mono block break-all">
            z = 3(1-x)² exp(-(x²)-(y+1)²) - 10(x/5-x³-y⁵) exp(-x²-y²) - (1/3) exp(-(x+1)²-y²)
          </code>
        </div>

        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <div className="font-semibold text-blue-900 mb-2">🎯 函数特点</div>
            <ul className="text-slate-700 space-y-1 text-xs">
              <li>• 三个高斯型峰的线性组合</li>
              <li>• 定义域：x, y ∈ [-3, 3]</li>
              <li>• 包含多个局部极值点</li>
              <li>• 经典的优化测试函数</li>
            </ul>
          </div>

          <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
            <div className="font-semibold text-orange-900 mb-2">💡 应用场景</div>
            <ul className="text-slate-700 space-y-1 text-xs">
              <li>• 测试3D绘图能力</li>
              <li>• 演示曲面可视化</li>
              <li>• 优化算法验证</li>
              <li>• 多峰函数分析</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg">
          <div className="font-semibold text-slate-800 mb-2">🌈 颜色映射</div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-full bg-gradient-to-r from-blue-500 via-yellow-400 to-red-500 rounded"></div>
          </div>
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>低值 (蓝色)</span>
            <span>中值 (黄色)</span>
            <span>高值 (红色)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeaksFunctionExplorer;
