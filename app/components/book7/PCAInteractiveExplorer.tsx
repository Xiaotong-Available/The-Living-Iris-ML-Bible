'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'projection' | 'eigendecomp' | 'biplot' | 'scree';

const PCAInteractiveExplorer: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('projection');
  const [projectionAngle, setProjectionAngle] = useState(0);
  const [selectedPC, setSelectedPC] = useState(1);

  // 模拟鸢尾花数据的统计量
  const irisStats = {
    mean: [5.843, 3.057, 3.758, 1.199],
    std: [0.825, 0.434, 1.759, 0.759],
    features: ['花萼长度 x₁', '花萼宽度 x₂', '花瓣长度 x₃', '花瓣宽度 x₄']
  };

  // 特征值（按降序排列）
  const eigenvalues = [4.228, 0.242, 0.078, 0.023];
  const totalVariance = eigenvalues.reduce((a, b) => a + b, 0);

  // 特征向量（主成分系数）
  const eigenvectors = [
    [0.361, -0.084, 0.856, 0.358],  // PC1
    [0.656, 0.730, -0.173, -0.075], // PC2
    [-0.582, 0.597, 0.076, 0.545],  // PC3
    [0.315, -0.319, 0.479, -0.753]  // PC4
  ];

  // 计算方差贡献比例
  const varianceRatio = eigenvalues.map(ev => (ev / totalVariance) * 100);
  const cumulativeVariance = varianceRatio.reduce((acc, val, idx) => {
    acc.push(idx === 0 ? val : acc[idx - 1] + val);
    return acc;
  }, [] as number[]);

  // 16个投影方向的模拟方差
  const projectionVariances = useMemo(() => {
    const angles = Array.from({ length: 16 }, (_, i) => (i * 360) / 16);
    return angles.map(angle => {
      const rad = (angle * Math.PI) / 180;
      return Math.abs(Math.cos(rad) * 2 + Math.sin(rad) * 0.5) + 0.3;
    });
  }, []);

  const currentVariance = useMemo(() => {
    const angleIndex = Math.round((projectionAngle / 360) * 16) % 16;
    return projectionVariances[angleIndex];
  }, [projectionAngle, projectionVariances]);

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📊</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">PCA交互式探索器</h3>
            <p className="text-slate-500">Principal Component Analysis Interactive Explorer</p>
          </div>
        </div>
      </div>

      {/* 视图模式切换 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <button
          onClick={() => setViewMode('projection')}
          className={`px-4 py-3 rounded-xl transition-all ${
            viewMode === 'projection'
              ? 'bg-indigo-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">投影方向</div>
          <div className="text-xs opacity-80">Projection</div>
        </button>
        <button
          onClick={() => setViewMode('eigendecomp')}
          className={`px-4 py-3 rounded-xl transition-all ${
            viewMode === 'eigendecomp'
              ? 'bg-purple-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">特征值分解</div>
          <div className="text-xs opacity-80">Eigen Decomp</div>
        </button>
        <button
          onClick={() => setViewMode('biplot')}
          className={`px-4 py-3 rounded-xl transition-all ${
            viewMode === 'biplot'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">双标图</div>
          <div className="text-xs opacity-80">Biplot</div>
        </button>
        <button
          onClick={() => setViewMode('scree')}
          className={`px-4 py-3 rounded-xl transition-all ${
            viewMode === 'scree'
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">陡坡图</div>
          <div className="text-xs opacity-80">Scree Plot</div>
        </button>
      </div>

      {/* 内容区域 */}
      <AnimatePresence mode="wait">
        {viewMode === 'projection' && (
          <motion.div
            key="projection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
              <div className="font-bold text-indigo-900 mb-3">💡 14.1 几何视角：寻找最大方差方向</div>
              <p className="text-sm text-indigo-800 mb-4">
                PCA的核心思想是将数据投影到不同方向，<strong>寻找方差最大的方向</strong>。
                拖动滑块旋转投影方向，观察投影后数据的方差变化。
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-slate-700">
                    投影角度 = {projectionAngle}°
                  </label>
                  <div className="text-sm text-slate-600">
                    投影方差 = {currentVariance.toFixed(3)}
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="1"
                  value={projectionAngle}
                  onChange={(e) => setProjectionAngle(parseInt(e.target.value))}
                  className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0°</span>
                  <span>90°</span>
                  <span>180°</span>
                  <span>270°</span>
                  <span>360°</span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* 投影方向可视化 */}
                <div className="bg-white rounded-lg p-4">
                  <div className="text-center mb-2 text-sm font-semibold text-slate-700">
                    16个投影方向（对应原文图1）
                  </div>
                  <svg width="100%" height="300" viewBox="0 0 300 300">
                    {/* 坐标轴 */}
                    <line x1="150" y1="0" x2="150" y2="300" stroke="#e2e8f0" strokeWidth="1" />
                    <line x1="0" y1="150" x2="300" y2="150" stroke="#e2e8f0" strokeWidth="1" />

                    {/* 16个方向参考线和标签 */}
                    {Array.from({ length: 16 }, (_, i) => {
                      const angle = (i * 360) / 16;
                      const rad = (angle * Math.PI) / 180;
                      const labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P'];
                      const isPC1 = i === 2 || i === 10; // C和K是PC1方向
                      const isPC2 = i === 6 || i === 14; // G和O是方差最小方向
                      
                      return (
                        <g key={i} opacity={isPC1 || isPC2 ? 0.6 : 0.15}>
                          <line
                            x1="150"
                            y1="150"
                            x2={150 + 100 * Math.cos(rad)}
                            y2={150 - 100 * Math.sin(rad)}
                            stroke={isPC1 ? '#10b981' : isPC2 ? '#ef4444' : '#94a3b8'}
                            strokeWidth={isPC1 || isPC2 ? 2 : 1}
                            strokeDasharray={isPC2 ? '4 2' : 'none'}
                          />
                          <text
                            x={150 + 115 * Math.cos(rad)}
                            y={150 - 115 * Math.sin(rad)}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={`text-xs font-bold ${isPC1 ? 'fill-green-700' : isPC2 ? 'fill-red-700' : 'fill-slate-400'}`}
                          >
                            {labels[i]}
                          </text>
                        </g>
                      );
                    })}

                    {/* 数据点（模拟椭圆分布） */}
                    {Array.from({ length: 50 }, (_, i) => {
                      const angle = (i / 50) * 2 * Math.PI;
                      const rx = 80;
                      const ry = 30;
                      const x = 150 + rx * Math.cos(angle) + (Math.random() - 0.5) * 10;
                      const y = 150 + ry * Math.sin(angle) + (Math.random() - 0.5) * 10;
                      return (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="2.5"
                          fill="#6366f1"
                          opacity="0.5"
                        />
                      );
                    })}

                    {/* 当前投影方向 */}
                    <motion.line
                      animate={{
                        x1: 150 - 120 * Math.cos((projectionAngle * Math.PI) / 180),
                        y1: 150 + 120 * Math.sin((projectionAngle * Math.PI) / 180),
                        x2: 150 + 120 * Math.cos((projectionAngle * Math.PI) / 180),
                        y2: 150 - 120 * Math.sin((projectionAngle * Math.PI) / 180)
                      }}
                      stroke="#f59e0b"
                      strokeWidth="4"
                      markerEnd="url(#arrowhead-proj)"
                    />

                    <defs>
                      <marker id="arrowhead-proj" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                    </defs>
                  </svg>

                  <div className="mt-3 text-xs text-slate-600 space-y-1">
                    <div>• <span className="text-green-700 font-semibold">C、K方向</span>：PC1（最大方差）</div>
                    <div>• <span className="text-red-700 font-semibold">G、O方向</span>：方差最小</div>
                  </div>
                </div>

                {/* 方差极坐标图 */}
                <div className="bg-white rounded-lg p-4">
                  <div className="text-center mb-2 text-sm font-semibold text-slate-700">
                    方差极坐标图
                  </div>
                  <svg width="100%" height="300" viewBox="0 0 300 300">
                    {/* 极坐标圆圈 */}
                    {[1, 2, 3].map((r) => (
                      <circle
                        key={r}
                        cx="150"
                        cy="150"
                        r={r * 40}
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="1"
                      />
                    ))}

                    {/* 方差曲线 */}
                    <path
                      d={projectionVariances.map((v, i) => {
                        const angle = (i / 16) * 2 * Math.PI;
                        const r = v * 40;
                        const x = 150 + r * Math.cos(angle);
                        const y = 150 + r * Math.sin(angle);
                        return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                      }).join(' ') + ' Z'}
                      fill="#6366f1"
                      fillOpacity="0.2"
                      stroke="#6366f1"
                      strokeWidth="2"
                    />

                    {/* 当前方向指示 */}
                    <motion.line
                      animate={{
                        x2: 150 + currentVariance * 40 * Math.cos((projectionAngle * Math.PI) / 180),
                        y2: 150 + currentVariance * 40 * Math.sin((projectionAngle * Math.PI) / 180)
                      }}
                      x1="150"
                      y1="150"
                      stroke="#ef4444"
                      strokeWidth="3"
                    />

                    <text x="150" y="20" textAnchor="middle" className="text-xs font-semibold fill-slate-700">
                      方差 = {currentVariance.toFixed(3)}
                    </text>
                  </svg>
                </div>
              </div>

              <div className="mt-4 bg-blue-50 rounded-lg p-4">
                <div className="text-sm text-blue-900">
                  <strong>关键洞察：</strong>PC1方向（约0°和180°）对应<strong>最大方差</strong>，
                  PC2方向（约90°和270°）对应<strong>次大方差</strong>且与PC1正交。
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'eigendecomp' && (
          <motion.div
            key="eigendecomp"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="font-bold text-purple-900 mb-3">💡 14.3 特征值分解：Σ = VΛV<sup>T</sup></div>
              <p className="text-sm text-purple-800 mb-2">
                对协方差矩阵Σ进行<strong>特征值分解</strong>，得到特征值矩阵Λ和特征向量矩阵V。
              </p>
              <p className="text-sm text-purple-800">
                特征值λᵢ表示第i个主成分的方差，特征向量vᵢ表示第i个主成分的方向。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* 特征值矩阵 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <div className="text-lg font-bold text-slate-800 mb-2">特征值矩阵 Λ</div>
                  <div className="text-sm text-slate-600">对角矩阵，元素为方差</div>
                </div>

                <div className="bg-white rounded-lg p-4 font-mono text-sm">
                  <div className="grid grid-cols-4 gap-2">
                    {eigenvalues.map((ev, i) => (
                      <React.Fragment key={i}>
                        {Array.from({ length: 4 }, (_, j) => (
                          <div
                            key={`${i}-${j}`}
                            className={`p-2 text-center rounded ${
                              i === j
                                ? 'bg-purple-100 text-purple-900 font-bold'
                                : 'bg-slate-50 text-slate-400'
                            }`}
                          >
                            {i === j ? ev.toFixed(3) : '0'}
                          </div>
                        ))}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {eigenvalues.map((ev, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="text-sm font-semibold text-slate-700 w-16">
                        λ{i + 1} =
                      </div>
                      <div className="flex-1 bg-purple-200 rounded-full h-6 overflow-hidden">
                        <div
                          className="bg-purple-500 h-full flex items-center justify-end pr-2"
                          style={{ width: `${(ev / eigenvalues[0]) * 100}%` }}
                        >
                          <span className="text-xs text-white font-semibold">
                            {ev.toFixed(3)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 特征向量矩阵 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <div className="text-lg font-bold text-slate-800 mb-2">特征向量矩阵 V</div>
                  <div className="text-sm text-slate-600">列向量为主成分方向</div>
                </div>

                <div className="mb-4">
                  <div className="flex gap-2">
                    {['PC1', 'PC2', 'PC3', 'PC4'].map((pc, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedPC(idx + 1)}
                        className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                          selectedPC === idx + 1
                            ? 'bg-indigo-500 text-white'
                            : 'bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {pc}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-semibold text-slate-700 mb-3">
                    PC{selectedPC} = v{selectedPC} 系数
                  </div>
                  {eigenvectors[selectedPC - 1].map((coef, i) => (
                    <div key={i} className="flex items-center gap-2 mb-2">
                      <div className="text-xs text-slate-600 w-24">
                        {irisStats.features[i]}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center">
                          <div className="flex-1 bg-slate-200 rounded-full h-4 relative">
                            <div
                              className={`absolute h-full rounded-full ${
                                coef >= 0 ? 'bg-green-500' : 'bg-red-500'
                              }`}
                              style={{
                                left: coef >= 0 ? '50%' : `${50 + coef * 50}%`,
                                width: `${Math.abs(coef) * 50}%`
                              }}
                            />
                            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-400" />
                          </div>
                          <div className="ml-2 text-xs font-mono w-16 text-right">
                            {coef.toFixed(3)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 bg-indigo-50 rounded-lg p-3 text-xs text-indigo-900">
                  <strong>线性组合：</strong>PC{selectedPC} = 
                  {eigenvectors[selectedPC - 1].map((coef, i) => (
                    <span key={i}>
                      {i > 0 && (coef >= 0 ? ' + ' : ' - ')}
                      {Math.abs(coef).toFixed(3)} × x{i + 1}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'biplot' && (
          <motion.div
            key="biplot"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="font-bold text-blue-900 mb-3">💡 14.7 双标图：特征投影到主成分平面</div>
              <p className="text-sm text-blue-800">
                双标图将原始特征向量投影到PC1-PC2平面，<strong>向量夹角越小，相关性越高</strong>。
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <div className="text-center mb-4">
                <span className="font-semibold text-slate-700">PC1 vs PC2 双标图</span>
              </div>

              <svg width="100%" height="500" viewBox="0 0 600 500" className="mx-auto">
                <defs>
                  <marker id="arrowhead-biplot" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                  </marker>
                </defs>

                {/* 背景网格 */}
                <rect x="50" y="50" width="500" height="400" fill="#f8fafc" />
                {Array.from({ length: 11 }, (_, i) => (
                  <React.Fragment key={i}>
                    <line
                      x1={50 + i * 50}
                      y1="50"
                      x2={50 + i * 50}
                      y2="450"
                      stroke="#e2e8f0"
                      strokeWidth="1"
                    />
                    <line
                      x1="50"
                      y1={50 + i * 40}
                      x2="550"
                      y2={50 + i * 40}
                      stroke="#e2e8f0"
                      strokeWidth="1"
                    />
                  </React.Fragment>
                ))}

                {/* 坐标轴 */}
                <line x1="50" y1="250" x2="550" y2="250" stroke="#475569" strokeWidth="2" />
                <line x1="300" y1="50" x2="300" y2="450" stroke="#475569" strokeWidth="2" />

                {/* 轴标签 */}
                <text x="300" y="470" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                  PC1 (方差贡献: {varianceRatio[0].toFixed(1)}%)
                </text>
                <text x="30" y="250" textAnchor="middle" className="text-sm font-semibold fill-slate-700" transform="rotate(-90 30 250)">
                  PC2 (方差贡献: {varianceRatio[1].toFixed(1)}%)
                </text>

                {/* 特征向量箭头 */}
                {irisStats.features.map((feature, i) => {
                  const v1 = eigenvectors[0][i]; // PC1系数
                  const v2 = eigenvectors[1][i]; // PC2系数
                  const scale = 200;
                  const x = 300 + v1 * scale;
                  const y = 250 - v2 * scale;

                  return (
                    <g key={i}>
                      <line
                        x1="300"
                        y1="250"
                        x2={x}
                        y2={y}
                        stroke="#ef4444"
                        strokeWidth="3"
                        markerEnd="url(#arrowhead-biplot)"
                      />
                      <text
                        x={x + (v1 > 0 ? 10 : -10)}
                        y={y + (v2 > 0 ? -10 : 10)}
                        textAnchor={v1 > 0 ? 'start' : 'end'}
                        className="text-xs font-semibold fill-red-700"
                      >
                        {feature}
                      </text>
                    </g>
                  );
                })}

                {/* 说明文字 */}
                <text x="300" y="30" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                  x₃和x₄几乎重合 → 高度相关 (ρ=0.963)
                </text>
              </svg>

              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-900 mb-2">✅ 夹角小 → 正相关</div>
                  <div className="text-sm text-green-800">
                    x₃（花瓣长度）和x₄（花瓣宽度）夹角接近0°，相关性系数高达0.963
                  </div>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-bold text-red-900 mb-2">❌ 夹角大 → 负相关/无关</div>
                  <div className="text-sm text-red-800">
                    x₁和x₂夹角接近90°，相关性系数为-0.118（几乎无关）
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'scree' && (
          <motion.div
            key="scree"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <div className="font-bold text-green-900 mb-3">💡 14.8 陡坡图：评估降维效果</div>
              <p className="text-sm text-green-800">
                陡坡图展示各主成分的<strong>方差贡献</strong>和<strong>累计解释方差</strong>，
                帮助选择保留的主成分数量。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* 方差贡献柱状图 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4 font-semibold text-slate-700">
                  方差贡献 (%)
                </div>
                <svg width="100%" height="300" viewBox="0 0 300 300">
                  {/* Y轴刻度 */}
                  {[0, 25, 50, 75, 100].map((val) => (
                    <g key={val}>
                      <line
                        x1="40"
                        y1={250 - val * 2}
                        x2="280"
                        y2={250 - val * 2}
                        stroke="#e2e8f0"
                        strokeWidth="1"
                      />
                      <text
                        x="30"
                        y={250 - val * 2 + 5}
                        textAnchor="end"
                        className="text-xs fill-slate-600"
                      >
                        {val}
                      </text>
                    </g>
                  ))}

                  {/* 柱状图 */}
                  {varianceRatio.map((ratio, i) => (
                    <g key={i}>
                      <rect
                        x={60 + i * 60}
                        y={250 - ratio * 2}
                        width="40"
                        height={ratio * 2}
                        fill={`hsl(${120 - i * 30}, 70%, 50%)`}
                        rx="4"
                      />
                      <text
                        x={80 + i * 60}
                        y={250 - ratio * 2 - 5}
                        textAnchor="middle"
                        className="text-xs font-bold fill-slate-700"
                      >
                        {ratio.toFixed(1)}%
                      </text>
                      <text
                        x={80 + i * 60}
                        y="270"
                        textAnchor="middle"
                        className="text-xs font-semibold fill-slate-700"
                      >
                        PC{i + 1}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* 累计解释方差曲线 */}
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="text-center mb-4 font-semibold text-slate-700">
                  累计解释方差 (%)
                </div>
                <svg width="100%" height="300" viewBox="0 0 300 300">
                  {/* Y轴刻度 */}
                  {[0, 25, 50, 75, 100].map((val) => (
                    <g key={val}>
                      <line
                        x1="40"
                        y1={250 - val * 2}
                        x2="280"
                        y2={250 - val * 2}
                        stroke="#e2e8f0"
                        strokeWidth="1"
                      />
                      <text
                        x="30"
                        y={250 - val * 2 + 5}
                        textAnchor="end"
                        className="text-xs fill-slate-600"
                      >
                        {val}
                      </text>
                    </g>
                  ))}

                  {/* 曲线 */}
                  <path
                    d={cumulativeVariance
                      .map((cum, i) => {
                        const x = 60 + i * 60;
                        const y = 250 - cum * 2;
                        return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                  />

                  {/* 数据点 */}
                  {cumulativeVariance.map((cum, i) => (
                    <g key={i}>
                      <circle
                        cx={60 + i * 60}
                        cy={250 - cum * 2}
                        r="5"
                        fill="#10b981"
                        stroke="#fff"
                        strokeWidth="2"
                      />
                      <text
                        x={60 + i * 60}
                        y={250 - cum * 2 - 10}
                        textAnchor="middle"
                        className="text-xs font-bold fill-green-700"
                      >
                        {cum.toFixed(1)}%
                      </text>
                      <text
                        x={60 + i * 60}
                        y="270"
                        textAnchor="middle"
                        className="text-xs font-semibold fill-slate-700"
                      >
                        PC{i + 1}
                      </text>
                    </g>
                  ))}

                  {/* 80%和90%参考线 */}
                  <line x1="40" y1="90" x2="280" y2="90" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 2" />
                  <text x="285" y="95" className="text-xs fill-amber-600">90%</text>
                  <line x1="40" y1="90" x2="280" y2="90" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 2" />
                  <text x="285" y="115" className="text-xs fill-red-600">80%</text>
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-100 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-900 mb-1">
                  {varianceRatio[0].toFixed(1)}%
                </div>
                <div className="text-sm text-green-800">
                  PC1单独解释{varianceRatio[0].toFixed(1)}%的方差
                </div>
              </div>
              <div className="bg-blue-100 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-900 mb-1">
                  {cumulativeVariance[1].toFixed(1)}%
                </div>
                <div className="text-sm text-blue-800">
                  PC1+PC2累计解释{cumulativeVariance[1].toFixed(1)}%的方差
                </div>
              </div>
              <div className="bg-purple-100 rounded-lg p-4">
                <div className="text-2xl font-bold text-purple-900 mb-1">
                  2维
                </div>
                <div className="text-sm text-purple-800">
                  保留前2个主成分即可从4维降至2维
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 总结 */}
      <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
        <div className="font-bold text-indigo-900 mb-3">🎯 PCA核心流程</div>
        <div className="grid md:grid-cols-4 gap-4 text-sm text-indigo-900">
          <div>
            <strong>1. 数据预处理</strong>
            <br/>
            中心化（去均值）或标准化数据
          </div>
          <div>
            <strong>2. 协方差矩阵</strong>
            <br/>
            计算Σ = (X<sup>T</sup>X) / (n-1)
          </div>
          <div>
            <strong>3. 特征值分解</strong>
            <br/>
            Σ = VΛV<sup>T</sup>，得到主成分
          </div>
          <div>
            <strong>4. 降维投影</strong>
            <br/>
            Z = XV，保留前p个主成分
          </div>
        </div>
      </div>
    </div>
  );
};

export default PCAInteractiveExplorer;
