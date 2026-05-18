'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NonlinearRegressionOverview() {
  const [modelType, setModelType] = useState<'polynomial' | 'logistic' | 'piecewise' | 'knn'>('polynomial');
  const [showComponents, setShowComponents] = useState(false);

  // 生成不同模型的数据
  const modelData = useMemo(() => {
    const data: { x: number; y: number }[] = [];
    let fitted: { x: number; y: number }[] = [];
    
    if (modelType === 'polynomial') {
      // 多项式数据
      for (let i = 0; i < 30; i++) {
        const x = (i / 30) * 6 - 1;
        const y = 0.5 + x * 0.3 - x * x * 0.1 + x * x * x * 0.05 + (Math.random() - 0.5) * 0.3;
        data.push({ x, y });
      }
      // 拟合曲线
      for (let i = 0; i <= 100; i++) {
        const x = (i / 100) * 6 - 1;
        const y = 0.5 + x * 0.3 - x * x * 0.1 + x * x * x * 0.05;
        fitted.push({ x, y });
      }
    } else if (modelType === 'logistic') {
      // 逻辑回归数据
      for (let i = 0; i < 40; i++) {
        const x = (i / 40) * 8 - 4;
        const p = 1 / (1 + Math.exp(-x));
        const y = Math.random() < p ? 1 : 0;
        y === 1 ? data.push({ x, y: y + (Math.random() - 0.5) * 0.1 }) : 
                   data.push({ x, y: y + (Math.random() - 0.5) * 0.1 });
      }
      // S型曲线
      for (let i = 0; i <= 100; i++) {
        const x = (i / 100) * 8 - 4;
        const y = 1 / (1 + Math.exp(-x));
        fitted.push({ x, y });
      }
    } else if (modelType === 'piecewise') {
      // 分段函数数据
      for (let i = 0; i < 30; i++) {
        const x = (i / 30) * 6 - 1;
        const y = x < 2 ? 1 + x * 0.2 : 2 - x * 0.3 + (Math.random() - 0.5) * 0.2;
        data.push({ x, y });
      }
      // 分段拟合
      for (let i = 0; i <= 100; i++) {
        const x = (i / 100) * 6 - 1;
        const y = x < 2 ? 1 + x * 0.2 : 2 - x * 0.3;
        fitted.push({ x, y });
      }
    } else {
      // k-NN回归
      for (let i = 0; i < 30; i++) {
        const x = (i / 30) * 6 - 1;
        const y = Math.sin(x * 2) + (Math.random() - 0.5) * 0.4;
        data.push({ x, y });
      }
      // 阶梯状拟合
      const sortedData = [...data].sort((a, b) => a.x - b.x);
      for (let i = 0; i < sortedData.length - 1; i++) {
        const avgY = (sortedData[i].y + sortedData[i + 1].y) / 2;
        fitted.push({ x: sortedData[i].x, y: avgY });
        fitted.push({ x: sortedData[i + 1].x, y: avgY });
      }
    }
    
    return { data, fitted };
  }, [modelType]);

  // SVG渲染参数
  const width = 400;
  const height = 300;
  const padding = { top: 20, right: 20, bottom: 30, left: 40 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = Math.min(...modelData.data.map(p => p.x)) - 0.5;
  const xMax = Math.max(...modelData.data.map(p => p.x)) + 0.5;
  const yMin = Math.min(...modelData.data.map(p => p.y), ...modelData.fitted.map(p => p.y)) - 0.5;
  const yMax = Math.max(...modelData.data.map(p => p.y), ...modelData.fitted.map(p => p.y)) + 0.5;

  const xScale = (x: number) => ((x - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (y: number) => chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-indigo-900 mb-2">非线性回归概述</h3>
        <p className="text-indigo-700">
          非线性回归建立自变量与因变量之间的非线性关系模型，用于预测连续变量的值
        </p>
      </div>

      {/* 图8：一元三次多项式回归数据关系 */}
      <div className="bg-white rounded-xl p-6 border-2 border-indigo-200 mb-6">
        <h4 className="text-lg font-bold text-indigo-900 mb-4">图8. 一元三次多项式回归数据关系</h4>
        
        <div className="bg-slate-50 rounded-lg p-6 border border-indigo-200">
          <svg viewBox="0 0 500 300" className="w-full">
            {/* 输入x */}
            <circle cx="50" cy="150" r="10" fill="#3b82f6" />
            <text x="30" y="155" fontSize="14" fill="#1e293b">x</text>

            {/* 特征变换 */}
            <g>
              {/* b0 */}
              <ellipse cx="150" cy="50" rx="25" ry="18" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
              <text x="140" y="55" fontSize="12" fill="#4338ca">b₀</text>
              <line x1="60" y1="150" x2="125" y2="50" stroke="#94a3b8" strokeWidth="1.5" />

              {/* f1(x) = x */}
              <ellipse cx="150" cy="100" rx="40" ry="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="125" y="105" fontSize="11" fill="#92400e">f₁(x) = x</text>
              <line x1="60" y1="150" x2="110" y2="100" stroke="#94a3b8" strokeWidth="1.5" />

              {/* f2(x) = x² */}
              <ellipse cx="150" cy="150" rx="40" ry="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="120" y="155" fontSize="11" fill="#92400e">f₂(x) = x²</text>
              <line x1="60" y1="150" x2="110" y2="150" stroke="#94a3b8" strokeWidth="1.5" />

              {/* f3(x) = x³ */}
              <ellipse cx="150" cy="200" rx="40" ry="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="120" y="205" fontSize="11" fill="#92400e">f₃(x) = x³</text>
              <line x1="60" y1="150" x2="110" y2="200" stroke="#94a3b8" strokeWidth="1.5" />
            </g>

            {/* 连接到预测值 */}
            <g stroke="#94a3b8" strokeWidth="1.5">
              <line x1="175" y1="50" x2="280" y2="140" />
              <line x1="190" y1="100" x2="280" y2="140" />
              <line x1="190" y1="150" x2="280" y2="140" />
              <line x1="190" y1="200" x2="280" y2="140" />
            </g>

            {/* 预测值 */}
            <circle cx="280" cy="140" r="12" fill="#c084fc" />
            <text x="268" y="146" fontSize="14" fill="#581c87">ŷ</text>

            {/* 真实值和误差 */}
            <line x1="280" y1="140" x2="280" y2="80" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
            <circle cx="280" cy="80" r="12" fill="#fca5a5" />
            <text x="268" y="86" fontSize="14" fill="#991b1b">y</text>
            <text x="290" y="110" fontSize="12" fill="#059669">ε = y - ŷ</text>

            {/* 公式 */}
            <rect x="320" y="125" width="165" height="35" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="5" />
            <text x="330" y="145" fontSize="11" fill="#1e40af">ŷ = b₀ + b₁x + b₂x² +</text>
            <text x="360" y="160" fontSize="11" fill="#1e40af">b₃x³</text>
          </svg>
        </div>

        <div className="mt-4 bg-indigo-50 rounded-lg p-3 border border-indigo-200">
          <div className="text-sm text-indigo-900">
            <strong>公式(9)：</strong>y = b₀ + b₁x + b₂x² + b₃x³
          </div>
          <div className="text-xs text-indigo-800 mt-1">
            f(x)可以是任意函数，比如多项式函数、逻辑函数、甚至是分段函数
          </div>
        </div>
      </div>

      {/* 模型对比展示 */}
      <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
        <h4 className="text-lg font-bold text-indigo-900 mb-4">图9-13. 不同非线性回归模型对比</h4>

        {/* 模型选择 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {[
            { type: 'polynomial' as const, label: '多项式回归', fig: '图9' },
            { type: 'logistic' as const, label: '逻辑回归', fig: '图10' },
            { type: 'piecewise' as const, label: '分段函数', fig: '图12' },
            { type: 'knn' as const, label: 'k-NN回归', fig: '图13' }
          ].map(item => (
            <button
              key={item.type}
              onClick={() => setModelType(item.type)}
              className={`p-3 rounded-lg border-2 transition-all ${
                modelType === item.type
                  ? 'bg-indigo-100 border-indigo-400 shadow-md'
                  : 'bg-white border-indigo-200 hover:border-indigo-300'
              }`}
            >
              <div className={`font-semibold text-sm mb-1 ${modelType === item.type ? 'text-indigo-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-600">{item.fig}</div>
            </button>
          ))}
        </div>

        {/* 图表展示 */}
        <div className="bg-slate-50 rounded-lg p-4 border border-indigo-200">
          <AnimatePresence mode="wait">
            <motion.div
              key={modelType}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="w-full mx-auto">
                {/* 坐标轴 */}
                <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#475569" strokeWidth="2" />
                <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#475569" strokeWidth="2" />

                {/* 拟合曲线 */}
                {modelData.fitted.length > 0 && (
                  <motion.polyline
                    points={modelData.fitted.map(p => `${padding.left + xScale(p.x)},${padding.top + yScale(p.y)}`).join(' ')}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="2.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                )}

                {/* 数据点 */}
                {modelData.data.map((p, i) => (
                  <motion.circle
                    key={i}
                    cx={padding.left + xScale(p.x)}
                    cy={padding.top + yScale(p.y)}
                    r="4"
                    fill="#3b82f6"
                    opacity="0.7"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.02, type: 'spring' }}
                  />
                ))}

                {/* 坐标轴标签 */}
                <text x={padding.left + chartWidth / 2} y={height - 5} fontSize="12" fill="#64748b" textAnchor="middle">x</text>
                <text x={10} y={padding.top + chartHeight / 2} fontSize="12" fill="#64748b" transform={`rotate(-90, 10, ${padding.top + chartHeight / 2})`} textAnchor="middle">y</text>

                {/* 图例 */}
                <g>
                  <circle cx={padding.left + 50} cy={padding.top + 5} r="4" fill="#3b82f6" opacity="0.7" />
                  <text x={padding.left + 60} y={padding.top + 9} fontSize="11" fill="#475569">Data</text>
                  
                  <line x1={padding.left + 110} y1={padding.top + 5} x2={padding.left + 130} y2={padding.top + 5} stroke="#ef4444" strokeWidth="2.5" />
                  <text x={padding.left + 135} y={padding.top + 9} fontSize="11" fill="#475569">Fitted</text>
                </g>
              </svg>
            </motion.div>
          </AnimatePresence>

          {/* 模型说明 */}
          <div className="mt-4 bg-white rounded-lg p-3 border border-indigo-200">
            <div className="text-sm text-indigo-900">
              {modelType === 'polynomial' && (
                <>
                  <strong>一元三次多项式回归：</strong>通过x, x², x³的线性组合拟合复杂曲线。
                  多项式次数越高，拟合越精确，但易过拟合。
                </>
              )}
              {modelType === 'logistic' && (
                <>
                  <strong>逻辑回归：</strong>通过逻辑函数(Sigmoid)将线性模型映射到[0,1]区间，
                  适用于二分类问题。公式(10): y = 1 / (1 + exp(-(b₀ + b₁x)))
                </>
              )}
              {modelType === 'piecewise' && (
                <>
                  <strong>分段函数模型：</strong>在不同区间使用不同函数拟合数据。
                  灵活但需要预先确定分段点。
                </>
              )}
              {modelType === 'knn' && (
                <>
                  <strong>k-NN回归(非参数)：</strong>使用k个最近邻点的平均值预测。
                  不假设函数形式，让数据本身说话，但计算量大。
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 图11：逻辑回归数据关系（仅在选择逻辑回归时显示） */}
      {modelType === 'logistic' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-6 bg-white rounded-xl p-6 border-2 border-indigo-200"
        >
          <h4 className="text-lg font-bold text-indigo-900 mb-4">图11. 逻辑回归数据关系</h4>
          
          <div className="bg-slate-50 rounded-lg p-6 border border-indigo-200">
            <svg viewBox="0 0 500 200" className="w-full">
              {/* 常数项 */}
              <circle cx="50" cy="50" r="8" fill="#3b82f6" />
              <text x="30" y="55" fontSize="12" fill="#1e293b">1</text>

              {/* 输入x */}
              <circle cx="50" cy="100" r="8" fill="#3b82f6" />
              <text x="30" y="105" fontSize="12" fill="#1e293b">x</text>

              {/* 系数 */}
              <ellipse cx="120" cy="50" rx="25" ry="18" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
              <text x="110" y="55" fontSize="12" fill="#4338ca">b₀</text>
              <line x1="58" y1="50" x2="95" y2="50" stroke="#94a3b8" strokeWidth="1.5" />

              <ellipse cx="120" cy="100" rx="25" ry="18" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
              <text x="110" y="105" fontSize="12" fill="#4338ca">b₁</text>
              <line x1="58" y1="100" x2="95" y2="100" stroke="#94a3b8" strokeWidth="1.5" />

              {/* 线性组合s */}
              <circle cx="200" cy="75" r="8" fill="#fbbf24" />
              <text x="210" y="80" fontSize="12" fill="#92400e">s</text>
              <line x1="145" y1="50" x2="192" y2="75" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="145" y1="100" x2="192" y2="75" stroke="#94a3b8" strokeWidth="1.5" />
              <text x="170" y="70" fontSize="10" fill="#64748b">s = b₀ + b₁x</text>

              {/* 逻辑函数 */}
              <rect x="250" y="50" width="90" height="50" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="5" />
              <text x="260" y="70" fontSize="10" fill="#1e40af">f(b₀ + b₁x)</text>
              <line x1="208" y1="75" x2="250" y2="75" stroke="#94a3b8" strokeWidth="1.5" />

              {/* S型曲线示意 */}
              <path d="M 260 90 Q 285 85, 310 75 Q 330 65, 330 60" stroke="#3b82f6" strokeWidth="2" fill="none" />
              <text x="265" y="45" fontSize="9" fill="#64748b">Sigmoid</text>

              {/* 预测值 */}
              <circle cx="380" cy="75" r="10" fill="#c084fc" />
              <text x="370" y="80" fontSize="12" fill="#581c87">ŷ</text>
              <line x1="340" y1="75" x2="370" y2="75" stroke="#94a3b8" strokeWidth="1.5" />

              {/* 真实值和误差 */}
              <line x1="380" y1="75" x2="380" y2="30" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
              <circle cx="380" cy="30" r="10" fill="#fca5a5" />
              <text x="370" y="35" fontSize="12" fill="#991b1b">y</text>
              <text x="390" y="55" fontSize="11" fill="#059669">ε = y - ŷ</text>
            </svg>
          </div>

          <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
            <div className="text-sm text-purple-900">
              逻辑回归可以看做是线性模型通过逻辑函数(Sigmoid)转换得到，
              这一结构与神经网络中的激活函数类似。
            </div>
          </div>
        </motion.div>
      )}

      {/* 底部说明 */}
      <div className="mt-6 bg-indigo-50 rounded-xl p-4 border-2 border-indigo-200">
        <p className="text-sm text-indigo-900">
          <strong>🎯 核心思想：</strong>非线性回归模型形式为 y = f(x) + ε，
          其中f(x)可以是<strong>多项式函数、逻辑函数、分段函数</strong>等。
          选择合适的非线性模型需要根据数据特征和问题背景。
          非参数回归(如k-NN)不假设函数形式，让数据本身说话。
        </p>
      </div>
    </div>
  );
}
