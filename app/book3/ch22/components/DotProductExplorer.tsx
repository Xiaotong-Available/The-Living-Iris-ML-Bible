'use client';

import { useState } from 'react';

const DotProductExplorer = () => {
  const [vectorAX, setVectorAX] = useState(4);
  const [vectorAY, setVectorAY] = useState(1);
  const [vectorBX, setVectorBX] = useState(1);
  const [vectorBY, setVectorBY] = useState(3);
  const [showProjection, setShowProjection] = useState(true);
  const [showAngle, setShowAngle] = useState(true);

  const dotProduct = vectorAX * vectorBX + vectorAY * vectorBY;
  const magnitudeA = Math.sqrt(vectorAX ** 2 + vectorAY ** 2);
  const magnitudeB = Math.sqrt(vectorBX ** 2 + vectorBY ** 2);
  const cosTheta = magnitudeA > 0 && magnitudeB > 0 ? dotProduct / (magnitudeA * magnitudeB) : 0;
  const theta = Math.acos(Math.max(-1, Math.min(1, cosTheta)));
  const thetaDegrees = (theta * 180) / Math.PI;

  const projectionLength = magnitudeB > 0 ? dotProduct / magnitudeB : 0;
  const projectionX = magnitudeB > 0 ? (vectorBX / magnitudeB) * projectionLength : 0;
  const projectionY = magnitudeB > 0 ? (vectorBY / magnitudeB) * projectionLength : 0;

  const scale = 40;
  const originX = 250;
  const originY = 250;

  const getRelationship = () => {
    if (Math.abs(dotProduct) < 0.01) {
      return { text: '垂直', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-500' };
    } else if (dotProduct > 0) {
      return { text: '锐角（同向）', color: 'text-green-700', bg: 'bg-green-50', border: 'border-green-500' };
    } else {
      return { text: '钝角（反向）', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-500' };
    }
  };

  const relationship = getRelationship();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-800 mb-2">点积与夹角交互探索</h3>
        <p className="text-sm text-slate-600">
          动态调节向量，观察点积、夹角和投影的实时变化
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-blue-700 mb-2">
            ⃗a_x: {vectorAX}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="0.5"
            value={vectorAX}
            onChange={(e) => setVectorAX(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-blue-700 mb-2">
            ⃗a_y: {vectorAY}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="0.5"
            value={vectorAY}
            onChange={(e) => setVectorAY(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-red-700 mb-2">
            ⃗b_x: {vectorBX}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="0.5"
            value={vectorBX}
            onChange={(e) => setVectorBX(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-red-700 mb-2">
            ⃗b_y: {vectorBY}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="0.5"
            value={vectorBY}
            onChange={(e) => setVectorBY(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex gap-4 mb-4">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={showAngle}
            onChange={(e) => setShowAngle(e.target.checked)}
            className="rounded"
          />
          显示夹角
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={showProjection}
            onChange={(e) => setShowProjection(e.target.checked)}
            className="rounded"
          />
          显示投影
        </label>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-4">
        <svg width="500" height="500" className="w-full border border-slate-200 rounded-lg bg-slate-50">
          <defs>
            <marker id="arrow-a-dot" markerWidth="10" markerHeight="10" 
              refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
            </marker>
            <marker id="arrow-b-dot" markerWidth="10" markerHeight="10" 
              refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
            </marker>
            <marker id="arrow-proj" markerWidth="10" markerHeight="10" 
              refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#7c3aed" />
            </marker>
          </defs>

          <line x1="50" y1={originY} x2="450" y2={originY} stroke="#cbd5e1" strokeWidth="1" />
          <line x1={originX} y1="50" x2={originX} y2="450" stroke="#cbd5e1" strokeWidth="1" />

          {showProjection && magnitudeB > 0 && (
            <g>
              <line
                x1={originX + vectorAX * scale}
                y1={originY - vectorAY * scale}
                x2={originX + projectionX * scale}
                y2={originY - projectionY * scale}
                stroke="#7c3aed"
                strokeWidth="1.5"
                strokeDasharray="3,3"
                opacity="0.5"
              />
              <line
                x1={originX}
                y1={originY}
                x2={originX + projectionX * scale - 5}
                y2={originY - projectionY * scale}
                stroke="#7c3aed"
                strokeWidth="3"
                markerEnd="url(#arrow-proj)"
              />
              <text
                x={originX + (projectionX * scale) / 2}
                y={originY - (projectionY * scale) / 2 + 20}
                className="text-xs font-bold"
                fill="#7c3aed"
              >
                投影
              </text>
            </g>
          )}

          <line
            x1={originX}
            y1={originY}
            x2={originX + vectorAX * scale - 5}
            y2={originY - vectorAY * scale}
            stroke="#2563eb"
            strokeWidth="3.5"
            markerEnd="url(#arrow-a-dot)"
          />
          <text
            x={originX + vectorAX * scale + 10}
            y={originY - vectorAY * scale - 10}
            className="text-sm font-bold"
            fill="#2563eb"
          >
            ⃗a [{vectorAX.toFixed(1)}, {vectorAY.toFixed(1)}]
          </text>

          <line
            x1={originX}
            y1={originY}
            x2={originX + vectorBX * scale - 5}
            y2={originY - vectorBY * scale}
            stroke="#dc2626"
            strokeWidth="3.5"
            markerEnd="url(#arrow-b-dot)"
          />
          <text
            x={originX + vectorBX * scale + 10}
            y={originY - vectorBY * scale + 20}
            className="text-sm font-bold"
            fill="#dc2626"
          >
            ⃗b [{vectorBX.toFixed(1)}, {vectorBY.toFixed(1)}]
          </text>

          {showAngle && magnitudeA > 0 && magnitudeB > 0 && (
            <g>
              <path
                d={`M ${originX + 40} ${originY} A 40 40 0 0 ${vectorAY * vectorBX - vectorAX * vectorBY >= 0 ? 1 : 0} ${
                  originX + 40 * Math.cos(-Math.atan2(vectorAY, vectorAX))
                } ${originY + 40 * Math.sin(-Math.atan2(vectorAY, vectorAX))}`}
                fill="none"
                stroke="#16a34a"
                strokeWidth="2"
                opacity="0.6"
              />
              <text
                x={originX + 50}
                y={originY - 10}
                className="text-xs font-bold"
                fill="#16a34a"
              >
                θ
              </text>
            </g>
          )}

          <circle cx={originX} cy={originY} r="4" fill="#1e293b" />
          <text x={originX - 10} y={originY + 20} className="text-xs" fill="#1e293b">O</text>
        </svg>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 p-4 rounded-lg border-2 border-slate-300">
            <h4 className="font-semibold text-slate-800 mb-3">计算结果</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">点积 ⃗a · ⃗b</span>
                <span className="font-mono font-bold text-lg text-slate-800">
                  {dotProduct.toFixed(2)}
                </span>
              </div>
              <div className="text-xs text-slate-500 italic">
                = {vectorAX.toFixed(1)} × {vectorBX.toFixed(1)} + {vectorAY.toFixed(1)} × {vectorBY.toFixed(1)}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-2 border-blue-300">
            <h4 className="font-semibold text-blue-800 mb-3">向量模长</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">||⃗a||</span>
                <span className="font-mono font-bold text-blue-700">
                  {magnitudeA.toFixed(3)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">||⃗b||</span>
                <span className="font-mono font-bold text-red-700">
                  {magnitudeB.toFixed(3)}
                </span>
              </div>
            </div>
          </div>

          <div className={`p-4 rounded-lg border-2 ${relationship.bg} ${relationship.border}`}>
            <h4 className="font-semibold text-slate-800 mb-3">夹角</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">θ (弧度)</span>
                <span className="font-mono font-bold text-lg text-slate-800">
                  {theta.toFixed(3)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">θ (角度)</span>
                <span className="font-mono font-bold text-lg text-slate-800">
                  {thetaDegrees.toFixed(1)}°
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">cos(θ)</span>
                <span className="font-mono font-bold text-slate-800">
                  {cosTheta.toFixed(3)}
                </span>
              </div>
              <div className={`mt-2 pt-2 border-t-2 ${relationship.border} flex justify-between items-center`}>
                <span className="text-slate-600 font-semibold">关系</span>
                <span className={`font-bold text-lg ${relationship.color}`}>
                  {relationship.text}
                </span>
              </div>
            </div>
          </div>

          {showProjection && (
            <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-lg border-2 border-purple-300">
              <h4 className="font-semibold text-purple-800 mb-3">⃗a在⃗b上的投影</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">投影长度</span>
                  <span className="font-mono font-bold text-purple-700">
                    {projectionLength.toFixed(3)}
                  </span>
                </div>
                <div className="text-xs text-slate-500 italic">
                  = (⃗a · ⃗b) / ||⃗b|| = {dotProduct.toFixed(2)} / {magnitudeB.toFixed(3)}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <h4 className="font-semibold text-green-900 mb-2">⃗a · ⃗b {'>'} 0</h4>
          <p className="text-sm text-slate-700">
            夹角 {'<'} 90°，两向量大致同向
          </p>
        </div>

        <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
          <h4 className="font-semibold text-amber-900 mb-2">⃗a · ⃗b = 0</h4>
          <p className="text-sm text-slate-700">
            夹角 = 90°，两向量垂直
          </p>
        </div>

        <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <h4 className="font-semibold text-red-900 mb-2">⃗a · ⃗b {'<'} 0</h4>
          <p className="text-sm text-slate-700">
            夹角 {'>'} 90°，两向量大致反向
          </p>
        </div>
      </div>

      <div className="mt-4 bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
        <h4 className="font-semibold text-blue-900 mb-2">🎯 探索建议</h4>
        <ul className="text-sm text-slate-700 space-y-1">
          <li>• 尝试让点积为0，观察两向量的位置关系</li>
          <li>• 固定⃗b，旋转⃗a，观察点积和夹角的变化规律</li>
          <li>• 改变向量长度，观察对点积的影响</li>
          <li>• 观察投影长度与夹角的关系</li>
        </ul>
      </div>
    </div>
  );
};

export default DotProductExplorer;
