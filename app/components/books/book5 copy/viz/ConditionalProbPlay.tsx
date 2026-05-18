'use client';
import { useState } from 'react';

export default function ConditionalProbPlay() {
  const [givenEvent, setGivenEvent] = useState<'B' | 'C'>('B');

  // Dice sample space: 1-6
  // Event B: odd numbers {1, 3, 5}
  // Event C: less than 4 {1, 2, 3}
  const sampleSpace = [1, 2, 3, 4, 5, 6];
  const eventB = [1, 3, 5]; // odd
  const eventC = [1, 2, 3]; // < 4
  const intersection = [1, 3]; // B 鈭?C

  const probB = eventB.length / sampleSpace.length; // 3/6 = 0.5
  const probC = eventC.length / sampleSpace.length; // 3/6 = 0.5
  const probBC = intersection.length / sampleSpace.length; // 2/6 = 1/3

  // Conditional probabilities
  const probC_given_B = probBC / probB; // (2/6) / (3/6) = 2/3
  const probB_given_C = probBC / probC; // (2/6) / (3/6) = 2/3

  // SVG dimensions
  const width = 360, height = 120;
  const cellW = 50, cellH = 50;

  const isInEvent = (n: number, event: number[]) => event.includes(n);

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幃 鏉′欢姒傜巼鍙鍖?/h3>
        <p className="text-sm text-slate-500">鐞嗚В"缁欏畾鏉′欢涓?鐨勬鐜囪绠?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">浜嬩欢瀹氫箟</div>
            <div className="space-y-2 text-sm">
              <div className="bg-indigo-50 rounded p-2">
                <span className="font-bold text-indigo-700">B</span>: 鐐规暟涓哄鏁?{'{1,3,5}'}
              </div>
              <div className="bg-amber-50 rounded p-2">
                <span className="font-bold text-amber-700">C</span>: 鐐规暟灏忎簬4 {'{1,2,3}'}
              </div>
              <div className="bg-emerald-50 rounded p-2">
                <span className="font-bold text-emerald-700">B鈭〤</span>: {'{1,3}'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">閫夋嫨鏉′欢</div>
            <div className="space-y-2">
              <button
                onClick={() => setGivenEvent('B')}
                className={`w-full px-3 py-2 rounded-lg text-left text-sm transition ${
                  givenEvent === 'B' ? 'bg-cyan-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <div className="font-medium">Pr(C | B)</div>
                <div className={`text-xs ${givenEvent === 'B' ? 'text-cyan-100' : 'text-slate-400'}`}>
                  缁欏畾B鍙戠敓锛孋鐨勬鐜?
                </div>
              </button>
              <button
                onClick={() => setGivenEvent('C')}
                className={`w-full px-3 py-2 rounded-lg text-left text-sm transition ${
                  givenEvent === 'C' ? 'bg-cyan-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <div className="font-medium">Pr(B | C)</div>
                <div className={`text-xs ${givenEvent === 'C' ? 'text-cyan-100' : 'text-slate-400'}`}>
                  缁欏畾C鍙戠敓锛孊鐨勬鐜?
                </div>
              </button>
            </div>
          </div>

          {/* Result */}
          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-sm font-medium text-cyan-800 mb-2">璁＄畻缁撴灉</div>
            <div className="text-2xl font-mono font-bold text-cyan-700">
              {givenEvent === 'B' ? 'Pr(C|B) = 2/3' : 'Pr(B|C) = 2/3'}
            </div>
            <div className="text-xs text-cyan-600 mt-1">
              鈮?{givenEvent === 'B' ? probC_given_B.toFixed(3) : probB_given_C.toFixed(3)}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          {/* Sample space visualization */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              鏍锋湰绌洪棿 惟 = {'{1,2,3,4,5,6}'} 
              {givenEvent === 'B' ? ' 鈫?鏂版牱鏈┖闂?B' : ' 鈫?鏂版牱鏈┖闂?C'}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {sampleSpace.map((n, i) => {
                const x = 10 + i * (cellW + 5);
                const y = 20;
                
                const inB = isInEvent(n, eventB);
                const inC = isInEvent(n, eventC);
                const inBoth = isInEvent(n, intersection);
                
                // Determine if this is in the "new sample space"
                const inNewSpace = givenEvent === 'B' ? inB : inC;
                // Determine if this satisfies the target event
                const isTarget = inBoth;

                let fill = '#f8fafc'; // default
                let stroke = '#e2e8f0';
                let opacity = 1;

                if (givenEvent === 'B') {
                  if (!inB) {
                    opacity = 0.3;
                    fill = '#f1f5f9';
                  } else if (inBoth) {
                    fill = '#06b6d4'; // cyan for C鈭〣
                  } else {
                    fill = '#a5b4fc'; // light indigo for B only
                  }
                } else {
                  if (!inC) {
                    opacity = 0.3;
                    fill = '#f1f5f9';
                  } else if (inBoth) {
                    fill = '#06b6d4'; // cyan for B鈭〤
                  } else {
                    fill = '#fcd34d'; // light amber for C only
                  }
                }

                return (
                  <g key={n} opacity={opacity}>
                    <rect
                      x={x}
                      y={y}
                      width={cellW}
                      height={cellH}
                      fill={fill}
                      stroke={inNewSpace ? '#0891b2' : stroke}
                      strokeWidth={inNewSpace ? 2 : 1}
                      rx={6}
                    />
                    <text
                      x={x + cellW / 2}
                      y={y + cellH / 2 + 5}
                      textAnchor="middle"
                      fontSize="18"
                      fontWeight="bold"
                      fill={inNewSpace ? (isTarget ? '#ffffff' : '#334155') : '#94a3b8'}
                    >
                      {n}
                    </text>
                  </g>
                );
              })}
              
              {/* Labels */}
              <text x={width / 2} y={95} textAnchor="middle" fontSize="11" fill="#64748b">
                {givenEvent === 'B' 
                  ? '鐏拌壊娣″嚭: 涓嶅湪B涓?| 钃濊壊: B鈭〤 (鐩爣) | 娣＄传: 浠匓'
                  : '鐏拌壊娣″嚭: 涓嶅湪C涓?| 钃濊壊: B鈭〤 (鐩爣) | 娣￠粍: 浠匔'
                }
              </text>
            </svg>
          </div>

          {/* Formula breakdown */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鍏紡鎺ㄥ</div>
            
            <div className="space-y-2 font-mono text-sm">
              <div className="bg-slate-50 rounded p-2 flex justify-between">
                <span>Pr(B) = |B|/|惟|</span>
                <span className="text-indigo-600">= 3/6 = 1/2</span>
              </div>
              <div className="bg-slate-50 rounded p-2 flex justify-between">
                <span>Pr(C) = |C|/|惟|</span>
                <span className="text-amber-600">= 3/6 = 1/2</span>
              </div>
              <div className="bg-slate-50 rounded p-2 flex justify-between">
                <span>Pr(B鈭〤) = |B鈭〤|/|惟|</span>
                <span className="text-emerald-600">= 2/6 = 1/3</span>
              </div>
              <div className="bg-cyan-50 rounded p-2 flex justify-between border border-cyan-200">
                <span className="text-cyan-800">
                  {givenEvent === 'B' ? 'Pr(C|B) = Pr(B鈭〤)/Pr(B)' : 'Pr(B|C) = Pr(B鈭〤)/Pr(C)'}
                </span>
                <span className="text-cyan-700 font-bold">
                  = (1/3)/(1/2) = <span className="text-cyan-600">2/3</span>
                </span>
              </div>
            </div>
          </div>

          {/* Key insight */}
          <div className="bg-gradient-to-r from-cyan-100 to-teal-100 rounded-lg p-3 text-sm">
            <strong className="text-cyan-800">鍏抽敭鐞嗚В锛?/strong>
            <span className="text-cyan-700">
              鏉′欢姒傜巼鎶?缁欏畾浜嬩欢"鍙樻垚浜嗘柊鐨勬牱鏈┖闂淬€?
              {givenEvent === 'B' 
                ? ' B = {1,3,5} 鎴愪负鏂拔╋紝鍦ㄥ叾涓壘婊¤冻C鐨勬瘮渚嬨€?
                : ' C = {1,2,3} 鎴愪负鏂拔╋紝鍦ㄥ叾涓壘婊¤冻B鐨勬瘮渚嬨€?
              }
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏉′欢姒傜巼</strong> Pr(A|B) = Pr(A鈭〣)/Pr(B) 琛ㄧず鍦˙鍙戠敓鐨勫墠鎻愪笅A鍙戠敓鐨勬鐜囥€?
        B鎴愪负"鏂扮殑鏍锋湰绌洪棿"锛屾垜浠湪B涓绠桝鈭〣鐨勬瘮渚嬨€?
      </div>
    </div>
  );
}
