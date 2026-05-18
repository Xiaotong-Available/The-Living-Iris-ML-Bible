'use client';
import { useState } from 'react';

export default function RGBVectorPlay() {
  const [r, setR] = useState(100);
  const [g, setG] = useState(150);
  const [b, setB] = useState(200);

  const colorHex = `rgb(${r}, ${g}, ${b})`;
  const magnitude = Math.sqrt(r * r + g * g + b * b);
  const maxMag = Math.sqrt(255 * 255 * 3);

  // Preset colors
  const presets = [
    { name: '红', r: 255, g: 0, b: 0 },
    { name: '绿', r: 0, g: 255, b: 0 },
    { name: '蓝', r: 0, g: 0, b: 255 },
    { name: '黄', r: 255, g: 255, b: 0 },
    { name: '青', r: 0, g: 255, b: 255 },
    { name: '紫', r: 255, g: 0, b: 255 },
    { name: '白', r: 255, g: 255, b: 255 },
    { name: '黑', r: 0, g: 0, b: 0 },
  ];

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 RGB 颜色向量</h3>
        <p className="text-sm text-slate-500">每种颜色 = 三维向量 [R, G, B]ᵀ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">调节 RGB 分量</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-red-500 font-medium">R = {r}</span>
                </div>
                <input type="range" min="0" max="255" step="1" value={r}
                  onChange={(e) => setR(parseInt(e.target.value))}
                  className="w-full accent-red-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-green-500 font-medium">G = {g}</span>
                </div>
                <input type="range" min="0" max="255" step="1" value={g}
                  onChange={(e) => setG(parseInt(e.target.value))}
                  className="w-full accent-green-500" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-blue-500 font-medium">B = {b}</span>
                </div>
                <input type="range" min="0" max="255" step="1" value={b}
                  onChange={(e) => setB(parseInt(e.target.value))}
                  className="w-full accent-blue-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">预设颜色</div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p, i) => (
                <button key={i}
                  onClick={() => { setR(p.r); setG(p.g); setB(p.b); }}
                  className="w-10 h-10 rounded-lg shadow border-2 border-white"
                  style={{ backgroundColor: `rgb(${p.r}, ${p.g}, ${p.b})` }}
                  title={p.name} />
              ))}
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: colorHex }}>
            <div className="text-center" style={{ color: (r + g + b) / 3 > 128 ? '#1e293b' : 'white' }}>
              <div className="text-sm">当前颜色</div>
              <div className="font-mono text-lg font-bold">
                rgb({r}, {g}, {b})
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">颜色向量</div>
            <div className="font-mono text-lg text-center bg-slate-50 rounded p-2">
              c = [{r}, {g}, {b}]ᵀ
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              ‖c‖ = {magnitude.toFixed(1)} / {maxMag.toFixed(1)}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">向量运算示例</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 颜色混合 = 向量加法</div>
              <div>• 变亮/变暗 = 标量乘法</div>
              <div>• 颜色相似度 = 余弦相似度</div>
              <div>• 色差 = 向量距离</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">RGB 三维颜色空间</div>
          <svg viewBox="0 0 280 280" className="w-full">
            <defs>
              <pattern id="gridRGB" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="280" height="280" fill="url(#gridRGB)" />

            {/* 3D cube projection */}
            <g transform="translate(140, 150)">
              {/* Cube edges */}
              <line x1="0" y1="0" x2="80" y2="0" stroke="#ef4444" strokeWidth="2" />
              <line x1="0" y1="0" x2="0" y2="-80" stroke="#22c55e" strokeWidth="2" />
              <line x1="0" y1="0" x2="-40" y2="40" stroke="#3b82f6" strokeWidth="2" />
              
              <line x1="80" y1="0" x2="80" y2="-80" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="80" y1="0" x2="40" y2="40" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="0" y1="-80" x2="80" y2="-80" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="0" y1="-80" x2="-40" y2="-40" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="-40" y1="40" x2="-40" y2="-40" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="-40" y1="40" x2="40" y2="40" stroke="#e2e8f0" strokeWidth="1" />
              
              <line x1="80" y1="-80" x2="40" y2="-40" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="-40" y1="-40" x2="40" y2="-40" stroke="#e2e8f0" strokeWidth="1" />
              <line x1="40" y1="40" x2="40" y2="-40" stroke="#e2e8f0" strokeWidth="1" />

              {/* Axis labels */}
              <text x="90" y="5" fontSize="12" fill="#ef4444" fontWeight="bold">R</text>
              <text x="5" y="-85" fontSize="12" fill="#22c55e" fontWeight="bold">G</text>
              <text x="-55" y="55" fontSize="12" fill="#3b82f6" fontWeight="bold">B</text>

              {/* Current color point */}
              {(() => {
                const px = (r / 255) * 80 - (b / 255) * 40;
                const py = -(g / 255) * 80 + (b / 255) * 40;
                return (
                  <>
                    <line x1="0" y1="0" x2={px} y2={py}
                      stroke={colorHex} strokeWidth="3" strokeDasharray="4 2" />
                    <circle cx={px} cy={py} r="10"
                      fill={colorHex} stroke="white" strokeWidth="3" />
                  </>
                );
              })()}

              {/* Origin */}
              <circle cx="0" cy="0" r="4" fill="#374151" />
              <text x="5" y="15" fontSize="10" fill="#64748b">黑(0,0,0)</text>
              
              {/* White corner */}
              <text x="45" y="-45" fontSize="9" fill="#64748b">白</text>
            </g>

            {/* Color bar */}
            <g transform="translate(20, 240)">
              <rect x="0" y="0" width={r / 255 * 80} height="12" fill="#ef4444" rx="2" />
              <rect x="80" y="0" width={g / 255 * 80} height="12" fill="#22c55e" rx="2" />
              <rect x="160" y="0" width={b / 255 * 80} height="12" fill="#3b82f6" rx="2" />
            </g>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            颜色空间是 [0,255]³ 的立方体
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>生活中的向量</strong>：RGB 颜色、GPS 坐标、股票价格序列...数据无处不在，向量无处不在。
      </div>
    </div>
  );
}
