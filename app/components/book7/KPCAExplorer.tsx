'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

type DataPattern = 'circles' | 'moons';

const KPCAExplorer: React.FC = () => {
  const [gamma, setGamma] = useState(1);
  const [numComponents, setNumComponents] = useState(2);
  const [dataPattern, setDataPattern] = useState<DataPattern>('circles');
  const [showGrid, setShowGrid] = useState(true);

  // 生成环形数据
  const generateCircles = () => {
    const data: { x: number; y: number; label: number }[] = [];
    const n = 80;
    
    for (let i = 0; i < n / 2; i++) {
      const angle = (i / (n / 2)) * 2 * Math.PI;
      const r = 1.2 + (Math.random() - 0.5) * 0.12;
      data.push({ x: r * Math.cos(angle), y: r * Math.sin(angle), label: 1 });
    }
    
    for (let i = 0; i < n / 2; i++) {
      const angle = (i / (n / 2)) * 2 * Math.PI;
      const r = 0.4 + (Math.random() - 0.5) * 0.12;
      data.push({ x: r * Math.cos(angle), y: r * Math.sin(angle), label: 0 });
    }
    
    return data;
  };

  // 生成月牙形数据
  const generateMoons = () => {
    const data: { x: number; y: number; label: number }[] = [];
    const n = 80;
    
    for (let i = 0; i < n / 2; i++) {
      const angle = (i / (n / 2)) * Math.PI;
      const r = 1.0;
      data.push({
        x: r * Math.cos(angle) + (Math.random() - 0.5) * 0.15,
        y: r * Math.sin(angle) + (Math.random() - 0.5) * 0.15,
        label: 1
      });
    }
    
    for (let i = 0; i < n / 2; i++) {
      const angle = (i / (n / 2)) * Math.PI;
      const r = 1.0;
      data.push({
        x: 1 - r * Math.cos(angle) + (Math.random() - 0.5) * 0.15,
        y: 0.5 - r * Math.sin(angle) + (Math.random() - 0.5) * 0.15,
        label: 0
      });
    }
    
    return data;
  };

  const data = useMemo(() => 
    dataPattern === 'circles' ? generateCircles() : generateMoons(), 
    [dataPattern]
  );

  // 模拟KPCA投影（简化版）
  const kpcaProjection = useMemo(() => {
    return data.map(d => {
      const r = Math.sqrt(d.x * d.x + d.y * d.y);
      const angle = Math.atan2(d.y, d.x);
      
      // 基于高斯核的模拟投影
      const pc1 = dataPattern === 'circles' 
        ? Math.exp(-gamma * Math.pow(r - 0.8, 2)) * 2 - 1
        : d.x + d.y * 0.5;
      const pc2 = dataPattern === 'circles'
        ? Math.sin(angle * 2) * 0.3
        : d.y - d.x * 0.3;
      
      return { ...d, pc1, pc2 };
    });
  }, [data, gamma, dataPattern]);

  // 生成网格变形
  const generateGrid = () => {
    const gridSize = 15;
    const grid: { x: number; y: number; tx: number; ty: number }[] = [];
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = (i / (gridSize - 1)) * 2 - 1;
        const y = (j / (gridSize - 1)) * 2 - 1;
        
        const r = Math.sqrt(x * x + y * y);
        const angle = Math.atan2(y, x);
        
        // 非线性变换
        const tx = dataPattern === 'circles'
          ? Math.exp(-gamma * Math.pow(r - 0.8, 2)) * 2 - 1
          : x + y * 0.3;
        const ty = dataPattern === 'circles'
          ? Math.sin(angle * 2) * 0.4
          : y - x * 0.2;
        
        grid.push({ x, y, tx, ty });
      }
    }
    
    return grid;
  };

  const gridData = useMemo(() => generateGrid(), [gamma, dataPattern]);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎨</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">交互式KPCA探索</h3>
            <p className="text-slate-500">图10-13：非线性映射与参数影响</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border-2 border-pink-200">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-pink-700">数据模式</div>
            <div className="flex gap-2">
              <button
                onClick={() => setDataPattern('circles')}
                className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
                  dataPattern === 'circles'
                    ? 'bg-pink-600 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                环形
              </button>
              <button
                onClick={() => setDataPattern('moons')}
                className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
                  dataPattern === 'moons'
                    ? 'bg-pink-600 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                月牙
              </button>
            </div>
          </div>
          
          <div className="mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-slate-700">Gamma (γ): {gamma.toFixed(2)}</span>
              <span className="text-xs text-slate-500">核函数带宽</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="5"
              step="0.1"
              value={gamma}
              onChange={(e) => setGamma(parseFloat(e.target.value))}
              className="w-full h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.1 (宽核)</span>
              <span>5.0 (窄核)</span>
            </div>
          </div>
          
          <div className="mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-slate-700">主成分数: {numComponents}</span>
              <span className="text-xs text-slate-500">降维目标</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={numComponents}
              onChange={(e) => setNumComponents(parseInt(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>1维</span>
              <span>6维</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="showGrid"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
              className="w-4 h-4"
            />
            <label htmlFor="showGrid" className="text-sm text-slate-700">
              显示网格变形
            </label>
          </div>
        </div>

        <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg p-4 border-2 border-rose-200">
          <div className="text-sm font-semibold text-rose-700 mb-3">参数说明</div>
          <div className="text-xs text-slate-700 space-y-2">
            <div>
              <strong className="text-rose-600">Gamma (γ):</strong>
              <div className="ml-3 mt-1">
                • γ越大：核函数越窄，只有非常近的点才相似<br/>
                • γ越小：核函数越宽，较远的点也有相似度<br/>
                • 影响特征空间的"弯曲程度"
              </div>
            </div>
            <div>
              <strong className="text-rose-600">主成分数:</strong>
              <div className="ml-3 mt-1">
                • 类似PCA中选择保留的维度<br/>
                • 越多：保留更多信息，但可能过拟合<br/>
                • 越少：降维效果好，但可能损失信息
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* 原始空间 */}
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
          <h4 className="text-lg font-bold text-blue-800 mb-4">原始特征空间</h4>
          <svg width="100%" height="350" viewBox="-200 -200 400 400">
            <defs>
              <radialGradient id="bgGrad">
                <stop offset="0%" stopColor="#f0f9ff" />
                <stop offset="100%" stopColor="#dbeafe" />
              </radialGradient>
            </defs>
            <rect x="-200" y="-200" width="400" height="400" fill="url(#bgGrad)" />
            
            {/* 坐标轴 */}
            <line x1="-180" y1="0" x2="180" y2="0" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="0" y1="-180" x2="0" y2="180" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />
            
            {/* 网格 */}
            {showGrid && gridData.map((g, i) => {
              const ix = Math.floor(i / 15);
              const iy = i % 15;
              if (iy < 14) {
                return (
                  <line
                    key={`h-${i}`}
                    x1={g.x * 150}
                    y1={g.y * 150}
                    x2={gridData[i + 1].x * 150}
                    y2={gridData[i + 1].y * 150}
                    stroke="#94a3b8"
                    strokeWidth="0.5"
                    opacity="0.3"
                  />
                );
              }
              return null;
            })}
            {showGrid && gridData.map((g, i) => {
              if (i < gridData.length - 15) {
                return (
                  <line
                    key={`v-${i}`}
                    x1={g.x * 150}
                    y1={g.y * 150}
                    x2={gridData[i + 15].x * 150}
                    y2={gridData[i + 15].y * 150}
                    stroke="#94a3b8"
                    strokeWidth="0.5"
                    opacity="0.3"
                  />
                );
              }
              return null;
            })}
            
            {/* 数据点 */}
            {data.map((d, i) => (
              <motion.circle
                key={i}
                cx={d.x * 100}
                cy={-d.y * 100}
                r="3"
                fill={d.label === 1 ? '#ef4444' : '#3b82f6'}
                opacity="0.8"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.005 }}
              />
            ))}
            
            <text x="0" y="195" textAnchor="middle" className="text-xs fill-slate-600 font-semibold">
              Feature 1
            </text>
            <text x="-190" y="5" textAnchor="middle" className="text-xs fill-slate-600 font-semibold">
              Feature 2
            </text>
          </svg>
          
          <div className="flex items-center justify-center gap-4 text-xs mt-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <span>类别0</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <span>类别1</span>
            </div>
          </div>
        </div>

        {/* 核空间投影 */}
        <div className="bg-white rounded-xl p-6 border-2 border-green-200">
          <h4 className="text-lg font-bold text-green-800 mb-4">
            核空间投影 (PC1 vs PC2)
          </h4>
          <svg width="100%" height="350" viewBox="-200 -200 400 400">
            <rect x="-200" y="-200" width="400" height="400" fill="#f0fdf4" />
            
            <line x1="-180" y1="0" x2="180" y2="0" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="0" y1="-180" x2="0" y2="180" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />
            
            {/* 变形后的网格 */}
            {showGrid && gridData.map((g, i) => {
              const ix = Math.floor(i / 15);
              const iy = i % 15;
              if (iy < 14) {
                return (
                  <motion.line
                    key={`h-t-${i}`}
                    x1={g.tx * 120}
                    y1={-g.ty * 120}
                    x2={gridData[i + 1].tx * 120}
                    y2={-gridData[i + 1].ty * 120}
                    stroke="#10b981"
                    strokeWidth="1"
                    opacity="0.4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.3 }}
                  />
                );
              }
              return null;
            })}
            {showGrid && gridData.map((g, i) => {
              if (i < gridData.length - 15) {
                return (
                  <motion.line
                    key={`v-t-${i}`}
                    x1={g.tx * 120}
                    y1={-g.ty * 120}
                    x2={gridData[i + 15].tx * 120}
                    y2={-gridData[i + 15].ty * 120}
                    stroke="#10b981"
                    strokeWidth="1"
                    opacity="0.4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.3 }}
                  />
                );
              }
              return null;
            })}
            
            {/* 投影后的数据点 */}
            {kpcaProjection.map((d, i) => (
              <motion.circle
                key={i}
                cx={d.pc1 * 80}
                cy={-d.pc2 * 200}
                r="3.5"
                fill={d.label === 1 ? '#ef4444' : '#3b82f6'}
                opacity="0.8"
                initial={{ cx: 0, cy: 0, opacity: 0 }}
                animate={{ cx: d.pc1 * 80, cy: -d.pc2 * 200, opacity: 0.8 }}
                transition={{ delay: i * 0.005 + 0.5, duration: 0.3 }}
              />
            ))}
            
            <text x="0" y="195" textAnchor="middle" className="text-xs fill-slate-600 font-semibold">
              PC1
            </text>
            <text x="-190" y="5" textAnchor="middle" className="text-xs fill-slate-600 font-semibold">
              PC2
            </text>
          </svg>
          
          <div className="text-xs text-center text-green-700 font-semibold mt-2">
            {dataPattern === 'circles' ? '两类清晰分离！' : '非线性可分'}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-6 gap-3 mb-6">
        {[1, 2, 3, 4, 5, 6].map(pc => (
          <div
            key={pc}
            className={`p-3 rounded-lg border-2 transition-all ${
              pc <= numComponents
                ? 'bg-green-50 border-green-500'
                : 'bg-slate-100 border-slate-300'
            }`}
          >
            <div className="text-center text-sm font-bold text-slate-700">PC{pc}</div>
            <div className="text-center text-xs text-slate-600 mt-1">
              {pc <= numComponents ? '✓ 保留' : '✗ 舍弃'}
            </div>
            <div className="text-center text-xs text-slate-500 mt-1">
              ~{Math.max(0, (20 - pc * 3)).toFixed(0)}%
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 border-2 border-pink-200">
        <h4 className="text-lg font-bold text-pink-800 mb-4">图10：非线性映射网格变化</h4>
        <p className="text-sm text-slate-700 mb-3">
          通过核函数达到的"升维"效果：虽然原始特征只有2个，但经过非线性变换，
          数据被映射到高维空间，网格发生扭曲变形，使得原本线性不可分的数据在新空间中线性可分。
        </p>
        
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="bg-white rounded-lg p-3 border border-pink-200">
            <div className="text-sm font-semibold text-pink-700 mb-2">γ过小</div>
            <div className="text-xs text-slate-700">
              核函数太宽，所有点都很相似，失去区分能力，网格变形不明显
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-green-200">
            <div className="text-sm font-semibold text-green-700 mb-2">γ适中 ✓</div>
            <div className="text-xs text-slate-700">
              恰当的核宽度，能够捕捉数据的非线性结构，网格适度扭曲
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-orange-200">
            <div className="text-sm font-semibold text-orange-700 mb-2">γ过大</div>
            <div className="text-xs text-slate-700">
              核函数太窄，只有极近的点相似，可能过拟合，网格剧烈扭曲
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-lg">
        <p className="text-sm text-rose-900">
          <strong>🎯 交互探索建议：</strong>
          (1) 调节γ观察网格变形和分离效果的变化；
          (2) 切换数据模式对比KPCA在不同非线性结构上的表现；
          (3) 调整主成分数量，理解降维与信息保留的权衡。
          环形数据在核空间中被"拉直"，月牙数据被"展开"，这就是核技巧的威力！
        </p>
      </div>
    </div>
  );
};

export default KPCAExplorer;
