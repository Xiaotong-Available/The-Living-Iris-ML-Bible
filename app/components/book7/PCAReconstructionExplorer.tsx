'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PCAReconstructionExplorer: React.FC = () => {
  const [numComponents, setNumComponents] = useState(2);
  const [animateReconstruction, setAnimateReconstruction] = useState(false);
  const [showComparison, setShowComparison] = useState(true);

  const features = ['花萼长度 x₁', '花萼宽度 x₂', '花瓣长度 x₃', '花瓣宽度 x₄'];
  const pcColors = ['#ef4444', '#10b981', '#3b82f6', '#f59e0b'];

  // 模拟数据
  const mockOriginalData = useMemo(() => {
    return Array.from({ length: 20 }, () => [
      5 + Math.random() * 2,
      3 + Math.random() * 0.8,
      3.5 + Math.random() * 3,
      1 + Math.random() * 1.5
    ]);
  }, []);

  // 模拟转换数据（主成分分数）
  const mockTransformedData = useMemo(() => {
    return mockOriginalData.map(() => [
      5 + (Math.random() - 0.5) * 4,
      5 + (Math.random() - 0.5) * 1,
      (Math.random() - 0.5) * 1,
      (Math.random() - 0.5) * 0.4
    ]);
  }, [mockOriginalData]);

  // 特征向量（用于还原）
  const eigenvectors = [
    [0.361, -0.084, 0.856, 0.358],
    [0.656, 0.730, -0.173, -0.075],
    [-0.582, 0.597, 0.076, 0.545],
    [-0.315, 0.319, -0.479, 0.753]
  ];

  // 计算还原数据
  const reconstructedData = useMemo(() => {
    return mockTransformedData.map(zRow => {
      return Array.from({ length: 4 }, (_, j) => {
        let sum = 0;
        for (let i = 0; i < numComponents; i++) {
          sum += zRow[i] * eigenvectors[i][j];
        }
        return sum + 5.843; // 加上均值
      });
    });
  }, [mockTransformedData, numComponents]);

  // 计算误差
  const errorData = useMemo(() => {
    return mockOriginalData.map((xRow, i) => 
      xRow.map((val, j) => val - reconstructedData[i][j])
    );
  }, [mockOriginalData, reconstructedData]);

  // 计算误差统计
  const errorStats = useMemo(() => {
    const flatErrors = errorData.flat();
    const mse = flatErrors.reduce((sum, e) => sum + e * e, 0) / flatErrors.length;
    const mae = flatErrors.reduce((sum, e) => sum + Math.abs(e), 0) / flatErrors.length;
    const maxError = Math.max(...flatErrors.map(Math.abs));
    return { mse, mae, maxError };
  }, [errorData]);

  // 计算保留的方差百分比
  const eigenvalues = [4.228, 0.242, 0.078, 0.023];
  const totalVariance = eigenvalues.reduce((sum, v) => sum + v, 0);
  const retainedVariance = eigenvalues.slice(0, numComponents).reduce((sum, v) => sum + v, 0);
  const variancePercent = (retainedVariance / totalVariance) * 100;

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔄</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">PCA数据还原与重构误差</h3>
            <p className="text-slate-500">Data Reconstruction • 14.6节 • 降维→还原→误差分析</p>
          </div>
        </div>
      </div>

      {/* 主成分选择器 */}
      <div className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-bold text-green-900 mb-1">
              选择保留的主成分数量（降维）
            </div>
            <div className="text-sm text-green-700">
              当前保留: <strong>{numComponents}</strong>个主成分 • 
              解释方差: <strong>{variancePercent.toFixed(1)}%</strong>
            </div>
          </div>
          <button
            onClick={() => setAnimateReconstruction(!animateReconstruction)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              animateReconstruction
                ? 'bg-red-500 text-white'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {animateReconstruction ? '⏸ 暂停还原' : '▶ 播放还原动画'}
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {[1, 2, 3, 4].map(n => {
            const variance = eigenvalues.slice(0, n).reduce((sum, v) => sum + v, 0);
            const percent = (variance / totalVariance) * 100;
            
            return (
              <button
                key={n}
                onClick={() => setNumComponents(n)}
                className={`px-4 py-3 rounded-xl transition-all ${
                  numComponents === n
                    ? 'bg-green-500 text-white shadow-lg scale-105'
                    : 'bg-white text-slate-700 hover:bg-green-100'
                }`}
              >
                <div className="font-bold text-lg mb-1">{n}个PC</div>
                <div className="text-xs opacity-90">
                  {percent.toFixed(1)}% 方差
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 还原流程动画（图28-29风格） */}
      <div className="bg-slate-50 rounded-xl p-6 mb-6">
        <div className="text-center mb-4">
          <span className="font-semibold text-slate-700">
            图28-29: 降维与还原流程 • 公式18: E_ε = X - X̂
          </span>
        </div>

        <svg width="100%" height="400" viewBox="0 0 900 400">
          {/* 左侧：原始数据X */}
          <g>
            <text x="80" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
              原始数据 X
            </text>
            <text x="80" y="50" textAnchor="middle" className="text-xs fill-slate-600">
              (150×4)
            </text>
            <rect x="30" y="70" width="100" height="280" fill="#3b82f6" opacity="0.3" rx="8" />
            
            {/* 特征标签 */}
            {features.map((feat, idx) => (
              <text
                key={idx}
                x="80"
                y={100 + idx * 65}
                textAnchor="middle"
                className="text-xs fill-slate-600"
              >
                {feat.split(' ')[1]}
              </text>
            ))}
          </g>

          {/* 投影箭头 */}
          <g>
            <motion.path
              d="M 140 210 L 220 210"
              stroke="#8b5cf6"
              strokeWidth="3"
              fill="none"
              markerEnd="url(#arrowhead1)"
              animate={animateReconstruction ? { opacity: [0.3, 1, 0.3] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <text x="180" y="200" textAnchor="middle" className="text-xs font-semibold fill-purple-700">
              Z=XV
            </text>
            <text x="180" y="215" textAnchor="middle" className="text-xs fill-purple-600">
              降维
            </text>
          </g>

          {/* 中间：主成分Z */}
          <g>
            <text x="285" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
              主成分 Z
            </text>
            <text x="285" y="50" textAnchor="middle" className="text-xs fill-slate-600">
              (150×{numComponents})
            </text>
            
            {/* 只显示选中的主成分 */}
            {Array.from({ length: numComponents }, (_, idx) => (
              <motion.rect
                key={idx}
                x={235 + idx * 30}
                y="70"
                width="25"
                height="280"
                fill={pcColors[idx]}
                opacity="0.5"
                rx="4"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: idx * 0.1 }}
              />
            ))}

            {/* PC标签 */}
            {Array.from({ length: numComponents }, (_, idx) => (
              <text
                key={idx}
                x={247.5 + idx * 30}
                y="375"
                textAnchor="middle"
                className="text-xs font-bold"
                style={{ fill: pcColors[idx] }}
              >
                PC{idx + 1}
              </text>
            ))}
          </g>

          {/* 还原箭头 */}
          <g>
            <motion.path
              d="M 365 210 L 445 210"
              stroke="#10b981"
              strokeWidth="3"
              fill="none"
              markerEnd="url(#arrowhead2)"
              animate={animateReconstruction ? { opacity: [0.3, 1, 0.3] } : {}}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
            <text x="405" y="200" textAnchor="middle" className="text-xs font-semibold fill-green-700">
              X̂=ZV<tspan fontSize="8" dy="-3">T</tspan>
            </text>
            <text x="405" y="215" textAnchor="middle" className="text-xs fill-green-600">
              还原
            </text>
          </g>

          {/* 右侧：还原数据X̂ */}
          <g>
            <text x="530" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
              还原数据 X̂
            </text>
            <text x="530" y="50" textAnchor="middle" className="text-xs fill-slate-600">
              (150×4)
            </text>
            <motion.rect
              x="480"
              y="70"
              width="100"
              height="280"
              fill="#10b981"
              opacity="0.3"
              rx="8"
              animate={animateReconstruction ? { opacity: [0.3, 0.6, 0.3] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {features.map((feat, idx) => (
              <text
                key={idx}
                x="530"
                y={100 + idx * 65}
                textAnchor="middle"
                className="text-xs fill-slate-600"
              >
                {feat.split(' ')[1]}
              </text>
            ))}
          </g>

          {/* 误差计算 */}
          <g>
            <motion.path
              d="M 590 210 L 670 210"
              stroke="#ef4444"
              strokeWidth="3"
              fill="none"
              markerEnd="url(#arrowhead3)"
              animate={animateReconstruction ? { opacity: [0.3, 1, 0.3] } : {}}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            />
            <text x="630" y="200" textAnchor="middle" className="text-xs font-semibold fill-red-700">
              E_ε=X-X̂
            </text>
            <text x="630" y="215" textAnchor="middle" className="text-xs fill-red-600">
              误差
            </text>
          </g>

          {/* 误差矩阵 */}
          <g>
            <text x="755" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
              误差 E_ε
            </text>
            <text x="755" y="50" textAnchor="middle" className="text-xs fill-slate-600">
              (150×4)
            </text>
            <motion.rect
              x="705"
              y="70"
              width="100"
              height="280"
              fill="#ef4444"
              opacity="0.2"
              rx="8"
              animate={animateReconstruction ? { opacity: [0.2, 0.5, 0.2] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </g>

          {/* 箭头定义 */}
          <defs>
            <marker id="arrowhead1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
            </marker>
            <marker id="arrowhead2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
            </marker>
            <marker id="arrowhead3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#ef4444" />
            </marker>
          </defs>
        </svg>
      </div>

      {/* 数据对比热图 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-6 border-2 border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <div className="font-bold text-purple-900">
            图24-27: 数据对比热图（前20行）
          </div>
          <button
            onClick={() => setShowComparison(!showComparison)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              showComparison
                ? 'bg-purple-600 text-white'
                : 'bg-white text-purple-700 border-2 border-purple-300'
            }`}
          >
            {showComparison ? '✓ 三视图对比' : '三视图对比'}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {showComparison ? (
            <motion.div
              key="comparison"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-3 gap-4"
            >
              {/* 原始数据 */}
              <div>
                <div className="text-center mb-2 font-semibold text-slate-700">
                  原始数据 X
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="flex gap-1 mb-1">
                    {features.map((_, idx) => (
                      <div
                        key={idx}
                        className="flex-1 text-center text-xs font-bold py-0.5 bg-blue-100 text-blue-900 rounded"
                      >
                        x{idx + 1}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-0.5">
                    {mockOriginalData.map((row, i) => (
                      <div key={i} className="flex gap-1">
                        {row.map((value, j) => {
                          const hue = 220 - (value / 8) * 220;
                          return (
                            <div
                              key={j}
                              className="flex-1 h-6 rounded"
                              style={{
                                backgroundColor: `hsl(${hue}, 70%, ${70 - (value / 8) * 40}%)`
                              }}
                              title={value.toFixed(2)}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 还原数据 */}
              <div>
                <div className="text-center mb-2 font-semibold text-slate-700">
                  还原数据 X̂ (用{numComponents}个PC)
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="flex gap-1 mb-1">
                    {features.map((_, idx) => (
                      <div
                        key={idx}
                        className="flex-1 text-center text-xs font-bold py-0.5 bg-green-100 text-green-900 rounded"
                      >
                        x{idx + 1}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-0.5">
                    {reconstructedData.map((row, i) => (
                      <div key={i} className="flex gap-1">
                        {row.map((value, j) => {
                          const hue = 120 - (value / 8) * 120;
                          return (
                            <div
                              key={j}
                              className="flex-1 h-6 rounded"
                              style={{
                                backgroundColor: `hsl(${hue}, 70%, ${70 - (value / 8) * 40}%)`
                              }}
                              title={value.toFixed(2)}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 误差 */}
              <div>
                <div className="text-center mb-2 font-semibold text-slate-700">
                  误差 E_ε = X - X̂
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="flex gap-1 mb-1">
                    {features.map((_, idx) => (
                      <div
                        key={idx}
                        className="flex-1 text-center text-xs font-bold py-0.5 bg-red-100 text-red-900 rounded"
                      >
                        Δ{idx + 1}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-0.5">
                    {errorData.map((row, i) => (
                      <div key={i} className="flex gap-1">
                        {row.map((error, j) => {
                          const absError = Math.abs(error);
                          const maxError = 2;
                          const intensity = Math.min(absError / maxError, 1);
                          const hue = error >= 0 ? 0 : 220;
                          
                          return (
                            <div
                              key={j}
                              className="flex-1 h-6 rounded"
                              style={{
                                backgroundColor: `hsl(${hue}, ${intensity * 80}%, ${80 - intensity * 50}%)`
                              }}
                              title={error.toFixed(3)}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="single"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-slate-500 py-12"
            >
              点击"三视图对比"查看详细热图
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 误差统计 */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
          <div className="text-center">
            <div className="text-sm text-slate-600 mb-2">均方误差 MSE</div>
            <div className="text-3xl font-bold text-blue-600">
              {errorStats.mse.toFixed(4)}
            </div>
            <div className="text-xs text-slate-500 mt-2">
              越小越好
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border-2 border-green-200">
          <div className="text-center">
            <div className="text-sm text-slate-600 mb-2">平均绝对误差 MAE</div>
            <div className="text-3xl font-bold text-green-600">
              {errorStats.mae.toFixed(4)}
            </div>
            <div className="text-xs text-slate-500 mt-2">
              越小越好
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border-2 border-orange-200">
          <div className="text-center">
            <div className="text-sm text-slate-600 mb-2">最大误差</div>
            <div className="text-3xl font-bold text-orange-600">
              {errorStats.maxError.toFixed(4)}
            </div>
            <div className="text-xs text-slate-500 mt-2">
              极端偏差
            </div>
          </div>
        </div>
      </div>

      {/* 关键发现 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-6 border-2 border-amber-200">
        <div className="text-amber-900 font-semibold mb-3">🔍 重构质量分析</div>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-amber-800">
          <div>
            <strong>保留{numComponents}个主成分：</strong>
            <ul className="mt-2 space-y-1 ml-4">
              <li>• 解释了 <strong>{variancePercent.toFixed(1)}%</strong> 的总方差</li>
              <li>• MSE = {errorStats.mse.toFixed(4)}</li>
              <li>• {numComponents >= 3 ? '重构质量较好✓' : '信息损失较大⚠️'}</li>
            </ul>
          </div>
          <div>
            <strong>降维建议：</strong>
            <ul className="mt-2 space-y-1 ml-4">
              <li>• PC1+PC2 解释 {((eigenvalues[0] + eigenvalues[1]) / totalVariance * 100).toFixed(1)}% 方差</li>
              <li>• PC3 额外贡献 {(eigenvalues[2] / totalVariance * 100).toFixed(1)}%</li>
              <li>• 通常保留解释80-90%方差的主成分</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 交互提示 */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
        <div className="text-blue-900 font-semibold mb-2">💡 交互提示</div>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-blue-800">
          <div>• 切换保留的主成分数量观察重构质量</div>
          <div>• 播放还原动画查看降维→还原流程</div>
          <div>• 对比三个热图理解重构误差来源</div>
        </div>
      </div>
    </div>
  );
};

export default PCAReconstructionExplorer;
