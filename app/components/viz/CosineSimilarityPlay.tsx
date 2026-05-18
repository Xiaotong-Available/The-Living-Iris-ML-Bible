'use client';
import { useState } from 'react';

export default function CosineSimilarityPlay() {
  const [angle, setAngle] = useState(30);

  // Vector A is fixed
  const vecA = { x: 2, y: 0 };
  
  // Vector B rotates
  const rad = (angle * Math.PI) / 180;
  const vecB = { x: 1.5 * Math.cos(rad), y: 1.5 * Math.sin(rad) };

  // Calculate magnitudes
  const magA = Math.sqrt(vecA.x ** 2 + vecA.y ** 2);
  const magB = Math.sqrt(vecB.x ** 2 + vecB.y ** 2);

  // Dot product
  const dotProduct = vecA.x * vecB.x + vecA.y * vecB.y;

  // Cosine similarity
  const cosSim = dotProduct / (magA * magB);

  // Correlation interpretation
  let interpretation = '';
  let interpColor = '';
  if (cosSim > 0.9) {
    interpretation = '极其相似';
    interpColor = '#10b981';
  } else if (cosSim > 0.5) {
    interpretation = '较为相似';
    interpColor = '#84cc16';
  } else if (cosSim > 0) {
    interpretation = '略微相似';
    interpColor = '#fbbf24';
  } else if (cosSim > -0.5) {
    interpretation = '略微相反';
    interpColor = '#f97316';
  } else {
    interpretation = '方向相反';
    interpColor = '#ef4444';
  }

  const scale = 60;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-lime-50 to-green-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 余弦相似度</h3>
        <p className="text-sm text-slate-500">cos(θ) = (a·b) / (‖a‖·‖b‖) — 方向相似性</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              向量夹角 θ = {angle}°
            </div>
            <input type="range" min="0" max="180" step="5" value={angle}
              onChange={(e) => setAngle(parseInt(e.target.value))}
              className="w-full accent-lime-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>0° (同向)</span>
              <span>90° (正交)</span>
              <span>180° (反向)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-lime-50 rounded-lg p-3">
              <div className="text-xs text-lime-600">余弦相似度</div>
              <div className="text-2xl font-bold text-lime-700">{cosSim.toFixed(3)}</div>
            </div>
            <div className="rounded-lg p-3" style={{ backgroundColor: interpColor + '20' }}>
              <div className="text-xs" style={{ color: interpColor }}>解释</div>
              <div className="text-lg font-bold" style={{ color: interpColor }}>{interpretation}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">计算过程</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2 space-y-1">
              <div>a = ({vecA.x}, {vecA.y})</div>
              <div>b = ({vecB.x.toFixed(2)}, {vecB.y.toFixed(2)})</div>
              <div>a·b = {dotProduct.toFixed(3)}</div>
              <div>‖a‖ = {magA.toFixed(2)}, ‖b‖ = {magB.toFixed(2)}</div>
              <div className="text-lime-600 font-bold">
                cos(θ) = {dotProduct.toFixed(3)} / ({magA.toFixed(2)} × {magB.toFixed(2)}) = {cosSim.toFixed(3)}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特殊值</div>
            <div className="grid grid-cols-3 gap-1 text-xs">
              <div className={`p-2 rounded text-center ${angle === 0 ? 'bg-emerald-100 ring-2 ring-emerald-400' : 'bg-slate-50'}`}>
                <div className="font-bold">θ = 0°</div>
                <div>cos = 1</div>
              </div>
              <div className={`p-2 rounded text-center ${angle === 90 ? 'bg-slate-200 ring-2 ring-slate-400' : 'bg-slate-50'}`}>
                <div className="font-bold">θ = 90°</div>
                <div>cos = 0</div>
              </div>
              <div className={`p-2 rounded text-center ${angle === 180 ? 'bg-rose-100 ring-2 ring-rose-400' : 'bg-slate-50'}`}>
                <div className="font-bold">θ = 180°</div>
                <div>cos = -1</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">应用场景</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 文本相似度（词向量/文档向量）</div>
              <div>• 推荐系统（用户/物品相似度）</div>
              <div>• 图像检索（特征向量匹配）</div>
              <div>• 只关心方向，不关心大小</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCS" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowA" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowB" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#10b981" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridCS)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Angle arc */}
            {angle > 0 && angle < 180 && (
              <path d={`M ${cx + 30} ${cy} A 30 30 0 ${angle > 90 ? 1 : 0} 0 ${cx + 30 * Math.cos(rad)} ${cy - 30 * Math.sin(rad)}`}
                fill="none" stroke="#f59e0b" strokeWidth="2" />
            )}
            <text x={cx + 40} y={cy - 10} fontSize="12" fill="#f59e0b">{angle}°</text>

            {/* Vector A */}
            <line x1={cx} y1={cy}
              x2={toScreen(vecA.x, vecA.y).x}
              y2={toScreen(vecA.x, vecA.y).y}
              stroke="#3b82f6" strokeWidth="4" markerEnd="url(#arrowA)" />
            <text x={toScreen(vecA.x, vecA.y).x + 10} y={toScreen(vecA.x, vecA.y).y + 5}
              fontSize="12" fill="#3b82f6" fontWeight="600">a</text>

            {/* Vector B */}
            <line x1={cx} y1={cy}
              x2={toScreen(vecB.x, vecB.y).x}
              y2={toScreen(vecB.x, vecB.y).y}
              stroke="#10b981" strokeWidth="4" markerEnd="url(#arrowB)" />
            <text x={toScreen(vecB.x, vecB.y).x + 10} y={toScreen(vecB.x, vecB.y).y - 5}
              fontSize="12" fill="#10b981" fontWeight="600">b</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Similarity indicator */}
            <rect x="200" y="240" width={80 * Math.abs(cosSim)} height="15"
              fill={cosSim >= 0 ? '#10b981' : '#ef4444'} rx="2" />
            <text x="200" y="270" fontSize="10" fill="#64748b">相似度条</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            余弦相似度只看角度，不看长度
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>与相关系数的关系</strong>：对中心化数据，相关系数 ρ = 余弦相似度。
      </div>
    </div>
  );
}
