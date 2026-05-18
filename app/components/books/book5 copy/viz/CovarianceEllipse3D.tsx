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

  // 鐢熸垚鍗忔柟宸煩闃电殑鐗瑰緛鍊煎拰鐗瑰緛鍚戦噺锛堢畝鍖栫増锛?
  const covarianceData = useMemo(() => {
    let eigenvalues: [number, number, number];
    let eigenvectors: number[][];

    switch (dataPattern) {
      case 'spherical':
        // 鐞冨舰锛氱壒寰佸€肩浉绛?
        eigenvalues = [1, 1, 1];
        eigenvectors = [
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1]
        ];
        break;
      case 'diagonal':
        // 瀵硅锛氱壒寰佸€间笉绛夛紝浣嗙壒寰佸悜閲忔部鍧愭爣杞?
        eigenvalues = [3, 2, 1];
        eigenvectors = [
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1]
        ];
        break;
      case 'correlated':
        // 鐩稿叧锛氱壒寰佸€间笉绛夛紝鐗瑰緛鍚戦噺涓嶆部鍧愭爣杞?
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

  // 3D鍒?D鎶曞奖
  const project3D = (x: number, y: number, z: number, rotX: number, rotY: number): [number, number] => {
    // 鏃嬭浆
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

    // 姝ｄ氦鎶曞奖
    const scale = 60;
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

    // 娓呯┖鐢诲竷
    ctx.clearRect(0, 0, width, height);

    // 缁樺埗鍧愭爣杞?
    const drawAxis = (x: number, y: number, z: number, color: string, label: string) => {
      const [px, py] = project3D(x, y, z, rotation.x, rotation.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + px, centerY + py);
      ctx.stroke();

      // 绠ご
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

      // 鏍囩
      ctx.fillStyle = color;
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(label, centerX + px + 10, centerY + py - 5);
    };

    drawAxis(3, 0, 0, '#ef4444', 'x鈧?);
    drawAxis(0, 3, 0, '#10b981', 'x鈧?);
    drawAxis(0, 0, 3, '#3b82f6', 'x鈧?);

    // 缁樺埗妞悆锛堜娇鐢ㄧ嚎妗嗭級
    if (showEllipse) {
      const { eigenvalues, eigenvectors } = covarianceData;
      
      // 缁樺埗妞悆鐨勫涓垏闈?
      for (let phi = 0; phi < Math.PI; phi += Math.PI / 12) {
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        
        let first = true;
        for (let theta = 0; theta <= 2 * Math.PI; theta += Math.PI / 24) {
          // 妞悆鍙傛暟鏂圭▼
          const u = Math.sqrt(eigenvalues[0]) * Math.sin(phi) * Math.cos(theta);
          const v = Math.sqrt(eigenvalues[1]) * Math.sin(phi) * Math.sin(theta);
          const w = Math.sqrt(eigenvalues[2]) * Math.cos(phi);

          // 鏃嬭浆鍒扮壒寰佸悜閲忔柟鍚?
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

    // 缁樺埗鐗瑰緛鍚戦噺
    if (showEigenvectors) {
      const { eigenvalues, eigenvectors } = covarianceData;
      const colors = ['#ef4444', '#3b82f6', '#10b981'];
      const labels = ['v鈧?(PC1)', 'v鈧?(PC2)', 'v鈧?(PC3)'];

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

        // 绠ご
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

        // 鏍囩
        ctx.fillStyle = colors[idx];
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(labels[idx], centerX + px + 12, centerY + py);
        
        // 鐗瑰緛鍊?
        ctx.font = '10px sans-serif';
        ctx.fillText(`位${idx + 1}=${eigenvalues[idx].toFixed(1)}`, centerX + px + 12, centerY + py + 15);
      });
    }

    // 缁樺埗鍘熺偣
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, 2 * Math.PI);
    ctx.fill();

  }, [rotation, showEigenvectors, showEllipse, covarianceData]);

  // 榧犳爣浜嬩欢澶勭悊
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
          馃帹 3D鍗忔柟宸き鐞冧笌鐗瑰緛鍚戦噺
        </h3>
        <p className="text-sm text-slate-600">
          鎷栧姩鏃嬭浆3D瑙嗗浘锛岃瀵熷崗鏂瑰樊鐭╅樀鐨勫嚑浣曟剰涔?
        </p>
      </div>

      {/* 鏁版嵁妯″紡閫夋嫨 */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { key: 'correlated', label: '馃搱 鐩稿叧鏁版嵁', desc: '鐗瑰緛鍚戦噺鍊炬枩' },
          { key: 'diagonal', label: '馃搻 瀵硅鏁版嵁', desc: '娌垮潗鏍囪酱' },
          { key: 'spherical', label: '猸?鐞冨舰鏁版嵁', desc: '鍚勫悜鍚屾€? }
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

      {/* 鐗瑰緛鍊间俊鎭?*/}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {covarianceData.eigenvalues.map((lambda, idx) => (
          <div key={idx} className={`rounded-lg p-3 ${
            idx === 0 ? 'bg-red-50' : idx === 1 ? 'bg-blue-50' : 'bg-green-50'
          }`}>
            <div className={`text-xs font-medium ${
              idx === 0 ? 'text-red-600' : idx === 1 ? 'text-blue-600' : 'text-green-600'
            }`}>
              位{idx + 1} (PC{idx + 1})
            </div>
            <div className={`text-xl font-bold ${
              idx === 0 ? 'text-red-800' : idx === 1 ? 'text-blue-800' : 'text-green-800'
            }`}>
              {lambda.toFixed(2)}
            </div>
          </div>
        ))}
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
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-lg p-2 text-xs text-slate-600">
          <div>馃柋锔?鎷栧姩鏃嬭浆</div>
          <div>鏃嬭浆: X={rotation.x.toFixed(0)}掳 Y={rotation.y.toFixed(0)}掳</div>
        </div>
      </div>

      {/* 鎺у埗鎸夐挳 */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setShowEigenvectors(!showEigenvectors)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showEigenvectors ? 'bg-purple-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showEigenvectors ? '鉁? : '鈼?} 鏄剧ず鐗瑰緛鍚戦噺
        </button>
        <button
          onClick={() => setShowEllipse(!showEllipse)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showEllipse ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showEllipse ? '鉁? : '鈼?} 鏄剧ず鍗忔柟宸き鐞?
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
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-bold text-purple-800 mb-2">馃攽 鍗忔柟宸き鐞?/h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?妞悆鐨?strong>涓昏酱</strong>鏂瑰悜 = 鐗瑰緛鍚戦噺鏂瑰悜</li>
            <li>鈥?妞悆鐨?strong>杞撮暱</strong> = 鐗瑰緛鍊肩殑骞虫柟鏍?/li>
            <li>鈥?位鈧?{'>'} 位鈧?{'>'} 位鈧?鈫?妞悆琚媺闀?/li>
            <li>鈥?鏁版嵁鐐瑰湪妞悆鍐呯殑姒傜巼涓?5%</li>
          </ul>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">馃搻 鐗瑰緛鍚戦噺</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?<strong className="text-red-600">v鈧?/strong>: 鏁版嵁鏂瑰樊鏈€澶ф柟鍚?/li>
            <li>鈥?<strong className="text-blue-600">v鈧?/strong>: 娆″ぇ鏂瑰樊鏂瑰悜锛屼笌v鈧佹浜?/li>
            <li>鈥?<strong className="text-green-600">v鈧?/strong>: 鏈€灏忔柟宸柟鍚?/li>
            <li>鈥?涓変釜鍚戦噺<strong>浜掔浉鍨傜洿</strong></li>
          </ul>
        </div>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>瑙傚療瑕佺偣</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li><strong>鐩稿叧鏁版嵁</strong>锛氭き鐞冨€炬枩锛岀壒寰佸悜閲忎笉娌垮潗鏍囪酱</li>
          <li><strong>瀵硅鏁版嵁</strong>锛氭き鐞冩部鍧愭爣杞达紝浣嗚酱闀夸笉绛?/li>
          <li><strong>鐞冨舰鏁版嵁</strong>锛氱壒寰佸€肩浉绛夛紝妞悆鍙樹负鐞冧綋</li>
          <li>鐗瑰緛鍚戦噺闀垮害涓庡搴旂壒寰佸€兼垚姝ｆ瘮</li>
        </ul>
      </div>
    </div>
  );
}
