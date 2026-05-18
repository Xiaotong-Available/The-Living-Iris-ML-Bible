'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewType = 'correlation' | 'distance' | 'dendrogram' | 'reordered';

export default function StockClusteringDemo() {
  const [activeView, setActiveView] = useState<ViewType>('correlation');
  const [showGuide, setShowGuide] = useState(false);

  const stocks = ['AAPL', 'ADBE', 'ANSS', 'AXP', 'CITI', 'COST', 'FORD', 'GM', 'GOOG', 'JNJ', 'JPM', 'MCD', 'MSFT', 'PFE', 'SBUX', 'WMT', 'YUM'];
  
  const correlationMatrix = [
    [1.00, 0.65, 0.58, 0.42, 0.38, 0.52, 0.28, 0.31, 0.62, 0.35, 0.40, 0.45, 0.68, 0.33, 0.48, 0.44, 0.46],
    [0.65, 1.00, 0.72, 0.38, 0.35, 0.48, 0.25, 0.28, 0.70, 0.32, 0.36, 0.42, 0.75, 0.30, 0.45, 0.41, 0.43],
    [0.58, 0.72, 1.00, 0.35, 0.32, 0.45, 0.23, 0.26, 0.68, 0.30, 0.33, 0.39, 0.73, 0.28, 0.42, 0.38, 0.40],
    [0.42, 0.38, 0.35, 1.00, 0.78, 0.40, 0.30, 0.33, 0.36, 0.38, 0.82, 0.42, 0.37, 0.36, 0.44, 0.39, 0.41],
    [0.38, 0.35, 0.32, 0.78, 1.00, 0.37, 0.28, 0.31, 0.33, 0.35, 0.85, 0.39, 0.34, 0.33, 0.41, 0.36, 0.38],
    [0.52, 0.48, 0.45, 0.40, 0.37, 1.00, 0.32, 0.35, 0.47, 0.42, 0.39, 0.68, 0.50, 0.40, 0.72, 0.82, 0.70],
    [0.28, 0.25, 0.23, 0.30, 0.28, 0.32, 1.00, 0.88, 0.24, 0.29, 0.29, 0.33, 0.26, 0.27, 0.34, 0.31, 0.32],
    [0.31, 0.28, 0.26, 0.33, 0.31, 0.35, 0.88, 1.00, 0.27, 0.32, 0.32, 0.36, 0.29, 0.30, 0.37, 0.34, 0.35],
    [0.62, 0.70, 0.68, 0.36, 0.33, 0.47, 0.24, 0.27, 1.00, 0.31, 0.35, 0.41, 0.72, 0.29, 0.44, 0.40, 0.42],
    [0.35, 0.32, 0.30, 0.38, 0.35, 0.42, 0.29, 0.32, 0.31, 1.00, 0.37, 0.43, 0.33, 0.78, 0.45, 0.41, 0.42],
    [0.40, 0.36, 0.33, 0.82, 0.85, 0.39, 0.29, 0.32, 0.35, 0.37, 1.00, 0.41, 0.36, 0.35, 0.43, 0.38, 0.40],
    [0.45, 0.42, 0.39, 0.42, 0.39, 0.68, 0.33, 0.36, 0.41, 0.43, 0.41, 1.00, 0.44, 0.41, 0.75, 0.66, 0.78],
    [0.68, 0.75, 0.73, 0.37, 0.34, 0.50, 0.26, 0.29, 0.72, 0.33, 0.36, 0.44, 1.00, 0.31, 0.47, 0.43, 0.45],
    [0.33, 0.30, 0.28, 0.36, 0.33, 0.40, 0.27, 0.30, 0.29, 0.78, 0.35, 0.41, 0.31, 1.00, 0.43, 0.39, 0.40],
    [0.48, 0.45, 0.42, 0.44, 0.41, 0.72, 0.34, 0.37, 0.44, 0.45, 0.43, 0.75, 0.47, 0.43, 1.00, 0.70, 0.77],
    [0.44, 0.41, 0.38, 0.39, 0.36, 0.82, 0.31, 0.34, 0.40, 0.41, 0.38, 0.66, 0.43, 0.39, 0.70, 1.00, 0.68],
    [0.46, 0.43, 0.40, 0.41, 0.38, 0.70, 0.32, 0.35, 0.42, 0.42, 0.40, 0.78, 0.45, 0.40, 0.77, 0.68, 1.00]
  ];

  const clusters = [
    { stocks: ['CITI', 'JPM', 'AXP'], color: '#ef4444', label: '金融' },
    { stocks: ['FORD', 'GM'], color: '#f97316', label: '汽车' },
    { stocks: ['MCD', 'SBUX', 'YUM'], color: '#84cc16', label: '餐饮' },
    { stocks: ['AAPL', 'ADBE', 'MSFT', 'ANSS', 'GOOG'], color: '#3b82f6', label: '科技' },
    { stocks: ['COST', 'WMT'], color: '#a855f7', label: '零售' },
    { stocks: ['JNJ', 'PFE'], color: '#ec4899', label: '医药' }
  ];

  const reorderedStocks = [
    'CITI', 'JPM', 'AXP',
    'FORD', 'GM',
    'MCD', 'SBUX', 'YUM',
    'AAPL', 'ADBE', 'MSFT', 'ANSS', 'GOOG',
    'COST', 'WMT',
    'JNJ', 'PFE'
  ];

  const getClusterColor = (stock: string) => {
    for (const cluster of clusters) {
      if (cluster.stocks.includes(stock)) return cluster.color;
    }
    return '#94a3b8';
  };

  const renderCorrelationMatrix = () => {
    const cellSize = 20;
    return (
      <div>
        <div className="text-sm font-semibold text-slate-700 mb-3 text-center">相关性矩阵（17只股票）</div>
        <svg width="380" height="380" className="mx-auto">
          {correlationMatrix.map((row, i) =>
            row.map((value, j) => (
              <rect
                key={`${i}-${j}`}
                x={j * cellSize + 40}
                y={i * cellSize + 40}
                width={cellSize}
                height={cellSize}
                fill={`rgba(59, 130, 246, ${value})`}
                stroke="#e2e8f0"
                strokeWidth="0.5"
              />
            ))
          )}
          {stocks.map((stock, idx) => (
            <g key={idx}>
              <text
                x={30}
                y={idx * cellSize + 52}
                textAnchor="end"
                className="text-[8px] fill-slate-600"
              >
                {stock}
              </text>
              <text
                x={idx * cellSize + 50}
                y={30}
                textAnchor="middle"
                className="text-[8px] fill-slate-600"
                transform={`rotate(-45, ${idx * cellSize + 50}, 30)`}
              >
                {stock}
              </text>
            </g>
          ))}
          
          <g transform="translate(320, 80)">
            <text x="0" y="0" className="text-[10px] fill-slate-600 font-semibold">相关性</text>
            {[1, 0.8, 0.6, 0.4, 0.2].map((v, i) => (
              <g key={i} transform={`translate(0, ${i * 15 + 10})`}>
                <rect width="15" height="12" fill={`rgba(59, 130, 246, ${v})`} stroke="#e2e8f0" />
                <text x="20" y="9" className="text-[8px] fill-slate-600">{v.toFixed(1)}</text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    );
  };

  const renderDistanceMatrix = () => {
    const cellSize = 20;
    return (
      <div>
        <div className="text-sm font-semibold text-slate-700 mb-3 text-center">距离矩阵（1 - 相关性）</div>
        <svg width="380" height="380" className="mx-auto">
          {correlationMatrix.map((row, i) =>
            row.map((value, j) => {
              const distance = 1 - value;
              return (
                <rect
                  key={`${i}-${j}`}
                  x={j * cellSize + 40}
                  y={i * cellSize + 40}
                  width={cellSize}
                  height={cellSize}
                  fill={`rgba(239, 68, 68, ${1 - distance})`}
                  stroke="#e2e8f0"
                  strokeWidth="0.5"
                />
              );
            })
          )}
          {stocks.map((stock, idx) => (
            <g key={idx}>
              <text
                x={30}
                y={idx * cellSize + 52}
                textAnchor="end"
                className="text-[8px] fill-slate-600"
              >
                {stock}
              </text>
              <text
                x={idx * cellSize + 50}
                y={30}
                textAnchor="middle"
                className="text-[8px] fill-slate-600"
                transform={`rotate(-45, ${idx * cellSize + 50}, 30)`}
              >
                {stock}
              </text>
            </g>
          ))}
          
          <g transform="translate(320, 80)">
            <text x="0" y="0" className="text-[10px] fill-slate-600 font-semibold">距离</text>
            {[0, 0.2, 0.4, 0.6, 0.8].map((v, i) => (
              <g key={i} transform={`translate(0, ${i * 15 + 10})`}>
                <rect width="15" height="12" fill={`rgba(239, 68, 68, ${1 - v})`} stroke="#e2e8f0" />
                <text x="20" y="9" className="text-[8px] fill-slate-600">{v.toFixed(1)}</text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    );
  };

  const renderDendrogram = () => {
    return (
      <div>
        <div className="text-sm font-semibold text-slate-700 mb-3 text-center">层次聚类树形图</div>
        <svg width="500" height="350" className="mx-auto bg-white border border-slate-200 rounded">
          <line x1="30" y1="320" x2="470" y2="320" stroke="#94a3b8" strokeWidth="1" />
          <line x1="30" y1="320" x2="30" y2="20" stroke="#94a3b8" strokeWidth="1" />
          
          <text x="15" y="25" className="text-xs fill-slate-600" textAnchor="middle">0.7</text>
          <text x="15" y="100" className="text-xs fill-slate-600" textAnchor="middle">0.6</text>
          <text x="15" y="175" className="text-xs fill-slate-600" textAnchor="middle">0.5</text>
          <text x="15" y="250" className="text-xs fill-slate-600" textAnchor="middle">0.4</text>
          <text x="15" y="325" className="text-xs fill-slate-600" textAnchor="middle">0.3</text>

          <g stroke="#ef4444" strokeWidth="2" fill="none">
            <path d="M 50 310 L 50 100 L 80 100 L 80 310" />
            <path d="M 65 100 L 65 80 L 110 80 L 110 310" />
          </g>
          
          <g stroke="#f97316" strokeWidth="2" fill="none">
            <path d="M 140 310 L 140 200 L 170 200 L 170 310" />
          </g>

          <g stroke="#84cc16" strokeWidth="2" fill="none">
            <path d="M 200 310 L 200 180 L 230 180 L 230 310" />
            <path d="M 215 180 L 215 120 L 260 120 L 260 310" />
          </g>

          <g stroke="#3b82f6" strokeWidth="2" fill="none">
            <path d="M 290 310 L 290 150 L 320 150 L 320 310" />
            <path d="M 305 150 L 305 100 L 350 100 L 350 310" />
            <path d="M 327 100 L 327 60 L 380 60 L 380 310" />
          </g>

          <g stroke="#a855f7" strokeWidth="2" fill="none">
            <path d="M 410 310 L 410 220 L 440 220 L 440 310" />
          </g>

          <g stroke="#ec4899" strokeWidth="2" fill="none">
            <path d="M 460 310 L 460 240 L 470 240" />
          </g>

          {reorderedStocks.map((stock, idx) => (
            <text
              key={stock}
              x={40 + idx * 26}
              y={335}
              className="text-[9px] font-semibold"
              fill={getClusterColor(stock)}
              transform={`rotate(-45, ${40 + idx * 26}, 335)`}
            >
              {stock}
            </text>
          ))}
        </svg>
      </div>
    );
  };

  const renderReorderedMatrix = () => {
    const cellSize = 20;
    const getReorderedValue = (i: number, j: number) => {
      const stock1 = reorderedStocks[i];
      const stock2 = reorderedStocks[j];
      const idx1 = stocks.indexOf(stock1);
      const idx2 = stocks.indexOf(stock2);
      return correlationMatrix[idx1][idx2];
    };

    return (
      <div>
        <div className="text-sm font-semibold text-slate-700 mb-3 text-center">重排后的相关性矩阵（按簇分组）</div>
        <svg width="400" height="400" className="mx-auto">
          {reorderedStocks.map((_, i) =>
            reorderedStocks.map((_, j) => {
              const value = getReorderedValue(i, j);
              return (
                <rect
                  key={`${i}-${j}`}
                  x={j * cellSize + 40}
                  y={i * cellSize + 40}
                  width={cellSize}
                  height={cellSize}
                  fill={`rgba(59, 130, 246, ${value})`}
                  stroke="#e2e8f0"
                  strokeWidth="0.5"
                />
              );
            })
          )}

          <rect x="40" y="40" width="60" height="60" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,2" />
          <rect x="100" y="100" width="40" height="40" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="4,2" />
          <rect x="140" y="140" width="60" height="60" fill="none" stroke="#84cc16" strokeWidth="2" strokeDasharray="4,2" />
          <rect x="200" y="200" width="100" height="100" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,2" />
          <rect x="300" y="300" width="40" height="40" fill="none" stroke="#a855f7" strokeWidth="2" strokeDasharray="4,2" />
          <rect x="340" y="340" width="40" height="40" fill="none" stroke="#ec4899" strokeWidth="2" strokeDasharray="4,2" />

          {reorderedStocks.map((stock, idx) => (
            <g key={idx}>
              <text
                x={30}
                y={idx * cellSize + 52}
                textAnchor="end"
                className="text-[8px] font-semibold"
                fill={getClusterColor(stock)}
              >
                {stock}
              </text>
              <text
                x={idx * cellSize + 50}
                y={30}
                textAnchor="middle"
                className="text-[8px] font-semibold"
                fill={getClusterColor(stock)}
                transform={`rotate(-45, ${idx * cellSize + 50}, 30)`}
              >
                {stock}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          层次聚类：股票收益率相关性分析
        </h3>
        <p className="text-green-100 text-sm">
          从相关性矩阵到距离矩阵，再到层次聚类树形图
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 flex-1">
            <button
            onClick={() => setActiveView('correlation')}
            className={`p-3 rounded-xl border-2 transition-all ${
              activeView === 'correlation'
                ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-blue-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold text-sm mb-1">📊 相关性矩阵</div>
            <div className="text-xs opacity-90">原始数据</div>
          </button>

          <button
            onClick={() => setActiveView('distance')}
            className={`p-3 rounded-xl border-2 transition-all ${
              activeView === 'distance'
                ? 'bg-gradient-to-br from-red-500 to-orange-500 text-white border-red-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-red-300'
            }`}
          >
            <div className="font-bold text-sm mb-1">📏 距离矩阵</div>
            <div className="text-xs opacity-90">1 - 相关性</div>
          </button>

          <button
            onClick={() => setActiveView('dendrogram')}
            className={`p-3 rounded-xl border-2 transition-all ${
              activeView === 'dendrogram'
                ? 'bg-gradient-to-br from-green-500 to-lime-500 text-white border-green-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-green-300'
            }`}
          >
            <div className="font-bold text-sm mb-1">🌳 树形图</div>
            <div className="text-xs opacity-90">Dendrogram</div>
          </button>

          <button
            onClick={() => setActiveView('reordered')}
            className={`p-3 rounded-xl border-2 transition-all ${
              activeView === 'reordered'
                ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white border-purple-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
            }`}
          >
            <div className="font-bold text-sm mb-1">🎯 重排矩阵</div>
            <div className="text-xs opacity-90">按簇分组</div>
          </button>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowGuide(!showGuide)}
            className="ml-4 px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            <span>💡</span>
            {showGuide ? '隐藏' : '引导'}
          </motion.button>
        </div>

        <AnimatePresence>
          {showGuide && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  🎯
                </motion.span>
                <div>
                  <h4 className="font-bold text-green-800 mb-2">层次聚类流程</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• <strong>步骤1：</strong>计算股票收益率的相关性矩阵</li>
                    <li>• <strong>步骤2：</strong>转换为距离矩阵（1 - 相关性）</li>
                    <li>• <strong>步骤3：</strong>层次聚类构建树形图</li>
                    <li>• <strong>步骤4：</strong>重排矩阵，相同簇聚在一起</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-6 bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeView === 'correlation' && renderCorrelationMatrix()}
              {activeView === 'distance' && renderDistanceMatrix()}
              {activeView === 'dendrogram' && renderDendrogram()}
              {activeView === 'reordered' && renderReorderedMatrix()}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {clusters.map((cluster, idx) => (
            <div key={idx} className="bg-white rounded-lg p-4 border-2" style={{ borderColor: cluster.color }}>
              <div className="font-semibold mb-2" style={{ color: cluster.color }}>
                {cluster.label}行业
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                {cluster.stocks.map(stock => (
                  <div key={stock}>• {stock}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">层次聚类洞察</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>同行业高相关：</strong>CITI、JPM、AXP（金融），FORD、GM（汽车）等</div>
                <div>• <strong>相关性→距离：</strong>相关性越高，距离越近（1 - ρ）</div>
                <div>• <strong>树形图：</strong>可视化聚类过程，高度=簇间距离</div>
                <div>• <strong>应用：</strong>投资组合优化、风险分散、行业分类</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
