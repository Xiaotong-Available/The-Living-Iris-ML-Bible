'use client';
import { useState } from 'react';

type Operation = 'intersection' | 'union' | 'difference' | 'complement' | 'disjoint';

const operations: { key: Operation; label: string; symbol: string; desc: string }[] = [
  { key: 'intersection', label: '绉簨浠?, symbol: 'A 鈭?B', desc: 'A鍜孊鍚屾椂鍙戠敓' },
  { key: 'union', label: '鍜屼簨浠?, symbol: 'A 鈭?B', desc: 'A鎴朆鑷冲皯涓€涓彂鐢? },
  { key: 'difference', label: '宸簨浠?, symbol: 'A 鈭?B', desc: 'A鍙戠敓浣咮涓嶅彂鐢? },
  { key: 'complement', label: '瀵圭珛浜嬩欢', symbol: '膧', desc: 'A涓嶅彂鐢? },
  { key: 'disjoint', label: '浜掓枼浜嬩欢', symbol: 'A 鈭?B = 鈭?, desc: 'A鍜孊涓嶈兘鍚屾椂鍙戠敓' },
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
      case 'intersection': return 'Pr(A 鈭?B) = Pr(A, B)';
      case 'union': return 'Pr(A 鈭?B) = Pr(A) + Pr(B) 鈭?Pr(A 鈭?B)';
      case 'difference': return 'Pr(A 鈭?B) = Pr(A) 鈭?Pr(A 鈭?B)';
      case 'complement': return 'Pr(膧) = 1 鈭?Pr(A)';
      case 'disjoint': return 'Pr(A 鈭?B) = 0锛孭r(A 鈭?B) = Pr(A) + Pr(B)';
    }
  };

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 浜嬩欢闆嗗悎杩愮畻</h3>
        <p className="text-sm text-slate-500">閫氳繃缁存仼鍥剧悊瑙ｄ簨浠朵箣闂寸殑鍏崇郴</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨杩愮畻</div>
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
            <div className="text-sm font-medium text-rose-800 mb-2">姒傜巼鍏紡</div>
            <div className="text-xs text-rose-700 font-mono">
              {getFormula(selectedOp)}
            </div>
          </div>
        </div>

        {/* Venn Diagram */}
        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm font-medium text-slate-700 mb-2 text-center">
            {operations.find(o => o.key === selectedOp)?.label} 缁存仼鍥?
          </div>
          
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-sm mx-auto">
            {/* Background */}
            <rect x={10} y={10} width={width - 20} height={height - 20} fill="#fafafa" stroke="#e2e8f0" rx={8} />
            
            {/* Sample space label */}
            <text x={25} y={30} fontSize="12" fill="#64748b">惟</text>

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
                <text x={250} y={cy} fontSize="12" fill="#64748b">膧 (闃村奖)</text>
              </>
            )}
          </svg>

          {/* Examples */}
          <div className="mt-4 space-y-2">
            <div className="text-sm font-medium text-slate-700">鎺烽瀛愮ず渚?/div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-indigo-50 rounded p-2">
                <div className="font-medium text-indigo-700">浜嬩欢 A</div>
                <div className="text-indigo-600">鐐规暟涓哄鏁?{'{1,3,5}'}</div>
              </div>
              <div className="bg-amber-50 rounded p-2">
                <div className="font-medium text-amber-700">浜嬩欢 B</div>
                <div className="text-amber-600">鐐规暟灏忎簬4 {'{1,2,3}'}</div>
              </div>
            </div>
            <div className="bg-slate-50 rounded p-2 text-xs">
              {selectedOp === 'intersection' && (
                <div>A 鈭?B = {'{1,3}'}锛孭r(A 鈭?B) = 2/6 = 1/3</div>
              )}
              {selectedOp === 'union' && (
                <div>A 鈭?B = {'{1,2,3,5}'}锛孭r(A 鈭?B) = 4/6 = 2/3</div>
              )}
              {selectedOp === 'difference' && (
                <div>A 鈭?B = {'{5}'}锛孭r(A 鈭?B) = 1/6</div>
              )}
              {selectedOp === 'complement' && (
                <div>膧 = {'{2,4,6}'}锛孭r(膧) = 3/6 = 1/2</div>
              )}
              {selectedOp === 'disjoint' && (
                <div>鑻?A={'{1,3}'}, B={'{2,4}'}锛屽垯 A 鈭?B = 鈭咃紝浜掓枼</div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>浜嬩欢杩愮畻</strong>鍩轰簬闆嗗悎杩愮畻銆?strong>绉簨浠?/strong>(鈭?琛ㄧず"涓?锛?strong>鍜屼簨浠?/strong>(鈭?琛ㄧず"鎴?锛?
        <strong>瀵圭珛浜嬩欢</strong>(膧)琛ㄧず"闈?銆?strong>浜掓枼浜嬩欢</strong>涓嶈兘鍚屾椂鍙戠敓銆?
      </div>
    </div>
  );
}
