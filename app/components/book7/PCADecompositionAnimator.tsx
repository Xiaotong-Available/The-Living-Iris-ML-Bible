'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PCADecompositionAnimator: React.FC = () => {
  const [selectedPC, setSelectedPC] = useState(1);
  const [showOrthogonalityProof, setShowOrthogonalityProof] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const eigenvalues = [4.228, 0.242, 0.078, 0.023];
  const eigenvectors = [
    [0.361, -0.084, 0.856, 0.358],
    [0.656, 0.730, -0.173, -0.075],
    [-0.582, 0.597, 0.076, 0.545],
    [0.315, -0.319, 0.479, -0.753]
  ];

  const features = ['花萼长度 x₁', '花萼宽度 x₂', '花瓣长度 x₃', '花瓣宽度 x₄'];
  const colors = ['#ef4444', '#10b981', '#3b82f6', '#f59e0b'];

  // 线性组合动画控制
  useEffect(() => {
    if (isPlaying) {
      const timer = setInterval(() => {
        setAnimationStep((prev) => (prev + 1) % 5);
      }, 1500);
      return () => clearInterval(timer);
    }
  }, [isPlaying]);

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔢</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">特征值分解与主成分构造</h3>
            <p className="text-slate-500">Eigenvalue Decomposition & PC Construction • 14.3-14.4节</p>
          </div>
        </div>
      </div>

      {/* 主成分选择器 */}
      <div className="mb-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <div className="flex items-center justify-between mb-3">
          <span className="text-purple-900 font-semibold">👉 选择主成分查看构造过程：</span>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              isPlaying
                ? 'bg-red-500 text-white'
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            {isPlaying ? '⏸ 暂停动画' : '▶ 播放动画'}
          </button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((pc) => (
            <button
              key={pc}
              onClick={() => {
                setSelectedPC(pc);
                setAnimationStep(0);
              }}
              className={`px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                selectedPC === pc
                  ? 'bg-purple-500 text-white shadow-lg scale-105'
                  : 'bg-white text-slate-700 hover:bg-purple-100'
              }`}
            >
              <div className="text-lg mb-1">PC{pc}</div>
              <div className="text-xs opacity-80">λ={eigenvalues[pc - 1].toFixed(3)}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 第一行：特征值矩阵和特征向量矩阵 */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* 特征值矩阵Λ */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="text-center mb-4">
            <span className="font-semibold text-slate-700">公式6: 特征值矩阵 Λ（对角矩阵）</span>
          </div>

          <div className="bg-white rounded-lg p-6">
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 16 }, (_, idx) => {
                const i = Math.floor(idx / 4);
                const j = idx % 4;
                const isDiagonal = i === j;
                const isSelected = i === selectedPC - 1 && j === selectedPC - 1;
                
                return (
                  <motion.div
                    key={idx}
                    className={`aspect-square rounded flex items-center justify-center text-sm font-bold ${
                      isDiagonal ? 'bg-purple-100 text-purple-900' : 'bg-slate-100 text-slate-400'
                    } ${isSelected ? 'ring-4 ring-purple-500 scale-110' : ''}`}
                    whileHover={isDiagonal ? { scale: 1.1 } : {}}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {isDiagonal ? eigenvalues[i].toFixed(3) : '0'}
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 text-xs text-slate-600 text-center">
              对角线元素为特征值，其余为0
            </div>
          </div>
        </div>

        {/* 特征向量矩阵V */}
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="text-center mb-4">
            <span className="font-semibold text-slate-700">公式7: 特征向量矩阵 V</span>
          </div>

          <div className="bg-white rounded-lg p-6">
            <div className="grid grid-cols-4 gap-2">
              {eigenvectors[0].map((_, colIdx) =>
                eigenvectors.map((row, rowIdx) => {
                  const value = row[colIdx];
                  const isSelected = colIdx === selectedPC - 1;
                  
                  return (
                    <motion.div
                      key={`${rowIdx}-${colIdx}`}
                      className={`aspect-square rounded flex items-center justify-center text-xs font-bold ${
                        isSelected ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      title={`v${colIdx+1}[${rowIdx+1}] = ${value.toFixed(3)}`}
                    >
                      {value.toFixed(2)}
                    </motion.div>
                  );
                })
              )}
            </div>

            <div className="mt-4 text-xs text-slate-600 text-center">
              每列是一个主成分向量v_i
            </div>
          </div>
        </div>
      </div>

      {/* 第二行：主成分系数图 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-6 border-2 border-purple-200">
        <div className="text-center mb-4">
          <span className="font-bold text-purple-900">图9: PC{selectedPC} 的系数（图12-17对应）</span>
        </div>

        <div className="bg-white rounded-lg p-6">
          <svg width="100%" height="300" viewBox="0 0 600 300">
            {/* 零线 */}
            <line x1="100" y1="150" x2="550" y2="150" stroke="#cbd5e1" strokeWidth="2" />

            {/* Y轴 */}
            <line x1="100" y1="50" x2="100" y2="250" stroke="#475569" strokeWidth="2" />
            {[-0.8, -0.4, 0, 0.4, 0.8].map((val) => (
              <g key={val}>
                <line
                  x1="95"
                  y1={150 - val * 100}
                  x2="105"
                  y2={150 - val * 100}
                  stroke="#475569"
                  strokeWidth="2"
                />
                <text
                  x="85"
                  y={150 - val * 100 + 5}
                  textAnchor="end"
                  className="text-xs fill-slate-600"
                >
                  {val.toFixed(1)}
                </text>
              </g>
            ))}

            <text x="50" y="150" textAnchor="middle" className="text-sm font-semibold fill-slate-700" transform="rotate(-90 50 150)">
              系数值
            </text>

            {/* 折线和柱状图 */}
            {eigenvectors[selectedPC - 1].map((coef, idx) => {
              const x = 200 + idx * 100;
              const y = 150 - coef * 100;
              const isActive = animationStep === idx + 1;

              return (
                <g key={idx}>
                  {/* 柱状图 */}
                  <motion.rect
                    x={x - 30}
                    y={Math.min(150, y)}
                    width="60"
                    height={Math.abs(150 - y)}
                    fill={colors[idx]}
                    opacity={isActive ? 0.8 : 0.3}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: idx * 0.1 }}
                  />

                  {/* 数据点 */}
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={isActive ? 8 : 6}
                    fill={colors[idx]}
                    stroke="white"
                    strokeWidth="2"
                    animate={isActive ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ duration: 0.6, repeat: isPlaying ? Infinity : 0 }}
                  />

                  {/* 数值标签 */}
                  <text
                    x={x}
                    y={y < 150 ? y - 15 : y + 25}
                    textAnchor="middle"
                    className="text-xs font-bold fill-slate-700"
                  >
                    {coef.toFixed(3)}
                  </text>

                  {/* 特征名 */}
                  <text
                    x={x}
                    y="275"
                    textAnchor="middle"
                    className="text-sm fill-slate-700"
                  >
                    x{idx + 1}
                  </text>
                </g>
              );
            })}

            {/* 连接线 */}
            <motion.path
              d={eigenvectors[selectedPC - 1]
                .map((coef, idx) => {
                  const x = 200 + idx * 100;
                  const y = 150 - coef * 100;
                  return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                })
                .join(' ')}
              stroke={colors[selectedPC - 1]}
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />
          </svg>
        </div>
      </div>

      {/* 第三行：线性组合构造动画 */}
      <div className="bg-slate-50 rounded-xl p-6 mb-6">
        <div className="text-center mb-4">
          <span className="font-semibold text-slate-700">
            图11-17: PC{selectedPC} 的线性组合构造
          </span>
        </div>

        <div className="bg-white rounded-lg p-6">
          <svg width="100%" height="400" viewBox="0 0 800 400">
            {/* 左侧：原始特征 */}
            <g>
              <text x="100" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                原始特征
              </text>
              {features.map((feature, idx) => (
                <g key={idx}>
                  <motion.circle
                    cx="100"
                    cy={100 + idx * 80}
                    r="25"
                    fill={animationStep === idx + 1 || animationStep === 0 ? colors[idx] : '#e2e8f0'}
                    animate={animationStep === idx + 1 ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.8 }}
                  />
                  <text
                    x="100"
                    y={105 + idx * 80}
                    textAnchor="middle"
                    className="text-xs font-bold fill-white"
                  >
                    x{idx + 1}
                  </text>
                </g>
              ))}
            </g>

            {/* 中间：系数节点 */}
            <g>
              <text x="400" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                系数 v{selectedPC}
              </text>
              {eigenvectors[selectedPC - 1].map((coef, idx) => (
                <g key={idx}>
                  <motion.rect
                    x="360"
                    y={85 + idx * 80}
                    width="80"
                    height="30"
                    rx="15"
                    fill={animationStep === idx + 1 || animationStep === 0 ? '#8b5cf6' : '#e9d5ff'}
                    animate={animationStep === idx + 1 ? { scale: [1, 1.1, 1] } : {}}
                  />
                  <text
                    x="400"
                    y={105 + idx * 80}
                    textAnchor="middle"
                    className="text-xs font-bold fill-white"
                  >
                    v{selectedPC},{idx + 1}={coef.toFixed(2)}
                  </text>
                </g>
              ))}
            </g>

            {/* 右侧：主成分 */}
            <g>
              <text x="700" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                主成分
              </text>
              <motion.circle
                cx="700"
                cy="220"
                r="40"
                fill={colors[selectedPC - 1]}
                animate={animationStep === 4 ? { scale: [1, 1.3, 1] } : {}}
              />
              <text
                x="700"
                y="225"
                textAnchor="middle"
                className="text-lg font-bold fill-white"
              >
                v{selectedPC}
              </text>
            </g>

            {/* 连接线和权重流动 */}
            {eigenvectors[selectedPC - 1].map((coef, idx) => {
              const isActive = animationStep === idx + 1;
              return (
                <g key={idx}>
                  {/* 左到中 */}
                  <motion.line
                    x1="125"
                    y1={100 + idx * 80}
                    x2="360"
                    y2={100 + idx * 80}
                    stroke={isActive || animationStep === 0 ? colors[idx] : '#e2e8f0'}
                    strokeWidth={isActive ? 4 : 2}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: idx * 0.2 }}
                  />

                  {/* 中到右 */}
                  <motion.line
                    x1="440"
                    y1={100 + idx * 80}
                    x2="660"
                    y2="220"
                    stroke={isActive || animationStep === 0 ? '#8b5cf6' : '#e2e8f0'}
                    strokeWidth={isActive ? 4 : 2}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.5 + idx * 0.2 }}
                  />

                  {/* 流动的粒子 */}
                  {isActive && isPlaying && (
                    <>
                      <motion.circle
                        r="6"
                        fill={colors[idx]}
                        initial={{ offsetDistance: '0%' }}
                        animate={{ offsetDistance: '100%' }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <animateMotion
                          dur="1s"
                          repeatCount="indefinite"
                          path={`M 125 ${100 + idx * 80} L 360 ${100 + idx * 80}`}
                        />
                      </motion.circle>
                      <motion.circle
                        r="6"
                        fill="#8b5cf6"
                        initial={{ offsetDistance: '0%' }}
                        animate={{ offsetDistance: '100%' }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                      >
                        <animateMotion
                          dur="1s"
                          repeatCount="indefinite"
                          path={`M 440 ${100 + idx * 80} L 660 220`}
                        />
                      </motion.circle>
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* 线性组合公式 */}
        <div className="mt-4 bg-purple-50 rounded-lg p-4">
          <div className="text-sm font-mono text-purple-900">
            <strong>v{selectedPC}</strong> = 
            {eigenvectors[selectedPC - 1].map((coef, idx) => (
              <span
                key={idx}
                className={animationStep === idx + 1 ? 'font-bold text-purple-700' : ''}
              >
                {idx > 0 && (coef >= 0 ? ' + ' : ' - ')}
                {Math.abs(coef).toFixed(3)} × x{idx + 1}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 第四行：正交性验证 */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-bold text-green-900 mb-1">公式8-9: 正交性验证 VV<sup>T</sup> = I</div>
            <div className="text-sm text-green-700">特征向量矩阵是正交矩阵</div>
          </div>
          <button
            onClick={() => setShowOrthogonalityProof(!showOrthogonalityProof)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showOrthogonalityProof
                ? 'bg-green-600 text-white'
                : 'bg-white text-green-700 border-2 border-green-300 hover:bg-green-50'
            }`}
          >
            {showOrthogonalityProof ? '✓ 显示矩阵乘法' : '显示矩阵乘法'}
          </button>
        </div>

        <AnimatePresence>
          {showOrthogonalityProof && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="grid md:grid-cols-3 gap-4"
            >
              {/* V矩阵 */}
              <div className="bg-white rounded-lg p-4">
                <div className="text-center text-sm font-semibold text-slate-700 mb-2">V</div>
                <div className="grid grid-cols-4 gap-1">
                  {eigenvectors[0].map((_, colIdx) =>
                    eigenvectors.map((row, rowIdx) => (
                      <div
                        key={`${rowIdx}-${colIdx}`}
                        className="aspect-square bg-blue-100 rounded flex items-center justify-center text-xs font-bold text-blue-900"
                      >
                        {row[colIdx].toFixed(1)}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* V^T矩阵 */}
              <div className="bg-white rounded-lg p-4">
                <div className="text-center text-sm font-semibold text-slate-700 mb-2">V<sup>T</sup></div>
                <div className="grid grid-cols-4 gap-1">
                  {eigenvectors.map((row, rowIdx) =>
                    eigenvectors[0].map((_, colIdx) => (
                      <div
                        key={`${rowIdx}-${colIdx}`}
                        className="aspect-square bg-green-100 rounded flex items-center justify-center text-xs font-bold text-green-900"
                      >
                        {row[colIdx].toFixed(1)}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* I矩阵（结果） */}
              <div className="bg-white rounded-lg p-4">
                <div className="text-center text-sm font-semibold text-slate-700 mb-2">VV<sup>T</sup> = I</div>
                <div className="grid grid-cols-4 gap-1">
                  {Array.from({ length: 16 }, (_, idx) => {
                    const i = Math.floor(idx / 4);
                    const j = idx % 4;
                    const isDiagonal = i === j;
                    return (
                      <div
                        key={idx}
                        className={`aspect-square rounded flex items-center justify-center text-xs font-bold ${
                          isDiagonal ? 'bg-yellow-400 text-yellow-900' : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {isDiagonal ? '1' : '0'}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 交互提示 */}
      <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-200">
        <div className="text-amber-900 font-semibold mb-2">💡 交互提示</div>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-amber-800">
          <div>• 切换PC1-4查看不同主成分的构造</div>
          <div>• 点击播放观察权重流动动画</div>
          <div>• 显示正交性验证查看VV^T=I</div>
        </div>
      </div>
    </div>
  );
};

export default PCADecompositionAnimator;
