'use client';

import React, { useState, useMemo } from 'react';

type VisualizationType = 'eccentricity' | 'ellipse-tangent' | 'rect-tangent-ellipse' | 'ellipse-tangent-rect';

export default function ConicSectionsExplorer() {
  const [visualizationType, setVisualizationType] = useState<VisualizationType>('eccentricity');
  const [eccentricity, setEccentricity] = useState(1.0);
  const [showConstruction, setShowConstruction] = useState(true);

  const svgElements = useMemo(() => {
    const elements: JSX.Element[] = [];
    const centerX = 200;
    const centerY = 200;
    const scale = 40;

    if (visualizationType === 'eccentricity') {
      const eValues = Array.from({ length: 51 }, (_, i) => i * 3 / 50);
      
      eValues.forEach((e, idx) => {
        const points: string[] = [];
        const numPoints = 100;
        
        for (let i = 0; i <= numPoints; i++) {
          const t = (i / numPoints) * 2 * Math.PI;
          const denominator = 1 + e * Math.cos(t);
          if (Math.abs(denominator) > 0.01) {
            const r = 1 / denominator;
            const x = centerX + r * scale * Math.cos(t);
            const y = centerY - r * scale * Math.sin(t);
            if (Math.abs(x - centerX) < 300 && Math.abs(y - centerY) < 300) {
              points.push(`${x},${y}`);
            }
          }
        }
        
        if (points.length > 2) {
          const hue = (idx / eValues.length) * 360;
          elements.push(
            <polyline
              key={`conic-${idx}`}
              points={points.join(' ')}
              fill="none"
              stroke={`hsl(${hue}, 70%, 50%)`}
              strokeWidth="1"
              opacity={e === eccentricity ? 1 : 0.4}
            />
          );
        }
      });
    } else if (visualizationType === 'ellipse-tangent') {
      const a = 1.5 * scale;
      const b = 1.0 * scale;
      
      const ellipsePoints: string[] = [];
      for (let i = 0; i <= 100; i++) {
        const theta = (i / 100) * 2 * Math.PI;
        const x = centerX + a * Math.cos(theta);
        const y = centerY + b * Math.sin(theta);
        ellipsePoints.push(`${x},${y}`);
      }
      elements.push(
        <polyline
          key="ellipse"
          points={ellipsePoints.join(' ')}
          fill="none"
          stroke="#000"
          strokeWidth="2"
        />
      );

      if (showConstruction) {
        for (let i = 0; i < 100; i += 2) {
          const theta = (i / 100) * 2 * Math.PI;
          const px = a * Math.cos(theta);
          const py = b * Math.sin(theta);
          
          const range = 2.5;
          const tangentPoints: {x: number; y: number}[] = [];
          for (let t = -range; t <= range; t += 0.1) {
            const normalX = -py / (b * b);
            const normalY = px / (a * a);
            const norm = Math.sqrt(normalX * normalX + normalY * normalY);
            const dx = -normalY / norm;
            const dy = normalX / norm;
            
            tangentPoints.push({
              x: centerX + px + dx * t * scale,
              y: centerY + py + dy * t * scale
            });
          }
          
          const hue = (i / 100) * 360;
          elements.push(
            <polyline
              key={`tangent-${i}`}
              points={tangentPoints.map(p => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke={`hsl(${hue}, 70%, 60%)`}
              strokeWidth="0.5"
            />
          );
        }
      }
    } else if (visualizationType === 'rect-tangent-ellipse') {
      const m = 1.5 * scale;
      const n = 1.5 * scale;
      
      elements.push(
        <rect
          key="rectangle"
          x={centerX - m}
          y={centerY - n}
          width={2 * m}
          height={2 * n}
          fill="none"
          stroke="#000"
          strokeWidth="1"
          strokeDasharray="4,4"
        />
      );

      const rhoValues = Array.from({ length: 50 }, (_, i) => -0.95 + (i / 49) * 1.9);
      
      rhoValues.forEach((rho, idx) => {
        const ellipsePoints: string[] = [];
        for (let i = 0; i <= 100; i++) {
          const angle = (i / 100) * 2 * Math.PI;
          const cos_t = Math.cos(angle);
          const sin_t = Math.sin(angle);
          
          const denom = Math.sqrt(1 - rho * rho);
          const x = centerX + (m * denom * cos_t - m * rho * denom * sin_t);
          const y = centerY + (n * rho * denom * cos_t + n * denom * sin_t);
          
          if (Math.abs(x - centerX) < 200 && Math.abs(y - centerY) < 200) {
            ellipsePoints.push(`${x},${y}`);
          }
        }
        
        if (ellipsePoints.length > 10) {
          const hue = (idx / rhoValues.length) * 360;
          elements.push(
            <polyline
              key={`ellipse-${idx}`}
              points={ellipsePoints.join(' ')}
              fill="none"
              stroke={`hsl(${hue}, 70%, 50%)`}
              strokeWidth="0.5"
            />
          );
        }
      });
    } else if (visualizationType === 'ellipse-tangent-rect') {
      const a = 1.2 * scale;
      const b = 0.8 * scale;
      
      const ellipsePoints: string[] = [];
      for (let i = 0; i <= 100; i++) {
        const theta = (i / 100) * 2 * Math.PI;
        const x = centerX + a * Math.cos(theta);
        const y = centerY + b * Math.sin(theta);
        ellipsePoints.push(`${x},${y}`);
      }
      elements.push(
        <polyline
          key="ellipse-main"
          points={ellipsePoints.join(' ')}
          fill="none"
          stroke="#000"
          strokeWidth="2"
        />
      );

      if (showConstruction) {
        for (let i = 0; i < 90; i += 2) {
          const theta = (i / 90) * Math.PI / 2;
          const contour_x = a * Math.cos(theta);
          const contour_y = b * Math.sin(theta);
          
          const gradX = 2 * contour_x / (a * a);
          const gradY = 2 * contour_y / (b * b);
          const gradNorm = Math.sqrt(gradX * gradX + gradY * gradY);
          
          const d1 = Math.sqrt((gradX * gradX * a * a + gradY * gradY * b * b) / (gradNorm * gradNorm));
          const d2 = Math.sqrt(a * a + b * b - d1 * d1);
          
          const rectAngle = Math.atan2(gradY, gradX);
          
          const corners = [
            { x: -d1, y: -d2 },
            { x: d1, y: -d2 },
            { x: d1, y: d2 },
            { x: -d1, y: d2 },
            { x: -d1, y: -d2 }
          ];
          
          const rotatedCorners = corners.map(corner => ({
            x: centerX + corner.x * Math.cos(rectAngle) - corner.y * Math.sin(rectAngle),
            y: centerY + corner.x * Math.sin(rectAngle) + corner.y * Math.cos(rectAngle)
          }));
          
          const hue = (i / 90) * 360;
          elements.push(
            <polyline
              key={`rect-${i}`}
              points={rotatedCorners.map(p => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke={`hsl(${hue}, 70%, 60%)`}
              strokeWidth="0.5"
            />
          );
        }
      }
    }

    return elements;
  }, [visualizationType, eccentricity, showConstruction]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🌀 圆锥曲线与椭圆族</h3>
        <p className="text-slate-600 text-sm">
          探索离心率、椭圆切线、以及椭圆与矩形的互切关系
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">可视化类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setVisualizationType('eccentricity')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'eccentricity'
                    ? 'bg-indigo-500 text-white shadow-md'
                    : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                }`}
              >
                离心率族
              </button>
              <button
                onClick={() => setVisualizationType('ellipse-tangent')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'ellipse-tangent'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                椭圆切线
              </button>
              <button
                onClick={() => setVisualizationType('rect-tangent-ellipse')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'rect-tangent-ellipse'
                    ? 'bg-pink-500 text-white shadow-md'
                    : 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                }`}
              >
                矩形→椭圆族
              </button>
              <button
                onClick={() => setVisualizationType('ellipse-tangent-rect')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'ellipse-tangent-rect'
                    ? 'bg-rose-500 text-white shadow-md'
                    : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                }`}
              >
                椭圆→矩形族
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showConstruction}
              onChange={(e) => setShowConstruction(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            <span className="text-sm text-slate-700">显示辅助线</span>
          </label>
        </div>

        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-indigo-900 mb-2">
            {visualizationType === 'eccentricity' && '离心率e决定圆锥曲线类型'}
            {visualizationType === 'ellipse-tangent' && '椭圆在每点的切线'}
            {visualizationType === 'rect-tangent-ellipse' && '与矩形相切的椭圆族'}
            {visualizationType === 'ellipse-tangent-rect' && '与椭圆相切的矩形族'}
          </h4>
          <div className="text-xs text-indigo-700 space-y-1">
            {visualizationType === 'eccentricity' && (
              <>
                <p>• e = 0: 圆</p>
                <p>• 0 &lt; e &lt; 1: 椭圆</p>
                <p>• e = 1: 抛物线</p>
                <p>• e &gt; 1: 双曲线</p>
                <p className="mt-2">公式: y² - (e² - 1)x² - 2x = 0</p>
              </>
            )}
            {visualizationType === 'ellipse-tangent' && (
              <>
                <p>椭圆方程: x²/a² + y²/b² = 1</p>
                <p>P点(x₀,y₀)处切线:</p>
                <p>x₀x/a² + y₀y/b² = 1</p>
              </>
            )}
            {visualizationType === 'rect-tangent-ellipse' && (
              <>
                <p>给定矩形[-m, m] × [-n, n]</p>
                <p>一组与之相切的椭圆</p>
                <p>参数ρ控制椭圆形状和旋转</p>
              </>
            )}
            {visualizationType === 'ellipse-tangent-rect' && (
              <>
                <p>给定椭圆x²/a² + y²/b² = 1</p>
                <p>一组与之相切的矩形</p>
                <p>利用马氏距离和协方差矩阵</p>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          <line x1="200" y1="0" x2="200" y2="400" stroke="#ccc" strokeWidth="1" />
          <line x1="0" y1="200" x2="400" y2="200" stroke="#ccc" strokeWidth="1" />
          
          {svgElements}
        </svg>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">📐 圆锥曲线</h4>
          <p className="text-sm text-blue-800">
            平面与圆锥相交产生的曲线。离心率e是焦点到准线距离比，
            决定了曲线的开放程度和类型。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🔄 切线与包络</h4>
          <p className="text-sm text-purple-800">
            所有切线形成的包络线就是原曲线。
            椭圆与矩形的互切展示了对偶关系。
          </p>
        </div>
      </div>
    </div>
  );
}
