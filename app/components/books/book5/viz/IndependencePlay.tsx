'use client';
import { useState } from 'react';

type RelationType = 'general' | 'disjoint' | 'independent';

const relations: { key: RelationType; label: string; desc: string }[] = [
  { key: 'general', label: '一般情况', desc: 'A和B有交集，但不独立' },
  { key: 'disjoint', label: '互斥', desc: 'A∩B = ∅，不能同时发生' },
  { key: 'independent', label: '独立', desc: 'A发生不影响B的概率' },
];

export default function IndependencePlay() {
  const [relation, setRelation] = useState<RelationType>('general');
  const [prA, setPrA] = useState(0.4);
  const [prB, setPrB] = useState(0.5);

  // Calculate probabilities based on relation
  const getProbs = () => {
    switch (relation) {
      case 'disjoint':
        return {
          prAB: 0,
          prAorB: Math.min(1, prA + prB),
          prAgivenB: 0,
          prBgivenA: 0,
        };
      case 'independent':
        return {
          prAB: prA * prB,
          prAorB: prA + prB - prA * prB,
          prAgivenB: prA,
          prBgivenA: prB,
        };
      default: // general
        const overlap = Math.min(prA, prB) * 0.5; // Some overlap
        return {
          prAB: overlap,
          prAorB: prA + prB - overlap,
          prAgivenB: prB > 0 ? overlap / prB : 0,
          prBgivenA: prA > 0 ? overlap / prA : 0,
        };
    }
  };

  const probs = getProbs();

  // SVG dimensions
  const width = 280, height = 160;
  const cx1 = relation === 'disjoint' ? 85 : 105;
  const cx2 = relation === 'disjoint' ? 195 : 175;
  const cy = 80, r = 50;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 独立 vs 互斥 vs 一般</h3>
        <p className="text-sm text-slate-500">理解三种事件关系的本质区别</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择关系类型</div>
            <div className="space-y-2">
              {relations.map(r => (
                <button
                  key={r.key}
                  onClick={() => setRelation(r.key)}
                  className={`w-full px-3 py-2 rounded-lg text-left text-sm transition ${
                    relation === r.key
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <div className="font-medium">{r.label}</div>
                  <div className={`text-xs ${relation === r.key ? 'text-blue-100' : 'text-slate-400'}`}>
                    {r.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">边缘概率</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span className="text-indigo-600">Pr(A)</span>
                  <span className="font-mono">{prA.toFixed(2)}</span>
                </div>
                <input
                  type="range" min={0.1} max={0.9} step={0.1}
                  value={prA}
                  onChange={(e) => setPrA(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span className="text-amber-600">Pr(B)</span>
                  <span className="font-mono">{prB.toFixed(2)}</span>
                </div>
                <input
                  type="range" min={0.1} max={0.9} step={0.1}
                  value={prB}
                  onChange={(e) => setPrB(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          </div>

          {/* Key formula */}
          <div className={`rounded-lg p-4 ${
            relation === 'independent' ? 'bg-green-100' : 
            relation === 'disjoint' ? 'bg-red-100' : 'bg-blue-100'
          }`}>
            <div className="text-sm font-medium mb-2" style={{
              color: relation === 'independent' ? '#047857' : 
                     relation === 'disjoint' ? '#b91c1c' : '#1d4ed8'
            }}>
              关键特征
            </div>
            <div className="text-xs font-mono" style={{
              color: relation === 'independent' ? '#065f46' : 
                     relation === 'disjoint' ? '#991b1b' : '#1e40af'
            }}>
              {relation === 'independent' && 'Pr(A∩B) = Pr(A) × Pr(B)'}
              {relation === 'disjoint' && 'Pr(A∩B) = 0'}
              {relation === 'general' && 'Pr(A∩B) ≠ Pr(A)×Pr(B) 且 ≠ 0'}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          {/* Venn Diagram */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              维恩图 - {relations.find(r => r.key === relation)?.label}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-sm mx-auto">
              <rect x={10} y={10} width={width - 20} height={height - 20} fill="#fafafa" stroke="#e2e8f0" rx={8} />
              <text x={25} y={30} fontSize="12" fill="#64748b">Ω</text>

              {/* Circle A */}
              <circle cx={cx1} cy={cy} r={r} fill="#6366f1" fillOpacity={0.3} stroke="#6366f1" strokeWidth={2} />
              
              {/* Circle B */}
              <circle cx={cx2} cy={cy} r={r} fill="#f59e0b" fillOpacity={0.3} stroke="#f59e0b" strokeWidth={2} />

              {/* Intersection highlight for non-disjoint */}
              {relation !== 'disjoint' && (
                <ellipse 
                  cx={(cx1 + cx2) / 2} 
                  cy={cy} 
                  rx={relation === 'independent' ? 20 : 15} 
                  ry={35} 
                  fill={relation === 'independent' ? '#10b981' : '#8b5cf6'} 
                  fillOpacity={0.5} 
                />
              )}

              {/* Labels */}
              <text x={cx1 - 25} y={cy} fontSize="14" fill="#6366f1" fontWeight="bold">A</text>
              <text x={cx2 + 15} y={cy} fontSize="14" fill="#f59e0b" fontWeight="bold">B</text>
              
              {relation !== 'disjoint' && (
                <text x={(cx1 + cx2) / 2} y={cy + 5} textAnchor="middle" fontSize="10" fill="#374151">A∩B</text>
              )}
              
              {relation === 'disjoint' && (
                <text x={(cx1 + cx2) / 2} y={cy} textAnchor="middle" fontSize="10" fill="#ef4444">∅</text>
              )}
            </svg>
          </div>

          {/* Probability table */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">概率计算</div>
            
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500 text-xs">Pr(A ∩ B)</div>
                <div className="font-mono font-bold text-purple-600">{probs.prAB.toFixed(3)}</div>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500 text-xs">Pr(A ∪ B)</div>
                <div className="font-mono font-bold text-blue-600">{probs.prAorB.toFixed(3)}</div>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500 text-xs">Pr(A | B)</div>
                <div className="font-mono font-bold text-indigo-600">{probs.prAgivenB.toFixed(3)}</div>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500 text-xs">Pr(B | A)</div>
                <div className="font-mono font-bold text-amber-600">{probs.prBgivenA.toFixed(3)}</div>
              </div>
            </div>

            {/* Comparison with marginal */}
            <div className="mt-3 text-xs">
              {relation === 'independent' && (
                <div className="bg-green-50 text-green-700 rounded p-2">
                  ✓ Pr(A|B) = Pr(A) = {prA.toFixed(2)}，Pr(B|A) = Pr(B) = {prB.toFixed(2)}
                  <br />→ B 发生不影响 A 的概率！
                </div>
              )}
              {relation === 'disjoint' && (
                <div className="bg-red-50 text-red-700 rounded p-2">
                  ✗ Pr(A|B) = 0 ≠ Pr(A)，互斥事件<strong>不是</strong>独立的！
                  <br />→ 知道 B 发生，A 一定不发生
                </div>
              )}
              {relation === 'general' && (
                <div className="bg-blue-50 text-blue-700 rounded p-2">
                  Pr(A|B) = {probs.prAgivenB.toFixed(3)} ≠ Pr(A) = {prA.toFixed(2)}
                  <br />→ B 发生会影响 A 的概率
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong className="text-red-600">⚠️ 重要区分：</strong>
        <strong>互斥 ≠ 独立</strong>！互斥事件不能同时发生 (Pr(A∩B)=0)，
        而独立事件是 A 发生不影响 B 的概率 (Pr(A|B)=Pr(A))。
        互斥事件实际上是<strong>高度相关</strong>的——知道一个发生，另一个必不发生！
      </div>
    </div>
  );
}
