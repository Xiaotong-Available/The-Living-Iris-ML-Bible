'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ElbowMethodVisualization: React.FC = () => {
  const [currentK, setCurrentK] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showElbow, setShowElbow] = useState(false);

  const sseData = [
    { k: 1, sse: 120, label: 'K=1' },
    { k: 2, sse: 75, label: 'K=2' },
    { k: 3, sse: 35, label: 'K=3 ⚡肘部' },
    { k: 4, sse: 28, label: 'K=4' },
    { k: 5, sse: 24, label: 'K=5' },
    { k: 6, sse: 21, label: 'K=6' },
    { k: 7, sse: 19, label: 'K=7' },
    { k: 8, sse: 17.5, label: 'K=8' },
    { k: 9, sse: 16.5, label: 'K=9' },
    { k: 10, sse: 15.5, label: 'K=10' }
  ];

  useEffect(() => {
    if (!isPlaying || currentK >= 10) {
      if (currentK >= 10) {
        setIsPlaying(false);
        setShowElbow(true);
      }
      return;
    }

    const timer = setTimeout(() => {
      setCurrentK(prev => prev + 1);
    }, 1000 / speed);

    return () => clearTimeout(timer);
  }, [isPlaying, currentK, speed]);

  const handleReset = () => {
    setCurrentK(1);
    setIsPlaying(false);
    setShowElbow(false);
  };

  const maxSSE = 120;
  const chartWidth = 600;
  const chartHeight = 350;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };

  const getX = (k: number) => padding.left + ((k - 1) / 9) * (chartWidth - padding.left - padding.right);
  const getY = (sse: number) => padding.top + (1 - sse / maxSSE) * (chartHeight - padding.top - padding.bottom);

  const visibleData = sseData.slice(0, currentK);
  const slopes = visibleData.slice(1).map((d, i) => {
    return (visibleData[i].sse - d.sse) / (d.k - visibleData[i].k);
  });

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📐</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">肘部法则 (Elbow Method)</h3>
            <p className="text-slate-500">确定最优聚类簇数K</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={currentK >= 10}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors disabled:bg-gray-400"
            >
              {isPlaying ? '⏸ 暂停' : '▶ 播放'}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              🔄 重置
            </button>
            <div className="text-sm text-slate-700">
              当前K: {currentK}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <label className="text-sm text-slate-700">
              速度: {speed}x
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-24"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-3 mb-4">
          <input
            type="range"
            min="1"
            max="10"
            value={currentK}
            onChange={(e) => {
              setCurrentK(parseInt(e.target.value));
              setShowElbow(parseInt(e.target.value) >= 3);
            }}
            disabled={isPlaying}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>K=1</span>
            <span>K=10</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="bg-blue-50 rounded p-2">
            <strong className="text-blue-700">当前SSE:</strong> {sseData[currentK - 1]?.sse.toFixed(1)}
          </div>
          {currentK > 1 && (
            <div className="bg-green-50 rounded p-2">
              <strong className="text-green-700">SSE下降:</strong> {(sseData[currentK - 2].sse - sseData[currentK - 1].sse).toFixed(1)}
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">SSE vs K曲线（肘部图）</h4>
          
          <svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
            <rect x="0" y="0" width={chartWidth} height={chartHeight} fill="#f8fafc" />
            
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={chartHeight - padding.bottom}
              stroke="#cbd5e1"
              strokeWidth="2"
            />
            <line
              x1={padding.left}
              y1={chartHeight - padding.bottom}
              x2={chartWidth - padding.right}
              y2={chartHeight - padding.bottom}
              stroke="#cbd5e1"
              strokeWidth="2"
            />

            {[0, 30, 60, 90, 120].map((sse) => (
              <g key={sse}>
                <line
                  x1={padding.left - 5}
                  y1={getY(sse)}
                  x2={padding.left}
                  y2={getY(sse)}
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />
                <text
                  x={padding.left - 10}
                  y={getY(sse) + 4}
                  textAnchor="end"
                  className="text-xs fill-slate-600"
                >
                  {sse}
                </text>
              </g>
            ))}

            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => (
              <g key={k}>
                <line
                  x1={getX(k)}
                  y1={chartHeight - padding.bottom}
                  x2={getX(k)}
                  y2={chartHeight - padding.bottom + 5}
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />
                <text
                  x={getX(k)}
                  y={chartHeight - padding.bottom + 20}
                  textAnchor="middle"
                  className="text-xs fill-slate-600"
                >
                  {k}
                </text>
              </g>
            ))}

            <text
              x={padding.left - 35}
              y={chartHeight / 2}
              textAnchor="middle"
              className="text-sm fill-slate-700 font-semibold"
              transform={`rotate(-90 ${padding.left - 35} ${chartHeight / 2})`}
            >
              SSE (误差平方和)
            </text>
            <text
              x={chartWidth / 2}
              y={chartHeight - 10}
              textAnchor="middle"
              className="text-sm fill-slate-700 font-semibold"
            >
              簇数 K
            </text>

            {visibleData.length > 1 && (
              <motion.path
                d={`M ${visibleData.map((d, i) => 
                  `${getX(d.k)},${getY(d.sse)}`
                ).join(' L ')}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
              />
            )}

            {visibleData.map((d, i) => (
              <motion.g key={d.k}>
                <motion.circle
                  cx={getX(d.k)}
                  cy={getY(d.sse)}
                  r={d.k === 3 && showElbow ? "10" : "6"}
                  fill={d.k === 3 && showElbow ? "#ef4444" : "#f59e0b"}
                  stroke="white"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ 
                    scale: 1,
                    ...(d.k === 3 && showElbow ? {
                      scale: [1, 1.3, 1],
                      transition: { duration: 1, repeat: Infinity }
                    } : {})
                  }}
                  transition={{ delay: i * 0.1 }}
                />
                {d.k === currentK && (
                  <motion.text
                    x={getX(d.k)}
                    y={getY(d.sse) - 20}
                    textAnchor="middle"
                    className="text-xs font-bold fill-amber-700"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    SSE={d.sse}
                  </motion.text>
                )}
              </motion.g>
            ))}

            {showElbow && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <path
                  d={`M ${getX(2)} ${getY(75)} Q ${getX(3) - 30} ${getY(55)} ${getX(3) - 10} ${getY(35) - 10}`}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="4,2"
                  markerEnd="url(#arrowElbow)"
                />
                <text
                  x={getX(2) - 10}
                  y={getY(70)}
                  className="text-sm font-bold fill-red-600"
                >
                  肘部
                </text>
              </motion.g>
            )}

            <defs>
              <marker id="arrowElbow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#ef4444" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">SSE变化率分析</h4>
          
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
              <h5 className="text-sm font-semibold text-blue-800 mb-3">📊 SSE下降趋势</h5>
              <div className="space-y-2">
                {visibleData.map((d, i) => {
                  if (i === 0) return null;
                  const decrease = visibleData[i - 1].sse - d.sse;
                  const decreasePercent = (decrease / visibleData[i - 1].sse * 100).toFixed(1);
                  const isElbow = d.k === 3;
                  
                  return (
                    <motion.div
                      key={d.k}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`flex items-center justify-between p-2 rounded ${
                        isElbow ? 'bg-red-50 border-2 border-red-300' : 'bg-white'
                      }`}
                    >
                      <span className="text-xs font-semibold">
                        K={visibleData[i - 1].k}→{d.k}:
                      </span>
                      <span className={`text-xs font-mono ${
                        isElbow ? 'text-red-700 font-bold' : 'text-slate-600'
                      }`}>
                        ↓{decrease.toFixed(1)} ({decreasePercent}%)
                      </span>
                      {isElbow && (
                        <span className="text-xs text-red-600">⚡</span>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {currentK >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-amber-50 rounded-lg p-4 border border-amber-200"
              >
                <h5 className="text-sm font-semibold text-amber-800 mb-3">🎯 肘部识别</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>
                    <strong>K&lt;3:</strong> SSE快速下降
                  </div>
                  <div className="bg-red-50 p-2 rounded border border-red-200">
                    <strong className="text-red-700">K=3 (肘部):</strong> SSE下降速度明显放缓
                  </div>
                  <div>
                    <strong>K&gt;3:</strong> SSE下降缓慢，增益有限
                  </div>
                </div>
              </motion.div>
            )}

            {currentK >= 10 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 rounded-lg p-4 border border-green-200"
              >
                <h5 className="text-sm font-semibold text-green-800 mb-3">✅ 结论</h5>
                <p className="text-xs text-slate-700">
                  <strong>最优K值 = 3</strong><br/>
                  在K=3处，SSE已经显著下降，继续增加K值带来的SSE降低边际效益递减。
                  这就是"肘部"，是聚类簇数的最佳选择点。
                </p>
              </motion.div>
            )}

            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <h5 className="text-sm font-semibold text-purple-800 mb-3">🔍 为什么是"肘部"？</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>K太小：</strong>簇内点分散，SSE大</div>
                <div>• <strong>K太大：</strong>过度分割，计算复杂</div>
                <div>• <strong>肘部位置：</strong>SSE与复杂度平衡点</div>
                <div>• <strong>极端情况：</strong>K=n时SSE=0，但无意义</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
        <p className="text-sm text-amber-900">
          <strong>💡 肘部法则核心思想：</strong>
          观察SSE随K值增大的变化趋势。在"肘部"之前，增加K会显著降低SSE（聚类质量大幅提升）；
          在"肘部"之后，增加K带来的SSE降低越来越小（边际效益递减）。
          "肘部"位置就是最优的K值，平衡了聚类质量和模型复杂度。
          对于鸢尾花数据，K=3在肘部位置，恰好对应三个真实品种！
        </p>
      </div>
    </div>
  );
};

export default ElbowMethodVisualization;
