'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const GridSpecDemo: React.FC = () => {
  const [selectedLayout, setSelectedLayout] = useState<'basic' | 'complex' | 'nested'>('basic');
  const [showGrid, setShowGrid] = useState(true);

  const generateBasicLayout = () => {
    return (
      <div className="grid grid-cols-3 grid-rows-3 gap-2 w-full h-[500px]">
        <motion.div
          className="col-span-2 row-span-2 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center">
            <div className="text-2xl mb-2">主图 (2×2)</div>
            <div className="text-sm opacity-80">colspan=2, rowspan=2</div>
          </div>
        </motion.div>
        
        <motion.div
          className="row-span-2 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="text-center">
            <div className="text-lg mb-1">侧边图</div>
            <div className="text-xs opacity-80">rowspan=2</div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div className="text-center">
            <div className="text-sm">子图1</div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <div className="text-center">
            <div className="text-sm">子图2</div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <div className="text-center">
            <div className="text-sm">子图3</div>
          </div>
        </motion.div>
      </div>
    );
  };

  const generateComplexLayout = () => {
    return (
      <div className="grid grid-cols-4 grid-rows-4 gap-2 w-full h-[500px]">
        <motion.div
          className="col-span-3 row-span-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center">
            <div className="text-xl mb-1">主要可视化区域</div>
            <div className="text-xs opacity-80">3×2 网格</div>
          </div>
        </motion.div>

        <motion.div
          className="row-span-3 bg-gradient-to-br from-teal-400 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="text-center">
            <div className="text-sm mb-1">右侧栏</div>
            <div className="text-xs opacity-80">rowspan=3</div>
          </div>
        </motion.div>

        <motion.div
          className="col-span-2 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div className="text-center">
            <div className="text-sm">底部图表A</div>
            <div className="text-xs opacity-80">colspan=2</div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-rose-400 to-red-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <div className="text-sm">B</div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.35 }}
        >
          <div className="text-sm">C</div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-violet-400 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <div className="text-sm">D</div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-fuchsia-400 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.45 }}
        >
          <div className="text-sm">E</div>
        </motion.div>
      </div>
    );
  };

  const generateNestedLayout = () => {
    return (
      <div className="grid grid-cols-2 grid-rows-2 gap-2 w-full h-[500px]">
        <motion.div
          className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg p-2 shadow-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-white font-bold mb-2 text-center">嵌套网格 A</div>
          <div className="grid grid-cols-2 grid-rows-2 gap-1 h-[calc(100%-2rem)]">
            <div className="bg-white/30 rounded flex items-center justify-center text-white text-sm font-semibold">A1</div>
            <div className="bg-white/30 rounded flex items-center justify-center text-white text-sm font-semibold">A2</div>
            <div className="bg-white/30 rounded flex items-center justify-center text-white text-sm font-semibold">A3</div>
            <div className="bg-white/30 rounded flex items-center justify-center text-white text-sm font-semibold">A4</div>
          </div>
        </motion.div>

        <motion.div
          className="row-span-2 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg p-2 shadow-lg"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="text-white font-bold mb-2 text-center">高度嵌套 B</div>
          <div className="grid grid-cols-1 grid-rows-3 gap-1 h-[calc(100%-2rem)]">
            <div className="bg-white/30 rounded flex items-center justify-center text-white text-sm font-semibold">B1</div>
            <div className="bg-white/30 rounded p-1">
              <div className="grid grid-cols-2 gap-1 h-full">
                <div className="bg-white/40 rounded flex items-center justify-center text-white text-xs font-semibold">B2-1</div>
                <div className="bg-white/40 rounded flex items-center justify-center text-white text-xs font-semibold">B2-2</div>
              </div>
            </div>
            <div className="bg-white/30 rounded flex items-center justify-center text-white text-sm font-semibold">B3</div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg p-2 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div className="text-white font-bold mb-2 text-center">嵌套网格 C</div>
          <div className="grid grid-cols-3 grid-rows-1 gap-1 h-[calc(100%-2rem)]">
            <div className="bg-white/30 rounded flex items-center justify-center text-white text-sm font-semibold">C1</div>
            <div className="bg-white/30 rounded flex items-center justify-center text-white text-sm font-semibold">C2</div>
            <div className="bg-white/30 rounded flex items-center justify-center text-white text-sm font-semibold">C3</div>
          </div>
        </motion.div>
      </div>
    );
  };

  const renderLayout = () => {
    switch (selectedLayout) {
      case 'basic':
        return generateBasicLayout();
      case 'complex':
        return generateComplexLayout();
      case 'nested':
        return generateNestedLayout();
      default:
        return generateBasicLayout();
    }
  };

  const layoutDescriptions = {
    basic: {
      title: '基础网格布局',
      description: '3×3网格，展示不同的跨行跨列组合',
      features: ['主图区域 (2×2)', '侧边栏 (1×2)', '底部子图 (1×1 × 3)']
    },
    complex: {
      title: '复杂网格布局',
      description: '4×4网格，模拟仪表板布局',
      features: ['主可视化区 (3×2)', '右侧栏 (1×3)', '多个小图表组合']
    },
    nested: {
      title: '嵌套网格布局',
      description: '2×2外层网格，内部嵌套子网格',
      features: ['多层次嵌套', '灵活的子布局', '复杂的可视化组合']
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl shadow-xl">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            ⊞
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">GridSpec 布局演示</h3>
            <p className="text-slate-600">灵活的子图网格系统，类似matplotlib的GridSpec</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
        <div className="mb-4">
          <label className="text-sm font-semibold text-slate-700 mb-3 block">选择布局类型</label>
          <div className="grid md:grid-cols-3 gap-3">
            {(['basic', 'complex', 'nested'] as const).map((layout) => (
              <button
                key={layout}
                onClick={() => setSelectedLayout(layout)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  selectedLayout === layout
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow'
                }`}
              >
                <div className="font-bold text-slate-800 mb-1">
                  {layoutDescriptions[layout].title}
                </div>
                <div className="text-xs text-slate-600">
                  {layoutDescriptions[layout].description}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showGrid
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showGrid ? '隐藏网格线' : '显示网格线'}
          </button>
        </div>
      </div>

      <div className={`mb-6 p-4 bg-white rounded-xl ${showGrid ? 'border-2 border-dashed border-slate-300' : ''}`}>
        {renderLayout()}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h4 className="font-bold text-slate-800 mb-3">📐 当前布局特性</h4>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <div className="font-semibold text-blue-900 mb-2">布局信息</div>
            <div className="text-sm text-slate-700">
              <div className="font-semibold mb-1">{layoutDescriptions[selectedLayout].title}</div>
              <div className="text-xs">{layoutDescriptions[selectedLayout].description}</div>
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
            <div className="font-semibold text-purple-900 mb-2">主要特性</div>
            <ul className="text-xs text-slate-700 space-y-1">
              {layoutDescriptions[selectedLayout].features.map((feature, idx) => (
                <li key={idx}>• {feature}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="font-semibold text-green-900 mb-2">💡 GridSpec 优势</div>
            <ul className="text-slate-700 space-y-1 text-xs">
              <li>• 灵活的子图排列</li>
              <li>• 支持跨行跨列</li>
              <li>• 可以嵌套使用</li>
              <li>• 精确控制间距</li>
            </ul>
          </div>

          <div className="bg-orange-50 p-4 rounded-lg">
            <div className="font-semibold text-orange-900 mb-2">🎯 使用场景</div>
            <ul className="text-slate-700 space-y-1 text-xs">
              <li>• 复杂的多子图布局</li>
              <li>• 仪表板设计</li>
              <li>• 数据报告可视化</li>
              <li>• 对比分析图表</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
          <div className="font-semibold text-slate-800 mb-2">📝 实现方式</div>
          <div className="text-xs text-slate-700">
            <p className="mb-2">本演示使用CSS Grid实现类似matplotlib GridSpec的功能：</p>
            <ul className="space-y-1 ml-4">
              <li>• <code className="bg-white px-1 rounded">grid-cols-*</code> - 定义列数</li>
              <li>• <code className="bg-white px-1 rounded">grid-rows-*</code> - 定义行数</li>
              <li>• <code className="bg-white px-1 rounded">col-span-*</code> - 跨列</li>
              <li>• <code className="bg-white px-1 rounded">row-span-*</code> - 跨行</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GridSpecDemo;
