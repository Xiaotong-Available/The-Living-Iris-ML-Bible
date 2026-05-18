'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type DatasetType = 'linear' | 'moons' | 'circles';

const CubicKernelDemo: React.FC = () => {
  const [selectedDataset, setSelectedDataset] = useState<DatasetType>('linear');
  const [showContour, setShowContour] = useState(true);
  const [show3D, setShow3D] = useState(true);
  const [compareWithQuadratic, setCompareWithQuadratic] = useState(false);

  const generateDataset = (type: DatasetType) => {
    const points: Array<{ x: number; y: number; label: number }> = [];
    const n = 60;

    if (type === 'linear') {
      for (let i = 0; i < n; i++) {
        const x = Math.random() * 8 - 4;
        const y = Math.random() * 8 - 4;
        const label = x + y > 0 ? 1 : -1;
        points.push({ x, y, label });
      }
    } else if (type === 'moons') {
      for (let i = 0; i < n; i++) {
        const angle = Math.random() * Math.PI;
        const r = 3 + Math.random() * 0.5;
        if (i < n / 2) {
          points.push({
            x: r * Math.cos(angle) - 1,
            y: r * Math.sin(angle) - 1,
            label: 1
          });
        } else {
          points.push({
            x: -r * Math.cos(angle) + 1,
            y: -r * Math.sin(angle) + 1,
            label: -1
          });
        }
      }
    } else {
      for (let i = 0; i < n; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = i < n / 2 ? Math.random() * 1.5 : 2.5 + Math.random() * 1.5;
        points.push({
          x: r * Math.cos(angle),
          y: r * Math.sin(angle),
          label: i < n / 2 ? 1 : -1
        });
      }
    }
    return points;
  };

  const dataset = useMemo(() => generateDataset(selectedDataset), [selectedDataset]);

  const cubicDecision = (x: number, y: number, type: DatasetType): number => {
    if (type === 'linear') {
      return (x + y) * 0.8;
    } else if (type === 'moons') {
      const term1 = Math.pow(x + 1, 3) + Math.pow(y + 1, 3);
      const term2 = Math.pow(x - 1, 3) + Math.pow(y - 1, 3);
      return (term1 - term2) * 0.05;
    } else {
      const r = Math.sqrt(x * x + y * y);
      return (6.25 - r * r) * (1 + 0.3 * Math.sin(3 * Math.atan2(y, x)));
    }
  };

  const quadraticDecision = (x: number, y: number, type: DatasetType): number => {
    if (type === 'linear') {
      return x + y;
    } else if (type === 'moons') {
      return (x + 1) * (x + 1) + (y + 1) * (y + 1) - 9 - (x - 1) * (x - 1) - (y - 1) * (y - 1) + 9;
    } else {
      return 6.25 - x * x - y * y;
    }
  };

  const renderContourPlot = (useCubic: boolean) => {
    const size = 400;
    const range = 5;
    const contours: React.ReactElement[] = [];

    for (let level = -10; level <= 10; level += 0.5) {
      const path: string[] = [];
      for (let i = 0; i <= size; i += 5) {
        for (let j = 0; j <= size; j += 5) {
          const x = (i / size) * range * 2 - range;
          const y = (j / size) * range * 2 - range;
          const val = useCubic ? cubicDecision(x, y, selectedDataset) : quadraticDecision(x, y, selectedDataset);
          if (Math.abs(val - level) < 0.3) {
            const px = (x + range) * (size / (range * 2));
            const py = size - (y + range) * (size / (range * 2));
            if (path.length === 0) {
              path.push(`M ${px} ${py}`);
            } else {
              path.push(`L ${px} ${py}`);
            }
          }
        }
      }
      if (path.length > 0) {
        const color = level === 0 ? '#000' : (level > 0 ? (useCubic ? '#9333ea' : '#ff6b6b') : (useCubic ? '#06b6d4' : '#4dabf7'));
        const width = level === 0 ? 2.5 : 0.8;
        const opacity = level === 0 ? 0.9 : 0.3;
        contours.push(
          <path
            key={`contour-${level}-${useCubic}`}
            d={path.join(' ')}
            fill="none"
            stroke={color}
            strokeWidth={width}
            opacity={opacity}
          />
        );
      }
    }

    return contours;
  };

  const render3DSurface = (useCubic: boolean) => {
    const gridSize = 30;
    const range = 5;
    const surfaces: React.ReactElement[] = [];

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = (i / gridSize) * range * 2 - range;
        const y1 = (j / gridSize) * range * 2 - range;
        const x2 = ((i + 1) / gridSize) * range * 2 - range;
        const y2 = ((j + 1) / gridSize) * range * 2 - range;

        const z1 = useCubic ? cubicDecision(x1, y1, selectedDataset) : quadraticDecision(x1, y1, selectedDataset);
        const z2 = useCubic ? cubicDecision(x2, y1, selectedDataset) : quadraticDecision(x2, y1, selectedDataset);
        const z3 = useCubic ? cubicDecision(x2, y2, selectedDataset) : quadraticDecision(x2, y2, selectedDataset);
        const z4 = useCubic ? cubicDecision(x1, y2, selectedDataset) : quadraticDecision(x1, y2, selectedDataset);

        const zAvg = (z1 + z2 + z3 + z4) / 4;
        
        const color = useCubic 
          ? (zAvg > 0 ? `rgba(147, 51, 234, ${0.3 + Math.min(zAvg / 20, 0.5)})` 
                      : `rgba(6, 182, 212, ${0.3 + Math.min(Math.abs(zAvg) / 20, 0.5)})`)
          : (zAvg > 0 ? `rgba(255, 107, 107, ${0.3 + Math.min(zAvg / 20, 0.5)})` 
                      : `rgba(77, 171, 247, ${0.3 + Math.min(Math.abs(zAvg) / 20, 0.5)})`);

        const px1 = ((x1 + range) / (range * 2)) * 300 + 50;
        const py1 = 350 - ((y1 + range) / (range * 2)) * 250 - z1 * 5;
        const px2 = ((x2 + range) / (range * 2)) * 300 + 50;
        const py2 = 350 - ((y1 + range) / (range * 2)) * 250 - z2 * 5;
        const px3 = ((x2 + range) / (range * 2)) * 300 + 50;
        const py3 = 350 - ((y2 + range) / (range * 2)) * 250 - z3 * 5;
        const px4 = ((x1 + range) / (range * 2)) * 300 + 50;
        const py4 = 350 - ((y2 + range) / (range * 2)) * 250 - z4 * 5;

        surfaces.push(
          <path
            key={`surface-${i}-${j}-${useCubic}`}
            d={`M ${px1} ${py1} L ${px2} ${py2} L ${px3} ${py3} L ${px4} ${py4} Z`}
            fill={color}
            stroke="#334155"
            strokeWidth={0.3}
            opacity={0.8}
          />
        );
      }
    }

    return surfaces;
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      {/* 标题 */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-500 rounded-xl flex items-center justify-center">
            <span className="text-white text-xl font-bold">d=3</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">三次核：三次曲面</h3>
            <p className="text-slate-500">Cubic Kernel • 公式45 • 图18-20</p>
          </div>
        </div>
      </div>

      {/* 公式45 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 mb-8 border-2 border-purple-300"
      >
        <div className="text-center">
          <div className="text-sm font-semibold text-purple-700 mb-2">公式 45</div>
          <div className="text-2xl font-serif text-slate-800">
            K<sub>poly(d)</sub>(x, q) = (γx·q + r)<sup>3</sup> = (γ⟨x, q⟩ + r)<sup>3</sup>
          </div>
          <div className="mt-4 text-slate-600">
            d = 3 时的三次核函数，决策边界为<strong>三次曲线/曲面</strong>，比二次核更灵活
          </div>
        </div>
      </motion.div>

      {/* 数据集选择 */}
      <div className="mb-6">
        <h4 className="text-lg font-bold text-slate-800 mb-3">选择数据集</h4>
        <div className="flex gap-3">
          {[
            { value: 'linear' as DatasetType, label: '线性可分', icon: '📐', desc: '图18' },
            { value: 'moons' as DatasetType, label: '月牙形', icon: '🌙', desc: '图19' },
            { value: 'circles' as DatasetType, label: '环形', icon: '⭕', desc: '图20' }
          ].map(({ value, label, icon, desc }) => (
            <motion.button
              key={value}
              onClick={() => setSelectedDataset(value)}
              className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                selectedDataset === value
                  ? 'border-purple-500 bg-purple-50 shadow-md'
                  : 'border-slate-200 bg-white hover:border-purple-300'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-2xl mb-1">{icon}</div>
              <div className="font-bold text-slate-800">{label}</div>
              <div className="text-xs text-slate-500">{desc}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 可视化控制 */}
      <div className="flex gap-4 mb-6 flex-wrap">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showContour}
            onChange={(e) => setShowContour(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-slate-700">显示决策边界等高线</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={show3D}
            onChange={(e) => setShow3D(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-slate-700">显示3D决策曲面</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={compareWithQuadratic}
            onChange={(e) => setCompareWithQuadratic(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-slate-700">对比二次核 (d=2)</span>
        </label>
      </div>

      {/* 可视化区域 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* (a) 决策边界等高线 */}
        <AnimatePresence>
          {showContour && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-50 rounded-xl p-4"
            >
              <div className="text-center mb-2">
                <span className="font-semibold text-slate-700">(a) 决策边界</span>
                {compareWithQuadratic && (
                  <div className="text-xs text-slate-500 mt-1">
                    紫/青色=三次核 | 红/蓝色=二次核
                  </div>
                )}
              </div>
              <svg width="400" height="400" className="mx-auto">
                <defs>
                  <pattern id="grid-cubic" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="400" fill="url(#grid-cubic)" />
                
                {compareWithQuadratic && renderContourPlot(false)}
                {renderContourPlot(true)}

                {dataset.map((point, idx) => {
                  const px = ((point.x + 5) / 10) * 400;
                  const py = 400 - ((point.y + 5) / 10) * 400;
                  return (
                    <circle
                      key={idx}
                      cx={px}
                      cy={py}
                      r={5}
                      fill={point.label === 1 ? '#9333ea' : '#06b6d4'}
                      stroke="#1e293b"
                      strokeWidth={1.5}
                      opacity={0.8}
                    />
                  );
                })}

                <text x="200" y="20" textAnchor="middle" className="text-sm font-semibold fill-slate-600">
                  x₂
                </text>
                <text x="380" y="210" textAnchor="middle" className="text-sm font-semibold fill-slate-600">
                  x₁
                </text>
              </svg>
              <div className="text-center mt-2 text-xs text-slate-600">
                {selectedDataset === 'linear' && '图18 (a): 线性可分数据，三次核SVM'}
                {selectedDataset === 'moons' && '图19 (a): 月牙形数据，三次核SVM'}
                {selectedDataset === 'circles' && '图20 (a): 环形数据，三次核SVM'}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* (b) 3D决策曲面 */}
        <AnimatePresence>
          {show3D && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-50 rounded-xl p-4"
            >
              <div className="text-center mb-2">
                <span className="font-semibold text-slate-700">(b) 决策函数曲面 f(x)</span>
              </div>
              <svg width="400" height="400" className="mx-auto">
                <defs>
                  <linearGradient id="cubicSurfaceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fef3c7" />
                    <stop offset="50%" stopColor="#dbeafe" />
                    <stop offset="100%" stopColor="#e9d5ff" />
                  </linearGradient>
                </defs>

                <rect x="0" y="250" width="400" height="150" fill="#f1f5f9" opacity="0.5" />
                
                {render3DSurface(true)}

                <line x1="50" y1="350" x2="350" y2="350" stroke="#64748b" strokeWidth="2" />
                <line x1="50" y1="350" x2="50" y2="100" stroke="#64748b" strokeWidth="2" />
                <text x="360" y="355" className="text-sm fill-slate-600">x₁</text>
                <text x="30" y="95" className="text-sm fill-slate-600">x₂</text>
                <text x="370" y="200" className="text-sm fill-slate-600">f(x)</text>

                <polygon
                  points="345,345 355,340 355,350"
                  fill="#64748b"
                />
                <polygon
                  points="45,95 50,85 55,95"
                  fill="#64748b"
                />
              </svg>
              <div className="text-center mt-2 text-xs text-slate-600">
                {selectedDataset === 'linear' && '图18 (b): 三次曲面 (3D视角)'}
                {selectedDataset === 'moons' && '图19 (b): 三次曲面 (3D视角)'}
                {selectedDataset === 'circles' && '图20 (b): 三次曲面 (3D视角)'}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 二次核 vs 三次核对比 */}
      <div className="mb-8 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border-2 border-purple-200">
        <h4 className="text-lg font-bold text-slate-800 mb-4">🔬 二次核 vs 三次核：关键差异</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="font-bold text-purple-900 mb-2 flex items-center gap-2">
              <span className="w-8 h-8 bg-purple-200 rounded-lg flex items-center justify-center text-sm">d=2</span>
              二次核特点
            </div>
            <ul className="text-sm text-slate-700 space-y-1 ml-10">
              <li>• 决策边界：二次曲线/曲面</li>
              <li>• 适合：椭圆、抛物线形边界</li>
              <li>• 稳定性：较好，不易过拟合</li>
              <li>• 复杂度：适中</li>
              <li>• 推荐：一般性非线性问题</li>
            </ul>
          </div>
          <div>
            <div className="font-bold text-blue-900 mb-2 flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-200 rounded-lg flex items-center justify-center text-sm">d=3</span>
              三次核特点
            </div>
            <ul className="text-sm text-slate-700 space-y-1 ml-10">
              <li>• 决策边界：三次曲线/曲面</li>
              <li>• 适合：更复杂的波浪形边界</li>
              <li>• 稳定性：较差，易过拟合</li>
              <li>• 复杂度：较高</li>
              <li>• 推荐：复杂非线性且数据充足时</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 关键洞察 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500">
          <div className="font-bold text-green-900 mb-2">✅ 三次核优势</div>
          <ul className="text-sm text-green-800 space-y-1">
            <li>• 比二次核更灵活，能拟合更复杂边界</li>
            <li>• 适合月牙形、S形等复杂分布</li>
            <li>• 决策边界可以有多个拐点</li>
            <li>• 对非线性问题的适应性更强</li>
          </ul>
        </div>
        <div className="bg-red-50 rounded-xl p-4 border-l-4 border-red-500">
          <div className="font-bold text-red-900 mb-2">⚠️ 使用警告</div>
          <ul className="text-sm text-red-800 space-y-1">
            <li>• <strong>过拟合风险高</strong>，尤其是小样本</li>
            <li>• 训练和测试性能差距可能较大</li>
            <li>• 对噪声非常敏感</li>
            <li>• 通常不建议超过d=3</li>
          </ul>
        </div>
      </div>

      {/* 实践建议 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300">
        <div className="font-bold text-amber-900 mb-3">💡 实践建议与选择策略</div>
        <div className="text-sm text-amber-900 space-y-3">
          <div>
            <strong>多项式核次数选择原则：</strong>
            <ul className="mt-1 ml-4 space-y-1">
              <li>• <strong>d=1 (线性核)</strong>：首选，快速且稳定</li>
              <li>• <strong>d=2 (二次核)</strong>：线性核不够用时的首选</li>
              <li>• <strong>d=3 (三次核)</strong>：二次核效果不佳且数据充足时</li>
              <li>• <strong>d{'>'}3</strong>：几乎不推荐，过拟合风险极高</li>
            </ul>
          </div>
          <div className="bg-white bg-opacity-50 rounded-lg p-3 border border-amber-200">
            <strong>重要提示：</strong>书中明确指出，"多项式核次数不是越高越好"。
            实际应用中，<strong>优先尝试d=2</strong>，如果二次核分类效果一般，
            应考虑<strong>换用RBF核</strong>，而不是盲目提高多项式次数。
            过拟合会导致模型在训练数据上表现良好，但在测试数据上表现不佳。
          </div>
          <div>
            <strong>参数调优：</strong>学习了d的噪声和惩罚，通过交叉验证决定C、γ、r等参数，
            而非暴试不同次数的多项式核。仔细观察决策边界形状，避免过于复杂的异形状。
          </div>
        </div>
      </div>
    </div>
  );
};

export default CubicKernelDemo;
