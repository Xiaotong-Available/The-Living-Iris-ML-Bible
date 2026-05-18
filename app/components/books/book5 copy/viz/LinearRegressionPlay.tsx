'use client';
import React, { useState, useEffect } from 'react';

interface Point {
  x: number;
  y: number;
}

export default function LinearRegressionPlay() {
  const [points, setPoints] = useState<Point[]>([
    { x: 1, y: 2.5 },
    { x: 2, y: 3.8 },
    { x: 3, y: 4.2 },
    { x: 4, y: 6.1 },
    { x: 5, y: 7.3 },
    { x: 6, y: 8.5 },
    { x: 7, y: 9.2 },
    { x: 8, y: 10.8 }
  ]);
  
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [showResiduals, setShowResiduals] = useState(true);
  const [showEquation, setShowEquation] = useState(true);

  // 璁＄畻绾挎€у洖褰掑弬鏁?
  const calculateRegression = () => {
    const n = points.length;
    const sumX = points.reduce((sum, p) => sum + p.x, 0);
    const sumY = points.reduce((sum, p) => sum + p.y, 0);
    const sumXY = points.reduce((sum, p) => sum + p.x * p.y, 0);
    const sumX2 = points.reduce((sum, p) => sum + p.x * p.x, 0);
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    // 璁＄畻R虏
    const meanY = sumY / n;
    const predictions = points.map(p => slope * p.x + intercept);
    const ssRes = points.reduce((sum, p, i) => sum + Math.pow(p.y - predictions[i], 2), 0);
    const ssTot = points.reduce((sum, p) => sum + Math.pow(p.y - meanY, 2), 0);
    const r2 = 1 - ssRes / ssTot;
    
    // RMSE
    const rmse = Math.sqrt(ssRes / n);
    
    return { slope, intercept, r2, rmse, predictions };
  };

  const { slope, intercept, r2, rmse, predictions } = calculateRegression();

  // SVG灏哄
  const width = 700;
  const height = 500;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  // 鍧愭爣杞崲
  const xScale = (x: number) => margin.left + (x / 10) * plotWidth;
  const yScale = (y: number) => height - margin.bottom - (y / 12) * plotHeight;
  
  const xInverse = (px: number) => ((px - margin.left) / plotWidth) * 10;
  const yInverse = (py: number) => ((height - margin.bottom - py) / plotHeight) * 12;

  // 榧犳爣浜嬩欢
  const handleMouseDown = (index: number) => {
    setDraggingIndex(index);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (draggingIndex === null) return;
    
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newX = Math.max(0, Math.min(10, xInverse(x)));
    const newY = Math.max(0, Math.min(12, yInverse(y)));
    
    setPoints(prev => {
      const newPoints = [...prev];
      newPoints[draggingIndex] = { x: newX, y: newY };
      return newPoints;
    });
  };

  const handleMouseUp = () => {
    setDraggingIndex(null);
  };

  // 娣诲姞闅忔満鐐?
  const addRandomPoint = () => {
    const x = Math.random() * 10;
    const y = slope * x + intercept + (Math.random() - 0.5) * 3;
    setPoints([...points, { x, y: Math.max(0, Math.min(12, y)) }]);
  };

  // 鍒犻櫎鏈€鍚庝竴涓偣
  const removeLastPoint = () => {
    if (points.length > 2) {
      setPoints(points.slice(0, -1));
    }
  };

  // 閲嶇疆
  const reset = () => {
    setPoints([
      { x: 1, y: 2.5 },
      { x: 2, y: 3.8 },
      { x: 3, y: 4.2 },
      { x: 4, y: 6.1 },
      { x: 5, y: 7.3 },
      { x: 6, y: 8.5 },
      { x: 7, y: 9.2 },
      { x: 8, y: 10.8 }
    ]);
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃幃 浜や簰寮忕嚎鎬у洖褰掓紨绀?
        </h3>
        <p className="text-sm text-slate-600">
          鎷栧姩鏁版嵁鐐硅瀵熷洖褰掔嚎銆丷虏鍜屾畫宸殑鍙樺寲
        </p>
      </div>

      {/* 鎺у埗鎸夐挳 */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={addRandomPoint}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
        >
          鉃?娣诲姞鐐?
        </button>
        <button
          onClick={removeLastPoint}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
          disabled={points.length <= 2}
        >
          鉃?鍒犻櫎鐐?
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm"
        >
          馃攧 閲嶇疆
        </button>
        <button
          onClick={() => setShowResiduals(!showResiduals)}
          className={`px-4 py-2 rounded-lg text-sm ${
            showResiduals ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showResiduals ? '鉁? : '鈼?} 娈嬪樊绾?
        </button>
        <button
          onClick={() => setShowEquation(!showEquation)}
          className={`px-4 py-2 rounded-lg text-sm ${
            showEquation ? 'bg-purple-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showEquation ? '鉁? : '鈼?} 鏂圭▼
        </button>
      </div>

      {/* 缁熻淇℃伅 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-600 font-medium">鏍锋湰鏁?/div>
          <div className="text-xl font-bold text-blue-800">{points.length}</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-xs text-green-600 font-medium">R虏</div>
          <div className="text-xl font-bold text-green-800">{r2.toFixed(4)}</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-xs text-purple-600 font-medium">RMSE</div>
          <div className="text-xl font-bold text-purple-800">{rmse.toFixed(3)}</div>
        </div>
        <div className="bg-orange-50 rounded-lg p-3">
          <div className="text-xs text-orange-600 font-medium">鏂滅巼</div>
          <div className="text-xl font-bold text-orange-800">{slope.toFixed(3)}</div>
        </div>
      </div>

      {/* 鏂圭▼鏄剧ず */}
      {showEquation && (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mb-4 border border-purple-200">
          <div className="text-center">
            <span className="text-lg font-mono">
              <span className="text-purple-700">y</span>
              <span className="text-slate-600"> = </span>
              <span className="text-blue-700">{slope.toFixed(3)}</span>
              <span className="text-slate-600"> 脳 </span>
              <span className="text-purple-700">x</span>
              <span className="text-slate-600"> + </span>
              <span className="text-green-700">{intercept.toFixed(3)}</span>
            </span>
          </div>
        </div>
      )}

      {/* 涓荤粯鍥惧尯 */}
      <svg
        width={width}
        height={height}
        className="border border-slate-200 rounded-lg bg-white cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* 鑳屾櫙缃戞牸 */}
        <g>
          {[0, 2, 4, 6, 8, 10].map(x => (
            <line
              key={`vgrid-${x}`}
              x1={xScale(x)}
              y1={margin.top}
              x2={xScale(x)}
              y2={height - margin.bottom}
              stroke="#f0f0f0"
              strokeWidth="1"
            />
          ))}
          {[0, 2, 4, 6, 8, 10, 12].map(y => (
            <line
              key={`hgrid-${y}`}
              x1={margin.left}
              y1={yScale(y)}
              x2={width - margin.right}
              y2={yScale(y)}
              stroke="#f0f0f0"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* 鍧愭爣杞?*/}
        <g>
          <line
            x1={margin.left}
            y1={height - margin.bottom}
            x2={width - margin.right}
            y2={height - margin.bottom}
            stroke="#333"
            strokeWidth="2"
          />
          <line
            x1={margin.left}
            y1={margin.top}
            x2={margin.left}
            y2={height - margin.bottom}
            stroke="#333"
            strokeWidth="2"
          />
        </g>

        {/* X杞村埢搴?*/}
        {[0, 2, 4, 6, 8, 10].map(x => (
          <text
            key={`xlabel-${x}`}
            x={xScale(x)}
            y={height - margin.bottom + 25}
            textAnchor="middle"
            className="text-xs fill-slate-600"
          >
            {x}
          </text>
        ))}

        {/* Y杞村埢搴?*/}
        {[0, 2, 4, 6, 8, 10, 12].map(y => (
          <text
            key={`ylabel-${y}`}
            x={margin.left - 15}
            y={yScale(y) + 4}
            textAnchor="end"
            className="text-xs fill-slate-600"
          >
            {y}
          </text>
        ))}

        {/* 杞存爣绛?*/}
        <text
          x={width / 2}
          y={height - 10}
          textAnchor="middle"
          className="text-sm fill-slate-700 font-medium"
        >
          X
        </text>
        <text
          x={20}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 20, ${height / 2})`}
          className="text-sm fill-slate-700 font-medium"
        >
          Y
        </text>

        {/* 鍥炲綊绾?*/}
        <line
          x1={xScale(0)}
          y1={yScale(intercept)}
          x2={xScale(10)}
          y2={yScale(slope * 10 + intercept)}
          stroke="#ef4444"
          strokeWidth="3"
          strokeDasharray="none"
        />

        {/* 娈嬪樊绾?*/}
        {showResiduals && points.map((point, i) => {
          const predY = predictions[i];
          return (
            <line
              key={`residual-${i}`}
              x1={xScale(point.x)}
              y1={yScale(point.y)}
              x2={xScale(point.x)}
              y2={yScale(predY)}
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeDasharray="3,3"
              opacity="0.6"
            />
          );
        })}

        {/* 鏁版嵁鐐?*/}
        {points.map((point, i) => (
          <g key={i}>
            <circle
              cx={xScale(point.x)}
              cy={yScale(point.y)}
              r="8"
              fill="#3b82f6"
              stroke="white"
              strokeWidth="2"
              className="cursor-move hover:fill-blue-600"
              onMouseDown={() => handleMouseDown(i)}
              style={{ filter: draggingIndex === i ? 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.8))' : 'none' }}
            />
            {/* 鐐圭殑鏍囩 */}
            <text
              x={xScale(point.x)}
              y={yScale(point.y) - 15}
              textAnchor="middle"
              className="text-xs fill-slate-600 pointer-events-none"
              style={{ fontSize: '10px' }}
            >
              ({point.x.toFixed(1)}, {point.y.toFixed(1)})
            </text>
          </g>
        ))}

        {/* 鏍囬 */}
        <text
          x={width / 2}
          y={25}
          textAnchor="middle"
          className="text-base fill-slate-800 font-bold"
        >
          鎷栧姩鏁版嵁鐐硅瀵熷洖褰掔嚎鍙樺寲
        </text>
      </svg>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500 space-y-1">
        <p>馃挕 <strong>鎻愮ず</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>鎷栧姩钃濊壊鍦嗙偣鏀瑰彉鏁版嵁浣嶇疆锛岃瀵熷洖褰掔嚎銆丷虏鍜孯MSE鐨勫疄鏃跺彉鍖?/li>
          <li>娣诲姞鏇村鐐规垨鍒犻櫎鐐癸紝鐪嬬湅瀵规ā鍨嬬殑褰卞搷</li>
          <li>灏濊瘯璁╂墍鏈夌偣鍦ㄤ竴鏉＄洿绾夸笂锛孯虏浼氭帴杩?</li>
          <li>璁╃偣鍒嗘暎锛孯虏浼氫笅闄嶏紝RMSE浼氬澶?/li>
        </ul>
      </div>
    </div>
  );
}
