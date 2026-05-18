'use client';
import React, { useState, useMemo, useRef, useEffect } from 'react';

type ProjectionMode = 'pc1' | 'pc2' | 'pc1-pc2' | 'all';

export default function ProjectionVisualization3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState({ x: 20, y: 45 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouse, setLastMouse] = useState({ x: 0, y: 0 });
  const [projectionMode, setProjectionMode] = useState<ProjectionMode>('pc1');
  const [showProjectionLines, setShowProjectionLines] = useState(true);

  // 生成模拟数据点（3D空间）
  const dataPoints = useMemo(() => {
    const points: Array<{ x: number; y: number; z: number }> = [];
    const n = 20;
    
    for (let i = 0; i < n; i++) {
      // 生成相关数据（沿着主方向分布）
      const t = (i - n / 2) / n * 8;
      const noise1 = (Math.random() - 0.5) * 1;
      const noise2 = (Math.random() - 0.5) * 0.8;
      const noise3 = (Math.random() - 0.5) * 0.5;
      
      // 第一主成分方向：(0.7, 0.5, 0.5)
      // 第二主成分方向：(-0.5, 0.8, 0)
      // 第三主成分方向：(-0.4, -0.3, 0.87)
      const x = 0.7 * t + noise1;
      const y = 0.5 * t + 0.8 * noise1 + noise2;
      const z = 0.5 * t + noise3;
      
      points.push({ x, y, z });
    }
    
    return points;
  }, []);

  // 主成分方向（特征向量）
  const principalComponents = useMemo(() => ({
    pc1: { x: 0.7, y: 0.5, z: 0.5, scale: 4, color: '#ef4444', label: 'PC1' },
    pc2: { x: -0.5, y: 0.8, z: 0, scale: 2.5, color: '#3b82f6', label: 'PC2' },
    pc3: { x: -0.4, y: -0.3, z: 0.87, scale: 1.5, color: '#10b981', label: 'PC3' }
  }), []);

  // 计算点在主成分上的投影
  const projectPointOntoPC = (point: { x: number; y: number; z: number }, pc: { x: number; y: number; z: number }) => {
    // 投影公式: proj = (point · pc) * pc
    const dotProduct = point.x * pc.x + point.y * pc.y + point.z * pc.z;
    return {
      x: dotProduct * pc.x,
      y: dotProduct * pc.y,
      z: dotProduct * pc.z
    };
  };

  // 计算点在PC1-PC2平面上的投影
  const projectPointOntoPlane = (point: { x: number; y: number; z: number }) => {
    const pc1 = principalComponents.pc1;
    const pc2 = principalComponents.pc2;
    
    // 投影到PC1和PC2
    const proj1 = point.x * pc1.x + point.y * pc1.y + point.z * pc1.z;
    const proj2 = point.x * pc2.x + point.y * pc2.y + point.z * pc2.z;
    
    return {
      x: proj1 * pc1.x + proj2 * pc2.x,
      y: proj1 * pc1.y + proj2 * pc2.y,
      z: proj1 * pc1.z + proj2 * pc2.z
    };
  };

  // 3D到2D投影
  const project3D = (x: number, y: number, z: number, rotX: number, rotY: number): [number, number] => {
    const cosX = Math.cos(rotX * Math.PI / 180);
    const sinX = Math.sin(rotX * Math.PI / 180);
    const cosY = Math.cos(rotY * Math.PI / 180);
    const sinY = Math.sin(rotY * Math.PI / 180);

    // 绕X轴旋转
    let y1 = y * cosX - z * sinX;
    let z1 = y * sinX + z * cosX;

    // 绕Y轴旋转
    let x2 = x * cosY + z1 * sinY;
    let z2 = -x * sinY + z1 * cosY;

    const scale = 35;
    return [x2 * scale, -y1 * scale];
  };

  // 绘制3D场景
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    ctx.clearRect(0, 0, width, height);

    // 绘制坐标轴
    const drawAxis = (x: number, y: number, z: number, color: string, label: string) => {
      const [px, py] = project3D(x, y, z, rotation.x, rotation.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + px, centerY + py);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = color;
      ctx.font = '12px sans-serif';
      ctx.fillText(label, centerX + px + 8, centerY + py);
    };

    drawAxis(5, 0, 0, '#94a3b8', 'x₁');
    drawAxis(0, 5, 0, '#94a3b8', 'x₂');
    drawAxis(0, 0, 5, '#94a3b8', 'x₃');

    // 绘制PC1-PC2平面（如果是平面投影模式）
    if (projectionMode === 'pc1-pc2') {
      const pc1 = principalComponents.pc1;
      const pc2 = principalComponents.pc2;
      const size = 4;
      
      ctx.fillStyle = 'rgba(147, 51, 234, 0.1)';
      ctx.strokeStyle = 'rgba(147, 51, 234, 0.3)';
      ctx.lineWidth = 1;
      
      const corners = [
        { x: pc1.x * size + pc2.x * size, y: pc1.y * size + pc2.y * size, z: pc1.z * size + pc2.z * size },
        { x: pc1.x * size - pc2.x * size, y: pc1.y * size - pc2.y * size, z: pc1.z * size - pc2.z * size },
        { x: -pc1.x * size - pc2.x * size, y: -pc1.y * size - pc2.y * size, z: -pc1.z * size - pc2.z * size },
        { x: -pc1.x * size + pc2.x * size, y: -pc1.y * size + pc2.y * size, z: -pc1.z * size + pc2.z * size }
      ];
      
      ctx.beginPath();
      corners.forEach((corner, i) => {
        const [px, py] = project3D(corner.x, corner.y, corner.z, rotation.x, rotation.y);
        if (i === 0) {
          ctx.moveTo(centerX + px, centerY + py);
        } else {
          ctx.lineTo(centerX + px, centerY + py);
        }
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 绘制主成分向量
    Object.values(principalComponents).forEach(pc => {
      const showPC = projectionMode === 'all' || 
                    (projectionMode === 'pc1' && pc.label === 'PC1') ||
                    (projectionMode === 'pc2' && pc.label === 'PC2') ||
                    (projectionMode === 'pc1-pc2' && (pc.label === 'PC1' || pc.label === 'PC2'));

      if (!showPC) return;

      const [px, py] = project3D(pc.x * pc.scale, pc.y * pc.scale, pc.z * pc.scale, rotation.x, rotation.y);
      
      ctx.strokeStyle = pc.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + px, centerY + py);
      ctx.stroke();

      // 箭头
      const arrowSize = 12;
      const angle = Math.atan2(py, px);
      ctx.fillStyle = pc.color;
      ctx.beginPath();
      ctx.moveTo(centerX + px, centerY + py);
      ctx.lineTo(
        centerX + px - arrowSize * Math.cos(angle - Math.PI / 6),
        centerY + py - arrowSize * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        centerX + px - arrowSize * Math.cos(angle + Math.PI / 6),
        centerY + py - arrowSize * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fill();

      // 标签
      ctx.fillStyle = pc.color;
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(pc.label, centerX + px + 15, centerY + py);
    });

    // 绘制数据点和投影
    dataPoints.forEach(point => {
      // 计算投影点
      let projectedPoint = { x: 0, y: 0, z: 0 };
      
      switch (projectionMode) {
        case 'pc1':
          projectedPoint = projectPointOntoPC(point, principalComponents.pc1);
          break;
        case 'pc2':
          projectedPoint = projectPointOntoPC(point, principalComponents.pc2);
          break;
        case 'pc1-pc2':
          projectedPoint = projectPointOntoPlane(point);
          break;
        case 'all':
          projectedPoint = point; // 不投影
          break;
      }

      // 绘制投影线
      if (showProjectionLines && projectionMode !== 'all') {
        const [px1, py1] = project3D(point.x, point.y, point.z, rotation.x, rotation.y);
        const [px2, py2] = project3D(projectedPoint.x, projectedPoint.y, projectedPoint.z, rotation.x, rotation.y);
        
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.3)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(centerX + px1, centerY + py1);
        ctx.lineTo(centerX + px2, centerY + py2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // 绘制原始数据点
      const [px, py] = project3D(point.x, point.y, point.z, rotation.x, rotation.y);
      ctx.fillStyle = '#8b5cf6';
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX + px, centerY + py, 5, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();

      // 绘制投影点
      if (projectionMode !== 'all') {
        const [ppx, ppy] = project3D(projectedPoint.x, projectedPoint.y, projectedPoint.z, rotation.x, rotation.y);
        ctx.fillStyle = projectionMode === 'pc1' ? '#ef4444' : 
                        projectionMode === 'pc2' ? '#3b82f6' : '#9333ea';
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX + ppx, centerY + ppy, 4, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
      }
    });

    // 绘制原点
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, 2 * Math.PI);
    ctx.fill();

  }, [rotation, projectionMode, showProjectionLines, dataPoints, principalComponents]);

  // 鼠标事件
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setLastMouse({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - lastMouse.x;
    const dy = e.clientY - lastMouse.y;
    setRotation(prev => ({
      x: prev.x + dy * 0.5,
      y: prev.y + dx * 0.5
    }));
    setLastMouse({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          🎯 3D投影可视化：Z = XV
        </h3>
        <p className="text-sm text-slate-600">
          观察数据如何投影到主成分方向
        </p>
      </div>

      {/* 投影模式选择 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {[
          { key: 'pc1', label: '→ PC1', desc: '向第一主成分投影', color: 'red' },
          { key: 'pc2', label: '→ PC2', desc: '向第二主成分投影', color: 'blue' },
          { key: 'pc1-pc2', label: '→ PC1-PC2平面', desc: '降维到2D', color: 'purple' },
          { key: 'all', label: '🔄 原始数据', desc: '无投影', color: 'gray' }
        ].map(({ key, label, desc, color }) => (
          <button
            key={key}
            onClick={() => setProjectionMode(key as ProjectionMode)}
            className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              projectionMode === key
                ? color === 'red' ? 'bg-red-500 text-white shadow-md' :
                  color === 'blue' ? 'bg-blue-500 text-white shadow-md' :
                  color === 'purple' ? 'bg-purple-500 text-white shadow-md' :
                  'bg-gray-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="font-bold">{label}</div>
            <div className="text-xs opacity-75">{desc}</div>
          </button>
        ))}
      </div>

      {/* 投影说明 */}
      <div className="mb-4 p-3 rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="text-sm font-bold text-indigo-800 mb-1">
          {projectionMode === 'pc1' && '📐 向量投影：z₁ = Xv₁'}
          {projectionMode === 'pc2' && '📐 向量投影：z₂ = Xv₂'}
          {projectionMode === 'pc1-pc2' && '📐 平面投影：[z₁, z₂] = X[v₁, v₂]'}
          {projectionMode === 'all' && '📊 原始3D数据空间'}
        </div>
        <p className="text-xs text-slate-600">
          {projectionMode === 'pc1' && '紫色点沿PC1方向投影到红色点，形成一维数据z₁'}
          {projectionMode === 'pc2' && '紫色点沿PC2方向投影到蓝色点，形成一维数据z₂'}
          {projectionMode === 'pc1-pc2' && '紫色点投影到PC1-PC2平面上（紫色阴影），实现3D→2D降维'}
          {projectionMode === 'all' && '显示所有主成分方向，尚未进行投影'}
        </p>
      </div>

      {/* 3D画布 */}
      <div className="relative mb-4">
        <canvas
          ref={canvasRef}
          width={700}
          height={500}
          className="border-2 border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-white cursor-move"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-lg p-2 text-xs">
          <div className="text-slate-600">🖱️ 拖动旋转</div>
          <div className="text-slate-500 text-xs">样本数: {dataPoints.length}</div>
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setShowProjectionLines(!showProjectionLines)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showProjectionLines ? 'bg-purple-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
          disabled={projectionMode === 'all'}
        >
          {showProjectionLines ? '✓' : '○'} 显示投影线
        </button>
        <button
          onClick={() => setRotation({ x: 20, y: 45 })}
          className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium"
        >
          🔄 重置视角
        </button>
      </div>

      {/* 解释说明 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">📐 投影公式</h4>
          <div className="space-y-2 text-sm">
            <div>
              <strong className="text-red-600">z₁ = Xv₁</strong>
              <p className="text-xs text-slate-600">向第一主成分投影，得到n×1向量</p>
            </div>
            <div>
              <strong className="text-blue-600">z₂ = Xv₂</strong>
              <p className="text-xs text-slate-600">向第二主成分投影，得到n×1向量</p>
            </div>
            <div>
              <strong className="text-purple-600">[z₁, z₂] = X[v₁, v₂]</strong>
              <p className="text-xs text-slate-600">同时投影到PC1和PC2，实现降维</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-bold text-green-800 mb-2">💡 降维原理</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• <strong>原始数据</strong>：3D空间（紫色点）</li>
            <li>• <strong>投影后</strong>：1D线或2D平面（彩色点）</li>
            <li>• <strong>信息损失</strong>：垂直于主成分的分量</li>
            <li>• <strong>保留信息</strong>：沿主成分方向的分量</li>
          </ul>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>观察要点</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li><strong>投影线</strong>：连接原始点和投影点，显示投影方向</li>
          <li><strong>PC1投影</strong>：保留最多方差，点分布最分散</li>
          <li><strong>PC2投影</strong>：保留次多方差，点分布较分散</li>
          <li><strong>平面投影</strong>：2D降维，保留PC1+PC2的信息</li>
        </ul>
      </div>
    </div>
  );
}
