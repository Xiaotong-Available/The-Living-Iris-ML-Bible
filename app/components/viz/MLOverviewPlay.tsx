'use client';
import { useState } from 'react';

export default function MLOverviewPlay() {
  const [mode, setMode] = useState<'supervised' | 'unsupervised'>('supervised');
  const [task, setTask] = useState<'classification' | 'regression' | 'clustering' | 'dimensionality'>('classification');

  // Sample data points
  const classData = [
    { x: 1, y: 3, label: 0 }, { x: 1.5, y: 3.5, label: 0 }, { x: 2, y: 2.8, label: 0 },
    { x: 1.2, y: 2.5, label: 0 }, { x: 1.8, y: 3.2, label: 0 },
    { x: 4, y: 1.5, label: 1 }, { x: 4.5, y: 2, label: 1 }, { x: 3.8, y: 1.8, label: 1 },
    { x: 4.2, y: 1.2, label: 1 }, { x: 4.8, y: 1.6, label: 1 },
  ];

  const regData = [
    { x: 1, y: 1.2 }, { x: 1.5, y: 1.8 }, { x: 2, y: 2.3 }, { x: 2.5, y: 2.6 },
    { x: 3, y: 3.1 }, { x: 3.5, y: 3.4 }, { x: 4, y: 4.0 }, { x: 4.5, y: 4.3 },
  ];

  const clusterData = [
    { x: 1.5, y: 4, cluster: 0 }, { x: 2, y: 4.3, cluster: 0 }, { x: 1.8, y: 3.7, cluster: 0 },
    { x: 4, y: 4, cluster: 1 }, { x: 4.3, y: 3.7, cluster: 1 }, { x: 3.8, y: 4.2, cluster: 1 },
    { x: 2.8, y: 1.5, cluster: 2 }, { x: 3, y: 1.8, cluster: 2 }, { x: 2.6, y: 1.3, cluster: 2 },
  ];

  const colors = ['#3b82f6', '#10b981', '#f59e0b'];
  const scale = 45;

  const toScreen = (x: number, y: number) => ({
    x: 40 + x * scale,
    y: 240 - y * scale
  });

  const tasks = mode === 'supervised' 
    ? [{ id: 'classification', name: '分类' }, { id: 'regression', name: '回归' }]
    : [{ id: 'clustering', name: '聚类' }, { id: 'dimensionality', name: '降维' }];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 机器学习任务概览</h3>
        <p className="text-sm text-slate-500">有监督 vs 无监督学习</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">学习方式</div>
            <div className="flex gap-2">
              <button onClick={() => { setMode('supervised'); setTask('classification'); }}
                className={`flex-1 py-2 text-sm rounded-lg font-medium transition ${
                  mode === 'supervised' ? 'bg-blue-500 text-white' : 'bg-slate-100'
                }`}>有监督</button>
              <button onClick={() => { setMode('unsupervised'); setTask('clustering'); }}
                className={`flex-1 py-2 text-sm rounded-lg font-medium transition ${
                  mode === 'unsupervised' ? 'bg-emerald-500 text-white' : 'bg-slate-100'
                }`}>无监督</button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">任务类型</div>
            <div className="flex gap-2">
              {tasks.map(t => (
                <button key={t.id} onClick={() => setTask(t.id as any)}
                  className={`flex-1 py-2 text-sm rounded-lg font-medium transition ${
                    task === t.id 
                      ? (mode === 'supervised' ? 'bg-blue-500 text-white' : 'bg-emerald-500 text-white')
                      : 'bg-slate-100'
                  }`}>{t.name}</button>
              ))}
            </div>
          </div>

          <div className={`rounded-lg p-4 ${mode === 'supervised' ? 'bg-blue-100' : 'bg-emerald-100'}`}>
            <div className={`text-lg font-bold ${mode === 'supervised' ? 'text-blue-700' : 'text-emerald-700'}`}>
              {task === 'classification' && '分类 Classification'}
              {task === 'regression' && '回归 Regression'}
              {task === 'clustering' && '聚类 Clustering'}
              {task === 'dimensionality' && '降维 Dimensionality Reduction'}
            </div>
            <div className="text-sm text-slate-600 mt-2">
              {task === 'classification' && '预测离散类别标签 y ∈ {0, 1, ...}'}
              {task === 'regression' && '预测连续数值 y ∈ ℝ'}
              {task === 'clustering' && '发现数据的自然分组'}
              {task === 'dimensionality' && '减少特征维度，保留主要信息'}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">数据特点</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={`p-2 rounded ${mode === 'supervised' ? 'bg-blue-50' : 'bg-slate-50'}`}>
                <div className="font-bold text-blue-600">有监督</div>
                <div className="text-slate-500">有标签 (X, y)</div>
              </div>
              <div className={`p-2 rounded ${mode === 'unsupervised' ? 'bg-emerald-50' : 'bg-slate-50'}`}>
                <div className="font-bold text-emerald-600">无监督</div>
                <div className="text-slate-500">仅特征 X</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">常用算法</div>
            <div className="text-xs text-slate-600 space-y-1">
              {task === 'classification' && (
                <>
                  <div>• 逻辑回归、SVM、决策树</div>
                  <div>• K近邻、神经网络</div>
                </>
              )}
              {task === 'regression' && (
                <>
                  <div>• 线性回归、Ridge、Lasso</div>
                  <div>• 随机森林、神经网络</div>
                </>
              )}
              {task === 'clustering' && (
                <>
                  <div>• K-Means、层次聚类</div>
                  <div>• DBSCAN、GMM</div>
                </>
              )}
              {task === 'dimensionality' && (
                <>
                  <div>• PCA、SVD</div>
                  <div>• t-SNE、UMAP</div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 280 260" className="w-full">
            <defs>
              <pattern id="gridML" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="280" height="260" fill="url(#gridML)" />

            <line x1="40" y1="240" x2="260" y2="240" stroke="#94a3b8" strokeWidth="1" />
            <line x1="40" y1="240" x2="40" y2="20" stroke="#94a3b8" strokeWidth="1" />

            {task === 'classification' && (
              <>
                {/* Decision boundary */}
                <line x1="130" y1="20" x2="130" y2="240" stroke="#64748b" strokeWidth="2" strokeDasharray="5 3" />
                {classData.map((p, i) => (
                  <circle key={i} cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                    r="8" fill={p.label === 0 ? '#3b82f6' : '#10b981'} stroke="white" strokeWidth="2" />
                ))}
                <text x="80" y="30" fontSize="10" fill="#3b82f6">类别 0</text>
                <text x="180" y="30" fontSize="10" fill="#10b981">类别 1</text>
              </>
            )}

            {task === 'regression' && (
              <>
                {/* Regression line */}
                <line x1={toScreen(0.5, 0.8).x} y1={toScreen(0.5, 0.8).y}
                  x2={toScreen(5, 4.8).x} y2={toScreen(5, 4.8).y}
                  stroke="#ef4444" strokeWidth="2" />
                {regData.map((p, i) => (
                  <circle key={i} cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                    r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                ))}
                <text x="200" y="100" fontSize="10" fill="#ef4444">y = ax + b</text>
              </>
            )}

            {task === 'clustering' && (
              <>
                {clusterData.map((p, i) => (
                  <circle key={i} cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                    r="8" fill={colors[p.cluster]} stroke="white" strokeWidth="2" />
                ))}
                {/* Cluster centers */}
                <circle cx={toScreen(1.77, 4).x} cy={toScreen(1.77, 4).y} r="4" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
                <circle cx={toScreen(4.03, 3.97).x} cy={toScreen(4.03, 3.97).y} r="4" fill="#10b981" stroke="#047857" strokeWidth="2" />
                <circle cx={toScreen(2.8, 1.53).x} cy={toScreen(2.8, 1.53).y} r="4" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
                <text x="200" y="30" fontSize="10" fill="#64748b">3 个簇</text>
              </>
            )}

            {task === 'dimensionality' && (
              <>
                {/* Original 2D data */}
                {regData.map((p, i) => (
                  <g key={i}>
                    <circle cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                      r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                    {/* Projection line */}
                    <line x1={toScreen(p.x, p.y).x} y1={toScreen(p.x, p.y).y}
                      x2={toScreen(p.x, p.x * 0.9).x} y2={toScreen(p.x, p.x * 0.9).y}
                      stroke="#10b981" strokeWidth="1" strokeDasharray="2 2" />
                  </g>
                ))}
                {/* PC1 axis */}
                <line x1={toScreen(0, 0).x} y1={toScreen(0, 0).y}
                  x2={toScreen(5, 4.5).x} y2={toScreen(5, 4.5).y}
                  stroke="#10b981" strokeWidth="3" />
                <text x="220" y="80" fontSize="10" fill="#10b981">PC1</text>
              </>
            )}

            <text x="250" y="255" fontSize="10" fill="#64748b">X</text>
            <text x="25" y="30" fontSize="10" fill="#64748b">Y</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {task === 'classification' && '分类：找决策边界'}
            {task === 'regression' && '回归：拟合连续函数'}
            {task === 'clustering' && '聚类：发现自然分组'}
            {task === 'dimensionality' && '降维：投影到主方向'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心区别</strong>：有监督学习需要标签指导，无监督学习从数据结构中自动发现模式。
      </div>
    </div>
  );
}
