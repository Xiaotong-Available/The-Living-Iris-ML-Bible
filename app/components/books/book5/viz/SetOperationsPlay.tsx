'use client';
import { useState } from 'react';

type Operation = 'intersection' | 'union' | 'difference' | 'complement' | 'disjoint';

const operations: { key: Operation; label: string; symbol: string; desc: string }[] = [
  { key: 'intersection', label: '积事件', symbol: 'A ∩ B', desc: 'A和B同时发生' },
  { key: 'union', label: '和事件', symbol: 'A ∪ B', desc: 'A或B至少一个发生' },
  { key: 'difference', label: '差事件', symbol: 'A − B', desc: 'A发生但B不发生' },
  { key: 'complement', label: '对立事件', symbol: 'Ā', desc: 'A不发生' },
  { key: 'disjoint', label: '互斥事件', symbol: 'A ∩ B = ∅', desc: 'A和B不能同时发生' },
];

export default function SetOperationsPlay() {
  const [selectedOp, setSelectedOp] = useState<Operation>('intersection');

  // SVG dimensions
  const width = 320, height = 200;
  const cx1 = 120, cy = 100, cx2 = 200, r = 60;

  // Venn diagram paths
  const getHighlight = (op: Operation) => {
    switch (op) {
      case 'intersection':
        return (
          <path
            d={`M${cx1 + 40} ${cy - 50} A ${r} ${r} 0 0 1 ${cx1 + 40} ${cy + 50} A ${r} ${r} 0 0 1 ${cx1 + 40} ${cy - 50}`}
            fill="#6366f1"
            fillOpacity={0.5}
          />
        );
      case 'union':
        return (
          <>
            <circle cx={cx1} cy={cy} r={r} fill="#6366f1" fillOpacity={0.5} />
            <circle cx={cx2} cy={cy} r={r} fill="#6366f1" fillOpacity={0.5} />
          </>
        );
      case 'difference':
        return (
          <path
            d={`M ${cx1 - r} ${cy} 
               A ${r} ${r} 0 1 1 ${cx1 + r} ${cy}
               A ${r} ${r} 0 0 0 ${cx1 + 40} ${cy - 50}
               A ${r} ${r} 0 0 0 ${cx1 + 40} ${cy + 50}
               A ${r} ${r} 0 0 0 ${cx1 - r} ${cy}`}
            fill="#6366f1"
            fillOpacity={0.5}
            clipPath="url(#clipA)"
          />
        );
      case 'complement':
        return (
          <>
            <rect x={20} y={20} width={280} height={160} fill="#6366f1" fillOpacity={0.3} />
            <circle cx={cx1} cy={cy} r={r} fill="white" />
          </>
        );
      case 'disjoint':
        return (
          <>
            <circle cx={80} cy={cy} r={50} fill="#6366f1" fillOpacity={0.4} />
            <circle cx={240} cy={cy} r={50} fill="#f59e0b" fillOpacity={0.4} />
          </>
        );
      default:
        return null;
    }
  };

  const getFormula = (op: Operation) => {
    switch (op) {
      case 'intersection': return 'Pr(A ∩ B) = Pr(A, B)';
      case 'union': return 'Pr(A ∪ B) = Pr(A) + Pr(B) − Pr(A ∩ B)';
      case 'difference': return 'Pr(A − B) = Pr(A) − Pr(A ∩ B)';
      case 'complement': return 'Pr(Ā) = 1 − Pr(A)';
      case 'disjoint': return 'Pr(A ∩ B) = 0，Pr(A ∪ B) = Pr(A) + Pr(B)';
    }
  };

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 事件集合运算</h3>
        <p className="text-sm text-slate-500">通过维恩图理解事件之间的关系</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择运算</div>
            <div className="space-y-2">
              {operations.map(op => (
                <button
                  key={op.key}
                  onClick={() => setSelectedOp(op.key)}
                  className={`w-full px-3 py-2 rounded-lg text-left text-sm transition ${
                    selectedOp === op.key
                      ? 'bg-rose-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{op.label}</span>
                    <span className={`font-mono ${selectedOp === op.key ? 'text-rose-100' : 'text-slate-400'}`}>
                      {op.symbol}
                    </span>
                  </div>
                  <div className={`text-xs ${selectedOp === op.key ? 'text-rose-100' : 'text-slate-400'}`}>
                    {op.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Formula */}
          <div className="bg-rose-100 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-800 mb-2">概率公式</div>
            <div className="text-xs text-rose-700 font-mono">
              {getFormula(selectedOp)}
            </div>
          </div>
        </div>

        {/* Venn Diagram */}
        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm font-medium text-slate-700 mb-2 text-center">
            {operations.find(o => o.key === selectedOp)?.label} 维恩图
          </div>
          
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-sm mx-auto">
            {/* Background */}
            <rect x={10} y={10} width={width - 20} height={height - 20} fill="#fafafa" stroke="#e2e8f0" rx={8} />
            
            {/* Sample space label */}
            <text x={25} y={30} fontSize="12" fill="#64748b">Ω</text>

            {/* Highlight */}
            {getHighlight(selectedOp)}

            {/* Circle outlines */}
            {selectedOp !== 'disjoint' ? (
              <>
                <circle cx={cx1} cy={cy} r={r} fill="none" stroke="#6366f1" strokeWidth={2} />
                <circle cx={cx2} cy={cy} r={r} fill="none" stroke="#f59e0b" strokeWidth={2} />
                <text x={cx1 - 25} y={cy + 5} fontSize="14" fill="#6366f1" fontWeight="bold">A</text>
                <text x={cx2 + 15} y={cy + 5} fontSize="14" fill="#f59e0b" fontWeight="bold">B</text>
              </>
            ) : (
              <>
                <circle cx={80} cy={cy} r={50} fill="none" stroke="#6366f1" strokeWidth={2} />
                <circle cx={240} cy={cy} r={50} fill="none" stroke="#f59e0b" strokeWidth={2} />
                <text x={70} y={cy + 5} fontSize="14" fill="#6366f1" fontWeight="bold">A</text>
                <text x={230} y={cy + 5} fontSize="14" fill="#f59e0b" fontWeight="bold">B</text>
              </>
            )}

            {selectedOp === 'complement' && (
              <>
                <circle cx={cx1} cy={cy} r={r} fill="none" stroke="#6366f1" strokeWidth={2} />
                <text x={cx1 - 8} y={cy + 5} fontSize="14" fill="#6366f1" fontWeight="bold">A</text>
                <text x={250} y={cy} fontSize="12" fill="#64748b">Ā (阴影)</text>
              </>
            )}
          </svg>

          {/* Examples */}
          <div className="mt-4 space-y-2">
            <div className="text-sm font-medium text-slate-700">掷骰子示例</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-indigo-50 rounded p-2">
                <div className="font-medium text-indigo-700">事件 A</div>
                <div className="text-indigo-600">点数为奇数 {'{1,3,5}'}</div>
              </div>
              <div className="bg-amber-50 rounded p-2">
                <div className="font-medium text-amber-700">事件 B</div>
                <div className="text-amber-600">点数小于4 {'{1,2,3}'}</div>
              </div>
            </div>
            <div className="bg-slate-50 rounded p-2 text-xs">
              {selectedOp === 'intersection' && (
                <div>A ∩ B = {'{1,3}'}，Pr(A ∩ B) = 2/6 = 1/3</div>
              )}
              {selectedOp === 'union' && (
                <div>A ∪ B = {'{1,2,3,5}'}，Pr(A ∪ B) = 4/6 = 2/3</div>
              )}
              {selectedOp === 'difference' && (
                <div>A − B = {'{5}'}，Pr(A − B) = 1/6</div>
              )}
              {selectedOp === 'complement' && (
                <div>Ā = {'{2,4,6}'}，Pr(Ā) = 3/6 = 1/2</div>
              )}
              {selectedOp === 'disjoint' && (
                <div>若 A={'{1,3}'}, B={'{2,4}'}，则 A ∩ B = ∅，互斥</div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>事件运算</strong>基于集合运算。<strong>积事件</strong>(∩)表示"且"，<strong>和事件</strong>(∪)表示"或"，
        <strong>对立事件</strong>(Ā)表示"非"。<strong>互斥事件</strong>不能同时发生。
      </div>
    </div>
  );
}
