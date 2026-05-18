'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type CurveType = 'rose' | 'cardioid' | 'spiral' | 'lemniscate';

const PolarCurveLab = () => {
  const [curveType, setCurveType] = useState<CurveType>('rose');
  const [paramA, setParamA] = useState(1);
  const [paramN, setParamN] = useState(5);
  const [showGrid, setShowGrid] = useState(true);
  const [showEquation, setShowEquation] = useState(true);
  const [showFeedback, setShowFeedback] = useState(false);

  // 生成极坐标曲线数据
  const generateCurve = (type: CurveType, a: number, n: number) => {
    const points = [];
    const steps = 1000;
    
    for (let i = 0; i <= steps; i++) {
      const theta = (i / steps) * 2 * Math.PI * (type === 'rose' ? Math.ceil(n) : 1);
      let r = 0;
      
      if (type === 'rose') {
        // 玫瑰线: r = a * sin(n*θ)
        r = a * Math.sin(n * theta);
      } else if (type === 'cardioid') {
        // 心形线: r = a * (1 + cos(θ))
        r = a * (1 + Math.cos(theta));
      } else if (type === 'spiral') {
        // 阿基米德螺旋: r = a * θ
        r = a * theta / (2 * Math.PI);
      } else if (type === 'lemniscate') {
        // 双纽线: r² = a² * cos(2θ)
        const cos2theta = Math.cos(2 * theta);
        if (cos2theta >= 0) {
          r = a * Math.sqrt(cos2theta);
        } else {
          r = 0;
        }
      }
      
      // 转换为笛卡尔坐标
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);
      points.push({ x, y, r, theta });
    }
    
    return points;
  };

  const curveData = useMemo(() => generateCurve(curveType, paramA, paramN), [curveType, paramA, paramN]);

  // 归一化到画布坐标
  const scale = 80;
  const centerX = 200;
  const centerY = 200;

  // 获取曲线公式
  const getEquation = () => {
    if (curveType === 'rose') {
      return `r = ${paramA} · sin(${paramN}θ)`;
    } else if (curveType === 'cardioid') {
      return `r = ${paramA}(1 + cos(θ))`;
    } else if (curveType === 'spiral') {
      return `r = ${paramA}θ`;
    } else {
      return `r² = ${paramA}² · cos(2θ)`;
    }
  };

  // 智能分析
  const analyzeCurve = () => {
    const insights = [];
    
    if (curveType === 'rose') {
      const petals = paramN % 2 === 0 ? paramN * 2 : paramN;
      insights.push(`🌹 ${petals}瓣玫瑰线`);
      if (paramN === Math.floor(paramN)) {
        insights.push(`✅ n=${paramN}为整数，产生${petals}个对称花瓣`);
      } else {
        insights.push(`💡 n=${paramN.toFixed(1)}非整数，产生复杂图案`);
      }
    } else if (curveType === 'cardioid') {
      insights.push(`❤️ 心形线（Cardioid）`);
      insights.push(`✅ 形似心形，a=${paramA}控制大小`);
    } else if (curveType === 'spiral') {
      insights.push(`🌀 阿基米德螺旋`);
      insights.push(`✅ 半径均匀增长，a=${paramA}控制疏密`);
    } else {
      insights.push(`∞ 双纽线（Lemniscate）`);
      insights.push(`✅ 形似∞符号，a=${paramA}控制大小`);
    }
    
    return insights;
  };

  const insights = analyzeCurve();

  const handleParameterChange = () => {
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 300);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🎯 极坐标曲线实验室（Polar Curve Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          通过调整参数，探索经典极坐标曲线的数学美
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            <motion.div
              key={`${curveType}-${paramA}-${paramN}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-white">
                {/* 极坐标网格 */}
                {showGrid && (
                  <g opacity={0.3}>
                    {/* 同心圆 */}
                    {[1, 2, 3, 4, 5].map(r => (
                      <circle
                        key={`circle-${r}`}
                        cx={centerX}
                        cy={centerY}
                        r={r * scale / 2.5}
                        stroke="#cbd5e1"
                        strokeWidth={1}
                        fill="none"
                      />
                    ))}
                    {/* 放射线 */}
                    {Array.from({ length: 12 }, (_, i) => {
                      const angle = (i / 12) * 2 * Math.PI;
                      return (
                        <line
                          key={`ray-${i}`}
                          x1={centerX}
                          y1={centerY}
                          x2={centerX + Math.cos(angle) * 180}
                          y2={centerY + Math.sin(angle) * 180}
                          stroke="#cbd5e1"
                          strokeWidth={1}
                        />
                      );
                    })}
                  </g>
                )}

                {/* 中心点 */}
                <circle cx={centerX} cy={centerY} r={3} fill="#64748b" />

                {/* 绘制曲线 */}
                <AnimatePresence mode="wait">
                  <motion.path
                    key={`curve-${curveType}-${paramA}-${paramN}`}
                    d={curveData.map((point, i) => {
                      const x = centerX + point.x * scale;
                      const y = centerY - point.y * scale;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    stroke="#8b5cf6"
                    strokeWidth={2.5}
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1, ease: 'easeInOut' }}
                  />
                </AnimatePresence>

                {/* 公式显示 */}
                {showEquation && (
                  <foreignObject x={10} y={10} width={380} height={40}>
                    <div className="bg-white/90 px-3 py-1 rounded text-sm font-semibold text-purple-900">
                      {getEquation()}
                    </div>
                  </foreignObject>
                )}
              </svg>

              {/* 即时反馈 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.1, opacity: 1 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-purple-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* 洞察分析 */}
            <motion.div
              key={insights.join('-')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg"
            >
              <h4 className="font-semibold text-purple-900 mb-2">🔍 曲线洞察</h4>
              <div className="space-y-1 text-sm text-purple-800">
                {insights.map((insight, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {insight}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg">
              <h4 className="font-semibold text-cyan-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-cyan-800">
                <li>• 玫瑰线：尝试不同的n值（整数vs小数）</li>
                <li>• 心形线：调整a改变大小</li>
                <li>• 螺旋线：a控制螺旋疏密程度</li>
                <li>• 双纽线：观察∞形状的对称性</li>
              </ul>
            </div>
          </div>

          {/* 控制区域 */}
          <div className="space-y-4">
            {/* 曲线类型选择 */}
            <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl border-2 border-purple-300">
              <h4 className="font-bold text-purple-900 mb-3 text-lg">🎭 曲线类型</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'rose', label: '🌹 玫瑰线', formula: 'r = a·sin(nθ)' },
                  { value: 'cardioid', label: '❤️ 心形线', formula: 'r = a(1+cos(θ))' },
                  { value: 'spiral', label: '🌀 螺旋线', formula: 'r = aθ' },
                  { value: 'lemniscate', label: '∞ 双纽线', formula: 'r² = a²·cos(2θ)' }
                ].map(curve => (
                  <button
                    key={curve.value}
                    onClick={() => {
                      setCurveType(curve.value as CurveType);
                      handleParameterChange();
                    }}
                    className={`p-3 rounded-lg text-left transition-all ${
                      curveType === curve.value
                        ? 'bg-purple-500 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-purple-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{curve.label}</div>
                    <div className="text-[10px] font-mono mt-1 opacity-75">{curve.formula}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 参数控制 */}
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <label className="font-semibold text-blue-900">参数 a（大小）</label>
                  <span className="text-blue-700 font-mono">{paramA.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={paramA}
                  onChange={(e) => {
                    setParamA(parseFloat(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>

              {curveType === 'rose' && (
                <div className="p-4 bg-pink-50 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <label className="font-semibold text-pink-900">参数 n（花瓣数）</label>
                    <span className="text-pink-700 font-mono">{paramN.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.5"
                    value={paramN}
                    onChange={(e) => {
                      setParamN(parseFloat(e.target.value));
                      handleParameterChange();
                    }}
                    className="w-full"
                  />
                  <div className="mt-2 text-xs text-pink-800">
                    {paramN % 2 === 0 ? `${paramN * 2}瓣（偶数n）` : `${paramN}瓣（奇数n）`}
                  </div>
                </div>
              )}
            </div>

            {/* 显示选项 */}
            <div className="space-y-2">
              <button
                onClick={() => setShowGrid(!showGrid)}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showGrid ? 'bg-slate-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showGrid ? '✓ 显示极坐标网格' : '○ 显示极坐标网格'}
              </button>

              <button
                onClick={() => setShowEquation(!showEquation)}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showEquation ? 'bg-purple-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showEquation ? '✓ 显示公式' : '○ 显示公式'}
              </button>
            </div>

            {/* 坐标转换 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📐 坐标转换</h4>
              <div className="text-sm text-amber-800 space-y-1">
                <div className="p-2 bg-white rounded font-mono text-xs">
                  <div>极坐标: (r, θ)</div>
                  <div className="mt-1">↓</div>
                  <div>x = r · cos(θ)</div>
                  <div>y = r · sin(θ)</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200">
          <h4 className="font-semibold text-indigo-900 mb-4 text-lg">📚 极坐标曲线理论</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">玫瑰线（Rose Curve）</div>
                <div className="text-sm text-slate-600">
                  公式：<code>r = a·sin(nθ)</code> 或 <code>r = a·cos(nθ)</code>
                  <ul className="mt-2 space-y-1 text-xs">
                    <li>• n为奇数：n个花瓣</li>
                    <li>• n为偶数：2n个花瓣</li>
                    <li>• n非整数：复杂图案</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">心形线（Cardioid）</div>
                <div className="text-sm text-slate-600">
                  公式：<code>r = a(1 ± cos(θ))</code>
                  <div className="mt-2 text-xs">
                    形状像心形，在声学（麦克风指向性）、物理学（重力场线）中有应用
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">阿基米德螺旋</div>
                <div className="text-sm text-slate-600">
                  公式：<code>r = aθ</code>
                  <div className="mt-2 text-xs">
                    半径随角度线性增长，相邻螺旋间距恒定为2πa，在自然界（鹦鹉螺壳）中常见
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">双纽线（Lemniscate）</div>
                <div className="text-sm text-slate-600">
                  公式：<code>r² = a²·cos(2θ)</code>
                  <div className="mt-2 text-xs">
                    形似∞符号，由伯努利家族研究，在复变函数理论中重要
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-100 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过动手调整参数，理解极坐标函数的几何意义。
            观察参数变化如何影响曲线形状，建立"公式→图形"的数学直觉。
          </div>
        </div>

        {/* Python代码 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">Python实现</div>
          <pre>{`import numpy as np
import matplotlib.pyplot as plt

# 创建极坐标子图
fig, ax = plt.subplots(subplot_kw={'projection': 'polar'})

# 玫瑰线
theta = np.linspace(0, 2*np.pi, 1000)
a, n = ${paramA}, ${paramN}
r = a * np.sin(n * theta)

ax.plot(theta, r, linewidth=2.5, color='purple')
ax.set_title(f'玫瑰线: r = {a}·sin({n}θ)')
ax.grid(True, alpha=0.3)

plt.show()`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default PolarCurveLab;
