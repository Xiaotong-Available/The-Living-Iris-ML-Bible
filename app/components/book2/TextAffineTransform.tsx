'use client';

import React, { useState } from 'react';

type TransformMode = 'original' | 'translate' | 'scale' | 'rotate-scale-translate' | 'skew-y' | 'skew-x';

export default function TextAffineTransform() {
  const [mode, setMode] = useState<TransformMode>('original');

  const getTransform = () => {
    switch (mode) {
      case 'original':
        return 'translate(50, 50)';
      case 'translate':
        return 'translate(100, 100)';
      case 'scale':
        return 'translate(50, 50) scale(2, 5)';
      case 'rotate-scale-translate':
        return 'translate(50, 50) scale(2, 2) rotate(45) translate(20, 20)';
      case 'skew-y':
        return 'translate(50, 50) scale(2, 2) skewY(20)';
      case 'skew-x':
        return 'translate(50, 50) scale(2, 2) skewX(50)';
      default:
        return 'translate(50, 50)';
    }
  };

  const getDescription = () => {
    switch (mode) {
      case 'original':
        return '原始位置，未经变换';
      case 'translate':
        return 'translate(50, 50) - 平移到新位置';
      case 'scale':
        return 'scale(2, 5) - 横向×2，纵向×5';
      case 'rotate-scale-translate':
        return 'scale(2,2) → rotate(45°) → translate(20,20)';
      case 'skew-y':
        return 'scale(2,2) → skewY(20°) - 沿y轴剪切';
      case 'skew-x':
        return 'scale(2,2) → skewX(50°) - 沿x轴剪切';
      default:
        return '';
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📝 文字对象的仿射变换</h3>
        <p className="text-slate-600 text-sm">
          将文字转换为路径，应用平移、旋转、缩放、剪切等变换
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">变换类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setMode('original')}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  mode === 'original' ? 'bg-slate-500 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                原图
              </button>
              <button
                onClick={() => setMode('translate')}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  mode === 'translate' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'
                }`}
              >
                平移
              </button>
              <button
                onClick={() => setMode('scale')}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  mode === 'scale' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'
                }`}
              >
                缩放
              </button>
              <button
                onClick={() => setMode('rotate-scale-translate')}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  mode === 'rotate-scale-translate' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'
                }`}
              >
                旋转+缩放+平移
              </button>
              <button
                onClick={() => setMode('skew-y')}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  mode === 'skew-y' ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'
                }`}
              >
                沿y剪切
              </button>
              <button
                onClick={() => setMode('skew-x')}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  mode === 'skew-x' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-700'
                }`}
              >
                沿x剪切
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">当前变换</h4>
          <p className="text-xs font-mono text-blue-700 mb-3">
            {getDescription()}
          </p>
          <div className="text-xs text-blue-600">
            <p className="mb-1"><strong>变换顺序很重要：</strong></p>
            <p>从右向左应用（矩阵乘法）</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <svg width="400" height="300" viewBox="0 0 400 300" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          <line x1="0" y1="150" x2="400" y2="150" stroke="#ddd" strokeWidth="0.5" />
          <line x1="50" y1="0" x2="50" y2="300" stroke="#ddd" strokeWidth="0.5" />

          {/* 参考网格 */}
          <g opacity="0.1">
            {Array.from({ length: 9 }, (_, i) => {
              const x = i * 50;
              return (
                <line key={`vline-${i}`} x1={x} y1="0" x2={x} y2="300" stroke="#666" strokeWidth="0.5" />
              );
            })}
            {Array.from({ length: 7 }, (_, i) => {
              const y = i * 50;
              return (
                <line key={`hline-${i}`} x1="0" y1={y} x2="400" y2={y} stroke="#666" strokeWidth="0.5" />
              );
            })}
          </g>

          {/* 原始文字（灰色） */}
          {mode !== 'original' && (
            <text
              x="50"
              y="50"
              fontSize="24"
              fontWeight="bold"
              fontFamily="Arial, sans-serif"
              fill="#ddd"
              dominantBaseline="hanging"
            >
              Visualize
            </text>
          )}

          {/* 变换后的文字 */}
          <text
            x="0"
            y="0"
            fontSize="24"
            fontWeight="bold"
            fontFamily="Arial, sans-serif"
            fill={mode === 'original' ? '#1e293b' : '#3b82f6'}
            dominantBaseline="hanging"
            transform={getTransform()}
          >
            Visualize
          </text>
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">📐 基础变换</h4>
          <p className="text-sm text-blue-800">
            平移改变位置，缩放改变大小，
            旋转改变方向。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="font-semibold text-indigo-900 mb-2">🔄 组合变换</h4>
          <p className="text-sm text-indigo-800">
            通过链式调用组合多个变换，
            创造复杂效果。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">✂️ 剪切变换</h4>
          <p className="text-sm text-purple-800">
            沿x或y轴剪切，
            产生倾斜效果。
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 应用场景</strong>：
          文字特效、Logo设计、动画制作、数据标注。
          SVG路径变换在Web设计和数据可视化中广泛应用。
        </p>
      </div>
    </div>
  );
}
