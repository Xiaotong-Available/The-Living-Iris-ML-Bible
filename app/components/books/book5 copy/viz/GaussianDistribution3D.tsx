'use client';
import React, { useState, useRef, useEffect } from 'react';

export default function GaussianDistribution3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState({ x: 30, y: 45 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });
  const [mu1, setMu1] = useState(0);
  const [mu2, setMu2] = useState(0);
  const [sigma1, setSigma1] = useState(1);
  const [sigma2, setSigma2] = useState(1);
  const [rho, setRho] = useState(0.5);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // 3D projection parameters
    const centerX = width / 2;
    const centerY = height / 2;
    const scale = 60;

    // Rotation matrices
    const cosX = Math.cos(rotation.x * Math.PI / 180);
    const sinX = Math.sin(rotation.x * Math.PI / 180);
    const cosY = Math.cos(rotation.y * Math.PI / 180);
    const sinY = Math.sin(rotation.y * Math.PI / 180);

    const project = (x: number, y: number, z: number) => {
      // Rotate around X axis
      let y1 = y * cosX - z * sinX;
      let z1 = y * sinX + z * cosX;
      
      // Rotate around Y axis
      let x2 = x * cosY + z1 * sinY;
      let z2 = -x * sinY + z1 * cosY;
      
      // Project to 2D
      return {
        x: centerX + x2 * scale,
        y: centerY - y1 * scale
      };
    };

    // Bivariate Gaussian PDF
    const gaussianPDF = (x: number, y: number) => {
      const x_centered = x - mu1;
      const y_centered = y - mu2;
      const rho2 = rho * rho;
      
      const exponent = -1 / (2 * (1 - rho2)) * (
        (x_centered * x_centered) / (sigma1 * sigma1) +
        (y_centered * y_centered) / (sigma2 * sigma2) -
        (2 * rho * x_centered * y_centered) / (sigma1 * sigma2)
      );
      
      const coef = 1 / (2 * Math.PI * sigma1 * sigma2 * Math.sqrt(1 - rho2));
      return coef * Math.exp(exponent);
    };

    // Draw axes
    const axisLength = 3;
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;

    // X axis
    const xStart = project(-axisLength, 0, 0);
    const xEnd = project(axisLength, 0, 0);
    ctx.beginPath();
    ctx.moveTo(xStart.x, xStart.y);
    ctx.lineTo(xEnd.x, xEnd.y);
    ctx.stroke();
    
    // Y axis
    const yStart = project(0, -axisLength, 0);
    const yEnd = project(0, axisLength, 0);
    ctx.beginPath();
    ctx.moveTo(yStart.x, yStart.y);
    ctx.lineTo(yEnd.x, yEnd.y);
    ctx.stroke();
    
    // Z axis
    const zStart = project(0, 0, 0);
    const zEnd = project(0, 0, 0.5);
    ctx.beginPath();
    ctx.moveTo(zStart.x, zStart.y);
    ctx.lineTo(zEnd.x, zEnd.y);
    ctx.stroke();

    // Draw surface
    const gridSize = 30;
    const range = 3;
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = -range + (2 * range * i) / gridSize;
        const y1 = -range + (2 * range * j) / gridSize;
        const x2 = -range + (2 * range * (i + 1)) / gridSize;
        const y2 = -range + (2 * range * (j + 1)) / gridSize;
        
        const z1 = gaussianPDF(x1, y1);
        const z2 = gaussianPDF(x2, y1);
        const z3 = gaussianPDF(x2, y2);
        const z4 = gaussianPDF(x1, y2);
        
        const p1 = project(x1, y1, z1);
        const p2 = project(x2, y1, z2);
        const p3 = project(x2, y2, z3);
        const p4 = project(x1, y2, z4);
        
        const avgZ = (z1 + z2 + z3 + z4) / 4;
        const maxZ = gaussianPDF(mu1, mu2);
        const intensity = avgZ / maxZ;
        
        ctx.fillStyle = `rgba(59, 130, 246, ${intensity * 0.7})`;
        ctx.strokeStyle = `rgba(59, 130, 246, ${intensity * 0.3})`;
        ctx.lineWidth = 0.5;
        
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Labels
    ctx.fillStyle = '#475569';
    ctx.font = '14px sans-serif';
    const xLabelPos = project(axisLength + 0.5, 0, 0);
    ctx.fillText('X', xLabelPos.x, xLabelPos.y);
    const yLabelPos = project(0, axisLength + 0.5, 0);
    ctx.fillText('Y', yLabelPos.x, yLabelPos.y);
    const zLabelPos = project(0, 0, 0.6);
    ctx.fillText('f(x,y)', zLabelPos.x, zLabelPos.y);

  }, [rotation, mu1, mu2, sigma1, sigma2, rho]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const dx = e.clientX - lastPos.x;
    const dy = e.clientY - lastPos.y;
    
    setRotation({
      x: rotation.x + dy * 0.5,
      y: rotation.y + dx * 0.5
    });
    
    setLastPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃寪 浜屽厓楂樻柉鍒嗗竷 3D 鍙鍖?
        </h3>
        <p className="text-sm text-slate-600">
          鎷栧姩鏃嬭浆鏌ョ湅姒傜巼瀵嗗害鏇查潰
        </p>
      </div>

      {/* Parameters */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <label className="text-xs font-medium text-blue-700 block mb-1">
            渭鈧?= {mu1.toFixed(1)}
          </label>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.2"
            value={mu1}
            onChange={(e) => setMu1(parseFloat(e.target.value))}
            className="w-full h-1 bg-blue-200 rounded"
          />
        </div>

        <div className="bg-blue-50 rounded-lg p-3">
          <label className="text-xs font-medium text-blue-700 block mb-1">
            渭鈧?= {mu2.toFixed(1)}
          </label>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.2"
            value={mu2}
            onChange={(e) => setMu2(parseFloat(e.target.value))}
            className="w-full h-1 bg-blue-200 rounded"
          />
        </div>

        <div className="bg-green-50 rounded-lg p-3">
          <label className="text-xs font-medium text-green-700 block mb-1">
            蟽鈧?= {sigma1.toFixed(1)}
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={sigma1}
            onChange={(e) => setSigma1(parseFloat(e.target.value))}
            className="w-full h-1 bg-green-200 rounded"
          />
        </div>

        <div className="bg-green-50 rounded-lg p-3">
          <label className="text-xs font-medium text-green-700 block mb-1">
            蟽鈧?= {sigma2.toFixed(1)}
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={sigma2}
            onChange={(e) => setSigma2(parseFloat(e.target.value))}
            className="w-full h-1 bg-green-200 rounded"
          />
        </div>

        <div className="bg-purple-50 rounded-lg p-3 md:col-span-2">
          <label className="text-xs font-medium text-purple-700 block mb-1">
            鐩稿叧绯绘暟 蟻 = {rho.toFixed(2)}
          </label>
          <input
            type="range"
            min="-0.9"
            max="0.9"
            step="0.1"
            value={rho}
            onChange={(e) => setRho(parseFloat(e.target.value))}
            className="w-full h-1 bg-purple-200 rounded"
          />
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-4 mb-4">
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          className="w-full cursor-move rounded-lg"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        />
      </div>

      {/* Formula */}
      <div className="bg-slate-50 rounded-xl p-4">
        <h4 className="font-bold text-slate-800 mb-2">馃搻 浜屽厓楂樻柉鍒嗗竷鍏紡</h4>
        <div className="bg-white rounded-lg p-3 font-mono text-xs mb-3 overflow-x-auto">
          f(x,y) = 1/(2蟺蟽鈧佅冣倐鈭?1-蟻虏)) 脳 exp(-Q/(2(1-蟻虏)))
        </div>
        <div className="text-xs text-slate-600">
          <p className="mb-2">鍏朵腑 Q 涓猴細</p>
          <div className="bg-white rounded p-2 font-mono text-xs mb-3">
            Q = (x-渭鈧?虏/蟽鈧伮?+ (y-渭鈧?虏/蟽鈧偮?- 2蟻(x-渭鈧?(y-渭鈧?/(蟽鈧佅冣倐)
          </div>
          <ul className="space-y-1">
            <li>鈥?<strong>渭鈧? 渭鈧?/strong>: 鍧囧€煎悜閲?/li>
            <li>鈥?<strong>蟽鈧? 蟽鈧?/strong>: 鏍囧噯宸?/li>
            <li>鈥?<strong>蟻</strong>: 鐩稿叧绯绘暟 (-1 鈮?蟻 鈮?1)</li>
            <li>鈥?<strong>蟻 {'>'} 0</strong>: 姝ｇ浉鍏筹紝<strong>蟻 {'<'} 0</strong>: 璐熺浉鍏?/li>
          </ul>
        </div>
      </div>

      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>浜や簰鎻愮ず</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>鎷栧姩3D鍥炬棆杞煡鐪嬩笉鍚岃搴?/li>
          <li>璋冩暣鍙傛暟瑙傚療鍒嗗竷褰㈢姸鍙樺寲</li>
          <li>蟻鎺ヨ繎卤1鏃讹紝鍒嗗竷娌垮瑙掔嚎鏂瑰悜鎷夐暱</li>
        </ul>
      </div>
    </div>
  );
}
