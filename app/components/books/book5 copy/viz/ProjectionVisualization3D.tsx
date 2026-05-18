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

  // 鐢熸垚妯℃嫙鏁版嵁鐐癸紙3D绌洪棿锛?
  const dataPoints = useMemo(() => {
    const points: Array<{ x: number; y: number; z: number }> = [];
    const n = 20;
    
    for (let i = 0; i < n; i++) {
      // 鐢熸垚鐩稿叧鏁版嵁锛堟部鐫€涓绘柟鍚戝垎甯冿級
      const t = (i - n / 2) / n * 8;
      const noise1 = (Math.random() - 0.5) * 1;
      const noise2 = (Math.random() - 0.5) * 0.8;
      const noise3 = (Math.random() - 0.5) * 0.5;
      
      // 绗竴涓绘垚鍒嗘柟鍚戯細(0.7, 0.5, 0.5)
      // 绗簩涓绘垚鍒嗘柟鍚戯細(-0.5, 0.8, 0)
      // 绗笁涓绘垚鍒嗘柟鍚戯細(-0.4, -0.3, 0.87)
      const x = 0.7 * t + noise1;
      const y = 0.5 * t + 0.8 * noise1 + noise2;
      const z = 0.5 * t + noise3;
      
      points.push({ x, y, z });
    }
    
    return points;
  }, []);

  // 涓绘垚鍒嗘柟鍚戯紙鐗瑰緛鍚戦噺锛?
  const principalComponents = useMemo(() => ({
    pc1: { x: 0.7, y: 0.5, z: 0.5, scale: 4, color: '#ef4444', label: 'PC1' },
    pc2: { x: -0.5, y: 0.8, z: 0, scale: 2.5, color: '#3b82f6', label: 'PC2' },
    pc3: { x: -0.4, y: -0.3, z: 0.87, scale: 1.5, color: '#10b981', label: 'PC3' }
  }), []);

  // 璁＄畻鐐瑰湪涓绘垚鍒嗕笂鐨勬姇褰?
  const projectPointOntoPC = (point: { x: number; y: number; z: number }, pc: { x: number; y: number; z: number }) => {
    // 鎶曞奖鍏紡: proj = (point 路 pc) * pc
    const dotProduct = point.x * pc.x + point.y * pc.y + point.z * pc.z;
    return {
      x: dotProduct * pc.x,
      y: dotProduct * pc.y,
      z: dotProduct * pc.z
    };
  };

  // 璁＄畻鐐瑰湪PC1-PC2骞抽潰涓婄殑鎶曞奖
  const projectPointOntoPlane = (point: { x: number; y: number; z: number }) => {
    const pc1 = principalComponents.pc1;
    const pc2 = principalComponents.pc2;
    
    // 鎶曞奖鍒癙C1鍜孭C2
    const proj1 = point.x * pc1.x + point.y * pc1.y + point.z * pc1.z;
    const proj2 = point.x * pc2.x + point.y * pc2.y + point.z * pc2.z;
    
    return {
      x: proj1 * pc1.x + proj2 * pc2.x,
      y: proj1 * pc1.y + proj2 * pc2.y,
      z: proj1 * pc1.z + proj2 * pc2.z
    };
  };

  // 3D鍒?D鎶曞奖
  const project3D = (x: number, y: number, z: number, rotX: number, rotY: number): [number, number] => {
    const cosX = Math.cos(rotX * Math.PI / 180);
    const sinX = Math.sin(rotX * Math.PI / 180);
    const cosY = Math.cos(rotY * Math.PI / 180);
    const sinY = Math.sin(rotY * Math.PI / 180);

    // 缁昘杞存棆杞?
    let y1 = y * cosX - z * sinX;
    let z1 = y * sinX + z * cosX;

    // 缁昚杞存棆杞?
    let x2 = x * cosY + z1 * sinY;
    let z2 = -x * sinY + z1 * cosY;

    const scale = 35;
    return [x2 * scale, -y1 * scale];
  };

  // 缁樺埗3D鍦烘櫙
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

    // 缁樺埗鍧愭爣杞?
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

    drawAxis(5, 0, 0, '#94a3b8', 'x鈧?);
    drawAxis(0, 5, 0, '#94a3b8', 'x鈧?);
    drawAxis(0, 0, 5, '#94a3b8', 'x鈧?);

    // 缁樺埗PC1-PC2骞抽潰锛堝鏋滄槸骞抽潰鎶曞奖妯″紡锛?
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

    // 缁樺埗涓绘垚鍒嗗悜閲?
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

      // 绠ご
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

      // 鏍囩
      ctx.fillStyle = pc.color;
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(pc.label, centerX + px + 15, centerY + py);
    });

    // 缁樺埗鏁版嵁鐐瑰拰鎶曞奖
    dataPoints.forEach(point => {
      // 璁＄畻鎶曞奖鐐?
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
          projectedPoint = point; // 涓嶆姇褰?
          break;
      }

      // 缁樺埗鎶曞奖绾?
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

      // 缁樺埗鍘熷鏁版嵁鐐?
      const [px, py] = project3D(point.x, point.y, point.z, rotation.x, rotation.y);
      ctx.fillStyle = '#8b5cf6';
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX + px, centerY + py, 5, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();

      // 缁樺埗鎶曞奖鐐?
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

    // 缁樺埗鍘熺偣
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, 2 * Math.PI);
    ctx.fill();

  }, [rotation, projectionMode, showProjectionLines, dataPoints, principalComponents]);

  // 榧犳爣浜嬩欢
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
          馃幆 3D鎶曞奖鍙鍖栵細Z = XV
        </h3>
        <p className="text-sm text-slate-600">
          瑙傚療鏁版嵁濡備綍鎶曞奖鍒颁富鎴愬垎鏂瑰悜
        </p>
      </div>

      {/* 鎶曞奖妯″紡閫夋嫨 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {[
          { key: 'pc1', label: '鈫?PC1', desc: '鍚戠涓€涓绘垚鍒嗘姇褰?, color: 'red' },
          { key: 'pc2', label: '鈫?PC2', desc: '鍚戠浜屼富鎴愬垎鎶曞奖', color: 'blue' },
          { key: 'pc1-pc2', label: '鈫?PC1-PC2骞抽潰', desc: '闄嶇淮鍒?D', color: 'purple' },
          { key: 'all', label: '馃攧 鍘熷鏁版嵁', desc: '鏃犳姇褰?, color: 'gray' }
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

      {/* 鎶曞奖璇存槑 */}
      <div className="mb-4 p-3 rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="text-sm font-bold text-indigo-800 mb-1">
          {projectionMode === 'pc1' && '馃搻 鍚戦噺鎶曞奖锛歾鈧?= Xv鈧?}
          {projectionMode === 'pc2' && '馃搻 鍚戦噺鎶曞奖锛歾鈧?= Xv鈧?}
          {projectionMode === 'pc1-pc2' && '馃搻 骞抽潰鎶曞奖锛歔z鈧? z鈧俔 = X[v鈧? v鈧俔'}
          {projectionMode === 'all' && '馃搳 鍘熷3D鏁版嵁绌洪棿'}
        </div>
        <p className="text-xs text-slate-600">
          {projectionMode === 'pc1' && '绱壊鐐规部PC1鏂瑰悜鎶曞奖鍒扮孩鑹茬偣锛屽舰鎴愪竴缁存暟鎹畓鈧?}
          {projectionMode === 'pc2' && '绱壊鐐规部PC2鏂瑰悜鎶曞奖鍒拌摑鑹茬偣锛屽舰鎴愪竴缁存暟鎹畓鈧?}
          {projectionMode === 'pc1-pc2' && '绱壊鐐规姇褰卞埌PC1-PC2骞抽潰涓婏紙绱壊闃村奖锛夛紝瀹炵幇3D鈫?D闄嶇淮'}
          {projectionMode === 'all' && '鏄剧ず鎵€鏈変富鎴愬垎鏂瑰悜锛屽皻鏈繘琛屾姇褰?}
        </p>
      </div>

      {/* 3D鐢诲竷 */}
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
          <div className="text-slate-600">馃柋锔?鎷栧姩鏃嬭浆</div>
          <div className="text-slate-500 text-xs">鏍锋湰鏁? {dataPoints.length}</div>
        </div>
      </div>

      {/* 鎺у埗鎸夐挳 */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setShowProjectionLines(!showProjectionLines)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showProjectionLines ? 'bg-purple-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
          disabled={projectionMode === 'all'}
        >
          {showProjectionLines ? '鉁? : '鈼?} 鏄剧ず鎶曞奖绾?
        </button>
        <button
          onClick={() => setRotation({ x: 20, y: 45 })}
          className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium"
        >
          馃攧 閲嶇疆瑙嗚
        </button>
      </div>

      {/* 瑙ｉ噴璇存槑 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">馃搻 鎶曞奖鍏紡</h4>
          <div className="space-y-2 text-sm">
            <div>
              <strong className="text-red-600">z鈧?= Xv鈧?/strong>
              <p className="text-xs text-slate-600">鍚戠涓€涓绘垚鍒嗘姇褰憋紝寰楀埌n脳1鍚戦噺</p>
            </div>
            <div>
              <strong className="text-blue-600">z鈧?= Xv鈧?/strong>
              <p className="text-xs text-slate-600">鍚戠浜屼富鎴愬垎鎶曞奖锛屽緱鍒皀脳1鍚戦噺</p>
            </div>
            <div>
              <strong className="text-purple-600">[z鈧? z鈧俔 = X[v鈧? v鈧俔</strong>
              <p className="text-xs text-slate-600">鍚屾椂鎶曞奖鍒癙C1鍜孭C2锛屽疄鐜伴檷缁?/p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-bold text-green-800 mb-2">馃挕 闄嶇淮鍘熺悊</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?<strong>鍘熷鏁版嵁</strong>锛?D绌洪棿锛堢传鑹茬偣锛?/li>
            <li>鈥?<strong>鎶曞奖鍚?/strong>锛?D绾挎垨2D骞抽潰锛堝僵鑹茬偣锛?/li>
            <li>鈥?<strong>淇℃伅鎹熷け</strong>锛氬瀭鐩翠簬涓绘垚鍒嗙殑鍒嗛噺</li>
            <li>鈥?<strong>淇濈暀淇℃伅</strong>锛氭部涓绘垚鍒嗘柟鍚戠殑鍒嗛噺</li>
          </ul>
        </div>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>瑙傚療瑕佺偣</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li><strong>鎶曞奖绾?/strong>锛氳繛鎺ュ師濮嬬偣鍜屾姇褰辩偣锛屾樉绀烘姇褰辨柟鍚?/li>
          <li><strong>PC1鎶曞奖</strong>锛氫繚鐣欐渶澶氭柟宸紝鐐瑰垎甯冩渶鍒嗘暎</li>
          <li><strong>PC2鎶曞奖</strong>锛氫繚鐣欐澶氭柟宸紝鐐瑰垎甯冭緝鍒嗘暎</li>
          <li><strong>骞抽潰鎶曞奖</strong>锛?D闄嶇淮锛屼繚鐣橮C1+PC2鐨勪俊鎭?/li>
        </ul>
      </div>
    </div>
  );
}
