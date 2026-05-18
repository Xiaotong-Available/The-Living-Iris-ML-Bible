'use client';
import React, { useState, useMemo, useRef, useEffect } from 'react';

export default function CovarianceEllipse3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState({ x: 20, y: 45 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouse, setLastMouse] = useState({ x: 0, y: 0 });
  const [showEigenvectors, setShowEigenvectors] = useState(true);
  const [showEllipse, setShowEllipse] = useState(true);
  const [dataPattern, setDataPattern] = useState<'spherical' | 'diagonal' | 'correlated'>('correlated');

  // 生成协方差矩阵的特征值和特征向量（简化版）
  const covarianceData = useMemo(() => {
    let eigenvalues: [number, number, number];
    let eigenvectors: number[][];

    switch (dataPattern) {
      case 'spherical':
        // 球形：特征值相等
        eigenvalues = [1, 1, 1];
        eigenvectors = [
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1]
        ];
        break;
      case 'diagonal':
        // 对角：特征值不等，但特征向量沿坐标轴
        eigenvalues = [3, 2, 1];
        eigenvectors = [
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1]
        ];
        break;
      case 'correlated':
        // 相关：特征值不等，特征向量不沿坐标轴
        eigenvalues = [4, 2, 0.5];
        const angle = Math.PI / 6;
        eigenvectors = [
          [Math.cos(angle), Math.sin(angle), 0],
          [-Math.sin(angle), Math.cos(angle), 0],
          [0, 0, 1]
        ];
        break;
    }

    return { eigenvalues, eigenvectors };
  }, [dataPattern]);

  // 3D到2D投影
  const project3D = (x: number, y: number, z: number, rotX: number, rotY: number): [number, number] => {
    // 旋转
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

    // 正交投影
    const scale = 60;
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

    // 清空画布
    ctx.clearRect(0, 0, width, height);

    // 绘制坐标轴
    const drawAxis = (x: number, y: number, z: number, color: string, label: string) => {
      const [px, py] = project3D(x, y, z, rotation.x, rotation.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + px, centerY + py);
      ctx.stroke();

      // 箭头
      const arrowSize = 8;
      const angle = Math.atan2(py, px);
      ctx.fillStyle = color;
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
      ctx.fillStyle = color;
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(label, centerX + px + 10, centerY + py - 5);
    };

    drawAxis(3, 0, 0, '#ef4444', 'x₁');
    drawAxis(0, 3, 0, '#10b981', 'x₂');
    drawAxis(0, 0, 3, '#3b82f6', 'x₃');

    // 绘制椭球（使用线框）
    if (showEllipse) {
      const { eigenvalues, eigenvectors } = covarianceData;
      
      // 绘制椭球的多个切面
      for (let phi = 0; phi < Math.PI; phi += Math.PI / 12) {
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        
        let first = true;
        for (let theta = 0; theta <= 2 * Math.PI; theta += Math.PI / 24) {
          // 椭球参数方程
          const u = Math.sqrt(eigenvalues[0]) * Math.sin(phi) * Math.cos(theta);
          const v = Math.sqrt(eigenvalues[1]) * Math.sin(phi) * Math.sin(theta);
          const w = Math.sqrt(eigenvalues[2]) * Math.cos(phi);

          // 旋转到特征向量方向
          const x = u * eigenvectors[0][0] + v * eigenvectors[1][0] + w * eigenvectors[2][0];
          const y = u * eigenvectors[0][1] + v * eigenvectors[1][1] + w * eigenvectors[2][1];
          const z = u * eigenvectors[0][2] + v * eigenvectors[1][2] + w * eigenvectors[2][2];

          const [px, py] = project3D(x, y, z, rotation.x, rotation.y);
          
          if (first) {
            ctx.moveTo(centerX + px, centerY + py);
            first = false;
          } else {
            ctx.lineTo(centerX + px, centerY + py);
          }
        }
        ctx.stroke();
      }
    }

    // 绘制特征向量
    if (showEigenvectors) {
      const { eigenvalues, eigenvectors } = covarianceData;
      const colors = ['#ef4444', '#3b82f6', '#10b981'];
      const labels = ['v₁ (PC1)', 'v₂ (PC2)', 'v₃ (PC3)'];

      eigenvectors.forEach((vec, idx) => {
        const scale = Math.sqrt(eigenvalues[idx]);
        const [px, py] = project3D(
          vec[0] * scale * 1.5,
          vec[1] * scale * 1.5,
          vec[2] * scale * 1.5,
          rotation.x,
          rotation.y
        );

        ctx.strokeStyle = colors[idx];
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + px, centerY + py);
        ctx.stroke();
        ctx.setLineDash([]);

        // 箭头
        const arrowSize = 10;
        const angle = Math.atan2(py, px);
        ctx.fillStyle = colors[idx];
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
        ctx.fillStyle = colors[idx];
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(labels[idx], centerX + px + 12, centerY + py);
        
        // 特征值
        ctx.font = '10px sans-serif';
        ctx.fillText(`λ${idx + 1}=${eigenvalues[idx].toFixed(1)}`, centerX + px + 12, centerY + py + 15);
      });
    }

    // 绘制原点
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, 2 * Math.PI);
    ctx.fill();

  }, [rotation, showEigenvectors, showEllipse, covarianceData]);

  // 鼠标事件处理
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
          🎨 3D协方差椭球与特征向量
        </h3>
        <p className="text-sm text-slate-600">
          拖动旋转3D视图，观察协方差矩阵的几何意义
        </p>
      </div>

      {/* 数据模式选择 */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { key: 'correlated', label: '📈 相关数据', desc: '特征向量倾斜' },
          { key: 'diagonal', label: '📐 对角数据', desc: '沿坐标轴' },
          { key: 'spherical', label: '⭕ 球形数据', desc: '各向同性' }
        ].map(({ key, label, desc }) => (
          <button
            key={key}
            onClick={() => setDataPattern(key as typeof dataPattern)}
            className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              dataPattern === key
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div>{label}</div>
            <div className="text-xs opacity-75">{desc}</div>
          </button>
        ))}
      </div>

      {/* 特征值信息 */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {covarianceData.eigenvalues.map((lambda, idx) => (
          <div key={idx} className={`rounded-lg p-3 ${
            idx === 0 ? 'bg-red-50' : idx === 1 ? 'bg-blue-50' : 'bg-green-50'
          }`}>
            <div className={`text-xs font-medium ${
              idx === 0 ? 'text-red-600' : idx === 1 ? 'text-blue-600' : 'text-green-600'
            }`}>
              λ{idx + 1} (PC{idx + 1})
            </div>
            <div className={`text-xl font-bold ${
              idx === 0 ? 'text-red-800' : idx === 1 ? 'text-blue-800' : 'text-green-800'
            }`}>
              {lambda.toFixed(2)}
            </div>
          </div>
        ))}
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
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-lg p-2 text-xs text-slate-600">
          <div>🖱️ 拖动旋转</div>
          <div>旋转: X={rotation.x.toFixed(0)}° Y={rotation.y.toFixed(0)}°</div>
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setShowEigenvectors(!showEigenvectors)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showEigenvectors ? 'bg-purple-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showEigenvectors ? '✓' : '○'} 显示特征向量
        </button>
        <button
          onClick={() => setShowEllipse(!showEllipse)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showEllipse ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showEllipse ? '✓' : '○'} 显示协方差椭球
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
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-bold text-purple-800 mb-2">🔑 协方差椭球</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 椭球的<strong>主轴</strong>方向 = 特征向量方向</li>
            <li>• 椭球的<strong>轴长</strong> = 特征值的平方根</li>
            <li>• λ₁ {'>'} λ₂ {'>'} λ₃ → 椭球被拉长</li>
            <li>• 数据点在椭球内的概率为95%</li>
          </ul>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">📐 特征向量</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• <strong className="text-red-600">v₁</strong>: 数据方差最大方向</li>
            <li>• <strong className="text-blue-600">v₂</strong>: 次大方差方向，与v₁正交</li>
            <li>• <strong className="text-green-600">v₃</strong>: 最小方差方向</li>
            <li>• 三个向量<strong>互相垂直</strong></li>
          </ul>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>观察要点</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li><strong>相关数据</strong>：椭球倾斜，特征向量不沿坐标轴</li>
          <li><strong>对角数据</strong>：椭球沿坐标轴，但轴长不等</li>
          <li><strong>球形数据</strong>：特征值相等，椭球变为球体</li>
          <li>特征向量长度与对应特征值成正比</li>
        </ul>
      </div>
    </div>
  );
}
