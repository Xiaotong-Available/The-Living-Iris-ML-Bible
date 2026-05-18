'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function GammaEffectDemo() {
  const [kernelType, setKernelType] = useState<'rbf' | 'sigmoid'>('rbf');
  const [gamma, setGamma] = useState(1.0);
  const [selectedPoint, setSelectedPoint] = useState(0);

  // 固定参考点用于展示核函数形状
  const referencePoint = { x: 0, y: 0 };

  // RBF核函数
  const rbfKernel = (x1: number, y1: number, x2: number, y2: number, g: number) => {
    const dist2 = (x1 - x2) ** 2 + (y1 - y2) ** 2;
    return Math.exp(-g * dist2);
  };

  // Sigmoid核函数
  const sigmoidKernel = (x1: number, y1: number, x2: number, y2: number, g: number) => {
    const dot = x1 * x2 + y1 * y2;
    return Math.tanh(g * dot);
  };

  // 生成网格数据用于3D曲面
  const generateSurface = () => {
    const surface: { x: number; y: number; z: number }[] = [];
    const range = 3;
    const step = 0.2;

    for (let x = -range; x <= range; x += step) {
      for (let y = -range; y <= range; y += step) {
        const z =
          kernelType === 'rbf'
            ? rbfKernel(x, y, referencePoint.x, referencePoint.y, gamma)
            : sigmoidKernel(x, y, referencePoint.x, referencePoint.y, gamma);
        surface.push({ x, y, z });
      }
    }
    return surface;
  };

  const surfaceData = useMemo(() => generateSurface(), [kernelType, gamma]);

  // 2D切片：固定y=0
  const generate2DSlice = () => {
    const slice: { x: number; z: number }[] = [];
    const range = 3;
    const step = 0.05;

    for (let x = -range; x <= range; x += step) {
      const z =
        kernelType === 'rbf'
          ? rbfKernel(x, 0, referencePoint.x, referencePoint.y, gamma)
          : sigmoidKernel(x, 0, referencePoint.x, referencePoint.y, gamma);
      slice.push({ x, z });
    }
    return slice;
  };

  const sliceData = useMemo(() => generate2DSlice(), [kernelType, gamma]);

  // 预设gamma值
  const gammaPresets = [0.1, 0.5, 1.0, 2.0, 5.0];

  // 将3D点投影到2D
  const project3D = (x: number, y: number, z: number) => {
    const scale = 40;
    const offsetX = 150;
    const offsetY = 200;
    const angle = Math.PI / 6;

    const px = offsetX + (x - y * Math.cos(angle)) * scale;
    const py = offsetY - (z * 100 + y * Math.sin(angle) * scale);

    return { px, py };
  };

  return (
    <div className="space-y-6">
      {/* 核函数选择 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <h5 className="text-md font-bold text-purple-900 mb-3">🎛️ 参数γ对核函数形状的影响</h5>
        <div className="grid md:grid-cols-2 gap-4 mb-3">
          <button
            onClick={() => setKernelType('rbf')}
            className={`p-4 rounded-lg border-2 transition-all ${
              kernelType === 'rbf'
                ? 'bg-blue-100 border-blue-500 shadow-lg'
                : 'bg-white border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold text-slate-900 mb-1">高斯核 (RBF)</div>
            <div className="text-xs text-slate-600 font-mono">
              K(x, x′) = exp(-γ||x - x′||²)
            </div>
            <div className="text-xs text-slate-500 mt-2">图21</div>
          </button>

          <button
            onClick={() => setKernelType('sigmoid')}
            className={`p-4 rounded-lg border-2 transition-all ${
              kernelType === 'sigmoid'
                ? 'bg-green-100 border-green-500 shadow-lg'
                : 'bg-white border-slate-200 hover:border-green-300'
            }`}
          >
            <div className="font-bold text-slate-900 mb-1">Sigmoid核</div>
            <div className="text-xs text-slate-600 font-mono">
              K(x, x′) = tanh(γx·x′)
            </div>
            <div className="text-xs text-slate-500 mt-2">图27</div>
          </button>
        </div>

        <div className="text-sm text-purple-800">
          <strong>γ参数作用：</strong>
          {kernelType === 'rbf' ? (
            <>控制高斯核的宽度，γ越大核越窄，决策边界越复杂</>
          ) : (
            <>控制Sigmoid核的陡峭程度，γ越大曲线越陡</>
          )}
        </div>
      </div>

      {/* Gamma参数控制 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h5 className="text-lg font-bold text-slate-900 mb-4">
          调节参数 γ (Gamma)
        </h5>

        {/* 快速预设 */}
        <div className="mb-4">
          <div className="text-sm font-semibold text-slate-700 mb-2">快速预设：</div>
          <div className="flex gap-2 flex-wrap">
            {gammaPresets.map((g) => (
              <button
                key={g}
                onClick={() => setGamma(g)}
                className={`px-4 py-2 rounded-lg border-2 transition-all ${
                  Math.abs(gamma - g) < 0.01
                    ? 'bg-purple-100 border-purple-500 font-bold'
                    : 'bg-slate-50 border-slate-200 hover:border-purple-300'
                }`}
              >
                γ = {g}
              </button>
            ))}
          </div>
        </div>

        {/* 滑动条 */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-slate-700">
              精确调节：
            </span>
            <span className="text-lg font-bold text-purple-600">
              γ = {gamma.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={gamma}
            onChange={(e) => setGamma(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>0.1 (宽/平缓)</span>
            <span>5.0 (窄/陡峭)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 2D切片视图 */}
          <div>
            <div className="font-semibold text-slate-700 mb-3 text-center">
              2D切片 (y=0平面)
            </div>
            <svg width="100%" height="250" viewBox="0 0 300 250" className="bg-slate-50 rounded-lg">
              {/* 坐标轴 */}
              <line x1="30" y1="220" x2="270" y2="220" stroke="#cbd5e1" strokeWidth="2" />
              <line x1="150" y1="30" x2="150" y2="220" stroke="#cbd5e1" strokeWidth="2" />
              <text x="275" y="225" fontSize="10" fill="#64748b">x</text>
              <text x="155" y="25" fontSize="10" fill="#64748b">K</text>

              {/* 刻度 */}
              <text x="145" y="235" fontSize="9" fill="#64748b" textAnchor="end">0</text>
              <text x="145" y="145" fontSize="9" fill="#64748b" textAnchor="end">0.5</text>
              <text x="145" y="55" fontSize="9" fill="#64748b" textAnchor="end">1.0</text>

              {/* 核函数曲线 */}
              <motion.path
                d={
                  'M ' +
                  sliceData
                    .map((point) => {
                      const px = 150 + point.x * 40;
                      const py = 220 - point.z * 165;
                      return `${px},${py}`;
                    })
                    .join(' L ')
                }
                fill="none"
                stroke={kernelType === 'rbf' ? '#3b82f6' : '#10b981'}
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
              />

              {/* 参考点标记 */}
              <circle cx="150" cy="55" r="6" fill="#ef4444" stroke="white" strokeWidth="2" />
              <text x="150" y="45" fontSize="10" fill="#ef4444" textAnchor="middle" fontWeight="bold">
                x′
              </text>

              {/* 半高宽度标记 (RBF) */}
              {kernelType === 'rbf' && (
                <>
                  <line
                    x1="30"
                    y1="137.5"
                    x2="270"
                    y2="137.5"
                    stroke="#f59e0b"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                  />
                  <text x="280" y="140" fontSize="9" fill="#f59e0b">0.5</text>
                </>
              )}
            </svg>

            <div className="mt-3 text-xs text-slate-600 bg-slate-50 rounded p-2">
              {kernelType === 'rbf' ? (
                <>
                  <div className="font-semibold mb-1">RBF核特性：</div>
                  <div>• 以参考点x′为中心呈钟形</div>
                  <div>• γ越大，曲线越窄（局部性强）</div>
                  <div>• γ越小，曲线越宽（全局影响）</div>
                </>
              ) : (
                <>
                  <div className="font-semibold mb-1">Sigmoid核特性：</div>
                  <div>• S形曲线，范围[-1, 1]</div>
                  <div>• γ越大，曲线越陡</div>
                  <div>• 类似神经网络激活函数</div>
                </>
              )}
            </div>
          </div>

          {/* 3D伪等高线视图 */}
          <div>
            <div className="font-semibold text-slate-700 mb-3 text-center">
              核函数曲面（伪3D投影）
            </div>
            <svg width="100%" height="250" viewBox="0 0 300 250" className="bg-slate-50 rounded-lg">
              {/* 绘制曲面（简化为等高线） */}
              {[0.1, 0.3, 0.5, 0.7, 0.9].map((level) => {
                const contourPoints = surfaceData
                  .filter((p) => Math.abs(p.z - level) < 0.05)
                  .map((p) => project3D(p.x, p.y, p.z));

                if (contourPoints.length < 3) return null;

                return (
                  <motion.g
                    key={level}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ delay: level * 0.1 }}
                  >
                    {contourPoints.map((point, i) => (
                      <circle
                        key={i}
                        cx={point.px}
                        cy={point.py}
                        r="1.5"
                        fill={kernelType === 'rbf' ? '#3b82f6' : '#10b981'}
                        opacity={level}
                      />
                    ))}
                  </motion.g>
                );
              })}

              {/* 参考点 */}
              <circle
                cx="150"
                cy="200"
                r="8"
                fill="#ef4444"
                stroke="white"
                strokeWidth="2"
              />
              <text
                x="150"
                y="215"
                fontSize="11"
                fill="#ef4444"
                textAnchor="middle"
                fontWeight="bold"
              >
                参考点x′
              </text>

              {/* 坐标轴标注 */}
              <text x="270" y="210" fontSize="10" fill="#64748b">x₁</text>
              <text x="30" y="210" fontSize="10" fill="#64748b">x₂</text>
            </svg>

            <div className="mt-3 text-xs text-slate-600 bg-slate-50 rounded p-2">
              <div className="font-semibold mb-1">3D曲面说明：</div>
              <div>• 高度=核函数值K(x, x′)</div>
              <div>• 颜色深浅代表不同等高线</div>
              <div>• 中心为参考点x′，K值最大</div>
            </div>
          </div>
        </div>
      </div>

      {/* γ参数影响总结 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
        <h5 className="text-md font-bold text-amber-900 mb-3">
          📊 γ参数对分类决策边界的影响
        </h5>
        <div className="grid md:grid-cols-3 gap-3 text-sm">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-2">γ 小（如0.1）</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• 核函数宽，影响范围大</div>
              <div>• 决策边界平滑，全局性强</div>
              <div>• 欠拟合风险，精度可能较低</div>
              <div className="text-amber-700 font-semibold mt-2">适用：数据分布简单</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-2">γ 中等（如1.0）</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• 核函数适中</div>
              <div>• 决策边界适度弯曲</div>
              <div>• 平衡全局和局部特征</div>
              <div className="text-amber-700 font-semibold mt-2">适用：大多数情况</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-2">γ 大（如5.0）</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• 核函数窄，局部性强</div>
              <div>• 决策边界复杂，拟合细节</div>
              <div>• 过拟合风险，泛化能力差</div>
              <div className="text-amber-700 font-semibold mt-2">适用：复杂非线性数据</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-white rounded-lg p-3 text-xs text-slate-700">
          <div className="font-semibold text-amber-900 mb-2">💡 参数选择建议：</div>
          <div className="space-y-1">
            <div>• 使用<strong>交叉验证</strong>系统地搜索最优γ值</div>
            <div>• 常用范围：γ ∈ [0.001, 10]，推荐先尝试 1/n_features</div>
            <div>• 结合<strong>网格搜索</strong>同时调优γ和惩罚因子C</div>
            <div>• 观察训练集和验证集的准确率差异，防止过拟合</div>
          </div>
        </div>
      </div>
    </div>
  );
}
