'use client';
import React, { useState, useMemo } from 'react';

type MLMethod = 'svm' | 'isolation';

export default function MLOutlierDetector() {
  const [method, setMethod] = useState<MLMethod>('svm');
  const [nu, setNu] = useState(0.1);
  const [contamination, setContamination] = useState(0.1);

  const irisData = useMemo(() => {
    const data: Array<{ x: number; y: number; species: number }> = [];
    
    for (let i = 0; i < 150; i++) {
      const species = i < 50 ? 0 : i < 100 ? 1 : 2;
      const noise = () => (Math.random() - 0.5) * 0.3;
      
      if (species === 0) {
        data.push({ x: 5.0 + noise(), y: 3.4 + noise(), species: 0 });
      } else if (species === 1) {
        data.push({ x: 5.9 + noise(), y: 2.8 + noise(), species: 1 });
      } else {
        data.push({ x: 6.5 + noise(), y: 3.0 + noise(), species: 2 });
      }
    }
    return data;
  }, []);

  const { decisionGrid, outliers } = useMemo(() => {
    const gridSize = 40;
    const xMin = 4;
    const xMax = 8;
    const yMin = 1.5;
    const yMax = 4.5;

    const xValues = irisData.map(d => d.x);
    const yValues = irisData.map(d => d.y);

    if (method === 'svm') {
      const svmDecision = (x: number, y: number) => {
        let score = 0;
        const gamma = 0.5;
        
        for (let i = 0; i < xValues.length; i++) {
          const dist = Math.pow(x - xValues[i], 2) + Math.pow(y - yValues[i], 2);
          score += Math.exp(-gamma * dist);
        }
        
        return score / xValues.length - (1 - nu);
      };

      const grid: Array<{ x: number; y: number; decision: number }> = [];
      for (let i = 0; i <= gridSize; i++) {
        const y = yMin + (i / gridSize) * (yMax - yMin);
        for (let j = 0; j <= gridSize; j++) {
          const x = xMin + (j / gridSize) * (xMax - xMin);
          grid.push({ x, y, decision: svmDecision(x, y) });
        }
      }

      const pointDecisions = irisData.map(d => svmDecision(d.x, d.y));
      const threshold = pointDecisions.sort((a, b) => a - b)[Math.floor(pointDecisions.length * nu)];
      const outlierIndices = irisData
        .map((d, i) => ({ index: i, score: svmDecision(d.x, d.y) }))
        .filter(d => d.score < threshold)
        .map(d => d.index);

      return { decisionGrid: grid, outliers: outlierIndices };
      
    } else {
      const isolationScore = (x: number, y: number, maxDepth = 8) => {
        let avgPathLength = 0;
        const numTrees = 100;
        
        for (let t = 0; t < numTrees; t++) {
          let depth = 0;
          let currentX = x;
          let currentY = y;
          let xLow = xMin, xHigh = xMax;
          let yLow = yMin, yHigh = yMax;
          
          while (depth < maxDepth && (xHigh - xLow > 0.1 || yHigh - yLow > 0.1)) {
            const splitDim = Math.random() > 0.5 ? 'x' : 'y';
            
            if (splitDim === 'x') {
              const splitValue = xLow + Math.random() * (xHigh - xLow);
              if (currentX < splitValue) {
                xHigh = splitValue;
              } else {
                xLow = splitValue;
              }
            } else {
              const splitValue = yLow + Math.random() * (yHigh - yLow);
              if (currentY < splitValue) {
                yHigh = splitValue;
              } else {
                yLow = splitValue;
              }
            }
            depth++;
          }
          avgPathLength += depth;
        }
        
        avgPathLength /= numTrees;
        const c = 2 * (Math.log(xValues.length - 1) + 0.5772) - 2 * (xValues.length - 1) / xValues.length;
        return Math.pow(2, -avgPathLength / c);
      };

      const grid: Array<{ x: number; y: number; decision: number }> = [];
      for (let i = 0; i <= gridSize; i++) {
        const y = yMin + (i / gridSize) * (yMax - yMin);
        for (let j = 0; j <= gridSize; j++) {
          const x = xMin + (j / gridSize) * (xMax - xMin);
          grid.push({ x, y, decision: isolationScore(x, y) });
        }
      }

      const pointScores = irisData.map(d => isolationScore(d.x, d.y));
      const threshold = pointScores.sort((a, b) => b - a)[Math.floor(pointScores.length * contamination)];
      const outlierIndices = irisData
        .map((d, i) => ({ index: i, score: isolationScore(d.x, d.y) }))
        .filter(d => d.score > threshold)
        .map(d => d.index);

      return { decisionGrid: grid, outliers: outlierIndices };
    }
  }, [irisData, method, nu, contamination]);

  const width = 500;
  const height = 400;
  const padding = { top: 40, right: 40, bottom: 50, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = 4;
  const xMax = 8;
  const yMin = 1.5;
  const yMax = 4.5;

  const xScale = (value: number) => padding.left + ((value - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (value: number) => padding.top + chartHeight - ((value - yMin) / (yMax - yMin)) * chartHeight;

  const decisions = decisionGrid.map(d => d.decision);
  const minDecision = Math.min(...decisions);
  const maxDecision = Math.max(...decisions);

  const getDecisionColor = (decision: number) => {
    const normalized = (decision - minDecision) / (maxDecision - minDecision);
    if (method === 'svm') {
      return normalized > 0.5 ? `rgba(59, 130, 246, ${0.2 + normalized * 0.3})` : `rgba(239, 68, 68, ${0.2 + (1 - normalized) * 0.3})`;
    } else {
      return normalized > 0.5 ? `rgba(239, 68, 68, ${normalized * 0.4})` : `rgba(59, 130, 246, ${(1 - normalized) * 0.4})`;
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              机器学习方法检测离群值
            </h3>
            <p className="text-purple-100 text-sm">
              One-Class SVM 和 Isolation Forest
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">检出: {outliers.length}/150</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2">
          {[
            { id: 'svm' as const, label: 'One-Class SVM', icon: '🎯', desc: '支持向量机' },
            { id: 'isolation' as const, label: 'Isolation Forest', icon: '🌲', desc: '孤立森林' },
          ].map(({ id, label, icon, desc }) => (
            <button
              key={id}
              onClick={() => setMethod(id)}
              className={`flex-1 flex flex-col items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                method === id
                  ? 'bg-purple-100 text-purple-700 border-2 border-purple-400'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{icon}</span>
                <span className="text-sm font-bold">{label}</span>
              </div>
              <span className="text-xs text-slate-500">{desc}</span>
            </button>
          ))}
        </div>

        {method === 'svm' ? (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                Nu参数（离群值比例）: {(nu * 100).toFixed(0)}%
              </label>
              <span className="text-xs text-slate-500">预期离群值占比</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.2"
              step="0.01"
              value={nu}
              onChange={(e) => setNu(parseFloat(e.target.value))}
              className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>5%</span>
              <span>20%</span>
            </div>
          </div>
        ) : (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                Contamination（污染度）: {(contamination * 100).toFixed(0)}%
              </label>
              <span className="text-xs text-slate-500">数据集中离群值比例</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.2"
              step="0.01"
              value={contamination}
              onChange={(e) => setContamination(parseFloat(e.target.value))}
              className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>5%</span>
              <span>20%</span>
            </div>
          </div>
        )}

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              {method === 'svm' ? 'One-Class SVM 决策边界' : 'Isolation Forest 决策边界'}
            </text>

            {decisionGrid.map((d, i) => {
              const size = (width - padding.left - padding.right) / 40;
              return (
                <rect
                  key={i}
                  x={xScale(d.x) - size / 2}
                  y={yScale(d.y) - size / 2}
                  width={size}
                  height={size}
                  fill={getDecisionColor(d.decision)}
                />
              );
            })}

            {method === 'svm' && (
              <g>
                {decisionGrid
                  .filter(d => Math.abs(d.decision) < 0.05)
                  .map((d, i) => (
                    <circle
                      key={i}
                      cx={xScale(d.x)}
                      cy={yScale(d.y)}
                      r={1.5}
                      fill="#7c3aed"
                      opacity={0.3}
                    />
                  ))}
              </g>
            )}

            {irisData.map((d, i) => {
              const isOutlier = outliers.includes(i);
              return (
                <circle
                  key={i}
                  cx={xScale(d.x)}
                  cy={yScale(d.y)}
                  r={isOutlier ? 5 : 3}
                  fill={isOutlier ? '#ef4444' : '#3b82f6'}
                  stroke={isOutlier ? '#dc2626' : 'white'}
                  strokeWidth={isOutlier ? 2 : 1}
                  opacity={0.9}
                />
              );
            })}

            <line
              x1={padding.left}
              y1={padding.top + chartHeight}
              x2={padding.left + chartWidth}
              y2={padding.top + chartHeight}
              stroke="#94a3b8"
              strokeWidth={2}
            />
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={padding.top + chartHeight}
              stroke="#94a3b8"
              strokeWidth={2}
            />

            {[4, 5, 6, 7, 8].map(tick => (
              <g key={tick}>
                <line
                  x1={xScale(tick)}
                  y1={padding.top + chartHeight}
                  x2={xScale(tick)}
                  y2={padding.top + chartHeight + 5}
                  stroke="#94a3b8"
                  strokeWidth={1}
                />
                <text
                  x={xScale(tick)}
                  y={padding.top + chartHeight + 20}
                  textAnchor="middle"
                  className="text-xs fill-slate-600"
                >
                  {tick}
                </text>
              </g>
            ))}

            {[2, 2.5, 3, 3.5, 4, 4.5].map(tick => (
              <g key={tick}>
                <line
                  x1={padding.left - 5}
                  y1={yScale(tick)}
                  x2={padding.left}
                  y2={yScale(tick)}
                  stroke="#94a3b8"
                  strokeWidth={1}
                />
                <text
                  x={padding.left - 10}
                  y={yScale(tick) + 4}
                  textAnchor="end"
                  className="text-xs fill-slate-600"
                >
                  {tick}
                </text>
              </g>
            ))}

            <text
              x={width / 2}
              y={height - 10}
              textAnchor="middle"
              className="text-sm fill-slate-700 font-medium"
            >
              Sepal length
            </text>
            <text
              x={15}
              y={height / 2}
              textAnchor="middle"
              transform={`rotate(-90, 15, ${height / 2})`}
              className="text-sm fill-slate-700 font-medium"
            >
              Sepal width
            </text>
          </svg>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border border-purple-200 mb-6">
          <h4 className="font-bold text-purple-800 mb-4">🤖 机器学习方法对比</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🎯</span>
                <h5 className="font-semibold text-purple-700 text-sm">One-Class SVM</h5>
              </div>
              <div className="text-xs text-slate-600 space-y-2">
                <div><strong>原理：</strong>在高维空间中找到一个超平面，将正常数据与原点分开</div>
                <div><strong>决策函数：</strong>基于核函数（RBF核）</div>
                <div><strong>优势：</strong>理论基础扎实，效果稳定</div>
                <div><strong>劣势：</strong>对参数敏感，计算复杂度高</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🌲</span>
                <h5 className="font-semibold text-indigo-700 text-sm">Isolation Forest</h5>
              </div>
              <div className="text-xs text-slate-600 space-y-2">
                <div><strong>原理：</strong>离群点更容易被孤立，路径长度更短</div>
                <div><strong>决策函数：</strong>随机森林，基于路径长度</div>
                <div><strong>优势：</strong>速度快，适合大规模数据</div>
                <div><strong>劣势：</strong>随机性强，需要多次运行</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span>📖</span>
              <span>sklearn实现</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded-lg p-2 font-mono text-xs">
                from sklearn.svm import OneClassSVM
              </div>
              <div className="bg-white rounded-lg p-2 font-mono text-xs">
                from sklearn.ensemble import IsolationForest
              </div>
              <div className="mt-2 text-slate-600">
                参考《机器学习》一书了解更多算法细节
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>🎯</span>
              <span>使用建议</span>
            </h4>
            <ul className="text-xs text-slate-700 space-y-2">
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>SVM：</strong>数据量适中，要求精确</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>Isolation：</strong>大规模数据，快速筛查</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>参数调优：</strong>通过交叉验证选择最优参数</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-200">
          <div className="flex gap-3">
            <span className="text-purple-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-purple-800 mb-2">关键洞察</div>
              <div className="text-xs text-purple-700 space-y-1">
                <div>• <strong>决策边界：</strong>{method === 'svm' ? 'SVM通过核函数构造非线性边界' : 'Isolation Forest通过随机切分识别孤立点'}</div>
                <div>• <strong>颜色编码：</strong>蓝色区域为正常数据分布区，红色区域为离群值区域</div>
                <div>• <strong>vs传统方法：</strong>机器学习方法可处理复杂的非线性分布</div>
                <div>• <strong>集成策略：</strong>可结合统计方法和机器学习方法提高检测准确率</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
