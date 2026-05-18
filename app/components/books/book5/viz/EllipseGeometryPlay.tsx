'use client';
import React, { useState, useMemo } from 'react';

export default function EllipseGeometryPlay() {
  const [showPCs, setShowPCs] = useState(true);
  const [showTangent, setShowTangent] = useState(true);
  const [showConditional, setShowConditional] = useState(false);
  const [ellipseAngle, setEllipseAngle] = useState(30);

  // 椭圆参数
  const centerX = 300;
  const centerY = 250;
  const a = 120; // 长半轴
  const b = 60;  // 短半轴
  const angle = ellipseAngle * Math.PI / 180;

  // 计算旋转后的椭圆上的点
  const getEllipsePoint = (t: number) => {
    const x = a * Math.cos(t);
    const y = b * Math.sin(t);
    // 旋转
    const xr = x * Math.cos(angle) - y * Math.sin(angle);
    const yr = x * Math.sin(angle) + y * Math.cos(angle);
    return { x: centerX + xr, y: centerY + yr };
  };

  // 生成椭圆路径
  const ellipsePath = useMemo(() => {
    const points = [];
    for (let t = 0; t <= 2 * Math.PI; t += 0.05) {
      points.push(getEllipsePoint(t));
    }
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
  }, [angle]);

  // 主成分方向
  const pc1 = useMemo(() => ({
    x1: centerX - a * Math.cos(angle),
    y1: centerY - a * Math.sin(angle),
    x2: centerX + a * Math.cos(angle),
    y2: centerY + a * Math.sin(angle)
  }), [angle]);

  const pc2 = useMemo(() => ({
    x1: centerX + b * Math.sin(angle),
    y1: centerY - b * Math.cos(angle),
    x2: centerX - b * Math.sin(angle),
    y2: centerY + b * Math.cos(angle)
  }), [angle]);

  // 切点（标准差矩形与椭圆的切点）
  const tangentPoints = useMemo(() => {
    return [
      getEllipsePoint(0),                    // A (右)
      getEllipsePoint(Math.PI / 2),          // B (上)
      getEllipsePoint(Math.PI),              // C (左)
      getEllipsePoint(3 * Math.PI / 2)       // D (下)
    ];
  }, [angle]);

  // 生成随机数据点（沿椭圆分布）
  const dataPoints = useMemo(() => {
    const points = [];
    const n = 80;
    for (let i = 0; i < n; i++) {
      const t = Math.random() * 2 * Math.PI;
      const r = 0.4 + Math.random() * 0.6;
      const x = r * a * Math.cos(t);
      const y = r * b * Math.sin(t);
      const xr = x * Math.cos(angle) - y * Math.sin(angle);
      const yr = x * Math.sin(angle) + y * Math.cos(angle);
      points.push({ x: centerX + xr, y: centerY + yr });
    }
    return points;
  }, [angle]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          ⭕ 几何视角：椭圆与主成分的关系
        </h3>
        <p className="text-sm text-slate-600">
          协方差椭圆的长轴和短轴对应主成分方向
        </p>
      </div>

      {/* 椭圆角度控制 */}
      <div className="mb-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
        <label className="text-sm font-medium text-slate-700 mb-2 block">
          椭圆旋转角度（主成分方向）
        </label>
        <input
          type="range"
          min="0"
          max="90"
          step="5"
          value={ellipseAngle}
          onChange={(e) => setEllipseAngle(parseInt(e.target.value))}
          className="w-full h-2 bg-purple-200 rounded-lg"
        />
        <div className="text-center mt-2 font-bold text-purple-600">
          角度 = {ellipseAngle}°
        </div>
      </div>

      {/* SVG可视化 */}
      <svg width="600" height="500" className="border-2 border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-white">
        {/* 标准差矩形（虚线） */}
        {showTangent && (
          <rect
            x={centerX - a * Math.cos(angle) - 5}
            y={centerY - b * Math.cos(angle) - 5}
            width={(a * Math.cos(angle) + b * Math.sin(angle)) * 2 + 10}
            height={(b * Math.cos(angle) + a * Math.sin(angle)) * 2 + 10}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1"
            strokeDasharray="5,5"
            transform={`rotate(${ellipseAngle}, ${centerX}, ${centerY})`}
          />
        )}

        {/* 数据点 */}
        {dataPoints.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="3"
            fill="#8b5cf6"
            opacity="0.4"
          />
        ))}

        {/* 协方差椭圆 */}
        <path
          d={ellipsePath}
          fill="rgba(147, 51, 234, 0.1)"
          stroke="#8b5cf6"
          strokeWidth="3"
        />

        {/* 质心 */}
        <circle cx={centerX} cy={centerY} r="6" fill="#ef4444" />
        <text x={centerX + 12} y={centerY - 8} className="text-sm font-bold fill-red-600">
          μ (质心)
        </text>

        {/* 主成分方向 */}
        {showPCs && (
          <>
            {/* PC1 (长轴) */}
            <line
              x1={pc1.x1}
              y1={pc1.y1}
              x2={pc1.x2}
              y2={pc1.y2}
              stroke="#ef4444"
              strokeWidth="3"
              markerEnd="url(#arrowRed)"
            />
            <text
              x={pc1.x2 + 10}
              y={pc1.y2}
              className="text-sm font-bold fill-red-600"
            >
              PC1 (长轴)
            </text>

            {/* PC2 (短轴) */}
            <line
              x1={pc2.x1}
              y1={pc2.y1}
              x2={pc2.x2}
              y2={pc2.y2}
              stroke="#3b82f6"
              strokeWidth="3"
              markerEnd="url(#arrowBlue)"
            />
            <text
              x={pc2.x2 - 70}
              y={pc2.y2 - 10}
              className="text-sm font-bold fill-blue-600"
            >
              PC2 (短轴)
            </text>
          </>
        )}

        {/* 切点和对角线 */}
        {showTangent && tangentPoints.length === 4 && (
          <>
            {/* 切点 */}
            {tangentPoints.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="5" fill="#10b981" stroke="white" strokeWidth="2" />
                <text x={p.x + 10} y={p.y - 10} className="text-xs font-bold fill-green-600">
                  {['A', 'B', 'C', 'D'][i]}
                </text>
              </g>
            ))}

            {/* 对角线 AC 和 BD */}
            {showConditional && (
              <>
                <line
                  x1={tangentPoints[0].x}
                  y1={tangentPoints[0].y}
                  x2={tangentPoints[2].x}
                  y2={tangentPoints[2].y}
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
                <line
                  x1={tangentPoints[1].x}
                  y1={tangentPoints[1].y}
                  x2={tangentPoints[3].x}
                  y2={tangentPoints[3].y}
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
              </>
            )}
          </>
        )}

        {/* 箭头定义 */}
        <defs>
          <marker
            id="arrowRed"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#ef4444" />
          </marker>
          <marker
            id="arrowBlue"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
          </marker>
        </defs>

        {/* 标题 */}
        <text x="300" y="30" textAnchor="middle" className="text-lg font-bold fill-slate-800">
          协方差椭圆与主成分
        </text>
      </svg>

      {/* 控制按钮 */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setShowPCs(!showPCs)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showPCs ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showPCs ? '✓' : '○'} 显示主成分
        </button>
        <button
          onClick={() => setShowTangent(!showTangent)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showTangent ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showTangent ? '✓' : '○'} 显示切点
        </button>
        <button
          onClick={() => setShowConditional(!showConditional)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showConditional ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
          disabled={!showTangent}
        >
          {showConditional ? '✓' : '○'} 显示条件期望
        </button>
      </div>

      {/* 解释说明 */}
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="font-bold text-red-800 mb-2">🔴 第一主成分 (PC1)</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 沿着椭圆的<strong>长轴</strong>方向</li>
            <li>• 数据在此方向上<strong>方差最大</strong></li>
            <li>• 长度 ∝ √λ₁（最大特征值）</li>
            <li>• 解释最多的数据变异</li>
          </ul>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">🔵 第二主成分 (PC2)</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 沿着椭圆的<strong>短轴</strong>方向</li>
            <li>• 与PC1<strong>正交</strong></li>
            <li>• 长度 ∝ √λ₂（次大特征值）</li>
            <li>• 解释剩余的次要变异</li>
          </ul>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-bold text-green-800 mb-2">🟢 切点与标准差</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 椭圆与±σ标准差矩形<strong>相切</strong></li>
            <li>• 四个切点：A、B、C、D</li>
            <li>• 对角线AC：给定x₂时x₁的条件期望</li>
            <li>• 对角线BD：给定x₁时x₂的条件期望</li>
          </ul>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-bold text-purple-800 mb-2">⭕ 椭圆参数</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• <strong>中心</strong>：质心 μ（数据均值）</li>
            <li>• <strong>形状</strong>：由协方差矩阵Σ决定</li>
            <li>• <strong>方向</strong>：特征向量方向</li>
            <li>• <strong>大小</strong>：特征值大小</li>
          </ul>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>核心要点</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>协方差椭圆直观展示了数据的分布形状和方向</li>
          <li>椭圆的长轴指向数据<strong>变化最大</strong>的方向（PC1）</li>
          <li>椭圆的短轴指向数据<strong>变化最小</strong>的方向（PC2）</li>
          <li>旋转滑块改变椭圆角度，观察主成分方向的变化</li>
        </ul>
      </div>
    </div>
  );
}
