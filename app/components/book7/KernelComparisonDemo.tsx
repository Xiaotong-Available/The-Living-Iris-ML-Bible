'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type DatasetType = 'linear' | 'moons' | 'circles';
type KernelType = 'linear' | 'poly2' | 'poly3' | 'rbf' | 'sigmoid';

export default function KernelComparisonDemo() {
  const [selectedDataset, setSelectedDataset] = useState<DatasetType>('linear');
  const [selectedKernel, setSelectedKernel] = useState<KernelType>('linear');
  const [showAllKernels, setShowAllKernels] = useState(false);

  const datasets = {
    linear: {
      name: '线性可分数据',
      figNums: ['图10', '图15', '图18', '图23', '图29'],
      points: generateLinearData(),
    },
    moons: {
      name: '月牙形数据',
      figNums: ['图11', '图16', '图19', '图24', '图30'],
      points: generateMoonsData(),
    },
    circles: {
      name: '环形数据',
      figNums: ['图12', '图17', '图20', '图25', '图31'],
      points: generateCirclesData(),
    },
  };

  const kernels = [
    { id: 'linear' as KernelType, name: '线性核', formula: 'K(x,q) = x·q', section: '12.3' },
    { id: 'poly2' as KernelType, name: '二次核', formula: 'K(x,q) = (γx·q + r)²', section: '12.5' },
    { id: 'poly3' as KernelType, name: '三次核', formula: 'K(x,q) = (γx·q + r)³', section: '12.6' },
    { id: 'rbf' as KernelType, name: '高斯核(RBF)', formula: 'K(x,q) = exp(-γ||x-q||²)', section: '12.7' },
    { id: 'sigmoid' as KernelType, name: 'Sigmoid核', formula: 'K(x,q) = tanh(γx·q + r)', section: '12.8' },
  ];

  const currentData = datasets[selectedDataset];

  return (
    <div className="space-y-6">
      {/* 数据集选择 */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-200">
        <h5 className="text-md font-bold text-blue-900 mb-3">📊 数据集选择（图8）</h5>
        <div className="grid grid-cols-3 gap-3">
          {(Object.keys(datasets) as DatasetType[]).map((key) => (
            <button
              key={key}
              onClick={() => setSelectedDataset(key)}
              className={`px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                selectedDataset === key
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-blue-600 hover:bg-blue-50'
              }`}
            >
              <div>{datasets[key].name}</div>
              <div className="text-xs mt-1 opacity-70">(a) (b) (c)</div>
            </button>
          ))}
        </div>
      </div>

      {/* 核函数选择 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <div className="flex items-center justify-between mb-3">
          <h5 className="text-md font-bold text-purple-900">🎯 核函数选择</h5>
          <button
            onClick={() => setShowAllKernels(!showAllKernels)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              showAllKernels
                ? 'bg-purple-600 text-white'
                : 'bg-white text-purple-600 hover:bg-purple-50'
            }`}
          >
            {showAllKernels ? '单核模式' : '全部对比'}
          </button>
        </div>
        {!showAllKernels && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {kernels.map((kernel) => (
              <button
                key={kernel.id}
                onClick={() => setSelectedKernel(kernel.id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  selectedKernel === kernel.id
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-white text-purple-600 hover:bg-purple-50'
                }`}
              >
                {kernel.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 可视化区域 */}
      {!showAllKernels ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedDataset}-${selectedKernel}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {renderSingleKernel(selectedKernel, currentData)}
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {kernels.map((kernel) => renderKernelCard(kernel.id, currentData))}
        </div>
      )}

      {/* 核函数对比总结 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
        <h5 className="text-md font-bold text-amber-900 mb-3">💡 核函数性能对比</h5>
        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">线性核</div>
            <div className="text-slate-700 space-y-1">
              <div>✓ 适用于线性可分数据</div>
              <div>✗ 无法处理非线性问题</div>
              <div>• 决策边界：超平面（直线）</div>
              <div>• 计算速度最快</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">多项式核（2次/3次）</div>
            <div className="text-slate-700 space-y-1">
              <div>✓ 可处理简单非线性问题</div>
              <div>✗ 高次多项式易过拟合</div>
              <div>• 决策边界：二次/三次曲面</div>
              <div>• 需调整次数d</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">高斯核(RBF)</div>
            <div className="text-slate-700 space-y-1">
              <div>✓ 可处理复杂非线性问题</div>
              <div>✓ 最常用的核函数</div>
              <div>• 决策边界：复杂曲面</div>
              <div>• 需调整参数γ</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  function renderSingleKernel(kernel: KernelType, data: typeof datasets.linear) {
    const kernelInfo = kernels.find((k) => k.id === kernel)!;
    const figIdx = kernels.findIndex((k) => k.id === kernel);
    const figNum = data.figNums[figIdx];

    return (
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h5 className="text-lg font-bold text-slate-900">{kernelInfo.name}分类结果</h5>
            <p className="text-sm text-slate-600 mt-1">{data.name}</p>
          </div>
          <div className="text-right">
            <span className="text-xs font-mono text-slate-500">{figNum}</span>
            <div className="text-xs text-slate-500 mt-1">§{kernelInfo.section}</div>
          </div>
        </div>

        <div className="bg-indigo-50 rounded-lg p-3 mb-4">
          <div className="font-semibold text-indigo-900 text-sm mb-1">核函数公式</div>
          <div className="font-mono text-xs text-indigo-800">{kernelInfo.formula}</div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* 2D分类结果 */}
          <div>
            <div className="text-sm font-semibold text-center mb-2 text-slate-700">
              (a) 决策边界
            </div>
            {renderDecisionBoundary(kernel, data.points)}
          </div>

          {/* 3D决策函数 */}
          <div>
            <div className="text-sm font-semibold text-center mb-2 text-slate-700">
              (b) 决策函数f(x)
            </div>
            {render3DDecisionFunction(kernel)}
          </div>
        </div>

        <div className="mt-4 text-xs text-slate-600 bg-slate-50 rounded-lg p-3">
          {getKernelDescription(kernel, selectedDataset)}
        </div>
      </div>
    );
  }

  function renderKernelCard(kernel: KernelType, data: typeof datasets.linear) {
    const kernelInfo = kernels.find((k) => k.id === kernel)!;
    return (
      <div key={kernel} className="bg-white rounded-lg p-4 border border-slate-200">
        <div className="font-semibold text-slate-900 mb-2 text-sm">{kernelInfo.name}</div>
        {renderDecisionBoundary(kernel, data.points, 200)}
      </div>
    );
  }

  function renderDecisionBoundary(kernel: KernelType, points: any[], size: number = 300) {
    return (
      <svg width="100%" height={size} viewBox={`0 0 ${size} ${size}`} className="bg-white rounded-lg border border-slate-200">
        {/* 坐标轴 */}
        <line x1={size * 0.1} y1={size / 2} x2={size * 0.9} y2={size / 2} stroke="#cbd5e1" strokeWidth="1" />
        <line x1={size / 2} y1={size * 0.1} x2={size / 2} y2={size * 0.9} stroke="#cbd5e1" strokeWidth="1" />

        {/* 决策边界背景 */}
        {renderDecisionRegion(kernel, size)}

        {/* 决策边界线 */}
        {renderBoundaryLine(kernel, size)}

        {/* 数据点 */}
        {points.map((point, i) => {
          const x = size / 2 + point.x * (size * 0.08);
          const y = size / 2 - point.y * (size * 0.08);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={size > 250 ? 4 : 3}
              fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
              stroke="white"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>
    );
  }

  function renderDecisionRegion(kernel: KernelType, size: number) {
    const paths = getDecisionRegionPaths(kernel, size);
    return (
      <>
        <path d={paths.class0} fill="#bfdbfe" opacity="0.3" />
        <path d={paths.class1} fill="#fecaca" opacity="0.3" />
      </>
    );
  }

  function renderBoundaryLine(kernel: KernelType, size: number) {
    const path = getBoundaryPath(kernel, size);
    return (
      <path
        d={path}
        stroke="#10b981"
        strokeWidth="2.5"
        fill="none"
      />
    );
  }

  function render3DDecisionFunction(kernel: KernelType) {
    return (
      <svg width="100%" height="300" viewBox="0 0 300 300" className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200">
        {/* 3D网格效果 */}
        <defs>
          <linearGradient id={`grad-${kernel}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.6 }} />
            <stop offset="50%" style={{ stopColor: '#10b981', stopOpacity: 0.4 }} />
            <stop offset="100%" style={{ stopColor: '#ef4444', stopOpacity: 0.6 }} />
          </linearGradient>
        </defs>

        {/* 简化的3D曲面 */}
        {render3DSurface(kernel)}

        <text x="150" y="20" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="500">
          决策函数 f(x) 曲面
        </text>
      </svg>
    );
  }

  function render3DSurface(kernel: KernelType) {
    const curves = get3DCurves(kernel);
    return curves.map((curve, i) => (
      <path
        key={i}
        d={curve}
        stroke={`url(#grad-${kernel})`}
        strokeWidth="1.5"
        fill="none"
        opacity={0.6 + i * 0.05}
      />
    ));
  }

  function getDecisionRegionPaths(kernel: KernelType, size: number) {
    const mid = size / 2;
    if (kernel === 'linear') {
      return {
        class0: `M ${size * 0.1} ${size * 0.1} L ${size * 0.9} ${size * 0.9} L ${size * 0.9} ${size * 0.1} Z`,
        class1: `M ${size * 0.1} ${size * 0.1} L ${size * 0.9} ${size * 0.9} L ${size * 0.1} ${size * 0.9} Z`,
      };
    } else if (kernel === 'poly2' || kernel === 'poly3') {
      return {
        class0: `M ${size * 0.1} ${size * 0.2} Q ${mid} ${size * 0.15} ${size * 0.9} ${size * 0.3} L ${size * 0.9} ${size * 0.1} L ${size * 0.1} ${size * 0.1} Z`,
        class1: `M ${size * 0.1} ${size * 0.2} Q ${mid} ${size * 0.15} ${size * 0.9} ${size * 0.3} L ${size * 0.9} ${size * 0.9} L ${size * 0.1} ${size * 0.9} Z`,
      };
    } else if (kernel === 'rbf') {
      if (selectedDataset === 'circles') {
        const cx = mid;
        const cy = mid;
        const r = size * 0.25;
        return {
          class0: `M ${cx} ${cy} m -${r}, 0 a ${r},${r} 0 1,0 ${r * 2},0 a ${r},${r} 0 1,0 -${r * 2},0`,
          class1: `M ${size * 0.1} ${size * 0.1} L ${size * 0.9} ${size * 0.1} L ${size * 0.9} ${size * 0.9} L ${size * 0.1} ${size * 0.9} Z M ${cx} ${cy} m -${r}, 0 a ${r},${r} 0 1,0 ${r * 2},0 a ${r},${r} 0 1,0 -${r * 2},0`,
        };
      }
      return {
        class0: `M ${size * 0.1} ${size * 0.3} Q ${mid} ${size * 0.25} ${size * 0.9} ${size * 0.4} Q ${size * 0.85} ${mid} ${size * 0.9} ${size * 0.7} Q ${mid} ${size * 0.6} ${size * 0.1} ${size * 0.75} Q ${size * 0.15} ${mid} ${size * 0.1} ${size * 0.3} Z`,
        class1: `M ${size * 0.1} ${size * 0.1} L ${size * 0.9} ${size * 0.1} L ${size * 0.9} ${size * 0.9} L ${size * 0.1} ${size * 0.9} Z M ${size * 0.1} ${size * 0.3} Q ${mid} ${size * 0.25} ${size * 0.9} ${size * 0.4} Q ${size * 0.85} ${mid} ${size * 0.9} ${size * 0.7} Q ${mid} ${size * 0.6} ${size * 0.1} ${size * 0.75} Q ${size * 0.15} ${mid} ${size * 0.1} ${size * 0.3} Z`,
      };
    } else {
      return {
        class0: `M ${size * 0.1} ${size * 0.25} Q ${mid} ${size * 0.2} ${size * 0.9} ${size * 0.35} L ${size * 0.9} ${size * 0.1} L ${size * 0.1} ${size * 0.1} Z`,
        class1: `M ${size * 0.1} ${size * 0.25} Q ${mid} ${size * 0.2} ${size * 0.9} ${size * 0.35} L ${size * 0.9} ${size * 0.9} L ${size * 0.1} ${size * 0.9} Z`,
      };
    }
  }

  function getBoundaryPath(kernel: KernelType, size: number) {
    const mid = size / 2;
    if (kernel === 'linear') {
      return `M ${size * 0.1} ${size * 0.1} L ${size * 0.9} ${size * 0.9}`;
    } else if (kernel === 'poly2') {
      return `M ${size * 0.1} ${size * 0.2} Q ${mid} ${size * 0.15} ${size * 0.9} ${size * 0.3}`;
    } else if (kernel === 'poly3') {
      return `M ${size * 0.1} ${size * 0.25} Q ${size * 0.3} ${size * 0.15} ${mid} ${size * 0.2} T ${size * 0.9} ${size * 0.35}`;
    } else if (kernel === 'rbf') {
      if (selectedDataset === 'circles') {
        const cx = mid;
        const cy = mid;
        const r = size * 0.25;
        return `M ${cx} ${cy} m -${r}, 0 a ${r},${r} 0 1,0 ${r * 2},0 a ${r},${r} 0 1,0 -${r * 2},0`;
      }
      return `M ${size * 0.1} ${size * 0.3} Q ${mid} ${size * 0.25} ${size * 0.9} ${size * 0.4} Q ${size * 0.85} ${mid} ${size * 0.9} ${size * 0.7} Q ${mid} ${size * 0.6} ${size * 0.1} ${size * 0.75} Q ${size * 0.15} ${mid} ${size * 0.1} ${size * 0.3}`;
    } else {
      return `M ${size * 0.1} ${size * 0.25} Q ${mid} ${size * 0.2} ${size * 0.9} ${size * 0.35}`;
    }
  }

  function get3DCurves(kernel: KernelType): string[] {
    const curves: string[] = [];
    for (let i = 0; i < 8; i++) {
      const y = 50 + i * 30;
      if (kernel === 'linear') {
        curves.push(`M 50 ${y} L 250 ${y}`);
      } else if (kernel === 'poly2') {
        curves.push(`M 50 ${y} Q 150 ${y - 10} 250 ${y + 5}`);
      } else if (kernel === 'poly3') {
        curves.push(`M 50 ${y} Q 100 ${y - 15} 150 ${y} T 250 ${y + 10}`);
      } else if (kernel === 'rbf') {
        curves.push(`M 50 ${y} Q 100 ${y + 20} 150 ${y - 10} T 250 ${y + 15}`);
      } else {
        curves.push(`M 50 ${y} Q 150 ${y + 10} 250 ${y - 5}`);
      }
    }
    return curves;
  }

  function getKernelDescription(kernel: KernelType, dataset: DatasetType): string {
    const descriptions: Record<KernelType, Record<DatasetType, string>> = {
      linear: {
        linear: '线性核SVM尚可分类线性可分数据，决策边界为直线（超平面）。',
        moons: '线性核无法处理月牙形数据，决策边界仍为直线，分类效果差。',
        circles: '线性核完全无法处理环形数据，决策边界为直线，分类失败。',
      },
      poly2: {
        linear: '二次核可分类线性可分数据，决策边界为二次曲面（山谷面）。',
        moons: '二次核对月牙形数据效果一般，决策边界为双曲抛物面。',
        circles: '二次核对环形数据分类效果不佳，曲面复杂度不够。',
      },
      poly3: {
        linear: '三次核可良好分类线性可分数据，决策边界为三次曲面。',
        moons: '三次核对月牙形数据分类效果较好，三次曲面拟合度高。',
        circles: '三次核对环形数据分类效果明显优于二次核。',
      },
      rbf: {
        linear: '高斯核可完美分类线性可分数据，决策边界平滑。',
        moons: '高斯核对月牙形数据分类效果最好，决策边界形状复杂多样。',
        circles: '高斯核完美处理环形数据，决策边界为圆形，分类准确。',
      },
      sigmoid: {
        linear: 'Sigmoid核可分类线性可分数据，决策边界类似神经网络激活函数。',
        moons: 'Sigmoid核对月牙形数据效果较好，决策边界复杂。',
        circles: 'Sigmoid核能够构造复杂曲面，处理环形数据效果不错。',
      },
    };
    return descriptions[kernel][dataset];
  }
}

function generateLinearData() {
  const points = [];
  for (let i = 0; i < 50; i++) {
    const x = (Math.random() - 0.5) * 8;
    const y = (Math.random() - 0.5) * 8;
    const label = x + y > 0 ? 1 : 0;
    points.push({ x, y, label });
  }
  return points;
}

function generateMoonsData() {
  const points = [];
  for (let i = 0; i < 50; i++) {
    const angle = (i / 50) * Math.PI;
    const radius = 3 + (Math.random() - 0.5) * 0.5;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    points.push({ x: x - 2, y: y - 1, label: 0 });
    points.push({ x: -x + 2, y: -y + 3, label: 1 });
  }
  return points;
}

function generateCirclesData() {
  const points = [];
  for (let i = 0; i < 50; i++) {
    const angle = (i / 50) * 2 * Math.PI;
    const r1 = 2 + (Math.random() - 0.5) * 0.3;
    const r2 = 4 + (Math.random() - 0.5) * 0.3;
    points.push({
      x: Math.cos(angle) * r1,
      y: Math.sin(angle) * r1,
      label: 0,
    });
    points.push({
      x: Math.cos(angle) * r2,
      y: Math.sin(angle) * r2,
      label: 1,
    });
  }
  return points;
}
