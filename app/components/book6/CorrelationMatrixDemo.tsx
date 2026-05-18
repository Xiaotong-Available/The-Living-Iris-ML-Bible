'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function CorrelationMatrixDemo() {
  const [correlationThreshold, setCorrelationThreshold] = useState(0.8);

  // 模拟4只股票的简化相关性数据
  const stockNames = ['股票A', '股票B', '股票C', '股票D'];
  
  const correlationMatrix = [
    [1, 0.7, 0.9, 0.85],
    [0.7, 1, 0.65, 0.5],
    [0.9, 0.65, 1, 0.92],
    [0.85, 0.5, 0.92, 1],
  ];

  // 转换为邻接矩阵
  const adjacencyMatrix = useMemo(() => {
    const n = correlationMatrix.length;
    const matrix = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === j) {
          matrix[i][j] = 0; // 不绘制自环
        } else if (correlationMatrix[i][j] >= correlationThreshold) {
          matrix[i][j] = 1;
        } else {
          matrix[i][j] = 0;
        }
      }
    }
    
    return matrix;
  }, [correlationThreshold]);

  // 生成图的边
  const edges = useMemo(() => {
    const edgeList: Array<{from: number, to: number, corr: number}> = [];
    
    for (let i = 0; i < stockNames.length; i++) {
      for (let j = i + 1; j < stockNames.length; j++) {
        if (adjacencyMatrix[i][j] === 1) {
          edgeList.push({ 
            from: i, 
            to: j, 
            corr: correlationMatrix[i][j] 
          });
        }
      }
    }
    
    return edgeList;
  }, [adjacencyMatrix]);

  // 节点位置（圆形布局）
  const positions = useMemo(() => {
    return stockNames.map((_, i) => {
      const angle = (i / stockNames.length) * 2 * Math.PI - Math.PI / 2;
      return {
        x: 150 + 100 * Math.cos(angle),
        y: 150 + 100 * Math.sin(angle)
      };
    });
  }, [stockNames]);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          19.3 相关性系数矩阵
        </h3>
        <p className="text-purple-100 text-sm">
          每个相关性系数矩阵，都是一副图
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-purple-50 rounded-xl p-4 border border-purple-200">
          <h4 className="font-semibold text-purple-800 mb-3">矩阵→邻接矩阵转换规则</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-purple-700 mb-2">步骤1：设定阈值</div>
              <div className="text-xs">例如：阈值 = 0.8</div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-blue-700 mb-2">步骤2：二值化</div>
              <div className="text-xs">
                • 相关性 ≥ 0.8 → 邻接矩阵置1<br/>
                • 相关性 &lt; 0.8 → 邻接矩阵置0
              </div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-green-700 mb-2">步骤3：去自环</div>
              <div className="text-xs">主对角线元素置0，不绘制自环</div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-orange-700 mb-2">步骤4：创建图</div>
              <div className="text-xs">基于邻接矩阵创建无向图</div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="font-semibold text-slate-700">相关性阈值: </label>
            <span className="text-2xl font-bold text-purple-600">{correlationThreshold.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0.5"
              max="1"
              step="0.05"
              value={correlationThreshold}
              onChange={(e) => setCorrelationThreshold(Number(e.target.value))}
              className="flex-1"
            />
            <div className="flex gap-2">
              {[0.6, 0.7, 0.8, 0.9].map(val => (
                <button
                  key={val}
                  onClick={() => setCorrelationThreshold(val)}
                  className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${
                    correlationThreshold === val
                      ? 'bg-purple-500 text-white'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 相关性矩阵 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">相关性系数矩阵</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <div className="grid grid-cols-5 gap-1 text-center">
                <div></div>
                {stockNames.map((name, idx) => (
                  <div key={idx} className="font-bold text-slate-700 text-xs">
                    {String.fromCharCode(65 + idx)}
                  </div>
                ))}
                
                {correlationMatrix.map((row, i) => (
                  <React.Fragment key={i}>
                    <div className="font-bold text-slate-700 text-xs flex items-center">
                      {String.fromCharCode(65 + i)}
                    </div>
                    {row.map((val, j) => {
                      const isAboveThreshold = val >= correlationThreshold && i !== j;
                      const isDiagonal = i === j;
                      
                      return (
                        <motion.div
                          key={j}
                          className={`aspect-square flex items-center justify-center text-xs font-bold rounded ${
                            isDiagonal
                              ? 'bg-slate-300 text-slate-600'
                              : isAboveThreshold
                                ? 'bg-purple-500 text-white'
                                : 'bg-blue-200 text-blue-700'
                          }`}
                          animate={{
                            scale: isAboveThreshold ? 1.05 : 1,
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          {val.toFixed(2)}
                        </motion.div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-600 text-center">
              紫色 = 相关性 ≥ {correlationThreshold.toFixed(2)}
            </div>
          </div>

          {/* 邻接矩阵 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">邻接矩阵 A</h4>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <div className="grid grid-cols-5 gap-1 text-center">
                <div></div>
                {stockNames.map((name, idx) => (
                  <div key={idx} className="font-bold text-slate-700 text-xs">
                    {String.fromCharCode(65 + idx)}
                  </div>
                ))}
                
                {adjacencyMatrix.map((row, i) => (
                  <React.Fragment key={i}>
                    <div className="font-bold text-slate-700 text-xs flex items-center">
                      {String.fromCharCode(65 + i)}
                    </div>
                    {row.map((val, j) => (
                      <div
                        key={j}
                        className={`aspect-square flex items-center justify-center text-lg font-bold rounded ${
                          val === 1
                            ? 'bg-green-500 text-white'
                            : 'bg-slate-200 text-slate-400'
                        }`}
                      >
                        {val}
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-600 text-center">
              绿色 = 有边连接
            </div>
          </div>

          {/* 无向图 */}
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">无向图 G</h4>
            <svg width="100%" height="300" viewBox="0 0 300 300" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {edges.map((edge, idx) => {
                const fromPos = positions[edge.from];
                const toPos = positions[edge.to];
                
                return (
                  <motion.g
                    key={`${edge.from}-${edge.to}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                  >
                    <line
                      x1={fromPos.x}
                      y1={fromPos.y}
                      x2={toPos.x}
                      y2={toPos.y}
                      stroke="#a855f7"
                      strokeWidth="3"
                      opacity="0.6"
                    />
                    <text
                      x={(fromPos.x + toPos.x) / 2}
                      y={(fromPos.y + toPos.y) / 2}
                      textAnchor="middle"
                      className="text-xs font-semibold fill-purple-700"
                    >
                      {edge.corr.toFixed(2)}
                    </text>
                  </motion.g>
                );
              })}

              {/* 绘制节点 */}
              {stockNames.map((name, idx) => {
                const pos = positions[idx];
                return (
                  <g key={idx}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="30"
                      fill="#a855f7"
                      stroke="white"
                      strokeWidth="3"
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 5}
                      textAnchor="middle"
                      className="text-lg font-bold fill-white"
                    >
                      {String.fromCharCode(65 + idx)}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="mt-3 text-xs text-slate-600 text-center">
              边数: {edges.length} / {(stockNames.length * (stockNames.length - 1)) / 2}
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
          <h4 className="font-bold text-indigo-800 mb-4">扩展到真实数据：股票相关性网络</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-indigo-700 mb-2">数据规模</div>
                <div className="text-sm text-slate-700">
                  • 真实案例：428只股票<br/>
                  • 相关性矩阵：428 × 428<br/>
                  • 可能的边数：91,378
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-2">图分析</div>
                <div className="text-sm text-slate-700">
                  • 提取最大连通分量<br/>
                  • 划分社区（聚类）<br/>
                  • 发现行业关联
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-purple-700 mb-2">应用场景</div>
                <div className="text-sm text-slate-700">
                  • 投资组合优化<br/>
                  • 风险管理<br/>
                  • 行业板块识别
                </div>
              </div>
              <div className="p-4 bg-white rounded border">
                <div className="font-semibold text-orange-700 mb-2">代码实现</div>
                <div className="text-xs font-mono text-slate-700">
                  corr = returns_df.corr()<br/>
                  A = (corr &gt;= threshold).astype(int)<br/>
                  G = nx.from_numpy_array(A)
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">协方差矩阵</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <p>协方差矩阵也可以看作邻接矩阵</p>
              <div className="p-3 bg-white rounded border text-xs">
                <div className="font-mono text-center mb-2">Σ = Xc<sup>T</sup> Xc / n</div>
                <div>• 对称矩阵<br/>• 半正定<br/>• 格拉姆矩阵</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">格拉姆矩阵</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <p>都可以看作图的邻接矩阵</p>
              <div className="p-3 bg-white rounded border text-xs">
                • 协方差矩阵<br/>
                • 相关性矩阵<br/>
                • 核矩阵<br/>
                • 距离矩阵的变换
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">核心思想</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="p-3 bg-white rounded border text-center">
                <div className="text-lg font-bold text-purple-700 mb-2">
                  矩阵就是图<br/>图就是矩阵
                </div>
                <div className="text-xs">
                  有了这个视角，<br/>矩阵分析=图分析
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
