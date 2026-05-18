'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PolynomialRegressionEnhanced() {
  const [degree, setDegree] = useState(3);
  const [showComponents, setShowComponents] = useState(false);
  const [viewMode, setViewMode] = useState<'basis' | 'fitting' | 'matrix' | 'bivariate'>('fitting');
  const [numPoints, setNumPoints] = useState(30);

  // 生成样本数据
  const { dataPoints, fittedCurve, coefficients, basisFunctions } = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    const trueFunction = (x: number) => 0.5 + x * 0.3 - x * x * 0.15 + (Math.random() - 0.5) * 0.4;
    
    for (let i = 0; i < numPoints; i++) {
      const x = (i / numPoints) * 6 - 3;
      points.push({ x, y: trueFunction(x) });
    }

    // 简化的多项式拟合
    const coef: number[] = new Array(degree + 1).fill(0);
    for (let d = 0; d <= degree; d++) {
      let sumXY = 0;
      let sumXX = 0;
      points.forEach(p => {
        sumXY += Math.pow(p.x, d) * p.y;
        sumXX += Math.pow(p.x, 2 * d);
      });
      coef[d] = sumXY / (sumXX + 0.001);
    }

    // 生成拟合曲线
    const curve: { x: number; y: number }[] = [];
    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * 6 - 3;
      let y = 0;
      for (let d = 0; d <= degree; d++) {
        y += coef[d] * Math.pow(x, d);
      }
      curve.push({ x, y });
    }

    // 生成基函数曲线
    const basis: { [key: number]: { x: number; y: number }[] } = {};
    for (let d = 0; d <= Math.min(degree, 5); d++) {
      basis[d] = [];
      for (let i = 0; i <= 100; i++) {
        const x = (i / 100) * 4 - 2;
        const y = coef[d] * Math.pow(x, d);
        basis[d].push({ x, y });
      }
    }

    return { dataPoints: points, fittedCurve: curve, coefficients: coef, basisFunctions: basis };
  }, [degree, numPoints]);

  const isOverfitting = degree > 8;
  const isUnderfitting = degree < 2;

  // SVG渲染参数
  const width = 500;
  const height = 350;
  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = -3;
  const xMax = 3;
  const yMin = -2;
  const yMax = 3;

  const xScale = (x: number) => ((x - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (y: number) => chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  return (
    <div className="space-y-6">
      {/* 图14：一次到五次一元函数 */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-300">
        <h4 className="text-xl font-bold text-blue-900 mb-4">基函数形状：x, x², x³, x⁴, x⁵</h4>
        
        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map(d => {
            const basisData: { x: number; y: number }[] = [];
            for (let i = 0; i <= 50; i++) {
              const x = (i / 50) * 4 - 2;
              const y = Math.pow(x, d);
              basisData.push({ x, y });
            }
            
            const localXScale = (x: number) => ((x + 2) / 4) * 80;
            const localYScale = (y: number) => 80 - ((y + 2) / 4) * 80;
            
            return (
              <div key={d} className="bg-white rounded-lg p-3 border border-blue-200">
                <div className="text-xs text-center font-semibold text-blue-900 mb-2">x<sup>{d}</sup></div>
                <svg width="100" height="100" viewBox="0 0 100 100">
                  <line x1="10" y1="90" x2="90" y2="90" stroke="#94a3b8" strokeWidth="1" />
                  <line x1="50" y1="10" x2="50" y2="90" stroke="#94a3b8" strokeWidth="1" />
                  <polyline
                    points={basisData.map(p => `${10 + localXScale(p.x)},${10 + localYScale(p.y)}`).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            );
          })}
        </div>
        
        <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
          <div className="text-sm text-blue-900">
            这些基函数通过线性组合形成多项式：ŷ = b₀ + b₁x + b₂x² + ... + b<sub>m</sub>x<sup>m</sup>
          </div>
        </div>
      </div>

      {/* 视图模式选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-4 gap-3">
          {[
            { mode: 'basis' as const, label: '基函数叠加', icon: '📊' },
            { mode: 'fitting' as const, label: '拟合对比', icon: '📈' },
            { mode: 'matrix' as const, label: '特征矩阵', icon: '🔢' },
            { mode: 'bivariate' as const, label: '二元多项式', icon: '🗻' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-3 rounded-lg border-2 transition-all ${
                viewMode === item.mode
                  ? 'bg-blue-100 border-blue-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className={`text-sm font-semibold ${viewMode === item.mode ? 'text-blue-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 主要可视化区域 */}
      <AnimatePresence mode="wait">
        {viewMode === 'basis' && (
          <motion.div
            key="basis"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300"
          >
            <h4 className="text-xl font-bold text-green-900 mb-4">图17. 多项式是基函数的线性组合</h4>
            
            <div className="mb-4">
              <label className="text-sm font-semibold text-green-900 mb-2 block">
                多项式次数: {degree}
              </label>
              <input
                type="range"
                min="1"
                max="5"
                value={degree}
                onChange={(e) => setDegree(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-green-200">
              <div className="grid grid-cols-3 gap-4">
                {/* 各个基函数 */}
                {[0, 1, 2, 3, 4, 5].slice(0, degree + 1).map(d => {
                  if (!basisFunctions[d]) return null;
                  
                  return (
                    <div key={d} className="bg-slate-50 rounded-lg p-3 border border-green-200">
                      <div className="text-xs font-semibold text-green-900 mb-2 text-center">
                        b<sub>{d}</sub>{d === 0 ? ' (常数)' : `x${d > 1 ? `^${d}` : ''}`}
                      </div>
                      <svg width="120" height="100" viewBox="0 0 120 100">
                        <line x1="10" y1="50" x2="110" y2="50" stroke="#cbd5e1" strokeWidth="1" />
                        <line x1="60" y1="10" x2="60" y2="90" stroke="#cbd5e1" strokeWidth="1" />
                        
                        {basisFunctions[d] && (
                          <motion.polyline
                            points={basisFunctions[d].map(p => {
                              const px = 60 + xScale(p.x) * 0.2;
                              const py = 50 - p.y * 10;
                              return `${px},${Math.max(10, Math.min(90, py))}`;
                            }).join(' ')}
                            fill="none"
                            stroke={d === 0 ? '#6366f1' : '#10b981'}
                            strokeWidth="2"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8, delay: d * 0.1 }}
                          />
                        )}
                      </svg>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-center">
                <div className="text-2xl font-bold text-green-900">↓ 线性组合 ↓</div>
              </div>

              {/* 最终曲线 */}
              <div className="mt-4 bg-white rounded-lg p-4 border-2 border-green-300">
                <div className="text-sm font-semibold text-green-900 mb-2 text-center">
                  最终多项式曲线
                </div>
                <svg width={width} height={200} viewBox={`0 0 ${width} 200`}>
                  <line x1={padding.left} y1={100} x2={padding.left + chartWidth} y2={100} stroke="#cbd5e1" strokeWidth="1" />
                  <line x1={padding.left + chartWidth / 2} y1={20} x2={padding.left + chartWidth / 2} y2={180} stroke="#cbd5e1" strokeWidth="1" />
                  
                  <motion.polyline
                    points={fittedCurve.map(p => `${padding.left + xScale(p.x)},${100 - p.y * 20}`).join(' ')}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 0.5 }}
                  />
                </svg>
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'fitting' && (
          <motion.div
            key="fitting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300"
          >
            <h4 className="text-xl font-bold text-purple-900 mb-4">图18-19. 不同次数的拟合效果对比</h4>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm font-semibold text-purple-900 mb-2 block">
                  多项式次数: {degree}
                </label>
                <input
                  type="range"
                  min="1"
                  max="15"
                  value={degree}
                  onChange={(e) => setDegree(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-purple-900 mb-2 block">
                  数据点数量: {numPoints}
                </label>
                <input
                  type="range"
                  min="15"
                  max="50"
                  value={numPoints}
                  onChange={(e) => setNumPoints(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {isOverfitting && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50 border-2 border-red-300 rounded-lg p-4 mb-4"
              >
                <div className="flex items-center gap-2">
                  <span className="text-3xl">⚠️</span>
                  <div>
                    <div className="font-bold text-red-900">过拟合警告！（图19）</div>
                    <div className="text-sm text-red-800">
                      次数{degree} &gt; 8，模型过度拟合训练数据，曲线剧烈波动，失去泛化能力
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {isUnderfitting && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 mb-4"
              >
                <div className="flex items-center gap-2">
                  <span className="text-3xl">💡</span>
                  <div>
                    <div className="font-bold text-yellow-900">欠拟合提示</div>
                    <div className="text-sm text-yellow-800">
                      次数{degree}过低，模型过于简单，无法捕捉数据的复杂模式
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
              <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />
                <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />

                <motion.polyline
                  key={degree}
                  points={fittedCurve.map(p => `${padding.left + xScale(p.x)},${padding.top + yScale(p.y)}`).join(' ')}
                  fill="none"
                  stroke={isOverfitting ? '#ef4444' : '#a855f7'}
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />

                {dataPoints.map((p, i) => (
                  <motion.circle
                    key={i}
                    cx={padding.left + xScale(p.x)}
                    cy={padding.top + yScale(p.y)}
                    r="4"
                    fill="#3b82f6"
                    opacity="0.6"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.01, type: 'spring' }}
                  />
                ))}

                <text x={padding.left + chartWidth / 2} y={height - 5} fontSize="12" fill="#64748b" textAnchor="middle">x</text>
                <text x={15} y={padding.top + chartHeight / 2} fontSize="12" fill="#64748b" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} textAnchor="middle">y</text>
              </svg>

              <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="text-sm text-purple-900 font-mono">
                  ŷ = {coefficients.slice(0, Math.min(degree + 1, 4)).map((c, i) => {
                    const term = i === 0 ? c.toFixed(2) : 
                                i === 1 ? `${c >= 0 ? '+' : ''}${c.toFixed(2)}x` :
                                `${c >= 0 ? '+' : ''}${c.toFixed(2)}x^${i}`;
                    return term;
                  }).join(' ')}
                  {degree > 3 ? ' + ...' : ''}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'matrix' && (
          <motion.div
            key="matrix"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-300"
          >
            <h4 className="text-xl font-bold text-amber-900 mb-4">图16. 多项式回归特征数据形状</h4>
            
            <div className="mb-4">
              <label className="text-sm font-semibold text-amber-900 mb-2 block">
                多项式次数: {degree}
              </label>
              <input
                type="range"
                min="1"
                max="8"
                value={degree}
                onChange={(e) => setDegree(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-amber-200">
              <div className="flex items-center justify-center gap-8">
                {/* 原始特征 */}
                <div className="text-center">
                  <div className="text-sm font-semibold text-amber-900 mb-2">原始特征</div>
                  <div className="bg-blue-100 border-2 border-blue-400 rounded p-4" style={{ height: '150px', width: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="text-blue-900 font-semibold">x</div>
                  </div>
                  <div className="text-xs text-amber-700 mt-2">n × 1</div>
                </div>

                <div className="text-3xl text-amber-700">→</div>

                {/* 扩展特征 */}
                <div className="text-center">
                  <div className="text-sm font-semibold text-amber-900 mb-2">多项式特征</div>
                  <div className="flex gap-1">
                    <motion.div
                      className="bg-blue-100 border-2 border-blue-400 rounded p-2"
                      style={{ height: '150px', width: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0 }}
                    >
                      <div className="text-xs text-blue-900">1</div>
                    </motion.div>
                    
                    {[...Array(degree)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="bg-white border-2 border-amber-400 rounded p-2"
                        style={{ height: '150px', width: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: (i + 1) * 0.1 }}
                      >
                        <div className="text-xs text-amber-900">x<sup>{i + 1}</sup></div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="text-xs text-amber-700 mt-2">n × ({degree} + 1)</div>
                </div>

                <div className="text-3xl text-amber-700">→</div>

                {/* 目标变量 */}
                <div className="text-center">
                  <div className="text-sm font-semibold text-amber-900 mb-2">目标变量</div>
                  <div className="bg-yellow-100 border-2 border-yellow-400 rounded p-4" style={{ height: '150px', width: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="text-yellow-900 font-semibold">y</div>
                  </div>
                  <div className="text-xs text-amber-700 mt-2">n × 1</div>
                </div>
              </div>

              <div className="mt-6 bg-amber-50 rounded-lg p-4 border border-amber-200">
                <div className="text-sm text-amber-900">
                  <strong>数据转换：</strong>原本单一特征x，通过计算x², x³, ..., x<sup>{degree}</sup>，
                  得到{degree + 1}个特征。样本数n不变，但特征数从1增加到{degree + 1}。
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'bivariate' && (
          <motion.div
            key="bivariate"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-300"
          >
            <h4 className="text-xl font-bold text-teal-900 mb-4">图20-21. 二元二次多项式回归</h4>
            
            <div className="bg-white rounded-xl p-6 border-2 border-teal-200">
              {/* 图21：数据关系 */}
              <div className="mb-6">
                <h5 className="font-semibold text-teal-900 mb-3">数据关系图</h5>
                <svg viewBox="0 0 550 250" className="w-full bg-slate-50 rounded-lg border border-teal-200">
                  {/* 输入 */}
                  <circle cx="50" cy="80" r="10" fill="#3b82f6" />
                  <text x="25" y="85" fontSize="14" fill="#1e293b">x₁</text>
                  
                  <circle cx="50" cy="170" r="10" fill="#3b82f6" />
                  <text x="25" y="175" fontSize="14" fill="#1e293b">x₂</text>

                  {/* 特征 */}
                  <g>
                    <ellipse cx="180" cy="40" rx="35" ry="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                    <text x="160" y="45" fontSize="11" fill="#92400e">z₁ = x₁</text>

                    <ellipse cx="180" cy="80" rx="35" ry="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                    <text x="160" y="85" fontSize="11" fill="#92400e">z₂ = x₂</text>

                    <ellipse cx="180" cy="120" rx="45" ry="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                    <text x="150" y="125" fontSize="11" fill="#92400e">z₃ = x₁x₂</text>

                    <ellipse cx="180" cy="160" rx="40" ry="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                    <text x="155" y="165" fontSize="11" fill="#92400e">z₄ = x₁²</text>

                    <ellipse cx="180" cy="200" rx="40" ry="18" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                    <text x="155" y="205" fontSize="11" fill="#92400e">z₅ = x₂²</text>
                  </g>

                  {/* 连接线 */}
                  <g stroke="#94a3b8" strokeWidth="1">
                    <line x1="60" y1="80" x2="145" y2="40" />
                    <line x1="60" y1="80" x2="145" y2="80" />
                    <line x1="60" y1="80" x2="135" y2="120" />
                    <line x1="60" y1="80" x2="140" y2="160" />
                    
                    <line x1="60" y1="170" x2="145" y2="80" />
                    <line x1="60" y1="170" x2="135" y2="120" />
                    <line x1="60" y1="170" x2="140" y2="200" />
                  </g>

                  {/* 输出 */}
                  <g stroke="#94a3b8" strokeWidth="1.5">
                    <line x1="215" y1="40" x2="340" y2="125" />
                    <line x1="215" y1="80" x2="340" y2="125" />
                    <line x1="225" y1="120" x2="340" y2="125" />
                    <line x1="220" y1="160" x2="340" y2="125" />
                    <line x1="220" y1="200" x2="340" y2="125" />
                  </g>

                  <circle cx="340" cy="125" r="12" fill="#c084fc" />
                  <text x="328" y="131" fontSize="14" fill="#581c87">ŷ</text>

                  <line x1="340" y1="125" x2="340" y2="70" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
                  <circle cx="340" cy="70" r="12" fill="#fca5a5" />
                  <text x="328" y="76" fontSize="14" fill="#991b1b">y</text>
                  <text x="355" y="100" fontSize="12" fill="#059669">ε = y - ŷ</text>

                  {/* 公式 */}
                  <rect x="380" y="110" width="155" height="35" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="5" />
                  <text x="385" y="128" fontSize="10" fill="#1e40af">ŷ = b₀ + b₁x₁ + b₂x₂ +</text>
                  <text x="395" y="140" fontSize="10" fill="#1e40af">b₃x₁x₂ + b₄x₁² + b₅x₂²</text>
                </svg>
              </div>

              {/* 图20：六个平面/曲面示意 */}
              <div>
                <h5 className="font-semibold text-teal-900 mb-3">六个二元平面/曲面</h5>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: '常数平面', desc: 'b₀' },
                    { label: 'x₁平面', desc: 'b₁x₁' },
                    { label: 'x₂平面', desc: 'b₂x₂' },
                    { label: 'x₁x₂鞍面', desc: 'b₃x₁x₂' },
                    { label: 'x₁²抛物面', desc: 'b₄x₁²' },
                    { label: 'x₂²抛物面', desc: 'b₅x₂²' }
                  ].map((surface, i) => (
                    <motion.div
                      key={i}
                      className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-3 border-2 border-teal-200"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="text-xs font-semibold text-teal-900 mb-1">{surface.label}</div>
                      <div className="text-xs text-teal-700 font-mono">{surface.desc}</div>
                      <div className="mt-2 h-16 bg-gradient-to-br from-blue-200 to-purple-200 rounded"></div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-4 bg-teal-50 rounded-lg p-4 border border-teal-200">
                <div className="text-sm text-teal-900">
                  <strong>公式(12)：</strong>f(x₁, x₂) = b₀ + b₁x₁ + b₂x₂ + b₃x₁x₂ + b₄x₁² + b₅x₂²
                </div>
                <div className="text-xs text-teal-800 mt-2">
                  二元二次多项式相当于以一定比例组合6个平面/曲面。提高多项式次数，可以获得更加复杂的曲面。
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 底部总结 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-4 border-2 border-slate-200">
        <p className="text-sm text-slate-900">
          <strong>🎯 核心洞察：</strong>多项式回归通过将x的高次幂(x², x³, ...)作为新特征，
          将非线性问题转化为线性回归问题。次数越高，拟合能力越强，但<strong>过高次数会导致过拟合</strong>。
          实际应用中需要在拟合效果和泛化能力之间找到平衡（通常2-4次即可）。
        </p>
      </div>
    </div>
  );
}
