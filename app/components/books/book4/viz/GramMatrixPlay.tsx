'use client';
import { useState } from 'react';

export default function GramMatrixPlay() {
  const [gramType, setGramType] = useState<'XTX' | 'XXT'>('XTX');

  // Sample vectors (columns of X)
  const X = {
    cols: [
      { x: 2, y: 1 },   // x₁
      { x: 1, y: 2 },   // x₂
      { x: -1, y: 1 },  // x₃
    ]
  };

  const vectors = X.cols;
  const n = vectors.length;

  // Calculate Gram matrix G = XᵀX (inner products)
  const calculateGram = () => {
    const G: number[][] = [];
    for (let i = 0; i < n; i++) {
      G[i] = [];
      for (let j = 0; j < n; j++) {
        G[i][j] = vectors[i].x * vectors[j].x + vectors[i].y * vectors[j].y;
      }
    }
    return G;
  };

  const G = calculateGram();

  // Calculate norms and angles
  const norms = vectors.map(v => Math.sqrt(v.x ** 2 + v.y ** 2));
  
  const scale = 40;
  const cx = 120, cy = 120;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const colors = ['#3b82f6', '#10b981', '#f59e0b'];

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 格拉姆矩阵</h3>
        <p className="text-sm text-slate-500">G = XᵀX — 内积与相似度的矩阵表示</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">格拉姆矩阵类型</div>
            <div className="flex gap-2">
              <button onClick={() => setGramType('XTX')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  gramType === 'XTX' ? 'bg-amber-500 text-white' : 'bg-slate-100'
                }`}>XᵀX (列向量内积)</button>
              <button onClick={() => setGramType('XXT')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  gramType === 'XXT' ? 'bg-amber-500 text-white' : 'bg-slate-100'
                }`}>XXᵀ (行向量内积)</button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">格拉姆矩阵 G = XᵀX</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-3 gap-1 text-center font-mono text-sm">
                  {G.flat().map((val, idx) => {
                    const i = Math.floor(idx / n);
                    const j = idx % n;
                    const isDiag = i === j;
                    return (
                      <div key={idx} 
                        className={`w-12 h-10 flex items-center justify-center rounded ${
                          isDiag ? 'bg-amber-100 font-bold' : 'bg-amber-50'
                        }`}>
                        {val}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              Gᵢⱼ = xᵢᵀxⱼ（向量内积）
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">向量范数（对角线）</div>
            <div className="flex justify-center gap-3">
              {norms.map((norm, i) => (
                <div key={i} className="text-center">
                  <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ backgroundColor: colors[i] }}></div>
                  <div className="text-xs text-slate-500">‖x{i + 1}‖²</div>
                  <div className="text-lg font-bold" style={{ color: colors[i] }}>{G[i][i]}</div>
                  <div className="text-xs text-slate-400">‖x{i + 1}‖ = {norm.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">内积解读</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• <strong>对角线 Gᵢᵢ</strong> = ‖xᵢ‖²（向量长度的平方）</div>
              <div>• <strong>非对角线 Gᵢⱼ</strong> = xᵢ·xⱼ（向量内积）</div>
              <div>• <strong>正值</strong>：夹角 {'<'} 90°</div>
              <div>• <strong>负值</strong>：夹角 {'>'} 90°</div>
              <div>• <strong>零</strong>：向量正交</div>
            </div>
          </div>

          <div className="bg-amber-100 rounded-lg p-3">
            <div className="text-sm font-medium text-amber-700">性质</div>
            <div className="text-xs text-amber-600 mt-1">
              G = XᵀX 是对称半正定矩阵，特征值 ≥ 0
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">向量可视化</div>
          <svg viewBox="0 0 240 240" className="w-full">
            <defs>
              <pattern id="gridGM" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="240" height="240" fill="url(#gridGM)" />

            <line x1="20" y1={cy} x2="220" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="220" stroke="#94a3b8" strokeWidth="1" />

            {/* Vectors */}
            {vectors.map((v, i) => (
              <g key={i}>
                <line x1={cx} y1={cy}
                  x2={toScreen(v.x, v.y).x}
                  y2={toScreen(v.x, v.y).y}
                  stroke={colors[i]} strokeWidth="3" markerEnd={`url(#arrow${i})`} />
                <text x={toScreen(v.x, v.y).x + 8} y={toScreen(v.x, v.y).y - 5}
                  fontSize="12" fill={colors[i]} fontWeight="600">x{i + 1}</text>
              </g>
            ))}

            {/* Arrow markers */}
            <defs>
              {colors.map((color, i) => (
                <marker key={i} id={`arrow${i}`} markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill={color} />
                </marker>
              ))}
            </defs>

            <circle cx={cx} cy={cy} r="3" fill="#374151" />
          </svg>

          <div className="mt-4 bg-slate-50 rounded p-3">
            <div className="text-sm font-medium text-slate-700 mb-2">向量坐标</div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {vectors.map((v, i) => (
                <div key={i} className="text-center">
                  <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ backgroundColor: colors[i] }}></div>
                  <div className="font-mono">({v.x}, {v.y})</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 bg-slate-50 rounded p-3">
            <div className="text-sm font-medium text-slate-700 mb-2">余弦相似度</div>
            <div className="text-xs text-slate-600">
              cos(x₁, x₂) = {G[0][1]} / ({norms[0].toFixed(2)} × {norms[1].toFixed(2)}) = {(G[0][1] / (norms[0] * norms[1])).toFixed(3)}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>应用</strong>：核方法中的核矩阵就是格拉姆矩阵，PCA 可通过格拉姆矩阵的特征分解实现。
      </div>
    </div>
  );
}
